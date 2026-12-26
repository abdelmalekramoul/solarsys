import { Matrix4, Quaternion, Vector3 } from 'three';
import { AU, DAY, DEG } from '../core/constants.ts';
import { BODIES, BODY_INDEX, type BodyDef } from './bodies.ts';
import { LIGHT_YEAR, STARS } from './stars.ts';

/**
 * World axes: X points to the March equinox, Y to ecliptic north, and Z completes the set.
 * A body's own axes: Y is its north pole, X leaves through longitude 0, longitude 90 E is -Z.
 */
const EPS = 23.4392911 * DEG;
const CE = Math.cos(EPS), SE = Math.sin(EPS);

/** Equatorial (RA/Dec) direction to world axes. */
export function fromEquatorial(x: number, y: number, z: number, out = new Vector3()): Vector3 {
  return out.set(x, -SE * y + CE * z, -(CE * y + SE * z));
}

/** Kepler elements at J2000 and their change per century (JPL, valid 1800 to 2050):
 *  a [AU], e, i, L, longitude of perihelion, node [deg]. */
const PLANETS: Record<string, [number[], number[]]> = {
  mercury: [[0.38709927, 0.20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593], [0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081]],
  venus: [[0.72333566, 0.00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255], [0.0000039, -0.00004107, -0.0007889, 58517.81538729, 0.00268329, -0.27769418]],
  earth: [[1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0], [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0]],
  mars: [[1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891], [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]],
  jupiter: [[5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909], [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106]],
  saturn: [[9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448], [-0.0012506, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]],
  uranus: [[19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.9542763, 74.01692503], [-0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589]],
  neptune: [[30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574], [0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664]],
  pluto: [[39.48211675, 0.2488273, 17.14001206, 238.92903833, 224.06891629, 110.30393684], [-0.00031596, 0.0000517, 0.00004818, 145.20780515, -0.04062942, -0.01183482]],
  // osculating elements for January 2022, moved back to J2000 with their own mean motion
  ceres: [[2.76566, 0.07851, 10.58682, 0, 153.905, 80.2676], [0, 0, 0, 0.21428 * 36525, 0, 0]],
  vesta: [[2.36166, 0.0884, 7.14218, 0, 254.8252, 103.8096], [0, 0, 0, 0.27154 * 36525, 0, 0]],
};
{
  const days = 2459600.5 - 2451545;
  PLANETS.ceres[0][3] = 291.3755 + 153.905 - 0.21428 * days;
  PLANETS.vesta[0][3] = 7.0315 + 254.8252 - 0.27154 * days;
}

export function solveKepler(M: number, e: number): number {
  M = M - 2 * Math.PI * Math.round(M / (2 * Math.PI));
  let E = e < 0.8 ? M + e * Math.sin(M) : Math.PI * Math.sign(M || 1);
  for (let i = 0; i < 12; i++) {
    const d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= d;
    if (Math.abs(d) < 1e-13) break;
  }
  return E;
}

function heliocentric(id: string, t: number, out: Vector3): Vector3 {
  const [k, dk] = PLANETS[id];
  const T = t / DAY / 36525;
  const a = (k[0] + dk[0] * T) * AU, e = k[1] + dk[1] * T, inc = (k[2] + dk[2] * T) * DEG;
  const L = k[3] + dk[3] * T, peri = k[4] + dk[4] * T, node = k[5] + dk[5] * T;
  const E = solveKepler(((L - peri) % 360) * DEG, e);
  const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const w = (peri - node) * DEG, O = node * DEG;
  const cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(O), sO = Math.sin(O), ci = Math.cos(inc), si = Math.sin(inc);
  const X = (cw * cO - sw * sO * ci) * x + (-sw * cO - cw * sO * ci) * y;
  const Y = (cw * sO + sw * cO * ci) * x + (-sw * sO + cw * cO * ci) * y;
  const Z = sw * si * x + cw * si * y;
  return out.set(X, Z, -Y);
}

