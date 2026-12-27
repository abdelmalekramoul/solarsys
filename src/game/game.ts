import { Matrix4, Quaternion, Vector3 } from 'three';
import { AU, C, DEG, clamp, ease, lerp } from '../core/constants.ts';
import { dateFromSeconds, secondsFromDate } from '../core/time.ts';
import { BODIES, BODY_INDEX } from '../astro/bodies.ts';
import { Sky, dirFromLatLon, latLonFromDir } from '../astro/ephemeris.ts';
import { isOpen } from '../astro/inside.ts';
import { SIGHTS, sightOfStar, type Sight } from '../astro/deep.ts';
import { REACH, STARS, starName } from '../astro/stars.ts';
import { Autopilot, PHASE_TEXT, bodyTarget, fixedOrbit, isAt, movingOrbit, siteTarget, starTarget, targetRadius, type Target, type Tilt } from '../flight/autopilot.ts';
import { siteById } from '../flight/places.ts';
import { LEVELS, SHIP_REST, Ship, isLight, type Commands, type Hold, type LightMode, type Mode } from '../flight/ship.ts';
import { Rocks } from '../render/rocks.ts';
import { QUALITY, WorldView, type CameraState } from '../render/world.ts';
import { EYE } from '../ship/cockpit.ts';
import { ShipModel } from '../ship/model.ts';
import { WorkerPool } from '../terrain/pool.ts';
import { drawScreens } from '../ui/screens.ts';
import { drawSymbols } from '../ui/symbols.ts';
import { DOCK } from '../world/buildings.ts';
import { Built, EARTH, stationAt } from '../world/places.ts';
import { Sound } from './audio.ts';
import { Input, KEYS, label, readLayout, type Action } from './input.ts';
import type { Mission, Start } from './missions.ts';
import { loadSettings, markDone, saveSettings, type Settings } from './settings.ts';
import { Telescope } from './telescope.ts';

/** Something in the sky as a target. */
export const skyTarget = (sight: Sight): Target => ({ kind: 'sky', body: 0, name: sight.name, sight });

export type Screen = 'title' | 'missions' | 'free' | 'settings' | 'controls' | 'credits' | 'flight' | 'pause' | 'map' | 'lost' | 'won';
export type View = 'chase' | 'cockpit' | 'nose' | 'scope';
/** How many times faster than real life time can run. Backwards works the same way. */
export const WARPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 150, 200, 300, 500, 1000, 2000, 5000, 10000, 100000, 1000000];
/** Up to this one (100 times) the whole flight can run faster, engines and autopilot too. */
const FLIGHT = WARPS.indexOf(100);
const idle = (): Commands => ({ pitch: 0, yaw: 0, roll: 0, lift: 0, side: 0, throttle: 0, boost: false, brake: false });
/** The six engines, in the order of their number keys. */
export const ENGINES: Mode[] = ['hover', 'main', 'cruise', 'fast', 'super', 'star'];
/** Dates the planets' orbits are good for. */
export const FIRST = secondsFromDate(new Date('1900-01-01T00:00:00Z')), LAST = secondsFromDate(new Date('2100-01-01T00:00:00Z'));
export const MODE_NAME: Record<Mode, string> = { main: 'Main engines', hover: 'Hover', cruise: 'Light drive', fast: 'Faster light drive', super: 'Super light drive', star: 'Star drive' };
/** The same on the buttons, where six of them stand side by side. */
export const MODE_SHORT: Record<Mode, string> = { main: 'Main', hover: 'Hover', cruise: 'Light', fast: 'Faster', super: 'Super', star: 'Star' };
export const HOLD_NAME: Record<Hold, string> = { steady: 'Steady', prograde: 'Along your path', retrograde: 'Against your path', normal: 'Orbit north', antinormal: 'Orbit south', out: 'Away from the world', in: 'At the world', target: 'At the target', level: 'Level with the horizon', free: 'Free spin' };
const HOLDS: Hold[] = ['steady', 'level', 'prograde', 'retrograde', 'target', 'out'];

const a = new Vector3(), b = new Vector3(), m = new Matrix4(), q = new Quaternion(), q2 = new Quaternion();
const facing = (f: Vector3, up: Vector3, out = new Quaternion()) => out.setFromRotationMatrix(m.lookAt(new Vector3(), f, up));

/** Shared graphics chips and small computers start one step lower. */
function guessQuality(cores: number): 'medium' | 'high' {
  const gl = document.createElement('canvas').getContext('webgl2'), info = gl?.getExtension('WEBGL_debug_renderer_info');
  const chip = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return cores <= 4 || /SwiftShader|llvmpipe|Mali|Adreno|PowerVR|Intel(?!.*Arc)|Radeon\(TM\) Graphics|Vega \d+ Graphics/i.test(chip) ? 'medium' : 'high';
}

export class Game {
  settings: Settings = loadSettings();
  screen: Screen = 'title';
  readonly world: WorldView;
  readonly ship: Ship;
  readonly pilot: Autopilot;
  readonly model: ShipModel;
  readonly built: Built;
  readonly sound = new Sound();
  readonly input: Input;
  private pool: WorkerPool;
  private rocks: Rocks;
  private sky = new Sky();
  view: View = 'chase';
  /** Place in WARPS. Below zero time runs backwards: -1 is one times, -2 is twice, and so on. */
  warp = 0;
  frozen = false;
  readonly scope = new Telescope();
  /** Small window that is open over the view. */
  panel: 'orbit' | 'time' | null = null;
  private lastLight: LightMode = 'cruise';
  target: Target | null = null;
  mission: Mission | null = null;
  step = 0;
  elapsed = 0;
  readonly flags = { dark: 0 };
  sunSeen = 1;
  messages: { text: string; kind: 'info' | 'warn' | 'good'; at: number }[] = [];
  /** 0 to 1 while the ground is being prepared, 1 when ready. */
  loading = 0;
  /** Fades the picture to black and back. */
  private dim = 0;
  now = 0;
  fps = 60;
  failed: string | null = null;
  readonly cam: CameraState = { ref: 0, pos: new Vector3(), quat: new Quaternion(), fov: 60 };
  readonly overlay: HTMLCanvasElement;
  hudOn = true;
  private lastStart: Start | null = null;
  private slow = 0; private snap = 3; private blast = 0; private lostAt = 0; private matePos = new Vector3(); private mateVel = new Vector3();
  private changed = new Set<() => void>();

