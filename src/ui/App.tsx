import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { TOUCH } from '../core/device.ts';
import { BODIES } from '../astro/bodies.ts';
import { SITES } from '../flight/places.ts';
import type { Game } from '../game/game.ts';
import type { Action } from '../game/input.ts';
import { MISSIONS, type Start } from '../game/missions.ts';
import { loadDone, type Settings } from '../game/settings.ts';
import { Hud, Key, useGame } from './Hud.tsx';
import { MapScreen } from './Map.tsx';

declare const VERSION: string;

export function App({ g }: { g: Game }) {
  useGame(g);
  switch (g.screen) {
    case 'title': return <Title g={g} />;
    case 'missions': return <Missions g={g} />;
    case 'free': return <Free g={g} />;
    case 'settings': return <SettingsScreen g={g} />;
    case 'controls': return <Controls g={g} />;
    case 'credits': return <Credits g={g} />;
    case 'map': return <MapScreen g={g} />;
    case 'pause': return <Pause g={g} />;
    case 'lost': return <End g={g} title="The ship is lost" text={g.ship.crashed ?? ''}><button class="main" autofocus onClick={() => g.restart()}>Try again</button><button onClick={() => g.toTitle()}>Main menu</button></End>;
    case 'won': { const i = MISSIONS.findIndex(m => m.id === g.mission?.id), next = MISSIONS[i + 1]; return <End g={g} title="Mission complete" text={g.mission?.end ?? ''}>{next && <button class="main" autofocus onClick={() => g.begin(next.start, next)}>Next: {next.title}</button>}<button onClick={() => g.stay()}>Keep flying here</button><button onClick={() => g.toTitle()}>Main menu</button></End>; }
    default: return <Hud g={g} />;
  }
}

function Title({ g }: { g: Game }) {
  const done = loadDone(), next = MISSIONS.find(m => !done[m.id]) ?? MISSIONS[0], first = !done.first;
  return <div class="title">
    <header><h1>Spaceship Simulator</h1><p>The real Solar System, at its real size.</p>{g.notice && <p class="notice">{g.notice}</p>}</header>
    <nav>
      <button class="main" onClick={() => { g.sound.start(); g.begin(next.start, next); }}>{first ? 'Start flying' : `Next mission: ${next.title}`}</button>
      <button onClick={() => g.go('missions')}>Missions</button><button onClick={() => g.go('free')}>Free flight</button><button onClick={() => g.go('controls')}>Controls</button><button onClick={() => g.go('settings')}>Settings</button><button onClick={() => g.go('credits')}>Credits</button>
    </nav>
    <small class="version">Version {VERSION}</small>
  </div>;
}

const Sheet = ({ g, title, children, wide }: { g: Game; title: string; children: ComponentChildren; wide?: boolean }) => <div class="sheet"><div class={`page${wide ? ' wide' : ''}`}><button class="close" onClick={() => g.act('menu')}>Back <Key a="Esc" /></button><h1>{title}</h1>{children}</div></div>;

function Missions({ g }: { g: Game }) {
  const done = loadDone(), [i, set] = useState(Math.max(0, MISSIONS.findIndex(m => !done[m.id]))), m = MISSIONS[i];
  return <Sheet g={g} title="Missions" wide><div class="split">
    <ol class="list">{MISSIONS.map((x, n) => <li><button class={`row${n === i ? ' on' : ''}`} onClick={() => set(n)} onDblClick={() => g.begin(x.start, x)}><span>{x.title}<small>{x.place}</small></span>{done[x.id] && <em>Done</em>}</button></li>)}</ol>
    <div class="detail"><h2>{m.title}</h2><p>{m.brief}</p><ul>{m.steps.map(s => <li>{s.text}</li>)}</ul><p class="hint">About {m.minutes} minutes</p><button class="main" onClick={() => g.begin(m.start, m)}>Start mission</button></div>
  </div></Sheet>;
}

