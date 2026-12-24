// Every world in the game. GM, radii, poles and spin are the published JPL and IAU values;
// atmosphere figures are standard-atmosphere fits. Order matters: a parent comes before its moons.
#include "astro.h"

static const Air air_venus = {9200.,65.,15900.,737.,160000., {0.000004,0.000006,0.000005}, 15900., {0.00003,0.000022,0.000009}, {2e-7,0.000002,0.000009}, 14000., {0.7,0.7,0.7}, {0.,0.,0.}, 0.5};
static const Air air_earth = {101.325,1.225,8200.,288.,120000., {0.0000056,0.000014,0.0000305}, 8000., {0.0000042,0.0000042,0.0000042}, {4.5e-7,4.5e-7,4.5e-7}, 1200., {0.8,0.8,0.8}, {6.5e-7,0.000001881,8.5e-8}, 0.3};
static const Air air_mars = {0.61,0.02,11100.,210.,110000., {1.2e-7,2.8e-7,6.5e-7}, 11100., {0.000023,0.0000176,0.0000116}, {5e-7,0.0000028,0.0000074}, 11000., {0.62,0.68,0.79}, {0.,0.,0.}, 0.22};
static const Air air_jupiter = {100.,0.16,27000.,130.,351000., {3.5e-7,8e-7,0.0000017}, 27000., {7e-7,7e-7,7e-7}, {0.,0.,0.}, 16200., {0.6,0.6,0.6}, {0.,0.,0.}, 0.5};
static const Air air_saturn = {100.,0.19,59500.,130.,773500., {3.5e-7,7.2e-7,0.00000119}, 59500., {7e-7,7e-7,7e-7}, {0.,0.,0.}, 35700., {0.6,0.6,0.6}, {0.,0.,0.}, 0.5};
static const Air air_titan = {147.,5.4,21000.,94.,400000., {0.0000012,0.0000022,0.0000034}, 21000., {0.000016,0.0000105,0.0000042}, {3e-7,0.0000024,0.000006}, 45000., {0.55,0.55,0.55}, {0.,0.,0.}, 0.2};
static const Air air_uranus = {100.,0.42,27700.,130.,360100., {1.75e-7,7.599999999999999e-7,0.0000017}, 27700., {7e-7,7e-7,7e-7}, {0.,0.,0.}, 16620., {0.6,0.6,0.6}, {0.,0.,0.}, 0.5};
static const Air air_neptune = {100.,0.45,19700.,130.,256100., {1.4699999999999998e-7,6.8e-7,0.00000187}, 19700., {7e-7,7e-7,7e-7}, {0.,0.,0.}, 11820., {0.6,0.6,0.6}, {0.,0.,0.}, 0.5};
static const Air air_pluto = {0.001,0.00001,50000.,44.,220000., {1.2e-7,2.6e-7,5.5e-7}, 45000., {2e-7,2e-7,2.2e-7}, {0.,0.,0.}, 40000., {0.6,0.6,0.6}, {0.,0.,0.}, 0.5};

