import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, GLSL3, LineBasicMaterial, LineSegments, Object3D, Points, Quaternion, ShaderMaterial, Sphere, Vector3 } from 'three';
import { DEG, clamp } from '../core/constants.ts';
import { BODIES } from '../astro/bodies.ts';
import { fromEquatorial, type Sky } from '../astro/ephemeris.ts';
import { DeepSky, levelFor, lightAt, type Bunch, type Seen } from '../astro/deep.ts';
import { LIGHT_YEAR, STARS, starTint } from '../astro/stars.ts';
import type { Lens } from './nebula.ts';
import { ASSETS } from './textures.ts';

/**
 * Every star is one point. It is drawn from where the ship is, so near stars shift and grow brighter on the way.
 * GALAXY: a star of the galaxy, eight bytes. PLACE: a star of our night sky with its measured distance. Neither: a direction and a brightness.
 */
const VERTEX = /* glsl */ `
#ifdef GALAXY
in vec2 aDir; in vec4 aData; // direction folded onto a square; distance, temperature, dust in front of it, light
#define SMALL 2.6
#else
in vec4 light;
#define SMALL 1.7
#endif
uniform float uPixel, uGain, uClear; uniform vec3 uShip; // light-years from the Sun
uniform vec3 uBeta; // velocity as a share of light speed
out vec3 vC;
// Moving very fast squeezes the sky forwards and shifts its colours. Both are real effects.
vec3 aberrate(vec3 n, out float doppler){
  float b = length(uBeta);
  if (b < 1e-4) { doppler = 1.; return n; }
  vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b);
  doppler = g * (1. + b * c);
  return normalize((n + d * ((g - 1.) * c + g * b)) / doppler);
}
void main(){
  vec3 c, n; float f;
#if defined(GALAXY)
  n = vec3(aDir, 1. - abs(aDir.x) - abs(aDir.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x < 0. ? -1. : 1., n.y < 0. ? -1. : 1.);
  float far = 32. * exp2(17. * aData.x), x = log(.43313 * pow(10., aData.y)); vec3 to = normalize(n) * far - uShip; float now = max(length(to), 8.); n = to / now;
  c = exp(vec3(.0988, -.0282, -.0687) + x * (vec3(-.6258, .1025, .9735) + x * (vec3(.1789, -.2182, -.9178) + x * (vec3(-.0015, .0872, .6535) - x * vec3(0., 0., .1954))))) * exp(aData.z * 6. * vec3(.12, 0., -.18) * (1. - uClear));
  uint h = uint(gl_VertexID) * 747796405u + 2891336453u; h = ((h >> ((h >> 28) + 4u)) ^ h) * 277803737u; // like real stars: many faint ones, a few bright ones
  f = exp2(aData.w * 12. - 6. + aData.z * 7.5 * uClear) * pow(far / now, 1.72) * .254 / (float(h >> 8) / 16777216. + .02);
#elif defined(PLACE)
  vec3 to = position - uShip; float now = max(length(to), 1.); n = to / now; c = light.rgb; f = light.w * pow(now, -1.72);
#else
  n = position; c = light.rgb; f = light.w;
#endif
  float dop; n = aberrate(normalize(n), dop); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * n, 1.); p.z = p.w * .5; gl_Position = p;
  f *= uGain * min(dop * sqrt(dop), 4.); float s = clamp(SMALL + 1.5 * log2(1. + f * 2.2), SMALL, 9.), px = s * uPixel * 1.5; gl_PointSize = max(px, 2.); f *= min(1., px * px / 4.); // a dot smaller than two pixels becomes fainter instead
  float sh = clamp((dop - 1.) * .3, -.45, .45); vC = c * vec3(1. - sh, 1., 1. + sh) * f / (s * s) * 7.;
}`;

