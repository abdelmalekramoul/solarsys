import { clamp, lerp } from '../core/constants.ts';
import type { BodyDef } from './bodies.ts';
import { STARS, homeStar } from './stars.ts';

/** The Sun and the gas planets have no ground, so a ship that cannot break may fly on, all the way to the centre. */
export const isOpen = (b: BodyDef) => b.kind !== 'rock';

/** Standard solar model: share of the radius, temperature in kelvin, pressure in bar. */
const SUN: [number, number, number][] = [
  [0, 15.7e6, 2.4e11], [0.1, 13.1e6, 1.35e11], [0.2, 9.4e6, 4e10], [0.3, 6.8e6, 1.1e10], [0.4, 5.1e6, 2.7e9], [0.5, 3.9e6, 7e8],
  [0.6, 3.1e6, 2e8], [0.7, 2.3e6, 6e7], [0.8, 1.37e6, 1.7e7], [0.9, 6e5, 2e6], [0.95, 2.7e5, 3e5], [0.99, 5.5e4, 4e3], [0.999, 1.4e4, 3], [1, 5772, 0.1],
];
/** Gas planets: temperature at the cloud tops and in the core, and pressure in the core. */
const GAS: Record<string, [number, number, number]> = { jupiter: [165, 20000, 4e7], saturn: [134, 11700, 1.5e7], uranus: [76, 5000, 8e6], neptune: [72, 5400, 8e6] };

/** Layers from the outside in: the share of the radius where each one ends, and its name. */
const LAYERS: Record<string, [number, string][]> = {
  sun: [[0.998, 'Surface'], [0.713, 'Convection zone'], [0.25, 'Radiative zone'], [0, 'Core']],
  jupiter: [[0.995, 'Clouds'], [0.85, 'Liquid hydrogen'], [0.2, 'Metallic hydrogen'], [0, 'Core']],
  saturn: [[0.995, 'Clouds'], [0.55, 'Liquid hydrogen'], [0.2, 'Metallic hydrogen'], [0, 'Core']],
  uranus: [[0.995, 'Clouds'], [0.8, 'Hydrogen and helium'], [0.22, 'Hot ice mantle'], [0, 'Rock core']],
  neptune: [[0.995, 'Clouds'], [0.8, 'Hydrogen and helium'], [0.22, 'Hot ice mantle'], [0, 'Rock core']],
};

export interface Depth { layer: string; kelvin: number; bar: number }

/** What surrounds the ship at a share `x` of the radius, 0 at the centre and 1 at the visible edge. */
export function insideOf(b: BodyDef, x: number): Depth {
  x = clamp(x, 0, 1);
  const layer = LAYERS[b.id]?.find(l => x >= l[0])?.[1] ?? '';
  if (b.kind === 'star') {
    let i = 1;
    while (i < SUN.length - 1 && SUN[i][0] < x) i++;
    const [x0, t0, p0] = SUN[i - 1], [x1, t1, p1] = SUN[i], k = (x - x0) / (x1 - x0);
    return { layer, kelvin: lerp(t0, t1, k) * STARS[homeStar].T / STARS[0].T, bar: Math.exp(lerp(Math.log(p0), Math.log(p1), k)) };
  }
  const [top, core, most] = GAS[b.id] ?? [150, 8000, 1e7], s = x > 1e-6 ? Math.sin(Math.PI * x) / (Math.PI * x) : 1;
  return { layer, kelvin: top + (core - top) * Math.pow(1 - x, 0.55), bar: 1 + most * s * s };
}

/**
 * How much stronger the pull is than in a ball of even density, for a point inside at a share `x` of the radius.
 * The mass closer to the centre than x, divided by x cubed.
 */
export function packing(b: BodyDef, x: number): number {
  if (b.kind === 'rock') return 1;
  if (b.kind === 'star') { // density falls off exponentially from the centre
    const a = 10.54, y = a * x;
    return x < 0.01 ? (a * a * a) / 6 : (2 - Math.exp(-y) * (y * y + 2 * y + 2)) / (2 - Math.exp(-a) * (a * a + 2 * a + 2)) / (x * x * x);
  }
  const p = Math.PI * x; // gas planets behave almost exactly like an n = 1 polytrope
  return x < 0.01 ? (Math.PI * Math.PI) / 3 : (Math.sin(p) - p * Math.cos(p)) / (Math.PI * x * x * x);
}
