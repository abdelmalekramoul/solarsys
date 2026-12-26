import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { AU, DEG } from '../src/core/constants.ts';
import { secondsFromDate } from '../src/core/time.ts';
import { BODIES, BODY_INDEX } from '../src/astro/bodies.ts';
import { Sky, dirFromLatLon, fromEquatorial, latLonFromDir, positionAt } from '../src/astro/ephemeris.ts';
import { orbitFrom } from '../src/astro/orbit.ts';
import { gravity } from '../src/astro/gravity.ts';
import { DeepSky, SIGHTS, levelFor, limit } from '../src/astro/deep.ts';
import { readFileSync } from 'node:fs';

const at = (iso: string) => secondsFromDate(new Date(iso));
const angle = (a: Vector3, b: Vector3) => a.angleTo(b) / DEG;

test('Earth is closest to the Sun in early January and farthest in early July', () => {
  const e = BODY_INDEX.earth;
  assert.ok(Math.abs(positionAt(e, at('2026-01-03T17:00:00Z')).length() / AU - 0.9833) < 0.0003);
  assert.ok(Math.abs(positionAt(e, at('2026-07-06T17:00:00Z')).length() / AU - 1.0166) < 0.0003);
});

test('the Moon covers the Sun at the total eclipse of 12 August 2026', () => {
  const t = at('2026-08-12T17:46:00Z');
  const e = positionAt(BODY_INDEX.earth, t), m = positionAt(BODY_INDEX.moon, t);
  const sep = angle(m.clone().sub(e), e.clone().negate());
  assert.ok(sep < 1.0, `Sun-Moon separation from Earth's centre was ${sep.toFixed(2)} degrees`);
});

test('the Sun stands over the right spot on Earth', () => {
  // equinox of 20 March 2026: near noon UTC the Sun is over the equator close to longitude 0
  const sky = new Sky();
  sky.update(at('2026-03-20T12:07:00Z'));
  const e = BODY_INDEX.earth;
  const d = sky.pos[e].clone().negate().applyQuaternion(sky.rot[e].clone().invert());
  const [lat, lon] = latLonFromDir(d);
  assert.ok(Math.abs(lat) < 0.3 && Math.abs(lon) < 1, `sub-solar point ${lat.toFixed(2)}, ${lon.toFixed(2)}`);
});

test('the Moon shows Earth its near side', () => {
  const sky = new Sky();
  for (const day of ['2026-02-01', '2026-06-15', '2026-12-22']) {
    sky.update(at(day + 'T00:00:00Z'));
    const m = BODY_INDEX.moon;
    const d = sky.pos[BODY_INDEX.earth].clone().sub(sky.pos[m]).applyQuaternion(sky.rot[m].clone().invert());
    const [lat, lon] = latLonFromDir(d);
    assert.ok(Math.abs(lat) < 7.5 && Math.abs(lon) < 8.5, `sub-Earth point ${lat.toFixed(2)}, ${lon.toFixed(2)}`);
  }
});

test('Mars and Jupiter are where an almanac puts them', () => {
  // Jupiter at opposition 10 January 2026; Mars at opposition 19 February 2027
  for (const [id, day] of [['jupiter', '2026-01-10T08:00:00Z'], ['mars', '2027-02-19T16:00:00Z']] as const) {
    const t = at(day), e = positionAt(BODY_INDEX.earth, t), p = positionAt(BODY_INDEX[id], t);
    const toP = p.sub(e), anti = e.clone();
    toP.y = 0; anti.y = 0;
    assert.ok(angle(toP, anti) < 1, `${id} was ${angle(toP, anti).toFixed(2)} degrees from opposition`);
  }
});

test('moons move at the speed their planet’s gravity demands', () => {
  const sky = new Sky();
  sky.update(at('2026-12-22T00:00:00Z'));
  for (const b of BODIES) {
    if (!b.orbit || b.id === 'moon') continue;
    const i = BODY_INDEX[b.id], p = BODY_INDEX[b.parent!];
    const v = sky.vel[i].distanceTo(sky.vel[p]), want = Math.sqrt((BODIES[p].gm + b.gm) / b.orbit);
    assert.ok(Math.abs(v / want - 1) < 0.02, `${b.name}: ${v.toFixed(0)} m/s, expected ${want.toFixed(0)}`);
  }
});

test('Polaris is above the north pole and latitude/longitude round-trips', () => {
  const sky = new Sky();
  sky.update(0);
  const ra = 37.95 * DEG, de = 89.264 * DEG;
  const polaris = fromEquatorial(Math.cos(de) * Math.cos(ra), Math.cos(de) * Math.sin(ra), Math.sin(de));
  assert.ok(angle(polaris, new Vector3(0, 1, 0).applyQuaternion(sky.rot[BODY_INDEX.earth])) < 1);
  const [a, b] = latLonFromDir(dirFromLatLon(-43.31, -11.36));
  assert.ok(Math.abs(a + 43.31) < 1e-9 && Math.abs(b + 11.36) < 1e-9);
});

