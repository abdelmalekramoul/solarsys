import test from 'node:test';
import assert from 'node:assert/strict';
import { Matrix4, Quaternion, Vector3 } from 'three';
import { secondsFromDate } from '../src/core/time.ts';
import { BODIES, BODY_INDEX } from '../src/astro/bodies.ts';
import { dirFromLatLon, latLonFromDir } from '../src/astro/ephemeris.ts';
import { orbitFrom } from '../src/astro/orbit.ts';
import { LIGHT_YEAR, REACH, STARS } from '../src/astro/stars.ts';
import { Autopilot, bodyTarget, fixedOrbit, movingOrbit, siteTarget, starTarget } from '../src/flight/autopilot.ts';
import { siteById } from '../src/flight/places.ts';
import { LEVELS, SHIP_REST, Ship, dayOrbit, type Commands } from '../src/flight/ship.ts';
import { gravity } from '../src/astro/gravity.ts';
import { insideOf } from '../src/astro/inside.ts';
import { C } from '../src/core/constants.ts';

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
  for (let i = 0; i < seconds * 60; i++) { const c = { ...cmd }; each?.(c); s.step(warp / 60, c); }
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

test('the first three light drives reach 10, 100 and 1000 times the speed of light', () => {
  for (const [m, top] of [['cruise', 10], ['fast', 100], ['super', 1000]] as const) {
    const s = at('moon', 0, 0, 2e8);
    // straight up out of the plane of the planets, where nothing slows the drive down
    s.quat.setFromUnitVectors(new Vector3(0, 0, -1), new Vector3(0, 1, 0));
    assert.equal(s.setMode(m), null);
    s.setLevel(99);
    s.throttle = 1;
    run(s, 60);
    assert.ok(Math.abs(s.cruiseSpeed / C / top - 1) < 0.02, `${m}: ${(s.cruiseSpeed / C).toFixed(1)} c`);
    assert.equal(LEVELS[m].length, s.level[m]);
  }
});

test('the super light drive takes the autopilot to Neptune in under two minutes', () => {
  const s = at('earth', 0, 0, 1e6), ap = new Autopilot(s);
  assert.equal(ap.goTo(bodyTarget('neptune')), null);
  let sec = 0;
  for (; sec < 400 && ap.on; sec++) run(s, 1, idle(), 1, c => ap.update(c));
  assert.ok(s.body.id === 'neptune' && s.keep && sec < 120, `${s.body.id} after ${sec} s: ${ap.message}`);
  console.log(`# Neptune in ${sec} s`);
});

test('the star drive takes the autopilot to Alpha Centauri and home again', () => {
  const s = at('earth', 0, 0, 420e3, 7660), ap = new Autopilot(s), k = STARS.findIndex(x => x.name === 'Alpha Centauri A');
  assert.ok(Math.abs(STARS[k].at.length() - 4.344) < 0.03 && STARS.length === 190);
  s.invincible = true; // it parks close enough to feel the heat
  assert.equal(ap.goTo(starTarget(k)), null);
  let sec = 0;
  for (; sec < 300 && ap.on; sec++) run(s, 1, idle(), 1, c => ap.update(c));
  assert.ok(sec < 95 && s.sky.home === k && s.ref === 0 && s.body.name === 'Alpha Centauri A' && s.mode === 'main', `${ap.message} at ${s.body.name} after ${sec} s`);
  assert.ok(Math.abs(s.pos.length() / BODIES[0].radius - 1.8) < 0.1, 'close to the star');
  assert.ok(Math.abs(s.sky.pos[BODY_INDEX.earth].distanceTo(s.pos) / LIGHT_YEAR - 4.344) < 0.03, 'the Earth is 4.3 light-years away');
  assert.equal(ap.goTo(bodyTarget('earth')), null);
  for (sec = 0; sec < 300 && ap.on; sec++) run(s, 1, idle(), 1, c => ap.update(c));
  assert.ok(sec < 95 && s.sky.home === 0 && s.body.id === 'earth' && BODIES[0].name === 'Sun' && BODIES[0].radius === 6.957e8, `${ap.message} at ${s.body.name} after ${sec} s`);
});

test('the ship cannot go further than 31 light-years from the Sun', () => {
  const s = at('earth', 0, 0, 420e3, 7660);
  s.quat.setFromUnitVectors(new Vector3(0, 0, -1), s.pos.clone().normalize());
  assert.equal(s.setMode('star'), null);
  s.setLevel(10); s.throttle = 1;
  let told = false;
  for (let i = 0; i < 240 * 30; i++) { s.step(1 / 30, idle()); told ||= s.events.some(e => e.type === 'edge'); }
  assert.ok(told && Math.abs(s.place(new Vector3()).length() - REACH) < 0.1, `${s.place(new Vector3()).length()}`);
  s.goHome(0);
});