/** Moon from Earth: the largest terms of the lunar theory (Meeus, ch. 47). Good to about 20 km. */
const MOON_LR: number[][] = [
  [0, 0, 1, 0, 6288774, -20905355], [2, 0, -1, 0, 1274027, -3699111], [2, 0, 0, 0, 658314, -2955968],
  [0, 0, 2, 0, 213618, -569925], [0, 1, 0, 0, -185116, 48888], [0, 0, 0, 2, -114332, -3149],
  [2, 0, -2, 0, 58793, 246158], [2, -1, -1, 0, 57066, -152138], [2, 0, 1, 0, 53322, -170733],
  [2, -1, 0, 0, 45758, -204586], [0, 1, -1, 0, -40923, -129620], [1, 0, 0, 0, -34720, 108743],
  [0, 1, 1, 0, -30383, 104755], [2, 0, 0, -2, 15327, 10321], [0, 0, 1, 2, -12528, 0], [0, 0, 1, -2, 10980, 79661],
  [4, 0, -1, 0, 10675, -34782], [0, 0, 3, 0, 10034, -23210], [4, 0, -2, 0, 8548, -21636],
  [2, 1, -1, 0, -7888, 24208], [2, 1, 0, 0, -6766, 30824], [1, 0, -1, 0, -5163, -8379], [1, 1, 0, 0, 4987, -16675],
  [2, -1, 1, 0, 4036, -12831], [2, 0, 2, 0, 3994, -10445], [4, 0, 0, 0, 3861, -11650], [2, 0, -3, 0, 3665, 14403],
  [0, 1, -2, 0, -2689, -7003], [2, 0, -1, 2, -2602, 0], [2, -1, -2, 0, 2390, 10056], [1, 0, 1, 0, -2348, 6322],
  [2, -2, 0, 0, 2236, -9884], [0, 1, 2, 0, -2120, 5751], [0, 2, 0, 0, -2069, 0], [2, -2, -1, 0, 2048, -4950],
  [2, 0, 1, -2, -1773, 4130], [2, 0, 0, 2, -1595, 0], [4, -1, -1, 0, 1215, -3958], [0, 0, 2, 2, -1110, 0],
];
const MOON_B: number[][] = [
  [0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237], [2, 0, -1, 1, 55413],
  [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198], [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822],
  [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324], [2, 0, 1, 1, 4200], [2, 1, 0, -1, -3359], [2, -1, -1, 1, 2463], [2, -1, 0, 1, 2211],
  [2, -1, -1, -1, 2065], [0, 1, -1, -1, -1870], [4, 0, -1, -1, 1828], [0, 1, 0, 1, -1794], [0, 0, 0, 3, -1749], [0, 1, -1, 1, -1565],
  [1, 0, 0, 1, -1491], [0, 1, 1, 1, -1475], [0, 1, 1, -1, -1410], [0, 1, 0, -1, -1344], [1, 0, 0, -1, -1335], [0, 0, 3, 1, 1107], [4, 0, 0, -1, 1021],
];
/** Clocks on the wall run 69 seconds behind the even time that orbits follow, because the Earth's spin is slowing. */
const DELTA_T = 69.2;
function moonFromEarth(t: number, out: Vector3): Vector3 {
  const T = (t + DELTA_T) / DAY / 36525, E = 1 - 0.002516 * T;
  const Lp = 218.3164477 + 481267.88123421 * T, D = (297.8501921 + 445267.1114034 * T) * DEG;
  const M = (357.5291092 + 35999.0502909 * T) * DEG, Mp = (134.9633964 + 477198.8675055 * T) * DEG;
  const F = (93.272095 + 483202.0175233 * T) * DEG;
  let l = 0, r = 385000560, b = 0;
  for (const [d, m, mp, f, sl, sr] of MOON_LR) {
    const a = d * D + m * M + mp * Mp + f * F, k = m ? E ** Math.abs(m) : 1;
    l += k * sl * Math.sin(a);
    r += k * sr * Math.cos(a);
  }
  for (const [d, m, mp, f, sb] of MOON_B) b += (m ? E : 1) * sb * Math.sin(d * D + m * M + mp * Mp + f * F);
  // small pulls from Venus, Jupiter and the Earth's bulge
  const A1 = (119.75 + 131.849 * T) * DEG, L = Lp * DEG;
  l += 3958 * Math.sin(A1) + 1962 * Math.sin(L - F) + 318 * Math.sin((53.09 + 479264.29 * T) * DEG);
  b += -2235 * Math.sin(L) + 382 * Math.sin((313.45 + 481266.484 * T) * DEG) + 175 * (Math.sin(A1 - F) + Math.sin(A1 + F)) + 127 * Math.sin(L - Mp) - 115 * Math.sin(L + Mp);
  // the theory uses the equinox of date: take out precession to land on J2000 axes
  const lon = (((Lp + l * 1e-6 - 1.396971 * T) % 360) * DEG), lat = (b * 1e-6 - (0.0130564 * T) * Math.sin((174.876 - Lp - l * 1e-6) * DEG)) * DEG;
  return out.set(r * Math.cos(lat) * Math.cos(lon), r * Math.sin(lat), -r * Math.cos(lat) * Math.sin(lon));
}

const px = new Vector3(), py = new Vector3(), pz = new Vector3(), m4 = new Matrix4();