test('a low orbit closes and keeps its height', () => {
  const sky = new Sky(), e = BODY_INDEX.earth, gm = BODIES[e].gm;
  sky.update(at('2026-12-22T00:00:00Z'));
  const r = new Vector3(6771000, 0, 0), v = new Vector3(0, 0, Math.sqrt(gm / 6771000)), a = new Vector3();
  const o = orbitFrom(r, v, gm, new Vector3(0, 1, 0));
  assert.ok(Math.abs(o.period - 5545) < 5 && o.e < 1e-9);
  const k = [new Vector3(), new Vector3(), new Vector3(), new Vector3()], kv = k.map(x => x.clone());
  const dt = 10, n = Math.round(o.period / dt);
  for (let i = 0; i < n; i++) { // plain RK4
    kv[0].copy(v); gravity(e, r, sky, k[0]);
    for (let s = 1; s < 4; s++) {
      const h = s === 3 ? dt : dt / 2;
      kv[s].copy(v).addScaledVector(k[s - 1], h);
      gravity(e, a.copy(r).addScaledVector(kv[s - 1], h), sky, k[s]);
    }
    for (const [w, j] of [[1, 0], [2, 1], [2, 2], [1, 3]]) { r.addScaledVector(kv[j], (dt * w) / 6); v.addScaledVector(k[j], (dt * w) / 6); }
  }
  assert.ok(Math.abs(r.length() - 6771000) < 200, `ended ${(r.length() - 6771000).toFixed(1)} m off`);
});

test('eclipse shadows pass the Earth at the published distance', () => {
  const s = new Sky(), E = BODY_INDEX.earth, M = BODY_INDEX.moon;
  // gamma: how far the middle of the shadow passes from the centre of the Earth, in Earth radii (NASA eclipse tables)
  for (const [day, gamma] of [['2017-08-21T18:25:31Z', 0.4367], ['2024-04-08T18:17:18Z', 0.3431], ['2026-08-12T17:45:51Z', 0.8977], ['2027-08-02T10:06:37Z', 0.1421]] as const) {
    let best = 9;
    for (let i = -300; i <= 300; i += 5) {
      s.update(secondsFromDate(new Date(day)) + i);
      const moon = s.pos[M].clone().sub(s.pos[E]), axis = s.pos[M].clone().normalize();
      best = Math.min(best, moon.addScaledVector(axis, -moon.dot(axis)).length() / 6378137);
    }
    assert.ok(Math.abs(best - gamma) < 0.004, `${day}: ${best.toFixed(4)} instead of ${gamma}`);
  }
});

/** The deep sky with the real galaxy file and an empty catalogue. */
function deepSky() {
  const raw = readFileSync(new URL('../dist/assets/sky/galaxy.bin', import.meta.url)), head = 4 * 99, n = (raw.length - head) / 8, dir = new Int16Array(n * 2), data = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) { dir[i * 2] = raw.readInt16LE(head + i * 8); dir[i * 2 + 1] = raw.readInt16LE(head + i * 8 + 2); for (let k = 0; k < 4; k++) data[i * 4 + k] = raw[head + i * 8 + 4 + k]; }
  const D = new DeepSky();
  D.setGalaxy(dir, data); D.setCatalogue(new Float32Array(0), new Float32Array(0), new Float32Array(0), []); D.prepare();
  return D;
}
const collectAll = (D: DeepSky, look: Vector3, half: number, clear = false) => { for (let i = 0; i < 40; i++) D.collect(look, half, new Vector3(), clear); return D.bunches.map(b => b.from); };

test('the telescope finds the same stars again, and more of them the more it magnifies', () => {
  const D = deepSky(), look = SIGHTS[0].at.clone().normalize(), half = 1e-4;
  const made = (l: ReturnType<typeof collectAll>) => l.filter(b => b.key === 'made').flatMap(b => [...b.at]);
  const one = made(collectAll(D, look, half)), other = made(collectAll(deepSky(), look, half));
  assert.ok(one.length > 3000, `${one.length / 3} stars`);
  assert.deepEqual(one, other);
  // the count of all the levels together is that of the real galaxy
  const faint = limit(levelFor(2e-5));
  assert.ok(faint > 25, `it sees stars of magnitude ${faint.toFixed(1)}`);
  assert.ok(collectAll(D, look, half, true).length > collectAll(D, look, half).length, 'infrared shows more');
});
test('there are stars to look at on both edges of the galaxy', () => {
  deepSky();
  const centre = SIGHTS[0].at, near = SIGHTS.find(s => s.id === 'edge near')!, far = SIGHTS.find(s => s.id === 'edge far')!;
  assert.ok(near.at.distanceTo(centre) > 40000 && near.at.length() < centre.length());
  assert.ok(far.at.distanceTo(centre) > 40000 && far.at.length() > 60000);
  assert.ok(far.radius > 5e7 && far.radius < 1e12 && far.T > 2300);
});
