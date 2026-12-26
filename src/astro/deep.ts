import { Color, Vector3 } from 'three';
import { clamp } from '../core/constants.ts';
import { FAMOUS } from './famous.ts';
import { LIGHT_YEAR, STARS, SUN_RADIUS, starTint } from './stars.ts';

/** Something far away that a telescope can look at. Place in light-years from the Sun, radius in metres (half the size of a nebula or cluster). */
export interface Sight {
  id: string; name: string; group: string; note: string; at: Vector3; radius: number;
  /** How it is drawn: 'star' is a ball of fire, 'hole' the black hole, 'ball', 'group' and 'disc' are swarms of stars, 'sky' has nothing of its own. */
  shape: string; look: number[];
  /** Stars only: temperature in K, light in Suns, and whether it is in the catalogues or made up. */
  T: number; L: number; real: boolean;
  /** Number in STARS, when the ship can fly there. */
  star?: number;
}

export const SIGHTS: Sight[] = FAMOUS.map(([name, group, shape, x, y, z, size, T, R, look, note]) => ({
  id: name, name, group, note, shape, look, at: new Vector3(x, y, z), radius: size ? (size / 2) * LIGHT_YEAR : R * SUN_RADIUS, T, L: R * R * (T / 5772) ** 4, real: true,
}));
/** A star that the ship can reach, seen through the telescope. */
export function sightOfStar(k: number): Sight {
  const s = STARS[k];
  return { id: `near ${k}`, name: s.name, group: 'Nearest stars', note: s.note, at: s.at, radius: s.R * SUN_RADIUS, shape: 'star', look: [], T: s.T, L: s.L, real: true, star: k };
}

/**
 * Numbers for a pattern of stars that is the same every time it is made. Each cell of the sky has its own.
 * Plain 32-bit steps, so that every version of the game finds the same star in the same place.
 */
export function dice(a: number, b = 0, c = 0, d = 0) {
  let s = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791) ^ Math.imul(d, 39916801)) >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const bell = (r: () => number) => { let x = 0; for (let i = 0; i < 6; i++) x += r(); return (x - 3) * 1.414; };

/** Difference between the light we see and all the light of a star, in magnitudes. */
const unseen = (T: number) => (T < 5000 ? -6 * Math.pow(5000 / T - 1, 1.2) : T > 8000 ? -5 * Math.log10(T / 8000) : 0);
const DWARF: [number, number][] = [[-6, 40000], [-3, 25000], [0, 10500], [1.5, 8800], [3, 7000], [4.8, 5800], [6.5, 5000], [8.5, 4000], [11, 3400], [14, 3000], [17, 2700]];
/** Light in Suns, temperature and radius in metres of a star, from how bright it looks, how far it is and what dust takes away. */
export function starFrom(mag: number, ly: number, tau: number, T: number, keep: boolean) {
  const M = mag - 5 * Math.log10(ly / 32.6156) - 1.086 * tau;
  if (!keep && M > 1.5) { let i = 1; while (i < DWARF.length - 1 && DWARF[i][0] < M) i++; const [a, b] = [DWARF[i - 1], DWARF[i]]; T = a[1] * Math.pow(b[1] / a[1], clamp((M - a[0]) / (b[0] - a[0]), 0, 1)) * (0.94 + 0.12 * (T % 1)); }
  const L = Math.pow(10, (4.74 - M - unseen(T)) / 2.5);
  return { T, L, radius: clamp(Math.sqrt(L) * (5772 / T) ** 2, 0.09, 1500) * SUN_RADIUS };
}

/** Finest cells: a cell of level n is a quarter of a turn cut into 2^n. With all levels together the sky holds about 100 billion stars. */
const FIRST = 6, LAST = 15, PER = 40, MODEL = 6;
/** Magnitude of the stars of the first level, and how much fainter each level is. */
const MAG = 11.3, STEP = 1.55;
const turn = Math.PI / 2;
/** Direction of a point on one face of a cube around the Sun, 0 to 1 each way. */
function onFace(f: number, u: number, w: number, out: Vector3) {
  const p = [0, 0, 0], a = f >> 1;
  p[a] = f & 1 ? -1 : 1; p[(a + 1) % 3] = Math.tan(((u - 0.5) * Math.PI) / 2); p[(a + 2) % 3] = Math.tan(((w - 0.5) * Math.PI) / 2);
  return out.set(p[0], p[1], p[2]).normalize();
}
function cellOf(x: number, y: number, z: number, side: number) {
  const p = [x, y, z], q = [Math.abs(x), Math.abs(y), Math.abs(z)], a = q[0] >= q[1] && q[0] >= q[2] ? 0 : q[1] >= q[2] ? 1 : 2;
  const c = (v: number) => clamp(Math.floor(((Math.atan(v / q[a]) / (Math.PI / 4) + 1) / 2) * side), 0, side - 1);
  return ((a * 2 + (p[a] < 0 ? 1 : 0)) * side + c(p[(a + 2) % 3])) * side + c(p[(a + 1) % 3]);
}

