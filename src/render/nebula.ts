import { BufferAttribute, BufferGeometry, CustomBlending, Data3DTexture, GLSL3, LinearFilter, Mesh, Object3D, OneFactor, OneMinusSrcAlphaFactor, RedFormat, RepeatWrapping, ShaderMaterial, Vector2, Vector3, Vector4 } from 'three';
import { DEG, clamp, smoothstep } from '../core/constants.ts';
import { POLE, SIGHTS, TILT, type Sight } from '../astro/deep.ts';
import { LIGHT_YEAR } from '../astro/stars.ts';

/** How the sky is seen: the directions of the picture, half its size at a distance of one, and where the ship is in light-years from the Sun. */
export interface Lens { right: Vector3; up: Vector3; look: Vector3; tanX: number; tanY: number; ship: Vector3 }

const VERTEX = /* glsl */ `
uniform vec4 uBox; uniform vec2 uA, uB, uC; out vec2 vQ; // vQ: place on the nebula, 1 is its edge
void main(){ vec2 k = position.xy * .5 + .5; vQ = uA + uB * k.x + uC * k.y; gl_Position = vec4(mix(uBox.xy, uBox.zw, k), .5, 1.); }`;

/** A nebula is a volume of gas made of noise. The line of sight crosses it in steps and adds up its light and its dust. */
const CLOUD = /* glsl */ `precision highp float; precision highp sampler3D;
in vec2 vQ; out vec4 frag;
uniform sampler3D tNoise; uniform int uShape, uSteps; uniform float uSeed, uOct, uGain, uStretch, uHollow, uDust; uniform vec2 uTurn; uniform vec3 uMix; // red, teal, blue
const vec3 RED = vec3(1., .1, .085), TEAL = vec3(.1, .74, .66), BLUE = vec3(.2, .4, 1.);
float n(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return texture(tNoise, (i + f + .5) / 64.).r; }
float cloudy(vec3 p, float oct){ float a = .5, s = 0.; for (int i = 0; i < 12; i++) { float w = min(oct - float(i), 1.); if (w <= 0.) break; s += a * w * (n(p) - .5); p = p.yzx * 2.03 + 7.1; a *= .54; } return s; }
float capsule(vec2 p, vec2 a, vec2 b, float ra, float rb){ vec2 d = b - a; float t = clamp(dot(p - a, d) / dot(d, d), 0., 1.); return length(p - a - d * t) - mix(ra, rb, t); }
float bump(float x, float w){ x /= w; return exp(-x * x); }

// light in rgb, dust in a
vec4 cloud(vec3 q){
  float R = length(q); if (R > 1.3) return vec4(0.);
  vec3 s = vec3(uSeed, uSeed * 1.7, uSeed * .6), w = vec3(n(q * 1.6 + s), n(q * 1.6 + s + 9.2), n(q * 1.6 + s + 23.7)) - .5, g = q * 1.7 + s + w * 1.5;
  float low = cloudy(g, 3.), env = 1. - smoothstep(.3, 1., R + low * 1.5);
  if (uHollow > 0.) env *= smoothstep(uHollow * .5, uHollow * 1.1, length(q * vec3(1., 1., .3)) + low * .6);
  if (env < .004) return vec4(0.);
  float fine = cloudy(g * 3.7 + w * 3., uOct - 2.), rid = 1. - abs(cloudy(g * 2.1 + 31., min(uOct, 7.))) * 5.;
  float d = env * max(0., .3 + low * 1.5 + fine * 1.7); d *= .55 + 1.3 * max(rid, 0.) * max(rid, 0.);
  float lane = smoothstep(.06, .2, cloudy(q * 1.5 + s.zxy + w * 1.6, uOct) + .05 - q.z * .1) * uDust;
  float ion = exp(-R * R * 5.), side = smoothstep(-.15, .6, dot(q, vec3(.55, .75, .2)) + low * .8);
  vec3 c = RED * uMix.x * d * (1.1 - .55 * ion * uMix.y) + TEAL * uMix.y * d * (ion * 2.1 + .12) + BLUE * uMix.z * (d * .5 + env * .16) * (.35 + side * 1.4);
  return vec4(c * (1. - .75 * min(lane, 1.)), d * .5 + lane * env * 7.);
}
vec4 shell(vec3 q){
  float R = length(q); if (R > 1.3) return vec4(0.);
  vec3 s = vec3(uSeed); float low = cloudy(q * 1.8 + s, 3.), fine = cloudy(q * 6. + s * 2. + low * 3., uOct - 1.), rr = R * (1. + low * .3 + .1 * (q.y * q.y - q.z * q.z)), h = uHollow;
  float ray = cloudy(vec3(normalize(q + 1e-4) * 9. + s), 4.), belt = smoothstep(.15, .95, length(q.xy) / max(R, .01)), wall = bump(rr - h, h > .68 ? .055 : .1) * (.75 + fine * 2.6) * (.12 + 1.5 * belt), inner = (bump(rr - h * .55, .14) * (h < .55 ? 1.6 : .4) * belt + .16 * (1. - smoothstep(h * .7, h, rr))) * (.8 + fine * 2.), out1 = (1. - smoothstep(h, 1.02, rr)) * smoothstep(h * .9, h * 1.05, rr) * (.22 + ray * .9);
  float r1 = smoothstep(h - .12, h + .1, rr + fine * .15);
  vec3 c = RED * uMix.x * (max(wall, 0.) * r1 * 1.5 + max(out1, 0.)) + TEAL * uMix.y * (max(wall, 0.) * (1. - r1) * 1.7 + max(inner, 0.)) + BLUE * uMix.z * (max(inner, 0.) * .8 + bump(rr, .25) * .3);
  return vec4(c * 1.3, max(wall, 0.) * .4);
}
vec4 web(vec3 q){ // what is left of an exploded star: thin threads
  float R = length(q); if (R > 1.25) return vec4(0.);
  vec3 s = vec3(uSeed), w = vec3(n(q * 2.1 + s), n(q * 2.1 + s + 5.), n(q * 2.1 + s + 11.)) - .5; float low = cloudy(q * 1.4 + s + 3., 3.);
  float a = cloudy(q * 2.3 + w * 2.4 + s, uOct), b = cloudy(q * 3.4 - w * 2. + s * 3., uOct), k = uHollow > .8 ? 46. : 70.;
  float env = uHollow > 0. ? smoothstep(uHollow * .72, uHollow * .9, R + low * .2) * (1. - smoothstep(uHollow > .8 ? .93 : .7, 1., R + low * .5)) : 1. - smoothstep(.45, 1., R + low * 1.6);
  if (uHollow > .8) env *= smoothstep(-.05, .16, low + .25 * abs(q.x) - .06) * 1.6; // only pieces of the ring are left
  else if (uHollow > 0.) env *= .25 + 2.2 * smoothstep(-.02, .22, low);
  float t1 = exp(-abs(a) * k), t2 = exp(-abs(b) * k), core = exp(-R * R * 6.) * (.6 + a * 1.6);
  vec3 c = env * (RED * uMix.x * t1 * 3.4 + TEAL * uMix.y * t2 * 3. + TEAL * uMix.y * t1 * .3) * (uHollow > .8 ? 1. : 1.5) + (uHollow > 0. ? BLUE * uMix.z * env * (t2 * .8 + .1) : mix(BLUE, vec3(.8, .85, 1.), .3) * uMix.z * core * .7);
  return vec4(c, 0.);
}
vec4 wings(vec3 q){
  float R = length(q); if (R > 1.3) return vec4(0.);
  vec3 s = vec3(uSeed); float low = cloudy(q * 2.2 + s, 3.), fine = cloudy(q * 5. + s + low * 2., uOct - 1.), x = abs(q.x), rho = length(q.yz);
  if (uHollow > .5) { // two bubbles of dust that hide the star between them
    float d = length(vec3((x - .45) / .5, q.yz / .4)) + low * .22 + fine * .5, wall = bump(d - .9, .13), skirt = bump(q.x * .9 + low * .3, .05) * smoothstep(.95, .3, rho) * (.4 + fine * 2.);
    vec3 c = vec3(1., .62, .36) * uMix.x * wall * (1.1 + fine * 4.) + vec3(.8, .6, 1.) * uMix.z * max(skirt, 0.) + vec3(1., .8, .6) * bump(R, .1) * 2.;
    return vec4(max(c, 0.) * 1.6, wall * 3.);
  }
  float w = .07 + .62 * pow(x, .85) * (1. + low * .8), wall = bump(rho / w - .82, .3) * (.7 + fine * 3.) + .16 * smoothstep(1.05, .5, rho / w), end = (1. - smoothstep(.5, 1., R + low * .9 + fine * .4)) / (.35 + x * 1.6);
  float streak = .7 + 1.6 * cloudy(vec3(q.x * 1.6, q.yz / w * 3.) + s, 5.), waist = bump(q.x, .05) * smoothstep(.3, .1, rho);
  vec3 c = max(wall, 0.) * end * max(streak, 0.) * (mix(RED, vec3(1., .6, .4), .35) * uMix.x + TEAL * uMix.y * bump(x, .35) * 1.5 + BLUE * uMix.z * bump(x, .16) * 2.);
  return vec4(c * 1.5, waist * 14. * uDust * 4.);
}
vec4 curtain(vec3 q, float teal){ // glowing gas behind the dark clouds
  float R = length(q.xy) + cloudy(q * 1.6 + uSeed, 3.) * .8, e = (1. - smoothstep(.35, 1.02, R)) * smoothstep(.1, .3, q.z) * (1. - smoothstep(.6, .9, q.z)); if (e <= 0.) return vec4(0.);
  float f = .55 + cloudy(vec3(q.x * 5., q.y * (teal > .5 ? 4. : 1.3), q.z * 2.) + uSeed, uOct) * 1.8;
  return vec4(e * max(f, 0.) * (RED * uMix.x * mix(1.7, .9, teal) + TEAL * uMix.y * (.4 + teal * 1.8 * exp(-R * R * 2.)) + BLUE * uMix.z * .5), 0.);
}
vec4 dark(float d, float z, float fine, vec3 body, vec3 glow){ // a dark cloud with an edge that glows in the light of the stars above
  d += fine; float in1 = smoothstep(.015, -.03, d) * bump(z, .16), rim = bump(d - .008, .02) * bump(z, .12);
  return vec4(body * in1 * 9. * (.6 + fine * 7.) + glow * rim * 3.5, in1 * 42.);
}
vec4 horse(vec3 q){
  vec3 p = q * 1.15; float fine = cloudy(vec3(p.xy * 5., p.z * 2.) + uSeed, uOct) * .12, low = cloudy(vec3(p.xy * 2., 1.) + uSeed, 3.);
  float d = capsule(p.xy, vec2(.03, -.6), vec2(.03, .04), .2, .13); // neck, head, muzzle, ears, and the bank of dust they rise from
  d = min(d, capsule(p.xy, vec2(.03, .1), vec2(-.2, .02), .125, .075)); d = min(d, capsule(p.xy, vec2(-.2, .02), vec2(-.27, -.06), .075, .06)); d = min(d, capsule(p.xy, vec2(.07, .16), vec2(.1, .29), .05, .012)); d = min(d, p.y + .42 + low * .5 + .12 * sin(p.x * 3.));
  vec4 a = curtain(q, 0.) * smoothstep(-.62, -.4, q.y), b = dark(d, q.z + .1, fine, vec3(.03, .014, .009), RED * uMix.x * .5); return a + b * (1. - smoothstep(.7, 1.2, length(q.xy) + low * .8));
}
vec4 pillars(vec3 q){
  vec2 p = q.xy * 2.; float fine = cloudy(vec3(p * 5., q.z * 3.) + uSeed, uOct) * .17, low = cloudy(vec3(p * 1.5, 2.) + uSeed, 3.) * .3; p.x += low * .35;
  float d = capsule(p, vec2(-.34, -1.1), vec2(-.2, .62), .2, .085); d = min(d, capsule(p, vec2(-.2, .62), vec2(-.12, .7), .1, .05));
  d = min(d, capsule(p, vec2(.03, -1.1), vec2(.1, .16), .15, .07)); d = min(d, capsule(p, vec2(.36, -1.1), vec2(.32, -.12), .13, .05)); d = min(d, p.y + .86 + low);
  return curtain(q, 1.) + dark(d * .7, q.z + .05, fine, vec3(.12, .055, .022), vec3(1., .66, .34) * .6) * (1. - smoothstep(.7, 1.15, length(q.xy) + low));
}
vec4 ball(vec2 q){ float r = length(q), k = 1. / (1. + r * r / (uHollow * uHollow)); return vec4(vec3(1., .82, .6) * pow(k, 1.25) * (1. - smoothstep(.6, 1., r)) * .2, 0.); }
vec4 spiral(vec2 q){ // the whole of another galaxy, seen at a slant
  vec2 p = vec2(q.x, q.y / .225); float r = length(p), a = atan(p.y, p.x), low = cloudy(vec3(p * 3., 4.), min(uOct, 6.)), arm = .5 + .5 * cos(2. * a + 9.5 * log(r + .05) + low * 3.5), bulge = exp(-length(vec2(q.x, q.y * 1.7)) / .045);
  float disc = exp(-r / .27) * (1. - smoothstep(.8, 1.05, r)), lane = smoothstep(.45, .95, .5 + .5 * cos(2. * a + 9.5 * log(r + .05) + 1.3 + low * 4.)) * smoothstep(.1, .22, r) * smoothstep(.75, .45, r) * (p.y < 0. ? .8 : .35);
  vec3 c = mix(vec3(1., .78, .55), vec3(.55, .7, 1.), smoothstep(.08, .55, r)) * disc * (.35 + .9 * arm * (1. + low * 2.)) * .5 + vec3(1., .8, .56) * bulge * .9 + vec3(1., .3, .35) * disc * smoothstep(.2, .34, low) * arm * smoothstep(.2, .4, r) * .8;
  return vec4(c * (1. - .75 * lane) * .7, 0.);
}
void main(){
  vec2 q = vec2(vQ.x * uTurn.x + vQ.y * uTurn.y, vQ.y * uTurn.x - vQ.x * uTurn.y);
  if (uShape >= 6) { frag = vec4((uShape == 6 ? ball(q) : spiral(q)).rgb * uGain, 0.); return; }
  q.x /= uStretch; float r = dot(q, q); if (r > 1.69) discard;
  float z1 = sqrt(1.69 - r), h = 2. * z1 / float(uSteps); vec3 S = vec3(0.); float T = 1.;
  for (int i = 0; i < uSteps; i++) {
    vec3 p = vec3(q, -z1 + (float(i) + .5) * h);
    vec4 c = uShape == 0 ? cloud(p) : uShape == 1 ? shell(p) : uShape == 2 ? web(p) : uShape == 3 ? wings(p) : uShape == 4 ? horse(p) : pillars(p);
    float t = exp(-c.a * h); S += T * c.rgb * h * (.5 + .5 * t); T *= t; if (T < .01) break;
  }
  frag = vec4(S * uGain, 1. - T);
}`;

