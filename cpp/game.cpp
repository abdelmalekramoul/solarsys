#include "game.h"
#include <ctime>
#include <sstream>
#include <strings.h>

const std::vector<double> WARPS = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 150, 200, 300, 500, 1000, 2000, 5000, 10000, 100000, 1000000}; static const int FLIGHT = 22; // up to this one the whole flight can run faster, engines and autopilot too
 const double FIRST = secondsFromDate(1900, 1, 1), LAST = secondsFromDate(2100, 1, 1);
const char *const MODE_NAME[MODES] = {"Hover", "Main engines", "Light drive", "Faster light drive", "Super light drive", "Star drive"}, *const MODE_SHORT[MODES] = {"Hover", "Main", "Light", "Faster", "Super", "Star"};
const char *const HOLD_NAME[8] = {"Steady", "Level with the horizon", "Along your path", "Against your path", "At the target", "Away from the world", "At the world", "Free spin"};
static double clockNow() { return secondsFromUnix((double)std::time(nullptr)); }
static double parseTime(const std::string& s) { int y, m, d, h, i, c; return std::sscanf(s.c_str(), "%d-%d-%dT%d:%d:%d", &y, &m, &d, &h, &i, &c) == 6 ? secondsFromDate(y, m, d, h, i, c) : clockNow(); }
static std::string lower(std::string s) { for (char& c : s) c = (char)std::tolower(c); return s; }

// ---- settings ------------------------------------------------------------------------------------------------------

template <class S, class F> static void each(S& s, F f) {
  f("quality", s.quality); f("sharp", s.sharp); f("adapt", s.adapt); f("showFps", s.showFps); f("rate", s.rate); f("volume", s.volume); f("music", s.music); f("invertPitch", s.invertPitch); f("tough", s.tough); f("real", s.real); f("onlineEarth", s.onlineEarth); f("labels", s.labels); f("constellations", s.constellations); f("trajectory", s.trajectory); f("buzz", s.buzz); f("fov", s.fov); f("autoOrbit", s.autoOrbit); f("padSize", s.padSize);
}
void Settings::load() {
  std::map<std::string, double> v; std::istringstream in(platform::saved("settings.txt")); std::string k; double x; while (in >> k >> x) v[k] = x;
  each(*this, [&](const char* n, auto& f) { if (auto i = v.find(n); i != v.end()) f = (std::decay_t<decltype(f)>)i->second; }); quality = clampv(quality, -1, 3); sharp = clamp(sharp, .5, 2); fov = clamp(fov, 40, 85); padSize = clamp(padSize, .7, 1.4); volume = clamp(volume, 0, 1); autoOrbit = clampv(autoOrbit, 0, 2);
}
void Settings::save() const { std::ostringstream o; each(*this, [&](const char* n, const auto& f) { o << n << ' ' << (double)f << '\n'; }); platform::save("settings.txt", o.str()); }

// ---- starting up ---------------------------------------------------------------------------------------------------------

Game::Game() : ship([this](int body, const V3& p, Ground& out) { Surface* s = world ? world->surface(body) : nullptr; if (!s || !s->ready() || s->groundAt(p, out) < 0) return false; if (built) built->pad(body, p, out); return true; }), pilot(ship) {
  settings.load(); std::istringstream in(platform::saved("missions.txt")); std::string id; while (in >> id) done[id] = true; backdrop();
}
Game::~Game() { stopGraphics(); }
int Game::bestQuality() const { // the newest chips can do more
  std::string c = lower(gl::caps.chip); auto has = [&](const char* s) { return c.find(s) != std::string::npos; }; auto after = [&](const char* s) { size_t i = c.find(s); return i == std::string::npos ? 0 : std::atoi(c.c_str() + i + std::strlen(s)); };
  if (int n = after("adreno (tm) ")) return n >= 740 ? 2 : n >= 610 ? 1 : 0;
  if (int n = after("mali-g")) return n >= 615 && n < 1000 ? 2 : n >= 57 ? 1 : 0;
  return has("immortalis") || has("xclipse") ? 2 : has("llvmpipe") || has("swiftshader") ? 0 : 1;
}
void Game::startGraphics() {
  gl::forgetPrograms(); level = settings.quality < 0 ? bestQuality() : settings.quality; world = std::make_unique<World>(level); world->onlineEarth = settings.onlineEarth; model = std::make_unique<ShipModel>(world->q.maps); glow = std::make_unique<Glow>(); built = std::make_unique<Built>(); rocks = std::make_unique<Rocks>(); snap = 6; dim = 0; apply();
  if (flying && !ship.landed && page != Page::Title) loading = std::min(loading, 1.);
}
void Game::stopGraphics() { rocks.reset(); built.reset(); glow.reset(); model.reset(); world.reset(); gl::forgetPrograms(); }
void Game::apply() { settings.save(); sound.volume = settings.volume; sound.music = settings.music; ship.invincible = !settings.tough; ship.sys.real = settings.real; if (world) { world->sharp = settings.sharp; world->stars.lines = settings.constellations; } }
void Game::go(Page p) { page = p; if (p == Page::Title && !mission && flying) flying.reset(); }
void Game::say(const std::string& text, int kind) { if (!messages.empty() && messages.back().text == text && now - messages.back().at < 3) return; if (messages.size() > 2) messages.erase(messages.begin()); messages.push_back({text, kind, now}); }

// ---- beginning a flight ----------------------------------------------------------------------------------------------------

