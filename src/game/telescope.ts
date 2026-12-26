import { Matrix4, Quaternion, Vector3 } from 'three';
import { DEG, clamp, ease, smoothstep } from '../core/constants.ts';
import { BODIES } from '../astro/bodies.ts';
import type { Sight } from '../astro/deep.ts';
import { LIGHT_YEAR, STARS } from '../astro/stars.ts';
import type { Target } from '../flight/autopilot.ts';
import type { Ship } from '../flight/ship.ts';
import type { CameraState, Gaze } from '../render/world.ts';

/** Half the width of the view at magnification 1, as a tangent. */
const WIDE = Math.tan(30 * DEG);
/** A far world is drawn from this many radii away with a wider lens: the same picture, without rounding errors. */
const STAND = 120;
/** Every other star is drawn as a ball of this radius: the numbers of a graphics card are too coarse for the real size of a giant. */
const MODEL = 1e7;
/** The most it can magnify a world, and anything at all. */
const WORLDS = 3e8, MOST = 5e12;
/** The zoom never runs faster than this, in powers of e each second, so that you can see where you are going. */
const RUSH = 4.2;
/** How far beyond a good view of a thing you can still zoom in. */
const CLOSER: Record<string, number> = { star: 3, hole: 4, ball: 60, group: 60, disc: 60, sky: 200 };

const a = new Vector3(), b = new Vector3(), m = new Matrix4(), X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), O = new Vector3();

export interface ScopeInput { x: number; y: number; zoom: number; /** The mouse or the fingers, from the middle of the eyepiece in half heights. */ at: { x: number; y: number } | null }

/** A telescope on the ship. It can follow its target, choose the magnification and find the focus by itself. */
export class Telescope {
  target: Target | null = null;
  /** Magnification now, and the one it is moving to. */
  power = 1;
  want = 1;
  tracking = true;
  autoFocus = true;
  autoPower = true;
  /** Sees heat instead of light: dust is no hindrance. */
  infrared = false;
  private warm = 0;
  /** Position of the eyepiece, 0 to 1, and where the picture would be sharp. */
  focus = 0.5;
  sharp = 0.5;
  /** Where it points, in world axes, and the directions to the right and up in the eyepiece. */
  readonly look = new Vector3(0, 0, -1);
  readonly right = new Vector3(1, 0, 0);
  readonly up = new Vector3(0, 1, 0);
  readonly toTarget = new Vector3(0, 0, -1);
  far = 1;
  /** Offset from the target, as tangents of the angle to the right and up. */
  private pan = { x: 0, y: 0 };
  /** Set after a star is picked: the view slides until the star is in the middle. */
  private centring = false;
  private slide = 0;
  private aim = new Quaternion();
  private anchor = { x: 0, y: 0 };
  private fitting = 1;
  /** World the camera is placed at, and how much wider its lens is than the real one. */
  body = 0;
  widen = 1;
  /** What the picture needs to know. */
  gaze: Gaze | null = null;

  get blur() { const off = Math.abs(this.focus - this.sharp); return off < 0.006 ? 0 : Math.min(0.09, off * 0.22); }
  get focused() { return this.blur === 0; }
  /** Width of the view, radians. */
  get field() { return 2 * Math.atan(WIDE / this.power); }
  /** Half the width of the view at a distance of one. */
  get half() { return WIDE / this.power; }
  get sight(): Sight | null { return this.target?.kind === 'sky' ? this.target.sight : null; }
  /** The most this target can be magnified. */
  get most() { const s = this.sight; return s ? clamp(this.fitting * (CLOSER[s.shape] ?? 60), 1e4, MOST) : WORLDS; }

  point(t: Target) {
    const was = this.target;
    this.target = t;
    this.pan.x = this.pan.y = 0;
    this.centring = false;
    this.autoPower = true;
    this.tracking = true;
    this.anchor.x = this.anchor.y = 0;
    this.slide = 0;
    if (t.kind === 'sky') { if (was && was.name !== t.name) this.power = Math.min(this.power, 1.6); this.infrared = hidden(t.sight); } // starts from the wide sky and dives in
    else { this.infrared = false; this.power = Math.min(this.power, WORLDS); this.focus = this.focus > 0.5 ? 0.12 : 0.88; } // a new distance: the picture has to be found again
  }
  /** Follows a star that is already in view, without a jump. */
  follow(t: Target, dir: Vector3) {
    const { infrared, power, want } = this, z = this.look.dot(dir);
    this.point(t);
    this.infrared = infrared; this.power = power; this.want = want;
    this.pan.x = -dir.dot(this.right) / z; this.pan.y = -dir.dot(this.up) / z;
    this.centring = true;
    this.autoPower = false;
  }
  /** Shows the whole sky again. */
  wide() { this.want = 1; this.autoPower = false; }
  /** Goes to the magnification that fits the target. */
  close() { this.autoPower = true; this.tracking = true; this.centring = true; }
  /** Magnifies `k` times more, around a point of the view. */
  zoomBy(k: number, at: ScopeInput['at'] = null) { this.want = clamp(this.want * k, 1, this.most); this.autoPower = false; this.anchor.x = at?.x ?? 0; this.anchor.y = at?.y ?? 0; if (at && Math.hypot(at.x, at.y) > 1.02) this.anchor.x = this.anchor.y = 0; }

