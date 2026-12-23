import { BufferAttribute, BufferGeometry, ClampToEdgeWrapping, DataTexture, HalfFloatType, LinearFilter, Mesh, Object3D, Quaternion, RGBAFormat, Vector3, type IUniform, type ShaderMaterial, type Texture } from 'three';
import type { BodyDef } from '../astro/bodies.ts';
import { groundMaterial, shadowMaterial, type GroundShared } from '../render/ground.ts';
import { dataTexture } from '../render/textures.ts';
import { FACES, GRID, SAMPLES, cubeCoords, cubeDir, tileSize } from './cube.ts';
import type { PaintData, TileData } from './messages.ts';
import type { WorkerPool } from './pool.ts';

const V = GRID + 1, RING = GRID * 4;
const UV = (() => {
  const a = new Float32Array((V * V + RING) * 2);
  for (let j = 0, o = 0; j < V; j++) for (let i = 0; i < V; i++) { a[o++] = i / GRID; a[o++] = j / GRID; }
  for (let e = 0, o = V * V * 2; e < 4; e++) for (let k = 0; k < GRID; k++) {
    const [i, j] = e === 0 ? [k, 0] : e === 1 ? [GRID, k] : e === 2 ? [GRID - k, GRID] : [0, GRID - k];
    a[o++] = i / GRID; a[o++] = j / GRID;
  }
  return new BufferAttribute(a, 2);
})();
const INDEX = (() => {
  const a: number[] = [];
  for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) {
    const p = j * V + i;
    a.push(p, p + 1, p + V + 1, p, p + V + 1, p + V);
  }
  for (let e = 0; e < 4; e++) for (let k = 0; k < GRID; k++) {
    const at = (n: number) => { const q = n % GRID, s = n === GRID ? (e + 1) % 4 : e; return s === 0 ? q : s === 1 ? q * V + GRID : s === 2 ? GRID * V + GRID - q : (GRID - q) * V; };
    const t0 = at(k), t1 = at(k + 1), s0 = V * V + e * GRID + k, s1 = V * V + ((e * GRID + k + 1) % RING);
    a.push(t0, s0, t1, t1, s0, s1);
  }
  return new BufferAttribute(new Uint16Array(a), 1);
})();

const EMPTY = dataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1, false, true);

interface Node {
  face: number; level: number; x: number; y: number; size: number;
  kids: Node[] | null;
  parent: Node | null;
  job: number;
  data: TileData | null;
  mesh: Mesh | null;
  shadow: Mesh | null;
  center: Vector3;
  used: number;
  paint: 'none' | 'asked' | 'ready' | 'missing';
  paintJob: number;
  photo: Texture | null;
  retryAt: number;
}

const inv = new Quaternion(), tmp = new Vector3();

/** The ground of one world: a quadtree of tiles that get finer the closer the camera is. */
export class Surface {
  readonly group = new Object3D();
  readonly shadowGroup = new Object3D();
  readonly maxLevel: number;
  readonly body: BodyDef;
  private index: number;
  private pool: WorkerPool;
  private shared: GroundShared;
  private defines: Record<string, string>;
  private roots: Node[];
  private frame = 0;
  private count = 0;
  private split = new Map<number, IUniform>();
  private soilLevel: number;
  /** Bigger numbers give finer ground further away. */
  detail = 2.6;
  /** A telescope pointed at this ground: only what it sees gets the full detail, the rest gets `base`. */
  gaze: { dir: Vector3; spread: number; base: number } | null = null;
  private gazeDir = new Vector3();
  /** Draw satellite pictures on Earth. */
  paintOn = false;
  offline = false;
  /** Camera in body axes, metres from the centre. */
  readonly eye = new Vector3();
  drawn = 0;

  constructor(body: BodyDef, index: number, pool: WorkerPool, shared: GroundShared, defines: Record<string, string>) {
    this.body = body; this.index = index; this.pool = pool; this.shared = shared;
    this.defines = { TILE: '1', ...defines };
    this.maxLevel = Math.max(2, Math.ceil(Math.log2(tileSize(body.radius, 0) / 24)));
    this.soilLevel = Math.log2(tileSize(body.radius, 0) / 3.2);
    this.roots = FACES.map((_, f) => this.node(f, 0, 0, 0, null));
    for (const g of [this.group, this.shadowGroup]) { g.matrixAutoUpdate = false; g.matrixWorldAutoUpdate = false; }
  }

