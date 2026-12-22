import { AdditiveBlending, GLSL3, Mesh, Object3D, PlaneGeometry, ShaderMaterial, SphereGeometry, Vector3 } from 'three';
import { DEPTH_FRAG, DEPTH_FRAG_PARS, DEPTH_VERT, DEPTH_VERT_PARS, NOISE } from './glsl.ts';

/** How bright the disc is next to a sunlit white wall. Kept far below the real figure so that it still fits the picture. */
export const SUN_DISC = 260;

/** The Sun: boiling granules, sunspots, a darker edge, and the corona that shows when the disc is covered. */
export class Sun {
  readonly group = new Object3D();
  private u = { uTime: { value: 0 }, uTint: { value: new Vector3(1, 1, 1) }, uNearness: { value: 0 }, uRight: { value: new Vector3() }, uUp: { value: new Vector3() } };
  private disc: Mesh;
  private corona: Mesh;

  constructor() {
    this.disc = new Mesh(new SphereGeometry(1, 128, 64), new ShaderMaterial({
      glslVersion: GLSL3, uniforms: this.u,
      vertexShader: `${DEPTH_VERT_PARS} out vec3 vP, vN, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * position); gl_Position = projectionMatrix * viewMatrix * w; ${DEPTH_VERT} }`,
      fragmentShader: `precision highp float; ${DEPTH_FRAG_PARS} in vec3 vP, vN, vW; out vec4 frag; uniform float uTime, uNearness; ${NOISE}
        vec2 cells(vec3 p){ vec3 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(float(x), float(y), float(z)); vec3 o = hash33(i + g); vec3 r = g + o * .8 + .1 - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
        void main(){ ${DEPTH_FRAG}
          vec3 p = normalize(vP); float mu = clamp(dot(normalize(vN), normalize(-vW)), 0., 1.);
          vec3 limb = vec3(1.) - vec3(.45, .58, .74) * (1. - mu) - vec3(.08, .12, .1) * (1. - mu) * (1. - mu);
          // spots live in two belts either side of the equator
          float belt = smoothstep(.62, .3, abs(p.y)) * smoothstep(.05, .16, abs(p.y));
          float s = fbm(p * 5.5 + vec3(0., 3.7, uTime * 1e-5)) * .7 + vnoise(p * 23.) * .3;
          float pen = smoothstep(.60, .645, s) * belt, umb = smoothstep(.655, .69, s) * belt;
          float gran = 0.;
          if (uNearness > .01) { vec2 c = cells(p * 260. + vec3(uTime * .0035)); vec2 c2 = cells(p * 90. + vec3(3.) + uTime * .0008); gran = (smoothstep(0., .28, c.y - c.x) - .72) * .42 + (smoothstep(0., .35, c2.y - c2.x) - .7) * .16; gran *= uNearness; }
          float fac = smoothstep(.5, .75, fbm(p * 14. + 9.)) * belt * (1. - mu) * .5; // bright faculae near the edge
          vec3 c = vec3(1., .93, .83) * limb * (1. + gran + fac);
          c *= mix(vec3(1.), vec3(.62, .5, .4), pen); c *= mix(vec3(1.), vec3(.2, .13, .09), umb);
          c = mix(c, c * vec3(1.08, .82, .52), uNearness * .55);
          frag = vec4(c * ${SUN_DISC.toFixed(1)} * mix(1., .006, uNearness), 1.); }`,
    }));
    this.corona = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
      glslVersion: GLSL3, uniforms: this.u, blending: AdditiveBlending, transparent: true, depthWrite: false,
      vertexShader: `${DEPTH_VERT_PARS} uniform vec3 uRight, uUp; out vec2 vQ; void main(){ vQ = position.xy * 7.; vec4 w = modelMatrix * vec4(0., 0., 0., 1.); w.xyz += (uRight * position.x + uUp * position.y) * 7. * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * viewMatrix * w; ${DEPTH_VERT} if (gl_Position.w > 0.) gl_Position /= gl_Position.w; /* so far away, dividing later loses precision */ }`,
      fragmentShader: `precision highp float; ${DEPTH_FRAG_PARS} in vec2 vQ; out vec4 frag; uniform float uTime, uNearness; ${NOISE}
        void main(){ ${DEPTH_FRAG}
          float r = length(vQ); if (r < .97 || r > 7.) discard; vec2 d = vQ / r; float t = uTime * .00006;
          float rays = fbm(vec3(d * 3.2, t)) * .75 + fbm(vec3(d * 11., t * 2. + r * .12)) * .45;
          float stream = pow(abs(d.x), 3.) * .8 + .45; // long streamers near the equator, short plumes at the poles
          float f = pow(1. / r, 3.4) * (.35 + rays * 1.15) * stream + pow(1. / r, 9.) * .9;
          f *= smoothstep(7., 3., r);
          vec3 c = vec3(1., .97, .94) * f * .55;
          float a = atan(vQ.y, vQ.x), pr = smoothstep(.62, .8, fbm(vec3(d * 6.5, 4. + t))) ; // prominences
          c += vec3(1., .22, .16) * pr * smoothstep(.09, 0., r - 1. - .045 * pr) * 1.6;
          frag = vec4(c * mix(1., .4, uNearness), 1.); }`,
    }));
    this.corona.renderOrder = 5;
    for (const m of [this.disc, this.corona]) { m.frustumCulled = false; m.matrixAutoUpdate = false; m.matrixWorldAutoUpdate = false; this.group.add(m); }
    this.group.matrixAutoUpdate = false;
  }

  update(rel: Vector3, radius: number, time: number, right: Vector3, up: Vector3) {
    const near = Math.max(0, Math.min(1, (radius / rel.length() - 0.02) / 0.12));
    this.u.uTime.value = time % 1e6;
    this.u.uNearness.value = near;
    this.u.uRight.value.copy(right);
    this.u.uUp.value.copy(up);
    for (const m of [this.disc, this.corona]) m.matrixWorld.makeScale(radius, radius, radius).setPosition(rel);
  }
}
