import { BoxGeometry, CanvasTexture, Color, CylinderGeometry, Matrix4, SRGBColorSpace, SphereGeometry, Vector4, type BufferGeometry, type IUniform } from 'three';
import { Kit, Solid, solidMaterial, type Look } from '../render/solid.ts';
import { M } from './shape.ts';

/** Where the pilot's eyes are, in ship axes. */
export const EYE = { x: 0, y: 1.02, z: -8.05 };

const PANEL: Look = { color: 0x33373d, rough: 0.72 }, TRIM: Look = { color: 0x1b1d20, rough: 0.85 }, SKIN: Look = { color: 0x9a9c98, rough: 0.7 }, STEEL: Look = { color: 0x9ea2a8, rough: 0.35, metal: 1 };

/** A bar between two points. */
function bar(k: Kit, a: number[], b: number[], w: number, h: number, look: Look) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]), yaw = Math.atan2(d[0], d[2]), pitch = -Math.asin(d[1] / l);
  const m = M((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2).multiply(new Matrix4().makeRotationY(yaw)).multiply(new Matrix4().makeRotationX(pitch));
  k.add(new BoxGeometry(w, h, l), look, m);
}

function room(): BufferGeometry {
  const k = new Kit();
  // windows run between a sill and a roof rail; posts carry the roof
  const sill = [[-1.02, 0.62, -6.9], [-1.02, 0.6, -8.35], [-0.86, 0.55, -9.15], [-0.42, 0.52, -9.62], [0.42, 0.52, -9.62], [0.86, 0.55, -9.15], [1.02, 0.6, -8.35], [1.02, 0.62, -6.9]];
  const roof = [[-0.78, 1.62, -6.9], [-0.74, 1.62, -7.95], [-0.62, 1.58, -8.45], [-0.34, 1.52, -8.78], [0.34, 1.52, -8.78], [0.62, 1.58, -8.45], [0.74, 1.62, -7.95], [0.78, 1.62, -6.9]];
  for (let i = 0; i < 7; i++) { bar(k, sill[i], sill[i + 1], 0.11, 0.08, SKIN); bar(k, roof[i], roof[i + 1], 0.1, 0.09, SKIN); }
  for (const i of [1, 2, 3, 4, 5, 6]) bar(k, sill[i], roof[i], i === 3 || i === 4 ? 0.05 : 0.075, 0.05, SKIN);
  for (const i of [1, 2, 3, 4, 5, 6]) bar(k, sill[i], roof[i], i === 3 || i === 4 ? 0.028 : 0.045, 0.075, TRIM);
  // roof, back wall, floor and side walls
  k.add(new BoxGeometry(1.56, 0.05, 1.95), SKIN, M(0, 1.67, -7.85, 0.02));
  k.add(new BoxGeometry(2.3, 2.6, 0.06), SKIN, M(0, 0.4, -6.88));
  k.add(new BoxGeometry(2.3, 0.05, 3.0), TRIM, M(0, -0.45, -8.2));
  for (const s of [-1, 1]) {
    k.add(new BoxGeometry(0.06, 1.1, 1.6), SKIN, M(s * 1.07, 0.06, -7.6));
    k.add(new BoxGeometry(0.06, 1.1, 1.15), SKIN, M(s * 0.98, 0.0, -8.75, 0, s * 0.28));
    // side consoles with knobs and lit keys
    k.add(new BoxGeometry(0.4, 0.5, 1.5), PANEL, M(s * 0.82, 0.0, -7.85));
    k.add(new BoxGeometry(0.36, 0.02, 1.42), TRIM, M(s * 0.82, 0.26, -7.85));
    for (let i = 0; i < 18; i++) { const x = s * (0.72 + (i % 3) * 0.1), z = -8.4 + Math.floor(i / 3) * 0.17; if ((i * 7) % 5 < 2) k.add(new CylinderGeometry(0.018, 0.022, 0.035, 14), STEEL, M(x, 0.285, z)); else k.add(new BoxGeometry(0.055, 0.02, 0.04), { color: [0xffb050, 0x7dd3a0, 0xdfe6ea][i % 3], rough: 0.5, glow: 0.35 }, M(x, 0.275, z)); }
  }
  // dashboard: a hood, a face that holds three screens, and rows of switches
  k.add(new BoxGeometry(1.86, 0.03, 0.62), TRIM, M(0, 0.605, -9.24, -0.16));
  k.add(new BoxGeometry(1.86, 0.05, 0.05), TRIM, M(0, 0.655, -8.94));
  k.add(new BoxGeometry(1.8, 0.5, 0.05), PANEL, M(0, 0.425, -9.03, -0.3));
  k.add(new BoxGeometry(1.74, 0.08, 0.3), PANEL, M(0, 0.15, -8.82, 0.1));
  for (let i = 0; i < 22; i++) { const x = -0.8 + i * 0.076; k.add(new BoxGeometry(0.03, 0.012, 0.05), { color: i % 5 === 0 ? 0xff9a3c : 0xcfd6dc, rough: 0.5, glow: i % 5 === 0 ? 0.6 : 0.18 }, M(x, 0.198, -8.78, 0.1)); }
  k.add(new BoxGeometry(0.34, 0.5, 0.9), PANEL, M(0, -0.18, -8.55));
  // overhead switches
  k.add(new BoxGeometry(0.62, 0.05, 0.7), PANEL, M(0, 1.63, -8.2, 0.1));
  for (let i = 0; i < 35; i++) { const x = -0.24 + (i % 7) * 0.08, z = -8.45 + Math.floor(i / 7) * 0.12; k.add(new BoxGeometry(0.035, 0.02, 0.035), { color: [0xdfe6ea, 0x7dd3a0, 0xffb050][(i * 5) % 3], rough: 0.5, glow: (i * 11) % 4 ? 0.12 : 0.7 }, M(x, 1.6, z, 0.1)); }
  // grab rails
  for (const s of [-1, 1]) bar(k, [s * 0.52, 1.5, -8.5], [s * 0.6, 1.52, -7.5], 0.025, 0.025, STEEL);
  return k.build();
}
function stick(): BufferGeometry {
  const k = new Kit();
  k.add(new CylinderGeometry(0.05, 0.065, 0.05, 20), TRIM, M(0, 0.02, 0));
  k.add(new CylinderGeometry(0.012, 0.014, 0.12, 12), STEEL, M(0, 0.08, 0));
  k.add(new CylinderGeometry(0.02, 0.024, 0.13, 16), { color: 0x141516, rough: 0.6 }, M(0, 0.19, 0));
  k.add(new SphereGeometry(0.027, 18, 12), { color: 0x141516, rough: 0.5 }, M(0, 0.262, -0.006, 0, 0, 0, 1, 0.9, 1.25));
  k.add(new CylinderGeometry(0.007, 0.007, 0.012, 10), { color: 0xd23a1e, rough: 0.4 }, M(0.008, 0.288, 0));
  return k.build();
}
function lever(): BufferGeometry {
  const k = new Kit();
  k.add(new BoxGeometry(0.022, 0.16, 0.03), STEEL, M(0, 0.08, 0));
  k.add(new CylinderGeometry(0.024, 0.024, 0.11, 18), { color: 0x141516, rough: 0.55 }, M(0, 0.17, 0, 0, 0, Math.PI / 2));
  k.add(new CylinderGeometry(0.0245, 0.0245, 0.02, 18), { color: 0xd9480f, rough: 0.45 }, M(0, 0.17, 0, 0, 0, Math.PI / 2));
  return k.build();
}