  constructor(canvas: HTMLCanvasElement, overlay: HTMLCanvasElement) {
    this.overlay = overlay;
    const cores = navigator.hardwareConcurrency || 4, S = this.settings;
    const quality = QUALITY[S.quality === 'auto' ? guessQuality(cores) : S.quality];
    this.pool = new WorkerPool('ground.js', clamp(cores - 2, 2, 6));
    this.world = new WorldView(canvas, this.pool, quality);
    this.world.onlineEarth = S.onlineEarth;
    this.world.stars.showLines(S.constellations);
    this.model = new ShipModel(this.world.solid, this.world.post.view, this.world.scene, this.world.shadows.scene);
    this.built = new Built(this.world.solid, this.world.scene, this.world.shadows.scene);
    this.rocks = new Rocks(this.world.solid, this.world.scene, this.world.shadows.scene);
    this.ship = new Ship((body, p, out) => {
      const s = this.world.surface(body);
      if (!s || !s.ready || s.groundAt(p, out) < 0) return false;
      this.built.pad(body, p, out);
      return true;
    });
    this.pilot = new Autopilot(this.ship);
    this.input = new Input(overlay);
    this.input.onAction = x => this.act(x);
    void readLayout();
    this.applySettings();
    this.backdrop();
  }

  // ---- talking to the screens ----------------------------------------------------------------

  subscribe(f: () => void) { this.changed.add(f); return () => { this.changed.delete(f); }; }
  refresh() { for (const f of this.changed) f(); }
  go(s: Screen) {
    this.screen = s;
    this.input.enabled = s === 'flight';
    this.input.clear();
    if (s === 'title' && !this.mission && this.lastStart) { this.lastStart = null; }
    this.refresh();
  }
  say(text: string, kind: 'info' | 'warn' | 'good' = 'info') {
    if (this.messages.at(-1)?.text === text && this.now - this.messages.at(-1)!.at < 3) return;
    this.messages = [...this.messages.slice(-2), { text, kind, at: this.now }];
    this.refresh();
  }
  applySettings() {
    const S = this.settings;
    saveSettings(S);
    this.sound.volume = S.volume; this.sound.music = S.music;
    this.ship.invincible = !S.tough;
    this.world.stars.showLines(S.constellations);
    this.refresh();
  }

  // ---- beginning a flight --------------------------------------------------------------------

  /** The next moment, from t on, when the Sun stands `up` degrees above a place, in its morning. */
  private whenSun(body: number, dir: Vector3, up: number, t: number): number {
    const day = Math.min(Math.abs(360 / BODIES[body].spin[3]) * 86400 || 2.6e6, 3e7), high = (x: number) => { this.sky.update(x); return Math.asin(clamp(a.copy(dir).applyQuaternion(this.sky.rot[body]).dot(b.copy(this.sky.pos[body]).normalize().negate()), -1, 1)) / DEG; };
    let best = t, gap = 1e9;
    for (let i = 0; i <= 200; i++) { const x = t + (i / 200) * day * 1.06, h = high(x), rising = high(x + day / 2000) > h, d = Math.abs(h - up) + (rising ? 0 : 4); if (d < gap) { gap = d; best = x; } }
    return best;
  }

  begin(start: Start, mission: Mission | null) {
    this.lastStart = start;
    this.mission = mission; this.step = 0; this.elapsed = 0; this.flags.dark = 0; this.messages = []; this.warp = 0; this.frozen = false; this.panel = null; this.blast = 0; this.lostAt = 0;
    this.pilot.stop();
    this.target = mission?.steps[0].target ?? null;
    const s = this.ship;
    s.goHome((start.kind === 'spot' && start.star) || 0);
    let t = start.time ? secondsFromDate(new Date(start.time)) : start.kind === 'spot' && start.at !== undefined ? start.at : secondsFromDate(new Date());
    s.mate = null;
    s.gearDown = start.kind === 'site' || (start.kind === 'spot' && start.how === 'ground');
    if (start.kind === 'station') {
      // begin on the sunny side of the orbit
      const p = new Vector3(), v = new Vector3();
      for (let i = 0; i < 90; i++) { stationAt(t, p, v); this.sky.update(t); if (a.copy(p).normalize().dot(b.copy(this.sky.pos[EARTH]).normalize().negate()) > 0.45 && v.dot(b) > 0) break; t += 62; }
      stationAt(t, p, v);
      const f = v.clone().normalize();
      s.teleport(EARTH, p.clone().addScaledVector(f, -start.away).addScaledVector(a.copy(p).normalize(), -26), v, facing(f, a), t);
      s.level.main = 1;
    } else if (start.kind === 'spot') this.arriveAt(start, t);
    else {
      const site = start.kind === 'orbit' ? null : siteById(start.site), body = BODY_INDEX[start.kind === 'orbit' ? start.body : site!.body], B = BODIES[body];
      let dir = start.kind === 'orbit' ? dirFromLatLon(start.lat ?? 0, start.lon ?? 0) : dirFromLatLon(site!.lat, site!.lon);
      const frame = (d: Vector3, heading: number) => { const north = new Vector3(0, 1, 0).addScaledVector(d, -d.y).normalize(), east = north.clone().cross(d); return north.multiplyScalar(Math.cos(heading * DEG)).addScaledVector(east, Math.sin(heading * DEG)); };
      let fwd = frame(dir, start.heading ?? 90);
      if (start.kind === 'air' && start.away) { // move back along the path
        const ang = start.away / B.radius, d = dir.clone().multiplyScalar(Math.cos(ang)).addScaledVector(fwd, -Math.sin(ang)).normalize();
        fwd = fwd.multiplyScalar(Math.cos(ang)).addScaledVector(dir, Math.sin(ang)).normalize(); dir = d;
      }
      if (start.sun !== undefined && !start.time && body) t = this.whenSun(body, dir, start.sun, t);
      this.sky.update(t);
      const rot = this.sky.rot[body], up = dir.clone().applyQuaternion(rot), f = fwd.clone().applyQuaternion(rot), alt = start.kind === 'site' ? 5000 : start.alt, pos = up.clone().multiplyScalar(B.radius + alt), v = new Vector3().crossVectors(this.sky.omega[body], pos);
      if (start.kind === 'orbit') v.copy(f).multiplyScalar(B.gm ? Math.sqrt(B.gm / pos.length()) : 0);
      if (start.kind === 'air') v.addScaledVector(f, start.speed).addScaledVector(up, start.climb ?? 0);
      s.teleport(body, pos, v, facing(f, up), t);
      s.level.main = 5; s.level.hover = 3; s.level.cruise = 8;
      if (start.kind === 'site' || (start.kind === 'air' && start.mode === 'hover')) s.mode = 'hover';
    }
    this.view = 'chase'; this.zoom = 1; this.head.yaw = this.head.pitch = 0; this.orbitCam.yaw = s.gearDown ? 0.55 : 0.25; this.orbitCam.pitch = 0.16; this.orbitCam.dist = 46; this.orbitCam.frame.copy(s.quat); this.orbitCam.idle = 0;
    this.loading = 0; this.loadStart = this.now; this.placing = start.kind === 'site' || (start.kind === 'spot' && start.how === 'ground') ? 0 : start.kind === 'spot' && start.how === 'air' ? 3000 : null;
    this.snap = 6; this.dim = 0;
    this.go('flight');
    this.input.enabled = false;
  }
  restart() { if (this.lastStart) this.begin(this.lastStart, this.mission); }
  private loadStart = 0;
  /** Height above the ground to put the ship at once the ground is known, or null. */
  private placing: number | null = null;

