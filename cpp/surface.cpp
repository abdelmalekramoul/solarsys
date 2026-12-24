#include "surface.h"
#include <unordered_set>
using namespace gl;
constexpr int VV = GRID + 1, RING = GRID * 4, CORNERS = VV * VV + RING;

static const std::vector<uint16_t>& tileIndex() { // squares, then a skirt around the edge that hides gaps
  static std::vector<uint16_t> a; if (!a.empty()) return a;
  for (int j = 0; j < GRID; j++) for (int i = 0; i < GRID; i++) { int p = j * VV + i; for (int q : {p, p + 1, p + VV + 1, p, p + VV + 1, p + VV}) a.push_back(q); }
  for (int e = 0; e < 4; e++) for (int k = 0; k < GRID; k++) {
    auto at = [&](int n) { int q = n % GRID, s = n == GRID ? (e + 1) % 4 : e; return s == 0 ? q : s == 1 ? q * VV + GRID : s == 2 ? GRID * VV + GRID - q : (GRID - q) * VV; };
    int t0 = at(k), t1 = at(k + 1), s0 = VV * VV + e * GRID + k, s1 = VV * VV + (e * GRID + k + 1) % RING; for (int q : {t0, s0, t1, t1, s0, s1}) a.push_back(q);
  }
  return a;
}
static MeshP tileMesh(const std::vector<float>& v) { // position, morph, and the place on the tile
  static std::vector<float> uv; if (uv.empty()) {
    for (int j = 0; j < VV; j++) for (int i = 0; i < VV; i++) { uv.push_back(i / (float)GRID); uv.push_back(j / (float)GRID); }
    for (int e = 0; e < 4; e++) for (int k = 0; k < GRID; k++) { int i = e == 0 ? k : e == 1 ? GRID : e == 2 ? GRID - k : 0, j = e == 0 ? 0 : e == 1 ? k : e == 2 ? GRID : GRID - k; uv.push_back(i / (float)GRID); uv.push_back(j / (float)GRID); }
  }
  std::vector<float> all(CORNERS * 8); for (int i = 0; i < CORNERS; i++) { std::copy(&v[i * 6], &v[i * 6] + 6, &all[i * 8]); all[i * 8 + 6] = uv[i * 2]; all[i * 8 + 7] = uv[i * 2 + 1]; }
  auto& ix = tileIndex(); return std::make_shared<Mesh>(all.data(), all.size() * 4, 32, std::vector<Attr>{{"position", 3, GL_FLOAT, false, 0}, {"morph", 3, GL_FLOAT, false, 12}, {"uv", 2, GL_FLOAT, false, 24}}, ix.data(), (int)ix.size(), GL_UNSIGNED_SHORT);
}

Surface::Surface(int i, bool live, int slopeSize, Pools& p) : index(i), body(BODIES[i]), pools(p) {
  maxLevel = std::max(2, (int)std::ceil(std::log2(tileSize(body.radius, 0) / 24))); soil = std::log2(tileSize(body.radius, 0) / 3.2);
  for (int f = 0; f < 6; f++) roots.push_back(node({f, 0, 0, 0}, nullptr));
  shapeJob = pools.cpu.add(-10, [this, i, live, slopeSize] { // surveys first, then the slopes of the whole globe for the view from far away
    auto s = loadShape(i, live); auto b = std::make_shared<Baked>(); double lo = 0, hi = 1;
    if (s->globe) { auto& in = s->globe->info; int step = 1; while (in.w / step > slopeSize) step *= 2; Image im; s->globe->slopeMap(BODIES[i].radius, step, im.w, im.h, im.px); lo = in.min; hi = in.max; *b = bake(std::move(im), false, false, false); }
    return [this, s, b, lo, hi] { shapeJob = 0; shape = s; if (b->w && onSlopes) { auto t = std::make_shared<Tex>(); upload(*t, *b, RepeatX); onSlopes(t, lo, hi); } };
  });
}
Surface::~Surface() { if (shapeJob) pools.cpu.cancel(shapeJob); std::function<void(Node&)> walk = [&](Node& n) { for (auto& k : n.kids) walk(*k); release(n); }; for (auto& r : roots) walk(*r); }

