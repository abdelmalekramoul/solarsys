#include "gl.h"
#include <EGL/egl.h>
#include <cstring>
#include <map>
#include "../third_party/etcpak/ProcessRGB.hpp"

#ifndef GL_LOWER_LEFT_EXT
#define GL_LOWER_LEFT_EXT 0x8CA1
#define GL_ZERO_TO_ONE_EXT 0x935F
#endif
#ifndef GL_TEXTURE_MAX_ANISOTROPY_EXT
#define GL_TEXTURE_MAX_ANISOTROPY_EXT 0x84FE
#define GL_MAX_TEXTURE_MAX_ANISOTROPY_EXT 0x84FF
#endif
namespace gl {
Caps caps; std::string error; int draws = 0, tris = 0; GLuint window = 0;
static void (*multisample2D)(GLenum, GLenum, GLenum, GLuint, GLint, GLsizei) = nullptr;

bool init() {
  std::string ext; GLint n = 0; glGetIntegerv(GL_NUM_EXTENSIONS, &n); for (int i = 0; i < n; i++) ext += std::string((const char*)glGetStringi(GL_EXTENSIONS, i)) + " ";
  auto has = [&](const char* e) { return ext.find(std::string(e) + " ") != std::string::npos; }; caps = {};
  caps.chip = std::string((const char*)glGetString(GL_RENDERER)) + ", " + (const char*)glGetString(GL_VERSION); platform::log("graphics: %s", caps.chip.c_str());
  if (!has("GL_EXT_color_buffer_float") && !has("GL_EXT_color_buffer_half_float")) { error = "This phone's graphics chip cannot draw with bright light values (EXT_color_buffer_float is missing)."; return false; }
  if (has("GL_EXT_clip_control")) if (auto f = (void (*)(GLenum, GLenum))eglGetProcAddress("glClipControlEXT")) { f(GL_LOWER_LEFT_EXT, GL_ZERO_TO_ONE_EXT); caps.reversed = glGetError() == GL_NO_ERROR; }
  if (has("GL_EXT_multisampled_render_to_texture2")) { multisample2D = (decltype(multisample2D))eglGetProcAddress("glFramebufferTexture2DMultisampleEXT"); caps.msaaTex = multisample2D; }
  if (has("GL_EXT_texture_filter_anisotropic")) { glGetFloatv(GL_MAX_TEXTURE_MAX_ANISOTROPY_EXT, &caps.aniso); caps.aniso = std::min(caps.aniso, 8.f); }
  glGetIntegerv(GL_MAX_TEXTURE_SIZE, &caps.maxTex); glPixelStorei(GL_UNPACK_ALIGNMENT, 1); platform::log("depth %s, smoothing on tiles %s, largest picture %d", caps.reversed ? "reversed" : "logarithmic", caps.msaaTex ? "yes" : "no", caps.maxTex);
  while (glGetError()) {} 
  return true;
}

// ---- pictures ---------------------------------------------------------------------------------------------

static void sampling(Tex& t, int flags) {
  glTexParameteri(t.target, GL_TEXTURE_MIN_FILTER, flags & Nearest ? GL_NEAREST : flags & Mips ? GL_LINEAR_MIPMAP_LINEAR : GL_LINEAR); glTexParameteri(t.target, GL_TEXTURE_MAG_FILTER, flags & Nearest ? GL_NEAREST : GL_LINEAR);
  glTexParameteri(t.target, GL_TEXTURE_WRAP_S, flags & (Repeat | RepeatX) ? GL_REPEAT : GL_CLAMP_TO_EDGE); glTexParameteri(t.target, GL_TEXTURE_WRAP_T, flags & Repeat ? GL_REPEAT : GL_CLAMP_TO_EDGE);
  if (flags & Mips && caps.aniso > 1) glTexParameterf(t.target, GL_TEXTURE_MAX_ANISOTROPY_EXT, caps.aniso);
  if (flags & Compare) { glTexParameteri(t.target, GL_TEXTURE_COMPARE_MODE, GL_COMPARE_REF_TO_TEXTURE); glTexParameteri(t.target, GL_TEXTURE_COMPARE_FUNC, caps.reversed ? GL_GEQUAL : GL_LEQUAL); }
}
TexP texture(int w, int h, GLenum internal, GLenum format, GLenum type, const void* data, int flags) {
  auto t = std::make_shared<Tex>(); glGenTextures(1, &t->id); glBindTexture(GL_TEXTURE_2D, t->id); t->w = w; t->h = h; t->ok = true;
  glTexImage2D(GL_TEXTURE_2D, 0, internal, w, h, 0, format, type, data); if (flags & Mips && data) glGenerateMipmap(GL_TEXTURE_2D);
  sampling(*t, flags); return t;
}
TexP volume(int n, const uint8_t* data) {
  auto t = std::make_shared<Tex>(); t->target = GL_TEXTURE_3D; glGenTextures(1, &t->id); glBindTexture(GL_TEXTURE_3D, t->id); t->w = t->h = n; t->ok = true; glTexImage3D(GL_TEXTURE_3D, 0, GL_R8, n, n, n, 0, GL_RED, GL_UNSIGNED_BYTE, data);
  sampling(*t, Repeat); glTexParameteri(GL_TEXTURE_3D, GL_TEXTURE_WRAP_R, GL_REPEAT); return t;
}
TexP pixel(int r, int g, int b, int a, bool srgb) { uint8_t p[4] = {(uint8_t)r, (uint8_t)g, (uint8_t)b, (uint8_t)a}; auto t = texture(1, 1, srgb ? GL_SRGB8_ALPHA8 : GL_RGBA8, GL_RGBA, GL_UNSIGNED_BYTE, p, Repeat); t->ok = false; return t; }

bool nearlyGray(const Image& im, V3& hue) {
  double r = 0, b = 0, spread = 0, n = 0; auto each = [&](auto f) { for (size_t i = 0; i < im.px.size(); i += 4 * 997) { const uint8_t* p = &im.px[i]; if (p[1] > 24 && p[1] < 250) f(p[0] / (double)p[1], p[2] / (double)p[1]); } };
  each([&](double x, double y) { r += x; b += y; n++; }); if (n < 100) return false; r /= n; b /= n; each([&](double x, double y) { spread += std::abs(x - r) + std::abs(y - b); }); hue = {std::pow(r, 2.2), 1, std::pow(b, 2.2)}; return spread / n < .07;
}
Baked bake(Image&& im, bool srgb, bool gray, bool squeeze) { // smaller copies for a distance, and packing to a sixth of the size
  Baked b; b.w = im.w; b.h = im.h; squeeze = squeeze && im.w % 4 == 0 && im.h % 4 == 0; b.packed = squeeze;
  b.internal = squeeze ? (gray ? GL_COMPRESSED_R11_EAC : srgb ? GL_COMPRESSED_SRGB8_ETC2 : GL_COMPRESSED_RGB8_ETC2) : gray ? GL_R8 : srgb ? GL_SRGB8_ALPHA8 : GL_RGBA8; b.format = gray ? GL_RED : GL_RGBA;
  float light[256]; if (srgb) for (int i = 0; i < 256; i++) light[i] = std::pow(i / 255.f, 2.2f);
  int w = im.w, h = im.h; std::vector<uint8_t> px = std::move(im.px); if (squeeze && !gray) for (size_t i = 0; i < px.size(); i += 4) std::swap(px[i], px[i + 2]); // the packer wants blue first
  for (;;) {
    if (squeeze) {
      int bw = (w + 3) / 4, bh = (h + 3) / 4; std::vector<uint8_t> out(size_t(bw) * bh * 8); std::vector<uint32_t> pad; const uint32_t* src = (const uint32_t*)px.data(); int pw = w;
      if (w < 4 || h < 4 || w % 4 || h % 4) { pw = bw * 4; pad.resize(size_t(pw) * bh * 4); for (int y = 0; y < bh * 4; y++) for (int x = 0; x < pw; x++) pad[size_t(y) * pw + x] = src[size_t(std::min(y, h - 1)) * w + std::min(x, w - 1)]; src = pad.data(); }
      if (gray) CompressEacR(src, (uint64_t*)out.data(), bw * bh, pw); else CompressEtc2Rgb(src, (uint64_t*)out.data(), bw * bh, pw, true);
      b.mips.push_back(std::move(out));
    } else if (gray) { std::vector<uint8_t> g(size_t(w) * h); for (size_t i = 0; i < g.size(); i++) g[i] = px[i * 4]; b.mips.push_back(std::move(g)); }
    else b.mips.push_back(px);
    if (w == 1 && h == 1) break;
    int W = std::max(1, w / 2), H = std::max(1, h / 2); std::vector<uint8_t> q(size_t(W) * H * 4);
    for (int y = 0; y < H; y++) { // each row on top of the old picture's memory order
      const uint8_t *r0 = &px[size_t(std::min(y * 2, h - 1)) * w * 4], *r1 = &px[size_t(std::min(y * 2 + 1, h - 1)) * w * 4]; uint8_t* o = &q[size_t(y) * W * 4];
      for (int x = 0; x < W; x++, o += 4) {
        int a = std::min(x * 2, w - 1) * 4, c = std::min(x * 2 + 1, w - 1) * 4;
        if (srgb && W <= 512) for (int k = 0; k < 3; k++) o[k] = 255 * std::pow((light[r0[a + k]] + light[r0[c + k]] + light[r1[a + k]] + light[r1[c + k]]) * .25f, 1 / 2.2f) + .5f; // small copies: average the light, not the numbers
        else for (int k = 0; k < 3; k++) o[k] = (r0[a + k] + r0[c + k] + r1[a + k] + r1[c + k] + 2) >> 2;
        o[3] = (r0[a + 3] + r0[c + 3] + r1[a + 3] + r1[c + 3] + 2) >> 2;
      }
    }
    px = std::move(q); w = W; h = H;
  }
  return b;
}
void upload(Tex& t, const Baked& b, int flags) {
  if (t.id) glDeleteTextures(1, &t.id);
  glGenTextures(1, &t.id); glBindTexture(GL_TEXTURE_2D, t.id); t.w = b.w; t.h = b.h; int w = b.w, h = b.h;
  glTexStorage2D(GL_TEXTURE_2D, (int)b.mips.size(), b.internal, w, h);
  for (size_t i = 0; i < b.mips.size(); i++, w = std::max(1, w / 2), h = std::max(1, h / 2)) {
    if (b.packed) glCompressedTexSubImage2D(GL_TEXTURE_2D, i, 0, 0, w, h, b.internal, b.mips[i].size(), b.mips[i].data()); else glTexSubImage2D(GL_TEXTURE_2D, i, 0, 0, w, h, b.format, GL_UNSIGNED_BYTE, b.mips[i].data());
  }
  sampling(t, flags | Mips); t.ok = true;
}

// ---- programs -----------------------------------------------------------------------------------------------

int slot(const char* a) { static const char* N[] = {"position", "normal", "uv", "tint", "surf", "morph", "light", "end", "instanceMatrix", "aDir", "aData", "", "aEvent", "aThread", "aKind", "aSpot"}; for (int i = 0; i < 16; i++) if (!std::strcmp(N[i], a)) return i; return -1; }
static std::string text(const std::string& name) { auto b = platform::asset("shaders/" + name); if (b.empty()) platform::log("missing shader %s", name.c_str()); return std::string(b.begin(), b.end()); }
static std::string resolveIncludes(const std::string& s) {
  std::string o; size_t i = 0;
  for (;;) { size_t a = s.find("#include \"", i); if (a == std::string::npos) return o + s.substr(i); size_t b = s.find('"', a + 10); o += s.substr(i, a - i) + resolveIncludes(text(s.substr(a + 10, b - a - 10))); i = b + 1; }
}
static GLuint compile(GLenum type, const std::string& body, const std::string& defines, const std::string& name) {
  std::string s = "#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;\n"; if (!caps.reversed) s += "#define LOG_DEPTH\n";
  if (defines.find("SOFT") == std::string::npos) s += "#define SOFT 2\n";
  s += defines;
  if (type == GL_VERTEX_SHADER) s += "in vec3 position, normal; in vec2 uv; uniform mat4 modelMatrix, viewMatrix, projectionMatrix;\n#ifdef INSTANCED\nin mat4 instanceMatrix;\n#endif\n"; else s += "uniform mat4 viewMatrix;\n";
  s += resolveIncludes(body); GLuint id = glCreateShader(type); const char* p = s.c_str(); glShaderSource(id, 1, &p, nullptr); glCompileShader(id); GLint ok; glGetShaderiv(id, GL_COMPILE_STATUS, &ok);
  if (!ok) { char l[2000] = ""; glGetShaderInfoLog(id, sizeof l, nullptr, l); platform::log("shader %s: %s", name.c_str(), l); error = "Shader " + name + ": " + l; }
  return id;
}
Prog::Prog(const std::string& vert, const std::string& frag, const std::string& defines) {
  GLuint a = compile(GL_VERTEX_SHADER, text(vert + ".vert"), defines, vert + ".vert"), b = compile(GL_FRAGMENT_SHADER, text(frag + ".frag"), defines, frag + ".frag"); id = glCreateProgram(); glAttachShader(id, a); glAttachShader(id, b);
  for (const char* n : {"position", "normal", "uv", "tint", "surf", "morph", "light", "end", "instanceMatrix", "aDir", "aData", "aEvent", "aThread", "aKind", "aSpot"}) glBindAttribLocation(id, slot(n), n);
  glLinkProgram(id); glDeleteShader(a); glDeleteShader(b); GLint ok; glGetProgramiv(id, GL_LINK_STATUS, &ok); if (!ok) { char l[2000] = ""; glGetProgramInfoLog(id, sizeof l, nullptr, l); platform::log("program %s: %s", frag.c_str(), l); error = "Program " + frag + ": " + l; }
  GLint n = 0, unit = 0; glGetProgramiv(id, GL_ACTIVE_UNIFORMS, &n); glUseProgram(id);
  for (int i = 0; i < n; i++) {
    char s[80]; GLint c; GLenum t; glGetActiveUniform(id, i, sizeof s, nullptr, &c, &t, s); if (char* k = std::strchr(s, '[')) *k = 0;
    U x{s, glGetUniformLocation(id, s), t, c, -1}; if (t == GL_SAMPLER_2D || t == GL_SAMPLER_2D_SHADOW || t == GL_SAMPLER_3D) { x.unit = unit++; glUniform1i(x.loc, x.unit); } at[s] = (int)u.size(); u.push_back(x);
  }
}
void Prog::send(const U& u, const Val& v) {
  if (u.unit >= 0) { if (v.tex) { glActiveTexture(GL_TEXTURE0 + u.unit); glBindTexture(v.target, v.tex); } return; }
  switch (u.type) {
    case GL_FLOAT: glUniform1fv(u.loc, std::min(u.count, v.n), v.f); break; case GL_INT: case GL_BOOL: glUniform1i(u.loc, (int)v.f[0]); break;
    case GL_FLOAT_VEC2: glUniform2fv(u.loc, std::min(u.count, v.n / 2), v.f); break; case GL_FLOAT_VEC3: glUniform3fv(u.loc, std::min(u.count, v.n / 3), v.f); break; case GL_FLOAT_VEC4: glUniform4fv(u.loc, std::min(u.count, v.n / 4), v.f); break;
    case GL_FLOAT_MAT3: glUniformMatrix3fv(u.loc, std::min(u.count, v.n / 9), false, v.f); break; case GL_FLOAT_MAT4: glUniformMatrix4fv(u.loc, std::min(u.count, v.n / 16), false, v.f); break;
  }
}
void Prog::use(std::initializer_list<const Params*> p) { glUseProgram(id); for (auto& x : u) for (auto* q : p) { auto i = q->v.find(x.name); if (i != q->v.end()) { send(x, i->second); break; } } }
void Prog::also(const Params& p) { for (auto& [k, v] : p.v) { auto i = at.find(k); if (i != at.end()) send(u[i->second], v); } }
static std::unordered_map<std::string, std::unique_ptr<Prog>>& all() { static std::unordered_map<std::string, std::unique_ptr<Prog>> m; return m; }
Prog& program(const std::string& name, const std::string& defines) {
  auto& p = all()[name + "|" + defines]; if (!p) { std::string v = name, f = name; if (size_t i = name.find('+'); i != std::string::npos) { v = name.substr(0, i); f = name.substr(i + 1); } p = std::make_unique<Prog>(v, f, defines); } return *p;
}
static std::map<int, TexP>& dots() { static std::map<int, TexP> m; return m; }
const TexP& plainPixel(int v, bool srgb) { auto& t = dots()[v * 2 + srgb]; if (!t) t = pixel(v, v, v, 255, srgb); return t; }
void forgetPrograms() { all().clear(); dots().clear(); }

// ---- meshes ---------------------------------------------------------------------------------------------------

static void attributes(const std::vector<Attr>& attrs, int stride, int divisor) {
  for (auto& a : attrs) {
    int s = slot(a.name), cols = a.n > 4 ? a.n / 4 : 1; if (s < 0) continue;
    for (int c = 0; c < cols; c++) { glEnableVertexAttribArray(s + c); glVertexAttribPointer(s + c, cols > 1 ? 4 : a.n, a.type, a.norm, stride, (void*)(intptr_t)(a.offset + c * 16)); if (divisor) glVertexAttribDivisor(s + c, divisor); }
  }
}
Mesh::Mesh(const void* verts, size_t bytes, int stride, std::vector<Attr> attrs, const void* idx, int count, GLenum indexType, GLenum mode, bool dynamic) : count(count), mode(mode), index(idx ? indexType : 0) {
  glGenVertexArrays(1, &vao); glBindVertexArray(vao); glGenBuffers(1, &vbo); glBindBuffer(GL_ARRAY_BUFFER, vbo); glBufferData(GL_ARRAY_BUFFER, bytes, verts, dynamic ? GL_DYNAMIC_DRAW : GL_STATIC_DRAW); attributes(attrs, stride, 0);
  if (idx) { glGenBuffers(1, &ibo); glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, ibo); glBufferData(GL_ELEMENT_ARRAY_BUFFER, size_t(count) * (indexType == GL_UNSIGNED_INT ? 4 : 2), idx, GL_STATIC_DRAW); }
  glBindVertexArray(0);
}
Mesh::~Mesh() { glDeleteVertexArrays(1, &vao); GLuint b[3] = {vbo, ibo, inst}; glDeleteBuffers(3, b); }
void Mesh::perInstance(const void* data, size_t bytes, int stride, std::vector<Attr> attrs, int n, bool dynamic) {
  glBindVertexArray(vao); if (!inst) glGenBuffers(1, &inst); glBindBuffer(GL_ARRAY_BUFFER, inst); glBufferData(GL_ARRAY_BUFFER, bytes, data, dynamic ? GL_DYNAMIC_DRAW : GL_STATIC_DRAW); attributes(attrs, stride, 1); glBindVertexArray(0); instances = n;
}
void Mesh::draw() const {
  glBindVertexArray(vao); draws++; tris += count / 3 * std::max(1, instances);
  if (index) { if (instances) glDrawElementsInstanced(mode, count, index, nullptr, instances); else glDrawElements(mode, count, index, nullptr); } else if (instances) glDrawArraysInstanced(mode, 0, count, instances); else glDrawArrays(mode, 0, count);
}