/** The black hole: each line of sight is bent by its gravity, step by step, and meets the glowing disc around it once, twice or never. */
const HOLE = /* glsl */ `precision highp float; precision highp sampler3D;
in vec2 vQ; out vec4 frag; uniform sampler3D tNoise; uniform float uGain, uTime;
float n(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return texture(tNoise, (i + f + .5) / 64.).r; }
void main(){
  vec2 b = vQ * 12.; float R = length(b); if (R > 14.) discard; // in radii of the black hole
  vec3 p = vec3(b, -26.), v = vec3(0., 0., 1.), N = normalize(vec3(.12, .96, -.25)), X = normalize(cross(N, vec3(0., 0., 1.))), Y = cross(N, X), S = vec3(0.); vec3 hh = cross(p, v); float h2 = dot(hh, hh), T = 1., s0 = dot(p, N);
  for (int i = 0; i < 150; i++) {
    float r = length(p); if (r < 1.) { T = 0.; break; } if (p.z > 26. && v.z > 0. || r > 40.) break;
    float dt = clamp(r * .11, .04, 2.2); v -= 1.5 * h2 * p / (r * r * r * r * r) * dt; vec3 q = p + v * dt; float s1 = dot(q, N);
    if (s0 * s1 < 0.) {
      vec3 m = mix(p, q, s0 / (s0 - s1)); float d = length(m);
      if (d > 2.4 && d < 11.) {
        float a = atan(dot(m, Y), dot(m, X)), w = uTime * 3.2 / pow(d, 1.5); vec2 e = vec2(cos(a - w), sin(a - w));
        float gas = n(vec3(e * 3.2, d * 2.6)) * .6 + n(vec3(e * 7., d * 6.5)) * .4, fall = smoothstep(2.4, 3.3, d) * pow(3.2 / d, 2.3) * (1. - smoothstep(6., 9.5, d));
        vec3 flow = normalize(cross(N, m)) * sqrt(.5 / max(d - 1., 1.)); float g = 1. / (1. + dot(flow, normalize(v))), near = pow(clamp(g, .3, 2.2), 3.) * sqrt(1. - 1. / d); // the side that comes towards us is brighter
        float I = fall * (.25 + 1.5 * gas * gas) * near * 3.2, k = min(1., fall * 1.6);
        S += T * I * mix(vec3(1., .36, .09), vec3(1., .86, .68), clamp(I * .32 * g, 0., 1.)); T *= 1. - .7 * k;
      }
    }
    s0 = s1; p = q;
  }
  float edge = smoothstep(14., 11.5, R); frag = vec4(S * uGain * edge, (1. - T) * edge);
}`;