const Body BODIES[N_BODIES] = {
  {"sun", "Sun", -1, Kind::Star, 132712440018000000000., 695700000., 1., {1.,1.,1.}, {286.13,63.87,84.176,14.1844}, 0., nullptr, "", "", 0xfff1dd, 1., 0.4, 0., 0., "", 0x0, {},
    "Our star. Its surface is about 5,500 °C and it holds 99.8% of the mass of the Solar System."},
  {"mercury", "Mercury", 0, Kind::Rock, 22032000000000., 2439400., 1., {1.,1.,1.}, {281.0103,61.4155,329.5988,6.1385108}, 0., nullptr, "mercury", "mercury", 0x8f8880, 0.14, 0.55, 1., 0., "", 0x0, {},
    "The smallest planet and the closest to the Sun. Days reach 430 °C and nights fall to -180 °C."},
  {"venus", "Venus", 0, Kind::Rock, 324859000000000., 6051000., 1., {0.5,1.85,2.6}, {272.76,67.16,160.2,-1.4813688}, 0., &air_venus, "venus", "venus", 0xe8d3a2, 0.69, 0.35, 0.05, 62000., "venus_clouds", 0xf0dcae, {},
    "Hidden under thick acid clouds. The air at the ground presses 92 times harder than on Earth."},
  {"earth", "Earth", 0, Kind::Rock, 398600441800000., 6371000., 1., {1.,1.,1.}, {0.,90.,190.147,360.9856235}, 0., &air_earth, "earth", "earth", 0x7f9dc4, 0.37, 0.45, 0., 0., "", 0x0, {},
    "Home. The only world known to carry oceans, breathable air and life."},
  {"moon", "Moon", 3, Kind::Rock, 4904869500000., 1737400., 1., {1.,1.,1.}, {269.9949,66.5392,38.3213,13.17635815}, 384400000., nullptr, "moon", "moon", 0xa29f98, 0.12, 0.5, 1., 0., "", 0x0, {"p_taurus","p_apollo17","p_tranquility","p_hadley","p_tycho","p_copernicus"},
    "Earth’s only natural moon. Twelve people have walked here, all between 1969 and 1972."},
  {"mars", "Mars", 0, Kind::Rock, 42828370000000., 3396190., 1., {1.,1.,1.}, {317.68143,52.8865,176.63,350.89198226}, 0., &air_mars, "mars", "mars", 0xc07a4e, 0.17, 0.45, 0.45, 0., "", 0x0, {"p_olympus","p_valles","p_gale_wide","p_gale","p_jezero_wide","p_jezero"},
    "A cold desert with the tallest volcano and one of the longest canyons in the Solar System."},
  {"phobos", "Phobos", 5, Kind::Rock, 708700., 11100., 1., {1.,1.,1.}, {317.68,52.9,35.06,1128.844585}, 9376000., nullptr, "phobos", "phobos", 0x6d625a, 0.07, 0.5, 1., 0., "", 0x0, {},
    "A 22 km lump that circles Mars three times a day and is slowly spiralling in."},
  {"deimos", "Deimos", 5, Kind::Rock, 96200., 6200., 1., {1.,1.,1.}, {316.65,53.52,79.41,285.161897}, 23463000., nullptr, "", "", 0x7b7066, 0.07, 0.7, 0.5, 0., "", 0x0, {},
    "The smaller moon of Mars. You could jump off it and never come back down."},
  {"vesta", "Vesta", 0, Kind::Rock, 17288000000., 262700., 1., {1.,1.,1.}, {309.031,42.235,285.39,1617.3329428}, 0., nullptr, "vesta", "vesta", 0x9d948a, 0.42, 0.5, 1., 0., "", 0x0, {},
    "The brightest asteroid. A giant impact tore a hole at its south pole deeper than Everest is high."},
  {"ceres", "Ceres", 0, Kind::Rock, 62632500000., 470000., 1., {1.,1.,1.}, {291.418,66.764,170.65,952.1532}, 0., nullptr, "ceres", "ceres", 0x6f6e6c, 0.09, 0.5, 1., 0., "", 0x0, {},
    "The largest object in the asteroid belt, with bright salt deposits in Occator crater."},
  {"jupiter", "Jupiter", 0, Kind::Gas, 126686534000000000., 71492000., 0.93513, {1.,1.,1.}, {268.056595,64.495303,284.95,870.536}, 0., &air_jupiter, "jupiter", "", 0xc9b59a, 0.52, 0.4, 0., 0., "", 0x0, {},
    "The largest planet. The Great Red Spot is a storm wider than Earth."},
  {"io", "Io", 10, Kind::Rock, 5959916000000., 1821600., 1., {1.,1.,1.}, {268.05,64.5,200.39,203.4889538}, 421800000., nullptr, "io", "", 0xd8c46a, 0.63, 0.35, 0., 0., "", 0x0, {},
    "The most volcanic world known, squeezed and heated by Jupiter’s gravity."},
  {"europa", "Europa", 10, Kind::Rock, 3202739000000., 1560800., 1., {1.,1.,1.}, {268.08,64.51,36.022,101.3747235}, 671100000., nullptr, "europa", "", 0xd3c4ab, 0.67, 0.22, 0.04, 0., "", 0x0, {},
    "A cracked shell of ice over a salt-water ocean that may be 100 km deep."},
  {"ganymede", "Ganymede", 10, Kind::Rock, 9887834000000., 2631200., 1., {1.,1.,1.}, {268.2,64.57,44.064,50.3176081}, 1070400000., nullptr, "ganymede", "", 0x8f8676, 0.43, 0.35, 0.6, 0., "", 0x0, {},
    "The largest moon in the Solar System, bigger than Mercury."},
  {"callisto", "Callisto", 10, Kind::Rock, 7179289000000., 2410300., 1., {1.,1.,1.}, {268.72,64.83,259.51,21.5710715}, 1882700000., nullptr, "callisto", "", 0x6a5f55, 0.17, 0.4, 1., 0., "", 0x0, {},
    "The most heavily cratered object known. Its surface is four billion years old."},
  {"saturn", "Saturn", 0, Kind::Gas, 37931187000000000., 60268000., 0.90204, {1.,1.,1.}, {40.589,83.537,38.9,810.7939024}, 0., &air_saturn, "saturn", "", 0xdcc9a0, 0.47, 0.4, 0., 0., "", 0x0, {},
    "The ringed planet. The main rings span 280,000 km but are often only about 10 m thick."},
  {"enceladus", "Enceladus", 15, Kind::Rock, 7202700000., 252100., 1., {1.,1.,1.}, {40.66,83.52,6.32,262.7318996}, 238042000., nullptr, "enceladus", "", 0xeef3f6, 1., 0.35, 0.35, 0., "", 0x0, {},
    "A bright ice moon that sprays its hidden ocean into space from its south pole."},
  {"tethys", "Tethys", 15, Kind::Rock, 41207000000., 531100., 1., {1.,1.,1.}, {40.66,83.52,8.95,190.6979085}, 294670000., nullptr, "tethys", "", 0xd6d6d4, 0.8, 0.45, 1., 0., "", 0x0, {},
    "Nearly pure water ice, with a canyon that runs three quarters of the way around it."},
  {"dione", "Dione", 15, Kind::Rock, 73113000000., 561400., 1., {1.,1.,1.}, {40.66,83.52,357.6,131.5349316}, 377420000., nullptr, "dione", "", 0xc4c4c4, 0.7, 0.45, 1., 0., "", 0x0, {},
    "An icy moon with bright cliffs hundreds of metres high."},
  {"rhea", "Rhea", 15, Kind::Rock, 153940000000., 763800., 1., {1.,1.,1.}, {40.38,83.55,235.16,79.6900478}, 527070000., nullptr, "rhea", "", 0xb9b7b3, 0.7, 0.45, 1., 0., "", 0x0, {},
    "Saturn’s second largest moon, an old and battered ball of ice."},
  {"titan", "Titan", 15, Kind::Rock, 8978138000000., 2574700., 1., {1.,1.,1.}, {39.4827,83.4279,186.5855,22.5769768}, 1221870000., &air_titan, "titan", "", 0xd9a24e, 0.22, 0.3, 0.03, 130000., "", 0xd99a45, {},
    "The only moon with thick air. Its lakes and rain are liquid methane."},
  {"iapetus", "Iapetus", 15, Kind::Rock, 120500000000., 734500., 1., {1.,1.,1.}, {318.16,75.03,355.2,4.5379572}, 3560840000., nullptr, "iapetus", "", 0x8b7c6c, 0.3, 0.5, 1., 0., "", 0x0, {},
    "One half is as dark as coal and the other as bright as snow."},
  {"uranus", "Uranus", 0, Kind::Gas, 5793939000000000., 25559000., 0.97707, {1.,1.,1.}, {257.311,-15.175,203.81,-501.1600928}, 0., &air_uranus, "", "", 0xb5dbdf, 0.51, 0.4, 0., 0., "", 0x0, {},
    "An ice giant that rolls around the Sun on its side."},
  {"miranda", "Miranda", 22, Kind::Rock, 4400000000., 235800., 1., {1.,1.,1.}, {257.43,-15.08,30.7,-254.6906892}, 129900000., nullptr, "", "", 0xa9a7a4, 0.32, 0.95, 0.8, 0., "", 0x0, {},
    "A patchwork moon. It has a cliff about 20 km high. No full map exists, so its ground here is generated."},
  {"titania", "Titania", 22, Kind::Rock, 228000000000., 788900., 1., {1.,1.,1.}, {257.43,-15.1,77.74,-41.3514316}, 436300000., nullptr, "", "", 0x9c938c, 0.35, 0.5, 1., 0., "", 0x0, {},
    "The largest moon of Uranus. No full map exists, so its ground here is generated."},
  {"neptune", "Neptune", 0, Kind::Gas, 6836529000000000., 24764000., 0.98292, {1.,1.,1.}, {299.36,43.46,249.978,541.1397757}, 0., &air_neptune, "", "", 0x9cc7dd, 0.44, 0.4, 0., 0., "", 0x0, {},
    "The most distant planet, with winds above 2,000 km/h. Its true colour is close to that of Uranus."},
  {"triton", "Triton", 25, Kind::Rock, 1427600000000., 1353400., 1., {1.,1.,1.}, {299.36,41.17,296.53,-61.2572637}, 354759000., nullptr, "triton", "", 0xc8bfae, 0.76, 0.25, 0.08, 0., "", 0x0, {},
    "It orbits backwards, so it was probably captured. Nitrogen geysers erupt from its ice."},
  {"pluto", "Pluto", 0, Kind::Rock, 871000000000., 1188300., 1., {1.,1.,1.}, {132.993,-6.163,302.695,56.3625225}, 0., &air_pluto, "pluto", "pluto", 0xc9ab8b, 0.52, 0.4, 0.35, 0., "", 0x0, {},
    "A dwarf planet with a heart-shaped glacier of frozen nitrogen and mountains of water ice."},
  {"charon", "Charon", 27, Kind::Rock, 105800000000., 606000., 1., {1.,1.,1.}, {132.993,-6.163,122.695,56.3625225}, 19596000., nullptr, "charon", "charon", 0x8d8a88, 0.3, 0.45, 0.6, 0., "", 0x0, {},
    "Half as wide as Pluto. The two always show each other the same face."},
};

