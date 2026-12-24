#include "audio.h"

Sound::Sound() : loops{{0, .6f, 42, true}, {1, .7f, 96, true}, {2, .5f, 0, false}, {1, .5f, 0, false}, {0, 6, 58, false}, {0, .4f, 0, false}} {
  Dice d{9}; hiss.resize(144000); double b = 0; for (float& x : hiss) { double w = d() * 2 - 1; b = .985 * b + .12 * w; x = float(b + w * .12); }
  static const float F[6] = {260, 620, 2600, 480, 420, 180}; for (int i = 0; i < 6; i++) { loops[i].freq = loops[i].f = F[i]; loops[i].osc = loops[i].o = loops[i].tone; loops[i].at[0] = i * 17001; loops[i].at[1] = i * 17001 + 61003; }
}
void Sound::update(const State& s) {
  std::lock_guard l(m); auto set = [&](int i, double g, double f = 0, double o = 0) { auto& x = loops[i]; x.gain = s.quiet ? 0 : (float)g; if (f) x.freq = (float)f; if (o) x.osc = (float)o; };
  double body = s.inside ? .75 : .45 + .55 * s.air; // outside in space there is no air to carry sound: what is left comes through the hull
  set(0, s.main * .85 * body, 90 + s.main * (140 + 520 * s.air), 34 + s.main * 20); set(1, s.lift * .3 * body, 380 + s.lift * 420, 82 + s.lift * 40); set(2, s.rcs * .05 * body); set(3, s.wind * .55, 300 + s.wind * 900); set(4, s.drive * .4, 260 + s.pitch * 900, 44 + s.pitch * 90); set(5, .07 * (s.inside ? 1 : .35));
  goal = (float)volume; musicGoal = music ? .12f : 0.f;
}
void Sound::tone(double f, double len, double v, bool square, double slide, double wait) { std::lock_guard l(m); if (fresh.size() < 16) fresh.push_back({f, len, v, slide, -wait, square, false}); }
void Sound::burst(double len, double f, double v) { std::lock_guard l(m); if (fresh.size() < 16) fresh.push_back({f, len, v, 1, 0, false, true}); }

void Sound::fill(float* out, int frames, int rate) {
  std::lock_guard l(m); for (auto& v : fresh) voices.push_back(v); fresh.clear(); double dt = 1. / rate; const float slow = 1 - std::exp(-1.f / (.06f * rate)), glide = 1 - std::exp(-1.f / (.09f * rate)), fade = 1 - std::exp(-1.f / (1.5f * rate));
  if (musicGoal > 0 && clock >= next) { static const double C[5][4] = {{110, 164.8, 246.9, 329.6}, {98, 146.8, 220, 370}, {82.4, 164.8, 207.7, 311.1}, {123.5, 185, 246.9, 293.7}, {73.4, 146.8, 220, 329.6}}; next = clock + 9; for (int i = 0; i < 4; i++) notes.push_back({C[chord % 5][i], .16 / (1 + i * .35), 0, 0, 0, 0, 3.5 + i * .4}); chord++; }
  struct K { float g, r, h; } k[6]; // filters, set once for each short piece
  for (int i = 0; i < 6; i++) { auto& x = loops[i]; float g = std::tan((float)PI * std::min(x.f, rate * .4f) / rate), r = 1 / x.q; k[i] = {g, r, 1 / (1 + g * (g + r))}; x.f += (x.freq - x.f) * std::min(1.f, glide * frames); }
  for (int n = 0; n < frames; n++) {
    float s[2] = {0, 0};
    for (int i = 0; i < 6; i++) {
      auto& x = loops[i]; x.g += (x.gain - x.g) * slow; float osc = 0; if (x.tone > 0) { x.o += (x.osc - x.o) * glide; x.phase += x.o * (float)dt; x.phase -= std::floor(x.phase); osc = (x.saw ? 2 * x.phase - 1 : 4 * std::abs(x.phase - .5f) - 1) * .16f; } if (x.g < 1e-4f) continue;
      for (int c = 0; c < 2; c++) { x.at[c] = x.at[c] + 1 < hiss.size() ? x.at[c] + 1 : 0; float in = hiss[x.at[c]] + osc, hp = (in - (k[i].r + k[i].g) * x.a[c] - x.b[c]) * k[i].h, bp = k[i].g * hp + x.a[c]; x.a[c] = k[i].g * hp + bp; float lp = k[i].g * bp + x.b[c]; x.b[c] = k[i].g * bp + lp; s[c] += (x.kind == 0 ? lp : x.kind == 1 ? bp * k[i].r : hp) * x.g; }
    }
    float v = 0; hissAt = hissAt + 1 < hiss.size() ? hissAt + 1 : 0;
    for (auto& x : voices) {
      x.age += dt; if (x.age < 0 || x.age > x.len) continue; double u = x.age / x.len, vol = x.vol * std::pow(.0008 / x.vol, u);
      if (x.noise) { float f = float(x.f * 3 * std::pow(1. / 6, u)), a = 1 - std::exp(-(float)TAU * f / rate); x.s0 += (hiss[hissAt] - x.s0) * a; x.s1 += (x.s0 - x.s1) * a; v += x.s1 * (float)vol; }
      else { x.phase += x.f * std::pow(x.slide, u) * dt; double p = x.phase - std::floor(x.phase); v += float((x.square ? (p < .5 ? 1 : -1) : std::sin(TAU * p)) * vol); }
    }
    musicVol += (musicGoal - musicVol) * fade; float mu = 0; const float la = 1 - std::exp(-(float)TAU * 700 / rate);
    if (musicVol > 1e-4f) for (auto& x : notes) { x.age += dt; x.a += x.f * dt; x.b += x.f * 1.004 * dt; double e = x.age < x.rise ? x.age / x.rise : std::max(0., 1 - (x.age - x.rise) / (12.5 - x.rise)), p = x.a - std::floor(x.a); float w = float(4 * std::abs(p - .5) - 1 + std::sin(TAU * (x.b - std::floor(x.b)))); x.lp += (w - x.lp) * la; mu += x.lp * float(x.vol * e); } else for (auto& x : notes) x.age += dt;
    vol += (goal - vol) * slow; float peak = 0; for (int c = 0; c < 2; c++) { s[c] = (s[c] + v + mu * musicVol) * vol; peak = std::max(peak, std::abs(s[c])); }
    float want = peak > .8f ? .8f / peak : 1; lim += (want - lim) * (want < lim ? .02f : .00005f); for (int c = 0; c < 2; c++) *out++ = std::tanh(s[c] * lim);
  }
  clock += frames * dt; std::erase_if(voices, [](auto& x) { return x.age > x.len; }); std::erase_if(notes, [](auto& x) { return x.age > 13; });
}
