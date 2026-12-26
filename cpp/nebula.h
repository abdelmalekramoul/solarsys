// Clouds of gas and dust, the light of far star clusters, the Andromeda Galaxy, and the black hole in the centre of ours.
#pragma once
#include "deep.h"
#include "gl.h"

class Nebulae {
public:
  Nebulae();
  void warm(); // makes one more shader, until all of them are there
  void prepare(const Lens& L, int w, int h, int steps, bool scope, const V3& beta, double time); // before the picture is begun
  void draw();                                                                                   // over the stars, under the worlds
private:
  struct Item { SightP s; std::string program, defines; gl::Params u; }; struct Look { int i; double box[4], at[3][2], cell, size, gain; }; // at: corners of the box, measured on the nebula; cell: size of a pixel there
  std::vector<Item> items; std::vector<Look> seen, drawn; gl::MeshP quad; gl::TexP noise; gl::TargetP quick, fine; size_t warmed = 0; bool scoped = false; int calm = 0, strip = 0, share = 0, height = 1; double steps = 12, clock = 0;
  void paint(const Look& l, int h, double steps); static bool same(const std::vector<Look>& a, const std::vector<Look>& b, int h);
};
