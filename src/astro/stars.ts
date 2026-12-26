import { Color, Vector3 } from 'three';
import { clamp } from '../core/constants.ts';
import { BODIES } from './bodies.ts';
import { NEAR_STARS } from './nearStars.ts';

export const LIGHT_YEAR = 9.4607304725808e15;
/** The ship turns back this many light-years from the Sun. */
export const REACH = 31;

/** A real star. Place in light-years from the Sun, temperature in K; light, radius and mass in Suns; brightness from 32.6 light-years. */
export interface Star { name: string; at: Vector3; T: number; L: number; R: number; M: number; V: number; kind: string; note: string }

/** The Sun, then every star the ship can fly to, the nearest first. */
export const STARS: Star[] = [
  { name: 'Sun', at: new Vector3(), T: 5772, L: 1, R: 1, M: 1, V: 4.83, kind: 'G2V', note: 'Our star, with the planets and moons of the Solar System around it.' },
  ...NEAR_STARS.map(([name, x, y, z, T, L, R, M, V, kind, note]) => ({ name, at: new Vector3(x, y, z), T, L, R, M, V, kind, note })),
];

/** Colour of a glowing body of that temperature, with an even brightness. */
export function starTint(kelvin: number, out = new Color()): Color {
  const x = Math.log(clamp(kelvin, 2300, 30000) / 5772);
  return out.setRGB(
    Math.exp(0.0988 + x * (-0.6258 + x * (0.1789 - x * 0.0015))),
    Math.exp(-0.0282 + x * (0.1025 + x * (-0.2182 + x * 0.0872))),
    Math.exp(-0.0687 + x * (0.9735 + x * (-0.9178 + x * (0.6535 - x * 0.1954)))));
}
/** The same colour for lists and maps, as bright as a screen allows. */
export function starHex(k: number): number {
  const c = starTint(STARS[k].T), most = Math.max(c.r, c.g, c.b), n = (v: number) => Math.round(255 * Math.pow(v / most, 1 / 2.2));
  return k ? (n(c.r) << 16) | (n(c.g) << 8) | n(c.b) : 0xfff1dd;
}

export const starSentence = (s: Star) => s.note || ({
  D: 'A white dwarf: the small hot core that is left when a star like the Sun has burned out.',
  M: 'A red dwarf: smaller, cooler and much fainter than the Sun. Most stars are like this one.',
  K: 'An orange star, a little smaller and cooler than the Sun.',
  G: 'A yellow star much like the Sun.',
} as Record<string, string>)[s.kind[0]] || 'A white star, hotter and brighter than the Sun.';

const SUN = { ...BODIES[0] };
/** Which star body 0 stands for. The planets always belong to the Sun, the first one. */
export let homeStar = 0;
/** Gives body 0 the size, pull and name of a star. */
export function becomeStar(k: number) {
  const s = STARS[k];
  homeStar = k;
  Object.assign(BODIES[0], { name: s.name, gm: SUN.gm * s.M, radius: SUN.radius * s.R, color: k ? starHex(k) : SUN.color });
}
/** "the Sun", or the name of the star where the ship is. */
export const starName = () => (homeStar ? STARS[homeStar].name : 'the Sun');
export const SUN_RADIUS = SUN.radius;
export const starRadius = (k: number) => SUN.radius * STARS[k].R;
export const SUN_GM = SUN.gm;
