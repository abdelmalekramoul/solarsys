import { AdditiveBlending, DoubleSide, DynamicDrawUsage, GLSL3, InstancedBufferAttribute, InstancedBufferGeometry, BufferAttribute, Mesh, Object3D, Quaternion, ShaderMaterial, Vector3, type IUniform } from 'three';
import { DEPTH_FRAG, DEPTH_FRAG_PARS, DEPTH_VERT, DEPTH_VERT_PARS, NOISE, STAR } from './glsl.ts';

/** Pieces along each thread of plasma. */
const STEPS = 40;
/** Places on the Sun where a small storm can break out, spread evenly over the whole ball. */
const SPOTS = 9000, NEAR = 210;

/** Shared by threads and flashes: where a storm is, when it began and how big it is. Lengths are in solar radii. */
const STORM = /* glsl */ `
uniform float uStorm, uR, uLocal; uniform vec3 uC; uniform mat3 uToBody;
in float aEvent; in vec4 aSpot; // place and size; size 0 means: pick a new random place every time
float h1(float n){ return fract(sin(mod(n, 6283.) * 12.9898) * 43758.5453); }
float T, S, Q; vec3 Dir, T1, T2; // age 0 to 1, size, dice, place, and two directions along the surface
void storm(){
  float period = mix(24., 58., h1(aEvent + .31)) * (aSpot.w > 0. ? .5 : 1.), ph = uStorm / period + h1(aEvent + .73);
  T = fract(ph); Q = aEvent * 1.7 + mod(floor(ph), 512.) * 3.17;
  float z = h1(Q + 1.) * 2. - 1., a = h1(Q + 2.) * 6.2831853, r = sqrt(max(0., 1. - z * z));
  Dir = aSpot.w > 0. ? aSpot.xyz : vec3(r * cos(a), z, r * sin(a));
  S = aSpot.w > 0. ? aSpot.w * uLocal : .035 + .2 * pow(h1(Q + 3.), 2.6);
  vec3 e = normalize(cross(Dir, abs(Dir.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), n = cross(Dir, e); float b = h1(Q + 4.) * 6.2831853;
  T1 = e * cos(b) + n * sin(b); T2 = cross(Dir, T1);
}
vec3 place(vec3 q){ return uC + (q * uToBody) * uR; } // body axes to world axes, from the camera
`;

/**
 * Explosions and plasma arcs. Every thread is a ribbon that always faces the camera; its path is worked out on the
 * graphics card from the storm clock alone, so storms rise and fall all over the Sun without any work for the processor.
 */
export class Storms {
  readonly group = new Object3D();
  private threads: Mesh[] = [];
  private flash: Mesh;
  private spots: Float32Array;
  private localEvent: InstancedBufferAttribute;
  private localSpot: InstancedBufferAttribute;
  private per: number;
  private thin = { value: 0.001 };
  private local = { value: 1 };
  private at = new Vector3(9, 9, 9);

