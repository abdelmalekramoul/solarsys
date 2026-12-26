#include "world.h"
using namespace gl;
static V3 grayV(double v) { return {v, v, v}; }

Quality quality(int l) {
  static const Quality Q[4] = {{.5, 2, 1.4, 1024, 7, 2048, .35, 2, 0, false, 2, .28}, {.67, 2, 1.8, 1536, 9, 4096, .5, 2, 1, false, 3, .5}, {.85, 4, 2.4, 2048, 12, 8192, .8, 2, 2, false, 4, .75}, {1, 4, 3.4, 4096, 18, 8192, 1.3, 1, 2, true, 5, 1}}; return Q[clampv(l, 0, 3)];
}
static const char* PHOTOS[] = {"p_taurus", "p_apollo17", "p_tranquility", "p_hadley", "p_tycho", "p_copernicus", "p_jezero"}; // survey patches that come with their own photograph

static TexP soilTexture() { // close-up ground: a seamless square of soil with grains, pebbles and small pits. Red and green hold the tilt, blue the brightness
  constexpr int n = 512; Dice rnd{77}; std::vector<float> h(n * n), lum(n * n, .5f);
  double a = .3; for (int c = 4; c <= n / 2; c *= 2, a *= .62) {
    std::vector<float> g(c * c); for (float& x : g) x = rnd();
    for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) { double u = x * c / (double)n, v = y * c / (double)n; int X = (int)u, Y = (int)v, X1 = (X + 1) % c, Y1 = (Y + 1) % c; double p = u - X, q = v - Y; p = p * p * (3 - 2 * p); q = q * q * (3 - 2 * q); double t = lerp(lerp(g[Y * c + X], g[Y * c + X1], p), lerp(g[Y1 * c + X], g[Y1 * c + X1], p), q) - .5; h[y * n + x] += t * a; lum[y * n + x] += t * a * .55; }
  }
  auto stamp = [&](int count, double r0, double r1, bool pit, double shade) {
    for (int k = 0; k < count; k++) {
      double cx = rnd() * n, cy = rnd() * n, r = r0 + (r1 - r0) * std::pow(rnd(), 4), s = shade * (rnd() - .35), sx = .75 + rnd() * .5; int m = (int)std::ceil(r * 1.6);
      for (int y = -m; y <= m; y++) for (int x = -m; x <= m; x++) { double d = std::hypot(x * sx, y / sx) / r; if (d > 1.5) continue; int i = (((int)(cy + y) + n) % n) * n + ((int)(cx + x) + n) % n; h[i] += pit ? (d < 1 ? -(1 - d * d) * .1 : (1.5 - d) * .05) * std::min(1., r / 14) : d < 1 ? std::sqrt(1 - d * d) * .035 * r : 0; if (d < 1) lum[i] += s * (1 - d * d); }
    }
  };
  stamp(260, 5, 26, true, .02); stamp(2600, 1.2, 7, false, .3); std::vector<uint8_t> o(n * n * 4);
  for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) { int i = y * n + x; double dx = h[y * n + (x + 1) % n] - h[y * n + (x + n - 1) % n], dy = h[(y + 1) % n * n + x] - h[(y + n - 1) % n * n + x], k = 7, l = 1 / std::sqrt(dx * dx * k * k + dy * dy * k * k + 1); o[i * 4] = 127.5 - 127.5 * dx * k * l; o[i * 4 + 1] = 127.5 - 127.5 * dy * k * l; o[i * 4 + 2] = clamp(lum[i] * 255, 0, 255); o[i * 4 + 3] = clamp(127.5 + h[i] * 200, 0, 255); }
  return texture(n, n, GL_RGBA8, GL_RGBA, GL_UNSIGNED_BYTE, o.data(), Repeat | Mips);
}

World::World(int level) : q(quality(level)), pools(q.ground), stars(q.stars), sun(q.storms) {
  q.maps = std::min(q.maps, caps.maxTex); q.shadow = std::min(q.shadow, caps.maxTex); globe = sphere(128, 64); soil = soilTexture(); clouds = pixel(0, 0, 0); night = pixel(0, 0, 0);
  load(clouds, "maps/earth_clouds.webp", false, true, q.maps, RepeatX); load(night, "maps/earth_night.webp", false, true, std::min(q.maps, 4096), RepeatX);
  { Image im = loadImage("maps/saturn_ring.png"); if (im.w) giants.ring = texture(im.w, im.h, GL_SRGB8_ALPHA8, GL_RGBA, GL_UNSIGNED_BYTE, im.px.data(), Mips); }
  for (int i = 1; i < N_BODIES; i++) { auto& x = visuals[i]; auto& b = BODIES[i]; x.map = pixel(255, 255, 255, 255, true); x.deckMap = x.map; x.slopes = pixel(128, 128, 128); x.tint = rgb(b.color); x.deckTint = rgb(b.deckColor); if (!b.map) x.loaded = true; }
  GLenum half = GL_RGBA16F; transmit = target(256, 64, half); multi = target(32, 32, half); skyLight = target(64, 1, half); meter = target(64, 64, half, 0, false, 0, Mips); for (auto& e : expose) e = target(1, 1, half, 0, false, 0, Nearest);
  air.set("uAir", 0, 6371, 6471, 1); air.set("uAirCenter", V3{}); for (auto* k : {"uRay", "uMie", "uMieAbs", "uMieG", "uOzone"}) air.set(k, V3{}); air.set("uAirH", 8., 1.2); air.set("uSunSize", .00465); air.set("tTransmit", transmit->color); air.set("tMulti", multi->color); air.set("tSkyLight", skyLight->color);
  static const double SIZE[3] = {70, 900, 16000}; float id[48] = {}; for (int i = 0; i < 3; i++) { cascade[i] = shadowTarget(q.shadow); shadow.set(("tShadow" + std::to_string(i)).c_str(), cascade[i]->depth); id[i * 16 + 15] = 1; }
  shadow.set("uShadowM", id, 48); shadow.set("uShadowInfo", 0, caps.reversed ? 1 : 0, 1. / q.shadow, 0); shadow.set("uShadowSize", V3{SIZE[0], SIZE[1], SIZE[2]});
  solid.set("uSunDir", V3{1, 0, 0}); for (auto* k : {"uSunLight", "uSunRaw", "uGround", "uAround", "uLampPos", "uLampDir"}) solid.set(k, V3{}); solid.set("uUp", V3{0, 1, 0}); solid.set("uCap", 1, 0, 0, 0); solid.set("uLampOn", 0.);
  final.set("uDim", 1.); final.set("uBlur", 0.); final.set("uHeat", 1, .35, .1, 0); final.set("uFlare", 0, 0, 0, 0); final.set("uFlareC", grayV(1));
}
World::~World() { for (auto& v : visuals) v.surface.reset(); }