  /** Place of a direction in the eyepiece, in half heights from its middle, or null when it is behind. */
  project(dir: Vector3): [number, number] | null { const z = this.look.dot(dir); return z <= 0 ? null : [this.right.dot(dir) / z / this.half, this.up.dot(dir) / z / this.half]; }

  /** The magnification that shows the whole target, with room around it. */
  private fit(ship: Ship): number {
    const t = this.target!, B = BODIES[t.body];
    if (t.kind === 'sky') { const s = t.sight, k = { star: 2.6, hole: 0.8, ball: 0.62, group: 0.8, disc: 0.95, sky: 1.1 }[s.shape] ?? 1.16; return clamp((WIDE * this.far) / (s.radius * k), 1, MOST); }
    const size = t.kind === 'body' ? B.radius * (B.id === 'saturn' ? 2.5 : 1.35) : t.kind === 'station' ? 110 : t.kind === 'site' ? (t.body === ship.ref ? 6000 : B.radius * 0.12) : B.radius;
    return clamp((WIDE * this.far) / size, 1, WORLDS);
  }

  private frame(f: Vector3, out: Quaternion) { return out.setFromRotationMatrix(m.lookAt(O, f, Math.abs(f.y) > 0.985 ? X : Y)); }
  /** Moves the view by tangents of the angle. */
  private shift(x: number, y: number) {
    if (this.tracking) { this.pan.x += x; this.pan.y += y; return; }
    this.frame(this.look, this.aim);
    this.look.set(x, y, -1).normalize().applyQuaternion(this.aim);
  }

