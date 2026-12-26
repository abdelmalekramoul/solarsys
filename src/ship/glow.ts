import { AdditiveBlending, BufferAttribute, BufferGeometry, CylinderGeometry, DoubleSide, GLSL3, LineSegments, Matrix4, Mesh, NormalBlending, PlaneGeometry, Quaternion, Scene, ShaderMaterial, SphereGeometry, Vector2, Vector3, Vector4, type IUniform, type PerspectiveCamera, type WebGLRenderer, type WebGLRenderTarget } from 'three';
import { NOISE, READ_DEPTH } from '../render/glsl.ts';
import { ENGINES, LIFTERS } from './shape.ts';

const HEAD = /* glsl */ `
precision highp float;
uniform sampler2D tDepth; uniform vec2 uRes; uniform float uTime;
${READ_DEPTH}
${NOISE}
// 1 in front of what is already drawn, fading softly where the two meet
float clear_(float z, float soft){ float d = viewDepth(texture(tDepth, gl_FragCoord.xy / uRes).r); return clamp((d - z) / soft, 0., 1.); }
`;

/** Glowing things around the ship, drawn after the air: exhaust, re-entry plasma, blown dust and speed streaks. */
export class Glow {
  readonly scene = new Scene();
  private view: Record<string, IUniform>;
  private flames: { mesh: Mesh; at: Vector3; r: number; main: boolean }[] = [];
  private plasma: Mesh;
  private dust: Mesh;
  private streaks: LineSegments;
  private fire: Mesh;
  private m = new Matrix4(); private q = new Quaternion(); private v = new Vector3(); private s = new Vector3();

