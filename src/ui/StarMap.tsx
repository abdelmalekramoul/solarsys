import { useEffect, useRef } from 'preact/hooks';
import { Quaternion, Vector3 } from 'three';
import { clamp } from '../core/constants.ts';
import { STARS, starHex } from '../astro/stars.ts';
import type { Game } from '../game/game.ts';

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), v = new Vector3(), tip = new Quaternion(), turn = new Quaternion();
const css = (n: number) => `#${n.toString(16).padStart(6, '0')}`;
/** Names to write first: the stars that people know, then the bright and near ones. */
const KNOWN = STARS.map((s, k) => ({ k, rank: k ? s.V + 5 * Math.log10(s.at.length()) - (s.at.length() < 13 ? 5 : 0) : -99 })).sort((a, b) => a.rank - b.rank).map(x => x.k);

/** The stars around the Sun in three dimensions. Drag to turn, scroll to zoom, click to choose. `star` is the chosen one, or null. */
export function StarMap({ g, star, onStar }: { g: Game; star: number | null; onStar: (k: number) => void }) {
  const ref = useRef<HTMLCanvasElement>(null), view = useRef({ yaw: 0.5, pitch: 0.45, zoom: 1, moved: 0 }), spots = useRef<{ x: number; y: number }[]>([]);
  useEffect(() => {
    let id = 0;
    const draw = () => {
      id = requestAnimationFrame(draw);
      const c = ref.current; if (!c) return;
      const dpr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight, V = view.current;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      const x = c.getContext('2d')!, k = (Math.min(w, h) / 2 / 31) * V.zoom;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
      turn.setFromAxisAngle(Y, V.yaw).premultiply(tip.setFromAxisAngle(X, V.pitch));
      const at = (p: Vector3) => { v.copy(p).applyQuaternion(turn); const near = 1 / (1 - v.z / 140); return { x: w / 2 + v.x * k * near, y: h / 2 - v.y * k * near, z: v.z }; };
      const q = new Vector3();
      x.lineWidth = 1; x.textAlign = 'left'; x.textBaseline = 'middle';
      for (const ring of [10, 20, 30]) { // distances from the Sun, in the plane of the planets
        x.strokeStyle = 'rgba(236,234,228,.13)'; x.beginPath();
        for (let i = 0; i <= 72; i++) { const a = (i * Math.PI) / 36, p = at(q.set(Math.cos(a) * ring, 0, Math.sin(a) * ring)); if (i) x.lineTo(p.x, p.y); else x.moveTo(p.x, p.y); }
        x.stroke();
        const p = at(q.set(ring, 0, 0)); x.fillStyle = 'rgba(236,234,228,.4)'; x.font = '11px B612, sans-serif'; x.fillText(`${ring} light-years`, p.x + 4, p.y - 7);
      }
      const all = STARS.map((s, i) => ({ s, i, p: at(s.at) }));
      spots.current = all.map(o => o.p);
      for (const { s, i, p } of [...all].sort((a, b) => a.p.z - b.p.z)) { // the far ones first
        const near = 0.55 + 0.45 * clamp((p.z + 30) / 60, 0, 1), r = clamp(3.4 + Math.log10(s.L) * 0.85, 1.5, 6) * (0.8 + 0.4 * near) * Math.sqrt(Math.min(V.zoom, 3));
        x.globalAlpha = near; x.fillStyle = css(starHex(i)); x.beginPath(); x.arc(p.x, p.y, r, 0, 7); x.fill(); x.globalAlpha = 1;
        if (i === star) {
          const foot = at(q.set(s.at.x, 0, s.at.z));
          x.strokeStyle = 'rgba(255,122,60,.6)'; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(foot.x, foot.y); x.stroke();
          x.strokeStyle = '#ff7a3c'; x.lineWidth = 2; x.beginPath(); x.arc(p.x, p.y, r + 5, 0, 7); x.stroke(); x.lineWidth = 1;
        }
      }
      const taken: number[][] = [];
      const label = (t: string, px: number, py: number, ink: string, must: boolean) => { const b = [px + 7, py - 8, x.measureText(t).width + 4, 16]; if (!must && taken.some(o => b[0] < o[0] + o[2] && b[0] + b[2] > o[0] && b[1] < o[1] + o[3] && b[1] + b[3] > o[1])) return; taken.push(b); x.fillStyle = ink; x.fillText(t, px + 9, py); };
      const me = at(g.ship.place(q));
      x.fillStyle = '#9dffc4'; x.beginPath(); x.moveTo(me.x, me.y - 9); x.lineTo(me.x + 6, me.y + 5); x.lineTo(me.x, me.y + 2); x.lineTo(me.x - 6, me.y + 5); x.fill();
      x.font = '700 12px B612, sans-serif'; label('You', me.x, me.y - 14, '#9dffc4', true);
      x.font = '12px B612, sans-serif';
      if (star !== null) label(STARS[star].name, all[star].p.x, all[star].p.y, '#ff9a68', true);
      let names = 0;
      for (const i of KNOWN) { const p = all[i].p; if (names >= 24 * V.zoom ** 2) break; if (i !== star && p.x > 0 && p.x < w && p.y > 0 && p.y < h) { label(STARS[i].name, p.x, p.y, 'rgba(236,234,228,.72)', false); names++; } }
    };
    draw();
    return () => cancelAnimationFrame(id);
  }, [star]);
  return <canvas key="stars" class="flat" ref={ref}
    onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); view.current.moved = 0; }}
    onPointerMove={e => { if (!e.buttons) return; const V = view.current; V.moved += Math.abs(e.movementX) + Math.abs(e.movementY); V.yaw += e.movementX * 0.008; V.pitch = clamp(V.pitch + e.movementY * 0.006, -1.5, 1.5); }}
    onWheel={e => { e.preventDefault(); view.current.zoom = clamp(view.current.zoom * Math.pow(1.15, -Math.sign(e.deltaY)), 1, 12); }}
    onClick={e => {
      if (view.current.moved > 6) return;
      const r = e.currentTarget.getBoundingClientRect(), near = spots.current.map((p, i) => ({ i, d: Math.hypot(p.x - e.clientX + r.left, p.y - e.clientY + r.top) })).sort((a, b) => a.d - b.d)[0];
      if (near && near.d < 24) onStar(near.i);
    }} />;
}
