// Draws flat things over the picture: text, boxes, lines and pictures. Everything of one frame goes to the chip in a few calls.
#pragma once
#include <map>
#include <string_view>
#include "gl.h"

struct Color { uint8_t r = 255, g = 255, b = 255, a = 255; Color fade(double k) const { return {r, g, b, uint8_t(clamp(a * k, 0, 255))}; } };
constexpr Color ink(uint32_t hex, double a = 1) { return {uint8_t(hex >> 16), uint8_t(hex >> 8), uint8_t(hex), uint8_t(a * 255 + .5)}; }
struct Rect { double x = 0, y = 0, w = 0, h = 0; bool has(double px, double py) const { return px >= x && py >= y && px < x + w && py < y + h; } double r() const { return x + w; } double b() const { return y + h; } double cx() const { return x + w / 2; } double cy() const { return y + h / 2; } Rect in(double d) const { return {x + d, y + d, w - 2 * d, h - 2 * d}; } };
enum Font { Plain, Bold, Mono };
enum Align { Left, Center, Right };

class Canvas {
public:
  double scale = 1; bool shade = false; // shade: a dark edge behind text and marks, to stay readable over the view
  Canvas(); ~Canvas(); void start(), stop();
  void begin(const gl::Target* to, int w, int h, double scale); void end(); // sizes in pixels; everything else in points
  void box(const Rect& r, Color c, double round = 0, double stroke = 0); void disc(double x, double y, double r, Color c, double stroke = 0); void line(double x0, double y0, double x1, double y1, double w, Color c); void tri(double x0, double y0, double x1, double y1, double x2, double y2, Color c); void blend(const Rect& r, Color left, Color right); void hole(double x, double y, double r, Color c); // hole: covers everything but a circle
  void image(const Rect& r, const gl::TexP& t, double u0, double v0, double u1, double v1, Color c = {});
  double text(std::string_view s, double x, double y, double size, Color c, Align a = Left, Font f = Plain); // y: the line the letters stand on. Gives back the width
  double width(std::string_view s, double size, Font f = Plain); double para(std::string_view s, double x, double y, double w, double size, Color c, Font f = Plain, bool dry = false); // wraps words; y: top. Gives back the height
  void clip(const Rect& r); void unclip();
private:
  struct Vert { float x, y, kind, u, v; Color c; float s[4]; }; struct Batch { int first, count; GLuint tex; bool cut; int box[4]; }; std::vector<Vert> v; std::vector<Batch> list; int W = 1, H = 1; const gl::Target* to = nullptr; bool cut = false; int box4[4] = {};
  struct Glyph { short x, y, w, h; float ox, oy, step; }; std::unordered_map<uint64_t, Glyph> glyphs; struct Face; std::unique_ptr<Face> faces[3]; gl::TexP atlas; int penX = 1, penY = 1, row = 0; bool full = false; GLuint vao = 0, vbo = 0;
  const Glyph& glyph(uint32_t cp, int px, Font f); void quad(const float (*p)[2], const float (*uv)[2], float kind, Color c, const float* s, GLuint tex = 0); void join(GLuint tex, int n);
};
uint32_t nextLetter(std::string_view s, size_t& i); // reads one UTF-8 letter
