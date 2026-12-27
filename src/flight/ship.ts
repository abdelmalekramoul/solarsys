import { Quaternion, Vector3 } from 'three';
import { AU, C, G0, clamp, ease } from '../core/constants.ts';
import { BODIES, type BodyDef } from '../astro/bodies.ts';
import { Sky } from '../astro/ephemeris.ts';
import { SOI, dominantBody, gravity } from '../astro/gravity.ts';
import { insideOf, isOpen, type Depth } from '../astro/inside.ts';
import { LIGHT_YEAR, REACH, STARS, becomeStar, starName } from '../astro/stars.ts';

/** Two ways to fly close to a world, and four light drives. */
export type LightMode = 'cruise' | 'fast' | 'super' | 'star';
export type Mode = 'main' | 'hover' | LightMode;
export const isLight = (m: Mode): m is LightMode => m !== 'main' && m !== 'hover';
export type Hold = 'steady' | 'prograde' | 'retrograde' | 'normal' | 'antinormal' | 'out' | 'in' | 'target' | 'level' | 'free';

/** What the pilot (or the autopilot) is asking for this moment, -1 to 1. Nose up, turn right, roll right, up, right are positive. */
export interface Commands { pitch: number; yaw: number; roll: number; lift: number; side: number; throttle: number; boost: boolean; brake: boolean }

/** Speed limits for each level. The level is only ever changed by hand (or by the autopilot). */
export const LEVELS: Record<Mode, number[]> = {
  main: [1, 2.5, 5, 10, 15, 20, 30, 45, 60, 90], // m/s2
  hover: [5, 15, 40, 80, 150, 250, 400, 700, 1200, 2000], // m/s
  cruise: Array.from({ length: 20 }, (_, i) => 1e4 * Math.pow((10 * C) / 1e4, i / 19)), // m/s, up to ten times light speed
  fast: Array.from({ length: 10 }, (_, i) => (i + 1) * 10 * C), // 10 to 100 times light speed
  super: Array.from({ length: 10 }, (_, i) => (i + 1) * 100 * C), // 100 to 1000 times light speed
  star: Array.from({ length: 10 }, (_, i) => 1e4 * C * Math.pow(1000, i / 9)), // up to ten million times: a minute to the nearest stars
};
export const BOOST = 1.5;
/** What limits the drive when the ship is as far from the Sun as it can go. */
export const EDGE = 'the edge of your range';

export const SHIP = {
  name: 'Petrel', mass: 62000, length: 27,
  /** Wheels: nose, left, right. */
  feet: [new Vector3(0, -3.05, -8.2), new Vector3(-4.1, -3.05, 4.6), new Vector3(4.1, -3.05, 4.6)],
  /** Parts that should never touch the ground. */
  hull: [new Vector3(0, -0.8, -13), new Vector3(0, -1.5, -4), new Vector3(0, -1.2, 11), new Vector3(-9, -0.4, 7), new Vector3(9, -0.4, 7), new Vector3(0, 2.6, 6)],
  /** Turning effort, rad/s2, and fastest turn, rad/s: pitch, yaw, roll. */
  twist: new Vector3(0.9, 0.6, 1.8), spin: new Vector3(0.75, 0.5, 1.5),
  hoverPush: 28, sidePush: 9, wing: 165,
};

export interface Ground { h: number; normal: Vector3; size: number }
/** Looks up the ground below a point in body axes. Returns false while it is still loading. */
export type GroundFn = (body: number, p: Vector3, out: Ground) => boolean;

/** A circle the computer holds the ship on. `fixed` turns with the world below, like a television satellite. */
export interface Keep { fixed: boolean; natural: boolean; radius: number; place: Vector3; axis: Vector3; rate: number }

/** What the landing computer does while it is on: straight up, or down to `spot` (a direction in axes that turn with the world), or straight down. */
export interface Glide { up: boolean; spot: Vector3 | null }

/** Fastest speed that still stops within `d` metres when braking with `a`. `b` makes the end soft. */
export const slowTo = (d: number, a: number, b: number) => Math.sqrt(b * b + 2 * a * Math.max(0, d)) - b;

/** How low the autopilot takes the light drive: down to where the air gets thick, but above the mountains. */
const LOW = BODIES.map(b => (b.kind === 'rock' && b.air ? Math.min(b.air.top, Math.max(25000, b.air.scaleHeight * Math.log(Math.max(b.air.density, 1e-9)))) : 0));

/** Height of a circle that turns once a day, from the centre, and whether gravity alone can hold a ship there. */
export function dayOrbit(i: number): { radius: number; natural: boolean } {
  const b = BODIES[i], w = (Math.abs(b.spin[3]) * Math.PI) / 180 / 86400, r = Math.cbrt(b.gm / (w * w));
  const natural = r > b.radius * 1.05 && r < SOI[i] * 0.6;
  return { natural, radius: natural ? r : Math.min(b.radius * 1.6 + (b.air?.top ?? 0) * 0.3, b.radius + 2e7) };
}

export interface Surroundings { /** Share of the radius when inside a world without ground, otherwise 1, and what it is like there. */ inside: number; depth: Depth | null; body: BodyDef; alt: number; agl: number; up: Vector3; surfaceVel: Vector3; vSurf: number; climb: number; density: number; pressure: number; mach: number; soundSpeed: number; g: number }

const v1 = new Vector3(), v2 = new Vector3(), v3 = new Vector3(), v4 = new Vector3(), q1 = new Quaternion(), qi = new Quaternion();
const k1 = new Vector3(), k2 = new Vector3(), k3 = new Vector3(), k4 = new Vector3(), p2 = new Vector3(), p3 = new Vector3(), p4 = new Vector3(), w2 = new Vector3(), w3 = new Vector3(), w4 = new Vector3();

export class Ship {
  /** The world that motion is measured against. */
  ref = 0;
  /** Position and velocity from the centre of `ref`, in axes that do not turn. */
  readonly pos = new Vector3();
  readonly vel = new Vector3();
  readonly quat = new Quaternion();
  /** Spin in the ship's own axes, rad/s. */
  readonly omega = new Vector3();
  t = 0;

