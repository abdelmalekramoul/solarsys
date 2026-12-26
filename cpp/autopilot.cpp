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
  V3 to; goal = t; here = false; drive = locate(s, t, to) > .02 * LIGHT_YEAR ? Mode::Star : s.light() ? s.mode : Mode::Super; const Body& b = BODIES[t.body];
  if (t.type == Target::Circle && !b.open() && t.radius < b.radius + s.cruiseFloor(t.body)) return "That orbit is too low.";
  if (t.type == Target::World && s.ref == t.body && same(s, t, s.ref) && !s.landed && s.around.alt < b.radius * 1.2 && !s.light()) {
    if (s.mode == Mode::Hover || s.around.alt < s.cruiseFloor(t.body)) { phase = Climb; return ""; }
    return "You are already at " + t.name + ".";
  }
  phase = s.canCruise().empty() ? Turn : Climb;
  if (phase == Turn && s.mode == Mode::Hover && s.body().open()) s.setMode(drive);
  V3 a; if (t.type == Target::Place && t.body == s.ref && s.around.alt < std::max(60000., b.radius * .1) && locate(s, t, a) < 60000) phase = Descend;
  return "";
}
std::string Autopilot::landHere() {
  if (s.landed) return "You are already on the ground.";
  if (s.body().open()) return std::string(s.body().name) + " has no ground to land on.";
  if (s.light() || s.around.alt > std::max(60000., s.body().radius * .1)) { // still in space: fly down to the ground straight below
    Site p; p.id = "here"; p.name = s.body().name; p.body = s.ref; p.base = false; latLonFromDir(s.toBody(s.pos).unit(), p.lat, p.lon); return goTo(siteTarget(p));
  }
  std::string no = s.setMode(Mode::Hover); if (!no.empty()) return no;
  here = true; goal = {}; phase = Land; return "";
}

double Autopilot::point(const V3& dir, Commands& c, const V3* up) { // steers with the stick; returns the angle still to go
  V3 r; s.aim(dir, r, up); c.pitch = r.x / .75; c.yaw = -r.y / .5; c.roll = -r.z / 1.5;
  if (std::abs(c.pitch) + std::abs(c.yaw) + std::abs(c.roll) < .021) c.yaw = .021;
  return angleBetween(s.forward(), dir);
}
double Autopilot::course(const Target& t, V3& out) { // bends the course around any world that is in the way
  double far = locate(s, t, out); out *= 1 / far;
  for (int i = 0; i < N_BODIES; i++) {
    bool own = same(s, t, i); const Body& B = BODIES[i]; V3 c = s.sky.pos[i] - s.sky.pos[s.ref] - s.pos; double l = c.len(), safe = B.radius * (i == 0 ? (own ? 1.3 : 2.5) : 1.12) + (own ? 0 : 30000);
    if ((own && t.type == Target::World) || l > far * 1.001 + (own ? B.radius : 0)) continue;
    c *= 1 / l; double half = l > safe ? std::asin(safe / l) : PI / 2 + .12, off = angleBetween(out, c);
    if (own && off < half && far < l) continue; // for a place on this world's near side the straight line is fine
    if (off < half) { V3 side = flat(out, c); if (side.len2() < 1e-10) side = cross(V3{0, 1, 0}, c); out = c * std::cos(half) + side.unit() * std::sin(half); }
  }
  return far;
}