std::unique_ptr<Surface::Node> Surface::node(TileKey k, Node* parent) {
  auto n = std::make_unique<Node>(); double q = std::ldexp(1., k.level); n->k = k; n->parent = parent; n->size = tileSize(body.radius, k.level); n->center = cubeDir(k.face, -1 + 2 * (k.x + .5) / q, -1 + 2 * (k.y + .5) / q) * body.radius; return n;
}
void Surface::update(const V3& rel, const Q& rot, double now) { // chooses which tiles to draw
  frame++; Q inv = rot.inv(); eye = inv * -rel; drawn.clear(); double r = eye.len(), lo = 0; for (auto& n : roots) if (n->data) lo = std::min(lo, n->data->min);
  low = body.radius + lo; horizon = std::sqrt(std::max(0., r * r - low * low)); if (gaze) gazeDir = inv * gaze->dir;
  if (!shape) return;
  for (auto& n : roots) visit(*n, rel, rot, now);
  if (frame % 60 == 0) for (auto& n : roots) prune(*n, count > 600 ? 60 : 420);
}
double Surface::distance(const Node& n) const { return std::max({(eye - n.center).len() - n.size * .62, n.data ? std::max(0., eye.len() - body.radius - n.data->max) : 0., .5}); }
double Surface::want(const Node& n) const { // how far away a tile may be, in tile widths, before it is good enough as it is
  if (!gaze) return detail;
  V3 d = n.center - eye; double l = d.len(); return l < n.size || std::acos(clamp(dot(d, gazeDir) / l, -1, 1)) < gaze->spread + n.size * .75 / l ? detail : gaze->base;
}
void Surface::request(Node& n, double dist, double now) {
  if (n.data || now < n.retry) return;
  double p = dist / n.size + n.k.level * .02; if (n.job) { pool(n).setPriority(n.job, p); return; }
  n.net = shape->live && n.k.level >= 5; Node* q = &n; auto s = shape; TileKey k = n.k;
  n.job = pool(n).add(p, [this, q, s, k] { auto d = buildTile(*s, k); return [this, q, d] { q->job = 0; receive(*q, d); }; });
}
void Surface::receive(Node& n, std::shared_ptr<TileData> d) {
  n.data = d; n.center = d->center; if (d->partial) offline = true;
  n.mesh = tileMesh(d->verts); d->verts = {}; n.shade = texture(SAMPLES, SAMPLES, GL_RGBA16F, GL_RGBA, GL_HALF_FLOAT, d->shade.data()); d->shade = {};
  float so[12]; int L = (int)std::lround(soil);
  for (int i = 0; i < 4; i++) { int k = i * 3, up = L - k - n.k.level; float* o = so + i * 3; if (up >= 0) { o[0] = std::ldexp(1.f, up); o[1] = o[2] = 0; } else { int m = 1 << -up; o[0] = 1.f / m; o[1] = (n.k.x % m) / (float)m; o[2] = (n.k.y % m) / (float)m; } } // soil squares keep one size on the ground whatever the tile level
  double unit = tileSize(body.radius, L); V3 c = n.center.unit(); auto& P = n.own;
  P.set("uTile", n.center); P.set("tShade", n.shade); P.set("tPaint", plainPixel(128, true)); P.set("uPaint", 0.); P.set("uPaintAt", V3{0, 0, 1}); P.set("uOwnShade", n.k.level >= 4 || !body.height ? 1. : 0.);
  P.set("uSoil", so, 12); P.set("uSoilSize", unit, unit * 8, unit * 64, unit * 512); P.set("uTu", flat(FACES[n.k.face][1], c).unit()); P.set("uTv", flat(FACES[n.k.face][2], c).unit()); count++;
}
void Surface::visit(Node& n, const V3& rel, const Q& rot, double now) {
  n.used = frame; double dist = distance(n); if (!n.data) return request(n, dist, now);
  double top = body.radius + n.data->max, over = std::sqrt(std::max(0., top * top - low * low)); if (n.k.level > 0 && dist > horizon + over + n.size * .2) return; // hidden behind the curve of the planet
  if (n.k.level < maxLevel && dist < n.size * want(n)) {
    if (n.kids.empty()) for (int k = 0; k < 4; k++) n.kids.push_back(node({n.k.face, n.k.level + 1, n.k.x * 2 + (k & 1), n.k.y * 2 + (k >> 1)}, &n));
    bool all = true; for (auto& k : n.kids) if (!k->data) { request(*k, distance(*k), now); k->used = frame; all = false; }
    if (all) { for (auto& k : n.kids) visit(*k, rel, rot, now); return; }
  }
  put(n, rel, rot, now, dist);
}
void Surface::put(Node& n, const V3& rel, const Q& rot, double now, double dist) { drawn.push_back({&n, rot * n.center + rel}); if (paintOn && n.k.level >= 5) painting(n, now, dist); }
void Surface::askPaint(Node& n, double now, double p) { // asks for a tile's photograph, once
  if (n.paintJob) { pools.net.setPriority(n.paintJob, p); return; }
  if (n.paint != Node::None || now <= n.retry || !n.mesh) return;
  n.paint = Node::Asked; Node* q = &n; auto s = shape; TileKey k = n.k;
  n.paintJob = pools.net.add(p, [this, q, s, k, now] {
    auto im = std::make_shared<Paint>(paintTile(*s, k)); auto b = std::make_shared<Baked>(); if (im->size) { Image x{im->size, im->size, std::move(im->px)}; *b = bake(std::move(x), true, false, true); }
    return [this, q, im, b, now] { q->paintJob = 0; if (!b->w) { q->paint = im->offline ? Node::None : Node::Missing; q->retry = now + 15; return; } q->photo = std::make_shared<Tex>(); upload(*q->photo, *b, 0); q->paint = Node::Ready; };
  });
}
void Surface::painting(Node& n, double now, double dist) { // its own photograph, or the right corner of a wider one until that arrives
  Node* from = &n; int up = 0; while (from && from->paint != Node::Ready) { from = from->parent; up++; }
  if (from != &n) { Node* wide = &n; for (int k = 0; k < 3 && wide->parent && wide->k.level > 5; k++) wide = wide->parent; if (!from || up > 3) { wide->used = frame; askPaint(*wide, now, dist / n.size); } askPaint(n, now, dist / n.size + (from ? 1.5 : 3)); }
  if (!from) return;
  int m = 1 << up; n.own.set("tPaint", from->photo); n.own.set("uPaintAt", V3{(n.k.x % m) / (double)m, (n.k.y % m) / (double)m, 1. / m}); if (n.painted < 1) n.own.set("uPaint", n.painted = std::min(1.f, n.painted + .06f));
}
void Surface::release(Node& n) {
  if (n.job) pool(n).cancel(n.job);
  if (n.paintJob) pools.net.cancel(n.paintJob);
  if (n.mesh) count--;
  n.job = n.paintJob = 0; n.mesh.reset(); n.shade.reset(); n.photo.reset(); n.data.reset();
}
void Surface::prune(Node& n, int keep) { // forgets tiles that have not been needed for a while
  if (n.kids.empty()) return;
  bool all = true; for (auto& k : n.kids) { prune(*k, keep); if (!k->kids.empty() || frame - k->used <= keep) all = false; }
  if (all) { for (auto& k : n.kids) release(*k); n.kids.clear(); }
}
void Surface::draw(Prog& p, const Q& rot, const Eye& e) {
  std::vector<std::pair<double, size_t>> order; for (size_t i = 0; i < drawn.size(); i++) if (e.sees(drawn[i].second, drawn[i].first->data->bound)) order.push_back({drawn[i].second.len(), i});
  std::sort(order.begin(), order.end()); // nearest first, so that hidden ground costs nothing
  Params place; for (auto& [d, i] : order) { auto& [n, w] = drawn[i]; place.set("modelMatrix", M4::compose(w, rot)); place.set("uSplit", splitAt(n->k.level)); p.also(place); p.also(n->own); n->mesh->draw(); }
}
void Surface::casters(std::vector<Caster>& out, const Q& rot, double range, double least) const {
  std::unordered_set<const Node*> done; for (auto& [n, w] : drawn) if (w.len() - n->data->bound < range) { const Node* a = n; while (a->size < least && a->parent && a->parent->mesh) a = a->parent; if (!done.insert(a).second) continue; V3 at = a == n ? w : w + rot * (a->center - n->center); out.push_back({a->mesh.get(), M4::compose(at, rot), a->data->bound, splitAt(a->k.level), false}); }
}

