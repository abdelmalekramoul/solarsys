#include "sky.h"
#include <sstream>
#include <cstring>
using namespace gl;

// ---- stars --------------------------------------------------------------------------------------------------

static V3 starColor(double bv) { // like a glowing body of that temperature
  double t = 4600 * (1 / (.92 * bv + 1.7) + 1 / (.92 * bv + .62)) / 100, r = t <= 66 ? 255 : 329.7 * std::pow(t - 60, -.1332), g = t <= 66 ? 99.47 * std::log(t) - 161.12 : 288.12 * std::pow(t - 60, -.0755), b = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * std::log(t - 10) - 305.04;
  auto f = [](double v) { return std::pow(clamp(v, 0, 255) / 255, 2.2); }; return {f(r), f(g), f(b)};
}
static double brightness(double mag) { return 1.35 * std::pow(10, -.4 * mag * .86); } // slightly compressed, as the eye does
static constexpr double GALAXY = .075, SCOPE = 1; // light of the points in the wide view, and in the telescope
Stars::Stars(double share) : share(share), d((N_BODIES + STARS.size()) * 7) {
  auto raw = platform::asset("sky/stars.bin"); int n = (int)raw.size() / 10; std::vector<float> v; v.reserve(n * 7); auto book = std::make_shared<Bunch>("real", n); // the stars of our night sky, with their measured distances
  for (int i = 0; i < n; i++) {
    const uint8_t* r = (const uint8_t*)&raw[i * 10]; int16_t q[3]; uint16_t far; std::memcpy(q, r, 6); std::memcpy(&far, r + 6, 2); V3 p = V3{(double)q[0], (double)q[1], (double)q[2]}.unit() * (16 * std::exp2(far / 6000.));
    double mag = r[8] / 20. - 2, bv = r[9] / 80. - .5; V3 c = starColor(bv); book->at[i] = p; book->mag[i] = mag; book->T[i] = 4600 * (1 / (.92 * bv + 1.7) + 1 / (.92 * bv + .62)); c *= 1 / (.3 * c.x + .5 * c.y + .2 * c.z); for (double x : {p.x, p.y, p.z, c.x, c.y, c.z, brightness(mag) * std::pow(p.len(), 1.72)}) v.push_back(x);
  }
  field = points(v); dots = points(d, true); close = std::make_shared<Mesh>(nullptr, 0, 24, std::vector<Attr>{{"position", 3, GL_FLOAT, false, 0}, {"tint", 3, GL_FLOAT, false, 12}}, nullptr, 0, 0, GL_POINTS, true);
  auto g = platform::asset("sky/galaxy.bin"); uint32_t h[2] = {}; if (g.size() > 8 + sizeof start) std::memcpy(h, g.data(), 8);
  if (h[0] == 0x4c584147 && h[1] == SIDE) {
    std::memcpy(start, &g[8], sizeof start); galaxy = std::make_shared<Mesh>(&g[8 + sizeof start], g.size() - 8 - sizeof start, 8, std::vector<Attr>{{"aDir", 2, GL_SHORT, true, 0}, {"aData", 4, GL_UNSIGNED_BYTE, true, 4}}, nullptr, start[PARTS], 0, GL_POINTS);
    for (int f = 0; f < 6; f++) for (int y = 0; y < SIDE; y++) for (int x = 0; x < SIDE; x++) { int k = (f * SIDE + y) * SIDE + x; auto at = [&](double u, double w) { double p[3]; p[f / 2] = f % 2 ? -1 : 1; p[(f / 2 + 1) % 3] = std::tan((u / SIDE - .5) * PI / 2); p[(f / 2 + 2) % 3] = std::tan((w / SIDE - .5) * PI / 2); return V3{p[0], p[1], p[2]}.unit(); }; middle[k] = at(x + .5, y + .5); for (int q = 0; q < 4; q++) wide[k] = std::max(wide[k], angleBetween(middle[k], at(x + q % 2, y + q / 2))); }
  }
  auto at = [](double ra, double de) { return fromEquatorial(std::cos(de * DEG) * std::cos(ra * DEG), std::cos(de * DEG) * std::sin(ra * DEG), std::sin(de * DEG)); };
  auto t = platform::asset("sky/sky.txt"); std::istringstream in(std::string(t.begin(), t.end())); std::string l; std::vector<float> seg;
  while (std::getline(in, l)) {
    std::istringstream s(l.substr(2)); std::string name;
    if (l[0] == 'N') { V3 p; s >> p.x >> p.y >> p.z; std::getline(s >> std::ws, name); names.push_back({name, p}); }
    else if (l[0] == 'C') { double ra, de; s >> ra >> de; std::getline(s >> std::ws, name); constellations.push_back({name, at(ra, de)}); }
    else { std::vector<double> p; double x; while (s >> x) p.push_back(x); for (size_t i = 0; i + 3 < p.size(); i += 2) for (V3 q : {at(p[i], p[i + 1]), at(p[i + 2], p[i + 3])}) for (double c : {q.x, q.y, q.z, .0075, .0137, .0242, 1.}) seg.push_back(c); }
  }
  if (galaxy) { std::vector<std::pair<std::string, V3>> known; for (auto& q : names) known.push_back({q.name, q.at}); deep.start(std::move(g), 8 + sizeof start, book, known); }
  figures = points(seg); figures->mode = GL_LINES; for (auto& s : STARS) if (&s != &STARS[0] && s.V + 5 * std::log10(s.at().len() / 32.6156) < 4.6) { std::string n = s.name; if (n.size() > 2 && n.substr(n.size() - 2) == " A") n.resize(n.size() - 2); if (n.size() < 2 || n.substr(n.size() - 2) != " B") names.push_back({n, s.at()}); }
}
void Stars::dot(int i, const V3& r, const V3& c, double flux) { float* p = &d[i * 7]; p[0] = r.x; p[1] = r.y; p[2] = r.z; p[3] = c.x; p[4] = c.y; p[5] = c.z; p[6] = flux; }
void Stars::draw(const Params& view, const Sky& sky, const V3& eye, const Q& cam, const Eye& e, const V3& beta, const Scope* scope) {
  double part1 = scope ? 1 - scope->show : 1; // what is left of the wide view
  for (size_t k = 0; k < STARS.size(); k++) { // the stars you can fly to
    const Star& s = STARS[k]; V3 r = sky.star((int)k) - eye; double l = r.len(), px = BODIES[0].radius / l * e.h / (2 * e.tanY); dot(N_BODIES + (int)k, r / l, starTint(s.T), std::min(brightness(s.V + 5 * std::log10(std::max(l / LIGHT_YEAR, 1e-9) / 32.6156)), 400.) * ((int)k == sky.home ? 1 - clamp((px - .4) / .5, 0, 1) : part1));
  }
  glBindBuffer(GL_ARRAY_BUFFER, dots->vbo); glBufferSubData(GL_ARRAY_BUFFER, 0, d.size() * 4, d.data()); Params u; u.set("uBeta", beta); u.set("uPixel", e.h / 1000.); V3 here = STARS[sky.home].at() + eye / LIGHT_YEAR; u.set("uShip", here); u.set("uClear", scope ? scope->clear : 0); state(false, false, Add, 0);
  if (part1 > 0 && galaxy) {
    double fast = beta.len(), part = share * (fast > .05 && share < .8 ? .6 : 1), reach = std::atan(std::hypot(e.tanX, e.tanY)) + here.len() / 64 + .03; V3 f = cam * V3{0, 0, -1}; u.set("uGain", GALAXY / part * part1); program("stars", "#define GALAXY\n").use({&u, &view});
    glBindVertexArray(galaxy->vao); int from = 0, n = 0; auto flush = [&] { if (n) { glDrawArrays(GL_POINTS, from, n); draws++; } n = 0; };
    for (int k = 0; k < PARTS; k++) if (fast > .05 || angleBetween(f, middle[k]) < reach + wide[k]) { int count = (int)((start[k + 1] - start[k]) * part); if (n && from + n == start[k]) n += count; else { flush(); from = start[k]; n = count; } } flush();
  }
  if (part1 > 0) { u.set("uGain", part1); program("stars", "#define PLACE\n").use({&u, &view}); field->draw(); }
  u.set("uGain", 1.); program("stars").use({&u, &view}); dots->draw(); if (lines && part1 > .5) { program("lines").use({&u, &view}); figures->draw(); }
  spots.clear(); which.clear(); if (part1 < 1) { project(*scope, sky.home); if ((close->count = (int)which.size())) { glBindBuffer(GL_ARRAY_BUFFER, close->vbo); glBufferData(GL_ARRAY_BUFFER, spots.size() * 4, spots.data(), GL_STREAM_DRAW); state(false, false, Add, 0); program("field").use({&u}); close->draw(); } }
}
void Stars::project(const Scope& S, int home) { // puts every star that the telescope can see on the picture
  const Lens& L = S.lens; double half = std::atan(L.tanY), level = levelFor(2 * half), gain = lightAt(level) * SCOPE * S.show, edge = std::min(1.02, .95 * L.tanY / L.tanX); bool ir = S.clear > .5; deep.collect(L.look, half, L.ship, ir, .006);
  V3 R = L.right / L.tanX, U = L.up / L.tanY, F = L.look; size_t b = 0; for (auto& [from, show] : deep.bunches) {
    const float* light = ir ? from->heat.data() : from->lum.data(); bool near = from == deep.near; float K = gain * show;
    for (int i = 0; i < from->n; i++) {
      V3 p = from->at[i] - L.ship; double z = ::dot(p, F); if (z <= 0) continue; double X = ::dot(p, R) / z, Y = ::dot(p, U) / z; if (X < -edge || X > edge || Y < -.95 || Y > .95) continue;
      float f = light[i] * K; if (near) { if (i == home) continue; f *= std::pow(p.len2() / 1063.78, -.62); } if (f < .012f) continue; f = std::min(f, 90.f); const float* c = &from->rgb[i * 3]; spots.insert(spots.end(), {(float)X, (float)Y, f, c[0], c[1], c[2]}); which.push_back({(uint16_t)b, i});
    } b++;
  }
}
DeepSky::Seen Stars::pick(double x, double y, double aspect, double reach) const {
  int best = -1; double least = 1; for (size_t i = 0; i < which.size(); i++) { const float* s = &spots[i * 6]; double off = std::hypot((s[0] - x) * aspect, s[1] - y) / reach, k = off - .07 * std::log2(1 + s[2] * 8); if (off < 1 && k < least) { least = k; best = (int)i; } } // bright stars are easier to hit
  return best < 0 ? DeepSky::Seen{} : DeepSky::Seen{deep.bunches[which[best].first].from, which[best].second};
}

