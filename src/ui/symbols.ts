import { Quaternion, Vector3 } from 'three';
import { DEG, clamp } from '../core/constants.ts';
import { distance } from '../core/format.ts';
import { SIGHTS } from '../astro/deep.ts';
import { LIGHT_YEAR, STARS } from '../astro/stars.ts';
import { targetRadius } from '../flight/autopilot.ts';
import type { Game } from '../game/game.ts';

export const INK = { hud: '#9dffc4', dim: 'rgba(157,255,196,.5)', text: '#eceae4', amber: '#ffb454', red: '#ff5a4a', accent: '#ff7a3c' };
const v = new Vector3(), d = new Vector3(), qi = new Quaternion();

/** Marks drawn over the view: where you are going, what you are looking at, and the target. */
export function drawSymbols(g: Game, w: number, h: number, on: boolean) {
  const c = g.overlay, dpr = Math.min(devicePixelRatio || 1, 2);
  if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
  const x = c.getContext('2d')!;
  x.setTransform(dpr, 0, 0, dpr, 0, 0);
  x.clearRect(0, 0, w, h);
  if (!on || !g.hudOn || g.loading < 1 || g.ship.crashed) return;
  const s = g.ship, f = h / 2 / Math.tan((g.cam.fov * DEG) / 2);
  qi.copy(g.cam.quat).invert();
  const at = (dir: Vector3): [number, number, boolean] => { v.copy(dir).applyQuaternion(qi); const z = Math.max(1e-6, Math.abs(v.z)); return [w / 2 + (v.x / z) * f, h / 2 - (v.y / z) * f, v.z < 0]; };
  const inside = (p: [number, number, boolean], m = 0) => p[2] && p[0] > -m && p[0] < w + m && p[1] > -m && p[1] < h + m;
  x.lineWidth = 1.5; x.lineCap = 'round'; x.textBaseline = 'middle';
  x.shadowColor = 'rgba(0,0,0,.65)'; x.shadowBlur = 3;
  const taken: number[][] = [[0, 0, 300, 80], [w - 540, 0, 540, 60], [0, h - 120, 320, 120], [w - 320, h - 120, 320, 120], [w / 2 - 270, h - 130, 540, 130]]; // the instruments at the edges
  const free = (l: number, t: number, ww: number, hh: number) => { if (taken.some(r => l < r[0] + r[2] && l + ww > r[0] && t < r[1] + r[3] && t + hh > r[1])) return false; taken.push([l, t, ww, hh]); return true; };

  if (g.view === 'scope') { // through the telescope: only the names of what is in view
    const S = g.scope, R = h / 2, K = S.sight, here = S.gaze!.deep.ship, spot = (dir: Vector3): [number, number] | null => { const p = S.project(dir); return p && Math.hypot(p[0], p[1]) < 0.9 ? [w / 2 + p[0] * R, h / 2 - p[1] * R] : null; };
    x.font = '700 13px B612, sans-serif'; x.textAlign = 'center';
    if (K) { // a ring around the chosen one, until it fills the view
      const p = spot(S.toTarget), r = Math.max(13, (K.radius / S.far / S.half) * R * (K.shape === 'star' ? 1.25 : 1));
      if (p && r < h * 0.3) {
        x.strokeStyle = x.fillStyle = INK.accent; x.beginPath();
        for (let i = 0; i < 4; i++) { const t = 0.35 + (i * Math.PI) / 2; x.moveTo(p[0] + Math.cos(t) * r, p[1] + Math.sin(t) * r); x.arc(p[0], p[1], r, t, t + 0.87); }
        x.stroke(); x.fillText(K.name, p[0], p[1] + r + 14); free(p[0] - 70, p[1] + r + 4, 140, 20); free(p[0] - 14, p[1] - 14, 28, 28);
      }
    }
    x.font = '13px B612, sans-serif'; x.fillStyle = 'rgba(236,234,228,.75)';
    for (const o of SIGHTS) {
      if (o === K || o.id === K?.id) continue;
      const far = d.copy(o.at).sub(here).length(), p = spot(d.divideScalar(far)); if (!p) continue;
      const r = (o.radius / far / LIGHT_YEAR / S.half) * R, tw = x.measureText(o.name).width; if (r > h * 0.4) continue;
      const y = p[1] + clamp(r, 3, h * 0.2) + 14; if (y < h * 0.94 && free(p[0] - tw / 2 - 4, y - 9, tw + 8, 18)) x.fillText(o.name, p[0], y);
    }
    if (S.gaze!.only) { x.shadowBlur = 0; return; }
    x.font = '13px B612, sans-serif'; x.textAlign = 'center'; x.fillStyle = 'rgba(236,234,228,.82)';
    g.world.visuals.forEach(b => { const p = at(d.copy(b.rel).normalize()); if (inside(p, -20) && Math.hypot(p[0] - w / 2, p[1] - h / 2) < h * 0.43 && b.px < h * 0.09 && free(p[0] - 30, p[1] + Math.max(6, b.px) + 6, 60, 16)) x.fillText(b.def.name, p[0], p[1] + Math.max(6, b.px) + 15); });
    x.shadowBlur = 0;
    return;
  }

  // the target
  const T = s.keep && g.target?.kind === 'orbit' ? null : g.target;
  if (T) {
    const far = g.bearing(T, d), p = at(d), R = T.kind === 'body' ? (Math.asin(Math.min(1, targetRadius(T) / Math.max(far, 1))) * f) : 0;
    x.strokeStyle = x.fillStyle = INK.accent;
    x.font = '700 13px B612, sans-serif';
    if (inside(p) && R < h * 0.6) {
      const r = clamp(R * 1.15 + 6, 13, h * 0.45), k = Math.min(9, r * 0.5);
      x.beginPath();
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { x.moveTo(p[0] + sx * r, p[1] + sy * (r - k)); x.lineTo(p[0] + sx * r, p[1] + sy * r); x.lineTo(p[0] + sx * (r - k), p[1] + sy * r); }
      x.stroke();
      const text = `${T.name}  ${distance(Math.max(0, far - (T.kind === 'body' ? targetRadius(T) : 0)))}`, tw = x.measureText(text).width, left = clamp(p[0] - tw / 2, 8, w - tw - 8), top = p[1] + r + 15 > h - 90 ? p[1] - r - 14 : p[1] + r + 15;
      free(left - 4, top - 10, tw + 8, 20); free(p[0] - r, p[1] - r, r * 2, r * 2);
      x.textAlign = 'left'; x.fillText(text, left, top);
    } else if (!inside(p)) { // an arrow at the edge shows which way to turn
      let ax = v.x, ay = -v.y; const l = Math.hypot(ax, ay) || 1; ax /= l; ay /= l;
      const px = w / 2 + ax * Math.min(w * 0.36, h * 0.6), py = h * 0.47 + ay * h * 0.25;
      x.save(); x.translate(px, py); x.rotate(Math.atan2(ay, ax)); x.beginPath(); x.moveTo(12, 0); x.lineTo(-5, -8); x.lineTo(-1, 0); x.lineTo(-5, 8); x.closePath(); x.fill(); x.restore();
      x.textAlign = 'center'; x.fillText(T.name, clamp(px, 60, w - 60), py + (ay > 0.5 ? -20 : 20));
    }
  }

  // which way we are really moving
  const space = s.mode === 'main' && (s.around.alt > 40000 || !s.body.air) && s.around.agl > 15000, vel = s.mate ? d.copy(s.vel).sub(s.mate.vel) : space ? d.copy(s.vel) : d.copy(s.around.surfaceVel), sp = vel.length();
  if (!s.light && !s.landed && sp > (s.mate ? 0.15 : 1.5)) {
    vel.divideScalar(sp);
    x.strokeStyle = INK.hud;
    let p = at(vel);
    if (inside(p)) { x.beginPath(); x.arc(p[0], p[1], 7, 0, 7); x.moveTo(p[0] - 7, p[1]); x.lineTo(p[0] - 16, p[1]); x.moveTo(p[0] + 7, p[1]); x.lineTo(p[0] + 16, p[1]); x.moveTo(p[0], p[1] - 7); x.lineTo(p[0], p[1] - 13); x.stroke(); }
    p = at(vel.negate());
    if (inside(p)) { x.beginPath(); x.arc(p[0], p[1], 7, 0, 7); for (const a of [0.8, 2.36, 3.93, 5.5]) { x.moveTo(p[0], p[1]); x.lineTo(p[0] + Math.cos(a) * 7, p[1] + Math.sin(a) * 7); } x.stroke(); }
  }
  // where the nose points
  if (!s.landed) {
    const p = at(d.copy(s.forward));
    if (inside(p)) { x.strokeStyle = INK.hud; x.beginPath(); x.moveTo(p[0] - 15, p[1]); x.lineTo(p[0] - 7, p[1]); x.lineTo(p[0], p[1] + 6); x.lineTo(p[0] + 7, p[1]); x.lineTo(p[0] + 15, p[1]); x.stroke(); }
  }
  // horizon and climb lines from inside
  if (g.view !== 'chase' && s.around.alt < 300000 && s.body.kind !== 'star') {
    const up = s.around.up, nose = d.copy(s.forward), flat = nose.clone().addScaledVector(up, -nose.dot(up));
    if (flat.lengthSq() > 0.01) {
      flat.normalize();
      const right = flat.clone().cross(up);
      x.font = '11px "B612 Mono", monospace'; x.fillStyle = x.strokeStyle = INK.dim; x.textAlign = 'left'; x.lineWidth = 1.2;
      for (let e = -80; e <= 80; e += 10) {
        const o = flat.clone().multiplyScalar(Math.cos(e * DEG)).addScaledVector(up, Math.sin(e * DEG)), k = e === 0 ? 0.2 : 0.075, gap = e === 0 ? 0.05 : 0.035;
        const P = [-k, -gap, gap, k].map(q => at(v.copy(o).addScaledVector(right, q).normalize().clone()));
        if (!P.every(p => inside(p, 200))) continue;
        x.setLineDash(e < 0 ? [5, 4] : []); x.beginPath(); x.moveTo(P[0][0], P[0][1]); x.lineTo(P[1][0], P[1][1]); x.moveTo(P[2][0], P[2][1]); x.lineTo(P[3][0], P[3][1]); x.stroke();
        if (e) x.fillText(String(e), P[3][0] + 6, P[3][1]);
      }
      x.setLineDash([]);
    }
  }
  // names of the stars nearby
  const here = s.place(new Vector3());
  if (g.settings.labels && !s.around.depth && (s.mode === 'star' || g.deep)) {
    x.font = '12px B612, sans-serif'; x.textAlign = 'left'; x.lineWidth = 1;
    const V = g.world.visuals[0], near = STARS.map((star, k) => ({ star, k, far: star.at.distanceTo(here) })).filter(o => !(T?.kind === 'body' && !T.body && (T.star ?? 0) === o.k)).sort((a, b) => (a.k ? a.far : 0) - (b.k ? b.far : 0)).slice(0, 24);
    for (const { star, far } of near) {
      if (far < 0.002) continue;
      const p = at(d.copy(star.at).sub(here).divideScalar(far));
      if (!inside(p) || V.dist < 1e14 && V.rel.angleTo(d) < Math.asin(Math.min(1, V.def.radius / V.dist)) + 0.02) continue; // behind the star we are at
      const text = `${star.name}  ${far.toFixed(1)} ly`;
      if (!free(p[0] + 6, p[1] - 9, x.measureText(text).width + 10, 18)) continue;
      x.strokeStyle = 'rgba(236,234,228,.4)'; x.fillStyle = 'rgba(236,234,228,.78)';
      x.beginPath(); x.arc(p[0], p[1], 5, 0, 7); x.stroke();
      x.fillText(text, p[0] + 10, p[1]);
    }
  }
  // names of worlds
  if (g.settings.labels && !s.around.depth && !s.sky.home) {
    x.font = '12px B612, sans-serif'; x.textAlign = 'left'; x.lineWidth = 1;
    const me = s.body, list = g.world.visuals.map((b, i) => ({ b, i })).filter(({ b, i }) => i !== s.ref && b.px < 60 && (!b.def.parent || b.def.parent === 'sun' || b.def.parent === me.id || b.def.parent === me.parent && me.parent !== 'sun' || b.px > 1.5) && !(T?.kind === 'body' && T.body === i)).sort((a, b) => b.b.px - a.b.px);
    for (const { b, i } of list) {
      const p = at(d.copy(b.rel).normalize());
      if (!inside(p) || i === 0) continue;
      // hidden behind the world we are at
      const V = g.world.visuals[s.ref], l = V.rel.length(), c0 = V.rel.dot(d) / l;
      if (b.dist > l && c0 > 0 && Math.sqrt(1 - Math.min(1, c0 * c0)) * l < V.def.radius) continue;
      const tw = x.measureText(b.def.name).width, r = Math.max(5, b.px + 4);
      if (!free(p[0] + r, p[1] - 9, tw + 10, 18)) continue;
      x.strokeStyle = 'rgba(236,234,228,.45)'; x.fillStyle = 'rgba(236,234,228,.78)';
      x.beginPath(); x.arc(p[0], p[1], r, -0.7, 0.7); x.stroke();
      x.fillText(b.def.name, p[0] + r + 6, p[1]);
    }
  }
  if (g.settings.constellations && !s.around.depth && s.around.density < 0.05) {
    x.font = '11px B612, sans-serif'; x.fillStyle = 'rgba(255,176,150,.7)'; x.textAlign = 'left';
    for (const n of SIGHTS) if (n.shape !== 'star') { const p = at(d.copy(n.at).sub(here).normalize()); if (inside(p) && free(p[0] + 6, p[1] - 7, x.measureText(n.name).width + 6, 14)) x.fillText(n.name, p[0] + 9, p[1]); }
    x.font = '11px B612, sans-serif'; x.fillStyle = 'rgba(170,196,255,.6)'; x.textAlign = 'center';
    for (const n of g.world.stars.constellations) { const p = at(n.dir); if (inside(p)) x.fillText(n.name, p[0], p[1]); }
    x.fillStyle = 'rgba(236,234,228,.55)'; x.textAlign = 'left';
    for (const n of g.world.stars.names) { const far = d.copy(n.at).sub(here).length(); if (far < 0.01) continue; const p = at(d.divideScalar(far)); if (inside(p) && free(p[0] + 6, p[1] - 7, 60, 14)) x.fillText(n.name, p[0] + 7, p[1]); }
  }
  x.shadowBlur = 0;
}
