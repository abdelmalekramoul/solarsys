/** Physical constants, SI units. */
export const AU = 149597870700;
export const C = 299792458;
export const DAY = 86400;
export const DEG = Math.PI / 180;
export const J2000 = 2451545.0;
/** Standard gravity, used only to express acceleration in "g". */
export const G0 = 9.80665;

export const clamp = (x: number, lo: number, hi: number) => (x < lo ? lo : x > hi ? hi : x);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
/** Fraction to move towards a goal in dt so that the motion does not depend on frame rate. */
export const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);
