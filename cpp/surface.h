// The ground of one world on the graphics chip: a tree of tiles that get finer the closer the camera is.
#pragma once
#include <map>
#include "gl.h"
#include "ship.h"
#include "terrain.h"

struct Pools { Pool cpu, net; Pools(int threads) : cpu(threads), net(6, false) {} void drain(double s) { cpu.drain(s * .7, platform::now); net.drain(s * .3, platform::now); } };
struct Eye { // the camera, which is always at the middle of everything
  Q quat; double fov = 60, tanX = 1, tanY = 1; int w = 1, h = 1; static constexpr double NEAR = .08, FAR = 4e13;
  bool sees(const V3& p, double r) const { // a ball at p
    V3 c = quat.inv() * p; if (c.z > r) return false;
    return (std::abs(c.x) + c.z * tanX) / std::sqrt(1 + tanX * tanX) < r && (std::abs(c.y) + c.z * tanY) / std::sqrt(1 + tanY * tanY) < r;
  }
};
struct Caster { const gl::Mesh* mesh; M4 m; double r; double split; bool rock; }; // something that throws a shadow; split > 0 for ground

class Surface {
public:
  struct Node {
    TileKey k; double size; std::vector<std::unique_ptr<Node>> kids; Node* parent; int job = 0, paintJob = 0; bool net = false; std::shared_ptr<TileData> data;
    gl::MeshP mesh; gl::TexP shade, photo; gl::Params own; V3 center; int used = 0; enum { None, Asked, Ready, Missing } paint = None; double retry = 0; float painted = 0;
  };
  const int index; const Body& body; double detail = 2.6; bool paintOn = false, offline = false; V3 eye; int maxLevel;
  struct Gaze { V3 dir; double spread, base; }; std::optional<Gaze> gaze; // a telescope pointed at this ground: only what it sees gets full detail
  std::vector<std::pair<Node*, V3>> drawn; // tiles to draw and their middles from the camera

  Surface(int index, bool live, int slopeSize, Pools& pools); ~Surface();
  bool ready() const { for (auto& r : roots) if (!r->data) return false; return true; }
  void update(const V3& rel, const Q& rot, double now);
  void draw(gl::Prog& p, const Q& rot, const Eye& e);
  void casters(std::vector<Caster>& out, const Q& rot, double range, double least) const; // ground for a shadow picture, with no tile smaller than `least`
  int groundAt(const V3& p, Ground& out, bool normal = true) const; // tile level used, or -1 while nothing has loaded
  template <class F> void near(int level, double range, F f) const { std::vector<const Node*> st; for (auto& r : roots) st.push_back(r.get()); while (!st.empty()) { auto* n = st.back(); st.pop_back(); if (!n->data || (eye - n->center).len() - n->size * .75 > range) continue; if (n->k.level == level) { f(*n); continue; } for (auto& c : n->kids) st.push_back(c.get()); } }
  std::function<void(gl::TexP, double, double)> onSlopes; bool shaped() const { return !!shape; }
private:
  Pools& pools; std::shared_ptr<WorldShape> shape; std::vector<std::unique_ptr<Node>> roots; int frame = 0, count = 0, shapeJob = 0; double horizon = 0, low = 0; double soil; V3 gazeDir;
  std::unique_ptr<Node> node(TileKey k, Node* parent);
  double distance(const Node& n) const, want(const Node& n) const; double splitAt(int level) const { return level == 0 ? 1e30 : detail * tileSize(body.radius, level - 1) * 1.05; }
  void request(Node& n, double dist, double now), receive(Node& n, std::shared_ptr<TileData> d), visit(Node& n, const V3& rel, const Q& rot, double now), put(Node& n, const V3& rel, const Q& rot, double now, double dist);
  void askPaint(Node& n, double now, double p), painting(Node& n, double now, double dist), release(Node& n), prune(Node& n, int keep); Pool& pool(const Node& n) { return n.net ? pools.net : pools.cpu; }
};
