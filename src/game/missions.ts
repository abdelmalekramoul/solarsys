import { Vector3 } from 'three';
import { BODIES, BODY_INDEX } from '../astro/bodies.ts';
import { orbitFrom } from '../astro/orbit.ts';
import { bodyTarget, siteTarget, type Target } from '../flight/autopilot.ts';
import { siteById } from '../flight/places.ts';
import type { Game } from './game.ts';
import type { Action } from './input.ts';

/** Where and when a flight begins. `sun` asks for the next time the Sun stands that high (degrees) at the site. */
export type Start = { time?: string; sun?: number } & (
  | { kind: 'site'; site: string; heading?: number }
  | { kind: 'orbit'; body: string; alt: number; lat?: number; lon?: number; heading?: number }
  | { kind: 'air'; site: string; alt: number; away: number; speed: number; heading: number; climb?: number; mode?: 'hover' | 'main' }
  /** Any place on any world: on the ground, in the air above it, in orbit, or `depth` of the way to the centre. */
  | { kind: 'spot'; body: string; lat: number; lon: number; how: 'ground' | 'air' | 'orbit' | 'inside'; depth?: number; at?: number }
  | { kind: 'station'; away: number });

export interface Step { text: string; hint?: string; /** The hint for touch screens, where it differs. */ tap?: string; keys?: (Action | '−' | '+')[]; target?: Target; done: (g: Game) => boolean }
export interface Mission { id: string; title: string; place: string; brief: string; minutes: number; start: Start; steps: Step[]; end: string }

const near = (g: Game, id: string, m: number) => g.ship.body.id === siteById(id).body && g.reach(siteTarget(siteById(id))) < m;
const orbit = (g: Game) => orbitFrom(g.ship.pos, g.ship.vel, g.ship.body.gm, new Vector3(0, 1, 0).applyQuaternion(g.ship.sky.rot[g.ship.ref]));
const at = (g: Game, body: string) => g.ship.body.id === body;
const station: Target = { kind: 'station', body: BODY_INDEX.earth, name: 'Meridian Station' };