double Game::whenSun(int i, const V3& dir, double up, double t) { // the next moment when the Sun stands `up` degrees above a place, in its morning
  double spin = std::abs(360 / BODIES[i].spin[3]) * DAY, day = std::min(std::isfinite(spin) && spin > 0 ? spin : 2.6e6, 3e7), best = t, gap = 1e9; auto high = [&](double x) { sky.update(x); return std::asin(clamp(-dot(sky.rot[i] * dir, sky.pos[i].unit()), -1, 1)) / DEG; };
  for (int k = 0; k <= 200; k++) { double x = t + k / 200. * day * 1.06, h = high(x); bool rising = high(x + day / 2000) > h; double d = std::abs(h - up) + (rising ? 0 : 4); if (d < gap) { gap = d; best = x; } } return best;
}
static Target parseTarget(const std::string& s) { return s == "station" ? stationTarget() : s.rfind("site:", 0) == 0 ? siteTarget(siteById(s.substr(5))) : s.rfind("body:", 0) == 0 ? bodyTarget(bodyIndex(s.substr(5))) : Target{}; }
void Game::begin(const Start& start, const Mission* m) {
  Start p = start; flying = p; mission = m; step = 0; elapsed = dark = 0; messages.clear(); warp = 0; frozen = false; panel = Panel::None; blast = lostAt = 0; pilot.stop(); target = m ? parseTarget(m->steps[0].target) : Target{};
  Ship& s = ship; s.goHome(p.star); double t = !p.time.empty() ? parseTime(p.time) : std::isfinite(p.at) ? p.at : clockNow(); s.mate.reset(); bool ground = p.kind == Start::AtSite || (p.kind == Start::AtSpot && p.how == Start::Ground); s.gearDown = ground; s.sys.fuel = Systems::TANK; s.sys.dose = s.sys.clock = 0; s.sys.coolant = 420;
  if (p.kind == Start::AtStation) { // begin on the sunny side of the orbit
    V3 q, v; for (int i = 0; i < 90; i++) { stationAt(t, q, v); sky.update(t); V3 sun = -sky.pos[EARTH].unit(); if (dot(q.unit(), sun) > .45 && dot(v, sun) > 0) break; t += 62; }
    stationAt(t, q, v); V3 f = v.unit(), up = q.unit(); s.teleport(EARTH, q - f * p.away - up * 26, v, facing(f, up), t); s.level[1] = 1;
  } else if (p.kind == Start::AtSpot) arriveAt(p, t);
  else {
    bool orbital = p.kind == Start::InOrbit; const Site* site = orbital ? nullptr : &siteById(p.site); int i = orbital ? p.body : site->body; const Body& B = BODIES[i]; V3 dir = orbital ? dirFromLatLon(p.lat, p.lon) : dirFromLatLon(site->lat, site->lon);
    V3 north = flat(V3{0, 1, 0}, dir).unit(), east = cross(north, dir), fwd = north * std::cos(p.heading * DEG) + east * std::sin(p.heading * DEG);
    if (p.kind == Start::InAir && p.away) { double a = p.away / B.radius; V3 d = (dir * std::cos(a) - fwd * std::sin(a)).unit(); fwd = (fwd * std::cos(a) + dir * std::sin(a)).unit(); dir = d; } // move back along the path
    if (std::isfinite(p.sun) && p.time.empty() && i) t = whenSun(i, dir, p.sun, t);
    sky.update(t); const Q& rot = sky.rot[i]; V3 up = rot * dir, f = rot * fwd, pos = up * (B.radius + (p.kind == Start::AtSite ? 5000 : p.alt)), v = cross(sky.omega[i], pos);
    if (orbital) v = f * std::sqrt(B.gm / pos.len()); if (p.kind == Start::InAir) v += f * p.speed + up * p.climb;
    s.teleport(i, pos, v, facing(f, up), t); s.level[0] = 3; s.level[1] = 5; s.level[2] = 8; if (p.kind == Start::AtSite || (p.kind == Start::InAir && p.hover)) s.mode = Mode::Hover;
  }
  view = View::Chase; zoom = 1; head = {}; orbit.yaw = s.gearDown ? .55 : .25; orbit.pitch = .16; orbit.dist = 46; orbit.frame = s.quat; orbit.idle = 0; if (world) world->gaze.reset(), world->home.reset();
  loading = 0; loadStart = now; loadClock = platform::now(); placing.reset(); if (ground) placing = 0; else if (p.kind == Start::AtSpot && p.how == Start::Air) placing = 3000; snap = 6; dim = 0; path.clear(); go(Page::Flight);
}
void Game::arriveAt(const Start& p, double t) { // puts the ship at any place on any world
  Ship& s = ship; int i = p.body; const Body& B = BODIES[i]; bool open = B.open(); sky.update(t); V3 dir = dirFromLatLon(p.lat, p.lon), north = flat(V3{0, 1, 0}, dir); if (north.len2() < 1e-8) north = {1, 0, 0};
  const Q& rot = sky.rot[i]; V3 up = rot * dir, f = rot * cross(north.unit(), dir); double y = dir.y, edge = B.radius / std::sqrt(1 - y * y + y * y / sq(B.squash ? B.squash : 1));
  double r = p.how == Start::Inside ? std::max(edge * (1 - p.depth), B.radius * .0002) : p.how == Start::Orbit ? B.radius + std::max(s.orbitFloor(i) * 1.5, B.radius * (B.kind == Kind::Star ? .8 : open ? .5 : .12)) : edge + (open ? (B.kind == Kind::Star ? .05 * B.radius : B.air->scaleHeight * 1.5) : 5000);
  V3 pos = up * r, v = p.how == Start::Orbit ? f * std::sqrt(B.gm / r) : cross(sky.omega[i], pos); s.teleport(i, pos, v, facing(f, up), t); if (p.how == Start::Orbit) { s.startKeep(false); if (open) { s.quat = facing(-up, f); s.hold = Hold::In; } } else s.mode = Mode::Hover; s.level[0] = 3; s.level[1] = 5;
}
void Game::quickGo(int body, double lat, double lon, Start::How how, double depth, int star) { // jumps there without flying. The date, the mission and the levels stay
  auto m = mission; int st = step, lv[MODES]; double e = elapsed; Target tg = target; std::copy(ship.level, ship.level + MODES, lv); Start p; p.kind = Start::AtSpot; p.body = body; p.lat = lat; p.lon = lon; p.how = how; p.depth = depth; p.star = star; p.at = ship.t; begin(p, m); step = st; elapsed = e; target = tg; std::copy(lv, lv + MODES, ship.level); sound.good();
}
void Game::prepare() { // waits for real ground under the ship, then sets it down
  Ship& s = ship; bool near = s.around.alt < 60000 && s.body().kind == Kind::Rock, ok = !near; double waited = now - loadStart; Surface* surf = world->surface(s.ref); Ground g; g.size = 1e9;
  if (near && surf && surf->ready()) { V3 p = s.toBody(s.pos); if (surf->groundAt(p, g) >= 0) { built->pad(s.ref, p, g); if (placing) { s.pos = s.around.up * (s.body().radius + g.h + SHIP_REST + *placing); s.vel = s.airVelocity(); } ok = g.size < (s.around.alt < 9000 || (placing && *placing == 0) ? 90 : 3000) || waited > 25; } }
  bool fine = ok && waited > .9; double goal = fine && (!s.ref || world->visuals[s.ref].loaded || waited > 12) ? 1 : .94 * (1 - std::exp(-waited / 4)); loading = std::max(loading, std::min(goal, .94));
  if ((fine && goal == 1) || waited > 40) { platform::log("ready after %.1f s (%.1f): ground %s, squares of %.0f m, %d results waiting", platform::now() - loadClock, waited, ok ? "yes" : "NOT YET", g.size, (int)world->pools.cpu.waiting()); if (placing && *placing == 0) s.park(); s.measure(); placing.reset(); loading = 1; snap = 3; orbit.frame = s.quat; if (world->onlineEarth && s.ref == EARTH && surf && surf->offline) say("Satellite photos are not reachable, so Earth uses the built-in map.", 1); }
}
void Game::backdrop() { // behind the title: the ship high over the Earth, with the Sun low
  Ship& s = ship; double t = secondsFromDate(2026, 10, 22, 9); int i = EARTH; sky.update(t); V3 sun = -sky.pos[i].unit(), side = cross(V3{0, 1, 0}, sun).unit(), up = (sun * .42 + side * .86 + V3{0, .2, 0}).unit(), pos = up * (BODIES[i].radius + 420e3), f = -flat(side, up).unit();
  s.gearDown = false; s.teleport(i, pos, f * std::sqrt(BODIES[i].gm / pos.len()), facing(f, up), t); orbit.yaw = 2.5; orbit.pitch = .2; orbit.dist = 40; orbit.frame = s.quat; loading = 1; view = View::Chase; target = {}; mission = nullptr; snap = 5; dim = 0; path.clear();
}
void Game::toTitle() { pilot.stop(); warp = 0; frozen = false; panel = Panel::None; if (world) world->gaze.reset(), world->home.reset(); backdrop(); flying.reset(); go(Page::Title); }

