import { Color, FloatType, HalfFloatType, LinearFilter, RGBAFormat, Vector2, Vector3, Vector4, WebGLRenderTarget, type IUniform, type WebGLRenderer } from 'three';
import type { AirModel, BodyDef } from '../astro/bodies.ts';
import { Pass } from './fullscreen.ts';
import { AIR } from './glsl.ts';

const table = (w: number, h: number, type: typeof FloatType | typeof HalfFloatType = HalfFloatType) =>
  new WebGLRenderTarget(w, h, { type, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, generateMipmaps: false });

/**
 * Sunlight in air. Three small tables are worked out once for each planet: how much light survives a path,
 * how much light bounces more than once, and how bright the whole sky is for the ground.
 */
export class Air {
  private transmit = table(256, 64);
  private multi = table(32, 32);
  private sky = table(64, 1);
  private body: BodyDef | null = null;
  readonly uniforms: Record<string, IUniform> = {
    uAir: { value: new Vector4(0, 6371, 6471, 1) },
    uAirCenter: { value: new Vector3() },
    uRay: { value: new Vector3() }, uMie: { value: new Vector3() }, uMieAbs: { value: new Vector3() }, uMieG: { value: new Vector3() }, uOzone: { value: new Vector3() },
    uAirH: { value: new Vector2(8, 1.2) },
    uSunSize: { value: 0.00465 },
    tTransmit: { value: this.transmit.texture }, tMulti: { value: this.multi.texture }, tSkyLight: { value: this.sky.texture },
  };
  private passT = new Pass(AIR + /* glsl */ `
    void main(){
      vec2 uv = (vUv * vec2(256., 64.) - .5) / vec2(255., 63.);
      float b = uAir.y, t = uAir.z, H = sqrt((t - b) * (t + b)), rho = H * uv.y, r = sqrt(rho * rho + b * b);
      float lo = t - r, hi = rho + H, d = lo + uv.x * (hi - lo);
      float mu = d <= 0. ? 1. : clamp((H * H - rho * rho - d * d) / (2. * r * d), -1., 1.);
      vec3 od = vec3(0.), a, m; const int N = 48;
      for (int i = 0; i < N; i++) { float s = d * (float(i) + .5) / float(N); od += airExtinct(max(0., sqrt(r * r + s * s + 2. * r * mu * s) - b), a, m); }
      frag = vec4(exp(-od * d / float(N)), 1.);
    }`, this.uniforms);
  /** Light arriving after two or more bounces, following Hillaire (2020). */
  private passM = new Pass(AIR + /* glsl */ `
    uniform float uAlbedo;
    void main(){
      float muS = vUv.x * 2. - 1., b = uAir.y, r = b + clamp(vUv.y, .01, .99) * (uAir.z - b);
      vec3 p0 = vec3(0., r, 0.), L = vec3(sqrt(1. - muS * muS), muS, 0.), lum = vec3(0.), fms = vec3(0.);
      const int D = 64;
      for (int i = 0; i < D; i++) {
        float y = 1. - 2. * (float(i) + .5) / float(D), ph = 2.399963 * float(i), q = sqrt(1. - y * y);
        vec3 d = vec3(cos(ph) * q, y, sin(ph) * q), T = vec3(1.);
        float B = r * d.y, dg = B * B - (r - b) * (r + b), dt = B * B - (r - uAir.z) * (r + uAir.z);
        bool ground = d.y < 0. && dg > 0.; float end = ground ? -B - sqrt(dg) : -B + sqrt(max(dt, 0.)); const int S = 20; float h = end / float(S);
        for (int j = 0; j < S; j++) {
          vec3 p = p0 + d * h * (float(j) + .5), sR, sM; float pr = length(p); vec3 ext = max(airExtinct(max(0., pr - b), sR, sM), vec3(1e-7));
          vec3 st = exp(-ext * h), s = (sR + sM), I = (vec3(1.) - st) / ext;
          lum += T * toSun(pr, dot(p, L) / pr) * s * I / (4. * PI_); fms += T * s * I / (4. * PI_); T *= st;
        }
        if (ground) { vec3 p = p0 + d * end; float m = dot(normalize(p), L); lum += T * toSun(b + .01, m) * max(m, 0.) * uAlbedo / PI_; }
      }
      float k = 4. * PI_ / float(D);
      lum *= k / (4. * PI_) * 1.; fms *= k;
      frag = vec4(lum / max(vec3(1.) - min(fms, vec3(.97)), vec3(.03)), 1.);
    }`, { ...this.uniforms, uAlbedo: { value: 0.3 } });
  private passS = new Pass(AIR + /* glsl */ `
    void main(){
      float muS = vUv.x * 2. - 1., b = uAir.y, r = b + .05; vec3 p0 = vec3(0., r, 0.), L = vec3(sqrt(1. - muS * muS), muS, 0.), E = vec3(0.);
      const int D = 48;
      for (int i = 0; i < D; i++) {
        float y = sqrt((float(i) + .5) / float(D)), ph = 2.399963 * float(i), q = sqrt(1. - y * y); vec3 d = vec3(cos(ph) * q, y, sin(ph) * q), T = vec3(1.);
        float B = r * d.y, end = -B + sqrt(B * B - (r - uAir.z) * (r + uAir.z)), c = dot(d, L), prev = 0.; vec3 pm = phaseM(c); float pR = phaseR(c);
        const int S = 24;
        for (int j = 0; j < S; j++) {
          float f = float(j + 1) / float(S), cur = end * f * f, h = cur - prev; vec3 p = p0 + d * (prev + h * .5), sR, sM; prev = cur;
          float pr = length(p), hh = max(0., pr - b), m = dot(p, L) / pr; vec3 ext = max(airExtinct(hh, sR, sM), vec3(1e-7)), st = exp(-ext * h);
          vec3 ms = texture(tMulti, vec2(m * .5 + .5, hh / (uAir.z - b))).rgb;
          E += T * (toSun(pr, m) * (sR * pR + sM * pm) + ms * (sR + sM)) * (vec3(1.) - st) / ext; T *= st;
        }
      }
      frag = vec4(E * PI_ / float(D), 1.); // cosine-weighted directions
    }`, this.uniforms);

