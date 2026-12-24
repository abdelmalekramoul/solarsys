// What the game asks of the device. Android and the desktop test build each provide these.
#pragma once
#include <cstdint>
#include <string>
#include <vector>

struct Image { int w = 0, h = 0; std::vector<uint8_t> px; }; // RGBA, 8 bits each, first row on top
namespace platform {
std::vector<uint8_t> asset(const std::string& path);                       // a file that ships with the game
bool decode(const uint8_t* data, size_t size, int maxWidth, Image& out);   // webp, png or jpeg; never wider than maxWidth (0: any)
int http(const std::string& url, std::vector<uint8_t>& out);               // status code, 0 without a connection. Blocks
std::string saved(const std::string& name);                                // a small file the game wrote earlier
void save(const std::string& name, const std::string& text);
double now();                                                              // seconds, always going forward
void log(const char* f, ...) __attribute__((format(printf, 1, 2)));
void buzz(int ms);                                                         // short vibration
}
inline Image loadImage(const std::string& path, int maxWidth = 0) {
  auto b = platform::asset(path); Image im;
  if (b.empty() || !platform::decode(b.data(), b.size(), maxWidth, im)) platform::log("cannot read picture %s", path.c_str());
  return im;
}
