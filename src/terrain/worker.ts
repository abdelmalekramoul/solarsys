import { GRID, SAMPLES, cubeDir, tileSize } from './cube.ts';
import { MAX_HEIGHT_ZOOM, MAX_IMAGE_ZOOM, heightTiles, imageTiles, loadBlock, mercX, mercY, pixelSize, zoomFor, type MercBox, type TileBlock } from './earthTiles.ts';
import { buildHeights, type LiveHeight, type TileKey, type WorldShape } from './generator.ts';
import { HEIGHTS } from './heightIndex.ts';
import { HeightGrid, loadHeights } from './heightmap.ts';
import type { BuildTile, FromWorker, InitWorld, PaintTile, ToWorker } from './messages.ts';

const post = (m: FromWorker, transfer: Transferable[] = []) => (self as unknown as Worker).postMessage(m, transfer);
const worlds = new Map<number, Promise<{ shape: WorldShape; live: boolean }>>();

async function makeWorld(m: InitWorld) {
  const load = async (key: string) => new HeightGrid(await loadHeights(`${m.assets}heights/${key}.hgt`, HEIGHTS[key]), HEIGHTS[key], m.radius);
  const globe = m.height ? await load(m.height) : null;
  if (globe && m.slopes) {
    const s = globe.slopeMap(m.radius, m.slopeStep), i = HEIGHTS[m.height!];
    post({ type: 'slopes', body: m.body, ...s, min: i.min, max: i.max }, [s.data.buffer]);
  }
  const patches = await Promise.all(m.patches.map(load));
  const shape: WorldShape = {
    radius: m.radius, seed: m.body * 7919 + 13, rough: m.rough, craters: m.craters, mapRes: m.mapRes,
    globe, bumps: globe?.roughness() ?? null, patches, sea: m.id === 'earth',
  };
  return { shape, live: m.live };
}

/** Number to 16-bit float. */
const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer);
function half(v: number): number {
  f32[0] = v;
  const x = u32[0], s = (x >>> 16) & 0x8000, e = ((x >>> 23) & 0xff) - 112, m = x & 0x7fffff;
  if (e <= 0) return e < -10 ? s : s | ((m | 0x800000) >> (14 - e));
  return e >= 31 ? s | 0x7bff : s | (e << 10) | (m >> 13);
}

const N = SAMPLES + 2;
const buf = { h: new Float32Array(N * N), dir: new Float64Array(N * N * 3), glow: new Float32Array(N * N) };
const DEG = Math.PI / 180;

/** Web-map rectangle under a tile, or null near the poles and across the date line. */
function mercBox(k: TileKey): (MercBox & { lat: number }) | null {
  const n = 2 ** k.level, d = [0, 0, 0];
  let x0 = 9, x1 = -9, y0 = 9, y1 = -9, latMax = 0, mid = 0;
  for (let j = 0; j <= 8; j++) for (let i = 0; i <= 8; i++) {
    cubeDir(k.face, -1 + (2 * (k.x + i / 8)) / n, -1 + (2 * (k.y + j / 8)) / n, d);
    const lat = Math.asin(d[1]) / DEG, lon = Math.atan2(-d[2], d[0]) / DEG;
    if (i === 4 && j === 4) mid = lat;
    latMax = Math.max(latMax, Math.abs(lat));
    x0 = Math.min(x0, mercX(lon)); x1 = Math.max(x1, mercX(lon));
    y0 = Math.min(y0, mercY(lat)); y1 = Math.max(y1, mercY(lat));
  }
  return latMax > 84.9 || x1 - x0 > 0.5 ? null : { x0, x1, y0, y1, lat: mid };
}

