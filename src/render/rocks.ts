import { IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshBasicMaterial, Quaternion, Vector3, type BufferGeometry, type IUniform, type Scene, type ShaderMaterial } from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import type { BodyDef } from '../astro/bodies.ts';
import { mulberry, noise3 } from '../core/noise.ts';
import { cubeDir } from '../terrain/cube.ts';
import type { Surface } from '../terrain/surface.ts';
import { Kit, solidMaterial } from './solid.ts';

/** A few different stones, each a sphere with flattened and dented sides. */
function stone(seed: number, detail: number): BufferGeometry {
  let g: BufferGeometry = new IcosahedronGeometry(1, detail);
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  g = mergeVertices(g, 1e-3);
  const p = g.getAttribute('position'), v = new Vector3(), rnd = mulberry(seed), cuts = Array.from({ length: 9 }, () => ({ n: new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(), d: 0.55 + rnd() * 0.35 }));
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    for (const c of cuts) { const o = v.dot(c.n) - c.d; if (o > 0) v.addScaledVector(c.n, -o * 0.85); }
    v.multiplyScalar(1 + 0.16 * noise3(v.x * 2.1, v.y * 2.1, v.z * 2.1, seed) + 0.06 * noise3(v.x * 6, v.y * 6, v.z * 6, seed));
    p.setXYZ(i, v.x, v.y * 0.72, v.z);
  }
  g.computeVertexNormals();
  return new Kit().add(g, { color: 0xffffff, rough: 0.95 }).build();
}

interface Patch { meshes: InstancedMesh[]; shadows: InstancedMesh[]; center: Vector3; seen: number }
const tmp = new Vector3(), up = new Vector3(), q = new Quaternion(), q2 = new Quaternion(), s = new Vector3(), m = new Matrix4(), Y = new Vector3(0, 1, 0), one = new Vector3(1, 1, 1);
const black = new MeshBasicMaterial({ colorWrite: false });

/** Boulders scattered on airless worlds and Mars. Every place always has the same ones. */
export class Rocks {
  private kinds = [stone(3, 3), stone(11, 3), stone(29, 3), stone(47, 2), stone(71, 2)];
  private patches = new Map<string, Patch>();
  private mats = new Map<string, ShaderMaterial>();
  private frame = 0;
  private body: BodyDef | null = null;
  private shared: Record<string, IUniform>; private scene: Scene; private shade: Scene;
  constructor(shared: Record<string, IUniform>, scene: Scene, shade: Scene) { this.shared = shared; this.scene = scene; this.shade = shade; }

  private material(b: BodyDef) {
    let x = this.mats.get(b.id);
    if (!x) {
      x = solidMaterial(this.shared);
      const c = [(b.color >> 16) & 255, (b.color >> 8) & 255, b.color & 255].map(v => Math.pow(v / 255, 2.2)), l = c[0] * 0.3 + c[1] * 0.5 + c[2] * 0.2, k = (b.albedo * 0.95) / Math.max(l, 0.02);
      x.fragmentShader = x.fragmentShader.replace('vec3 base = vTint;', `vec3 base = vec3(${c.map(v => (v * k).toFixed(4)).join(', ')}) * (.75 + .5 * fract(vP.x * 13.1 + vP.y * 7.7) * .4);`);
      this.mats.set(b.id, x);
    }
    return x;
  }

  private make(b: BodyDef, surf: Surface, t: { center: Vector3; size: number; face: number; level: number; x: number; y: number }): Patch {
    const rnd = mulberry((t.face * 73856093) ^ (t.x * 19349663) ^ (t.y * 83492791) ^ t.level), k = 2 ** t.level, lists: Matrix4[][] = this.kinds.map(() => []);
    const dens = b.id === 'mars' ? 0.012 : 0.007 + 0.006 * (b.craters ?? 0.5), n = Math.min(260, Math.round(dens * t.size * t.size * (0.4 + 1.2 * rnd()))), g = { h: 0, normal: new Vector3(), size: 0 };
    for (let i = 0; i < n; i++) {
      const [x, y, z] = cubeDir(t.face, ((t.x + rnd()) / k) * 2 - 1, ((t.y + rnd()) / k) * 2 - 1, []);
      const r = 0.09 / Math.pow(rnd() + 0.004, 0.62) * (rnd() > 0.985 ? 2.2 : 1), tilt = rnd() * 6.28, kind = Math.floor(rnd() * this.kinds.length);
      if (surf.groundAt(tmp.set(x, y, z).multiplyScalar(b.radius), g) < 0) continue;
      up.set(x, y, z);
      tmp.multiplyScalar(1 + (g.h + r * 0.28) / b.radius).sub(t.center);
      q.setFromUnitVectors(Y, g.normal).multiply(q2.setFromAxisAngle(Y, tilt));
      lists[kind].push(new Matrix4().compose(tmp, q, s.set(r * (0.8 + rnd() * 0.6), r * (0.7 + rnd() * 0.5), r)));
    }
    const patch: Patch = { meshes: [], shadows: [], center: t.center.clone(), seen: 0 };
    lists.forEach((l, i) => {
      if (!l.length) return;
      const a = new Float32Array(l.length * 16);
      l.forEach((x, j) => x.toArray(a, j * 16));
      const inst = new InstancedBufferAttribute(a, 16);
      for (const [mat, list] of [[this.material(b), patch.meshes], [black, patch.shadows]] as const) {
        const o = new InstancedMesh(this.kinds[i], mat, l.length);
        o.instanceMatrix = inst; o.frustumCulled = false; o.matrixAutoUpdate = false; o.matrixWorldAutoUpdate = false; o.userData.keep = true;
        list.push(o);
      }
    });
    this.scene.children.push(...patch.meshes);
    this.shade.children.push(...patch.shadows);
    return patch;
  }
  private drop(key: string) {
    const p = this.patches.get(key)!;
    for (const [sc, l] of [[this.scene, p.meshes], [this.shade, p.shadows]] as const) { sc.children = sc.children.filter(c => !(l as unknown[]).includes(c)); for (const o of l) o.dispose(); }
    this.patches.delete(key);
  }

  /** @param rel planet centre from the camera */
  update(b: BodyDef, surf: Surface | null, rel: Vector3, rot: Quaternion, height: number) {
    this.frame++;
    if (this.body !== b) { for (const k of [...this.patches.keys()]) this.drop(k); this.body = b; }
    const on = surf && surf.ready && height < 900 && b.kind === 'rock' && b.id !== 'earth' && b.id !== 'venus' && b.id !== 'titan';
    if (on && this.frame % 6 === 0) {
      const level = Math.max(3, Math.round(Math.log2((b.radius * Math.PI * 0.5) / 95)));
      let made = 0;
      for (const t of surf.near(level, 420)) {
        const p = this.patches.get(t.key);
        if (p) p.seen = this.frame;
        else if (made++ < 2) { const n = this.make(b, surf, t); n.seen = this.frame; this.patches.set(t.key, n); }
      }
    }
    for (const [k, p] of this.patches) {
      if (this.frame - p.seen > 40) { this.drop(k); continue; }
      m.compose(tmp.copy(p.center).applyQuaternion(rot).add(rel), rot, one);
      for (const o of p.meshes) o.matrixWorld.copy(m);
      for (const o of p.shadows) o.matrixWorld.copy(m);
    }
  }
}
