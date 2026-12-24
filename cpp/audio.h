// All sound is made on the spot: filtered noise for engines and wind, a few tones for the instruments, slow chords for music.
#pragma once
#include <atomic>
#include <mutex>
#include <vector>
#include "math3.h"

class Sound {
public:
  struct State { double main = 0, lift = 0, rcs = 0, wind = 0, drive = 0, pitch = 0; bool inside = false; double air = 0; bool quiet = true; };
  double volume = .7; bool music = true;
  Sound(); void update(const State& s); // how hard everything is working, once a frame
  void click() { tone(1150, .04, .06); } void good() { tone(660, .16, .1); tone(990, .3, .1, false, 1, .12); } void bad() { tone(220, .22, .14, true); } void alarm() { tone(880, .12, .1, true); tone(660, .12, .1, true, 1, .14); }
  void thump(double k) { burst(.25 + clamp(k, 0, 1) * .5, 160, clamp(.15 + k * .7, 0, 1)); tone(70, .3, .3 * clamp(k + .3, 0, 1), false, .5); } void boom() { burst(2.6, 420, 1); tone(60, 1.6, .6, false, .35); }
  void fill(float* out, int frames, int rate); // called by the audio thread; two channels
private:
  struct Loop { int kind; float q; float tone; bool saw; float gain = 0, freq = 0, osc = 0; float g = 0, f = 0, o = 0, phase = 0; float a[2] = {}, b[2] = {}; size_t at[2] = {}; }; Loop loops[6]; // kind: 0 low pass, 1 band pass, 2 high pass
  struct Voice { double f, len, vol, slide, age; bool square, noise; float s0 = 0, s1 = 0; double phase = 0; }; std::vector<Voice> voices, fresh; struct Note { double f, vol, age, a = 0, b = 0; float lp = 0; double rise; }; std::vector<Note> notes; std::mutex m;
  std::vector<float> hiss; size_t hissAt = 0; double next = 0, clock = 0; int chord = 0; float vol = 0, musicVol = 0, lim = 1; std::atomic<float> goal{0}, musicGoal{0};
  void tone(double f, double len, double v, bool square = false, double slide = 1, double wait = 0); void burst(double len, double f, double v);
};