// ---- orders ---------------------------------------------------------------------------------------------------------------------

void Game::act(Act x) {
  Ship& s = ship;
  if (x == Act::Menu) {
    if (page == Page::Flight) { if (panel != Panel::None) panel = Panel::None; else if (view == View::Scope) useScope(false); else if (loading >= 1) go(Page::Pause); } else if (page == Page::Pause || page == Page::Map) go(Page::Flight); else if (page != Page::Title && page != Page::Lost && page != Page::Won) go(flying ? Page::Pause : Page::Title); return;
  }
  if (page != Page::Flight || loading < 1 || !s.crashed.empty()) return;
  auto window = [&](Panel p) { panel = panel == p ? Panel::None : p; sound.click(); };
  switch (x) {
    case Act::LevelUp: case Act::LevelDown: if (view == View::Scope) { scope.zoomBy(x == Act::LevelUp ? 1.5 : 1 / 1.5); break; } pilotOff(); s.setLevel(s.lv() + (x == Act::LevelUp ? 1 : -1)); sound.click(); break;
    case Act::Cut: s.throttle = 0; pilotOff(); sound.click(); break;
    case Act::Hover: engine(s.mode == Mode::Hover ? Mode::Main : Mode::Hover); break; case Act::Light: engine(!s.light() ? lastLight : s.around.inside < 1 ? Mode::Hover : Mode::Main); break;
    case Act::Engine1: case Act::Engine2: case Act::Engine3: case Act::Engine4: case Act::Engine5: case Act::Engine6: engine(Mode((int)x - (int)Act::Engine1)); break;
    case Act::Scope: useScope(view != View::Scope); break; case Act::Orbit: window(Panel::Orbit); break; case Act::Time: window(Panel::Time); break; case Act::Systems: window(Panel::Systems); break;
    case Act::PauseTime: frozen = !frozen; sound.click(); break; case Act::Gear: s.gearDown = !s.gearDown; sound.click(); say(s.gearDown ? "Wheels coming down." : "Wheels folding away."); break;
    case Act::Land: { std::string no = pilot.landHere(); if (no.empty()) { sound.click(); say("Landing here."); } else { say(no, 1); sound.bad(); } break; }
    case Act::Autopilot: if (pilot.on()) { pilotOff(); break; } if (!target) { say("Choose a target first: open the map.", 1); sound.bad(); break; } flyTo(target); break;
    case Act::Hold: { std::vector<Hold> l = {Hold::Steady, Hold::Level, Hold::Prograde, Hold::Retrograde, Hold::Target, Hold::Out}; if (!target) l.erase(l.begin() + 4); auto i = std::find(l.begin(), l.end(), s.hold); s.hold = i == l.end() || i + 1 == l.end() ? l[0] : *(i + 1); say("Nose: " + lower(HOLD_NAME[(int)s.hold]) + "."); sound.click(); break; }
    case Act::View: { View was = view; useScope(false); view = was == View::Chase ? View::Cockpit : was == View::Cockpit ? View::Nose : View::Chase; head = {}; zoom = 1; snap = 1; sound.click(); break; }
    case Act::Map: go(Page::Map); sound.click(); break; case Act::Help: go(Page::Controls); break; case Act::WarpUp: setWarp(warp + 1); break; case Act::WarpDown: setWarp(warp - 1); break;
    case Act::Infrared: if (view == View::Scope) { scope.infrared = !scope.infrared; sound.click(); } break;
    case Act::Next: if (view == View::Scope && scope.sight()) { auto& l = sights(); size_t i = 0; while (i < l.size() && l[i]->id != scope.target.sight->id) i++; auto& q = l[i >= l.size() ? 0 : (i + 1) % l.size()]; useScope(true, skyTarget(q)); say(q->name + "."); break; } else { auto l = nearby(); size_t i = 0; while (i < l.size() && l[i].name != target.name) i++; const Target& t = l[i >= l.size() ? 0 : (i + 1) % l.size()]; setTarget(t); if (view == View::Scope) scope.point(t); break; }
    default: break;
  }
}
void Game::engine(Mode m) {
  Ship& s = ship; Mode was = s.mode; bool inside = s.around.inside < 1; pilotOff(); if (m == was && !s.keep) return; std::string no = s.setMode(m); if (!no.empty()) { say(no, 1); sound.bad(); return; }
  sound.click(); if (isLight(m)) lastLight = m; const char* top = m == Mode::Cruise ? "10" : m == Mode::Fast ? "100" : m == Mode::Super ? "1000" : "10 million";
  say(isLight(m) ? fmt("%s: up to %s times the speed of light. Raise the level and hold Speed up.", MODE_NAME[(int)m], top) : m == Mode::Hover ? "Hover: the computer holds you up." : isLight(was) && deep() ? std::string("Light drive off. You are in open space between the stars.") : isLight(was) && !inside ? "Light drive off. You are in orbit around " + (s.ref ? std::string(s.body().name) : star()) + "." : "Main engines: you fly by momentum now.");
}
void Game::useScope(bool on, const Target& t) {
  if (on == (view == View::Scope) && !t) return; snap = 2; sound.click(); if (!on) { view = View::Chase; if (world) world->gaze.reset(), world->home.reset(); return; }
  view = View::Scope; panel = Panel::None; Target T = t ? t : scope.target ? scope.target : target; if (T && !T.body && T.type != Target::Sky && T.star != ship.sky.home) T = skyTarget(sightOfStar(T.star)); // a star that is not here is part of the sky
  if (T.type == Target::Sky && T.sight->star == ship.sky.home) T = starTarget(T.sight->star); if (T) { scope.point(T); return; } if (ship.sky.home) { lookAt("Orion Nebula"); return; }
  std::vector<std::pair<double, int>> l; for (int i = 1; i < N_BODIES; i++) if (i != ship.ref) l.push_back({-BODIES[i].radius / reach(bodyTarget(i)), i}); std::sort(l.begin(), l.end()); // the largest world in the sky that nothing hides
  for (auto& [k, i] : l) { scope.point(bodyTarget(i)); scope.far = bearing(scope.target, scope.toTarget); if (scope.blocked(ship) < 0) break; }
}
void Game::randomStar() { if (world) if (auto s = world->stars.deep.random()) useScope(true, skyTarget(s)); }
void Game::lookAt(const std::string& id) { if (world) world->stars.deep.ready(true); if (auto s = sightById(id)) useScope(true, skyTarget(s)); }
void Game::pickSky(double x, double y) { // the star, the nebula or the world under a tap
  if (std::hypot(x, y) > .92 || !scope.gaze) return; Target t; double best = .09, px, py; V3 d; auto off = [&](const Target& o) { double r = bearing(o, d); return scope.project(d, px, py) ? std::hypot(px - x, py - y) - Autopilot::radius(o) / r / scope.half() : 9; };
  if (!scope.gaze->only) for (int i = ship.sky.home ? 1 : 0; i < N_BODIES; i++) { Target o = bodyTarget(i); if (double k = off(o); k < best) { best = k; t = o; } } double aspect = (double)width / height;
  if (!t || best > .02) { if (auto seen = world->stars.pick(x / aspect, y, aspect, .09); seen.i >= 0) t = skyTarget(world->stars.deep.sightOf(seen)); } if (!t) for (auto& s : sights()) { Target o = skyTarget(s); if (double k = off(o); k < best) { best = k; t = o; } }
  if (!t) return; if (t.type == Target::Sky && t.sight->star == ship.sky.home) t = starTarget(ship.sky.home); sound.click(); bearing(t, d); scope.follow(t, d);
}
void Game::enterOrbit(int body, bool fixed, double h, Tilt tilt) { double lat = 0, lon = 0; if (body == ship.ref) below(lat, lon); Target t = fixed ? fixedOrbit(body, lat, lon) : movingOrbit(ship, body, h, tilt); if (!body) t.star = ship.sky.home; flyTo(t); }
void Game::below(double& lat, double& lon) const { latLonFromDir(ship.toBody(ship.pos).unit(), lat, lon); }
void Game::underSun(int i, double& lat, double& lon) const { if (!i) { lat = lon = 0; return; } latLonFromDir((ship.sky.rot[i].inv() * -ship.sky.pos[i]).unit(), lat, lon); }
double Game::lightDelay() const { return (ship.sky.pos[ship.ref] + ship.pos - ship.sky.pos[EARTH]).len() / C_LIGHT; }
void Game::setTime(double t) { if (!std::isfinite(t)) return; pilotOff(); ship.setTime(clamp(t, FIRST, LAST)); warp = 0; snap = 3; orbit.frame = ship.quat; sound.click(); }
double Game::rate() const { return frozen ? 0 : warp < 0 ? -WARPS[-warp - 1] : WARPS[warp]; }
void Game::pilotOff() { if (pilot.on()) { pilot.stop(); ship.throttle = 0; say("Autopilot off. You have control."); } }
void Game::setTarget(const Target& t) { target = t; if (t) { say("Target: " + t.name + "."); sound.click(); } }
void Game::flyTo(const Target& t) {
  pilot.keepOrbit = settings.autoOrbit != 0; Target goal = t; target = t; if (warp < 0 || warp > FLIGHT) warp = 0; frozen = false; double lat = 0, lon = 0; if (ship.ref == t.body) below(lat, lon); std::string no = pilot.goTo(settings.autoOrbit == 2 && t.type == Target::World && t.body ? fixedOrbit(t.body, lat, lon) : goal); if (!no.empty()) { say(no, 1); sound.bad(); } else { say("Autopilot: flying to " + goal.name + "."); sound.good(); }
}
std::vector<Target> Game::nearby() {
  std::vector<std::pair<double, Target>> l; if (deep()) { for (int k = 0; k < (int)STARS.size(); k++) if (k != ship.sky.home || ship.pos.len() > 1000 * AU) { Target t = starTarget(k); l.push_back({reach(t), t}); } } else for (int i = 0; i < N_BODIES; i++) if (i != ship.ref) { Target t = bodyTarget(i); l.push_back({reach(t), t}); } if (ship.ref == EARTH) l.push_back({reach(stationTarget()), stationTarget()});
  std::sort(l.begin(), l.end(), [](auto& a, auto& b) { return a.first < b.first; }); std::vector<Target> r; for (size_t i = 0; i < l.size() && i < 12; i++) r.push_back(l[i].second); return r;
}
V3 Game::toStation() const { V3 p, v; stationAt(ship.t, p, v); return p + ship.sky.pos[EARTH] - ship.sky.pos[ship.ref] - ship.pos; }
double Game::reach(const Target& t) { V3 v; return t.type == Target::Station ? toStation().len() : Autopilot::locate(ship, t, v); }
double Game::bearing(const Target& t, V3& out) { if (t.type == Target::Station) out = toStation(); else Autopilot::locate(ship, t, out); double l = out.len(); out = out.unit(); return l; }
double Game::closing() const { return ship.mate ? (ship.vel - ship.mate->vel).len() : 1e9; }
double Game::dockGap() const { return ship.mate && built ? (built->quat * DOCK + ship.mate->pos - ship.pos).len() : 1e9; }
int Game::topWarp(const Commands& c) {
  Ship& s = ship; int most = (int)WARPS.size() - 1; if (pilot.on()) return FLIGHT; if (s.landed || s.keep) return most; if (s.light() || s.mode == Mode::Hover) return FLIGHT;
  bool quiet = s.quiet(c); if (!quiet) most = FLIGHT; // falling by hand: always two seconds left to pull up
  double r = s.pos.len(), slow = quiet ? std::sqrt(r * r * r / s.body().gm) : 1e12, fall = s.around.climb < 0 ? s.around.agl / -s.around.climb : 1e12; int i = 0; while (i < most && WARPS[i + 1] < std::min(slow * 3, fall / 2)) i++; return i;
}
void Game::setWarp(int i) {
  Ship& s = ship; int top = topWarp(commands()), n = clampv(i, -(int)WARPS.size(), (int)WARPS.size() - 1); bool back = s.landed || (s.keep && !pilot.on()); frozen = false;
  if (n < 0 && !back) { say("Time runs backwards only while you are landed or in an auto orbit.", 1); warp = std::max(warp, 0); return; }
  if (n > top && n > warp) { say(top == 0 ? "Too close to the ground to run time faster." : fmt("Time can run up to %s times faster here.", number(WARPS[top]).c_str()), 1); warp = std::min(warp, top); } else { warp = n; sound.click(); }
}
Commands Game::commands() const { Commands c = hands; if (settings.invertPitch) c.pitch = -c.pitch; return c; }

