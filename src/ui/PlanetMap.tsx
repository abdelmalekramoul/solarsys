import { useEffect, useRef } from 'preact/hooks';
import { Quaternion, Vector3 } from 'three';
import { DEG, clamp } from '../core/constants.ts';
import { latLon } from '../core/format.ts';
import { BODIES } from '../astro/bodies.ts';
import { latLonFromDir } from '../astro/ephemeris.ts';
import { SITES, type Site } from '../flight/places.ts';
import type { Game } from '../game/game.ts';
import { ASSETS } from '../render/textures.ts';

export interface Spot { lat: number; lon: number }

const pictures = new Map<string, Promise<ImageBitmap | null>>();
/** The map of a world, made smaller so that many of them fit in memory. */
function picture(map: string): Promise<ImageBitmap | null> {
  let p = pictures.get(map);
  if (!p) {
    p = fetch(`${ASSETS}maps/${map}.webp`).then(r => r.blob()).then(b => createImageBitmap(b, { resizeWidth: 4096, resizeHeight: 2048, resizeQuality: 'medium' })).catch(() => null);
    pictures.set(map, p);
    if (pictures.size > 5) { const old = [...pictures.keys()][0]; void pictures.get(old)!.then(b => b?.close()); pictures.delete(old); }
  }
  return p;
}

const v = new Vector3(), q = new Quaternion();
/** Where the Sun is overhead right now. */
export function underSun(g: Game, i: number): [number, number] {
  const sky = g.ship.sky;
  if (!i) return [0, g.ship.ref ? 0 : g.below()[1]]; // the Sun itself has no night
  return latLonFromDir(v.copy(sky.pos[i]).negate().applyQuaternion(q.copy(sky.rot[i]).invert()));
}

