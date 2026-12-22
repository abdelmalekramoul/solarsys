import { hash3, noise3 } from '../core/noise.ts';
import { SAMPLES, cubeDir, tileSize } from './cube.ts';
import type { HeightGrid } from './heightmap.ts';

export interface WorldShape {
  radius: number;
  seed: number;
  rough: number;
  craters: number;
  globe: HeightGrid | null;
  bumps: { w: number; h: number; v: Float32Array } | null;
  patches: HeightGrid[];
  /** Earth: keep the sea flat. */
  sea: boolean;
  /** Size in metres of the smallest thing the picture of this world shows. Generated ground stays below it. */
  mapRes: number;
}

export interface TileKey { face: number; level: number; x: number; y: number }

/** Overrides the survey height for a tile (live Earth data). Returns metres. */
export type LiveHeight = { at: (lat: number, lon: number) => number; res: number } | null;

const DEG = Math.PI / 180;

/** Bowl, raised rim and thrown-out blanket. `d` is distance from the centre in crater radii. */
function craterShape(d: number, depth: number, rim: number): number {
  if (d >= 2.2) return 0;
  if (d < 1) {
    const bowl = d * d;
    return -depth + (depth + rim) * bowl * bowl * (0.35 + 0.65 * bowl) / 1;
  }
  const f = (2.2 - d) / 1.2;
  return rim * f * f * f;
}

/**
 * Fills a (SAMPLES + 2) square grid with heights: real survey data first, then generated hills
 * and craters for everything smaller than the survey could see.
 */
export function buildHeights(s: WorldShape, key: TileKey, live: LiveHeight, out: { h: Float32Array; dir: Float64Array; glow: Float32Array }) {
  const N = SAMPLES + 2, n = 2 ** key.level, d3 = [0, 0, 0];
  const size = tileSize(s.radius, key.level), spacing = size / (SAMPLES - 1);
  const { h, dir, glow } = out;
  const res = new Float32Array(N * N), amp = new Float32Array(N * N);
  let minRes = Infinity, maxRes = 0;

  for (let j = 0, i = 0; j < N; j++) for (let k = 0; k < N; k++, i++) {
    cubeDir(key.face, -1 + (2 * (key.x + (k - 1) / (SAMPLES - 1))) / n, -1 + (2 * (key.y + (j - 1) / (SAMPLES - 1))) / n, d3);
    dir[i * 3] = d3[0]; dir[i * 3 + 1] = d3[1]; dir[i * 3 + 2] = d3[2];
    const lat = Math.asin(d3[1] > 1 ? 1 : d3[1] < -1 ? -1 : d3[1]) / DEG, lon = Math.atan2(-d3[2], d3[0]) / DEG;
    let z = 0, r = s.mapRes, a = s.rough * 60;
    if (s.globe && s.bumps) {
      z = s.globe.sample(lat, lon);
      r = s.globe.res;
      // bumpiness of the survey here sets how rough the unseen ground is
      const b = s.bumps, x = ((lon + 180) / 360) * b.w - 0.5, y = Math.max(0, Math.min(b.h - 1.001, ((90 - lat) / 180) * b.h - 0.5));
      const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y, w = b.w, X0 = (X + w) % w, X1 = (X + 1) % w;
      const v = (b.v[Y * w + X0] * (1 - fx) + b.v[Y * w + X1] * fx) * (1 - fy) + (b.v[(Y + 1) * w + X0] * (1 - fx) + b.v[(Y + 1) * w + X1] * fx) * fy;
      a = s.rough * Math.min(130, 5 + v * 0.55 * Math.min(1.5, 2600 / r));
    }
    for (const p of s.patches) {
      const w = p.weight(lat, lon);
      if (w > 0) { z += (p.sample(lat, lon) - z) * w; r = Math.exp(Math.log(r) * (1 - w) + Math.log(p.res) * w); }
    }
    // the live close-up heights call all sea level: keep the depth from the wide survey for the colour of the water
    const deep = z;
    if (live) { z = live.at(lat, lon); r = live.res; }
    h[i] = z; res[i] = r; amp[i] = a; glow[i] = s.sea && z <= 0 ? Math.min(z, deep) : 0;
    if (r < minRes) minRes = r;
    if (r > maxRes) maxRes = r;
  }

  // hills: each finer layer is weaker, following how real ground behaves
  const top = Math.min(maxRes * 2, 60000);
  let layer = 0;
  for (let len = 2 ** Math.ceil(Math.log2(top)); len > spacing * 2 && len > 0.7; len /= 2, layer++) {
    const f = s.radius / len, k = Math.pow(len / 1000, 0.88), sd = s.seed + Math.round(Math.log2(len)) * 17;
    for (let i = 0; i < N * N; i++) {
      const w = len >= res[i] * 2 ? 0 : len > res[i] ? 2 - len / res[i] : 1;
      if (w <= 0) continue;
      let v = noise3(dir[i * 3] * f, dir[i * 3 + 1] * f, dir[i * 3 + 2] * f, sd);
      if (s.craters < 0.2) v = v * 0.6 + (0.4 - Math.abs(v) * 1.3) * 0.7; // worlds without impacts get ridges
      h[i] += v * w * k * amp[i];
    }
  }

  if (s.craters > 0) addCraters(s, N, spacing, res, minRes, maxRes, h, dir, glow);
  if (s.sea) for (let i = 0; i < N * N; i++) if (glow[i] >= 0 || h[i] > 0.5) glow[i] = h[i];
}

