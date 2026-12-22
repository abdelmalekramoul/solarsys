// Everything you see on top of the 3D view
function Panels() {
  return (
    <div>
<canvas id="view"></canvas>
<div class="box" id="tele"></div>
<canvas id="map" width="340" height="340" aria-label="Orbit map"></canvas>
<div class="box" id="help">
<b>H</b> engines, <b>W / S</b> (French keyboard: <b>Z / S</b>) accelerate or slow, <b>Shift</b> boost, <b>X</b> cut<br />
<b>E</b> roll left, <b>A</b> roll right, <b>↑ ↓</b> pitch, <b>Q D</b> turn<br />
<b>Space / C</b> lift thrusters, <b>J</b> hover hold, <b>K</b> stability assist<br />
<b>O</b> orbit autopilot, <b>1–4</b> time warp, <b>V</b> view<br />
<b>U</b> explore Earth, <b>T</b> telescope, <b>F</b> filter, <b>N</b> fly to Sun, <b>+ / −</b> light drive level (<b>X</b> drop out)<br />
<b>Y</b> pick target, <b>P</b> fly there<br />
<b>B</b> Moon orbit, <b>Backspace</b> restart, <b>I</b> hide help
</div>
<div id="touch"></div>
<div id="msg"></div>
<div class="box" id="drive" style="left:50%;transform:translateX(-50%);bottom:calc(var(--lift,10px) + env(safe-area-inset-bottom,0px));width:min(320px,80vw);text-align:center"><label for="lvl" id="lvlText" style="white-space:pre-line;font-variant-numeric:tabular-nums"></label><input id="lvl" type="range" min="0" max="1000" value="0" style="width:100%;accent-color:#ffb454" /><div style="display:flex;gap:6px;justify-content:center"><button id="navNext">Next target</button><button id="navGo">Fly there</button><button id="flareBtn">Solar flare</button><button id="toRock">Find a rock</button><button id="topoBtn">Elevation map</button><button id="toEarth">Jump to Earth</button><button id="toView">Explore Earth</button><button id="toSun">Jump to Sun</button><button id="toDive">Enter Sun</button><button id="toEye">Eye view</button><button id="toOrbit">Moon orbit</button><button id="toGround">Moon surface</button></div></div>
    </div>
  );
}
document.body.prepend(...Array.from(Panels().childNodes));
