// The game itself: flights, missions, the camera, time, and everything the pilot can ask for. It knows nothing about the screen layout.
#pragma once
#include <map>
#include "audio.h"
#include "autopilot.h"
#include "models.h"

struct Start { // where a flight begins
  enum Kind { AtSite, InOrbit, InAir, AtStation, AtSpot } kind = AtSite; std::string site; int body = 0; double lat = 0, lon = 0, alt = 0, away = 0, speed = 0, heading = 90, climb = 0; bool hover = false; double sun = NAN; std::string time;
  enum How { Ground, Air, Orbit, Inside } how = Ground; double depth = 1, at = NAN; int star = 0; // AtSpot: any place on any world; Inside: `depth` of the way to the centre
};
struct Mission { struct Step { std::string text, hint, target; }; std::string id, title, place, brief; int minutes; Start start; std::vector<Step> steps; std::string end; };
extern const std::vector<Mission> MISSIONS;

struct Settings {
  int quality = -1; // -1 automatic, 0 low to 3 ultra
  double sharp = 1; bool adapt = true, showFps = false; int rate = 0; double volume = .7; bool music = true, invertPitch = false, tough = false, real = false, onlineEarth = true, labels = true, constellations = false, trajectory = true, buzz = true; double fov = 62; int autoOrbit = 1; // 0 off, 1 moving, 2 fixed
  double padSize = 1; // size of the touch controls
  void load(), save() const;
};
enum class Page { Title, Missions, Free, Settings, Controls, Credits, Flight, Pause, Map, Lost, Won };
enum class View { Chase, Cockpit, Nose, Scope };
enum class Act { LevelUp, LevelDown, Cut, Hover, Light, Engine1, Engine2, Engine3, Engine4, Engine5, Engine6, Scope, Orbit, Time, Systems, PauseTime, Gear, Land, Autopilot, Hold, View, Map, Next, WarpUp, WarpDown, Help, Menu };
enum class Panel { None, Orbit, Time, Systems };
extern const std::vector<double> WARPS; extern const double FIRST, LAST; // speeds of time, and the dates the planets' paths are good for
extern const char *const MODE_NAME[MODES], *const MODE_SHORT[MODES], *const HOLD_NAME[8];

class Telescope {
public:
  static constexpr double MOST = 3e8; Target target; double power = 1, want = 1; bool tracking = true, autoFocus = true, autoPower = true; double focus = .5, sharp = .5; V3 look{0, 0, -1}, toTarget{0, 0, -1}, seen{0, 0, -1}; double far = 1, widen = 1; int body = 0;
  double blur() const { double o = std::abs(focus - sharp); return o < .006 ? 0 : std::min(.09, o * .22); } double field() const { return 2 * std::atan(std::tan(30 * DEG) / power); }
  void point(const Target& t); int blocked(const Ship& s) const; // the world in the way, or -1
  template <class F> void update(const Ship& s, double dt, double dx, double dy, double zoom, double height, F bearing, CameraState& cam);
private:
  double panX = 0, panY = 0, slide = 0; double fit(const Ship& s) const;
};

class Game {
public:
  Settings settings; Page page = Page::Title; std::unique_ptr<World> world; Sound sound; Ship ship; Autopilot pilot; std::unique_ptr<ShipModel> model; std::unique_ptr<Glow> glow; std::unique_ptr<Built> built; std::unique_ptr<Rocks> rocks;
  Commands hands; struct { double x = 0, y = 0, zoom = 0; bool drag = false; } look; // what the fingers are doing, filled in before every frame
  View view = View::Chase; int warp = 0; bool frozen = false; Telescope scope; Panel panel = Panel::None; Target target; const Mission* mission = nullptr; int step = 0; double elapsed = 0, dark = 0, sunSeen = 1; std::map<std::string, bool> done;
  struct Message { std::string text; int kind; double at; }; std::vector<Message> messages; double loading = 0, now = 0, fps = 60; std::string notice; CameraState cam; bool hud = true; int level = 1; int width = 1, height = 1;
  std::vector<V3> path; bool pathHits = false; int pathRef = -1; // the way ahead with the engines off
  std::function<void()> drawScreens; std::string chipHint; // the dashboard is drawn by the instruments

  Game(); ~Game();
  void startGraphics(), stopGraphics(); bool ready() const { return !!world; } // the window can come and go; the flight stays
  void frame(double dt); void go(Page p); void act(Act a); void say(const std::string& text, int kind = 0); void apply(); // kind: 0 plain, 1 warning, 2 good
  void begin(const Start& s, const Mission* m); void restart() { if (flying) { Start s = *flying; begin(s, mission); } } void quickGo(int body, double lat, double lon, Start::How how, double depth = 1, int star = 0); void toTitle(); void stay() { mission = nullptr; go(Page::Flight); }
  void engine(Mode m); void useScope(bool on, const Target& t = {}); void enterOrbit(int body, bool fixed, double height, Tilt tilt); void setTime(double t); void setTarget(const Target& t); void flyTo(const Target& t); void setWarp(int i); void land() { act(Act::Land); }
  std::vector<Target> nearby(); double reach(const Target& t), bearing(const Target& t, V3& out), closing() const, dockGap() const, rate() const; void below(double& lat, double& lon) const; void underSun(int body, double& lat, double& lon) const; bool started() const { return !!flying; } std::string star() const { return ship.sky.home ? STARS[ship.sky.home].name : "the Sun"; } Target hereTarget() const { return ship.ref ? bodyTarget(ship.ref) : starTarget(ship.sky.home); } bool deep() const { return !ship.ref && (ship.sky.home || ship.pos.len() > 1000 * AU); } double lightDelay() const; // seconds for a radio call to reach Earth
  int bestQuality() const; // what "automatic" means on this chip
private:
  std::optional<Start> flying; Sky sky; double dim = 0, slow = 0, blast = 0, lostAt = 0, loadStart = 0, loadClock = 0, pacedAt = 0, warned = 0, zoom = 1, pathAt = -9; int snap = 5, paced = 0; std::optional<double> placing; Mode lastLight = Mode::Cruise;
  struct { double yaw = .3, pitch = .16, dist = 46; Q frame; double idle = 0, shake = 0; } orbit; struct { double yaw = 0, pitch = 0; } head;
  double whenSun(int body, const V3& dir, double up, double t); void arriveAt(const Start& p, double t), prepare(), backdrop(), pilotOff(), pace(double dt), findMate(), hear(), follow(double dt), camera(double dt, bool live), draw(double dt, bool live, const Commands& c), lookAhead(); int topWarp(const Commands& c); bool stepDone(const std::string& id, int n); V3 toStation() const; Commands commands() const;
};