  /** Puts the ship at any place on any world. */
  private arriveAt(p: Extract<Start, { kind: 'spot' }>, t: number) {
    const s = this.ship, i = BODY_INDEX[p.body], B = BODIES[i], open = isOpen(B);
    this.sky.update(t);
    const dir = dirFromLatLon(p.lat, p.lon), north = new Vector3(0, 1, 0).addScaledVector(dir, -dir.y);
    if (north.lengthSq() < 1e-8) north.set(1, 0, 0);
    const rot = this.sky.rot[i], up = dir.clone().applyQuaternion(rot), f = north.normalize().cross(dir).applyQuaternion(rot), edge = B.radius / Math.sqrt(1 - dir.y ** 2 + dir.y ** 2 / (B.squash ?? 1) ** 2);
    const r = p.how === 'inside' ? Math.max(edge * (1 - (p.depth ?? 1)), B.radius * 0.0002) : p.how === 'orbit' ? B.radius + Math.max(s.orbitFloor(B) * 1.5, B.radius * (B.kind === 'star' ? 0.8 : open ? 0.5 : 0.12)) : edge + (open ? (B.kind === 'star' ? 0.05 * B.radius : B.air!.scaleHeight * 1.5) : 5000);
    const pos = up.clone().multiplyScalar(r), v = new Vector3().crossVectors(this.sky.omega[i], pos);
    if (p.how === 'orbit') v.copy(f).multiplyScalar(Math.sqrt(B.gm / r));
    s.teleport(i, pos, v, facing(f, up), t);
    if (p.how === 'orbit') { s.startKeep(false); if (open) { s.quat.copy(facing(up.clone().negate(), f)); s.hold = 'in'; } } else s.mode = 'hover';
    s.level.main = 5; s.level.hover = 3;
  }

  /** Jumps to a place without flying there. The date, the mission and the levels stay as they are. */
  quickGo(body: number, lat: number, lon: number, how: 'ground' | 'air' | 'orbit' | 'inside', depth?: number, star = 0) {
    const { mission, step, elapsed, target } = this, level = { ...this.ship.level };
    this.begin({ kind: 'spot', body: BODIES[body].id, star, lat, lon, how, depth, at: this.ship.t }, mission);
    this.step = step; this.elapsed = elapsed; this.target = target; Object.assign(this.ship.level, level);
    this.sound.good();
    this.refresh();
  }

  /** Waits for real ground under the ship, then sets it down. */
  private prepare() {
    const s = this.ship, near = s.around.alt < 60000 && s.body.kind === 'rock', waited = this.now - this.loadStart, surf = this.world.surface(s.ref), g = { h: 0, normal: new Vector3(), size: 1e9 };
    let ok = !near;
    if (near && surf?.ready) {
      const p = s.toBody(s.pos, new Vector3());
      if (surf.groundAt(p, g) >= 0) {
        this.built.pad(s.ref, p, g);
        if (this.placing !== null) { const up = s.around.up; s.pos.copy(up).multiplyScalar(s.body.radius + g.h + SHIP_REST + this.placing); s.airVelocity(s.vel); }
        ok = g.size < (s.around.alt < 9000 || this.placing === 0 ? 90 : 3000) || waited > 25;
      }
    }
    const goal = ok && waited > 0.9 && (!s.ref || this.world.visuals[s.ref].loaded !== false) ? 1 : 0.94 * (1 - Math.exp(-waited / 4));
    this.loading = Math.max(this.loading, Math.min(goal, 0.94));
    if ((ok && waited > 0.9) || waited > 40) {
      if (this.placing === 0) s.park();
      this.placing = null;
      this.loading = 1;
      this.snap = 3;
      this.input.enabled = this.screen === 'flight';
      if (this.world.onlineEarth && s.body.id === 'earth' && surf?.offline) this.say('Satellite photos are not reachable, so Earth uses the built-in map.', 'warn');
      this.refresh();
    }
  }

  /** The view behind the title screen: the ship low over the Moon, with the Earth rising. */
  private backdrop() {
    this.ship.goHome(0);
    const s = this.ship, t = secondsFromDate(new Date('2026-10-22T09:00:00Z')), i = BODY_INDEX.earth;
    this.sky.update(t);
    const sun = this.sky.pos[i].clone().normalize().negate(), side = new Vector3(0, 1, 0).cross(sun).normalize();
    const up = sun.clone().multiplyScalar(0.42).addScaledVector(side, 0.86).addScaledVector(new Vector3(0, 1, 0), 0.2).normalize(), pos = up.clone().multiplyScalar(BODIES[i].radius + 420e3), f = side.clone().addScaledVector(up, -side.dot(up)).normalize().negate();
    s.gearDown = false;
    s.teleport(i, pos, f.clone().multiplyScalar(Math.sqrt(BODIES[i].gm / pos.length())), facing(f, up), t);
    this.orbitCam.yaw = 2.5; this.orbitCam.pitch = 0.2; this.orbitCam.dist = 40; this.orbitCam.frame.copy(s.quat);
    this.loading = 1; this.view = 'chase'; this.target = null; this.mission = null; this.snap = 5; this.dim = 0;
  }
  toTitle() { this.pilot.stop(); this.warp = 0; this.frozen = false; this.panel = null; this.world.gaze = this.world.home = null; this.backdrop(); this.lastStart = null; this.go('title'); }

  // ---- orders ----------------------------------------------------------------------------------

