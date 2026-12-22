/** Places worth visiting. Coordinates are the real ones. */
export interface Site { id: string; name: string; body: string; lat: number; lon: number; note: string; base?: boolean }

export const SITES: Site[] = [
  { id: 'apollo17', name: 'Taurus-Littrow', body: 'moon', lat: 20.1905, lon: 30.7723, note: 'Apollo 17, 1972. The last people on the Moon worked in this valley.', base: true },
  { id: 'apollo11', name: 'Tranquility Base', body: 'moon', lat: 0.6741, lon: 23.473, note: 'Apollo 11, 1969. The first footprints on another world.' },
  { id: 'hadley', name: 'Hadley Rille', body: 'moon', lat: 26.1322, lon: 3.6339, note: 'Apollo 15, 1971. A lava channel 300 m deep below 4 km mountains.' },
  { id: 'tycho', name: 'Tycho crater', body: 'moon', lat: -43.05, lon: -11.0, note: 'An 85 km crater with a 1.6 km mountain in the middle.' },
  { id: 'copernicus', name: 'Copernicus crater', body: 'moon', lat: 9.3, lon: -20.2, note: 'Terraced walls almost 4 km high.' },
  { id: 'ksc', name: 'Cape Canaveral', body: 'earth', lat: 28.6084, lon: -80.6043, note: 'Launch Complex 39A, where Apollo 11 left for the Moon.', base: true },
  { id: 'algiers', name: 'Algiers', body: 'earth', lat: 36.72, lon: 3.09, note: 'The white city on the Mediterranean coast.' },
  { id: 'lagos', name: 'Lagos', body: 'earth', lat: 6.5, lon: 3.35, note: 'The largest city in Africa, on the Gulf of Guinea.' },
  { id: 'eclipse', name: 'Eclipse path, Spain', body: 'earth', lat: 42.6, lon: -4.4, note: 'In the middle of the Moon\'s shadow on 12 August 2026.' },
  { id: 'everest', name: 'Mount Everest', body: 'earth', lat: 27.96, lon: 86.83, note: 'The highest mountain on Earth, 8,849 m.' },
  { id: 'canyon', name: 'Grand Canyon', body: 'earth', lat: 36.1, lon: -112.09, note: 'Carved 1.8 km deep by the Colorado River.' },
  { id: 'richat', name: 'Eye of the Sahara', body: 'earth', lat: 21.124, lon: -11.40, note: 'Rings of rock 40 km wide that astronauts use as a landmark.' },
  { id: 'jezero', name: 'Jezero crater', body: 'mars', lat: 18.4447, lon: 77.4508, note: 'The Perseverance rover landed here in 2021, beside an ancient river delta.', base: true },
  { id: 'gale', name: 'Gale crater', body: 'mars', lat: -4.5895, lon: 137.4417, note: 'The Curiosity rover landed here in 2012, at the foot of Mount Sharp.' },
  { id: 'olympus', name: 'Olympus Mons', body: 'mars', lat: 18.35, lon: -133.1, note: 'The summit crater of the tallest volcano known, 21 km up.' },
  { id: 'valles', name: 'Valles Marineris', body: 'mars', lat: -9.8, lon: -71.5, note: 'A canyon up to 7 km deep and as long as the United States is wide.' },
  { id: 'occator', name: 'Occator crater', body: 'ceres', lat: 19.6, lon: -120.7, note: 'Bright salt left behind by brine from below.' },
  { id: 'pluto', name: 'Sputnik Planitia', body: 'pluto', lat: 24, lon: 176, note: 'A glacier of frozen nitrogen: the heart of Pluto.' },
];

export const siteById = (id: string) => SITES.find(s => s.id === id)!;