int Surface::groundAt(const V3& p, Ground& out, bool normal) const {
  double s, t; int f = cubeCoords(p, s, t); double S = (s + 1) / 2, T = (t + 1) / 2; const Node* n = roots[f].get(); if (!n->data) return -1;
  while (!n->kids.empty()) { int k = 1 << (n->k.level + 1), x = std::min(k - 1, (int)(S * k)), y = std::min(k - 1, (int)(T * k)); const Node* c = n->kids[(x & 1) + (y & 1) * 2].get(); if (!c->data) break; n = c; }
  double k = std::ldexp(1., n->k.level); auto& H = n->data->heights; double U = (S * k - n->k.x) * (SAMPLES - 1), V = (T * k - n->k.y) * (SAMPLES - 1);
  auto q = [&](double dx, double dy) { double u = clamp(U + dx, 0, SAMPLES - 1.0001), v = clamp(V + dy, 0, SAMPLES - 1.0001); int i = (int)u, j = (int)v, o = j * SAMPLES + i; double a = u - i, b = v - j; return lerp(lerp(H[o], H[o + 1], a), lerp(H[o + SAMPLES], H[o + SAMPLES + 1], a), b); };
  out.h = q(0, 0); out.size = n->size;
  if (normal) { double e = n->size / (SAMPLES - 1), step = std::max(1., 3 / e); V3 up = p.unit(); double du = (q(step, 0) - q(-step, 0)) / (2 * step * e), dv = (q(0, step) - q(0, -step)) / (2 * step * e); out.normal = (up - flat(FACES[f][1], up).unit() * du - flat(FACES[f][2], up).unit() * dv).unit(); }
  return n->k.level;
}
