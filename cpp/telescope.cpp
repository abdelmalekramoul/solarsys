#include "telescope.h"
static const double WIDE = std::tan(30 * DEG); // half the width of the view at magnification 1
constexpr double STAND = 120, RUSH = 4.2;       // a far world is drawn from this many radii away with a wider lens: the same picture, without rounding errors. The zoom never runs faster than RUSH powers of e each second
static Q frame(const V3& f) { return facing(f, std::abs(f.y) > .985 ? V3{1, 0, 0} : V3{0, 1, 0}); }

double Telescope::half() const { return WIDE / power; }
double Telescope::most() const { const Sight* s = sight(); if (!s) return WORLDS; const std::string& k = s->shape; return clamp(fitting * (k == "star" ? 3 : k == "hole" ? 4 : k == "sky" ? 200 : 60), 1e4, MOST); }
void Telescope::point(const Target& t) {
  std::string was = target.name; bool had = !!target; target = t; panX = panY = slide = anchorX = anchorY = 0; centring = false; autoPower = tracking = true;
  if (const Sight* s = sight()) { if (had && was != t.name) power = std::min(power, 1.6); infrared = false; for (auto* n : {"Sagittarius A*", "S2", "Pistol Star", "Westerlund 1", "Stephenson 2 DFK 1"}) infrared |= s->id == n; } // starts from the wide sky and dives in. Dust hides these from our eyes
  else { infrared = false; power = std::min(power, WORLDS); focus = focus > .5 ? .12 : .88; } // a new distance: the picture has to be found again
}
void Telescope::follow(const Target& t, const V3& dir) { bool ir = infrared; double p = power, w = want, z = dot(look, dir); point(t); infrared = ir; power = p; want = w; panX = -dot(dir, right) / z; panY = -dot(dir, up) / z; centring = true; autoPower = false; }
void Telescope::zoomBy(double k, double x, double y) { want = clamp(want * k, 1, most()); autoPower = false; bool in = std::hypot(x, y) < 1.02; anchorX = in ? x : 0; anchorY = in ? y : 0; }
bool Telescope::project(const V3& d, double& x, double& y) const { double z = dot(look, d); if (z <= 0) return false; x = dot(right, d) / z / half(); y = dot(up, d) / z / half(); return true; }
double Telescope::fit(const Ship& s) const { // shows the whole target, with room around it
  if (const Sight* q = sight()) { const std::string& k = q->shape; double room = k == "star" ? 2.6 : k == "hole" ? .8 : k == "ball" ? .62 : k == "group" ? .8 : k == "disc" ? .95 : k == "sky" ? 1.1 : 1.16; return clamp(WIDE * far / (q->radius * room), 1, MOST); }
  const Body& B = BODIES[target.body]; double size = target.type == Target::World ? B.radius * (target.body == SATURN ? 2.5 : 1.35) : target.type == Target::Station ? 110 : target.type == Target::Place ? (target.body == s.ref ? 6000 : B.radius * .12) : B.radius; return clamp(WIDE * far / size, 1, WORLDS);
}
void Telescope::shift(double x, double y) { if (tracking) { panX += x; panY += y; } else look = frame(look) * V3{x, y, -1}.unit(); } // by tangents of the angle
void Telescope::update(const Ship& s, double dt, double dx, double dy, double height, double aspect, const std::function<double(const Target&, V3&)>& bearing, CameraState& cam) {
  const Target& t = target; const Sight* q = sight(); far = std::max(1., bearing(t, toTarget)); fitting = fit(s); if (autoPower) { want = fitting; anchorX = anchorY = 0; }
  double was = half(), step = (std::log(want) - std::log(power)) * ease(q ? 3.2 : 5, dt), fast = RUSH * dt * (q ? 1 : 4); power *= std::exp(clamp(step, -fast, fast)); double px = 2 * half() / height; bool moved = dx || dy;
  if (moved) { shift(-dx * px, dy * px); centring = false; } if (anchorX || anchorY) shift(anchorX * (was - half()), anchorY * (was - half())); // what is under the fingers stays there
  if (centring) { double k = 1 - ease(4, dt); panX *= k; panY *= k; if (std::hypot(panX, panY) < half() * 1e-4) centring = false; }
  if (tracking) { look = frame(toTarget) * V3{panX, panY, -1}.unit(); if (moved && std::hypot(panX, panY) > .9) tracking = false; } // far from the target you are on your own
  Q aim = frame(look); right = aim * V3{1, 0, 0}; up = aim * V3{0, 1, 0};
  sharp = q ? .5 : .5 + .2 * std::sin(std::log10(far) * 1.3) + .14 * std::sin(std::log10(power) * 2.1); // a real eyepiece has to move for every distance; for the stars it stays in one place
  if (autoFocus) { double d = std::min(dt, .05); slide += ((sharp - focus) * 46 - slide * 8.5) * d; focus = clamp(focus + slide * d, 0, 1); } else slide = 0;

  const Body& B = BODIES[t.body]; V3 c = s.sky.pos[t.body] - s.sky.pos[s.ref] - s.pos; double D = c.len(), radius = B.radius; if (q) { c = toTarget; D = far; radius = q->radius; } else c = c.unit();
  double stand = !q && t.body == 0 && D < radius * 400 && blocked(s) != s.ref ? D : std::min(D, radius * STAND), k = D / stand, ahead = dot(look, c), h = half() * k; V3 side = look - c * ahead; double l = side.len(), off = ahead > 0 ? l / ahead : 9, disc = q && q->shape == "star" ? radius / D / half() * height / 2 : 0; // off: tangent of the angle away from the middle of the world; disc: radius on the picture, pixels
  V3 seen; if (q ? disc > .4 : t.type != Target::Station && t.body != s.ref && h < .7 && off * k < .7) {
    widen = k; cam.ref = t.body; cam.pos = q ? (q->at - STARS[s.sky.home].at()) * LIGHT_YEAR - s.sky.pos[0] - c * stand : c * -stand; V3 f = c; if (l > 1e-15) f = (f + side / l * std::min(off * k, 3.)).unit(); cam.quat = frame(f); seen = f; // the angle away from the middle grows as much as the view does
  } else { widen = 1; cam.ref = s.ref; cam.pos = s.pos + s.around.up * 5; cam.quat = aim; seen = look; }
  cam.fov = clamp(2 * std::atan(half() * widen) / DEG, 1e-7, 80); warm += (infrared - warm) * ease(6, dt); if (std::abs(warm - infrared) < .01) warm = infrared;

  double show = widen >= 3 && !q ? 1 : 1 - clamp((field() / DEG - 4) / 5, 0, 1); World::Gaze g{q ? -1 : t.body, seen, std::atan(std::tan(cam.fov * DEG / 2) * std::hypot(1, aspect))}; g.filter = !q && widen > 1; g.only = q && show == 1;
  g.sky = {{right, up, look, half() * aspect, half(), STARS[s.sky.home].at() + (s.pos + s.sky.pos[s.ref]) / LIGHT_YEAR}, show, warm}; if (disc > .4) g.ball = World::Gaze::Ball{c * (stand / radius * World::Gaze::BALL), q->T, std::fmod(q->id.size() * 1.7 + radius * 1e-7, TAU), smooth(.4, 1.6, disc), smooth(1, 12, disc)}; gaze = g;
}
int Telescope::blocked(const Ship& s) const {
  for (int i = 0; i < N_BODIES; i++) { if (i == target.body && target.type == Target::World) continue; V3 a = s.sky.pos[i] - s.sky.pos[s.ref] - s.pos; double along = dot(a, toTarget); if (along <= 0 || along > far - (i == target.body ? BODIES[i].radius * .02 : 0)) continue; if ((a - toTarget * along).len() < BODIES[i].radius * .998) return i; } return -1;
}
