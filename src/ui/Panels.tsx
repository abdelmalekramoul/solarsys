import { useState } from 'preact/hooks';
import { TOUCH } from '../core/device.ts';
import { clamp } from '../core/constants.ts';
import { distance, duration } from '../core/format.ts';
import { dateFromSeconds, formatDate, secondsFromDate } from '../core/time.ts';
import { BODIES } from '../astro/bodies.ts';
import { SOI } from '../astro/gravity.ts';
import { bodyTarget, siteTarget, type Target, type Tilt } from '../flight/autopilot.ts';
import { SITES } from '../flight/places.ts';
import { dayOrbit } from '../flight/ship.ts';
import { WARPS, type Game } from '../game/game.ts';
import { MOST } from '../game/telescope.ts';
import { EARTH } from '../world/places.ts';
import { Key } from './Hud.tsx';

/** After a slider, a list or a box has been used, the keys fly the ship again. */
const letGo = (e: Event) => (e.currentTarget as HTMLElement).blur();

const rateText = (g: Game) => { const r = g.warp < 0 ? -WARPS[-g.warp - 1] : WARPS[g.warp]; return `${r < 0 ? '−' : ''}${Math.abs(r).toLocaleString('en')}×`; };

/** The clock: slower, pause, faster, and a click on the date to choose another one. */
export function Clock({ g }: { g: Game }) {
  return <div class={`clock${g.frozen || g.warp ? ' changed' : ''}`}>
    <div>
      <button onClick={() => g.act('warpDown')} title="Slower, then backwards" aria-label="Slower time">−</button>
      <button class="hold" onClick={() => g.act('pauseTime')} aria-label={g.frozen ? 'Start time' : 'Stop time'} title={g.frozen ? 'Start time' : 'Stop time'}>{g.frozen ? <svg viewBox="0 0 12 12"><path d="M2 1 11 6 2 11Z" /></svg> : <svg viewBox="0 0 12 12"><path d="M2 1h3v10H2zM7 1h3v10H7z" /></svg>}</button>
      <b>{g.frozen ? 'Stopped' : rateText(g)}</b>
      <button onClick={() => g.act('warpUp')} title="Faster" aria-label="Faster time">+</button>
    </div>
    <button class="date" onClick={() => { g.panel = g.panel === 'time' ? null : 'time'; g.refresh(); }} title="Choose a date">{formatDate(g.ship.t)}</button>
    {g.settings.showFps && <small class="fps">{Math.round(g.fps)} per second, {g.world.renderer.domElement.width} × {g.world.renderer.domElement.height}</small>}
  </div>;
}

const STEPS: [string, number][] = [['1 hour', 3600], ['1 day', 86400], ['30 days', 86400 * 30], ['1 year', 86400 * 365.25]];
export function TimePanel({ g }: { g: Game }) {
  const s = g.ship, still = s.landed || !!s.keep, text = dateFromSeconds(s.t).toISOString().slice(0, 16);
  const speeds = (still ? [-10000, -100] : []).concat([1, 10, 100, 1000, 10000, 100000, 1000000]);
  return <aside class="panel time">
    <header><h2>Time</h2><Close g={g} /></header>
    <label class="line">Date and time, UTC<input type="datetime-local" min="1900-01-01T00:00" max="2099-12-31T23:59" value={text} onChange={e => { const d = new Date(e.currentTarget.value + 'Z'); if (!Number.isNaN(d.getTime())) g.setTime(secondsFromDate(d)); letGo(e); }} /></label>
    <div class="jumps">{STEPS.map(([n, d]) => <span><button class="small" onClick={() => g.setTime(s.t - d)} aria-label={`Back ${n}`}>−</button>{n}<button class="small" onClick={() => g.setTime(s.t + d)} aria-label={`Forward ${n}`}>+</button></span>)}</div>
    <h3>Speed of time</h3>
    <div class="chips">{speeds.map(r => { const i = r < 0 ? -WARPS.indexOf(-r) - 1 : WARPS.indexOf(r); return <button class={`small${!g.frozen && g.warp === i ? ' on' : ''}`} onClick={() => g.setWarp(i)}>{r < 0 ? '−' : ''}{Math.abs(r).toLocaleString('en')}×</button>; })}</div>
    <p class="hint">{still ? 'Time can run at any speed here, backwards too.' : 'Land or start an auto orbit to use every speed, backwards too.'}</p>
    <button onClick={() => g.setTime(secondsFromDate(new Date()))}>Back to now</button>
  </aside>;
}