type Light = 'now' | 'morning' | 'noon' | 'sunset' | 'night';
const SUN: Record<Exclude<Light, 'now'>, number> = { morning: 20, noon: 88, sunset: 1.2, night: -30 };
function Free({ g }: { g: Game }) {
  const [spot, setSpot] = useState('site:apollo17'), [light, setLight] = useState<Light>('morning'), [kind, id] = spot.split(':');
  const site = SITES.find(s => s.id === id), body = BODIES.find(b => b.id === (site?.body ?? id))!;
  const start = (): Start => {
    const when = light === 'now' ? {} : { sun: SUN[light] };
    if (kind === 'station') return { kind: 'station', away: 700 };
    if (kind === 'site') return { kind: 'site', site: id, heading: 90, ...when };
    return { kind: 'orbit', body: id, alt: body.kind === 'star' ? body.radius * 6 : body.kind === 'gas' ? body.radius * 0.9 : body.air ? Math.max(body.air.top * 1.6, body.radius * 0.07) : Math.max(8000, body.radius * 0.06), lat: 12, lon: 0, heading: 80, ...(body.kind === 'star' ? {} : when) };
  };
  return <Sheet g={g} title="Free flight" wide><div class="split">
    <div class="list tall"><h3>On the ground</h3>{SITES.map(s => <button class={`row${spot === `site:${s.id}` ? ' on' : ''}`} onClick={() => setSpot(`site:${s.id}`)}><span>{s.name}<small>{BODIES.find(b => b.id === s.body)!.name}</small></span></button>)}<h3>In orbit</h3><button class={`row${kind === 'station' ? ' on' : ''}`} onClick={() => setSpot('station:earth')}><span>Meridian Station<small>Earth</small></span></button>{BODIES.map(b => <button class={`row${spot === `orbit:${b.id}` ? ' on' : ''}`} onClick={() => setSpot(`orbit:${b.id}`)}><span>{b.name}</span></button>)}</div>
    <div class="detail"><h2>{kind === 'station' ? 'Meridian Station' : site?.name ?? body.name}</h2><p>{kind === 'station' ? 'A station 420 km above the Earth, circling it every 93 minutes.' : site?.note ?? body.blurb}</p>
      {kind !== 'station' && body.kind !== 'star' && <fieldset><legend>Light</legend>{(['now', 'morning', 'noon', 'sunset', 'night'] as Light[]).map(l => <label><input type="radio" name="light" checked={light === l} onChange={() => setLight(l)} />{l === 'now' ? 'Right now' : l[0].toUpperCase() + l.slice(1)}</label>)}</fieldset>}
      <button class="main" onClick={() => g.begin(start(), null)}>Start flight</button></div>
  </div></Sheet>;
}

