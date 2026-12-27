#include "ship.h"

static std::vector<double> run(int n, std::function<double(int)> f) { std::vector<double> v; for (int i = 0; i < n; i++) v.push_back(f(i)); return v; }
const std::vector<double> LEVELS[MODES] = {
  {5, 15, 40, 80, 150, 250, 400, 700, 1200, 2000}, // hover, m/s
  {1, 2.5, 5, 10, 15, 20, 30, 45, 60, 90},         // main engines, m/s2
  run(20, [](int i) { return 1e4 * std::pow(10 * C_LIGHT / 1e4, i / 19.); }), // light drive: up to ten times the speed of light
  run(10, [](int i) { return (i + 1) * 10 * C_LIGHT; }), run(10, [](int i) { return (i + 1) * 100 * C_LIGHT; }),
  run(10, [](int i) { return 1e4 * C_LIGHT * std::pow(1000, i / 9.); }), // star drive: up to ten million times, a minute to the nearest stars
};
static const V3 FEET[] = {{0, -3.05, -8.2}, {-4.1, -3.05, 4.6}, {4.1, -3.05, 4.6}};
static const V3 HULL[] = {{0, -.8, -13}, {0, -1.5, -4}, {0, -1.2, 11}, {-9, -.4, 7}, {9, -.4, 7}, {0, 2.6, 6}}; // should never touch the ground
static const V3 TWIST{.9, .6, 1.8}, SPIN{.75, .5, 1.5}; // turning effort in rad/s2 and fastest turn in rad/s: pitch, yaw, roll
static constexpr double HOVER_PUSH = 28, SIDE_PUSH = 9, WING = 165, SPAN = 20;

DayOrbit dayOrbit(int i) {
  const Body& b = BODIES[i]; double w = std::abs(b.spin[3]) * DEG / DAY, r = std::cbrt(b.gm / (w * w)); bool natural = r > b.radius * 1.05 && r < soi(i) * .6;
  return {natural ? r : std::min(b.radius * 1.6 + (b.air ? b.air->top : 0) * .3, b.radius + 2e7), natural};
}

void Ship::teleport(int r, const V3& p, const V3& v, const Q& q, double at) {
  if (r) goHome(0); // the planets are all at the Sun
  atEdge = false; ref = r; pos = p; vel = v; quat = q; omega = {}; t = at; throttle = 0; landed = false; crashed.clear(); hull = 100; skin = 280; heat = 0; cruiseSpeed = 0; still = 0;
  mode = Mode::Main; hold = Hold::Steady; keep.reset(); carried = {}; events.clear(); ride = {}; glide.reset(); guided = false; bool real = sys.real; sys = {}; sys.real = real;
  sky.t = NAN; sky.update(t); measure(); gear = gearDown ? 1 : 0;
}

void Ship::measure() {
  Around& a = around; const Body& b = body(); double r = pos.len();
  a.up = pos / (r > 0 ? r : 1);
  double R = b.radius;
  if (b.squash < 1) { double s = toBody(a.up).y; R = b.radius / std::sqrt(1 - s * s + s * s / (b.squash * b.squash)); } // gas planets are visibly flattened
  a.alt = r - R; V3 at = toBody(pos);
  groundKnown = b.kind == Kind::Rock && a.alt < std::max(60000., b.radius * .6) && ground(ref, at, g);
  a.agl = groundKnown ? a.alt - g.h : b.open() ? 1e9 : a.alt;
  a.inside = b.open() && a.alt < 0 ? r / R : 1;
  if (a.inside < 1) a.depth = insideOf(ref, a.inside); else a.depth.reset();
  a.surfaceVel = vel - airVelocity(); a.vSurf = a.surfaceVel.len(); a.climb = dot(a.surfaceVel, a.up);
  Weather w = airAt(ref, a.alt); a.density = w.density; a.pressure = w.pressure; a.kelvin = w.kelvin; a.sound = w.sound;
  a.wind = w.density > 0 && a.inside >= 1 ? sky.rot[ref] * windAt(ref, at, a.alt, t) : V3{};
  a.mach = w.density > 0 ? (a.surfaceVel - a.wind).len() / w.sound : 0;
  a.g = gravity(ref, pos, sky).len();
}

double Ship::orbitFloor(int i) const { const Body& b = BODIES[i]; return b.air ? b.air->top * (b.kind == Kind::Gas ? .6 : 1) : b.radius < 5e5 ? 1500 : 12000; }
double Ship::cruiseFloor(int i) const { // the autopilot goes down to where the air gets thick, but stays above the mountains
  static const std::vector<double> LOW = [] { std::vector<double> l; for (int k = 0; k < N_BODIES; k++) { double h = 0; if (const Body& b = BODIES[k]; b.air && b.kind == Kind::Rock) { h = 25000; while (h < b.air->top && airAt(k, h).density > 1) h += 500; } l.push_back(h); } return l; }();
  double top = orbitFloor(i); return guided && LOW[i] > 0 ? std::min(top, LOW[i]) : top;
}
std::string Ship::canCruise() const {
  if (landed) return "Take off first.";
  if (body().open()) return "";
  double min = cruiseFloor(ref);
  return around.alt < min ? "Climb above " + number(std::round(min / 1000)) + " km to use the light drive." : "";
}