const Close = ({ g }: { g: Game }) => <button class="small" onClick={() => { g.panel = null; g.refresh(); }}>Close</button>;

/** Auto orbit: over one fixed place, or moving around the world. */
export function OrbitPanel({ g }: { g: Game }) {
  const s = g.ship, T = g.target, [there, setThere] = useState(false), i = there && T ? T.body : s.ref, B = BODIES[i], S = g.settings;
  const lowest = (B.kind === 'star' ? B.radius * 0.06 : B.kind === 'gas' ? B.air!.top : s.cruiseFloor(B)) * 1.15, highest = Math.min(i ? SOI[i] * 0.5 : 3e11, B.radius * 60), span = Math.log(highest / lowest);
  const [fixed, setFixed] = useState(S.autoOrbit === 'fixed'), [k, setK] = useState(() => clamp(Math.log(Math.max(s.around.alt, lowest) / lowest) / span, 0, 1)), [tilt, setTilt] = useState<Tilt>('here');
  const height = lowest * Math.exp(span * k), r = B.radius + height, day = dayOrbit(i), [lat, lon] = i === s.ref ? g.below() : [0, 0];
  const go = () => { g.enterOrbit(i, fixed ? { fixed: true, lat, lon } : { fixed: false, height, tilt }); g.panel = null; g.refresh(); };
  return <aside class="panel orbit">
    <header><h2>Auto orbit</h2><Close g={g} /></header>
    {T && T.body !== s.ref && <div class="chips"><button class={`small${there ? '' : ' on'}`} onClick={() => setThere(false)}>{s.body.name}</button><button class={`small${there ? ' on' : ''}`} onClick={() => setThere(true)}>{BODIES[T.body].name}</button></div>}
    <fieldset class="kind">
      <label><input type="radio" name="kind" checked={!fixed} onChange={e => { setFixed(false); letGo(e); }} /><span>Moving<small>Circles {B.name}, like the space station</small></span></label>
      <label><input type="radio" name="kind" checked={fixed} onChange={e => { setFixed(true); letGo(e); }} /><span>Fixed<small>Stays above one place, like a geostationary satellite</small></span></label>
    </fieldset>
    {fixed ? <dl><dt>Height</dt><dd>{distance(day.radius - B.radius)}</dd><dt>One turn</dt><dd>{duration(86400 * 360 / Math.abs(B.spin[3]))}</dd></dl> : <>
      <label class="line">Height: {distance(height)}<input type="range" min="0" max="1" step="0.002" value={k} onInput={e => setK(+e.currentTarget.value)} onChange={letGo} /></label>
      <dl><dt>One turn</dt><dd>{duration(2 * Math.PI * Math.sqrt(r ** 3 / B.gm))}</dd><dt>Speed</dt><dd>{(Math.sqrt(B.gm / r) / 1000).toFixed(2)} km/s</dd></dl>
      <label class="line">Direction<select value={tilt} onChange={e => { setTilt(e.currentTarget.value as Tilt); letGo(e); }}><option value="here">The way I am heading</option><option value="equator">Around the equator</option><option value="poles">Over both poles</option></select></label></>}
    {fixed && <p class="hint">{day.natural ? `Over the equator, at the only height where one turn takes exactly as long as ${B.name} needs to spin once.` : `${B.name} turns too slowly for a natural fixed orbit, so the ship's engines hold it in place.`}</p>}
    <button class="main" onClick={go}>{s.keep && i === s.ref ? 'Change orbit' : 'Enter orbit'}</button>
    <label class="line">When the autopilot arrives at a world<select value={S.autoOrbit} onChange={e => { S.autoOrbit = e.currentTarget.value as typeof S.autoOrbit; g.applySettings(); letGo(e); }}><option value="moving">Start a moving orbit</option><option value="fixed">Start a fixed orbit</option><option value="off">Do nothing</option></select></label>
  </aside>;
}

