import { Matrix4, Quaternion, Vector3, Vector4, type IUniform, type Scene } from 'three';
import { DEG } from '../core/constants.ts';
import { BODIES, BODY_INDEX } from '../astro/bodies.ts';
import { dirFromLatLon, fromEquatorial, type Sky } from '../astro/ephemeris.ts';
import { SITES, type Site } from '../flight/places.ts';
import { Solid, solidMaterial } from '../render/solid.ts';
import type { Surface } from '../terrain/surface.ts';
import { base, station, tower } from './buildings.ts';

export const EARTH = BODY_INDEX.earth;
const HIGH = 420e3, A = BODIES[EARTH].radius + HIGH, N = Math.sqrt(BODIES[EARTH].gm / A ** 3), INC = 51.6 * DEG, NODE = 140 * DEG;
const ex = fromEquatorial(Math.cos(NODE), Math.sin(NODE), 0), ey = fromEquatorial(-Math.sin(NODE) * Math.cos(INC), Math.cos(NODE) * Math.cos(INC), Math.sin(INC));

/** Meridian Station circles Earth every 93 minutes. Position and velocity from Earth's centre. */
export function stationAt(t: number, pos: Vector3, vel: Vector3) {
  const a = (N * t) % (Math.PI * 2), c = Math.cos(a), s = Math.sin(a);
  pos.copy(ex).multiplyScalar(c * A).addScaledVector(ey, s * A);
  vel.copy(ex).multiplyScalar(-s * A * N).addScaledVector(ey, c * A * N);
}

const PAD = 22.5;
interface Base { site: Site; body: number; dir: Vector3; turn: Quaternion; h: number; size: number; parts: Solid[] }
const m = new Matrix4(), v = new Vector3(), w = new Vector3(), q = new Quaternion(), one = new Vector3(1, 1, 1), g = { h: 0, size: 0 };

/** Things people built: the station and the landing bases. */
export class Built {
  readonly pos = new Vector3();
  readonly vel = new Vector3();
  readonly quat = new Quaternion();
  private hub: Solid | null = null;
  private bases: Base[];
  private glow = new Vector4(1, 0, 0, 0);
  private shared: Record<string, IUniform>; private scene: Scene; private shade: Scene;

  constructor(shared: Record<string, IUniform>, scene: Scene, shade: Scene) {
    this.shared = shared; this.scene = scene; this.shade = shade;
    this.bases = SITES.filter(s => s.base).map(site => {
      const dir = dirFromLatLon(site.lat, site.lon), north = new Vector3(0, 1, 0).addScaledVector(dir, -dir.y).normalize(), east = north.clone().cross(dir);
      // x east, y up, z south
      return { site, body: BODY_INDEX[site.body], dir, turn: new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(east, dir, north.negate())), h: 0, size: 1e9, parts: [] };
    });
  }
  private add(s: Solid) { this.scene.children.push(s.mesh); this.shade.children.push(s.shadow); return s; }

  /** Raises the ground to the landing pad inside its circle. */
  pad(body: number, p: Vector3, out: { h: number; normal: Vector3; size: number }) {
    for (const b of this.bases) {
      if (b.body !== body || b.size > 1e8) continue;
      v.copy(p).normalize();
      const c = v.dot(b.dir);
      if (c < 0.99999 * Math.cos(PAD / BODIES[body].radius)) continue;
      if (v.sub(b.dir).length() * BODIES[body].radius < PAD) { out.h = b.h; out.normal.copy(b.dir); }
    }
  }

  update(sky: Sky, t: number, surface: (body: number) => Surface | null, rel: (body: number) => Vector3, time: number) {
    this.glow.w = time % 1.6 < 0.12 ? 1 : 0;
    stationAt(t, this.pos, this.vel);
    // keeps its belly to the Earth
    const up = v.copy(this.pos).normalize(), fwd = w.copy(this.vel).normalize();
    this.quat.setFromRotationMatrix(m.makeBasis(up.clone().cross(fwd).negate(), up, fwd.clone().negate()));
    const at = v.copy(rel(EARTH)).add(this.pos), far = at.length();
    if (far < 80000 && !this.hub) this.hub = this.add(new Solid(station(), solidMaterial(this.shared, { glow: this.glow })));
    if (this.hub) { this.hub.show(far < 90000, far < 200); this.hub.place(m.compose(at, this.quat, one)); }
    for (const b of this.bases) {
      const s = surface(b.body), R = BODIES[b.body].radius, d = v.copy(b.dir).multiplyScalar(R).applyQuaternion(sky.rot[b.body]).add(rel(b.body)).length();
      const near = !!s && d < 30000;
      if (near && s.groundAt(w.copy(b.dir).multiplyScalar(R), g) >= 0 && g.size < 600 && g.size < b.size * 0.99) {
        b.size = g.size;
        let top = -1e9;
        const e = new Vector3(1, 0, 0).applyQuaternion(b.turn), n = new Vector3(0, 0, 1).applyQuaternion(b.turn);
        for (let i = 0; i < 33; i++) { const a = i * 2.4, r = 24 * Math.sqrt(i / 32); if (s.groundAt(w.copy(b.dir).multiplyScalar(R).addScaledVector(e, Math.cos(a) * r).addScaledVector(n, Math.sin(a) * r), g) >= 0) top = Math.max(top, g.h); }
        b.h = top + 0.32;
      }
      const show = near && b.size < 1e8;
      if (show && !b.parts.length) { const mat = solidMaterial(this.shared, { glow: this.glow, both: true }); b.parts.push(this.add(new Solid(base(), mat))); if (b.site.id === 'ksc') b.parts.push(this.add(new Solid(tower(), mat))); }
      if (!b.parts.length) continue;
      q.copy(sky.rot[b.body]).multiply(b.turn);
      b.parts.forEach((p, i) => {
        p.show(show, show && d < 9000);
        const o = i ? new Vector3(-30, 0, -62) : new Vector3();
        p.place(m.compose(v.copy(b.dir).multiplyScalar(R + b.h - 0.27).applyQuaternion(sky.rot[b.body]).add(rel(b.body)).add(o.applyQuaternion(q)), q, one));
      });
    }
  }
}