  act(x: Action | 'levelUp' | 'levelDown' | 'menu' | `level${number}`) {
    const s = this.ship;
    this.sound.start();
    if (x === 'menu') {
      if (this.screen === 'flight') { if (this.loading >= 1) this.go('pause'); } else if (this.screen === 'pause' || this.screen === 'map') this.go('flight');
      else if (this.screen !== 'title' && this.screen !== 'lost' && this.screen !== 'won') this.go(this.lastStart ? 'pause' : 'title');
      return;
    }
    if (this.screen !== 'flight' || this.loading < 1 || s.crashed) return;
    const refuse = (r: string | null) => { if (r) { this.say(r, 'warn'); this.sound.bad(); } else this.sound.click(); return !r; };
    switch (x) {
      case 'levelUp': case 'levelDown': {
        if (this.view === 'scope') { this.scope.zoomBy(x === 'levelUp' ? 1.5 : 1 / 1.5); break; }
        this.pilotOff();
        s.setLevel(s.level[s.mode] + (x === 'levelUp' ? 1 : -1)); this.sound.click(); break;
      }
      case 'cut': s.throttle = 0; this.pilotOff(); if (s.mode === 'main' && this.input.held('cut')) this.sound.click(); break;
      case 'hover': this.engine(s.mode === 'hover' ? 'main' : 'hover'); break;
      case 'cruise': this.engine(!s.light ? this.lastLight : s.around.inside < 1 ? 'hover' : 'main'); break;
      case 'engine1': case 'engine2': case 'engine3': case 'engine4': case 'engine5': case 'engine6': this.engine(ENGINES[+x[6] - 1]); break;
      case 'scope': this.useScope(this.view !== 'scope'); break;
      case 'infrared': if (this.view === 'scope') { this.scope.infrared = !this.scope.infrared; this.sound.click(); } break;
      case 'orbit': this.panel = this.panel === 'orbit' ? null : 'orbit'; this.sound.click(); break;
      case 'pauseTime': this.frozen = !this.frozen; this.sound.click(); break;
      case 'gear': s.gearDown = !s.gearDown; this.sound.click(); this.say(s.gearDown ? 'Wheels coming down.' : 'Wheels folding away.'); break;
      case 'land': if (refuse(this.pilot.landHere())) this.say('Landing here.'); break;
      case 'autopilot':
        if (this.pilot.on) { this.pilotOff(); break; }
        if (!this.target) { this.say(`Choose a target first: press ${label('map')}.`, 'warn'); this.sound.bad(); break; }
        this.flyTo(this.target); break;
      case 'hold': { const list = this.target ? HOLDS : HOLDS.filter(h => h !== 'target'); s.hold = list[(list.indexOf(s.hold) + 1) % list.length]; this.say(`Nose: ${HOLD_NAME[s.hold].toLowerCase()}.`); this.sound.click(); break; }
      case 'view': { const list: View[] = ['chase', 'cockpit', 'nose']; this.useScope(false); this.view = list[(list.indexOf(this.view) + 1) % 3]; this.head.yaw = this.head.pitch = 0; this.zoom = 1; this.snap = 1; this.sound.click(); break; }
      case 'map': this.go('map'); this.sound.click(); break;
      case 'next': if (this.view === 'scope' && this.scope.sight) { this.nextSight(); break; } else { const list = this.nearby(); const i = list.findIndex(t => t.name === this.target?.name); const t = list[(i + 1) % list.length]; this.setTarget(t); if (this.view === 'scope') this.scope.point(t); break; }
      case 'warpUp': this.setWarp(this.warp + 1); break;
      case 'warpDown': this.setWarp(this.warp - 1); break;
      case 'help': this.go('controls'); break;
      default:
    }
    this.refresh();
  }
  /** Changes to another engine, and says what it does. */
  engine(m: Mode) {
    const s = this.ship, was = s.mode, inside = s.around.inside < 1;
    this.pilotOff();
    if (m === was && !s.keep) return;
    const no = s.setMode(m);
    if (no) { this.say(no, 'warn'); this.sound.bad(); this.refresh(); return; }
    this.sound.click();
    if (isLight(m)) this.lastLight = m;
    const top = m === 'cruise' ? '10' : m === 'fast' ? '100' : m === 'super' ? '1000' : '10 million', go = `Raise the level and hold ${label('faster')}.`;
    this.say(isLight(m) ? `${MODE_NAME[m]}: up to ${top} times the speed of light. ${go}` : m === 'hover' ? 'Hover: the computer holds you up.' : isLight(was) && this.deep ? 'Light drive off. You are in open space between the stars.' : isLight(was) && !inside ? `Light drive off. You are in orbit around ${s.ref ? s.body.name : starName()}.` : 'Main engines: you fly by momentum now.');
    this.refresh();
  }

  /** Looks through the telescope, or away from it. */
  useScope(on: boolean, t?: Target) {
    if (on === (this.view === 'scope') && !t) return;
    this.snap = 2;
    this.sound.click();
    if (!on) { this.view = 'chase'; this.world.gaze = this.world.home = null; this.refresh(); return; }
    this.view = 'scope';
    let T = t ?? this.scope.target ?? this.target;
    if (T && !T.body && T.kind !== 'sky' && !isAt(this.ship, T, 0)) T = skyTarget(sightOfStar(T.kind === 'body' || T.kind === 'orbit' ? T.star ?? 0 : 0)); // a star that is not here is part of the sky
    if (T?.kind === 'sky' && T.sight.star === this.ship.sky.home) T = starTarget(T.sight.star);
    if (T) this.scope.point(T);
    else { // the largest world in the sky that nothing hides
      const s = this.ship, list = BODIES.map((b, i) => ({ b, k: b.radius / this.reach(bodyTarget(b.id)), i })).filter(x => x.i && x.i !== s.ref).sort((p, q) => q.k - p.k);
      for (const { b } of list) { const w = bodyTarget(b.id); this.scope.point(w); this.scope.far = this.bearing(w, this.scope.toTarget); if (!this.scope.blocked(s)) break; }
    }
    this.refresh();
  }

  /** The next famous thing in the sky. */
  private nextSight() {
    const i = SIGHTS.findIndex(x => x.id === this.scope.sight?.id), t = skyTarget(SIGHTS[(i + 1) % SIGHTS.length]);
    this.useScope(true, t);
    this.say(`${t.name}.`);
  }
  /** Points the telescope at any star of the galaxy. */
  randomStar() { this.useScope(true, skyTarget(this.world.stars.deep.random())); }
  /** Chooses the star, the nebula or the world under a click in the telescope. */
  private pickSky(px: number, py: number) {
    const S = this.scope, h = innerHeight / 2, x = (px - innerWidth / 2) / h, y = (h - py) / h, dir = new Vector3();
    if (Math.hypot(x, y) > 0.95) return;
    let t: Target | null = null, best = 0.07;
    for (const o of BODIES.map(z => bodyTarget(z.id))) { const far = this.bearing(o, dir), p = S.project(dir); if (!p || (!o.body && this.ship.sky.home)) continue; const off = Math.hypot(p[0] - x, p[1] - y) - targetRadius(o) / far / S.half; if (off < best && S.gaze && !S.gaze.only) { best = off; t = o; } }
    const world = this.world.stars, seen = t && best < 0.02 ? null : world.pick(x / (innerWidth / innerHeight), y, innerWidth / innerHeight, 0.07);
    if (seen) t = skyTarget(world.deep.sightOf(seen));
    if (!seen && !t) for (const s of SIGHTS) { const o = skyTarget(s), far = this.bearing(o, dir), p = S.project(dir); if (!p) continue; const off = Math.hypot(p[0] - x, p[1] - y) - s.radius / far / S.half; if (off < best) { best = off; t = o; } }
    if (!t) return;
    this.sound.click();
    this.bearing(t, dir);
    S.follow(t, dir);
    this.refresh();
  }

