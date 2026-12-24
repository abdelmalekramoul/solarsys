// Things far away: stars, the Sun with its storms, planets without ground, and the glowing dark inside them.
#pragma once
#include "surface.h"

class Stars {
public:
  struct Named { std::string name; V3 dir; }; std::vector<Named> names, constellations; bool lines = false;
  Stars(); void dot(int i, const V3& dir, const V3& color, double flux); // a world too far away to show a disc
  void draw(const gl::Params& view, const Q& cam, const Eye& e, const V3& beta, bool onlyWorlds, gl::TexP milky);
private:
  gl::MeshP field, dots, figures; float d[N_BODIES * 7] = {};
};

class Sun {
public:
  Sun(double strands); void update(const V3& rel, const Q& rot, double time, double storm, const Eye& e, bool filter);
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

class Deep { // the view from inside the Sun or a gas planet: nested shells of glowing or murky fluid
public:
  V3 light; Deep(); void update(int body, const V3& from, double x, const Q& rot, const V3& day, double now, double storm, double dt); void draw(const gl::Params& view);
private:
  gl::Params u; gl::MeshP ball; V3 last;
};
