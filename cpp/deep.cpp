#include "deep.h"
#include <chrono>
#include <ctime>

struct Row { const char *name, *group, *shape; double x, y, z, size, T, R; std::vector<double> look; const char* note; };
static const std::vector<Row>& rows() { static const std::vector<Row> R = {
#include "famous.inc.h"
}; return R; }
std::vector<SightP>& sights() {
  static std::vector<SightP> l = [] { std::vector<SightP> o; for (auto& r : rows()) { auto s = std::make_shared<Sight>(); s->id = s->name = r.name; s->group = r.group; s->shape = r.shape; s->note = r.note; s->at = {r.x, r.y, r.z}; s->radius = r.size ? r.size / 2 * LIGHT_YEAR : r.R * SUN_RADIUS; s->look = r.look; s->T = r.T; s->L = r.R * r.R * std::pow(r.T / 5772, 4); o.push_back(s); } return o; }(); return l;
}
SightP sightById(const std::string& id) { for (auto& s : sights()) if (s->id == id) return s; return nullptr; }
SightP sightOfStar(int k) { const Star& q = STARS[k]; auto s = std::make_shared<Sight>(); s->id = "near " + std::to_string(k); s->name = q.name; s->group = "Nearest stars"; s->note = q.note; s->at = q.at(); s->radius = q.R * SUN_RADIUS; s->shape = "star"; s->T = q.T; s->L = q.L; s->star = k; return s; }

static Dice dice(int32_t a, int32_t b, int32_t c, int32_t d) { return {(uint32_t)a * 73856093u ^ (uint32_t)b * 19349663u ^ (uint32_t)c * 83492791u ^ (uint32_t)d * 39916801u}; } // plain 32-bit steps, so that every version of the game finds the same star in the same place
static double bell(Dice& r) { double x = 0; for (int i = 0; i < 6; i++) x += r(); return (x - 3) * 1.414; }
static double unseen(double T) { return T < 5000 ? -6 * std::pow(5000 / T - 1, 1.2) : T > 8000 ? -5 * std::log10(T / 8000) : 0; } // between the light we see and all the light of a star, in magnitudes
Known starFrom(double mag, double ly, double tau, double T, bool keep) {
  static const double DWARF[][2] = {{-6, 40000}, {-3, 25000}, {0, 10500}, {1.5, 8800}, {3, 7000}, {4.8, 5800}, {6.5, 5000}, {8.5, 4000}, {11, 3400}, {14, 3000}, {17, 2700}}; constexpr int N = 11;
  double M = mag - 5 * std::log10(ly / 32.6156) - 1.086 * tau; if (!keep && M > 1.5) { int i = 1; while (i < N - 1 && DWARF[i][0] < M) i++; auto &a = DWARF[i - 1], &b = DWARF[i]; T = a[1] * std::pow(b[1] / a[1], clamp((M - a[0]) / (b[0] - a[0]), 0, 1)) * (.94 + .12 * std::fmod(T, 1)); }
  double L = std::pow(10, (4.74 - M - unseen(T)) / 2.5); return {T, L, clamp(std::sqrt(L) * sq(5772 / T), .09, 1500) * SUN_RADIUS};
}