  constructor(u: Record<string, IUniform>, amount: number) {
    const spot = this.spots = new Float32Array(SPOTS * 3);
    for (let i = 0; i < SPOTS; i++) { const y = 1 - (2 * (i + 0.5)) / SPOTS, r = Math.sqrt(1 - y * y), a = i * 2.399963; spot.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3); }
    const mat = new ShaderMaterial({
      glslVersion: GLSL3, uniforms: { ...u, uThin: this.thin, uLocal: this.local }, side: DoubleSide, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `${DEPTH_VERT_PARS} ${STORM}
        in float aThread, aKind; uniform float uThin; out vec2 vQ; out float vA, vHeat, vSeed, vBody;
        float show, age;
        vec3 path(float u){
          float r1 = h1(aThread * 91.7 + Q), r2 = h1(aThread * 57.3 + Q + 5.), r3 = h1(aThread * 23.9 + Q + 9.);
          if (aKind < .5) { // an arc: plasma leaves one foot, climbs over the top along the magnetic field, and rains down on the other
            age = clamp(T * 1.22 - .2 * r3, 0., 1.);
            float an = 3.14159265 * u, s = sin(an), W = S * mix(.45, .95, h1(Q + 5.)), up = smoothstep(0., .32, age) * (1. - .3 * smoothstep(.6, 1., age));
            float y = pow(max(s, 0.), .82) * S * mix(.72, 1.25, r1) * up, spread = S * .42 * (.12 + s);
            float x = -cos(an) * W * (.82 + .36 * r2) + (r2 - .5) * spread, z = (h1(Q + 6.) - .5) * 1.1 * y + (r1 - .5) * spread + sin(u * 9.4 + uStorm * 1.1 + aThread * 41.) * S * .035 * s;
            y += sin(u * 13. - uStorm * .8 + aThread * 17.) * S * .02 * s;
            float head = age * 2.45; show = smoothstep(head, head - .14, u) * smoothstep(head - 1.62, head - 1.15, u);
            return normalize(Dir + T1 * x + T2 * z) * (1. + y);
          }
          // an explosion: threads thrown out in every direction, slowed by gravity until they fall back
          float H = S * mix(.25, 1.35, r1 * r1), life = .3 + .62 * sqrt(H / (S * 1.35)); age = T / life;
          float s = age - .24 * (1. - u), a = r2 * 6.2831853, far = 4. * H * mix(.05, .8, r3);
          show = step(0., s) * step(s, 1.) * u * u * step(.0001, T);
          s = clamp(s, 0., 1.); vec3 out_ = T1 * cos(a) + T2 * sin(a);
          return normalize(Dir + out_ * far * s) * (1. + 4. * H * s * (1. - s));
        }
        void main(){
          storm();
          float u = position.x; vec3 p0 = place(path(max(u - .012, 0.))), p1 = place(path(min(u + .012, 1.))), p = place(path(u));
          float r = h1(aThread * 7.7 + Q + 2.), body = aKind < .5 && aThread < 3.5 ? 1. : 0.; // the first threads of an arc are thick and dim: the cloud the bright ones run through
          float wide = S * uR * (body > .5 ? (.09 + .07 * r) * (.55 + .45 * sin(3.14159 * u)) : aKind < .5 ? .022 + .036 * r : (.02 + .04 * r) * (.3 + u)), far = length(p), w = max(wide, far * uThin);
          vec3 side = cross(p1 - p0, p); side /= max(length(side), 1e-6);
          p += side * position.y * w;
          vQ = vec2(u, position.y); vSeed = aThread * 13. + Q; vA = show * min(1., wide / w) * (body > .5 ? .62 : aKind < .5 ? .8 : 1.2); vBody = body;
          vHeat = body > .5 ? .22 : aKind < .5 ? .25 + .55 * h1(Q + 8.) * r : 1.1 - .85 * clamp(age, 0., 1.);
          if (vA <= 0.001) { gl_Position = vec4(0., 0., -9., 1.); return; }
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); ${DEPTH_VERT}
        }`,
      fragmentShader: `precision highp float; ${DEPTH_FRAG_PARS} in vec2 vQ; in float vA, vHeat, vSeed, vBody; out vec4 frag; uniform float uStorm; ${NOISE} ${STAR}
        void main(){ ${DEPTH_FRAG}
          float n = vnoise(vec3(vQ.x * 17. - uStorm * 1.5, vSeed, vQ.y * 1.3)) * .65 + vnoise(vec3(vQ.x * 53. - uStorm * 3.1, vSeed + 9., vQ.y * 2.6)) * .35;
          if (vBody > .5) n = n * .45 + fbm(vec3(vQ.x * 9. - uStorm * .9, vSeed, vQ.y * 2.2)) * .75;
          float soft = max(exp(-vQ.y * vQ.y * 3.4) - .034, 0.), heat = clamp(vHeat * (.35 + n) + soft * .22 - .12, 0., 1.);
          vec3 c = mix(vec3(1., .13, .015), vec3(1., .62, .2), smoothstep(.15, .75, heat)); c = mix(c, vec3(1., .93, .75), smoothstep(.72, 1., heat));
          frag = vec4(star(c * soft * vA * (.25 + 1.5 * n * n + heat * .9) * 1.15), 1.); }`,
    });
    // storms anywhere on the ball
    const arcs = Math.round(170 * amount), blasts = Math.round(70 * amount), A = 16, B = 26, ev: number[] = [], th: number[] = [], kind: number[] = [];
    for (let e = 0; e < arcs; e++) for (let i = 0; i < A; i++) { ev.push(e + 1); th.push(i + 1); kind.push(0); }
    for (let e = 0; e < blasts; e++) for (let i = 0; i < B; i++) { ev.push(arcs + e + 1); th.push(i + 1); kind.push(1); }
    this.threads.push(this.own(new Mesh(this.ribbons(ev, th, kind), mat)));
    // small ones close to the camera
    this.per = 10;
    const slots = Math.round(NEAR * Math.min(1, amount)), le: number[] = [], lt: number[] = [], lk: number[] = [];
    for (let e = 0; e < slots; e++) for (let i = 0; i < this.per; i++) { le.push(0); lt.push(i + 1); lk.push(e % 4 === 0 ? 1 : 0); }
    const near = this.ribbons(le, lt, lk);
    this.localEvent = near.getAttribute('aEvent') as InstancedBufferAttribute; this.localSpot = near.getAttribute('aSpot') as InstancedBufferAttribute;
    this.localEvent.setUsage(DynamicDrawUsage); this.localSpot.setUsage(DynamicDrawUsage);
    this.threads.push(this.own(new Mesh(near, mat)));