std::string Ship::setMode(Mode m) {
  if (m == mode) return "";
  if (isLight(m)) {
    std::string no = canCruise(); if (!no.empty()) return no;
    keep.reset(); events.push_back({Event::ModeChange, 0});
    if (light()) { // change gear without slowing down
      throttle = clamp(throttle * limit() / LEVELS[(int)m][level[(int)m] - 1], throttle > .5 ? 1 : 0, 1); mode = m; return "";
    }
    cruiseSpeed = std::max(100., vel.len());
  }
  if (m == Mode::Hover && around.alt > std::max(120000., body().radius * .35)) return std::string("Too high to hover. Come closer to ") + body().name + ".";
  bool was = light(); keep.reset(); glide.reset(); ride = {}; mode = m; throttle = 0;
  if (was) leaveCruise();
  events.push_back({Event::ModeChange, 0}); return "";
}

// The light drive lets go of the ship in a circular orbit, or at rest far from any world.
void Ship::leaveCruise() {
  const Body& b = body(); double r = pos.len(); V3 up = pos / r; cruiseSpeed = 0;
  if (b.open() && r < b.radius * 1.001) { vel = airVelocity(); return; }
  if (r > soi(ref) * .5 && ref != 0) { vel = {}; return; }
  V3 f = flat(forward(), up);
  if (f.len2() < .01) f = cross(sky.omega[ref], pos);
  if (f.len2() < 1e-20) f = cross(V3{1, 0, 0}, up);
  vel = f.unit() * std::sqrt(b.gm / r);
}

bool Ship::quiet(const Commands& c) const { return throttle == 0 && c.lift == 0 && c.side == 0 && !c.boost && mode == Mode::Main && around.density < 1e-10 && around.agl > 4000; }

void Ship::step(double dt, Commands c) {
  events.clear(); carried = {}; double wasInside = around.inside;
  gear += clamp((gearDown ? 1 : 0) - gear, -std::abs(dt) / 2.2, std::abs(dt) / 2.2);
  if (!crashed.empty()) { fx.boost = false; return; }
  if (sys.real) { // empty tanks and hot coolant hold the engines back
    if (sys.fuel <= 0) { throttle = 0; c.boost = false; c.lift = std::min(c.lift, 0.); }
    if (sys.hot()) { c.boost = false; throttle = std::min(throttle, .55); }
  }
  fx.boost = c.boost;
  if (keep && (throttle > .02 || c.lift != 0 || c.side != 0 || c.boost || mode != Mode::Main)) { keep.reset(); events.push_back({Event::Adrift, 0}); }
  if (landed) parked(dt, c);
  else if (keep) { swing(dt, c); circle(dt); }
  else if (light()) cruise(dt, c);
  else {
    swing(dt, c);
    if (quiet(c) && dt > .05) coast(dt);
    else {
      double h = around.agl < 60 ? 1. / 240 : 1. / 100, t0 = t; int n = std::max(1, (int)std::ceil(dt / h));
      for (int i = 0; i < n && crashed.empty() && !landed; i++) push(dt / n, c, i + 1 == n || i % 8 == 7, t0 + dt * (i + 1) / n);
    }
  }
  sky.update(t);
  if (!keep && !landed) { changeRef(); changeStar(); }
  measure();
  if ((wasInside < 1) != (around.inside < 1)) events.push_back({Event::Enter, around.inside < 1 ? 1. : 0.});
  warm(std::abs(dt)); machinery(dt, c);
}

// Jumps to another moment. The ship keeps its place next to the world it is at.
void Ship::setTime(double at) {
  Q was = sky.rot[ref]; t = at; sky.update(t);
  if (landed) parked(0, {}); else if (keep && keep->fixed) circle(0);
  else if (ref && around.alt < std::max(3e5, body().radius * .2)) { Q q = sky.rot[ref] * was.inv(); pos = q * pos; vel = q * vel; quat = (q * quat).unit(); }
  changeRef(); measure();
}