  mode: Mode = 'main';
  level: Record<Mode, number> = { main: 4, hover: 3, cruise: 8, fast: 3, super: 3, star: 5 };
  hold: Hold = 'steady';
  throttle = 0;
  gearDown = true;
  gear = 1;
  landed = false;
  /** Pose in body axes while parked. */
  private parkPos = new Vector3();
  private parkQuat = new Quaternion();
  private still = 0;

  hullHealth = 100;
  /** Skin temperature in kelvin and heat arriving in W/m2. */
  skin = 280;
  heat = 0;
  gForce = 1;
  dynamic = 0;
  crashed: string | null = null;
  /** Speed of the light drive, m/s. */
  cruiseSpeed = 0;
  /** Name of the world that is limiting the light drive, if any. */
  limitedBy: string | null = null;
  /** 0 to 1: how hard each engine is working, for sound and flames. */
  readonly fx = { main: 0, lift: 0, rcs: new Vector3(), boost: false, contact: 0, slip: 0 };
  readonly around: Surroundings = { inside: 1, depth: null, body: BODIES[0], alt: 1e12, agl: 1e12, up: new Vector3(0, 1, 0), surfaceVel: new Vector3(), vSurf: 0, climb: 0, density: 0, pressure: 0, mach: 0, soundSpeed: 340, g: 0 };
  targetDir: Vector3 | null = null;
  /** A station close by: braking and drifting are then measured against it instead of the ground. */
  mate: { pos: Vector3; vel: Vector3 } | null = null;
  /** Auto orbit, while it is on. */
  keep: Keep | null = null;
  glide: Glide | null = null;
  /** The autopilot is flying: it is quicker than hands, and may come closer to a world. */
  guided = false;
  /** How far the world or the orbit carried the ship round in the last step, for the camera. */
  readonly carried = new Quaternion();
  /** The light drive can ride along with a moving target. */
  readonly ride = new Vector3();
  invincible = false;
  events: { type: 'touchdown' | 'scrape' | 'crash' | 'mode' | 'heat' | 'liftoff' | 'enter' | 'adrift' | 'star' | 'edge'; value: number }[] = [];

  readonly sky = new Sky();
  private ground: GroundFn;
  private g: Ground = { h: 0, normal: new Vector3(0, 1, 0), size: 0 };
  groundKnown = false;

  constructor(ground: GroundFn) { this.ground = ground; }

  get body() { return BODIES[this.ref]; }
  get limit() { return LEVELS[this.mode][this.level[this.mode] - 1] * (!this.guided ? 1 : this.mode === 'super' ? 20 : this.mode === 'star' ? 5 : 1); }
  get light() { return isLight(this.mode); }
  get forward() { return new Vector3(0, 0, -1).applyQuaternion(this.quat); }
  get upAxis() { return new Vector3(0, 1, 0).applyQuaternion(this.quat); }

  setLevel(n: number) { this.level[this.mode] = clamp(Math.round(n), 1, LEVELS[this.mode].length); }

  /** Places the ship and measures everything afresh. */
  teleport(ref: number, pos: Vector3, vel: Vector3, quat: Quaternion, t: number) {
    if (ref) this.goHome(0); // the planets belong to the Sun
    this.atEdge = false;
    this.ref = ref; this.pos.copy(pos); this.vel.copy(vel); this.quat.copy(quat); this.omega.set(0, 0, 0); this.t = t;
    this.throttle = 0; this.landed = false; this.crashed = null; this.hullHealth = 100; this.skin = 280; this.heat = 0; this.cruiseSpeed = 0; this.still = 0;
    this.mode = 'main'; this.hold = 'steady'; this.keep = null; this.glide = null; this.guided = false; this.carried.identity(); this.events.length = 0;
    this.sky.t = NaN;
    this.sky.update(t);
    this.measure();
    this.gear = this.gearDown ? 1 : 0;
  }

  /** Velocity of the turning ground and air at the ship. */
  airVelocity(out: Vector3): Vector3 { return out.crossVectors(this.sky.omega[this.ref], this.pos); }

  toBody(p: Vector3, out: Vector3): Vector3 { return out.copy(p).applyQuaternion(qi.copy(this.sky.rot[this.ref]).invert()); }

  measure() {
    const a = this.around, b = this.body, r = this.pos.length();
    a.body = b;
    a.up.copy(this.pos).divideScalar(r || 1);
    // gas planets are visibly flattened
    let R = b.radius;
    if (b.squash) { const s = this.toBody(a.up, v1).y; R = b.radius / Math.sqrt(1 - s * s + (s * s) / (b.squash * b.squash)); }
    a.alt = r - R;
    this.groundKnown = b.kind === 'rock' && a.alt < Math.max(60000, b.radius * 0.6) && this.ground(this.ref, this.toBody(this.pos, v1), this.g);
    a.agl = this.groundKnown ? a.alt - this.g.h : isOpen(b) ? 1e9 : a.alt; // no ground, so nothing to hit
    a.inside = isOpen(b) && a.alt < 0 ? r / R : 1;
    a.depth = a.inside < 1 ? insideOf(b, a.inside) : null;
    a.surfaceVel.copy(this.vel).sub(this.airVelocity(v1));
    a.vSurf = a.surfaceVel.length();
    a.climb = a.surfaceVel.dot(a.up);
    const air = b.air;
    if (air && a.alt < air.top) {
      const k = Math.exp(-Math.max(-air.scaleHeight, a.alt) / air.scaleHeight);
      a.density = air.density * k; a.pressure = air.pressure * k;
      a.soundSpeed = Math.sqrt(1.35 * (a.pressure * 1000) / Math.max(a.density, 1e-12));
      a.mach = a.vSurf / a.soundSpeed;
    } else a.density = a.pressure = a.mach = 0;
    a.g = gravity(this.ref, this.pos, this.sky, v1).length();
  }

