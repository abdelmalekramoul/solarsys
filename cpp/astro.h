// The Solar System: what every world is like, where it is at any moment, and how it pulls.
#pragma once
#include <limits>
#include <string>
#include <vector>
#include "math3.h"

enum class Kind { Star, Rock, Gas };
constexpr double INF = std::numeric_limits<double>::infinity();

struct Air {
  double pressure, density, scaleHeight, temperature, top; // kPa, kg/m3, m, K at the ground; height where the air is treated as gone
  double rayleigh[3], rayleighH, mie[3], mieAbsorb[3], mieH, mieG[3], ozone[3], albedo; // scattering per metre for red, green, blue
};
struct Body {
  const char *id, *name; int parent; Kind kind;
  double gm, radius, squash; // squash: polar radius divided by equatorial radius
  double tint[3], spin[4];   // spin: pole RA, pole Dec, prime meridian at J2000, degrees per day
  double orbit;              // moons only, metres. Moons keep one face to their planet
  const Air* air; const char *map, *height; uint32_t color; double albedo, rough, craters;
  double deckHeight; const char* deckMap; uint32_t deckColor; // unbroken cloud that hides the ground
  std::vector<const char*> patches; const char* blurb;
  bool open() const { return kind != Kind::Rock; } // no ground: a ship may fly on to the centre
};
struct HeightInfo { const char* id; int w, h; double q, min, max, rect[4], size; };
struct Site { std::string id, name; int body; double lat, lon; std::string note; bool base; };

constexpr int N_BODIES = 29;
extern Body BODIES[N_BODIES]; // body 0 stands for the star where the ship is: the Sun, until you fly to another one
extern const HeightInfo HEIGHTS[]; extern const int N_HEIGHTS;
extern const std::vector<Site> SITES;
extern const int EARTH, MOON, SATURN, JUPITER;
int bodyIndex(const std::string& id);
const HeightInfo* heightInfo(const std::string& id);
const Site& siteById(const std::string& id);

// The real stars around the Sun, out to 30 light-years. The first one is the Sun itself.
struct Star { const char* name; double x, y, z, T, L, R, M, V; const char *kind, *note; V3 at() const { return {x, y, z}; } }; // light-years, K, light, radius and mass in Suns, brightness from 32.6 light-years
extern const std::vector<Star> STARS;
constexpr double SUN_RADIUS = 695700e3, LIGHT_YEAR = 9.4607304725808e15, REACH = 31; // the ship turns back this many light-years from the Sun
void becomeStar(int k);             // gives body 0 the size, pull and name of a star
V3 starTint(double kelvin);         // colour of a glowing body of that temperature, with an even brightness

// World axes: X points to the March equinox, Y to ecliptic north. A body's own axes: Y is its north pole,
// X leaves through longitude 0, longitude 90 E is -Z.
V3 fromEquatorial(double x, double y, double z);
V3 dirFromLatLon(double lat, double lon);
void latLonFromDir(const V3& d, double& lat, double& lon);
V3 relativeToParent(int i, double t);
V3 positionAt(int i, double t);
Q orientation(int i, double t);

struct Sky { // where every world is at one moment
  double t = NAN; int home = 0; // the star in the middle: everything is measured from it
  V3 pos[N_BODIES], vel[N_BODIES], omega[N_BODIES]; Q rot[N_BODIES];
  void turn(int i, double t); V3 star(int k) const { return (STARS[k].at() - STARS[home].at()) * LIGHT_YEAR; } // from the star in the middle, metres
  void move(int k) { home = k; t = NAN; becomeStar(k); }
  void update(double t);
};

double soi(int i); // inside this distance a world, not its parent, is the best one to measure motion against
int dominantBody(const V3& p, const Sky& sky);
// Pull on a ship at r from the centre of `ref`, in a frame that falls with that world. Counts the bulge of
// spinning worlds (J2), which slowly swings real orbits round.
V3 gravity(int ref, const V3& r, const Sky& sky);

struct Depth { std::string layer; double kelvin = 0, bar = 0; };
Depth insideOf(int i, double x);
double packing(int i, double x);

struct Weather { double density = 0, pressure = 0, kelvin = 0, sound = 340; };
Weather airAt(int i, double alt);                       // layers of the real atmosphere where they are known
V3 windAt(int i, const V3& bodyPos, double alt, double t); // in body axes, over the ground, m/s
double doseRate(int i, const V3& bodyPos, double alt, double sunDistance, double density); // radiation behind the hull, mSv per hour

struct Orbit { double a, e, inc, rp, ra, period, toPeri, toApo; bool escaping; };
Orbit orbitFrom(const V3& r, const V3& v, double gm, const V3& pole);

// Clock: seconds since 1 Jan 2000, 12:00.
double secondsFromUnix(double unixSeconds);
double secondsFromDate(int y, int mo, int d, int h = 0, int mi = 0, double s = 0);
struct Date { int y, mo, d, h, mi, s; };
Date dateFromSeconds(double t);

// Words for numbers.
std::string number(double v, int digits = 0);
std::string sayDistance(double m), saySpeed(double v), sayDuration(double s), sayLatLon(double lat, double lon), sayDate(double t);
std::string fmt(const char* f, ...) __attribute__((format(printf, 1, 2)));
