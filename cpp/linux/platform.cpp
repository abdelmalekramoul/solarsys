// The device for tests on a computer: no window, no sound. Pictures are saved as PNG files.
#include "platform.h"
#include <EGL/egl.h>
#include <EGL/eglext.h>
#include <GLES3/gl3.h>
#include <webp/decode.h>
#include <chrono>
#include <cstdarg>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <fstream>
#include <sstream>
#include "device.h"
#define STB_IMAGE_IMPLEMENTATION
#define STB_IMAGE_WRITE_IMPLEMENTATION
#pragma GCC diagnostic push
#pragma GCC diagnostic ignored "-Wmissing-field-initializers"
#pragma GCC diagnostic ignored "-Wunused-function"
#pragma GCC diagnostic ignored "-Wunused-but-set-variable"
#pragma GCC diagnostic ignored "-Wsign-compare"
#include "../../third_party/stb/stb_image.h"
#include "../../third_party/stb/stb_image_write.h"
#pragma GCC diagnostic pop

namespace platform {
static std::vector<uint8_t> file(const std::string& p) { std::ifstream f(p, std::ios::binary); return {std::istreambuf_iterator<char>(f), {}}; }
std::vector<uint8_t> asset(const std::string& path) { const char* d = getenv("ASSETS"); auto b = file(std::string(d ? d : "assets") + "/" + path); if (b.empty()) log("missing file: %s", path.c_str()); return b; }
bool decode(const uint8_t* data, size_t size, int maxWidth, Image& out) {
  int w, h, n;
  if (WebPGetInfo(data, size, &w, &h)) {
    WebPDecoderConfig c; WebPInitDecoderConfig(&c); out.w = w; out.h = h;
    if (maxWidth && w > maxWidth) { out.w = maxWidth; out.h = (int)((long)h * maxWidth / w); c.options.use_scaling = 1; c.options.scaled_width = out.w; c.options.scaled_height = out.h; }
    out.px.resize((size_t)out.w * out.h * 4); c.output.colorspace = MODE_RGBA; c.output.is_external_memory = 1; c.output.u.RGBA = {out.px.data(), out.w * 4, out.px.size()};
    return WebPDecode(data, size, &c) == VP8_STATUS_OK;
  }
  uint8_t* p = stbi_load_from_memory(data, (int)size, &w, &h, &n, 4); if (!p) return false;
  out.w = w; out.h = h; out.px.assign(p, p + (size_t)w * h * 4); stbi_image_free(p); return true;
}
int http(const std::string& url, std::vector<uint8_t>& out) {
  FILE* p = popen(("curl -s -m 20 -w '%{http_code}' '" + url + "'").c_str(), "r"); if (!p) return 0;
  uint8_t b[65536]; size_t n; out.clear(); while ((n = fread(b, 1, sizeof b, p)) > 0) out.insert(out.end(), b, b + n); pclose(p);
  if (out.size() < 3) return 0; int code = atoi(std::string(out.end() - 3, out.end()).c_str()); out.resize(out.size() - 3); return code;
}
static std::string place(const std::string& n) { const char* d = getenv("SAVED"); return std::string(d ? d : "/tmp") + "/solarsys_" + n; }
std::string saved(const std::string& name) { auto b = file(place(name)); return {b.begin(), b.end()}; }
void save(const std::string& name, const std::string& text) { std::ofstream(place(name), std::ios::binary) << text; }
double now() { using namespace std::chrono; static auto t0 = steady_clock::now(); return duration<double>(steady_clock::now() - t0).count(); }
void log(const char* f, ...) { va_list a; va_start(a, f); vfprintf(stderr, f, a); va_end(a); fputc('\n', stderr); }
void buzz(int) {}
}

static GLuint color, depth, window; static int W, H;
bool openDevice(int w, int h) {
  auto getDisplay = (PFNEGLGETPLATFORMDISPLAYEXTPROC)eglGetProcAddress("eglGetPlatformDisplayEXT");
  EGLDisplay d = getDisplay ? getDisplay(EGL_PLATFORM_SURFACELESS_MESA, EGL_DEFAULT_DISPLAY, nullptr) : eglGetDisplay(EGL_DEFAULT_DISPLAY); EGLint a, b;
  if (!eglInitialize(d, &a, &b)) return false;
  eglBindAPI(EGL_OPENGL_ES_API); EGLint want[] = {EGL_RENDERABLE_TYPE, EGL_OPENGL_ES3_BIT, EGL_NONE}, n = 0; EGLConfig cfg = nullptr; eglChooseConfig(d, want, &cfg, 1, &n);
  EGLint ctx[] = {EGL_CONTEXT_CLIENT_VERSION, 3, EGL_NONE}; EGLContext c = eglCreateContext(d, n ? cfg : nullptr, EGL_NO_CONTEXT, ctx);
  return c && eglMakeCurrent(d, EGL_NO_SURFACE, EGL_NO_SURFACE, c) && (resizeDevice(w, h), true);
}
void resizeDevice(int w, int h) {
  if (window) { glDeleteFramebuffers(1, &window); glDeleteTextures(1, &color); glDeleteRenderbuffers(1, &depth); }
  W = w; H = h; glGenTextures(1, &color); glBindTexture(GL_TEXTURE_2D, color); glTexStorage2D(GL_TEXTURE_2D, 1, GL_RGBA8, w, h);
  glGenRenderbuffers(1, &depth); glGenFramebuffers(1, &window); glBindFramebuffer(GL_FRAMEBUFFER, window); glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, color, 0);
}
unsigned deviceWindow() { return window; }
void savePicture(const std::string& path) {
  std::vector<uint8_t> p((size_t)W * H * 4); glBindFramebuffer(GL_FRAMEBUFFER, window); glReadPixels(0, 0, W, H, GL_RGBA, GL_UNSIGNED_BYTE, p.data());
  for (size_t i = 3; i < p.size(); i += 4) p[i] = 255;
  stbi_flip_vertically_on_write(1); stbi_write_png(path.c_str(), W, H, 4, p.data(), W * 4);
}
