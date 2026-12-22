import { BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CylinderGeometry, Euler, LatheGeometry, Matrix4, NoColorSpace, Quaternion, SRGBColorSpace, TorusGeometry, Vector2, Vector3 } from 'three';
import { Kit, type Look } from '../render/solid.ts';

/** Fuselage outline: distance along the ship, half width, top, bottom. */
const BODY = [
  [-13.5, 0.05, -0.42, -0.52], [-13.3, 0.32, -0.22, -0.68], [-12.5, 0.82, 0.1, -0.93], [-11.2, 1.3, 0.52, -1.14], [-10.4, 1.52, 0.8, -1.24], [-9.4, 1.74, 1.4, -1.33],
  [-8.4, 1.9, 1.9, -1.4], [-7.4, 2.02, 2.08, -1.45], [-5, 2.2, 2.08, -1.5], [-1, 2.34, 2.0, -1.5], [4, 2.36, 1.92, -1.5], [8, 2.22, 1.78, -1.4], [11, 1.92, 1.5, -1.12], [12.4, 1.66, 1.24, -0.86],
];
export const NOSE = -13.5, TAIL = 12.4, LENGTH = TAIL - NOSE;

function profile(z: number): number[] {
  let i = 0;
  while (i < BODY.length - 2 && BODY[i + 1][0] < z) i++;
  const p = (k: number) => BODY[Math.max(0, Math.min(BODY.length - 1, k))], t = Math.max(0, Math.min(1, (z - BODY[i][0]) / (BODY[i + 1][0] - BODY[i][0])));
  return [1, 2, 3].map(c => {
    const d = p(i + 1)[0] - p(i)[0], m0 = ((p(i + 1)[c] - p(i - 1)[c]) / (p(i + 1)[0] - p(i - 1)[0])) * d, m1 = ((p(i + 2)[c] - p(i)[c]) / (p(i + 2)[0] - p(i)[0])) * d;
    const t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * p(i)[c] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * p(i + 1)[c] + (t3 - t2) * m1;
  });
}
/** A point on the hull. u runs round it from the keel over the right side, the top and the left side; v from nose to tail. */
export function hullPoint(u: number, v: number, out = new Vector3()): Vector3 {
  const z = NOSE + v * LENGTH, [w, top, bot] = profile(z), a = (u - 0.25) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), mid = -0.45 + Math.max(0, top - 1) * 0.12;
  const up = s >= 0, e = up ? 0.86 : 0.62, x = Math.sign(c) * Math.pow(Math.abs(c), up ? 0.8 : 0.72) * w;
  return out.set(x, mid + Math.sign(s) * Math.pow(Math.abs(s), e) * (up ? top - mid : mid - bot), z);
}

/** Turns a grid of points into a smooth surface. */
function sheet(nu: number, nv: number, at: (u: number, v: number, out: Vector3) => void, close = false): BufferGeometry {
  const pos = new Float32Array((nu + 1) * (nv + 1) * 3), uv = new Float32Array((nu + 1) * (nv + 1) * 2), idx: number[] = [], p = new Vector3();
  for (let j = 0, o = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, o++) { at(i / nu, j / nv, p); p.toArray(pos, o * 3); uv[o * 2] = i / nu; uv[o * 2 + 1] = j / nv; }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; idx.push(a, a + 1, a + nu + 2, a, a + nu + 2, a + nu + 1); }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals();
  if (close) { // weld the seam so that light runs over it
    const n = g.getAttribute('normal'), a = new Vector3(), b = new Vector3();
    for (let j = 0; j <= nv; j++) { const l = j * (nu + 1), r = l + nu; a.fromBufferAttribute(n, l).add(b.fromBufferAttribute(n, r)).normalize(); n.setXYZ(l, a.x, a.y, a.z); n.setXYZ(r, a.x, a.y, a.z); }
  }
  return g;
}

