import { BoxGeometry, BufferGeometry, ConeGeometry, CylinderGeometry, LatheGeometry, SphereGeometry, TorusGeometry, Vector2 } from 'three';
import { Kit, type Look } from '../render/solid.ts';
import { M } from '../ship/shape.ts';

const WHITE: Look = { color: 0xd6d6d1, rough: 0.5 }, GREY: Look = { color: 0x84878c, rough: 0.55 }, DARK: Look = { color: 0x25272b, rough: 0.7 }, STEEL: Look = { color: 0xa4a8ae, rough: 0.35, metal: 1 }, GOLD: Look = { color: 0xc58a35, rough: 0.3, metal: 1 }, ORANGE: Look = { color: 0xd9480f, rough: 0.5 }, CELL: Look = { color: 0x0d1a3f, rough: 0.14, metal: 0.25 }, WINDOW: Look = { color: 0xffd9a0, rough: 0.2, glow: 3.2 };

const can = (r: number, l: number) => new LatheGeometry([[0, -l / 2 - r * 0.28], [r * 0.45, -l / 2 - r * 0.22], [r * 0.8, -l / 2 - r * 0.06], [r, -l / 2 + r * 0.14], [r, l / 2 - r * 0.14], [r * 0.8, l / 2 + r * 0.06], [r * 0.45, l / 2 + r * 0.22], [0, l / 2 + r * 0.28]].map(p => new Vector2(p[0], p[1])), 36);

function truss(k: Kit, x0: number, x1: number, w: number) {
  const n = Math.round((x1 - x0) / (w * 1.4)), d = (x1 - x0) / n;
  for (const y of [-w / 2, w / 2]) for (const z of [-w / 2, w / 2]) k.add(new BoxGeometry(x1 - x0, 0.14, 0.14), STEEL, M((x0 + x1) / 2, y, z));
  for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { k.add(new BoxGeometry(0.1, w, 0.1), STEEL, M(x0 + i * d, 0, (s * w) / 2)); k.add(new BoxGeometry(0.1, 0.1, w), STEEL, M(x0 + i * d, (s * w) / 2, 0)); if (i < n) k.add(new BoxGeometry(Math.hypot(d, w), 0.08, 0.08), STEEL, M(x0 + (i + 0.5) * d, 0, (s * w) / 2, 0, 0, Math.atan2(w, d) * (i % 2 ? 1 : -1))); }
}
function wing(k: Kit, x: number, y: number, z: number, l: number, w: number) {
  const rows = Math.round(l / 2.6);
  k.add(new BoxGeometry(0.16, l, 0.16), STEEL, M(x, y + l / 2, z));
  for (const s of [-1, 1]) for (let i = 0; i < rows; i++) { k.add(new BoxGeometry(w, l / rows - 0.12, 0.05), CELL, M(x + s * (w / 2 + 0.22), y + (i + 0.5) * (l / rows), z)); k.add(new BoxGeometry(w, 0.07, 0.07), GOLD, M(x + s * (w / 2 + 0.22), y + i * (l / rows), z)); }
}