/** A few stars together: place in light-years from the Sun, magnitude, dust in front, temperature; then what the picture needs: colour, light, and light in infrared. */
export interface Bunch { key: string; n: number; at: Float64Array; mag: Float32Array; tau: Float32Array; T: Float32Array; rgb: Float32Array; lum: Float32Array; heat: Float32Array }
const bunch = (key: string, n: number): Bunch => ({ key, n, at: new Float64Array(n * 3), mag: new Float32Array(n), tau: new Float32Array(n), T: new Float32Array(n), rgb: new Float32Array(n * 3), lum: new Float32Array(n), heat: new Float32Array(n) });
/** The eye does not see twice the light as twice as bright. */
const EYE = 0.4 * 0.62;
/** Share of the dust that infrared light passes through. */
const THROUGH = 0.85;
/** Works out colour and light once the stars of a bunch are known. */
function paint(b: Bunch): Bunch {
  for (let i = 0; i < b.n; i++) {
    starTint(b.T[i], c);
    b.rgb[i * 3] = c.r * Math.exp(0.12 * b.tau[i]); b.rgb[i * 3 + 1] = c.g; b.rgb[i * 3 + 2] = c.b * Math.exp(-0.18 * b.tau[i]);
    b.lum[i] = Math.pow(10, -EYE * b.mag[i]); b.heat[i] = Math.pow(10, -EYE * (b.mag[i] - 1.086 * THROUGH * b.tau[i]));
  }
  return b;
}

/** One star in the eyepiece. */
export interface Seen { from: Bunch; i: number }

const v = new Vector3(), w = new Vector3(), c = new Color();

/**
 * Every star of the galaxy, for the telescope. The game keeps 725,800 stars in memory; the others are worked out for the
 * small piece of sky in view, level by level: each level has four times as many stars, and fainter ones. The dice of a
 * cell never change, so a star is always found again in the same place. Where they stand follows the stars of the galaxy
 * file: a new star takes its distance and its dust from one of the stars around it.
 */
export class DeepSky {
  private dir: Int16Array | null = null;
  private data: Uint8Array | null = null;
  /** Stars of the galaxy file sorted by cell, and where each cell begins. */
  private order = new Uint32Array(0);
  private first = new Uint32Array(0);
  private mean = 1;
  private real: Bunch | null = null;
  /** The stars the ship can reach. Their magnitudes are the ones from 32.6 light-years. */
  readonly near: Bunch;
  private titles: { name: string; at: Vector3 }[] = [];
  private cells = new Map<number, Bunch>();
  private swarms = new Map<Sight, Bunch>();
  private extra: Bunch | null = null;
  /** Names of catalogue stars, by their number. */
  readonly names = new Map<number, string>();
  /** What is in view now. */
  readonly bunches: { from: Bunch; show: number }[] = [];
  ready = false;

  constructor() {
    const n = this.near = bunch('near', STARS.length);
    STARS.forEach((s, k) => { s.at.toArray(n.at, k * 3); n.mag[k] = s.V; n.T[k] = s.T; });
    paint(n);
  }

  setGalaxy(dir: Int16Array, data: Uint8Array) { this.dir = dir; this.data = data; }
  setCatalogue(at: Float32Array, mag: Float32Array, T: Float32Array, names: { name: string; at: Vector3 }[]) {
    const b = this.real = bunch('real', mag.length);
    b.at.set(at); b.mag.set(mag); b.T.set(T);
    this.titles = names;
  }
  /** Gives catalogue stars their names, and hides the ones that are in the list of famous things. */
  private match() {
    const b = this.real!, dir = new Float64Array(b.n * 3);
    for (let i = 0; i < b.n; i++) v.fromArray(b.at, i * 3).normalize().toArray(dir, i * 3);
    const find = (at: Vector3) => { const d = w.copy(at).normalize(); let best = -1, most = 1 - 2e-7; for (let i = 0; i < b.n; i++) { const k = dir[i * 3] * d.x + dir[i * 3 + 1] * d.y + dir[i * 3 + 2] * d.z; if (k > most) { most = k; best = i; } } return best; };
    for (const t of this.titles) { const i = find(t.at); if (i >= 0) this.names.set(i, t.name); }
    for (const s of SIGHTS) if (s.shape === 'star') { const i = find(s.at); if (i >= 0) b.mag[i] = 99; }
    paint(b);
  }

