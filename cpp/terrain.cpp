#include "terrain.h"
#include <atomic>
#include <cstring>
#include <future>
#include <list>
#include <unordered_map>
#include <unordered_set>
#include <zlib.h>
#include "platform.h"

const V3 FACES[6][3] = {{{1, 0, 0}, {0, 0, -1}, {0, 1, 0}}, {{-1, 0, 0}, {0, 0, 1}, {0, 1, 0}}, {{0, 1, 0}, {1, 0, 0}, {0, 0, -1}}, {{0, -1, 0}, {1, 0, 0}, {0, 0, 1}}, {{0, 0, 1}, {1, 0, 0}, {0, 1, 0}}, {{0, 0, -1}, {-1, 0, 0}, {0, 1, 0}}};
V3 cubeDir(int f, double s, double t) { const V3* F = FACES[f]; return (F[0] + F[1] * std::tan(s * PI / 4) + F[2] * std::tan(t * PI / 4)).unit(); }
int cubeCoords(const V3& p, double& s, double& t) {
  double x = std::abs(p.x), y = std::abs(p.y), z = std::abs(p.z); int f = x >= y && x >= z ? (p.x > 0 ? 0 : 1) : y >= z ? (p.y > 0 ? 2 : 3) : p.z > 0 ? 4 : 5; double n = dot(p, FACES[f][0]);
  s = std::atan(dot(p, FACES[f][1]) / n) * 4 / PI; t = std::atan(dot(p, FACES[f][2]) / n) * 4 / PI; return f;
}
uint16_t half(float v) {
  uint32_t x; std::memcpy(&x, &v, 4); int s = (x >> 16) & 0x8000, e = int((x >> 23) & 255) - 112, m = x & 0x7fffff;
  if (e <= 0) return e < -10 ? s : s | ((m | 0x800000) >> (14 - e));
  return e >= 31 ? s | 0x7bff : s | (e << 10) | (m >> 13);
}

// ---- surveys ----------------------------------------------------------------------------------------------