// ---- the Sun ---------------------------------------------------------------------------------------------------

constexpr int STEPS = 40, SPOTS = 9000, PER = 10;
static MeshP ribbons() { // a strip that the shader bends along the path of the plasma
  std::vector<float> v; std::vector<uint16_t> ix; for (int i = 0; i <= STEPS; i++) { for (float y : {-1.f, 1.f}) { v.push_back(i / (float)STEPS); v.push_back(y); v.push_back(0); } if (i < STEPS) for (int q : {0, 1, 2, 1, 3, 2}) ix.push_back(i * 2 + q); }
  return std::make_shared<Mesh>(v.data(), v.size() * 4, 12, std::vector<Attr>{{"position", 3, GL_FLOAT, false, 0}}, ix.data(), (int)ix.size(), GL_UNSIGNED_SHORT);
}
static const std::vector<Attr> EVENT{{"aEvent", 1, GL_FLOAT, false, 0}, {"aThread", 1, GL_FLOAT, false, 4}, {"aKind", 1, GL_FLOAT, false, 8}, {"aSpot", 4, GL_FLOAT, false, 12}};
Sun::Sun(double amount) {
  ball = sphere(128, 64); quad = square(); for (int i = 0; i < SPOTS; i++) { double y = 1 - 2 * (i + .5) / SPOTS, r = std::sqrt(1 - y * y), a = i * 2.399963; spots.push_back({std::cos(a) * r, y, std::sin(a) * r}); }
  int arcs = (int)std::lround(170 * amount), blasts = (int)std::lround(70 * amount); std::vector<float> v, f; auto add = [](std::vector<float>& o, float e, float t, float k) { for (float x : {e, t, k, 0.f, 0.f, 0.f, 0.f}) o.push_back(x); };
  for (int e = 0; e < arcs; e++) for (int i = 0; i < 16; i++) add(v, e + 1, i + 1, 0);
  for (int e = 0; e < blasts; e++) { for (int i = 0; i < 26; i++) add(v, arcs + e + 1, i + 1, 1); add(f, arcs + e + 1, 0, 0); }
  far = ribbons(); far->perInstance(v.data(), v.size() * 4, 28, EVENT, (int)v.size() / 7); near = ribbons(); flash = square(); flash->perInstance(f.data(), f.size() * 4, 28, EVENT, blasts); slots = (int)std::lround(210 * std::min(1., amount));
}
void Sun::update(const V3& rel, double R, const Q& rot, double time, double storm, const Eye& e, bool filter, const V3& tint, double kelvin) {
  V3 hot = starTint(kelvin); u.set("uTint", tint); u.set("uHot", 1.5 * std::pow(hot.x, 1.7), 1.5 * std::pow(hot.y, 1.7), 1.5 * std::pow(hot.z, 1.7), .92 * smooth(5900, 8200, kelvin));
  double l = rel.len(), k = R / l; auto c1 = [](double x) { return clamp(x, 0, 1); }; close = filter ? 1 : c1((k - .075) / .05);
  u.set("uTime", std::fmod(time, 1e6)); u.set("uStorm", std::fmod(storm, 2e4)); u.set("uNearness", filter ? 1 : c1((k - .02) / .12)); u.set("uClose", close); u.set("uFine", c1(1.3 - (l / R - 1) / .12));
  u.set("uRight", e.quat * V3{1, 0, 0}); u.set("uUp", e.quat * V3{0, 1, 0}); u.set("uC", rel); u.set("uR", R); u.set("uToBody", mat3(rot.inv())); u.set("uPole", rot * V3{0, 1, 0}); u.set("uThin", 2 * e.tanY / e.h * .75);
  mDisc = M4::compose(rel, {}, R * 1.002); mCorona = M4::compose(rel, {}, R); mHalo = M4::compose(rel, {}, R * 7.2); on = filter || k > .03; double high = l / R - 1; low = on && high < .5;
  if (low) { u.set("uLocal", clamp((.5 - high) / .3, .001, 1)); V3 p = (rot.inv() * -rel).unit(); if ((p - at).len() > .012) hand(p); } else u.set("uLocal", 1.);
}
void Sun::hand(const V3& p) {
  at = p; std::vector<std::pair<double, int>> best; double cap = std::cos(std::min(1.2, 2.2 * std::sqrt(slots * 1.25 / SPOTS))); for (int i = 0; i < SPOTS; i++) if (double d = dot(spots[i], p); d > cap) best.push_back({-d, i});
  std::sort(best.begin(), best.end()); std::vector<int> kinds[2]; for (auto& b : best) kinds[b.second % 4 == 0].push_back(b.second); // every fourth place explodes, the others make arcs
  size_t next[2] = {0, 0}; std::vector<float> v;
  for (int e = 0; e < slots; e++) { int k = e % 4 == 0, i = next[k] < kinds[k].size() ? kinds[k][next[k]++] : -1; V3 s = i < 0 ? V3{0, 0, -1} : spots[i]; double q = std::fmod(i * .618034, 1); for (int j = 0; j < PER; j++) for (double x : {1000. + i, j + 1., (double)k, s.x, s.y, s.z, i < 0 ? 1e-7 : .01 + .034 * q * q}) v.push_back(x); }
  near->perInstance(v.data(), v.size() * 4, 28, EVENT, slots * PER, true);
}
void Sun::disc(const Params& view, const Params& depth) { u.set("modelMatrix", mDisc); state(true, true, Solid, -1); program("sun").use({&u, &view, &depth}); ball->draw(); }
void Sun::glow(const Params& view, const Params& depth) {
  if (close > 0) { u.set("modelMatrix", mHalo); state(true, false, Add, -1); program("halo").use({&u, &view, &depth}); ball->draw(); }
  if (close < 1) { u.set("modelMatrix", mCorona); state(true, false, Add, 0); program("corona").use({&u, &view, &depth}); quad->draw(); }
  if (!on) return;
  state(true, false, Add, 0); program("arcs").use({&u, &view, &depth}); far->draw(); if (low && near->instances) near->draw(); program("flash").use({&u, &view, &depth}); flash->draw();
}

