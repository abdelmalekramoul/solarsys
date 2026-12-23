import { BufferAttribute, BufferGeometry, Color, DoubleSide, FrontSide, GLSL3, Matrix3, Matrix4, Mesh, MeshBasicMaterial, ShaderMaterial, Vector3, Vector4, type IUniform, type Texture } from 'three';
import { AIR, DEPTH_FRAG, DEPTH_FRAG_PARS, DEPTH_VERT, DEPTH_VERT_PARS, SHADOW } from './glsl.ts';
import { pixel } from './textures.ts';

/** How one part of a built object looks. `lamp` picks the brightness slot that drives its glow. */
export interface Look { color: number; rough?: number; metal?: number; glow?: number; lamp?: 0 | 1 | 2 | 3 }

/** Collects simple shapes into one mesh, so that a whole ship or base costs a single draw. */
export class Kit {
  private pos: number[] = []; private nor: number[] = []; private uv: number[] = []; private tint: number[] = []; private surf: number[] = []; private idx: number[] = [];
  private c = new Color(); private v = new Vector3(); private n3 = new Matrix3();

  add(g: BufferGeometry, look: Look, m: Matrix4 = new Matrix4()): this {
    const p = g.getAttribute('position'), n = g.getAttribute('normal'), t = g.getAttribute('uv'), base = this.pos.length / 3;
    this.n3.getNormalMatrix(m);
    this.c.set(look.color);
    const flip = m.determinant() < 0;
    for (let i = 0; i < p.count; i++) {
      this.v.fromBufferAttribute(p, i).applyMatrix4(m); this.pos.push(this.v.x, this.v.y, this.v.z);
      this.v.fromBufferAttribute(n, i).applyMatrix3(this.n3).normalize(); this.nor.push(this.v.x, this.v.y, this.v.z);
      this.uv.push(t ? t.getX(i) : 0, t ? t.getY(i) : 0);
      this.tint.push(this.c.r, this.c.g, this.c.b);
      this.surf.push(look.rough ?? 0.6, look.metal ?? 0, look.glow ?? 0, look.lamp ?? 0);
    }
    const ix = g.index;
    const count = ix ? ix.count : p.count;
    for (let i = 0; i < count; i += 3) {
      const a = base + (ix ? ix.getX(i) : i), b = base + (ix ? ix.getX(i + 1) : i + 1), c = base + (ix ? ix.getX(i + 2) : i + 2);
      if (flip) this.idx.push(a, c, b); else this.idx.push(a, b, c);
    }
    return this;
  }
  build(): BufferGeometry {
    const g = new BufferGeometry();
    const f = (a: number[], n: number) => new BufferAttribute(new Float32Array(a), n);
    g.setAttribute('position', f(this.pos, 3)); g.setAttribute('normal', f(this.nor, 3)); g.setAttribute('uv', f(this.uv, 2));
    g.setAttribute('tint', f(this.tint, 3)); g.setAttribute('surf', f(this.surf, 4));
    g.setIndex(this.idx);
    return g;
  }
}

const VERT = /* glsl */ `
${DEPTH_VERT_PARS}
in vec3 tint; in vec4 surf;
out vec3 vW, vN, vTint, vP; out vec4 vSurf; out vec2 vUv;
void main(){
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
    M = M * instanceMatrix;
  #endif
  vec4 w = M * vec4(position, 1.);
  vW = w.xyz; vN = mat3(M) * normal; vTint = tint; vSurf = surf; vUv = uv; vP = position;
  gl_Position = projectionMatrix * viewMatrix * w;
  ${DEPTH_VERT}
}`;