void World::load(TexP& t, const std::string& path, bool srgb, bool gray, int maxW, int flags, std::function<void(const Baked&)> then, bool color) {
  TexP* where = &t; bool smooth = path.find("jupiter") != std::string::npos || path.find("saturn") != std::string::npos || path.find("venus_clouds") != std::string::npos || path.find("titan") != std::string::npos; // soft clouds show the blocks of a packed picture
  pools.cpu.add(-5, [where, path, srgb, gray, maxW, flags, then, smooth, color] { Image im = loadImage(path, maxW); auto b = std::make_shared<Baked>(); V3 hue; bool one = color && caps.etc && im.w && nearlyGray(im, hue); if (im.w) *b = bake(std::move(im), srgb && !one, gray || one, !smooth && caps.etc); if (one) { b->gray = true; b->hue = hue; } return [where, b, flags, then] { if (!b->w) return; auto x = std::make_shared<Tex>(); upload(*x, *b, flags); *where = x; if (then) then(*b); }; });
}
void World::prepare(int i) { // starts loading a world's maps; safe to call often
  auto& x = visuals[i]; auto& b = BODIES[i]; if (x.asked || !b.map || !*b.map) return;
  x.asked = true; load(x.map, std::string("maps/") + b.map + ".webp", true, false, q.maps, RepeatX, [&x, &b](const Baked& k) { x.loaded = true; x.gray = k.gray; x.tint = {b.tint[0] * k.hue.x, b.tint[1] * k.hue.y, b.tint[2] * k.hue.z}; }, true);
  if (b.deckMap && *b.deckMap) load(x.deckMap, std::string("maps/") + b.deckMap + ".webp", true, false, q.maps, RepeatX, [&x](const Baked&) { x.deckTint = grayV(1); });
}
void World::open(int i, const Sky&) {
  auto& x = visuals[i]; auto& b = BODIES[i]; if (x.surface) return;
  prepare(i); x.surface = std::make_unique<Surface>(i, onlineEarth, q.fine ? 4096 : 2048, pools); x.surface->onSlopes = [&x](TexP t, double lo, double hi) { x.slopes = t; x.lo = lo; x.hi = hi; };
  if (x.patches.empty()) { for (auto* p : b.patches) if (auto* h = heightInfo(p)) for (auto* n : PHOTOS) if (!std::strcmp(n, p)) x.patches.push_back({p, nullptr, h}); for (auto& p : x.patches) load(p.tex, "maps/" + p.id + ".webp", false, true, 0, 0); }
}
std::string World::defines(int i, bool tile) const { return std::string(tile ? "#define TILE\n" : "") + (i == EARTH ? "#define EARTH\n" : "") + (!BODIES[i].patches.empty() ? "#define PATCH\n" : "") + "#define SOFT " + std::to_string(q.soft) + "\n"; }

void World::resize(int w, int h, bool careful) { // careful: more pixels, for the telescope
  W = w; H = h; double k = clamp((careful ? (q.scale + 1) / 2 : q.scale) * sharp * autoScale, .25, 2); int a = std::max(64, (int)std::lround(w * k)), b = std::max(64, (int)std::lround(h * k)); if (a == scaledW && b == scaledH && made == q.samples) return;
  scaledW = a; scaledH = b; made = q.samples; scene.reset(); lit.reset(); airOut.reset(); ldr.reset(); downs.clear(); ups.clear();
  GLenum c = q.fine ? GL_RGBA16F : GL_R11F_G11F_B10F, small = GL_R11F_G11F_B10F; scene = target(a, b, c, q.samples, true); if (scene->msaa == 0 && q.samples > 1 && !caps.msaaTex) scene = target(a, b, c, q.samples, true);
  lit = target(a, b, c); airOut = target((a + q.airDiv - 1) / q.airDiv, (b + q.airDiv - 1) / q.airDiv, c, 0, false, c, Nearest); ldr = target(a, b, GL_RGBA8);
  for (int i = 0, x = a / 2, y = b / 2; i < 7 && std::min(x, y) >= 6; i++, x /= 2, y /= 2) { downs.push_back(target(x, y, small)); ups.push_back(target(x, y, small)); }
}
void World::pass(const char* name, const Target* t, const Params& p, const std::string& defs) { begin(t, W, H); state(false, false, Solid, 0); program(std::string("post_down+") + name, defs).use({&p, &post, &view, &air}); screen()->draw(); }