constexpr int FIRST_LEVEL = 6, LAST_LEVEL = 15, PER = 40, MODEL = 6; // a cell of level n is a quarter of a turn cut into 2^n. With all levels together the sky holds about 100 billion stars
constexpr double MAG = 11.3, STEP = 1.55, EYE = .4 * .62, THROUGH = .85; // magnitude of the stars of the first level, how much fainter each level is, how the eye squeezes light, and the share of the dust that infrared light passes through
static V3 onFace(int f, double u, double w) { double p[3]; int a = f >> 1; p[a] = f & 1 ? -1 : 1; p[(a + 1) % 3] = std::tan((u - .5) * PI / 2); p[(a + 2) % 3] = std::tan((w - .5) * PI / 2); return V3{p[0], p[1], p[2]}.unit(); } // a point on one face of a cube around the Sun, 0 to 1 each way
static uint32_t cellOf(const V3& v, int side) {
  double q[3] = {std::abs(v.x), std::abs(v.y), std::abs(v.z)}; int a = q[0] >= q[1] && q[0] >= q[2] ? 0 : q[1] >= q[2] ? 1 : 2; auto c = [&](double x) { return (uint32_t)clamp(std::floor((std::atan(x / q[a]) / (PI / 4) + 1) / 2 * side), 0, side - 1); }; return ((a * 2 + (v[a] < 0)) * side + c(v[(a + 2) % 3])) * side + c(v[(a + 1) % 3]);
}
double levelFor(double wide) { return std::log2(PI / 2 * 3 / wide); }
double limitOf(double l) { return MAG + (l < LAST_LEVEL + .5 ? STEP * (l - FIRST_LEVEL) : STEP * (LAST_LEVEL + .5 - FIRST_LEVEL) + .45 * (l - LAST_LEVEL - .5)); }
double lightAt(double l) { return .24 * std::pow(10, EYE * limitOf(l)); }
const V3 POLE{0, .9174820620691818, -.3977771559319137};
static V3 fromSky(double ra, double de) { constexpr double E = .40909280422; double x = std::cos(de) * std::cos(ra), y = std::cos(de) * std::sin(ra), z = std::sin(de); return {x, -std::sin(E) * y + std::cos(E) * z, -(std::cos(E) * y + std::sin(E) * z)}; }
static const V3 NORTH = fromSky(192.85948 * DEG, 27.12825 * DEG); // north of the galaxy
std::string coordinates(const V3& at) {
  constexpr double E = .40909280422; double x = at.x, y = -std::sin(E) * at.y - std::cos(E) * at.z, z = std::cos(E) * at.y - std::sin(E) * at.z, ra = std::fmod(std::atan2(y, x) * 12 / PI + 24, 24), de = std::asin(clamp(z / at.len(), -1, 1)) / DEG, d = std::abs(de); char s[40];
  std::snprintf(s, sizeof s, "%02d%02d%02d%s%02d%02d%02d", (int)ra, (int)std::fmod(ra * 60, 60), (int)std::fmod(ra * 3600, 60), de < 0 ? "\u2212" : "+", (int)d, (int)std::fmod(d * 60, 60), (int)std::fmod(d * 3600, 60)); return s;
}
static BunchP paint(BunchP b) { // colour and light, once the stars of a bunch are known
  for (int i = 0; i < b->n; i++) { V3 c = starTint(b->T[i]); double t = b->tau[i]; b->rgb[i * 3] = c.x * std::exp(.12 * t); b->rgb[i * 3 + 1] = c.y; b->rgb[i * 3 + 2] = c.z * std::exp(-.18 * t); b->lum[i] = std::pow(10, -EYE * b->mag[i]); b->heat[i] = std::pow(10, -EYE * (b->mag[i] - 1.086 * THROUGH * t)); } return b;
}
static double clockSeconds() { return std::chrono::duration<double>(std::chrono::steady_clock::now().time_since_epoch()).count(); }

