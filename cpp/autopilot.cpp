#include "autopilot.h"

static V3 siteDir(const Ship& s, const Target& t) { return s.sky.rot[t.body] * dirFromLatLon(t.site.lat, t.site.lon); }

V3 Autopilot::gate(const Ship& s, const Target& t) { // where to join an orbit, from the centre of its world
  if (!t.axis) return s.sky.rot[t.body] * dirFromLatLon(t.lat, t.lon) * t.radius;
  V3 p = flat(s.pos + s.sky.pos[s.ref] - s.sky.pos[t.body], *t.axis); if (p.len2() < 1) p = cross(V3{1, 0, 0}, *t.axis);
  return p.unit() * t.radius;
}
double Autopilot::locate(const Ship& s, const Target& t, V3& out) {
  out = s.sky.pos[t.body] - s.sky.pos[s.ref] - s.pos; if (t.type == Target::Sky) { out += (t.sight->at - STARS[s.sky.home].at()) * LIGHT_YEAR; return out.len(); } if (!t.body && t.star != s.sky.home) out += s.sky.star(t.star);
  if (t.type == Target::Circle) out += gate(s, t);
  else if (t.type == Target::Station && s.mate) out = s.mate->pos - s.pos;
  else if (t.type == Target::Place) out += siteDir(s, t) * (BODIES[t.body].radius + (t.body == s.ref ? s.around.alt - s.around.agl : 0));
  return out.len();
}

std::string Autopilot::goTo(const Target& t) {
  if (t.type == Target::Sky) return t.sight->star >= 0 ? goTo(starTarget(t.sight->star)) : t.name + " is too far away. The ship can go 31 light-years from the Sun.";
  if (!s.crashed.empty()) return "";
  phase = Off; s.guided = false; s.glide.reset(); s.ride = {};
  V3 to; goal = t; here = false; drive = locate(s, t, to) > .02 * LIGHT_YEAR ? Mode::Star : Mode::Super; const Body& b = BODIES[t.body];
  if (t.type == Target::Circle && !b.open() && t.radius < b.radius + s.orbitFloor(t.body)) return "That orbit is too low.";
  if (t.type == Target::World && s.ref == t.body && same(s, t, s.ref) && !s.landed && s.around.alt < b.radius * 1.2 && !s.light()) {
    if (s.mode == Mode::Hover || s.around.alt < s.orbitFloor(t.body)) return begin(Climb);
    return "You are already at " + t.name + ".";
  }
  begin(Turn); if (t.type == Target::Place && t.body == s.ref && s.around.alt < s.cruiseFloor(s.ref) * 1.4 && to.len() < 60000) phase = Descend; else if (!s.canCruise().empty()) phase = Climb; else if (s.mode == Mode::Hover && s.body().open()) s.setMode(drive);
  return "";
}
std::string Autopilot::landHere() {
  if (s.landed) return "You are already on the ground.";
  if (s.body().open()) return std::string(s.body().name) + " has no ground to land on.";
  s.guided = true;
  if (s.light() || s.around.alt > s.cruiseFloor(s.ref) * 1.4) { // still high up: the light drive goes down to the ground straight below
    Site p; p.id = "here"; p.name = s.body().name; p.body = s.ref; p.base = false; latLonFromDir(s.toBody(s.pos).unit(), p.lat, p.lon); return goTo(siteTarget(p));
  }
  std::string no = s.setMode(Mode::Hover); if (!no.empty()) { stop(); return no; }
  here = true; goal = {}; return begin(Land);
}
void Autopilot::stop(const std::string& why) {
  phase = Off; here = false; message = why; s.ride = {}; s.glide.reset(); s.guided = false;
  if (s.light() && s.around.alt < s.cruiseFloor(s.ref) && !s.body().open()) { s.setMode(Mode::Main); s.vel = s.airVelocity(); s.setMode(Mode::Hover); } // too low for hands on the light drive: wait here
}