// ---- where everything is ------------------------------------------------------------------------------------------

void World::place(const Sky& sky, const CameraState& c) { // lines the whole Solar System up around the camera
  eye.quat = c.quat; eye.fov = c.fov; eye.h = scaledH; eye.w = scaledW; eye.tanY = std::tan(c.fov * DEG / 2); eye.tanX = eye.tanY * W / std::max(1, H); double perRad = scaledH / (2 * eye.tanY); time = sky.t;
  const V3& ref = sky.pos[c.ref]; const Star& home = STARS[sky.home]; double au = std::max(.05, (ref + c.pos).len() / AU / std::sqrt(home.L)), gain = std::pow(clamp(au, .05, 45), 1.65); // the eye gets used to weaker light further out
  for (int i = 0; i < N_BODIES; i++) { auto& x = visuals[i]; x.rel = sky.pos[i] - ref - c.pos; x.dist = x.rel.len(); double R = BODIES[i].radius; x.px = x.dist <= R ? 1e6 : std::asin(R / x.dist) * perRad; if (i) { double r = sky.pos[i].len(); x.sun = -sky.pos[i] / r; x.energy = SUN_POWER / sq(r / AU) * gain; } }
  insideOf = -1; for (int i = 0; i < N_BODIES; i++) if (BODIES[i].open() && visuals[i].dist <= BODIES[i].radius) { depthIn = visuals[i].dist / rim(i, sky); if (depthIn < 1) insideOf = i; }
  sunFar = au; { V3 a = starTint(home.T), b = starTint(STARS[0].T); sunTint = sky.home ? V3{a.x / b.x, a.y / b.y, a.z / b.z} : V3{1, 1, 1}; } sunDir = visuals[0].rel.unit(); energyHere = SUN_POWER / (au * au) * gain;

  double n = Eye::NEAR, f = Eye::FAR, d = f - n; M4 P; for (double& v : P.m) v = 0;
  P.m[0] = 1 / eye.tanX; P.m[5] = 1 / eye.tanY; P.m[11] = -1; if (caps.reversed) { P.m[10] = n / d; P.m[14] = f * n / d; } else { P.m[10] = -(f + n) / d; P.m[14] = -2 * f * n / d; }
  double lg = 2 / std::log2(f + 1); view.set("projectionMatrix", P); view.set("viewMatrix", M4::compose({}, c.quat.inv())); view.set("uLogK", lg); view.set("uNear", n); view.set("uFar", f); view.set("uLogDepth", caps.reversed ? 0. : lg); view.set("uFwd", c.quat * V3{0, 0, -1});
  post.set("uRight", c.quat * V3{eye.tanX, 0, 0}); post.set("uUp", c.quat * V3{0, eye.tanY, 0}); post.set("uFwd", c.quat * V3{0, 0, -1});
}
static double covered(double R, double d) { // share of the Sun's disc hidden by a disc R times as wide whose middle is d solar radii away
  if (d >= 1 + R) return 0;
  if (d <= std::abs(R - 1)) return std::min(1., R * R);
  double p = std::acos(clamp((d * d + 1 - R * R) / (2 * d), -1, 1)), k = std::acos(clamp((d * d + R * R - 1) / (2 * d * R), -1, 1)); return clamp((p + R * R * k - .5 * std::sqrt(std::max(0., (1 + R - d) * (d + 1 - R) * (d - 1 + R) * (d + 1 + R)))) / PI, 0, 1);
}
double World::sunSeen(const V3& p) const {
  V3 s = visuals[0].rel - p; double ds = s.len(), as = BODIES[0].radius / ds, seen = 1; s *= 1 / ds;
  for (int j = 1; j < N_BODIES; j++) { V3 w = visuals[j].rel - p; double l = w.len(), R = BODIES[j].radius * BODIES[j].squash, c = dot(w, s); if (c <= 0 || l <= R || c > ds) continue; double a = std::asin(R / l), sep = std::acos(clamp(c / l, -1, 1)); if (sep <= a + as) seen *= 1 - covered(a / as, sep / as); }
  return seen;
}
double World::moonShade(int i, const V3& p) const { // dimming of a whole sky by a moon passing in front of the Sun
  double s = 1, ds = visuals[0].rel.len(), as = BODIES[0].radius / ds;
  for (int j = 1; j < N_BODIES; j++) { if (j == i || (BODIES[j].parent != i && BODIES[i].parent != j)) continue; V3 v = visuals[j].rel - p; double a = BODIES[j].radius / v.len(), sep = angleBetween(v, visuals[0].rel); if (dot(v, visuals[0].rel) > 0 && sep <= a + as) s *= 1 - covered(a / as, sep / as); }
  return s;
}
void World::blockers(int i, float* out) const { // worlds standing between body i and the Sun, for eclipse shadows
  std::fill(out, out + 16, 0.f); int n = 0; auto& x = visuals[i];
  for (int j = 1; j < N_BODIES && n < 4; j++) { if (j == i) continue; auto& y = visuals[j]; V3 v = y.rel - x.rel; double along = dot(v, x.sun); if (along <= 0 || along > 5e10) continue; if ((v - x.sun * along).len() < BODIES[i].radius + BODIES[j].radius + along * .0095) { float* o = out + 4 * n++; o[0] = y.rel.x / 1000; o[1] = y.rel.y / 1000; o[2] = y.rel.z / 1000; o[3] = BODIES[j].radius / 1000; } }
}
double World::rim(int i, const Sky& sky) const { auto& x = visuals[i]; double y = (sky.rot[i].inv() * x.rel).y / -x.dist, k = BODIES[i].squash; return BODIES[i].radius / std::sqrt(1 - y * y + y * y / (k * k)); }
V3 World::dayAt(int i, const V3& from) const { return rgb(BODIES[i].color) * (clamp(dot(from.unit(), visuals[i].sun) * .9 + .08, .004, 1) * visuals[i].energy * .28); }