DeepSky::DeepSky() { near = std::make_shared<Bunch>("near", (int)STARS.size()); for (int k = 0; k < near->n; k++) { near->at[k] = STARS[k].at(); near->mag[k] = STARS[k].V; near->T[k] = STARS[k].T; } paint(near); luck.a = (uint32_t)std::time(nullptr); }
DeepSky::~DeepSky() { if (worker.joinable()) worker.join(); }
void DeepSky::start(std::vector<uint8_t> f, size_t head, BunchP catalogue, std::vector<std::pair<std::string, V3>> n) {
  raw = std::move(f); s = (const Star8*)(raw.data() + head); count = int((raw.size() - head) / 8); real = std::move(catalogue); titles = std::move(n); worker = std::thread([this] { sort(); match(); edges(); done = true; });
}
bool DeepSky::ready(bool wait) {
  if (merged) return true; if (!worker.joinable() || (!wait && !done)) return false;
  worker.join(); merged = true; if (!sightById("edge near")) for (auto& e : ends) sights().push_back(e); return true;
}
V3 DeepSky::place(uint32_t i) const { // unfolds a star of the galaxy file
  double x = std::max(-1., s[i].x / 32767.), y = std::max(-1., s[i].y / 32767.), z = 1 - std::abs(x) - std::abs(y); return (z < 0 ? V3{(1 - std::abs(y)) * (x < 0 ? -1 : 1), (1 - std::abs(x)) * (y < 0 ? -1 : 1), z} : V3{x, y, z}).unit();
}
void DeepSky::sort() { // by place in the sky
  int side = 1 << MODEL, total = 6 * side * side; std::vector<uint16_t> c(count); first.assign(total + 1, 0); for (int i = 0; i < count; i++) first[(c[i] = cellOf(place(i), side)) + 1]++;
  for (int k = 0; k < total; k++) first[k + 1] += first[k]; auto next = first; order.resize(count); for (int i = 0; i < count; i++) order[next[c[i]]++] = i; mean = count / (double)total;
}
void DeepSky::match() { // gives catalogue stars their names, and hides the ones that are in the list of famous things
  int n = real->n; std::unordered_map<uint32_t, std::vector<int>> in; constexpr int SIDE = 32; for (int i = 0; i < n; i++) { V3 d = real->at[i].unit(); in[cellOf(d, SIDE)].push_back(i); }
  auto find = [&](const V3& at) { V3 d = at.unit(); int best = -1; double least = 6.4e-4; auto look = [&](uint32_t c) { auto l = in.find(c); if (l != in.end()) for (int i : l->second) { double a = (real->at[i].unit() - d).len(); if (a < least) { least = a; best = i; } } }; uint32_t mid = cellOf(d, SIDE); look(mid); for (int k = 0; k < 6; k++) { V3 o; o[k / 2] = k % 2 ? 1e-3 : -1e-3; uint32_t c = cellOf(d + o, SIDE); if (c != mid) look(c); } return best; };
  for (auto& t : titles) if (int i = find(t.second); i >= 0) names[i] = t.first;
  for (auto& r : rows()) if (!std::strcmp(r.shape, "star")) if (int i = find({r.x, r.y, r.z}); i >= 0) real->mag[i] = 99;
  paint(real);
}
void DeepSky::edges() { // a real place to look at for both ends of the disc: the stars of the galaxy file that are farthest out
  V3 centre{rows()[0].x, rows()[0].y, rows()[0].z}, to = centre.unit(); double R0 = centre.len(), a = 0, b = 0; int near = -1, far = -1;
  for (int i = 0; i < count; i++) { double d = reach(i); if (d < 15000 || d > 90000) continue; V3 v = place(i); double along = dot(v, to); if (std::abs(along) < .8) continue; double out = (v * d - centre).len(); if (out > 52000) continue; if (along < 0 && out > a) { a = out; near = i; } else if (along > 0 && d > R0 && out > b) { b = out; far = i; } }
  auto add = [&](int i, const char* id, const char* name, const char* note) { if (i < 0) return; uint32_t k = i; auto e = std::make_shared<Sight>(*sightOf({file(&k, 1), 0})); e->id = id; e->name = name; e->note = note; e->group = "The galaxy"; ends.push_back(e); };
  add(near, "edge near", "Star at the near edge", "One of the last stars of the galaxy on our side. Behind it there is almost nothing until the next galaxy."); add(far, "edge far", "Star at the far edge", "One of the last stars on the other side of the galaxy, behind the centre.");
}
BunchP DeepSky::file(const uint32_t* l, int n) const { auto b = std::make_shared<Bunch>("file", n); for (int i = 0; i < n; i++) { b->at[i] = place(l[i]) * reach(l[i]); b->mag[i] = magOf(l[i]); b->tau[i] = dust(l[i]); b->T[i] = heat(l[i]); } return paint(b); }
SightP DeepSky::random() { if (!ready(true)) return nullptr; uint32_t i = 0; for (int t = 0; t < 40; t++) { i = std::min(count - 1, (int)(luck() * count)); if (reach(i) < 95000) break; } return sightOf({file(&i, 1), 0}); }

