import type { ComponentChildren } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { C, DEG, clamp } from '../core/constants.ts';
import { distance, duration, latLon, speed } from '../core/format.ts';
import { orbitFrom } from '../astro/orbit.ts';
import { latLonFromDir } from '../astro/ephemeris.ts';
import { starName } from '../astro/stars.ts';
import { targetRadius } from '../flight/autopilot.ts';
import { ENGINES, HOLD_NAME, LEVELS, MODE_NAME, MODE_SHORT, type Game } from '../game/game.ts';
import { label, type Action } from '../game/input.ts';
import { isOpen } from '../astro/inside.ts';
import { EDGE, type Mode } from '../flight/ship.ts';
import { Clock, OrbitPanel, ScopeView, TimePanel } from './Panels.tsx';
import { Vector3 } from 'three';

/** Redraws a component when the game says so, and `hz` times a second. */
export function useGame(g: Game, hz = 0) {
  const [, set] = useState(0);
  useEffect(() => {
    const f = () => set(n => n + 1), off = g.subscribe(f), id = hz ? setInterval(f, 1000 / hz) : 0;
    return () => { off(); clearInterval(id); };
  }, [g, hz]);
}
export const Key = ({ a }: { a: Action | string }) => <kbd>{a.length === 1 || a === 'Esc' ? a : label(a as Action)}</kbd>;

const heat = (k: number) => (k < 1e6 ? `${Math.round(k - 273).toLocaleString('en')} °C` : `${(k / 1e6).toFixed(1)} million °C`);
const pressing = (b: number) => (b < 1000 ? `${b < 10 ? b.toFixed(1) : Math.round(b)} bar` : b < 1e6 ? `${Math.round(b).toLocaleString('en')} bar` : b < 1e9 ? `${(b / 1e6).toFixed(1)} million bar` : `${(b / 1e9).toFixed(0)} billion bar`);
const limitText = (m: Mode, v: number) => (m === 'main' ? `${v} m/s²` : speed(v));
const p = new Vector3();

