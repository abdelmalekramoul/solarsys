import { BackSide, GLSL3, Mesh, Quaternion, ShaderMaterial, SphereGeometry, Vector3, Vector4, type IUniform } from 'three';
import { smoothstep } from '../core/constants.ts';
import type { BodyDef } from '../astro/bodies.ts';
import { NOISE } from './glsl.ts';

/** Number of nested shells of plasma or gas around the camera. */
const SHELLS = 7;

/**
 * The view from inside the Sun or a gas planet. There are no surfaces in there, only glowing or murky fluid, so it is
 * drawn as shells of noise around the camera, each a few times wider than the last. Flying shifts the near shells quickly
 * and the far ones slowly, which gives a sense of speed at a metre a second and at the speed of light alike.
 */
export class Deep {
  readonly mesh: Mesh;
  private u: Record<string, IUniform> = {
    uShell: { value: Array.from({ length: SHELLS }, () => new Vector4()) }, uUp: { value: new Vector3() }, uCold: { value: new Vector3() }, uWarm: { value: new Vector3() }, uHot: { value: new Vector3() },
    uLook: { value: new Vector4() }, uSky: { value: new Vector4() }, uT: { value: 0 }, uFlash: { value: new Vector4() },
  };
  /** Average light around the camera, for lighting the ship. */
  readonly light = new Vector3();
  private last = new Vector3();