/** Where a ship stops to dock, in station axes, and the way its roof must point. */
export const DOCK = { x: 0, y: -13.5, z: -16 };
/** Meridian Station: a truss, four pairs of solar wings, six modules and a ring that is still being built. */
export function station(): BufferGeometry {
  const k = new Kit();
  truss(k, -52, 52, 4.2);
  for (const x of [-46, -31, 31, 46]) { wing(k, x, 3, 0, 33, 5.4); k.add(new BoxGeometry(1, 1, 1), GOLD, M(x, 2.6, 0)); for (const s of [1]) { const l = 33, rows = 12; k.add(new BoxGeometry(0.16, l, 0.16), STEEL, M(x, -3 - l / 2, 0)); for (const q of [-1, 1]) for (let i = 0; i < rows; i++) k.add(new BoxGeometry(5.4, l / rows - 0.12, 0.05), CELL, M(x + q * 2.92 * s, -3 - (i + 0.5) * (l / rows), 0)); } }
  // radiators
  for (const x of [-15, 15]) for (let i = 0; i < 5; i++) k.add(new BoxGeometry(3.1, 0.06, 13), { color: 0xeeeeea, rough: 0.35 }, M(x + (i - 2) * 3.3, 2.6, 9.6, 0.04 * (i % 2 ? 1 : -1)));
  // modules
  const mod = (x: number, y: number, z: number, r: number, l: number, look: Look, rx = Math.PI / 2, rz = 0) => { k.add(can(r, l), look, M(x, y, z, rx, 0, rz)); k.add(new TorusGeometry(r * 1.01, 0.07, 6, 40), GREY, M(x, y, z, rx - Math.PI / 2, rz ? Math.PI / 2 : 0, 0)); };
  mod(0, -5.4, -6, 2.3, 12, WHITE); mod(0, -5.4, 8.5, 2.3, 13, WHITE); mod(0, -5.4, -19, 2.0, 11, GOLD); mod(0, -5.4, 22, 2.1, 11, WHITE);
  mod(9.6, -5.4, 0.5, 2.1, 12, WHITE, 0, Math.PI / 2); mod(-9.6, -5.4, 0.5, 2.1, 12, WHITE, 0, Math.PI / 2);
  mod(0, 1.4, -11, 2.2, 6, WHITE, 0);
  k.add(new SphereGeometry(2.4, 30, 18), WHITE, M(0, -5.4, 0.5)); k.add(new CylinderGeometry(0.7, 0.7, 5, 20), STEEL, M(0, -2, 0.5));
  for (const [x, y, z] of [[2.32, -5, -8], [2.32, -5, -5], [2.32, -5, 7], [2.32, -5, 10], [-2.32, -5, -8], [-2.32, -5, -5], [-2.32, -5, 7], [-2.32, -5, 10]]) k.add(new BoxGeometry(0.1, 0.5, 0.8), WINDOW, M(x, y, z));
  // cupola
  k.add(new CylinderGeometry(1.5, 1.1, 1, 8), GREY, M(0, -8.1, 8.5)); k.add(new CylinderGeometry(1.0, 0.75, 0.5, 8), WINDOW, M(0, -8.75, 8.5));
  // docking arm with a lit guide ring
  k.add(new CylinderGeometry(0.95, 1.05, 2.4, 30), GREY, M(0, -8.4, -20.4)); k.add(new TorusGeometry(0.95, 0.12, 10, 40), STEEL, M(0, -9.65, -20.4, Math.PI / 2));
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; k.add(new BoxGeometry(0.14, 0.1, 0.14), { color: 0x40ff90, rough: 0.5, glow: 14 }, M(Math.cos(a) * 1.35, -9.5, -20.4 + Math.sin(a) * 1.35)); }
  // the unfinished ring
  k.add(new TorusGeometry(26, 1.3, 14, 90, Math.PI * 1.35), WHITE, M(0, 0, 31, 0, 0, 0.5)); k.add(new CylinderGeometry(1, 1, 8, 20), GREY, M(0, 0, 28, Math.PI / 2));
  for (let i = 0; i < 4; i++) k.add(new CylinderGeometry(0.4, 0.4, 25, 12), STEEL, M(Math.cos(0.5 + i * 1.35) * 12.6, Math.sin(0.5 + i * 1.35) * 12.6, 31, 0, 0, 0.5 + i * 1.35 - Math.PI / 2));
  // dishes and beacons
  k.add(new SphereGeometry(1.7, 26, 10, 0, 6.3, 0, 0.85), WHITE, M(4, 4.6, -3, 2.6)); k.add(new CylinderGeometry(0.1, 0.1, 3, 8), STEEL, M(4, 3.4, -3));
  for (const [x, c] of [[-53, 0xff2010], [53, 0x20ff60]] as const) k.add(new SphereGeometry(0.3, 12, 8), { color: c, glow: 22, lamp: 3 }, M(x, 0, 0));
  return k.build();
}