  /** Switches to a planet's air, or to none. Tables are only redrawn when the planet changes. */
  use(r: WebGLRenderer, body: BodyDef | null) {
    const u = this.uniforms;
    u.uAir.value.x = body ? 1 : 0;
    if (!body || body === this.body) return;
    this.body = body;
    const a = body.air as AirModel, R = body.radius / 1000, per = 1000; // per metre to per km
    u.uAir.value.set(1, R, R + a.top / 1000, 1);
    u.uRay.value.fromArray(a.rayleigh).multiplyScalar(per);
    u.uMie.value.fromArray(a.mie).multiplyScalar(per);
    u.uMieAbs.value.fromArray(a.mieAbsorb).multiplyScalar(per);
    u.uMieG.value.fromArray(a.mieG);
    u.uOzone.value.fromArray(a.ozone ?? [0, 0, 0]).multiplyScalar(per);
    u.uAirH.value.set(a.rayleighH / 1000, a.mieH / 1000);
    this.passM.u.uAlbedo.value = a.albedo;
    this.passT.render(r, this.transmit);
    this.passM.render(r, this.multi);
    this.passS.render(r, this.sky);
    r.setRenderTarget(null);
  }

  /** The same sum as the first table, for one path, used to light the ship. h in metres, mu = cosine from straight up. */
  sunlight(body: BodyDef, h: number, mu: number, sunSize: number, out: Color): Color {
    const a = body.air!, R = body.radius, top = R + a.top;
    let r = R + Math.max(0, h);
    const horizon = -Math.sqrt(Math.max(0, (r - R) * (r + R))) / r;
    const up = Math.min(1, Math.max(0, (mu - horizon + sunSize) / (2 * sunSize)));
    if (up === 0) return out.setRGB(0, 0, 0);
    if (r > top) {
      const b = r * mu, q = b * b - (r - top) * (r + top);
      if (mu > 0 || q < 0) return out.setRGB(1, 1, 1);
      mu = (r * mu + (-b - Math.sqrt(q))) / top;
      r = top - 1;
    }
    const d = -r * mu + Math.sqrt(Math.max(0, r * r * (mu * mu - 1) + top * top)), N = 24, od = [0, 0, 0];
    for (let i = 0; i < N; i++) {
      const s = (d * (i + 0.5)) / N, z = Math.max(0, Math.sqrt(r * r + s * s + 2 * r * mu * s) - R);
      const er = Math.exp(-z / a.rayleighH), em = Math.exp(-z / a.mieH), oz = a.ozone ? Math.max(0, 1 - Math.abs(z - 25000) / 15000) : 0;
      for (let k = 0; k < 3; k++) od[k] += a.rayleigh[k] * er + (a.mie[k] + a.mieAbsorb[k]) * em + (a.ozone ? a.ozone[k] * oz : 0);
    }
    return out.setRGB(up * Math.exp((-od[0] * d) / N), up * Math.exp((-od[1] * d) / N), up * Math.exp((-od[2] * d) / N));
  }
}
