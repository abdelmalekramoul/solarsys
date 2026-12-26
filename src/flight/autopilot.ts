import { Vector3 } from 'three';
import { clamp } from '../core/constants.ts';
import { BODIES, BODY_INDEX } from '../astro/bodies.ts';
import { dirFromLatLon, latLonFromDir } from '../astro/ephemeris.ts';
import { isOpen } from '../astro/inside.ts';
import type { Sight } from '../astro/deep.ts';
import type { Site } from './places.ts';
import { LIGHT_YEAR, REACH, STARS, starRadius } from '../astro/stars.ts';
import { LEVELS, SHIP_REST, Ship, dayOrbit, isLight, type Commands, type LightMode } from './ship.ts';

/** Something you can point the navigation computer at. Body 0 is a star: number `star` in STARS, the Sun when it is left out. */
export type Target =
  | { kind: 'body'; body: number; name: string; star?: number }
  | { kind: 'site'; body: number; name: string; site: Site }
  /** A circle `radius` from the centre: around `axis`, or fixed above one place when there is no axis. */
  | { kind: 'orbit'; body: number; name: string; radius: number; lat: number; lon: number; axis?: Vector3; star?: number }
  | { kind: 'station'; body: number; name: string }
  /** Something far away in the sky, too far for the ship. */
  | { kind: 'sky'; body: 0; name: string; sight: Sight };

export type Phase = 'off' | 'climb' | 'turn' | 'travel' | 'approach' | 'descend' | 'land' | 'orbit' | 'brake';
export const PHASE_TEXT: Record<Phase, string> = {
  off: '', climb: 'Climbing', turn: 'Turning', travel: 'Travelling', approach: 'Approaching', descend: 'Coming down', land: 'Landing', orbit: 'Entering orbit', brake: 'Slowing down',
};

const starOf = (t: Target) => ((t.kind === 'body' || t.kind === 'orbit') && t.star) || 0;
/** Whether body i is the world this target belongs to. Body 0 can stand for any star. */
export const isAt = (ship: Ship, t: Target, i: number) => t.kind !== 'sky' && t.body === i && (i !== 0 || starOf(t) === ship.sky.home);
export const targetRadius = (t: Target) => (t.kind === 'sky' ? t.sight.radius : t.body ? BODIES[t.body].radius : starRadius(starOf(t)));

const a = new Vector3(), b = new Vector3(), c = new Vector3(), d = new Vector3();

/** Flies the ship with the same controls you have: it moves the level, the throttle and the stick. */
export class Autopilot {
  phase: Phase = 'off';
  goal: Target | null = null;
  /** Just land right here. */
  private here = false;
  message: string | null = null;
  private ship: Ship;
  constructor(ship: Ship) { this.ship = ship; }

  get on() { return this.phase !== 'off'; }
  stop(message: string | null = null) { this.phase = 'off'; this.here = false; this.message = message; this.ship.ride.set(0, 0, 0); }

  /** Direction and distance to a target from the ship. */
  static locate(ship: Ship, t: Target, out: Vector3): number {
    out.copy(ship.sky.pos[t.body]).sub(ship.sky.pos[ship.ref]).sub(ship.pos);
    if (t.kind === 'sky') return out.add(c.copy(t.sight.at).sub(STARS[ship.sky.home].at).multiplyScalar(LIGHT_YEAR)).length();
    if (!t.body && starOf(t) !== ship.sky.home) out.add(ship.sky.star(starOf(t), c));
    if (t.kind === 'orbit') return out.add(Autopilot.gate(ship, t, c)).length();
    if (t.kind === 'station' && ship.mate) return out.copy(ship.mate.pos).sub(ship.pos).length();
    if (t.kind === 'site') out.add(dirFromLatLon(t.site.lat, t.site.lon, c).applyQuaternion(ship.sky.rot[t.body]).multiplyScalar(BODIES[t.body].radius + (t.body === ship.ref ? ship.around.alt - ship.around.agl : 0)));
    return out.length();
  }