export function Hud({ g }: { g: Game }) {
  useGame(g, 10);
  const s = g.ship, A = s.around, M = g.mission, T = g.target;
  if (g.loading < 1) return <div class="loading"><p>{g.mission ? g.mission.title : 'Preparing your flight'}</p><div class="bar"><i style={{ width: `${g.loading * 100}%` }} /></div><small>{g.mission ? g.mission.place : 'Building the ground from survey data'}</small></div>;
  if (s.crashed || !g.hudOn) return null;
  const orbital = s.mode === 'main' && A.alt > (s.body.air ? s.body.air.top : 30000), cruise = s.light;
  const v = cruise ? s.cruiseSpeed : s.mate ? g.closing() : orbital ? s.vel.length() : A.vSurf, unit = cruise ? (v > C ? 'faster than light' : MODE_NAME[s.mode].toLowerCase()) : s.mate ? 'relative to the station' : orbital ? `around ${s.body.name}` : !isOpen(s.body) ? 'over the ground' : A.depth ? 'through the gas' : s.body.kind === 'star' ? 'over the surface' : 'over the clouds';
  const D = A.depth, scope = g.view === 'scope';
  const o = orbital && !D && s.body.kind !== 'star' ? orbitFrom(s.pos, s.vel, s.body.gm, p.set(0, 1, 0).applyQuaternion(s.sky.rot[s.ref])) : null;
  const height = s.groundKnown && A.agl < 20000 ? Math.max(0, A.agl - 3.03) : A.alt, fresh = g.messages.filter(m => g.now - m.at < 5.5), [lat, lon] = latLonFromDir(s.toBody(s.pos, p));
  const top = LEVELS[s.mode].length, lv = s.level[s.mode], th = clamp(s.throttle, 0, 1), step = M?.steps[g.step];
  const far = T ? g.reach(T) - (T.kind === 'body' ? targetRadius(T) : 0) : 0, eta = T && v > 1 ? far / v : Infinity;
  if (scope) return <div class="hud scoped"><ScopeView g={g} /><Clock g={g} />{g.panel === 'time' && <TimePanel g={g} />}<div class="says" aria-live="polite">{fresh.map(m => <p class={m.kind} key={m.at + m.text}>{m.text}</p>)}</div></div>;
  const inside = g.view === 'cockpit', pitch = Math.asin(clamp(s.forward.dot(A.up), -1, 1)) / DEG;
  return <div class={`hud${inside ? ' inside' : ''}`}>
    <section class={`where${D ? ' deep' : ''}`}>
      {M && step ? <><h2>{M.title}</h2><p class="goal">{step.text}</p>{step.hint && <p class="hint">{step.hint}</p>}{step.keys && <p class="keys">{step.keys.map(k => <Key a={k} />)}</p>}<div class="steps">{M.steps.map((_, i) => <i class={i < g.step ? 'done' : i === g.step ? 'now' : ''} />)}</div></>
        : <><h2>{s.body.name}</h2><p class="hint">{D ? '' : s.body.kind !== 'star' && (s.keep?.fixed || A.alt < s.body.radius * 3) ? latLon(lat, lon) : 'Open space'}</p>{D && <><p class="goal">{D.layer}</p><p class="hint">{heat(D.kelvin)} outside, {pressing(D.bar)}</p><p class="hint">{distance(A.inside * s.body.radius)} to the centre</p></>}</>}
    </section>
    {T && !(s.keep && T.kind === 'orbit') && <section class="target"><h2>{T.name}</h2><p>{distance(Math.max(0, far))}{Number.isFinite(eta) && eta < 3e7 && !s.landed ? <span> · {duration(eta)}</span> : null}</p><button class="small" onClick={() => g.act('autopilot')}>{g.pilot.on ? 'Take control' : 'Fly there'} <Key a="autopilot" /></button></section>}
    <div class="says" aria-live="polite">{fresh.map(m => <p class={m.kind} key={m.at + m.text}>{m.text}</p>)}</div>
    {!inside && <section class="speed">
      <b>{speed(v)}</b><small>{unit}</small>
      <div class="gauge" title="Throttle"><i class={s.fx.boost ? 'boost' : ''} style={{ width: `${(s.fx.boost ? 1 : th) * 100}%` }} /></div>
      <small>{s.fx.boost ? 'Boost 150%' : `Throttle ${Math.round(th * 100)}%`}{!cruise && !s.landed && A.alt < 400e3 && s.body.kind !== 'star' ? `, nose ${Math.abs(Math.round(pitch))}° ${pitch < -0.5 ? 'down' : 'up'}` : ''}</small>
    </section>}
    {!inside && <section class="height">
      <b>{distance(D ? -height : height)}</b><small>{s.landed ? 'on the ground' : s.groundKnown && A.agl < 20000 ? 'above the ground' : D ? (s.body.kind === 'gas' ? 'below the clouds' : 'below the surface') : s.body.kind === 'star' && A.alt > s.body.radius ? `from ${starName()}` : 'above ' + (s.body.kind === 'star' ? starName() : s.body.name)}</small>
      {!cruise && !s.landed && <small class={A.climb < -25 && A.agl < 2500 ? 'bad' : ''}>{A.climb >= 0 ? 'Climbing' : 'Falling'} {speed(Math.abs(A.climb))}</small>}
      {o && <small>{o.escaping ? 'Leaving for good' : `Path: ${o.rp < s.body.radius ? 'meets the ground' : distance(o.rp - s.body.radius)} to ${distance(o.ra - s.body.radius)}`}</small>}
      {!D && (s.skin > 700 || s.heat > 5e4) && <small class={s.skin > 1700 ? 'bad' : 'warn'}>Hull {Math.round(s.skin - 273)} °C</small>}
      {s.gForce > 3 && <small class={s.gForce > 7 ? 'bad' : 'warn'}>{s.gForce.toFixed(1)} g</small>}
      {s.hullHealth < 99.5 && <small class={s.hullHealth < 40 ? 'bad' : 'warn'}>Hull {Math.round(s.hullHealth)}%</small>}
    </section>}
    <section class="modes">
      <div class="level"><button onClick={() => g.act('levelDown')} aria-label="Lower level">−</button><span>Level <b>{lv}</b> of {top}<small>up to {limitText(s.mode, LEVELS[s.mode][lv - 1])}</small></span><button onClick={() => g.act('levelUp')} aria-label="Higher level">+</button></div>
      <div class="pick">
        {ENGINES.map((m, i) => <button class={s.mode === m ? 'on' : ''} title={MODE_NAME[m]} onClick={() => g.engine(m)}>{MODE_SHORT[m]}<Key a={String(i + 1)} /></button>)}
      </div>
      <p>{[s.keep ? `Auto orbit, ${s.keep.fixed ? 'fixed above one place' : 'moving'}` : '', g.pilot.on ? `Autopilot: ${g.pilotText.toLowerCase()}` : s.hold !== 'steady' && s.mode === 'main' ? `Nose ${HOLD_NAME[s.hold].toLowerCase()}` : '', cruise && s.limitedBy ? (s.limitedBy === EDGE ? `at ${EDGE}` : `slowed down near ${s.limitedBy}`) : '', s.gearDown ? 'wheels down' : ''].filter(Boolean).join(' · ')}</p>
    </section>
    <Clock g={g} />
    {g.panel === 'time' && <TimePanel g={g} />}{g.panel === 'orbit' && <OrbitPanel g={g} />}
    <nav class="corner"><IconButton onClick={() => g.act('map')} k="map">Map</IconButton><IconButton onClick={() => g.act('scope')} k="scope">Telescope</IconButton><IconButton onClick={() => g.act('orbit')} k="orbit">Orbit</IconButton><IconButton onClick={() => g.act('view')} k="view">View</IconButton><IconButton onClick={() => g.act('menu')} k="Esc">Menu</IconButton></nav>
    <Touch g={g} />
  </div>;
}
const IconButton = ({ onClick, k, children }: { onClick: () => void; k: string; children: ComponentChildren }) => <button class="small" onClick={onClick}>{children} <Key a={k} /></button>;