/** A flat map of one world. Drag to move, scroll to zoom, click to choose a place. */
export function PlanetMap({ g, body, spot, onSpot }: { g: Game; body: number; spot: Spot | null; onSpot: (s: Spot, site?: Site) => void }) {
  const ref = useRef<HTMLCanvasElement>(null), view = useRef({ lon: 0, lat: 0, zoom: 1 }), hold = useRef<{ x: number; y: number; moved: boolean } | null>(null), fingers = useRef(new Map<number, { x: number; y: number }>()), now = useRef(spot);
  now.current = spot;
  const B = BODIES[body], sites = SITES.filter(s => s.body === B.id && s.id !== 'eclipse');
  const scale = (c: HTMLCanvasElement) => Math.min(c.clientWidth / 360, c.clientHeight / 180) * view.current.zoom;
  const tidy = (c: HTMLCanvasElement) => { const V = view.current, s = scale(c), room = Math.max(0, 90 - c.clientHeight / 2 / s); V.lat = clamp(V.lat, -room, room); V.lon = ((V.lon + 540) % 360) - 180; if (V.zoom <= 1.001) V.lon = 0; };
  useEffect(() => {
    let id = 0, image: ImageBitmap | null = null, gone = false;
    view.current = { lon: 0, lat: 0, zoom: 1 };
    if (B.map) void picture(B.map).then(i => { if (!gone) image = i; });
    const css = (k: number) => `rgb(${[16, 8, 0].map(n => Math.min(255, Math.round(((B.color >> n) & 255) * k))).join(',')})`;
    const draw = () => {
      id = requestAnimationFrame(draw);
      const c = ref.current; if (!c) return;
      const dpr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      const x = c.getContext('2d')!, V = view.current, s = scale(c), left = w / 2 - (V.lon + 180) * s, top = h / 2 - (90 - V.lat) * s, W = 360 * s, H = 180 * s;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
      x.save();
      if (V.zoom <= 1.001) { x.beginPath(); x.rect(left, top, W, H); x.clip(); }
      for (let k = -1; k <= 1; k++) {
        const o = left + k * W;
        if (o > w || o + W < 0) continue;
        if (image) x.drawImage(image, o, top, W, H);
        else { const t = x.createLinearGradient(0, top, 0, top + H); for (let n = 0; n <= 12; n++) t.addColorStop(n / 12, css(0.62 + (B.kind === 'gas' ? 0.16 : 0.07) * Math.sin(n * 2.3) + 0.12 * Math.sin((n / 12) * Math.PI))); x.fillStyle = t; x.fillRect(o, top, W + 1, H); }
      }
      // night, as it is right now
      if (B.kind !== 'star') {
        const [sLat, sLon] = underSun(g, body), t = Math.tan((Math.abs(sLat) < 0.05 ? 0.05 : sLat) * DEG);
        x.fillStyle = 'rgba(0,4,16,.5)';
        for (let k = -1; k <= 1; k++) { const o = left + k * W; if (o > w || o + W < 0) continue; x.beginPath(); x.moveTo(o, sLat > 0 ? top + H : top); for (let l = 0; l <= 360; l += 4) x.lineTo(o + l * s, top + (90 - Math.atan(-Math.cos((l - 180 - sLon) * DEG) / t) / DEG) * s); x.lineTo(o + W, sLat > 0 ? top + H : top); x.fill(); }
      }
      const at = (lat: number, lon: number): [number, number] => [w / 2 + ((((lon - V.lon + 540) % 360) + 360) % 360 - 180) * s, top + (90 - lat) * s];
      x.strokeStyle = 'rgba(255,255,255,.13)'; x.lineWidth = 1; x.beginPath();
      for (let l = -180; l < 180; l += 30) { const [px] = at(0, l); x.moveTo(px, top); x.lineTo(px, top + H); }
      for (let l = -60; l <= 60; l += 30) { const [, py] = at(l, 0); x.moveTo(0, py); x.lineTo(w, py); }
      x.stroke();
      x.font = '12px B612, sans-serif'; x.textBaseline = 'middle'; x.shadowColor = 'rgba(0,0,0,.9)'; x.shadowBlur = 4;
      const taken: [number, number, number][] = [];
      for (const p of sites) {
        const [px, py] = at(p.lat, p.lon), tw = x.measureText(p.name).width, right = px + tw + 14 < w;
        x.fillStyle = '#fff'; x.beginPath(); x.arc(px, py, 3.5, 0, 7); x.fill();
        if (taken.some(([a, b, n]) => Math.abs(b - py) < 14 && px < a + n && a < px + tw + 10)) continue;
        taken.push([px, py, tw + 14]);
        x.textAlign = right ? 'left' : 'right'; x.fillText(p.name, px + (right ? 8 : -8), py);
      }
      if (g.ship.ref === body && g.ship.pos.length() < B.radius * 30) {
        const [px, py] = at(...g.below());
        x.fillStyle = '#9dffc4'; x.beginPath(); x.moveTo(px, py - 9); x.lineTo(px + 6, py + 6); x.lineTo(px, py + 2); x.lineTo(px - 6, py + 6); x.fill(); x.font = '700 12px B612, sans-serif'; x.textAlign = 'center'; x.fillText('You', px, py - 17);
      }
      const S = now.current;
      if (S) { const [px, py] = at(S.lat, S.lon); x.strokeStyle = '#ff7a3c'; x.lineWidth = 2; x.beginPath(); x.arc(px, py, 9, 0, 7); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { x.moveTo(px + a * 5, py + b * 5); x.lineTo(px + a * 15, py + b * 15); } x.stroke(); }
      x.restore();
    };
    draw();
    return () => { gone = true; cancelAnimationFrame(id); };
  }, [body]);
  const where = (e: { clientX: number; clientY: number }): Spot => { const c = ref.current!, r = c.getBoundingClientRect(), s = scale(c), V = view.current; return { lat: V.lat + (r.height / 2 - (e.clientY - r.top)) / s, lon: ((V.lon + (e.clientX - r.left - r.width / 2) / s + 540) % 360) - 180 }; };
  const zoom = (k: number, clientX: number, clientY: number) => { const V = view.current, p = { clientX, clientY }, a = where(p); V.zoom = clamp(V.zoom * k, 1, 60); const b = where(p); V.lon += a.lon - b.lon; V.lat += a.lat - b.lat; tidy(ref.current!); };
  return <canvas ref={ref} class="flat" aria-label={`Map of ${B.name}`}
    onPointerDown={e => { fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (fingers.current.size > 1) { hold.current = { x: 0, y: 0, moved: true }; } else hold.current = { x: e.clientX, y: e.clientY, moved: false }; (e.currentTarget as Element).setPointerCapture(e.pointerId); }}
    onPointerMove={e => {
      const F = fingers.current, f = F.get(e.pointerId), other = [...F.entries()].find(([id]) => id !== e.pointerId)?.[1];
      if (f && other) { // two fingers: zoom around the point between them
        const was = Math.hypot(f.x - other.x, f.y - other.y), is = Math.hypot(e.clientX - other.x, e.clientY - other.y);
        zoom(is / Math.max(was, 1), (e.clientX + other.x) / 2, (e.clientY + other.y) / 2);
        f.x = e.clientX; f.y = e.clientY;
        return;
      }
      const h = hold.current; if (!h) return; const dx = e.clientX - h.x, dy = e.clientY - h.y; if (!h.moved && Math.hypot(dx, dy) < 5) return; h.moved = true; h.x = e.clientX; h.y = e.clientY; const c = ref.current!, s = scale(c); view.current.lon -= dx / s; view.current.lat += dy / s; tidy(c); }}
    onPointerUp={e => {
      const h = hold.current; fingers.current.delete(e.pointerId);
      if (fingers.current.size) { const [r] = fingers.current.values(); hold.current = { ...r, moved: true }; return; }
      hold.current = null;
      if (!h || h.moved) return;
      const p = where(e), s = scale(ref.current!);
      if (Math.abs(p.lat) > 90) return;
      const near = sites.map(x => ({ x, d: Math.hypot(x.lat - p.lat, x.lon - p.lon) * s })).sort((a, b) => a.d - b.d)[0];
      if (near && near.d < 12) onSpot({ lat: near.x.lat, lon: near.x.lon }, near.x); else onSpot({ lat: +p.lat.toFixed(4), lon: +p.lon.toFixed(4) });
    }}
    onPointerCancel={e => { fingers.current.delete(e.pointerId); hold.current = null; }}
    onWheel={e => { e.preventDefault(); zoom(Math.pow(0.84, Math.sign(e.deltaY)), e.clientX, e.clientY); }} />;
}
export const spotName = (s: Spot) => latLon(s.lat, s.lon);
