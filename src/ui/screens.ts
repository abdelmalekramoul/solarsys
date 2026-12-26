import { Vector3 } from 'three';
import { DEG, clamp } from '../core/constants.ts';
import { distance, duration, speed } from '../core/format.ts';
import { orbitFrom } from '../astro/orbit.ts';
import { EDGE } from '../flight/ship.ts';
import { HOLD_NAME, MODE_NAME, type Game } from '../game/game.ts';
import { INK } from './symbols.ts';

let last = 0;
const up = new Vector3(), nose = new Vector3(), right = new Vector3();

/** The three screens on the dashboard, redrawn about twelve times a second. */
export function drawScreens(g: Game) {
  if (g.now - last < 0.08 && g.now >= last) return;
  last = g.now;
  const x = g.model.cockpit.ink, s = g.ship, A = s.around, H = 384;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = '#020605'; x.fillRect(0, 0, 1536, H);
  const text = (t: string, px: number, py: number, size: number, color = INK.hud, align: CanvasTextAlign = 'left', bold = false) => { x.font = `${bold ? 700 : 400} ${size}px "B612 Mono", monospace`; x.fillStyle = color; x.textAlign = align; x.textBaseline = 'alphabetic'; x.fillText(t, px, py); };
  for (let i = 0; i < 3; i++) { x.strokeStyle = '#17382a'; x.lineWidth = 3; x.strokeRect(i * 512 + 10, 10, 492, H - 20); }

  // left: numbers
  const row = (n: number, k: string, v: string, c = INK.hud) => { text(k, 34, 62 + n * 56, 24, '#5d8f76'); text(v, 478, 62 + n * 56, 34, c, 'right', true); };
  row(0, 'SPEED', speed(s.light ? s.cruiseSpeed : s.mate ? g.closing() : A.alt > 1e5 && s.mode === 'main' ? s.vel.length() : A.vSurf));
  row(1, 'HEIGHT', distance(Math.max(0, s.groundKnown ? A.agl - 3 : A.alt)));
  row(2, 'CLIMB', speed(s.light ? 0 : A.climb), A.climb < -30 && A.agl < 3000 ? INK.red : INK.hud);
  row(3, 'FORCE', `${s.gForce.toFixed(1)} g`, s.gForce > 5 ? INK.amber : INK.hud);
  row(4, 'SKIN', `${Math.round(s.skin - 273)} °C`, s.skin > 1700 ? INK.red : s.skin > 1100 ? INK.amber : INK.hud);
  row(5, 'HULL', `${Math.round(s.hullHealth)} %`, s.hullHealth < 40 ? INK.red : INK.hud);

  // middle: attitude ball
  const cx = 768, cy = 176, R = 142;
  up.copy(A.up); nose.copy(s.forward); right.set(1, 0, 0).applyQuaternion(s.quat);
  const pitch = Math.asin(clamp(nose.dot(up), -1, 1)), roll = Math.atan2(-right.dot(up), s.upAxis.dot(up));
  x.save(); x.beginPath(); x.arc(cx, cy, R, 0, 7); x.clip(); x.translate(cx, cy); x.rotate(-roll);
  const k = R / (45 * DEG), y0 = pitch * k;
  x.fillStyle = '#1c5f9c'; x.fillRect(-R, -R * 4 + y0, R * 2, R * 4); x.fillStyle = '#6a4322'; x.fillRect(-R, y0, R * 2, R * 4);
  x.strokeStyle = x.fillStyle = '#f2f0ea'; x.lineWidth = 3; x.beginPath(); x.moveTo(-R, y0); x.lineTo(R, y0); x.stroke();
  x.lineWidth = 2; x.font = '16px "B612 Mono", monospace'; x.textAlign = 'left';
  for (let e = -80; e <= 80; e += 10) if (e) { const y = y0 - e * DEG * k, l = e % 20 ? 18 : 36; x.beginPath(); x.moveTo(-l, y); x.lineTo(l, y); x.stroke(); if (!(e % 20)) x.fillText(String(Math.abs(e)), l + 8, y + 6); }
  x.restore();
  x.strokeStyle = INK.accent; x.lineWidth = 5; x.beginPath(); x.moveTo(cx - 70, cy); x.lineTo(cx - 26, cy); x.lineTo(cx, cy + 20); x.lineTo(cx + 26, cy); x.lineTo(cx + 70, cy); x.stroke();
  x.strokeStyle = '#2b4a3c'; x.lineWidth = 4; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
  text(MODE_NAME[s.mode].toUpperCase(), 540, 352, 22, INK.hud, 'left', true);
  text(g.pilot.on ? 'AUTOPILOT' : HOLD_NAME[s.hold].toUpperCase(), 1000, 352, 20, g.pilot.on ? INK.amber : '#5d8f76', 'right');
  // throttle beside the ball
  x.strokeStyle = '#2b4a3c'; x.lineWidth = 2; x.strokeRect(544, 40, 26, 262); const th = clamp(s.fx.boost ? 1 : s.throttle, 0, 1); x.fillStyle = s.fx.boost ? INK.amber : INK.hud; x.fillRect(547, 40 + 259 * (1 - th) + 3, 20, 256 * th); text(`L${s.level[s.mode]}`, 557, 326, 20, INK.hud, 'center', true);

  // right: orbit
  const ox = 1024 + 170, oy = 186, B = s.body;
  text(B.name.toUpperCase(), 1048, 50, 24, INK.hud, 'left', true);
  if (B.kind !== 'star' && !s.light && !A.depth) {
    const o = orbitFrom(s.pos, s.vel, B.gm, up), far = o.escaping || o.ra > B.radius * 400 ? s.pos.length() * 1.6 : o.ra, scale = 118 / Math.max(far, B.radius * 1.02);
    x.fillStyle = '#143326'; x.strokeStyle = '#2f7a58'; x.lineWidth = 2; x.beginPath(); x.arc(ox, oy, B.radius * scale, 0, 7); x.fill(); x.stroke();
    // draw the path in its own plane, lowest point to the right
    const e = o.e, p = o.rp * (1 + e), rv = s.pos.dot(s.vel), r = s.pos.length(), cosT = clamp((p / r - 1) / Math.max(e, 1e-6), -1, 1), T = (rv < 0 ? -1 : 1) * Math.acos(cosT);
    if (!s.landed) {
      x.strokeStyle = INK.hud; x.lineWidth = 2.5; x.beginPath(); let pen = false;
      for (let i = 0; i <= 180; i++) { const t = -Math.PI + (i / 180) * Math.PI * 2, q = 1 + e * Math.cos(t), rr = p / q; if (q <= 0.02 || rr * scale > 176) { pen = false; continue; } const px = ox + Math.cos(t) * rr * scale, py = oy - Math.sin(t) * rr * scale; if (pen) x.lineTo(px, py); else x.moveTo(px, py); pen = true; }
      x.stroke();
      x.fillStyle = INK.accent; x.beginPath(); x.arc(ox + Math.cos(T) * r * scale, oy - Math.sin(T) * r * scale, 7, 0, 7); x.fill();
      const col = (n: number, a: string, b: string, c = INK.hud) => { text(a, 1510, 86 + n * 66, 18, '#5d8f76', 'right'); text(b, 1510, 112 + n * 66, 22, c, 'right', true); };
      col(0, 'HIGHEST', o.escaping ? 'escaping' : distance(o.ra - B.radius)); col(1, 'LOWEST', o.rp < B.radius ? 'ground' : distance(o.rp - B.radius), o.rp < B.radius ? INK.amber : INK.hud); col(2, 'ONE TURN', duration(o.period));
    } else text('ON THE GROUND', 1048, 350, 22, '#5d8f76');
  } else if (A.depth) { text(A.depth.layer.toUpperCase(), 1048, 100, 22, INK.amber, 'left', true); text(`${Math.round(A.depth.kelvin - 273).toLocaleString('en')} °C`, 1048, 140, 24); text(`${distance(A.inside * B.radius)} to centre`, 1048, 176, 20, '#5d8f76'); }
  else if (s.light) { text(MODE_NAME[s.mode].toUpperCase(), 1048, 100, 22, INK.amber, 'left', true); text(s.limitedBy ? (s.limitedBy === EDGE ? EDGE : `slowed by ${s.limitedBy}`) : 'free space', 1048, 136, 20, '#5d8f76'); }
  if (g.target) { text(g.target.name.toUpperCase(), 1048, 326, 20, INK.accent, 'left', true); text(distance(g.reach(g.target)), 1048, 356, 24, INK.accent, 'left', true); }
  g.model.cockpit.touch();
}
