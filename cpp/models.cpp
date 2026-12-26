#include "models.h"
#include <cstring>
using namespace gl;

static M4 at(double x, double y, double z, double rx = 0, double ry = 0, double rz = 0) { return M4::compose({x, y, z}, Q::axis({1, 0, 0}, rx) * Q::axis({0, 1, 0}, ry) * Q::axis({0, 0, 1}, rz)); }

ShipModel::ShipModel(int maps) {
  hull = loadMesh("hull"); structure = loadMesh("structure"); legNose = loadMesh("leg_nose"); legMain = loadMesh("leg_main"); room = loadMesh("cockpit0"); stick = loadMesh("cockpit1"); lever = loadMesh("cockpit2"); face = loadMesh("cockpit3");
  int w = std::min(maps / 2, 2048); for (auto [file, name, srgb] : {std::tuple{"models/hull_color.webp", "tPaint", true}, std::tuple{"models/hull_surface.webp", "tSurf", false}}) { Image im = loadImage(file, w); auto t = std::make_shared<Tex>(); if (im.w) upload(*t, bake(std::move(im), srgb, false, false), Repeat); paint.set(name, t); (srgb ? keepColor : keepSurf) = t; }
  screens = target(1536, 384, GL_RGBA8); for (auto* p : {&lights, &paint}) { p->set("uGlow", 1, 0, 0, 0); p->set("uInside", V3{}); }
}
void ShipModel::update(World& W, const V3& rel, const Q& q, double gear, double time, const Look& l) {
  matrix = M4::compose(rel, q); double b = std::fmod(time, 1.3); int blink = b < .07 || (b > .16 && b < .21); for (auto* p : {&lights, &paint}) p->set("uGlow", 1, l.main, std::max(l.lift, 0.), blink); if (l.gone) return;
  bool see = !inside && !l.hidden; double g = gear * gear * (3 - 2 * gear);
  W.things.push_back({hull.get(), matrix, &paint, "#define PAINT\n", false, see, true, rHull}); W.things.push_back({structure.get(), matrix, &lights, "", true, see, true, rHull});
  if (gear > .02) for (int i = 0; i < 3; i++) W.things.push_back({(i ? legMain : legNose).get(), matrix * (i == 0 ? at(0, -1.1 + (1 - g) * .3, -8.2, (1 - g) * 1.62) : at(i == 1 ? -4.1 : 4.1, -.6 + (1 - g) * .3, 4.6, (1 - g) * -1.6)), &lights, "", false, see, true, 4});
  if (!inside) return;
  double k = .05 + l.light; cabin.set("uGlow", k, 0, 0, 0); cabin.set("uInside", V3{.13, .137, .15} * k); glass = cabin; glass.set("tScreen", screens->color); static const char* S = "#define SCREENS\n";
  W.things.push_back({room.get(), matrix, &cabin, "", true, true, true, 12}); W.things.push_back({face.get(), matrix, &glass, S, false, true, false, 12});
  W.things.push_back({stick.get(), matrix * at(.74, .27, -8.32, l.pitch * .28, -l.yaw * .3, -l.roll * .3), &cabin, "", true, true, false, 1}); W.things.push_back({lever.get(), matrix * at(-.72, .27, -8.3, .5 - l.throttle), &cabin, "", true, true, false, 1});
}

// ---- glowing things ---------------------------------------------------------------------------------------------------

