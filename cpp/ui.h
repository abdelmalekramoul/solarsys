// Everything flat on the screen: the instruments, the touch controls, the map and the menus.
#pragma once
#include "canvas.h"
#include "game.h"

class Ui {
public:
  enum Phase { Down, Move, Up, Cancel }; struct Insets { double l = 0, t = 0, r = 0, b = 0; } insets; // insets: pixels of the screen lost to a camera hole
  bool restart = false, leave = false; Commands device; // restart: the graphics must be built again; leave: close the game; device: a game controller or keyboard
  double lastTouch = 0; bool touched = false;
  explicit Ui(Game& g); void start(), stop(); void touch(int id, Phase p, double x, double y); void back(); void input(); void draw(int w, int h, double density);
private:
  Game& g; Canvas c; double W = 800, H = 372, scale = 1, L = 0, R = 0, T = 0, B = 0, now = 0;
  // fingers and what they hold
  struct Finger { uint32_t owner = 0; double x0, y0, x, y, lx, ly; bool moved = false; }; std::map<int, Finger> fingers; struct Spot { uint32_t id; Rect r; uint32_t scroller; }; std::vector<Spot> spots, last; std::vector<uint32_t> clicks; std::vector<std::pair<uint32_t, std::pair<double, double>>> clickAt; struct Raw { int id; Phase p; double x, y; }; std::vector<Raw> queue; uint32_t scope = 0, scroller = 0; double pinch = 0;
  struct Scroll { double at = 0, speed = 0, most = 0; }; std::unordered_map<uint32_t, Scroll> scrolls; double contentStart = 0; Rect area; uint32_t areaId = 0;
  uint32_t id(std::string_view name, int n = 0) const; void spot(uint32_t id, const Rect& r); bool clicked(uint32_t id) const; const Finger* held(uint32_t id) const;
  bool button(std::string_view label, const Rect& r, int style = 0, bool on = false, double size = 13, int n = 0); bool hold(std::string_view label, const Rect& r, bool strong = false); bool slider(std::string_view name, const Rect& r, double& v, double lo, double hi); bool row(std::string_view label, std::string_view sub, const Rect& r, bool on, int n, uint32_t dot = 0, bool mark = false); bool check(std::string_view label, std::string_view note, double x, double& y, double w, bool& v); bool chips(std::string_view name, const std::vector<std::string>& names, double x, double& y, double w, int& v); void heading(std::string_view s, double x, double& y);
  void beginScroll(std::string_view name, const Rect& r), endScroll(double contentHeight); double offset() const;
  void events(); void panelBox(const Rect& r); double sheet(std::string_view title); void letGo();
  // pages
  int missionAt = -1, freeAt = 0, freeLight = 1; double fade = 0; Page shown = Page::Title; void title(), missions(), freeFlight(), settings(), controls(), credits(), pause(), ending(std::string_view head, const std::string& text), hud(), symbols(bool on), wayAhead(), clock(double cx, double y), timePanel(), orbitPanel(), systemsPanel(), scopeView(), screens(), sticks(), says();
  Commands hands; int stepOf = 0; bool stepped = false; double stepAt = 0; double stickX = 0, stickY = 0; bool orbitFixed = false, orbitThere = false; double orbitK = -1; int orbitTilt = 0; bool pickOpen = false; int pickGroup = 0; double zoomed = 0; double lastScreens = -1; int qualityWas = -2; bool onlineWas = true;
  // map
  int mapCenter = 0; Target pick; bool flatMap = false, hasSpot = false; double spotLat = 0, spotLon = 0, mapLon = 0, mapLat = 0, mapZoom = 1; bool nearMap = false; double starTurn = .5, starTip = .5, starZoom = 1; int how = 0, pictureOf = -1, pictureJob = 0; gl::TexP picture; void map(), chart(const Rect& r), starChart(const Rect& r), flat(const Rect& r); void takePick(const Target& t); struct Placed { double x, y, r; int i; }; std::vector<Placed> placed;
};