// What each file in assets/heights holds: size, step, height range, and the area it covers (west, south, east, north).
const HeightInfo HEIGHTS[] = {
  {"ceres", 2048, 1024, 4., -27933.3, 17012.1, {0.,0.,0.,0.}, 0.},
  {"charon", 2048, 1024, 6., -14074.7, 6870.2, {0.,0.,0.,0.}, 0.},
  {"earth", 4096, 2048, 5., -10348.2, 6451.2, {0.,0.,0.,0.}, 0.},
  {"mars", 4096, 2048, 5., -8163.9, 21155.3, {0.,0.,0.,0.}, 0.},
  {"mercury", 4096, 2048, 6., -5372.9, 4469.6, {0.,0.,0.,0.}, 0.},
  {"moon", 4096, 2048, 4., -9069.3, 10650.8, {0.,0.,0.,0.}, 0.},
  {"p_apollo17", 1024, 1024, 0.1, -2924.1, -1349., {30.566747,20.008622,30.953253,20.371378}, 11000.},
  {"p_copernicus", 1024, 1024, 1., -3692.8, 826., {-22.588618,7.146659,-17.571382,12.093341}, 150000.},
  {"p_gale", 1024, 1024, 0.25, -4616.9, -474.9, {137.146105,-4.903059,137.653895,-4.396941}, 30000.},
  {"p_gale_wide", 512, 512, 2., -4600.3, 1333.1, {135.567161,-7.224473,139.632839,-3.175527}, 240000.},
  {"p_hadley", 1024, 1024, 1., -3067.2, 2908.7, {1.42608,24.151327,5.83392,28.108673}, 120000.},
  {"p_jezero", 1024, 1024, 0.5, -2715.8, -1494.6, {77.092149,18.099459,77.767851,18.740541}, 38000.},
  {"p_jezero_wide", 512, 512, 2., -4155.7, 686.1, {75.366452,16.375527,79.633548,20.424473}, 240000.},
  {"p_olympus", 1024, 1024, 2., -2796.8, 21199.9, {-140.922232,11.901758,-126.677768,25.398242}, 800000.},
  {"p_taurus", 1024, 1024, 1., -3788.3, 478.4, {28.651784,18.211327,32.868216,22.168673}, 120000.},
  {"p_tranquility", 768, 768, 0.5, -2506.4, -1076.3, {21.988892,-0.810005,24.957108,2.158005}, 90000.},
  {"p_tycho", 1024, 1024, 1., -3539.3, 1828.7, {-14.759067,-45.783341,-7.960933,-40.836659}, 150000.},
  {"p_valles", 1280, 1280, 2., -5499., 6913.3, {-78.697337,-17.091772,-63.302663,-1.908228}, 900000.},
  {"phobos", 512, 256, 1., -2940., 2917., {0.,0.,0.,0.}, 0.},
  {"pluto", 2048, 1024, 6., -4040., 6084.9, {0.,0.,0.,0.}, 0.},
  {"venus", 2048, 1024, 8., -2885.4, 11366.9, {0.,0.,0.,0.}, 0.},
  {"vesta", 2048, 1024, 8., -50739., 30267.5, {0.,0.,0.,0.}, 0.},
};
const int N_HEIGHTS = 22;