/** A star in the telescope: its place on the picture is worked out beforehand, because the numbers of a graphics card are too coarse at a high magnification. */
const POINT = /* glsl */ `
in vec3 aAt, aTint; // place on the picture and light; colour
uniform float uPixel; out vec3 vC; out float vR, vS;
void main(){
  float f = aAt.z, s = clamp(1.8 + 1.2 * log2(1. + f * 1.6), 1.8, 8.5), px = max(s * uPixel * 1.5, 2.); vS = smoothstep(5., 70., f); vR = mix(1., 8., vS);
  gl_PointSize = px * vR; gl_Position = vec4(aAt.xy, .5, 1.); vC = aTint * f / (s * s) * 7.;
}`;
const POINT_LIGHT = /* glsl */ `precision highp float; in vec3 vC; in float vR, vS; out vec4 frag;
void main(){
  vec2 q = (gl_PointCoord * 2. - 1.) * vR; float r = dot(q, q), c = r < 1. ? exp(-r * 4.5) * (1. - r) : 0.;
  if (vS > 0.) { vec2 a = abs(q), e = max(1. - a / vR, 0.); c += vS * ((exp(-a.x * 7.) * e.y * e.y * e.y + exp(-a.y * 7.) * e.x * e.x * e.x) * .16 + exp(-sqrt(r) * 1.7) * .09 * e.x * e.y); } // the cross of light that a telescope adds to bright stars
  if (c <= 0.) discard; frag = vec4(vC * c, 1.);
}`;

/** What the telescope adds to the view: the exact direction and width, how much the deep sky has replaced the points of the wide view, and infrared. */
export interface Deep extends Lens { show: number; clear: number }

/** The galaxy file: 6 faces of a cube around the Sun with 4 x 4 cells each, so that only the stars in view are drawn. */
const MAGIC = 0x4c584147, SIDE = 4, PARTS = 6 * SIDE * SIDE;
/** Light of the galaxy's points when all of them are drawn; fewer points shine brighter to make up for it. */
const GALAXY = 0.036;

/** Light of a star or a world on the picture, slightly compressed, as the eye does. */
export const brightness = (mag: number) => 1.35 * Math.pow(10, -0.4 * mag * 0.86);

/** Black-body-like colour for a star's B-V index. */
function starColor(bv: number, out: Color): Color {
  const t = 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62)) / 100;
  const r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332);
  const g = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.12 * Math.pow(t - 60, -0.0755);
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
  const f = (v: number) => Math.pow(Math.max(0, Math.min(255, v)) / 255, 2.2);
  return out.setRGB(f(r), f(g), f(b));
}

const v = new Vector3(), c = new Color();

/** The stars in three dimensions: the ones you can fly to, 41,000 from the catalogue, the galaxy behind them, and distant worlds as points of light. */
export class Stars {
  readonly group = new Object3D();
  private shared = { uBeta: { value: new Vector3() }, uPixel: { value: 1 }, uGain: { value: 1 }, uShip: { value: new Vector3() }, uClear: { value: 0 } };
  private galaxyGain = { value: GALAXY };
  private placeGain = { value: 1 };
  private dots = new BufferGeometry();
  private dotPos = new Float32Array((BODIES.length + STARS.length) * 3);
  private dotLum = new Float32Array((BODIES.length + STARS.length) * 4);
  private lines: LineSegments | null = null;
  private galaxy: Points | null = null;
  private place: Points | null = null;
  /** Every other star, for the telescope. */
  readonly deep = new DeepSky();
  private field = new BufferGeometry();
  private fieldAt = new Float32Array(0);
  private fieldTint = new Float32Array(0);
  /** Which star each point in the telescope is. */
  private from: Bunch[] = [];
  private fromOf = new Uint16Array(0);
  private indexOf = new Uint32Array(0);
  private seen = 0;
  private points: Points;
  /** First star of each part of the galaxy, the middle of the part, and how far it reaches from there, in radians. */
  private start = new Uint32Array(PARTS + 1);
  private middle: Vector3[] = [];
  private wide: number[] = [];
  /** Bright stars with a name. Places are in light-years from the Sun. */
  names: { name: string; at: Vector3 }[] = [];
  constellations: { name: string; dir: Vector3 }[] = [];

  /** Share of the galaxy's stars to draw, 0 to 1. */
  private share: number;

