#include "ui.h"
#include <array>
static const Color TEXT = ink(0xeceae4), SOFT = ink(0xecEAe4, .68), LINE = ink(0xeceae4, .18), HUD = ink(0x9dffc4), DIM = ink(0x9dffc4, .5), ACCENT = ink(0xff7a3c), AMBER = ink(0xffb454), RED = ink(0xff6a5a), PANEL = ink(0x090b0e, .92), GLASS = ink(0x0c1014, .55), DARK = ink(0x140a05);

Ui::Ui(Game& g) : g(g) { g.drawScreens = [this] { screens(); }; }
void Ui::start() { c.start(); } void Ui::stop() { c.stop(); picture.reset(); pictureOf = -1; }

// ---- fingers ---------------------------------------------------------------------------------------------------------

uint32_t Ui::id(std::string_view s, int n) const { uint32_t h = 2166136261u ^ scope ^ uint32_t(n * 7919); for (char x : s) h = (h ^ (uint8_t)x) * 16777619u; return h | 1; }
void Ui::spot(uint32_t i, const Rect& r) { Rect q = r; if (scroller && i != scroller) { double y0 = std::max(q.y, area.y), y1 = std::min(q.b(), area.b()); if (y1 <= y0) return; q.y = y0; q.h = y1 - y0; } spots.push_back({i, q, scroller}); }
bool Ui::clicked(uint32_t i) const { return std::find(clicks.begin(), clicks.end(), i) != clicks.end(); }
const Ui::Finger* Ui::held(uint32_t i) const { for (auto& f : fingers) if (f.second.owner == i) return &f.second; return nullptr; }
void Ui::letGo() { fingers.clear(); clicks.clear(); clickAt.clear(); hands = {}; stickX = stickY = 0; pinch = 0; }
void Ui::touch(int i, Phase p, double x, double y) { queue.push_back({i, p, x / scale, y / scale}); touched = true; }
void Ui::events() { // what happened since the last frame, judged by where things were in that frame
  clicks.clear(); clickAt.clear(); for (auto& s : scrolls) { s.second.at = clamp(s.second.at + s.second.speed, 0, s.second.most); s.second.speed *= .93; if (std::abs(s.second.speed) < .1) s.second.speed = 0; }
  for (auto& e : queue) {
    if (e.p == Down) { Finger f{0, e.x, e.y, e.x, e.y, e.x, e.y}; for (auto s = last.rbegin(); s != last.rend(); ++s) if (s->r.has(e.x, e.y)) { f.owner = s->id; if (s->scroller) scrolls[s->scroller].speed = 0; break; } fingers[e.id] = f; pinch = 0; continue; }
    auto i = fingers.find(e.id); if (i == fingers.end()) continue; Finger& f = i->second; double dx = e.x - f.x, dy = e.y - f.y; f.x = e.x; f.y = e.y;
    if (!f.moved && std::hypot(f.x - f.x0, f.y - f.y0) > 9) { f.moved = true; const Spot* s = nullptr; for (auto& q : last) if (q.id == f.owner) s = &q; if (s && s->scroller && s->id != s->scroller && std::abs(f.y - f.y0) > std::abs(f.x - f.x0)) f.owner = s->scroller; }
    if (f.owner) if (auto s = scrolls.find(f.owner); s != scrolls.end() && f.moved) { s->second.at = clamp(s->second.at - dy, 0, s->second.most); s->second.speed = clamp(-dy, -40, 40); }
    if (!f.owner && f.moved && e.p == Move) { // the view: one finger turns it, two fingers zoom
      std::vector<Finger*> free; for (auto& q : fingers) if (!q.second.owner) free.push_back(&q.second); bool eye = g.view == View::Scope && g.page == Page::Flight; double k = eye ? g.height / H : 1.25; if (free.size() == 1) { g.look.x += dx * k; g.look.y += dy * k; } else { double d = std::hypot(free[0]->x - free[1]->x, free[0]->y - free[1]->y); if (pinch > 0 && d > 10) g.look.zoom += std::log(pinch / d) * 6; pinch = d; g.look.atX = ((free[0]->x + free[1]->x) - W) / H; g.look.atY = (H - (free[0]->y + free[1]->y)) / H; }
    }
    if (e.p == Up) { if (f.owner ? !f.moved || (scrolls.find(f.owner) == scrolls.end() && std::hypot(f.x - f.x0, f.y - f.y0) < 26) : !f.moved) { clicks.push_back(f.owner); clickAt.push_back({f.owner, {f.x, f.y}}); } }
    if (e.p == Up || e.p == Cancel) { fingers.erase(i); pinch = 0; }
  }
  queue.clear(); int free = 0; for (auto& f : fingers) free += !f.second.owner; g.look.drag = free > 0;
}