const power = (n: number) => (n < 10 ? n.toFixed(1) : Math.round(n).toLocaleString('en'));
const light = (m: number) => { const s = m / 299792458; return s < 1.5 ? (s < 0.9 ? 'less than a second' : '1 second') : s < 90 ? `${Math.round(s)} seconds` : s < 5400 ? `${Math.round(s / 60)} minutes` : `${(s / 3600).toFixed(1)} hours`; };
/** Around the eyepiece: what you are looking at, and the three automatic helpers. */
export function ScopeView({ g }: { g: Game }) {
  const S = g.scope, T = S.target!, B = BODIES[T.body], away = S.far - (T.kind === 'body' ? B.radius : 0), behind = S.blocked(g.ship), wide = S.field * 57.29578;
  const pick = (v: string) => { const [k, id] = v.split(':'); const t: Target = k === 'body' ? bodyTarget(id) : k === 'site' ? siteTarget(SITES.find(x => x.id === id)!) : { kind: 'station', body: EARTH, name: 'Meridian Station' }; g.useScope(true, t); };
  const now = T.kind === 'body' ? `body:${B.id}` : T.kind === 'site' ? `site:${T.site.id}` : 'station:0', sites = SITES.filter(x => x.id !== 'eclipse');
  const Check = ({ k, children }: { k: 'tracking' | 'autoFocus' | 'autoPower'; children: string }) => <label class="tick"><input type="checkbox" checked={S[k]} onChange={e => { S[k] = e.currentTarget.checked; if (k === 'tracking' && S.tracking) S.point(T); letGo(e); g.refresh(); }} />{children}</label>;
  return <>
    <div class="eyepiece" />
    <aside class="panel scope">
      <header><h2>Telescope</h2><button class="small" onClick={() => g.useScope(false)}>Close <Key a="scope" /></button></header>
      <label class="line">Look at<select value={now} onChange={e => { pick(e.currentTarget.value); letGo(e); }}>
        <optgroup label="Worlds">{BODIES.map(b => <option value={`body:${b.id}`}>{b.parent && b.parent !== 'sun' ? '  ' : ''}{b.name}</option>)}</optgroup>
        <optgroup label="Places"><option value="station:0">Meridian Station</option>{sites.map(x => <option value={`site:${x.id}`}>{x.name}, {BODIES.find(b => b.id === x.body)!.name}</option>)}{T.kind === 'site' && !sites.includes(T.site) && <option value={`site:${T.site.id}`}>{T.name}</option>}</optgroup></select></label>
      <div class="ticks"><Check k="tracking">Auto tracking</Check><Check k="autoFocus">Auto focus</Check><Check k="autoPower">Auto zoom</Check></div>
      <label class="line">Magnified {power(S.power)} times<input type="range" min="0" max="1" step="0.001" value={Math.log(S.want) / Math.log(MOST)} onInput={e => { S.want = Math.exp(+e.currentTarget.value * Math.log(MOST)); S.autoPower = false; }} onChange={letGo} /></label>
      <label class="line">Focus: {S.focused ? 'sharp' : S.autoFocus ? 'searching' : 'blurred'}<input type="range" min="0" max="1" step="0.002" disabled={S.autoFocus} value={S.focus} onInput={e => { S.focus = +e.currentTarget.value; }} onChange={letGo} /></label>
      <dl><dt>Distance</dt><dd>{distance(Math.max(0, away))}</dd><dt>Light takes</dt><dd>{light(away)}</dd><dt>View is</dt><dd>{wide > 1 ? `${wide.toFixed(1)}° wide` : wide * 60 > 1 ? `${(wide * 60).toFixed(1)}′ wide` : `${(wide * 3600).toFixed(wide * 3600 < 0.1 ? 4 : 1)}″ wide`}</dd></dl>
      {behind && <p class="hint warn">{behind} is in the way from here.{S.widen > 1 ? ` This is the view from beside it.` : ''}</p>}
      <button onClick={() => { g.useScope(false); g.flyTo(T); }}>Fly there</button>
    </aside>
    <p class="scopehelp">{TOUCH ? 'Spread two fingers to zoom, drag to look around' : <>Scroll to zoom, drag to look around, <Key a="next" /> for the next target</>}</p>
  </>;
}