  private place(i: number, out: Vector3) { // unfolds a star of the galaxy file
    const x = Math.max(-1, this.dir![i * 2] / 32767), y = Math.max(-1, this.dir![i * 2 + 1] / 32767), z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) out.set((1 - Math.abs(y)) * (x < 0 ? -1 : 1), (1 - Math.abs(x)) * (y < 0 ? -1 : 1), z); else out.set(x, y, z);
    return out.normalize();
  }
  private reach(i: number) { return 32 * Math.pow(2, (17 * this.data![i * 4]) / 255); }
  private heat(i: number) { return 2500 * Math.pow(10, this.data![i * 4 + 1] / 255); }
  private dust(i: number) { return (this.data![i * 4 + 2] / 255) * 6; }
  private magOf(i: number) { return 10.6 - 2.5 * ((this.data![i * 4 + 3] / 255) * 12 - 6) * 0.30103; }

  /** Sorts the galaxy file by place in the sky, once, when the telescope is first used. */
  prepare() {
    if (this.ready || !this.dir || !this.real) return;
    const side = 1 << MODEL, total = 6 * side * side, n = this.dir.length / 2, cell = new Uint16Array(n), first = new Uint32Array(total + 1);
    for (let i = 0; i < n; i++) { this.place(i, v); first[(cell[i] = cellOf(v.x, v.y, v.z, side)) + 1]++; }
    for (let k = 0; k < total; k++) first[k + 1] += first[k];
    const next = first.slice(), order = new Uint32Array(n);
    for (let i = 0; i < n; i++) order[next[cell[i]]++] = i;
    this.first = first; this.order = order; this.mean = n / total; this.ready = true;
    this.match();
    this.edges();
  }

  /** A real place to look at for both ends of the disc: the stars of the galaxy file that are farthest out. */
  private edges() {
    if (SIGHTS.some(s => s.id === 'edge near')) return;
    const centre = SIGHTS[0].at.clone(), R0 = centre.length(), to = centre.clone().normalize();
    let near = -1, far = -1, a = 0, b = 0;
    for (let i = 0; i < this.dir!.length / 2; i++) {
      const d = this.reach(i); if (d < 15000 || d > 90000) continue;
      const along = this.place(i, v).dot(to); if (Math.abs(along) < 0.8) continue;
      const out = w.copy(v).multiplyScalar(d).sub(centre).length(); if (out > 52000) continue;
      if (along < 0 && out > a) { a = out; near = i; } else if (along > 0 && d > R0 && out > b) { b = out; far = i; }
    }
    const add = (i: number, id: string, name: string, note: string) => { if (i >= 0) SIGHTS.push({ ...this.sightOf({ from: this.file([i]), i: 0 }), id, name, note, group: 'The galaxy' }); };
    add(near, 'edge near', 'Star at the near edge', 'One of the last stars of the galaxy on our side. Behind it there is almost nothing until the next galaxy.');
    add(far, 'edge far', 'Star at the far edge', 'One of the last stars on the other side of the galaxy, behind the centre.');
  }
  /** Stars of the galaxy file as a bunch. */
  private file(list: number[] | Uint32Array): Bunch {
    const b = bunch('file', list.length);
    list.forEach((k: number, i: number) => { this.place(k, v).multiplyScalar(this.reach(k)).toArray(b.at, i * 3); b.mag[i] = this.magOf(k); b.tau[i] = this.dust(k); b.T[i] = this.heat(k); });
    b.key = `file ${list[0]}`;
    return paint(b);
  }
  /** Any star of the galaxy, near or at its far end. */
  random(): Sight {
    this.prepare();
    let i = 0;
    for (let t = 0; t < 40; t++) { i = Math.floor(Math.random() * (this.dir!.length / 2)); if (this.reach(i) < 95000) break; }
    return this.sightOf({ from: this.file([i]), i: 0 });
  }

  private cell(f: number, l: number, x: number, y: number, clear: boolean, busy: boolean): Bunch | null {
    const key = ((((clear ? 1 : 0) * 16 + l) * 8 + f) * 32768 + x) * 32768 + y, had = this.cells.get(key);
    if (had || busy) return had ?? null;
    const side = 1 << l, r = dice(f * 64 + l, x, y, clear ? 7 : 1), model = 1 << MODEL, around: number[] = [];
    let count = 0;
    for (let k = 0; k < 6; k++) { onFace(f, clamp((x + r()) / side + (r() - 0.5) / model, 0, 1), clamp((y + r()) / side + (r() - 0.5) / model, 0, 1), v); const c = around[k] = cellOf(v.x, v.y, v.z, model); count += this.first[c + 1] - this.first[c]; }
    if (clear) { // in infrared the stars behind the dust come out: most of them stand around the centre of the galaxy
      onFace(f, (x + 0.5) / side, (y + 0.5) / side, v);
      const off = v.angleTo(SIGHTS[0].at), b = Math.asin(clamp(v.dot(NORTH), -1, 1));
      count = 7 * Math.exp(-Math.abs(b) / 0.035 - off / 0.35) + 4 * Math.exp(-off / 0.11);
    } else count /= 6 * this.mean;
    const n = Math.min(380, Math.floor(PER * count + r())), b = bunch(clear ? 'behind the dust' : 'made', n);
    for (let i = 0; i < n; i++) {
      const c = around[Math.floor(r() * 6)], a = this.first[c], many = this.first[c + 1] - a, k = this.order[many ? a + Math.floor(r() * many) : Math.floor(r() * this.order.length)];
      const far = clear ? 26000 + bell(r) * 3500 : Math.max(200, this.reach(k) * Math.exp(bell(r) * 0.12));
      onFace(f, (x + r()) / side, (y + r()) / side, v).multiplyScalar(far).toArray(b.at, i * 3);
      b.tau[i] = clear ? 9 : this.dust(k); b.T[i] = clear ? 4300 * Math.exp(bell(r) * 0.15) : this.heat(k) * (0.97 + 0.06 * r());
      b.mag[i] = MAG + STEP * (l - FIRST + r()) + (clear ? 0.6 + 1.086 * 9 * THROUGH : 0);
    }
    if (this.cells.size > 2500) this.cells.clear();
    this.cells.set(key, paint(b));
    return b;
  }

  /** The stars that belong to a famous thing: a cluster, the ones that light a nebula, or the crowd around the black hole. */
  private swarm(s: Sight): Bunch | null {
    let b = this.swarms.get(s);
    if (b) return b;
    const R = s.radius / LIGHT_YEAR, r = dice(s.name.length * 977 + Math.round(R * 100), Math.round(Math.abs(s.at.x) * 10)), ball = s.shape === 'ball', disc = s.shape === 'disc', group = s.shape === 'group', hole = s.shape === 'hole';
    const n = hole ? 7000 : ball || disc || group ? s.look[0] : s.look[8] ?? 0;
    if (!n) return null;
    b = bunch(`in ${s.name}`, n);
    const fit = levelFor((2.7 * s.radius) / LIGHT_YEAR / s.at.length()), one = n === 1, core = s.look[1] ?? 0.4;
    const view = s.at.clone().normalize(), north = POLE.clone().addScaledVector(view, -view.dot(POLE)).normalize(), side = view.clone().cross(north), long = side.clone().multiplyScalar(Math.cos(TILT)).addScaledVector(north, Math.sin(TILT)), wide = side.clone().multiplyScalar(-Math.sin(TILT)).addScaledVector(north, Math.cos(TILT));
    for (let i = 0; i < n; i++) {
      do v.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); while (v.lengthSq() > 1 || v.lengthSq() < 1e-4);
      v.normalize();
      const q = r();
      let d: number, mag = limit(fit) - 2.4 + 6.5 * Math.pow(r(), 0.75), T = 4600 * Math.exp(bell(r) * 0.2);
      if (hole) { d = 0.004 * Math.pow(60000, q); mag = limit(levelFor((5 * d) / 26670)) - 1.4 + 3 * r(); T = r() < 0.3 && d < 3 ? 22000 : 4300 * Math.exp(bell(r) * 0.2); v.multiplyScalar(d); }
      else if (ball) { d = core * R * Math.sqrt(1 / (Math.pow(q * 0.985, -2 / 3) - 1)); v.multiplyScalar(Math.min(d, R)); if (r() < 0.03) T = 9500; else if (mag < limit(fit) - 1) T = 4000; }
      else if (disc) { d = R * Math.min(1, -core * 1.55 * Math.log((r() + 1e-6) * (r() + 1e-6))) * (i % 4 ? 1 : 0.22); const a = 2 * Math.PI * r(), t = bell(r) * 0.012 * R, y = Math.sin(a) * d; v.copy(long).multiplyScalar(Math.cos(a) * d).addScaledVector(wide, y * Math.cos(1.344) - t * Math.sin(1.344)).addScaledVector(view, y * Math.sin(1.344) + t * Math.cos(1.344)); if (d > 0.35 * R && r() < 0.5) T = 9000; }
      else if (group) { d = R * Math.min(1, Math.abs(bell(r)) * core); v.multiplyScalar(d); if (s.name === 'Double Cluster') v.addScaledVector(side, i % 2 ? R * 0.5 : -R * 0.5); T = r() < 0.06 ? 3700 : 12000 * Math.exp(bell(r) * 0.35); }
      else { v.multiplyScalar(one ? 0 : R * 0.75 * Math.pow(q, i < n * 0.4 ? 2.2 : 0.7)); T = one ? 90000 : r() < 0.6 ? 16000 * Math.exp(bell(r) * 0.3) : 5000; mag = limit(fit) + (one ? -0.5 : -2 + 4.5 * Math.pow(r(), 0.6)); }
      if (s.name === 'Pleiades') mag += 3; // the seven bright ones are in the catalogue
      v.add(s.at).toArray(b.at, i * 3);
      b.mag[i] = mag; b.T[i] = clamp(T, 2400, 90000);
    }
    this.swarms.set(s, paint(b));
    return b;
  }

  /**
   * Finds the stars in view, and some around it.
   * @param look where the telescope points
   * @param half half the width of the view, radians
   * @param ship place of the ship, light-years from the Sun
   * @param clear infrared: dust is no hindrance
   */
  collect(look: Vector3, half: number, ship: Vector3, clear: boolean) {
    this.prepare();
    const out = this.bunches;
    out.length = 0;
    if (!this.ready) return;
    const level = levelFor(2 * half), slack = ship.length() / 2000, stop = performance.now() + 7;
    const add = (from: Bunch, show = 1) => { if (from.n) out.push({ from, show }); };
    add(this.near); add(this.real!); add(this.stars());
    const swept = (l: number, f: (face: number, x: number, y: number) => void) => { // cells of one level that touch the view
      const step = (face: number, k: number, x: number, y: number) => {
        const side = 1 << k;
        if (onFace(face, (x + 0.5) / side, (y + 0.5) / side, w).angleTo(look) > half * 1.02 + (0.76 * turn) / side + slack) return;
        if (k === l) f(face, x, y); else for (let q = 0; q < 4; q++) step(face, k + 1, x * 2 + (q & 1), y * 2 + (q >> 1));
      };
      for (let face = 0; face < 6; face++) step(face, 0, 0, 0);
    };
    swept(MODEL, (f, x, y) => { const side = 1 << MODEL, k = (f * side + y) * side + x; if (this.first[k + 1] > this.first[k]) add(this.fileCell(k)); });
    for (let l = FIRST; l <= Math.min(LAST, Math.floor(level) + 1); l++) for (const c of clear ? [false, true] : [false]) swept(l, (f, x, y) => { const b = this.cell(f, l, x, y, c, performance.now() > stop); if (b) add(b, clamp(level + 1 - l, 0, 1)); }); // a cell that is not ready yet comes with the next picture
    for (const s of SIGHTS) if (s.shape !== 'star' && s.shape !== 'sky') {
      v.copy(s.at).sub(ship); const d = v.length(), size = (s.shape === 'hole' ? 240 : (s.radius / LIGHT_YEAR) * 1.3) / d;
      if (size > half * 0.02 && v.angleTo(look) < half + size) { const b = this.swarm(s); if (b) add(b); }
    }
  }
  private kept = new Map<number, Bunch>();
  private fileCell(k: number) { let b = this.kept.get(k); if (!b) { if (this.kept.size > 900) this.kept.clear(); this.kept.set(k, b = this.file(this.order.subarray(this.first[k], this.first[k + 1]))); } return b; }
  /** The famous stars. */
  private stars() {
    if (this.extra) return this.extra;
    const l = SIGHTS.filter(s => s.shape === 'star' && !s.id.startsWith('edge')), b = this.extra = bunch('famous', l.length);
    l.forEach((s, i) => { s.at.toArray(b.at, i * 3); b.T[i] = s.T; b.mag[i] = 4.74 - 2.5 * Math.log10(s.L) - unseen(s.T) + 5 * Math.log10(s.at.length() / 32.6156); });
    return paint(b);
  }

  /** What is known about one star in view. */
  sightOf(o: Seen): Sight {
    const { from: b, i } = o, at = new Vector3().fromArray(b.at, i * 3), ly = at.length();
    if (b === this.near) return sightOfStar(i);
    if (b === this.extra) return SIGHTS.filter(s => s.shape === 'star' && !s.id.startsWith('edge'))[i];
    const real = b === this.real, swarm = b.key.startsWith('in '), k = starFrom(b.mag[i], ly, b.tau[i], b.T[i], real || swarm || b.key.startsWith('file'));
    const type = k.radius > 60 * SUN_RADIUS ? 'supergiant' : k.radius > 8 * SUN_RADIUS ? 'giant' : k.radius < 0.02 * SUN_RADIUS ? 'white dwarf' : k.T < 3900 ? 'red dwarf' : 'star', hue = k.T > 9500 ? 'blue-white' : k.T > 7200 ? 'white' : k.T > 5300 ? 'yellow' : k.T > 3900 ? 'orange' : 'red', a = /^[aeiou]/.test(hue) ? 'An' : 'A';
    const what = type === 'red dwarf' ? 'A red dwarf' : `${a} ${hue} ${type}`;
    return {
      id: `star ${coordinates(at)} ${b.mag[i].toFixed(2)}`, shape: 'star', look: [], at, radius: k.radius, T: k.T, L: k.L, real, group: 'Stars',
      name: real ? this.names.get(i) ?? `Star ${coordinates(at)}` : swarm ? `Star ${i + 1} ${b.key.replace('Sagittarius A*', 'the centre')}` : `Star ${coordinates(at)}`,
      note: real ? `${what} from the star catalogue.` : `${what}. Its place is made up, after the real shape of the galaxy.`,
    };
  }
}