export const fuselage = () => sheet(96, 150, (u, v, o) => hullPoint(u, v * v * 0.25 + v * 0.75, o), true);
/** The hull's own v for a given grid v is used for paint, so rewrite the coordinates to match the stretch. */
export function fuselageGeometry(): BufferGeometry {
  const g = fuselage(), uv = g.getAttribute('uv');
  for (let i = 0; i < uv.count; i++) { const v = uv.getY(i); uv.setY(i, v * v * 0.25 + v * 0.75); }
  return new Kit().add(g, { color: 0xffffff }).build();
}

const foil = (t: number) => 2.6 * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1015 * t ** 4);
/** Wing sections: x, y, leading edge z, trailing edge z, thickness. */
const WING = [[1.5, -0.62, -6.6, 10.6, 0.62], [2.6, -0.62, -2.6, 10.6, 0.74], [4.1, -0.6, 0.6, 10.4, 0.66], [6.4, -0.52, 3.6, 10.1, 0.4], [8.9, -0.42, 6.1, 9.9, 0.2]];
const FIN = [[8.9, -0.42, 6.1, 9.9, 0.2], [9.25, -0.1, 6.35, 10.0, 0.2], [9.75, 1.4, 7.7, 10.5, 0.15], [10.15, 2.75, 8.95, 10.9, 0.08]];
function blade(S: number[][], fin: boolean): BufferGeometry {
  return sheet(48, 28, (u, v, o) => {
    const f = v * (S.length - 1), i = Math.min(S.length - 2, Math.floor(f)), k = f - i, s = S[i].map((a, n) => a + (S[i + 1][n] - a) * k);
    const under = u < 0.5, t = (1 - Math.cos((under ? 1 - u * 2 : u * 2 - 1) * Math.PI)) / 2, h = foil(t) * s[4] * (under ? -1 : 1) * 0.5;
    // the fin leans outwards, so its thickness points sideways
    const lean = fin ? Math.min(1, v * 2.2) : 0;
    o.set(s[0] - h * lean, s[1] + h * (1 - lean), s[2] + (s[3] - s[2]) * t);
  }, true);
}

export const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), new Vector3(sx, sy, sz));
const mirror = new Matrix4().makeScale(-1, 1, 1);

const WHITE: Look = { color: 0xd9d8d2, rough: 0.42 }, DARK: Look = { color: 0x17181b, rough: 0.62 }, STEEL: Look = { color: 0x8d9096, rough: 0.32, metal: 1 }, ORANGE: Look = { color: 0xd9480f, rough: 0.4 }, BELL: Look = { color: 0x55504c, rough: 0.38, metal: 1 };

const bell = (r0: number, r1: number, len: number) => new LatheGeometry([0, 0.08, 0.2, 0.4, 0.65, 0.85, 1].map(t => new Vector2(r0 + (r1 - r0) * Math.pow(t, 0.62), t * len)), 40);
export const ENGINES = [{ p: new Vector3(0, 0.2, 14.05), r: 0.98 }, { p: new Vector3(-4.1, -0.52, 12.75), r: 0.62 }, { p: new Vector3(4.1, -0.52, 12.75), r: 0.62 }];
export const LIFTERS = [new Vector3(-1.05, -1.42, -8), new Vector3(1.05, -1.42, -8), new Vector3(-1.2, -1.42, 7.6), new Vector3(1.2, -1.42, 7.6)];