const GROUPS: [string, [Action[] | string[], string][]][] = [
  ['Speed', [[['faster', 'slower'], 'More or less throttle, inside your level'], [['+', '−'], 'Next or previous level: this changes your top speed'], [['boost'], 'Hold for 150% of the level. It never runs out'], [['cut'], 'Cut the engines and stop']]],
  ['Steering', [[['yawLeft', 'yawRight'], 'Turn left and right'], [['noseDown', 'noseUp'], 'Nose down and up'], [['rollLeft', 'rollRight'], 'Roll'], [['up', 'down'], 'Rise and descend'], [['slideLeft', 'slideRight'], 'Slide left and right']]],
  ['Flying', [[['1', '2'], 'Hover, main engines'], [['3', '4', '5'], 'Light drive, faster light drive, super light drive: up to 10, 100 and 1000 times the speed of light'], [['cruise'], 'Light drive on or off'], [['orbit'], 'Auto orbit: moving, or fixed above one place'], [['hold'], 'Hold the nose along your path, against it, or at the target'], [['land'], 'Land here by autopilot'], [['autopilot'], 'Fly to the target by autopilot'], [['gear'], 'Wheels']]],
  ['Looking around', [[['view'], 'Outside, cockpit, nose'], [['scope'], 'Telescope'], [['map'], 'Maps, targets and quick go'], [['next'], 'Next target'], [['warpDown', 'warpUp'], 'Slower or faster time, and backwards'], [['pauseTime'], 'Stop time'], [['Esc'], 'Menu']]],
];
const THUMBS: [string, [string, string][]][] = [
  ['Steering', [['Stick', 'Turn left and right. Push up for nose down, pull down for nose up. Settings can swap this'], ['Up, Down', 'Hold to rise and descend'], ['Roll', 'Hold to roll. Next to the station these buttons slide the ship']]],
  ['Speed', [['Speed up, Slow down', 'Hold for more or less throttle, inside your level'], ['+ and −', 'Next or previous level: this changes your top speed'], ['Boost', 'Hold for 150% of the level. It never runs out'], ['Stop', 'Cut the engines and stop']]],
  ['Engines', [['Hover, Main', 'Hover near the ground, main engines for space'], ['Light', 'Light drive, up to 10 times the speed of light'], ['Faster', 'Faster light drive, up to 100 times'], ['Super', 'Super light drive, up to 1000 times']]],
  ['Autopilot', [['Fly there', 'Fly to the target'], ['Land', 'Land here'], ['Nose', 'Hold the nose along your path, against it, or at the target'], ['Orbit', 'Auto orbit: moving, or fixed above one place']]],
  ['Looking around', [['One finger', 'Drag to look around'], ['Two fingers', 'Spread to move closer or to zoom'], ['View', 'Outside, cockpit, nose'], ['Back', 'Menu']]],
];
function Controls({ g }: { g: Game }) {
  if (TOUCH) return <Sheet g={g} title="Controls" wide><p class="lead">Fly with both thumbs. A Bluetooth game controller or keyboard works too.</p><div class="columns">{THUMBS.map(([t, rows]) => <section><h3>{t}</h3><dl class="controls">{rows.map(([k, d]) => <><dt>{k}</dt><dd>{d}</dd></>)}</dl></section>)}</div></Sheet>;
  return <Sheet g={g} title="Controls" wide><p class="lead">Drag to look around. Scroll to move the camera, or to look closer from inside. A game controller works too.</p><div class="columns">{GROUPS.map(([t, rows]) => <section><h3>{t}</h3><dl class="controls">{rows.map(([k, d]) => <><dt>{k.map(a => <Key a={a} />)}</dt><dd>{d}</dd></>)}</dl></section>)}</div></Sheet>;
}

