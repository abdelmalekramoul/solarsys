import { Vector3 } from 'three';
import { clamp } from '../core/constants.ts';
import { BODIES, BODY_INDEX } from '../astro/bodies.ts';
import { dirFromLatLon, latLonFromDir } from '../astro/ephemeris.ts';
import { isOpen } from '../astro/inside.ts';
import type { Sight } from '../astro/deep.ts';
import type { Site } from './places.ts';
import { LIGHT_YEAR, REACH, STARS, starRadius } from '../astro/stars.ts';
import { LEVELS, Ship, dayOrbit, slowTo, type Commands, type LightMode } from './ship.ts';

/** Something you can point the navigation computer at. Body 0 is a star: number `star` in STARS, the Sun when it is left out. */
export type Target =
  | { kind: 'body'; body: number; name: string; star?: number }
  | { kind: 'site'; body: number; name: string; site: Site }
  /** A circle `radius` from the centre: around `axis`, or fixed above one place when there is no axis. */
  | { kind: 'orbit'; body: number; name: string; radius: number; lat: number; lon: number; axis?: Vector3; star?: number }
  | { kind: 'station'; body: number; name: string }
  /** Something far away in the sky, too far for the ship. */
  | { kind: 'sky'; body: 0; name: string; sight: Sight };

export type Phase = 'off' | 'climb' | 'turn' | 'travel' | 'descend' | 'land';
export const PHASE_TEXT: Record<Phase, string> = {
  off: '', climb: 'Climbing', turn: 'Turning', travel: 'Travelling', descend: 'Coming down', land: 'Landing',
};

const starOf = (t: Target) => ((t.kind === 'body' || t.kind === 'orbit') && t.star) || 0;
/** Whether body i is the world this target belongs to. Body 0 can stand for any star. */
export const isAt = (ship: Ship, t: Target, i: number) => t.kind !== 'sky' && t.body === i && (i !== 0 || starOf(t) === ship.sky.home);
export const targetRadius = (t: Target) => (t.kind === 'sky' ? t.sight.radius : t.body ? BODIES[t.body].radius : starRadius(starOf(t)));

