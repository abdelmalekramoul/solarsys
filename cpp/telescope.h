// A telescope on the ship. It can follow its target, choose the magnification and find the focus by itself.
#pragma once
#include <functional>
#include "autopilot.h"
#include "world.h"

class Telescope {
public:
  static constexpr double WORLDS = 3e8, MOST = 5e12; // the most it can magnify a world, and anything at all
  Target target; double power = 1, want = 1; bool tracking = true, autoFocus = true, autoPower = true, infrared = false; double focus = .5, sharp = .5; // infrared: sees heat instead of light, so dust is no hindrance
  V3 look{0, 0, -1}, right{1, 0, 0}, up{0, 1, 0}, toTarget{0, 0, -1}; double far = 1, widen = 1; std::optional<World::Gaze> gaze; // where it points, and what the picture needs to know
  double blur() const { double o = std::abs(focus - sharp); return o < .006 ? 0 : std::min(.09, o * .22); } double half() const; double field() const { return 2 * std::atan(half()); } // width of the view: half of it at a distance of one, and the whole in radians
  const Sight* sight() const { return target.type == Target::Sky ? target.sight.get() : nullptr; } double most() const; // the most this target can be magnified
  void point(const Target& t), follow(const Target& t, const V3& dir); // follow: a star that is already in view, without a jump
  void wide() { want = 1; autoPower = false; } void close() { autoPower = tracking = centring = true; } void zoomBy(double k, double x = 0, double y = 0); // the whole sky; the magnification that fits; k times more, around a point of the view in half heights
  bool project(const V3& dir, double& x, double& y) const; // place of a direction in the view, in half heights from its middle; false when it is behind
  int blocked(const Ship& s) const; // the world in the way, or -1
  void update(const Ship& s, double dt, double dx, double dy, double height, double aspect, const std::function<double(const Target&, V3&)>& bearing, CameraState& cam);
private:
  double panX = 0, panY = 0, slide = 0, anchorX = 0, anchorY = 0, fitting = 1, warm = 0; bool centring = false; double fit(const Ship& s) const; void shift(double x, double y);
};
