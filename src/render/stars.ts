import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, GLSL3, LineBasicMaterial, LineSegments, Matrix3, Matrix4, Mesh, Object3D, Points, ShaderMaterial, Vector3 } from 'three';
import { DEG } from '../core/constants.ts';
import { BODIES } from '../astro/bodies.ts';
import { fromEquatorial } from '../astro/ephemeris.ts';
import { ASSETS, loadInto, mapTexture } from './textures.ts';

/** Moving very fast squeezes the sky forwards and shifts its colours. Both are real effects. */
const ABERRATION = /* glsl */ `
uniform vec3 uBeta; // velocity as a share of light speed
vec3 aberrate(vec3 n, out float doppler){
  float b = length(uBeta);
  if (b < 1e-4) { doppler = 1.; return n; }
  vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b);
  doppler = g * (1. + b * c);
  return normalize((n + d * ((g - 1.) * c + g * b)) / doppler);
}
`;

/** Black-body-like colour for a star's B-V index. */
function starColor(bv: number, out: Color): Color {
  const t = 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62)) / 100;
  const r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332);
  const g = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.12 * Math.pow(t - 60, -0.0755);
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
  const f = (v: number) => Math.pow(Math.max(0, Math.min(255, v)) / 255, 2.2);
  return out.setRGB(f(r), f(g), f(b));
}

/** The night sky: 41,000 catalogued stars, the Milky Way, and distant worlds as points of light. */
export class Stars {
  readonly group = new Object3D();
  readonly shared = { uBeta: { value: new Vector3() }, uPixel: { value: 1 }, uGain: { value: 1 } };
  private dots: BufferGeometry;
  private dotPos = new Float32Array(BODIES.length * 3);
  private dotLum = new Float32Array(BODIES.length * 4);
  private lines: LineSegments | null = null;
  private milky: ShaderMaterial;
  names: { name: string; dir: Vector3 }[] = [];
  constellations: { name: string; dir: Vector3 }[] = [];

  constructor() {
    this.group.matrixAutoUpdate = false;
    const quad = new BufferGeometry();
    quad.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    const mw = mapTexture(true);
    loadInto(mw, `${ASSETS}sky/milkyway.webp`).catch(() => {});
    const a = fromEquatorial(1, 0, 0), b = fromEquatorial(0, 1, 0), c = fromEquatorial(0, 0, 1);
    this.milky = new ShaderMaterial({
      glslVersion: GLSL3, depthTest: false, depthWrite: false,
      uniforms: { ...this.shared, tSky: { value: mw }, uInv: { value: new Matrix4() }, uToEq: { value: new Matrix3().set(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z) }, uTan: { value: new Vector3() } },
      vertexShader: `uniform mat4 uInv; uniform vec3 uTan; out vec3 vDir; void main(){ vDir = mat3(uInv) * vec3(position.xy * uTan.xy, -1.); gl_Position = vec4(position.xy, .5, 1.); }`,
      fragmentShader: `precision highp float; in vec3 vDir; out vec4 frag; uniform sampler2D tSky; uniform mat3 uToEq; uniform float uGain; ${ABERRATION}
        void main(){ float dop; vec3 n = normalize(vDir);
          // undo the squeeze to find which part of the sky is seen here
          float b = length(uBeta); if (b > 1e-4) { vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b), k = g * (1. - b * c); n = normalize((n + d * ((g - 1.) * c - g * b)) / k); dop = 1. / k; } else dop = 1.;
          vec3 e = uToEq * n; vec2 uv = vec2(.5 - atan(e.y, e.x) / 6.2831853, .5 - asin(clamp(e.z, -1., 1.)) / 3.14159265);
          vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= round(dx.x); dy.x -= round(dy.x);
          vec3 c = textureGrad(tSky, uv, dx, dy).rgb;
          frag = vec4(max(c - .0035, 0.) * vec3(.92, .96, 1.08) * .05 * uGain * min(dop * dop * dop, 12.), 1.); }`,
    });
    const back = new Mesh(quad, this.milky);
    back.renderOrder = -100;
    this.dots = new BufferGeometry();
    this.dots.setAttribute('position', new BufferAttribute(this.dotPos, 3));
    this.dots.setAttribute('light', new BufferAttribute(this.dotLum, 4));
    this.add(back);
    this.add(new Points(this.dots, this.pointMaterial()), -98);
    void this.load();
  }

  private add(o: Object3D, order = -100) {
    o.frustumCulled = false;
    o.matrixAutoUpdate = false;
    o.renderOrder = order;
    this.group.add(o);
  }