void Ship::startKeep(bool fixed, std::optional<V3> axis) {
  if (light() || mode == Mode::Hover) setMode(Mode::Main);
  double r = pos.len(); DayOrbit day = dayOrbit(ref); throttle = 0; landed = false; hold = Hold::Steady; omega = {};
  V3 a = axis ? *axis : cross(pos, vel);
  if (a.len2() < 1e-6) a = sky.rot[ref] * V3{0, 1, 0};
  keep = Keep{fixed, !fixed || (day.natural && std::abs(r / day.radius - 1) < .002), r, toBody(pos), a.unit(), std::sqrt(body().gm / r) / r};
  circle(0);
}
void Ship::circle(double dt) {
  Keep& k = *keep;
  if (k.fixed) { Q was = sky.rot[ref].inv(); t += dt; sky.update(t); carried = sky.rot[ref] * was; pos = sky.rot[ref] * k.place; vel = airVelocity(); }
  else { t += dt; carried = Q::axis(k.axis, std::fmod(k.rate * dt, TAU)); pos = flat(carried * pos, k.axis).unit() * k.radius; vel = cross(k.axis, pos) * k.rate; }
  quat = (carried * quat).unit(); fx.main *= .9; fx.lift *= .9; gForce += (0 - gForce) * .1; dynamic = 0;
}

void Ship::changeRef() {
  V3 p = pos + sky.pos[ref]; int n = dominantBody(p, sky);
  if (n == ref || (soi(n) > soi(ref) && pos.len() < soi(ref) * 1.02)) return; // a little stickiness at the border
  pos = p - sky.pos[n]; vel += sky.vel[ref] - sky.vel[n];
  if (light()) vel = forward() * cruiseSpeed;
  ref = n;
}
void Ship::changeStar() { // between the stars: measure from the nearest one
  if (ref || pos.len() < 5 * AU) return;
  V3 p = STARS[sky.home].at() + pos / LIGHT_YEAR; int best = sky.home; double gap = pos.len() / LIGHT_YEAR * .8;
  for (size_t k = 0; k < STARS.size(); k++) if (double d = (STARS[k].at() - p).len(); d < gap) { gap = d; best = (int)k; }
  if (best == sky.home) return;
  pos -= sky.star(best); sky.move(best); sky.update(t); events.push_back({Event::NewStar, (double)best});
}

// ---- turning ----------------------------------------------------------------------------------------------

void Ship::swing(double dt, const Commands& c) { // turns in small steps, and by hand never so fast that nobody could steer
  bool hands = std::abs(c.pitch) + std::abs(c.yaw) + std::abs(c.roll) > .02; double all = std::min(std::abs(dt), hands ? .4 : 4.); int n = std::max(1, (int)std::ceil(all * 30 - .01)); for (int i = 0; i < n; i++) turn(all / n, c);
}
void Ship::turn(double dt, const Commands& c) {
  bool hands = std::abs(c.pitch) + std::abs(c.yaw) + std::abs(c.roll) > .02, assist = true; V3 goal{c.pitch * SPIN.x, -c.yaw * SPIN.y, -c.roll * SPIN.z};
  if (!hands) {
    if (auto d = holdDirection()) aim(*d, goal);
    else if (mode == Mode::Hover && fx.contact > 0 && throttle < .02 && c.lift <= 0) assist = false; // let the wheels find the slope
    else if (mode == Mode::Hover) level3(goal);
    else if (hold == Hold::Free) assist = false;
    else if (around.density > 1e-9) goal += quat.inv() * (cross(pos, vel) / pos.len2()); // follow the curve of the world
  } else if (mode == Mode::Hover && c.roll == 0) { // wings level while steering, banking gently into turns
    V3 u = quat.inv() * around.up; double bank = c.yaw * .3 * clamp(around.vSurf / 60, 0, 1);
    goal.z = clamp((std::atan2(-u.x, u.y) - bank) * 2.2, -1, 1);
  }
  for (int i = 0; i < 3; i++) { double max = TWIST[i] * (guided ? 3 : 1) * dt, d = hands || assist ? clamp(goal[i] - omega[i], -max, max) : 0; omega[i] += d; fx.rcs[i] = max > 0 ? d / max : 0; }
  double w = omega.len(); if (w > 1e-7) quat = (quat * Q::axis(omega / w, w * dt)).unit();
}
// Turn rates that swing the nose onto a direction and stop there.
void Ship::aim(const V3& dir, V3& out, const V3* up) const {
  V3 d = quat.inv() * dir; double off = std::acos(clamp(-d.z, -1, 1)), side = std::hypot(d.x, d.y);
  double k = guided ? 3 : 1, fast = guided ? 2 : 1, near = guided ? 5 : 2.6; // the autopilot swings the ship round faster
  auto rate = [&](double e, double acc, double max) { return sgn(e) * std::min({max * fast, std::sqrt(2 * acc * k * .55 * std::abs(e)), std::abs(e) * near}); };
  double px = side > 1e-6 ? d.y / side * off : off > 1 ? off : 0, py = side > 1e-6 ? -d.x / side * off : 0;
  out = {rate(px, TWIST.x, SPIN.x), rate(py, TWIST.y, SPIN.y), 0};
  if (up && off < .5) { V3 u = quat.inv() * *up; out.z = rate(std::atan2(-u.x, u.y), TWIST.z, SPIN.z * .6); }
}
void Ship::level3(V3& out) const {
  V3 u = quat.inv() * around.up; double roll = std::atan2(-u.x, u.y), pitch = std::atan2(-u.z, std::hypot(u.x, u.y));
  out.z = clamp(roll * 2, -.9, .9); out.x = throttle < .02 || around.agl < 25 ? clamp(-pitch * 1.6, -.5, .5) : 0;
}
std::optional<V3> Ship::holdDirection() const {
  V3 v = mode == Mode::Main && (around.alt > 40000 || !body().air) ? vel : around.surfaceVel;
  switch (hold) {
    case Hold::Prograde: case Hold::Retrograde: if (v.len2() < .25) return {}; return v.unit() * (hold == Hold::Prograde ? 1 : -1);
    case Hold::Out: return around.up;
    case Hold::In: return -around.up;
    case Hold::Level: { V3 f = flat(v.len2() > 100 ? v : forward(), around.up); if (f.len2() < 1e-6) return {}; return f.unit(); }
    case Hold::Target: return targetDir;
    default: return {};
  }
}