MeshP loadMesh(const std::string& path, std::vector<V3>* points, std::vector<V3>* normals) { // see tools/export for how these files are made
  auto b = platform::asset("models/" + path + ".mesh"); uint32_t h[3] = {}; if (b.size() > 12) std::memcpy(h, b.data(), 12); if (h[0] != 0x3148534d) { platform::log("bad mesh %s", path.c_str()); return nullptr; }
  uint32_t n = h[1], m = h[2]; uint8_t* p = b.data() + 12; const uint32_t* ix = (const uint32_t*)(p + n * 32); float far = 0;
  struct Out { float p[3]; int8_t n[4]; float uv[2]; float tint[3]; float surf[4]; }; std::vector<Out> o(n);
  auto light = [](uint8_t c) { float x = c / 255.f; return x <= .04045f ? x / 12.92f : std::pow((x + .055f) / 1.055f, 2.4f); };
  for (uint32_t i = 0; i < n; i++, p += 32) {
    Out& q = o[i]; std::memcpy(q.p, p, 12); std::memcpy(q.n, p + 12, 4); std::memcpy(q.uv, p + 16, 8); for (int k = 0; k < 3; k++) q.tint[k] = light(p[24 + k]);
    q.surf[0] = p[28] / 255.f; q.surf[1] = p[29] / 255.f; q.surf[2] = p[30] / 8.f; q.surf[3] = p[31]; far = std::max(far, q.p[0] * q.p[0] + q.p[1] * q.p[1] + q.p[2] * q.p[2]);
    if (points) points->push_back({q.p[0], q.p[1], q.p[2]});
    if (normals) normals->push_back({q.n[0] / 127., q.n[1] / 127., q.n[2] / 127.});
  }
  auto r = std::make_shared<Mesh>(o.data(), n * sizeof(Out), (int)sizeof(Out), std::vector<Attr>{{"position", 3, GL_FLOAT, false, 0}, {"normal", 3, GL_BYTE, true, 12}, {"uv", 2, GL_FLOAT, false, 16}, {"tint", 3, GL_FLOAT, false, 24}, {"surf", 4, GL_FLOAT, false, 36}}, ix, (int)m, GL_UNSIGNED_INT);
  r->bound = std::sqrt(far); return r;
}
static MeshP plain(const std::vector<float>& v, const std::vector<uint16_t>& i) { return std::make_shared<Mesh>(v.data(), v.size() * 4, 32, std::vector<Attr>{{"position", 3, GL_FLOAT, false, 0}, {"normal", 3, GL_FLOAT, false, 12}, {"uv", 2, GL_FLOAT, false, 24}}, i.data(), (int)i.size(), GL_UNSIGNED_SHORT); }
static std::vector<uint16_t> grid(int w, int h) { std::vector<uint16_t> r; for (int j = 0; j < h; j++) for (int i = 0; i < w; i++) { uint16_t a = j * (w + 1) + i, b = a + 1, c = a + w + 1, d = c + 1; r.insert(r.end(), {a, c, b, b, c, d}); } return r; }
MeshP sphere(int w, int h) {
  std::vector<float> v; for (int j = 0; j <= h; j++) for (int i = 0; i <= w; i++) { double a = TAU * i / w, b = PI * j / h; float x = -std::cos(a) * std::sin(b), y = std::cos(b), z = std::sin(a) * std::sin(b); v.insert(v.end(), {x, y, z, x, y, z, i / (float)w, 1 - j / (float)h}); }
  return plain(v, grid(w, h));
}
MeshP ring(double in, double out, int n, int m) { std::vector<float> v; for (int j = 0; j <= m; j++) for (int i = 0; i <= n; i++) { double a = TAU * i / n, r = in + (out - in) * j / m; v.insert(v.end(), {float(std::cos(a) * r), float(std::sin(a) * r), 0, 0, 0, 1, 0, 0}); } return plain(v, grid(n, m)); }
MeshP cone(int n, int m) { std::vector<float> v; for (int j = 0; j <= m; j++) for (int i = 0; i <= n; i++) { double a = TAU * i / n; float x = std::cos(a), y = std::sin(a); v.insert(v.end(), {x, y, j / (float)m, x, y, 0, i / (float)n, j / (float)m}); } return plain(v, grid(n, m)); } // a tube of radius 1 from z 0 to 1
MeshP square() { return plain({-1, -1, 0, 0, 0, 1, 0, 0, 1, -1, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, -1, 1, 0, 0, 0, 1, 0, 1}, {0, 1, 2, 0, 2, 3}); }
MeshP screen() { static std::weak_ptr<Mesh> keep; auto m = keep.lock(); if (!m) keep = m = plain({-1, -1, 0, 0, 0, 1, 0, 0, 3, -1, 0, 0, 0, 1, 2, 0, -1, 3, 0, 0, 0, 1, 0, 2}, {0, 1, 2}); return m; }
MeshP points(const std::vector<float>& d, bool dynamic) { return std::make_shared<Mesh>(d.data(), d.size() * 4, 28, std::vector<Attr>{{"position", 3, GL_FLOAT, false, 0}, {"light", 4, GL_FLOAT, false, 12}}, nullptr, (int)d.size() / 7, 0, GL_POINTS, dynamic); }