async function build(m: BuildTile) {
  const w = await worlds.get(m.body);
  if (!w) return;
  const { shape } = w, R = shape.radius, spacing = tileSize(R, m.level) / (SAMPLES - 1);
  let live: LiveHeight = null, partial = false;
  if (w.live && m.level >= 5) {
    const box = mercBox(m);
    if (box) {
      const z = zoomFor(spacing, box.lat, MAX_HEIGHT_ZOOM);
      const grow = (box.x1 - box.x0) / (SAMPLES - 1);
      const block: TileBlock = await loadBlock(heightTiles, { x0: box.x0 - grow, x1: box.x1 + grow, y0: box.y0 - grow, y1: box.y1 + grow }, z);
      if (block.complete) live = { at: (lat, lon) => block.height(mercX(lon), mercY(lat)), res: Math.max(pixelSize(z, box.lat), 25) };
      else partial = true;
    }
  }
  buildHeights(shape, m, live, buf);
  const { h, dir, glow } = buf;

  if (shape.sea) for (let i = 0; i < h.length; i++) if (h[i] < 0) h[i] = 0;

  // middle of the tile: positions are stored relative to it so that they stay exact
  const mi = ((N * N) >> 1) * 3, mh = R + h[(N * N) >> 1];
  const cx = dir[mi] * mh, cy = dir[mi + 1] * mh, cz = dir[mi + 2] * mh;
  const P = new Float64Array(N * N * 3);
  for (let i = 0, o = 0; i < N * N; i++, o += 3) {
    const r = R + h[i];
    P[o] = dir[o] * r - cx; P[o + 1] = dir[o + 1] * r - cy; P[o + 2] = dir[o + 2] * r - cz;
  }

  const shade = new Uint16Array(SAMPLES * SAMPLES * 4), heights = new Float32Array(SAMPLES * SAMPLES);
  let min = Infinity, max = -Infinity;
  for (let j = 0, q = 0; j < SAMPLES; j++) for (let i = 0; i < SAMPLES; i++, q++) {
    const c = (j + 1) * N + i + 1, l = (c - 1) * 3, r = (c + 1) * 3, b = (c - N) * 3, t = (c + N) * 3;
    const ux = P[r] - P[l], uy = P[r + 1] - P[l + 1], uz = P[r + 2] - P[l + 2];
    const vx = P[t] - P[b], vy = P[t + 1] - P[b + 1], vz = P[t + 2] - P[b + 2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const k = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
    nx *= k; ny *= k; nz *= k;
    // east = north pole x up, north = up x east
    const dx = dir[c * 3], dy = dir[c * 3 + 1], dz = dir[c * 3 + 2], e = 1 / Math.max(1e-9, Math.sqrt(dx * dx + dz * dz));
    const ex = dz * e, ez = -dx * e;
    const nnx = dy * ez, nny = dz * ex - dx * ez, nnz = -dy * ex;
    shade[q * 4] = half(nx * ex + nz * ez);
    shade[q * 4 + 1] = half(nx * nnx + ny * nny + nz * nnz);
    shade[q * 4 + 2] = half(glow[c]);
    shade[q * 4 + 3] = 0x3c00;
    heights[q] = h[c];
    if (h[c] < min) min = h[c];
    if (h[c] > max) max = h[c];
  }

  const V = GRID + 1, ring = GRID * 4, positions = new Float32Array((V * V + ring) * 3), morph = new Float32Array((V * V + ring) * 3);
  const src = (i: number, j: number) => ((j * 2 + 1) * N + i * 2 + 1) * 3;
  let bound = 0;
  for (let j = 0, o = 0; j < V; j++) for (let i = 0; i < V; i++, o += 3) {
    const s = src(i, j);
    positions[o] = P[s]; positions[o + 1] = P[s + 1]; positions[o + 2] = P[s + 2];
    bound = Math.max(bound, P[s] ** 2 + P[s + 1] ** 2 + P[s + 2] ** 2);
    // where this corner would sit on the coarser tile above, for seamless changes of detail
    const oi = i & 1, oj = j & 1;
    if (oi | oj) {
      const a = src(i - oi, j - oj), b = src(i + oi, j + oj);
      for (let k = 0; k < 3; k++) morph[o + k] = (P[a + k] + P[b + k]) / 2 - P[s + k];
    }
  }
  const drop = (R + mh) * 0.5 * (1 - Math.cos(Math.PI / 4 / 2 ** m.level / 4)) + spacing * 3 + (max - min) * 0.05;
  for (let e = 0, o = V * V * 3; e < 4; e++) for (let k = 0; k < GRID; k++, o += 3) {
    const [i, j] = e === 0 ? [k, 0] : e === 1 ? [GRID, k] : e === 2 ? [GRID - k, GRID] : [0, GRID - k];
    const s = src(i, j), v = (j * V + i) * 3;
    for (let a = 0; a < 3; a++) { positions[o + a] = P[s + a] - dir[s + a] * drop; morph[o + a] = morph[v + a]; }
  }
  post({ type: 'tile', id: m.id, center: [cx, cy, cz], bound: Math.sqrt(bound) + drop, positions, morph, shade, heights, min, max, partial },
    [positions.buffer, morph.buffer, shade.buffer, heights.buffer]);
}

const PAINT = 256;
async function paint(m: PaintTile) {
  const w = await worlds.get(m.body), box = mercBox(m);
  if (!w || !box) return post({ type: 'paint', id: m.id, size: 0, data: null, offline: false });
  let z = zoomFor(tileSize(w.shape.radius, m.level) / PAINT, box.lat, MAX_IMAGE_ZOOM), block: TileBlock | null = null;
  // where the sharpest picture does not exist, fall back to a coarser one
  for (let tries = 0; tries < 4 && z >= 3; tries++, z--) {
    block = await loadBlock(imageTiles, box, z);
    if (block.complete || imageTiles.offline) break;
  }
  if (!block?.complete) return post({ type: 'paint', id: m.id, size: 0, data: null, offline: imageTiles.failures > 0 });
  const out = new Uint8Array(PAINT * PAINT * 4), d = [0, 0, 0], n = 2 ** m.level;
  for (let j = 0, o = 0; j < PAINT; j++) for (let i = 0; i < PAINT; i++, o += 4) {
    cubeDir(m.face, -1 + (2 * (m.x + i / (PAINT - 1))) / n, -1 + (2 * (m.y + j / (PAINT - 1))) / n, d);
    block.color(mercX(Math.atan2(-d[2], d[0]) / DEG), mercY(Math.asin(d[1]) / DEG), out, o);
  }
  post({ type: 'paint', id: m.id, size: PAINT, data: out, offline: false }, [out.buffer]);
}

self.onmessage = (e: MessageEvent<ToWorker>) => {
  const m = e.data;
  const fail = (err: unknown) => post({ type: 'error', message: String(err), id: 'id' in m && typeof m.id === 'number' ? m.id : undefined });
  if (m.type === 'world') { const p = makeWorld(m); p.catch(fail); worlds.set(m.body, p); }
  else if (m.type === 'drop') worlds.delete(m.body);
  else if (m.type === 'tile') build(m).catch(fail);
  else paint(m).catch(fail);
};
