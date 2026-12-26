#include "astro.h"
#include <cstdarg>
#include "orbits.inc.h"

int bodyIndex(const std::string& id) { for (int i = 0; i < N_BODIES; i++) if (id == BODIES[i].id) return i; return -1; }
const int EARTH = 3, MOON = 4, JUPITER = 10, SATURN = 15;
const HeightInfo* heightInfo(const std::string& id) { for (int i = 0; i < N_HEIGHTS; i++) if (id == HEIGHTS[i].id) return &HEIGHTS[i]; return nullptr; }
const Site& siteById(const std::string& id) { for (auto& s : SITES) if (s.id == id) return s; return SITES[0]; }

static const double EPS = 23.4392911 * DEG, CE = std::cos(EPS), SE = std::sin(EPS);
V3 fromEquatorial(double x, double y, double z) { return {x, -SE * y + CE * z, -(CE * y + SE * z)}; }
V3 dirFromLatLon(double lat, double lon) { double a = lat * DEG, o = lon * DEG; return {std::cos(a) * std::cos(o), std::sin(a), -std::cos(a) * std::sin(o)}; }
void latLonFromDir(const V3& d, double& lat, double& lon) { lat = std::asin(clamp(d.y / d.len(), -1, 1)) / DEG; lon = std::atan2(-d.z, d.x) / DEG; }

static double solveKepler(double M, double e) {
  M -= TAU * std::round(M / TAU);
  double E = M + e * std::sin(M);
  for (int i = 0; i < 12; i++) { double d = (E - e * std::sin(E) - M) / (1 - e * std::cos(E)); E -= d; if (std::abs(d) < 1e-13) break; }
  return E;
}

static V3 heliocentric(const Elements& P, double t) {
  double T = t / DAY / 36525, v[6];
  for (int i = 0; i < 6; i++) v[i] = P.k[i] + P.d[i] * T;
  // the two asteroids are known from January 2022: move them back with their own mean motion
  if (!strcmp(P.id, "ceres")) v[3] += 291.3755 + 153.905 - .21428 * (2459600.5 - J2000);
  if (!strcmp(P.id, "vesta")) v[3] += 7.0315 + 254.8252 - .27154 * (2459600.5 - J2000);
  double a = v[0] * AU, e = v[1], inc = v[2] * DEG, E = solveKepler(std::fmod(v[3] - v[4], 360.) * DEG, e);
  double x = a * (std::cos(E) - e), y = a * std::sqrt(1 - e * e) * std::sin(E), w = (v[4] - v[5]) * DEG, O = v[5] * DEG;
  double cw = std::cos(w), sw = std::sin(w), cO = std::cos(O), sO = std::sin(O), ci = std::cos(inc), si = std::sin(inc);
  double X = (cw * cO - sw * sO * ci) * x + (-sw * cO - cw * sO * ci) * y, Y = (cw * sO + sw * cO * ci) * x + (-sw * sO + cw * cO * ci) * y;
  return {X, sw * si * x + cw * si * y, -Y};
}