// ---- the landing computer ----------------------------------------------------------------------------------

// The speed over the ground that brings the ship to its spot soonest: fast for as long as possible, then one strong and even push that ends at the wheels.
V3 Ship::guide(const V3& rel, V3& brake) const {
  constexpr double DOWN = 90, SOFT = 55, ACROSS = 60, EASY = 50, SLOPE = .35; const V3& up = around.up; brake = {};
  if (glide->up) return up * std::min(6000., hottest(1.5e5));
  double h = std::max(0., around.agl - SHIP_REST), d = 0, out = 0; V3 way;
  if (glide->spot) { way = flat(sky.rot[ref] * *glide->spot, up) * pos.len(); d = way.len(); way *= 1 / std::max(d, 1e-9); }
  double low = h < 1.5 && d < 12 ? 0 : clamp(SLOPE * (d - 4), 0, 4500), climbs = low > 0 && low < 4500 ? SLOPE : 0; // stays above a slope that leads down to the spot
  if (d > .2) {
    out = slowTo(d, ACROSS, EASY) * clamp(h - .4, 0, 1); if (low > 3) out *= clamp(h / (low * .4), 0, 1);
    if (d > 300) out *= clamp((dot(flat(forward(), up).unit(), way) - .4) * 2, .1, 1); // nose first
  }
  double gap = h - low, fall = slowTo(gap, DOWN, SOFT), vz = (gap > 0 ? -.7 - fall : slowTo(-gap, ACROSS, EASY)) - climbs * out;
  V3 want = way * out + up * vz; double v = want.len(), steep = v > 1 ? clamp(-vz / v, 0, 1) : 0, top = hottest(1.5e5 + 3e5 * steep * steep); // flat to the wind the dark belly takes more heat
  brake = up * (clamp(-dot(rel, up) - climbs * out, 0, fall) * DOWN / (SOFT + fall)) - way * (clamp(dot(rel, way), 0, out) * ACROSS / (EASY + out));
  return v > top ? want * (top / v) : want;
}

// ---- engines, air and ground ---------------------------------------------------------------------------------