  /** Where to join an orbit, from the centre of its world. */
  private static gate(ship: Ship, t: Extract<Target, { kind: 'orbit' }>, out: Vector3): Vector3 {
    if (!t.axis) return dirFromLatLon(t.lat, t.lon, out).applyQuaternion(ship.sky.rot[t.body]).multiplyScalar(t.radius);
    out.copy(ship.pos).add(ship.sky.pos[ship.ref]).sub(ship.sky.pos[t.body]);
    out.addScaledVector(t.axis, -out.dot(t.axis));
    if (out.lengthSq() < 1) out.set(1, 0, 0).cross(t.axis);
    return out.setLength(t.radius);
  }

  /** Which light drive to use: the star drive between stars, otherwise the one that is running, or the fastest. */
  private drive: LightMode = 'super';

  goTo(t: Target): string | null {
    const s = this.ship;
    if (s.crashed) return null;
    if (t.kind === 'sky') { if (t.sight.star === undefined) return `${t.name} is too far away. The ship can go ${REACH} light-years from the Sun.`; t = starTarget(t.sight.star); }
    this.goal = t;
    this.here = false;
    this.drive = Autopilot.locate(s, t, a) > 0.02 * LIGHT_YEAR ? 'star' : isLight(s.mode) ? s.mode : 'super';
    if (t.kind === 'orbit' && !isOpen(BODIES[t.body]) && t.radius < BODIES[t.body].radius + s.cruiseFloor(BODIES[t.body])) return 'That orbit is too low.';
    const body = BODIES[t.body];
    if (t.kind === 'body' && isAt(s, t, s.ref) && !s.landed && s.around.alt < body.radius * 1.2 && !s.light) {
      if (s.mode === 'hover' || s.around.alt < s.cruiseFloor(body)) { this.phase = 'climb'; return null; }
      return `You are already at ${t.name}.`;
    }
    this.phase = s.canCruise() ? 'climb' : 'turn';
    if (this.phase === 'turn' && s.mode === 'hover' && isOpen(s.body)) s.setMode(this.drive);
    if (t.kind === 'site' && t.body === s.ref && s.around.alt < Math.max(60000, body.radius * 0.1) && Autopilot.locate(s, t, a) < 60000) this.phase = 'descend';
    return null;
  }

  landHere(): string | null {
    const s = this.ship;
    if (s.landed) return 'You are already on the ground.';
    if (s.body.kind !== 'rock') return `${s.body.name} has no ground to land on.`;
    if (s.light || s.around.alt > Math.max(60000, s.body.radius * 0.1)) { // still in space: fly down to the ground straight below
      const [lat, lon] = latLonFromDir(s.toBody(s.pos, new Vector3()));
      return this.goTo(siteTarget({ id: 'here', name: s.body.name, body: s.body.id, lat, lon, note: '' }));
    }
    const no = s.setMode('hover');
    if (no) return no;
    this.here = true;
    this.goal = null;
    this.phase = 'land';
    return null;
  }

  /** Steers towards a direction with the stick. Returns the angle still to go. */
  private point(dir: Vector3, cmd: Commands, up?: Vector3): number {
    const s = this.ship, r = b;
    s.aim(dir, r, up);
    cmd.pitch = r.x / 0.75; cmd.yaw = -r.y / 0.5; cmd.roll = -r.z / 1.5;
    if (Math.abs(cmd.pitch) + Math.abs(cmd.yaw) + Math.abs(cmd.roll) < 0.021) cmd.yaw = 0.021;
    return d.set(0, 0, -1).applyQuaternion(s.quat).angleTo(dir);
  }

