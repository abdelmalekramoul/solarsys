# Spaceship Simulator (browser extension)

Fly a spaceship through the real Solar System and to the nearest stars. The worlds have their real size, place, gravity, terrain and light.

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
| 6 | Star drive, up to 10 million times the speed of light |
| H, J | Hover on or off, light drive on or off |
| O | Auto orbit: moving, or fixed above one place |
| B | Telescope |
| M, T | Maps and quick go, next target |
| P | Autopilot: fly to the target |
| I | In the telescope: infrared |
| L | Autopilot: land here |
| F | Hold the nose along your path, against it, level, or at the target |
| V | Outside, cockpit, nose |
| , and . | Slower or faster time: 1× to 10×, then 15× to 100× and beyond. Hold the key to run through them. Slower than 1× runs backwards, while landed or in auto orbit |
| K | Stop time, start it again |
| Mouse | Drag to look around, scroll to move closer |
| Esc | Menu |

## New in 2.3
- **A telescope for the whole galaxy (B).** The more you zoom, the more stars appear, about 100 billion in all, and every one can be magnified until you see its surface. Click a star to follow it, scroll to zoom to the mouse, use the arrows or drag to look around. A star is always found again in the same place.
- **From the centre to the edge.** One button goes to the black hole in the centre of the galaxy, with the stars crowded around it and its light bent by gravity. Others go to the last stars on both sides of the galaxy, or to any star at random. Infrared (I) sees through the dust.
- **Nebulae and other famous things.** 52 of them in their real places, with their real size and distance: the Orion Nebula, the Horsehead, the Pillars of Creation, the Crab, the Ring, star clusters, giants like Betelgeuse, the Andromeda Galaxy and more. They are clouds of gas in three dimensions, not photographs. T goes to the next one.

## New in 2.2
- **A galaxy of stars instead of a picture.** The Milky Way is made of 725,800 separate stars in three dimensions, each with its own temperature, colour and light, with clouds of dust between them. They are placed at random after the real shape of the galaxy. High quality draws 75% of them, Medium 50% and Low 28%.
- **The nearest stars are real.** 189 stars within 30 light-years of the Sun, in every direction, with their real place, size, temperature, mass and light. 41,000 more from the star catalogue shine at their measured distances.
- **Star drive (6).** Choose a star on the map under "Nearest stars" and press "Fly there": Alpha Centauri is about a minute away. The ship can go as far as 31 light-years from the Sun; the stars beyond can be seen but not reached.

## New in 2.1
- **Two more engines.** Faster light drive (100c) and super light drive (1000c). Neptune is about a minute and a half away. The drives slow down by themselves near worlds.
- **Telescope (B).** Choose a world or a place. It turns to the target, follows it, zooms and focuses by itself. Turn off any of the three to do it by hand.
- **Time controller.** Stop time, run it up to a million times faster, run it backwards, or click the date to choose any day from 1900 to 2099. Click the speed for the whole list.
- **Timelapse.** Faster time runs the same small steps of flight, only more of them in each picture, so the engines and the autopilot fly exactly as at normal speed. In flight it goes up to 100×. The last seconds of a landing run at no more than 10×.
- **Quick autopilot.** About 10 seconds to Mars, 13 to Neptune, 20 to Alpha Centauri. To land, the light drive goes down to where the air gets thick, then the landing computer falls at the highest speed it can still stop from and brakes once: half a minute from an orbit around Earth, 20 seconds on the Moon.
- **Auto orbit (O).** A moving orbit at the height you choose, or a fixed one above one place like a geostationary satellite. The autopilot can start one each time it arrives at a world.
- **Maps with quick go (M).** Every world has its own map. Click a place, or type its latitude and longitude, and press "Go now" to be there at once: on the ground, in the air or in orbit.
- **A living Sun.** Plasma arcs rise and fall back all over the surface, with explosions between them.
- **Fly into the Sun and the gas planets,** down to the core and out the other side. Every rocky world can be landed on.

## What is real and what is not
Real: maps and heights of the worlds, orbits, gravity, air, heat of re-entry, eclipses, star positions, and the size, temperature and light of the nearest stars.
Close to real: temperature, pressure and layers inside the Sun and the gas planets, and the size of the arcs on the Sun. They rise and fall much faster here than in nature, where one takes hours. The Milky Way: the galaxy really has more than 100 billion stars, and most of their places are not known, so the ones here are a random sample.
Invented: the ship "Petrel", its endless fuel and its hull that survives the core of the Sun, the station, the landing bases, the four light drives, the zoom of the telescope (no real one shows the surface of far stars), the look of the surface of other stars, the inner shapes of the nebulae, and the look of the inside of worlds, which nobody has seen.

Near the ground on Earth the game loads satellite photos over the internet. Without a connection it uses the built-in map. You can turn the photos off in Settings.

## Compile after changing the code
1. Install Node.js (version 22.18 or newer) from https://nodejs.org
2. Open a terminal inside the project folder.
3. Run: npm install
4. Run: npm run build
5. On the extensions page, press the reload arrow on Spaceship Simulator.

`npm start` opens a test server, `npm run check` checks the types and `npm test` tests the orbits and the flying.

## Where things are (src folder)
- astro: the worlds and the nearest stars, where they are at any moment, gravity, what is inside them
- terrain: ground built from survey heights, in background threads
- render: picture: ground, air, clouds, Sun and its storms, inside of worlds, stars, shadows, rocks
- ship: shape of the ship, cockpit, flames
- flight: engines, air, landing, light drive, autopilot
- world: space station and landing bases
- game: main loop, telescope, keyboard, sound, missions, settings
- ui: screens, instruments, panels, maps (TSX)
- extension: what happens when you click the icon

The maps are in dist/assets. The build leaves them alone. The stars there (`sky/galaxy.bin`, `sky/stars.bin`) and `src/astro/nearStars.ts` are made by `tools/galaxy.py`, and `src/astro/famous.ts` by `tools/famous.py`, in the branch `native-solarsys-android`.

## Publish a new release
1. Raise "version" in package.json and commit it.
2. On GitHub open Actions > "build and publish release" > Run workflow, and choose this branch.

If that version already has a release, the workflow publishes nothing.

Sources of the maps and data are listed in CREDITS.md.
