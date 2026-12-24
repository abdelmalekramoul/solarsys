// Vectors, rotations and matrices. Places and speeds are kept in double precision;
// only what goes to the graphics chip is turned into floats, measured from the camera.
#pragma once
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstring>

constexpr double PI = 3.14159265358979323846, TAU = 2 * PI, DEG = PI / 180;
constexpr double AU = 149597870700., C_LIGHT = 299792458., DAY = 86400., J2000 = 2451545., G0 = 9.80665;

template <class T> inline T clampv(T x, T lo, T hi) { return x < lo ? lo : x > hi ? hi : x; }
inline double clamp(double x, double lo, double hi) { return clampv(x, lo, hi); }
inline double lerp(double a, double b, double t) { return a + (b - a) * t; }
inline double smooth(double a, double b, double x) { double t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
// Share of the way to a goal in dt, so that a motion looks the same at any frame rate.
inline double ease(double rate, double dt) { return 1 - std::exp(-rate * dt); }
inline double sgn(double x) { return x < 0 ? -1 : x > 0 ? 1 : 0; }
inline double sq(double x) { return x * x; }

struct V3 {
  double x = 0, y = 0, z = 0;
  V3() = default;
  constexpr V3(double x, double y, double z) : x(x), y(y), z(z) {}
  V3 operator+(const V3& b) const { return {x + b.x, y + b.y, z + b.z}; }
  V3 operator-(const V3& b) const { return {x - b.x, y - b.y, z - b.z}; }
  V3 operator-() const { return {-x, -y, -z}; }
  V3 operator*(double k) const { return {x * k, y * k, z * k}; }
  V3 operator/(double k) const { return {x / k, y / k, z / k}; }
  V3& operator+=(const V3& b) { x += b.x; y += b.y; z += b.z; return *this; }
  V3& operator-=(const V3& b) { x -= b.x; y -= b.y; z -= b.z; return *this; }
  V3& operator*=(double k) { x *= k; y *= k; z *= k; return *this; }
  double& operator[](int i) { return (&x)[i]; }
  double operator[](int i) const { return (&x)[i]; }
  double len2() const { return x * x + y * y + z * z; }
  double len() const { return std::sqrt(len2()); }
  V3 unit() const { double l = len(); return l > 0 ? *this / l : V3{}; }
};
inline V3 operator*(double k, const V3& v) { return v * k; }
inline double dot(const V3& a, const V3& b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
inline V3 cross(const V3& a, const V3& b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
inline double angleBetween(const V3& a, const V3& b) { double k = std::sqrt(a.len2() * b.len2()); return k > 0 ? std::acos(clamp(dot(a, b) / k, -1, 1)) : PI / 2; }
inline V3 mix(const V3& a, const V3& b, double t) { return a + (b - a) * t; }
// The part of v that lies flat on a plane with this upright.
inline V3 flat(const V3& v, const V3& up) { return v - up * dot(v, up); }

struct Q {
  double x = 0, y = 0, z = 0, w = 1;
  Q operator*(const Q& b) const {
    return {x * b.w + w * b.x + y * b.z - z * b.y, y * b.w + w * b.y + z * b.x - x * b.z, z * b.w + w * b.z + x * b.y - y * b.x, w * b.w - x * b.x - y * b.y - z * b.z};
  }
  Q inv() const { return {-x, -y, -z, w}; }
  V3 operator*(const V3& v) const { V3 u{x, y, z}, t = cross(u, v) * 2; return v + t * w + cross(u, t); }
  Q unit() const { double l = std::sqrt(x * x + y * y + z * z + w * w); return l > 0 ? Q{x / l, y / l, z / l, w / l} : Q{}; }
  static Q axis(const V3& a, double t) { double s = std::sin(t / 2); return {a.x * s, a.y * s, a.z * s, std::cos(t / 2)}; }
  static Q basis(const V3& X, const V3& Y, const V3& Z) { // columns are where the axes go
    double t = X.x + Y.y + Z.z;
    if (t > 0) { double s = .5 / std::sqrt(t + 1); return {(Y.z - Z.y) * s, (Z.x - X.z) * s, (X.y - Y.x) * s, .25 / s}; }
    if (X.x > Y.y && X.x > Z.z) { double s = 2 * std::sqrt(1 + X.x - Y.y - Z.z); return {.25 * s, (Y.x + X.y) / s, (Z.x + X.z) / s, (Y.z - Z.y) / s}; }
    if (Y.y > Z.z) { double s = 2 * std::sqrt(1 + Y.y - X.x - Z.z); return {(Y.x + X.y) / s, .25 * s, (Z.y + Y.z) / s, (Z.x - X.z) / s}; }
    double s = 2 * std::sqrt(1 + Z.z - X.x - Y.y); return {(Z.x + X.z) / s, (Z.y + Y.z) / s, .25 * s, (X.y - Y.x) / s};
  }
  static Q between(const V3& a, const V3& b) { // shortest turn from one direction to another
    double r = dot(a, b) + 1;
    if (r < 1e-9) return std::abs(a.x) > std::abs(a.z) ? Q{-a.y, a.x, 0, 0}.unit() : Q{0, -a.z, a.y, 0}.unit();
    V3 c = cross(a, b); return Q{c.x, c.y, c.z, r}.unit();
  }
  static Q slerp(Q a, Q b, double t) {
    double c = a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
    if (c < 0) { b = {-b.x, -b.y, -b.z, -b.w}; c = -c; }
    if (c > .9995) return Q{lerp(a.x, b.x, t), lerp(a.y, b.y, t), lerp(a.z, b.z, t), lerp(a.w, b.w, t)}.unit();
    double o = std::acos(c), s = std::sin(o), p = std::sin((1 - t) * o) / s, q = std::sin(t * o) / s;
    return {a.x * p + b.x * q, a.y * p + b.y * q, a.z * p + b.z * q, a.w * p + b.w * q};
  }
};
// Orientation that looks along f (the nose is -Z) with this side up.
inline Q facing(const V3& f, const V3& up) {
  V3 z = -f.unit(), x = cross(up, z);
  if (x.len2() < 1e-14) x = cross(std::abs(z.y) < .9 ? V3{0, 1, 0} : V3{1, 0, 0}, z);
  x = x.unit(); return Q::basis(x, cross(z, x), z);
}

struct M4 { // column by column, as OpenGL wants it
  double m[16] = {1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1};
  static M4 compose(const V3& p, const Q& q, const V3& s) {
    M4 r; V3 X = q * V3{s.x, 0, 0}, Y = q * V3{0, s.y, 0}, Z = q * V3{0, 0, s.z};
    double v[16] = {X.x, X.y, X.z, 0, Y.x, Y.y, Y.z, 0, Z.x, Z.y, Z.z, 0, p.x, p.y, p.z, 1}; std::memcpy(r.m, v, sizeof v); return r;
  }
  static M4 compose(const V3& p, const Q& q, double s = 1) { return compose(p, q, V3{s, s, s}); }
  M4 operator*(const M4& b) const {
    M4 r; for (int c = 0; c < 4; c++) for (int i = 0; i < 4; i++) { double s = 0; for (int k = 0; k < 4; k++) s += m[k * 4 + i] * b.m[c * 4 + k]; r.m[c * 4 + i] = s; } return r;
  }
  void to(float* f) const { for (int i = 0; i < 16; i++) f[i] = (float)m[i]; }
};
struct M3f { float m[9]; };
inline M3f mat3(const Q& q) { V3 X = q * V3{1, 0, 0}, Y = q * V3{0, 1, 0}, Z = q * V3{0, 0, 1}; return {{(float)X.x, (float)X.y, (float)X.z, (float)Y.x, (float)Y.y, (float)Y.z, (float)Z.x, (float)Z.y, (float)Z.z}}; }

struct V4 { double x = 0, y = 0, z = 0, w = 0; };

// Repeatable noise: the same place always gives the same hills.
inline uint32_t hash3(int32_t x, int32_t y, int32_t z, int32_t seed) {
  uint32_t h = (uint32_t)x * 0x27d4eb2du ^ (uint32_t)y * 0x165667b1u ^ (uint32_t)z * 0x9e3779b1u ^ (uint32_t)seed * 0x85ebca6bu;
  h = (h ^ (h >> 15)) * 0x2c1b3c6du; h = (h ^ (h >> 12)) * 0x297a2d39u; return h ^ (h >> 15);
}
double noise3(double x, double y, double z, int seed); // about -1 to 1
struct Dice { uint32_t a; double operator()() { a += 0x6d2b79f5u; uint32_t t = (a ^ (a >> 15)) * (1 | a); t = (t + (t ^ (t >> 7)) * (61 | t)) ^ t; return (t ^ (t >> 14)) / 4294967296.; } };
inline V3 rgb(uint32_t hex) { // screen colour to light
  auto f = [](double c) { return c <= .04045 ? c / 12.92 : std::pow((c + .055) / 1.055, 2.4); };
  return {f((hex >> 16 & 255) / 255.), f((hex >> 8 & 255) / 255.), f((hex & 255) / 255.)};
}
inline double luma(const V3& c) { return .3 * c.x + .5 * c.y + .2 * c.z; }
