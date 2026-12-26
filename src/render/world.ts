import { Color, Matrix4, Mesh, NoToneMapping, PerspectiveCamera, Quaternion, Scene, SphereGeometry, Texture, Vector3, Vector4, WebGLRenderer, type IUniform } from 'three';
import { AU, clamp, smoothstep } from '../core/constants.ts';
import { BODIES, BODY_INDEX, type BodyDef } from '../astro/bodies.ts';
import type { Sky } from '../astro/ephemeris.ts';
import { isOpen } from '../astro/inside.ts';
import { LIGHT_YEAR, STARS, starTint } from '../astro/stars.ts';
import { HEIGHTS } from '../terrain/heightIndex.ts';
import type { WorkerPool } from '../terrain/pool.ts';
import { Surface } from '../terrain/surface.ts';
import { Air } from './air.ts';
import { Deep } from './deep.ts';
import { Giant, Rings } from './giant.ts';
import { groundMaterial, groundShared, type GroundShared } from './ground.ts';
import { Post } from './post.ts';
import { Shadows } from './shadows.ts';
import { solidUniforms } from './solid.ts';
import { Nebulae } from './nebula.ts';
import { Stars, brightness, type Deep as DeepView } from './stars.ts';
import { SUN_DISC, Sun } from './sun.ts';
import { ASSETS, dataTexture, loadInto, mapTexture, pixel, setMaxMapSize, soilTexture } from './textures.ts';

export interface Quality { scale: number; samples: number; detail: number; shadow: number; steps: number; maps: number; storms: number; /** Share of the galaxy's 725,800 stars. */ stars: number }
export const QUALITY: Record<'low' | 'medium' | 'high' | 'ultra', Quality> = {
  low: { scale: 0.7, samples: 2, detail: 1.7, shadow: 1024, steps: 8, maps: 4096, storms: 0.5, stars: 0.28 },
  medium: { scale: 0.85, samples: 2, detail: 2.2, shadow: 1536, steps: 11, maps: 4096, storms: 0.75, stars: 0.5 },
  high: { scale: 1, samples: 4, detail: 2.8, shadow: 2048, steps: 14, maps: 8192, storms: 1, stars: 0.75 },
  ultra: { scale: 1.25, samples: 4, detail: 3.6, shadow: 4096, steps: 20, maps: 8192, storms: 1.3, stars: 1 },
};

/** Survey patches that come with their own photograph. */
const PHOTOS = new Set(['p_taurus', 'p_apollo17', 'p_tranquility', 'p_hadley', 'p_tycho', 'p_copernicus', 'p_jezero']);
/** Light from the Sun on a white wall at 1 AU, in picture units. */
const SUN_POWER = 3.3;
const GLOBE = new SphereGeometry(1, 128, 64);

interface Visual {
  def: BodyDef;
  rel: Vector3;
  /** Radius on screen in pixels. */
  px: number;
  dist: number;
  shared: GroundShared | null;
  map: Texture | null;
  slopes: Texture | null;
  asked: boolean;
  loaded: boolean;
  globe: Mesh | null;
  giant: Giant | null;
  deck: { mesh: Mesh; shared: GroundShared; map: Texture; loaded: boolean } | null;
  surface: Surface | null;
  sun: Vector3;
  energy: number;
}

export interface CameraState {
  /** Body the camera position is measured from, position in metres from its centre, and view direction. */
  ref: number;
  pos: Vector3;
  quat: Quaternion;
  fov: number;
}

/** What the telescope looks at. */
export interface Gaze {
  /** The world it is pointed at, or -1, with the direction and width of the view from the camera. */
  body: number; dir: Vector3; spread: number;
  /** Dark glass, for the surface of the Sun. */
  filter: boolean;
  /** The exact view, for everything beyond the Solar System. */
  deep: DeepView;
  /** Nothing of the Solar System is in view. */
  only: boolean;
  /** A star that is magnified until it shows its disc: its centre from the camera, how much of it to show, and how dark the glass is. */
  star: { rel: Vector3; radius: number; T: number; turn: number; share: number; dark: number } | null;
}

const day = new Vector3();
const m = new Matrix4(), v = new Vector3(), w = new Vector3(), q = new Quaternion(), color = new Color(), tint = new Color();

/** Share of the Sun's disc hidden by a disc R times as wide whose middle is d solar radii away. */
function covered(R: number, d: number): number {
  if (d >= 1 + R) return 0;
  if (d <= Math.abs(R - 1)) return Math.min(1, R * R);
  const p = Math.acos(clamp((d * d + 1 - R * R) / (2 * d), -1, 1)), k = Math.acos(clamp((d * d + R * R - 1) / (2 * d * R), -1, 1));
  return clamp((p + R * R * k - 0.5 * Math.sqrt(Math.max(0, (1 + R - d) * (d + 1 - R) * (d - 1 + R) * (d + 1 + R)))) / Math.PI, 0, 1);
}