Glow::Glow() {
  cone = gl::cone(40, 40); ball = sphere(48, 32); flat = square(); std::vector<V3> p, n; std::vector<float> v; std::vector<uint32_t> ix; uint32_t base = 0;
  for (auto* f : {"hull", "structure"}) { // the hull and wings once more, as one skin for the plasma
    auto b = platform::asset(std::string("models/") + f + ".mesh"); uint32_t h[3]; std::memcpy(h, b.data(), 12); for (uint32_t i = 0; i < h[1]; i++) { const uint8_t* q = &b[12 + i * 32]; float x[3]; std::memcpy(x, q, 12); for (float c : x) v.push_back(c); for (int k = 0; k < 3; k++) v.push_back((int8_t)q[12 + k] / 127.f); }
    const uint8_t* q = &b[12 + size_t(h[1]) * 32]; for (uint32_t i = 0; i < h[2]; i++) { uint32_t x; std::memcpy(&x, q + i * 4, 4); ix.push_back(x + base); } base += h[1];
  }
  skin = std::make_shared<Mesh>(v.data(), v.size() * 4, 24, std::vector<Attr>{{"position", 3, GL_FLOAT, false, 0}, {"normal", 3, GL_FLOAT, false, 12}}, ix.data(), (int)ix.size(), GL_UNSIGNED_INT);
  Dice d{5}; std::vector<float> s; for (int i = 0; i < 420; i++) { float x = d(), y = d(), z = d(); for (float e : {0.f, 1.f}) for (float c : {x, y, z, e}) s.push_back(c); }
  specks = std::make_shared<Mesh>(s.data(), s.size() * 4, 16, std::vector<Attr>{{"position", 3, GL_FLOAT, false, 0}, {"end", 1, GL_FLOAT, false, 12}}, nullptr, 840, 0, GL_LINES);
}
void Glow::draw(World& W, const M4& ship, const V3&, const Q&, const State& o) {
  auto& T = W.litTarget(); begin(&T); Params u; u.set("uTime", std::fmod(o.time, 1000)); u.set("uRes", T.w, T.h); u.tex("tDepth", W.depth().id); double vac = clamp(1 - o.pressure / 45, 0, 1);
  static const struct { V3 p; double r; bool main; } F[7] = {{{0, .2, 14.05}, .98 * .9, true}, {{-4.1, -.52, 12.75}, .62 * .9, true}, {{4.1, -.52, 12.75}, .62 * .9, true}, {{-1.05, -1.62, -8}, .29, false}, {{1.05, -1.62, -8}, .29, false}, {{-1.2, -1.62, 7.6}, .29, false}, {{1.2, -1.62, 7.6}, .29, false}};
  if (o.own) for (auto& f : F) {
    double k = f.main ? o.main : o.lift; if (k <= .02) continue;
    double len = (f.main ? 7 + 9 * k : 3.2 + 2.5 * k) * (1 + vac * .6) * (o.boost && f.main ? 1.35 : 1) * f.r * (1 + .04 * std::sin(o.time * 61));
    u.set("modelMatrix", ship * M4::compose(f.p, Q::axis({1, 0, 0}, f.main ? 0 : PI / 2), V3{f.r, f.r, len})); u.set("uP", (.25 + k) * (f.main ? 1 : .55), vac, f.p.x * 3 + f.p.z, len / f.r);
    u.set("uC", o.light ? (o.mode == Mode::Star ? V3{.45, 1, .75} : o.mode == Mode::Super ? V3{1, .35, .8} : o.mode == Mode::Fast ? V3{.6, .4, 1} : V3{.25, .75, 1}) : V3{.3, .5, 1}); state(false, false, Add, 0); program("flame").use({&u, &W.view}); cone->draw();
  }
  if (o.heat > .01 && o.own) { u.set("modelMatrix", ship); u.set("uFlow", -o.flow); u.set("uHot", std::min(1.6, o.heat)); state(false, false, Add, 0); program("plasma").use({&u, &W.view}); skin->draw(); }
  if (o.ground && o.lift > .05 && o.height < 32) { double k = (1 - o.height / 32) * std::min(1., o.lift * 1.6), R = 10 + 24 * k; u.set("modelMatrix", M4::compose(o.below + o.up * .5, Q::between({0, 1, 0}, o.up) * Q::axis({1, 0, 0}, -PI / 2), R)); u.set("uDust", o.color.x, o.color.y, o.color.z, k * .85 * o.dust); state(false, false, Mix, 0); program("dust").use({&u, &W.view}); flat->draw(); }
  if (o.blast > 0) { double age = 1 - o.blast; u.set("modelMatrix", M4::compose(o.at, {}, 8 + 75 * std::sqrt(age))); u.set("uAge", age); state(false, false, Add, 1); program("fire").use({&u, &W.view}); ball->draw(); }
  if (o.speed > 4) { // specks of dust show which way you are moving; the box repeats around the camera
    double sp = std::min(o.speed, 4000.); V3 v = o.vel.unit(); shift += v * (-std::min(sp, 700.) * o.dt / 60); shift = {shift.x - std::floor(shift.x), shift.y - std::floor(shift.y), shift.z - std::floor(shift.z)};
    u.set("uShift", shift); u.set("uTrail", v * (.12 + std::min(sp, 900.) * .012)); u.set("uBox", 60.); u.set("uInk", .75, .85, 1, std::min(1., o.speed / 60) * .1 * o.bright); state(false, false, Add, 0); program("streaks").use({&u, &W.view}); specks->draw();
  }
}

