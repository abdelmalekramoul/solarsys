import { DoubleSide, GLSL3, Matrix3, Matrix4, Mesh, NormalBlending, Quaternion, RingGeometry, ShaderMaterial, SphereGeometry, Vector3, Vector4, type IUniform, type Texture } from 'three';
import type { BodyDef } from '../astro/bodies.ts';
import { DEPTH_FRAG, DEPTH_FRAG_PARS, DEPTH_VERT, DEPTH_VERT_PARS, ECLIPSE, NOISE } from './glsl.ts';

const BALL = new SphereGeometry(1, 192, 96);
export const RING_IN = 74500e3, RING_OUT = 140220e3;

/** Cloud tops of a gas planet: a real map where one exists, stirred by winds that differ by latitude. */
export class Giant {
  readonly mesh: Mesh;
  readonly u: Record<string, IUniform>;
  private body: BodyDef;
  constructor(body: BodyDef, map: Texture | null, ring: Texture | null) {
    this.body = body;
    this.u = {
      tMap: { value: map }, tRing: { value: ring }, uRot: { value: new Matrix3() }, uSun: { value: new Vector3() }, uSunE: { value: new Vector3() },
      uTime: { value: 0 }, uBlock: { value: [0, 0, 0, 0].map(() => new Vector4()) }, uSunAng: { value: 0.001 }, uCenter: { value: new Vector3() }, uClose: { value: 0 },
    };
    const defines: Record<string, string> = {};
    if (map) defines.MAP = '1';
    if (ring) defines.RING = '1';
    if (body.id === 'neptune') defines.NEPTUNE = '1';
    this.mesh = new Mesh(BALL, new ShaderMaterial({
      glslVersion: GLSL3, uniforms: this.u, defines,
      vertexShader: `${DEPTH_VERT_PARS} out vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${DEPTH_VERT} }`,
      fragmentShader: `precision highp float; ${DEPTH_FRAG_PARS}
        in vec3 vP, vW; out vec4 frag; uniform sampler2D tMap, tRing; uniform mat3 uRot; uniform vec3 uSun, uSunE, uCenter; uniform float uTime, uClose; ${NOISE} ${ECLIPSE}
        const float PI_ = 3.14159265;
        float wind(float y){ return sin(y * 34.) * .6 + sin(y * 13. + 1.) * .4; }
        vec3 tops(vec3 p){
          float lat = asin(clamp(p.y, -1., 1.)), lon = atan(-p.z, p.x);
          vec2 uv = vec2(lon / 6.2831853 + .5, .5 - lat / PI_);
          vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= round(dx.x); dy.x -= round(dy.x);
          // small swirls, stretched along the wind, that keep the clouds sharp from close up
          vec3 q = vec3(p.x, p.y * 3.4, p.z); float k = .25 + .75 * uClose;
          float n1 = fbm(q * 38. + vec3(uTime * .00012 * wind(p.y), 0., 0.)) - .5, n2 = fbm(q * 170. + n1 * 5.) - .5, n3 = uClose > .02 ? fbm(q * 900. + n2 * 6.) - .5 : 0.;
          #ifdef MAP
            uv += vec2(n2 * .0045, n1 * .0035) * k;
            vec3 c = textureGrad(tMap, uv, dx, dy).rgb;
            float bump = n2 * .3 + n3 * .32 * uClose + n1 * .1;
            c *= 1. + bump * k * 1.1; c = mix(c, c * vec3(1.06, .98, .88), clamp(n1 * 1.6, -.6, .6) * k);
            #ifndef RING
              c = pow(c, vec3(1.12)) * vec3(1.04, .98, .9);
            #endif
            return c;
          #else
            float b = sin(lat * 9. + n1 * .5) * .5 + sin(lat * 21. + 2. + n1) * .25;
            #ifdef NEPTUNE
              vec3 c = mix(vec3(.30, .52, .68), vec3(.46, .68, .80), .5 + b * .28);
              float wisps = smoothstep(.66, .86, fbm(vec3(p.x * 9., p.y * 60., p.z * 9.) + uTime * 2e-5)) * smoothstep(.75, .35, abs(p.y));
              c = mix(c, vec3(.86, .92, .95), wisps * .55);
              vec2 spot = vec2(mod(lon - 1. - uTime * 1e-6 + PI_, 2. * PI_) - PI_, (lat + .35) * 2.3); c *= 1. - .3 * exp(-dot(spot, spot) * 26.);
            #else
              vec3 c = mix(vec3(.50, .73, .76), vec3(.60, .80, .82), .5 + b * .14); c = mix(c, vec3(.72, .86, .87), smoothstep(.55, 1., p.y) * .45);
            #endif
            return c * (1. + (n2 * .10 + n3 * .22 * uClose) * k);
          #endif
        }
        void main(){ ${DEPTH_FRAG}
          vec3 p = normalize(vP); vec3 N = normalize(uRot * normalize(vP / vec3(1., ${((body.squash ?? 1) ** 2).toFixed(5)}, 1.))), V = normalize(-vW);
          float nl = dot(N, uSun), nv = max(dot(N, V), 0.);
          float lit = max(nl, 0.) * smoothstep(-.02, .1, nl) + .0;
          float s = sunSeen(vW * .001, uSun);
          #ifdef RING
            // the rings throw thin curved shadows on the clouds
            vec3 pole = uRot * vec3(0., 1., 0.), rel = vW - uCenter; float dn = dot(uSun, pole), t = -dot(rel, pole) / dn;
            if (t > 0.) { float r = length(rel + uSun * t); if (r > ${RING_IN.toFixed(1)} && r < ${RING_OUT.toFixed(1)}) s *= 1. - .92 * texture(tRing, vec2((r - ${RING_IN.toFixed(1)}) / ${(RING_OUT - RING_IN).toFixed(1)}, .5)).a; }
          #endif
          vec3 c = tops(p) / PI_ * uSunE * lit * s * pow(max(nv, .02), .3) * .92;
          #ifdef RING
            c += tops(p) / PI_ * uSunE * .012 * (1. - smoothstep(-.1, .3, nl)); // ringshine on the night side
          #endif
          frag = vec4(c, 1.); }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.matrixAutoUpdate = false;
    this.mesh.matrixWorldAutoUpdate = false;
  }

  update(rel: Vector3, rot: Quaternion, time: number) {
    const R = this.body.radius;
    this.mesh.matrixWorld.compose(rel, rot, new Vector3(R, R * (this.body.squash ?? 1), R));
    this.u.uRot.value.setFromMatrix4(rm.makeRotationFromQuaternion(rot));
    this.u.uCenter.value.copy(rel);
    this.u.uTime.value = time % 1e8;
    this.u.uClose.value = Math.max(0, Math.min(1, 1.6 - (rel.length() - R) / (R * 0.6)));
  }
}
const rm = new Matrix4();

/** Saturn's rings, seen as a sheet of ice from afar. Close up, single blocks appear (see debris.ts). */
export class Rings {
  readonly mesh: Mesh;
  readonly u: Record<string, IUniform>;
  constructor(tex: Texture, planetRadius: number) {
    this.u = { tRing: { value: tex }, uSun: { value: new Vector3() }, uSunE: { value: new Vector3() }, uCenter: { value: new Vector3() }, uPole: { value: new Vector3() } };
    this.mesh = new Mesh(new RingGeometry(RING_IN, RING_OUT, 256, 8), new ShaderMaterial({
      glslVersion: GLSL3, uniforms: this.u, side: DoubleSide, transparent: true, depthWrite: false, blending: NormalBlending,
      vertexShader: `${DEPTH_VERT_PARS} out vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; ${DEPTH_VERT} }`,
      fragmentShader: `precision highp float; ${DEPTH_FRAG_PARS} in vec3 vW; out vec4 frag; uniform sampler2D tRing; uniform vec3 uSun, uSunE, uCenter, uPole; ${NOISE}
        void main(){ ${DEPTH_FRAG}
          vec3 rel = vW - uCenter; float r = length(rel), x = (r - ${RING_IN.toFixed(1)}) / ${(RING_OUT - RING_IN).toFixed(1)}; if (x < 0. || x > 1.) discard;
          vec4 t = texture(tRing, vec2(x, .5)); if (t.r > .98 && t.a < .02) discard;
          float px = fwidth(r), fine = vnoise(vec3(r / 9000., 1., 1.)) * smoothstep(9000., 2000., px) + vnoise(vec3(r / 1100., 7., 2.)) * smoothstep(1100., 250., px);
          float a = clamp(t.a * (.94 + .3 * (fine - .5 * step(px, 9000.))), 0., 1.);
          vec3 V = normalize(-vW); float sunSide = dot(uSun, uPole), eye = dot(V, uPole), mu0 = abs(sunSide), mu = max(abs(eye), .02);
          // planet's shadow across the rings
          float b = dot(rel, uSun), off = length(rel - uSun * b), sh = b < 0. ? smoothstep(${(planetRadius * 0.955).toFixed(1)}, ${(planetRadius * 0.985).toFixed(1)}, off) : 1.;
          float tau = -log(max(1. - a, .004)), c = dot(uSun, V), phase = .55 + .9 * pow(max(c, 0.), 6.) + .5 * pow(max(-c, 0.), 4.);
          float back = (1. - exp(-tau * (1. / mu + 1. / mu0))) * mu0 / (mu + mu0), thru = mu0 / max(abs(mu0 - mu), .02) * abs(exp(-tau / max(mu0, .03)) - exp(-tau / mu));
          float k = sunSide * eye > 0. ? back : thru * .55;
          vec3 ice = mix(vec3(.93, .85, .74), vec3(.98, .92, .84), t.r) * (.55 + .7 * t.r);
          float alpha = clamp(1. - exp(-tau / mu), 0., 1.);
          vec3 col = ice * uSunE * .33 * k * phase * sh * 3.4;
          frag = vec4(col / max(alpha, .02), alpha); }`,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.matrixAutoUpdate = false;
    this.mesh.matrixWorldAutoUpdate = false;
    this.mesh.renderOrder = 10;
  }
  update(rel: Vector3, rot: Quaternion) {
    this.mesh.matrixWorld.makeRotationFromQuaternion(rot).multiply(rm.makeRotationX(-Math.PI / 2)).setPosition(rel);
    this.u.uCenter.value.copy(rel);
    this.u.uPole.value.set(0, 1, 0).applyQuaternion(rot);
  }
}
