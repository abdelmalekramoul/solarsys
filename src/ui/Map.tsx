import { useEffect, useRef, useState } from 'preact/hooks';
import { Vector3 } from 'three';
import { distance } from '../core/format.ts';
import { BODIES, BODY_INDEX } from '../astro/bodies.ts';
import { bodyTarget, siteTarget, type Target } from '../flight/autopilot.ts';
import { SITES } from '../flight/places.ts';
import { EARTH } from '../world/places.ts';
import type { Game } from '../game/game.ts';
import { useGame } from './Hud.tsx';

const css = (n: number) => `#${n.toString(16).padStart(6, '0')}`;
const kids = (id: string) => BODIES.filter(b => b.parent === id);
const v = new Vector3();

/** The Solar System from above, or one planet with its moons. Distances are squeezed so that everything fits. */
export function MapScreen({ g }: { g: Game }) {
  useGame(g, 4);
  const root = g.ship.body.parent && g.ship.body.parent !== 'sun' ? g.ship.body.parent : g.ship.body.id;
  const [center, setCenter] = useState('sun'), [pick, setPick] = useState<Target>(g.target ?? bodyTarget(root === 'sun' ? 'earth' : root));
  const ref = useRef<HTMLCanvasElement>(null), spots = useRef<{ x: number; y: number; r: number; i: number }[]>([]);
  const B = BODIES[pick.body], places = SITES.filter(s => s.body === B.id && s.id !== 'eclipse');
  useEffect(() => {
    let id = 0;
    const draw = () => {
      id = requestAnimationFrame(draw);
      const c = ref.current; if (!c) return;
      const dpr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      const x = c.getContext('2d')!, sky = g.ship.sky, ci = BODY_INDEX[center], list = kids(center), R = Math.min(w, h) / 2 - 34;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h); x.translate(w / 2, h / 2);
      const far = Math.max(...list.map(b => v.subVectors(sky.pos[BODY_INDEX[b.id]], sky.pos[ci]).length()), BODIES[ci].radius * 8), pow = center === 'sun' ? 0.4 : 0.6, S = (d: number) => R * Math.pow(d / far, pow);
      spots.current = [];
      const dot = (i: number, px: number, py: number, r: number) => {
        const b = BODIES[i]; spots.current.push({ x: px + w / 2, y: py + h / 2, r, i });
        x.fillStyle = css(b.color); x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
        if (pick.body === i) { x.strokeStyle = '#ff7a3c'; x.lineWidth = 2; x.beginPath(); x.arc(px, py, r + 5, 0, 7); x.stroke(); }
        x.fillStyle = pick.body === i ? '#ff9a68' : 'rgba(236,234,228,.85)'; x.font = '12px B612, sans-serif'; x.textAlign = 'center'; x.fillText(b.name, px, py + r + 17);
      };
      x.lineWidth = 1;
      for (const b of list) {
        const i = BODY_INDEX[b.id], p = v.subVectors(sky.pos[i], sky.pos[ci]);
        // orbit drawn from the real speed and place: enough of an ellipse for the eye
        x.strokeStyle = 'rgba(236,234,228,.14)'; x.beginPath(); x.arc(0, 0, S(p.length()), 0, 7); x.stroke();
      }
      dot(ci, 0, 0, center === 'sun' ? 9 : Math.max(11, Math.min(30, S(BODIES[ci].radius))));
      for (const b of list) { const i = BODY_INDEX[b.id], p = v.subVectors(sky.pos[i], sky.pos[ci]), d = p.length(), l = Math.hypot(p.x, p.z) || 1, r = S(d); dot(i, (p.x / l) * r, (p.z / l) * r, 3 + Math.min(6, Math.log10(b.radius / 2e5) * 2.6 + 1)); }
      // the ship
      const p = v.copy(g.ship.pos).add(sky.pos[g.ship.ref]).sub(sky.pos[ci]), d = p.length(), l = Math.hypot(p.x, p.z) || 1;
      if (d < far * 1.5) { const r = S(d), px = (p.x / l) * r, py = (p.z / l) * r; x.fillStyle = '#9dffc4'; x.beginPath(); x.moveTo(px, py - 9); x.lineTo(px + 6, py + 5); x.lineTo(px, py + 2); x.lineTo(px - 6, py + 5); x.fill(); x.font = '700 12px B612, sans-serif'; x.fillText('You', px, py - 16); }
    };
    draw();
    return () => cancelAnimationFrame(id);
  }, [center, pick]);
  const planets = kids('sun'), choose = (i: number) => { const b = BODIES[i]; setPick(bodyTarget(b.id)); if (b.parent === 'sun' && kids(b.id).length && pick.body === i) setCenter(b.id); };
  const Row = ({ id, sub }: { id: string; sub?: boolean }) => <button class={`row${pick.body === BODY_INDEX[id] ? ' on' : ''}${sub ? ' sub' : ''}`} onClick={() => { setPick(bodyTarget(id)); setCenter(sub ? BODIES[BODY_INDEX[id]].parent! : 'sun'); }}><i style={{ background: css(BODIES[BODY_INDEX[id]].color) }} />{BODIES[BODY_INDEX[id]].name}<small>{distance(g.reach(bodyTarget(id)) - BODIES[BODY_INDEX[id]].radius)}</small></button>;
  const open = B.parent === 'sun' ? B.id : B.parent;
  return <div class="sheet map">
    <div class="worlds"><h1>Map</h1><Row id="sun" />{planets.map(b => <><Row id={b.id} />{open === b.id && kids(b.id).map(k => <Row id={k.id} sub />)}</>)}</div>
    <div class="chart"><canvas ref={ref} onClick={e => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top, s = spots.current.map(q => ({ q, d: Math.hypot(q.x - mx, q.y - my) - q.r })).sort((a, b) => a.d - b.d)[0]; if (s && s.d < 24) choose(s.q.i); }} />{center !== 'sun' && <button class="small back" onClick={() => setCenter('sun')}>Whole Solar System</button>}</div>
    <div class="about">
      <h2>{pick.name}</h2>
      <p>{pick.kind === 'site' ? pick.site.note : B.blurb}</p>
      <dl><dt>Distance</dt><dd>{distance(Math.max(0, g.reach(pick) - (pick.kind === 'body' ? B.radius : 0)))}</dd><dt>Size across</dt><dd>{distance(B.radius * 2)}</dd><dt>Gravity</dt><dd>{(B.gm / B.radius ** 2 / 9.80665).toFixed(2)} g</dd></dl>
      <div class="go"><button class="main" onClick={() => { g.go('flight'); g.flyTo(pick); }}>Fly there</button><button onClick={() => { g.setTarget(pick); g.go('flight'); }}>Set as target</button></div>
      {(places.length > 0 || pick.body === EARTH) && <><h3>Places</h3><div class="places">{pick.body === EARTH && <button class={`row${pick.kind === 'station' ? ' on' : ''}`} onClick={() => setPick({ kind: 'station', body: EARTH, name: 'Meridian Station' })}>Meridian Station</button>}{places.map(s => <button class={`row${pick.name === s.name ? ' on' : ''}`} onClick={() => setPick(siteTarget(s))}>{s.name}</button>)}</div></>}
      <button class="close" onClick={() => g.go('flight')}>Back to the ship</button>
    </div>
  </div>;
}
