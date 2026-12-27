import { useEffect, useRef, useState } from 'preact/hooks';
import { memo } from './memo.ts';
import { clamp } from '../core/constants.ts';
import { distance, duration } from '../core/format.ts';
import { dateFromSeconds, formatDate, secondsFromDate } from '../core/time.ts';
import { BODIES } from '../astro/bodies.ts';
import { SOI } from '../astro/gravity.ts';
import { SIGHTS } from '../astro/deep.ts';
import { STARS, SUN_RADIUS } from '../astro/stars.ts';
import { bodyTarget, isAt, siteTarget, starTarget, type Target, type Tilt } from '../flight/autopilot.ts';
import { SITES } from '../flight/places.ts';
import { dayOrbit } from '../flight/ship.ts';
import { WARPS, skyTarget, type Game } from '../game/game.ts';
import { EARTH } from '../world/places.ts';
import { Key } from './Hud.tsx';

/** After a slider, a list or a box has been used, the keys fly the ship again. */
const letGo = (e: Event) => (e.currentTarget as HTMLElement).blur();

const rateText = (g: Game) => { const r = g.warp < 0 ? -WARPS[-g.warp - 1] : WARPS[g.warp]; return `${r < 0 ? '−' : ''}${Math.abs(r).toLocaleString('en')}×`; };

/** A tap is one step. Holding the button runs through the speeds. */
function StepButton({ g, act, title, label, children }: { g: Game; act: 'warpUp' | 'warpDown'; title: string; label: string; children: string }) {
  const timer = useRef(0), ran = useRef(false), stop = () => { clearTimeout(timer.current); };
  useEffect(() => stop, []);
  const start = () => { ran.current = false; stop(); const next = () => { const was = g.warp; ran.current = true; g.act(act); if (g.warp !== was) timer.current = window.setTimeout(next, 110); }; timer.current = window.setTimeout(next, 450); };
  return <button onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onClick={() => { if (!ran.current) g.act(act); ran.current = false; }} title={title} aria-label={label}>{children}</button>;
}

/** The clock: slower, pause, faster, and a click on the date to choose another one. */
export function Clock({ g }: { g: Game }) {
  return <div class={`clock${g.frozen || g.warp ? ' changed' : ''}`}>
    <div>
      <StepButton g={g} act="warpDown" title="Slower, then backwards. Hold to run through the speeds" label="Slower time">−</StepButton>
      <button class="hold" onClick={() => g.act('pauseTime')} aria-label={g.frozen ? 'Start time' : 'Stop time'} title={g.frozen ? 'Start time' : 'Stop time'}>{g.frozen ? <svg viewBox="0 0 12 12"><path d="M2 1 11 6 2 11Z" /></svg> : <svg viewBox="0 0 12 12"><path d="M2 1h3v10H2zM7 1h3v10H7z" /></svg>}</button>
      <button class="rate" onClick={() => { g.panel = g.panel === 'time' ? null : 'time'; g.refresh(); }} title="All speeds"><b>{g.frozen ? 'Stopped' : rateText(g)}</b></button>
      <StepButton g={g} act="warpUp" title="Faster. Hold to run through the speeds" label="Faster time">+</StepButton>
    </div>
    <button class="date" onClick={() => { g.panel = g.panel === 'time' ? null : 'time'; g.refresh(); }} title="Choose a date">{formatDate(g.ship.t)}</button>
  </div>;
}

const STEPS: [string, number][] = [['1 hour', 3600], ['1 day', 86400], ['30 days', 86400 * 30], ['1 year', 86400 * 365.25]];
export function TimePanel({ g }: { g: Game }) {
  const s = g.ship, still = s.landed || !!s.keep, text = dateFromSeconds(s.t).toISOString().slice(0, 16);
  const speeds = still ? [...WARPS, -1, -10, -100, -1000, -10000, -100000] : WARPS;
  return <aside class="panel time">
    <header><h2>Time</h2><Close g={g} /></header>
    <h3>Speed of time</h3>
    <div class="chips">{speeds.map(r => { const i = r < 0 ? -WARPS.indexOf(-r) - 1 : WARPS.indexOf(r); return <button class={`small${!g.frozen && g.warp === i ? ' on' : ''}`} onClick={() => g.setWarp(i)}>{r < 0 ? '−' : ''}{Math.abs(r).toLocaleString('en')}×</button>; })}</div>
    <p class="hint">{still ? 'Everything runs faster together, like a timelapse. Here time can run at any speed, backwards too.' : 'Everything runs faster together, the ship and the autopilot too, like a timelapse. Up to 100× in flight. Land or start an auto orbit for more, and backwards.'}</p>
    <h3>Date</h3>
    <label class="line">Date and time, UTC<input type="datetime-local" min="1900-01-01T00:00" max="2099-12-31T23:59" value={text} onChange={e => { const d = new Date(e.currentTarget.value + 'Z'); if (!Number.isNaN(d.getTime())) g.setTime(secondsFromDate(d)); letGo(e); }} /></label>
    <div class="jumps">{STEPS.map(([n, d]) => <span><button class="small" onClick={() => g.setTime(s.t - d)} aria-label={`Back ${n}`}>−</button>{n}<button class="small" onClick={() => g.setTime(s.t + d)} aria-label={`Forward ${n}`}>+</button></span>)}</div>
    <button onClick={() => g.setTime(secondsFromDate(new Date()))}>Back to now</button>
  </aside>;
}