void Ship::push(double dt, const Commands& c, bool full, double at) {
  t = at; if (full) sky.update(t); else if (around.agl < 100) sky.turn(ref, t);
  Around& a = around; a.up = pos.unit(); const V3 up = a.up, g0 = gravity(ref, pos, sky), rel = vel - airVelocity();
  V3 felt; double kick = c.boost ? BOOST : 1, work = 0; // felt: everything except gravity
  // a lighter ship jumps harder when the machinery counts
  double light = sys.real ? (Systems::DRY + Systems::TANK) / sys.mass() : 1;
  if (mode == Mode::Main) {
    double th = c.boost ? BOOST : throttle, lim = limit() * light;
    fx.main += ease(6, dt) * (std::min(1., th) * (.35 + .65 * std::sqrt(limit() / 90)) - fx.main);
    felt = quat * V3{c.side * (mate ? 2 : SIDE_PUSH), c.lift * (mate ? 2 : 14), -th * lim}; work = th * limit() / 90; fx.lift = std::abs(c.lift) * .5;
    if (c.brake && (mate || a.agl < 20000)) { V3 slip = mate ? vel - mate->vel : rel; felt -= slip * clamp(SIDE_PUSH / std::max(slip.len(), 1e-3), 0, 1.5); }
  } else { // hover: the flight computer balances gravity and flies the speed you ask for
    V3 nose = forward(); double agl = body().open() ? 40000 : a.agl, top = limit() * kick, soft = std::max(6., 25 + agl * 1.1);
    V3 want = nose * ((c.boost ? 1 : throttle) * std::min(top, soft)) + quat * V3{1, 0, 0} * (c.side * std::min(20., 3 + agl * .2));
    double high = 2.5 + std::max(0., agl) * .22;
    double vz = c.lift * (c.lift > 0 ? clamp(high, 2.5, 260) * clamp(limit() / 150, 1, 4)
      : std::min({high, std::sqrt(60 * std::max(agl, 1.)) + 2.5, std::max(260 * clamp(limit() / 250, 1, 6), limit() < 1500 ? 0 : std::sqrt(60 * std::max(a.agl - 50000, 0.)))}));
    if (a.density > 0) vz = std::max(vz, -std::cbrt(9e4 / (1.74e-4 * std::sqrt(a.density / .9)))); // not so fast that thick air burns the hull
    double down = dot(want, up) + vz, floor = -(.9 + std::max(0., agl - SHIP_REST) * .42);
    if (down < floor) vz += floor - down; // always arrives softly
    want += up * vz;
    V3 brake; if (glide) want = guide(rel, brake);
    bool idle = throttle < .02 && c.lift <= 0 && c.side == 0 && agl < SHIP_REST + .35 && (!glide || dot(want, up) < 0);
    V3 need = (want - rel) * (idle ? 0 : glide ? 3 : 1.7); if (!idle) need += brake; double lim = glide ? 115 : HOVER_PUSH * (1 + std::min(2., limit() / 500)) * kick;
    if (glide && need.len() > lim) { double most = glide->up || dot(rel, up) < -30 ? lim : lim * .65, lift = clamp(dot(need, up), -most, most); V3 side = flat(need, up); need = up * lift + side * (std::min(side.len(), std::sqrt(lim * lim - lift * lift)) / std::max(side.len(), 1e-9)); } // stopping before the ground comes first
    if (need.len() > lim) need = need.unit() * lim;
    if (idle) need -= up * (.6 + a.g * .35);
    felt = need - g0;
    if (sys.real && sys.fuel <= 0) felt = {}; // nothing left to hold the ship up
    if (felt.len() > 3 * lim + a.g) felt = felt.unit() * (3 * lim + a.g);
    double fwd = std::max(0., dot(felt, nose)); work = felt.len() / 90;
    fx.main += ease(5, dt) * (clamp(fwd / 40 + throttle * .25, 0, 1) - fx.main); fx.lift += ease(8, dt) * (clamp(dot(felt, up) / std::max(a.g, 1.) * .45 + .15, .1, 1) - fx.lift);
  }
  sys.load += ease(4, dt) * (work - sys.load);
  if (sys.real && sys.fuel > 0) { sys.fuel = std::max(0., sys.fuel - felt.len() * sys.mass() / Systems::EXHAUST * dt); if (sys.fuel <= 0) events.push_back({Event::Empty, 0}); }

  if (full) { Weather w = airAt(ref, a.alt); a.density = w.density; a.pressure = w.pressure; a.sound = w.sound; } a.stalled = false;
  if (a.density > 1e-9) { // air: drag on every side, and lift from the wings and the flat belly
    V3 flow = rel - a.wind, p = quat.inv() * flow; double s = flow.len(), half = .5 * a.density * s / (sys.real ? sys.mass() : 62000), M = s / a.sound, sup = clamp((M - .8) / .4, 0, 1);
    double alpha = s > 1 ? std::atan2(-p.y, std::max(-p.z, 1e-6)) : 0; a.attack = alpha;
    // the air follows the wing up to about 18 degrees and then breaks away; above the speed of sound it cannot
    double broke = smooth(.32, .5, std::abs(alpha)) * (1 - sup); a.stalled = broke > .5 && s > 40;
    double lift = 4.2 - 2.4 * sup - 1.9 * broke, wave = 5 * std::exp(-sq((M - 1.06) / .16)); // the wall just below the speed of sound
    if (a.agl < SPAN) lift *= 1 + .22 * (1 - a.agl / SPAN);                                     // the ground under the wings carries too
    V3 f{-p.x * half * 90, -p.y * half * WING * lift, -p.z * half * (3.4 + 6 * sup + wave + gear * 6 + 14 * broke)};
    double most = s / dt / 2; if (f.len() > most) f = f.unit() * most; // no maths trick may push harder than it takes to stop the air
    if (mode != Mode::Hover) {
      felt += quat * f; double vane = clamp(half * 5, 0, 1.2) * dt; // the tail keeps the nose pointing into the wind
      if (s > 20) { omega.x += clamp(p.y / s, -1, 1) * vane * -.35; omega.y += clamp(p.x / s, -1, 1) * vane * -.6; }
      if (a.stalled) { omega.x -= .25 * dt; omega.z += std::sin(t * 7) * .5 * dt; } // the nose drops and the wings rock
    } else felt += quat * f * std::min(.06, 6 / std::max(f.len(), 1e-6)); // the engines push through even the thickest air
    dynamic = .5 * a.density * s * s;
  } else dynamic = 0;

  if (groundKnown && pos.len() - body().radius - g.h < 45) touch(dt, felt, rel, c);
  gForce += ease(9, dt) * (felt.len() / G0 - gForce); vel += (g0 + felt) * dt; pos += vel * dt;
}

