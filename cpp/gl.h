// A thin layer over OpenGL ES 3: programs that take values by name, pictures, meshes and off-screen targets.
#pragma once
#include <GLES3/gl3.h>
#include <GLES2/gl2ext.h>
#include <memory>
#include <string>
#include <unordered_map>
#include <vector>
#include "math3.h"
#include "platform.h"

namespace gl {
struct Caps { bool reversed = false, msaaTex = false, etc = true; int maxTex = 4096; float aniso = 1; std::string chip; };
extern Caps caps; extern std::string error; extern int draws, tris; extern GLuint window; // window: what the screen is drawn into
bool init(); // call once with a current context; false when the chip cannot run the game

struct Tex {
  GLuint id = 0; GLenum target = GL_TEXTURE_2D; int w = 0, h = 0; bool ok = false;
  Tex() = default; Tex(const Tex&) = delete; ~Tex() { if (id) glDeleteTextures(1, &id); }
};
using TexP = std::shared_ptr<Tex>;
enum { Repeat = 1, RepeatX = 2, Nearest = 4, Mips = 8, Compare = 16 };
TexP texture(int w, int h, GLenum internal, GLenum format, GLenum type, const void* data, int flags = 0);
TexP volume(int n, const uint8_t* data); // a cube of gray values that repeats in every direction
TexP pixel(int r, int g, int b, int a = 255, bool srgb = false);
struct Baked { int w = 0, h = 0; GLenum internal = 0, format = 0; bool packed = false; V3 hue{1, 1, 1}; bool gray = false; std::vector<std::vector<uint8_t>> mips; }; // ready for the chip, made on any thread
Baked bake(Image&& im, bool srgb, bool gray, bool squeeze);
bool nearlyGray(const Image& im, V3& hue); // hue: its average colour, brightness taken out
void upload(Tex& t, const Baked& b, int flags);

struct Val { int n = 0; float f[48]; GLuint tex = 0; GLenum target = 0; };
class Params { // values for shaders, by name
public:
  std::unordered_map<std::string, Val> v;
  void set(const char* k, float a) { put(k, {a}); }
  void set(const char* k, double a) { put(k, {(float)a}); }
  void set(const char* k, int a) { put(k, {(float)a}); }
  void set(const char* k, const V3& a) { put(k, {(float)a.x, (float)a.y, (float)a.z}); }
  void set(const char* k, double a, double b) { put(k, {(float)a, (float)b}); }
  void set(const char* k, double a, double b, double c, double d) { put(k, {(float)a, (float)b, (float)c, (float)d}); }
  void set(const char* k, const M4& m) { Val& x = v[k]; x.n = 16; m.to(x.f); }
  void set(const char* k, const M3f& m) { Val& x = v[k]; x.n = 9; std::copy(m.m, m.m + 9, x.f); }
  void set(const char* k, const float* p, int n) { Val& x = v[k]; x.n = n; std::copy(p, p + n, x.f); }
  void set(const char* k, const TexP& t) { if (t) tex(k, t->id, t->target); }
  void tex(const char* k, GLuint id, GLenum target = GL_TEXTURE_2D) { Val& x = v[k]; x.tex = id; x.target = target; }
private:
  void put(const char* k, std::initializer_list<float> l) { Val& x = v[k]; x.n = (int)l.size(); std::copy(l.begin(), l.end(), x.f); }
};

class Prog {
public:
  GLuint id = 0;
  Prog(const std::string& vert, const std::string& frag, const std::string& defines);
  ~Prog() { if (id) glDeleteProgram(id); }
  void use(std::initializer_list<const Params*> p); // starts the program and hands it every value it asks for
  void also(const Params& p);                       // more values, program already running
private:
  struct U { std::string name; GLint loc; GLenum type; int count, unit; }; std::vector<U> u; std::unordered_map<std::string, int> at; void send(const U& u, const Val& v);
};
Prog& program(const std::string& name, const std::string& defines = "");  // assets/shaders/<name>.vert and .frag; made when first needed
void forgetPrograms();
const TexP& plainPixel(int value, bool srgb = false); // a gray dot that stands in for a picture; shared

struct Attr { const char* name; int n; GLenum type; bool norm; int offset; };
class Mesh {
public:
  GLuint vao = 0, vbo = 0, ibo = 0, inst = 0; int count = 0, instances = 0; GLenum mode = GL_TRIANGLES, index = 0; float bound = 0;
  Mesh(const void* verts, size_t bytes, int stride, std::vector<Attr> attrs, const void* idx, int count, GLenum indexType, GLenum mode = GL_TRIANGLES, bool dynamic = false);
  Mesh(const Mesh&) = delete; ~Mesh();
  void perInstance(const void* data, size_t bytes, int stride, std::vector<Attr> attrs, int n, bool dynamic = false); // n copies, each with its own values
  void draw() const;
};
using MeshP = std::shared_ptr<Mesh>;
int slot(const char* attribute); // fixed place of every vertex value the shaders use
MeshP loadMesh(const std::string& path, std::vector<V3>* points = nullptr, std::vector<V3>* normals = nullptr);
MeshP sphere(int w, int h); MeshP ring(double in, double out, int n, int m); MeshP cone(int n, int m); MeshP square(); MeshP screen(); // screen: one triangle that covers everything
MeshP points(const std::vector<float>& xyzw8, bool dynamic = false); // position and colour with brightness, 7 numbers each

struct Target { // a picture to draw into
  GLuint fb = 0, msaa = 0, msColor = 0, msDepth = 0; TexP color, color1, depth; int w = 0, h = 0, samples = 0; ~Target();
};
using TargetP = std::shared_ptr<Target>;
TargetP target(int w, int h, GLenum color, int samples = 0, bool depth = false, GLenum color1 = 0, int flags = 0);
TargetP shadowTarget(int size);
void begin(const Target* t, int w = 0, int h = 0); // null: the window
void resolve(const Target& t);                     // makes a smoothed picture readable
enum Blend { Solid, Add, Mix, Over }; // Over: like Mix, for colours that are already multiplied with their cover
void state(bool depthTest, bool depthWrite, Blend b, int cull); // cull: 0 none, 1 back, -1 front
}