// ---- light in air ----------------------------------------------------------------------------------------------------

void World::useAir(int i) { // three small tables are worked out once for each planet: light that survives a path, light that bounces more than once, and the light of the whole sky
  if (i < 0) { air.set("uAir", 0, 6371, 6471, 1); return; }
  const Air& a = *BODIES[i].air; double R = BODIES[i].radius / 1000; air.set("uAir", 1, R, R + a.top / 1000, 1); if (i == tabled) return;
  tabled = i; auto km = [](const double* v) { return V3{v[0], v[1], v[2]} * 1000; }; air.set("uRay", km(a.rayleigh)); air.set("uMie", km(a.mie)); air.set("uMieAbs", km(a.mieAbsorb)); air.set("uMieG", V3{a.mieG[0], a.mieG[1], a.mieG[2]}); air.set("uOzone", km(a.ozone)); air.set("uAirH", a.rayleighH / 1000, a.mieH / 1000);
  Params p; p.set("uAlbedo", a.albedo); pass("air_passT", transmit.get(), p); pass("air_passM", multi.get(), p); pass("air_passS", skyLight.get(), p);
}
V3 airSunlight(int i, double h, double mu, double sun) { // the same sum as the first table, for one path, used to light the ship
  const Air& a = *BODIES[i].air; double R = BODIES[i].radius, top = R + a.top, r = R + std::max(0., h), hor = -std::sqrt(std::max(0., (r - R) * (r + R))) / r, up = clamp((mu - hor + sun) / (2 * sun), 0, 1); if (up == 0) return {};
  if (r > top) { double b = r * mu, q = b * b - (r - top) * (r + top); if (mu > 0 || q < 0) return grayV(1); mu = (r * mu + (-b - std::sqrt(q))) / top; r = top - 1; }
  double d = -r * mu + std::sqrt(std::max(0., r * r * (mu * mu - 1) + top * top)); V3 od; constexpr int N = 24;
  for (int n = 0; n < N; n++) { double s = d * (n + .5) / N, z = std::max(0., std::sqrt(r * r + s * s + 2 * r * mu * s) - R), er = std::exp(-z / a.rayleighH), em = std::exp(-z / a.mieH), oz = std::max(0., 1 - std::abs(z - 25000) / 15000); for (int k = 0; k < 3; k++) od[k] += a.rayleigh[k] * er + (a.mie[k] + a.mieAbsorb[k]) * em + a.ozone[k] * oz; }
  return V3{std::exp(-od.x * d / N), std::exp(-od.y * d / N), std::exp(-od.z * d / N)} * up;
}
void World::light(int i, Params& s, const Sky& sky) const {
  auto& x = visuals[i]; auto& b = BODIES[i]; s.set("uRot", mat3(sky.rot[i])); s.set("uSun", x.sun); s.set("uSunE", grayV(x.energy)); s.set("uTime", std::fmod(time, 3600)); s.set("uSunAng", BODIES[0].radius / sky.pos[i].len()); float f[16]; blockers(i, f); s.set("uBlock", f, 16);
  V3 shine{0, 1, 0}, power; if (b.parent > 0) { auto& y = visuals[b.parent]; auto& p = BODIES[b.parent]; V3 d = y.rel - x.rel; double l = d.len(); shine = d / l; power = rgb(p.color) * (2 * x.energy * p.albedo * sq(p.radius / l) * std::pow(clamp((1 - dot(shine, y.sun)) / 2, 0, 1), 1.5) * .67); } // earthshine on the Moon, Jupiter-light on Io
  s.set("uShine", shine); s.set("uShineE", power); s.set("uOwnAir", airBody == i ? 1. : 0.); s.set("uRadius", b.radius); s.set("uSlopeRange", x.lo, x.hi); s.set("uTint", x.tint); s.set("uVeil", b.deckHeight > 0 ? .94 : 0.); s.set("tMap", x.map); s.set("uMapGray", x.gray ? 1. : 0.); s.set("tSlopes", x.slopes); s.set("tSoil", soil); s.set("tNight", night); s.set("tClouds", clouds); s.set("uCloudTurn", 0.);
}
void World::choosePatches(int i, Params& s) const { // the two best photographs for the ground under the camera
  auto& x = visuals[i]; double on[2] = {0, 0}; for (auto* k : {"tPatch0", "tPatch1"}) s.set(k, plainPixel(128)); for (auto* k : {"uPatch0", "uPatch1"}) s.set(k, 0, 0, 1, 1);
  if (x.surface) {
    double lat, lon; latLonFromDir(x.surface->eye.unit(), lat, lon); struct Hit { double k; const Visual::Patch* p; }; std::vector<Hit> h;
    for (auto& p : x.patches) if (p.tex) { const double* r = p.info->rect; double k = std::max(std::abs(lon - (r[0] + r[2]) / 2) / (r[2] - r[0]), std::abs(lat - (r[1] + r[3]) / 2) / (r[3] - r[1])); if (k < 8) h.push_back({k * p.info->size, &p}); }
    std::sort(h.begin(), h.end(), [](auto& a, auto& b) { return a.k < b.k; }); if (h.size() > 2) h.resize(2); std::sort(h.begin(), h.end(), [](auto& a, auto& b) { return a.p->info->size > b.p->info->size; });
    for (size_t n = 0; n < h.size(); n++) { const double* r = h[n].p->info->rect; s.set(n ? "tPatch1" : "tPatch0", h[n].p->tex); s.set(n ? "uPatch1" : "uPatch0", r[0], r[1], r[2], r[3]); on[n] = 1; }
  }
  s.set("uPatchOn", on[0], on[1]);
}
void World::lightThings(const V3& at) { // what the ship and other built things are lit by: Sun, sky, and the world below
  int best = 1; double k = 0; for (int i = 1; i < N_BODIES; i++) { double s = BODIES[i].radius / (visuals[i].rel - at).len(); if (s > k) { k = s; best = i; } } k = std::min(1., k);
  auto& b = BODIES[best]; V3 c = rgb(b.color), around; groundTint = c * (b.albedo * 1.1 / std::max(.05, .3 * c.x + .5 * c.y + .2 * c.z)); solid.set("uGround", groundTint); solid.set("uSunDir", sunDir); solid.set("uSunLight", sunHere * energyHere); solid.set("uSunRaw", sunTint * energyHere); solid.set("uUp", (at - visuals[best].rel).unit());
  double blaze = clamp((BODIES[0].radius / visuals[0].dist - .1) / .6, 0, 1); around = V3{.5 * sunTint.x, .24 * sunTint.y, .09 * sunTint.z} * blaze + V3{.8, .9, 1.1} * (.035 * smooth(1.8, 3.2, std::log10(sunFar))) + grayV(.16 * solid.v["uLampOn"].f[0]); // next to the Sun, burning gas on every side lights the shadows; between the stars only their faint light is left
  if (insideOf >= 0) { V3 up = (at - visuals[insideOf].rel).unit(), l = deep.light; solid.set("uAround", l * 1.5); solid.set("uUp", up); solid.set("uSunDir", -up); solid.set("uSunLight", l * 1.4); solid.set("uSunRaw", V3{}); solid.set("uCap", 1, 0, 0, 0); return; } // light comes from everywhere, a little more from below
  solid.set("uAround", around); solid.set("uCap", std::sqrt(std::max(0., 1 - k * k)), k * k, airBody == best && visuals[best].dist < b.radius + (b.air ? b.air->top : 0) ? 1 : 0, 1);
}