  private node(face: number, level: number, x: number, y: number, parent: Node | null): Node {
    const d = [0, 0, 0], n = 2 ** level;
    cubeDir(face, -1 + (2 * (x + 0.5)) / n, -1 + (2 * (y + 0.5)) / n, d);
    return { face, level, x, y, size: tileSize(this.body.radius, level), kids: null, parent, job: 0, data: null, mesh: null, shadow: null, center: new Vector3(...d).multiplyScalar(this.body.radius), used: 0, paint: 'none', paintJob: 0, photo: null, retryAt: 0 };
  }

  get ready() { return this.roots.every(r => r.data); }

  /** Chooses which tiles to draw. `rel` is the planet centre from the camera, `rot` its orientation. */
  update(rel: Vector3, rot: Quaternion, now: number) {
    this.frame++;
    inv.copy(rot).invert();
    this.eye.copy(rel).negate().applyQuaternion(inv);
    this.group.children.length = 0;
    this.shadowGroup.children.length = 0;
    this.drawn = 0;
    const alt = this.eye.length(), R = this.body.radius;
    const low = R + Math.min(...this.roots.map(r => r.data?.min ?? 0));
    this.horizon = Math.sqrt(Math.max(0, alt * alt - low * low));
    this.low = low;
    if (this.gaze) this.gazeDir.copy(this.gaze.dir).applyQuaternion(inv);
    for (const [level, u] of this.split) u.value = this.splitAt(level);
    for (const r of this.roots) this.visit(r, rel, rot, now);
    if (this.frame % 60 === 0) this.prune();
  }
  private horizon = 0;
  private low = 0;

  private distance(n: Node): number {
    // to the nearest point of the tile, roughly
    const d = this.eye.distanceTo(n.center);
    return Math.max(d - n.size * 0.62, n.data ? Math.max(0, this.eye.length() - this.body.radius - n.data.max) : 0, 0.5);
  }

  private request(n: Node, dist: number, now: number) {
    if (n.data || now < n.retryAt) return;
    const p = dist / n.size + n.level * 0.02;
    if (n.job) { this.pool.setPriority(n.job, p); return; }
    n.job = this.pool.request('tile', this.index, n.face, n.level, n.x, n.y, p, d => {
      n.job = 0;
      if (!d || d.type !== 'tile') { n.retryAt = now + 2; return; }
      this.receive(n, d);
    });
  }