// ---- planets without ground ----------------------------------------------------------------------------------------

Giants::Giants() { ball = sphere(192, 96); sheet = gl::ring(RING_IN, RING_OUT, 256, 8); ring = pixel(0, 0, 0, 0); }
void Giants::draw(int i, const V3& rel, const Q& rot, double time, const V3& sun, double energy, double sunAng, const float* blockers, const TexP& map, const Params& view) {
  const Body& b = BODIES[i]; double R = b.radius; Params u; u.set("modelMatrix", M4::compose(rel, rot, V3{R, R * b.squash, R})); u.set("uRot", mat3(rot)); u.set("uCenter", rel); u.set("uTime", std::fmod(time, 1e8)); u.set("uClose", clamp(1.6 - (rel.len() - R) / (R * .6), 0, 1));
  u.set("uFlat", b.squash * b.squash); u.set("uSun", sun); u.set("uSunE", V3{energy, energy, energy}); u.set("uSunAng", sunAng); u.set("uBlock", blockers, 16); u.set("tRing", ring); u.set("tMap", map);
  std::string id = b.id; state(true, true, Solid, 1); program("giant", std::string(b.map ? "#define MAP\n" : "") + (i == SATURN ? "#define RING\n" : "") + (id == "neptune" ? "#define NEPTUNE\n" : "")).use({&u, &view}); ball->draw();
}
void Giants::rings(const V3& rel, const Q& rot, const V3& sun, double energy, const Params& view) {
  Params u; u.set("modelMatrix", M4::compose(rel, rot * Q::axis({1, 0, 0}, -PI / 2))); u.set("uCenter", rel); u.set("uPole", rot * V3{0, 1, 0}); u.set("uSun", sun); u.set("uSunE", V3{energy, energy, energy}); u.set("tRing", ring);
  state(true, false, Mix, 0); program("rings").use({&u, &view}); sheet->draw();
}