  /** Flies into an orbit: fixed over one place, or moving over the ground at a chosen height. */
  enterOrbit(body: number, how: { fixed: true; lat: number; lon: number } | { fixed: false; height: number; tilt: Tilt }) {
    this.flyTo(how.fixed ? fixedOrbit(body, how.lat, how.lon) : movingOrbit(this.ship, body, how.height, how.tilt));
  }
  /** Latitude and longitude under the ship. */
  below(): [number, number] { return latLonFromDir(this.ship.toBody(this.ship.pos, new Vector3())); }

  /** Moves the clock. The planets, moons and shadows follow. */
  setTime(t: number) {
    if (!Number.isFinite(t)) return;
    this.pilotOff();
    this.ship.setTime(clamp(t, FIRST, LAST));
    this.warp = 0; this.snap = 3;
    this.orbitCam.frame.copy(this.ship.quat);
    this.sound.click();
    this.refresh();
  }
  /** Seconds of game time for each real second. */
  get rate() { return this.frozen ? 0 : this.warp < 0 ? -WARPS[-this.warp - 1] : WARPS[this.warp]; }

  private pilotOff() { if (this.pilot.on) { this.pilot.stop(); this.ship.throttle = 0; this.say('Autopilot off. You have control.'); } }
  setTarget(t: Target | null) { this.target = t; if (t) { this.say(`Target: ${t.name}.`); this.sound.click(); } this.refresh(); }
  flyTo(t: Target) {
    const auto = this.settings.autoOrbit;
    this.pilot.keepOrbit = auto !== 'off';
    this.target = t;
    if (this.warp < 0 || this.warp > FLIGHT) this.warp = 0;
    this.frozen = false;
    const [lat, lon] = this.ship.ref === t.body ? this.below() : [0, 0];
    if (this.target.kind === 'sky' && this.target.sight.star !== undefined) this.target = t = starTarget(this.target.sight.star);
    const no = this.pilot.goTo(auto === 'fixed' && t.kind === 'body' && t.body ? fixedOrbit(t.body, lat, lon) : t);
    if (no) { this.say(no, 'warn'); this.sound.bad(); } else { this.say(`Autopilot: flying to ${t.name}.`); this.sound.good(); }
    this.refresh();
  }
  /** Everything worth pointing at, nearest first. */
  nearby(): Target[] {
    const near = (l: Target[]) => l.map(t => ({ t, d: this.reach(t) })).sort((x, y) => x.d - y.d).slice(0, 12).map(x => x.t);
    if (this.deep) return near(STARS.map((_, k) => starTarget(k)).filter(t => !isAt(this.ship, t, 0) || this.ship.pos.length() > 1000 * AU));
    const l: Target[] = BODIES.map(x => bodyTarget(x.id));
    if (this.ship.ref === EARTH) l.push({ kind: 'station', body: EARTH, name: 'Meridian Station' });
    return near(l.filter(t => t.body !== this.ship.ref || t.kind === 'station'));
  }
  /** Out between the stars, or at a star that has no planets here. */
  get deep() { return !this.ship.ref && (this.ship.sky.home !== 0 || this.ship.pos.length() > 1000 * AU); }
  reach(t: Target): number {
    if (t.kind === 'station') return this.toStation(a).length();
    return Autopilot.locate(this.ship, t, a);
  }
  /** Direction to a target from the ship. */
  bearing(t: Target, out: Vector3): number {
    if (t.kind === 'station') this.toStation(out); else Autopilot.locate(this.ship, t, out);
    const l = out.length(); out.divideScalar(l || 1); return l;
  }
  private toStation(out: Vector3) { stationAt(this.ship.t, out, new Vector3()); return out.add(this.ship.sky.pos[EARTH]).sub(this.ship.sky.pos[this.ship.ref]).sub(this.ship.pos); }
  closing() { return this.ship.mate ? a.copy(this.ship.vel).sub(this.ship.mate.vel).length() : 1e9; }
  dockGap() { return this.ship.mate ? a.set(DOCK.x, DOCK.y, DOCK.z).applyQuaternion(this.built.quat).add(this.ship.mate.pos).sub(this.ship.pos).length() : 1e9; }

  private topWarp(cmd: Commands): number {
    const s = this.ship;
    if (this.pilot.on) return FLIGHT;
    if (s.landed || s.keep) return WARPS.length - 1;
    if (s.light || s.mode === 'hover') return FLIGHT;
    const quiet = s.quiet(cmd), most = quiet ? WARPS.length - 1 : FLIGHT; // falling by hand: always two seconds left to pull up
    const r = s.pos.length(), slow = quiet ? Math.sqrt(r ** 3 / s.body.gm) : 1e12, fall = s.around.climb < 0 ? s.around.agl / -s.around.climb : 1e12;
    let i = 0;
    while (i < most && WARPS[i + 1] < Math.min(slow * 3, fall / 2)) i++;
    return i;
  }
  setWarp(i: number) {
    const s = this.ship, top = this.topWarp(this.commands()), back = s.landed || (s.keep && !this.pilot.on), n = clamp(i, -WARPS.length, WARPS.length - 1);
    this.frozen = false;
    if (n < 0 && !back) { this.say('Time runs backwards only while you are landed or in an auto orbit.', 'warn'); this.warp = Math.max(this.warp, 0); this.refresh(); return; }
    if (n > top && n > this.warp) { this.say(top === 0 ? 'Too close to the ground to run time faster.' : `Time can run up to ${WARPS[top]} times faster here.`, 'warn'); this.warp = Math.min(this.warp, top); } else { this.warp = n; this.sound.click(); }
    this.refresh();
  }