  constructor(share: number) {
    this.share = share;
    this.group.matrixAutoUpdate = false;
    this.dots.setAttribute('position', new BufferAttribute(this.dotPos, 3));
    this.dots.setAttribute('light', new BufferAttribute(this.dotLum, 4));
    this.add(new Points(this.dots, this.material()), -98);
    this.points = this.add(new Points(this.field, new ShaderMaterial({ glslVersion: GLSL3, depthTest: false, depthWrite: false, blending: AdditiveBlending, uniforms: this.shared, vertexShader: POINT, fragmentShader: POINT_LIGHT })), -98);
    this.points.visible = false;
    for (let k = 0; k < PARTS; k++) {
      const f = k >> 4, y = (k >> 2) & 3, x = k & 3;
      const at = (a: number, b: number) => { const p = [0, 0, 0]; p[f >> 1] = f & 1 ? -1 : 1; p[((f >> 1) + 1) % 3] = Math.tan(((a / SIDE - 0.5) * Math.PI) / 2); p[((f >> 1) + 2) % 3] = Math.tan(((b / SIDE - 0.5) * Math.PI) / 2); return new Vector3(p[0], p[1], p[2]).normalize(); };
      const mid = at(x + 0.5, y + 0.5);
      this.middle.push(mid);
      this.wide.push(Math.max(...[0, 1, 2, 3].map(q => mid.angleTo(at(x + (q & 1), y + (q >> 1))))));
    }
    void this.loadGalaxy();
    void this.loadStars();
  }

  private add<T extends Object3D>(o: T, order: number): T {
    o.frustumCulled = false;
    o.matrixAutoUpdate = false;
    o.renderOrder = order;
    this.group.add(o);
    return o;
  }

  private material(kind?: 'GALAXY' | 'PLACE') {
    return new ShaderMaterial({
      glslVersion: GLSL3, depthTest: false, depthWrite: false, blending: AdditiveBlending, // not marked transparent, so that worlds are drawn over the stars
      defines: kind ? { [kind]: 1 } : {}, uniforms: kind ? { ...this.shared, uGain: kind === 'GALAXY' ? this.galaxyGain : this.placeGain } : this.shared, vertexShader: VERTEX,
      fragmentShader: `precision highp float; in vec3 vC; out vec4 frag; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float r = dot(q, q); if (r > 1.) discard; frag = vec4(vC * exp(-r * 4.5) * (1. - r), 1.); }`,
    });
  }

