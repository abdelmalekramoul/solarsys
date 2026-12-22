import test from 'node:test';
import assert from 'node:assert/strict';
import { Matrix4, Quaternion, Vector3 } from 'three';
import { secondsFromDate } from '../src/core/time.ts';
import { BODIES, BODY_INDEX } from '../src/astro/bodies.ts';
import { dirFromLatLon, latLonFromDir } from '../src/astro/ephemeris.ts';
import { orbitFrom } from '../src/astro/orbit.ts';
import { Autopilot, bodyTarget, siteTarget } from '../src/flight/autopilot.ts';
import { siteById } from '../src/flight/places.ts';
import { SHIP_REST, Ship, type Commands } from '../src/flight/ship.ts';

const T0 = secondsFromDate(new Date('2026-12-22T12:00:00Z'));
const idle = (): Commands => ({ pitch: 0, yaw: 0, roll: 0, lift: 0, side: 0, throttle: 0, boost: false, brake: false });
/** Flat ground everywhere. */
const flat = (_: number, p: Vector3, g: { h: number; normal: Vector3; size: number }) => { g.h = 0; g.normal.copy(p).normalize(); g.size = 20; return true; };

function at(id: string, lat: number, lon: number, alt: number, speedEast = 0): Ship {
  const s = new Ship(flat), i = BODY_INDEX[id];
  s.sky.update(T0);
  const up = dirFromLatLon(lat, lon).applyQuaternion(s.sky.rot[i]), pos = up.clone().multiplyScalar(BODIES[i].radius + alt);
  const east = new Vector3(0, 1, 0).applyQuaternion(s.sky.rot[i]).cross(up).normalize();
  const q = new Quaternion().setFromRotationMatrix(new Matrix4().lookAt(new Vector3(), east, up));
  const spin = new Vector3().crossVectors(s.sky.omega[i], pos);
  s.teleport(i, pos, spin.addScaledVector(east, speedEast), q, T0);
  return s;
}
const run = (s: Ship, seconds: number, cmd = idle(), warp = 1, each?: (c: Commands) => void) => {
  for (let i = 0; i < seconds * 60; i++) { const c = { ...cmd }; each?.(c); s.step(1 / 60, warp, c); }
};

test('hovering holds the ship still over the Moon, and it settles on its wheels', () => {
  const s = at('moon', 20, 30, 80);
  assert.equal(s.setMode('hover'), null);
  run(s, 6);
  assert.ok(Math.abs(s.around.agl - 80) < 2 && s.around.vSurf < 0.1, `height ${s.around.agl.toFixed(2)}, speed ${s.around.vSurf.toFixed(3)}`);
  let worst = 0;
  run(s, 60, { ...idle(), lift: -1 }, 1, () => { for (const e of s.events) if (e.type === 'touchdown') worst = Math.max(worst, e.value); if (s.around.agl < SHIP_REST + 0.2) return; });
  assert.ok(s.landed, 'it parks while the descend key is still held');
  run(s, 6);
  assert.ok(s.landed, `not parked: height ${s.around.agl.toFixed(3)}, speed ${s.around.vSurf.toFixed(3)}`);
  assert.ok(Math.abs(s.around.agl - SHIP_REST) < 0.1 && worst < 3 && s.hullHealth === 100, `rest ${s.around.agl.toFixed(3)}, touchdown ${worst.toFixed(2)} m/s, hull ${s.hullHealth}`);
});

test('a parked ship stays on the same spot while the planet turns', () => {
  const s = at('earth', 28.6, -80.6, SHIP_REST);
  s.setMode('hover');
  run(s, 4);
  assert.ok(s.landed);
  run(s, 60, idle(), 600); // ten hours
  const [lat, lon] = latLonFromDir(s.toBody(s.pos, new Vector3()));
  assert.ok(Math.abs(lat - 28.6) < 1e-4 && Math.abs(lon + 80.6) < 1e-4, `${lat}, ${lon}`);
});

test('dropping onto the ground too fast destroys the ship', () => {
  const s = at('moon', 0, 0, 900);
  run(s, 40);
  assert.ok(s.crashed);
});

