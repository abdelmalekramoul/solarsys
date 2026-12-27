# Spaceship Simulator, native Android

Fly a spaceship through the real Solar System, on your phone. The worlds have their real size, place, gravity, terrain and light.

This version is a real Android game. It is written in C++ and draws straight on the graphics chip of the phone with OpenGL ES. There is no browser inside and no web code. The older app that shows the web version is on the branch `solarsys-android-project`, and the browser extension is on `spaceship-simulator-game-by-opus`.

## Install
1. On your phone, open the Releases page of this repository and download the newest `solarsys-native-….apk`.
2. Open the downloaded file. Android asks once if your browser may install apps: allow it.
3. Press Install. Play Protect may say that it does not know the developer: choose to install anyway.

It needs Android 8 or newer, OpenGL ES 3 and about 60 MB. A phone with 4 GB of memory or more is best. It is called "Spaceship Native" and stays beside the older app.

## Controls

| Touch | What it does |
| --- | --- |
| Stick | Turn left and right, nose up and down |
| Up, Down | Rise and descend |
| Speed up, Slow down | More or less throttle, inside your level |
| + and − | Next or previous level: this changes your top speed |
| Boost, Stop | 150% for as long as you hold it; cut the engines and stop |
| Hover, Main, Light, Faster, Super, Star | The six engines. Super reaches 1000 times the speed of light. Star reaches 10 million times: about a minute to the nearest stars |
| Nose, Wheels, Land | Hold the nose in a direction, wheels, land here by autopilot |
| −, ❚❚, 1×, + at the top | Speed of time, like a timelapse: 1× to 10×, then 15× to 100× and up to a million. Hold + to run through them, tap the number for the whole list |
| Drag, or spread two fingers | Look around, move closer |
| Map, Telescope, Orbit, View, Menu | At the top of the screen. The back gesture opens the menu too |

A Bluetooth game controller or keyboard works too.

## Graphics
Open Menu > Settings. You can change everything while you fly.

- **Picture quality**: Automatic, Low, Medium, High or Ultra. Automatic looks at the graphics chip of your phone.
- **Sharpness**, **frame rate** (30 to 120) and **angle of view**.
- **Keep it smooth**: the game draws fewer pixels by itself when the phone struggles.
- **Show frames per second**: tells you what your phone can do.

## What is real and what is not
Real: maps and heights of the worlds, orbits, gravity, air, heat of re-entry, eclipses, star positions.

## Autopilot and time
- **Fast flights.** The light drive goes as fast as the worlds around it allow and slows down late: about 9 seconds to Mars, 12 to Neptune, 20 to Alpha Centauri.
- **Fast landings.** The light drive goes down to where the air gets thick. From there the landing computer (`Ship::guide`) falls at the highest speed that it can still stop from, and that the belly of the ship can take, and brakes once, evenly, down to the wheels: about half a minute from an orbit around Earth, 20 seconds on the Moon.
- **Timelapse.** Faster time runs the same small steps of flight, only more of them in each picture. So the engines, the autopilot and the machines inside fly exactly as at normal speed. In flight it goes up to 100×. The last seconds of a landing run at no more than 10×.

## The telescope
- **Every star.** The more you zoom, the more stars appear, about 100 billion in all, and each can be magnified until you see its surface (up to 5 trillion times). A star is always found again in the same place.
- **Controls.** Spread two fingers to zoom to what is between them, hold + or −, drag to look around, tap a star, a nebula or a world to follow it. "See it close" finds the zoom that fits, "Whole sky" goes back.
- **From the centre to the edge.** Buttons go to the black hole in the centre of the galaxy, to the last stars on both sides, or to any star at random. Infrared sees through the dust.
- **52 famous things** in their real places, with their real distance and size (`tools/famous.txt`, made into code by `tools/famous.py`): nebulae, star clusters, giant stars, remains of exploded stars, the Andromeda Galaxy. They are clouds of gas worked out in three dimensions, not photographs.

No real telescope can zoom this far. The stars beyond the catalogue, the inner shapes of the nebulae and the look of the surface of other stars are made up.

## The stars

The sky has no picture in it. Every star is a point with its own place in space, so the sky changes when you travel.

- **189 real stars within 30 light-years** (`tools/near_stars.txt`), each with its real place, size, temperature, light and mass. You can fly to all of them: Map, Nearest stars.
- **About 41,000 real stars of our night sky**, 15,000 of them with a measured distance. The others get a likely distance from their brightness and colour.
- **725,800 random stars** for the rest of the Milky Way. They follow the real shape of the galaxy: a disc with arms, a bar in the middle, and dust clouds that hide what is behind them. The real galaxy has more than 100 billion stars, so each point also carries the light of its neighbours. Low quality draws fewer points.

The ship turns back 31 light-years from the Sun. `tools/galaxy.py` makes the files in `assets/sky`.
Close to real: temperature, pressure and layers inside the Sun and the gas planets, and the size of the arcs on the Sun. They rise and fall much faster here than in nature, where one takes hours.
Invented: the ship "Petrel", its endless fuel and its hull that survives the core of the Sun, the station, the landing bases, the three light drives, and the look of the inside of worlds, which nobody has seen.

Near the ground on Earth the app loads satellite photos over the internet. Without a connection it uses the built-in map. You can turn the photos off in Settings.

## Build it yourself
GitHub builds the app after every push to this branch, so you need nothing on your own computer. To build it at home you need the Android SDK with NDK 28.2.13676358 and CMake 3.22.1:

```
cd android && ./gradlew assembleRelease
```

The same game code also runs on Linux without a window. `check` flies to a place and saves a picture, and `physics` tests the laws of flight:

```
cmake -S cpp -B build -G Ninja -DVERSION=test && ninja -C build
ASSETS=assets ./build/physics
ASSETS=assets ./build/check site:jezero picture.png 1200 540
```

To publish a release, write a new version number in the file `VERSION` and push. A version with a dash in it, like `3.1.0-test`, is built and tested but not published.

| Folder | What is in it |
| --- | --- |
| `cpp` | The game: flight, orbits, terrain, drawing, sound, instruments |
| `assets/shaders` | The programs that run on the graphics chip |
| `android` | The small Android part: window, touch, vibration, downloads |
| `assets` | Maps, heights, models, letters, stars |

Credits and licences are in [CREDITS.md](CREDITS.md).
