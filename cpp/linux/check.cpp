// Flies the game without a phone: takes pictures of many places and checks the physics.
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <chrono>
#include <thread>
#include <EGL/egl.h>
#include "../ui.h"
#include "device.h"

static void tap(Ui& u, double x, double y) { u.touch(1, Ui::Down, x, y); u.touch(1, Ui::Up, x, y); }
static void run(Game& g, double seconds, double dt = 1 / 30.) { for (double t = 0; t < seconds; t += dt) g.frame(dt); }
static bool wait(Game& g, double most = 90) { // until the ground is there and the background work is done
  double t0 = platform::now(), last = t0; int calm = 0; while (platform::now() - t0 < most) { if (g.loading < 1) std::this_thread::sleep_for(std::chrono::milliseconds(12)); double t = platform::now(), dt = t - last; last = t; g.frame(g.loading < 1 ? dt : 1 / 30.); // loading runs in real time, like on a phone
    g.world->pools.drain(.05); if (g.loading >= 1 && !g.world->pools.cpu.waiting() && !g.world->pools.net.waiting()) { if (++calm > 6) return true; } else calm = 0; } return false;
}
int main(int argc, char** argv) {
  std::string what = argc > 1 ? argv[1] : "title", out = argc > 2 ? argv[2] : "/tmp/shot.png"; int w = argc > 3 ? atoi(argv[3]) : 960, h = argc > 4 ? atoi(argv[4]) : 432, level = argc > 5 ? atoi(argv[5]) : 1;
  if (!openDevice(w, h)) { std::puts("no graphics"); return 1; } gl::window = deviceWindow(); if (!gl::init()) { std::puts(gl::error.c_str()); return 1; } if (getenv("LOGZ")) { gl::caps.reversed = false; ((void (*)(GLenum, GLenum))eglGetProcAddress("glClipControlEXT"))(0x8CA1, 0x935E); } if (getenv("PLAIN")) gl::caps.etc = false;
  Game g; g.settings.quality = level; g.settings.adapt = false; g.settings.volume = 0; g.width = w; g.height = h; g.startGraphics(); Ui ui(g); ui.start(); double yaw = argc > 6 ? atof(argv[6]) : 0, pitch = argc > 7 ? atof(argv[7]) : 0;
  auto site = [&](const char* id, double sun, double head = 90) { Start s; s.kind = Start::AtSite; s.site = id; s.sun = sun; s.heading = head; g.begin(s, nullptr); };
  auto orbit = [&](const char* id, double alt, double sun, double lat = 12, double lon = 0) { Start s; s.kind = Start::InOrbit; s.body = bodyIndex(id); s.alt = alt; s.lat = lat; s.lon = lon; s.heading = 80; s.sun = sun; g.begin(s, nullptr); };
  std::string a = what, b; if (auto i = what.find(':'); i != std::string::npos) { a = what.substr(0, i); b = what.substr(i + 1); }
  if (a == "site") site(b.c_str(), argc > 8 ? atof(argv[8]) : 25); else if (a == "orbit") { const Body& B = BODIES[bodyIndex(b)]; orbit(b.c_str(), B.kind == Kind::Star ? B.radius * 6 : B.kind == Kind::Gas ? B.radius * .9 : std::max(8000., B.radius * .07), argc > 8 ? atof(argv[8]) : 40); } else if (a == "station") { Start s; s.kind = Start::AtStation; s.away = 160; g.begin(s, nullptr); }
  else if (a == "star") { Start s; s.kind = Start::AtSpot; s.how = Start::Orbit; for (size_t i = 0; i < STARS.size(); i++) if (b == STARS[i].name) s.star = (int)i; g.begin(s, nullptr); }
  else if (a == "mission") { for (auto& m : MISSIONS) if (m.id == b) g.begin(m.start, &m); }
  if (a == "fly" || a == "scope" || a == "go") orbit("earth", 420e3, 40);
  bool ok = wait(g); if (a == "fly") { for (size_t i = 0; i < STARS.size(); i++) if (b == STARS[i].name) g.flyTo(starTarget((int)i)); double t = getenv("FLY") ? atof(getenv("FLY")) : 30; for (int i = 0; i < t * 30; i++) { Commands c; g.pilot.update(c); g.ship.step(1 / 30., c); } } // part of the way to a star
  if (a == "go") { // go:<site>: the whole flight by autopilot from an orbit around Earth, with time WARP times faster
    g.flyTo(siteTarget(siteById(b))); double fast = getenv("WARP") ? atof(getenv("WARP")) : 1, t0 = g.ship.t, busy = 0; for (int i = 0; i < (int)WARPS.size(); i++) if (WARPS[i] == fast) g.setWarp(i); int n = 0; V3 v;
    for (; n < 6000 && g.pilot.on(); n++) { double t1 = platform::now(), dt = 1 / 30.; g.frame(dt); busy += platform::now() - t1; g.world->pools.drain(.03); }
    std::printf("%s: %.0f s for the ship, %d pictures at 30 a second, landed %d, hull %.0f, %.1f m from the middle, rate now %g, %.0f ms a picture\n", b.c_str(), g.ship.t - t0, n, g.ship.landed, g.ship.hull, g.reach(g.target), g.rate(), busy / n * 1000);
  }
  if (a == "scope") { // scope:<name>[@magnification[@ir]]
    std::string n = b.substr(0, b.find('@')); size_t at = b.find('@'); if (n == "any") g.randomStar(); else { Target t; for (int i = 0; i < N_BODIES; i++) if (n == BODIES[i].id) t = bodyTarget(i); for (int i = 0; i < (int)STARS.size(); i++) if (n == STARS[i].name) t = starTarget(i); if (t) g.useScope(true, t); else g.lookAt(n); }
    g.frame(1 / 30.); if (at != std::string::npos) { g.scope.want = atof(b.c_str() + at + 1); g.scope.autoPower = false; if (b.find("@ir") != std::string::npos) g.scope.infrared = true; } g.scope.power = g.scope.autoPower ? g.scope.want * .5 : g.scope.want; for (int i = 0; i < 90; i++) g.frame(1 / 30.);
    std::printf("%s: magnified %.3g, %zu stars\n", g.scope.target.name.c_str(), g.scope.power, g.world->stars.count());
  }
  if (getenv("VIEW")) { int n = atoi(getenv("VIEW")); while (n--) g.act(Act::View); } g.look.x = yaw; g.look.y = pitch; if (getenv("ZOOM")) g.look.zoom = atof(getenv("ZOOM")); if (const char* s = getenv("SKIP")) run(g, atof(s)); wait(g, 30); for (int i = 0; i < 40; i++) g.frame(1 / 30.);
  double t0 = platform::now(); double dens = getenv("DENS") ? atof(getenv("DENS")) : 1.3; auto both = [&] { ui.input(); g.frame(1 / 30.); g.world->show(1); ui.draw(w, h, dens); };
  both(); if (const char* t = getenv("TAPS")) { std::string s = t; size_t i = 0; while (i < s.size()) { double x, y, sec; int n; if (std::sscanf(s.c_str() + i, "h%lf,%lf,%lf%n", &x, &y, &sec, &n) == 3) { i += n + 1; ui.touch(1, Ui::Down, x * w, y * h); for (double t = 0; t < sec; t += 1 / 30.) { both(); g.world->pools.drain(.02); } ui.touch(1, Ui::Up, x * w, y * h); both(); continue; } if (std::sscanf(s.c_str() + i, "p%lf,%lf,%lf%n", &x, &y, &sec, &n) == 3) { i += n + 1; for (int k = 0; k <= 12; k++) { double r = .06 * std::pow(sec, k / 12.); for (int f : {1, 2}) ui.touch(f, k ? Ui::Move : Ui::Down, x * w + (f == 1 ? -r : r) * h, y * h); both(); } for (int f : {1, 2}) ui.touch(f, Ui::Up, x * w, y * h); both(); std::printf("  pinch: magnified %.4g, look %.6f %.6f %.6f\n", g.scope.power, g.scope.look.x, g.scope.look.y, g.scope.look.z); continue; } // two fingers spread this many times
    if (std::sscanf(s.c_str() + i, "%lf,%lf%n", &x, &y, &n) != 2) break; i += n + 1; if (x < 0) { for (int k = 0; k < -x; k++) { both(); g.world->pools.drain(.05); } continue; } tap(ui, x * w, y * h); both(); both(); } wait(g, 30); } t0 = platform::now();
  for (int i = 0; i < 3; i++) { both(); glFinish(); } savePicture(out); GLenum e = glGetError(); double la, lo; g.below(la, lo);
  std::printf("%s: ready %d, %.0f ms a frame, %d draws, %d k triangles, alt %.0f agl %.1f at %.2f %.2f, gl error %x %s\n", what.c_str(), ok, (platform::now() - t0) / 3 * 1000, gl::draws, gl::tris / 1000, g.ship.around.alt, g.ship.around.agl, la, lo, e, gl::error.c_str()); for (int i = 0; i < 3; i++) std::printf("  shadow %d: %d draws, %dk triangles\n", i, g.world->shadowDraws[i], g.world->shadowTris[i] / 1000); return 0;
}