/** Axes of a body at time t: X through longitude 0, Y north, Z completes the set. */
function axes(def: BodyDef, t: number, X: Vector3, Y: Vector3, Z: Vector3) {
  const d = t / DAY;
  let [ra, dec, w, rate] = def.spin;
  let W = w + ((rate * d) % 360);
  if (def.id === 'moon') { // the Moon nods and sways: libration
    const E1 = (125.045 - 0.0529921 * d) * DEG, E2 = (250.089 - 0.1059842 * d) * DEG;
    const E3 = (260.008 + 13.0120009 * d) * DEG, E4 = (176.625 + 13.3407154 * d) * DEG;
    ra += -3.8787 * Math.sin(E1) - 0.1204 * Math.sin(E2) + 0.07 * Math.sin(E3);
    dec += 1.5419 * Math.cos(E1) + 0.0239 * Math.cos(E2) - 0.0278 * Math.cos(E3);
    W += 3.561 * Math.sin(E1) + 0.1208 * Math.sin(E2) - 0.0642 * Math.sin(E3) + 0.0158 * Math.sin(E4);
  }
  const a = ra * DEG, D = dec * DEG, wr = W * DEG;
  fromEquatorial(Math.cos(D) * Math.cos(a), Math.cos(D) * Math.sin(a), Math.sin(D), Y);
  fromEquatorial(-Math.sin(a), Math.cos(a), 0, X); // node of the body's equator
  Z.crossVectors(Y, X);
  const c = Math.cos(wr), s = Math.sin(wr);
  X.multiplyScalar(c).addScaledVector(Z, s).normalize();
  Z.crossVectors(X, Y).normalize();
}

export function orientation(i: number, t: number, out: Quaternion): Quaternion {
  axes(BODIES[i], t, px, py, pz);
  return out.setFromRotationMatrix(m4.makeBasis(px, py, pz));
}

/** Position of body i relative to its parent. */
export function relativeToParent(i: number, t: number, out: Vector3): Vector3 {
  const def = BODIES[i];
  if (!def.parent) return out.set(0, 0, 0);
  if (def.id === 'moon') return moonFromEarth(t, out);
  if (def.orbit) { // tidally locked moon: longitude 0 faces the planet
    axes(def, t, px, py, pz);
    return out.copy(px).multiplyScalar(-def.orbit);
  }
  heliocentric(def.id, t, out);
  if (def.id === 'earth') { // the elements describe the Earth-Moon balance point
    out.addScaledVector(moonFromEarth(t, px), -1 / 82.30057);
  }
  return out;
}

const parentOf = BODIES.map(b => (b.parent ? BODY_INDEX[b.parent] : -1));
const rel = new Vector3();

/** Sun-centred position. */
export function positionAt(i: number, t: number, out = new Vector3()): Vector3 {
  relativeToParent(i, t, out);
  for (let p = parentOf[i]; p > 0; p = parentOf[p]) out.add(relativeToParent(p, t, rel));
  return out;
}

const va = new Vector3(), vb = new Vector3();
/** Velocity by central difference: smooth for every orbit in the table. */
export function velocityAt(i: number, t: number, out = new Vector3()): Vector3 {
  const h = 8;
  positionAt(i, t + h, va);
  positionAt(i, t - h, vb);
  return out.subVectors(va, vb).divideScalar(2 * h);
}

/** Where every body is at one moment, refreshed once per step. */
export class Sky {
  readonly pos = BODIES.map(() => new Vector3());
  readonly vel = BODIES.map(() => new Vector3());
  readonly rot = BODIES.map(() => new Quaternion());
  /** Spin as a world vector, rad/s. */
  readonly omega = BODIES.map(() => new Vector3());
  readonly parent = parentOf;
  t = NaN;
  /** The star in the middle, body 0. Everything is measured from it; the planets stay at the Sun. */
  home = 0;

  /** Place of a star from the one in the middle, metres. */
  star(k: number, out: Vector3): Vector3 { return out.copy(STARS[k].at).sub(STARS[this.home].at).multiplyScalar(LIGHT_YEAR); }
  move(k: number) { this.home = k; this.t = NaN; }

  /** Turns one world only: a cheap refresh for the many small steps taken close to the ground. */
  turn(i: number, t: number) { orientation(i, t, this.rot[i]); this.t = NaN; }

  update(t: number) {
    if (t === this.t) return;
    this.t = t;
    for (let i = 0; i < BODIES.length; i++) {
      const p = parentOf[i];
      relativeToParent(i, t, this.pos[i]);
      if (p > 0) this.pos[i].add(this.pos[p]);
      else if (p === 0 && this.home) this.pos[i].add(this.star(0, rel));
      velocityAt(i, t, this.vel[i]);
      orientation(i, t, this.rot[i]);
      this.omega[i].set(0, 1, 0).applyQuaternion(this.rot[i]).multiplyScalar((BODIES[i].spin[3] * DEG) / DAY);
    }
  }
}

/** Unit direction in body axes for a latitude and longitude in degrees. */
export function dirFromLatLon(lat: number, lon: number, out = new Vector3()): Vector3 {
  const a = lat * DEG, o = lon * DEG;
  return out.set(Math.cos(a) * Math.cos(o), Math.sin(a), -Math.cos(a) * Math.sin(o));
}
export function latLonFromDir(d: Vector3): [number, number] {
  return [Math.asin(Math.max(-1, Math.min(1, d.y / d.length()))) / DEG, Math.atan2(-d.z, d.x) / DEG];
}