// Heights are steps of `q` metres, each written as the error of a guess from its neighbours, low bytes first, then gzipped.
HeightGrid::HeightGrid(const HeightInfo& i, double radius) : info(i) {
  int w = i.w, h = i.h, n = w * h; res = i.size > 0 ? i.size / w : TAU * radius / w; d.assign(n, 0);
  auto z = platform::asset(std::string("heights/") + i.id + ".hgt"); std::vector<uint8_t> b(size_t(n) * 2); z_stream s{}; s.next_in = z.data(); s.avail_in = z.size(); s.next_out = b.data(); s.avail_out = b.size();
  if (z.empty() || inflateInit2(&s, 31) != Z_OK) { platform::log("no heights for %s", i.id); return; }
  inflate(&s, Z_FINISH); inflateEnd(&s);
  for (int y = 0, k = 0; y < h; y++) for (int x = 0; x < w; x++, k++) {
    int v = b[k] | b[k + n] << 8, r = (v >> 1) ^ -(v & 1), g = y == 0 ? (x == 0 ? 0 : d[k - 1]) : x == 0 ? d[k - w] : d[k - 1] + d[k - w] - d[k - w - 1]; d[k] = int16_t(r + g);
  }
}
double HeightGrid::weight(double lat, double lon) const { // 0 at the edge of a patch, 1 well inside it
  if (info.size <= 0) return 1;
  const double* r = info.rect; double u = (lon - r[0]) / (r[2] - r[0]), v = (lat - r[1]) / (r[3] - r[1]), e = std::min({u, 1 - u, v, 1 - v}) * 9; return e <= 0 ? 0 : e >= 1 ? 1 : e * e * (3 - 2 * e);
}
static inline double cubic(double a, double b, double c, double d, double t) { return b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))); }
double HeightGrid::sample(double lat, double lon) const {
  const int w = info.w, h = info.h; const double* r = info.rect; bool patch = info.size > 0;
  double x = patch ? (lon - r[0]) / (r[2] - r[0]) * w - .5 : (lon + 180) / 360 * w - .5, y = patch ? (r[3] - lat) / (r[3] - r[1]) * h - .5 : (90 - lat) / 180 * h - .5;
  int X = (int)std::floor(x), Y = (int)std::floor(y); double fx = x - X, fy = y - Y;
  auto col = [&](int i) { return patch ? clampv(i, 0, w - 1) : ((i % w) + w) % w; }; int a = col(X - 1), b = col(X), c = col(X + 1), e = col(X + 2);
  auto row = [&](int j) { const int16_t* o = &d[size_t(clampv(j, 0, h - 1)) * w]; return cubic(o[a], o[b], o[c], o[e], fx); };
  return cubic(row(Y - 1), row(Y), row(Y + 1), row(Y + 2), fy) * info.q;
}
void HeightGrid::roughness(std::vector<float>& v, int& W, int& H) const { // how bumpy each region is decides how rough the generated ground should be
  int w = info.w, h = info.h, k = std::max(1, w / 512); W = w / k; H = h / k; v.assign(W * H, 0);
  for (int Y = 0; Y < H; Y++) for (int X = 0; X < W; X++) {
    double s = 0;
    for (int j = 0; j < k; j++) for (int i = 0; i < k; i++) {
      int y = clampv(Y * k + j, 1, h - 2), x = X * k + i, o = y * w, c = d[o + x];
      s += std::abs(d[o + (x + w - 1) % w] + d[o + (x + 1) % w] - 2 * c) + std::abs(d[o + x - w] + d[o + x + w] - 2 * c);
    }
    v[Y * W + X] = s / (k * k) * info.q * .5;
  }
  std::vector<float> t(v.size());
  for (int p = 0; p < 2; p++) {
    for (int Y = 0; Y < H; Y++) for (int X = 0; X < W; X++) t[Y * W + X] = (v[Y * W + (X + W - 1) % W] + 2 * v[Y * W + X] + v[Y * W + (X + 1) % W]) / 4;
    for (int Y = 0; Y < H; Y++) for (int X = 0; X < W; X++) v[Y * W + X] = (t[std::max(0, Y - 1) * W + X] + 2 * t[Y * W + X] + t[std::min(H - 1, Y + 1) * W + X]) / 4;
  }
}
void HeightGrid::slopeMap(double radius, int step, int& W, int& H, std::vector<uint8_t>& out) const {
  int w = info.w, h = info.h; W = w / step; H = h / step; out.resize(size_t(W) * H * 4); double dy = PI * radius / h, q = info.q;
  for (int Y = 0; Y < H; Y++) {
    int y = Y * step; double dx = TAU * radius / w * std::max(.05, std::cos((.5 - (y + .5) / h) * PI)); const int16_t *up = &d[size_t(std::max(0, y - step)) * w], *dn = &d[size_t(std::min(h - 1, y + step)) * w], *o = &d[size_t(y) * w];
    for (int X = 0; X < W; X++) {
      int x = X * step; double e = (o[(x + step) % w] - o[(x - step + w) % w]) * q / (2 * step * dx), n = (up[x] - dn[x]) * q / (2 * step * dy), k = 1 / std::sqrt(1 + e * e + n * n); uint8_t* p = &out[(size_t(Y) * W + X) * 4];
      p[0] = 127.5 + 127.5 * sgn(-e) * std::sqrt(std::abs(e * k)); p[1] = 127.5 + 127.5 * sgn(-n) * std::sqrt(std::abs(n * k)); // the root spreads the small slopes, which are what the eye notices
      p[2] = clamp(255 * (o[x] * q - info.min) / (info.max - info.min), 0, 255); p[3] = 255;
    }
  }
}
std::shared_ptr<WorldShape> loadShape(int i, bool live) {
  const Body& b = BODIES[i]; auto s = std::make_shared<WorldShape>(); s->body = i; s->radius = b.radius; s->rough = b.rough; s->craters = b.craters; s->seed = i * 7919 + 13; s->sea = i == EARTH; s->live = live && i == EARTH;
  s->mapRes = b.map ? TAU * b.radius / 2048 : b.radius * .12;
  if (b.height) if (auto* h = heightInfo(b.height)) { s->globe = std::make_unique<HeightGrid>(*h, b.radius); s->globe->roughness(s->bumps, s->bw, s->bh); }
  for (auto* p : b.patches) if (auto* h = heightInfo(p)) s->patches.push_back(std::make_unique<HeightGrid>(*h, b.radius));
  return s;
}

