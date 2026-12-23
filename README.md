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
| 1 | Hover |
| 2 | Main engines |
| 3 | Light drive, up to 10 times the speed of light |
| 4 | Faster light drive, up to 100 times the speed of light |
| 5 | Super light drive, up to 1000 times the speed of light |
| H, J | Hover on or off, light drive on or off |
| O | Auto orbit: moving, or fixed above one place |
| B | Telescope |
| M, T | Maps and quick go, next target |
| P | Autopilot: fly to the target |
| L | Autopilot: land here |
| F | Hold the nose along your path, against it, level, or at the target |
| V | Outside, cockpit, nose |
| , and . | Slower or faster time. Slower than 1× runs backwards, while landed or in auto orbit |
| K | Stop time, start it again |
| Mouse | Drag to look around, scroll to move closer |
| Esc | Menu |

## New in 2.1
- **Two more engines.** Faster light drive (100c) and super light drive (1000c). Neptune is about a minute and a half away. The drives slow down by themselves near worlds.
- **Telescope (B).** Choose a world or a place. It turns to the target, follows it, zooms and focuses by itself. Turn off any of the three to do it by hand.
- **Time controller.** Stop time, run it up to a million times faster, run it backwards, or click the date to choose any day from 1900 to 2099.
- **Auto orbit (O).** A moving orbit at the height you choose, or a fixed one above one place like a geostationary satellite. The autopilot can start one each time it arrives at a world.
- **Maps with quick go (M).** Every world has its own map. Click a place, or type its latitude and longitude, and press "Go now" to be there at once: on the ground, in the air or in orbit.
- **A living Sun.** Plasma arcs rise and fall back all over the surface, with explosions between them.
- **Fly into the Sun and the gas planets,** down to the core and out the other side. Every rocky world can be landed on.

## What is real and what is not
Real: maps and heights of the worlds, orbits, gravity, air, heat of re-entry, eclipses, star positions.
Close to real: temperature, pressure and layers inside the Sun and the gas planets, and the size of the arcs on the Sun. They rise and fall much faster here than in nature, where one takes hours.
Invented: the ship "Petrel", its endless fuel and its hull that survives the core of the Sun, the station, the landing bases, the three light drives, and the look of the inside of worlds, which nobody has seen.

Near the ground on Earth the game loads satellite photos over the internet. Without a connection it uses the built-in map. You can turn the photos off in Settings.

## Compile after changing the code
1. Install Node.js (version 22.18 or newer) from https://nodejs.org
2. Open a terminal inside the project folder.
3. Run: npm install
4. Run: npm run build
5. On the extensions page, press the reload arrow on Spaceship Simulator.

`npm start` opens a test server, `npm run check` checks the types and `npm test` tests the orbits and the flying.

## Where things are (src folder)
- astro: the worlds, where they are at any moment, gravity, what is inside them
- terrain: ground built from survey heights, in background threads
- render: picture: ground, air, clouds, Sun and its storms, inside of worlds, stars, shadows, rocks
- ship: shape of the ship, cockpit, flames
- flight: engines, air, landing, light drive, autopilot
- world: space station and landing bases
- game: main loop, telescope, keyboard, sound, missions, settings
- ui: screens, instruments, panels, maps (TSX)
- extension: what happens when you click the icon

The maps are in dist/assets. The build leaves them alone.

## Publish a new release
1. Raise "version" in package.json and commit it.
2. On GitHub open Actions > "build and publish release" > Run workflow, and choose this branch.

If that version already has a release, the workflow publishes nothing.

Sources of the maps and data are listed in CREDITS.md.