  canCruise(): string | null {
    const a = this.around, b = this.body;
    if (this.landed) return 'Take off first.';
    if (isOpen(b)) return null;
    const min = this.cruiseFloor(b);
    return a.alt < min ? `Climb above ${Math.round(min / 1000)} km to use the light drive.` : null;
  }
  /** Lowest height for an orbit. */
  orbitFloor(b: BodyDef) { return b.air ? b.air.top * (b.kind === 'gas' ? 0.6 : 1) : b.radius < 5e5 ? 1500 : 12000; }
  /** Lowest height for the light drive. */
  cruiseFloor(b: BodyDef) { return (this.guided && LOW[BODIES.indexOf(b)]) || this.orbitFloor(b); }
  /** Speed at which the air heats the hull this much, W/m2. */
  hottest(heat: number) { const d = this.around.density; return d > 0 ? Math.cbrt(heat / (1.74e-4 * Math.sqrt(d / 0.9))) : Infinity; }

  /** Returns why the change was refused, or null. */
  setMode(m: Mode): string | null {
    if (m === this.mode) return null;
    if (isLight(m)) {
      const no = this.canCruise();
      if (no) return no;
      this.keep = null;
      this.events.push({ type: 'mode', value: 0 });
      if (this.light) { // change gear without slowing down
        this.throttle = clamp((this.throttle * this.limit) / LEVELS[m][this.level[m] - 1], this.throttle > 0.5 ? 1 : 0, 1);
        this.mode = m;
        return null;
      }
      this.cruiseSpeed = Math.max(100, this.vel.length());
    }
    if (m === 'hover') {
      const a = this.around;
      if (a.alt > Math.max(120000, this.body.radius * 0.35)) return `Too high to hover. Come closer to ${this.body.name}.`;
    }
    const was = this.mode;
    this.keep = null;
    this.glide = null;
    this.ride.set(0, 0, 0);
    this.mode = m;
    this.throttle = 0;
    if (isLight(was)) this.leaveCruise();
    this.events.push({ type: 'mode', value: 0 });
    return null;
  }

  /** The light drive lets go of the ship in a circular orbit, or at rest far from any world. */
  private leaveCruise() {
    const b = this.body, r = this.pos.length(), dir = this.forward, up = v1.copy(this.pos).divideScalar(r);
    this.cruiseSpeed = 0;
    if (isOpen(b) && r < b.radius * 1.001) { this.airVelocity(this.vel); return; } // inside a world: come to rest in it
    if (r > SOI[this.ref] * 0.5 && this.ref !== 0) { this.vel.set(0, 0, 0); return; }
    const flat = dir.addScaledVector(up, -dir.dot(up));
    if (flat.lengthSq() < 0.01) flat.crossVectors(this.sky.omega[this.ref], this.pos);
    if (flat.lengthSq() < 1e-20) flat.set(1, 0, 0).cross(up);
    this.vel.copy(flat.normalize()).multiplyScalar(Math.sqrt(b.gm / r));
  }

  /** Moves everything forward. Long steps are fine while only gravity acts; with engines on, call it often. */
  step(dt: number, cmd: Commands) {
    this.events.length = 0;
    this.carried.identity();
    const wasInside = this.around.inside;
    this.gear += clamp((this.gearDown ? 1 : 0) - this.gear, -Math.abs(dt) / 2.2, Math.abs(dt) / 2.2);
    this.fx.boost = cmd.boost;
    if (this.crashed) return;
    if (this.keep && (this.throttle > 0.02 || cmd.lift || cmd.side || cmd.boost || this.mode !== 'main')) { this.keep = null; this.events.push({ type: 'adrift', value: 0 }); }
    if (this.landed) this.parked(dt, cmd);
    else if (this.keep) { this.swing(dt, cmd); this.circle(dt); }
    else if (this.light) this.cruise(dt, cmd);
    else {
      this.swing(dt, cmd);
      if (this.quiet(cmd) && dt > 0.05) this.coast(dt);
      else {
        const h = this.around.agl < 60 || this.gear < 1 && this.around.agl < 40 ? 1 / 240 : 1 / 100, n = Math.max(1, Math.ceil(dt / h));
        const t0 = this.t;
        for (let i = 0; i < n && !this.crashed && !this.landed; i++) this.push(dt / n, cmd, (i + 1) / n === 1 || i % 8 === 7, t0 + (dt * (i + 1)) / n);
      }
    }
    this.sky.update(this.t);
    if (!this.keep && !this.landed) { this.changeRef(); this.changeStar(); }
    this.measure();
    if ((wasInside < 1) !== (this.around.inside < 1)) this.events.push({ type: 'enter', value: this.around.inside < 1 ? 1 : 0 });
    this.warm(Math.abs(dt));
  }

  /** Jumps to another moment. The ship keeps its place next to the world it is at. */
  setTime(t: number) {
    const was = this.sky.rot[this.ref].clone();
    this.t = t;
    this.sky.update(t);
    if (this.landed) this.parked(0, { pitch: 0, yaw: 0, roll: 0, lift: 0, side: 0, throttle: 0, boost: false, brake: false });
    else if (this.keep?.fixed) this.circle(0);
    else if (this.around.alt < Math.max(3e5, this.body.radius * 0.2) && this.ref) { // low down, stay over the same ground
      const q = this.sky.rot[this.ref].clone().multiply(was.invert());
      this.pos.applyQuaternion(q); this.vel.applyQuaternion(q); this.quat.premultiply(q);
    }
    this.changeRef();
    this.measure();
  }

  // ---- auto orbit ----------------------------------------------------------------------------

  /** Holds a circle from here on: over one place on the ground, or around the world in the direction of flight. */
  startKeep(fixed: boolean, axis?: Vector3) {
    if (this.light || this.mode === 'hover') this.setMode('main');
    const r = this.pos.length(), b = this.body, day = dayOrbit(this.ref);
    this.throttle = 0; this.landed = false; this.hold = 'steady'; this.omega.set(0, 0, 0);
    const turn = axis ? axis.clone() : new Vector3().crossVectors(this.pos, this.vel);
    if (turn.lengthSq() < 1e-6) turn.set(0, 1, 0).applyQuaternion(this.sky.rot[this.ref]);
    this.keep = {
      fixed, radius: r, natural: !fixed || (day.natural && Math.abs(r / day.radius - 1) < 0.002),
      place: this.toBody(this.pos, new Vector3()), axis: turn.normalize(), rate: Math.sqrt(b.gm / r) / r,
    };
    this.circle(0);
  }
  private circle(dt: number) {
    const k = this.keep!;
    if (k.fixed) {
      const was = q1.copy(this.sky.rot[this.ref]).invert();
      this.t += dt;
      this.sky.update(this.t);
      this.carried.copy(this.sky.rot[this.ref]).multiply(was);
      this.pos.copy(k.place).applyQuaternion(this.sky.rot[this.ref]);
      this.airVelocity(this.vel);
    } else {
      this.t += dt;
      this.carried.setFromAxisAngle(k.axis, (k.rate * dt) % (Math.PI * 2));
      this.pos.applyQuaternion(this.carried).addScaledVector(k.axis, -this.pos.dot(k.axis)).setLength(k.radius);
      this.vel.crossVectors(k.axis, this.pos).multiplyScalar(k.rate);
    }
    this.quat.premultiply(this.carried).normalize();
    this.fx.main *= 0.9; this.fx.lift *= 0.9;
    this.gForce += (0 - this.gForce) * 0.1;
    this.dynamic = 0;
  }

