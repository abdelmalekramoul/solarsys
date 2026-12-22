# Moon Flyer (browser extension)

## Install (no compiling needed)
1. On GitHub press Code > Download ZIP, then unzip it.
2. Open chrome://extensions (Edge: edge://extensions, Brave: brave://extensions).
3. Turn on "Developer mode".
4. Click "Load unpacked" and choose the "dist" folder.
5. Click the puzzle icon in the toolbar, then "Moon Flyer". The game opens in a new tab.

Keep the unzipped folder where it is; the browser runs the game from it.

## Compile after changing the code
1. Install Node.js (the LTS version) from https://nodejs.org
2. Open a terminal inside the project folder.
3. Run:  npm install
4. Run:  npm run build
5. On the extensions page, press the reload arrow on Moon Flyer.

## Where things are (src folder)
- core     basic settings and the 3D scene
- moon     Moon terrain and detail levels
- earth    map tiles, terrain, sky, "Explore Earth"
- ship     the spaceship and cockpit
- flight   physics, landing, light drive
- sun      the Sun
- atmosphere  what the air does to sunlight
- space    stars and rocks
- game     keyboard, buttons, instruments, main loop
- ui       on-screen panels (TSX)
- extension  what happens when you click the icon

## Note for a developer
The files share one global scope and are joined in the order listed in
tsconfig.json (no import/export). Type checking is loose (strict is off).

## Publish a new release
1. Raise "version" in package.json (for example 1.0.0 to 1.0.1) and commit it.
2. On GitHub open Actions > "build and publish release" > Run workflow.

If that version already has a release, the workflow publishes nothing.
