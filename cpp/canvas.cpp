#include "canvas.h"
#include <cstddef>
#include "../third_party/stb/stb_truetype.h"

struct Canvas::Face { std::vector<uint8_t> file; stbtt_fontinfo info; };
static constexpr int ATLAS = 1024;

uint32_t nextLetter(std::string_view s, size_t& i) {
  uint8_t c = s[i++]; if (c < 0x80) return c; int n = c >= 0xf0 ? 3 : c >= 0xe0 ? 2 : 1; uint32_t r = c & (0x3f >> n); while (n-- && i < s.size()) r = r << 6 | (s[i++] & 0x3f); return r;
}
Canvas::Canvas() { static const char* F[3] = {"fonts/b612-400.ttf", "fonts/b612-700.ttf", "fonts/b612-mono-700.ttf"}; for (int i = 0; i < 3; i++) { faces[i] = std::make_unique<Face>(); faces[i]->file = platform::asset(F[i]); stbtt_InitFont(&faces[i]->info, faces[i]->file.data(), 0); } }
Canvas::~Canvas() = default;
void Canvas::start() {
  std::vector<uint8_t> none(ATLAS * ATLAS); atlas = gl::texture(ATLAS, ATLAS, GL_R8, GL_RED, GL_UNSIGNED_BYTE, none.data()); glyphs.clear(); penX = penY = 1; row = 0; full = false;
  glGenVertexArrays(1, &vao); glGenBuffers(1, &vbo); glBindVertexArray(vao); glBindBuffer(GL_ARRAY_BUFFER, vbo); auto at = [](const char* n, int k, GLenum t, bool norm, size_t o) { int s = gl::slot(n); glEnableVertexAttribArray(s); glVertexAttribPointer(s, k, t, norm, sizeof(Vert), (void*)o); };
  at("position", 3, GL_FLOAT, false, 0); at("uv", 2, GL_FLOAT, false, offsetof(Vert, u)); at("tint", 4, GL_UNSIGNED_BYTE, true, offsetof(Vert, c)); at("surf", 4, GL_FLOAT, false, offsetof(Vert, s)); glBindVertexArray(0);
}
void Canvas::stop() { atlas.reset(); glDeleteVertexArrays(1, &vao); glDeleteBuffers(1, &vbo); vao = vbo = 0; }