  /** True when only gravity acts, so time can run fast. */
  quiet(cmd: Commands) { return this.throttle === 0 && !cmd.lift && !cmd.side && !cmd.boost && this.mode === 'main' && this.around.density < 1e-10 && this.around.agl > 4000; }

  /** Changes the star in the middle without moving anything else. */
  goHome(star: number) { if (star !== this.sky.home) { this.sky.move(star); this.skyB.move(star); this.mid.move(star); becomeStar(star); } }
  /** Distance at which the Sun would look as bright as this star does. */
  get sunAway() { return v4.copy(this.pos).add(this.sky.pos[this.ref]).length() / Math.sqrt(STARS[this.sky.home].L); }
  /** Place of the ship in light-years from the Sun. */
  place(out: Vector3) { return out.copy(this.pos).add(this.sky.pos[this.ref]).divideScalar(LIGHT_YEAR).add(STARS[this.sky.home].at); }

  /** Between the stars: measure from the nearest one. */
  private changeStar() {
    if (this.ref || this.pos.length() < 5 * AU) return;
    const p = this.place(v1), was = this.sky.home;
    let best = was, gap = (this.pos.length() / LIGHT_YEAR) * 0.8;
    STARS.forEach((s, k) => { const d = s.at.distanceTo(p); if (d < gap) { gap = d; best = k; } });
    if (best === was) return;
    this.pos.sub(this.sky.star(best, v2));
    this.goHome(best);
    this.sky.update(this.t);
    this.events.push({ type: 'star', value: best });
  }

  private changeRef() {
    const p = v1.copy(this.pos).add(this.sky.pos[this.ref]);
    const n = dominantBody(p, this.sky);
    if (n === this.ref) return;
    // a little stickiness, so that the reference does not flicker at the border
    if (SOI[n] > SOI[this.ref] && this.pos.length() < SOI[this.ref] * 1.02) return;
    this.pos.copy(p).sub(this.sky.pos[n]);
    this.vel.add(this.sky.vel[this.ref]).sub(this.sky.vel[n]);
    if (this.light) this.vel.copy(this.forward).multiplyScalar(this.cruiseSpeed);
    this.ref = n;
  }

  // ---- turning -------------------------------------------------------------------------------

  /** Turns in small steps, and by hand never so fast that nobody could steer. */
  private swing(dt: number, cmd: Commands) {
    const hands = Math.abs(cmd.pitch) + Math.abs(cmd.yaw) + Math.abs(cmd.roll) > 0.02, all = Math.min(Math.abs(dt), hands ? 0.4 : 4), n = Math.max(1, Math.ceil(all * 30 - 0.01));
    for (let i = 0; i < n; i++) this.turn(all / n, cmd);
  }
  private turn(dt: number, cmd: Commands) {
    const hands = Math.abs(cmd.pitch) + Math.abs(cmd.yaw) + Math.abs(cmd.roll) > 0.02;
    const goal = v1.set(cmd.pitch * SHIP.spin.x, -cmd.yaw * SHIP.spin.y, -cmd.roll * SHIP.spin.z);
    let assist = true;
    if (!hands) {
      const dir = this.holdDirection(v2);
      if (dir) this.aim(dir, goal);
      else if (this.mode === 'hover' && this.fx.contact && this.throttle < 0.02 && cmd.lift <= 0) assist = false; // let the wheels find the slope
      else if (this.mode === 'hover') this.level3(goal);
      else if (this.hold === 'free') assist = false;
      else if (this.around.density > 1e-9) goal.add(v3.crossVectors(this.pos, this.vel).divideScalar(this.pos.lengthSq()).applyQuaternion(qi.copy(this.quat).invert())); // follow the curve of the world
    } else if (this.mode === 'hover' && !cmd.roll) {
      // keep the wings level while steering, banking gently into turns
      const u = v3.copy(this.around.up).applyQuaternion(qi.copy(this.quat).invert());
      const bank = cmd.yaw * 0.3 * clamp(this.around.vSurf / 60, 0, 1);
      goal.z = clamp((Math.atan2(-u.x, u.y) - bank) * 2.2, -1, 1);
    }
    const f = this.fx.rcs;
    f.set(0, 0, 0);
    for (const ax of ['x', 'y', 'z'] as const) {
      const max = SHIP.twist[ax] * (this.guided ? 3 : 1) * dt;
      const d = hands || assist ? clamp(goal[ax] - this.omega[ax], -max, max) : 0;
      this.omega[ax] += d;
      f[ax] = max > 0 ? d / max : 0;
    }
    this.spin(dt);
  }
  private spin(dt: number) {
    const w = this.omega.length();
    if (w > 1e-7) this.quat.multiply(q1.setFromAxisAngle(v3.copy(this.omega).divideScalar(w), w * dt)).normalize();
  }