// ---- live Earth: heights from the public AWS terrain tiles, pictures from Esri World Imagery -----------------------------

using Pixels = std::shared_ptr<Image>;
static std::string heightUrl(int z, int x, int y) { return fmt("https://s3.amazonaws.com/elevation-tiles-prod/terrarium/%d/%d/%d.png", z, x, y); }
static std::string imageUrl(int z, int x, int y) { return fmt("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%d/%d/%d?blankTile=false", z, y, x); }
static double mercX(double lon) { return (lon + 180) / 360; }
static double mercY(double lat) { double s = std::sin(clamp(lat, -85.05, 85.05) * DEG); return .5 - std::log((1 + s) / (1 - s)) / (4 * PI); }
constexpr double EQUATOR = 40075016.7;
static int zoomFor(double spacing, double lat, int max) { return clampv((int)std::ceil(std::log2(EQUATOR * std::cos(lat * DEG) / 256 / spacing) - .25), 0, max); }

class TileCache {
public:
  std::atomic<int> failures{0};
  TileCache(std::string (*u)(int, int, int), size_t limit) : url(u), limit(limit) {}
  bool offline() const { return platform::now() < paused; }
  Pixels get(int z, int x, int y) {
    int n = 1 << z; x = ((x % n) + n) % n; if (y < 0 || y >= n) return nullptr;
    uint64_t key = uint64_t(z) << 48 | uint64_t(x) << 24 | uint64_t(y); std::shared_future<Pixels> f; std::promise<Pixels> mine; bool first = false;
    {
      std::lock_guard l(m); auto i = tiles.find(key);
      if (i != tiles.end()) { order.splice(order.end(), order, i->second.where); f = i->second.px; }
      else { first = true; f = mine.get_future().share(); order.push_back(key); tiles[key] = {f, std::prev(order.end())}; if (tiles.size() > limit) { tiles.erase(order.front()); order.pop_front(); } }
    }
    if (!first) return f.get();
    bool keep = true; Pixels p = load(z, x, y, keep); mine.set_value(p);
    if (!keep) { std::lock_guard l(m); auto i = tiles.find(key); if (i != tiles.end()) { order.erase(i->second.where); tiles.erase(i); } }
    return p;
  }
private:
  struct Entry { std::shared_future<Pixels> px; std::list<uint64_t>::iterator where; };
  std::string (*url)(int, int, int); size_t limit; std::mutex m; std::unordered_map<uint64_t, Entry> tiles; std::list<uint64_t> order; std::atomic<double> paused{0};
  Pixels load(int z, int x, int y, bool& keep) {
    keep = false; if (offline()) return nullptr;
    std::vector<uint8_t> b; int code = platform::http(url(z, x, y), b); if (code == 404) { keep = true; return nullptr; }
    auto im = std::make_shared<Image>();
    if (code != 200 || !platform::decode(b.data(), b.size(), 0, *im) || im->w != 256 || im->h != 256) { if (++failures >= 4) paused = platform::now() + 20; return nullptr; }
    failures = 0; keep = true; return im;
  }
};
static TileCache& heightTiles() { static TileCache c(heightUrl, 160); return c; }
static TileCache& imageTiles() { static TileCache c(imageUrl, 120); return c; }
bool earthOnline() { return !heightTiles().offline(); }

