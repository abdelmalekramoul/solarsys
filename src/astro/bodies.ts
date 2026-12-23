/**
 * Every world in the game. Gravity (GM), radii, poles and spin come from the published
 * JPL and IAU values; atmosphere figures are standard-atmosphere fits.
 */
export type SurfaceKind = 'star' | 'rock' | 'gas';

export interface AirModel {
  /** Surface pressure in kPa, density in kg/m3 and scale height in metres. */
  pressure: number;
  density: number;
  scaleHeight: number;
  temperature: number;
  /** Height where the air is treated as gone. */
  top: number;
  /** Scattering per metre at the surface: Rayleigh (gas) and Mie (dust, haze), for red, green, blue. */
  rayleigh: [number, number, number];
  rayleighH: number;
  mie: [number, number, number];
  mieAbsorb: [number, number, number];
  mieH: number;
  /** How strongly haze throws light forwards, per colour. */
  mieG: [number, number, number];
  ozone?: [number, number, number];
  /** Average ground brightness, for light bounced back into the sky. */
  albedo: number;
}

export interface BodyDef {
  id: string;
  name: string;
  parent: string | null;
  kind: SurfaceKind;
  gm: number;
  radius: number;
  /** Polar radius divided by equatorial radius. */
  squash?: number;
  /** Colour correction of the map. */
  tint?: [number, number, number];
  /** IAU rotation: pole RA, pole Dec, prime meridian at J2000, degrees per day. */
  spin: [number, number, number, number];
  /** Moons only: orbit radius in metres. Moons keep one face to their planet. */
  orbit?: number;
  air?: AirModel;
  map?: string;
  height?: string;
  /** Plain colour used from far away and where no map exists. */
  color: number;
  /** Geometric brightness, used when the world is only a dot. */
  albedo: number;
  /** How bumpy the generated small-scale ground is, 0 to 1, and how cratered. */
  rough?: number;
  craters?: number;
  /** Unbroken cloud or haze that hides the ground from above: height in metres, and a map if there is one. */
  deck?: { height: number; map?: string; color: number };
  /** Real survey patches available for this world. */
  patches?: string[];
  blurb: string;
}

const EARTH_AIR: AirModel = {
  pressure: 101.325, density: 1.225, scaleHeight: 8200, temperature: 288, top: 120e3,
  rayleigh: [5.6e-6, 14.0e-6, 30.5e-6], rayleighH: 8000,
  mie: [4.2e-6, 4.2e-6, 4.2e-6], mieAbsorb: [0.45e-6, 0.45e-6, 0.45e-6], mieH: 1200, mieG: [0.8, 0.8, 0.8],
  ozone: [0.65e-6, 1.881e-6, 0.085e-6], albedo: 0.3,
};
const MARS_AIR: AirModel = {
  pressure: 0.61, density: 0.020, scaleHeight: 11100, temperature: 210, top: 110e3,
  rayleigh: [0.12e-6, 0.28e-6, 0.65e-6], rayleighH: 11100,
  mie: [2.3e-5, 1.76e-5, 1.16e-5], mieAbsorb: [0.5e-6, 2.8e-6, 7.4e-6], mieH: 11000, mieG: [0.62, 0.68, 0.79],
  albedo: 0.22,
};
const VENUS_AIR: AirModel = {
  pressure: 9200, density: 65, scaleHeight: 15900, temperature: 737, top: 160e3,
  rayleigh: [4.0e-6, 6.0e-6, 5.0e-6], rayleighH: 15900,
  mie: [3.0e-5, 2.2e-5, 0.9e-5], mieAbsorb: [0.2e-6, 2.0e-6, 9e-6], mieH: 14000, mieG: [0.7, 0.7, 0.7],
  albedo: 0.5,
};
const TITAN_AIR: AirModel = {
  pressure: 147, density: 5.4, scaleHeight: 21000, temperature: 94, top: 400e3,
  rayleigh: [1.2e-6, 2.2e-6, 3.4e-6], rayleighH: 21000,
  mie: [1.6e-5, 1.05e-5, 0.42e-5], mieAbsorb: [0.3e-6, 2.4e-6, 6e-6], mieH: 45000, mieG: [0.55, 0.55, 0.55],
  albedo: 0.2,
};
const PLUTO_AIR: AirModel = {
  pressure: 0.001, density: 1e-5, scaleHeight: 50000, temperature: 44, top: 220e3,
  rayleigh: [0.12e-6, 0.26e-6, 0.55e-6], rayleighH: 45000,
  mie: [2e-7, 2e-7, 2.2e-7], mieAbsorb: [0, 0, 0], mieH: 40000, mieG: [0.6, 0.6, 0.6],
  albedo: 0.5,
};
const giant = (density: number, scaleHeight: number, tint: [number, number, number]): AirModel => ({
  pressure: 100, density, scaleHeight, temperature: 130, top: scaleHeight * 13,
  rayleigh: [0.35e-6 * tint[0], 0.8e-6 * tint[1], 1.7e-6 * tint[2]], rayleighH: scaleHeight,
  mie: [7e-7, 7e-7, 7e-7], mieAbsorb: [0, 0, 0], mieH: scaleHeight * 0.6, mieG: [0.6, 0.6, 0.6],
  albedo: 0.5,
});