BunchP DeepSky::cell(int f, int l, int x, int y, bool clear, bool busy) {
  uint64_t key = ((uint64_t)((clear * 16 + l) * 8 + f) << 30) | ((uint64_t)x << 15) | (uint64_t)y; auto had = cells.find(key); if (had != cells.end()) return had->second; if (busy) return nullptr;
  double side = 1 << l, model = 1 << MODEL, many = 0; Dice r = dice(f * 64 + l, x, y, clear ? 7 : 1); uint32_t around[6];
  for (auto& c : around) { double a = r(), b = r(), p = r(), q = r(); c = cellOf(onFace(f, clamp((x + a) / side + (b - .5) / model, 0, 1), clamp((y + p) / side + (q - .5) / model, 0, 1)), 1 << MODEL); many += first[c + 1] - first[c]; }
  static const V3 CENTRE = sights()[0]->at; if (clear) { // in infrared the stars behind the dust come out: most of them stand around the centre of the galaxy
    V3 v = onFace(f, (x + .5) / side, (y + .5) / side); double off = angleBetween(v, CENTRE), b = std::asin(clamp(dot(v, NORTH), -1, 1)); many = 7 * std::exp(-std::abs(b) / .035 - off / .35) + 4 * std::exp(-off / .11);
  } else many /= 6 * mean;
  int n = std::min(380, (int)(PER * many + r())); auto b = std::make_shared<Bunch>(clear ? "behind the dust" : "made", n);
  for (int i = 0; i < n; i++) {
    uint32_t c = around[(int)(r() * 6)], a = first[c], have = first[c + 1] - a, k = order[have ? a + (uint32_t)(r() * have) : (uint32_t)(r() * order.size())]; double far = clear ? 26000 + bell(r) * 3500 : std::max(200., reach(k) * std::exp(bell(r) * .12)), u = r(), w = r();
    b->at[i] = onFace(f, (x + u) / side, (y + w) / side) * far; b->tau[i] = clear ? 9 : dust(k); b->T[i] = clear ? 4300 * std::exp(bell(r) * .15) : heat(k) * (.97 + .06 * r()); b->mag[i] = MAG + STEP * (l - FIRST_LEVEL + r()) + (clear ? .6 + 1.086 * 9 * THROUGH : 0);
  }
  if (cells.size() > 1600) cells.clear(); return cells[key] = paint(b);
}
BunchP DeepSky::swarm(const SightP& p) { // the stars that belong to a famous thing: a cluster, the ones that light a nebula, or the crowd around the black hole
  auto had = swarms.find(p.get()); if (had != swarms.end()) return had->second; const Sight& s = *p; auto look = [&](size_t i, double no) { return i < s.look.size() ? s.look[i] : no; };
  bool ball = s.shape == "ball", disc = s.shape == "disc", group = s.shape == "group", hole = s.shape == "hole"; double R = s.radius / LIGHT_YEAR; Dice r = dice((int)s.name.size() * 977 + (int)std::lround(R * 100), (int)std::lround(std::abs(s.at.x) * 10), 0, 0); int n = hole ? 7000 : ball || disc || group ? look(0, 0) : look(8, 0); if (!n) return swarms[p.get()] = nullptr;
  auto b = std::make_shared<Bunch>("in " + s.name, n); double fit = levelFor(2.7 * R / s.at.len()), top = limitOf(fit), core = look(1, .4); bool one = n == 1, twin = s.name == "Double Cluster";
  V3 view = s.at.unit(), north = flat(POLE, view).unit(), side = cross(view, north), along = side * std::cos(TILT) + north * std::sin(TILT), wide = north * std::cos(TILT) - side * std::sin(TILT);
  for (int i = 0; i < n; i++) {
    V3 v; do v = V3{r() * 2 - 1, r() * 2 - 1, r() * 2 - 1}; while (v.len2() > 1 || v.len2() < 1e-4); v = v.unit(); double q = r(), mag = top - 2.4 + 6.5 * std::pow(r(), .75), T = 4600 * std::exp(bell(r) * .2);
    if (hole) { double d = .004 * std::pow(60000, q); mag = limitOf(levelFor(5 * d / 26670)) - 1.4 + 3 * r(); T = r() < .3 && d < 3 ? 22000 : 4300 * std::exp(bell(r) * .2); v *= d; }
    else if (ball) { v *= std::min(core * R * std::sqrt(1 / (std::pow(q * .985, -2 / 3.) - 1)), R); if (r() < .03) T = 9500; else if (mag < top - 1) T = 4000; }
    else if (disc) { double e = r(), g = r(), d = R * std::min(1., -core * 1.55 * std::log((e + 1e-6) * (g + 1e-6))) * (i % 4 ? 1 : .22), a = TAU * r(), t = bell(r) * .012 * R, y = std::sin(a) * d; v = along * (std::cos(a) * d) + wide * (y * std::cos(1.344) - t * std::sin(1.344)) + view * (y * std::sin(1.344) + t * std::cos(1.344)); if (d > .35 * R && r() < .5) T = 9000; }
    else if (group) { v *= R * std::min(1., std::abs(bell(r)) * core); if (twin) v += side * (i % 2 ? R * .5 : -R * .5); T = r() < .06 ? 3700 : 12000 * std::exp(bell(r) * .35); }
    else { v *= one ? 0 : R * .75 * std::pow(q, i < n * .4 ? 2.2 : .7); T = one ? 90000 : r() < .6 ? 16000 * std::exp(bell(r) * .3) : 5000; mag = top + (one ? -.5 : -2 + 4.5 * std::pow(r(), .6)); }
    if (s.name == "Pleiades") mag += 3; // the seven bright ones are in the catalogue
    b->at[i] = s.at + v; b->mag[i] = mag; b->T[i] = clamp(T, 2400, 90000);
  }
  return swarms[p.get()] = paint(b);
}
BunchP DeepSky::fileCell(uint32_t k) { auto& b = kept[k]; if (!b) { if (kept.size() > 900) { kept.clear(); return kept[k] = file(&order[first[k]], first[k + 1] - first[k]); } b = file(&order[first[k]], first[k + 1] - first[k]); } return b; }
static std::vector<SightP> famousStars() { std::vector<SightP> l; for (auto& s : sights()) if (s->shape == "star" && s->id.rfind("edge", 0) != 0) l.push_back(s); return l; }
BunchP DeepSky::stars() { if (famous) return famous; auto l = famousStars(); famous = std::make_shared<Bunch>("famous", (int)l.size()); for (int i = 0; i < famous->n; i++) { auto& s = *l[i]; famous->at[i] = s.at; famous->T[i] = s.T; famous->mag[i] = 4.74 - 2.5 * std::log10(s.L) - unseen(s.T) + 5 * std::log10(s.at.len() / 32.6156); } return paint(famous); }