function addCraters(s: WorldShape, N: number, spacing: number, res: Float32Array, minRes: number, maxRes: number, h: Float32Array, dir: Float64Array, glow: Float32Array) {
  const R = s.radius;
  const start = 2 ** Math.ceil(Math.log2(Math.min(maxRes * 5, R * 0.6)));
  const seen = new Set<number>();
  for (let cell = start; cell > spacing * 5 && cell > 2.4; cell /= 2) {
    const sd = s.seed * 31 + Math.round(Math.log2(cell)) * 101;
    const stride = Math.max(1, Math.min(8, Math.floor((cell * 0.45) / spacing)));
    seen.clear();
    const X0 = Math.round((dir[0] * R) / cell), Y0 = Math.round((dir[1] * R) / cell), Z0 = Math.round((dir[2] * R) / cell);
    for (let j = 0; j < N + stride; j += stride) for (let k = 0; k < N + stride; k += stride) {
      const i = Math.min(N - 1, j) * N + Math.min(N - 1, k);
      const X = Math.round((dir[i * 3] * R) / cell), Y = Math.round((dir[i * 3 + 1] * R) / cell), Z = Math.round((dir[i * 3 + 2] * R) / cell);
      for (let c = 0; c < 27; c++) {
        const cx = X + (c % 3) - 1, cy = Y + (((c / 3) | 0) % 3) - 1, cz = Z + ((c / 9) | 0) - 1;
        const key = ((cx - X0 + 256) & 511) | (((cy - Y0 + 256) & 511) << 9) | (((cz - Z0 + 256) & 511) << 18);
        if (seen.has(key)) continue;
        seen.add(key);
        const r0 = hash3(cx, cy, cz, sd);
        if ((r0 & 1023) / 1023 > (cell < 80 ? 0.42 : 0.6) * s.craters) continue;
        const r1 = hash3(cx, cy, cz, sd + 1), r2 = hash3(cx, cy, cz, sd + 2);
        let px = (cx - 0.5 + (r1 & 1023) / 1023) * cell, py = (cy - 0.5 + ((r1 >> 10) & 1023) / 1023) * cell, pz = (cz - 0.5 + ((r1 >> 20) & 1023) / 1023) * cell;
        const pr = Math.sqrt(px * px + py * py + pz * pz);
        if (Math.abs(pr - R) > cell * 0.5) continue; // this cell does not touch the ground
        px *= R / pr; py *= R / pr; pz *= R / pr;
        const u = (r2 & 1023) / 1023, rad = cell * (0.1 + 0.3 * u * u), age = ((r2 >> 10) & 1023) / 1023;
        // old craters are worn down; big ones are shallower for their width
        const fresh = age ** 4, depth = rad * 2 * (0.02 + 0.17 * fresh) * Math.min(1, Math.pow(9000 / (rad * 2 + 1), 0.25)), rim = depth * 0.24;
        stamp(px, py, pz, rad, depth, rim, fresh, cell);
      }
    }
  }

  function stamp(px: number, py: number, pz: number, rad: number, depth: number, rim: number, fresh: number, cell: number) {
    const reach = rad * 2.2, r2 = reach * reach;
    // the grid is nearly even, so the rows and columns the crater can touch follow from its nearest sample
    for (let j = 0; j < N; j++) {
      const a = j * N, b = a + N - 1;
      // skip rows that are clearly too far: compare with both ends and the middle of the row
      const m = a + (N >> 1);
      const dm = dist2(m, px, py, pz), half = spacing * N * 0.62;
      if (dm > (reach + half) * (reach + half)) continue;
      for (let i = a; i <= b; i++) {
        const q = dist2(i, px, py, pz);
        if (q >= r2) {
          // jump ahead: neighbours are at most ~1.3 spacings apart
          const skip = Math.floor((Math.sqrt(q) - reach) / (spacing * 1.35));
          if (skip > 1) i += skip - 1;
          continue;
        }
        const w = rad * 2 >= res[i] * 3 ? 0 : rad * 2 > res[i] * 1.5 ? 2 - (rad * 2) / (res[i] * 1.5) : 1;
        if (w <= 0) continue;
        const d = Math.sqrt(q) / rad;
        h[i] += craterShape(d, depth, rim) * w;
        if (fresh > 0.45) glow[i] += (fresh - 0.45) * w * (d < 1 ? 0.55 : 0.55 * Math.pow((2.2 - d) / 1.2, 2)) * Math.min(1, cell / 60);
      }
    }
  }
  function dist2(i: number, px: number, py: number, pz: number) {
    const x = dir[i * 3] * R - px, y = dir[i * 3 + 1] * R - py, z = dir[i * 3 + 2] * R - pz;
    return x * x + y * y + z * z;
  }
}