export const BODIES: BodyDef[] = [
  { id: 'sun', name: 'Sun', parent: null, kind: 'star', gm: 1.32712440018e20, radius: 6.957e8, spin: [286.13, 63.87, 84.176, 14.1844], color: 0xfff1dd, albedo: 1, blurb: 'Our star. Its surface is about 5,500 °C and it holds 99.8% of the mass of the Solar System.' },
  { id: 'mercury', name: 'Mercury', parent: 'sun', kind: 'rock', gm: 2.2032e13, radius: 2439400, spin: [281.0103, 61.4155, 329.5988, 6.1385108], map: 'mercury', height: 'mercury', color: 0x8f8880, albedo: 0.14, rough: 0.55, craters: 1, blurb: 'The smallest planet and the closest to the Sun. Days reach 430 °C and nights fall to -180 °C.' },
  { id: 'venus', name: 'Venus', parent: 'sun', kind: 'rock', gm: 3.24859e14, radius: 6051000, spin: [272.76, 67.16, 160.2, -1.4813688], air: VENUS_AIR, deck: { height: 62e3, map: 'venus_clouds', color: 0xf0dcae }, map: 'venus', tint: [0.5, 1.85, 2.6], height: 'venus', color: 0xe8d3a2, albedo: 0.69, rough: 0.35, craters: 0.05, blurb: 'Hidden under thick acid clouds. The air at the ground presses 92 times harder than on Earth.' },
  { id: 'earth', name: 'Earth', parent: 'sun', kind: 'rock', gm: 3.986004418e14, radius: 6371000, spin: [0, 90, 190.147, 360.9856235], air: EARTH_AIR, map: 'earth', height: 'earth', color: 0x7f9dc4, albedo: 0.37, rough: 0.45, craters: 0, blurb: 'Home. The only world known to carry oceans, breathable air and life.' },
  { id: 'moon', name: 'Moon', parent: 'earth', kind: 'rock', gm: 4.9048695e12, radius: 1737400, spin: [269.9949, 66.5392, 38.3213, 13.17635815], orbit: 384400e3, map: 'moon', height: 'moon', color: 0xa29f98, albedo: 0.12, rough: 0.5, craters: 1, patches: ['p_taurus', 'p_apollo17', 'p_tranquility', 'p_hadley', 'p_tycho', 'p_copernicus'], blurb: 'Earth’s only natural moon. Twelve people have walked here, all between 1969 and 1972.' },
  { id: 'mars', name: 'Mars', parent: 'sun', kind: 'rock', gm: 4.282837e13, radius: 3396190, spin: [317.68143, 52.8865, 176.63, 350.89198226], air: MARS_AIR, map: 'mars', height: 'mars', color: 0xc07a4e, albedo: 0.17, rough: 0.45, craters: 0.45, patches: ['p_olympus', 'p_valles', 'p_gale_wide', 'p_gale', 'p_jezero_wide', 'p_jezero'], blurb: 'A cold desert with the tallest volcano and one of the longest canyons in the Solar System.' },
  { id: 'phobos', name: 'Phobos', parent: 'mars', kind: 'rock', gm: 7.087e5, radius: 11100, spin: [317.68, 52.9, 35.06, 1128.844585], orbit: 9376e3, map: 'phobos', height: 'phobos', color: 0x6d625a, albedo: 0.07, rough: 0.5, craters: 1, blurb: 'A 22 km lump that circles Mars three times a day and is slowly spiralling in.' },
  { id: 'deimos', name: 'Deimos', parent: 'mars', kind: 'rock', gm: 9.62e4, radius: 6200, spin: [316.65, 53.52, 79.41, 285.161897], orbit: 23463e3, color: 0x7b7066, albedo: 0.07, rough: 0.7, craters: 0.5, blurb: 'The smaller moon of Mars. You could jump off it and never come back down.' },
  { id: 'vesta', name: 'Vesta', parent: 'sun', kind: 'rock', gm: 1.7288e10, radius: 262700, spin: [309.031, 42.235, 285.39, 1617.3329428], map: 'vesta', height: 'vesta', color: 0x9d948a, albedo: 0.42, rough: 0.5, craters: 1, blurb: 'The brightest asteroid. A giant impact tore a hole at its south pole deeper than Everest is high.' },
  { id: 'ceres', name: 'Ceres', parent: 'sun', kind: 'rock', gm: 6.26325e10, radius: 470000, spin: [291.418, 66.764, 170.65, 952.1532], map: 'ceres', height: 'ceres', color: 0x6f6e6c, albedo: 0.09, rough: 0.5, craters: 1, blurb: 'The largest object in the asteroid belt, with bright salt deposits in Occator crater.' },
  { id: 'jupiter', name: 'Jupiter', parent: 'sun', kind: 'gas', gm: 1.26686534e17, radius: 71492000, squash: 0.93513, spin: [268.056595, 64.495303, 284.95, 870.536], air: giant(0.16, 27000, [1, 1, 1]), map: 'jupiter', color: 0xc9b59a, albedo: 0.52, blurb: 'The largest planet. The Great Red Spot is a storm wider than Earth.' },
  { id: 'io', name: 'Io', parent: 'jupiter', kind: 'rock', gm: 5.959916e12, radius: 1821600, spin: [268.05, 64.5, 200.39, 203.4889538], orbit: 421800e3, map: 'io', color: 0xd8c46a, albedo: 0.63, rough: 0.35, craters: 0, blurb: 'The most volcanic world known, squeezed and heated by Jupiter’s gravity.' },
  { id: 'europa', name: 'Europa', parent: 'jupiter', kind: 'rock', gm: 3.202739e12, radius: 1560800, spin: [268.08, 64.51, 36.022, 101.3747235], orbit: 671100e3, map: 'europa', color: 0xd3c4ab, albedo: 0.67, rough: 0.22, craters: 0.04, blurb: 'A cracked shell of ice over a salt-water ocean that may be 100 km deep.' },
  { id: 'ganymede', name: 'Ganymede', parent: 'jupiter', kind: 'rock', gm: 9.887834e12, radius: 2631200, spin: [268.2, 64.57, 44.064, 50.3176081], orbit: 1070400e3, map: 'ganymede', color: 0x8f8676, albedo: 0.43, rough: 0.35, craters: 0.6, blurb: 'The largest moon in the Solar System, bigger than Mercury.' },
  { id: 'callisto', name: 'Callisto', parent: 'jupiter', kind: 'rock', gm: 7.179289e12, radius: 2410300, spin: [268.72, 64.83, 259.51, 21.5710715], orbit: 1882700e3, map: 'callisto', color: 0x6a5f55, albedo: 0.17, rough: 0.4, craters: 1, blurb: 'The most heavily cratered object known. Its surface is four billion years old.' },
  { id: 'saturn', name: 'Saturn', parent: 'sun', kind: 'gas', gm: 3.7931187e16, radius: 60268000, squash: 0.90204, spin: [40.589, 83.537, 38.9, 810.7939024], air: giant(0.19, 59500, [1, 0.9, 0.7]), map: 'saturn', color: 0xdcc9a0, albedo: 0.47, blurb: 'The ringed planet. The main rings span 280,000 km but are often only about 10 m thick.' },
  { id: 'enceladus', name: 'Enceladus', parent: 'saturn', kind: 'rock', gm: 7.2027e9, radius: 252100, spin: [40.66, 83.52, 6.32, 262.7318996], orbit: 238042e3, map: 'enceladus', color: 0xeef3f6, albedo: 1.0, rough: 0.35, craters: 0.35, blurb: 'A bright ice moon that sprays its hidden ocean into space from its south pole.' },
  { id: 'tethys', name: 'Tethys', parent: 'saturn', kind: 'rock', gm: 4.1207e10, radius: 531100, spin: [40.66, 83.52, 8.95, 190.6979085], orbit: 294670e3, map: 'tethys', color: 0xd6d6d4, albedo: 0.8, rough: 0.45, craters: 1, blurb: 'Nearly pure water ice, with a canyon that runs three quarters of the way around it.' },
  { id: 'dione', name: 'Dione', parent: 'saturn', kind: 'rock', gm: 7.3113e10, radius: 561400, spin: [40.66, 83.52, 357.6, 131.5349316], orbit: 377420e3, map: 'dione', color: 0xc4c4c4, albedo: 0.7, rough: 0.45, craters: 1, blurb: 'An icy moon with bright cliffs hundreds of metres high.' },
  { id: 'rhea', name: 'Rhea', parent: 'saturn', kind: 'rock', gm: 1.5394e11, radius: 763800, spin: [40.38, 83.55, 235.16, 79.6900478], orbit: 527070e3, map: 'rhea', color: 0xb9b7b3, albedo: 0.7, rough: 0.45, craters: 1, blurb: 'Saturn’s second largest moon, an old and battered ball of ice.' },
  { id: 'titan', name: 'Titan', parent: 'saturn', kind: 'rock', gm: 8.978138e12, radius: 2574700, spin: [39.4827, 83.4279, 186.5855, 22.5769768], orbit: 1221870e3, air: TITAN_AIR, deck: { height: 130e3, color: 0xd99a45 }, map: 'titan', color: 0xd9a24e, albedo: 0.22, rough: 0.3, craters: 0.03, blurb: 'The only moon with thick air. Its lakes and rain are liquid methane.' },
  { id: 'iapetus', name: 'Iapetus', parent: 'saturn', kind: 'rock', gm: 1.205e11, radius: 734500, spin: [318.16, 75.03, 355.2, 4.5379572], orbit: 3560840e3, map: 'iapetus', color: 0x8b7c6c, albedo: 0.3, rough: 0.5, craters: 1, blurb: 'One half is as dark as coal and the other as bright as snow.' },
  { id: 'uranus', name: 'Uranus', parent: 'sun', kind: 'gas', gm: 5.793939e15, radius: 25559000, squash: 0.97707, spin: [257.311, -15.175, 203.81, -501.1600928], air: giant(0.42, 27700, [0.5, 0.95, 1]), color: 0xb5dbdf, albedo: 0.51, blurb: 'An ice giant that rolls around the Sun on its side.' },
  { id: 'miranda', name: 'Miranda', parent: 'uranus', kind: 'rock', gm: 4.4e9, radius: 235800, spin: [257.43, -15.08, 30.7, -254.6906892], orbit: 129900e3, color: 0xa9a7a4, albedo: 0.32, rough: 0.95, craters: 0.8, blurb: 'A patchwork moon. It has a cliff about 20 km high. No full map exists, so its ground here is generated.' },
  { id: 'titania', name: 'Titania', parent: 'uranus', kind: 'rock', gm: 2.28e11, radius: 788900, spin: [257.43, -15.1, 77.74, -41.3514316], orbit: 436300e3, color: 0x9c938c, albedo: 0.35, rough: 0.5, craters: 1, blurb: 'The largest moon of Uranus. No full map exists, so its ground here is generated.' },
  { id: 'neptune', name: 'Neptune', parent: 'sun', kind: 'gas', gm: 6.836529e15, radius: 24764000, squash: 0.98292, spin: [299.36, 43.46, 249.978, 541.1397757], air: giant(0.45, 19700, [0.42, 0.85, 1.1]), color: 0x9cc7dd, albedo: 0.44, blurb: 'The most distant planet, with winds above 2,000 km/h. Its true colour is close to that of Uranus.' },
  { id: 'triton', name: 'Triton', parent: 'neptune', kind: 'rock', gm: 1.4276e12, radius: 1353400, spin: [299.36, 41.17, 296.53, -61.2572637], orbit: 354759e3, map: 'triton', color: 0xc8bfae, albedo: 0.76, rough: 0.25, craters: 0.08, blurb: 'It orbits backwards, so it was probably captured. Nitrogen geysers erupt from its ice.' },
  { id: 'pluto', name: 'Pluto', parent: 'sun', kind: 'rock', gm: 8.71e11, radius: 1188300, spin: [132.993, -6.163, 302.695, 56.3625225], air: PLUTO_AIR, map: 'pluto', height: 'pluto', color: 0xc9ab8b, albedo: 0.52, rough: 0.4, craters: 0.35, blurb: 'A dwarf planet with a heart-shaped glacier of frozen nitrogen and mountains of water ice.' },
  { id: 'charon', name: 'Charon', parent: 'pluto', kind: 'rock', gm: 1.058e11, radius: 606000, spin: [132.993, -6.163, 122.695, 56.3625225], orbit: 19596e3, map: 'charon', height: 'charon', color: 0x8d8a88, albedo: 0.3, rough: 0.45, craters: 0.6, blurb: 'Half as wide as Pluto. The two always show each other the same face.' },
];

export const BODY_INDEX: Record<string, number> = Object.fromEntries(BODIES.map((b, i) => [b.id, i]));
export const bodyDef = (id: string) => {
  const i = BODY_INDEX[id];
  if (i === undefined) throw new Error(`Unknown body: ${id}`);
  return BODIES[i];
};
