// The navigation computer. It flies with the same controls you have: the level, the throttle and the stick.
#pragma once
#include "deep.h"
#include "ship.h"

struct Target { // something the navigation computer can point at
  enum Type { None, World, Place, Circle, Station, Sky } type = None;
  int body = 0, star = 0; std::string name; Site site; // star: which one, when body is 0. site: for Place
  double radius = 0, lat = 0, lon = 0; std::optional<V3> axis; SightP sight; // Circle: around `axis`, or fixed above one place when there is no axis. sight: for Sky, something too far away for the ship
  explicit operator bool() const { return type != None; }
};
Target bodyTarget(int body), starTarget(int star);
Target siteTarget(const Site& s), skyTarget(const SightP& s);
Target stationTarget();
Target fixedOrbit(int body, double lat, double lon);             // above one place all day long
enum class Tilt { Here, Equator, Poles };
Target movingOrbit(const Ship& s, int body, double height, Tilt tilt);

class Autopilot {
public:
  enum Phase { Off, Climb, Turn, Travel, Descend, Land } phase = Off;
  Target goal; std::string message; bool keepOrbit = true;
  explicit Autopilot(Ship& s) : s(s) {}
  bool on() const { return phase != Off; }
  const char* phaseText() const { static const char* T[] = {"", "Climbing", "Turning", "Travelling", "Coming down", "Landing"}; return T[phase]; }
  void stop(const std::string& why = "");
  static bool same(const Ship& s, const Target& t, int i) { return t.type != Target::Sky && i == t.body && (i || t.star == s.sky.home); } // is body i what the target belongs to?
  static double radius(const Target& t) { return t.type == Target::Sky ? t.sight->radius : t.body ? BODIES[t.body].radius : SUN_RADIUS * STARS[t.star].R; }
  static double locate(const Ship& s, const Target& t, V3& out); // direction (not unit) and distance from the ship
  std::string goTo(const Target& t); std::string landHere();
  void update(Commands& cmd);
private:
  Ship& s; bool here = false; Mode drive = Mode::Super;
  static V3 gate(const Ship& s, const Target& t);
  double point(const V3& dir, Commands& c, const V3* up = nullptr), course(const Target& t, V3& out), flatTo(const Target& t); std::string begin(Phase p) { phase = p; s.guided = true; return ""; }
  void arrive() { s.setMode(Mode::Main); if (keepOrbit) s.startKeep(false); }
  void landing(Commands& cmd);
};