  private receive(n: Node, d: TileData) {
    n.data = d;
    n.center.fromArray(d.center);
    if (d.partial) this.offline = true;
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(d.positions, 3));
    g.setAttribute('morph', new BufferAttribute(d.morph, 3));
    g.setAttribute('uv', UV);
    g.setIndex(INDEX);
    const shade = new DataTexture(d.shade as Uint16Array<ArrayBuffer>, SAMPLES, SAMPLES, RGBAFormat, HalfFloatType);
    shade.minFilter = shade.magFilter = LinearFilter;
    shade.wrapS = shade.wrapT = ClampToEdgeWrapping;
    shade.needsUpdate = true;
    const split = this.splitUniform(n.level);
    const soil = [0, 3, 6, 9].map(k => {
      // soil squares keep one size on the ground whatever the tile level
      const rel = Math.round(this.soilLevel) - k - n.level;
      if (rel >= 0) return new Vector3(2 ** rel, 0, 0);
      const m = 2 ** -rel;
      return new Vector3(1 / m, (n.x % m) / m, (n.y % m) / m);
    });
    const [, U, W] = FACES[n.face], c = n.center.clone().normalize();
    const tu = new Vector3(...U).addScaledVector(c, -c.dot(tmp.set(U[0], U[1], U[2]))).normalize();
    const tv = new Vector3(...W).addScaledVector(c, -c.dot(tmp.set(W[0], W[1], W[2]))).normalize();
    const unit = tileSize(this.body.radius, Math.round(this.soilLevel));
    const mat = groundMaterial(this.shared, {
      uTile: { value: n.center }, uSplit: split, tShade: { value: shade }, tPaint: { value: EMPTY }, uPaint: { value: 0 }, uPaintAt: { value: new Vector3(0, 0, 1) },
      uOwnShade: { value: n.level >= 4 || !this.body.height ? 1 : 0 },
      uSoil: { value: soil }, uSoilSize: { value: [unit, unit * 8, unit * 64, unit * 512] },
      uTu: { value: tu }, uTv: { value: tv },
    }, this.defines);
    n.mesh = new Mesh(g, mat);
    n.shadow = new Mesh(g, shadowMaterial(split));
    for (const m of [n.mesh, n.shadow]) { m.matrixAutoUpdate = false; m.matrixWorldAutoUpdate = false; m.frustumCulled = false; }
    this.count++;
  }

  private splitUniform(level: number): IUniform {
    let u = this.split.get(level);
    if (!u) this.split.set(level, (u = { value: 1 }));
    u.value = this.splitAt(level);
    return u;
  }
  private splitAt(level: number) { return level === 0 ? 1e30 : this.detail * tileSize(this.body.radius, level - 1) * 1.05; }

  /** How far away a tile may be, in tile widths, before it is good enough as it is. */
  private want(n: Node): number {
    if (!this.gaze) return this.detail;
    const l = tmp.copy(n.center).sub(this.eye).length();
    return l < n.size || Math.acos(Math.max(-1, Math.min(1, tmp.dot(this.gazeDir) / l))) < this.gaze.spread + (n.size * 0.75) / l ? this.detail : this.gaze.base;
  }

  private visit(n: Node, rel: Vector3, rot: Quaternion, now: number) {
    n.used = this.frame;
    const dist = this.distance(n);
    if (!n.data) { this.request(n, dist, now); return; }
    // hidden behind the curve of the planet
    const top = this.body.radius + n.data.max, over = Math.sqrt(Math.max(0, top * top - this.low * this.low));
    if (n.level > 0 && dist > this.horizon + over + n.size * 0.2) return;
    if (n.level < this.maxLevel && dist < n.size * this.want(n)) {
      n.kids ??= [0, 1, 2, 3].map(k => this.node(n.face, n.level + 1, n.x * 2 + (k & 1), n.y * 2 + (k >> 1), n));
      let all = true;
      for (const k of n.kids) if (!k.data) { this.request(k, this.distance(k), now); k.used = this.frame; all = false; }
      if (all) { for (const k of n.kids) this.visit(k, rel, rot, now); return; }
    }
    this.draw(n, rel, rot, now, dist);
  }

  private draw(n: Node, rel: Vector3, rot: Quaternion, now: number, dist: number) {
    const mesh = n.mesh!, w = tmp.copy(n.center).applyQuaternion(rot).add(rel);
    mesh.matrixWorld.makeRotationFromQuaternion(rot).setPosition(w);
    this.group.children.push(mesh);
    this.drawn++;
    if (dist < 14000) {
      n.shadow!.matrixWorld.copy(mesh.matrixWorld);
      this.shadowGroup.children.push(n.shadow!);
    }
    if (this.paintOn && n.level >= 5) this.painting(n, now, dist);
  }

  /** Asks for a tile's photograph, once. */
  private askPaint(n: Node, now: number, priority: number) {
    if (n.paintJob) { this.pool.setPriority(n.paintJob, priority); return; }
    if (n.paint !== 'none' || now <= n.retryAt || !n.mesh) return;
    n.paint = 'asked';
    n.paintJob = this.pool.request('paint', this.index, n.face, n.level, n.x, n.y, priority, d => {
      n.paintJob = 0;
      const p = d as PaintData | null;
      if (!n.mesh) return;
      if (!p?.data) { n.paint = p?.offline || !p ? 'none' : 'missing'; n.retryAt = now + 15; return; }
      n.photo = dataTexture(p.data, p.size, p.size, false, true);
      n.paint = 'ready';
    });
  }

  /** Dresses a tile in its own photograph, or in the right corner of a wider one until that arrives. */
  private painting(n: Node, now: number, dist: number) {
    const u = (n.mesh!.material as ShaderMaterial).uniforms;
    let from: Node | null = n, up = 0;
    while (from && from.paint !== 'ready') { from = from.parent; up++; }
    if (from !== n) {
      // one wide photograph covers many tiles, so fetch that first
      let wide = n;
      for (let k = 0; k < 3 && wide.parent && wide.level > 5; k++) wide = wide.parent;
      if (!from || up > 3) { wide.used = this.frame; this.askPaint(wide, now, dist / n.size); }
      this.askPaint(n, now, dist / n.size + (from ? 1.5 : 3));
    }
    if (!from) return;
    const m = 2 ** up;
    u.tPaint.value = from.photo!;
    (u.uPaintAt.value as Vector3).set((n.x % m) / m, (n.y % m) / m, 1 / m);
    if (u.uPaint.value < 1) u.uPaint.value = Math.min(1, u.uPaint.value + 0.06);
  }

  private free(n: Node) {
    if (n.job) this.pool.cancel(n.job);
    if (n.paintJob) this.pool.cancel(n.paintJob);
    n.job = n.paintJob = 0;
    if (!n.mesh) return;
    const mat = n.mesh.material as ShaderMaterial;
    (mat.uniforms.tShade.value as Texture).dispose();
    n.photo?.dispose();
    n.photo = null;
    n.mesh.geometry.dispose();
    n.mesh = n.shadow = null;
    n.data = null;
    n.paint = 'none';
    this.count--;
  }

  /** Forgets tiles that have not been needed for a while. */
  private prune() {
    const keep = this.count > 900 ? 60 : 420;
    const walk = (n: Node) => {
      if (!n.kids) return;
      n.kids.forEach(walk);
      if (n.kids.every(k => !k.kids && this.frame - k.used > keep)) { n.kids.forEach(k => this.free(k)); n.kids = null; }
    };
    this.roots.forEach(walk);
  }

  dispose() {
    const walk = (n: Node) => { n.kids?.forEach(walk); this.free(n); };
    this.roots.forEach(walk);
    this.group.children.length = this.shadowGroup.children.length = 0;
  }

  private st = [0, 0];
  /**
   * Height of the ground that is on screen now, straight below a point in body axes.
   * Returns the tile level used, or -1 when nothing has loaded yet.
   */
  groundAt(p: Vector3, out: { h: number; normal?: Vector3; size: number }): number {
    const f = cubeCoords(p.x, p.y, p.z, this.st), S = (this.st[0] + 1) / 2, T = (this.st[1] + 1) / 2;
    let n: Node = this.roots[f];
    if (!n.data) return -1;
    for (;;) {
      if (!n.kids) break;
      const k = 2 ** (n.level + 1), x = Math.min(k - 1, Math.floor(S * k)), y = Math.min(k - 1, Math.floor(T * k));
      const c: Node = n.kids[(x & 1) + (y & 1) * 2];
      if (!c.data) break;
      n = c;
    }
    const k = 2 ** n.level, H = n.data!.heights;
    const q = (dx: number, dy: number) => {
      const u = Math.max(0, Math.min(SAMPLES - 1.0001, (S * k - n.x) * (SAMPLES - 1) + dx)), v = Math.max(0, Math.min(SAMPLES - 1.0001, (T * k - n.y) * (SAMPLES - 1) + dy));
      const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, o = j * SAMPLES + i;
      return (H[o] * (1 - a) + H[o + 1] * a) * (1 - b) + (H[o + SAMPLES] * (1 - a) + H[o + SAMPLES + 1] * a) * b;
    };
    out.h = q(0, 0);
    out.size = n.size;
    if (out.normal) {
      const e = n.size / (SAMPLES - 1), step = Math.max(1, 3 / e);
      const [, U, W] = FACES[f], up = tmp.copy(p).normalize();
      const du = (q(step, 0) - q(-step, 0)) / (2 * step * e), dv = (q(0, step) - q(0, -step)) / (2 * step * e);
      const nrm = out.normal.copy(up);
      const tu = new Vector3(...U).addScaledVector(up, -up.dot(new Vector3(...U))).normalize(), tv = new Vector3(...W).addScaledVector(up, -up.dot(new Vector3(...W))).normalize();
      nrm.addScaledVector(tu, -du).addScaledVector(tv, -dv).normalize();
    }
    return n.level;
  }

  /** The finest tiles near the camera, for scattering rocks. */
  *near(level: number, range: number): Generator<{ key: string; center: Vector3; size: number; face: number; level: number; x: number; y: number }> {
    const stack = [...this.roots];
    while (stack.length) {
      const n = stack.pop()!;
      if (!n.data || this.eye.distanceTo(n.center) - n.size * 0.75 > range) continue;
      if (n.level === level) { yield { key: `${n.face}/${n.level}/${n.x}/${n.y}`, center: n.center, size: n.size, face: n.face, level: n.level, x: n.x, y: n.y }; continue; }
      if (n.kids) stack.push(...n.kids);
    }
  }
}