// ---- inside --------------------------------------------------------------------------------------------------------

Inside::Inside() { ball = sphere(32, 16); }
struct Tone { double at; V3 cold, warm, hot; V4 look; };
void Inside::update(int i, const V3& from, double x, const Q& rot, const V3& day, double now, double storm, double dt) {
  const Body& b = BODIES[i]; double speed = std::min(1e12, (from - last).len() / std::max(dt, 1e-3)), size = 140; last = from; float sh[28];
  for (int s = 0; s < 7; s++) { // a shell that rushes past faster than the eye can follow fades out
    double slow = 1 - smooth(.8, 3.5, speed * .05 / size); auto wrap = [&](double v) { double c = v / size; return c - 512 * std::floor(c / 512) - 256; }; V3 v = rot * V3{wrap(from.x), wrap(from.y), wrap(from.z)};
    sh[s * 4] = v.x; sh[s * 4 + 1] = v.y; sh[s * 4 + 2] = v.z; sh[s * 4 + 3] = (s == 6 ? 1 : slow) * (.6 + s * .12); size *= s == 0 ? 9 : 13;
  }
  u.set("uShell", sh, 28); u.set("uUp", rot * from.unit()); u.set("uT", std::fmod(storm, 5000)); V3 warm, hot; V4 sky, flash;
  auto blend = [&](const std::vector<Tone>& l) { // colours at set depths, mixed in between
    size_t n = 0; while (n + 2 < l.size() && l[n + 1].at > x) n++;
    auto &a = l[n], &z = l[n + 1]; double k = 1 - smooth(z.at, a.at, x); u.set("uCold", mix(a.cold, z.cold, k)); warm = mix(a.warm, z.warm, k); hot = mix(a.hot, z.hot, k); u.set("uWarm", warm); u.set("uHot", hot);
    u.set("uLook", lerp(a.look.x, z.look.x, k), lerp(a.look.y, z.look.y, k), lerp(a.look.z, z.look.z, k), lerp(a.look.w, z.look.w, k));
  };
  if (i == 0) blend({{1, {.42, .07, .008}, {1.15, .36, .05}, {2.1, 1.15, .4}, {2.6, .45, .16, .12}}, {.74, {.85, .24, .03}, {1.5, .66, .16}, {2.3, 1.5, .7}, {2.2, .35, .12, .15}}, {.6, {1.25, .6, .18}, {1.8, 1.15, .5}, {2.3, 1.8, 1.1}, {1.5, -.2, .1, .25}},
    {.28, {1.5, 1.05, .55}, {1.95, 1.6, 1.1}, {2.3, 2.1, 1.8}, {1.4, 0, .08, .35}}, {.1, {.3, .46, 1.05}, {.75, 1.05, 1.7}, {1.7, 1.95, 2.3}, {2.1, 0, .05, .8}}, {0, {.22, .36, 1.15}, {.6, .95, 1.8}, {1.8, 2.05, 2.5}, {2.4, 0, 0, 1.1}}});
  else {
    std::string id = b.id; V3 a{.30, .09, .02}, m{1, .42, .12}, h{1.5, 1, .55}; if (id == "saturn") a = {.28, .13, .03}, m = {.95, .56, .2}, h = {1.45, 1.15, .7}; if (id == "uranus") a = {.02, .16, .2}, m = {.14, .62, .66}, h = {.75, 1.3, 1.25}; if (id == "neptune") a = {.015, .06, .24}, m = {.1, .32, .85}, h = {.6, 1, 1.5};
    blend({{1, a * .02, a * .05, a * .09, {2.2, .35, .05, 0}}, {.985, a * .1, a * .25, m * .22, {2.6, .4, .22, 0}}, {.9, a * .6, m * .45, m, {2.6, .3, .22, .08}}, {.7, a, m, h, {2.3, .1, .16, .25}}, {.25, m, h, h * 1.35, {1.9, 0, .1, .5}}, {0, h * .8, h * 1.1, h * 1.6, {2.2, 0, 0, .9}}});
    double k = std::exp(-(1 - x) * b.radius / 260e3); V3 c = rgb(b.color); sky = {c.x * day.x, c.y * day.y, c.z * day.z, k};
    double beat = std::floor(now / 3.7), f = now / 3.7 - beat; auto r = [&](double n) { double q = std::sin((beat + n) * 91.7) * 43758.5453; return q - std::floor(q); }; // now and then a slow flicker of lightning in the dark below the clouds
    if (r(0) > .45 && x > .93) { V3 d = V3{r(1) - .5, r(2) - .8, r(3) - .5}.unit(); flash = {d.x, d.y, d.z, 1.6 * smooth(0, .06, f) * std::exp(-f * 9) * smooth(.93, .97, x) * (1 - k)}; }
  }
  u.set("uSky", sky.x, sky.y, sky.z, sky.w); u.set("uFlash", flash.x, flash.y, flash.z, flash.w); light = mix(warm, hot, .25) + V3{sky.x, sky.y, sky.z} * (sky.w * .5);
}
void Inside::draw(const Params& view) { state(false, false, Solid, 0); program("deep", "#define SHELLS 7\n").use({&u, &view}); ball->draw(); }
