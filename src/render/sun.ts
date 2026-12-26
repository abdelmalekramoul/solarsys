import { AdditiveBlending, BackSide, Color, GLSL3, Matrix3, Matrix4, Mesh, Object3D, PlaneGeometry, Quaternion, ShaderMaterial, SphereGeometry, Vector3, Vector4, type IUniform } from 'three';
import { DEPTH_FRAG, DEPTH_FRAG_PARS, DEPTH_VERT, DEPTH_VERT_PARS, NOISE, STAR, WRITE_DEPTH } from './glsl.ts';
import { smoothstep } from '../core/constants.ts';
import { starTint } from '../astro/stars.ts';
import { Storms } from './storms.ts';

/** How bright the disc is next to a sunlit white wall. Kept far below the real figure so that it still fits the picture. */
export const SUN_DISC = 260;

/** Finds where the line of sight meets the Sun, exactly, however close the camera is. `C` is the centre from the camera. */
const HIT = /* glsl */ `
uniform vec3 uC; uniform float uR; uniform mat3 uToBody;
// nearest approach of the line of sight to the centre, in solar radii, measured from the centre
vec3 closest(vec3 d){ return -(uC - d * dot(d, uC)) / uR; }
`;

/** The Sun: boiling granules, sunspots, a darker edge, storms, and the corona that shows when the disc is covered. */
export class Sun {
  readonly group = new Object3D();
  readonly storms: Storms;
  private u: Record<string, IUniform>;
  private disc: Mesh;
  private corona: Mesh;
  private halo: Mesh;