// ---- every frame -----------------------------------------------------------------------------------------------------------------------

void Game::frame(double raw) {
  double dt = clamp(raw, .001, .1); now += dt; if (raw < 3) pace(raw); Ship& s = ship; bool live = page == Page::Flight && loading >= 1, behind = page == Page::Title || !flying; Commands cmd = commands(); double r = rate();
  if (live || behind) world->storm += dt * (behind ? 1 : clamp(r, -60, 60));
  if (live && frozen) elapsed += dt; else if (live) {
    bool touched = std::abs(cmd.pitch) + std::abs(cmd.yaw) + std::abs(cmd.roll) + std::abs(cmd.lift) + std::abs(cmd.side) + std::abs(cmd.throttle) > .15 || cmd.boost; if (cmd.brake) { if (pilot.on()) pilotOff(); s.throttle = 0; } if (pilot.on() && touched) pilotOff();
    if (!pilot.on() && cmd.throttle) s.throttle = clamp(s.throttle + cmd.throttle * dt * .75, 0, 1);
    int top = topWarp(cmd); if (warp > top) { warp = top == FLIGHT ? 0 : top; if (!warp) say("Time is back to normal."); } if (warp < 0 && ((!s.landed && !s.keep) || pilot.on())) warp = 0;
    if (s.t + dt * r * 2 > LAST || s.t + dt * r * 2 < FIRST) { warp = 0; say("The planets are only worked out for the years 1900 to 2100.", 1); }
    fly(dt, cmd); follow(dt); if (now - pathAt > .5) lookAhead();
  } else if (behind) { s.step(dt * 6, cmd); orbit.yaw += dt * .012; }
  camera(dt, live); draw(dt, live, cmd); if (loading < 1) prepare(); dim = std::min(1., dim + (loading >= 1 ? dt * 1.4 : 0)); world->pools.drain(loading < 1 ? .05 : clamp(raw * .1, .003, .03)); // a slow phone takes in more ground in each picture
}
// Moves the ship. Faster time is a timelapse of everything: the same small steps, only more of them in each picture, so the ship and the autopilot fly exactly as at normal speed.
void Game::fly(double dt, Commands& cmd) {
  Ship& s = ship; bool drift = !pilot.on() && (s.landed || s.keep || s.quiet(cmd)); double r = rate(); if (pilot.on() && pilot.phase >= Autopilot::Descend && !s.landed && s.around.agl < 2500) r = std::min(r, 10.); // the last seconds of a landing stay visible, and the ground has time to load
  double all = dt * r, t0 = platform::now(); int n = drift || r <= 0 ? 1 : std::max(1, (int)std::ceil(all * 30 - .5)); const int speed = warp;
  for (int i = 0; i < n && warp == speed; i++) {
    if (pilot.on()) { cmd = {}; pilot.update(cmd); if (!pilot.on()) { warp = 0; if (!pilot.message.empty()) { say(pilot.message, 2); sound.good(); } } }
    if (target) { V3 d; bearing(target, d); s.targetDir = d; } else s.targetDir.reset();
    s.step(all / n, cmd); orbit.frame = (s.carried * orbit.frame).unit(); findMate(); hear(); elapsed += std::abs(all / n);
    if (i % 16 == 15 && platform::now() - t0 > .014) break; // a slow phone falls behind instead of stopping
  }
}
void Game::lookAhead() { // where the ship goes from here with the engines off
  pathAt = now; Ship& s = ship; bool show = settings.trajectory && !s.landed && !s.light() && !s.keep && s.crashed.empty() && !s.around.depth && s.mode == Mode::Main && s.around.alt > 3000; path.clear(); if (!show) return;
  Orbit o = orbitFrom(s.pos, s.vel, s.body().gm, s.sky.rot[s.ref] * V3{0, 1, 0}); path = s.predict(o.escaping ? std::min(4e6, s.pos.len() / std::max(1., s.vel.len()) * 6) : std::min(o.period, 4e6), 160, pathHits); pathRef = s.ref;
}
void Game::pace(double dt) { // keeps the picture smooth: draws fewer pixels when the phone is struggling
  paced++; if (double t = platform::now(); t - pacedAt > 15) { platform::log("%.1f pictures a second, %d x %d, quality %d, %d draws, %d k triangles, %d jobs waiting", paced / (t - pacedAt), world->litTarget().w, world->litTarget().h, level, gl::draws, gl::tris / 1000, (int)world->pools.cpu.waiting()); paced = 0; pacedAt = t; }
  fps = lerp(fps, 1 / std::max(dt, .001), .05); double goal = settings.rate ? settings.rate : 60; slow = dt > 1 / (goal * .63) ? slow + 1 : dt < 1 / (goal * .92) ? slow - .4 : slow * .98; double& k = world->autoScale; if (!settings.adapt) { k = 1; slow = 0; return; }
  if (slow > 45) { k = std::max(.45, k * .88); slow = 0; } if (slow < -260) { k = std::min(1., k * 1.08); slow = 0; }
}
void Game::findMate() { Ship& s = ship; if (s.ref != EARTH) { s.mate.reset(); return; } V3 p, v; stationAt(s.t, p, v); double d = (p - s.pos).len(); if (d < 6000 || (pilot.on() && pilot.goal.type == Target::Station)) s.mate = Ship::Mate{p, v}; else s.mate.reset(); }
void Game::hear() {
  Ship& s = ship; const char* name = s.body().name; int ms = 0;
  for (auto& e : s.events) switch (e.type) {
    case Event::Touchdown: sound.thump(e.value / 6); ms = 40; if (e.value > 9 && !s.invincible) say(fmt("Hard landing: %.1f m/s.", e.value), 1); break; case Event::Scrape: sound.thump(.6); ms = 30; break;
    case Event::ModeChange: if (e.value == 1 && !pilot.on()) { say(std::string("Light drive off: too close to ") + name + ". You are in orbit.", 1); } break;
    case Event::Enter: say(e.value ? (s.ref ? std::string("Entering ") + name + ". There is no ground: you can fly on to the core." : "Entering " + star() + ". Your ship cannot burn: you can fly on to the core.") : "You are back outside " + (s.ref ? name : star()) + ".", 2); break;
    case Event::NewStar: say(std::string("The nearest star is now ") + (s.sky.home ? name : "the Sun") + "."); break; case Event::Edge: say(fmt("This is as far as the ship can go: %g light-years from the Sun.", REACH), 1); if (pilot.on()) pilotOff(); break;
    case Event::Adrift: say("Auto orbit off. You have control."); break; case Event::Heat: if (now - warned > 1.2) { warned = now; sound.alarm(); say("The hull is burning. Turn the belly towards the flow.", 1); } break;
    case Event::Empty: sound.alarm(); say("The tank is empty. Land at a base or on ice to fill it.", 1); break; case Event::Hot: if (now - warned > 1.2) { warned = now; sound.alarm(); say("The reactor is too hot: less thrust until the radiators catch up.", 1); } break; case Event::Refuelled: sound.good(); say("The tank is full.", 2); break;
    case Event::Crash: blast = 1; sound.boom(); ms = 400; lostAt = now + 2.6; pilot.stop(); warp = 0; break; default: break;
  }
  if (ms && settings.buzz) platform::buzz(ms); const Around& A = s.around;
  if (!pilot.on() && !s.landed && !s.light() && A.climb < -12 && A.agl / -A.climb < 7 && A.agl < 4000 && now - warned > .9) { warned = now; sound.alarm(); say("Ground ahead: pull up.", 1); }
  if (pilot.on()) {} else if (s.mode == Mode::Hover && !s.landed) { if (A.agl < 45 && A.climb < 0 && A.vSurf < 60 && !s.gearDown) s.gearDown = true; else if (A.agl > 90 && A.vSurf > 60 && s.gearDown) s.gearDown = false; } else if (s.mode != Mode::Hover && s.gearDown && A.agl > 600) s.gearDown = false; // wheels look after themselves
  if (lostAt && now > lostAt) { lostAt = 0; go(Page::Lost); }
}
bool Game::stepDone(const std::string& id, int n) {
  Ship& s = ship; const Around& A = s.around; auto path = [&] { return orbitFrom(s.pos, s.vel, s.body().gm, s.sky.rot[s.ref] * V3{0, 1, 0}); }; auto site = [&](const char* k) { return s.ref == siteById(k).body ? reach(siteTarget(siteById(k))) : 1e12; };
  if (id == "first") return n == 0 ? !s.landed && A.agl > 40 : n == 1 ? !s.landed && A.vSurf > 40 : n == 2 ? site("apollo17") > 2000 : n == 3 ? s.landed && site("apollo17") > 1000 : s.landed && site("apollo17") < 40;
  if (id == "orbit") { if (n == 3) { Orbit o = path(); return !o.escaping && o.rp - s.body().radius > 120e3; } return n == 0 ? !s.landed && A.agl > 300 : n == 1 ? s.mode == Mode::Main && !s.landed : n == 2 ? A.alt > 100e3 : s.throttle == 0 && s.mode == Mode::Main; }
  if (id == "dock") return n == 0 ? reach(stationTarget()) < 300 : n == 1 ? reach(stationTarget()) < 120 && closing() < 1 : dockGap() < 40 && closing() < .5;
  if (id == "entry") return n == 0 ? A.alt < 75e3 || s.skin > 1100 : n == 1 ? A.vSurf < 1000 && A.alt < 70e3 : s.landed;
  if (id == "mars") return n == 0 ? path().rp - s.body().radius < 40e3 || A.alt < 60e3 : n == 1 ? s.ref == bodyIndex("mars") && s.mode == Mode::Hover && A.alt < 25e3 : s.landed && site("jezero") < 2000;
  if (id == "rings") return n == 0 ? target && target.body == SATURN : n == 1 ? s.light() : n == 2 ? s.cruiseSpeed > C_LIGHT : s.ref == SATURN && s.mode == Mode::Main && A.alt < 4 * BODIES[SATURN].radius;
  if (id == "eclipse") return n == 0 ? elapsed > 20 : n == 1 ? sunSeen < 1e-4 : dark > 25;
  return false;
}
void Game::follow(double dt) {
  if (sunSeen < 1e-4) dark += dt * std::max(0., rate()); if (!mission || !ship.crashed.empty() || step >= (int)mission->steps.size() || !stepDone(mission->id, step)) return;
  step++; sound.good(); if (step < (int)mission->steps.size()) { if (Target t = parseTarget(mission->steps[step].target)) target = t; return; }
  done[mission->id] = true; std::string l; for (auto& d : done) l += d.first + "\n"; platform::save("missions.txt", l); warp = 0; go(Page::Won);
}

