/** A planet is a cube blown up into a sphere. Each of the six faces is cut into quarters, again and again. */
export const FACES: [number[], number[], number[]][] = [
  [[1, 0, 0], [0, 0, -1], [0, 1, 0]],
  [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
  [[0, 1, 0], [1, 0, 0], [0, 0, -1]],
  [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
  [[0, 0, 1], [1, 0, 0], [0, 1, 0]],
  [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
];

/** Squares per side of the drawn mesh, and samples per side of the height and shading grid. */
export const GRID = 32;
export const SAMPLES = 65;

/** Unit direction for face coordinates s, t in -1..1. */
export function cubeDir(face: number, s: number, t: number, out: number[]): number[] {
  const [N, U, V] = FACES[face];
  const a = Math.tan((s * Math.PI) / 4), b = Math.tan((t * Math.PI) / 4);
  const k = 1 / Math.sqrt(1 + a * a + b * b);
  out[0] = (N[0] + a * U[0] + b * V[0]) * k;
  out[1] = (N[1] + a * U[1] + b * V[1]) * k;
  out[2] = (N[2] + a * U[2] + b * V[2]) * k;
  return out;
}

/** The face and coordinates that a direction falls on. */
export function cubeCoords(x: number, y: number, z: number, out: number[]): number {
  const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
  const face = ax >= ay && ax >= az ? (x > 0 ? 0 : 1) : ay >= az ? (y > 0 ? 2 : 3) : z > 0 ? 4 : 5;
  const [N, U, V] = FACES[face];
  const n = x * N[0] + y * N[1] + z * N[2];
  out[0] = (Math.atan((x * U[0] + y * U[1] + z * U[2]) / n) * 4) / Math.PI;
  out[1] = (Math.atan((x * V[0] + y * V[1] + z * V[2]) / n) * 4) / Math.PI;
  return face;
}

/** Edge length of a tile in metres, near the middle of a face. */
export const tileSize = (radius: number, level: number) => (radius * Math.PI) / 2 / 2 ** level;