static V3 moonFromEarth(double t) {
  // clocks on the wall run 69 seconds behind the even time that orbits follow, because the Earth's spin is slowing
  double T = (t + 69.2) / DAY / 36525, E = 1 - .002516 * T;
  double Lp = 218.3164477 + 481267.88123421 * T, D = (297.8501921 + 445267.1114034 * T) * DEG, M = (357.5291092 + 35999.0502909 * T) * DEG;
  double Mp = (134.9633964 + 477198.8675055 * T) * DEG, F = (93.272095 + 483202.0175233 * T) * DEG, l = 0, r = 385000560, b = 0;
  for (auto& q : MOON_LR) { double a = q[0] * D + q[1] * M + q[2] * Mp + q[3] * F, k = q[1] == 0 ? 1 : std::abs(q[1]) > 1.5 ? E * E : E; l += k * q[4] * std::sin(a); r += k * q[5] * std::cos(a); }
  for (auto& q : MOON_B) b += (q[1] != 0 ? E : 1) * q[4] * std::sin(q[0] * D + q[1] * M + q[2] * Mp + q[3] * F);
  double A1 = (119.75 + 131.849 * T) * DEG, L = Lp * DEG;
  l += 3958 * std::sin(A1) + 1962 * std::sin(L - F) + 318 * std::sin((53.09 + 479264.29 * T) * DEG);
  b += -2235 * std::sin(L) + 382 * std::sin((313.45 + 481266.484 * T) * DEG) + 175 * (std::sin(A1 - F) + std::sin(A1 + F)) + 127 * std::sin(L - Mp) - 115 * std::sin(L + Mp);
  // the theory uses the equinox of date: take out precession to land on J2000 axes
  double lon = std::fmod(Lp + l * 1e-6 - 1.396971 * T, 360.) * DEG, lat = (b * 1e-6 - .0130564 * T * std::sin((174.876 - Lp - l * 1e-6) * DEG)) * DEG;
  return {r * std::cos(lat) * std::cos(lon), r * std::sin(lat), -r * std::cos(lat) * std::sin(lon)};
}

static void axes(int i, double t, V3& X, V3& Y, V3& Z) {
  const Body& b = BODIES[i];
  double d = t / DAY, ra = b.spin[0], dec = b.spin[1], W = b.spin[2] + std::fmod(b.spin[3] * d, 360.);
  if (i == MOON) { // the Moon nods and sways: libration
    double E1 = (125.045 - .0529921 * d) * DEG, E2 = (250.089 - .1059842 * d) * DEG, E3 = (260.008 + 13.0120009 * d) * DEG, E4 = (176.625 + 13.3407154 * d) * DEG;
    ra += -3.8787 * std::sin(E1) - .1204 * std::sin(E2) + .07 * std::sin(E3); dec += 1.5419 * std::cos(E1) + .0239 * std::cos(E2) - .0278 * std::cos(E3);
    W += 3.561 * std::sin(E1) + .1208 * std::sin(E2) - .0642 * std::sin(E3) + .0158 * std::sin(E4);
  }
  double a = ra * DEG, D = dec * DEG, c = std::cos(W * DEG), s = std::sin(W * DEG);
  Y = fromEquatorial(std::cos(D) * std::cos(a), std::cos(D) * std::sin(a), std::sin(D));
  X = fromEquatorial(-std::sin(a), std::cos(a), 0);
  Z = cross(Y, X); X = (X * c + Z * s).unit(); Z = cross(X, Y).unit();
}
Q orientation(int i, double t) { V3 X, Y, Z; axes(i, t, X, Y, Z); return Q::basis(X, Y, Z); }

static const Elements* ELEMENTS[N_BODIES]; // found on first use
static const Elements& elementsOf(int i) { if (!ELEMENTS[i]) for (auto& p : PLANETS) if (!strcmp(p.id, BODIES[i].id)) ELEMENTS[i] = &p; return *ELEMENTS[i]; }

V3 relativeToParent(int i, double t) {
  const Body& b = BODIES[i];
  if (b.parent < 0) return {};
  if (i == MOON) return moonFromEarth(t);
  if (b.orbit > 0) { V3 X, Y, Z; axes(i, t, X, Y, Z); return X * -b.orbit; } // locked: longitude 0 faces the planet
  V3 p = heliocentric(elementsOf(i), t);
  return i == EARTH ? p - moonFromEarth(t) / 82.30057 : p; // the elements describe the Earth-Moon balance point
}
V3 positionAt(int i, double t) { V3 p; for (; i > 0; i = BODIES[i].parent) p += relativeToParent(i, t); return p; }