/** Sunlight, sky and ground reflected by painted metal, glass and tiles (GGX), with real shadows. */
const FRAG = /* glsl */ `
precision highp float;
${DEPTH_FRAG_PARS}
in vec3 vW, vN, vTint, vP; in vec4 vSurf; in vec2 vUv;
out vec4 frag;
uniform sampler2D tPaint, tSurf;
uniform vec3 uSunDir, uSunLight, uSunRaw, uUp, uGround, uInside, uAround; // uAround: glow of the fluid when flying inside a world
uniform vec4 uCap;      // world below: cosine of its edge, light bounce, inside air, near-shadow on
uniform vec4 uGlow;
uniform vec3 uLampPos, uLampDir; uniform float uLampOn;
${AIR}
${SHADOW}
float shipShadow(vec3 w, vec3 N, float sl){
  if (uCap.w < .5) return 1.;
  if (uShadowInfo.x > .5) return sunShadow(w, N, sl);
  vec3 p = (uShadowM[0] * vec4(w + N * uShadowSize.x * uShadowInfo.z * (1.2 + 2.2 * sl), 1.)).xyz, e = abs(p - .5);
  return max(e.x, e.y) > .485 ? 1. : shadowTap(tShadow0, p, 2e-5);
}
void main(){
  ${DEPTH_FRAG}
  vec3 V = normalize(-vW), N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 base = vTint; float rough = vSurf.x, metal = vSurf.y;
  #ifdef PAINT
    vec4 pt = texture(tPaint, vUv); base *= pt.rgb;
    vec3 sf = texture(tSurf, vUv).rgb; rough = sf.g; metal = sf.b;
    float h = sf.r; vec3 dx = dFdx(vW), dy = dFdy(vW), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
    vec2 dH = vec2(dFdx(h), dFdy(h)) * .02; vec3 gr = sign(det) * (dH.x * r1 + dH.y * r2); N = normalize(abs(det) * N - gr);
  #endif
  vec3 F0 = mix(vec3(.04), base, metal), diff = base * (1. - metal);
  float a = max(rough * rough, .003), nv = max(dot(N, V), .02);
  // what surrounds us: the ground below, the sky or black space above
  vec3 sky = vec3(0.), P = vW * .001;
  float muS = dot(uUp, uSunDir);
  if (uCap.z > 0.) sky = uSunRaw * uAir.w * skyLight(muS, length(P - uAirCenter) - uAir.y) * uCap.z;
  vec3 ground = uGround * (uSunLight * max(muS, 0.) + sky);
  float dn = -dot(N, uUp), cap = uCap.x;
  float gw = clamp((dn + 1. - cap) / (2. - cap), 0., 1.); gw *= gw * uCap.y;
  vec3 amb = mix(sky, ground, gw) + uInside + uAround;
  vec3 R = reflect(-V, N); float edge = -dot(R, uUp) - cap;
  vec3 mir = mix(sky * (1. + .8 * exp(-abs(dot(R, uUp)) * 5.)), ground, smoothstep(-rough - .01, rough + .01, edge) * step(.001, uCap.y)) + uInside * .6 + uAround;
  vec3 col = vec3(0.);
  float nl = dot(N, uSunDir);
  if (nl > 0.) {
    vec3 S = uSunLight * shipShadow(vW, N, 1. - nl);
    vec3 H = normalize(uSunDir + V); float nh = max(dot(N, H), 0.), d = nh * nh * (a * a - 1.) + 1., D = a * a / (PI_ * d * d), k = a * .5;
    vec3 F = F0 + (1. - F0) * pow(1. - max(dot(H, V), 0.), 5.);
    float G = 1. / ((nl * (1. - k) + k) * (nv * (1. - k) + k) * 4.);
    col += S * nl * (diff / PI_ * (1. - F) + F * min(D * G, 260.));
  }
  if (uLampOn > 0.) { vec3 l = uLampPos - vW; float d = length(l); l /= d; col += diff / PI_ * max(dot(N, l), 0.) * uLampOn * smoothstep(.86, .97, dot(-l, uLampDir)) * 900. / (d * d + 40.) * vec3(1., .95, .85); }
  vec3 Fe = F0 + (max(vec3(1. - rough), F0) - F0) * pow(1. - nv, 5.);
  col += amb / PI_ * diff * (1. - Fe) + mir / PI_ * Fe;
  int l = int(vSurf.w + .5); float gl = l == 0 ? uGlow.x : l == 1 ? uGlow.y : l == 2 ? uGlow.z : uGlow.w;
  col += vTint * vSurf.z * gl;
  frag = vec4(min(col, vec3(500.)), 1.);
}`;

/** Shared by everything man-made (and rocks): filled in once per frame by the world view. */
export function solidUniforms(air: Record<string, IUniform>, shadow: Record<string, IUniform>): Record<string, IUniform> {
  return {
    ...air, ...shadow,
    uSunDir: { value: new Vector3(1, 0, 0) }, uSunLight: { value: new Color() }, uSunRaw: { value: new Color() }, uUp: { value: new Vector3(0, 1, 0) }, uGround: { value: new Color() }, uAround: { value: new Color(0, 0, 0) },
    uCap: { value: new Vector4(1, 0, 0, 0) }, uLampPos: { value: new Vector3() }, uLampDir: { value: new Vector3(0, 0, -1) }, uLampOn: { value: 0 },
  };
}

export interface SolidOptions { paint?: { map: Texture; surf: Texture }; glow?: Vector4; both?: boolean; inside?: Color }
export function solidMaterial(shared: Record<string, IUniform>, o: SolidOptions = {}): ShaderMaterial {
  return new ShaderMaterial({
    glslVersion: GLSL3, vertexShader: VERT, fragmentShader: FRAG, side: o.both ? DoubleSide : FrontSide, defines: o.paint ? { PAINT: '1' } : {},
    uniforms: { ...shared, tPaint: { value: o.paint?.map ?? pixel(255, 255, 255) }, tSurf: { value: o.paint?.surf ?? pixel(128, 128, 0) }, uGlow: { value: o.glow ?? new Vector4(1, 0, 0, 0) }, uInside: { value: o.inside ?? new Color(0, 0, 0) } },
  });
}

const depthOnly = new MeshBasicMaterial({ colorWrite: false, side: DoubleSide });
/** A mesh and its twin in the shadow pictures. Their places are set together. */
export class Solid {
  readonly mesh: Mesh; readonly shadow: Mesh;
  constructor(g: BufferGeometry, m: ShaderMaterial) {
    this.mesh = new Mesh(g, m); this.shadow = new Mesh(g, depthOnly);
    for (const o of [this.mesh, this.shadow]) { o.frustumCulled = false; o.matrixAutoUpdate = false; o.matrixWorldAutoUpdate = false; o.userData.keep = true; }
  }
  place(m: Matrix4) { this.mesh.matrixWorld.copy(m); this.shadow.matrixWorld.copy(m); }
  show(on: boolean, shadow = on) { this.mesh.visible = on; this.shadow.visible = shadow; }
}