// ---- buttons and friends -----------------------------------------------------------------------------------------------

bool Ui::button(std::string_view s, const Rect& r, int style, bool on, double size, int n) { // style: 0 glass, 1 main, 2 plain text
  uint32_t i = id(s, n); spot(i, r); const Finger* f = held(i); double k = f ? 1.35 : 1; if (style == 1) c.box(r, f ? ink(0xff9a68) : ACCENT, 6); else if (style == 0) { c.box(r, on ? ink(0xff7a3c, .26) : ink(f ? 0x3a424c : 0x10151a, .62), 6); c.box(r, on ? ACCENT : LINE.fade(k), 6, 1); } else if (f) c.box(r, LINE, 6);
  bool was = c.shade; c.shade = false; c.text(s, r.cx(), r.cy() + size * .36, size, style == 1 ? DARK : TEXT, Center, style == 1 ? Bold : Plain); c.shade = was; if (clicked(i)) { g.sound.click(); return true; } return false;
}
bool Ui::hold(std::string_view s, const Rect& r, bool strong) { uint32_t i = id(s); spot(i, r); bool on = held(i); c.box(r, on ? ink(0xff7a3c, .55) : ink(0x10151a, .5), 8); c.box(r, on ? ACCENT : LINE.fade(strong ? 2 : 1.2), 8, 1); bool was = c.shade; c.shade = false; double size = 12.5 * std::min(1.15, r.h / 40); while (size > 8 && c.width(s, size) > r.w - 6) size -= .5; c.text(s, r.cx(), r.cy() + size * .36, size, TEXT, Center); c.shade = was; return on; }
bool Ui::slider(std::string_view name, const Rect& r, double& v, double lo, double hi) {
  uint32_t i = id(name); spot(i, {r.x - 8, r.y - 8, r.w + 16, r.h + 16}); double k = (v - lo) / (hi - lo); const Finger* f = held(i); bool set = false; if (f && (f->moved || r.has(f->x, f->y))) { k = clamp((f->x - r.x) / r.w, 0, 1); set = true; } for (auto& q : clickAt) if (q.first == i) { k = clamp((q.second.first - r.x) / r.w, 0, 1); set = true; }
  double y = r.cy(); c.box({r.x, y - 2, r.w, 4}, LINE, 2); c.box({r.x, y - 2, r.w * k, 4}, ACCENT, 2); c.disc(r.x + r.w * k, y, f ? 10 : 8, TEXT); if (set) v = lo + (hi - lo) * k; return set;
}
bool Ui::row(std::string_view s, std::string_view sub, const Rect& r, bool on, int n, uint32_t dot, bool mark) {
  uint32_t i = id(s, n); spot(i, r); if (on || held(i)) c.box(r, on ? ink(0xff7a3c, .2) : LINE, 5); double x = r.x + 10; if (dot) { c.disc(x + 4, r.cy(), 5, ink(dot)); x += 18; }
  if (sub.empty()) c.text(s, x, r.cy() + 4.7, 13, TEXT); else { c.text(s, x, r.cy() - 1.5, 13, TEXT); c.text(sub, x, r.cy() + 12.5, 10.5, SOFT); } if (mark) c.text("Done", r.r() - 10, r.cy() + 4, 11, HUD, Right); if (clicked(i)) { g.sound.click(); return true; } return false;
}
bool Ui::check(std::string_view s, std::string_view note, double x, double& y, double w, bool& v) {
  double h = note.empty() ? 34 : 26 + c.para(note, 0, 0, w - 58, 11, SOFT, Plain, true) + 6; Rect r{x, y, w, h}; uint32_t i = id(s); spot(i, r); Rect t{x, y + 7, 38, 20}; c.box(t, v ? ACCENT : LINE, 10); c.disc(v ? t.r() - 10 : t.x + 10, t.cy(), 7.5, v ? DARK : TEXT); c.text(s, x + 50, y + 21.5, 13, TEXT); if (!note.empty()) c.para(note, x + 50, y + 26, w - 58, 11, SOFT); y += h + 4; if (clicked(i)) { v = !v; g.sound.click(); return true; } return false;
}
bool Ui::chips(std::string_view name, const std::vector<std::string>& l, double x, double& y, double w, int& v) {
  double px = x; bool hit = false; uint32_t was = scope; scope = id(name); for (size_t i = 0; i < l.size(); i++) { double t = c.width(l[i], 12) + 22; if (px + t > x + w && px > x) { px = x; y += 36; } if (button(l[i], {px, y, t, 30}, 0, v == (int)i, 12, (int)i)) { v = (int)i; hit = true; } px += t + 6; } scope = was; y += 38; return hit;
}
void Ui::heading(std::string_view s, double x, double& y) { y += 8; c.text(s, x, y + 13, 12, ACCENT, Left, Bold); y += 22; }
void Ui::beginScroll(std::string_view name, const Rect& r) { areaId = id(name); area = r; scroller = 0; spot(areaId, r); scroller = areaId; scrolls[areaId]; c.clip(r); }
double Ui::offset() const { return area.y - scrolls.at(areaId).at; }
void Ui::endScroll(double end) { auto& s = scrolls[areaId]; double h = end - offset(); s.most = std::max(0., h - area.h); s.at = std::min(s.at, s.most); c.unclip(); scroller = 0; if (s.most > 1) { double k = area.h / h, y = area.y + (area.h - area.h * k) * (s.at / s.most); c.box({area.r() - 3, y, 2.5, area.h * k}, LINE.fade(1.6), 1.2); } }
void Ui::panelBox(const Rect& r) { spot(id("panel"), r); c.box(r, PANEL, 10); c.box(r, LINE, 10, 1); }
double Ui::sheet(std::string_view t) { c.box({0, 0, W, H}, ink(0x07090c, .86)); spot(id("sheet"), {0, 0, W, H}); c.text(t, L, T + 26, 22, TEXT, Left, Bold); if (button("Back", {R - 74, T + 4, 74, 32})) g.act(Act::Menu); return T + 46; }