  /** Bends the course around any world that is in the way. */
  private course(t: Target, out: Vector3): number {
    const s = this.ship, far = Autopilot.locate(s, t, out);
    out.divideScalar(far);
    for (let i = 0; i < BODIES.length; i++) {
      const B = BODIES[i], own = isAt(s, t, i);
      c.copy(s.sky.pos[i]).sub(s.sky.pos[s.ref]).sub(s.pos);
      const l = c.length(), safe = B.radius * (i === 0 ? (own ? 1.3 : 2.5) : 1.12) + (own ? 0 : 30000);
      if (own && t.kind === 'body') continue;
      if (l > far * 1.001 + (own ? B.radius : 0)) continue;
      c.divideScalar(l);
      const half = l > safe ? Math.asin(safe / l) : Math.PI / 2 + 0.12, off = out.angleTo(c);
      // for a place on this world's near side the straight line is fine
      if (own && off < half && far < l) continue;
      if (off < half) {
        const side = d.copy(out).addScaledVector(c, -out.dot(c));
        if (side.lengthSq() < 1e-10) side.set(0, 1, 0).cross(c);
        out.copy(c).multiplyScalar(Math.cos(half)).addScaledVector(side.normalize(), Math.sin(half));
      }
    }
    return far;
  }

  update(cmd: Commands) {
    const s = this.ship;
    if (!this.on) return;
    if (s.crashed) return this.stop();
    const t = this.goal;
    switch (this.phase) {
      case 'climb': {
        const no = s.canCruise();
        if (!no || (!s.landed && s.mode === 'main' && s.around.alt > s.cruiseFloor(s.body))) { this.phase = 'turn'; break; }
        if (s.landed) { cmd.lift = 1; break; }
        if (s.mode !== 'hover') { const bad = s.setMode('hover'); if (bad) return this.stop(bad); }
        s.level.hover = LEVELS.hover.length;
        s.gearDown = s.around.agl < 60;
        // up first, then tip the nose to the sky and go
        if (s.around.agl < 250) { cmd.lift = 1; s.throttle = 0; break; }
        const off = this.point(a.copy(s.around.up).addScaledVector(d.set(0, 0, -1).applyQuaternion(s.quat).addScaledVector(s.around.up, -d.dot(s.around.up)).normalize(), 0.35).normalize(), cmd);
        s.throttle = off < 0.5 ? 1 : 0;
        cmd.lift = off < 0.5 ? 0 : 1;
        break;
      }
      case 'turn': {
        if (!t) return this.stop();
        if (s.mode === 'hover' && !isOpen(s.body)) s.setMode('main');
        s.throttle = 0;
        this.course(t, a);
        if (this.point(a, cmd) < 0.06) {
          const no = s.setMode(this.drive);
          if (no) { this.phase = 'climb'; break; }
          this.phase = 'travel';
        }
        break;
      }
      case 'travel': {
        if (!t) return this.stop();
        if (!s.light) return this.stop('Light drive switched off.');
        const far = this.course(t, a), off = this.point(a, cmd);
        s.level[s.mode] = LEVELS[s.mode].length;
        const R = targetRadius(t);
        const slow = 6e5 / s.limit; // barely moving while the nose swings round
        s.throttle = off > 0.35 ? slow : off > 0.05 ? 0.2 : 1;
        if (t.kind === 'body' && BODIES[t.body].id === 'saturn' && far < R * 400) {
          // stop above the sunlit side of the rings, clear of them
          const pole = c.set(0, 1, 0).applyQuaternion(s.sky.rot[t.body]), sunny = pole.dot(s.sky.pos[t.body]) < 0 ? 1 : -1, spot = new Vector3().copy(s.pos).add(s.sky.pos[s.ref]).sub(s.sky.pos[t.body]);
          spot.addScaledVector(pole, -spot.dot(pole)).normalize().addScaledVector(pole, sunny * 0.42).normalize().multiplyScalar(R * 3.1);
          const to = spot.add(s.sky.pos[t.body]).sub(s.sky.pos[s.ref]).sub(s.pos), gap = to.length();
          const o = this.point(to.divideScalar(gap), cmd);
          s.throttle = o > 0.35 ? slow : Math.min(1, Math.max(2000, gap / s.react) / s.limit);
          if (gap < R * 0.02) { this.arrive(); s.hold = 'in'; this.stop('Arrived at Saturn. You are in orbit above the rings.'); }
        } else if (t.kind === 'body') {
          const stop = R + Math.max(s.cruiseFloor(BODIES[t.body]) * 1.6, R * (BODIES[t.body].kind === 'star' ? 0.8 : 0.32));
          // glide to the parking height instead of the surface
          const gap = far - stop, v = Math.max(400, gap / s.react);
          s.throttle = Math.min(s.throttle, v / s.limit);
          if (gap < Math.max(1500, R * 0.004) || s.around.alt + R < stop && isAt(s, t, s.ref)) {
            this.arrive();
            this.stop(`Arrived at ${t.name}. You are in orbit.`);
          }
        } else if (t.kind === 'orbit') {
          // a fixed place moves with the turning world: move along with it
          if (!t.axis && s.ref === t.body && far < t.radius) s.ride.crossVectors(s.sky.omega[t.body], Autopilot.gate(s, t, c));
          s.throttle = Math.min(s.throttle, Math.max(300, far / s.react) / s.limit);
          if (far < Math.max(400, t.radius * 2e-5) && s.ref === t.body) {
            s.setMode('main');
            s.pos.copy(Autopilot.gate(s, t, c));
            s.startKeep(!t.axis, t.axis);
            if (!t.axis) s.hold = 'in';
            this.stop(t.axis ? `In orbit around ${BODIES[t.body].name}.` : `Holding still above one place on ${BODIES[t.body].name}.`);
          }
        } else if (t.kind === 'station') {
          // ride along with the station and close the gap at a pace that shrinks with it
          const mate = s.mate;
          if (!mate) { if (s.ref === t.body && s.around.alt < 3e6) return this.stop('The station is out of reach.'); s.throttle = Math.min(s.throttle, Math.max(400, far - 7.5e6) / s.react / s.limit); break; }
          s.ride.copy(mate.vel);
          const gap = far - 420;
          s.throttle = Math.min(s.throttle, Math.max(12, gap / s.react) / s.limit);
          if (gap < 15) { s.setMode('main'); s.vel.copy(mate.vel); this.stop('You are beside the station and moving with it. Dock by hand.'); }
        } else if (t.kind === 'site' && s.ref === t.body) {
          // stop above the site
          const floor = s.cruiseFloor(BODIES[t.body]);
          const top = dirFromLatLon(t.site.lat, t.site.lon, c).applyQuaternion(s.sky.rot[t.body]).multiplyScalar(R + floor * 1.25).sub(s.pos);
          const gap = top.length();
          if (gap < Math.max(R * 1.5, floor * 6)) {
            top.divideScalar(gap);
            const o = this.point(top, cmd), v = Math.max(300, gap / s.react);
            s.throttle = o > 0.5 ? slow : Math.min(1, v / s.limit);
          }
          if (gap < Math.max(2500, floor * 0.12) || (s.around.alt < floor * 1.3 && gap < floor * 1.5)) {
            s.setMode('main');
            s.vel.copy(s.airVelocity(c));
            const no = s.setMode('hover');
            if (no) return this.stop(no);
            this.phase = 'descend';
          }
        }
        break;
      }
      case 'descend': case 'land': this.landing(cmd, t); break;
      default: this.stop();
    }
  }

