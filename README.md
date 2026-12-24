# Spaceship Simulator for Android

Fly a spaceship through the real Solar System, on your phone. The worlds have their real size, place, gravity, terrain and light.

This branch is the Android version. The browser extension lives on the branch `spaceship-simulator-game-by-opus`.

## Install
1. On your phone, open the Releases page of this repository and download the newest `spaceship-simulator-….apk`.
2. Open the downloaded file. Android asks once if your browser may install apps: allow it.
3. Press Install. Play Protect may say that it does not know the developer: choose to install anyway.

It needs Android 8 or newer, about 60 MB, and an up-to-date Android System WebView (the Play Store updates it by itself). A phone with 4 GB of memory or more is best.

## Controls

| Touch | What it does |
| --- | --- |
| Stick | Turn left and right, nose up and down |
| Up, Down | Rise and descend |
| Speed up, Slow down | More or less throttle, inside your level |
| + and − | Next or previous level: this changes your top speed |
| Boost, Stop | 150% for as long as you hold it; cut the engines and stop |
| Hover, Main, Light, Faster, Super | The five engines. Super reaches 1000 times the speed of light |
| Nose, Wheels, Land | Hold the nose in a direction, wheels, land here by autopilot |
| Drag, or spread two fingers | Look around, move closer |
| Map, Telescope, Orbit, View, Menu | At the top of the screen. The back gesture opens the menu too |

A Bluetooth game controller or keyboard works too.

If the picture is slow, choose Low in Settings > Picture quality. The game also draws fewer pixels by itself when the phone struggles.

## What is real and what is not
Real: maps and heights of the worlds, orbits, gravity, air, heat of re-entry, eclipses, star positions.
Close to real: temperature, pressure and layers inside the Sun and the gas planets, and the size of the arcs on the Sun. They rise and fall much faster here than in nature, where one takes hours.
Invented: the ship "Petrel", its endless fuel and its hull that survives the core of the Sun, the station, the landing bases, the three light drives, and the look of the inside of worlds, which nobody has seen.

Near the ground on Earth the app loads satellite photos over the internet. Without a connection it uses the built-in map. You can turn the photos off in Settings.

## Build it yourself
GitHub builds the app after every push to this branch, so you need nothing on your own computer. To build it at home:
1. Install Node.js (version 22.18 or newer) and Android Studio.
2. In the project folder run: npm install, then npm run build.
3. Open the `android` folder in Android Studio and press Run.

`npm start` opens the game in a browser, `npm run check` checks the types and `npm test` tests the orbits and the flying.

## Where things are (src folder)
- astro: the worlds, where they are at any moment, gravity, what is inside them
- terrain: ground built from survey heights, in background threads
- render: picture: ground, air, clouds, Sun and its storms, inside of worlds, stars, shadows, rocks
- ship: shape of the ship, cockpit, flames
- flight: engines, air, landing, light drive, autopilot
- world: space station and landing bases
- game: main loop, telescope, keyboard, sound, missions, settings
- ui: screens, instruments, panels, maps (TSX)
- extension: what happens when you click the icon in the browser version

The `android` folder holds the app around the game: it shows the page on the whole screen, hands it its files, handles the back button, and fetches the ground photos of Earth.

The maps are in dist/assets. The build leaves them alone.

## Publish a new release
1. Raise "version" in package.json and commit it.
2. On GitHub open Actions > "build and publish release" > Run workflow, and choose the branch `solarsys-android-project`.

If that version already has a release, the workflow publishes nothing.

The app is signed with `android/app/shared.keystore`, whose password everyone can read. That is fine for installing it yourself. For Google Play, make a private key and keep it out of the repository.

Sources of the maps and data are listed in CREDITS.md.