  private commands(): Commands {
    const I = this.input, inv = this.settings.invertPitch ? -1 : 1, p = I.pad(), T = I.touch;
    const arrows = this.view === 'scope' ? 0 : 1; // they move the telescope while it is in use
    const c: Commands = {
      pitch: clamp((arrows * I.axis('noseDown', 'noseUp') + T.pitch + (p ? p.y : 0)) * inv, -1, 1), yaw: clamp(I.axis('yawLeft', 'yawRight') + arrows * I.axis('turnLeft', 'turnRight') + T.yaw + (p ? p.x : 0), -1, 1), roll: clamp(I.axis('rollLeft', 'rollRight') + (p ? (p.rb ? 1 : 0) - (p.lb ? 1 : 0) : 0), -1, 1),
      lift: clamp(I.axis('down', 'up') + T.up + (p ? -p.ry : 0), -1, 1), side: clamp(I.axis('slideLeft', 'slideRight') + (p ? p.rx : 0), -1, 1), throttle: clamp(I.axis('slower', 'faster') + T.faster + (p ? p.rt - p.lt : 0), -1, 1), boost: I.held('boost') || T.boost, brake: I.held('cut'),
    };
    return c;
  }

  // ---- every frame -------------------------------------------------------------------------------

  frame(ms: number) {
    const now = ms / 1000, raw = now - this.now, dt = clamp(raw, 0.001, 0.1);
    this.now = now;
    if (raw < 0.5) this.pace(raw);
    const s = this.ship, live = this.screen === 'flight' && this.loading >= 1, behind = this.screen === 'title' || !this.lastStart;
    let cmd = this.commands();
    const rate = this.rate;
    if (live || behind) this.world.storm += dt * (behind ? 1 : clamp(rate, -60, 60));
    if (live && this.frozen) this.elapsed += dt; else if (live) {
      const hands = Math.abs(cmd.pitch) + Math.abs(cmd.yaw) + Math.abs(cmd.roll) + Math.abs(cmd.lift) + Math.abs(cmd.side) + Math.abs(cmd.throttle) > 0.15 || cmd.boost;
      if (this.pilot.on && hands) this.pilotOff();
      // W and S move the throttle; it stays where you leave it
      if (!this.pilot.on && cmd.throttle) s.throttle = clamp(s.throttle + cmd.throttle * dt * 0.75, 0, 1);
      const top = this.topWarp(cmd);
      if (this.warp > top) { this.warp = top === FLIGHT ? 0 : top; if (!this.warp) this.say('Time is back to normal.'); }
      if (this.warp < 0 && ((!s.landed && !s.keep) || this.pilot.on)) this.warp = 0;
      if (s.t + dt * rate * 2 > LAST || s.t + dt * rate * 2 < FIRST) { this.warp = 0; this.say('The planets are only worked out for the years 1900 to 2100.', 'warn'); }
      cmd = this.fly(dt, cmd);
      this.follow(dt);
    } else if (behind) { s.step(dt * 6, cmd); this.orbitCam.yaw += dt * 0.012; }
    this.camera(dt, live);
    this.draw(dt, live, cmd);
    if (this.loading < 1) this.prepare();
    this.dim = Math.min(1, this.dim + (this.loading >= 1 ? dt * 1.4 : 0));
    this.pool.pump();
  }

  /** Keeps the picture smooth: draws fewer pixels when the computer is struggling. */
  private pace(dt: number) {
    this.fps = lerp(this.fps, 1 / Math.max(dt, 0.001), 0.05);
    this.slow = dt > 1 / 38 ? this.slow + 1 : dt < 1 / 55 ? this.slow - 0.4 : this.slow * 0.98;
    if (this.slow > 45) { this.world.autoScale = Math.max(0.4, this.world.autoScale * 0.86); this.slow = 0; }
    if (this.slow < -260) { this.world.autoScale = Math.min(1, this.world.autoScale * 1.1); this.slow = 0; }
  }

  /** Moves the ship. Faster time is a timelapse of everything: the same small steps, only more of them in each picture, so the ship and the autopilot fly exactly as at normal speed. */
  private fly(dt: number, cmd: Commands): Commands {
    const s = this.ship, P = this.pilot, drift = !P.on && (s.landed || !!s.keep || s.quiet(cmd)), speed = this.warp, t0 = performance.now();
    let rate = this.rate;
    if (P.on && (P.phase === 'descend' || P.phase === 'land') && !s.landed && s.around.agl < 2500) rate = Math.min(rate, 10); // the last seconds of a landing stay visible, and the ground has time to load
    const all = dt * rate, n = drift || rate <= 0 ? 1 : Math.max(1, Math.ceil(all * 30 - 0.5));
    for (let i = 0; i < n && this.warp === speed; i++) {
      if (P.on) {
        cmd = idle();
        P.update(cmd);
        if (!P.on) { this.warp = 0; if (P.message) { this.say(P.message, 'good'); this.sound.good(); } this.refresh(); }
      }
      if (this.target) { s.targetDir ??= new Vector3(); this.bearing(this.target, s.targetDir); } else s.targetDir = null;
      s.step(all / n, cmd);
      this.orbitCam.frame.premultiply(s.carried);
      this.findMate();
      this.hear(s);
      this.elapsed += Math.abs(all / n);
      if (i % 16 === 15 && performance.now() - t0 > 12) break; // a slow computer falls behind instead of stopping
    }
    return cmd;
  }
  private findMate() {
    const s = this.ship;
    if (s.ref !== EARTH) { s.mate = null; return; }
    stationAt(s.t, this.matePos, this.mateVel);
    const d = this.matePos.distanceTo(s.pos), want = d < 6000 || (this.pilot.on && this.pilot.goal?.kind === 'station');
    s.mate = want ? { pos: this.matePos, vel: this.mateVel } : null;
  }

  private warned = 0;
  private hear(s: Ship) {
    for (const e of s.events) {
      if (e.type === 'touchdown') { this.sound.thump(e.value / 6); if (e.value > 9 && !s.invincible) this.say(`Hard landing: ${e.value.toFixed(1)} m/s.`, 'warn'); }
      if (e.type === 'scrape') this.sound.thump(0.6);
      if (e.type === 'mode' && e.value === 1 && !this.pilot.on) this.say(`Light drive off: too close to ${s.body.name}. You are in orbit.`, 'warn');
      if (e.type === 'enter') this.say(e.value ? (s.ref ? `Entering ${s.body.name}. There is no ground: you can fly on to the core.` : `Entering ${starName()}. Your ship cannot burn: you can fly on to the core.`) : `You are back outside ${s.ref ? s.body.name : starName()}.`, 'good');
      if (e.type === 'star') this.say(`The nearest star is now ${starName()}.`);
      if (e.type === 'edge') { this.pilotOff(); this.say(`This is as far as the ship can go: ${REACH} light-years from the Sun.`, 'warn'); }
      if (e.type === 'adrift') this.say('Auto orbit off. You have control.');
      if (e.type === 'heat' && this.now - this.warned > 1.2) { this.warned = this.now; this.sound.alarm(); this.say('The hull is burning. Turn the belly towards the flow.', 'warn'); }
      if (e.type === 'crash') { this.blast = 1; this.sound.boom(); this.lostAt = this.now + 2.6; this.pilot.stop(); this.warp = 0; }
    }
    const A = s.around;
    if (!this.pilot.on && !s.landed && !s.light && A.climb < -12 && A.agl / -A.climb < 7 && A.agl < 4000 && this.now - this.warned > 0.9) { this.warned = this.now; this.sound.alarm(); this.say('Ground ahead: pull up.', 'warn'); }
    // wheels look after themselves unless you move them
    if (this.pilot.on) { /* the autopilot moves them */ } else if (s.mode === 'hover' && !s.landed) { if (A.agl < 45 && A.climb < 0 && A.vSurf < 60 && !s.gearDown) { s.gearDown = true; } else if ((A.agl > 90 && A.vSurf > 60) && s.gearDown) s.gearDown = false; } else if (s.mode !== 'hover' && s.gearDown && A.agl > 600) s.gearDown = false;
    if (this.lostAt && this.now > this.lostAt) { this.lostAt = 0; this.go('lost'); }
  }