// ---- shadows ---------------------------------------------------------------------------------------------------------------

void World::shadows(bool on, const V3& sun, const V3& anchor, const Q& rot, const V3& focus, bool shipOnly, const std::vector<Caster>* ground) { // three squares, each about ten times wider than the last
  float* M = shadow.v["uShadowM"].f; shadow.set("uShadowInfo", on && !shipOnly ? 1 : 0, caps.reversed ? 1 : 0, 1. / q.shadow, 0); if (!on) return;
  shadowFrame++; Q l = facing(-sun, std::abs(sun.y) > .9 ? V3{1, 0, 0} : V3{0, 1, 0}); V3 X = l * V3{1, 0, 0}, Y = l * V3{0, 1, 0}, a = rot * anchor; static const double SIZE[3] = {70, 900, 16000};
  for (int i = 0; i < (shipOnly ? 1 : 3); i++) {
    if (shadowFrame > 8 && ((i == 2 && shadowFrame % 4 != 1) || (i == 1 && q.shadow < 4096 && shadowFrame % 2))) { M4 t; V3 d = a - lastAnchor[i]; t.m[12] = d.x; t.m[13] = d.y; t.m[14] = d.z; (base[i] * t).to(M + i * 16); continue; } // the wide ones are redrawn every second and fourth frame, never both in one; in between they slide with the camera
    int d0 = draws, t0 = tris; double S = SIZE[i], half = S / 2, texel = S / q.shadow, px = i == 0 ? dot(focus, X) : 0, py = i == 0 ? dot(focus, Y) : 0, wx = dot(a, X) + px, wy = dot(a, Y) + py, sx = px - (wx - std::round(wx / texel) * texel), sy = py - (wy - std::round(wy / texel) * texel), depth = std::max(S * 1.5, 9000.), far = depth * 2; // moves in whole texels as seen from the ground
    V3 at = X * sx + Y * sy + sun * depth; M4 V = M4::compose(l.inv() * -at, l.inv()), P; for (double& v : P.m) v = 0; P.m[0] = P.m[5] = 1 / half; P.m[15] = 1; if (caps.reversed) { P.m[10] = 1 / far; P.m[14] = 1; } else { P.m[10] = -2 / far; P.m[14] = -1; }
    Params u; u.set("viewMatrix", V); u.set("projectionMatrix", P); begin(cascade[i].get()); glDepthMask(GL_TRUE); glClearDepthf(caps.reversed ? 0 : 1); glClear(GL_DEPTH_BUFFER_BIT); state(true, true, Solid, 0);
    auto inSquare = [&](const M4& m, double r) { V3 c{m.m[12], m.m[13], m.m[14]}; return std::abs(dot(c, X) - sx) < half + r && std::abs(dot(c, Y) - sy) < half + r; };
    if (!shipOnly) { auto& p = program("ground_shadow"); p.use({&u}); Params o; for (auto& c : ground[i]) if (inSquare(c.m, c.r)) { o.set("modelMatrix", c.m); o.set("uSplit", c.split); p.also(o); c.mesh->draw(); } }
    auto& p = program("solid_shadow"); auto& pi = program("solid_shadow", "#define INSTANCED\n"); Params o;
    for (int inst = 0; inst < 2; inst++) { auto& g = inst ? pi : p; bool started = false; for (auto& t : things) if (t.shadow && (t.mesh->instances > 0) == (inst > 0) && inSquare(t.m, t.r) && t.r * 2 > texel * 2) { if (!started) { g.use({&u}); started = true; } o.set("modelMatrix", t.m); g.also(o); t.mesh->draw(); } }
    M4 B; for (double& v : B.m) v = 0; B.m[0] = B.m[5] = .5; B.m[12] = B.m[13] = .5; B.m[15] = 1; B.m[10] = caps.reversed ? 1 : .5; B.m[14] = caps.reversed ? 0 : .5; base[i] = B * P * V; lastAnchor[i] = a; base[i].to(M + i * 16); shadowDraws[i] = draws - d0; shadowTris[i] = tris - t0;
  }
}

