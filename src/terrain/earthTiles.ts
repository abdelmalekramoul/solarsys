/**
 * Live detail for Earth. Heights come from the public AWS Terrain Tiles, pictures from Esri World Imagery.
 * Both are optional: with no connection the game keeps using the maps it ships with.
 */
const HEIGHT_URL = (z: number, x: number, y: number) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
const IMAGE_URL = (z: number, x: number, y: number) =>
  `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}?blankTile=false`;
export const MAX_HEIGHT_ZOOM = 14;
export const MAX_IMAGE_ZOOM = 18;
const EQUATOR = 40075016.7;
const RAD = Math.PI / 180;

export const mercX = (lon: number) => (lon + 180) / 360;
export const mercY = (lat: number) => {
  const s = Math.sin(Math.max(-85.05, Math.min(85.05, lat)) * RAD);
  return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
};
/** Zoom level whose pixels are about as fine as `spacing` metres. */
export const zoomFor = (spacing: number, lat: number, max: number) =>
  Math.max(0, Math.min(max, Math.ceil(Math.log2((EQUATOR * Math.cos(lat * RAD)) / 256 / spacing) - 0.25)));
export const pixelSize = (z: number, lat: number) => (EQUATOR * Math.cos(lat * RAD)) / 256 / 2 ** z;

type Pixels = Uint8ClampedArray | null;

class TileCache {
  private tiles = new Map<string, Promise<Pixels>>();
  private url: (z: number, x: number, y: number) => string;
  private limit: number;
  private pausedUntil = 0;
  /** Requests that failed in a row for reasons other than "no picture here". */
  failures = 0;
  constructor(url: (z: number, x: number, y: number) => string, limit: number) { this.url = url; this.limit = limit; }

  get offline() { return performance.now() < this.pausedUntil; }

  get(z: number, x: number, y: number): Promise<Pixels> {
    const n = 2 ** z;
    x = ((x % n) + n) % n;
    if (y < 0 || y >= n) return Promise.resolve(null);
    const key = `${z}/${x}/${y}`;
    let p = this.tiles.get(key);
    if (p) { this.tiles.delete(key); this.tiles.set(key, p); return p; }
    p = this.load(z, x, y, key);
    this.tiles.set(key, p);
    if (this.tiles.size > this.limit) this.tiles.delete(this.tiles.keys().next().value!);
    return p;
  }

  private async load(z: number, x: number, y: number, key: string): Promise<Pixels> {
    if (this.offline) { this.tiles.delete(key); return null; }
    try {
      const res = await fetch(this.url(z, x, y), { signal: AbortSignal.timeout(12000), credentials: 'omit' });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(String(res.status));
      const bmp = await createImageBitmap(await res.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
      const cv = new OffscreenCanvas(256, 256), ctx = cv.getContext('2d', { willReadFrequently: true })!;
      ctx.drawImage(bmp, 0, 0, 256, 256);
      bmp.close();
      this.failures = 0;
      return ctx.getImageData(0, 0, 256, 256).data;
    } catch {
      this.tiles.delete(key);
      if (++this.failures >= 4) this.pausedUntil = performance.now() + 20000;
      return null;
    }
  }
}

export const heightTiles = new TileCache(HEIGHT_URL, 160);
export const imageTiles = new TileCache(IMAGE_URL, 120);

/** A block of neighbouring tiles that covers one piece of ground, read as one picture. */
export class TileBlock {
  readonly z: number;
  readonly complete: boolean;
  private x0: number; private y0: number; private nx: number; private tiles: Pixels[];
  constructor(z: number, x0: number, y0: number, nx: number, tiles: Pixels[]) {
    this.z = z; this.x0 = x0; this.y0 = y0; this.nx = nx; this.tiles = tiles;
    this.complete = tiles.every(t => t !== null);
  }

  private at(px: number, py: number): [Pixels, number] {
    const tx = Math.floor(px / 256), ty = Math.floor(py / 256);
    return [this.tiles[ty * this.nx + tx] ?? null, (((py & 255) << 8) | (px & 255)) * 4];
  }

  height(mx: number, my: number): number {
    const s = 256 * 2 ** this.z, n = this.nx * 256 - 1, m = (this.tiles.length / this.nx) * 256 - 1;
    const x = Math.max(0, Math.min(n - 0.001, mx * s - this.x0 * 256 - 0.5)), y = Math.max(0, Math.min(m - 0.001, my * s - this.y0 * 256 - 0.5));
    const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y;
    const f = (i: number, j: number) => { const [t, o] = this.at(i, j); return t ? t[o] * 256 + t[o + 1] + t[o + 2] / 256 - 32768 : 0; };
    const a = f(X, Y), b = f(X + 1, Y), c = f(X, Y + 1), d = f(X + 1, Y + 1);
    return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
  }

  color(mx: number, my: number, out: Uint8Array, o: number) {
    const s = 256 * 2 ** this.z, n = this.nx * 256 - 1, m = (this.tiles.length / this.nx) * 256 - 1;
    const x = Math.max(0, Math.min(n - 0.001, mx * s - this.x0 * 256 - 0.5)), y = Math.max(0, Math.min(m - 0.001, my * s - this.y0 * 256 - 0.5));
    const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y;
    const [t0, a] = this.at(X, Y), [t1, b] = this.at(X + 1, Y), [t2, c] = this.at(X, Y + 1), [t3, d] = this.at(X + 1, Y + 1);
    if (!t0 || !t1 || !t2 || !t3) return;
    for (let k = 0; k < 3; k++) {
      const p = t0[a + k] + (t1[b + k] - t0[a + k]) * fx, q = t2[c + k] + (t3[d + k] - t2[c + k]) * fx;
      out[o + k] = p + (q - p) * fy + 0.5;
    }
    out[o + 3] = 255;
  }
}

export interface MercBox { x0: number; x1: number; y0: number; y1: number }

export async function loadBlock(cache: TileCache, box: MercBox, z: number): Promise<TileBlock> {
  const n = 2 ** z, pad = 0.6 / 256;
  const a = Math.floor(box.x0 * n - pad), b = Math.floor(box.x1 * n + pad), c = Math.floor(box.y0 * n - pad), d = Math.floor(box.y1 * n + pad);
  const jobs: Promise<Pixels>[] = [];
  for (let y = c; y <= d; y++) for (let x = a; x <= b; x++) jobs.push(cache.get(z, x, Math.max(0, Math.min(n - 1, y))));
  return new TileBlock(z, a, c, b - a + 1, await Promise.all(jobs));
}