double Autopilot::point(const V3& dir, Commands& c, const V3* up) { // steers with the stick; returns the angle still to go
  V3 r; s.aim(dir, r, up); c.pitch = r.x / .75; c.yaw = -r.y / .5; c.roll = -r.z / 1.5;
  if (std::abs(c.pitch) + std::abs(c.yaw) + std::abs(c.roll) < .021) c.yaw = .021;
  return angleBetween(s.forward(), dir);
}
double Autopilot::course(const Target& t, V3& out) { // bends the course around any world that is in the way
  double far = locate(s, t, out); 
  if (t.type == Target::Place) { out = s.sky.pos[t.body] - s.sky.pos[s.ref] - s.pos + siteDir(s, t) * (BODIES[t.body].radius + s.cruiseFloor(t.body)); far = out.len(); } // the point above it where the light drive lets go
  out *= 1 / far;
  for (int i = 0; i < N_BODIES; i++) {
    bool own = same(s, t, i); const Body& B = BODIES[i]; V3 c = s.sky.pos[i] - s.sky.pos[s.ref] - s.pos; double l = c.len(), safe = B.radius * (i == 0 ? (own ? 1.3 : 2.5) : 1.12) + (own ? 0 : 30000);
    if ((own && t.type == Target::World) || l > far * 1.001 + (own ? B.radius : 0)) continue;
    c *= 1 / l;
    if (own) { // over the horizon: higher up is faster, so climb a little and come down as the place gets near
      double round = angleBetween(-c, out * far - c * l); safe = std::max(B.radius + s.cruiseFloor(i) * .97, B.radius * (1 + .6 * std::min(round, 1.)));
      if (dot(out, c) * l > far || round < .02) continue; // straight down to it
    }
    double half = l > safe ? std::asin(safe / l) : PI / 2 + .12, off = angleBetween(out, c);
    if (off < half) { V3 side = flat(out, c); if (side.len2() < 1e-10) side = cross(V3{0, 1, 0}, c); out = c * std::cos(half) + side.unit() * std::sin(half); }
  }
  return far;
}

void Autopilot::update(Commands& cmd) {
  if (!on()) return;
  if (!s.crashed.empty()) return stop();
  const Target t = goal; int top = (int)LEVELS[(int)s.mode].size();
  if (phase == Climb) {
    if (s.canCruise().empty() || (!s.landed && s.mode == Mode::Main && s.around.alt > s.cruiseFloor(s.ref))) { phase = Turn; return; }
    if (s.landed) { cmd.lift = 1; return; }
    if (s.mode != Mode::Hover) { auto bad = s.setMode(Mode::Hover); if (!bad.empty()) return stop(bad); }
    s.throttle = 0; s.gearDown = s.around.agl < 60; s.glide = Glide{true, {}};
    if (V3 a; t && s.around.agl > 300) { course(t, a); point(a, cmd); } // the nose already swings to where the flight goes on
  } else if (phase == Turn) {
    if (!t) return stop();
    if (s.mode == Mode::Hover && !s.body().open()) s.setMode(Mode::Main);
    s.throttle = 0; V3 a; course(t, a);
    if (point(a, cmd) < .4) phase = s.setMode(drive).empty() ? Travel : Climb;
  } else if (phase == Travel) {
    if (!t) return stop();
    if (!s.light()) { phase = Climb; return; } // came too low: up again and on
    V3 a; double far = course(t, a), off = point(a, cmd), pace = INF; s.lv() = top; const Body& B = BODIES[t.body]; bool there = s.ref == t.body && same(s, t, s.ref); double R = radius(t);
    auto near = [&](double gap) { return gap / lerp(.55, .35, clamp(std::log10(std::max(1., gap / R)) / 2, 0, 1)); }; // the last part is slow enough to see the world grow
    if (t.type == Target::World && t.body == SATURN && far < R * 400) { // stop above the sunlit side of the rings, clear of them
      V3 pole = s.sky.rot[t.body] * V3{0, 1, 0}, spot = flat(s.pos + s.sky.pos[s.ref] - s.sky.pos[t.body], pole).unit(); double sunny = dot(pole, s.sky.pos[t.body]) < 0 ? 1 : -1;
      V3 to = (spot + pole * (sunny * .42)).unit() * (R * 3.1) + s.sky.pos[t.body] - s.sky.pos[s.ref] - s.pos; double gap = to.len(); off = point(to / gap, cmd); pace = std::max(2000., near(gap));
      if (gap < R * .02) { arrive(); s.hold = Hold::In; return stop("Arrived at Saturn. You are in orbit above the rings."); }
    } else if (t.type == Target::World) { // glide to the parking height instead of the surface
      double halt = R + std::max(s.orbitFloor(t.body) * 1.6, R * (B.kind == Kind::Star ? .8 : .32)), gap = far - halt; pace = std::max(400., near(gap));
      if (gap < std::max(1500., R * .01) || (s.around.alt + R < halt && there)) { arrive(); return stop("Arrived at " + t.name + ". You are in orbit."); }
    } else if (t.type == Target::Circle) {
      if (!t.axis && s.ref == t.body && far < t.radius) s.ride = cross(s.sky.omega[t.body], gate(s, t)); // a fixed place moves with the turning world
      pace = std::max(300., near(far));
      if (far < std::max(400., t.radius * 2e-5) && s.ref == t.body) {
        s.setMode(Mode::Main); s.pos = gate(s, t); s.startKeep(!t.axis, t.axis); if (!t.axis) s.hold = Hold::In;
        return stop(t.axis ? std::string("In orbit around ") + B.name + "." : std::string("Holding still above one place on ") + B.name + ".");
      }
    } else if (t.type == Target::Station) { // ride along with the station and close the gap at a pace that shrinks with it
      if (!s.mate) pace = near(std::max(1e6, far - 7.5e6)); // on the way to its world
      else {
        s.ride = s.mate->vel; double gap = far - 420; pace = std::max(12., gap / .55);
        if (gap < 15) { V3 v = s.mate->vel; s.setMode(Mode::Main); s.vel = v; return stop("You are beside the station and moving with it. Dock by hand."); }
      }
    } else { // to the point above the place, and from there straight on with the landing engines
      double floor = s.cruiseFloor(t.body); pace = std::max(300., near(far));
      if (there && (far < std::max(1500., floor * .1) || (s.around.alt < floor * 1.1 && far < floor * .15))) {
        s.setMode(Mode::Main); s.vel = s.airVelocity() - s.around.up * std::min(Ship::slowTo(s.around.agl, 90, 55), s.hottest(4.5e5)); auto no = s.setMode(Mode::Hover); if (!no.empty()) return stop(no); phase = Descend; return;
      }
    }
    s.throttle = clamp(pace * std::max(.02, off < .35 ? sq(1 - off / .35) : 0) / s.limit(), 0, 1); // barely moving while the nose swings round
  } else landing(cmd);
}