test('a ship that cannot break flies through the core of the Sun and of every gas planet and comes out again', () => {
  for (const id of ['sun', 'jupiter', 'saturn', 'uranus', 'neptune']) {
    const s = at(id, 10, 20, BODIES[BODY_INDEX[id]].radius * 0.5);
    s.invincible = true;
    s.quat.setFromUnitVectors(new Vector3(0, 0, -1), s.pos.clone().normalize().negate());
    assert.equal(s.setMode('cruise'), null);
    s.setLevel(20);
    s.throttle = 1;
    let deepest = 1, hot = 0, sec = 0;
    for (; sec < 240 && (deepest > 0.05 || s.around.inside < 1); sec++) { run(s, 1); deepest = Math.min(deepest, s.around.inside); hot = Math.max(hot, s.around.depth?.kelvin ?? 0); }
    assert.ok(deepest < 0.05 && s.around.inside === 1 && !s.crashed, `${id}: deepest ${deepest.toFixed(3)}, now ${s.around.inside.toFixed(2)} after ${sec} s`);
    console.log(`# through ${id} in ${sec} s, up to ${Math.round(hot)} K`);
  }
  assert.equal(insideOf(BODIES[0], 0.1).layer, 'Core');
});

test('inside the Sun and gas planets the ship can stop and hover, and weight fades to nothing at the centre', () => {
  for (const id of ['sun', 'jupiter', 'neptune']) {
    const R = BODIES[BODY_INDEX[id]].radius, s = at(id, 0, 0, -R * 0.4);
    s.invincible = true;
    assert.equal(s.setMode('hover'), null);
    run(s, 8);
    assert.ok(s.around.vSurf < 5 && Math.abs(s.around.alt + R * 0.4) < 2000, `${id} drifts at ${s.around.vSurf}`);
    const g = (x: number) => gravity(s.ref, new Vector3(R * x, 0, 0), s.sky, new Vector3()).length();
    assert.ok(g(0.001) < g(1) * 0.3 && Math.abs(g(0.9999) / g(1.0001) - 1) < 0.02, `${id}: ${g(0.001)}, ${g(0.9999)}, ${g(1.0001)}`);
  }
});

test('a fixed orbit stays above one place for a day; around the Earth it is the real 35,786 km', () => {
  assert.ok(Math.abs(dayOrbit(BODY_INDEX.earth).radius - 42164e3) < 5e3, `${dayOrbit(BODY_INDEX.earth).radius}`);
  for (const id of ['earth', 'mars', 'moon', 'jupiter', 'phobos', 'sun']) {
    const s = at(id, 5, 40, BODIES[BODY_INDEX[id]].radius * 0.5 + 2e5), ap = new Autopilot(s), day = dayOrbit(s.ref);
    assert.equal(ap.goTo(fixedOrbit(s.ref, 5, 40)), null);
    let sec = 0;
    for (; sec < 300 && ap.on; sec++) run(s, 1, idle(), 1, c => ap.update(c));
    assert.ok(s.keep?.fixed, `${id}: ${ap.phase} ${ap.message} after ${sec} s`);
    assert.equal(s.keep.natural, day.natural, id);
    for (let i = 0; i < 50; i++) s.step(1e5 / 60, idle());
    const [lat, lon] = latLonFromDir(s.toBody(s.pos, new Vector3()));
    assert.ok(Math.abs(lon - 40) < 0.05 && Math.abs(lat - (day.natural ? 0 : 5)) < 0.05 && Math.abs(s.pos.length() / day.radius - 1) < 1e-4, `${id}: ${lat}, ${lon}, ${s.pos.length() / day.radius}`);
    if (day.natural) assert.ok(Math.abs(s.vel.lengthSq() * s.pos.length() / s.body.gm - 1) < 0.01, `${id} is held at the speed gravity asks for`);
    console.log(`# fixed above ${id} in ${sec} s, ${day.natural ? 'by gravity' : 'held by the engines'}`);
  }
});