/** Everything outside the ship: worlds, ground, sky, Sun and the picture pipeline. */
export class WorldView {
  readonly renderer: WebGLRenderer;
  readonly scene = new Scene();
  readonly camera = new PerspectiveCamera(60, 1, 0.08, 4e13);
  readonly air = new Air();
  readonly stars: Stars;
  private nebulae = new Nebulae();
  readonly sun: Sun;
  private deep = new Deep();
  /** The world without ground that the camera is inside of, or -1. */
  insideOf = -1;
  /** Clock of the storms on the Sun, in seconds. */
  storm = 100;
  readonly shadows: Shadows;
  readonly post: Post;
  readonly visuals: Visual[];
  /** Light for the ship, bases, stations and rocks. */
  readonly solid: Record<string, IUniform>;
  private rings: Rings;
  private pool: WorkerPool;
  private soil = soilTexture();
  private clouds = mapTexture(false);
  private night = mapTexture(false);
  private patchTex = new Map<string, Texture>();
  quality: Quality;
  /** Extra shrink applied when the computer cannot keep up. */
  autoScale = 1;
  onlineEarth = true;
  /** Gets the ground ready without drawing, so that loading is not held up by the graphics card. */
  blind = false;
  time = 0;
  /** Set while the telescope is in use. */
  gaze: Gaze | null = null;
  /** The world the ship is at and its centre from the ship, for when the camera is somewhere else. */
  home: { body: number; rel: Vector3 } | null = null;
  /** Sunlight reaching the camera area, 0 to 1 per colour, after air and eclipses. */
  readonly sunHere = new Color(1, 1, 1);
  /** Colour of the star next to the Sun's, and how far away the Sun would look as bright, in AU. */
  private sunTint = new Color(1, 1, 1);
  private sunFar = 1;
  readonly sunDir = new Vector3(1, 0, 0);
  energyHere = SUN_POWER;
  private depth = 1;
  beta = new Vector3();
  airBody: BodyDef | null = null;