void Sky::turn(int i, double at) { rot[i] = orientation(i, at); }
void Sky::update(double at) {
  if (at == t) return;
  t = at;
  const double h = 8;
  for (int i = 0; i < N_BODIES; i++) {
    int p = BODIES[i].parent;
    pos[i] = relativeToParent(i, t); if (p == 0 && home) pos[i] += star(0); vel[i] = (relativeToParent(i, t + h) - relativeToParent(i, t - h)) / (2 * h);
    if (p > 0) { pos[i] += pos[p]; vel[i] += vel[p]; }
    rot[i] = orientation(i, t); omega[i] = rot[i] * V3{0, 1, 0} * (BODIES[i].spin[3] * DEG / DAY);
  }
}

static constexpr double SUN_GM = 1.32712440018e20;
double soi(int i) {
  static double S[N_BODIES] = {0};
  if (!S[0]) {
    for (int k = 1; k < N_BODIES; k++) {
      const Body& b = BODIES[k];
      double a = b.orbit > 0 ? b.orbit : elementsOf(k).k[0] * AU;
      S[k] = std::max(a * std::pow(b.gm / (b.parent ? BODIES[b.parent].gm : SUN_GM), .4), b.radius * 3); // tiny moons get a generous bubble
    }
    S[0] = INF;
  }
  return S[i];
}
int dominantBody(const V3& p, const Sky& sky) {
  int best = 0;
  for (int i = 1; i < N_BODIES; i++) if ((p - sky.pos[i]).len() < soi(i) && soi(i) < soi(best)) best = i;
  return best;
}

static double bulge(int i) {
  const char* id = BODIES[i].id;
  static const struct { const char* id; double j2; } J[] = {{"earth", 1.08263e-3}, {"mars", 1.96045e-3}, {"moon", 2.033e-4}, {"venus", 4.458e-6}, {"mercury", 5.03e-5}, {"jupiter", 1.4736e-2}, {"saturn", 1.6298e-2}, {"uranus", 3.343e-3}, {"neptune", 3.411e-3}};
  for (auto& j : J) if (!strcmp(id, j.id)) return j.j2;
  return 0;
}
V3 gravity(int ref, const V3& r, const Sky& sky) {
  static double J2[N_BODIES]; static bool once = [] { for (int i = 0; i < N_BODIES; i++) J2[i] = bulge(i); return true; }(); (void)once;
  const Body& b = BODIES[ref];
  double d = r.len(), R = b.radius;
  // inside a body only the part closer to the centre pulls, so the weight fades to nothing at the centre
  V3 g = r * (d < R ? -b.gm * packing(ref, d / R) / (R * R * R) : -b.gm / (d * d * d));
  if (J2[ref] > 0 && d > R) {
    V3 n = sky.rot[ref] * V3{0, 1, 0};
    double z = dot(r, n), k = -1.5 * J2[ref] * b.gm * R * R / std::pow(d, 5), f = 5 * z * z / (d * d);
    g += r * (k * (1 - f)) + n * (2 * k * z);
  }
  int p = b.parent;
  for (int j = 0; j < N_BODIES; j++) {
    if (j == ref || !(j == 0 || BODIES[j].parent == ref || j == p || (p > 0 && BODIES[j].parent == p))) continue;
    V3 s = sky.pos[j] - sky.pos[ref], q = s - r;
    double a = std::max(q.len(), BODIES[j].radius * .5), c = s.len(), gm = BODIES[j].gm;
    g += q * (gm / (a * a * a)) - s * (gm / (c * c * c));
  }
  return g;
}

// ---- the stars nearby --------------------------------------------------------------------------------

static double heat = 1; // how hot body 0 is next to the Sun
const std::vector<Star> STARS = {
  {"Sun", 0, 0, 0, 5772, 1, 1, 1, 4.83, "G2V", "Our star, with the planets and moons of the Solar System around it."},
#include "stars.inc.h"
};
void becomeStar(int k) {
  static const Body SUN = BODIES[0]; const Star& s = STARS[k]; Body& b = BODIES[0]; b = SUN; if (k) { b.name = s.name; b.gm = SUN.gm * s.M; b.radius = SUN.radius * s.R; b.blurb = s.note; V3 c = starTint(s.T); double most = std::max({c.x, c.y, c.z}); b.color = 0; for (int i = 0; i < 3; i++) b.color = b.color << 8 | (uint32_t)std::lround(255 * std::pow(c[i] / most, 1 / 2.2)); }
  heat = s.T / STARS[0].T;
}
V3 starTint(double T) { double x = std::log(clamp(T, 2300, 30000) / 5772); return {std::exp(.0988 + x * (-.6258 + x * (.1789 - x * .0015))), std::exp(-.0282 + x * (.1025 + x * (-.2182 + x * .0872))), std::exp(-.0687 + x * (.9735 + x * (-.9178 + x * (.6535 - x * .1954))))}; }

