// ---------- what Earth's air does to sunlight ----------
// Extinction per metre at sea level for red, green and blue (about 680, 550 and 440 nm)
const RAYLEIGH = [5.8e-6, 13.5e-6, 33.1e-6];  // air molecules, scale height 8.5 km
const OZONE = [0.65e-6, 1.88e-6, 0.085e-6];   // ozone layer, 10 to 40 km up
const MIE = 4.4e-6;                           // haze and dust, scale height 1.2 km

interface Sunlight {
  rgb: number[];    // share of red, green and blue that arrives
  visible: number;  // share of all sunlight that arrives (heat and light)
  uva: number; uvb: number; uvc: number; xray: number;
  airmass: number;  // how much air is in the way, compared with straight up at sea level
}

// Walk from the observer towards the Sun and add up everything in the way.
// h = observer height in metres, mu = cosine of the Sun's angle from straight up
function sunlightAt(h: number, mu: number): Sunlight {
  const r0 = RE + Math.max(0, h), top = RE + 100e3, b = r0 * mu;
  const ground = mu < 0 && r0 * r0 * (1 - mu * mu) < RE * RE; // the planet itself is in the way
  const disc = b * b - (r0 * r0 - top * top);
  let air = 0, haze = 0, o3 = 0, high = 0;
  if (disc > 0 && !ground) {
    const t0 = Math.max(0, -b - Math.sqrt(disc)), t1 = -b + Math.sqrt(disc);
    for (let i = 0, prev = t0; i < 200 && t1 > t0; i++) {
      const next = t0 + (t1 - t0) * Math.pow((i + 1) / 200, 2), ds = next - prev;
      const t = (prev + next) / 2, z = Math.sqrt(r0 * r0 + t * t + 2 * b * t) - RE;
      air += Math.exp(-z / 8500) * ds;
      haze += Math.exp(-z / 1200) * ds;
      o3 += Math.max(0, 1 - Math.abs(z - 25e3) / 15e3) * ds;
      high += Math.exp(-z / 8500) * ds;
      prev = next;
    }
  }
  const pass = (tau: number) => (ground ? 0 : Math.exp(-tau));
  const airmass = air / 8500, ozone = o3 / 15e3, dust = MIE * haze;
  const rgb = [0, 1, 2].map(i => pass(RAYLEIGH[i] * air + OZONE[i] * o3 + dust));
  return {
    rgb,
    // water vapour takes some of the infrared, low in the atmosphere
    visible: (rgb[0] + rgb[1] + rgb[2]) / 3 * Math.exp(-0.13 * Math.min(6, haze / 1200)),
    uva: pass(0.5 * airmass + 1.2 * dust),                // 365 nm
    uvb: pass(1.1 * airmass + 1.1 * ozone + 1.3 * dust),  // 305 nm, mostly stopped by ozone
    uvc: pass(2.6 * airmass + 90 * ozone),                // 254 nm
    xray: pass(high / 8500 * 3e5),                        // stopped very high up
    airmass
  };
}
