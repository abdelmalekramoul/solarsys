// The ship "Petrel": engines, air, landing gear, light drive, and the machinery inside.
#pragma once
#include <functional>
#include <optional>
#include "astro.h"

enum class Mode { Hover, Main, Cruise, Fast, Super, Star }; constexpr int MODES = 6; // in the order of the buttons
enum class Hold { Steady, Level, Prograde, Retrograde, Target, Out, In, Free };
inline bool isLight(Mode m) { return m >= Mode::Cruise; }
extern const std::vector<double> LEVELS[MODES]; // speed limits for each level (acceleration for the main engines)
constexpr double BOOST = 1.5, SHIP_REST = 3.03; // height of the ship's centre when it stands on its wheels

// What the pilot (or the autopilot) asks for this moment, -1 to 1. Nose up, turn right, roll right, up, right are positive.
struct Commands { double pitch = 0, yaw = 0, roll = 0, lift = 0, side = 0, throttle = 0; bool boost = false, brake = false; };

struct Ground { double h = 0, size = 0; V3 normal{0, 1, 0}; };
using GroundFn = std::function<bool(int body, const V3& p, Ground& out)>; // false while the ground is still loading

struct Glide { bool up = false; std::optional<V3> spot; }; // the landing computer: straight up, or down to `spot` (a direction in axes that turn with the world), or straight down
struct Keep { bool fixed, natural; double radius; V3 place, axis; double rate; }; // a circle the computer holds the ship on
struct DayOrbit { double radius; bool natural; };
DayOrbit dayOrbit(int i);

struct Around { // what surrounds the ship
  double inside = 1; std::optional<Depth> depth; double alt = 1e12, agl = 1e12; V3 up{0, 1, 0}, surfaceVel, wind;
  double vSurf = 0, climb = 0, density = 0, pressure = 0, kelvin = 0, mach = 0, sound = 340, g = 0, attack = 0; bool stalled = false;
};

struct Event { enum Type { Touchdown, Scrape, Crash, ModeChange, Heat, Liftoff, Enter, Adrift, Empty, Hot, Refuelled, NewStar, Edge } type; double value; };

// The machinery. Everything is worked out all the time; it only limits the ship when `real` is on.
struct Systems {
  static constexpr double DRY = 38000, TANK = 24000, EXHAUST = 300e3; // kg, kg, m/s
  bool real = false;
  double fuel = TANK, load = 0;       // reaction mass left, and how hard the reactor works
  double coolant = 420;               // K; the radiators throw heat away as the fourth power of this
  double part[4] = {280, 280, 280, 280}; // nose, belly, wings, tail: skin temperatures in K
  double dose = 0, rate = 0;          // radiation: mSv in total, and per hour
  double clock = 0;                   // how far the ship's clock has fallen behind the Earth's, seconds
  double refuel = 0;                  // kg per second coming in
  double mass() const { return DRY + fuel; }
  double left() const { return EXHAUST * std::log(mass() / DRY); } // change of speed still in the tank
  bool hot() const { return coolant > 1120; }
};

class Ship {
public:
  int ref = 0;            // the world that motion is measured against
  V3 pos, vel;            // from the centre of `ref`, in axes that do not turn
  Q quat; V3 omega;       // omega: spin in the ship's own axes, rad/s
  double t = 0;
  Mode mode = Mode::Main; int level[MODES] = {3, 4, 8, 3, 3, 5};
  Hold hold = Hold::Steady; double throttle = 0;
  bool gearDown = true; double gear = 1; bool landed = false;
  double hull = 100, skin = 280, heat = 0, gForce = 1, dynamic = 0; // skin in K, heat in W/m2
  std::string crashed; double cruiseSpeed = 0; int limitedBy = -1; // the world that slows the light drive down, or EDGE
  static constexpr int EDGE = -2; bool atEdge = false;
  struct { double main = 0, lift = 0; V3 rcs; bool boost = false; double contact = 0; } fx;
  Around around; bool groundKnown = false;
  std::optional<V3> targetDir; struct Mate { V3 pos, vel; }; std::optional<Mate> mate; std::optional<Keep> keep; std::optional<Glide> glide; bool guided = false; // guided: the autopilot is flying, which is quicker than hands and may come closer to a world
  Q carried; V3 ride; bool invincible = true; std::vector<Event> events; Sky sky; Systems sys;
  double react() const { return guided ? .35 : mode == Mode::Star ? 1.4 : 2.6; } // seconds the light drive keeps between the ship and any world ahead

  explicit Ship(GroundFn g) : ground(std::move(g)) {}
  const Body& body() const { return BODIES[ref]; }
  double limit() const { return LEVELS[(int)mode][level[(int)mode] - 1] * (!guided ? 1 : mode == Mode::Super ? 20 : mode == Mode::Star ? 5 : 1); }
  int& lv() { return level[(int)mode]; }
  bool light() const { return isLight(mode); }
  V3 forward() const { return quat * V3{0, 0, -1}; }
  V3 upAxis() const { return quat * V3{0, 1, 0}; }
  void setLevel(int n) { lv() = clampv(n, 1, (int)LEVELS[(int)mode].size()); }
  void teleport(int ref, const V3& pos, const V3& vel, const Q& quat, double t);
  V3 airVelocity() const { return cross(sky.omega[ref], pos); } // speed of the turning ground at the ship
  V3 toBody(const V3& p) const { return sky.rot[ref].inv() * p; }
  void measure();
  std::string canCruise() const; double orbitFloor(int i) const, cruiseFloor(int i) const; // lowest height for an orbit, and for the light drive
  double hottest(double heat) const { return around.density > 0 ? std::cbrt(heat / (1.74e-4 * std::sqrt(around.density / .9))) : INF; } // speed at which the air heats the hull this much, W/m2
  static double slowTo(double d, double a, double b) { return std::sqrt(b * b + 2 * a * std::max(0., d)) - b; } // fastest speed that still stops within d metres when braking with a; b makes the end soft
  std::string setMode(Mode m); // why the change was refused, or nothing
  void step(double dt, Commands cmd);
  void setTime(double t); void goHome(int star) { if (star != sky.home) sky.move(star); } // changes the star in the middle without moving anything else
  double sunAway() const { return (pos + sky.pos[ref]).len() / std::sqrt(STARS[sky.home].L); } // distance at which the Sun would look as bright as this star does
  void startKeep(bool fixed, std::optional<V3> axis = {});
  bool quiet(const Commands& c) const;
  void aim(const V3& dir, V3& out, const V3* up = nullptr) const;
  std::optional<V3> holdDirection() const;
  void park(); void crash(const std::string& why);
  // The path ahead if you switched everything off now, from the centre of `ref`. Ends where it meets the ground.
  std::vector<V3> predict(double seconds, int steps, bool& hits) const;

private:
  GroundFn ground; Ground g; V3 parkPos; Q parkQuat; double still = 0;
  void leaveCruise(); void circle(double dt); void changeRef(); void changeStar(); void turn(double dt, const Commands& c); void swing(double dt, const Commands& c); V3 guide(const V3& rel, V3& brake) const; void level3(V3& out) const;
  void push(double dt, const Commands& c, bool full, double t); void touch(double dt, V3& felt, const V3& rel, const Commands& c);
  void parked(double dt, const Commands& c); void coast(double dt); void cruise(double dt, const Commands& c);
  void warm(double dt); void machinery(double dt, const Commands& c); void damage(double n, bool scrape);
};