struct Box { double x0 = 9, x1 = -9, y0 = 9, y1 = -9, lat = 0; };
static bool mercBox(TileKey k, Box& b) { // web-map rectangle under a tile; false near the poles and across the date line
  double n = std::ldexp(1., k.level), most = 0;
  for (int j = 0; j <= 8; j++) for (int i = 0; i <= 8; i++) {
    V3 d = cubeDir(k.face, -1 + 2 * (k.x + i / 8.) / n, -1 + 2 * (k.y + j / 8.) / n); double lat, lon; latLonFromDir(d, lat, lon);
    if (i == 4 && j == 4) b.lat = lat;
    most = std::max(most, std::abs(lat)); b.x0 = std::min(b.x0, mercX(lon)); b.x1 = std::max(b.x1, mercX(lon)); b.y0 = std::min(b.y0, mercY(lat)); b.y1 = std::max(b.y1, mercY(lat));
  }
  return most <= 84.9 && b.x1 - b.x0 <= .5;
}
struct TileBlock { // neighbouring web tiles read as one picture
  int z, x0, y0, nx, ny; std::vector<Pixels> t; bool complete = true;
  TileBlock(TileCache& c, const Box& b, int z) : z(z) {
    double n = std::ldexp(1., z), pad = .6 / 256; x0 = (int)std::floor(b.x0 * n - pad); y0 = (int)std::floor(b.y0 * n - pad); nx = (int)std::floor(b.x1 * n + pad) - x0 + 1; ny = (int)std::floor(b.y1 * n + pad) - y0 + 1;
    for (int y = 0; y < ny; y++) for (int x = 0; x < nx; x++) { t.push_back(complete ? c.get(z, x0 + x, clampv(y0 + y, 0, (int)n - 1)) : nullptr); if (!t.back()) complete = false; }
  }
  const uint8_t* at(int px, int py) const { return &t[(py >> 8) * nx + (px >> 8)]->px[(((py & 255) << 8) | (px & 255)) * 4]; }
  void place(double mx, double my, int& X, int& Y, double& fx, double& fy) const {
    double s = std::ldexp(256., z), x = clamp(mx * s - x0 * 256. - .5, 0, nx * 256 - 1.001), y = clamp(my * s - y0 * 256. - .5, 0, ny * 256 - 1.001); X = (int)x; Y = (int)y; fx = x - X; fy = y - Y;
  }
  double height(double mx, double my) const {
    int X, Y; double fx, fy; place(mx, my, X, Y, fx, fy); auto f = [&](int i, int j) { const uint8_t* p = at(i, j); return p[0] * 256. + p[1] + p[2] / 256. - 32768; };
    return lerp(lerp(f(X, Y), f(X + 1, Y), fx), lerp(f(X, Y + 1), f(X + 1, Y + 1), fx), fy);
  }
  void color(double mx, double my, uint8_t* o) const {
    int X, Y; double fx, fy; place(mx, my, X, Y, fx, fy); const uint8_t *a = at(X, Y), *b = at(X + 1, Y), *c = at(X, Y + 1), *d = at(X + 1, Y + 1);
    for (int k = 0; k < 3; k++) o[k] = lerp(lerp(a[k], b[k], fx), lerp(c[k], d[k], fx), fy) + .5;
    o[3] = 255;
  }
};

Paint paintTile(const WorldShape& w, TileKey k) {
  Paint r; Box box; if (!mercBox(k, box)) return r;
  constexpr int P = 256; int z = zoomFor(tileSize(w.radius, k.level) / P, box.lat, 18); std::unique_ptr<TileBlock> b;
  for (int tries = 0; tries < 4 && z >= 3; tries++, z--) { b = std::make_unique<TileBlock>(imageTiles(), box, z); if (b->complete || imageTiles().offline()) break; } // where the sharpest picture does not exist, take a coarser one
  if (!b || !b->complete) { r.offline = imageTiles().failures > 0; return r; }
  r.size = P; r.px.resize(P * P * 4); double n = std::ldexp(1., k.level);
  for (int j = 0; j < P; j++) for (int i = 0; i < P; i++) { double lat, lon; latLonFromDir(cubeDir(k.face, -1 + 2 * (k.x + i / double(P - 1)) / n, -1 + 2 * (k.y + j / double(P - 1)) / n), lat, lon); b->color(mercX(lon), mercY(lat), &r.px[(j * P + i) * 4]); }
  return r;
}

