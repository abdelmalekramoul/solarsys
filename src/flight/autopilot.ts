import { Vector3 } from 'three';
import { clamp } from '../core/constants.ts';
import { BODIES, BODY_INDEX } from '../astro/bodies.ts';
import { dirFromLatLon } from '../astro/ephemeris.ts';
import type { Site } from './places.ts';
import { LEVELS, SHIP_REST, Ship, type Commands } from './ship.ts';

/** Something you can point the navigation computer at. */
export type Target =
  | { kind: 'body'; body: number; name: string }
  | { kind: 'site'; body: number; name: string; site: Site }
  | { kind: 'station'; body: number; name: string };

export type Phase = 'off' | 'climb' | 'turn' | 'travel' | 'approach' | 'descend' | 'land' | 'orbit' | 'brake';
export const PHASE_TEXT: Record<Phase, string> = {
  off: '', climb: 'Climbing', turn: 'Turning', travel: 'Travelling', approach: 'Approaching', descend: 'Coming down', land: 'Landing', orbit: 'Entering orbit', brake: 'Slowing down',
};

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
  stop(message: string | null = null) { this.phase = 'off'; this.here = false; this.message = message; }

  /** Direction and distance to a target from the ship. */
  static locate(ship: Ship, t: Target, out: Vector3): number {
    out.copy(ship.sky.pos[t.body]).sub(ship.sky.pos[ship.ref]).sub(ship.pos);
    if (t.kind === 'station' && ship.mate) return out.copy(ship.mate.pos).sub(ship.pos).length();
    if (t.kind === 'site') out.add(dirFromLatLon(t.site.lat, t.site.lon, c).applyQuaternion(ship.sky.rot[t.body]).multiplyScalar(BODIES[t.body].radius + (t.body === ship.ref ? ship.around.alt - ship.around.agl : 0)));
    return out.length();
  }

  goTo(t: Target): string | null {
    const s = this.ship;
    if (s.crashed) return null;
    this.goal = t;
    this.here = false;
    const body = BODIES[t.body];
    if (t.kind === 'body' && t.body === s.ref && !s.landed && s.around.alt < body.radius * 1.2 && s.mode !== 'cruise') {
      if (s.mode === 'hover' || s.around.alt < s.cruiseFloor(body)) { this.phase = 'climb'; return null; }
      return `You are already at ${t.name}.`;
    }
    this.phase = s.canCruise() ? 'climb' : 'turn';
    if (t.kind === 'site' && t.body === s.ref && s.around.alt < Math.max(60000, body.radius * 0.1) && Autopilot.locate(s, t, a) < 60000) this.phase = 'descend';
    return null;
  }

  landHere(): string | null {
    const s = this.ship;
    if (s.landed) return 'You are already on the ground.';
    if (s.body.kind !== 'rock') return `${s.body.name} has no ground to land on.`;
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
      const B = BODIES[i];
      c.copy(s.sky.pos[i]).sub(s.sky.pos[s.ref]).sub(s.pos);
      const l = c.length(), safe = B.radius * (i === 0 ? 2.5 : 1.12) + (i === t.body ? 0 : 30000);
      if (i === t.body && t.kind === 'body') continue;
      if (l > far * 1.001 + (i === t.body ? B.radius : 0)) continue;
      c.divideScalar(l);
      const half = l > safe ? Math.asin(safe / l) : Math.PI / 2 + 0.12, off = out.angleTo(c);
      // for a place on this world's near side the straight line is fine
      if (i === t.body && off < half && far < l) continue;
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
        if (s.mode === 'hover') s.setMode('main');
        s.throttle = 0;
        this.course(t, a);
        if (this.point(a, cmd) < 0.06) {
          const no = s.setMode('cruise');
          if (no) { this.phase = 'climb'; break; }
          this.phase = 'travel';
        }
        break;
      }
      case 'travel': {
        if (!t) return this.stop();
        if (s.mode !== 'cruise') return this.stop('Light drive switched off.');
        const far = this.course(t, a), off = this.point(a, cmd);
        s.level.cruise = LEVELS.cruise.length;
        const R = BODIES[t.body].radius;
        s.throttle = off > 0.35 ? 0.0002 : off > 0.05 ? 0.2 : 1;
        if (t.kind === 'body' && BODIES[t.body].id === 'saturn' && far < R * 400) {
          // stop above the sunlit side of the rings, clear of them
          const pole = c.set(0, 1, 0).applyQuaternion(s.sky.rot[t.body]), sunny = pole.dot(s.sky.pos[t.body]) < 0 ? 1 : -1, spot = new Vector3().copy(s.pos).add(s.sky.pos[s.ref]).sub(s.sky.pos[t.body]);
          spot.addScaledVector(pole, -spot.dot(pole)).normalize().addScaledVector(pole, sunny * 0.42).normalize().multiplyScalar(R * 3.1);
          const to = spot.add(s.sky.pos[t.body]).sub(s.sky.pos[s.ref]).sub(s.pos), gap = to.length();
          const o = this.point(to.divideScalar(gap), cmd);
          s.throttle = o > 0.35 ? 0.0002 : Math.min(1, Math.max(2000, gap / Ship.REACT) / s.limit);
          if (gap < R * 0.02) { s.setMode('main'); s.hold = 'in'; this.stop('Arrived at Saturn. You are in orbit above the rings.'); }
        } else if (t.kind === 'body') {
          const stop = R + Math.max(s.cruiseFloor(BODIES[t.body]) * 1.6, R * (BODIES[t.body].kind === 'star' ? 2.4 : 0.32));
          // glide to the parking height instead of the surface
          const gap = far - stop, v = Math.max(400, gap / Ship.REACT);
          s.throttle = Math.min(s.throttle, v / s.limit);
          if (gap < Math.max(1500, R * 0.004) || s.around.alt + R < stop && s.ref === t.body) {
            s.setMode('main');
            this.stop(`Arrived at ${t.name}. You are in orbit.`);
          }
        } else if (t.kind === 'station') {
          // ride along with the station and close the gap at a pace that shrinks with it
          const mate = s.mate;
          if (!mate) { if (s.ref === t.body && s.around.alt < 3e6) return this.stop('The station is out of reach.'); s.throttle = Math.min(s.throttle, Math.max(400, far - 7.5e6) / Ship.REACT / s.limit); break; }
          s.ride.copy(mate.vel);
          const gap = far - 420;
          s.throttle = Math.min(s.throttle, Math.max(12, gap / Ship.REACT) / s.limit);
          if (gap < 15) { s.setMode('main'); s.vel.copy(mate.vel); this.stop('You are beside the station and moving with it. Dock by hand.'); }
        } else if (s.ref === t.body) {
          // stop above the site
          const floor = s.cruiseFloor(BODIES[t.body]);
          const top = dirFromLatLon(t.site.lat, t.site.lon, c).applyQuaternion(s.sky.rot[t.body]).multiplyScalar(R + floor * 1.25).sub(s.pos);
          const gap = top.length();
          if (gap < Math.max(R * 1.5, floor * 6)) {
            top.divideScalar(gap);
            const o = this.point(top, cmd), v = Math.max(300, gap / Ship.REACT);
            s.throttle = o > 0.5 ? 0.0002 : Math.min(1, v / s.limit);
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
        if (fwd < -4) this.point(a.clone().normalize(), cmd, up);
      }
      if (agl < SHIP_REST + 0.8) { cmd.side = 0; s.throttle = 0; }
      cmd.lift = agl > SHIP_REST + 0.3 ? -1 : 0;
    }
  }
}

export const bodyTarget = (id: string): Target => ({ kind: 'body', body: BODY_INDEX[id], name: BODIES[BODY_INDEX[id]].name });
export const siteTarget = (site: Site): Target => ({ kind: 'site', body: BODY_INDEX[site.body], name: site.name, site });
