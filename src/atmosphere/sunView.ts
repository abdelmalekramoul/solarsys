// ---------- how the Sun looks from where you are ----------
let lookSun = false, airOn = true, sunTick = 0;
const sunPanel = SunPanel();
document.body.appendChild(sunPanel);

// a plain disc, darker towards its edge as the real Sun is
function discTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), fill = g.createRadialGradient(128, 128, 0, 128, 128, 127);
  for (let i = 0; i <= 10; i++) {
    const r = i / 10, v = Math.round(255 * (0.4 + 0.6 * Math.sqrt(1 - r * r * 0.98)));
    fill.addColorStop(r, `rgb(${v},${v},${v})`);
  }
  g.fillStyle = fill; g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill();
  return new THREE.CanvasTexture(c);
}
// the soft bright patch that haze makes around the Sun (no spikes)
function auraTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), fill = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  fill.addColorStop(0, 'rgba(255,255,255,.9)'); fill.addColorStop(0.15, 'rgba(255,255,255,.35)');
  fill.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = fill; g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}
const sunSprite = (map: any, order: number, blending: any) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, blending }));
  s.renderOrder = order; s.visible = false; scene.add(s); return s;
};
const sunAura = sunSprite(auraTexture(), 9, THREE.AdditiveBlending);
const sunDisc = sunSprite(discTexture(), 10, THREE.NormalBlending);

function setLook(on: boolean) {
  lookSun = on;
  if (on) gv.realSun = true;
  else { cam.fov = 65; cam.updateProjectionMatrix(); }
}
function setAir() {
  airOn = !airOn;
  (sunPanel.querySelector('[data-s=air]') as HTMLElement).textContent = `Air: ${airOn ? 'on' : 'off'} (P)`;
  say(airOn ? 'Atmosphere restored.' : 'Atmosphere removed: this is what would reach the ground without it.');
}
for (const button of sunPanel.querySelectorAll('button') as any) {
  button.onclick = () => {
    button.blur();
    const action = button.dataset.s;
    if (action === 'look') setLook(!lookSun);
    else if (action === 'air') setAir();
    else { gv.realSun = true; skyTime += action === 'hour' ? 3600 : 600; sunAt(); }
  };
}
addEventListener('keydown', e => {
  if (e.repeat) return;
  if (e.code === 'KeyY') setLook(!lookSun);
  if (e.code === 'KeyP') setAir();
});

function atmosphereFrame() {
  // the eye is where the camera is; the ship or the Explore view sits at the origin
  const eyePos = cam.position.clone().add(pos), fromEarth = eyePos.clone().sub(earthPos);
  const distance = fromEarth.length(), up = fromEarth.divideScalar(distance);
  const h = gv.on ? camAlt.value + groundElev(gv.lat, gv.lon) : distance - RE;
  const near = h < 1e6 && !level && !scope;
  const toSun = sunPos().sub(eyePos), sunDistance = toSun.length();
  toSun.divideScalar(sunDistance);
  const mu = up.dot(toSun), elevation = Math.asin(mu) / DEG;
  const space: Sunlight = { rgb: [1, 1, 1], visible: 1, uva: 1, uvb: 1, uvc: 1, xray: 1, airmass: 0 };
  const hidden = h < 1e6 && mu < 0 && distance * distance * (1 - mu * mu) < RE * RE;
  const light = !near ? space : airOn ? sunlightAt(h, mu) : hidden ? { ...space, rgb: [0, 0, 0], visible: 0, uva: 0, uvb: 0, uvc: 0, xray: 0 } : space;
  // 1 = deep in the air, 0 = in space. Spikes need a fierce point of light, so they fade as air thickens.
  const air = near && airOn ? Math.max(0, Math.min(1, (6e4 - h) / 5e4)) : 0;
  const strength = Math.min(1, AU / sunDistance * (AU / sunDistance)); // weaker far from the Sun

  halo.visible = airOn;
  airK.value = airOn ? 1 : 0;
  const peak = Math.max(light.rgb[0], 1e-3);
  const tint = light.rgb.map((v: number) => v / peak);
  sunTint.value.set(1, 1, 1);
  if (near && h < 1e5) {
    sunTint.value.set(light.rgb[0], light.rgb[1], light.rgb[2]).multiplyScalar(1 / Math.max(0.86, peak));
    lamp.color.setRGB(tint[0], tint[1], tint[2]);
    lamp.intensity = 1.6 * light.visible;
  } else lamp.color.set(0xfff6e8);

  glare.material.opacity *= (1 - air) * strength * (lookSun ? 0 : 1); // the zoomed view has a solar filter
  sun.visible = air < 0.5;
  sunDisc.visible = sunAura.visible = air > 0 && !hidden;
  if (sunDisc.visible) {
    // air bends light: near the horizon the Sun looks higher and slightly flattened
    const low = airOn ? Math.exp(-Math.max(0, elevation) / 4) * Math.exp(-h / 8500) : 0;
    const axis = new V3().crossVectors(toSun, up).normalize();
    const seen = toSun.clone().applyAxisAngle(axis, 0.57 * DEG * low);
    const size = 2 * Math.asin(SUN_R / sunDistance), far = 3e6;
    sunDisc.position.copy(cam.position).addScaledVector(seen, far);
    sunDisc.scale.set(far * size, far * size * (1 - 0.17 * low), 1);
    sunDisc.material.color.setRGB(tint[0], 0.15 + 0.85 * tint[1], 0.1 + 0.9 * tint[2]);
    sunDisc.material.opacity = air;
    sunAura.position.copy(sunDisc.position);
    sunAura.scale.setScalar(far * size * (lookSun ? 4 : 9));
    sunAura.material.color.setRGB(tint[0], tint[1], tint[2]);
    sunAura.material.opacity = air * light.visible * (lookSun ? 0.35 : 0.85);
  }

  if (lookSun) { // zoom in on the Sun, like a camera with a safe solar filter
    cam.fov = 5; cam.updateProjectionMatrix();
    cam.up.copy(up); cam.lookAt(cam.position.clone().add(toSun));
    ship.visible = cabin.visible = false;
    if (sunDisc.visible) sunDisc.position.copy(cam.position).addScaledVector(toSun, 3e6), sunAura.position.copy(sunDisc.position);
  }

  sunPanel.style.display = near ? 'block' : 'none';
  if (near && sunTick++ % 10 === 0) {
    const blocked = (v: number) => `${Math.min(100, (1 - v) * 100).toFixed(v > 0.99 || v < 0.01 ? 0 : 1)}%`;
    const row = (a: string, b: string) => `<div class="sunRow">${a}<b>${b}</b></div>`;
    $('sunText').innerHTML = `<b>Sunlight here</b>` +
      row('Sun height', elevation.toFixed(1) + '°') +
      row('Reaching you', hidden ? 'none (Earth in the way)' : Math.round(1361 * strength * light.visible) + ' W/m²') +
      row('Air in the way', hidden ? '–' : light.airmass.toFixed(2) + '×') +
      row('X-rays blocked', blocked(light.xray)) +
      row('UV-C blocked', blocked(light.uvc)) +
      row('UV-B blocked', blocked(light.uvb)) +
      row('UV-A blocked', blocked(light.uva));
  }
}