// ---- generated ground -------------------------------------------------------------------------------------------

constexpr int N = SAMPLES + 2, NN = N * N;
struct Work { float h[NN], glow[NN], res[NN], amp[NN]; V3 dir[NN]; };

static double craterShape(double d, double depth, double rim) { // bowl, raised rim and thrown-out blanket; d counts crater radii
  if (d >= 2.2) return 0;
  if (d < 1) { double b = d * d; return -depth + (depth + rim) * b * b * (.35 + .65 * b); }
  double f = (2.2 - d) / 1.2; return rim * f * f * f;
}
static void addCraters(const WorldShape& s, double spacing, double minRes, double maxRes, Work& w) {
  const double R = s.radius; std::unordered_set<uint32_t> seen;
  for (double cell = std::exp2(std::ceil(std::log2(std::min(maxRes * 5, R * .6)))); cell > spacing * 5 && cell > 2.4; cell /= 2) {
    int sd = s.seed * 31 + (int)std::lround(std::log2(cell)) * 101, stride = clampv((int)std::floor(cell * .45 / spacing), 1, 8); seen.clear();
    auto cellOf = [&](const V3& d) { return V3{std::round(d.x * R / cell), std::round(d.y * R / cell), std::round(d.z * R / cell)}; }; V3 o = cellOf(w.dir[0]);
    for (int j = 0; j < N + stride; j += stride) for (int k = 0; k < N + stride; k += stride) {
      V3 at = cellOf(w.dir[std::min(N - 1, j) * N + std::min(N - 1, k)]);
      for (int c = 0; c < 27; c++) {
        int cx = (int)at.x + c % 3 - 1, cy = (int)at.y + c / 3 % 3 - 1, cz = (int)at.z + c / 9 - 1;
        uint32_t key = ((cx - (int)o.x + 256) & 511) | ((cy - (int)o.y + 256) & 511) << 9 | ((cz - (int)o.z + 256) & 511) << 18; if (!seen.insert(key).second) continue;
        uint32_t r0 = hash3(cx, cy, cz, sd); if ((r0 & 1023) / 1023. > (cell < 80 ? .42 : .6) * s.craters) continue;
        uint32_t r1 = hash3(cx, cy, cz, sd + 1), r2 = hash3(cx, cy, cz, sd + 2);
        V3 p{(cx - .5 + (r1 & 1023) / 1023.) * cell, (cy - .5 + ((r1 >> 10) & 1023) / 1023.) * cell, (cz - .5 + ((r1 >> 20) & 1023) / 1023.) * cell}; double pr = p.len(); if (std::abs(pr - R) > cell * .5) continue; // does not touch the ground
        p *= R / pr; double u = (r2 & 1023) / 1023., rad = cell * (.1 + .3 * u * u), age = ((r2 >> 10) & 1023) / 1023., fresh = age * age * age * age; // old craters are worn down; big ones are shallower for their width
        double depth = rad * 2 * (.02 + .17 * fresh) * std::min(1., std::pow(9000 / (rad * 2 + 1), .25)), rim = depth * .24, reach = rad * 2.2, r2q = reach * reach, half = spacing * N * .62;
        
        for (int y = 0; y < N; y++) {
          int a = y * N; if ((w.dir[a + N / 2] * R - p).len2() > sq(reach + half)) continue;
          for (int i = a; i < a + N; i++) {
            double q = (w.dir[i] * R - p).len2();
            if (q >= r2q) { int skip = (int)((std::sqrt(q) - reach) / (spacing * 1.35)); if (skip > 1) i += skip - 1; continue; } // neighbours are at most about 1.3 spacings apart
            double wt = rad * 2 >= w.res[i] * 3 ? 0 : rad * 2 > w.res[i] * 1.5 ? 2 - rad * 2 / (w.res[i] * 1.5) : 1; if (wt <= 0) continue;
            double d = std::sqrt(q) / rad; w.h[i] += craterShape(d, depth, rim) * wt; if (fresh > .45) w.glow[i] += (fresh - .45) * wt * (d < 1 ? .55 : .55 * sq((2.2 - d) / 1.2)) * std::min(1., cell / 60);
          }
        }
      }
    }
  }
}
static void buildHeights(const WorldShape& s, TileKey key, const TileBlock* live, double liveRes, Work& w) {
  double n = std::ldexp(1., key.level), spacing = tileSize(s.radius, key.level) / (SAMPLES - 1), minRes = INF, maxRes = 0;
  for (int j = 0, i = 0; j < N; j++) for (int k = 0; k < N; k++, i++) {
    V3 d = w.dir[i] = cubeDir(key.face, -1 + 2 * (key.x + (k - 1) / double(SAMPLES - 1)) / n, -1 + 2 * (key.y + (j - 1) / double(SAMPLES - 1)) / n);
    double lat, lon; latLonFromDir(d, lat, lon); double z = 0, r = s.mapRes, a = s.rough * 60;
    if (s.globe) {
      z = s.globe->sample(lat, lon); r = s.globe->res; int W = s.bw, H = s.bh; double x = (lon + 180) / 360 * W - .5, y = clamp((90 - lat) / 180 * H - .5, 0, H - 1.001), X = std::floor(x), Y = std::floor(y);
      int x0 = ((int)X + W) % W, x1 = ((int)X + 1) % W, y0 = (int)Y; double v = lerp(lerp(s.bumps[y0 * W + x0], s.bumps[y0 * W + x1], x - X), lerp(s.bumps[(y0 + 1) * W + x0], s.bumps[(y0 + 1) * W + x1], x - X), y - Y);
      a = s.rough * std::min(130., 5 + v * .55 * std::min(1.5, 2600 / r));
    }
    for (auto& p : s.patches) { double q = p->weight(lat, lon); if (q > 0) { z += (p->sample(lat, lon) - z) * q; r = std::exp(std::log(r) * (1 - q) + std::log(p->res) * q); } }
    double deep = z; if (live) { z = live->height(mercX(lon), mercY(lat)); r = liveRes; } // the close-up heights call all sea level: keep the depth of the wide survey for the colour of the water
    w.h[i] = z; w.res[i] = r; w.amp[i] = a; w.glow[i] = s.sea && z <= 0 ? std::min(z, deep) : 0; minRes = std::min(minRes, r); maxRes = std::max(maxRes, r);
  }
  // hills: each finer layer is weaker, following how real ground behaves
  for (double len = std::exp2(std::ceil(std::log2(std::min(maxRes * 2, 60000.)))); len > spacing * 2 && len > .7; len /= 2) {
    double f = s.radius / len, k = std::pow(len / 1000, .88); int sd = s.seed + (int)std::lround(std::log2(len)) * 17;
    for (int i = 0; i < NN; i++) {
      double q = len >= w.res[i] * 2 ? 0 : len > w.res[i] ? 2 - len / w.res[i] : 1; if (q <= 0) continue;
      double v = noise3(w.dir[i].x * f, w.dir[i].y * f, w.dir[i].z * f, sd); if (s.craters < .2) v = v * .6 + (.4 - std::abs(v) * 1.3) * .7; // worlds without impacts get ridges
      w.h[i] += v * q * k * w.amp[i];
    }
  }
  if (s.craters > 0) addCraters(s, spacing, minRes, maxRes, w);
  if (s.sea) for (int i = 0; i < NN; i++) if (w.glow[i] >= 0 || w.h[i] > .5) w.glow[i] = w.h[i];
}