/** Wings, fins, engine pods, nozzles and small fittings. */
export function structure(): BufferGeometry {
  const k = new Kit(), both = (g: BufferGeometry, l: Look, m = new Matrix4()) => { k.add(g, l, m); k.add(g, l, mirror.clone().multiply(m)); };
  const paintBlade = (g: BufferGeometry, fin: boolean) => {
    // white above, black tiles below, graphite leading edge
    const top = split(g, (u, v) => fin || u > 0.5 ? 1 : 0, (u) => Math.abs(u - 0.5) < 0.1);
    both(top[0], DARK); both(top[1], WHITE); both(top[2], { color: 0x2b2c30, rough: 0.5 });
  };
  paintBlade(blade(WING, false), false);
  paintBlade(blade(FIN, true), true);
  // flap hinge lines and control surfaces
  both(new BoxGeometry(5.4, 0.035, 0.05), { color: 0x35363a, rough: 0.8 }, M(5.8, -0.4, 9.15, 0, 0.09, 0.03));
  both(new BoxGeometry(0.05, 0.03, 1.2), { color: 0x35363a, rough: 0.8 }, M(6.4, -0.41, 9.6));
  // engine pods, flattened, with a rounded front
  const pod = new LatheGeometry([[0, 0], [0.3, 0.12], [0.58, 0.45], [0.78, 1.1], [0.88, 2.2], [0.9, 6], [0.84, 9], [0.7, 11]].map(p => new Vector2(p[0], p[1])), 40);
  both(pod, WHITE, M(4.1, -0.52, 0.9, Math.PI / 2, 0, 0, 1.05, 1, 0.92));
  both(new CylinderGeometry(0.905, 0.905, 0.42, 40, 1, true), ORANGE, M(4.1, -0.52, 4.2, Math.PI / 2, 0, 0, 1.06, 1, 0.93));
  both(new CylinderGeometry(0.71, 0.86, 1.1, 40, 1, true), BELL, M(4.1, -0.52, 11.35, -Math.PI / 2, 0, 0, 1.05, 1, 0.92));
  // black belly tiles under each pod
  both(new CylinderGeometry(0.93, 0.93, 7.2, 24, 1, true, -Math.PI / 2 + 0.15, Math.PI - 0.3), DARK, M(4.1, -0.52, 5.6, Math.PI / 2, 0, 0, 1.06, 1, 0.95));
  // nozzles
  const glow = (r: number): Look => ({ color: 0x9fc4ff, rough: 1, glow: 26 * (r > 0.8 ? 1 : 0.9), lamp: 1 });
  k.add(bell(0.42, 0.98, 1.65), BELL, M(0, 0.2, 12.4, Math.PI / 2));
  k.add(new CylinderGeometry(0.4, 0.4, 0.02, 32), glow(1), M(0, 0.2, 12.5, Math.PI / 2));
  both(bell(0.3, 0.62, 1.0), BELL, M(4.1, -0.52, 11.75, Math.PI / 2));
  both(new CylinderGeometry(0.29, 0.29, 0.02, 32), glow(0.5), M(4.1, -0.52, 11.82, Math.PI / 2));
  for (const t of [0.35, 0.65, 0.95]) k.add(new TorusGeometry(0.42 + 0.56 * Math.pow(t, 0.62), 0.025, 6, 40), STEEL, M(0, 0.2, 12.4 + 1.65 * t));
  // rear bulkhead
  k.add(new CylinderGeometry(1.0, 1.0, 0.1, 40), DARK, M(0, 0.2, 12.38, Math.PI / 2, 0, 0, 1.62, 1, 1.02));
  k.add(new TorusGeometry(0.5, 0.08, 8, 32), STEEL, M(0, 0.2, 12.45));
  // docking ring on the roof
  k.add(new CylinderGeometry(0.78, 0.9, 0.34, 40), { color: 0xb9bbbd, rough: 0.4, metal: 0.6 }, M(0, 2.1, -4.4));
  k.add(new TorusGeometry(0.62, 0.06, 8, 40), STEEL, M(0, 2.28, -4.4, Math.PI / 2));
  k.add(new CylinderGeometry(0.55, 0.55, 0.03, 40), DARK, M(0, 2.27, -4.4));
  // belly lifters: dark vents that light up
  for (const p of LIFTERS) { k.add(new CylinderGeometry(0.36, 0.42, 0.16, 28), BELL, M(p.x, p.y - 0.06, p.z)); k.add(new CylinderGeometry(0.3, 0.3, 0.02, 28), { color: 0xa6c8ff, rough: 1, glow: 14, lamp: 2 }, M(p.x, p.y - 0.145, p.z)); }
  // small thrusters at the nose and tail
  for (const [x, y, z, ry] of [[1.42, -0.2, -10.6, 0], [2.1, 0.7, 9.6, 0]]) for (const dz of [-0.24, 0.24]) both(new CylinderGeometry(0.09, 0.06, 0.12, 14), STEEL, M(x, y, z + dz, 0, ry, -Math.PI / 2 + 0.25));
  // antenna blade, air data probe
  k.add(new BoxGeometry(0.04, 0.42, 0.5), DARK, M(0, 2.2, 1.2, -0.35));
  k.add(new CylinderGeometry(0.012, 0.022, 0.9, 8), STEEL, M(0.42, -0.5, -13.3, Math.PI / 2));
  // lights: red left, green right, white tail, and two strobes
  k.add(new BoxGeometry(0.05, 0.1, 0.34), { color: 0x10ff50, glow: 9 }, M(9.32, -0.1, 7.1));
  k.add(new BoxGeometry(0.05, 0.1, 0.34), { color: 0xff1808, glow: 9 }, M(-9.32, -0.1, 7.1));
  both(new BoxGeometry(0.04, 0.12, 0.2), { color: 0xffffff, glow: 30, lamp: 3 }, M(10.18, 2.62, 10.4));
  k.add(new BoxGeometry(0.16, 0.05, 0.16), { color: 0xff2010, glow: 24, lamp: 3 }, M(0, 2.02, 4));
  return k.build();
}
/** Sorts the triangles of a sheet by where they sit in its u,v square. */
function split(g: BufferGeometry, side: (u: number, v: number) => number, edge: (u: number) => boolean): BufferGeometry[] {
  const ix = g.index!, uv = g.getAttribute('uv'), out: number[][] = [[], [], []];
  for (let i = 0; i < ix.count; i += 3) {
    const a = ix.getX(i), b = ix.getX(i + 1), c = ix.getX(i + 2), u = (uv.getX(a) + uv.getX(b) + uv.getX(c)) / 3, v = (uv.getY(a) + uv.getY(b) + uv.getY(c)) / 3;
    out[edge(u) ? 2 : side(u, v)].push(a, b, c);
  }
  return out.map(o => { const n = g.clone(); n.setIndex(o); return n; });
}