double Autopilot::flatTo(const Target& t) { V3 way; locate(s, t, way); return flat(way, s.around.up).len(); }

void Autopilot::landing(Commands& cmd) { // the ship's landing computer does the flying, this only tells it where and points the nose
  const V3 up = s.around.up; double agl = s.around.agl; const Target& t = goal; bool spot = !here && t;
  if (s.landed) {
    if (spot && flatTo(t) > 60) { cmd.lift = 1; return; } // parked somewhere else: take off first
    return stop(!spot ? "Touchdown." : "Touchdown at " + t.name + ".");
  }
  if (s.mode != Mode::Hover) { auto no = s.setMode(Mode::Hover); if (!no.empty()) return stop(no); }
  s.throttle = 0; s.glide = Glide{false, {}}; if (spot) s.glide->spot = dirFromLatLon(t.site.lat, t.site.lon);
  if (agl < 60 || agl < -s.around.climb * 4) s.gearDown = true;
  if (V3 way; spot && (locate(s, t, way), way = flat(way, up), way.len() > 60)) point(way.unit(), cmd, &up);
}

Target bodyTarget(int b) { if (!b) return starTarget(0); Target t; t.type = Target::World; t.body = b; t.name = BODIES[b].name; return t; }
Target starTarget(int k) { Target t; t.type = Target::World; t.star = k; t.name = STARS[k].name; return t; }
Target skyTarget(const SightP& s) { Target t; t.type = Target::Sky; t.sight = s; t.name = s->name; return t; }
Target siteTarget(const Site& p) { Target t; t.type = Target::Place; t.body = p.body; t.name = p.name; t.site = p; return t; }
Target stationTarget() { Target t; t.type = Target::Station; t.body = EARTH; t.name = "Meridian Station"; return t; }
Target fixedOrbit(int b, double lat, double lon) {
  DayOrbit d = dayOrbit(b); Target t; t.type = Target::Circle; t.body = b; t.name = std::string(BODIES[b].name) + ", fixed orbit"; t.radius = d.radius; t.lat = d.natural ? 0 : lat; t.lon = lon; return t;
}
Target movingOrbit(const Ship& s, int b, double height, Tilt tilt) {
  V3 pole = s.sky.rot[b] * V3{0, 1, 0}, at = s.pos + s.sky.pos[s.ref] - s.sky.pos[b], axis = pole;
  if (tilt == Tilt::Poles) axis = cross(at, pole);
  if (tilt == Tilt::Here) { axis = cross(at, s.ref == b && s.vel.len2() > 1 ? s.vel : s.forward()); if (dot(axis, pole) < 0 && s.around.vSurf < 100) axis = -axis; }
  if (axis.len2() < 1e-6 * at.len2()) axis = pole;
  Target t; t.type = Target::Circle; t.body = b; t.name = std::string(BODIES[b].name) + ", orbit"; t.radius = BODIES[b].radius + height; t.axis = axis.unit(); return t;
}
