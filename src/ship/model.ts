import { Matrix4, Quaternion, Vector3, Vector4, type IUniform, type Scene } from 'three';
import { Solid, solidMaterial } from '../render/solid.ts';
import { Cockpit } from './cockpit.ts';
import { Glow } from './glow.ts';
import { LEGS, M, fuselageGeometry, hullPaint, leg, structure } from './shape.ts';

/** The Petrel as you see it: hull, wings, moving legs, cockpit and flames. */
export class ShipModel {
  private hull: Solid; private rest: Solid; private legs: Solid[];
  readonly cockpit: Cockpit;
  readonly glow: Glow;
  readonly matrix = new Matrix4();
  readonly lights = new Vector4(1, 0, 0, 0);
  inside = false;
  private one = new Vector3(1, 1, 1); private m = new Matrix4();

  constructor(shared: Record<string, IUniform>, view: Record<string, IUniform>, scene: Scene, shadows: Scene) {
    const hull = fuselageGeometry(), rest = structure();
    this.hull = new Solid(hull, solidMaterial(shared, { paint: hullPaint(), glow: this.lights }));
    this.rest = new Solid(rest, solidMaterial(shared, { glow: this.lights, both: true }));
    const m = solidMaterial(shared, { glow: this.lights });
    this.legs = LEGS.map(l => new Solid(leg(l.main), m));
    this.cockpit = new Cockpit(shared);
    this.glow = new Glow(view, hull, rest);
    for (const s of [this.hull, this.rest, ...this.legs, ...this.cockpit.parts]) { scene.children.push(s.mesh); shadows.children.push(s.shadow); }
  }

  update(rel: Vector3, q: Quaternion, gear: number, time: number, power: { main: number; lift: number; lamps: boolean }) {
    this.matrix.compose(rel, q, this.one);
    const blink = (time % 1.3) < 0.07 || ((time % 1.3) > 0.16 && (time % 1.3) < 0.21) ? 1 : 0;
    this.lights.set(1, power.main, Math.max(power.lift, 0), blink);
    this.hull.place(this.matrix); this.rest.place(this.matrix);
    this.hull.show(!this.inside); this.rest.show(!this.inside);
    const g = gear * gear * (3 - 2 * gear);
    this.legs.forEach((l, i) => {
      l.show(!this.inside && gear > 0.02);
      const h = LEGS[i];
      l.place(this.m.copy(this.matrix).multiply(M(h.hinge.x, h.hinge.y + (1 - g) * 0.3, h.hinge.z, (1 - g) * h.fold)));
    });
    this.cockpit.show(this.inside);
  }

  /** Leaves only the shadow, or nothing at all once the ship is gone. */
  hide(gone: boolean) {
    for (const p of [this.hull, this.rest, ...this.legs]) p.show(false, !gone && p.shadow.visible);
    if (gone) this.cockpit.show(false);
  }
}