/** One landing leg, hanging from its hinge at the origin. */
export function leg(main: boolean): BufferGeometry {
  const k = new Kit(), len = main ? 2.0 : 1.62, wheel = main ? 0.45 : 0.33, tyre: Look = { color: 0x1a1a1b, rough: 0.92 }, y = -len;
  k.add(new CylinderGeometry(0.12, 0.12, len * 0.62, 16), { color: 0xe6e6e2, rough: 0.35 }, M(0, -len * 0.31, 0));
  k.add(new CylinderGeometry(0.075, 0.075, len * 0.5, 16), { color: 0xd8dade, rough: 0.12, metal: 1 }, M(0, -len * 0.75, 0));
  k.add(new CylinderGeometry(0.045, 0.045, len * 0.85, 10), { color: 0xcfcfca, rough: 0.4 }, M(0, -len * 0.36, len * 0.24, 0.62));
  k.add(new BoxGeometry(0.05, len * 0.3, 0.16), STEEL, M(0, -len * 0.66, -0.13, 0.12));
  k.add(new CylinderGeometry(0.06, 0.06, main ? 0.72 : 0.5, 12), STEEL, M(0, y, 0, 0, 0, Math.PI / 2));
  for (const s of [-1, 1]) {
    const x = s * (main ? 0.27 : 0.18), w = main ? 0.26 : 0.18;
    k.add(new LatheGeometry([[wheel * 0.55, -w / 2], [wheel * 0.92, -w / 2], [wheel, -w / 3], [wheel, w / 3], [wheel * 0.92, w / 2], [wheel * 0.55, w / 2]].map(p => new Vector2(p[0], p[1])), 36), tyre, M(x, y, 0, 0, 0, Math.PI / 2));
    k.add(new CylinderGeometry(wheel * 0.56, wheel * 0.56, w * 0.8, 24), { color: 0xb8bbc0, rough: 0.35, metal: 1 }, M(x, y, 0, 0, 0, Math.PI / 2));
  }
  if (!main) for (const s of [-1, 1]) k.add(new CylinderGeometry(0.1, 0.07, 0.1, 18), { color: 0xfff2d8, glow: 12 }, M(s * 0.17, -0.55, -0.12, Math.PI / 2 - 0.15));
  return k.build();
}
/** Hinges: position, and how far the leg swings when it folds. */
export const LEGS = [
  { hinge: new Vector3(0, -1.1, -8.2), main: false, fold: 1.62 },
  { hinge: new Vector3(-4.1, -0.6, 4.6), main: true, fold: -1.6 },
  { hinge: new Vector3(4.1, -0.6, 4.6), main: true, fold: -1.6 },
];