// Places worth visiting. Coordinates are the real ones.
const std::vector<Site> SITES = {
  {"apollo17", "Taurus-Littrow", 4, 20.1905, 30.7723, "Apollo 17, 1972. The last people on the Moon worked in this valley.", true},
  {"apollo11", "Tranquility Base", 4, 0.6741, 23.473, "Apollo 11, 1969. The first footprints on another world.", false},
  {"hadley", "Hadley Rille", 4, 26.1322, 3.6339, "Apollo 15, 1971. A lava channel 300 m deep below 4 km mountains.", false},
  {"tycho", "Tycho crater", 4, -43.05, -11., "An 85 km crater with a 1.6 km mountain in the middle.", false},
  {"copernicus", "Copernicus crater", 4, 9.3, -20.2, "Terraced walls almost 4 km high.", false},
  {"ksc", "Cape Canaveral", 3, 28.6084, -80.6043, "Launch Complex 39A, where Apollo 11 left for the Moon.", true},
  {"algiers", "Algiers", 3, 36.72, 3.09, "The white city on the Mediterranean coast.", false},
  {"lagos", "Lagos", 3, 6.5, 3.35, "The largest city in Africa, on the Gulf of Guinea.", false},
  {"eclipse", "Eclipse path, Spain", 3, 42.6, -4.4, "In the middle of the Moon's shadow on 12 August 2026.", false},
  {"everest", "Mount Everest", 3, 27.96, 86.83, "The highest mountain on Earth, 8,849 m.", false},
  {"canyon", "Grand Canyon", 3, 36.1, -112.09, "Carved 1.8 km deep by the Colorado River.", false},
  {"richat", "Eye of the Sahara", 3, 21.124, -11.4, "Rings of rock 40 km wide that astronauts use as a landmark.", false},
  {"jezero", "Jezero crater", 5, 18.4447, 77.4508, "The Perseverance rover landed here in 2021, beside an ancient river delta.", true},
  {"gale", "Gale crater", 5, -4.5895, 137.4417, "The Curiosity rover landed here in 2012, at the foot of Mount Sharp.", false},
  {"olympus", "Olympus Mons", 5, 18.35, -133.1, "The summit crater of the tallest volcano known, 21 km up.", false},
  {"valles", "Valles Marineris", 5, -9.8, -71.5, "A canyon up to 7 km deep and as long as the United States is wide.", false},
  {"occator", "Occator crater", 9, 19.6, -120.7, "Bright salt left behind by brine from below.", false},
  {"pluto", "Sputnik Planitia", 27, 24., 176., "A glacier of frozen nitrogen: the heart of Pluto.", false},
};