// Springy landing legs, sliding friction, and damage when anything else touches.
void Ship::touch(double dt, V3& felt, const V3& rel, const Commands& c) {
  const Q& R = sky.rot[ref]; V3 twist, spin = quat * omega; int contacts = 0; double hit = 0;
  auto test = [&](V3 o, bool foot, double drop) {
    o.y += drop; o = quat * o; V3 p = pos + o;
    if (!ground(ref, R.inv() * p, g)) return;
    double deep = body().radius + g.h - p.len(); if (deep <= 0) return;
    V3 n = R * g.normal, vp = cross(spin, o) + rel; double into = -dot(vp, n);
    hit = std::max(hit, into); if (foot) contacts++; else if (into > 1.5) damage((into - 1.5) * 2.2, true);
    if (deep > 1.2) pos += n * (deep - 1.2);
    double force = std::max(0., std::min(deep, .8) * (foot ? 55 : 90) + into * (foot ? 11 : 13)); V3 slide = vp + n * into, f = n * force; double sl = slide.len();
    if (sl > 1e-4) f -= slide * (std::min(force * .85, sl / dt * .3) / sl);
    felt += f; twist += cross(o, f);
  };
  if (gear > .6) for (auto& f : FEET) test(f, true, (1 - gear) * 1.5);
  for (auto& h : HULL) test(h, false, 0);
  if (hit > 9) damage((hit - 9) * 4.5, false);
  if (hit > 38 && !invincible) crash("The ship hit the ground at " + number(hit) + " m/s.");
  if (contacts || hit > 0) {
    if (fx.contact == 0 && hit > .25) events.push_back({Event::Touchdown, hit});
    fx.contact = 1; twist = quat.inv() * twist; omega.x += twist.x * dt * .022; omega.y += twist.y * dt * .012; omega.z += twist.z * dt * .03; omega *= 1 - 2.2 * dt;
  } else fx.contact = 0;
  bool calm = contacts >= 2 && throttle < .02 && c.lift <= 0 && c.side == 0 && !c.boost && rel.len() < .45 && omega.len() < .08; // once calm the ship moves with the ground
  still = calm ? still + dt : 0; if (still > .35) park();
  ground(ref, toBody(pos), g);
}

void Ship::park() { landed = true; still = 0; sky.update(t); Q i = sky.rot[ref].inv(); parkPos = i * pos; parkQuat = i * quat; omega = {}; }
void Ship::parked(double dt, const Commands& c) {
  Q was = sky.rot[ref].inv(); t += dt; sky.update(t); const Q& rot = sky.rot[ref]; carried = rot * was;
  if (ground(ref, parkPos, g)) { // sit exactly on the ground as finer detail loads underneath
    double want = body().radius + g.h + SHIP_REST, l = parkPos.len(); parkPos *= 1 + (want - l) * (std::abs(want - l) < 60 ? .2 : 1) / l;
    V3 up = parkQuat * V3{0, 1, 0}; if (angleBetween(up, g.normal) < .7) parkQuat = (Q::between(up, mix(up, g.normal, .1).unit()) * parkQuat).unit();
  }
  pos = rot * parkPos; quat = (rot * parkQuat).unit(); vel = airVelocity(); fx.main *= .9; fx.lift *= .9; fx.rcs = {}; gForce += .1 * (around.g / G0 - gForce); fx.contact = 1; sys.load *= .97;
  if (c.lift > 0 || throttle > .02 || c.boost) { landed = false; if (mode != Mode::Hover && c.lift > 0) mode = Mode::Hover; pos += around.up * .02; events.push_back({Event::Liftoff, 0}); }
}

// ---- drifting --------------------------------------------------------------------------------------------------

// Only gravity: the longest steps that keep the orbit true (Runge-Kutta, with the worlds moving meanwhile).
void Ship::coast(double dt) {
  static Sky later, mid; fx.main *= .9; fx.lift *= .9; gForce *= .9; dynamic = 0; sys.load *= .95;
  double t0 = t, done = 0; sky.update(t0); bool lng = dt > 2; if (lng) later.update(t0 + dt), mid = sky;
  const Body& b = body(); double floor = b.kind == Kind::Star ? 0 : b.radius + (b.air ? b.air->top : 9000);
  while (done < dt - 1e-9) {
    double r = pos.len(), h = std::min(dt - done, std::max(.05, .012 * std::sqrt(r * r * r / b.gm)));
    auto at = [&](double f) -> const Sky& { if (!lng) return sky; double k = (done + h * f) / dt; for (int i = 0; i < N_BODIES; i++) mid.pos[i] = mix(sky.pos[i], later.pos[i], k); return mid; };
    V3 k1 = gravity(ref, pos, at(0)), k2 = gravity(ref, pos + vel * (h / 2), at(.5)), w2 = vel + k1 * (h / 2);
    V3 k3 = gravity(ref, pos + w2 * (h / 2), at(.5)), w3 = vel + k2 * (h / 2), k4 = gravity(ref, pos + w3 * h, at(1)), w4 = vel + k3 * h;
    pos += (vel + w2 * 2 + w3 * 2 + w4) * (h / 6); vel += (k1 + k2 * 2 + k3 * 2 + k4) * (h / 6); done += h; t = t0 + done;
    if (pos.len() < floor) break; // hand over to the careful integrator
  }
}