  /** Turn rates that swing the nose onto a direction and stop there. */
  aim(dir: Vector3, out: Vector3, up?: Vector3) {
    const d = v3.copy(dir).applyQuaternion(qi.copy(this.quat).invert());
    const off = Math.acos(clamp(-d.z, -1, 1)), side = Math.hypot(d.x, d.y);
    const [k, fast, near] = this.guided ? [3, 2, 5] : [1, 1, 2.6]; // the autopilot swings the ship round faster
    const rate = (e: number, acc: number, max: number) => Math.sign(e) * Math.min(max * fast, Math.sqrt(2 * acc * k * 0.55 * Math.abs(e)), Math.abs(e) * near);
    const px = side > 1e-6 ? (d.y / side) * off : off > 1 ? off : 0, py = side > 1e-6 ? (-d.x / side) * off : 0;
    out.set(rate(px, SHIP.twist.x, SHIP.spin.x), rate(py, SHIP.twist.y, SHIP.spin.y), 0);
    if (up && off < 0.5) {
      const u = v3.copy(up).applyQuaternion(qi);
      out.z = rate(Math.atan2(-u.x, u.y), SHIP.twist.z, SHIP.spin.z * 0.6);
    }
  }
  /** Turn rates that bring the ship level with the horizon. */
  private level3(out: Vector3) {
    const u = v3.copy(this.around.up).applyQuaternion(qi.copy(this.quat).invert());
    const roll = Math.atan2(-u.x, u.y), pitch = Math.atan2(-u.z, Math.hypot(u.x, u.y));
    out.z = clamp(roll * 2, -0.9, 0.9);
    out.x = this.throttle < 0.02 || this.around.agl < 25 ? clamp(-pitch * 1.6, -0.5, 0.5) : 0;
  }

  holdDirection(out: Vector3): Vector3 | null {
    const orbital = this.around.alt > 40000 || !this.body.air, v = orbital && this.mode === 'main' ? this.vel : this.around.surfaceVel;
    switch (this.hold) {
      case 'prograde': case 'retrograde':
        if (v.lengthSq() < 0.25) return null;
        return out.copy(v).normalize().multiplyScalar(this.hold === 'prograde' ? 1 : -1);
      case 'normal': case 'antinormal': return out.crossVectors(this.pos, this.vel).normalize().multiplyScalar(this.hold === 'normal' ? 1 : -1);
      case 'out': return out.copy(this.around.up);
      case 'in': return out.copy(this.around.up).negate();
      case 'level': out.copy(v.lengthSq() > 100 ? v : this.forward); out.addScaledVector(this.around.up, -out.dot(this.around.up)); return out.lengthSq() > 1e-6 ? out.normalize() : null;
      case 'target': return this.targetDir ? out.copy(this.targetDir) : null;
      default: return null;
    }
  }

  // ---- the landing computer ------------------------------------------------------------------

  private readonly brake = new Vector3();
  /**
   * The speed over the ground that brings the ship to its spot soonest: fast for as long as possible, then one strong and even push that ends at the wheels.
   * Leaves the push it takes to follow that speed in `brake`.
   */
  private guide(rel: Vector3, out: Vector3): Vector3 {
    const DOWN = 90, SOFT = 55, ACROSS = 60, EASY = 50, SLOPE = 0.35, up = this.around.up, G = this.glide!, brake = this.brake.set(0, 0, 0);
    if (G.up) return out.copy(up).multiplyScalar(Math.min(6000, this.hottest(1.5e5)));
    const h = Math.max(0, this.around.agl - SHIP_REST), way = w3.set(0, 0, 0);
    let d = 0, along = 0;
    if (G.spot) { way.copy(G.spot).applyQuaternion(this.sky.rot[this.ref]); way.addScaledVector(up, -way.dot(up)); d = way.length() * this.pos.length(); way.normalize(); }
    const low = h < 1.5 && d < 12 ? 0 : clamp(SLOPE * (d - 4), 0, 4500), climbs = low > 0 && low < 4500 ? SLOPE : 0; // stays above a slope that leads down to the spot
    if (d > 0.2) {
      along = slowTo(d, ACROSS, EASY) * clamp(h - 0.4, 0, 1);
      if (low > 3) along *= clamp(h / (low * 0.4), 0, 1);
      if (d > 300) { const nose = w4.set(0, 0, -1).applyQuaternion(this.quat); along *= clamp((nose.addScaledVector(up, -nose.dot(up)).normalize().dot(way) - 0.4) * 2, 0.1, 1); } // nose first
    }
    const gap = h - low, fall = slowTo(gap, DOWN, SOFT), vz = (gap > 0 ? -0.7 - fall : slowTo(-gap, ACROSS, EASY)) - climbs * along;
    out.copy(way).multiplyScalar(along).addScaledVector(up, vz);
    brake.copy(up).multiplyScalar((clamp(-rel.dot(up) - climbs * along, 0, fall) * DOWN) / (SOFT + fall)).addScaledVector(way, (-clamp(rel.dot(way), 0, along) * ACROSS) / (EASY + along));
    const v = out.length(), steep = v > 1 ? clamp(-vz / v, 0, 1) : 0, top = this.hottest(1.5e5 + 3e5 * steep * steep); // flat to the wind the dark belly takes more heat
    return v > top ? out.multiplyScalar(top / v) : out;
  }

  // ---- flying with engines, air and ground ---------------------------------------------------