/** A landing base: pad with lights, three domes, a mast, solar field, tanks and a rover. y is up; the pad is at the origin. */
export function base(): BufferGeometry {
  const k = new Kit(), deep = 14;
  k.add(new CylinderGeometry(23, 24.5, deep, 64), { color: 0x77787a, rough: 0.9 }, M(0, 0.25 - deep / 2, 0));
  k.add(new CylinderGeometry(20.5, 20.5, 0.04, 64), { color: 0x4b4d50, rough: 0.92 }, M(0, 0.26, 0));
  k.add(new TorusGeometry(17, 0.35, 4, 72), { color: 0xe8e6df, rough: 0.8 }, M(0, 0.24, 0, Math.PI / 2, 0, 0, 1, 1, 0.3));
  for (const [x, z, w, d] of [[-3.2, 0, 1.1, 11], [3.2, 0, 1.1, 11], [0, 0, 6, 1.1]]) k.add(new BoxGeometry(w, 0.05, d), { color: 0xe8e6df, rough: 0.8 }, M(x, 0.27, z));
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; k.add(new CylinderGeometry(0.16, 0.2, 0.3, 10), DARK, M(Math.cos(a) * 21.8, 0.4, Math.sin(a) * 21.8)); k.add(new SphereGeometry(0.15, 10, 8), { color: i % 5 ? 0xffb255 : 0x60ff9a, glow: 16 }, M(Math.cos(a) * 21.8, 0.6, Math.sin(a) * 21.8)); }
  // domes joined by tunnels
  const dome = (x: number, z: number, r: number) => {
    k.add(new CylinderGeometry(r, r * 1.02, deep, 44, 1, true), GREY, M(x, 1.4 - deep / 2, z)); k.add(new SphereGeometry(r, 44, 16, 0, Math.PI * 2, 0, Math.PI / 2), WHITE, M(x, 1.4, z, 0, 0, 0, 1, 0.72, 1));
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + 0.2; k.add(new BoxGeometry(0.16, 0.8, 1.2), WINDOW, M(x + Math.cos(a) * r, 0.85, z + Math.sin(a) * r, 0, -a)); k.add(new BoxGeometry(0.12, 0.12, r * 0.95), ORANGE, M(x, 1.42 + r * 0.7, z, 0, a)); }
  };
  dome(47, -12, 9); dome(66, 6, 7); dome(46, 14, 6);
  const tunnel = (x0: number, z0: number, x1: number, z1: number) => k.add(new CylinderGeometry(1.5, 1.5, Math.hypot(x1 - x0, z1 - z0), 22), WHITE, M((x0 + x1) / 2, 1.2, (z0 + z1) / 2, Math.PI / 2, 0, -Math.atan2(x1 - x0, z1 - z0)));
  tunnel(47, -12, 66, 6); tunnel(47, -12, 46, 14); tunnel(22, -4, 39, -10);
  // mast, dish, tanks, solar field
  k.add(new CylinderGeometry(0.18, 0.5, 26, 10), STEEL, M(58, 12, -20)); for (let i = 0; i < 5; i++) k.add(new BoxGeometry(3 - i * 0.45, 0.1, 0.1), STEEL, M(58, 6 + i * 4, -20)); k.add(new SphereGeometry(0.3, 10, 8), { color: 0xff2010, glow: 26, lamp: 3 }, M(58, 25.2, -20));
  k.add(new SphereGeometry(4.4, 32, 12, 0, 6.3, 0, 0.95), WHITE, M(76, 8.4, -16, 2.3, 0.5)); k.add(new CylinderGeometry(0.5, 1.2, 18, 14), GREY, M(76, -2, -16));
  for (let i = 0; i < 4; i++) { k.add(can(2, 7), i % 2 ? WHITE : GOLD, M(30 + i * 5.2, 2.4, 32)); k.add(new BoxGeometry(4.4, 12, 4.4), GREY, M(30 + i * 5.2, -6.6, 32)); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = -44 - j * 9, z = -22 + i * 8.6; k.add(new BoxGeometry(4.2, 0.08, 7.4), CELL, M(x, 2.6, z, 0, 0, 0.5)); k.add(new CylinderGeometry(0.12, 0.12, 12, 8), STEEL, M(x, -3.5, z)); }
  // a rover parked by the pad
  const R = M(26, 0.75, -17, 0, 0.6), at = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => R.clone().multiply(M(x, y, z, rx, ry, rz));
  k.add(new BoxGeometry(2.3, 1.5, 4.2), WHITE, at(0, 1.35, 0)); k.add(new BoxGeometry(2.1, 0.8, 0.1), DARK, at(0, 1.65, -2.12)); k.add(new BoxGeometry(2.5, 0.2, 5), DARK, at(0, 0.5, 0)); k.add(new BoxGeometry(2.32, 0.2, 4.22), ORANGE, at(0, 1.05, 0));
  for (const x of [-1.35, 1.35]) for (const z of [-1.7, 0, 1.7]) k.add(new CylinderGeometry(0.62, 0.62, 0.42, 22), DARK, at(x, 0.1, z, 0, 0, Math.PI / 2));
  k.add(new CylinderGeometry(0.2, 0.2, 0.1, 14), { color: 0xfff0d0, glow: 12 }, at(-0.7, 1.05, -2.15, Math.PI / 2)); k.add(new CylinderGeometry(0.2, 0.2, 0.1, 14), { color: 0xfff0d0, glow: 12 }, at(0.7, 1.05, -2.15, Math.PI / 2));
  return k.build();
}

/** The launch tower at Cape Canaveral stands beside the pad there. */
export function tower(): BufferGeometry {
  const k = new Kit(), H = 88;
  for (const x of [-5, 5]) for (const z of [-5, 5]) k.add(new BoxGeometry(0.8, H + 10, 0.8), { color: 0x9c3a22, rough: 0.7 }, M(x, H / 2 - 5, z));
  for (let y = 4; y < H; y += 7) { for (const s of [-5, 5]) { k.add(new BoxGeometry(10, 0.45, 0.45), GREY, M(0, y, s)); k.add(new BoxGeometry(0.45, 0.45, 10), GREY, M(s, y, 0)); k.add(new BoxGeometry(12.2, 0.25, 0.25), GREY, M(0, y + 3.5, s, 0, 0, 0.61)); } k.add(new BoxGeometry(9.6, 0.12, 9.6), DARK, M(0, y, 0)); }
  k.add(new CylinderGeometry(0.15, 0.7, 24, 12), WHITE, M(0, H + 12, 0)); k.add(new SphereGeometry(0.5, 10, 8), { color: 0xff2010, glow: 26, lamp: 3 }, M(0, H + 24, 0));
  k.add(new BoxGeometry(17, 1.3, 1.6), GREY, M(-12, 58, 0)); k.add(new ConeGeometry(4.4, 5, 24), GREY, M(40, 70, 40)); k.add(new CylinderGeometry(4.4, 4.4, 16, 30), WHITE, M(40, 60, 40)); k.add(new CylinderGeometry(1.4, 2.6, 60, 20), WHITE, M(40, 24, 40));
  return k.build();
}
