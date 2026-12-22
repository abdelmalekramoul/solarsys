import { ClampToEdgeWrapping, DataTexture, LinearFilter, LinearMipmapLinearFilter, NoColorSpace, RGBAFormat, RedFormat, RepeatWrapping, SRGBColorSpace, Texture, UnsignedByteType } from 'three';
import { mulberry } from '../core/noise.ts';

export const ASSETS = 'assets/';
let maxSize = 8192;
export const setMaxMapSize = (n: number) => { maxSize = n; };

/** Loads a picture into an existing texture object. The first row of the file is the north edge. */
export async function loadInto(tex: Texture, url: string, gray = false): Promise<void> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not load ${url}`);
  const blob = await res.blob();
  let bmp = await createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  if (bmp.width > maxSize) {
    const small = await createImageBitmap(bmp, { resizeWidth: maxSize, resizeHeight: Math.round((bmp.height * maxSize) / bmp.width), resizeQuality: 'high' });
    bmp.close();
    bmp = small;
  }
  tex.image = bmp;
  tex.format = gray ? RedFormat : RGBAFormat;
  tex.needsUpdate = true;
}

export function mapTexture(srgb: boolean): Texture {
  // one gray pixel until the real picture arrives
  const t = new Texture(Object.assign(document.createElement('canvas'), { width: 1, height: 1 }));
  t.flipY = false;
  t.wrapS = RepeatWrapping;
  t.wrapT = ClampToEdgeWrapping;
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.anisotropy = 8;
  t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
  t.premultiplyAlpha = false;
  return t;
}

export function dataTexture(data: Uint8Array, w: number, h: number, repeat: boolean, srgb = false): DataTexture {
  const t = new DataTexture(data as Uint8Array<ArrayBuffer>, w, h, RGBAFormat, UnsignedByteType);
  t.wrapS = t.wrapT = repeat ? RepeatWrapping : ClampToEdgeWrapping;
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

export const pixel = (r: number, g: number, b: number, a = 255, srgb = false) => dataTexture(new Uint8Array([r, g, b, a]), 1, 1, true, srgb);

/** Repeating value noise on a grid of `cells` across the tile. */
function tileNoise(n: number, cells: number, rnd: () => number): Float32Array {
  const g = new Float32Array(cells * cells).map(() => rnd()), out = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = (x / n) * cells, v = (y / n) * cells, X = Math.floor(u), Y = Math.floor(v);
    let a = u - X, b = v - Y;
    a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
    const X1 = (X + 1) % cells, Y1 = (Y + 1) % cells;
    out[y * n + x] = (g[Y * cells + X] * (1 - a) + g[Y * cells + X1] * a) * (1 - b) + (g[Y1 * cells + X] * (1 - a) + g[Y1 * cells + X1] * a) * b;
  }
  return out;
}

/**
 * Close-up ground: a seamless square of soil with grains, pebbles and small pits.
 * Red and green hold the tilt, blue the brightness, alpha the height.
 */
export function soilTexture(n = 512): DataTexture {
  const rnd = mulberry(77), h = new Float32Array(n * n), lum = new Float32Array(n * n).fill(0.5);
  for (let c = 4, a = 0.3; c <= n / 2; c *= 2, a *= 0.62) {
    const t = tileNoise(n, c, rnd);
    for (let i = 0; i < h.length; i++) { h[i] += (t[i] - 0.5) * a; lum[i] += (t[i] - 0.5) * a * 0.55; }
  }
  const stamp = (count: number, r0: number, r1: number, f: (d: number, r: number) => number, shade: number) => {
    for (let k = 0; k < count; k++) {
      const cx = rnd() * n, cy = rnd() * n, r = r0 + (r1 - r0) * rnd() ** 4, s = shade * (rnd() - 0.35);
      const sx = 0.75 + rnd() * 0.5;
      for (let y = Math.floor(-r * 1.6); y <= r * 1.6; y++) for (let x = Math.floor(-r * 1.6); x <= r * 1.6; x++) {
        const d = Math.hypot(x * sx, y / sx) / r;
        if (d > 1.5) continue;
        const i = ((Math.floor(cy + y) + n) % n) * n + ((Math.floor(cx + x) + n) % n);
        h[i] += f(d, r);
        if (d < 1) lum[i] += s * (1 - d * d);
      }
    }
  };
  stamp(260, 5, 26, (d, r) => (d < 1 ? -(1 - d * d) * 0.1 : (1.5 - d) * 0.05) * Math.min(1, r / 14), 0.02); // pits
  stamp(2600, 1.2, 7, (d, r) => (d < 1 ? Math.sqrt(1 - d * d) * 0.035 * r : 0), 0.3); // pebbles
  const out = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x;
    const dx = h[y * n + ((x + 1) % n)] - h[y * n + ((x + n - 1) % n)], dy = h[((y + 1) % n) * n + x] - h[((y + n - 1) % n) * n + x];
    const k = 7, l = 1 / Math.hypot(dx * k, dy * k, 1);
    out[i * 4] = 127.5 - 127.5 * dx * k * l;
    out[i * 4 + 1] = 127.5 - 127.5 * dy * k * l;
    out[i * 4 + 2] = Math.max(0, Math.min(255, lum[i] * 255));
    out[i * 4 + 3] = Math.max(0, Math.min(255, 127.5 + h[i] * 200));
  }
  return dataTexture(out, n, n, true);
}