export const MISSIONS: Mission[] = [
  {
    id: 'first', title: 'First flight', place: 'Taurus-Littrow, Moon', minutes: 4,
    brief: 'Learn to fly in the valley where Apollo 17 landed. Take off from the base, cross the valley floor, and set the ship down again.',
    start: { kind: 'site', site: 'apollo17', heading: 262, sun: 22 },
    steps: [
      { text: 'Rise to 40 metres', hint: 'Hold the key. The flight computer balances gravity for you.', tap: 'Hold Up. The flight computer balances gravity for you.', keys: ['up'], done: g => g.ship.around.agl > 40 },
      { text: 'Fly forward: reach 40 m/s', hint: 'W adds speed up to the limit of your level. Plus and minus change the level.', tap: 'Hold Speed up to add speed, up to the limit of your level. Plus and minus change the level.', keys: ['faster'], done: g => !g.ship.landed && g.ship.around.vSurf > 40 },
      { text: 'Get 2 km away from the base', hint: 'Turn with these keys. Hold Shift to go half as fast again.', tap: 'Turn with the stick. Hold Boost to go half as fast again.', keys: ['yawLeft', 'yawRight'], done: g => g.reach(siteTarget(siteById('apollo17'))) > 2000 },
      { text: 'Stop, then come down on your wheels', hint: 'X stops the ship. Hold C to descend: it slows by itself near the ground.', tap: 'Stop halts the ship. Hold Down to descend: it slows by itself near the ground.', keys: ['cut', 'down'], done: g => g.ship.landed && g.reach(siteTarget(siteById('apollo17'))) > 1000 },
      { text: 'Fly back and land on the pad', hint: 'Fly by hand, or press P and let the autopilot do it.', tap: 'Fly by hand, or tap Fly there and let the autopilot do it.', keys: ['autopilot'], target: siteTarget(siteById('apollo17')), done: g => g.ship.landed && near(g, 'apollo17', 40) },
    ],
    end: 'You can take off, fly and land. Everything else is a longer version of this.',
  },
  {
    id: 'orbit', title: 'Eight minutes to space', place: 'Cape Canaveral, Earth', minutes: 6,
    brief: 'Leave from the pad where Apollo 11 left. Climb out of the air, then fly sideways fast enough that you keep falling around the Earth.',
    start: { kind: 'site', site: 'ksc', heading: 90, sun: 18 },
    steps: [
      { text: 'Lift off and climb to 300 m', keys: ['up'], done: g => g.ship.around.agl > 300 },
      { text: 'Switch to the main engines', hint: 'H changes between hovering and main engines. Raise the nose first with the down arrow.', tap: 'Raise the nose first: pull the stick down. Then tap Main.', keys: ['noseUp', 'hover'], done: g => g.ship.mode === 'main' && !g.ship.landed },
      { text: 'Raise the nose to 45° and climb above 100 km', hint: 'Give full throttle with W. More levels with plus give more push.', tap: 'Hold Speed up for full throttle. More levels with plus give more push.', keys: ['faster'], done: g => g.ship.around.alt > 100e3 },
      { text: 'Level the nose and burn until the low end of your path is above 120 km', hint: 'F once keeps the nose level with the horizon, so that the push goes sideways. Your path is shown below your height.', tap: 'Tap Nose once to keep it level with the horizon, so that the push goes sideways. Your path is shown below your height.', keys: ['hold', 'faster'], done: g => { const o = orbit(g); return !o.escaping && o.rp - g.ship.body.radius > 120e3; } },
      { text: 'Cut the engines and let the Earth turn below you', keys: ['cut'], done: g => g.ship.throttle === 0 && g.ship.mode === 'main' },
    ],
    end: 'You are in orbit. With the engines off you will stay here for years.',
  },
  {
    id: 'dock', title: 'Meet the station', place: 'Low Earth orbit', minutes: 5,
    brief: 'Meridian Station flies 420 km up at 7.7 km/s. You start behind it. Close the gap slowly and stop beside the docking arm.',
    start: { kind: 'station', away: 900 },
    steps: [
      { text: 'Move towards the station: get within 300 m', hint: 'Use level 1 and short pushes. In space nothing slows you down.', keys: ['faster', '−'], target: station, done: g => g.reach(station) < 300 },
      { text: 'Stop next to it: within 120 m and slower than 1 m/s', hint: 'X cuts the engines and matches the speed of the station.', tap: 'Stop cuts the engines and matches the speed of the station.', keys: ['cut'], target: station, done: g => g.reach(station) < 120 && g.closing() < 1 },
      { text: 'Drift to the green ring: within 40 m, slower than 0.5 m/s', hint: 'Small thrusters move you up, down and sideways.', keys: ['up', 'down', 'slideLeft', 'slideRight'], target: station, done: g => g.dockGap() < 40 && g.closing() < 0.5 },
    ],
    end: 'Contact. The station crew is waiting on the other side of the hatch.',
  },
  {
    id: 'entry', title: 'Coming home', place: 'Above the Atlantic, Earth', minutes: 6,
    brief: 'You are falling into the air at 6.6 km/s, which is 24,000 km/h. Keep the black belly forward so that the heat shield takes the fire, then land near Algiers.',
    start: { kind: 'air', site: 'algiers', alt: 88e3, away: 4100e3, speed: 6600, heading: 35, climb: -150, mode: 'main', sun: 30 },
    steps: [
      { text: 'Raise the nose to about 40° and hold it there', hint: 'Watch the skin temperature. If it climbs too far, show more belly.', keys: ['noseUp'], done: g => g.ship.around.alt < 75e3 || g.ship.skin > 1100 },
      { text: 'Slow down below 1 km/s without burning up', hint: 'This takes about ten minutes. Run time five times faster with this key.', tap: 'This takes about ten minutes. The plus at the top of the screen runs time faster.', keys: ['warpUp'], done: g => g.ship.around.vSurf < 1000 && g.ship.around.alt < 70e3 },
      { text: 'Switch to hovering and land anywhere on dry ground', hint: 'Press L to let the autopilot land, or fly to Algiers first.', tap: 'Tap Land to let the autopilot land, or fly to Algiers first.', keys: ['hover', 'land'], target: siteTarget(siteById('algiers')), done: g => g.ship.landed },
    ],
    end: 'Home. The hull is still warm.',
  },
  {
    id: 'mars', title: 'The river that dried', place: 'Jezero crater, Mars', minutes: 5,
    brief: 'Perseverance drove here to look for old life. Drop from orbit through thin air and land on the pad inside the crater.',
    start: { kind: 'orbit', body: 'mars', alt: 180e3, lat: 14, lon: 60, heading: 75, sun: 24 },
    steps: [
      { text: 'Turn around and brake: bring your low point under 40 km', hint: 'Press F until the nose points against your path. Then use the engines.', tap: 'Tap Nose until it points against your path. Then use the engines.', keys: ['hold', 'faster'], target: siteTarget(siteById('jezero')), done: g => orbit(g).rp - g.ship.body.radius < 40e3 || g.ship.around.alt < 60e3 },
      { text: 'Come below 25 km and switch to hovering', keys: ['hover'], target: siteTarget(siteById('jezero')), done: g => at(g, 'mars') && g.ship.mode === 'hover' && g.ship.around.alt < 25e3 },
      { text: 'Land within 2 km of the base', keys: ['down', 'autopilot'], target: siteTarget(siteById('jezero')), done: g => g.ship.landed && near(g, 'jezero', 2000) },
    ],
    end: 'You are parked on the floor of a lake that dried up three and a half billion years ago.',
  },
  {
    id: 'rings', title: 'Above the rings', place: 'Saturn', minutes: 5,
    brief: 'Light from the Sun needs more than an hour to reach Saturn. Your super light drive needs a minute and a half. Cross the space between the planets and look down on the rings.',
    start: { kind: 'orbit', body: 'earth', alt: 900e3, lat: -20, lon: 10, heading: 60, sun: 40 },
    steps: [
      { text: 'Choose Saturn as your target', hint: 'Open the map and pick Saturn, or press T until it is chosen.', tap: 'Open the map, pick Saturn and tap Set as target.', keys: ['map', 'next'], done: g => g.target?.body === BODY_INDEX.saturn },
      { text: 'Turn towards it and start the light drive', hint: 'P does everything for you. By hand: F until the nose holds the target, then J.', tap: 'Fly there does everything for you. By hand: tap Nose until it holds the target, then tap Light.', keys: ['autopilot', 'cruise'], target: bodyTarget('saturn'), done: g => g.ship.light },
      { text: 'Go faster than light', hint: 'Raise the level with plus and hold W. The drive slows down by itself near worlds.', tap: 'Raise the level with plus and hold Speed up. The drive slows down by itself near worlds.', target: bodyTarget('saturn'), done: g => g.ship.cruiseSpeed > 299792458 },
      { text: 'Arrive at Saturn', hint: 'Ten times the speed of light still takes eight minutes. The super light drive is a hundred times faster.', keys: ['engine5'], target: bodyTarget('saturn'), done: g => at(g, 'saturn') && g.ship.mode === 'main' && g.ship.around.alt < 4 * BODIES[BODY_INDEX.saturn].radius },
    ],
    end: 'Billions of pieces of ice, from dust to houses, in a sheet about ten metres thick.',
  },
  {
    id: 'eclipse', title: 'Two minutes of night', place: 'Northern Spain, 12 August 2026', minutes: 4,
    brief: 'The shadow of the Moon crosses Spain just before sunset. Climb to clear air, turn to the Sun, and wait for the light to go out.',
    start: { kind: 'air', site: 'eclipse', alt: 9500, away: 0, speed: 0, heading: 284, mode: 'hover', time: '2026-08-12T18:27:15Z' },
    steps: [
      { text: 'Find the Sun, low in the west', hint: 'Sit in the nose with this key, twice. Scroll to look closer and drag to look around.', tap: 'Tap View twice to sit in the nose. Spread two fingers to look closer, drag to look around.', keys: ['view'], done: g => g.elapsed > 20 },
      { text: 'Wait for the last bead of sunlight to disappear', hint: 'Less than a minute now. The shadow comes from behind the Sun at 3 km/s.', done: g => g.sunSeen < 1e-4 },
      { text: 'Look: the corona, and planets in the daytime sky', done: g => g.flags.dark > 25 },
    ],
    end: 'The next total eclipse over Spain is less than a year away, on 2 August 2027.',
  },
];