export const SCREEN = { w: 1536, h: 384 };
/** The inside of the ship: windows, dashboard, three working screens, stick and throttle. */
export class Cockpit {
  readonly parts: Solid[];
  readonly canvas = document.createElement('canvas');
  readonly ink: CanvasRenderingContext2D;
  private tex: CanvasTexture;
  private inside = new Color(0.02, 0.022, 0.026);
  private m = new Matrix4();
  private base = { stick: M(0.74, 0.27, -8.32), lever: M(-0.72, 0.27, -8.3) };
  private glow = new Vector4(1, 0, 0, 0);

  constructor(shared: Record<string, IUniform>) {
    this.canvas.width = SCREEN.w; this.canvas.height = SCREEN.h;
    this.ink = this.canvas.getContext('2d')!;
    this.tex = new CanvasTexture(this.canvas);
    this.tex.colorSpace = SRGBColorSpace; this.tex.anisotropy = 8;
    const mat = solidMaterial(shared, { inside: this.inside, glow: this.glow, both: true });
    // the screens: one glowing sheet, cut into three
    const k = new Kit(), g = new BoxGeometry(1.7, 0.36, 0.004), uv = g.getAttribute('uv');
    for (let i = 0; i < uv.count; i++) if (i < 16 || i > 19) uv.setXY(i, 0, 0);
    k.add(g, { color: 0xffffff, rough: 0.12, glow: 1 }, M(0, 0.445, -8.997, -0.3));
    const face = solidMaterial(shared, { inside: this.inside, glow: this.glow });
    face.uniforms.tScreen = { value: this.tex };
    face.fragmentShader = face.fragmentShader.replace('uniform vec4 uGlow;', 'uniform vec4 uGlow; uniform sampler2D tScreen;').replace('vec3 base = vTint;', 'vec3 base = vec3(.012);').replace('col += vTint * vSurf.z * gl;', 'vec3 px = texture(tScreen, vUv).rgb; col += px * uGlow.x * .9;');
    this.parts = [new Solid(room(), mat), new Solid(stick(), mat), new Solid(lever(), mat), new Solid(k.build(), face)];
  }
  touch() { this.tex.needsUpdate = true; }
  /** @param light average brightness outside, so that lamps and screens stay readable by day and gentle by night */
  update(ship: Matrix4, c: { pitch: number; yaw: number; roll: number; throttle: number }, light: number) {
    this.glow.x = 0.05 + light;
    this.inside.setRGB(0.13, 0.137, 0.15).multiplyScalar(0.05 + light);
    this.parts[0].place(ship); this.parts[3].place(ship);
    this.parts[1].place(this.m.copy(ship).multiply(this.base.stick).multiply(M(0, 0, 0, c.pitch * 0.28, -c.yaw * 0.3, -c.roll * 0.3)));
    this.parts[2].place(this.m.copy(ship).multiply(this.base.lever).multiply(M(0, 0, 0, 0.5 - c.throttle * 1.0)));
  }
  show(on: boolean) { for (const p of this.parts) p.show(on, on); }
}
