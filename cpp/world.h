// Everything outside the ship: worlds, ground, air, sky, light, and the steps that turn them into a picture.
#pragma once
#include "nebula.h"
#include "sky.h"

struct Quality { double scale; int samples; double detail; int shadow, steps, maps; double storms; int airDiv, soft; bool fine; int ground; double stars; }; // ground: threads that build it
Quality quality(int level); // 0 low, 1 medium, 2 high, 3 ultra
struct CameraState { int ref = 0; V3 pos; Q quat; double fov = 60; };
struct Thing { const gl::Mesh* mesh; M4 m; const gl::Params* look; const char* defines; bool both, visible, shadow; double r; }; // a built object to draw this frame

class World {
public:
  static constexpr double SUN_POWER = 3.3;
  struct Visual {
    V3 rel, sun{1, 0, 0}; double px = 0, dist = 1e30, energy = 1; bool asked = false, loaded = false, gray = false; gl::TexP map, slopes, deckMap; double lo = 0, hi = 1; V3 tint{1, 1, 1}, deckTint{1, 1, 1}; std::unique_ptr<Surface> surface;
    struct Patch { std::string id; gl::TexP tex; const HeightInfo* info; }; std::vector<Patch> patches;
  };
  struct Gaze { int body; V3 dir; double spread; bool filter = false; Stars::Scope sky; bool only = false; struct Ball { V3 rel; double T, turn, share, dark; }; std::optional<Ball> ball; static constexpr double BALL = 1e7; }; // what the telescope needs: only: nothing but the sky; ball: another star, seen from beside it, drawn with the radius BALL because the numbers of a graphics chip are too coarse for a real giant
  struct Home { int body; V3 rel; };
  Quality q; Pools pools; Stars stars; Visual visuals[N_BODIES]; std::vector<Thing> things; Eye eye;
  gl::Params view, air, shadow, solid, final; // values shared by many shaders
  double sharp = 1, autoScale = 1, energyHere = SUN_POWER, sunFar = 1, storm = 100, time = 0; bool onlineEarth = true, blind = false; int insideOf = -1, airBody = -1; std::optional<Gaze> gaze; std::optional<Home> home;
  V3 sunHere{1, 1, 1}, sunTint{1, 1, 1}, sunDir{1, 0, 0}, beta, groundTint; Inside deep; int W = 0, H = 0, shadowTris[3] = {}, shadowDraws[3] = {};

  explicit World(int level); ~World();
  void resize(int w, int h, bool fine = false); void prepare(int i); Surface* surface(int i) { return visuals[i].surface.get(); }
  void place(const Sky& sky, const CameraState& c); double sunSeen(const V3& p) const;
  void render(const Sky& sky, double dt, double now, bool snap, const V3& shipRel, const std::function<void()>& overlay, const std::function<void(const Eye&)>& extra);
  void show(double sharpness); // puts the finished picture on the screen
  gl::Tex& depth() { return *scene->depth; } const gl::Target& litTarget() const { return *lit; }
private:
  Sun sun; Nebulae nebulae; Giants giants; gl::TexP soil, clouds, night; gl::MeshP globe; gl::TargetP transmit, multi, skyLight, scene, airOut, lit, ldr, meter, expose[2], cascade[3]; std::vector<gl::TargetP> downs, ups; int flip = 0, tabled = -1, scaledW = 0, scaledH = 0, made = -1, shadowFrame = 0; double depthIn = 1;
  gl::Params post; V3 lastAnchor[3]; M4 base[3]; bool shadowOn = false;
  void load(gl::TexP& t, const std::string& path, bool srgb, bool gray, int maxW, int flags, std::function<void(const gl::Baked&)> then = {}, bool color = false); void open(int i, const Sky& sky); std::string defines(int i, bool tile) const; double rim(int i, const Sky& sky) const; V3 dayAt(int i, const V3& from) const; double moonShade(int i, const V3& p) const;
  void blockers(int i, float* out) const, useAir(int body), light(int i, gl::Params& s, const Sky& sky) const, choosePatches(int i, gl::Params& s) const, lightThings(const V3& at), shadows(bool on, const V3& sun, const V3& anchor, const Q& rot, const V3& focus, bool shipOnly, const std::vector<Caster>* ground), pass(const char* name, const gl::Target* t, const gl::Params& p, const std::string& defines = "");
  void finish(double dt, bool snap, const std::function<void()>& overlay);
};
V3 airSunlight(int body, double h, double mu, double sunSize); // sunlight left after its way through the air