  /** Orbit that follows an arrival. */
  keepOrbit = true;
  private arrive() {
    this.ship.setMode('main');
    if (this.keepOrbit) this.ship.startKeep(false);
  }

  /** Distance to a target along the ground. Leaves the way there in `a`. */
  private flatTo(t: Target): number {
    Autopilot.locate(this.ship, t, a);
    const up = this.ship.around.up;
    return a.addScaledVector(up, -a.dot(up)).length();
  }

  private landing(cmd: Commands, t: Target | null) {
    const s = this.ship, up = s.around.up, agl = s.around.agl;
    if (s.landed) {
      if (!this.here && t && this.flatTo(t) > 60) { cmd.lift = 1; return; } // parked somewhere else: take off first
      return this.stop(this.here || !t ? 'Touchdown.' : `Touchdown at ${t.name}.`);
    }
    if (s.mode !== 'hover') { const no = s.setMode('hover'); if (no) return this.stop(no); }
    s.level.hover = LEVELS.hover.length;
    if (agl < 220) s.gearDown = true;
    // where to, along the ground
    let flat = 0;
    a.set(0, 0, 0);
    if (!this.here && t) flat = this.flatTo(t);
    const nose = d.set(0, 0, -1).applyQuaternion(s.quat);
    if (flat > 60) {
      const dir = a.divideScalar(flat), off = Math.acos(clamp(nose.clone().addScaledVector(up, -nose.dot(up)).normalize().dot(dir), -1, 1));
      this.point(dir, cmd, up);
      const v = Math.min(2000, Math.sqrt(2 * 9 * flat) * 0.8, 20 + agl * 0.9);
      s.throttle = off < 0.4 ? clamp(v / Math.min(s.limit, Math.max(6, 25 + agl * 1.1)), 0, 1) : 0;
      // keep a glide slope of about one to three until close
      const wish = Math.max(40, Math.min(flat * 0.5, 60000));
      cmd.lift = clamp((wish - agl) / Math.max(60, wish * 0.35), -1, 0.7);
      if (agl < 0) cmd.lift = 1;
    } else {
      // last metres: slide sideways onto the spot and let the computer bring us down
      s.throttle = 0;
      if (flat > 1.5) {
        const right = c.set(1, 0, 0).applyQuaternion(s.quat);
        cmd.side = clamp((a.dot(right) / 12) * (1), -1, 1);
        const fwd = a.dot(nose);
        s.throttle = clamp(fwd / 14, 0, 1) * clamp(6 / Math.min(s.limit, Math.max(6, 25 + agl * 1.1)), 0, 1);
        if (fwd < -4 && agl > 12) this.point(a.clone().normalize(), cmd, up);
      }
      if (agl < SHIP_REST + 0.8) { cmd.side = 0; s.throttle = 0; }
      cmd.lift = agl > SHIP_REST + 0.3 ? -1 : 0;
    }
  }
}