const a = new Vector3(), b = new Vector3(), c = new Vector3(), d = new Vector3(), e = new Vector3();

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
  stop(message: string | null = null) {
    const s = this.ship;
    this.phase = 'off'; this.here = false; this.message = message;
    s.ride.set(0, 0, 0); s.glide = null; s.guided = false;
    if (s.light && !isOpen(s.body) && s.around.alt < s.cruiseFloor(s.body)) { s.setMode('main'); s.airVelocity(s.vel); s.setMode('hover'); } // too low for hands on the light drive: wait here
  }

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

  /** Which light drive to use: the star drive between stars, otherwise the fastest of the others. */
  private drive: LightMode = 'super';

  goTo(t: Target): string | null {
    const s = this.ship;
    if (s.crashed) return null;
    if (t.kind === 'sky') { if (t.sight.star === undefined) return `${t.name} is too far away. The ship can go ${REACH} light-years from the Sun.`; t = starTarget(t.sight.star); }
    this.phase = 'off'; s.guided = false; s.glide = null; s.ride.set(0, 0, 0);
    this.goal = t;
    this.here = false;
    const far = Autopilot.locate(s, t, a);
    this.drive = far > 0.02 * LIGHT_YEAR ? 'star' : 'super';
    const body = BODIES[t.body];
    if (t.kind === 'orbit' && !isOpen(body) && t.radius < body.radius + s.orbitFloor(body)) return 'That orbit is too low.';
    if (t.kind === 'body' && isAt(s, t, s.ref) && !s.landed && s.around.alt < body.radius * 1.2 && !s.light) {
      if (s.mode !== 'hover' && s.around.alt >= s.orbitFloor(body)) return `You are already at ${t.name}.`;
      s.guided = true; this.phase = 'climb';
      return null;
    }
    s.guided = true; this.phase = 'turn';
    if (t.kind === 'site' && t.body === s.ref && s.around.alt < s.cruiseFloor(body) * 1.4 && far < 60000) this.phase = 'descend';
    else if (s.canCruise()) this.phase = 'climb';
    else if (s.mode === 'hover' && isOpen(s.body)) s.setMode(this.drive);
    return null;
  }

  landHere(): string | null {
    const s = this.ship;
    if (s.landed) return 'You are already on the ground.';
    if (s.body.kind !== 'rock') return `${s.body.name} has no ground to land on.`;
    s.guided = true;
    if (s.light || s.around.alt > s.cruiseFloor(s.body) * 1.4) { // still high up: the light drive goes down to the ground straight below
      const [lat, lon] = latLonFromDir(s.toBody(s.pos, new Vector3()));
      return this.goTo(siteTarget({ id: 'here', name: s.body.name, body: s.body.id, lat, lon, note: '' }));
    }
    const no = s.setMode('hover');
    if (no) { this.stop(); return no; }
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

  /** Bends the course around any world that is in the way. For a place on the ground it leads to the point above it where the light drive lets go. */
  private course(t: Target, out: Vector3): number {
    const s = this.ship;
    let far = Autopilot.locate(s, t, out);
    if (t.kind === 'site') {
      const B = BODIES[t.body];
      far = out.copy(s.sky.pos[t.body]).sub(s.sky.pos[s.ref]).sub(s.pos).add(dirFromLatLon(t.site.lat, t.site.lon, c).applyQuaternion(s.sky.rot[t.body]).multiplyScalar(B.radius + s.cruiseFloor(B))).length();
    }
    out.divideScalar(far);
    for (let i = 0; i < BODIES.length; i++) {
      const B = BODIES[i], own = isAt(s, t, i);
      c.copy(s.sky.pos[i]).sub(s.sky.pos[s.ref]).sub(s.pos);
      const l = c.length();
      let safe = B.radius * (i === 0 ? (own ? 1.3 : 2.5) : 1.12) + (own ? 0 : 30000);
      if (own && t.kind === 'body') continue;
      if (l > far * 1.001 + (own ? B.radius : 0)) continue;
      c.divideScalar(l);
      if (own) { // over the horizon: higher up is faster, so climb a little and come down as the place gets near
        const round = d.copy(out).multiplyScalar(far).addScaledVector(c, -l).angleTo(e.copy(c).negate());
        safe = Math.max(B.radius + s.cruiseFloor(B) * 0.97, B.radius * (1 + 0.6 * Math.min(round, 1)));
        if (out.dot(c) * l > far || round < 0.02) continue; // straight down to it
      }
      const half = l > safe ? Math.asin(safe / l) : Math.PI / 2 + 0.12, off = out.angleTo(c);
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
        if (!s.canCruise() || (!s.landed && s.mode === 'main' && s.around.alt > s.cruiseFloor(s.body))) { this.phase = 'turn'; break; }
        if (s.landed) { cmd.lift = 1; break; }
        if (s.mode !== 'hover') { const bad = s.setMode('hover'); if (bad) return this.stop(bad); }
        s.throttle = 0;
        s.gearDown = s.around.agl < 60;
        s.glide = { up: true, spot: null };
        if (t && s.around.agl > 300) { this.course(t, a); this.point(a, cmd); } // the nose already swings to where the flight goes on
        break;
      }
      case 'turn': {
        if (!t) return this.stop();
        if (s.mode === 'hover' && !isOpen(s.body)) s.setMode('main');
        s.throttle = 0;
        this.course(t, a);
        if (this.point(a, cmd) < 0.4) this.phase = s.setMode(this.drive) ? 'climb' : 'travel';
        break;
      }
      case 'travel': {
        if (!t) return this.stop();
        if (!s.light) { this.phase = 'climb'; break; } // came too low: up again and on
        const far = this.course(t, a), R = targetRadius(t), B = BODIES[t.body];
        let off = this.point(a, cmd), pace = Infinity;
        s.level[s.mode] = LEVELS[s.mode].length;
        // the last part is slow enough to see the world grow
        const near = (gap: number) => gap / (0.55 - 0.2 * clamp(Math.log10(Math.max(1, gap / R)) / 2, 0, 1));
        if (t.kind === 'body' && B.id === 'saturn' && far < R * 400) {
          // stop above the sunlit side of the rings, clear of them
          const pole = c.set(0, 1, 0).applyQuaternion(s.sky.rot[t.body]), sunny = pole.dot(s.sky.pos[t.body]) < 0 ? 1 : -1, spot = new Vector3().copy(s.pos).add(s.sky.pos[s.ref]).sub(s.sky.pos[t.body]);
          spot.addScaledVector(pole, -spot.dot(pole)).normalize().addScaledVector(pole, sunny * 0.42).normalize().multiplyScalar(R * 3.1);
          const to = spot.add(s.sky.pos[t.body]).sub(s.sky.pos[s.ref]).sub(s.pos), gap = to.length();
          off = this.point(to.divideScalar(gap), cmd);
          pace = Math.max(2000, near(gap));
          if (gap < R * 0.02) { this.arrive(); s.hold = 'in'; return this.stop('Arrived at Saturn. You are in orbit above the rings.'); }
        } else if (t.kind === 'body') {
          // glide to the parking height instead of the surface
          const halt = R + Math.max(s.orbitFloor(B) * 1.6, R * (B.kind === 'star' ? 0.8 : 0.32)), gap = far - halt;
          pace = Math.max(400, near(gap));
          if (gap < Math.max(1500, R * 0.01) || (s.around.alt + R < halt && isAt(s, t, s.ref))) { this.arrive(); return this.stop(`Arrived at ${t.name}. You are in orbit.`); }
        } else if (t.kind === 'orbit') {
          // a fixed place moves with the turning world: move along with it
          if (!t.axis && s.ref === t.body && far < t.radius) s.ride.crossVectors(s.sky.omega[t.body], Autopilot.gate(s, t, c));
          pace = Math.max(300, near(far));
          if (far < Math.max(400, t.radius * 2e-5) && s.ref === t.body) {
            s.setMode('main');
            s.pos.copy(Autopilot.gate(s, t, c));
            s.startKeep(!t.axis, t.axis);
            if (!t.axis) s.hold = 'in';
            return this.stop(t.axis ? `In orbit around ${B.name}.` : `Holding still above one place on ${B.name}.`);
          }
        } else if (t.kind === 'station') {
          // ride along with the station and close the gap at a pace that shrinks with it
          const mate = s.mate;
          if (!mate) pace = near(Math.max(1e6, far - 7.5e6)); // on the way to its world
          else {
            s.ride.copy(mate.vel);
            const gap = far - 420;
            pace = Math.max(12, gap / 0.55);
            if (gap < 15) { s.setMode('main'); s.vel.copy(mate.vel); return this.stop('You are beside the station and moving with it. Dock by hand.'); }
          }
        } else if (t.kind === 'site') {
          // to the point above the place, and from there straight on with the landing engines
          const floor = s.cruiseFloor(B);
          pace = Math.max(300, near(far));
          if (s.ref === t.body && (far < Math.max(1500, floor * 0.1) || (s.around.alt < floor * 1.1 && far < floor * 0.15))) {
            s.setMode('main');
            s.airVelocity(s.vel).addScaledVector(s.around.up, -Math.min(slowTo(s.around.agl, 90, 55), s.hottest(4.5e5)));
            const no = s.setMode('hover');
            if (no) return this.stop(no);
            this.phase = 'descend';
            break;
          }
        }
        s.throttle = clamp((pace * Math.max(0.02, off < 0.35 ? (1 - off / 0.35) ** 2 : 0)) / s.limit, 0, 1); // barely moving while the nose swings round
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

  /** The ship's landing computer does the flying. This only tells it where, and points the nose. */
  private landing(cmd: Commands, t: Target | null) {
    const s = this.ship, up = s.around.up, agl = s.around.agl, spot = !this.here && t?.kind === 'site' ? t : null;
    if (s.landed) {
      if (spot && this.flatTo(spot) > 60) { cmd.lift = 1; return; } // parked somewhere else: take off first
      return this.stop(spot ? `Touchdown at ${spot.name}.` : 'Touchdown.');
    }
    if (s.mode !== 'hover') { const no = s.setMode('hover'); if (no) return this.stop(no); }
    s.throttle = 0;
    s.glide = { up: false, spot: spot && dirFromLatLon(spot.site.lat, spot.site.lon, new Vector3()) };
    if (agl < 60 || agl < -s.around.climb * 4) s.gearDown = true;
    if (spot && this.flatTo(spot) > 60) this.point(a.normalize(), cmd, up);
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