void Game::camera(double dt, bool live) {
  Ship& s = ship; auto& O = orbit; CameraState& c = cam; const Around& A = s.around; double dx = look.x, dy = look.y, z = look.zoom; look.x = look.y = look.zoom = 0; c.ref = s.ref;
  if (view == View::Scope && !scope.target.body && scope.target.type == Target::World && scope.target.star != s.sky.home) useScope(true, scope.target); // the ship left for another star
  if (view == View::Scope) {
    if (z) scope.zoomBy(std::pow(.72, z), look.atX, look.atY); scope.update(s, dt, dx, dy, height, (double)width / height, [this](const Target& t, V3& o) { return bearing(t, o); }, c);
    world->gaze = scope.gaze; auto& g = *world->gaze; g.filter |= !g.body && sunSeen > 1e-3; if (c.ref != s.ref || g.ball) world->home = World::Home{s.ref, -s.pos}; else world->home.reset(); return;
  }
  if (view == View::Chase) {
    if (z) O.dist = clamp(O.dist * std::pow(1.14, z), 19, 320); if (dx || dy) { O.yaw -= dx * .0052; O.pitch = clamp(O.pitch + dy * .0045, -1.45, 1.5); O.idle = 0; } else O.idle += dt;
    if (live && O.idle > 5 && !s.landed && (s.throttle > .02 || A.vSurf > 15) && !look.drag) { O.yaw = std::atan2(std::sin(O.yaw), std::cos(O.yaw)) * (1 - ease(.7, dt)); O.pitch += (.16 - O.pitch) * ease(.7, dt); } // settle behind the ship again once it is under way
    V3 f = s.forward(), fl = flat(f, A.up); double high = s.body().open() ? std::max(0., A.alt) : A.agl, lev = fl.len2() > .02 && !s.light() ? clamp(s.landed || s.mode == Mode::Hover ? 1.2 - high / 90000 : .75 - high / 40000, 0, 1) : 0; Q q = s.quat; // near the ground the horizon stays level; in space the camera turns with the ship
    if (lev > 0) q = Q::slerp(q, facing(mix(fl.unit(), f, s.mode == Mode::Hover || s.landed ? 0 : .8).unit(), A.up), lev); O.frame = Q::slerp(O.frame, q, snap > 0 ? 1 : ease(s.light() ? 5 : 3.6, dt * (live ? clamp(rate(), 1, 4) : 1)));
    double cp = std::cos(O.pitch); V3 off = O.frame * (V3{std::sin(O.yaw) * cp, std::sin(O.pitch), std::cos(O.yaw) * cp} * O.dist), up = O.frame * V3{0, 1, 0}, at = s.pos + up * (O.dist * .07); c.pos = at + off;
    Surface* surf = world->surface(s.ref); Ground g; if (surf && A.agl < 3000 && surf->groundAt(s.toBody(c.pos), g, false) >= 0) { double r = c.pos.len(), low = s.body().radius + g.h + 1.6; if (r < low) c.pos *= low / r; } // never under the ground
    c.quat = facing((at - c.pos).unit(), up); c.fov = settings.fov * (s.light() ? 1 + .16 * clamp(std::log10(std::max(1., s.cruiseSpeed / 1e6)) / 3.5, 0, 1.4) : 1);
  } else {
    head.yaw = clamp(head.yaw + dx * .0035 / zoom, -2, 2); head.pitch = clamp(head.pitch + dy * .0035 / zoom, -.9, 1.1); if (z) zoom = clamp(zoom * std::pow(.86, z), 1, 12); // the finger drags the world, not the head
    c.pos = s.pos + s.quat * (view == View::Cockpit ? PILOT_EYE : V3{0, .4, -14.2}); c.quat = s.quat * Q::axis({0, 1, 0}, head.yaw) * Q::axis({1, 0, 0}, head.pitch - (view == View::Cockpit ? .26 : 0)); c.fov = (settings.fov + 4) / zoom;
  }
  if (width < height) c.fov = clamp(2 * std::atan(std::tan(c.fov * DEG / 2) * 1.25) / DEG, 1, 100); // upright phone: a taller view
  double k = !s.crashed.empty() || !live ? 0 : clamp(s.dynamic / 60000, 0, 1) * .5 + (s.fx.boost ? .25 : 0) + s.fx.main * .1 * (s.mode == Mode::Main ? 1 : .3) + (A.stalled ? .5 : 0); O.shake += (k - O.shake) * ease(5, dt); // air, engines and boost shake the picture a little
  if (O.shake > .005) { double t = now * 40, w = O.shake * (view == View::Chase ? .0016 : .003); c.quat = (c.quat * Q{std::sin(t * 1.7) * w, std::sin(t * 2.3 + 1) * w, std::sin(t * 1.3 + 2) * w, 1}.unit()).unit(); }
}
void Game::draw(double dt, bool live, const Commands& cmd) {
  World& W = *world; Ship& s = ship; const Around& A = s.around; V3 rel = s.pos + s.sky.pos[s.ref] - s.sky.pos[cam.ref] - cam.pos; bool scoped = view == View::Scope; W.resize(width, height, scoped); W.beta = s.forward() * (s.light() && !scoped ? std::tanh(s.cruiseSpeed / C_LIGHT * .8) * (s.mode == Mode::Star ? .6 : .93) : 0); // starlight bends forward by the real formula below light speed; beyond it the picture just keeps narrowing
  W.place(s.sky, cam); W.things.clear(); bool gone = !s.crashed.empty(), inside = view != View::Chase; model->inside = view == View::Cockpit && !gone; double sunG = W.sunHere.y;
  double light = clamp(W.energyHere * (.2 * (A.density > .02 ? 1 : .35)) * std::max(.02, sunG), .004, .6); model->update(W, rel, s.quat, s.gear, now, {s.fx.main, s.fx.lift, cmd.pitch, cmd.yaw, cmd.roll, s.throttle, light, gone || view == View::Nose || scoped, gone || scoped}); if (model->inside && drawScreens) drawScreens();
  double lamp = s.gear > .5 && !gone && sunG < .35 ? 1.4 * (1 - sunG / .35) : 0; W.solid.set("uLampOn", lamp); if (lamp) { W.solid.set("uLampPos", s.quat * V3{0, -1.6, -9} + rel); W.solid.set("uLampDir", s.quat * V3{0, -.5, -.86}.unit()); }
  built->update(W, s.sky, s.t, now); rocks->update(W, s.ref, s.sky.rot[s.ref], A.agl); W.final.set("uBlur", scoped ? scope.blur() : 0.); W.final.set("uDim", dim * dim * (3 - 2 * dim)); double hot = clamp((s.skin - 900) / 1300, 0, 1.3) * (s.heat > 2e4 ? 1 : 0); W.final.v["uHeat"].f[3] = view == View::Cockpit ? hot * .8 : 0;
  bool low = s.groundKnown && A.agl < 40 && s.body().kind == Kind::Rock && !s.landed; V3 vel = s.light() ? s.vel : s.mate ? s.vel - s.mate->vel : A.surfaceVel; W.blind = loading < 1;
  W.render(s.sky, dt, now, snap > 0, rel, [&] {
    V3 t = W.groundTint, l = W.sunHere * W.energyHere; Glow::State g{now, live ? dt * clamp(rate(), 0, 4) : 0, s.fx.main, s.fx.lift, s.fx.boost, s.light(), s.mode, A.pressure, hot, s.quat.inv() * A.surfaceVel.unit(), vel, live && !frozen && !scoped && (s.light() || s.mate || A.agl < 12000 || A.density > 1e-4) ? vel.len() : 0, !inside && !gone, (.25 + .75 * clamp(W.sunHere.y, 0, 1)) * (s.light() ? .6 : .4), blast, rel, low, A.up, rel - A.up * A.agl, V3{t.x * l.x, t.y * l.y, t.z * l.z} * .32, A.agl, built->onPad(s.ref, s.toBody(s.pos)) ? .12 : 1.};
    glow->draw(W, model->matrix, s.pos, s.quat, g);
  }, nullptr);
  sunSeen = W.sunSeen(rel); if (blast > 0) blast = std::max(0., blast - dt / 2.2); if (snap > 0) snap--;
  Sound::State o; o.inside = inside; o.air = clamp(A.pressure / 40, 0, 1); o.quiet = gone || (live && frozen); if (live) { o.main = s.fx.main; o.lift = s.fx.lift; o.rcs = clamp(std::abs(s.fx.rcs.x) + std::abs(s.fx.rcs.y) + std::abs(s.fx.rcs.z), 0, 1); o.wind = clamp(std::sqrt(s.dynamic / 30000), 0, 1); if (s.light()) { o.drive = .5 + .5 * s.throttle; o.pitch = clamp(std::log10(std::max(1., s.cruiseSpeed / 1e4)) / 5.5, 0, 1); } } sound.update(o);
}