const Canvas::Glyph& Canvas::glyph(uint32_t cp, int px, Font f) {
  uint64_t key = (uint64_t)f << 60 | (uint64_t)px << 32 | cp; auto i = glyphs.find(key); if (i != glyphs.end()) return i->second;
  auto& F = faces[f]->info; float k = stbtt_ScaleForPixelHeight(&F, 1000); int up, down, gap, x0, y0, x1, y1, step, lsb; stbtt_GetFontVMetrics(&F, &up, &down, &gap); k = stbtt_ScaleForMappingEmToPixels(&F, (float)px); int g = stbtt_FindGlyphIndex(&F, cp); if (!g && cp == 0x2212) g = stbtt_FindGlyphIndex(&F, 0x2013); if (!g && cp == 0x2032) g = stbtt_FindGlyphIndex(&F, '\''); if (!g && cp == 0x2033) g = stbtt_FindGlyphIndex(&F, '"');
  stbtt_GetGlyphHMetrics(&F, g, &step, &lsb); stbtt_GetGlyphBitmapBox(&F, g, k, k, &x0, &y0, &x1, &y1); int w = x1 - x0, h = y1 - y0; Glyph r{0, 0, (short)w, (short)h, (float)x0, (float)y0, step * k};
  if (w > 0 && h > 0) {
    if (penX + w + 1 > ATLAS) { penX = 1; penY += row + 1; row = 0; } if (penY + h + 1 > ATLAS) { full = true; r.w = r.h = 0; }
    else { std::vector<uint8_t> b(w * h); stbtt_MakeGlyphBitmap(&F, b.data(), w, h, w, k, k, g); glActiveTexture(GL_TEXTURE0); glBindTexture(GL_TEXTURE_2D, atlas->id); glTexSubImage2D(GL_TEXTURE_2D, 0, penX, penY, w, h, GL_RED, GL_UNSIGNED_BYTE, b.data()); r.x = penX; r.y = penY; penX += w + 1; row = std::max(row, h); }
  }
  return glyphs[key] = r;
}
void Canvas::begin(const gl::Target* t, int w, int h, double s) { to = t; W = w; H = h; scale = s; v.clear(); list.clear(); cut = false; shade = false; if (full) { glyphs.clear(); penX = penY = 1; row = 0; full = false; } }
void Canvas::join(GLuint tex, int n) { // adds to the last call when nothing about it changed
  if (!list.empty()) { auto& b = list.back(); if ((!tex || !b.tex || b.tex == tex) && b.cut == cut && (!cut || !std::memcmp(b.box, box4, sizeof box4))) { b.count += n; if (tex) b.tex = tex; return; } }
  Batch b{(int)v.size() - n, n, tex, cut, {}}; std::memcpy(b.box, box4, sizeof box4); list.push_back(b);
}
void Canvas::quad(const float (*p)[2], const float (*uv)[2], float kind, Color c, const float* s, GLuint tex) { static const int I[6] = {0, 1, 2, 0, 2, 3}; for (int i : I) { Vert a{p[i][0], p[i][1], kind, uv[i][0], uv[i][1], c, {s[0], s[1], s[2], s[3]}}; v.push_back(a); } join(tex, 6); }
void Canvas::box(const Rect& r, Color c, double round, double stroke) {
  float hw = r.w * scale / 2, hh = r.h * scale / 2, cx = (r.x + r.w / 2) * scale, cy = (r.y + r.h / 2) * scale, m = 1, s[4] = {hw, hh, (float)std::min<double>(round * scale, std::min(hw, hh)), stroke > 0 ? std::max(1.f, float(stroke * scale)) : 0}; float X = hw + m, Y = hh + m; const float p[4][2] = {{cx - X, cy - Y}, {cx + X, cy - Y}, {cx + X, cy + Y}, {cx - X, cy + Y}}, u[4][2] = {{-X, -Y}, {X, -Y}, {X, Y}, {-X, Y}}; quad(p, u, 2, c, s);
}
void Canvas::disc(double x, double y, double r, Color c, double stroke) { if (shade && stroke > 0) box({x - r - .7, y - r - .7, 2 * r + 1.4, 2 * r + 1.4}, Color{0, 0, 0, 110}.fade(c.a / 255.), r + .7, stroke + 1.4); box({x - r, y - r, 2 * r, 2 * r}, c, r, stroke); }
void Canvas::line(double x0, double y0, double x1, double y1, double w, Color c) {
  if (shade) { shade = false; line(x0, y0, x1, y1, w + 1.4, Color{0, 0, 0, 110}.fade(c.a / 255.)); shade = true; }
  float ax = x0 * scale, ay = y0 * scale, bx = x1 * scale, by = y1 * scale, dx = bx - ax, dy = by - ay, l = std::hypot(dx, dy), hw = std::max<float>(1, w * scale) / 2; if (l < 1e-3f) { dx = 1; dy = 0; } else { dx /= l; dy /= l; }
  float X = l / 2 + hw, cx = (ax + bx) / 2, cy = (ay + by) / 2, s[4] = {X, hw, hw, 0}, A = X + 1, B = hw + 1; const float u[4][2] = {{-A, -B}, {A, -B}, {A, B}, {-A, B}}; float p[4][2]; for (int i = 0; i < 4; i++) { p[i][0] = cx + u[i][0] * dx - u[i][1] * dy; p[i][1] = cy + u[i][0] * dy + u[i][1] * dx; } quad(p, u, 2, c, s);
}
void Canvas::tri(double x0, double y0, double x1, double y1, double x2, double y2, Color c) { float k = scale; for (auto [x, y] : {std::pair{x0, y0}, {x1, y1}, {x2, y2}}) v.push_back({float(x) * k, float(y) * k, 0, 0, 0, c, {}}); join(0, 3); }
void Canvas::blend(const Rect& r, Color a, Color b) { float k = scale, x0 = r.x * k, x1 = r.r() * k, y0 = r.y * k, y1 = r.b() * k; const Vert q[4] = {{x0, y0, 0, 0, 0, a, {}}, {x1, y0, 0, 0, 0, b, {}}, {x1, y1, 0, 0, 0, b, {}}, {x0, y1, 0, 0, 0, a, {}}}; for (int i : {0, 1, 2, 0, 2, 3}) v.push_back(q[i]); join(0, 6); }
void Canvas::hole(double x, double y, double r, Color c) { float X = x * scale, Y = y * scale, s[4] = {float(r * scale), 0, 0, 0}; const float p[4][2] = {{0, 0}, {(float)W, 0}, {(float)W, (float)H}, {0, (float)H}}; float u[4][2]; for (int i = 0; i < 4; i++) { u[i][0] = p[i][0] - X; u[i][1] = p[i][1] - Y; } quad(p, u, 4, c, s); }
void Canvas::image(const Rect& r, const gl::TexP& t, double u0, double v0, double u1, double v1, Color c) { if (!t) return; float a = r.x * scale, b = r.y * scale, e = r.r() * scale, f = r.b() * scale, s[4] = {}; const float p[4][2] = {{a, b}, {e, b}, {e, f}, {a, f}}, u[4][2] = {{(float)u0, (float)v0}, {(float)u1, (float)v0}, {(float)u1, (float)v1}, {(float)u0, (float)v1}}; quad(p, u, 3, c, s, t->id); }
double Canvas::width(std::string_view s, double size, Font f) { int px = std::max(6, (int)std::lround(size * scale)); double w = 0; for (size_t i = 0; i < s.size();) w += glyph(nextLetter(s, i), px, f).step; return w / scale; }
double Canvas::text(std::string_view s, double x, double y, double size, Color c, Align a, Font f) {
  double w = a == Left ? 0 : width(s, size, f); if (a != Left) x -= a == Center ? w / 2 : w; int px = std::max(6, (int)std::lround(size * scale)); const float none[4] = {};
  for (int pass = shade ? 0 : 1; pass < 2; pass++) {
    double X = x * scale, Y = std::round(y * scale), o = pass ? 0 : std::max(1., scale * .5); Color k = pass ? c : Color{0, 0, 0, uint8_t(c.a * .7)};
    for (size_t i = 0; i < s.size();) { const Glyph& g = glyph(nextLetter(s, i), px, f); if (g.w) { float l = std::round(X + g.ox + o), t = Y + g.oy + o, q = 1.f / ATLAS; const float p[4][2] = {{l, t}, {l + g.w, t}, {l + g.w, t + g.h}, {l, t + g.h}}, u[4][2] = {{g.x * q, g.y * q}, {(g.x + g.w) * q, g.y * q}, {(g.x + g.w) * q, (g.y + g.h) * q}, {g.x * q, (g.y + g.h) * q}}; quad(p, u, 1, k, none); } X += g.step; }
    w = X / scale - x;
  }
  return w;
}
double Canvas::para(std::string_view s, double x, double y, double w, double size, Color c, Font f, bool dry) {
  double line = size * 1.38, h = 0; size_t i = 0; while (i < s.size()) { size_t end = i, best = i; for (;;) { size_t n = s.find(' ', end); if (n == std::string_view::npos) n = s.size(); if (best > i && width(s.substr(i, n - i), size, f) > w) break; best = n; if (n == s.size()) break; end = n + 1; } if (!dry) text(s.substr(i, best - i), x, y + h + size * 1.05, size, c, Left, f); h += line; i = best + 1; } return h;
}
void Canvas::clip(const Rect& r) { cut = true; int x = (int)std::floor(r.x * scale), y = (int)std::floor(r.y * scale), e = (int)std::ceil(r.r() * scale), f = (int)std::ceil(r.b() * scale); x = std::max(x, 0); y = std::max(y, 0); box4[0] = x; box4[1] = H - std::min(f, H); box4[2] = std::max(0, std::min(e, W) - x); box4[3] = std::max(0, std::min(f, H) - y); }
void Canvas::unclip() { cut = false; }
void Canvas::end() {
  gl::begin(to, W, H); gl::state(false, false, gl::Mix, 0); gl::Params p; p.set("uSize", (double)W, (double)H); p.set("tFont", atlas); p.set("tImage", atlas); auto& g = gl::program("ui"); g.use({&p}); glBindVertexArray(vao); glBindBuffer(GL_ARRAY_BUFFER, vbo); glBufferData(GL_ARRAY_BUFFER, v.size() * sizeof(Vert), v.data(), GL_STREAM_DRAW);
  for (auto& b : list) { if (b.cut) { glEnable(GL_SCISSOR_TEST); glScissor(b.box[0], b.box[1], b.box[2], b.box[3]); } else glDisable(GL_SCISSOR_TEST); if (b.tex) { gl::Params q; q.tex("tImage", b.tex); g.also(q); } glDrawArrays(GL_TRIANGLES, b.first, b.count); }
  glDisable(GL_SCISSOR_TEST); glBindVertexArray(0);
}