// ---- menus ----------------------------------------------------------------------------------------------------------------

void Ui::title() {
  c.blend({0, 0, W * .62, H}, ink(0x04060a, .62), ink(0x04060a, 0)); double x = L + 14, y = T + 14; const Mission* next = &MISSIONS[0]; for (auto& m : MISSIONS) if (!g.done.count(m.id)) { next = &m; break; }
  c.text("Spaceship Simulator", x, y + 30, 32, TEXT, Left, Bold); c.text("The real Solar System, at its real size.", x, y + 54, 14, SOFT); y += 72; if (!g.notice.empty()) y += c.para(g.notice, x, y, 360, 12, AMBER) + 6;
  if (button(g.done.count("first") ? "Next mission: " + next->title : "Start flying", {x, y, 270, 44}, 1, false, 15)) { g.notice.clear(); g.begin(next->start, next); } y += 54; static const std::pair<const char*, Page> P[] = {{"Missions", Page::Missions}, {"Free flight", Page::Free}, {"Controls", Page::Controls}, {"Settings", Page::Settings}, {"Credits", Page::Credits}}; int k = 0;
  for (auto& p : P) { if (button(p.first, {x + (k % 2) * 138., y + (k / 2) * 44., 132, 38}, 0, false, 14)) g.go(p.second); k++; } c.text("Version " VERSION ", native", x, B - 4, 11, SOFT);
}
void Ui::missions() {
  double top = sheet("Missions"), w = std::min(270., (R - L) * .38); if (missionAt < 0) { missionAt = 0; for (size_t i = 0; i < MISSIONS.size(); i++) if (!g.done.count(MISSIONS[i].id)) { missionAt = (int)i; break; } }
  beginScroll("list", {L, top, w, B - top}); double y = offset(); for (size_t i = 0; i < MISSIONS.size(); i++) { auto& m = MISSIONS[i]; if (row(m.title, m.place, {L, y, w - 8, 42}, missionAt == (int)i, (int)i, 0, g.done.count(m.id))) missionAt = (int)i; y += 45; } endScroll(y);
  auto& m = MISSIONS[missionAt]; double x = L + w + 22, tw = R - x - 8; beginScroll("detail", {x, top, R - x, B - top - 50}); y = offset(); c.text(m.title, x, y + 18, 18, TEXT, Left, Bold); y += 28; y += c.para(m.brief, x, y, tw, 13, TEXT) + 8; for (auto& s : m.steps) { c.disc(x + 4, y + 9, 2, ACCENT); y += c.para(s.text, x + 14, y, tw - 14, 12.5, SOFT) + 4; } c.text(fmt("About %d minutes", m.minutes), x, y + 16, 12, SOFT); y += 26; endScroll(y);
  if (button("Start mission", {x, B - 42, 190, 42}, 1, false, 15)) g.begin(m.start, &m);
}
void Ui::freeFlight() {
  double top = sheet("Free flight"), w = std::min(270., (R - L) * .38); int n = (int)SITES.size(); beginScroll("list", {L, top, w, B - top}); double y = offset(); heading("On the ground", L + 8, y); for (int i = 0; i < n; i++) { if (row(SITES[i].name, BODIES[SITES[i].body].name, {L, y, w - 8, 42}, freeAt == i, i)) freeAt = i; y += 44; }
  heading("In orbit", L + 8, y); if (row("Meridian Station", "Earth", {L, y, w - 8, 42}, freeAt == n, n)) freeAt = n; y += 44; for (int i = 0; i < N_BODIES; i++) { if (row(BODIES[i].name, "", {L, y, w - 8, 34}, freeAt == n + 1 + i, n + 1 + i, BODIES[i].color)) freeAt = n + 1 + i; y += 36; } endScroll(y);
  const Site* s = freeAt < n ? &SITES[freeAt] : nullptr; int b = s ? s->body : freeAt == n ? EARTH : freeAt - n - 1; const Body& O = BODIES[b]; double x = L + w + 22, tw = R - x - 8; y = top; c.text(s ? s->name : freeAt == n ? "Meridian Station" : O.name, x, y + 18, 18, TEXT, Left, Bold); y += 28; y += c.para(s ? s->note : freeAt == n ? "A station 420 km above the Earth, circling it every 93 minutes." : O.blurb, x, y, tw, 13, TEXT) + 10;
  if (freeAt != n && O.kind != Kind::Star) { heading("Light", x, y); chips("light", {"Right now", "Morning", "Noon", "Sunset", "Night"}, x, y, tw, freeLight); }
  if (button("Start flight", {x, B - 42, 190, 42}, 1, false, 15)) {
    static const double SUN[] = {NAN, 20, 88, 1.2, -30}; Start p; if (freeAt == n) { p.kind = Start::AtStation; p.away = 700; } else if (s) { p.kind = Start::AtSite; p.site = s->id; p.sun = SUN[freeLight]; } else { p.kind = Start::InOrbit; p.body = b; p.alt = O.kind == Kind::Star ? O.radius * 6 : O.kind == Kind::Gas ? O.radius * .9 : O.air ? std::max(O.air->top * 1.6, O.radius * .07) : std::max(8000., O.radius * .06); p.lat = 12; p.heading = 80; if (O.kind != Kind::Star) p.sun = SUN[freeLight]; } g.begin(p, nullptr);
  }
}
void Ui::settings() {
  auto& S = g.settings; if (qualityWas == -2) { qualityWas = S.quality; onlineWas = S.onlineEarth; } double top = sheet("Settings"), w = std::min(R - L, 620.), x = L; bool change = false; beginScroll("list", {L, top, R - L, B - top}); double y = offset();
  heading("Graphics", x, y); c.text("Picture quality", x, y + 13, 13, TEXT); y += 22; int q = S.quality + 1; static const char* Q[] = {"Low", "Medium", "High", "Ultra"}; if (chips("quality", {std::string("Automatic (") + Q[g.bestQuality()] + ")", "Low", "Medium", "High", "Ultra"}, x, y, w, q)) { S.quality = q - 1; change = true; }
  static const char* SAY[] = {"Saves battery. Half of the pixels, short view of fine ground.", "For most phones. Finer ground, softer shadows, better air.", "For strong phones. Full maps, long shadows, smoother edges.", "Everything on: every pixel of the screen, the finest ground, the sharpest shadows and the richest air. For the fastest phones; it may be slow and warm."}; int now = S.quality < 0 ? g.bestQuality() : S.quality; y += c.para(SAY[now], x, y - 4, w, 11.5, SOFT) + 8;
  c.text(fmt("Sharpness: %d%%", (int)std::lround(S.sharp * 100)), x, y + 13, 13, TEXT); change |= slider("sharp", {x + 170, y, w - 190, 20}, S.sharp, .5, 2); y += 34; S.sharp = std::round(S.sharp * 20) / 20;
  c.text(fmt("Field of view: %d\u00b0", (int)std::lround(S.fov)), x, y + 13, 13, TEXT); change |= slider("fov", {x + 170, y, w - 190, 20}, S.fov, 40, 85); y += 38; int r = S.rate == 30 ? 1 : S.rate == 60 ? 2 : S.rate == 90 ? 3 : S.rate == 120 ? 4 : 0; c.text("Pictures per second", x, y + 13, 13, TEXT); y += 22; if (chips("rate", {"Automatic", "30", "60", "90", "120"}, x, y, w, r)) { static const int F[] = {0, 30, 60, 90, 120}; S.rate = F[r]; change = true; }
  change |= check("Keep the picture smooth", "Draws fewer pixels by itself when the picture gets slow. Turn it off to always keep the sharpness you chose.", x, y, w, S.adapt); change |= check("Show pictures per second", "", x, y, w, S.showFps); change |= check("Satellite photos of Earth", "Loads photos of the ground near you from Esri and heights from Amazon, over the internet.", x, y, w, S.onlineEarth);
  heading("Flying", x, y); change |= check("Realistic machinery", "The tank runs empty, the reactor and the skin get hot, and wings stall. Fill the tank at a base, at the station or on ice.", x, y, w, S.real); change |= check("Realistic damage", "Hard landings, heat, and the inside of the Sun and gas planets can destroy the ship.", x, y, w, S.tough); change |= check("Swap nose up and nose down", "", x, y, w, S.invertPitch); change |= check("Vibration", "", x, y, w, S.buzz);
  c.text(fmt("Size of the controls: %d%%", (int)std::lround(S.padSize * 100)), x, y + 13, 13, TEXT); change |= slider("pads", {x + 220, y, w - 240, 20}, S.padSize, .7, 1.4); y += 34;
  heading("Marks in the sky", x, y); change |= check("The path ahead", "Draws where the ship goes with the engines off, with its highest and lowest points.", x, y, w, S.trajectory); change |= check("Names of planets and moons", "", x, y, w, S.labels); change |= check("Constellations and star names", "", x, y, w, S.constellations);
  heading("Sound", x, y); c.text("Volume", x, y + 13, 13, TEXT); change |= slider("volume", {x + 170, y, w - 190, 20}, S.volume, 0, 1); y += 34; change |= check("Music", "", x, y, w, S.music); c.para("Graphics: " + gl::caps.chip, x, y + 8, w, 10.5, SOFT.fade(.8)); y += 40; endScroll(y); if (change) g.apply();
}
void Ui::controls() {
  static const std::vector<std::pair<const char*, std::vector<std::pair<const char*, const char*>>>> A = {
    {"Steering", {{"Stick", "Turn left and right. Push up for nose down, pull down for nose up. Settings can swap this"}, {"Up, Down", "Hold to rise and descend"}, {"Roll", "Hold to roll. Next to the station these buttons slide the ship"}}}, {"Speed", {{"Speed up, Slow down", "Hold for more or less throttle, inside your level. You can also slide the throttle bar"}, {"+ and \u2212", "Next or previous level: this changes your top speed"}, {"Boost", "Hold for 150% of the level"}, {"Stop", "Cut the engines and stop"}}},
    {"Engines", {{"Hover, Main", "Hover near the ground, main engines for space"}, {"Light", "Light drive, up to 10 times the speed of light"}, {"Faster", "Faster light drive, up to 100 times"}, {"Super", "Super light drive, up to 1000 times"}, {"Star", "Star drive, up to 10 million times. A minute to the nearest stars, and as far as 30 light-years"}}}, {"Autopilot", {{"Fly there", "Fly to the target"}, {"Land", "Land here"}, {"Nose", "Hold the nose along your path, against it, or at the target"}, {"Orbit", "Auto orbit: moving, or fixed above one place"}}}, {"Time", {{"+ and \u2212", "At the top: time runs faster or slower. Hold to run through the speeds"}, {"1\u00d7", "Tap the number for all speeds. Everything runs faster together, the ship and the autopilot too: up to 100\u00d7 in flight, a million on the ground or in an auto orbit"}, {"Date", "Tap it to jump to another date"}}},
    {"Looking around", {{"One finger", "Drag to look around"}, {"Two fingers", "Spread to move closer or to zoom"}, {"View", "Outside, cockpit, nose"}, {"Ship", "Fuel, heat, radiation, air and clocks"}, {"Back", "Menu"}}}, {"Telescope", {{"Two fingers", "Spread to zoom to what is between them, up to 5 trillion times"}, {"Tap", "Choose a star, a nebula or a world and follow it"}, {"Look at", "Lists of worlds, nebulae, clusters, famous stars and places"}, {"Infrared", "See through the dust, to the centre of the galaxy"}}}};
  double top = sheet("Controls"), cw = (R - L - 24) / 2; beginScroll("list", {L, top, R - L, B - top}); double y0 = offset(), ys[2] = {y0, y0}; y0 += c.para("Fly with both thumbs. A Bluetooth game controller works too.", L, y0, R - L, 13, SOFT) + 6; ys[0] = ys[1] = y0;
  for (auto& s : A) { int k = ys[1] < ys[0]; double x = L + k * (cw + 24), &y = ys[k]; heading(s.first, x, y); for (auto& r : s.second) { double a = c.para(r.first, x, y, 88, 12.5, TEXT, Bold), b = c.para(r.second, x + 98, y, cw - 104, 12.5, SOFT); y += std::max(a, b) + 5; } } endScroll(std::max(ys[0], ys[1]) + 10);
}
void Ui::credits() {
  static const std::pair<const char*, const char*> A[] = {{"Moon", "Colour from the LROC Wide Angle Camera (NASA, GSFC, Arizona State University). Heights from the LOLA laser on the same spacecraft, with LROC stereo terrain at landing sites."}, {"Mars", "Viking colour mosaic and MOLA heights (NASA, JPL, USGS), with CTX and HiRISE terrain at landing sites."}, {"Earth", "Blue Marble and Black Marble (NASA Earth Observatory). Heights from Terrain Tiles on AWS. Photos near the ground: Esri World Imagery, Maxar, Earthstar Geographics and the GIS user community."},
    {"Other worlds", "Mercury (MESSENGER), Venus (Magellan), the moons of Jupiter and Saturn (Voyager, Galileo, Cassini), Pluto and Charon (New Horizons), Ceres and Vesta (Dawn), Phobos (Viking): NASA, JPL, ESA and USGS Astrogeology."}, {"Clouds", "Jupiter, Saturn, Venus and Earth clouds: Solar System Scope, CC BY 4.0."}, {"Sky", "Stars from the d3-celestial catalogue (Olaf Frohn, BSD). Their distances from the Hipparcos satellite (ESA). The stars you can fly to come from the lists of nearest stars on Wikipedia, which collect the measurements of Gaia, Hipparcos and RECONS. The Milky Way is 720,000 separate stars, placed at random after the real shape of the galaxy."}, {"Deep sky", "Places, distances and sizes of the nebulae, clusters and famous stars: published values collected on Wikipedia. Their clouds are generated, not photographed. The stars that appear in the telescope beyond the catalogue are made up after the real shape of the galaxy."}, {"Positions", "Orbits from JPL, the Moon after Jean Meeus, spin from the IAU."}, {"Letters", "B612, the typeface made for Airbus cockpits (SIL Open Font License)."}, {"Code", "stb libraries by Sean Barrett (public domain) and etcpak by Bartosz Taudul (BSD). Written by Claude Opus 5.6."}};
  double top = sheet("Credits"); beginScroll("list", {L, top, R - L, B - top}); double y = offset(), w = R - L; y += c.para("The maps are real measurements. The ship, the station, the bases and the light drive are invented.", L, y, w, 13, SOFT) + 10; for (auto& a : A) { double h = std::max(c.para(a.first, L, y, 120, 12.5, TEXT, Bold), c.para(a.second, L + 130, y, w - 140, 12.5, SOFT)); y += h + 8; } endScroll(y + 10);
}
void Ui::pause() {
  c.box({0, 0, W, H}, ink(0x04060a, .5)); spot(id("sheet"), {0, 0, W, H}); double x = L + 14, y = T + 18; c.text("Paused", x, y + 26, 28, TEXT, Left, Bold); c.text(g.mission ? g.mission->title : g.ship.body().name, x, y + 48, 14, SOFT); y += 66; if (button("Continue", {x, y, 270, 44}, 1, false, 15)) g.go(Page::Flight); y += 54;
  if (button("Map", {x, y, 132, 38}, 0, false, 14)) g.go(Page::Map); if (button("Controls", {x + 138, y, 132, 38}, 0, false, 14)) g.go(Page::Controls); y += 44; if (button("Settings", {x, y, 132, 38}, 0, false, 14)) g.go(Page::Settings); if (button("Hide controls", {x + 138, y, 132, 38}, 0, false, 14)) { g.hud = false; g.go(Page::Flight); } y += 44; if (button("Start again", {x, y, 132, 38}, 0, false, 14)) g.restart(); if (button("Main menu", {x + 138, y, 132, 38}, 0, false, 14)) g.toTitle();
}
void Ui::ending(std::string_view head, const std::string& text) {
  c.box({0, 0, W, H}, ink(0x04060a, .5)); spot(id("sheet"), {0, 0, W, H}); double x = L + 14, y = T + 30; c.text(head, x, y + 26, 28, TEXT, Left, Bold); y += 44; y += c.para(text, x, y, 420, 14, SOFT) + 18;
  if (g.page == Page::Lost) { if (button("Try again", {x, y, 270, 44}, 1, false, 15)) g.restart(); y += 54; } else { const Mission* next = nullptr; for (size_t i = 0; i + 1 < MISSIONS.size(); i++) if (g.mission == &MISSIONS[i]) next = &MISSIONS[i + 1]; if (next) { if (button("Next: " + next->title, {x, y, 270, 44}, 1, false, 15)) { g.begin(next->start, next); return; } y += 54; } if (button("Keep flying here", {x, y, 270, 38}, 0, false, 14)) { g.stay(); return; } y += 46; } if (button("Main menu", {x, y, 270, 38}, 0, false, 14)) g.toTitle();
}