const KIND: Record<string, number> = { cloud: 0, shell: 1, web: 2, wings: 3, horse: 4, pillars: 5, ball: 6, disc: 7 };
const ray = new Vector3(), d = new Vector3(), right = new Vector3(), north = new Vector3();

/** Clouds of gas and dust, the light of far star clusters, the Andromeda Galaxy, and the black hole in the centre of ours. */
export class Nebulae {
  readonly group = new Object3D();
  private list: { s: Sight; mesh: Mesh; u: ShaderMaterial['uniforms'] }[] = [];

  constructor() {
    const data = new Uint8Array(64 ** 3); let seed = 7;
    for (let i = 0; i < data.length; i++) { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; data[i] = seed >>> 24; }
    const noise = new Data3DTexture(data, 64, 64, 64);
    noise.format = RedFormat; noise.minFilter = noise.magFilter = LinearFilter; noise.wrapS = noise.wrapT = noise.wrapR = RepeatWrapping; noise.unpackAlignment = 1; noise.needsUpdate = true;
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]), 3)); g.setIndex([0, 1, 2, 2, 1, 3]);
    for (const s of SIGHTS) {
      const hole = s.shape === 'hole', kind = KIND[s.shape];
      if (kind === undefined && !hole) continue;
      const far = kind >= 6, [no, red = 1, teal = 0, blue = 0, stretch = 1, hollow = 0, dust = 0, turn = 0] = far ? [0, 1, 0, 0, 1, s.look[1], 0, kind === 7 ? TILT / DEG : 0] : s.look;
      const u = {
        uBox: { value: new Vector4() }, uA: { value: new Vector2() }, uB: { value: new Vector2() }, uC: { value: new Vector2() }, tNoise: { value: noise }, uGain: { value: 1 }, uTime: { value: 0 },
        uShape: { value: kind }, uSteps: { value: 12 }, uSeed: { value: (no ?? 0) * 1.37 }, uOct: { value: 4 }, uStretch: { value: stretch }, uHollow: { value: hollow }, uDust: { value: dust }, uTurn: { value: new Vector2(Math.cos(turn * DEG), Math.sin(turn * DEG)) }, uMix: { value: new Vector3(red, teal, blue) },
      };
      const mesh = new Mesh(g, new ShaderMaterial({ glslVersion: GLSL3, uniforms: u, vertexShader: VERTEX, fragmentShader: hole ? HOLE : CLOUD, depthTest: false, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor }));
      mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.renderOrder = -96; mesh.visible = false;
      this.group.add(mesh);
      this.list.push({ s, mesh, u });
    }
    this.group.matrixAutoUpdate = false;
  }

  /**
   * @param height of the picture in pixels
   * @param steps how carefully to look through the gas
   * @param scope 0 for the bare eye, 1 through the telescope
   */
  update(L: Lens, height: number, steps: number, scope: number, beta: Vector3, time: number) {
    const speed = beta.length();
    for (const { s, mesh, u } of this.list) {
      d.copy(s.at).sub(L.ship);
      const far = d.length(), size = (s.radius / LIGHT_YEAR / far) * 1.3 * Math.max(1, s.look[4] ?? 1), z = d.divideScalar(far).dot(L.look);
      mesh.visible = false;
      if (z < 0.15) continue;
      const X = d.dot(L.right) / z / L.tanX, Y = d.dot(L.up) / z / L.tanY, wx = size / z / L.tanX, wy = size / z / L.tanY, px = (wy * height) / 2;
      if (px < (s.shape === 'hole' ? 3 : 1.5)) continue;
      const x0 = Math.max(-1, X - wx), x1 = Math.min(1, X + wx), y0 = Math.max(-1, Y - wy), y1 = Math.min(1, Y + wy);
      if (x0 >= x1 || y0 >= y1) continue;
      north.copy(POLE).addScaledVector(d, -POLE.dot(d)).normalize(); right.crossVectors(d, north);
      const k = (far * LIGHT_YEAR) / s.radius, at = (x: number, y: number, out: Vector2) => { ray.copy(L.look).addScaledVector(L.right, x * L.tanX).addScaledVector(L.up, y * L.tanY); const q = k / ray.dot(d); return out.set(ray.dot(right) * q, ray.dot(north) * q); };
      mesh.visible = true;
      (u.uBox.value as Vector4).set(x0, y0, x1, y1);
      at(x0, y0, u.uA.value); at(x1, y0, u.uB.value).sub(u.uA.value); at(x0, y1, u.uC.value).sub(u.uA.value);
      const cell = (u.uC.value as Vector2).length() / (((y1 - y0) * height) / 2); // size of a pixel on the nebula
      u.uSteps.value = Math.round(clamp(steps * Math.sqrt(px / 260), 9, steps));
      u.uOct.value = clamp(Math.log2(0.3 / cell), 2, 11);
      u.uGain.value = (s.shape === 'hole' ? 1 : 0.62 * (0.4 + 0.6 * scope)) * (1 - smoothstep(0.1, 0.6, speed)) * smoothstep(1.5, 4, px);
      u.uTime.value = time % 1000;
    }
  }
}