  /** @param bearing gives the direction and distance to a target */
  update(ship: Ship, dt: number, input: ScopeInput, height: number, bearing: (t: Target, out: Vector3) => number, cam: CameraState) {
    const t = this.target!, sight = this.sight;
    this.far = Math.max(1, bearing(t, this.toTarget));
    this.fitting = this.fit(ship);
    if (input.zoom) this.zoomBy(Math.pow(0.72, input.zoom), input.at);
    if (this.autoPower) { this.want = this.fitting; this.anchor.x = this.anchor.y = 0; }
    const was = this.half, step = (Math.log(this.want) - Math.log(this.power)) * ease(sight ? 3.2 : 5, dt), fast = RUSH * dt * (sight ? 1 : 4);
    this.power *= Math.exp(clamp(step, -fast, fast));
    const px = (2 * this.half) / height, moved = input.x || input.y;
    if (moved) { this.shift(-input.x * px, input.y * px); this.centring = false; }
    if (this.anchor.x || this.anchor.y) this.shift(this.anchor.x * (was - this.half), this.anchor.y * (was - this.half)); // what is under the mouse stays there
    if (this.centring) { const k = 1 - ease(4, dt); this.pan.x *= k; this.pan.y *= k; if (Math.hypot(this.pan.x, this.pan.y) < this.half * 1e-4) this.centring = false; }
    if (this.tracking) {
      this.frame(this.toTarget, this.aim);
      this.look.set(this.pan.x, this.pan.y, -1).normalize().applyQuaternion(this.aim);
      if (Math.hypot(this.pan.x, this.pan.y) > 0.9 && moved) this.tracking = false; // far from the target you are on your own
    }
    this.frame(this.look, this.aim);
    this.right.copy(X).applyQuaternion(this.aim); this.up.copy(Y).applyQuaternion(this.aim);

    // focus: a real eyepiece has to move for every distance; for the stars it stays in one place
    this.sharp = sight ? 0.5 : 0.5 + 0.2 * Math.sin(Math.log10(this.far) * 1.3) + 0.14 * Math.sin(Math.log10(this.power) * 2.1);
    if (this.autoFocus) { this.slide += ((this.sharp - this.focus) * 46 - this.slide * 8.5) * Math.min(dt, 0.05); this.focus = clamp(this.focus + this.slide * Math.min(dt, 0.05), 0, 1); } else this.slide = 0;

    // the camera
    const B = BODIES[t.body], toCenter = a.copy(ship.sky.pos[t.body]).sub(ship.sky.pos[ship.ref]).sub(ship.pos);
    let D = toCenter.length(), radius = B.radius;
    if (sight) { toCenter.copy(this.toTarget); D = this.far; radius = sight.radius; } else toCenter.divideScalar(D || 1);
    const stand = !sight && t.body === 0 && D < radius * 400 && this.blocked(ship) !== ship.body.name ? D : Math.min(D, radius * STAND), k = D / stand, ahead = this.look.dot(toCenter), half = this.half * k;
    const side = b.copy(this.look).addScaledVector(toCenter, -ahead).clone(), s = side.length(), off = ahead > 0 ? s / ahead : 9; // tangent of the angle away from the world's centre
    const disc = sight?.shape === 'star' ? ((radius / D / this.half) * height) / 2 : 0; // radius on the picture, pixels
    this.body = t.body;
    if (sight ? disc > 0.4 : t.kind !== 'station' && t.body !== ship.ref && half < 0.7 && off * k < 0.7) {
      this.widen = k;
      cam.ref = t.body;
      if (sight) cam.pos.copy(sight.at).sub(STARS[ship.sky.home].at).multiplyScalar(LIGHT_YEAR).sub(ship.sky.pos[0]).addScaledVector(toCenter, -stand); else cam.pos.copy(toCenter).multiplyScalar(-stand);
      // the angle away from the middle grows as much as the view does
      const f = new Vector3().copy(toCenter);
      if (s > 1e-15) f.addScaledVector(side.divideScalar(s), Math.min(off * k, 3)).normalize();
      this.frame(f, cam.quat);
      this.seen.copy(f);
    } else {
      this.widen = 1;
      cam.ref = ship.ref;
      cam.pos.copy(ship.pos).addScaledVector(ship.around.up, 5);
      cam.quat.copy(this.aim);
      this.seen.copy(this.look);
    }
    cam.fov = clamp((2 * Math.atan(this.half * this.widen)) / DEG, 1e-7, 80);

    this.warm += ((this.infrared ? 1 : 0) - this.warm) * ease(6, dt);
    if (Math.abs(this.warm - (this.infrared ? 1 : 0)) < 0.01) this.warm = this.infrared ? 1 : 0;
    const wide = this.field / DEG, show = this.widen >= 3 && !sight ? 1 : 1 - clamp((wide - 4) / 5, 0, 1), aspect = innerWidth / innerHeight;
    this.gaze = {
      body: sight ? -1 : this.body, dir: this.seen, spread: Math.atan(Math.tan((cam.fov * DEG) / 2) * Math.hypot(1, aspect)), filter: !sight && this.widen > 1,
      deep: { right: this.right, up: this.up, look: this.look, tanX: this.half * aspect, tanY: this.half, ship: ship.place(new Vector3()), show, clear: this.warm }, only: !!sight && show === 1,
      star: sight && disc > 0.4 ? { rel: toCenter.clone().multiplyScalar((stand / radius) * MODEL), radius: MODEL, T: sight.T, turn: sight.id.length * 1.7 + sight.radius * 1e-7, share: smoothstep(0.4, 1.6, disc), dark: smoothstep(1, 12, disc) } : null,
    };
  }
  /** View direction of the camera that draws the picture. */
  readonly seen = new Vector3();

  /** The world that stands between the ship and the target, if any. */
  blocked(ship: Ship): string | null {
    const t = this.target!;
    for (let i = 0; i < BODIES.length; i++) {
      if (i === t.body && t.kind === 'body') continue;
      a.copy(ship.sky.pos[i]).sub(ship.sky.pos[ship.ref]).sub(ship.pos);
      const along = a.dot(this.toTarget);
      if (along <= 0 || along > this.far + (i === t.body ? -BODIES[i].radius * 0.02 : 0)) continue;
      if (a.addScaledVector(this.toTarget, -along).length() < BODIES[i].radius * 0.998) return BODIES[i].name;
    }
    return null;
  }
}

/** Whether dust hides something from our eyes. */
const hidden = (s: Sight) => ['Sagittarius A*', 'S2', 'Pistol Star', 'Westerlund 1', 'Stephenson 2 DFK 1'].includes(s.id);