// ---- station and bases ------------------------------------------------------------------------------------------------------

void stationAt(double t, V3& pos, V3& vel) {
  static const double A = BODIES[EARTH].radius + 420e3, N = std::sqrt(BODIES[EARTH].gm / (A * A * A)), INC = 51.6 * DEG, NODE = 140 * DEG; static const V3 ex = fromEquatorial(std::cos(NODE), std::sin(NODE), 0), ey = fromEquatorial(-std::sin(NODE) * std::cos(INC), std::cos(NODE) * std::cos(INC), std::sin(INC));
  double a = std::fmod(N * t, TAU), c = std::cos(a), s = std::sin(a); pos = ex * (c * A) + ey * (s * A); vel = ex * (-s * A * N) + ey * (c * A * N);
}
Built::Built() {
  for (auto& s : SITES) if (s.base) { V3 d = dirFromLatLon(s.lat, s.lon), n = flat(V3{0, 1, 0}, d).unit(), e = cross(n, d); bases.push_back({&s, d, Q::basis(e, d, -n)}); } // x east, y up, z south
  look.set("uInside", V3{});
}
bool Built::onPad(int body, const V3& p) const { for (auto& b : bases) if (b.site->body == body && b.size < 1e8 && (p.unit() - b.dir).len() * BODIES[body].radius < 24) return true; return false; }
void Built::pad(int body, const V3& p, Ground& out) const { for (auto& b : bases) if (b.site->body == body && b.size < 1e8 && (p.unit() - b.dir).len() * BODIES[body].radius < 22.5) { out.h = b.h; out.normal = b.dir; } }
void Built::update(World& W, const Sky& sky, double t, double time) {
  look.set("uGlow", 1, 0, 0, std::fmod(time, 1.6) < .12 ? 1 : 0); stationAt(t, pos, vel); V3 up = pos.unit(), f = vel.unit(); quat = Q::basis(-cross(up, f), up, -f); // keeps its belly to the Earth
  V3 p = W.visuals[EARTH].rel + pos; double far = p.len(); if (far < 90000) { if (!hub) hub = loadMesh("station"); W.things.push_back({hub.get(), M4::compose(p, quat), &look, "", false, true, far < 200, hub->bound}); }
  for (auto& b : bases) {
    int i = b.site->body; Surface* s = W.surface(i); double R = BODIES[i].radius; const Q& r = sky.rot[i]; if (!s || (r * (b.dir * R) + W.visuals[i].rel).len() > 30000) continue; Ground g;
    if (s->groundAt(b.dir * R, g, false) >= 0 && g.size < 600 && g.size < b.size * .99) { b.size = g.size; double top = -1e9; V3 e = b.turn * V3{1, 0, 0}, n = b.turn * V3{0, 0, 1}; for (int k = 0; k < 33; k++) { double a = k * 2.4, q = 24 * std::sqrt(k / 32.); if (s->groundAt(b.dir * R + e * (std::cos(a) * q) + n * (std::sin(a) * q), g, false) >= 0) top = std::max(top, g.h); } b.h = top + .32; }
    if (b.size > 1e8) continue;
    Q q = r * b.turn; V3 o = r * (b.dir * (R + b.h - .27)) + W.visuals[i].rel; bool sh = o.len() < 9000; if (!base) base = loadMesh("base"); W.things.push_back({base.get(), M4::compose(o, q), &look, "", true, true, sh, base->bound});
    if (b.site->id == "ksc") { if (!tower) tower = loadMesh("tower"); W.things.push_back({tower.get(), M4::compose(o + q * V3{-30, 0, -62}, q), &look, "", true, true, sh, tower->bound}); }
  }
}