function SettingsScreen({ g }: { g: Game }) {
  const S = g.settings, [reload, setReload] = useState(false), set = <K extends keyof Settings>(k: K, v: Settings[K], again = false) => { S[k] = v; g.applySettings(); if (again) setReload(true); };
  const Check = ({ k, children, note, again }: { k: keyof Settings; children: ComponentChildren; note?: string; again?: boolean }) => <label class="check"><input type="checkbox" checked={S[k] as boolean} onChange={e => set(k, e.currentTarget.checked as never, again)} /><span>{children}{note && <small>{note}</small>}</span></label>;
  return <Sheet g={g} title="Settings">
    <label class="field">Picture quality<select value={S.quality} onChange={e => set('quality', e.currentTarget.value as Settings['quality'], true)}><option value="auto">Automatic</option><option value="low">{TOUCH ? 'Low, saves battery' : 'Low, for old computers'}</option><option value="medium">Medium</option><option value="high">High</option><option value="ultra">{TOUCH ? 'Ultra, for the fastest phones' : 'Ultra, for strong graphics cards'}</option></select></label>
    <label class="field">Sharpness: {Math.round(S.sharp * 100)}%<input type="range" min="0.5" max="2" step="0.05" value={S.sharp} onInput={e => set('sharp', +e.currentTarget.value)} /></label>
    <Check k="adapt" note="Draws fewer pixels by itself when the picture gets slow. Turn it off to always keep the sharpness you chose.">Keep the picture smooth</Check>
    <Check k="showFps">Show pictures per second</Check>
    <label class="field">Sound volume<input type="range" min="0" max="1" step="0.05" value={S.volume} onInput={e => set('volume', +e.currentTarget.value)} /></label>
    <label class="field">Field of view: {S.fov}°<input type="range" min="40" max="85" step="1" value={S.fov} onInput={e => set('fov', +e.currentTarget.value)} /></label>
    <Check k="music">Music</Check>
    <Check k="onlineEarth" again note="Loads photos of the ground near you from Esri and heights from Amazon, over the internet.">Satellite photos of Earth</Check>
    <Check k="tough" note="Hard landings, heat, and the inside of the Sun and gas planets can destroy the ship.">Realistic damage</Check>
    <Check k="invertPitch">Swap nose up and nose down</Check>
    <Check k="labels">Names of planets and moons</Check>
    <Check k="constellations">Constellations and star names</Check>
    {reload && <p class="notice">Quality and photo changes start after a restart. <button class="small" onClick={() => location.reload()}>Restart now</button></p>}
  </Sheet>;
}

function Credits({ g }: { g: Game }) {
  const L: [string, string][] = [
    ['Moon', 'Colour from the LROC Wide Angle Camera (NASA, GSFC, Arizona State University). Heights from the LOLA laser on the same spacecraft, with LROC stereo terrain at landing sites.'],
    ['Mars', 'Viking colour mosaic and MOLA heights (NASA, JPL, USGS), with CTX and HiRISE terrain at landing sites.'],
    ['Earth', 'Blue Marble and Black Marble (NASA Earth Observatory). Heights from Terrain Tiles on AWS. Photos near the ground: Esri World Imagery, Maxar, Earthstar Geographics and the GIS user community.'],
    ['Other worlds', 'Mercury (MESSENGER), Venus (Magellan), the moons of Jupiter and Saturn (Voyager, Galileo, Cassini), Pluto and Charon (New Horizons), Ceres and Vesta (Dawn), Phobos (Viking): NASA, JPL, ESA and USGS Astrogeology.'],
    ['Jupiter, Saturn, Venus clouds, Earth clouds', 'Solar System Scope, CC BY 4.0.'],
    ['Sky', 'Stars from the d3-celestial catalogue (Olaf Frohn, BSD). Milky Way from NASA Deep Star Maps 2020.'],
    ['Positions', 'Orbits from JPL, the Moon after Jean Meeus, spin from the IAU.'],
    ['Letters', 'B612, the typeface made for Airbus cockpits (SIL Open Font License).'],
  ];
  return <Sheet g={g} title="Credits"><p class="lead">The maps are real measurements. The ship, the station, the bases and the light drive are invented.</p><dl class="credits">{L.map(([a, b]) => <><dt>{a}</dt><dd>{b}</dd></>)}</dl><p class="hint">Written by Claude Opus 5.6.</p></Sheet>;
}

function Pause({ g }: { g: Game }) {
  return <div class="title pause"><header><h1>Paused</h1><p>{g.mission ? g.mission.title : g.ship.body.name}</p></header><nav><button class="main" autofocus onClick={() => g.go('flight')}>Continue</button><button onClick={() => g.go('map')}>Map</button><button onClick={() => g.go('controls')}>Controls</button><button onClick={() => g.go('settings')}>Settings</button><button onClick={() => g.restart()}>Start again</button><button onClick={() => g.toTitle()}>Main menu</button></nav></div>;
}
const End = ({ title, text, children }: { g: Game; title: string; text: string; children: ComponentChildren }) => <div class="title pause"><header><h1>{title}</h1><p>{text}</p></header><nav>{children}</nav></div>;