test('a moving orbit runs at the right speed, and any engine command ends it', () => {
  const s = at('earth', 20, 0, 900e3), ap = new Autopilot(s);
  assert.equal(ap.goTo(movingOrbit(s, s.ref, 400e3, 'poles')), null);
  for (let i = 0; i < 200 && ap.on; i++) run(s, 1, idle(), 1, c => ap.update(c));
  assert.ok(s.keep && !s.keep.fixed && Math.abs(s.around.alt - 400e3) < 50, `${ap.message} at ${s.around.alt}`);
  assert.ok(Math.abs(s.vel.length() - 7672) < 10, `${s.vel.length()}`);
  let north = 0;
  for (let i = 0; i < 600; i++) { s.step(10, idle()); north = Math.max(north, latLonFromDir(s.toBody(s.pos, new Vector3()))[0]); }
  assert.ok(north > 89 && Math.abs(s.around.alt - 400e3) < 50);
  // time can also run backwards there
  const p = s.pos.clone();
  s.step(1000 / 60, idle()); s.step(-1000 / 60, idle());
  assert.ok(p.distanceTo(s.pos) < 1);
  s.throttle = 0.5;
  run(s, 1);
  assert.equal(s.keep, null);
});

test('the ship lands on every rocky world, from orbit', () => {
  for (const b of BODIES.filter(x => x.kind === 'rock')) {
    const s = at(b.id, 10, 30, Math.max((b.air?.top ?? 0) * 1.5, b.radius * 0.4, 5000)), ap = new Autopilot(s);
    s.gearDown = false;
    assert.equal(ap.landHere(), null, b.id);
    let sec = 0;
    for (; sec < 500 && ap.on; sec++) run(s, 1, idle(), 1, c => ap.update(c));
    const [lat, lon] = latLonFromDir(s.toBody(s.pos, new Vector3()));
    assert.ok(s.landed && !s.crashed && s.hullHealth === 100 && s.body.id === b.id, `${b.id}: ${ap.phase} ${ap.message}, ${s.body.id}, height ${s.around.agl.toFixed(0)}, speed ${s.around.vSurf.toFixed(1)} after ${sec} s, ${s.crashed}, hull ${s.hullHealth}`);
    console.log(`# landed on ${b.id} in ${sec} s at ${lat.toFixed(1)}, ${lon.toFixed(1)}`);
  }
});

test('changing the date keeps a parked ship on its spot', () => {
  const s = at('mars', 18, 77, SHIP_REST);
  s.setMode('hover');
  run(s, 4);
  s.setTime(s.t + 86400 * 1000.3);
  const [lat, lon] = latLonFromDir(s.toBody(s.pos, new Vector3()));
  assert.ok(s.landed && Math.abs(lat - 18) < 1e-3 && Math.abs(lon - 77) < 1e-3);
  assert.ok(Math.abs(s.around.agl - SHIP_REST) < 0.1);
});

test('the autopilot is quick, arrives where it should and does not harm the ship', () => {
  const trips: [string, Ship, (a: Autopilot) => string | null, number][] = [
    ['orbit to the ground below', at('earth', 10, 20, 420e3, 7200), a => a.landHere(), 40],
    ['orbit to Cape Canaveral', at('earth', 0, 0, 420e3, 7200), a => a.goTo(siteTarget(siteById('ksc'))), 52],
    ['Earth orbit to Jezero on Mars', at('earth', 0, 0, 420e3, 7200), a => a.goTo(siteTarget(siteById('jezero'))), 55],
    ['the other side of the Moon', at('moon', -20, -150, SHIP_REST), a => a.goTo(siteTarget(siteById('apollo17'))), 65],
    ['Neptune to Pluto', at('neptune', 0, 0, 1e8, 3000), a => a.goTo(siteTarget(siteById('pluto'))), 50],
    ['down to Titan', at('titan', 0, 0, 2e6, 1000), a => a.landHere(), 60],
    ['3 km over the Moon to the ground', at('moon', 5, 5, 3000), a => a.landHere(), 16],
    ['fast through the air to the ground', at('earth', 5, 5, 10000, 800), a => a.landHere(), 30],
  ];
  for (const [name, s, go, most] of trips) {
    const ap = new Autopilot(s);
    assert.equal(go(ap), null);
    let ticks = 0, hit = 0;
    for (; ticks < 200 * 30 && ap.on; ticks++) { const c = idle(); ap.update(c); s.step(1 / 30, c); for (const e of s.events) if (e.type === 'touchdown') hit = Math.max(hit, e.value); }
    const off = ap.goal ? Autopilot.locate(s, ap.goal, new Vector3()) : 0;
    console.log(`# ${name}: ${(ticks / 30).toFixed(0)} s, touches at ${hit.toFixed(1)} m/s, ${off.toFixed(0)} m off`);
    assert.ok(s.landed && ticks / 30 < most && s.hullHealth > 99 && hit < 4 && off < 12, `${name}: ${(ticks / 30).toFixed(0)} s, ${ap.phase} ${ap.message}, hull ${s.hullHealth}, touch ${hit.toFixed(1)}, ${off.toFixed(0)} m off, ${s.crashed}`);
  }
});