std::vector<V3> Ship::predict(double seconds, int steps, bool& hits) const {
  std::vector<V3> out; Sky s = sky; V3 p = pos, v = vel; const Body& b = body(); double left = seconds, since = 0, every = seconds / steps; hits = false; out.push_back(p);
  double floor = b.radius + (groundKnown ? g.h : 0);
  for (int n = 0; n < 4000 && left > 0; n++) {
    double r = p.len(), h = std::min(left, clamp(.03 * std::sqrt(r * r * r / b.gm), .05, every * 2));
    V3 k1 = gravity(ref, p, s), pm = p + v * (h / 2) + k1 * (h * h / 8); for (int i = 0; i < N_BODIES; i++) s.pos[i] += s.vel[i] * h;
    V3 k2 = gravity(ref, pm, s), pe = p + v * h + k2 * (h * h / 2), k4 = gravity(ref, pe, s);
    p += v * h + (k1 + k2 * 2) * (h * h / 6); v += (k1 + k2 * 4 + k4) * (h / 6); left -= h; since += h;
    if (since >= every) { out.push_back(p); since = 0; }
    if (p.len() < floor && b.kind == Kind::Rock) { out.push_back(p); hits = true; break; }
    if (p.len() > soi(ref) * 1.1) break;
  }
  return out;
}

// ---- light drive --------------------------------------------------------------------------------------------------

void Ship::cruise(double all, const Commands& c) {
  int n = std::max(1, (int)std::ceil(all * 30 - .01)); double dt = all / n;
  for (int i = 0; i < n; i++) {
    turn(dt, c);
    V3 nose = forward(), here = pos + sky.pos[ref]; double kick = c.boost ? BOOST : throttle, lim = INF; limitedBy = -1;
    for (int j = 0; j < N_BODIES; j++) { // slows down near worlds by itself, less when you fly away from them
      const Body& b = BODIES[j]; V3 d = here - sky.pos[j]; double l = d.len(), gap = l - b.radius, away = dot(d, nose) / std::max(l, 1.), hold = react() * (away > 0 ? 1 - .72 * away : 1);
      double cap = b.open() ? std::max(gap / hold, std::min(b.radius * .06, std::max(b.radius * .002, l / hold))) : std::max(1500., gap / hold);
      if (cap < lim) { lim = cap; limitedBy = j; }
    }
    if (V3 far = STARS[sky.home].at() * LIGHT_YEAR + here; far.len() > (REACH - 6) * LIGHT_YEAR) { // the ship cannot leave the neighbourhood of the Sun
      double out = dot(far.unit(), nose), left = REACH * LIGHT_YEAR - far.len(), cap = out > .02 ? std::max(0., left / react() / out) : INF; bool was = atEdge; if (cap < lim) { lim = cap; limitedBy = EDGE; } atEdge = out > .02 && left < .05 * LIGHT_YEAR; if (atEdge && !was) events.push_back({Event::Edge, 0});
    } else atEdge = false;
    double want = limit() * kick, goal = std::max(1., std::min(want, lim * (c.boost ? BOOST : 1))); if (want <= lim) limitedBy = -1;
    cruiseSpeed = std::max(1., cruiseSpeed) * std::pow(goal / std::max(1., cruiseSpeed), ease((goal > cruiseSpeed ? 1.5 : 3.2) * (guided ? 2.6 : 1), dt)); // equal ratios feel equally smooth
    if (goal <= 1.01 && cruiseSpeed < 30) cruiseSpeed = 0;
    vel = nose * cruiseSpeed; pos += (vel + ride) * dt; t += dt;
    double floor = body().radius + cruiseFloor(ref) * .8;
    if (!body().open() && pos.len() < floor) { pos = pos.unit() * floor; sky.update(t); measure(); mode = Mode::Main; throttle = 0; leaveCruise(); events.push_back({Event::ModeChange, 1}); break; }
  }
  sys.load += ease(3, all) * (.25 + .45 * throttle - sys.load); fx.main += (clamp(.4 + .5 * throttle, 0, 1) - fx.main) * .1; fx.lift *= .9; gForce *= .9; dynamic = 0;
}

// ---- heat, machinery and damage ---------------------------------------------------------------------------------------

