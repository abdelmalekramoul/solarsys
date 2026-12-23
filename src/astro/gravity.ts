import { Vector3 } from 'three';
import { AU } from '../core/constants.ts';
import { BODIES, BODY_INDEX } from './bodies.ts';
import type { Sky } from './ephemeris.ts';
import { packing } from './inside.ts';

/** Distance inside which a body, not its parent, is the best one to measure motion against. */
export const SOI = BODIES.map(b => {
  if (!b.parent) return Infinity;
  const parent = BODIES[BODY_INDEX[b.parent]];
  const a = b.orbit ?? ({ mercury: 0.387, venus: 0.723, earth: 1, mars: 1.524, vesta: 2.36, ceres: 2.77, jupiter: 5.2, saturn: 9.54, uranus: 19.2, neptune: 30.1, pluto: 39.5 } as Record<string, number>)[b.id] * AU;
  // very small moons get a generous bubble so that you can fly around them comfortably
  return Math.max(a * Math.pow(b.gm / parent.gm, 0.4), b.radius * 3);
});

const CHILDREN = BODIES.map((_, i) => BODIES.map((b, j) => (b.parent && BODY_INDEX[b.parent] === i ? j : -1)).filter(j => j >= 0));

/** The bodies whose pull is felt while flying relative to body i. */
export const PULLERS = BODIES.map((b, i) => {
  const s = new Set<number>([0, i, ...CHILDREN[i]]);
  if (b.parent) {
    const p = BODY_INDEX[b.parent];
    s.add(p);
    if (p !== 0) for (const c of CHILDREN[p]) s.add(c);
  }
  return [...s];
});

/** The smallest sphere of influence that contains this Sun-centred position. */
export function dominantBody(p: Vector3, sky: Sky): number {
  let best = 0;
  for (let i = 1; i < BODIES.length; i++) {
    if (p.distanceTo(sky.pos[i]) < SOI[i] && SOI[i] < SOI[best]) best = i;
  }
  return best;
}

const q = new Vector3(), s = new Vector3();

/**
 * Pull on a ship at r (measured from body `ref`), in a frame that falls with that body:
 * every other body's pull counts only by how much it differs between the ship and the body.
 */
export function gravity(ref: number, r: Vector3, sky: Sky, out: Vector3): Vector3 {
  const d = r.length(), R = BODIES[ref].radius;
  // inside a body only the part closer to the centre pulls, so the weight fades to nothing at the centre
  out.copy(r).multiplyScalar(d < R ? (-BODIES[ref].gm * packing(BODIES[ref], d / R)) / (R * R * R) : -BODIES[ref].gm / (d * d * d));
  for (const j of PULLERS[ref]) {
    if (j === ref) continue;
    s.subVectors(sky.pos[j], sky.pos[ref]);
    q.subVectors(s, r);
    const a = Math.max(q.length(), BODIES[j].radius * 0.5), b = s.length(), gm = BODIES[j].gm;
    out.addScaledVector(q, gm / (a * a * a)).addScaledVector(s, -gm / (b * b * b));
  }
  return out;
}
