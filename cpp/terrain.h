// The shape of the ground: real surveys first, then generated hills and craters below what the survey could see.
#pragma once
#include <memory>
#include "astro.h"
#include "pool.h"

// A planet is a cube blown up into a sphere. Each of the six faces is cut into quarters, again and again.
constexpr int GRID = 32, SAMPLES = 65; // squares per side of the drawn mesh; samples per side of the height grid
extern const V3 FACES[6][3];
V3 cubeDir(int face, double s, double t);
int cubeCoords(const V3& p, double& s, double& t);
inline double tileSize(double radius, int level) { return radius * PI / 2 / std::ldexp(1., level); }

class HeightGrid { // the whole globe (wraps around) or a square patch of it
public:
  double res = 1; const HeightInfo& info;
  HeightGrid(const HeightInfo& i, double radius);
  double weight(double lat, double lon) const, sample(double lat, double lon) const;
  void roughness(std::vector<float>& v, int& w, int& h) const;
  void slopeMap(double radius, int step, int& w, int& h, std::vector<uint8_t>& out) const; // slopes east and north, height in blue
private:
  std::vector<int16_t> d;
};
struct WorldShape {
  int body = 0; double radius = 1, rough = 0, craters = 0, mapRes = 1; uint32_t seed = 0; bool sea = false, live = false;
  std::unique_ptr<HeightGrid> globe; std::vector<float> bumps; int bw = 0, bh = 0; std::vector<std::unique_ptr<HeightGrid>> patches;
};
std::shared_ptr<WorldShape> loadShape(int body, bool live); // slow: run it in the background

struct TileKey { int face, level, x, y; };
struct TileData { // everything the graphics chip and the wheels need to know about one square of ground
  V3 center; double min = 0, max = 0, bound = 0; bool partial = false;
  std::vector<float> verts;       // position and morph, 6 per corner
  std::vector<uint16_t> shade;    // half floats: slope east, slope north, height or crater glow, unused
  std::vector<float> heights;
};
std::shared_ptr<TileData> buildTile(const WorldShape& w, TileKey k);
struct Paint { int size = 0; std::vector<uint8_t> px; bool offline = false; };
Paint paintTile(const WorldShape& w, TileKey k);  // satellite picture of one square of the Earth
bool earthOnline();
uint16_t half(float v);