void Autopilot::update(Commands& cmd) {
  if (!on()) return;
  if (!s.crashed.empty()) return stop();
  const Target t = goal; int top = (int)LEVELS[(int)s.mode].size();
  if (phase == Climb) {
    bool can = s.canCruise().empty();
    if (can || (!s.landed && s.mode == Mode::Main && s.around.alt > s.cruiseFloor(s.ref))) { phase = Turn; return; }
    if (s.landed) { cmd.lift = 1; return; }
    if (s.mode != Mode::Hover) { auto bad = s.setMode(Mode::Hover); if (!bad.empty()) return stop(bad); }
    s.level[0] = (int)LEVELS[0].size(); s.gearDown = s.around.agl < 60;
    if (s.around.agl < 250) { cmd.lift = 1; s.throttle = 0; return; } // up first, then tip the nose to the sky and go
    double off = point((s.around.up + flat(s.forward(), s.around.up).unit() * .35).unit(), cmd); s.throttle = off < .5 ? 1 : 0; cmd.lift = off < .5 ? 0 : 1;
  } else if (phase == Turn) {
    if (!t) return stop();
    if (s.mode == Mode::Hover && !s.body().open()) s.setMode(Mode::Main);
    s.throttle = 0; V3 a; course(t, a);
    if (point(a, cmd) < .06) phase = s.setMode(drive).empty() ? Travel : Climb;
  } else if (phase == Travel) {
    if (!t) return stop();
    if (!s.light()) return stop("Light drive switched off.");
    V3 a; double far = course(t, a), off = point(a, cmd); s.lv() = top; const Body& B = BODIES[t.body]; bool there = s.ref == t.body && same(s, t, s.ref); double R = radius(t), slow = 6e5 / s.limit(); // barely moving while the nose swings round
    s.throttle = off > .35 ? slow : off > .05 ? .2 : 1;
    if (t.type == Target::World && t.body == SATURN && far < R * 400) { // stop above the sunlit side of the rings, clear of them
      V3 pole = s.sky.rot[t.body] * V3{0, 1, 0}, spot = flat(s.pos + s.sky.pos[s.ref] - s.sky.pos[t.body], pole).unit(); double sunny = dot(pole, s.sky.pos[t.body]) < 0 ? 1 : -1;
      V3 to = (spot + pole * (sunny * .42)).unit() * (R * 3.1) + s.sky.pos[t.body] - s.sky.pos[s.ref] - s.pos; double gap = to.len(), o = point(to / gap, cmd);
      s.throttle = o > .35 ? slow : std::min(1., std::max(2000., gap / s.react()) / s.limit());
      if (gap < R * .02) { arrive(); s.hold = Hold::In; stop("Arrived at Saturn. You are in orbit above the rings."); }
    } else if (t.type == Target::World) { // glide to the parking height instead of the surface
      double halt = R + std::max(s.cruiseFloor(t.body) * 1.6, R * (B.kind == Kind::Star ? .8 : .32)), gap = far - halt; s.throttle = std::min(s.throttle, std::max(400., gap / s.react()) / s.limit());
      if (gap < std::max(1500., R * .004) || (s.around.alt + R < halt && there)) { arrive(); stop("Arrived at " + t.name + ". You are in orbit."); }
    } else if (t.type == Target::Circle) {
      if (!t.axis && s.ref == t.body && far < t.radius) s.ride = cross(s.sky.omega[t.body], gate(s, t)); // a fixed place moves with the turning world
      s.throttle = std::min(s.throttle, std::max(300., far / s.react()) / s.limit());
      if (far < std::max(400., t.radius * 2e-5) && s.ref == t.body) {
        s.setMode(Mode::Main); s.pos = gate(s, t); s.startKeep(!t.axis, t.axis); if (!t.axis) s.hold = Hold::In;
        stop(t.axis ? std::string("In orbit around ") + B.name + "." : std::string("Holding still above one place on ") + B.name + ".");
      }
    } else if (t.type == Target::Station) { // ride along with the station and close the gap at a pace that shrinks with it
      if (!s.mate) { if (s.ref == t.body && s.around.alt < 3e6) return stop("The station is out of reach."); s.throttle = std::min(s.throttle, std::max(400., far - 7.5e6) / s.react() / s.limit()); return; }
      s.ride = s.mate->vel; double gap = far - 420; s.throttle = std::min(s.throttle, std::max(12., gap / s.react()) / s.limit());
      if (gap < 15) { V3 v = s.mate->vel; s.setMode(Mode::Main); s.vel = v; stop("You are beside the station and moving with it. Dock by hand."); }
    } else if (s.ref == t.body) { // stop above the site
      double floor = s.cruiseFloor(t.body); V3 over = siteDir(s, t) * (R + floor * 1.25) - s.pos; double gap = over.len();
      if (gap < std::max(R * 1.5, floor * 6)) { double o = point(over / gap, cmd); s.throttle = o > .5 ? slow : std::min(1., std::max(300., gap / s.react()) / s.limit()); }
      if (gap < std::max(2500., floor * .12) || (s.around.alt < floor * 1.3 && gap < floor * 1.5)) {
        s.setMode(Mode::Main); s.vel = s.airVelocity(); auto no = s.setMode(Mode::Hover); if (!no.empty()) return stop(no); phase = Descend;
      }
    }
  } else landing(cmd);
}

double Autopilot::flatTo(const Target& t) { locate(s, t, way); way = flat(way, s.around.up); return way.len(); }

void Autopilot::landing(Commands& cmd) {
  const V3 up = s.around.up; double agl = s.around.agl; const Target& t = goal;
  if (s.landed) {
    if (!here && t && flatTo(t) > 60) { cmd.lift = 1; return; } // parked somewhere else: take off first
    return stop(here || !t ? "Touchdown." : "Touchdown at " + t.name + ".");
  }
  if (s.mode != Mode::Hover) { auto no = s.setMode(Mode::Hover); if (!no.empty()) return stop(no); }
  s.level[0] = (int)LEVELS[0].size(); if (agl < 220) s.gearDown = true;
  double far = 0; way = {}; if (!here && t) far = flatTo(t);
  V3 nose = s.forward(); double soft = std::min(s.limit(), std::max(6., 25 + agl * 1.1));
  if (far > 60) {
    V3 dir = way / far; double off = std::acos(clamp(dot(flat(nose, up).unit(), dir), -1, 1)); point(dir, cmd, &up);
    double v = std::min({2000., std::sqrt(18 * far) * .8, 20 + agl * .9}); s.throttle = off < .4 ? clamp(v / soft, 0, 1) : 0;
    double wish = std::max(40., std::min(far * .5, 60000.)); cmd.lift = agl < 0 ? 1 : clamp((wish - agl) / std::max(60., wish * .35), -1, .7); // glide slope of about one to three
  } else { // last metres: slide sideways onto the spot and let the computer bring us down
    s.throttle = 0;
    if (far > 1.5) {
      cmd.side = clamp(dot(way, s.quat * V3{1, 0, 0}) / 12, -1, 1); double fwd = dot(way, nose); s.throttle = clamp(fwd / 14, 0, 1) * clamp(6 / soft, 0, 1);
      if (fwd < -4 && agl > 12) point(way.unit(), cmd, &up);
    }
    if (agl < SHIP_REST + .8) { cmd.side = 0; s.throttle = 0; }
    cmd.lift = agl > SHIP_REST + .3 ? -1 : 0;
  }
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
