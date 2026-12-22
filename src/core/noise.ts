/** Repeatable noise: the same place always gives the same hills. */
export function hash3(x: number, y: number, z: number, seed: number): number {
  let h = Math.imul(x, 0x27d4eb2d) ^ Math.imul(y, 0x165667b1) ^ Math.imul(z, 0x9e3779b1) ^ Math.imul(seed, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return (h ^ (h >>> 15)) >>> 0;
}

const GX = [1, -1, 1, -1, 1, -1, 1, -1, 0, 0, 0, 0, 1, -1, 0, 0];
const GY = [1, 1, -1, -1, 0, 0, 0, 0, 1, -1, 1, -1, 1, 1, -1, -1];
const GZ = [0, 0, 0, 0, 1, 1, -1, -1, 1, 1, -1, -1, 0, 0, 1, -1];
const g = (h: number, x: number, y: number, z: number) => { h &= 15; return GX[h] * x + GY[h] * y + GZ[h] * z; };

/** Smooth 3D gradient noise, about -1 to 1. */
export function noise3(x: number, y: number, z: number, seed: number): number {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
  x -= X; y -= Y; z -= Z;
  const u = x * x * x * (x * (x * 6 - 15) + 10), v = y * y * y * (y * (y * 6 - 15) + 10), w = z * z * z * (z * (z * 6 - 15) + 10);
  const a = g(hash3(X, Y, Z, seed), x, y, z), b = g(hash3(X + 1, Y, Z, seed), x - 1, y, z);
  const c = g(hash3(X, Y + 1, Z, seed), x, y - 1, z), d = g(hash3(X + 1, Y + 1, Z, seed), x - 1, y - 1, z);
  const e = g(hash3(X, Y, Z + 1, seed), x, y, z - 1), f = g(hash3(X + 1, Y, Z + 1, seed), x - 1, y, z - 1);
  const i = g(hash3(X, Y + 1, Z + 1, seed), x, y - 1, z - 1), j = g(hash3(X + 1, Y + 1, Z + 1, seed), x - 1, y - 1, z - 1);
  const p = a + (b - a) * u, q = c + (d - c) * u, r = e + (f - e) * u, s = i + (j - i) * u;
  const m = p + (q - p) * v;
  return m + (r + (s - r) * v - m) * w;
}

export function mulberry(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