/** Paints the hull: tiles, panel lines, windows, name. First picture is colour; the second holds height, roughness and metal. */
export function hullPaint(): { map: CanvasTexture; surf: CanvasTexture } {
  const W = 2048, H = 4096, make = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const A = make(), B = make(), a = A.getContext('2d')!, b = B.getContext('2d')!;
  const X = (u: number) => u * W, Y = (z: number) => ((z - NOSE) / LENGTH) * H;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  a.fillStyle = '#e4e2db'; a.fillRect(0, 0, W, H);
  b.fillStyle = 'rgb(160,110,0)'; b.fillRect(0, 0, W, H);
  // white blankets above: large panels with faint differences
  const rows: number[] = [];
  for (let y = 0; y < H; ) { rows.push(y); y += 120 + rnd() * 190; }
  rows.push(H);
  for (let r = 0; r < rows.length - 1; r++) for (let x = X(0.2); x < X(0.8); ) {
    const w = 90 + rnd() * 190, t = 214 + rnd() * 18;
    a.fillStyle = `rgb(${t},${t - 1},${t - 6})`; a.fillRect(x, rows[r], w, rows[r + 1] - rows[r]);
    b.fillStyle = `rgb(160,${96 + rnd() * 40},0)`; b.fillRect(x, rows[r], w, rows[r + 1] - rows[r]);
    a.strokeStyle = 'rgba(70,72,78,.55)'; a.lineWidth = 2; a.strokeRect(x, rows[r], w, rows[r + 1] - rows[r]);
    b.strokeStyle = 'rgb(60,190,0)'; b.lineWidth = 4; b.strokeRect(x, rows[r], w, rows[r + 1] - rows[r]);
    if (rnd() > 0.55) { a.fillStyle = 'rgba(60,62,66,.5)'; for (let i = 10; i < w - 8; i += 16) { a.fillRect(x + i, rows[r] + 7, 3, 3); a.fillRect(x + i, rows[r + 1] - 10, 3, 3); } }
    x += w;
  }
  // heat shield tiles below: the edge climbs towards the nose
  const edge = (y: number) => 0.245 + 0.03 * Math.exp(-y / 330) + 0.012 * Math.sin((y / H) * 5);
  const tile = 34;
  for (let y = 0; y < H; y += tile) for (let x = -tile; x < W + tile; x += tile) {
    const u = (x + (((y / tile) & 1) * tile) / 2) / W, m = Math.min(Math.abs(u), Math.abs(1 - u));
    if (m > edge(y) && y > 70) continue;
    const t = 20 + rnd() * 14 + (rnd() > 0.96 ? 12 : 0);
    a.fillStyle = `rgb(${t},${t},${t + 2})`; a.fillRect(u * W, y, tile, tile);
    b.fillStyle = `rgb(150,${150 + rnd() * 40},0)`; b.fillRect(u * W, y, tile, tile);
    a.strokeStyle = 'rgba(105,105,108,.45)'; a.lineWidth = 1.2; a.strokeRect(u * W, y, tile, tile);
    b.strokeStyle = 'rgb(70,220,0)'; b.lineWidth = 2.5; b.strokeRect(u * W, y, tile, tile);
  }
  // soot carried back from the nose and the lifters
  for (let i = 0; i < 260; i++) { const x = rnd() * W, y = rnd() * H * 0.8, l = 120 + rnd() * 700, g = a.createLinearGradient(0, y, 0, y + l); g.addColorStop(0, `rgba(50,40,30,${rnd() * 0.07})`); g.addColorStop(1, 'rgba(50,40,30,0)'); a.fillStyle = g; a.fillRect(x, y, 4 + rnd() * 26, l); }
  // orange stripe along each flank, rising to the tail
  for (const s of [0, 1]) {
    const f = (u: number) => X(s ? 1 - u : u);
    a.fillStyle = '#d64a12'; a.beginPath(); a.moveTo(f(0.318), Y(-9.6)); a.lineTo(f(0.33), Y(-9.6)); a.lineTo(f(0.345), Y(6)); a.lineTo(f(0.41), Y(12.4)); a.lineTo(f(0.36), Y(12.4)); a.lineTo(f(0.322), Y(6)); a.closePath(); a.fill();
  }
  const words = (text: string, u: number, z: number, px: number, left: boolean, color = '#22252a') => {
    a.save(); a.translate(X(left ? 1 - u : u), Y(z)); a.rotate(left ? Math.PI / 2 : -Math.PI / 2); a.scale(1, -1);
    // around the hull a pixel is smaller than along it, so squeeze the letters to look right
    a.scale(H / LENGTH / 158, W / 13.2 / 158);
    a.font = `700 ${px}px "B612", "Segoe UI", sans-serif`; a.textAlign = 'center'; a.textBaseline = 'middle'; a.fillStyle = color; a.fillText(text, 0, 0); a.restore();
  };
  for (const l of [false, true]) { words('PETREL', 0.375, -3.2, 118, l); words('SV-01', 0.38, 8.4, 62, l); words('RESCUE', 0.3, -6.9, 20, l, '#b83c0c'); }
  // crew door and hatch outlines
  for (const s of [0, 1]) { const f = (u: number) => X(s ? 1 - u : u), x0 = Math.min(f(0.288), f(0.372)), w = Math.abs(f(0.372) - f(0.288)); a.strokeStyle = '#3c3f45'; a.lineWidth = 5; a.beginPath(); a.roundRect(x0, Y(-7.35), w, Y(-6.35) - Y(-7.35), 26); a.stroke(); b.strokeStyle = 'rgb(20,200,0)'; b.lineWidth = 7; b.beginPath(); b.roundRect(x0, Y(-7.35), w, Y(-6.35) - Y(-7.35), 26); b.stroke(); }
  // windows: black surround, then glass
  const pane = (pts: number[][], fill: string, line: number) => {
    for (const s of [0, 1]) {
      for (const [c, style] of [[a, fill], [b, line ? 'rgb(150,120,0)' : 'rgb(130,8,0)']] as const) {
        c.beginPath(); pts.forEach(([u, z], i) => c[i ? 'lineTo' : 'moveTo'](X(s ? 1 - u : u), Y(z))); c.closePath(); c.fillStyle = style; c.fill();
        if (line) { c.strokeStyle = style; c.lineWidth = line; c.lineJoin = 'round'; c.stroke(); }
      }
    }
  };
  pane([[0.5, -10.55], [0.42, -10.42], [0.33, -9.75], [0.325, -8.05], [0.4, -8.0], [0.5, -8.35]], '#141518', 22);
  pane([[0.494, -10.42], [0.43, -10.3], [0.405, -9.0], [0.494, -8.75]], '#07090c', 0);
  pane([[0.42, -10.25], [0.352, -9.72], [0.348, -9.0], [0.393, -8.95]], '#07090c', 0);
  pane([[0.386, -8.75], [0.347, -8.78], [0.345, -8.2], [0.39, -8.17]], '#07090c', 0);
  const t = (c: HTMLCanvasElement, srgb: boolean) => { const x = new CanvasTexture(c); x.flipY = false; x.anisotropy = 8; x.colorSpace = srgb ? SRGBColorSpace : NoColorSpace; x.wrapS = 1000; return x; };
  return { map: t(A, true), surf: t(B, false) };
}