// ---- inside the Sun and the gas planets -------------------------------------------------------------

Depth insideOf(int i, double x) {
  static const double SUN[][3] = {{0, 15.7e6, 2.4e11}, {.1, 13.1e6, 1.35e11}, {.2, 9.4e6, 4e10}, {.3, 6.8e6, 1.1e10}, {.4, 5.1e6, 2.7e9}, {.5, 3.9e6, 7e8}, {.6, 3.1e6, 2e8}, {.7, 2.3e6, 6e7}, {.8, 1.37e6, 1.7e7}, {.9, 6e5, 2e6}, {.95, 2.7e5, 3e5}, {.99, 5.5e4, 4e3}, {.999, 1.4e4, 3}, {1, 5772, .1}};
  struct L { double x; const char* n; };
  static const L sun[] = {{.998, "Surface"}, {.713, "Convection zone"}, {.25, "Radiative zone"}, {0, "Core"}}, jup[] = {{.995, "Clouds"}, {.85, "Liquid hydrogen"}, {.2, "Metallic hydrogen"}, {0, "Core"}},
                 sat[] = {{.995, "Clouds"}, {.55, "Liquid hydrogen"}, {.2, "Metallic hydrogen"}, {0, "Core"}}, ice[] = {{.995, "Clouds"}, {.8, "Hydrogen and helium"}, {.22, "Hot ice mantle"}, {0, "Rock core"}};
  const Body& b = BODIES[i]; std::string id = b.id;
  x = clamp(x, 0, 1);
  const L* l = i == 0 ? sun : id == "jupiter" ? jup : id == "saturn" ? sat : ice;
  while (x < l->x) l++;
  if (i == 0) {
    int k = 1; while (k < 13 && SUN[k][0] < x) k++;
    double f = (x - SUN[k - 1][0]) / (SUN[k][0] - SUN[k - 1][0]);
    return {l->n, lerp(SUN[k - 1][1], SUN[k][1], f) * heat, std::exp(lerp(std::log(SUN[k - 1][2]), std::log(SUN[k][2]), f))};
  }
  double top = 165, core = 20000, most = 4e7;
  if (id == "saturn") top = 134, core = 11700, most = 1.5e7; else if (id == "uranus") top = 76, core = 5000, most = 8e6; else if (id == "neptune") top = 72, core = 5400, most = 8e6;
  double s = x > 1e-6 ? std::sin(PI * x) / (PI * x) : 1;
  return {l->n, top + (core - top) * std::pow(1 - x, .55), 1 + most * s * s};
}
// How much stronger the pull is than in a ball of even density: the mass closer to the centre than x, over x cubed.
double packing(int i, double x) {
  if (BODIES[i].kind == Kind::Rock) return 1;
  if (i == 0) { const double a = 10.54; double y = a * x; return x < .01 ? a * a * a / 6 : (2 - std::exp(-y) * (y * y + 2 * y + 2)) / (2 - std::exp(-a) * (a * a + 2 * a + 2)) / (x * x * x); }
  double p = PI * x; return x < .01 ? PI * PI / 3 : (std::sin(p) - p * std::cos(p)) / (PI * x * x * x);
}

// ---- air, wind and radiation --------------------------------------------------------------------------