  private async loadGalaxy() {
    const raw = await (await fetch(`${ASSETS}sky/galaxy.bin`)).arrayBuffer(), head = new Uint32Array(raw, 0, 2 + PARTS + 1);
    if (head[0] !== MAGIC || head[1] !== SIDE) return;
    this.start = head.slice(2);
    const n = this.start[PARTS], shorts = new Int16Array(raw, head.byteLength), bytes = new Uint8Array(raw, head.byteLength), dir = new Int16Array(n * 2), data = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) {
      dir[i * 2] = shorts[i * 4]; dir[i * 2 + 1] = shorts[i * 4 + 1];
      for (let k = 0; k < 4; k++) data[i * 4 + k] = bytes[i * 8 + 4 + k];
    }
    this.deep.setGalaxy(dir, data);
    const g = new BufferGeometry();
    g.setAttribute('aDir', new BufferAttribute(dir, 2, true));
    g.setAttribute('aData', new BufferAttribute(data, 4, true));
    g.boundingSphere = new Sphere();
    this.galaxy = this.add(new Points(g, [this.material('GALAXY')]), -100);
  }

  private async loadStars() {
    const raw = new DataView(await (await fetch(`${ASSETS}sky/stars.bin`)).arrayBuffer()), n = Math.floor(raw.byteLength / 10);
    const pos = new Float32Array(n * 3), light = new Float32Array(n * 4), mag = new Float32Array(n), heat = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const at = i * 10, i16 = (k: number) => raw.getInt16(at + k * 2, true);
      v.set(i16(0), i16(1), i16(2)).setLength(16 * Math.pow(2, raw.getUint16(at + 6, true) / 6000)).toArray(pos, i * 3);
      const bv = raw.getUint8(at + 9) / 80 - 0.5;
      starColor(bv, c); mag[i] = raw.getUint8(at + 8) / 20 - 2; heat[i] = 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62));
      const k = 1 / (0.3 * c.r + 0.5 * c.g + 0.2 * c.b);
      light[i * 4] = c.r * k; light[i * 4 + 1] = c.g * k; light[i * 4 + 2] = c.b * k;
      light[i * 4 + 3] = brightness(raw.getUint8(at + 8) / 20 - 2) * Math.pow(v.length(), 1.72);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('light', new BufferAttribute(light, 4));
    this.place = this.add(new Points(g, this.material('PLACE')), -99);
    const sky = await (await fetch(`${ASSETS}sky/sky.json`)).json() as { names: [number, number, number, string][]; lines: number[][][]; cons: [string, number, number][] };
    const near = STARS.filter((s, k) => k && s.V + 5 * Math.log10(s.at.length() / 32.6156) < 4.6 && !s.name.endsWith(' B')).map(s => ({ name: s.name.replace(/ A$/, ''), at: s.at }));
    this.names = [...sky.names.map(([x, y, z, name]) => ({ name, at: new Vector3(x, y, z) })), ...near];
    this.deep.setCatalogue(pos, mag, heat, this.names.slice(0, sky.names.length));
    const at = (ra: number, de: number) => fromEquatorial(Math.cos(de * DEG) * Math.cos(ra * DEG), Math.cos(de * DEG) * Math.sin(ra * DEG), Math.sin(de * DEG));
    this.constellations = sky.cons.map(([name, ra, de]) => ({ name, dir: at(ra, de) }));
    const seg: number[] = [];
    for (const con of sky.lines) for (const s of con) for (let i = 0; i + 3 < s.length; i += 2) seg.push(...at(s[i], s[i + 1]).toArray(), ...at(s[i + 2], s[i + 3]).toArray());
    const lg = new BufferGeometry();
    lg.setAttribute('position', new BufferAttribute(new Float32Array(seg.map(x => x * 1e6)), 3));
    this.lines = this.add(new LineSegments(lg, new LineBasicMaterial({ color: 0x15202b, blending: AdditiveBlending, depthTest: false, depthWrite: false, toneMapped: false })), -97);
    this.lines.visible = this.wantLines;
  }

  private wantLines = false;
  showLines(on: boolean) { this.wantLines = on; }
  get linesShown() { return this.wantLines; }

  /**
   * Prepares one picture.
   * @param eye the camera from the star in the middle, metres
   * @param tanX half the width of the picture at a distance of one
   * @param deep set while the telescope is in use
   */
  update(sky: Sky, eye: Vector3, cam: Quaternion, tanX: number, tanY: number, height: number, beta: Vector3, deep: Deep | null) {
    const S = this.shared, here = S.uShip.value.copy(eye).divideScalar(LIGHT_YEAR).add(STARS[sky.home].at);
    S.uBeta.value.copy(beta);
    S.uPixel.value = height / 1000;
    const wide = 1 - (deep?.show ?? 0);
    S.uClear.value = deep?.clear ?? 0;
    this.placeGain.value = wide;
    if (this.place) this.place.visible = wide > 0;
    if (this.galaxy) this.galaxy.visible = wide > 0;
    if (this.lines) this.lines.visible = this.wantLines && wide > 0.5;
    this.points.visible = wide < 1;
    this.seen = 0;
    if (deep && wide < 1) this.project(deep, sky.home);
    STARS.forEach((s, k) => { // the stars you can fly to
      const l = sky.star(k, v).sub(eye).length(), px = ((BODIES[0].radius / l) * height) / (2 * tanY), mag = s.V + 5 * Math.log10(Math.max(l / LIGHT_YEAR, 1e-9) / 32.6156);
      this.setDot(BODIES.length + k, v.divideScalar(l), starTint(s.T, c), Math.min(brightness(mag), 400) * (k === sky.home ? 1 - clamp((px - 0.4) / 0.5, 0, 1) : wide));
    });
    this.dots.attributes.position.needsUpdate = this.dots.attributes.light.needsUpdate = true;
    if (!this.galaxy?.visible) return;
    const G = this.galaxy.geometry, fast = beta.length() > 0.05, part = this.share * (fast && this.share < 0.8 ? 0.6 : 1), reach = Math.atan(Math.hypot(tanX, tanY)) + here.length() / 64 + 0.03, ahead = v.set(0, 0, -1).applyQuaternion(cam);
    this.galaxyGain.value = (GALAXY / part) * wide * (1 - 0.8 * beta.length()); // at speed the sky ahead is squeezed together and would turn white
    G.groups.length = 0;
    for (let k = 0; k < PARTS; k++) {
      if (!fast && ahead.angleTo(this.middle[k]) > reach + this.wide[k]) continue;
      const from = this.start[k], count = Math.floor((this.start[k + 1] - from) * part), last = G.groups.at(-1);
      if (last && last.start + last.count === from) last.count += count; else G.addGroup(from, count, 0);
    }
  }

  /** Puts every star that the telescope can see on the picture. */
  private project(L: Deep, home: number) {
    const D = this.deep, half = Math.atan(L.tanY), level = levelFor(2 * half), gain = lightAt(level), { right: R, up: U, look: F, ship, tanX, tanY } = L, kx = 1 / tanX, ky = 1 / tanY, ir = L.clear > 0.5;
    D.collect(F, half, ship, ir);
    let most = 0;
    for (const { from } of D.bunches) most += from.n;
    if (this.fieldTint.length < most * 3) {
      const size = Math.ceil(most * 1.4);
      this.fieldAt = new Float32Array(size * 3); this.fieldTint = new Float32Array(size * 3); this.fromOf = new Uint16Array(size); this.indexOf = new Uint32Array(size);
      this.field.dispose();
      this.field = this.points.geometry = new BufferGeometry();
      this.field.setAttribute('aAt', new BufferAttribute(this.fieldAt, 3)); this.field.setAttribute('aTint', new BufferAttribute(this.fieldTint, 3));
    }
    let n = 0;
    this.from = D.bunches.map(b => b.from);
    D.bunches.forEach(({ from, show }, b) => {
      const { at, rgb, lum } = from, light = ir ? from.heat : lum, near = from === D.near, K = gain * show * L.show;
      for (let i = 0; i < from.n; i++) {
        const x = at[i * 3] - ship.x, y = at[i * 3 + 1] - ship.y, z = at[i * 3 + 2] - ship.z, ahead = x * F.x + y * F.y + z * F.z;
        if (ahead <= 0) continue;
        const X = ((x * R.x + y * R.y + z * R.z) / ahead) * kx, Y = ((x * U.x + y * U.y + z * U.z) / ahead) * ky;
        if (X < -1.02 || X > 1.02 || Y < -1.02 || Y > 1.02) continue;
        let f = light[i] * K;
        if (near) { if (i === home) continue; f *= Math.pow((x * x + y * y + z * z) / 1063.78, -0.62); }
        if (f < 0.012) continue;
        if (f > 90) f = 90;
        this.fieldAt[n * 3] = X; this.fieldAt[n * 3 + 1] = Y; this.fieldAt[n * 3 + 2] = f;
        this.fieldTint[n * 3] = rgb[i * 3]; this.fieldTint[n * 3 + 1] = rgb[i * 3 + 1]; this.fieldTint[n * 3 + 2] = rgb[i * 3 + 2];
        this.fromOf[n] = b; this.indexOf[n++] = i;
      }
    });
    this.seen = n;
    this.field.setDrawRange(0, n);
    for (const k of ['aAt', 'aTint']) { const a = this.field.attributes[k] as BufferAttribute; a.clearUpdateRanges(); a.addUpdateRange(0, n * 3); a.needsUpdate = true; }
  }
  /** The star nearest to a place on the picture (-1 to 1 each way), as long as it is within `reach` half heights. Bright stars are easier to hit. */
  pick(x: number, y: number, aspect: number, reach: number): Seen | null {
    let best = -1, least = 1;
    for (let i = 0; i < this.seen; i++) {
      const off = Math.hypot((this.fieldAt[i * 3] - x) * aspect, this.fieldAt[i * 3 + 1] - y) / reach, k = off - 0.07 * Math.log2(1 + this.fieldAt[i * 3 + 2] * 8);
      if (off < 1 && k < least) { least = k; best = i; }
    }
    return best < 0 ? null : { from: this.from[this.fromOf[best]], i: this.indexOf[best] };
  }

  /** A world too far away to show a disc. `flux` is its brightness on the same scale as the stars. */
  setDot(i: number, dir: Vector3, color: Color, flux: number) {
    dir.toArray(this.dotPos, i * 3);
    this.dotLum[i * 4] = color.r; this.dotLum[i * 4 + 1] = color.g; this.dotLum[i * 4 + 2] = color.b; this.dotLum[i * 4 + 3] = flux;
  }
}