// ---- one frame ----------------------------------------------------------------------------------------------------------------

void Ui::input() { // before the game moves on
  events(); Commands d = device; auto add = [](double a, double b) { return clamp(a + b, -1, 1); }; g.hands = {add(hands.pitch, d.pitch), add(hands.yaw, d.yaw), add(hands.roll, d.roll), add(hands.lift, d.lift), add(hands.side, d.side), add(hands.throttle, d.throttle), hands.boost || d.boost, hands.brake || d.brake}; if (g.page != Page::Flight || !g.hud) g.hands = d; if (g.page != Page::Flight && g.page != Page::Title) g.look.x = g.look.y = g.look.zoom = 0;
}
void Ui::back() { if (g.page == Page::Title) { leave = true; return; } if (g.page == Page::Lost || g.page == Page::Won) { g.toTitle(); return; } if (!g.hud) { g.hud = true; return; } g.act(Act::Menu); }
void Ui::draw(int w, int h, double density) {
  scale = std::max(h / 620., std::min(density, std::min(h / 372., w / 740.))); W = w / scale; H = h / scale; L = std::max(12., insets.l / scale + 4); R = W - std::max(12., insets.r / scale + 4); T = std::max(8., insets.t / scale + 2); B = H - std::max(8., insets.b / scale + 2); now = g.now; spots.clear(); scroller = 0; Page p = g.page; if (p != shown) { if (shown == Page::Settings && (qualityWas != g.settings.quality || onlineWas != g.settings.onlineEarth)) restart = true; if (shown == Page::Settings) qualityWas = -2; if (p == Page::Map) { pick = g.target ? g.target : g.hereTarget(); nearMap = !pick.body && (pick.star || g.deep()); hasSpot = pick.type == Target::Place; spotLat = pick.site.lat; spotLon = pick.site.lon; } shown = p; letGo(); }
  scope = 0; scope = id("page", (int)p); hands = {}; c.begin(nullptr, w, h, scale); if (p == Page::Flight || p == Page::Pause || p == Page::Map) symbols(p != Page::Map);
  switch (p) { case Page::Title: title(); break; case Page::Missions: missions(); break; case Page::Free: freeFlight(); break; case Page::Settings: settings(); break; case Page::Controls: controls(); break; case Page::Credits: credits(); break; case Page::Flight: hud(); break; case Page::Pause: pause(); break; case Page::Map: map(); break; case Page::Lost: ending("The ship is lost", g.ship.crashed); break; case Page::Won: ending("Mission complete", g.mission ? g.mission->end : ""); break; }
  if (g.settings.showFps) { c.shade = true; c.text(fmt("%d per second, %d \u00d7 %d, %dk triangles", (int)std::lround(g.fps), g.world->litTarget().w, g.world->litTarget().h, gl::tris / 1000), (L + R) / 2, H - 3, 10, SOFT, Center); c.shade = false; }
  if (!gl::error.empty()) c.para("Please send a picture of this to Claude. " + gl::error.substr(0, 600), L, H * .5, W * .6, 9, RED);
  c.end(); last = spots; clicks.clear(); clickAt.clear();
}