  constructor() {
    this.mesh = new Mesh(new SphereGeometry(1, 32, 16), new ShaderMaterial({
      glslVersion: GLSL3, uniforms: this.u, side: BackSide, depthTest: false, depthWrite: false, defines: { SHELLS },
      vertexShader: 'out vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(position * 100., 1.); }',
      fragmentShader: `precision highp float; in vec3 vD; out vec4 frag; ${NOISE}
        uniform vec4 uShell[SHELLS]; // place in the noise, and strength
        uniform vec3 uUp, uCold, uWarm, uHot; uniform vec4 uLook; /* contrast, stretch along the vertical, glow from below, fine sparks */ uniform vec4 uSky, uFlash; uniform float uT;
        void main(){
          vec3 d = normalize(vD); float up = dot(d, uUp), sum = 0., k = 0., fine = 0.;
          for (int i = 0; i < SHELLS; i++) {
            if (uShell[i].w <= 0.) continue;
            vec3 p = uShell[i].xyz + d * 2.6; p -= uUp * dot(d, uUp) * 2.6 * uLook.y;
            vec3 b = vec3(vnoise(p * .9 + uT * .11), vnoise(p * .9 + 5.7 - uT * .09), vnoise(p * .9 + 11.3)) - .5;
            float n = vnoise(p * 1.7 + b * 2.2) * .55 + vnoise(p * 3.9 + b * 3.1 + uT * .2) * .3 + vnoise(p * 8.7 - b * 2.) * .15;
            sum += n * uShell[i].w; k += uShell[i].w; fine += pow(max(1. - abs(n - .5) * 9., 0.), 3.) * uShell[i].w;
          }
          float n = sum / max(k, .001); fine /= max(k, .001);
          float h = clamp(.5 + (n - .5) * uLook.x - up * uLook.z, 0., 1.4);
          vec3 c = mix(uCold, uWarm, smoothstep(.1, .55, h)); c = mix(c, uHot, smoothstep(.5, 1.1, h)); c += uHot * fine * uLook.w;
          // near the top some daylight still falls in from above
          c += uSky.rgb * (.35 + .65 * n) * smoothstep(-.9, 1., up) * uSky.w;
          c += vec3(.75, .8, 1.) * uFlash.w * smoothstep(.3, .75, n) * pow(max(dot(d, uFlash.xyz), 0.), 5.);
          frag = vec4(c, 1.); }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.matrixAutoUpdate = this.mesh.matrixWorldAutoUpdate = false;
    this.mesh.renderOrder = -100;
  }

  /**
   * @param from camera from the centre of the world, in the world's own axes
   * @param x share of the radius, 0 at the centre
   * @param day sunlight at the cloud tops above, 0 to 1
   */
  update(b: BodyDef, from: Vector3, x: number, rot: Quaternion, day: Vector3, now: number, storm: number, dt: number) {
    const u = this.u, speed = Math.min(1e12, from.distanceTo(this.last) / Math.max(dt, 1e-3));
    this.last.copy(from);
    let size = 140;
    (u.uShell.value as Vector4[]).forEach((s, i) => {
      // a shell that rushes past faster than the eye can follow fades out
      const slow = 1 - smoothstep(0.8, 3.5, (speed * 0.05) / size), wrap = (v: number) => { const c = v / size; return c - 512 * Math.floor(c / 512); };
      s.set(wrap(from.x), wrap(from.y), wrap(from.z), (i === SHELLS - 1 ? 1 : slow) * (0.6 + i * 0.12));
      // directions are given in world axes, so turn the offset the same way
      v.set(s.x - 256, s.y - 256, s.z - 256).applyQuaternion(rot); s.x = v.x; s.y = v.y; s.z = v.z;
      size *= i === 0 ? 9 : 13;
    });
    u.uUp.value.copy(from).normalize().applyQuaternion(rot);
    u.uT.value = storm % 5000;
    const L = u.uLook.value as Vector4, cold = u.uCold.value as Vector3, warm = u.uWarm.value as Vector3, hot = u.uHot.value as Vector3, sky = u.uSky.value as Vector4;
    const blend = (list: [number, number[], number[], number[], number[]][]) => { // colours at set depths, mixed in between
      let i = 0;
      while (i < list.length - 2 && list[i + 1][0] > x) i++;
      const a = list[i], z = list[i + 1], k = 1 - smoothstep(z[0], a[0], x), mix = (o: Vector3, n: 1 | 2 | 3) => o.fromArray(a[n]).lerp(w.fromArray(z[n]), k);
      mix(cold, 1); mix(warm, 2); mix(hot, 3);
      L.fromArray(a[4]).lerp(w4.fromArray(z[4]), k);
    };
    sky.set(0, 0, 0, 0);
    (u.uFlash.value as Vector4).w = 0;
    if (b.kind === 'star') {
      blend([
        [1, [0.42, 0.07, 0.008], [1.15, 0.36, 0.05], [2.1, 1.15, 0.4], [2.6, 0.45, 0.16, 0.12]],
        [0.74, [0.85, 0.24, 0.03], [1.5, 0.66, 0.16], [2.3, 1.5, 0.7], [2.2, 0.35, 0.12, 0.15]],
        [0.6, [1.25, 0.6, 0.18], [1.8, 1.15, 0.5], [2.3, 1.8, 1.1], [1.5, -0.2, 0.1, 0.25]],
        [0.28, [1.5, 1.05, 0.55], [1.95, 1.6, 1.1], [2.3, 2.1, 1.8], [1.4, 0, 0.08, 0.35]],
        [0.1, [0.3, 0.46, 1.05], [0.75, 1.05, 1.7], [1.7, 1.95, 2.3], [2.1, 0, 0.05, 0.8]],
        [0, [0.22, 0.36, 1.15], [0.6, 0.95, 1.8], [1.8, 2.05, 2.5], [2.4, 0, 0, 1.1]],
      ]);
    } else {
      const T: Record<string, [number[], number[], number[]]> = {
        jupiter: [[0.30, 0.09, 0.02], [1.0, 0.42, 0.12], [1.5, 1.0, 0.55]], saturn: [[0.28, 0.13, 0.03], [0.95, 0.56, 0.2], [1.45, 1.15, 0.7]],
        uranus: [[0.02, 0.16, 0.2], [0.14, 0.62, 0.66], [0.75, 1.3, 1.25]], neptune: [[0.015, 0.06, 0.24], [0.1, 0.32, 0.85], [0.6, 1.0, 1.5]],
      };
      const [a, m, h] = T[b.id] ?? T.jupiter, s = (c: number[], k: number) => c.map(n => n * k);
      blend([
        [1, s(a, 0.02), s(a, 0.05), s(a, 0.09), [2.2, 0.35, 0.05, 0]],
        [0.985, s(a, 0.1), s(a, 0.25), s(m, 0.22), [2.6, 0.4, 0.22, 0]],
        [0.9, s(a, 0.6), s(m, 0.45), s(m, 1), [2.6, 0.3, 0.22, 0.08]],
        [0.7, a, m, h, [2.3, 0.1, 0.16, 0.25]],
        [0.25, m, h, s(h, 1.35), [1.9, 0, 0.1, 0.5]],
        [0, s(h, 0.8), s(h, 1.1), s(h, 1.6), [2.2, 0, 0, 0.9]],
      ]);
      const deep = (1 - x) * b.radius, k = Math.exp(-deep / 260e3), c = color(b.color);
      sky.set(c.x * day.x, c.y * day.y, c.z * day.z, k);
      // now and then a slow flicker of lightning in the dark below the clouds
      const beat = Math.floor(now / 3.7), r = (n: number) => { const q = Math.sin((beat + n) * 91.7) * 43758.5453; return q - Math.floor(q); }, f = now / 3.7 - beat;
      if (r(0) > 0.45 && x > 0.93) (u.uFlash.value as Vector4).set(r(1) - 0.5, r(2) - 0.8, r(3) - 0.5, 0).normalize().setW(1.6 * smoothstep(0, 0.06, f) * Math.exp(-f * 9) * smoothstep(0.93, 0.97, x) * (1 - k));
    }
    this.light.copy(warm).lerp(hot, 0.25);
    this.light.x += sky.x * sky.w * 0.5; this.light.y += sky.y * sky.w * 0.5; this.light.z += sky.z * sky.w * 0.5;
  }
}
const v = new Vector3(), w = new Vector3(), w4 = new Vector4();
/** Rough linear colour from a hex number. */
const color = (n: number) => new Vector3(((n >> 16) / 255) ** 2.2, (((n >> 8) & 255) / 255) ** 2.2, ((n & 255) / 255) ** 2.2);

