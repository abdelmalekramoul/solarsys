// The deep sky for the telescope: the famous things of our galaxy, and every one of its stars.
#pragma once
#include <atomic>
#include <memory>
#include <string>
#include <thread>
#include <unordered_map>
#include <vector>
#include "astro.h"

struct Sight { // something far away that a telescope can look at
  std::string id, name, group, note, shape; // shape: "star" is a ball of fire, "hole" the black hole, "ball", "group" and "disc" are swarms of stars, "sky" has nothing of its own; the others are nebulae
  V3 at; double radius = 0; std::vector<double> look; // place in light-years from the Sun, radius in metres (half the size of a nebula or a cluster)
  double T = 0, L = 0; bool real = true; int star = -1; // stars only: temperature, light in Suns, whether it is in the catalogues; star: number in STARS, when the ship can fly there
};
using SightP = std::shared_ptr<const Sight>;
std::vector<SightP>& sights(); // the famous things
SightP sightById(const std::string& id), sightOfStar(int k);
struct Known { double T, L, radius; }; Known starFrom(double mag, double ly, double tau, double T, bool keep); // what can be told from how bright a star looks, how far it is and what dust takes away
std::string coordinates(const V3& at); // where a star stands in the sky, the way astronomers write it: hours, minutes and degrees
double levelFor(double wide), limitOf(double level), lightAt(double level); // level of detail for a view that is `wide` radians across, the faintest magnitude there, and how much light the telescope gathers
extern const V3 POLE; constexpr double TILT = 127.8 * DEG; // north of the Earth, and the direction in which the Andromeda Galaxy is longest, from the west to the north

struct Bunch { // a few stars together: place in light-years from the Sun, magnitude, dust in front, temperature; then colour, light, and light in infrared
  std::string key; int n = 0; std::vector<V3> at; std::vector<float> mag, tau, T, rgb, lum, heat; Bunch(std::string key, int n) : key(std::move(key)), n(n), at(n), mag(n), tau(n), T(n), rgb(n * 3), lum(n), heat(n) {}
};
using BunchP = std::shared_ptr<Bunch>;
struct Lens { V3 right{1, 0, 0}, up{0, 1, 0}, look{0, 0, -1}; double tanX = 1, tanY = 1; V3 ship; }; // how the sky is seen: the directions of the picture, half its size at a distance of one, and the ship in light-years from the Sun

// The game keeps 725,800 stars of the galaxy in memory. The others are worked out for the small piece of sky in view, level by level:
// each level has four times as many stars, and fainter ones. The dice of a cell never change, so a star is always found again in the
// same place. Where they stand follows the stars of the galaxy file: a new star takes its distance and its dust from one of the stars around it.
class DeepSky {
public:
  struct Shown { BunchP from; double show; }; struct Seen { BunchP from; int i = -1; }; std::vector<Shown> bunches; BunchP near; // what is in view now; the stars that the ship can reach, with their magnitudes from 32.6 light-years
  DeepSky(); ~DeepSky();
  void start(std::vector<uint8_t> file, size_t head, BunchP catalogue, std::vector<std::pair<std::string, V3>> names); // sorts everything in the background
  bool ready(bool wait = false);
  void collect(const V3& look, double half, const V3& ship, bool clear, double budget); // half: half the width of the view, radians; clear: infrared; budget: seconds for new cells
  SightP sightOf(const Seen& s), random();
private:
  struct Star8 { int16_t x, y; uint8_t far, heat, dust, light; }; std::vector<uint8_t> raw; const Star8* s = nullptr; int count = 0; std::vector<uint32_t> order, first; double mean = 1; BunchP real, famous; std::vector<std::pair<std::string, V3>> titles; std::unordered_map<int, std::string> names; std::vector<SightP> ends;
  std::unordered_map<uint64_t, BunchP> cells; std::unordered_map<uint32_t, BunchP> kept; std::unordered_map<const Sight*, BunchP> swarms; std::thread worker; std::atomic<bool> done{false}; bool merged = false; Dice luck{1};
  V3 place(uint32_t i) const; double reach(uint32_t i) const { return 32 * std::exp2(17 * s[i].far / 255.); } double heat(uint32_t i) const { return 2500 * std::pow(10, s[i].heat / 255.); } double dust(uint32_t i) const { return s[i].dust / 255. * 6; } double magOf(uint32_t i) const { return 10.6 - 2.5 * (s[i].light / 255. * 12 - 6) * .30103; }
  void sort(), match(), edges(); BunchP file(const uint32_t* list, int n) const, cell(int f, int l, int x, int y, bool clear, bool busy), swarm(const SightP& s), fileCell(uint32_t k), stars();
};