  private follow(dt: number) {
    const M = this.mission;
    this.flags.dark = this.sunSeen < 1e-4 ? this.flags.dark + dt * Math.max(0, this.rate) : this.flags.dark;
    if (!M || this.ship.crashed || this.step >= M.steps.length) return;
    if (!M.steps[this.step].done(this)) return;
    this.step++;
    this.sound.good();
    if (this.step < M.steps.length) { const t = M.steps[this.step].target; if (t) this.target = t; this.refresh(); return; }
    markDone(M.id);
    this.warp = 0;
    this.go('won');
  }
  /** Carry on flying after a mission is complete. */
  stay() { this.mission = null; this.go('flight'); }

  readonly orbitCam = { yaw: 0.3, pitch: 0.16, dist: 46, frame: new Quaternion(), idle: 0, shake: 0 };
  readonly head = { yaw: 0, pitch: 0 };
  /** Binoculars: how much the view from inside is enlarged. */
  private zoom = 1;
  private camera(dt: number, live: boolean) {
    const s = this.ship, L = this.input.look, O = this.orbitCam, c = this.cam, A = s.around;
    const dx = L.x, dy = L.y;
    L.x = L.y = 0;
    if (this.view !== 'scope') L.tap = null;
    c.ref = s.ref;
    if (this.view === 'scope') {
      const T = this.scope, I = this.input, h = innerHeight / 2, speed = dt * h * 0.9;
      if (L.tap) { this.pickSky(L.tap.x, L.tap.y); L.tap = null; }
      T.update(s, dt, { x: dx - I.axis('turnLeft', 'turnRight') * speed, y: dy + I.axis('noseUp', 'noseDown') * speed, zoom: L.zoom, at: { x: (L.at.x - innerWidth / 2) / h, y: (h - L.at.y) / h } }, innerHeight, (t, o) => this.bearing(t, o), c);
      this.world.gaze = T.gaze && { ...T.gaze, filter: T.gaze.filter || (T.gaze.body === 0 && this.sunSeen > 1e-3) };
      this.world.home = c.ref !== s.ref || T.gaze?.star ? { body: s.ref, rel: a.copy(s.pos).negate().clone() } : null;
      L.zoom = 0;
      return;
    }
    if (this.view === 'chase') {
      if (L.zoom) O.dist = clamp(O.dist * Math.pow(1.14, L.zoom), 19, 320);
      if (dx || dy) { O.yaw -= dx * 0.0052; O.pitch = clamp(O.pitch + dy * 0.0045, -1.45, 1.5); O.idle = 0; } else O.idle += dt;
      // settle behind the ship again once it is under way and the mouse is still
      if (live && O.idle > 5 && !s.landed && (s.throttle > 0.02 || A.vSurf > 15) && !L.dragging) { O.yaw = Math.atan2(Math.sin(O.yaw), Math.cos(O.yaw)); O.yaw *= 1 - ease(0.7, dt); O.pitch += (0.16 - O.pitch) * ease(0.7, dt); }
      // near the ground the horizon stays level; in space the camera turns with the ship
      const f = a.set(0, 0, -1).applyQuaternion(s.quat), flat = b.copy(f).addScaledVector(A.up, -f.dot(A.up)), high = isOpen(s.body) ? Math.max(0, A.alt) : A.agl;
      const level = flat.lengthSq() > 0.02 && !s.light ? clamp(s.landed || s.mode === 'hover' ? 1.2 - high / 90000 : 0.75 - high / 40000, 0, 1) : 0;
      q.copy(s.quat);
      if (level > 0) { const keep = s.mode === 'hover' || s.landed ? 0 : 0.8; q.slerp(facing(flat.normalize().lerp(f, keep).normalize(), A.up, q2), level); }
      O.frame.slerp(q, this.snap > 0 ? 1 : ease(s.light ? 5 : 3.6, dt * (live ? clamp(this.rate, 1, 4) : 1)));
      const cp = Math.cos(O.pitch), off = b.set(Math.sin(O.yaw) * cp, Math.sin(O.pitch), Math.cos(O.yaw) * cp).multiplyScalar(O.dist).applyQuaternion(O.frame), up = a.set(0, 1, 0).applyQuaternion(O.frame), look = new Vector3().copy(s.pos).addScaledVector(up, O.dist * 0.07);
      c.pos.copy(look).add(off);
      // never under the ground
      const surf = this.world.surface(s.ref), g = { h: 0, size: 0 };
      if (surf && A.agl < 3000 && surf.groundAt(s.toBody(c.pos, new Vector3()), g) >= 0) { const r = c.pos.length(), low = s.body.radius + g.h + 1.6; if (r < low) c.pos.multiplyScalar(low / r); }
      facing(look.sub(c.pos).normalize(), up, c.quat);
      c.fov = this.settings.fov * (s.light ? 1 + 0.16 * clamp(Math.log10(Math.max(1, s.cruiseSpeed / 1e6)) / 3.5, 0, 1.4) : 1);
    } else {
      this.head.yaw = clamp(this.head.yaw - (dx * 0.0035) / this.zoom, -2, 2); this.head.pitch = clamp(this.head.pitch - (dy * 0.0035) / this.zoom, -0.9, 1.1);
      if (L.zoom) this.zoom = clamp(this.zoom * Math.pow(0.86, L.zoom), 1, 12);
      const eye = this.view === 'cockpit' ? a.set(EYE.x, EYE.y, EYE.z) : a.set(0, 0.4, -14.2);
      c.pos.copy(s.pos).add(eye.applyQuaternion(s.quat));
      c.quat.copy(s.quat).multiply(q.setFromAxisAngle(b.set(0, 1, 0), this.head.yaw)).multiply(q.setFromAxisAngle(b.set(1, 0, 0), this.head.pitch - (this.view === 'cockpit' ? 0.17 : 0)));
      c.fov = (this.settings.fov + 4) / this.zoom;
    }
    L.zoom = 0;
    // buffeting: air, engines and boost shake the picture a little
    const k = s.crashed || !live ? 0 : clamp(s.dynamic / 60000, 0, 1) * 0.5 + (s.fx.boost ? 0.25 : 0) + s.fx.main * 0.1 * (s.mode === 'main' ? 1 : 0.3);
    O.shake += (k - O.shake) * ease(5, dt);
    if (O.shake > 0.005) { const t = this.now * 40, z = O.shake * (this.view === 'chase' ? 0.0016 : 0.003); c.quat.multiply(q.set(Math.sin(t * 1.7) * z, Math.sin(t * 2.3 + 1) * z, Math.sin(t * 1.3 + 2) * z, 1).normalize()); }
  }