// ---- the picture --------------------------------------------------------------------------------------------------------------

void World::render(const Sky& sky, double dt, double now, bool snap, const V3& shipRel, const std::function<void()>& overlay, const std::function<void(const Eye&)>& extra) {
  draws = tris = 0; const bool only = gaze && gaze->only; const Gaze::Ball* ball = gaze && gaze->ball ? &*gaze->ball : nullptr; int near[2] = {-1, -1}; { // which worlds are near enough for real ground
    std::vector<std::pair<double, int>> l; for (int i = 1; i < N_BODIES; i++) { double k = visuals[i].dist / BODIES[i].radius; if (BODIES[i].kind == Kind::Rock && (k < 30 || (gaze && gaze->body == i && k < 400 && visuals[i].px > 250))) l.push_back({k, i}); } std::sort(l.begin(), l.end()); for (size_t i = 0; i < l.size() && i < 2; i++) near[i] = l[i].second;
  }
  auto isNear = [&](int i) { return i == near[0] || i == near[1]; };
  for (int i = 1; i < N_BODIES; i++) if (visuals[i].surface && !isNear(i) && !(home && home->body == i) && visuals[i].dist / BODIES[i].radius > 45) visuals[i].surface.reset();
  if (home && BODIES[home->body].kind == Kind::Rock && home->rel.len() < BODIES[home->body].radius * 3) { open(home->body, sky); auto& s = *visuals[home->body].surface; s.detail = q.detail; s.gaze.reset(); s.update(home->rel, sky.rot[home->body], now); } // keep the ground solid under the ship while looking elsewhere
  int inI = insideOf; airBody = -1; double airK = .006; if (inI < 0 && !only) for (int i = 1; i < N_BODIES; i++) if (BODIES[i].air && BODIES[i].radius / visuals[i].dist > airK) { airK = BODIES[i].radius / visuals[i].dist; airBody = i; }
  if (!blind) useAir(airBody);
  double seen = inI < 0 ? sunSeen(shipRel) : 0, sunSize = clamp(BODIES[0].radius / visuals[0].dist, .0001, .2); sunHere = sunTint * seen; air.set("uSunSize", sunSize); post.set("uFog", 0, 0, 0, 0);
  if (airBody >= 0) {
    auto& x = visuals[airBody]; auto& b = BODIES[airBody]; const Air& a = *b.air; air.set("uAirCenter", x.rel * .001); bool inside = x.dist < b.radius + a.top; air.v["uAir"].f[3] = inside ? std::max(moonShade(airBody, shipRel), .004) : 1;
    const Q& r = sky.rot[airBody]; V3 pole = r * V3{0, 1, 0}; post.set("uPole", pole.x, pole.y, pole.z, 1 / b.squash - 1); post.set("uToBody", mat3(r.inv())); post.set("uSun", x.sun); post.set("uSunE", grayV(x.energy)); post.set("uOvercast", airBody == EARTH ? 1. : 0.); post.set("uTimeS", std::fmod(now, 5000)); post.set("uCloudH", 5.5); post.set("uCloudTurn", 0.); post.set("tClouds", clouds);
    V3 h = shipRel - x.rel; double alt = h.len() - b.radius; if (alt < a.top * 1.5) { V3 l = airSunlight(airBody, alt, dot(h.unit(), x.sun), sunSize); sunHere = {sunHere.x * l.x, sunHere.y * l.y, sunHere.z * l.z}; }
    if (b.kind == Kind::Gas) { V3 c = dayAt(airBody, -x.rel); double k = 1 - clamp((x.dist - rim(airBody, sky)) / (a.scaleHeight * .8), 0, 1); post.set("uFog", c.x, c.y, c.z, k * k); } // the first haze of the cloud tops
    if (b.deckHeight > 0) { double k = std::exp(-sq((x.dist - b.radius - b.deckHeight) / 5000)); V3 c = rgb(b.deckColor) * (x.energy * .25 * clamp(.1 - dot(x.rel.unit(), x.sun), .01, 1)); post.set("uFog", c.x, c.y, c.z, k); }
  }

  struct Ground { int i; Surface* s; bool globe, deck; }; std::vector<Ground> grounds; std::vector<int> gas;
  for (int i = 1; i < N_BODIES; i++) {
    auto& x = visuals[i]; auto& b = BODIES[i]; if (only) { stars.dot(i, {0, 0, 1}, {}, 0); continue; } if (x.px > 2) prepare(i);
    double r1 = sky.pos[i].len() / AU, phase = std::pow(clamp((1 - dot(x.rel.unit(), x.sun)) / 2, .0005, 1), 1.4), mag = -26.74 + 5 * std::log10(r1) - 2.5 * std::log10(std::max(1e-30, b.albedo * sq(b.radius / x.dist) * phase)); V3 c = rgb(b.color); // far away: a point of light with the brightness an astronomer would measure
    stars.dot(i, x.rel.unit(), c * (1 / (.3 * c.x + .5 * c.y + .2 * c.z)), 1.35 * std::pow(10, -.4 * mag * .86) * (1 - clamp((x.px - .6) / .9, 0, 1))); if (x.px <= .6) continue;
    if (b.kind == Kind::Gas) { gas.push_back(i); continue; }
    double alt = x.dist - b.radius; bool veiled = b.deckHeight > 0 && alt > b.deckHeight; if (veiled) { grounds.push_back({i, nullptr, false, true}); if (alt > b.deckHeight * 3) continue; }
    if (isNear(i) && x.px > 14) open(i, sky);
    Surface* s = home && home->body == i ? nullptr : x.surface.get(); const Gaze* g = gaze && gaze->body == i ? &*gaze : nullptr;
    if (s) { s->detail = q.detail * clamp(60 / eye.fov, 1, g ? 1e5 : 3); s->gaze.reset(); if (g) s->gaze = Surface::Gaze{g->dir, g->spread, q.detail}; s->paintOn = i == EARTH && onlineEarth; s->update(x.rel, sky.rot[i], now); }
    if (!veiled) grounds.push_back({i, s && s->ready() ? s : nullptr, !(s && s->ready()), false});
  }
  if (blind) return;
  if (inI >= 0) { auto& x = visuals[inI]; V3 lit = dayAt(inI, -x.rel), c = rgb(BODIES[inI].color); deep.update(inI, sky.rot[inI].inv() * -x.rel, depthIn, sky.rot[inI], {lit.x / std::max(c.x, .01), lit.y / std::max(c.y, .01), lit.z / std::max(c.z, .01)}, now, storm, dt); }
  bool filter = gaze && gaze->body == 0 && gaze->filter; if (!ball) sun.update(visuals[0].rel, BODIES[0].radius, sky.rot[0], time, storm, eye, filter, sunTint, STARS[sky.home].T);
  else { V3 a = starTint(ball->T), b = starTint(STARS[0].T); for (int k = 0; k < 3; k++) a[k] = std::pow(a[k] / b[k], 1.7) * ball->share; sun.update(ball->rel, Gaze::BALL, Q::axis({.6, .8, 0}, ball->turn), time, storm, eye, true, a, ball->T); } // a little more colour than the eye would see

  Surface* low = near[0] > 0 ? visuals[near[0]].surface.get() : nullptr; std::vector<Caster> cast[3]; lightThings(shipRel);
  if (only) shadows(false, sunDir, {}, {}, shipRel, true, cast); else if (low && low->ready() && visuals[near[0]].dist - BODIES[near[0]].radius < 72000 && inI < 0) { auto& x = visuals[near[0]]; static const double RANGE[3] = {120, 1500, 14000}; for (int i = 0; i < 3; i++) low->casters(cast[i], sky.rot[near[0]], RANGE[i], i == 0 ? 0 : i == 1 ? 90 : 600); shadows(dot(x.rel.unit(), x.sun) < .12, x.sun, low->eye, sky.rot[near[0]], shipRel, false, cast); } else shadows(seen > 0 || inI >= 0, inI >= 0 ? -(shipRel - visuals[inI].rel).unit() : sunDir, {}, {}, shipRel, true, cast);

  nebulae.warm(); if (inI < 0) { // the telescope makes its clouds beforehand
    Lens l; if (gaze) l = gaze->sky.lens; else l = {eye.quat * V3{1, 0, 0}, eye.quat * V3{0, 1, 0}, eye.quat * V3{0, 0, -1}, eye.tanX, eye.tanY, STARS[sky.home].at() - visuals[0].rel / LIGHT_YEAR}; nebulae.prepare(l, scaledW, scaledH, gaze ? q.steps * 3 : q.steps, gaze.has_value(), beta, now);
  }
  begin(scene.get()); glDepthMask(GL_TRUE); glClearColor(0, 0, 0, 1); glClearDepthf(caps.reversed ? 0 : 1); glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);
  if (inI >= 0) deep.draw(view); else { stars.draw(view, sky, -visuals[0].rel, eye.quat, eye, beta, gaze ? &gaze->sky : nullptr); nebulae.draw(); }
  // the ship and buildings first: what they cover costs nothing afterwards
  std::string soft = "#define SOFT " + std::to_string(q.soft) + "\n"; if (!only) for (auto& t : things) if (t.visible && eye.sees({t.m.m[12], t.m.m[13], t.m.m[14]}, t.r)) { state(true, true, Solid, t.both ? 0 : 1); Params o; o.set("modelMatrix", t.m); program("solid", soft + t.defines + (t.mesh->instances ? "#define INSTANCED\n" : "")).use({&o, t.look, &solid, &air, &shadow, &view}); t.mesh->draw(); }
  if (inI < 0) {
    std::sort(grounds.begin(), grounds.end(), [&](auto& a, auto& b) { return visuals[a.i].dist < visuals[b.i].dist; });
    for (auto& g : grounds) {
      auto& x = visuals[g.i]; auto& b = BODIES[g.i]; Params s; light(g.i, s, sky); choosePatches(g.i, s); state(true, true, Solid, 1);
      if (g.deck) { double R = b.radius + b.deckHeight; s.set("uRadius", R); s.set("uTint", x.deckTint); s.set("tMap", x.deckMap); s.set("uMapGray", 0.); s.set("tSlopes", plainPixel(128)); s.set("uVeil", 0.); s.set("modelMatrix", M4::compose(x.rel, sky.rot[g.i], R)); program("ground", soft).use({&s, &air, &shadow, &view, &solid}); globe->draw(); continue; }
      if (g.s) { auto& p = program("ground", defines(g.i, true)); p.use({&s, &air, &shadow, &view, &solid}); g.s->draw(p, sky.rot[g.i], eye); } else { s.set("modelMatrix", M4::compose(x.rel, sky.rot[g.i], b.radius)); program("ground", defines(g.i, false)).use({&s, &air, &shadow, &view, &solid}); globe->draw(); }
    }
    for (int i : gas) { float f[16]; blockers(i, f); giants.draw(i, visuals[i].rel, sky.rot[i], time, visuals[i].sun, visuals[i].energy, BODIES[0].radius / sky.pos[i].len(), f, visuals[i].map, view); }
    if (ball) { sun.disc(view, view); sun.glow(view, view); } else if (!only && visuals[0].px > .4) { sun.disc(view, view); if (extra) extra(eye); sun.glow(view, view); } else if (extra) extra(eye);
    for (int i : gas) if (i == SATURN) giants.rings(visuals[i].rel, sky.rot[i], visuals[i].sun, visuals[i].energy, view);
  }
  resolve(*scene);

  V3 v = eye.quat.inv() * sunDir; double top = filter ? .7 : only ? 5 - 4.3 * (ball ? ball->dark : 0) : inI < 0 ? 5 / (1 + 10 * BODIES[0].radius / visuals[0].dist) : 5; post.set("uLim", .4, top); // beside the Sun the eye cannot open wide: the sky stays black
  final.v["uFlare"].f[2] = 0; post.set("uSunAt", 0, 0, 0, 0); post.set("uSunFar", 1.);
  if (v.z < 0 && inI < 0 && !filter && !only) { // where the Sun sits on screen
    double sx = .5 - v.x / v.z / eye.tanX / 2, sy = .5 - v.y / v.z / eye.tanY / 2, size = BODIES[0].radius / visuals[0].dist, a = std::tan(std::min(1.4, size)) / 2, l = std::max({sunHere.x, sunHere.y, sunHere.z}), edge = clamp(1.6 - 2 * std::max(std::abs(sx - .5), std::abs(sy - .5)), 0, 1);
    double here = airBody >= 0 ? clamp(1 - (visuals[airBody].dist - BODIES[airBody].radius) / (BODIES[airBody].air->scaleHeight * 3.2), 0, 1) * clamp(BODIES[airBody].air->density * 4, 0, 1) : 0;
    final.set("uFlare", sx, sy, edge * (l > 0 ? 1 : 0) * clamp(std::pow(.00465 / size, -.35), .25, 1.4) * clamp(1.2 - size * 9, 0, 1) * (.35 + .65 * (1 - here)) * (1 - smooth(1.6, 4., std::log10(sunFar))), std::max(.02, 1 - here * 1.15) * clamp(.03 / size, .05, 1)); final.set("uFlareC", V3{sunHere.x, sunHere.y * .96, sunHere.z * .9}); post.set("uSunAt", sx, sy, a / eye.tanX, a / eye.tanY); post.set("uSunFar", std::min(visuals[0].dist * .5, 1e19));
  }
  final.set("uFx", V3{eye.tanX / eye.tanY, .055, std::fmod(now, 10)}); finish(dt, snap, overlay);
}