// ---- rocks -------------------------------------------------------------------------------------------------------------------

Rocks::Rocks() { look.set("uGlow", 1, 0, 0, 0); look.set("uInside", V3{}); }
Rocks::Patch Rocks::make(int body, const Surface& s, const Surface::Node& t) {
  const Body& b = BODIES[body]; Dice rnd{uint32_t((t.k.face * 73856093) ^ (t.k.x * 19349663) ^ (t.k.y * 83492791) ^ t.k.level)}; double k = std::ldexp(1., t.k.level), dens = std::string(b.id) == "mars" ? .012 : .007 + .006 * b.craters; int n = std::min(260, (int)std::lround(dens * t.size * t.size * (.4 + 1.2 * rnd()))); Ground g; std::vector<float> l[5];
  for (int i = 0; i < n; i++) {
    double x = rnd(), y = rnd(); V3 up = cubeDir(t.k.face, (t.k.x + x) / k * 2 - 1, (t.k.y + y) / k * 2 - 1); double r = .09 / std::pow(rnd() + .004, .62), big = rnd(), turn = rnd() * TAU; if (big > .985) r *= 2.2; int kind = std::min(4, (int)(rnd() * 5)); if (s.groundAt(up * b.radius, g) < 0) continue;
    double a = rnd(), c = rnd(); float m[16]; M4::compose(up * (b.radius + g.h + r * .28) - t.center, Q::between({0, 1, 0}, g.normal) * Q::axis({0, 1, 0}, turn), V3{r * (.8 + a * .6), r * (.7 + c * .5), r}).to(m); l[kind].insert(l[kind].end(), m, m + 16);
  }
  Patch p{{}, t.center, frame, t.size}; for (int i = 0; i < 5; i++) if (!l[i].empty()) { auto m = loadMesh(fmt("stone%d", i)); m->perInstance(l[i].data(), l[i].size() * 4, 64, {{"instanceMatrix", 16, GL_FLOAT, false, 0}}, (int)l[i].size() / 16); p.meshes.push_back(m); }
  return p;
}
void Rocks::update(World& W, int i, const Q& rot, double height) {
  frame++; const Body& b = BODIES[i]; std::string id = b.id; if (body != i) { patches.clear(); body = i; V3 c = rgb(b.color); look.set("uRock", c * (b.albedo * .95 / std::max(c.x * .3 + c.y * .5 + c.z * .2, .02))); }
  Surface* s = W.surface(i);
  if (s && s->ready() && height < 900 && b.kind == Kind::Rock && id != "earth" && id != "venus" && id != "titan" && frame % 6 == 0) {
    int level = std::max(3, (int)std::lround(std::log2(b.radius * PI * .5 / 95))), made = 0;
    s->near(level, 420, [&](const Surface::Node& n) { uint64_t key = uint64_t(n.k.face) << 56 | uint64_t(n.k.x) << 28 | n.k.y; auto p = patches.find(key); if (p != patches.end()) p->second.seen = frame; else if (made++ < 1) patches.emplace(key, make(i, *s, n)); });
  }
  for (auto p = patches.begin(); p != patches.end();) { if (frame - p->second.seen > 40) { p = patches.erase(p); continue; } M4 m = M4::compose(rot * p->second.center + W.visuals[i].rel, rot); for (auto& x : p->second.meshes) W.things.push_back({x.get(), m, &look, "#define ROCK\n", false, true, true, p->second.size}); ++p; }
}
