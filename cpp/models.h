// Built things and loose stones: the ship and its flames, the cockpit, the station, the bases and the rocks.
#pragma once
#include "world.h"

constexpr V3 PILOT_EYE{0, 1.02, -8.05}, DOCK{0, -13.5, -16};
void stationAt(double t, V3& pos, V3& vel); // Meridian Station circles Earth every 93 minutes; from Earth's centre

class ShipModel {
public:
  bool inside = false; M4 matrix; gl::TargetP screens; // the pictures on the dashboard
  ShipModel(int maps); struct Look { double main, lift; double pitch, yaw, roll, throttle, light; bool hidden, gone; };
  void update(World& w, const V3& rel, const Q& q, double gear, double time, const Look& l);
private:
  gl::MeshP hull, structure, legNose, legMain, room, stick, lever, face; gl::Params lights, cabin, paint, glass; gl::TexP keepColor, keepSurf; double rHull = 16;
};

class Glow { // drawn after the air: exhaust, re-entry plasma, blown dust and speed streaks
public:
  struct State { double time, dt, main, lift; bool boost, light; Mode mode; double pressure, heat; V3 flow, vel; double speed; bool own; double bright, blast; V3 at; bool ground; V3 up, below, color; double height, dust = 1; };
  Glow(); void draw(World& w, const M4& ship, const V3& pos, const Q& quat, const State& s);
private:
  gl::MeshP cone, skin, flat, ball, specks; V3 shift;
};

class Built {
public:
  V3 pos, vel; Q quat; Built(); bool onPad(int body, const V3& p) const; void pad(int body, const V3& p, Ground& out) const; // raises the ground to the landing pad inside its circle
  void update(World& w, const Sky& sky, double t, double time);
private:
  struct Base { const Site* site; V3 dir; Q turn; double h = 0, size = 1e9; }; std::vector<Base> bases; gl::MeshP hub, base, tower; gl::Params look;
};

class Rocks { // boulders on airless worlds and Mars. Every place always has the same ones
public:
  Rocks(); void update(World& w, int body, const Q& rot, double height);
private:
  struct Patch { std::vector<gl::MeshP> meshes; V3 center; int seen; double size; }; std::map<uint64_t, Patch> patches; gl::Params look; int frame = 0, body = -1;
  Patch make(int body, const Surface& s, const Surface::Node& n);
};
