import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Vector3 } from 'three';
import { G0 } from '../core/constants.ts';
import { distance } from '../core/format.ts';
import { BODIES, BODY_INDEX } from '../astro/bodies.ts';
import { LIGHT_YEAR, STARS, SUN_GM, starHex, starName, starSentence } from '../astro/stars.ts';
import { bodyTarget, isAt, siteTarget, starTarget, targetRadius, type Target } from '../flight/autopilot.ts';
import { SITES, type Site } from '../flight/places.ts';
import { EARTH } from '../world/places.ts';
import type { Game } from '../game/game.ts';
import { isOpen } from '../astro/inside.ts';
import { useGame } from './Hud.tsx';
import { StarMap } from './StarMap.tsx';
import { PlanetMap, spotName, underSun, type Spot } from './PlanetMap.tsx';

const css = (n: number) => `#${n.toString(16).padStart(6, '0')}`;
const kids = (id: string) => BODIES.filter(b => b.parent === id);
const v = new Vector3();

/** How many times more or less than the Sun. */
const times = (n: number) => (n < 0.01 ? n.toFixed(5) : n < 10 ? n.toFixed(2) : String(Math.round(n)));

type Way = 'ground' | 'air' | 'orbit' | 'half' | 'core';

/** The nearest stars, the Solar System from above, one planet with its moons, or a flat map of one world. Distances in space are squeezed so that everything fits. */
export function MapScreen({ g }: { g: Game }) {
  useGame(g, 4);
  const [center, setCenter] = useState('sun'), [pick, setPick] = useState<Target>(g.target ?? (g.ship.ref ? bodyTarget(g.ship.body.id) : starTarget(g.ship.sky.home)));
  // the star that is chosen, or null, and whether it is another one than the star we are at
  const star = pick.kind === 'body' && !pick.body ? pick.star ?? 0 : null, away = star !== null && !isAt(g.ship, pick, 0);
  const [stars, setStars] = useState(g.deep || !!star), [flat, setFlat] = useState(false), [spot, setSpot] = useState<Spot | null>(pick.kind === 'site' ? { lat: pick.site.lat, lon: pick.site.lon } : null), [way, setWay] = useState<Way>('ground');
  const ref = useRef<HTMLCanvasElement>(null), spots = useRef<{ x: number; y: number; r: number; i: number }[]>([]);
  const B = BODIES[pick.body], places = SITES.filter(s => s.body === B.id && s.id !== 'eclipse');
  useEffect(() => {
    let id = 0;
    const draw = () => {
      id = requestAnimationFrame(draw);
      const c = ref.current; if (!c) return;
      const dpr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      const x = c.getContext('2d')!, sky = g.ship.sky, ci = BODY_INDEX[center], list = kids(center), mid = ci ? sky.pos[ci] : sky.star(0, new Vector3()), R = Math.min(w, h) / 2 - 34;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h); x.translate(w / 2, h / 2);
      const far = Math.max(...list.map(b => v.subVectors(sky.pos[BODY_INDEX[b.id]], mid).length()), (ci ? BODIES[ci].radius : 0) * 8), pow = center === 'sun' ? 0.4 : 0.6, S = (d: number) => R * Math.pow(d / far, pow);
      spots.current = [];
      const dot = (i: number, px: number, py: number, r: number) => {
        const b = i ? BODIES[i] : { name: 'Sun', color: starHex(0) }, on = pick.body === i && !star; spots.current.push({ x: px + w / 2, y: py + h / 2, r, i });
        x.fillStyle = css(b.color); x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
        if (on) { x.strokeStyle = '#ff7a3c'; x.lineWidth = 2; x.beginPath(); x.arc(px, py, r + 5, 0, 7); x.stroke(); }
        x.fillStyle = on ? '#ff9a68' : 'rgba(236,234,228,.85)'; x.font = '12px B612, sans-serif'; x.textAlign = 'center'; x.fillText(b.name, px, py + r + 17);
      };
      x.lineWidth = 1;
      for (const b of list) {
        const i = BODY_INDEX[b.id], p = v.subVectors(sky.pos[i], mid);
        // orbit drawn from the real speed and place: enough of an ellipse for the eye
        x.strokeStyle = 'rgba(236,234,228,.14)'; x.beginPath(); x.arc(0, 0, S(p.length()), 0, 7); x.stroke();
      }
      dot(ci, 0, 0, center === 'sun' ? 9 : Math.max(11, Math.min(30, S(BODIES[ci].radius))));
      for (const b of list) { const i = BODY_INDEX[b.id], p = v.subVectors(sky.pos[i], mid), d = p.length(), l = Math.hypot(p.x, p.z) || 1, r = S(d); dot(i, (p.x / l) * r, (p.z / l) * r, 3 + Math.min(6, Math.log10(b.radius / 2e5) * 2.6 + 1)); }
      // the ship
      const p = v.copy(g.ship.pos).add(sky.pos[g.ship.ref]).sub(mid), d = p.length(), l = Math.hypot(p.x, p.z) || 1;
      if (d < far * 1.5) { const r = S(d), px = (p.x / l) * r, py = (p.z / l) * r; x.fillStyle = '#9dffc4'; x.beginPath(); x.moveTo(px, py - 9); x.lineTo(px + 6, py + 5); x.lineTo(px, py + 2); x.lineTo(px - 6, py + 5); x.fill(); x.font = '700 12px B612, sans-serif'; x.fillText('You', px, py - 16); }
    };
    draw();
    return () => cancelAnimationFrame(id);
  }, [center, pick, flat, stars]);
  const open = isOpen(B), planets = kids('sun'), i = pick.body;
  const take = (t: Target) => { if (t.body !== pick.body || !t.body || t.kind !== 'site') setSpot(null); if (t.kind === 'site') setSpot({ lat: t.site.lat, lon: t.site.lon }); setPick(t); };
  const choose = (n: number) => { const b = BODIES[n]; if (b.parent === 'sun' && kids(b.id).length && pick.body === n) setCenter(b.id); take(bodyTarget(b.id)); };
  const onSpot = (s: Spot, site?: Site) => { setSpot(s); setPick(site ? siteTarget(site) : i ? bodyTarget(B.id) : starTarget(g.ship.sky.home)); };
  // a function and not a component: a new component each time would replace the buttons under the mouse
  const row = (id: string, sub = false) => <button key={id} class={`row${i === BODY_INDEX[id] && !star ? ' on' : ''}${sub ? ' sub' : ''}`} onClick={() => { take(bodyTarget(id)); setCenter(sub ? BODIES[BODY_INDEX[id]].parent! : 'sun'); }}><i style={{ background: css(id === 'sun' ? starHex(0) : BODIES[BODY_INDEX[id]].color) }} />{bodyTarget(id).name}<small>{distance(Math.max(0, g.reach(bodyTarget(id)) - targetRadius(bodyTarget(id))))}</small></button>;
  const showStars = () => { setFlat(false); setStars(true); }, hideStars = (map: boolean, middle?: string) => { setStars(false); setFlat(map); if (middle) setCenter(middle); };
  // the nearest to the ship first; it only needs sorting when the list opens
  const order = useMemo(() => STARS.map((_, k) => ({ k, d: g.reach(starTarget(k)) })).sort((a, b) => a.d - b.d), [stars]), R = targetRadius(pick), S = star === null ? null : STARS[star];
  const pull = (S ? SUN_GM * S.M : B.gm) / R ** 2 / G0;
  const family = B.parent === 'sun' || !B.parent ? B.id : B.parent;
  // a chosen point becomes a target of its own, so that the autopilot can land there
  const goal = (): Target => (spot && pick.kind === 'body' && !open ? siteTarget({ id: 'spot', name: spotName(spot), body: B.id, lat: spot.lat, lon: spot.lon, note: '' }) : pick);
  const ways: [Way, string][] = open ? [['air', B.kind === 'star' ? 'Just above the surface' : 'Just above the clouds'], ['orbit', 'In orbit'], ['half', 'Halfway to the core'], ['core', 'In the core']] : [['ground', 'On the ground'], ['air', 'In the air, 3 km up'], ['orbit', 'In orbit']];
  const how = ways.some(w => w[0] === way) ? way : ways[0][0];
  const quick = () => { // without a chosen place: somewhere in the morning sunlight
    const [sLat, sLon] = underSun(g, i), p = spot ?? { lat: sLat * 0.5 + 8, lon: ((sLon - 50 + 540) % 360) - 180 };
    if (how === 'half' || how === 'core') g.quickGo(i, p.lat, p.lon, 'inside', how === 'core' ? 0.97 : 0.5, star ?? 0); else g.quickGo(i, p.lat, p.lon, how, undefined, star ?? 0);
  };
  const number = (k: 'lat' | 'lon', most: number) => <input type="number" step="any" min={-most} max={most} placeholder={k === 'lat' ? 'Latitude' : 'Longitude'} aria-label={k === 'lat' ? 'Latitude, north is positive' : 'Longitude, east is positive'} value={spot?.[k] ?? ''} onChange={e => { const n = parseFloat(e.currentTarget.value); if (Number.isFinite(n)) onSpot({ lat: 0, lon: 0, ...spot, [k]: Math.max(-most, Math.min(most, n)) }); }} />;
  return <div class="sheet map">
    <div class="worlds"><h1>Map</h1>{stars ? order.map(({ k, d }) => <button class={`row${star === k ? ' on' : ''}`} onClick={() => take(starTarget(k))}><i style={{ background: css(starHex(k)) }} />{STARS[k].name}<small>{d < 0.1 * LIGHT_YEAR ? distance(d) : `${(d / LIGHT_YEAR).toFixed(1)} ly`}</small></button>) : <>{row('sun')}{planets.map(b => <>{row(b.id)}{family === b.id && kids(b.id).map(k => row(k.id, true))}</>)}</>}</div>
    <div class="chart">
      <div class="tabs"><button class={`small${stars ? ' on' : ''}`} onClick={showStars}>Nearest stars</button><button class={`small${!stars && !flat && center === 'sun' ? ' on' : ''}`} onClick={() => hideStars(false, 'sun')}>Solar System</button>{family !== 'sun' && kids(family).length > 0 && <button class={`small${!stars && !flat && center === family ? ' on' : ''}`} onClick={() => hideStars(false, family)}>{BODIES[BODY_INDEX[family]].name} and moons</button>}{!away && <button class={`small${flat ? ' on' : ''}`} onClick={() => hideStars(true)}>Map of {i ? B.name : starName()}</button>}</div>
      {stars ? <StarMap g={g} star={star} onStar={k => take(starTarget(k))} /> : flat && !away ? <PlanetMap key={B.id} g={g} body={i} spot={spot} onSpot={onSpot} /> : <canvas key="space" ref={ref} onClick={e => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top, s = spots.current.map(q => ({ q, d: Math.hypot(q.x - mx, q.y - my) - q.r })).sort((a, b) => a.d - b.d)[0]; if (s && s.d < 24) choose(s.q.i); }} />}
      {stars && <p class="hint">These are real stars in their real places, up to 30 light-years from the Sun. Drag to turn, scroll to zoom, click a star to choose it.</p>}
      {!stars && flat && !away && <p class="hint">Click anywhere to choose a place. Scroll to zoom, drag to move. The dark part is in night now.</p>}
    </div>
    <div class="about">
      <h2>{pick.name}</h2>
      <p>{pick.kind === 'site' ? pick.site.note : S && star ? starSentence(S) : B.blurb}</p>
      <dl><dt>Distance</dt><dd>{distance(Math.max(0, g.reach(pick) - (pick.kind === 'body' ? R : 0)))}</dd>{S && star ? <><dt>From the Sun</dt><dd>{S.at.length().toFixed(2)} light-years</dd></> : null}<dt>Size across</dt><dd>{distance(R * 2)}</dd>{S && <><dt>Surface</dt><dd>{(Math.round(S.T / 10) * 10 - 273).toLocaleString('en')} °C</dd></>}{S && star ? <><dt>Size, Sun = 1</dt><dd>{times(S.R)}</dd><dt>Light, Sun = 1</dt><dd>{times(S.L)}</dd><dt>Mass, Sun = 1</dt><dd>{times(S.M)}</dd></> : null}{S && <><dt>Type</dt><dd>{S.kind}</dd></>}<dt>Gravity</dt><dd>{pull < 1000 ? pull.toFixed(2) : Math.round(pull).toLocaleString('en')} g</dd></dl>
      {pick.kind !== 'station' && <section class="quick"><h3>Quick go{spot ? ` to ${spotName(spot)}` : ''}</h3>
        <div class="line">{number('lat', 90)}{number('lon', 180)}</div>
        <select value={how} aria-label="Where to arrive" onChange={e => setWay(e.currentTarget.value as Way)}>{ways.map(([k, t]) => <option value={k}>{t}</option>)}</select>
        <button class="main" onClick={quick}>Go now</button></section>}
      <div class="go"><button onClick={() => { g.go('flight'); g.flyTo(goal()); }}>Fly there</button><button onClick={() => { g.setTarget(goal()); g.go('flight'); }}>Set as target</button>{!away && <button onClick={() => { g.go('flight'); g.useScope(true, goal()); }}>Telescope</button>}</div>
      {(places.length > 0 || i === EARTH) && <><h3>Places</h3><div class="places">{i === EARTH && <button class={`row${pick.kind === 'station' ? ' on' : ''}`} onClick={() => take({ kind: 'station', body: EARTH, name: 'Meridian Station' })}>Meridian Station</button>}{places.map(s => <button class={`row${pick.name === s.name ? ' on' : ''}`} onClick={() => take(siteTarget(s))}>{s.name}</button>)}</div></>}
      <button class="close" onClick={() => g.go('flight')}>Back to the ship</button>
    </div>
  </div>;
}
