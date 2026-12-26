// Things far away: stars, the Sun with its storms, planets without ground, and the glowing dark inside them.
#pragma once
#include "deep.h"
#include "surface.h"

class Stars { // every star is a point with a real place in space, so the sky changes when the ship travels
public:
  struct Named { std::string name; V3 at; }; std::vector<Named> names; struct Figure { std::string name; V3 dir; }; std::vector<Figure> constellations; bool lines = false; DeepSky deep;
  struct Scope { Lens lens; double show = 0, clear = 0; }; // the telescope: its exact view, how much the deep sky has replaced the points of the wide view, and infrared
  explicit Stars(double share); // share: how much of the galaxy's 720,000 stars to draw; the rest of the light is spread over them
  void dot(int i, const V3& dir, const V3& color, double flux); // a world too far away to show a disc
  void draw(const gl::Params& view, const Sky& sky, const V3& eye, const Q& cam, const Eye& e, const V3& beta, const Scope* scope); // eye: from the star in the middle, metres
  DeepSky::Seen pick(double x, double y, double aspect, double reach) const; // the star nearest to a place on the picture (-1 to 1 each way), within `reach` half heights
  size_t count() const { return which.size(); } // stars in the telescope now
private:
  static constexpr int SIDE = 4, PARTS = 6 * SIDE * SIDE; int start[PARTS + 1] = {}; V3 middle[PARTS]; double wide[PARTS] = {}, share; // the galaxy is cut into parts of the sky
  gl::MeshP field, dots, figures, galaxy, close; std::vector<float> d, spots; std::vector<std::pair<uint16_t, int>> which; void project(const Scope& s, int home); // spots: the stars in the telescope: place, light and colour; which: where each came from
};

class Sun {
public:
  Sun(double strands); void update(const V3& rel, double radius, const Q& rot, double time, double storm, const Eye& e, bool filter, const V3& tint, double kelvin);
  void disc(const gl::Params& view, const gl::Params& depth), glow(const gl::Params& view, const gl::Params& depth); static constexpr double DISC = 260;
private:
  gl::Params u; gl::MeshP ball, quad, far, near, flash; double close = 0; bool on = false, low = false; std::vector<V3> spots; V3 at{9, 9, 9}; int slots = 0; M4 mDisc, mCorona, mHalo;
  void hand(const V3& p); // gives the small storms to the places nearest to the camera
};

class Giants { // cloud tops of the gas planets, and Saturn's rings
public:
  static constexpr double RING_IN = 74500e3, RING_OUT = 140220e3; gl::TexP ring;
  Giants(); void draw(int i, const V3& rel, const Q& rot, double time, const V3& sun, double energy, double sunAng, const float* blockers, const gl::TexP& map, const gl::Params& view);
  void rings(const V3& rel, const Q& rot, const V3& sun, double energy, const gl::Params& view);
private:
  gl::MeshP ball, sheet;
};

class Inside { // the view from inside the Sun or a gas planet: nested shells of glowing or murky fluid
public:
  V3 light; Inside(); void update(int body, const V3& from, double x, const Q& rot, const V3& day, double now, double storm, double dt); void draw(const gl::Params& view);
private:
  gl::Params u; gl::MeshP ball; V3 last;
};