/** Thumb controls for phones and tablets. */
function Touch({ g }: { g: Game }) {
  if (!matchMedia('(pointer: coarse)').matches) return null;
  const T = g.input.touch, hold = (on: () => void, off: () => void) => ({ onPointerDown: (e: PointerEvent) => { (e.currentTarget as Element).setPointerCapture(e.pointerId); g.sound.start(); on(); }, onPointerUp: off, onPointerCancel: off });
  const stick = (e: PointerEvent) => { const r = (e.currentTarget as Element).getBoundingClientRect(); T.yaw = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1); T.pitch = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1); };
  return <div class="touch">
    <div class="stick" onPointerDown={e => { (e.currentTarget as Element).setPointerCapture(e.pointerId); stick(e); }} onPointerMove={e => { if (e.pressure > 0 || e.buttons) stick(e); }} onPointerUp={() => { T.yaw = T.pitch = 0; }} onPointerCancel={() => { T.yaw = T.pitch = 0; }}><i /></div>
    <div class="pads"><button {...hold(() => { T.up = 1; }, () => { T.up = 0; })}>Up</button><button {...hold(() => { T.faster = 1; }, () => { T.faster = 0; })}>Faster</button><button {...hold(() => { T.up = -1; }, () => { T.up = 0; })}>Down</button><button {...hold(() => { T.faster = -1; }, () => { T.faster = 0; })}>Slower</button><button onClick={() => g.act('cut')}>Stop</button><button onClick={() => g.act('land')}>Land</button></div>
  </div>;
}