Weather airAt(int i, double alt) {
  const Air* a = BODIES[i].air; Weather w;
  if (!a || alt >= a->top) return w;
  if (i == EARTH && alt < 86000) { // International Standard Atmosphere: warm, cold, warm and cold again on the way up
    static const double H[] = {0, 11000, 20000, 32000, 47000, 51000, 71000, 86000}, L[] = {-.0065, 0, .001, .0028, 0, -.0028, -.002};
    double T = 288.15, p = 101325, h = std::max(alt, -500.);
    for (int k = 0; k < 7; k++) {
      double top = std::min(h, H[k + 1]), d = top - H[k];
      if (L[k] == 0) p *= std::exp(-.0341632 * d / T); else { double T1 = T + L[k] * d; p *= std::pow(T1 / T, -.0341632 / L[k]); T = T1; }
      if (h <= H[k + 1]) break;
    }
    w = {p / (287.05 * T), p / 1000, T, std::sqrt(1.4 * 287.05 * T)}; return w;
  }
  double k = std::exp(-std::max(-a->scaleHeight, alt) / a->scaleHeight);
  if (i == EARTH) k = std::exp(-(alt - 86000) / 6800) * 5.7e-6; // joins the layers below
  w.density = a->density * k; w.pressure = a->pressure * k;
  w.kelvin = std::max(a->temperature - (i == 5 ? .0022 : .0006) * std::max(alt, 0.), a->temperature * .55);
  w.sound = std::sqrt(1.35 * (a->pressure * 1000) / a->density * w.kelvin / a->temperature);
  return w;
}

V3 windAt(int i, const V3& p, double alt, double t) {
  const Air* a = BODIES[i].air;
  if (!a || alt > a->top) return {};
  double lat, lon; latLonFromDir(p, lat, lon); lat = std::abs(lat);
  std::string id = BODIES[i].id; double u = 0, gust = 0, high = std::max(alt, 0.);
  if (id == "earth") { // trade winds, westerlies, and the jet stream near 11 km
    u = lat < 28 ? -7 : lat < 62 ? 9 : -4;
    u = u * (1 - .5 * std::exp(-high / 300)) + 46 * std::exp(-sq((lat - 38) / 11)) * std::exp(-sq((high - 11000) / 4200)); gust = 3.5 * std::exp(-high / 9000);
  } else if (id == "mars") { u = 6 + 40 * smooth(2000, 40000, high); gust = 3; }
  else if (id == "venus") u = 1 + 105 * smooth(0, 62000, high); // the whole sky turns sixty times faster than the ground
  else if (id == "titan") u = .5 + 110 * smooth(0, 110000, high);
  else if (id == "jupiter") u = 95 * std::cos(lat * .33) * std::exp(-sq(lat / 40)) + 25; else if (id == "saturn") u = 380 * std::exp(-sq(lat / 16)) + 40;
  else if (id == "uranus") u = lat < 25 ? -90 : 180; else if (id == "neptune") u = lat < 45 ? -380 : 160;
  double fade = 1 - smooth(a->top * .5, a->top, high); V3 up = p.unit(), east{up.z, 0, -up.x}; double e = east.len();
  east = e > 1e-6 ? east / e : V3{0, 0, 1};
  V3 w = east * (u * fade);
  if (gust > 0 && alt < 30000) { V3 q = p / 420.; double s = std::fmod(t, 1e5) * .11; w += V3{noise3(q.x + s, q.y, q.z, 5), noise3(q.x, q.y + s, q.z, 6) * .6, noise3(q.x, q.y, q.z + s, 7)} * gust; }
  return w;
}