/** Where a star stands in the sky, the way astronomers write it: hours, minutes and degrees. */
export function coordinates(at: Vector3) {
  const E = 0.40909280422, x = at.x, y = -Math.sin(E) * at.y - Math.cos(E) * at.z, z = Math.cos(E) * at.y - Math.sin(E) * at.z, l = Math.hypot(x, y, z);
  const ra = ((Math.atan2(y, x) * 12) / Math.PI + 24) % 24, de = (Math.asin(z / l) * 180) / Math.PI, p = (n: number, k = 2) => String(Math.floor(n)).padStart(k, '0'), s = (ra * 3600) % 60, q = (Math.abs(de) * 3600) % 60;
  return `${p(ra)}${p((ra * 60) % 60)}${p(s)}${de < 0 ? '−' : '+'}${p(Math.abs(de))}${p((Math.abs(de) * 60) % 60)}${p(q)}`;
}
/** North of the Earth, in the axes of the game, and the direction in which the Andromeda Galaxy is longest, from the west to the north. */
export const POLE = new Vector3(0, 0.9174820620691818, -0.3977771559319137);
export const TILT = 127.8 * (Math.PI / 180);
/** North of the galaxy. */
const NORTH = (() => { const E = 0.40909280422, ra = 192.85948 * (Math.PI / 180), de = 27.12825 * (Math.PI / 180), x = Math.cos(de) * Math.cos(ra), y = Math.cos(de) * Math.sin(ra), z = Math.sin(de); return new Vector3(x, -Math.sin(E) * y + Math.cos(E) * z, -(Math.cos(E) * y + Math.sin(E) * z)); })();

/** Level of detail for a view that is `wide` radians across, and the faintest magnitude that shows there. */
export const levelFor = (wide: number) => Math.log2((turn * 3) / wide);
export const limit = (level: number) => MAG + (level < LAST + 0.5 ? STEP * (level - FIRST) : STEP * (LAST + 0.5 - FIRST) + 0.45 * (level - LAST - 0.5));
/** What the light of a bunch is multiplied with in the telescope. The more it magnifies, the more light it gathers. */
export const lightAt = (level: number) => 0.24 * Math.pow(10, EYE * limit(level));
