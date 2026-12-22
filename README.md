# Spaceship Simulator (browser extension)

Fly a spaceship through the real Solar System. The worlds have their real size, place, gravity, terrain and light.

## Install (no compiling needed)
1. On GitHub choose the branch `spaceship-simulator-game-by-opus`, press Code > Download ZIP, then unzip it.
2. Open chrome://extensions (Edge: edge://extensions, Brave: brave://extensions).
3. Turn on "Developer mode".
4. Click "Load unpacked" and choose the "dist" folder.
5. Click the puzzle icon in the toolbar, then "Spaceship Simulator". The game opens in a new tab.

Keep the unzipped folder where it is; the browser runs the game from it.

## Controls
Keys are named as on an English keyboard. The game goes by the position of the key, so on a French keyboard W is Z and A is Q. In Chrome and Edge the screen shows the letters of your own keyboard.

| Key | What it does |
| --- | --- |
| W / S | More or less throttle, inside your level |
| + / − | Next or previous level: this changes your top speed |
| Shift | Boost: 150% of the level, for as long as you hold it |
| X | Cut the engines and stop |
| A / D, arrows | Turn, nose up and down |
| Q / E | Roll |
| Space / C | Rise and descend |
| H | Hover, or main engines |
| J | Light drive, up to 10 times the speed of light |
| M, T | Map, next target |
| P | Autopilot: fly to the target |
| L | Autopilot: land here |
| F | Hold the nose along your path, against it, level, or at the target |
| V | Outside, cockpit, nose |
| , and . | Slower or faster time |
| Mouse | Drag to look around, scroll to move closer |
| Esc | Menu |

## What is real and what is not
Real: maps and heights of the worlds, orbits, gravity, air, heat of re-entry, eclipses, star positions.
Invented: the ship "Petrel" and its endless fuel, the station, the landing bases, and the light drive.

Near the ground on Earth the game loads satellite photos over the internet. Without a connection it uses the built-in map. You can turn the photos off in Settings.

## Compile after changing the code
1. Install Node.js (version 22.18 or newer) from https://nodejs.org
2. Open a terminal inside the project folder.
3. Run: npm install
4. Run: npm run build
5. On the extensions page, press the reload arrow on Spaceship Simulator.

`npm start` opens a test server, `npm run check` checks the types and `npm test` tests the orbits and the flying.

## Where things are (src folder)
- astro: the worlds, where they are at any moment, gravity
- terrain: ground built from survey heights, in background threads
- render: picture: ground, air, clouds, Sun, stars, shadows, rocks
- ship: shape of the ship, cockpit, flames
- flight: engines, air, landing, light drive, autopilot
- world: space station and landing bases
- game: main loop, keyboard, sound, missions, settings
- ui: screens, instruments, map (TSX)
- extension: what happens when you click the icon

The maps are in dist/assets. The build leaves them alone.

## Publish a new release
1. Raise "version" in package.json and commit it.
2. On GitHub open Actions > "build and publish release" > Run workflow, and choose this branch.

If that version already has a release, the workflow publishes nothing.

Sources of the maps and data are listed in CREDITS.md.