  private acc = new Vector3();
  private push(dt: number, cmd: Commands, full: boolean, t: number) {
    this.t = t;
    if (full) this.sky.update(t); else if (this.around.agl < 100) this.sky.turn(this.ref, t);
    const a = this.around, up = a.up.copy(this.pos).normalize(), acc = this.acc;
    gravity(this.ref, this.pos, this.sky, acc);
    const g0 = v4.copy(acc);
    const airV = this.airVelocity(v1), rel = v2.copy(this.vel).sub(airV);
    const felt = v3.set(0, 0, 0); // everything except gravity
    const kick = cmd.boost ? BOOST : 1;

    if (this.mode === 'main') {
      const th = cmd.boost ? BOOST : this.throttle;
      this.fx.main = ease(6, dt) * (Math.min(1, th) * (0.35 + 0.65 * Math.sqrt(this.limit / 90)) - this.fx.main) + this.fx.main;
      felt.set(cmd.side * (this.mate ? 2 : SHIP.sidePush), cmd.lift * (this.mate ? 2 : 14), -th * this.limit).applyQuaternion(this.quat);
      this.fx.lift = Math.abs(cmd.lift) * 0.5;
      if (cmd.brake) {
        const slip = this.mate ? p2.copy(this.vel).sub(this.mate.vel) : p2.copy(rel);
        if (this.mate || a.agl < 20000) felt.addScaledVector(slip, -clamp(SHIP.sidePush / Math.max(slip.length(), 1e-3), 0, 1.5));
      }
    } else {
      // hover: the flight computer balances gravity and flies the speed you ask for
      const nose = p2.set(0, 0, -1).applyQuaternion(this.quat), agl = isOpen(this.body) ? 40000 : a.agl;
      const top = this.limit * kick, soft = Math.max(6, 25 + agl * 1.1);
      const want = p3.copy(nose).multiplyScalar((cmd.boost ? 1 : this.throttle) * Math.min(top, soft));
      want.addScaledVector(p4.set(1, 0, 0).applyQuaternion(this.quat), cmd.side * Math.min(20, 3 + agl * 0.2));
      const high = 2.5 + Math.max(0, agl) * 0.22;
      let vz = cmd.lift * (cmd.lift > 0 ? clamp(high, 2.5, 260) * clamp(this.limit / 150, 1, 4) : Math.min(high, Math.sqrt(60 * Math.max(agl, 1)) + 2.5, Math.max(260 * clamp(this.limit / 250, 1, 6), this.limit < 1500 ? 0 : Math.sqrt(60 * Math.max(a.agl - 50000, 0)))));
      if (a.density > 0) vz = Math.max(vz, -Math.cbrt(9e4 / (1.74e-4 * Math.sqrt(a.density / 0.9)))); // not so fast that thick air burns the hull
      const down = want.dot(up) + vz, floor = -(0.9 + Math.max(0, agl - SHIP_REST) * 0.42);
      if (down < floor) vz += floor - down; // always arrives softly
      want.addScaledVector(up, vz);
      const G = this.glide;
      if (G) this.guide(rel, want);
      const idle = this.throttle < 0.02 && cmd.lift <= 0 && !cmd.side && agl < SHIP_REST + 0.35 && (!G || want.dot(up) < 0);
      const need = want.sub(rel).multiplyScalar(idle ? 0 : G ? 3 : 1.7);
      const lim = G ? 115 : SHIP.hoverPush * (1 + Math.min(2, this.limit / 500)) * kick;
      if (G && !idle) need.add(this.brake);
      if (G && need.length() > lim) { // stopping before the ground comes first
        const most = G.up || rel.dot(up) < -30 ? lim : lim * 0.65, z = need.dot(up), lift = clamp(z, -most, most);
        need.addScaledVector(up, -z).clampLength(0, Math.sqrt(lim * lim - lift * lift)).addScaledVector(up, lift);
      }
      if (need.length() > lim) need.setLength(lim);
      if (idle) need.addScaledVector(up, -0.6 - a.g * 0.35);
      felt.copy(need).sub(g0);
      if (felt.length() > 3 * lim + a.g) felt.setLength(3 * lim + a.g);
      const fwd = Math.max(0, felt.dot(nose));
      this.fx.main += ease(5, dt) * (clamp(fwd / 40 + this.throttle * 0.25, 0, 1) - this.fx.main);
      this.fx.lift += ease(8, dt) * (clamp((felt.dot(up) / Math.max(a.g, 1)) * 0.45 + 0.15, 0.1, 1) - this.fx.lift);
    }

    // air: drag on every side, and lift from the flat belly
    a.density = this.body.air && this.pos.length() - this.body.radius < this.body.air.top ? this.body.air.density * Math.exp(-Math.max(-this.body.air.scaleHeight, a.alt) / this.body.air.scaleHeight) : 0;
    if (a.density > 1e-9) {
      const s = rel.length();
      p2.copy(rel).applyQuaternion(qi.copy(this.quat).invert());
      const half = (0.5 * a.density * s) / SHIP.mass, sup = clamp((s / a.soundSpeed - 0.8) / 0.4, 0, 1);
      p3.set(-p2.x * half * 90, -p2.y * half * SHIP.wing * (4.2 - 2.4 * sup), -p2.z * half * (3.4 + 6 * sup + this.gear * 6));
      // no maths trick may push harder than it takes to stop the air relative to the ship
      const most = s / dt / 2;
      if (p3.length() > most) p3.setLength(most);
      if (this.mode !== 'hover') {
        felt.add(p3.applyQuaternion(this.quat));
        // the tail keeps the nose pointing into the wind
        const vane = clamp(half * 5, 0, 1.2) * dt;
        if (s > 20) { this.omega.x += clamp(p2.y / s, -1, 1) * vane * -0.35; this.omega.y += clamp(p2.x / s, -1, 1) * vane * -0.6; }
      } else felt.addScaledVector(p3.applyQuaternion(this.quat), Math.min(0.06, 6 / Math.max(p3.length(), 1e-6))); // the engines push through even the thickest air
      this.dynamic = 0.5 * a.density * s * s;
    } else this.dynamic = 0;

    if (this.groundKnown && this.pos.length() - this.body.radius - this.g.h < 45) this.touch(dt, felt, rel, cmd);
    acc.add(felt);
    this.gForce += ease(9, dt) * (felt.length() / G0 - this.gForce);
    this.vel.addScaledVector(acc, dt);
    this.pos.addScaledVector(this.vel, dt);
  }

