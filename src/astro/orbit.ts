import { Vector3 } from 'three';

export interface Orbit {
  /** Semi-major axis (negative when escaping), eccentricity, inclination to the body's equator [rad]. */
  a: number; e: number; inc: number;
  /** Lowest and highest distance from the centre. */
  rp: number; ra: number;
  period: number;
  /** Seconds to the next lowest / highest point. */
  toPeri: number; toApo: number;
  escaping: boolean;
}

const h = new Vector3(), ev = new Vector3();

/** Describes the orbit you would follow if you switched everything off now. */
export function orbitFrom(r: Vector3, v: Vector3, gm: number, pole: Vector3): Orbit {
  const R = r.length(), v2 = v.lengthSq(), rv = r.dot(v);
  h.crossVectors(r, v);
  ev.copy(r).multiplyScalar(v2 - gm / R).addScaledVector(v, -rv).divideScalar(gm);
  const e = ev.length(), energy = v2 / 2 - gm / R, a = -gm / (2 * energy);
  const hh = h.length();
  const inc = hh > 0 ? Math.acos(Math.max(-1, Math.min(1, h.dot(pole) / hh))) : 0;
  const rp = (hh * hh) / (gm * (1 + e));
  if (energy >= 0 || e >= 1) return { a, e, inc, rp, ra: Infinity, period: Infinity, toPeri: rv < 0 ? timeHyper(R, rv, a, e, gm) : Infinity, toApo: Infinity, escaping: true };
  const n = Math.sqrt(gm / (a * a * a)), period = (2 * Math.PI) / n;
  const cosE = (1 - R / a) / Math.max(e, 1e-12), sinE = rv / (Math.max(e, 1e-12) * Math.sqrt(gm * a));
  let M = Math.atan2(sinE, cosE) - e * sinE;
  if (M < 0) M += 2 * Math.PI;
  const toPeri = (2 * Math.PI - M) / n;
  return { a, e, inc, rp, ra: a * (1 + e), period, toPeri, toApo: (toPeri + period / 2) % period, escaping: false };
}

function timeHyper(R: number, rv: number, a: number, e: number, gm: number) {
  const F = Math.acosh(Math.max(1, (1 - R / a) / e)) * Math.sign(rv);
  return Math.abs((e * Math.sinh(F) - F) * Math.sqrt(-(a * a * a) / gm));
}

export const circularSpeed = (gm: number, r: number) => Math.sqrt(gm / r);