  private pointMaterial() {
    return new ShaderMaterial({
      glslVersion: GLSL3, depthTest: false, depthWrite: false, blending: AdditiveBlending, uniforms: this.shared, // not marked transparent, so that worlds are drawn over the stars
      vertexShader: `in vec4 light; uniform float uPixel, uGain; out vec3 vC; ${ABERRATION}
        void main(){ float dop; vec3 n = aberrate(normalize(position), dop); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * n, 1.); p.z = p.w * .5; gl_Position = p;
          float f = light.w * uGain * min(dop * dop * dop, 20.); float s = clamp(1.7 + 1.5 * log2(1. + f * 2.2), 1.7, 9.); gl_PointSize = s * uPixel * 1.5;
          vec3 c = light.rgb; float sh = clamp((dop - 1.) * .55, -.8, .8); c = c * vec3(1. - sh, 1., 1. + sh);
          vC = c * f / (s * s) * 7.; }`,
      fragmentShader: `precision highp float; in vec3 vC; out vec4 frag; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float r = dot(q, q); if (r > 1.) discard; frag = vec4(vC * exp(-r * 4.5) * (1. - r), 1.); }`,
    });
  }

  private async load() {
    const raw = new Int16Array(await (await fetch(`${ASSETS}sky/stars.bin`)).arrayBuffer()), n = raw.length / 4;
    const pos = new Float32Array(n * 3), light = new Float32Array(n * 4), v = new Vector3(), c = new Color();
    const dirs: Vector3[] = [];
    for (let i = 0; i < n; i++) {
      fromEquatorial(raw[i * 4] / 32767, raw[i * 4 + 1] / 32767, raw[i * 4 + 2] / 32767, v).normalize();
      v.toArray(pos, i * 3);
      if (i < 400) dirs.push(v.clone());
      const p = raw[i * 4 + 3] & 0xffff, mag = (p >> 8) / 20 - 2, bv = (p & 255) / 80 - 0.5;
      starColor(bv, c);
      const k = 1 / (0.3 * c.r + 0.5 * c.g + 0.2 * c.b);
      light[i * 4] = c.r * k; light[i * 4 + 1] = c.g * k; light[i * 4 + 2] = c.b * k;
      light[i * 4 + 3] = 1.35 * Math.pow(10, -0.4 * mag * 0.86); // slightly compressed, as the eye does
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('light', new BufferAttribute(light, 4));
    this.add(new Points(g, this.pointMaterial()), -99);
    const sky = await (await fetch(`${ASSETS}sky/sky.json`)).json() as { names: [number, string][]; lines: number[][][]; cons: [string, number, number][] };
    this.names = sky.names.filter(([i]) => dirs[i]).map(([i, name]) => ({ name, dir: dirs[i] }));
    const at = (ra: number, de: number) => fromEquatorial(Math.cos(de * DEG) * Math.cos(ra * DEG), Math.cos(de * DEG) * Math.sin(ra * DEG), Math.sin(de * DEG));
    this.constellations = sky.cons.map(([name, ra, de]) => ({ name, dir: at(ra, de) }));
    const seg: number[] = [];
    for (const con of sky.lines) for (const s of con) for (let i = 0; i + 3 < s.length; i += 2) seg.push(...at(s[i], s[i + 1]).toArray(), ...at(s[i + 2], s[i + 3]).toArray());
    const lg = new BufferGeometry();
    lg.setAttribute('position', new BufferAttribute(new Float32Array(seg.map(x => x * 1e6)), 3));
    this.lines = new LineSegments(lg, new LineBasicMaterial({ color: 0x15202b, blending: AdditiveBlending, depthTest: false, depthWrite: false, toneMapped: false }));
    this.lines.visible = this.wantLines;
    this.add(this.lines, -97);
  }

  /** Leaves only the worlds: through a strong telescope the field is too narrow for stars. */
  only(worlds: boolean) { this.group.children.forEach((c, i) => { if (i !== 1) c.visible = !worlds && (c !== this.lines || this.wantLines); }); }

  private wantLines = false;
  showLines(on: boolean) { this.wantLines = on; if (this.lines) this.lines.visible = on; }
  get linesShown() { return this.wantLines; }

  setView(inv: Matrix4, tanX: number, tanY: number) {
    this.milky.uniforms.uInv.value.copy(inv);
    this.milky.uniforms.uTan.value.set(tanX, tanY, 0);
  }

  /** A world too far away to show a disc. `flux` is its brightness on the same scale as the stars. */
  setDot(i: number, dir: Vector3, color: Color, flux: number) {
    dir.toArray(this.dotPos, i * 3);
    this.dotLum[i * 4] = color.r; this.dotLum[i * 4 + 1] = color.g; this.dotLum[i * 4 + 2] = color.b; this.dotLum[i * 4 + 3] = flux;
  }
  flushDots() { this.dots.attributes.position.needsUpdate = true; this.dots.attributes.light.needsUpdate = true; }
}
