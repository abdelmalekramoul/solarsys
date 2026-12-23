import { Matrix4, Quaternion, Vector3 } from 'three';
import { DEG, clamp, ease } from '../core/constants.ts';
import { BODIES } from '../astro/bodies.ts';
import type { Target } from '../flight/autopilot.ts';
import type { Ship } from '../flight/ship.ts';
import type { CameraState } from '../render/world.ts';

/** Half the width of the view at magnification 1, as a tangent. */
const WIDE = Math.tan(30 * DEG);
/** A far world is drawn from this many radii away with a wider lens: the same picture, without rounding errors. */
const STAND = 120;
export const MOST = 3e8;

const a = new Vector3(), b = new Vector3(), m = new Matrix4();

/** A telescope on the ship. It can follow its target, choose the magnification and find the focus by itself. */
export class Telescope {
  target: Target | null = null;
  /** Magnification now, and the one it is moving to. */
  power = 1;
  want = 1;
  tracking = true;
  autoFocus = true;
  autoPower = true;
  /** Position of the eyepiece, 0 to 1, and where the picture would be sharp. */
  focus = 0.5;
  sharp = 0.5;
  /** Where it points, in world axes. */
  readonly look = new Vector3(0, 0, -1);
  readonly toTarget = new Vector3(0, 0, -1);
  far = 1;
  /** Offset from the target, as tangents of the angle to the right and up. */
  private pan = { x: 0, y: 0 };
  private slide = 0;
  private aim = new Quaternion();
  /** World the camera is placed at, and how much wider its lens is than the real one. */
  body = 0;
  widen = 1;

  get blur() { const off = Math.abs(this.focus - this.sharp); return off < 0.006 ? 0 : Math.min(0.09, off * 0.22); }
  get focused() { return this.blur === 0; }
  /** Width of the view, radians. */
  get field() { return 2 * Math.atan(WIDE / this.power); }

  point(t: Target) {
    this.target = t;
    this.pan.x = this.pan.y = 0;
    this.autoPower = true;
    this.tracking = true;
    this.focus = this.focus > 0.5 ? 0.12 : 0.88; // a new distance: the picture has to be found again
    this.slide = 0;
  }

  /** The magnification that shows the whole target, with room around it. */
  private fit(ship: Ship): number {
    const t = this.target!, B = BODIES[t.body];
    const size = t.kind === 'body' ? B.radius * (B.id === 'saturn' ? 2.5 : 1.35) : t.kind === 'station' ? 110 : t.kind === 'site' ? (t.body === ship.ref ? 6000 : B.radius * 0.12) : B.radius;
    return clamp((WIDE * this.far) / size, 1, MOST);
  }

  /** @param bearing gives the direction and distance to a target */
  update(ship: Ship, dt: number, input: { x: number; y: number; zoom: number }, height: number, bearing: (t: Target, out: Vector3) => number, cam: CameraState) {
    const t = this.target!;
    this.far = Math.max(1, bearing(t, this.toTarget));
    if (input.zoom) { this.want = clamp(this.want * Math.pow(0.8, input.zoom), 1, MOST); this.autoPower = false; }
    if (this.autoPower) this.want = this.fit(ship);
    this.power = Math.exp(Math.log(this.power) + (Math.log(this.want) - Math.log(this.power)) * ease(5, dt));
    const px = (2 * WIDE) / this.power / height;

    // where to look: locked on the target, or left where it was
    const frame = (f: Vector3, out: Quaternion) => out.setFromRotationMatrix(m.lookAt(b.set(0, 0, 0), f, Math.abs(f.y) > 0.985 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0)));
    if (this.tracking) {
      this.pan.x -= input.x * px; this.pan.y += input.y * px;
      frame(this.toTarget, this.aim);
      this.look.set(this.pan.x, this.pan.y, -1).normalize().applyQuaternion(this.aim);
    } else if (input.x || input.y) {
      frame(this.look, this.aim);
      this.look.set(-input.x * px, input.y * px, -1).normalize().applyQuaternion(this.aim);
    }

    // focus: a real eyepiece has to move for every distance and every magnification
    this.sharp = 0.5 + 0.2 * Math.sin(Math.log10(this.far) * 1.3) + 0.14 * Math.sin(Math.log10(this.power) * 2.1);
    if (this.autoFocus) { this.slide += ((this.sharp - this.focus) * 46 - this.slide * 8.5) * Math.min(dt, 0.05); this.focus = clamp(this.focus + this.slide * Math.min(dt, 0.05), 0, 1); } else this.slide = 0;

    // the camera
    const B = BODIES[t.body], toCenter = a.copy(ship.sky.pos[t.body]).sub(ship.sky.pos[ship.ref]).sub(ship.pos), D = toCenter.length();
    toCenter.divideScalar(D || 1);
    const stand = t.body === 0 && D < B.radius * 400 && this.blocked(ship) !== ship.body.name ? D : Math.min(D, B.radius * STAND), k = D / stand, ahead = this.look.dot(toCenter), half = (WIDE / this.power) * k;
    const side = b.copy(this.look).addScaledVector(toCenter, -ahead).clone(), s = side.length(), off = ahead > 0 ? s / ahead : 9; // tangent of the angle away from the world's centre
    this.body = t.body;
    if (t.kind !== 'station' && t.body !== ship.ref && half < 0.7 && off * k < 0.7) {
      this.widen = k;
      cam.ref = t.body;
      cam.pos.copy(toCenter).multiplyScalar(-stand);
      // the angle away from the middle grows as much as the view does
      const f = new Vector3().copy(toCenter);
      if (s > 1e-15) f.addScaledVector(side.divideScalar(s), off * k).normalize();
      frame(f, cam.quat);
      this.seen.copy(f);
    } else {
      this.widen = 1;
      cam.ref = ship.ref;
      cam.pos.copy(ship.pos).addScaledVector(ship.around.up, 5);
      frame(this.look, cam.quat);
      this.seen.copy(this.look);
    }
    cam.fov = clamp((2 * Math.atan((WIDE / this.power) * this.widen)) / DEG, 1e-7, 80);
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