    const quad = new InstancedBufferGeometry();
    quad.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); quad.setIndex([0, 1, 2, 0, 2, 3]);
    quad.setAttribute('aEvent', new InstancedBufferAttribute(new Float32Array(Array.from({ length: blasts }, (_, e) => arcs + e + 1)), 1));
    quad.setAttribute('aSpot', new InstancedBufferAttribute(new Float32Array(blasts * 4), 4));
    quad.instanceCount = blasts;
    this.flash = this.own(new Mesh(quad, new ShaderMaterial({
      glslVersion: GLSL3, uniforms: { ...u, uLocal: this.local }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      vertexShader: `${DEPTH_VERT_PARS} ${STORM} uniform vec3 uRight, uUp; out vec2 vQ; out float vK, vT;
        void main(){ storm(); vec3 p = place(Dir * (1. + S * .12)); vQ = position.xy; vT = T; vK = smoothstep(0., .012, T) * exp(-T * 13.) * smoothstep(-.05, .22, dot(Dir * uToBody, normalize(-p)));
          float size = S * uR * (.55 + 2.2 * T); p += (uRight * position.x + uUp * position.y) * size - normalize(p) * min(size, .5 * length(p)); /* in front of the surface it sits on */ gl_Position = vK < .004 ? vec4(0., 0., -9., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.); ${DEPTH_VERT} }`,
      fragmentShader: `precision highp float; ${DEPTH_FRAG_PARS} in vec2 vQ; in float vK, vT; out vec4 frag; ${NOISE} ${STAR}
        void main(){ ${DEPTH_FRAG} float r = length(vQ); if (r > 1.) discard; float n = vnoise(vec3(vQ / max(r, .01) * 4., vT * 20.)); float g = pow(1. - r, 2.2) * (.7 + .6 * n) + exp(-r * r * 60.) * 2.;
          frag = vec4(star(mix(vec3(1., .45, .12), vec3(1., .95, .85), clamp(g, 0., 1.)) * g * vK * 5.5), 1.); }`,
    })));
    this.flash.renderOrder = 7;
  }

  private ribbons(ev: number[], th: number[], kind: number[]): InstancedBufferGeometry {
    const g = new InstancedBufferGeometry(), pos = new Float32Array((STEPS + 1) * 6), idx: number[] = [];
    for (let i = 0; i <= STEPS; i++) { pos.set([i / STEPS, -1, 0, i / STEPS, 1, 0], i * 6); if (i < STEPS) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    g.setAttribute('position', new BufferAttribute(pos, 3)); g.setIndex(idx);
    const add = (name: string, d: Float32Array, n: number) => g.setAttribute(name, new InstancedBufferAttribute(d, n));
    add('aEvent', new Float32Array(ev), 1); add('aThread', new Float32Array(th), 1); add('aKind', new Float32Array(kind), 1); add('aSpot', new Float32Array(ev.length * 4), 4);
    g.instanceCount = ev.length;
    return g;
  }
  private own(o: Mesh) { o.frustumCulled = false; o.matrixAutoUpdate = false; o.matrixWorldAutoUpdate = false; o.renderOrder = 6; this.group.add(o); return o; }

  update(rel: Vector3, radius: number, rot: Quaternion, on: boolean, pixel: number) {
    const high = rel.length() / radius - 1, close = on && high < 0.5;
    this.threads[0].visible = this.flash.visible = on;
    this.threads[1].visible = close;
    this.thin.value = pixel * 0.75;
    if (!close) return;
    this.local.value = Math.min(1, Math.max(0.001, (0.5 - high) / 0.3));
    // hand the small storms to the places nearest to the camera
    const p = v.copy(rel).negate().applyQuaternion(q.copy(rot).invert()).normalize();
    if (p.distanceTo(this.at) < 0.012) return;
    this.at.copy(p);
    const s = this.spots, slots = this.localEvent.count / this.per, best: { i: number; d: number }[] = [];
    const cap = Math.cos(Math.min(1.2, 2.2 * Math.sqrt((slots * 1.25) / SPOTS)));
    for (let i = 0; i < SPOTS; i++) { const d = s[i * 3] * p.x + s[i * 3 + 1] * p.y + s[i * 3 + 2] * p.z; if (d > cap) best.push({ i, d }); }
    best.sort((a, b) => b.d - a.d);
    // a place keeps its slot kind: every fourth place explodes, the others make arcs
    const kinds: [number[], number[]] = [[], []];
    for (const b of best) kinds[b.i % 4 === 0 ? 1 : 0].push(b.i);
    for (let e = 0; e < slots; e++) {
      const i = kinds[e % 4 === 0 ? 1 : 0].shift() ?? -1;
      for (let k = 0; k < this.per; k++) {
        const n = e * this.per + k;
        this.localEvent.setX(n, 1000 + i);
        if (i < 0) this.localSpot.setXYZW(n, 0, 0, -1, 1e-7);
        else this.localSpot.setXYZW(n, s[i * 3], s[i * 3 + 1], s[i * 3 + 2], 0.01 + 0.034 * ((i * 0.618034) % 1) ** 2);
      }
    }
    this.localEvent.needsUpdate = this.localSpot.needsUpdate = true;
  }
}
const v = new Vector3(), q = new Quaternion();
