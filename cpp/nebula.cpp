#include "nebula.h"
using namespace gl;
constexpr int STRIPS = 16; // the fine picture is made in this many pieces, one each frame

Nebulae::Nebulae() {
  std::vector<uint8_t> d(64 * 64 * 64); uint32_t seed = 7; for (auto& x : d) { seed = seed * 1664525u + 1013904223u; x = seed >> 24; } noise = volume(64, d.data()); quad = square(); static const char* KIND[] = {"cloud", "shell", "web", "wings", "horse", "pillars", "ball", "disc"};
  for (auto& s : sights()) {
    int kind = -1; for (int k = 0; k < 8; k++) if (s->shape == KIND[k]) kind = k; bool hole = s->shape == "hole"; if (kind < 0 && !hole) continue; auto look = [&](size_t i, double no) { return kind < 6 && i < s->look.size() ? s->look[i] : no; }; double turn = kind == 7 ? TILT : look(7, 0) * DEG;
    Item it{s, hole ? "nebula+hole" : "nebula", hole ? "" : "#define SHAPE " + std::to_string(kind) + "\n", {}}; Params& u = it.u; u.set("tNoise", noise); u.set("uSeed", look(0, 0) * 1.37); u.set("uMix", V3{look(1, 1), look(2, 0), look(3, 0)}); u.set("uStretch", look(4, 1)); u.set("uHollow", kind >= 6 ? s->look[1] : look(5, 0)); u.set("uDust", look(6, 0)); u.set("uTurn", std::cos(turn), std::sin(turn)); items.push_back(std::move(it));
  }
}
void Nebulae::warm() { while (warmed < items.size()) { auto& it = items[warmed++]; bool had = false; for (size_t i = 0; i + 1 < warmed; i++) had |= items[i].program == it.program && items[i].defines == it.defines; if (!had) { program(it.program, it.defines); return; } } }
void Nebulae::paint(const Look& l, int h, double most) { // h: height of the picture it is drawn into, in pixels
  Params& u = items[l.i].u; double px = l.size * h; u.set("uBox", l.box[0], l.box[1], l.box[2], l.box[3]); u.set("uA", l.at[0][0], l.at[0][1]); u.set("uB", l.at[1][0] - l.at[0][0], l.at[1][1] - l.at[0][1]); u.set("uC", l.at[2][0] - l.at[0][0], l.at[2][1] - l.at[0][1]);
  u.set("uSteps", std::round(clamp(most * std::sqrt(px / 260), 9, most))); u.set("uOct", clamp(std::log2(.3 / (l.cell / h)), 2, 11)); u.set("uGain", l.gain); u.set("uTime", std::fmod(clock, 1000)); program(items[l.i].program, items[l.i].defines).use({&u}); quad->draw();
}
bool Nebulae::same(const std::vector<Look>& a, const std::vector<Look>& b, int h) { // no more than a third of a pixel apart
  if (a.size() != b.size()) return false;
  for (size_t i = 0; i < a.size(); i++) { if (a[i].i != b[i].i || std::abs(a[i].gain - b[i].gain) > .01) return false; double e = .35 * a[i].cell / h; for (int k = 0; k < 3; k++) if (std::hypot(a[i].at[k][0] - b[i].at[k][0], a[i].at[k][1] - b[i].at[k][1]) > e) return false; for (int k = 0; k < 4; k++) if (std::abs(a[i].box[k] - b[i].box[k]) * h > .7) return false; } return true;
}
void Nebulae::prepare(const Lens& L, int w, int h, int careful, bool scope, const V3& beta, double time) {
  seen.clear(); scoped = scope; height = h; clock = time; steps = careful; double fast = 1 - smooth(.1, .6, beta.len()), edgeX = scope ? std::min(1., .94 * L.tanY / L.tanX) : 1, edgeY = scope ? .94 : 1; bool alive = false; if (fast <= 0) return; // the eyepiece is round: nothing outside it is worth the work
  for (size_t i = 0; i < items.size(); i++) {
    const Sight& s = *items[i].s; V3 d = s.at - L.ship; double far = d.len(); d *= 1 / far; double wide = s.radius / LIGHT_YEAR / far * 1.3 * std::max(1., items[i].u.v["uStretch"].f[0] + 0.), z = dot(d, L.look); if (z < .15) continue; bool hole = s.shape == "hole";
    double X = dot(d, L.right) / z / L.tanX, Y = dot(d, L.up) / z / L.tanY, wx = wide / z / L.tanX, wy = wide / z / L.tanY, px = wy * h / 2; if (px < (hole ? 3 : 1.5)) continue; Look o; o.i = (int)i; o.size = wy / 2; o.box[0] = std::max(-edgeX, X - wx); o.box[1] = std::max(-edgeY, Y - wy); o.box[2] = std::min(edgeX, X + wx); o.box[3] = std::min(edgeY, Y + wy); if (o.box[0] >= o.box[2] || o.box[1] >= o.box[3]) continue;
    V3 north = flat(POLE, d).unit(), right = cross(d, north); double k = far * LIGHT_YEAR / s.radius; auto at = [&](double x, double y, double* q) { V3 r = L.look + L.right * (x * L.tanX) + L.up * (y * L.tanY); double m = k / dot(r, d); q[0] = dot(r, right) * m; q[1] = dot(r, north) * m; };
    at(o.box[0], o.box[1], o.at[0]); at(o.box[2], o.box[1], o.at[1]); at(o.box[0], o.box[3], o.at[2]); o.cell = std::hypot(o.at[2][0] - o.at[0][0], o.at[2][1] - o.at[0][1]) / ((o.box[3] - o.box[1]) / 2); o.gain = (hole ? 1 : .62 * (scope ? 1 : .13)) * fast * smooth(1.5, 4, px); alive |= hole; seen.push_back(o);
  }
  if (!scope) return; // small and faint: drawn straight into the picture
  double less = alive ? (careful >= 36 ? 1 : 1.5) : careful >= 36 ? 2 : 3; int a = std::max(16, (int)(w / less)), b = std::max(16, (int)(h / less)); // the ring of light around the black hole is thin and turns all the time
  if (!quick || quick->w != a || quick->h != b) { quick = target(a, b, GL_RGBA16F); fine.reset(); drawn.clear(); } if (fine && (fine->w != w || fine->h != h)) fine.reset();
  auto clear = [] { glClearColor(0, 0, 0, 0); glClear(GL_COLOR_BUFFER_BIT); };
  if (alive || !same(seen, drawn, h)) { drawn = seen; calm = strip = share = 0; begin(quick.get()); clear(); state(false, false, Over, 0); for (auto& l : seen) paint(l, b, steps); return; }
  if (seen.empty() || ++calm < 4) return;
  if (strip < STRIPS) { if (!fine) fine = target(w, h, GL_RGBA16F); begin(fine.get()); if (!strip) clear(); state(false, false, Over, 0); int y0 = h * strip / STRIPS, y1 = h * (strip + 1) / STRIPS; glEnable(GL_SCISSOR_TEST); glScissor(0, y0, w, y1 - y0); for (auto& l : drawn) paint(l, h, steps * 1.6); glDisable(GL_SCISSOR_TEST); strip++; } else share = std::min(share + 1, 10);
}
void Nebulae::draw() {
  if (seen.empty()) return; state(false, false, Over, 0); if (!scoped) { for (auto& l : seen) paint(l, height, steps); return; }
  Params p; p.set("tQuick", quick->color); p.set("tFine", share ? fine->color : quick->color); p.set("uK", share / 10.); program("post_down+nebula_over").use({&p}); screen()->draw();
}