void Ship::warm(double dt) {
  Around& a = around; double v = light() ? 0 : (a.surfaceVel - a.wind).len();
  heat = a.density > 0 && a.inside >= 1 ? 1.74e-4 * std::sqrt(a.density / .9) * v * v * v : 0; // Sutton and Graves
  if (a.depth) {
    skin += (a.depth->kelvin - skin) * ease(.5, std::min(dt, 5.)); for (double& p : sys.part) p = skin;
    if (!invincible && (ref == 0 || a.depth->bar > 50)) crash(ref == 0 ? "The ship evaporated in " + (sky.home ? std::string(body().name) : "the Sun") + "." : std::string(body().name) + "'s air crushed the ship. There is no ground here to land on.");
    return;
  }
  // every part of the skin meets the flow at its own angle, and glows its heat away
  V3 flow = quat.inv() * a.surfaceVel.unit(); double fast = a.vSurf > 1 && !light() ? 1 : 0, belly = -flow.y * fast, front = -flow.z * fast;
  double share[4] = {std::pow(clamp(front, 0, 1), 1.5) * 1.15 + .12, clamp(belly, 0, 1) * .95 + .1, clamp(front * .75 + belly * .35, 0, 1) + .08, clamp(-front, 0, 1) * .8 + .06};
  double sun = 3.828e26 / (4 * PI * sq(std::max(sunAway(), 1e6))) * .09, ambient = a.density > 1e-4 ? a.kelvin : 0;
  auto settle = [&](double T, double h) { double goal = std::max(std::pow((h + sun + 90) / (.85 * 5.67e-8), .25), ambient); return T + (goal - T) * ease(goal > T ? .5 : .12, std::min(dt, 5.)); };
  for (int i = 0; i < 4; i++) sys.part[i] = settle(std::min(sys.part[i], 3000.), heat * share[i]);
  skin = settle(std::min(skin, 3000.), heat);
  double safe = 1450 + 850 * clamp(belly * 1.7 + .15, 0, 1); // the dark belly is a heat shield; the white top is not
  if (skin > safe && !invincible) {
    hull -= (skin - safe) / 100 * 1.2 * std::min(dt, 1.); events.push_back({Event::Heat, skin});
    if (hull <= 0) crash("The hull burned through. Keep the dark belly towards the flow, and slow down higher up.");
  }
}

void Ship::machinery(double dt, const Commands& c) {
  double ad = std::min(std::abs(dt), 3600.), sunD = std::max(sunAway(), 1e8), near = 1361 * sq(AU / sunD);
  // reactor heat in, radiators and air out
  double in = 26 * sys.load * (c.boost ? 1.5 : 1) + 1.1 + near * 2.2e-4, out = 21.5 * std::pow(sys.coolant / 1000, 4) + around.density * std::sqrt(std::max(around.vSurf, 1.)) * (sys.coolant - around.kelvin) * 4e-4; bool was = sys.hot();
  double goal = clamp(sys.coolant + (in - out) * std::min(ad, 1.) * 1.6, 200, 1600); sys.coolant += (goal - sys.coolant); if (ad > 60) sys.coolant += (420 - sys.coolant) * ease(.01, ad);
  if (sys.hot() && !was && sys.real) events.push_back({Event::Hot, sys.coolant});
  // on the ground the ship makes reaction mass from ice and air, faster at a base
  sys.refuel = 0;
  if (landed || mate) {
    double r = body().air && ref != 27 ? 14 : body().albedo > .3 ? 9 : 3; if (g.size > 0 && landed) for (auto& s : SITES) if (s.base && s.body == ref && angleBetween(dirFromLatLon(s.lat, s.lon), toBody(pos)) * body().radius < 60) r = 160;
    if (mate && (mate->pos - pos).len() < 60) r = 160; else if (mate) r = 0;
    if (sys.fuel < Systems::TANK) { sys.refuel = r; double f = std::min(Systems::TANK, sys.fuel + r * std::max(dt, 0.)); if (f >= Systems::TANK) events.push_back({Event::Refuelled, 0}); sys.fuel = f; }
  }
  sys.rate = around.inside < 1 ? 0 : doseRate(ref, toBody(pos), around.alt, sunD, around.density); sys.dose += sys.rate * std::abs(dt) / 3600;
  // Einstein: moving clocks and clocks deep in gravity run slow. The light drive carries its own space along, so only gravity counts there
  double v = light() ? 0 : (vel + sky.vel[ref] - sky.vel[EARTH]).len(), phi = body().gm / std::max(pos.len(), body().radius * .5);
  sys.clock += dt * (.5 * sq(std::min(v / C_LIGHT, .9)) + phi / sq(C_LIGHT) - 6.95e-10);
}

void Ship::damage(double n, bool scrape) { if (invincible) return; hull -= n; if (scrape) events.push_back({Event::Scrape, n}); if (hull <= 0) crash("The hull broke apart on the ground."); }
void Ship::crash(const std::string& why) { if (!crashed.empty() || invincible) return; crashed = why; hull = 0; events.push_back({Event::Crash, 1}); }