void World::finish(double dt, bool snap, const std::function<void()>& overlay) { // air, glow, exposure and film response
  static uint32_t seed = 1; seed = seed * 1664525 + 1013904223; post.set("tDepth", scene->depth); Params p; const Target* from = scene.get();
  if (airBody >= 0) {
    post.set("uSeed", (seed >> 8) / 16777216.); p.set("uDown", (double)q.airDiv); pass("post_air", airOut.get(), p, "#define STEPS " + std::to_string(q.steps) + "\n"); p.set("tColor", scene->color); p.set("tS", airOut->color); p.set("tT", airOut->color1); pass("post_mix", lit.get(), p); from = lit.get();
  } else { p.set("tColor", scene->color); p.set("uDown", 0.); pass("post_copy", lit.get(), p); from = lit.get(); }
  overlay(); TexP src = from->color;
  for (size_t i = 0; i < downs.size(); i++) { auto& t = *downs[i]; p.set("tSrc", src); p.set("uFirst", i == 0 ? 1. : 0.); p.set("uPx", 1. / (t.w * 2), 1. / (t.h * 2)); pass("post_down", &t, p); src = t.color; }
  for (int i = (int)downs.size() - 2; i >= 0; i--) { p.set("tSrc", src); p.set("tBase", downs[i]->color); p.set("uPx", 1. / downs[i + 1]->w, 1. / downs[i + 1]->h); p.set("uK", .62); pass("post_up", ups[i].get(), p); src = ups[i]->color; }
  p.set("tSrc", downs[std::min<size_t>(1, downs.size() - 1)]->color); pass("post_lum", meter.get(), p); glBindTexture(GL_TEXTURE_2D, meter->color->id); glGenerateMipmap(GL_TEXTURE_2D);
  auto &old = expose[flip], &next = expose[flip ^= 1]; p.set("tSrc", meter->color); p.set("tOld", old->color); p.set("uK", V3{.18, snap ? 1. : 0., dt * 1.6}); pass("post_adapt", next.get(), p);
  final.set("tColor", from->color); final.set("tBloom", src); final.set("tExpose", next->color); pass("post_final", ldr.get(), final);
}
void World::show(double sharpness) { Params p; p.set("tColor", ldr->color); p.set("uPx", 1. / ldr->w, 1. / ldr->h); p.set("uAmount", sharpness); pass("post_sharp", nullptr, p); }