  constructor(view: Record<string, IUniform>, strands: number) {
    this.u = {
      ...view, uTime: { value: 0 }, uStorm: { value: 0 }, uNearness: { value: 0 }, uClose: { value: 0 }, uFine: { value: 0 }, uRight: { value: new Vector3() }, uUp: { value: new Vector3() },
      uC: { value: new Vector3() }, uR: { value: 1 }, uToBody: { value: new Matrix3() }, uPole: { value: new Vector3(0, 1, 0) }, uTint: { value: new Color(1, 1, 1) }, uHot: { value: new Vector4() },
    };
    const ball = new SphereGeometry(1, 128, 64), rays = `${DEPTH_VERT_PARS} out vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${DEPTH_VERT} }`;
    this.disc = new Mesh(ball, new ShaderMaterial({
      glslVersion: GLSL3, uniforms: this.u, side: BackSide, vertexShader: rays,
      fragmentShader: `precision highp float; ${DEPTH_FRAG_PARS} in vec3 vW; out vec4 frag; uniform float uTime, uStorm, uNearness, uFine; ${NOISE} ${STAR} ${HIT} ${WRITE_DEPTH}
        vec2 cells(vec3 p){ vec3 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(float(x), float(y), float(z)); vec3 o = hash33(i + g); vec3 r = g + o * .8 + .1 - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
        void main(){
          vec3 d = normalize(vW), q = closest(d); float qq = dot(q, q), along = dot(d, uC);
          if (qq >= 1. || along < 0.) discard;
          float h = sqrt(1. - qq); vec3 n = q - d * h; // surface normal, world axes
          writeDepth(d * (along - h * uR));
          vec3 p = uToBody * n; float mu = h;
          vec3 limb = vec3(1.) - vec3(.45, .58, .74) * (1. - mu) - vec3(.08, .12, .1) * (1. - mu) * (1. - mu);
          // spots live in two belts either side of the equator
          float belt = smoothstep(.62, .3, abs(p.y)) * smoothstep(.05, .16, abs(p.y));
          float s = fbm(p * 5.5 + vec3(0., 3.7, uTime * 1e-5)) * .7 + vnoise(p * 23.) * .3;
          float pen = smoothstep(.60, .645, s) * belt, umb = smoothstep(.655, .69, s) * belt;
          float gran = 0., web = 0., hot = 0.;
          if (uNearness > .01) {
            vec2 c = cells(p * 260. + vec3(uStorm * .02)); vec2 c2 = cells(p * 90. + vec3(3.) + uStorm * .006);
            gran = (smoothstep(0., .28, c.y - c.x) - .72) * .42 + (smoothstep(0., .35, c2.y - c2.x) - .7) * .16; gran *= uNearness * (1. - .82 * uFine);
            // rivers of plasma dragged about by the magnetic field
            vec3 w = p * 16. + vec3(0., uStorm * .012, 0.); vec3 bend = vec3(vnoise(w), vnoise(w + 7.3), vnoise(w + 13.1)) - .5;
            web = abs(fbm(p * 34. + bend * 3.2 + uStorm * .01) - .48) * 4.5; web = 1. - smoothstep(0., .55, web);
            hot = smoothstep(.55, .78, fbm(p * 7. + bend * .8 + vec3(uStorm * .004)));
          }
          if (uFine > .01) { // seen from low down: boiling cells pulled out of shape by the flow between them
            vec3 w = p * 620. + vec3(0., uStorm * .03, 0.), e = vec3(vnoise(w), vnoise(w + 4.1), vnoise(w + 8.7)) - .5; vec3 g = p * 1250. + e * 1.9;
            vec2 c3 = cells(g + vec3(uStorm * .04)); float f = fbm(g * 3.1 + e * 2. - vec3(uStorm * .07)), f2 = fbm(p * 210. + e * .8 + vec3(uStorm * .015));
            gran += (smoothstep(.75, .1, c3.x) * .34 - .2 + (f - .47) * .95 + (f2 - .47) * 1.1) * uFine; hot += smoothstep(.6, .8, f2 * .75 + f * .3) * .5 * uFine;
          }
          float fac = smoothstep(.5, .75, fbm(p * 14. + 9.)) * belt * (1. - mu) * .5; // bright faculae near the edge
          vec3 c = vec3(1., .93, .83) * limb * (1. + gran + fac);
          c *= mix(vec3(1.), vec3(.62, .5, .4), pen); c *= mix(vec3(1.), vec3(.2, .13, .09), umb);
          // through a filter, as the eye would need from here: deep orange with bright active regions
          vec3 fire = mix(vec3(.62, .13, .015), vec3(1.35, .52, .09), clamp(.42 + gran * 1.1 + web * .32, 0., 1.)); fire = mix(fire, vec3(2.4, 1.45, .55), clamp(hot * (.35 + web * .8), 0., 1.)); fire *= mix(1., .28, umb) * mix(1., .7, pen);
          fire *= .55 + .45 * mu; fire += vec3(1.6, .5, .1) * pow(1. - mu, 4.) * .5;
          frag = vec4(star(mix(c * ${SUN_DISC.toFixed(1)} * mix(1., .006, uNearness), fire * 1.05, uNearness * uNearness)), 1.); }`,
    }));
    const shine = /* glsl */ `
      vec3 glow(vec3 d, float r, float lat, float t){
        float rays = fbm(vec3(d * 3.2 + t)) * .75 + fbm(vec3(d * 11. + t * 2. + r * .12)) * .45;
        float stream = pow(1. - abs(lat), 3.) * .8 + .45; // long streamers near the equator, short plumes at the poles
        float f = pow(1. / r, 3.4) * (.35 + rays * 1.15) * stream + pow(1. / r, 9.) * .9;
        vec3 c = vec3(1., .97, .94) * f * smoothstep(7., 3., r) * .55;
        float pr = smoothstep(.62, .8, fbm(vec3(d * 6.5 + 4. + t))); // prominences
        return c + vec3(1., .22, .16) * pr * smoothstep(.09, 0., r - 1. - .045 * pr) * 1.6 * (1. - uNearness);
      }`;
    this.corona = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
      glslVersion: GLSL3, uniforms: this.u, blending: AdditiveBlending, transparent: true, depthWrite: false,
      vertexShader: `${DEPTH_VERT_PARS} uniform vec3 uRight, uUp; out vec2 vQ; void main(){ vQ = position.xy * 7.; vec4 w = modelMatrix * vec4(0., 0., 0., 1.); w.xyz += (uRight * position.x + uUp * position.y) * 7. * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * viewMatrix * w; ${DEPTH_VERT} if (gl_Position.w > 0.) gl_Position /= gl_Position.w; /* so far away, dividing later loses precision */ }`,
      fragmentShader: `precision highp float; ${DEPTH_FRAG_PARS} in vec2 vQ; out vec4 frag; uniform float uTime, uClose, uNearness; uniform vec3 uRight, uUp, uPole; ${NOISE} ${STAR} ${shine}
        void main(){ ${DEPTH_FRAG}
          float r = length(vQ); if (r < .97 || r > 7. || uClose >= 1.) discard; vec3 d = (uRight * vQ.x + uUp * vQ.y) / r;
          frag = vec4(star(glow(d, r, dot(d, uPole), uTime * .00006) * (1. - uClose)), 1.); }`,
    }));
    // the same light worked out along each line of sight, for flights close to the surface
    this.halo = new Mesh(ball, new ShaderMaterial({
      glslVersion: GLSL3, uniforms: this.u, side: BackSide, blending: AdditiveBlending, transparent: true, depthWrite: false, vertexShader: rays,
      fragmentShader: `precision highp float; ${DEPTH_FRAG_PARS} in vec3 vW; out vec4 frag; uniform float uTime, uClose, uNearness; uniform vec3 uPole; ${NOISE} ${STAR} ${shine} ${HIT}
        void main(){ ${DEPTH_FRAG}
          vec3 d = normalize(vW), q = closest(d), me = -uC / uR; float r = length(q);
          if (dot(d, uC) < 0.) { r = length(me); q = me; }
          if (r < .9996 || r > 7.) discard;
          // low over the surface the glow hugs the horizon and the sky above turns black
          float high = length(me) - 1., low = 1. - smoothstep(.05, 1.4, high), lift = dot(d, uC) < 0. ? 1. + 2. * dot(d, normalize(me)) : (r - 1.) / max(high, 1e-4);
          vec3 e = q / r; frag = vec4(star(glow(e, max(r, 1.), dot(e, uPole), uTime * .00006) * uClose * mix(vec3(1.), vec3(.7, .36, .2), uNearness) * mix(1., .62 * exp(-2.6 * lift) + .02, low)), 1.); }`,
    }));
    this.corona.renderOrder = 5;
    this.halo.renderOrder = 4;
    this.storms = new Storms(this.u, strands);
    for (const m of [this.disc, this.corona, this.halo]) { m.frustumCulled = false; m.matrixAutoUpdate = false; m.matrixWorldAutoUpdate = false; this.group.add(m); }
    this.group.add(this.storms.group);
    this.group.matrixAutoUpdate = false;
  }

  /**
   * @param rel centre from the camera
   * @param filter dark glass of the telescope: shows the surface and its arcs from far away
   * @param tint colour of this star next to the Sun's
   * @param storm clock of the storms in seconds; it runs much faster than real solar weather so that you can watch
   */
  update(rel: Vector3, radius: number, rot: Quaternion, time: number, storm: number, right: Vector3, up: Vector3, pixel: number, filter: boolean, tint: Color, kelvin: number) {
    const u = this.u, l = rel.length(), k = radius / l, clamp = (x: number) => Math.max(0, Math.min(1, x));
    const hot = starTint(kelvin, h);
    u.uTint.value.copy(tint);
    u.uHot.value.set(1.5 * hot.r ** 1.7, 1.5 * hot.g ** 1.7, 1.5 * hot.b ** 1.7, 0.92 * smoothstep(5900, 8200, kelvin));
    u.uTime.value = time % 1e6;
    u.uStorm.value = storm % 2e4;
    u.uNearness.value = filter ? 1 : clamp((k - 0.02) / 0.12);
    u.uClose.value = filter ? 1 : clamp((k - 0.075) / 0.05);
    u.uFine.value = clamp(1.3 - (l / radius - 1) / 0.12);
    u.uRight.value.copy(right); u.uUp.value.copy(up);
    u.uC.value.copy(rel); u.uR.value = radius;
    u.uToBody.value.setFromMatrix4(m.makeRotationFromQuaternion(q.copy(rot).invert()));
    u.uPole.value.set(0, 1, 0).applyQuaternion(rot);
    this.disc.matrixWorld.makeScale(radius * 1.002, radius * 1.002, radius * 1.002).setPosition(rel);
    this.corona.matrixWorld.makeScale(radius, radius, radius).setPosition(rel);
    this.halo.matrixWorld.makeScale(radius * 7.2, radius * 7.2, radius * 7.2).setPosition(rel);
    this.halo.visible = u.uClose.value > 0;
    this.corona.visible = u.uClose.value < 1;
    this.storms.update(rel, radius, rot, filter || k > 0.03, pixel);
  }
}
const m = new Matrix4(), q = new Quaternion(), h = new Color();