  constructor(canvas: HTMLCanvasElement, pool: WorkerPool, quality: Quality) {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) throw new Error('webgl2');
    const reversed = !!probe.getExtension('EXT_clip_control');
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    this.quality = quality;
    this.pool = pool;
    const r = this.renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', reversedDepthBuffer: reversed, logarithmicDepthBuffer: !reversed, stencil: false, alpha: false });
    r.toneMapping = NoToneMapping;
    r.autoClear = false;
    r.info.autoReset = false;
    r.setClearColor(0x000000, 1);
    setMaxMapSize(Math.min(quality.maps, r.capabilities.maxTextureSize));
    this.shadows = new Shadows(r, quality.shadow);
    this.post = new Post(this.air.uniforms, this.clouds, quality.steps);
    this.stars = new Stars(quality.stars);
    this.sun = new Sun(this.post.view, quality.storms);
    this.solid = solidUniforms(this.air.uniforms, this.shadows.uniforms);
    loadInto(this.clouds, `${ASSETS}maps/earth_clouds.webp`, true).catch(() => {});
    loadInto(this.night, `${ASSETS}maps/earth_night.webp`, true).catch(() => {});
    const ringTex = mapTexture(true);
    ringTex.wrapS = 1001;
    loadInto(ringTex, `${ASSETS}maps/saturn_ring.png`).catch(() => {});
    this.rings = new Rings(ringTex, BODIES[BODY_INDEX.saturn].radius);
    this.visuals = BODIES.map(def => this.makeVisual(def, ringTex));
    pool.onSlopes = d => {
      const x = this.visuals[d.body];
      const t = dataTexture(d.data, d.w, d.h, true);
      t.wrapT = 1001;
      x.slopes?.dispose();
      x.slopes = t;
      x.shared!.tSlopes.value = t;
      (x.shared!.uSlopeRange.value as { set(a: number, b: number): void }).set(d.min, d.max);
    };
    this.scene.matrixWorldAutoUpdate = false;
    this.camera.matrixWorldAutoUpdate = true;
  }

  private groundFor(def: BodyDef, map: Texture, slopes: Texture): GroundShared {
    const extra: Record<string, IUniform> = { ...this.air.uniforms, ...this.shadows.uniforms, uLampPos: this.solid.uLampPos, uLampDir: this.solid.uLampDir, uLampOn: this.solid.uLampOn };
    if (def.id === 'earth') Object.assign(extra, { tNight: { value: this.night }, tClouds: { value: this.clouds }, uCloudTurn: { value: 0 } });
    if (def.patches) Object.assign(extra, { tPatch0: { value: pixel(128, 128, 128) }, tPatch1: { value: pixel(128, 128, 128) }, uPatch0: { value: new Vector4(0, 0, 1, 1) }, uPatch1: { value: new Vector4(0, 0, 1, 1) }, uPatchOn: { value: { x: 0, y: 0, isVector2: true } } });
    return groundShared({ map, slopes, soil: this.soil }, extra);
  }
  private definesFor(def: BodyDef): Record<string, string> {
    const d: Record<string, string> = {};
    if (def.id === 'earth') d.EARTH = '1';
    if (def.patches) d.PATCH = '1';
    return d;
  }

  private makeVisual(def: BodyDef, ring: Texture): Visual {
    const x: Visual = { def, rel: new Vector3(), px: 0, dist: 1e30, shared: null, map: null, slopes: null, asked: false, loaded: false, globe: null, giant: null, deck: null, surface: null, sun: new Vector3(1, 0, 0), energy: 1 };
    if (def.kind === 'star') return x;
    x.map = def.map ? mapTexture(true) : pixel(255, 255, 255, 255, true);
    if (def.kind === 'gas') { x.giant = new Giant(def, def.map ? x.map : null, def.id === 'saturn' ? ring : null); return x; }
    x.slopes = pixel(128, 128, 128);
    x.shared = this.groundFor(def, x.map, x.slopes);
    x.shared.uRadius.value = def.radius;
    color.set(def.color);
    x.shared.uTint.value.set(color.r, color.g, color.b);
    x.globe = this.still(new Mesh(GLOBE, groundMaterial(x.shared, {}, this.definesFor(def))));
    if (def.deck) {
      x.shared.uVeil.value = 0.94;
      const map = def.deck.map ? mapTexture(true) : pixel(255, 255, 255, 255, true);
      const shared = groundShared({ map, slopes: pixel(128, 128, 128), soil: this.soil }, { ...this.air.uniforms });
      shared.uRadius.value = def.radius + def.deck.height;
      color.set(def.deck.color);
      shared.uTint.value.set(color.r, color.g, color.b);
      x.deck = { mesh: this.still(new Mesh(GLOBE, groundMaterial(shared, {}, {}))), shared, map, loaded: !def.deck.map };
    }
    return x;
  }
  private still<T extends Mesh>(o: T): T { o.matrixAutoUpdate = false; o.matrixWorldAutoUpdate = false; o.frustumCulled = false; return o; }

  /** Starts loading a world's maps. Safe to call often. */
  prepare(i: number) {
    const x = this.visuals[i];
    if (x.asked || !x.def.map) return;
    x.asked = true;
    loadInto(x.map!, `${ASSETS}maps/${x.def.map}.webp`).then(() => { x.loaded = true; const c = x.def.tint ?? [1, 1, 1]; x.shared?.uTint.value.set(c[0], c[1], c[2]); }, () => { x.asked = false; });
    if (x.deck && !x.deck.loaded) loadInto(x.deck.map, `${ASSETS}maps/${x.def.deck!.map}.webp`).then(() => { x.deck!.loaded = true; x.deck!.shared.uTint.value.set(1, 1, 1); }, () => {});
  }

  private openSurface(i: number) {
    const x = this.visuals[i], d = x.def;
    if (x.surface) return x.surface;
    this.prepare(i);
    const info = d.height ? HEIGHTS[d.height] : null;
    this.pool.addWorld({
      body: i, id: d.id, radius: d.radius, rough: d.rough ?? 0.4, craters: d.craters ?? 0, assets: new URL(ASSETS, location.href).href,
      height: d.height, patches: d.patches ?? [], live: d.id === 'earth' && this.onlineEarth, slopeStep: info && info.w > 2048 && this.quality.maps < 8192 ? 2 : 1,
      mapRes: d.map ? (2 * Math.PI * d.radius) / 2048 : d.radius * 0.12,
    });
    for (const p of d.patches ?? []) {
      if (this.patchTex.has(p) || !HEIGHTS[p]) continue;
      const t = mapTexture(false);
      t.wrapS = 1001;
      this.patchTex.set(p, t);
      if (PHOTOS.has(p)) loadInto(t, `${ASSETS}maps/${p}.webp`, true).then(() => { t.userData.ok = true; }, () => {});
    }
    x.surface = new Surface(d, i, this.pool, x.shared!, this.definesFor(d));
    return x.surface;
  }
  private closeSurface(i: number) {
    const x = this.visuals[i];
    if (!x.surface) return;
    x.surface.dispose();
    this.pool.dropWorld(i);
    x.surface = null;
  }
  surface(i: number) { return this.visuals[i].surface; }

  resize(width: number, height: number, fine = false) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = this.renderer;
    r.setPixelRatio(1);
    const k = Math.max(this.quality.scale, fine ? 1 : 0) * this.autoScale * (dpr > 1 ? Math.sqrt(dpr) : 1);
    const W = Math.max(64, Math.round(width * k)), H = Math.max(64, Math.round(height * k));
    if (r.domElement.width !== W || r.domElement.height !== H) r.setSize(W, H, false);
    this.camera.aspect = width / height;
    this.post.resize(r, W, H, this.quality.samples);
  }

  /** Lines the whole Solar System up around the camera. Call before moving the ship model into place. */
  place(sky: Sky, c: CameraState) {
    const cam = this.camera, H = this.renderer.domElement.height;
    if (cam.fov !== c.fov) cam.fov = c.fov;
    cam.position.set(0, 0, 0);
    cam.quaternion.copy(c.quat);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
    const pxPerRad = H / (2 * Math.tan((c.fov * Math.PI) / 360));
    this.time = sky.t;
    const ref = sky.pos[c.ref];
    const home = STARS[sky.home], viewerAU = this.sunFar = Math.max(0.05, w.copy(ref).add(c.pos).length() / AU / Math.sqrt(home.L)), t0 = starTint(STARS[0].T, tint);
    if (sky.home) { const { r, g, b } = t0, t1 = starTint(home.T, this.sunTint); t1.setRGB(t1.r / r, t1.g / g, t1.b / b); } else this.sunTint.setRGB(1, 1, 1);
    const gain = Math.pow(clamp(viewerAU, 0.05, 45), 1.65);
    for (let i = 0; i < BODIES.length; i++) {
      const x = this.visuals[i];
      x.rel.subVectors(sky.pos[i], ref).sub(c.pos);
      x.dist = x.rel.length();
      x.px = x.dist <= x.def.radius ? 1e6 : Math.asin(x.def.radius / x.dist) * pxPerRad;
      if (i > 0) {
        const r = sky.pos[i].length();
        x.sun.copy(sky.pos[i]).multiplyScalar(-1 / r);
        x.energy = (SUN_POWER / (r / AU) ** 2) * gain;
      }
    }
    this.insideOf = -1;
    for (let i = 0; i < BODIES.length; i++) {
      const x = this.visuals[i], b = x.def;
      if (!isOpen(b) || x.dist > b.radius) continue;
      this.depth = x.dist / this.rim(i, sky);
      if (this.depth < 1) this.insideOf = i;
    }
    this.sunDir.copy(this.visuals[0].rel).normalize();
    this.energyHere = (SUN_POWER / viewerAU ** 2) * gain;
  }

  /** Worlds standing between body i and the Sun, for eclipse shadows. */
  private blockers(i: number, out: Vector4[]) {
    const x = this.visuals[i];
    let n = 0;
    for (let j = 1; j < BODIES.length && n < 4; j++) {
      if (j === i) continue;
      const y = this.visuals[j];
      v.subVectors(y.rel, x.rel);
      const along = v.dot(x.sun);
      if (along <= 0 || along > 5e10) continue;
      const off = v.addScaledVector(x.sun, -along).length();
      if (off < x.def.radius + y.def.radius + along * 0.0095) out[n++].set(y.rel.x / 1000, y.rel.y / 1000, y.rel.z / 1000, y.def.radius / 1000);
    }
    while (n < 4) out[n++].w = 0;
  }

  /** Share of the Sun visible from a point given relative to the camera. */
  sunSeen(p: Vector3): number {
    const s = v.subVectors(this.visuals[0].rel, p), ds = s.length(), as = BODIES[0].radius / ds;
    s.divideScalar(ds);
    let seen = 1;
    for (let j = 1; j < BODIES.length; j++) {
      const y = this.visuals[j];
      w.subVectors(y.rel, p);
      const l = w.length(), R = y.def.radius * (y.def.squash ?? 1), c = w.dot(s);
      if (c <= 0 || l <= R || c > ds) continue;
      const a = Math.asin(R / l), sep = Math.acos(clamp(c / l, -1, 1));
      if (sep > a + as) continue;
      seen *= 1 - covered(a / as, sep / as);
    }
    return seen;
  }

  /**
   * Draws the picture. `overlay` draws glows on top of the air, before exposure.
   */
  render(sky: Sky, dt: number, now: number, snap: boolean, shipRel: Vector3, overlay: () => void) {
    const r = this.renderer, scene = this.scene, cam = this.camera;
    r.info.reset();
    const keep = scene.children.filter(c => c.userData.keep);
    scene.children.length = 0;
    scene.children.push(this.stars.group, this.nebulae.group, ...keep);

    // which worlds are near enough for real ground, and which one's air we should draw
    const near = this.visuals.map((x, i) => ({ i, k: x.dist / x.def.radius })).filter(o => this.visuals[o.i].def.kind === 'rock' && (o.k < 30 || (o.i === this.gaze?.body && o.k < 400 && this.visuals[o.i].px > 250))).sort((a, b) => a.k - b.k).slice(0, 2).map(o => o.i);
    this.visuals.forEach((x, i) => { if (x.surface && !near.includes(i) && i !== this.home?.body && x.dist / x.def.radius > 45) this.closeSurface(i); });
    const inI = this.insideOf;
    if (this.home && BODIES[this.home.body].kind === 'rock' && this.home.rel.length() < BODIES[this.home.body].radius * 3) { // keep the ground solid under the ship while looking elsewhere
      const s = this.openSurface(this.home.body);
      s.detail = this.quality.detail; s.gaze = null;
      s.update(this.home.rel, sky.rot[this.home.body], now);
    }
    const only = !!this.gaze?.only;
    let airI = -1, airK = 0.006;
    if (inI < 0 && !only) this.visuals.forEach((x, i) => { if (x.def.air && x.def.radius / x.dist > airK) { airK = x.def.radius / x.dist; airI = i; } });
    const ab = this.airBody = airI >= 0 ? BODIES[airI] : null;
    this.air.use(r, ab);

    const T = this.post.air.u, sunSeenHere = inI < 0 ? this.sunSeen(shipRel) : 0;
    this.sunHere.copy(this.sunTint).multiplyScalar(sunSeenHere);
    this.air.uniforms.uSunSize.value = clamp(BODIES[0].radius / this.visuals[0].dist, 0.0001, 0.2);
    T.uFog.value.w = 0;
    if (ab) {
      const x = this.visuals[airI], u = this.air.uniforms;
      u.uAirCenter.value.copy(x.rel).multiplyScalar(0.001);
      // an eclipse dims the sky seen from inside the shadow
      const inside = x.dist < ab.radius + ab.air!.top;
      u.uAir.value.w = inside ? Math.max(this.moonShade(airI, shipRel), 0.004) : 1;
      q.copy(sky.rot[airI]);
      const pole = v.set(0, 1, 0).applyQuaternion(q), sq = ab.squash ?? 1;
      T.uPole.value.set(pole.x, pole.y, pole.z, 1 / sq - 1);
      T.uToBody.value.setFromMatrix4(m.makeRotationFromQuaternion(q)).transpose();
      T.uSun.value.copy(x.sun);
      T.uSunE.value.setScalar(x.energy);
      T.uOvercast.value = ab.id === 'earth' ? 1 : 0;
      T.uTimeS.value = now % 5000;
      const h = w.copy(shipRel).sub(x.rel), alt = h.length() - ab.radius;
      if (alt < ab.air!.top * 1.5) {
        const mu = h.normalize().dot(x.sun);
        this.air.sunlight(ab, alt, mu, u.uSunSize.value, color);
        this.sunHere.multiply(color);
      }
      if (ab.kind === 'gas') { // the first haze of the cloud tops
        const c = this.dayAt(x, w.copy(x.rel).negate(), ab), k = 1 - clamp((x.dist - this.rim(airI, sky)) / (ab.air!.scaleHeight * 0.8), 0, 1);
        T.uFog.value.set(c.x, c.y, c.z, k * k);
      }
      if (ab.deck) {
        const k = Math.exp(-(((x.dist - ab.radius - ab.deck.height) / 5000) ** 2)), lit = clamp(v.copy(x.rel).normalize().dot(x.sun) * -1 + 0.1, 0.01, 1);
        color.set(ab.deck.color).multiplyScalar(x.energy * 0.25 * lit);
        T.uFog.value.set(color.r, color.g, color.b, k);
      }
    }

    this.visuals.forEach((x, i) => {
      if (i === 0) return;
      if (only) { this.stars.setDot(i, v.set(0, 0, 1), color, 0); return; }
      const d = x.def;
      if (x.px > 2) this.prepare(i);
      const show = x.px > 0.6;
      // far away: a point of light with the brightness an astronomer would measure
      const r1 = sky.pos[i].length() / AU, cosP = -v.copy(x.rel).normalize().dot(x.sun);
      const phase = clamp((1 + cosP) / 2, 0.0005, 1) ** 1.4;
      const mag = -26.74 + 5 * Math.log10(r1) - 2.5 * Math.log10(Math.max(1e-30, d.albedo * (d.radius / x.dist) ** 2 * phase));
      color.set(d.color);
      const lum = 0.3 * color.r + 0.5 * color.g + 0.2 * color.b;
      this.stars.setDot(i, v, color.multiplyScalar(1 / lum), brightness(mag) * (1 - clamp((x.px - 0.6) / 0.9, 0, 1)));
      if (!show) return;
      const near1 = near.includes(i) && x.px > 14;
      if (x.giant) {
        x.giant.update(x.rel, sky.rot[i], this.time);
        x.giant.u.uSun.value.copy(x.sun);
        x.giant.u.uSunE.value.setScalar(x.energy);
        x.giant.u.uSunAng.value = BODIES[0].radius / sky.pos[i].length();
        this.blockers(i, x.giant.u.uBlock.value);
        scene.children.push(x.giant.mesh);
        if (d.id === 'saturn') {
          this.rings.update(x.rel, sky.rot[i]);
          this.rings.u.uSun.value.copy(x.sun);
          this.rings.u.uSunE.value.setScalar(x.energy);
          scene.children.push(this.rings.mesh);
        }
        return;
      }
      const s = x.shared!;
      this.light(i, s, sky);
      const alt = x.dist - d.radius, veiled = d.deck && alt > d.deck.height;
      if (x.deck && veiled) {
        const u = x.deck.shared, R = d.radius + d.deck!.height;
        for (const k of ['uSun', 'uSunE', 'uRot'] as const) u[k].value.copy(s[k].value);
        u.uBlock.value = s.uBlock.value;
        x.deck.mesh.matrixWorld.compose(x.rel, sky.rot[i], v.set(R, R, R));
        scene.children.push(x.deck.mesh);
        if (alt > d.deck!.height * 3) return;
      }
      if (near1) this.openSurface(i);
      const surf = this.home?.body === i ? null : x.surface, eyed = this.gaze?.body === i ? this.gaze : null;
      if (surf) {
        surf.detail = this.quality.detail * clamp(60 / cam.fov, 1, eyed ? 1e5 : 3);
        surf.gaze = eyed ? { dir: eyed.dir, spread: eyed.spread, base: this.quality.detail } : null;
        surf.paintOn = d.id === 'earth' && this.onlineEarth;
        surf.update(x.rel, sky.rot[i], now);
        if (d.patches) this.choosePatches(x, surf);
      }
      if (surf?.ready) { if (!veiled) scene.children.push(surf.group); } else if (!veiled) {
        x.globe!.matrixWorld.compose(x.rel, sky.rot[i], v.set(d.radius, d.radius, d.radius));
        scene.children.push(x.globe!);
      }
    });
    if (this.blind) return;
    if (inI >= 0) { // nothing outside can be seen from in here
      const x = this.visuals[inI], from = v.copy(x.rel).negate().applyQuaternion(q.copy(sky.rot[inI]).invert()).clone(), lit = this.dayAt(x, v.copy(x.rel).negate(), x.def), c = color.set(x.def.color);
      this.deep.update(x.def, from, this.depth, sky.rot[inI], lit.set(lit.x / Math.max(c.r, 0.01), lit.y / Math.max(c.g, 0.01), lit.z / Math.max(c.b, 0.01)), now, this.storm, dt);
      scene.children.length = 0;
      scene.children.push(this.deep.mesh, ...keep);
    }
    const S = this.visuals[0], filter = this.gaze?.body === 0 && this.gaze.filter, other = this.gaze?.star;
    this.sun.update(S.rel, S.def.radius, sky.rot[0], this.time, this.storm, v.set(1, 0, 0).applyQuaternion(cam.quaternion), w.set(0, 1, 0).applyQuaternion(cam.quaternion), (2 * Math.tan((cam.fov * Math.PI) / 360)) / r.domElement.height, filter, this.sunTint, STARS[sky.home].T);
    if (other) { // another star, seen from beside it
      const t0 = starTint(STARS[0].T, tint), t1 = starTint(other.T, color); const k = (x: number, y: number) => Math.pow(x / y, 1.7) * other.share; // a little more colour than the eye would see
      t1.setRGB(k(t1.r, t0.r), k(t1.g, t0.g), k(t1.b, t0.b));
      this.sun.update(other.rel, other.radius, q.setFromAxisAngle(w.set(0.6, 0.8, 0), other.turn), this.time, this.storm, v.set(1, 0, 0).applyQuaternion(cam.quaternion), new Vector3(0, 1, 0).applyQuaternion(cam.quaternion), (2 * Math.tan((cam.fov * Math.PI) / 360)) / r.domElement.height, true, t1, other.T);
    }
    if (other || (inI < 0 && !only)) scene.children.push(this.sun.group);

    // shadows near the ground
    const g = this.visuals[near[0] ?? -1], surf = g?.surface;
    const keepS = this.shadows.scene.children.filter(c => c.userData.keep);
    this.shadows.scene.children.length = 0;
    this.shadows.scene.children.push(...keepS);
    const low = !!surf && surf.ready && g.dist - g.def.radius < 60000 + 12000;
    if (low) {
      this.shadows.scene.children.push(surf.shadowGroup);
      this.shadows.render(r, v.copy(g.rel).normalize().dot(g.sun) < 0.12, g.sun, surf.eye, sky.rot[near[0]], shipRel);
    } else this.shadows.render(r, sunSeenHere > 0, this.sunDir, v.set(0, 0, 0), q.identity(), shipRel, true);
    this.lightSolids(shipRel, ab);

    const tanY = Math.tan((cam.fov * Math.PI) / 360), tanX = tanY * cam.aspect, view = this.post.view;
    this.stars.update(sky, v.copy(this.visuals[0].rel).negate().clone(), cam.quaternion, tanX, tanY, r.domElement.height, this.beta, this.gaze?.deep ?? null);
    view.uRight.value.set(1, 0, 0).applyQuaternion(cam.quaternion).multiplyScalar(tanX);
    view.uUp.value.set(0, 1, 0).applyQuaternion(cam.quaternion).multiplyScalar(tanY);
    view.uFwd.value.set(0, 0, -1).applyQuaternion(cam.quaternion);
    view.uNear.value = cam.near; view.uFar.value = cam.far;
    view.uLogDepth.value = r.capabilities.logarithmicDepthBuffer ? 2 / (Math.log(cam.far + 1) / Math.LN2) : 0;

    const lens = this.gaze?.deep ?? { right: new Vector3(1, 0, 0).applyQuaternion(cam.quaternion), up: new Vector3(0, 1, 0).applyQuaternion(cam.quaternion), look: view.uFwd.value as Vector3, tanX, tanY, ship: v.copy(this.visuals[0].rel).multiplyScalar(-1 / LIGHT_YEAR).add(STARS[sky.home].at).clone() };
    this.nebulae.group.visible = inI < 0;
    if (inI < 0) this.nebulae.update(lens, r.domElement.height, this.gaze ? this.quality.steps * 3 : this.quality.steps, this.gaze ? 1 : 0, this.beta, now);

    r.setRenderTarget(this.post.scene);
    r.clear(true, true, false);
    r.render(scene, cam);

    // where the Sun sits on screen
    const F = this.post.final.u, E = this.post.exposure;
    E.uLim.value.y = filter ? 0.7 : only ? 5 - 4.3 * (other?.dark ?? 0) : inI < 0 ? 5 / (1 + (10 * BODIES[0].radius) / S.dist) : 5; // beside the Sun the eye cannot open wide: the sky stays black
    v.copy(this.sunDir).applyQuaternion(q.copy(cam.quaternion).invert());
    if (v.z < 0 && inI < 0 && !filter && !only) {
      const x = 0.5 - (v.x / v.z) / tanX / 2, y = 0.5 - (v.y / v.z) / tanY / 2, a = Math.tan(Math.min(1.4, BODIES[0].radius / S.dist)) / 2;
      const c = this.sunHere, l = Math.max(c.r, c.g, c.b);
      const edge = clamp(1.6 - 2 * Math.max(Math.abs(x - 0.5), Math.abs(y - 0.5)), 0, 1);
      const airHere = ab ? clamp(1 - (this.visuals[airI].dist - ab.radius) / (ab.air!.scaleHeight * 3.2), 0, 1) * clamp(ab.air!.density * 4, 0, 1) : 0;
      const size = S.def.radius / S.dist;
      F.uFlare.value.set(x, y, edge * (l > 0 ? 1 : 0) * clamp(Math.pow(0.00465 / size, -0.35), 0.25, 1.4) * clamp(1.2 - size * 9, 0, 1) * (0.35 + 0.65 * (1 - airHere)) * (1 - smoothstep(1.6, 4, Math.log10(this.sunFar))), Math.max(0.02, 1 - airHere * 1.15) * clamp(0.03 / size, 0.05, 1));
      F.uFlareC.value.set(c.r, c.g * 0.96, c.b * 0.9);
      E.uSunAt.value.set(x, y, a / tanX, a / tanY);
      E.uSunFar.value = Math.min(S.dist * 0.5, 1e19);
    } else { F.uFlare.value.z = 0; E.uSunAt.value.w = 0; }
    F.uFx.value.set(cam.aspect, 0.055, now % 10);
    this.post.finish(r, dt, snap, overlay);
  }

  /** Distance from the centre to the edge of a flattened world, below the camera. */
  private rim(i: number, sky: Sky): number {
    const x = this.visuals[i], y = new Vector3().copy(x.rel).applyQuaternion(new Quaternion().copy(sky.rot[i]).invert()).divideScalar(-x.dist).y, k = x.def.squash ?? 1;
    return x.def.radius / Math.sqrt(1 - y * y + (y * y) / (k * k));
  }

  /** Brightness of the cloud tops of a gas planet below the camera. */
  private dayAt(x: Visual, from: Vector3, b: BodyDef): Vector3 {
    const lit = clamp(from.normalize().dot(x.sun) * 0.9 + 0.08, 0.004, 1) * x.energy * 0.28;
    color.set(b.color);
    return day.set(color.r, color.g, color.b).multiplyScalar(lit);
  }

  /** What the ship and other built things are lit by: Sun, sky, and the world below. */
  private lightSolids(at: Vector3, ab: BodyDef | null) {
    const u = this.solid;
    let best = 1, k = 0;
    this.visuals.forEach((x, i) => { if (i === 0) return; const s = x.def.radius / w.subVectors(x.rel, at).length(); if (s > k) { k = s; best = i; } });
    k = Math.min(1, k);
    const x = this.visuals[best], d = x.def;
    u.uSunDir.value.copy(this.sunDir);
    u.uSunLight.value.copy(this.sunHere).multiplyScalar(this.energyHere);
    u.uSunRaw.value.copy(this.sunTint).multiplyScalar(this.energyHere);
    u.uUp.value.subVectors(at, x.rel).normalize();
    color.set(d.color);
    u.uGround.value.copy(color).multiplyScalar((d.albedo * 1.1) / Math.max(0.05, 0.3 * color.r + 0.5 * color.g + 0.2 * color.b));
    u.uAround.value.setRGB(0.8, 0.9, 1.1).multiplyScalar(0.035 * smoothstep(1.8, 3.2, Math.log10(this.sunFar))); // between the stars only their faint light is left
    const blaze = clamp((BODIES[0].radius / this.visuals[0].dist - 0.1) / 0.6, 0, 1);
    if (blaze > 0) u.uAround.value.setRGB(0.5, 0.24, 0.09).multiply(this.sunTint).multiplyScalar(blaze); // next to the Sun, burning gas on every side lights the shadows
    if (u.uLampOn.value > 0) u.uAround.value.addScalar(0.16 * u.uLampOn.value); // the floodlit ground lights the ship from below
    if (this.insideOf >= 0) { // light comes from everywhere, a little more from below
      const c = this.deep.light;
      u.uAround.value.setRGB(c.x, c.y, c.z).multiplyScalar(1.5);
      u.uUp.value.subVectors(at, this.visuals[this.insideOf].rel).normalize();
      u.uSunDir.value.copy(u.uUp.value).negate();
      u.uSunLight.value.setRGB(c.x, c.y, c.z).multiplyScalar(1.4);
      u.uSunRaw.value.setScalar(0);
      u.uCap.value.set(1, 0, 0, 0);
      return;
    }
    u.uCap.value.set(Math.sqrt(Math.max(0, 1 - k * k)), k * k, ab === d && x.dist < d.radius + (d.air?.top ?? 0) ? 1 : 0, this.shadows.enabled ? 1 : 0);
  }

  /** Dimming of a whole sky by a moon passing in front of the Sun. */
  private moonShade(i: number, p: Vector3): number {
    let s = 1;
    const sun = this.visuals[0].rel, ds = sun.length();
    for (let j = 1; j < BODIES.length; j++) {
      if (j === i || (BODIES[j].parent !== BODIES[i].id && BODIES[i].parent !== BODIES[j].id)) continue;
      const y = this.visuals[j], l = v.subVectors(y.rel, p).length(), a = y.def.radius / l, as = BODIES[0].radius / ds;
      const sep = v.angleTo(sun);
      if (v.dot(sun) <= 0 || sep > a + as) continue;
      s *= 1 - covered(a / as, sep / as);
    }
    return s;
  }

  private light(i: number, s: GroundShared, sky: Sky) {
    const x = this.visuals[i];
    s.uRot.value.setFromMatrix4(m.makeRotationFromQuaternion(sky.rot[i]));
    s.uSun.value.copy(x.sun);
    s.uSunE.value.setScalar(x.energy);
    s.uTime.value = this.time % 3600;
    s.uSunAng.value = BODIES[0].radius / sky.pos[i].length();
    this.blockers(i, s.uBlock.value);
    // light from the neighbouring planet: earthshine on the Moon, Jupiter-light on Io
    const p = x.def.parent ? BODY_INDEX[x.def.parent] : 0;
    s.uShineE.value.set(0, 0, 0);
    if (p > 0) {
      const y = this.visuals[p], d = v.subVectors(y.rel, x.rel), l = d.length();
      d.divideScalar(l);
      const phase = clamp((1 - d.dot(y.sun)) / 2, 0, 1) ** 1.5, k = x.energy * y.def.albedo * (y.def.radius / l) ** 2 * phase * 0.67;
      s.uShine.value.copy(d);
      color.set(y.def.color);
      s.uShineE.value.set(color.r, color.g, color.b).multiplyScalar(k * 2);
    }
    s.uOwnAir.value = this.airBody === x.def ? 1 : 0;
  }

  /** The two best photographs for the ground under the camera. */
  private choosePatches(x: Visual, surf: Surface) {
    const lat = Math.asin(clamp(surf.eye.y / surf.eye.length(), -1, 1)) * 57.29578, lon = Math.atan2(-surf.eye.z, surf.eye.x) * 57.29578;
    const u = x.shared!, on = u.uPatchOn.value as { x: number; y: number };
    const hits = (x.def.patches ?? []).filter(p => this.patchTex.get(p)?.userData.ok).map(p => {
      const r = HEIGHTS[p].rect!, cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2, k = Math.max(Math.abs(lon - cx) / (r[2] - r[0]), Math.abs(lat - cy) / (r[3] - r[1]));
      return { p, k, size: HEIGHTS[p].size! };
    }).filter(h => h.k < 8).sort((a, b) => a.k * a.size - b.k * b.size).slice(0, 2).sort((a, b) => b.size - a.size);
    on.x = on.y = 0;
    hits.forEach((h, n) => {
      (n ? u.tPatch1 : u.tPatch0).value = this.patchTex.get(h.p)!;
      (n ? u.uPatch1 : u.uPatch0).value.fromArray(HEIGHTS[h.p].rect!);
      if (n) on.y = 1; else on.x = 1;
    });
  }
}
export { SUN_DISC };
