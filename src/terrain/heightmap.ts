import type { HeightInfo } from './heightIndex.ts';

/**
 * Height maps are stored as steps of `q` metres. Each value is written as the error of a simple
 * guess from its neighbours, low bytes first and high bytes after, then gzipped.
 */
export function decodeHeights(bytes: Uint8Array, w: number, h: number): Int16Array {
  const n = w * h, out = new Int16Array(n);
  if (bytes.length !== n * 2) throw new Error(`Height map has ${bytes.length} bytes, expected ${n * 2}`);
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const z = bytes[i] | (bytes[i + n] << 8);
      const r = (z >>> 1) ^ -(z & 1);
      const guess = y === 0 ? (x === 0 ? 0 : out[i - 1]) : x === 0 ? out[i - w] : out[i - 1] + out[i - w] - out[i - w - 1];
      out[i] = r + guess;
    }
  }
  return out;
}

export async function loadHeights(url: string, info: HeightInfo): Promise<Int16Array> {
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`Could not load ${url}`);
  const plain = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  return decodeHeights(new Uint8Array(plain), info.w, info.h);
}

const cubic = (a: number, b: number, c: number, d: number, t: number) =>
  b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));

/** A grid of heights: either the whole globe (wraps around) or a square patch of it. */
export class HeightGrid {
  /** Metres between samples. */
  readonly res: number;
  private data: Int16Array;
  private info: HeightInfo;
  constructor(data: Int16Array, info: HeightInfo, radius: number) {
    this.data = data;
    this.info = info;
    this.res = info.size ? info.size / info.w : (2 * Math.PI * radius) / info.w;
  }

  /** 0 at the edge of a patch, 1 well inside it. */
  weight(lat: number, lon: number): number {
    const r = this.info.rect;
    if (!r) return 1;
    const u = (lon - r[0]) / (r[2] - r[0]), v = (lat - r[1]) / (r[3] - r[1]);
    const e = Math.min(u, 1 - u, v, 1 - v) * 9;
    if (e <= 0) return 0;
    return e >= 1 ? 1 : e * e * (3 - 2 * e);
  }

  sample(lat: number, lon: number): number {
    const { w, h, q, rect } = this.info, d = this.data;
    let x: number, y: number;
    if (rect) {
      x = ((lon - rect[0]) / (rect[2] - rect[0])) * w - 0.5;
      y = ((rect[3] - lat) / (rect[3] - rect[1])) * h - 0.5;
    } else {
      x = ((lon + 180) / 360) * w - 0.5;
      y = ((90 - lat) / 180) * h - 0.5;
    }
    const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y;
    const col = (i: number) => (rect ? (i < 0 ? 0 : i >= w ? w - 1 : i) : ((i % w) + w) % w);
    const a = col(X - 1), b = col(X), c = col(X + 1), e = col(X + 2);
    const row = (j: number) => {
      const o = (j < 0 ? 0 : j >= h ? h - 1 : j) * w;
      return cubic(d[o + a], d[o + b], d[o + c], d[o + e], fx);
    };
    return cubic(row(Y - 1), row(Y), row(Y + 1), row(Y + 2), fy) * q;
  }

  /** How bumpy each region is, in metres, on a coarse grid. Decides how rough the generated ground should be. */
  roughness(): { w: number; h: number; v: Float32Array } {
    const { w, h, q } = this.info, k = w / 512, W = 512, H = h / k, v = new Float32Array(W * H), d = this.data;
    for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
      let s = 0;
      for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
        const y = Math.min(h - 2, Math.max(1, Y * k + j)), x = X * k + i, o = y * w;
        const c = d[o + x], l = d[o + ((x + w - 1) % w)], r = d[o + ((x + 1) % w)];
        const bend = Math.abs(l + r - 2 * c) + Math.abs(d[o + x - w] + d[o + x + w] - 2 * c);
        s += bend;
      }
      v[Y * W + X] = (s / (k * k)) * q * 0.5;
    }
    // soften, so that no square edges show
    const t = new Float32Array(v.length);
    for (let p = 0; p < 2; p++) {
      for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) t[Y * W + X] = (v[Y * W + ((X + W - 1) % W)] + 2 * v[Y * W + X] + v[Y * W + ((X + 1) % W)]) / 4;
      for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) v[Y * W + X] = (t[Math.max(0, Y - 1) * W + X] + 2 * t[Y * W + X] + t[Math.min(H - 1, Y + 1) * W + X]) / 4;
    }
    return { w: W, h: H, v };
  }

  /** Slopes towards east and north for the whole globe, packed for the graphics card. Blue marks height. */
  slopeMap(radius: number, step: number): { w: number; h: number; data: Uint8Array } {
    const { w, h, q, min, max } = this.info, W = w / step, H = h / step, out = new Uint8Array(W * H * 4), d = this.data;
    const dy = (Math.PI * radius) / h;
    for (let Y = 0; Y < H; Y++) {
      const y = Y * step, lat = (0.5 - (y + 0.5) / h) * Math.PI, dx = ((2 * Math.PI * radius) / w) * Math.max(0.05, Math.cos(lat));
      const up = Math.max(0, y - step) * w, dn = Math.min(h - 1, y + step) * w, o = y * w;
      for (let X = 0; X < W; X++) {
        const x = X * step;
        const e = ((d[o + ((x + step) % w)] - d[o + ((x - step + w) % w)]) * q) / (2 * step * dx);
        const n = ((d[up + x] - d[dn + x]) * q) / (2 * step * dy);
        const k = 1 / Math.sqrt(1 + e * e + n * n), i = (Y * W + X) * 4;
        // square root spreads the small slopes, which are what the eye notices
        out[i] = 127.5 + 127.5 * Math.sign(-e) * Math.sqrt(Math.abs(e * k));
        out[i + 1] = 127.5 + 127.5 * Math.sign(-n) * Math.sqrt(Math.abs(n * k));
        out[i + 2] = (255 * (d[o + x] * q - min)) / (max - min);
        out[i + 3] = 255;
      }
    }
    return { w: W, h: H, data: out };
  }
}