double doseRate(int i, const V3& p, double alt, double sunDistance, double density) {
  const Body& b = BODIES[i]; std::string id = b.id;
  double r = p.len() / b.radius, column = density * (b.air ? b.air->scaleHeight : 0) / 10; // air above, in tonnes per square metre
  double dose = .022 + .03 * sq(AU / std::max(sunDistance, 1e9)); // cosmic rays, and the solar wind
  if (b.kind == Kind::Rock && alt < b.radius * .3) dose *= .55; // the ground hides half the sky
  double lat = std::asin(clamp(p.y / p.len(), -1, 1)), L = r / std::max(sq(std::cos(lat)), .02); // which magnetic shell we are in
  if (id == "earth") dose += 9 * std::exp(-sq((L - 1.6) / .28)) + 5 * std::exp(-sq((L - 4.6) / 1.1));
  if (id == "jupiter" || (b.parent > 0 && std::string(BODIES[b.parent].id) == "jupiter")) { double R = id == "jupiter" ? L : b.orbit / 71492e3; dose += R < 1.2 ? 40 : 1500 * std::exp(-std::max(0., R - 5.9) / 1.75); } // Io 36 Sv a day, Europa 5
  if (id == "saturn" && L > 2.35) dose += 1.2 * std::exp(-sq((L - 3.6) / 1.2)); // the rings sweep the space around them clean
  return dose * std::exp(-column / .55);
}

// ---- orbits ---------------------------------------------------------------------------------------------

Orbit orbitFrom(const V3& r, const V3& v, double gm, const V3& pole) {
  double R = r.len(), v2 = v.len2(), rv = dot(r, v), energy = v2 / 2 - gm / R, a = -gm / (2 * energy);
  V3 h = cross(r, v), ev = (r * (v2 - gm / R) - v * rv) / gm;
  double e = ev.len(), hh = h.len(), inc = hh > 0 ? std::acos(clamp(dot(h, pole) / hh, -1, 1)) : 0, rp = hh * hh / (gm * (1 + e));
  if (energy >= 0 || e >= 1) {
    double F = std::acosh(std::max(1., (1 - R / a) / e)) * sgn(rv);
    return {a, e, inc, rp, INF, INF, rv < 0 ? std::abs((e * std::sinh(F) - F) * std::sqrt(-(a * a * a) / gm)) : INF, INF, true};
  }
  double n = std::sqrt(gm / (a * a * a)), period = TAU / n, k = std::max(e, 1e-12), cosE = (1 - R / a) / k, sinE = rv / (k * std::sqrt(gm * a)), M = std::atan2(sinE, cosE) - e * sinE;
  if (M < 0) M += TAU;
  double toPeri = (TAU - M) / n;
  return {a, e, inc, rp, a * (1 + e), period, toPeri, std::fmod(toPeri + period / 2, period), false};
}

double noise3(double x, double y, double z, int seed) {
  static const double G[16][3] = {{1, 1, 0}, {-1, 1, 0}, {1, -1, 0}, {-1, -1, 0}, {1, 0, 1}, {-1, 0, 1}, {1, 0, -1}, {-1, 0, -1}, {0, 1, 1}, {0, -1, 1}, {0, 1, -1}, {0, -1, -1}, {1, 1, 0}, {-1, 1, 0}, {0, -1, 1}, {0, -1, -1}};
  double fx = std::floor(x), fy = std::floor(y), fz = std::floor(z); int X = (int)fx, Y = (int)fy, Z = (int)fz;
  x -= fx; y -= fy; z -= fz;
  auto f = [](double t) { return t * t * t * (t * (t * 6 - 15) + 10); };
  auto g = [&](int i, int j, int k) { const double* a = G[hash3(X + i, Y + j, Z + k, seed) & 15]; return a[0] * (x - i) + a[1] * (y - j) + a[2] * (z - k); };
  double u = f(x), v = f(y), w = f(z);
  double p = lerp(lerp(g(0, 0, 0), g(1, 0, 0), u), lerp(g(0, 1, 0), g(1, 1, 0), u), v), q = lerp(lerp(g(0, 0, 1), g(1, 0, 1), u), lerp(g(0, 1, 1), g(1, 1, 1), u), v);
  return lerp(p, q, w);
}

// ---- dates and words --------------------------------------------------------------------------------------