  /** Springy landing legs, sliding friction, and damage when anything else touches. */
  private touch(dt: number, felt: Vector3, rel: Vector3, cmd: Commands) {
    const wantBody = this.sky.rot[this.ref], twist = p4.set(0, 0, 0);
    let contacts = 0, hit = 0;
    const omegaW = w2.copy(this.omega).applyQuaternion(this.quat);
    const test = (offset: Vector3, foot: boolean, drop: number) => {
      const o = p2.copy(offset);
      o.y += drop;
      o.applyQuaternion(this.quat);
      const p = p3.copy(this.pos).add(o), l = p.length();
      if (!this.ground(this.ref, this.toBody(p, w3), this.g)) return;
      const deep = this.body.radius + this.g.h - l;
      if (deep <= 0) return;
      const n = w3.copy(this.g.normal).applyQuaternion(wantBody);
      const vp = w4.copy(omegaW).cross(o).add(rel), into = -vp.dot(n);
      if (into > hit) hit = into;
      if (foot) contacts++;
      else if (into > 1.5) this.damage((into - 1.5) * 2.2, 'scrape');
      if (deep > 1.2) { this.pos.addScaledVector(n, deep - 1.2); }
      const spring = foot ? 55 : 90, damp = foot ? 11 : 13;
      const force = Math.max(0, Math.min(deep, 0.8) * spring + into * damp);
      const f = n.multiplyScalar(force);
      const slide = vp.addScaledVector(this.g.normal.clone().applyQuaternion(wantBody), into), sl = slide.length();
      if (sl > 1e-4) f.addScaledVector(slide, -Math.min(force * 0.85, (sl / dt) * 0.3) / sl);
      felt.add(f);
      twist.add(o.cross(f));
    };
    const drop = (1 - this.gear) * 1.5;
    if (this.gear > 0.6) for (const f of SHIP.feet) test(f, true, drop);
    for (const h of SHIP.hull) test(h, false, 0);
    if (hit > 9) this.damage((hit - 9) * 4.5, 'touchdown');
    if (hit > 38 && !this.invincible) this.crash(`The ship hit the ground at ${Math.round(hit)} m/s.`);
    if (contacts || hit > 0) {
      if (this.fx.contact === 0 && hit > 0.25) this.events.push({ type: 'touchdown', value: hit });
      this.fx.contact = 1;
      twist.applyQuaternion(qi.copy(this.quat).invert());
      this.omega.x += twist.x * dt * 0.022; this.omega.y += twist.y * dt * 0.012; this.omega.z += twist.z * dt * 0.03;
      this.omega.multiplyScalar(1 - 2.2 * dt);
    } else this.fx.contact = 0;
    // settle: once everything is calm the ship is parked and moves with the ground
    const calm = contacts >= 2 && this.throttle < 0.02 && cmd.lift <= 0 && !cmd.side && !cmd.boost && rel.length() < 0.45 && this.omega.length() < 0.08;
    this.still = calm ? this.still + dt : 0;
    if (this.still > 0.35) this.park();
    this.ground(this.ref, this.toBody(this.pos, w3), this.g);
  }

  park() {
    this.landed = true;
    this.still = 0;
    this.sky.update(this.t);
    qi.copy(this.sky.rot[this.ref]).invert();
    this.parkPos.copy(this.pos).applyQuaternion(qi);
    this.parkQuat.copy(qi).multiply(this.quat);
    this.omega.set(0, 0, 0);
  }

  private parked(dt: number, cmd: Commands) {
    const rot = this.sky.rot[this.ref], was = this.carried.copy(rot).invert().clone();
    this.t += dt;
    this.sky.update(this.t);
    this.carried.copy(rot).multiply(was);
    // sit exactly on the ground as finer detail loads underneath
    if (this.ground(this.ref, this.parkPos, this.g)) {
      const want = this.body.radius + this.g.h + SHIP_REST, l = this.parkPos.length();
      this.parkPos.multiplyScalar(1 + ((want - l) * (Math.abs(want - l) < 60 ? 0.2 : 1)) / l);
      const n = this.g.normal, up = v1.set(0, 1, 0).applyQuaternion(this.parkQuat);
      if (up.angleTo(n) < 0.7) this.parkQuat.premultiply(q1.setFromUnitVectors(up, v2.copy(up).lerp(n, 0.1).normalize())).normalize();
    }
    this.pos.copy(this.parkPos).applyQuaternion(rot);
    this.quat.copy(rot).multiply(this.parkQuat);
    this.airVelocity(this.vel);
    this.fx.main += (0 - this.fx.main) * 0.1; this.fx.lift += (0 - this.fx.lift) * 0.1; this.fx.rcs.set(0, 0, 0);
    this.gForce += 0.1 * (this.around.g / G0 - this.gForce);
    this.fx.contact = 1;
    if (cmd.lift > 0 || this.throttle > 0.02 || cmd.boost) {
      this.landed = false;
      if (this.mode !== 'hover' && cmd.lift > 0) this.mode = 'hover';
      this.pos.addScaledVector(this.around.up, 0.02);
      this.events.push({ type: 'liftoff', value: 0 });
    }
  }

  // ---- drifting ------------------------------------------------------------------------------

  private skyB = new Sky();
  private mid = new Sky();
  /** Only gravity: take the longest steps that keep the orbit true. */
  private coast(dt: number) {
    this.fx.main *= 0.9; this.fx.lift *= 0.9;
    this.gForce += (0 - this.gForce) * 0.1;
    this.dynamic = 0;
    const t0 = this.t;
    this.sky.update(t0);
    const long = dt > 2;
    if (long) this.skyB.update(t0 + dt);
    let done = 0;
    const floor = this.body.kind === 'star' ? 0 : this.body.radius + (this.body.air ? this.body.air.top : 9000);
    while (done < dt - 1e-9) {
      const r = this.pos.length(), h = Math.min(dt - done, Math.max(0.05, 0.012 * Math.sqrt((r * r * r) / this.body.gm)));
      const at = (f: number) => {
        if (!long) return this.sky;
        const k = (done + h * f) / dt;
        for (let i = 0; i < BODIES.length; i++) this.mid.pos[i].lerpVectors(this.sky.pos[i], this.skyB.pos[i], k);
        return this.mid;
      };
      gravity(this.ref, this.pos, at(0), k1);
      gravity(this.ref, p2.copy(this.pos).addScaledVector(this.vel, h / 2), at(0.5), k2); w2.copy(this.vel).addScaledVector(k1, h / 2);
      gravity(this.ref, p3.copy(this.pos).addScaledVector(w2, h / 2), at(0.5), k3); w3.copy(this.vel).addScaledVector(k2, h / 2);
      gravity(this.ref, p4.copy(this.pos).addScaledVector(w3, h), at(1), k4); w4.copy(this.vel).addScaledVector(k3, h);
      this.pos.addScaledVector(this.vel, h / 6).addScaledVector(w2, h / 3).addScaledVector(w3, h / 3).addScaledVector(w4, h / 6);
      this.vel.addScaledVector(k1, h / 6).addScaledVector(k2, h / 3).addScaledVector(k3, h / 3).addScaledVector(k4, h / 6);
      done += h;
      this.t = t0 + done;
      if (this.pos.length() < floor) break; // hand over to the careful integrator
    }
  }