  constructor(view: Record<string, IUniform>, hull: BufferGeometry, wings: BufferGeometry) {
    this.view = { ...view, uRes: { value: new Vector2(1, 1) }, uTime: { value: 0 } };
    this.scene.matrixWorldAutoUpdate = false;
    const cone = new CylinderGeometry(1, 1, 1, 40, 40, true);
    cone.translate(0, 0.5, 0).rotateX(Math.PI / 2); // runs along +z from 0 to 1
    const flame = () => new ShaderMaterial({
      glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      uniforms: { ...this.view, uP: { value: new Vector4() }, uC: { value: new Vector3() } },
      vertexShader: `uniform vec4 uP; out vec3 vN, vW; out float s; void main(){ s = position.z; float wide = mix(1. + .5 * s - 1.4 * s * s, 1. + 3.6 * pow(s, .72), uP.y); vec3 p = vec3(position.xy * max(wide, .02), position.z); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * vec3(position.xy, 0.); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `${HEAD}
      uniform vec4 uP; /* power, vacuum 0-1, seed, length in radii */ uniform vec3 uC; in vec3 vN, vW; in float s; out vec4 frag;
      void main(){ float f = abs(dot(normalize(vN), normalize(vW))); float z = -(viewMatrix * vec4(vW, 1.)).z;
        float n = vnoise(vec3(vN.xy * .7, s * 9. - uTime * 26. + uP.z)) * .5 + .75;
        float core = pow(f, mix(3.2, 2.6, uP.y)) * n;
        float fall = pow(1. - s, mix(1.4, 3.4, uP.y)) * smoothstep(0., mix(.015, .05, uP.y), s);
        float rings = mix(1. + 1.5 * pow(.5 + .5 * cos(s * uP.w * 2.4), 6.) * (1. - s), 1., uP.y);
        vec3 c = mix(uC, vec3(1., .95, .9), clamp(core * fall * 1.4 * (1. - uP.y * .7), 0., 1.));
        frag = vec4(c * core * fall * rings * uP.x * mix(7., .8, uP.y) * clear_(z, .6), 1.); }`,
    });
    for (const e of ENGINES) this.flames.push({ mesh: this.own(new Mesh(cone, flame())), at: e.p, r: e.r * 0.9, main: true });
    for (const p of LIFTERS) this.flames.push({ mesh: this.own(new Mesh(cone, flame())), at: p.clone().setY(p.y - 0.2), r: 0.29, main: false });

    const both = new BufferGeometry(), P = [hull, wings].map(g => g.getAttribute('position')), N = [hull, wings].map(g => g.getAttribute('normal')), n0 = P[0].count;
    const pos = new Float32Array((n0 + P[1].count) * 3), nor = new Float32Array(pos.length);
    pos.set(P[0].array as Float32Array); pos.set(P[1].array as Float32Array, n0 * 3); nor.set(N[0].array as Float32Array); nor.set(N[1].array as Float32Array, n0 * 3);
    both.setAttribute('position', new BufferAttribute(pos, 3)); both.setAttribute('normal', new BufferAttribute(nor, 3));
    both.setIndex([...Array.from(hull.index!.array), ...Array.from(wings.index!.array, i => i + n0)]);
    this.plasma = this.own(new Mesh(both, new ShaderMaterial({
      glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      uniforms: { ...this.view, uFlow: { value: new Vector3() }, uHot: { value: 0 } },
      vertexShader: `${NOISE} uniform vec3 uFlow; uniform float uHot, uTime; out vec3 vN, vW; out float vT, vF; void main(){ float lee = clamp(.35 - dot(normal, uFlow) * -1., 0., 1.); float n = hash13(floor(position * 3.) + floor(uTime * 24.)); vT = lee * (.35 + n); vF = max(-dot(normal, uFlow), 0.); vec3 p = position + normal * .12 - uFlow * -1. * vT * 15. * uHot; vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `${HEAD} uniform float uHot; in vec3 vN, vW; in float vT, vF; out vec4 frag; void main(){ float z = -(viewMatrix * vec4(vW, 1.)).z; float rim = 1. - abs(dot(normalize(vN), normalize(vW))); vec3 c = mix(vec3(1., .32, .07), vec3(1., .5, .75), clamp(vT, 0., 1.)); float a = vF * vF * (.35 + rim) + rim * exp(-vT * 2.2) * .16 * step(.01, vT); frag = vec4(c * a * uHot * 1.6 * clear_(z - .4, .5), 1.); }`,
    })));
    this.dust = this.own(new Mesh(new PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new ShaderMaterial({
      glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: NormalBlending, side: DoubleSide,
      uniforms: { ...this.view, uDust: { value: new Vector4() } },
      vertexShader: 'out vec2 q; out vec3 vW; void main(){ q = position.xz; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `${HEAD} uniform vec4 uDust; in vec2 q; in vec3 vW; out vec4 frag; void main(){ float r = length(q), z = -(viewMatrix * vec4(vW, 1.)).z; vec2 d = q / max(r, .001); float n = fbm(vec3(d * 5., r * 7. - uTime * 3.2)) * .8 + fbm(vec3(d * 13., r * 16. - uTime * 6.)) * .4; float a = smoothstep(1., .25, r) * smoothstep(.02, .18, r) * smoothstep(.3, .85, n); frag = vec4(uDust.rgb, a * uDust.a * clear_(z, 2.5)); }`,
    })));
    this.fire = this.own(new Mesh(new SphereGeometry(1, 48, 32), new ShaderMaterial({
      glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending,
      uniforms: { ...this.view, uAge: { value: 0 } },
      vertexShader: `${NOISE} uniform float uAge; out vec3 vN, vW, vP; void main(){ vP = position; vec3 p = position * (.75 + .5 * fbm(position * 3. + uAge * 2.)); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `${HEAD} uniform float uAge; in vec3 vN, vW, vP; out vec4 frag; void main(){ float f = abs(dot(vN, normalize(vW))), n = fbm(vP * 4. + uAge * 3.); vec3 c = mix(vec3(1., .16, .03), vec3(1., .8, .45), smoothstep(.35, .8, n + (1. - uAge) * .4)); frag = vec4(c * smoothstep(uAge * .75, 1., n + .35) * f * pow(1. - uAge, 1.4) * 14. * clear_(-(viewMatrix * vec4(vW, 1.)).z, 6.), 1.); }`,
    })));
    const N0 = 420, sp = new Float32Array(N0 * 6), end = new Float32Array(N0 * 2);
    for (let i = 0; i < N0; i++) { const x = [Math.random(), Math.random(), Math.random()]; sp.set([...x, ...x], i * 6); end[i * 2 + 1] = 1; }
    const lines = new BufferGeometry();
    lines.setAttribute('position', new BufferAttribute(sp, 3)); lines.setAttribute('end', new BufferAttribute(end, 1));
    this.streaks = new LineSegments(lines, new ShaderMaterial({
      glslVersion: GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending,
      uniforms: { ...this.view, uShift: { value: new Vector3() }, uTrail: { value: new Vector3() }, uBox: { value: 60 }, uInk: { value: new Vector4() } },
      vertexShader: 'in float end; uniform vec3 uShift, uTrail; uniform float uBox; out float a; out vec3 vW; void main(){ vec3 p = (fract(position + uShift) - .5) * uBox; float d = length(p); a = smoothstep(.5, .25, d / uBox) * smoothstep(3., 12., d) * (1. - end * .9); p += uTrail * end; vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }',
      fragmentShader: `${HEAD} uniform vec4 uInk; in float a; in vec3 vW; out vec4 frag; void main(){ frag = vec4(uInk.rgb * uInk.a * a * clear_(-(viewMatrix * vec4(vW, 1.)).z, 1.), 1.); }`,
    }));
    this.own(this.streaks);
  }
  private own<T extends Mesh | LineSegments>(o: T): T { o.frustumCulled = false; o.matrixAutoUpdate = false; o.matrixWorldAutoUpdate = false; this.scene.add(o); return o; }

  private shift = new Vector3();
  /**
   * @param ship matrix of the ship, camera-relative
   * @param o everything the glows depend on
   */
  update(ship: Matrix4, o: { time: number; dt: number; main: number; lift: number; boost: boolean; cruise: boolean; drive: string; pressure: number; heat: number; flow: Vector3; vel: Vector3; speed: number; ground: { up: Vector3; below: Vector3; height: number; color: Vector3; vacuum: boolean } | null; own: boolean; bright: number; blast: number; at: Vector3 }) {
    this.view.uTime.value = o.time % 1000;
    const vac = Math.max(0, Math.min(1, 1 - o.pressure / 45));
    for (const f of this.flames) {
      const k = f.main ? o.main : o.lift, on = k > 0.02 && o.own;
      f.mesh.visible = on;
      if (!on) continue;
      const mat = f.mesh.material as ShaderMaterial, long = (f.main ? 7 + 9 * k : 3.2 + 2.5 * k) * (1 + vac * 0.6) * (o.boost && f.main ? 1.35 : 1) * f.r * (1 + 0.04 * Math.sin(o.time * 61));
      this.q.setFromAxisAngle(this.s.set(1, 0, 0), f.main ? 0 : Math.PI / 2);
      f.mesh.matrixWorld.copy(ship).multiply(this.m.compose(f.at, this.q, this.s.set(f.r, f.r, long)));
      mat.uniforms.uP.value.set((0.25 + k) * (f.main ? 1 : 0.55), vac, f.at.x * 3 + f.at.z, long / f.r);
      if (o.cruise) mat.uniforms.uC.value.set(...(o.drive === 'star' ? [0.45, 1, 0.75] : o.drive === 'super' ? [1, 0.35, 0.8] : o.drive === 'fast' ? [0.6, 0.4, 1] : [0.25, 0.75, 1]) as [number, number, number]); else mat.uniforms.uC.value.set(0.3, 0.5, 1);
    }
    const pm = this.plasma.material as ShaderMaterial;
    this.plasma.visible = o.heat > 0.01 && o.own;
    this.plasma.matrixWorld.copy(ship);
    pm.uniforms.uFlow.value.copy(o.flow).negate(); pm.uniforms.uHot.value = Math.min(1.6, o.heat);
    this.dust.visible = !!o.ground && o.lift > 0.05 && o.ground.height < 32;
    if (o.ground && this.dust.visible) {
      const g = o.ground, k = (1 - g.height / 32) * Math.min(1, o.lift * 1.6), R = 10 + 24 * k;
      this.dust.matrixWorld.compose(this.v.copy(g.below).addScaledVector(g.up, 0.5), this.q.setFromUnitVectors(this.s.set(0, 1, 0), g.up), this.s.set(R, R, R));
      (this.dust.material as ShaderMaterial).uniforms.uDust.value.set(g.color.x, g.color.y, g.color.z, k * 0.85);
    }
    this.fire.visible = o.blast > 0;
    if (o.blast > 0) { const age = 1 - o.blast, R = 8 + 75 * Math.sqrt(age); this.fire.matrixWorld.compose(o.at, this.q.identity(), this.s.set(R, R, R)); (this.fire.material as ShaderMaterial).uniforms.uAge.value = age; }
    // specks of dust show which way you are moving; the box repeats around the camera
    const st = this.streaks.material as ShaderMaterial, sp = Math.min(o.speed, 4000), fast = Math.min(1, o.speed / 60);
    this.streaks.visible = o.speed > 4;
    this.v.copy(o.vel).normalize();
    this.shift.addScaledVector(this.v, (-Math.min(sp, 700) * o.dt) / 60);
    for (const a of ['x', 'y', 'z'] as const) this.shift[a] -= Math.floor(this.shift[a]);
    st.uniforms.uShift.value.copy(this.shift);
    st.uniforms.uTrail.value.copy(this.v).multiplyScalar(0.12 + Math.min(sp, 900) * 0.012);
    st.uniforms.uInk.value.set(0.75, 0.85, 1, fast * 0.1 * o.bright);
  }
  render(r: WebGLRenderer, target: WebGLRenderTarget, cam: PerspectiveCamera) {
    this.view.uRes.value.set(target.width, target.height);
    r.setRenderTarget(target);
    r.render(this.scene, cam);
  }
}