export const starTarget = (k: number): Target => ({ kind: 'body', body: 0, star: k, name: STARS[k].name });
export const bodyTarget = (id: string): Target => (id === 'sun' ? starTarget(0) : { kind: 'body', body: BODY_INDEX[id], name: BODIES[BODY_INDEX[id]].name });
export const siteTarget = (site: Site): Target => ({ kind: 'site', body: BODY_INDEX[site.body], name: site.name, site });

/** Above one place all day long. Where gravity can do it alone that is a point over the equator, as for television satellites. */
export function fixedOrbit(body: number, lat: number, lon: number): Target {
  const day = dayOrbit(body);
  return { kind: 'orbit', body, name: `${BODIES[body].name}, fixed orbit`, radius: day.radius, lat: day.natural ? 0 : lat, lon };
}
export type Tilt = 'here' | 'equator' | 'poles';
/** A circle that moves over the ground, `height` above it. */
export function movingOrbit(ship: Ship, body: number, height: number, tilt: Tilt): Target {
  const pole = new Vector3(0, 1, 0).applyQuaternion(ship.sky.rot[body]), at = new Vector3().copy(ship.pos).add(ship.sky.pos[ship.ref]).sub(ship.sky.pos[body]);
  let axis = pole;
  if (tilt === 'poles') axis = at.clone().cross(pole);
  if (tilt === 'here') { axis = at.clone().cross(ship.ref === body && ship.vel.lengthSq() > 1 ? ship.vel : ship.forward); if (axis.dot(pole) < 0 && ship.around.vSurf < 100) axis.negate(); }
  if (axis.lengthSq() < 1e-6 * at.lengthSq()) axis = pole;
  return { kind: 'orbit', body, star: body ? undefined : ship.sky.home, name: `${BODIES[body].name}, orbit`, radius: BODIES[body].radius + height, lat: 0, lon: 0, axis: axis.normalize() };
}