  // ---- light drive ---------------------------------------------------------------------------

  /** Seconds the drive keeps between the ship and any world ahead. */
  get react() { return this.guided ? 0.35 : this.mode === 'star' ? 1.4 : 2.6; }
  private atEdge = false;
  private cruise(all: number, cmd: Commands) {
    const n = Math.max(1, Math.ceil(all * 30 - 0.01)), dt = all / n;
    for (let i = 0; i < n; i++) {
      this.turn(dt, cmd);
      const nose = v1.set(0, 0, -1).applyQuaternion(this.quat);
      const kick = cmd.boost ? BOOST : this.throttle;
      let limit = Infinity;
      this.limitedBy = null;
      // the drive slows down near worlds by itself, less when you fly away from them
      const here = v2.copy(this.pos).add(this.sky.pos[this.ref]);
      for (let j = 0; j < BODIES.length; j++) {
        const b = BODIES[j], d = v3.copy(here).sub(this.sky.pos[j]), l = d.length(), gap = l - b.radius;
        const away = d.dot(nose) / Math.max(l, 1), react = this.react * (away > 0 ? 1 - 0.72 * away : 1); // 1 = straight away
        // worlds without ground can be entered: a steady pace through them, slower next to the very centre
        const cap = isOpen(b) ? Math.max(gap / react, Math.min(b.radius * 0.06, Math.max(b.radius * 0.002, l / react))) : Math.max(1500, gap / react);
        if (cap < limit) { limit = cap; this.limitedBy = b.name; }
      }
      // the ship cannot leave the neighbourhood of the Sun
      const far = this.place(v4), fromSun = far.length(), was = this.atEdge;
      this.atEdge = false;
      if (fromSun > REACH - 6) {
        const out = far.dot(nose) / fromSun, left = (REACH - fromSun) * LIGHT_YEAR;
        if (out > 0.02) {
          const cap = Math.max(0, left / this.react / out);
          if (cap < limit) { limit = cap; this.limitedBy = EDGE; }
          this.atEdge = left < 0.05 * LIGHT_YEAR;
          if (this.atEdge && !was) this.events.push({ type: 'edge', value: 0 });
        }
      }
      const want = this.limit * kick, aim = Math.max(1, Math.min(want, limit * (cmd.boost ? BOOST : 1)));
      if (want <= limit) this.limitedBy = null;
      // equal ratios feel equally smooth at every speed
      const rate = (aim > this.cruiseSpeed ? 1.5 : 3.2) * (this.guided ? 2.6 : 1);
      this.cruiseSpeed = Math.max(1, this.cruiseSpeed) * Math.pow(aim / Math.max(1, this.cruiseSpeed), ease(rate, dt));
      if (aim <= 1.01 && this.cruiseSpeed < 30) this.cruiseSpeed = 0;
      this.vel.copy(nose).multiplyScalar(this.cruiseSpeed);
      this.pos.addScaledVector(this.vel, dt).addScaledVector(this.ride, dt);
      this.t += dt;
      const floor = this.body.radius + this.cruiseFloor(this.body) * 0.8, r = this.pos.length();
      if (!isOpen(this.body) && r < floor) {
        this.pos.setLength(floor);
        this.sky.update(this.t);
        this.measure();
        this.mode = 'main';
        this.throttle = 0;
        this.leaveCruise();
        this.events.push({ type: 'mode', value: 1 });
        break;
      }
    }
    this.fx.main += (clamp(0.4 + 0.5 * this.throttle, 0, 1) - this.fx.main) * 0.1;
    this.fx.lift *= 0.9;
    this.gForce += (0 - this.gForce) * 0.1;
    this.dynamic = 0;
  }

  // ---- heat and damage -----------------------------------------------------------------------

  private warm(dt: number) {
    const a = this.around, v = this.light ? 0 : a.vSurf;
    // stagnation-point heating (Sutton and Graves), radiated away as the fourth power of temperature
    this.heat = a.density > 0 ? 1.74e-4 * Math.sqrt(a.density / 0.9) * v * v * v : 0;
    if (a.depth) { // deep inside a world everything ends up as hot as its surroundings
      this.skin += (a.depth.kelvin - this.skin) * ease(0.5, Math.min(dt, 5));
      if (!this.invincible && (this.body.kind === 'star' || a.depth.bar > 50)) this.crash(this.body.kind === 'star' ? `The ship evaporated in ${starName()}.` : `${this.body.name}'s air crushed the ship. There is no ground here to land on.`);
      return;
    }
    this.skin = Math.min(this.skin, 3000);
    const d = Math.max(this.sunAway, 1e6), sun = (3.828e26 / (4 * Math.PI * d * d)) * 0.09;
    const goal = Math.pow((this.heat + sun + 90) / (0.85 * 5.67e-8), 0.25);
    this.skin += (goal - this.skin) * ease(goal > this.skin ? 0.5 : 0.12, Math.min(dt, 5));
    // the dark belly is a heat shield; the white top is not
    const belly = a.surfaceVel.lengthSq() > 1 ? v2.copy(a.surfaceVel).normalize().dot(v3.set(0, -1, 0).applyQuaternion(this.quat)) : 0;
    const safe = 1450 + 850 * clamp(belly * 1.7 + 0.15, 0, 1);
    if (this.skin > safe && !this.invincible) {
      this.hullHealth -= ((this.skin - safe) / 100) * 1.2 * Math.min(dt, 1);
      this.events.push({ type: 'heat', value: this.skin });
      if (this.hullHealth <= 0) this.crash('The hull burned through. Keep the dark belly towards the flow, and slow down higher up.');
    }
  }

  private damage(n: number, type: 'scrape' | 'touchdown') {
    if (this.invincible) return;
    this.hullHealth -= n;
    if (type === 'scrape') this.events.push({ type, value: n });
    if (this.hullHealth <= 0) this.crash('The hull broke apart on the ground.');
  }
  crash(why: string) {
    if (this.crashed || this.invincible) return;
    this.crashed = why;
    this.hullHealth = 0;
    this.events.push({ type: 'crash', value: 1 });
  }
}

/** Height of the ship's centre above the ground when it stands on its wheels. */
export const SHIP_REST = 3.03;