const Close = ({ g }: { g: Game }) => <button class="small" onClick={() => { g.panel = null; g.refresh(); }}>Close</button>;

/** Auto orbit: over one fixed place, or moving around the world. */
export function OrbitPanel({ g }: { g: Game }) {
  const s = g.ship, T = g.target?.kind === 'body' && !g.target.body && !isAt(g.ship, g.target, 0) ? null : g.target, [there, setThere] = useState(false), i = there && T ? T.body : s.ref, B = BODIES[i], S = g.settings;
  const lowest = (B.kind === 'star' ? B.radius * 0.06 : B.kind === 'gas' ? B.air!.top : s.orbitFloor(B)) * 1.15, highest = Math.min(i ? SOI[i] * 0.5 : 3e11, B.radius * 60), span = Math.log(highest / lowest);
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

const power = (n: number) => (n < 10 ? n.toFixed(1) : n < 1e6 ? Math.round(n).toLocaleString('en') : n < 1e9 ? `${(n / 1e6).toFixed(n < 1e7 ? 1 : 0)} million` : n < 1e12 ? `${(n / 1e9).toFixed(n < 1e10 ? 1 : 0)} billion` : `${(n / 1e12).toFixed(1)} trillion`);
const YEAR = 31557600;
const light = (m: number) => { const s = m / 299792458; return s < 1.5 ? (s < 0.9 ? 'less than a second' : '1 second') : s < 90 ? `${Math.round(s)} seconds` : s < 5400 ? `${Math.round(s / 60)} minutes` : s < 2 * 86400 ? `${(s / 3600).toFixed(1)} hours` : s < 0.8 * YEAR ? `${Math.round(s / 86400)} days` : s < 100 * YEAR ? `${(s / YEAR).toFixed(1)} years` : `${Math.round(s / YEAR).toLocaleString('en')} years`; };
/** An angle, the way astronomers write small ones. */
const angle = (deg: number) => { const s = deg * 3600; return deg > 1 ? `${deg.toFixed(1)}°` : deg * 60 > 1 ? `${(deg * 60).toFixed(1)}′` : s > 0.1 ? `${s.toFixed(1)}″` : s > 1e-4 ? `${(s * 1000).toFixed(s > 0.001 ? 1 : 2)} thousandths of 1″` : `${(s * 1e6).toFixed(s > 1e-6 ? 1 : 3)} millionths of 1″`; };
const suns = (n: number) => (n >= 1000 ? Math.round(n / 10 ** Math.floor(Math.log10(n) - 1)) * 10 ** Math.floor(Math.log10(n) - 1) : +n.toPrecision(2)).toLocaleString('en', { maximumSignificantDigits: 3 });

/** The long list of things to look at. It is only made again when the choice changes. */
const Choices = memo(({ now, deep, count }: { now: string; deep: boolean; count: number }) => {
  const sites = SITES.filter(x => x.id !== 'eclipse'), groups = [...new Set(SIGHTS.map(x => x.group))], known = now.startsWith('sky:') && SIGHTS.some((_, i) => now === `sky:${i}`);
  void count;
  return <>
    {!known && now.startsWith('sky:') && <option value={now}>{now.slice(4)}</option>}
    <optgroup label="Worlds">{BODIES.filter(b => b.id !== 'sun' || !deep).map(b => <option value={`body:${b.id}`}>{b.parent && b.parent !== 'sun' ? '  ' : ''}{b.name}</option>)}</optgroup>
    {groups.map(n => <optgroup label={n}>{SIGHTS.map((x, i) => x.group === n && <option value={`sky:${i}`}>{x.name}</option>)}</optgroup>)}
    <optgroup label="Nearest stars">{STARS.map((x, k) => k === 0 && !deep ? null : <option value={`star:${k}`}>{x.name}</option>)}</optgroup>
    <optgroup label="Places in the Solar System"><option value="station:0">Meridian Station</option>{sites.map(x => <option value={`site:${x.id}`}>{x.name}, {BODIES.find(b => b.id === x.body)!.name}</option>)}{now.startsWith('site:') && !sites.some(x => now === `site:${x.id}`) && <option value={now}>Chosen place</option>}</optgroup>
  </>;
}, (a, b) => a.now === b.now && a.deep === b.deep && a.count === b.count);

/** Around the eyepiece: what you are looking at, and everything that can be set. */
export function ScopeView({ g }: { g: Game }) {
  const S = g.scope, T = S.target!, B = BODIES[T.body], K = S.sight, away = S.far - (T.kind === 'body' ? B.radius : 0), behind = S.blocked(g.ship), wide = S.field * 57.29578, star = K?.shape === 'star';
  const pick = (v: string) => { const [k, id] = v.split(':'); const t: Target = k === 'body' ? bodyTarget(id) : k === 'sky' ? skyTarget(SIGHTS[+id]) : k === 'star' ? starTarget(+id) : k === 'site' ? siteTarget(SITES.find(x => x.id === id)!) : { kind: 'station', body: EARTH, name: 'Meridian Station' }; g.useScope(true, t); };
  const at = K ? SIGHTS.findIndex(x => x.id === K.id) : -1, now = K ? (K.star !== undefined ? `star:${K.star}` : at >= 0 ? `sky:${at}` : `sky:${K.name}`) : T.kind === 'body' ? (T.body || !g.ship.sky.home ? `body:${B.id}` : `star:${g.ship.sky.home}`) : T.kind === 'site' ? `site:${T.site.id}` : 'station:0';
  // functions and not components: a new component each time would replace what is under the mouse
  const check = (k: 'tracking' | 'autoFocus' | 'autoPower' | 'infrared', text: string) => <label class="tick"><input type="checkbox" checked={S[k]} onChange={e => { S[k] = e.currentTarget.checked; if (k === 'tracking' && S.tracking) S.close(); letGo(e); g.refresh(); }} />{text}</label>;
  const go = (text: string, f: () => void, title: string, on = false) => <button class={`small${on ? ' on' : ''}`} title={title} onClick={() => { f(); g.refresh(); }}>{text}</button>;
  const to = (id: string) => { g.world.stars.deep.prepare(); const s = SIGHTS.find(x => x.id === id); if (s) g.useScope(true, skyTarget(s)); };
  return <>
    <div class="eyepiece" />
    <aside class="panel scope">
      <header><h2>Telescope</h2><button class="small" onClick={() => g.useScope(false)}>Close <Key a="scope" /></button></header>
      <label class="line">Look at<select value={now} onChange={e => { pick(e.currentTarget.value); letGo(e); }}><Choices now={now} deep={!!g.ship.sky.home} count={SIGHTS.length} /></select></label>
      <div class="chips four">
        {go('Any star', () => g.randomStar(), 'One of the stars of the galaxy, chosen at random')}
        {go('Centre', () => to('Sagittarius A*'), 'The centre of the galaxy, with its black hole', K?.id === 'Sagittarius A*')}
        {go('Near edge', () => to('edge near'), 'One of the last stars of the galaxy on our side', K?.id === 'edge near')}
        {go('Far edge', () => to('edge far'), 'One of the last stars on the other side of the galaxy', K?.id === 'edge far')}
      </div>
      <label class="line">Magnified {power(S.power)} times<input type="range" min="0" max="1" step="0.001" value={Math.log(S.want) / Math.log(S.most)} onInput={e => { S.want = Math.exp(+e.currentTarget.value * Math.log(S.most)); S.autoPower = false; }} onChange={letGo} /></label>
      <div class="chips">{go('See it close', () => S.close(), 'The zoom that fits it', S.autoPower)}{go('Whole sky', () => S.wide(), 'Back to the wide view')}</div>
      <div class="ticks two">{check('tracking', 'Auto tracking')}{check('autoPower', 'Auto zoom')}{check('autoFocus', 'Auto focus')}{check('infrared', 'Infrared')}</div>
      {!S.autoFocus && <label class="line">Focus: {S.focused ? 'sharp' : 'blurred'}<input type="range" min="0" max="1" step="0.002" value={S.focus} onInput={e => { S.focus = +e.currentTarget.value; }} onChange={letGo} /></label>}
      <h3 class="found">{T.name}</h3>
      {K && <p class="hint">{K.note}{S.infrared && !behind ? ' Seen in infrared, through the dust.' : ''}</p>}
      <dl><dt>Distance</dt><dd>{distance(Math.max(0, away))}</dd><dt>Its light left</dt><dd>{light(away)} ago</dd>
        {K && <><dt>Size across</dt><dd>{distance(K.radius * 2)}</dd></>}
        {star && <><dt>Size, Sun = 1</dt><dd>{suns(K!.radius / SUN_RADIUS)}</dd><dt>Surface</dt><dd>{(Math.round((K!.T - 273) / 50) * 50).toLocaleString('en')} °C</dd><dt>Light, Sun = 1</dt><dd>{suns(K!.L)}</dd></>}
        <dt>Width of view</dt><dd>{angle(wide)}</dd></dl>
      {behind && <p class="hint warn">{behind} is in the way from here.{S.widen > 1 || S.gaze?.only ? ` This is the view from beside it.` : ''}</p>}
      {(!K || K.star !== undefined) && <button onClick={() => { g.useScope(false); g.flyTo(T); }}>Fly there</button>}
    </aside>
    <p class="scopehelp">Scroll to zoom to the mouse, drag or use the arrows to look around, click a star to follow it. <Key a="next" /> next, <Key a="infrared" /> infrared</p>
  </>;
}