void DeepSky::collect(const V3& look, double half, const V3& ship, bool clear, double budget) {
  bunches.clear(); if (!ready()) return; double level = levelFor(2 * half), slack = ship.len() / 2000, stop = clockSeconds() + budget; auto add = [&](const BunchP& b, double show = 1) { if (b && b->n) bunches.push_back({b, show}); }; add(near); add(real); add(stars());
  auto swept = [&](int l, auto f) { // cells of one level that touch the view
    auto step = [&](auto& self, int face, int k, int x, int y) -> void { double side = 1 << k; if (angleBetween(onFace(face, (x + .5) / side, (y + .5) / side), look) > half * 1.02 + .76 * PI / 2 / side + slack) return; if (k == l) f(face, x, y); else for (int q = 0; q < 4; q++) self(self, face, k + 1, x * 2 + (q & 1), y * 2 + (q >> 1)); }; for (int face = 0; face < 6; face++) step(step, face, 0, 0, 0);
  };
  swept(MODEL, [&](int f, int x, int y) { uint32_t side = 1 << MODEL, k = (f * side + y) * side + x; if (first[k + 1] > first[k]) add(fileCell(k)); });
  for (int l = FIRST_LEVEL; l <= std::min(LAST_LEVEL, (int)std::floor(level) + 1); l++) for (int c = 0; c <= clear; c++) swept(l, [&](int f, int x, int y) { add(cell(f, l, x, y, c, clockSeconds() > stop), clamp(level + 1 - l, 0, 1)); }); // a cell that is not ready yet comes with the next picture
  for (auto& s : sights()) if (s->shape != "star" && s->shape != "sky") { V3 v = s->at - ship; double d = v.len(), size = (s->shape == "hole" ? 240 : s->radius / LIGHT_YEAR * 1.3) / d; if (size > half * .02 && angleBetween(v, look) < half + size) add(swarm(s)); }
}
SightP DeepSky::sightOf(const Seen& o) { // what is known about one star in view
  const Bunch& b = *o.from; int i = o.i; if (o.from == near) return sightOfStar(i); if (o.from == famous) return famousStars()[i];
  bool cat = o.from == real, in = b.key.rfind("in ", 0) == 0; V3 at = b.at[i]; Known k = starFrom(b.mag[i], at.len(), b.tau[i], b.T[i], cat || in || b.key == "file"); auto s = std::make_shared<Sight>();
  std::string type = k.radius > 60 * SUN_RADIUS ? "supergiant" : k.radius > 8 * SUN_RADIUS ? "giant" : k.radius < .02 * SUN_RADIUS ? "white dwarf" : k.T < 3900 ? "red dwarf" : "star", hue = k.T > 9500 ? "blue-white" : k.T > 7200 ? "white" : k.T > 5300 ? "yellow" : k.T > 3900 ? "orange" : "red", what = type == "red dwarf" ? "A red dwarf" : (hue[0] == 'o' ? "An " : "A ") + hue + " " + type, where = "Star " + coordinates(at);
  char m[24]; std::snprintf(m, sizeof m, " %.2f", b.mag[i]); s->id = where + m; s->shape = "star"; s->at = at; s->radius = k.radius; s->T = k.T; s->L = k.L; s->real = cat; s->group = "Stars"; auto n = names.find(i); std::string home = b.key.substr(0, 3) == "in " ? b.key.substr(3) : ""; if (home == "Sagittarius A*") home = "the centre";
  s->name = cat ? n != names.end() ? n->second : where : in ? "Star " + std::to_string(i + 1) + " in " + home : where; s->note = cat ? what + " from the star catalogue." : what + ". Its place is made up, after the real shape of the galaxy."; return s;
}