test('levels set the limit, the throttle works inside it, and boost goes 50% past it', () => {
  const s = at('moon', 0, 0, 2e8);
  s.setMode('cruise');
  s.setLevel(9);
  s.throttle = 1;
  run(s, 12);
  const full = s.cruiseSpeed;
  assert.ok(Math.abs(full / s.limit - 1) < 0.01, `${full} of ${s.limit}`);
  s.throttle = 0.5;
  run(s, 8);
  assert.ok(Math.abs(s.cruiseSpeed / s.limit - 0.5) < 0.01);
  run(s, 8, { ...idle(), boost: true });
  assert.ok(Math.abs(s.cruiseSpeed / s.limit - 1.5) < 0.02, `boost gave ${(s.cruiseSpeed / s.limit).toFixed(2)}`);
  assert.equal(s.level.cruise, 9);
});

test('time can run fast in orbit without the orbit drifting', () => {
  const s = at('moon', 0, 0, 100000), v = Math.sqrt(BODIES[s.ref].gm / s.pos.length());
  s.vel.copy(s.forward).multiplyScalar(v);
  run(s, 20, idle(), 10000); // 2.3 days, almost 30 orbits
  const o = orbitFrom(s.pos, s.vel, BODIES[s.ref].gm, new Vector3(0, 1, 0));
  assert.ok(o.rp - 1737400 > 80000 && o.ra - 1737400 < 120000, `orbit ${(o.rp / 1000 - 1737.4).toFixed(1)} x ${(o.ra / 1000 - 1737.4).toFixed(1)} km`);
});

test('air slows a falling ship and heats it when it is fast', () => {
  const s = at('earth', 0, 0, 3000);
  s.hold = 'steady';
  run(s, 12);
  const terminal = s.around.vSurf;
  assert.ok(terminal < 60, `fell flat at ${terminal.toFixed(0)} m/s`);
  const h = at('earth', 0, 0, 68000, 7000);
  run(h, 6);
  assert.ok(h.skin > 900 && h.heat > 1e5, `${h.skin.toFixed(0)} K, ${h.heat.toFixed(0)} W/m2`);
});

test('the autopilot flies from Cape Canaveral to the Moon and lands beside Apollo 17', () => {
  const s = at('earth', 28.6084, -80.6043, SHIP_REST), ap = new Autopilot(s);
  s.setMode('hover');
  run(s, 3);
  assert.equal(ap.goTo(siteTarget(siteById('apollo17'))), null);
  const log: string[] = [];
  let sec = 0;
  for (; sec < 900 && ap.on; sec++) { const p = ap.phase; run(s, 1, idle(), 1, c => ap.update(c)); if (ap.phase !== p) log.push(`${sec}s ${p}>${ap.phase}`); }
  const [lat, lon] = latLonFromDir(s.toBody(s.pos, new Vector3()));
  const off = Math.hypot((lat - 20.1905) * 30323, (lon - 30.7723) * 28460);
  assert.ok(s.landed && s.body.id === 'moon' && off < 60, `${log.join(', ')}; ended ${ap.phase} ${ap.message} near ${s.body.name} ${lat.toFixed(3)}, ${lon.toFixed(3)}, ${off.toFixed(0)} m off, height ${s.around.agl.toFixed(1)}, ${s.crashed}`);
  console.log(`# trip took ${sec} s: ${log.join(', ')}`);
});

test('the autopilot takes off from the ground for a short hop to a pad nearby', () => {
  const s = at('moon', 20.1905 + 0.07, 30.7723, SHIP_REST), ap = new Autopilot(s), pad = siteTarget(siteById('apollo17'));
  s.setMode('hover');
  run(s, 3);
  assert.ok(s.landed);
  assert.equal(ap.goTo(pad), null);
  let sec = 0;
  for (; sec < 240 && ap.on; sec++) run(s, 1, idle(), 1, c => ap.update(c));
  const off = Autopilot.locate(s, pad, new Vector3());
  assert.ok(s.landed && off < 20, `${ap.phase} ${ap.message}, ${off.toFixed(0)} m off after ${sec} s, height ${s.around.agl.toFixed(1)}`);
  console.log(`# 2 km hop in ${sec} s`);
});

test('the autopilot reaches Saturn and enters a round orbit', () => {
  const s = at('moon', 0, 0, 100000), ap = new Autopilot(s);
  ap.goTo(bodyTarget('saturn'));
  let sec = 0;
  for (; sec < 1500 && ap.on; sec++) run(s, 1, idle(), 1, c => ap.update(c));
  assert.equal(s.body.id, 'saturn', `${ap.message}`);
  const o = orbitFrom(s.pos, s.vel, s.body.gm, new Vector3(0, 1, 0));
  assert.ok(o.e < 0.02, `eccentricity ${o.e}`);
  console.log(`# Saturn in ${sec} s`);
});