std::shared_ptr<TileData> buildTile(const WorldShape& s, TileKey k) {
  thread_local std::unique_ptr<Work> W = std::make_unique<Work>(); Work& w = *W; auto out = std::make_shared<TileData>(); double R = s.radius, spacing = tileSize(R, k.level) / (SAMPLES - 1);
  std::unique_ptr<TileBlock> live; double liveRes = 25; Box box;
  if (s.live && k.level >= 5 && mercBox(k, box)) {
    int z = zoomFor(spacing, box.lat, 14); double grow = (box.x1 - box.x0) / (SAMPLES - 1); box.x0 -= grow; box.x1 += grow; box.y0 -= grow; box.y1 += grow;
    live = std::make_unique<TileBlock>(heightTiles(), box, z); liveRes = std::max(EQUATOR * std::cos(box.lat * DEG) / 256 / std::ldexp(1., z), 25.); if (!live->complete) { live.reset(); out->partial = true; }
  }
  buildHeights(s, k, live.get(), liveRes, w);
  if (s.sea) for (float& h : w.h) if (h < 0) h = 0;
  int mid = NN / 2; double mh = R + w.h[mid]; V3 c = out->center = w.dir[mid] * mh; static thread_local V3 P[NN]; for (int i = 0; i < NN; i++) P[i] = w.dir[i] * (R + w.h[i]) - c; // stored from the middle of the tile so that positions stay exact
  out->shade.resize(SAMPLES * SAMPLES * 4); out->heights.resize(SAMPLES * SAMPLES); double lo = INF, hi = -INF;
  for (int j = 0, q = 0; j < SAMPLES; j++) for (int i = 0; i < SAMPLES; i++, q++) {
    int o = (j + 1) * N + i + 1; V3 nrm = cross(P[o + 1] - P[o - 1], P[o + N] - P[o - N]).unit(), d = w.dir[o]; double e = 1 / std::max(1e-9, std::hypot(d.x, d.z)); V3 east{d.z * e, 0, -d.x * e}, north = cross(d, east);
    uint16_t* p = &out->shade[q * 4]; p[0] = half(dot(nrm, east)); p[1] = half(dot(nrm, north)); p[2] = half(w.glow[o]); p[3] = 0x3c00; out->heights[q] = w.h[o]; lo = std::min(lo, (double)w.h[o]); hi = std::max(hi, (double)w.h[o]);
  }
  constexpr int V = GRID + 1, RING = GRID * 4; out->verts.resize((V * V + RING) * 6); auto src = [](int i, int j) { return (j * 2 + 1) * N + i * 2 + 1; }; double bound = 0;
  auto put = [&](int at, const V3& p, const V3& m) { float* f = &out->verts[at * 6]; f[0] = p.x; f[1] = p.y; f[2] = p.z; f[3] = m.x; f[4] = m.y; f[5] = m.z; };
  auto morph = [&](int i, int j) { int oi = i & 1, oj = j & 1; return oi | oj ? (P[src(i - oi, j - oj)] + P[src(i + oi, j + oj)]) / 2 - P[src(i, j)] : V3{}; }; // where this corner sits on the coarser tile above
  for (int j = 0; j < V; j++) for (int i = 0; i < V; i++) { put(j * V + i, P[src(i, j)], morph(i, j)); bound = std::max(bound, P[src(i, j)].len2()); }
  double drop = (R + mh) * .5 * (1 - std::cos(PI / 4 / std::ldexp(1., k.level) / 4)) + spacing * 3 + (hi - lo) * .05;
  for (int e = 0; e < 4; e++) for (int q = 0; q < GRID; q++) {
    int i = e == 0 ? q : e == 1 ? GRID : e == 2 ? GRID - q : 0, j = e == 0 ? 0 : e == 1 ? q : e == 2 ? GRID : GRID - q; put(V * V + e * GRID + q, P[src(i, j)] - w.dir[src(i, j)] * drop, morph(i, j));
  }
  out->min = lo; out->max = hi; out->bound = std::sqrt(bound) + drop; return out;
}