double secondsFromUnix(double u) { return u + (2440587.5 - J2000) * 86400; }
static long daysFromCivil(long y, int m, int d) { y -= m <= 2; long era = (y >= 0 ? y : y - 399) / 400; unsigned yoe = (unsigned)(y - era * 400), doy = (153 * (m + (m > 2 ? -3 : 9)) + 2) / 5 + d - 1, doe = yoe * 365 + yoe / 4 - yoe / 100 + doy; return era * 146097 + (long)doe - 719468; }
double secondsFromDate(int y, int mo, int d, int h, int mi, double s) { return secondsFromUnix(daysFromCivil(y, mo, d) * 86400. + h * 3600. + mi * 60. + s); }
Date dateFromSeconds(double t) {
  double u = t - (2440587.5 - J2000) * 86400; long z = (long)std::floor(u / 86400), s = (long)(u - z * 86400.);
  z += 719468; long era = (z >= 0 ? z : z - 146096) / 146097; unsigned doe = (unsigned)(z - era * 146097), yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365, doy = doe - (365 * yoe + yoe / 4 - yoe / 100), mp = (5 * doy + 2) / 153;
  int d = doy - (153 * mp + 2) / 5 + 1, m = mp < 10 ? mp + 3 : mp - 9; return {(int)(yoe + era * 400 + (m <= 2)), m, d, (int)(s / 3600), (int)(s / 60 % 60), (int)(s % 60)};
}
std::string fmt(const char* f, ...) { char b[512]; va_list a; va_start(a, f); vsnprintf(b, sizeof b, f, a); va_end(a); return b; }
std::string number(double v, int digits) {
  std::string s = fmt("%.*f", digits, v); size_t dot = s.find('.'), end = dot == std::string::npos ? s.size() : dot, neg = s[0] == '-';
  for (long i = (long)end - 3; i > (long)neg; i -= 3) s.insert(i, ",");
  return s;
}
std::string sayDistance(double m) {
  double a = std::abs(m);
  if (!std::isfinite(m)) return "open";
  if (a < 1000) return number(m, a < 10 ? 1 : 0) + " m";
  if (a < 1e5) return number(m / 1000, 1) + " km";
  if (a < 1e9) return number(m / 1000) + " km";
  if (a < .1 * AU) return number(m / 1e9, 2) + " million km";
  if (a < 1000 * AU) return number(m / AU, 2) + " AU";
  if (a < .1 * LIGHT_YEAR) return number(m / AU) + " AU";
  return number(m / LIGHT_YEAR, m < 100 * LIGHT_YEAR ? 2 : 0) + " light-years";
}
std::string saySpeed(double v) {
  double a = std::abs(v);
  if (a < 1000) return number(v, a < 20 ? 1 : 0) + " m/s";
  if (a < .01 * C_LIGHT) return number(v / 1000, a < 1e5 ? 2 : 0) + " km/s";
  if (a >= 1e6 * C_LIGHT) return number(v / C_LIGHT / 1e6, 2) + " million c";
  return number(v / C_LIGHT, a < C_LIGHT ? 3 : a < 1e4 * C_LIGHT ? 2 : 0) + " c";
}
std::string sayDuration(double s) {
  if (!std::isfinite(s)) return "never";
  long n = std::max(0l, (long)std::round(std::min(s, 1e15)));
  if (n < 60) return fmt("%ld s", n);
  if (n < 3600) return fmt("%ld min %02ld s", n / 60, n % 60);
  if (n < 172800) return fmt("%ld h %02ld min", n / 3600, n % 3600 / 60);
  if (n < 800 * 86400) return number(n / 86400., 1) + " days";
  return number(n / 31557600., 1) + " years";
}
std::string sayLatLon(double lat, double lon) { return fmt("%.2f°%c %.2f°%c", std::abs(lat), lat < 0 ? 'S' : 'N', std::abs(lon), lon < 0 ? 'W' : 'E'); }
std::string sayDate(double t) { Date d = dateFromSeconds(t); return fmt("%04d-%02d-%02d %02d:%02d UTC", d.y, d.mo, d.d, d.h, d.mi); }