  private draw(dt: number, live: boolean, cmd: Commands) {
    const W = this.world, s = this.ship, w = innerWidth, h = innerHeight, A = s.around, rel = new Vector3().copy(s.pos).add(s.sky.pos[s.ref]).sub(s.sky.pos[this.cam.ref]).sub(this.cam.pos), scope = this.view === 'scope';
    W.resize(w, h, scope);
    // aberration follows real formulas below light speed; beyond it the picture just keeps narrowing
    const beta = s.light && !scope ? Math.tanh((s.cruiseSpeed / C) * 0.8) * (s.mode === 'star' ? 0.6 : 0.93) : 0;
    W.beta.copy(s.forward).multiplyScalar(beta);
    W.place(s.sky, this.cam);
    const gone = !!s.crashed, inside = this.view !== 'chase';
    this.model.inside = this.view === 'cockpit' && !gone;
    this.model.update(rel, s.quat, s.gear, this.now, { main: s.fx.main, lift: s.fx.lift, lamps: true });
    if (gone || this.view === 'nose' || scope) this.model.hide(gone || scope);
    W.post.final.u.uBlur.value = scope ? this.scope.blur : 0;
    const light = clamp(W.energyHere * (0.2 * (A.density > 0.02 ? 1 : 0.35)) * Math.max(0.02, W.sunHere.g), 0.004, 0.6);
    if (this.model.inside) { drawScreens(this); this.model.cockpit.update(this.model.matrix, { pitch: cmd.pitch, yaw: cmd.yaw, roll: cmd.roll, throttle: s.throttle }, light); }
    const lamp = s.gear > 0.5 && !gone && W.sunHere.g < 0.35 ? 1.4 * (1 - W.sunHere.g / 0.35) : 0;
    W.solid.uLampOn.value = lamp;
    if (lamp) { W.solid.uLampPos.value.set(0, -1.6, -9).applyQuaternion(s.quat).add(rel); W.solid.uLampDir.value.set(0, -0.5, -0.86).normalize().applyQuaternion(s.quat); }
    this.built.update(s.sky, s.t, i => W.surface(i), i => W.visuals[i].rel, this.now);
    const V = W.visuals[s.ref];
    this.rocks.update(s.body, W.surface(s.ref), V.rel, s.sky.rot[s.ref], A.agl);
    W.post.final.u.uDim.value = this.dim * this.dim * (3 - 2 * this.dim);
    const hot = clamp((s.skin - 900) / 1300, 0, 1.3) * (s.heat > 2e4 ? 1 : 0);
    W.post.final.u.uHeat.value.w = this.view === 'cockpit' ? hot * 0.8 : 0;
    this.sunSeen = 1;
    const flow = a.copy(A.surfaceVel).normalize().applyQuaternion(q.copy(s.quat).invert()), low = s.groundKnown && A.agl < 40 && s.body.kind === 'rock' && !s.landed;
    const vel = s.light ? s.vel : s.mate ? b.copy(s.vel).sub(s.mate.vel) : A.surfaceVel, tint = W.solid.uGround.value, sun = W.solid.uSunLight.value;
    W.blind = this.loading < 1;
    W.render(s.sky, dt, this.now, this.snap > 0, rel, () => {
      this.model.glow.update(this.model.matrix, {
        time: this.now, dt: live ? dt : 0, main: s.fx.main, lift: s.fx.lift, boost: s.fx.boost, cruise: s.light, pressure: A.pressure, heat: hot, flow, vel, speed: live && !this.frozen && !scope && (s.light || s.mate || A.agl < 12000 || A.density > 1e-4) ? vel.length() : 0, drive: s.mode, own: !inside && !gone, bright: (0.25 + 0.75 * clamp(W.sunHere.g, 0, 1)) * (s.light ? 0.6 : 0.4), blast: this.blast, at: rel,
        ground: low ? { up: A.up, below: new Vector3().copy(rel).addScaledVector(A.up, -A.agl), height: A.agl, color: new Vector3(tint.r * sun.r, tint.g * sun.g, tint.b * sun.b).multiplyScalar(0.32), vacuum: A.density < 0.001 } : null,
      });
      this.model.glow.render(W.renderer, W.post.lit, W.camera);
    });
    this.sunSeen = W.sunSeen(rel);
    if (this.blast > 0) this.blast = Math.max(0, this.blast - dt / 2.2);
    if (this.snap > 0) this.snap--;
    const air = clamp(A.pressure / 40, 0, 1);
    this.sound.update({ main: live ? s.fx.main : 0, lift: live ? s.fx.lift : 0, rcs: live ? clamp(Math.abs(s.fx.rcs.x) + Math.abs(s.fx.rcs.y) + Math.abs(s.fx.rcs.z), 0, 1) : 0, wind: live ? clamp(Math.sqrt(s.dynamic / 30000), 0, 1) : 0, drive: live && s.light ? 0.5 + 0.5 * s.throttle : 0, pitch: s.light ? clamp(Math.log10(Math.max(1, s.cruiseSpeed / 1e4)) / 5.5, 0, 1) : 0, inside, air, quiet: gone || (live && this.frozen) });
    drawSymbols(this, w, h, live || this.screen === 'pause' || this.screen === 'map');
  }

  /** What the autopilot is doing, in words. */
  get pilotText() { return this.pilot.on ? PHASE_TEXT[this.pilot.phase] : ''; }
  get date() { return dateFromSeconds(this.ship.t); }
  siteTargets(body: number) { return body; }
}
export { KEYS, LEVELS, siteTarget };