// ---- targets ------------------------------------------------------------------------------------------------------

Target::~Target() { GLuint f[2] = {fb, msaa}; glDeleteFramebuffers(2, f); GLuint r[2] = {msColor, msDepth}; glDeleteRenderbuffers(2, r); }
static void kinds(GLenum in, GLenum& f, GLenum& t) { if (in == GL_R11F_G11F_B10F) { f = GL_RGB; t = GL_HALF_FLOAT; } else if (in == GL_RGBA32F) { f = GL_RGBA; t = GL_FLOAT; } else if (in == GL_R8) { f = GL_RED; t = GL_UNSIGNED_BYTE; } else if (in == GL_RGBA8) { f = GL_RGBA; t = GL_UNSIGNED_BYTE; } else { f = GL_RGBA; t = GL_HALF_FLOAT; } }
TargetP target(int w, int h, GLenum color, int samples, bool depth, GLenum color1, int flags) {
  auto t = std::make_shared<Target>(); t->w = w; t->h = h; t->samples = samples; GLenum f, y; kinds(color, f, y); t->color = texture(w, h, color, f, y, nullptr, flags); if (flags & Mips) { glBindTexture(GL_TEXTURE_2D, t->color->id); glGenerateMipmap(GL_TEXTURE_2D); }
  if (color1) { kinds(color1, f, y); t->color1 = texture(w, h, color1, f, y, nullptr, flags); }
  if (depth) t->depth = texture(w, h, GL_DEPTH_COMPONENT32F, GL_DEPTH_COMPONENT, GL_FLOAT, nullptr, Nearest);
  glGenFramebuffers(1, &t->fb); glBindFramebuffer(GL_FRAMEBUFFER, t->fb); bool onTile = samples > 1 && caps.msaaTex;
  if (onTile) { multisample2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, t->color->id, 0, samples); if (depth) multisample2D(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_TEXTURE_2D, t->depth->id, 0, samples); if (glCheckFramebufferStatus(GL_FRAMEBUFFER) != GL_FRAMEBUFFER_COMPLETE) { platform::log("smoothing on tiles refused"); caps.msaaTex = onTile = false; while (glGetError()) {} } }
  if (!onTile) {
    glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, t->color->id, 0); if (depth) glFramebufferTexture2D(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_TEXTURE_2D, t->depth->id, 0);
    if (color1) { glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT1, GL_TEXTURE_2D, t->color1->id, 0); GLenum b[2] = {GL_COLOR_ATTACHMENT0, GL_COLOR_ATTACHMENT1}; glDrawBuffers(2, b); }
    if (samples > 1) {
      GLint most = samples; glGetInternalformativ(GL_RENDERBUFFER, color, GL_SAMPLES, 1, &most); t->samples = samples = std::min(samples, std::max(1, most)); glGenFramebuffers(1, &t->msaa); glBindFramebuffer(GL_FRAMEBUFFER, t->msaa); GLuint r[2]; glGenRenderbuffers(2, r); t->msColor = r[0]; t->msDepth = r[1];
      glBindRenderbuffer(GL_RENDERBUFFER, r[0]); glRenderbufferStorageMultisample(GL_RENDERBUFFER, samples, color, w, h); glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_RENDERBUFFER, r[0]);
      glBindRenderbuffer(GL_RENDERBUFFER, r[1]); glRenderbufferStorageMultisample(GL_RENDERBUFFER, samples, GL_DEPTH_COMPONENT32F, w, h); glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_RENDERBUFFER, r[1]);
    }
  }
  if (GLenum s = glCheckFramebufferStatus(GL_FRAMEBUFFER); s != GL_FRAMEBUFFER_COMPLETE) platform::log("target %dx%d format %x samples %d: status %x", w, h, color, samples, s);
  glClearColor(0, 0, 0, 0); glDisable(GL_SCISSOR_TEST); glClear(GL_COLOR_BUFFER_BIT); return t;
}
TargetP shadowTarget(int s) {
  auto t = std::make_shared<Target>(); t->w = t->h = s; t->depth = texture(s, s, GL_DEPTH_COMPONENT24, GL_DEPTH_COMPONENT, GL_UNSIGNED_INT, nullptr, Compare); glGenFramebuffers(1, &t->fb); glBindFramebuffer(GL_FRAMEBUFFER, t->fb);
  glFramebufferTexture2D(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_TEXTURE_2D, t->depth->id, 0); GLenum none = GL_NONE; glDrawBuffers(1, &none); glReadBuffer(GL_NONE); if (glCheckFramebufferStatus(GL_FRAMEBUFFER) != GL_FRAMEBUFFER_COMPLETE) platform::log("shadow target failed");
  glDepthMask(GL_TRUE); glClearDepthf(caps.reversed ? 0 : 1); glClear(GL_DEPTH_BUFFER_BIT); return t;
}
void begin(const Target* t, int w, int h) { if (t) { glBindFramebuffer(GL_FRAMEBUFFER, t->msaa ? t->msaa : t->fb); glViewport(0, 0, t->w, t->h); } else { glBindFramebuffer(GL_FRAMEBUFFER, window); glViewport(0, 0, w, h); } }
void resolve(const Target& t) {
  if (!t.msaa) return;
  glBindFramebuffer(GL_READ_FRAMEBUFFER, t.msaa); glBindFramebuffer(GL_DRAW_FRAMEBUFFER, t.fb); glBlitFramebuffer(0, 0, t.w, t.h, 0, 0, t.w, t.h, GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT, GL_NEAREST);
  GLenum gone[2] = {GL_COLOR_ATTACHMENT0, GL_DEPTH_ATTACHMENT}; glInvalidateFramebuffer(GL_READ_FRAMEBUFFER, 2, gone);
}
void state(bool depthTest, bool depthWrite, Blend b, int cull) {
  if (depthTest || depthWrite) { glEnable(GL_DEPTH_TEST); glDepthFunc(!depthTest ? GL_ALWAYS : caps.reversed ? GL_GEQUAL : GL_LEQUAL); } else glDisable(GL_DEPTH_TEST);
  glDepthMask(depthWrite); if (b == Solid) glDisable(GL_BLEND); else { glEnable(GL_BLEND); if (b == Add) glBlendFunc(GL_ONE, GL_ONE); else if (b == Over) glBlendFunc(GL_ONE, GL_ONE_MINUS_SRC_ALPHA); else glBlendFuncSeparate(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA, GL_ONE, GL_ONE_MINUS_SRC_ALPHA); }
  if (cull) { glEnable(GL_CULL_FACE); glCullFace(cull > 0 ? GL_BACK : GL_FRONT); } else glDisable(GL_CULL_FACE);
}
}
