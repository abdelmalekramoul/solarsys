#!/usr/bin/env python3
"""Makes the sky: the real stars around the Sun, and a Milky Way built from separate stars.

    python3 galaxy.py OUT_DIR HIPPARCOS_JSON OLD_STARS_BIN OLD_SKY_TXT [NEAR_CPP] [NEAR_TS]

Writes stars.bin (real stars of our night sky with their distances), galaxy.bin (random stars that follow the
shape of the Milky Way), sky.txt (names and figures) and the list of stars the ship can fly to.
Lengths are light-years, axes are the game's: X to the March equinox, Y to ecliptic north.
"""
import json, math, re, sys
import numpy as np

HERE = __file__.rsplit('/', 1)[0] if '/' in __file__ else '.'
PC, AU_PER_LY = 3.26156, 63241.077
EPS = math.radians(23.4392911); CE, SE = math.cos(EPS), math.sin(EPS)
rng = np.random.default_rng(20261226)

def world(q):
    """Equatorial axes to the axes of the game."""
    q = np.asarray(q, float); x, y, z = q[..., 0], q[..., 1], q[..., 2]
    return np.stack([x, -SE * y + CE * z, -(CE * y + SE * z)], -1)

def sky_dir(ra, de):
    ra, de = np.radians(ra), np.radians(de); return np.stack([np.cos(de) * np.cos(ra), np.cos(de) * np.sin(ra), np.sin(de)], -1)

# ---- the stars nearby --------------------------------------------------------------------------------------------------

# spectral type: temperature in K, correction from visible to all light in magnitudes (Pecaut and Mamajek)
DWARFS = [('A0', 9700, -.21), ('A1', 9300, -.14), ('A3', 8600, .0), ('A7', 7800, .03), ('F0', 7220, .01), ('F5', 6550, -.01), ('F8', 6180, -.03), ('G0', 5930, -.05), ('G2', 5770, -.08), ('G5', 5660, -.1),
          ('G8', 5490, -.15), ('K0', 5270, -.24), ('K2', 5100, -.33), ('K4', 4600, -.58), ('K5', 4440, -.7), ('K7', 4050, -1.04), ('M0', 3850, -1.36), ('M1', 3660, -1.6), ('M2', 3560, -1.78), ('M3', 3430, -2.05),
          ('M4', 3210, -2.6), ('M5', 3060, -3.1), ('M6', 2810, -4.1), ('M7', 2680, -4.6), ('M8', 2570, -5.1), ('M9', 2380, -5.6)]
rank = lambda t: 'AFGKM'.index(t[0]) * 10 + float(t[1:])
MEASURED = {'Sirius A': (9940, 25.4, 1.711), 'Sirius B': (25200, .056, .0084), 'Procyon A': (6530, 6.93, 2.048), 'Procyon B': (7740, .00049, .0123), 'Alpha Centauri A': (5790, 1.52, 1.22), 'Alpha Centauri B': (5260, .5, .863),
            'Proxima Centauri': (2990, .00157, .154), "Barnard's Star": (3200, .0034, .187), 'Vega': (9600, 40., 2.5), 'Altair': (7700, 10.6, 1.8), 'Fomalhaut': (8590, 16.6, 1.84), 'Epsilon Eridani': (5080, .34, .735), 'Tau Ceti': (5340, .49, .793),
            "Van Maanen's Star": (6130, .00016, .011), 'Keid B': (16500, .013, .014), 'Beta Hydri': (5870, 3.49, 1.81), 'Delta Eridani': (5000, 3.0, 2.3), 'Mu Herculis': (5560, 2.54, 1.71)}

def near_stars():
    out = []; first = {}
    for line in open(HERE + '/near_stars.txt'):
        if line.startswith('#') or not line.strip(): continue
        name, ly, ra, de, kind, mass, mag, apart, note = [x.strip() for x in line.rstrip('\n').split('|')]
        ly, mag = float(ly), float(mag); h, m, s = map(float, ra.split()); d, dm, ds = map(float, de.replace('-', '').split()); sign = -1 if de.startswith('-') else 1
        p = world(sky_dir(15 * (h + m / 60 + s / 3600), sign * (d + dm / 60 + ds / 3600))) * ly
        if apart: # a companion: the real distance between the two, on a made-up side
            r = np.random.default_rng(sum(map(ord, name))).normal(size=3); p = first[(ly, ra[:5])] + r / np.linalg.norm(r) * float(apart) / AU_PER_LY
        first.setdefault((ly, ra[:5]), p); Mv = mag - 5 * math.log10(ly / PC / 10)
        if kind[0] == 'D':
            T = 50400 / float(re.search(r'[\d.]+$', kind)[0]); R = .0125; L = R * R * (T / 5772) ** 4; M = float(mass or .6)
        else:
            k = rank(re.match(r'[AFGKM][\d.]+', kind)[0]); ks = [rank(t[0]) for t in DWARFS]; T = np.interp(k, ks, [t[1] for t in DWARFS]); L = 10 ** ((4.74 - Mv - np.interp(k, ks, [t[2] for t in DWARFS])) / 2.5)
            R = math.sqrt(L) * (5772 / T) ** 2; M = float(mass) if mass else (R * .95 if kind[0] == 'M' else L ** .23)
        if kind[0] == 'M': # some measured brightnesses belong to a pair: keep a small star small
            most = 1.25 * np.interp(k, [40, 43, 45, 47, 49], [.6, .42, .24, .13, .11])
            if R > most: R = float(most) / 1.25; L = R * R * (T / 5772) ** 4
        if name in MEASURED: T, L, R = MEASURED[name]
        out.append(dict(name=name, p=p, T=float(T), L=float(L), R=float(R), M=float(M), V=Mv, kind=kind, note=note))
    return out

# ---- the shape of the galaxy ---------------------------------------------------------------------------------------------
# Galactic axes with the Sun at the origin: x to the centre, y where the disc turns to, z to the galactic north pole.

R0, SUN_UP = 26700., 55.
POLE, CENTRE = sky_dir(192.85948, 27.12825), sky_dir(266.40500, -28.93617)
AXES = np.stack([CENTRE, np.cross(POLE, CENTRE), POLE]) # rows
AXES /= np.linalg.norm(AXES, axis=1)[:, None]

def lattice(p, seed):
    """Smooth random numbers in space, 0 to 1."""
    i = np.floor(p).astype(np.int64); f = p - i; f = f * f * (3 - 2 * f); out = 0
    def h(x, y, z):
        n = (x * 73856093 ^ y * 19349663 ^ z * 83492791 ^ seed * 2654435761) & 0xffffffff; n = (n ^ (n >> 13)) * 1274126177 & 0xffffffff; return ((n ^ (n >> 16)) & 0xffff) / 65535.
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): out = out + h(i[..., 0] + a, i[..., 1] + b, i[..., 2] + c) * (f[..., 0] if a else 1 - f[..., 0]) * (f[..., 1] if b else 1 - f[..., 1]) * (f[..., 2] if c else 1 - f[..., 2])
    return out

def cloudy(p, size, octaves, seed):
    s, a, w = 0, 1., 0
    for o in range(octaves): s = s + a * lattice(p / size, seed + o); w += a; a *= .62; size *= .47
    return s / w

ARMS = [(18.6, 13.0, 13.8), (14.2, 9.9, 11.5), (25.6, 6.6, 10.), (27.6, 5.0, 14.5)] # angle from the Sun, distance from the centre in kpc, pitch (Reid and others)
def arms(R, th): # th: angle around the centre, 0 at the Sun, growing with the turning of the galaxy
    k = 0; lr = np.log(np.maximum(R, 500.) / 1000 / PC)
    for b, r, pitch in ARMS:
        t = math.tan(math.radians(pitch)); per = 2 * math.pi * t; q = lr - math.log(r) + (th - math.radians(b)) * t; q = (q + per / 2) % per - per / 2; k = k + np.exp(-(q * R / 1500) ** 2 / 2)
    q = (lr - math.log(8.4) + (th - math.radians(8.9)) * math.tan(math.radians(12.8))) * R; return k + .5 * np.exp(-(q / 1000) ** 2 / 2) * np.exp(-(th / .5) ** 2) # and the short arm that the Sun is in

def light(p):
    """Starlight made at each place, and its colour temperature: old stars are yellow, young ones in the arms blue."""
    x, y, z = R0 - p[..., 0], p[..., 1], p[..., 2] + SUN_UP; R = np.hypot(x, y); th = np.arctan2(y, x); hole = 1 - np.exp(-(R / 6500) ** 3)
    old = .75 * np.exp(-(R - R0) / 9000) * np.exp(-np.abs(z) / 800) * hole + .035 * np.exp(-(R - R0) / 11000) * np.exp(-np.abs(z) / 2900)
    young = 3 * np.exp(-(R - R0) / 9500) * np.exp(-np.abs(z) / 330) * (.18 + arms(R, th)) * hole
    a = math.radians(27); u, v = x * math.cos(a) + y * math.sin(a), -x * math.sin(a) + y * math.cos(a); m = (np.abs(u / 5600) ** 2 + np.abs(v / 2500) ** 2) ** 2 + np.abs(z / 1750) ** 4; bar = 46 * np.exp(-m ** .25 * 1.15) # the long bar in the middle, thick like a peanut
    return old, young, bar

CLOUDS = [ # great dark clouds close to us: galactic longitude, latitude, light-years, size in light-years, strength
    (28, 3.2, 850, 95, 2.), (37, 5, 850, 80, 1.3), (46, 1, 1100, 95, 1.3), (17, 6, 750, 65, 1.), (353, 16, 440, 34, 1.9), (358, 5, 460, 30, 1.7), (1, 3.6, 470, 14, 1.8), (339, 13, 500, 28, .9), (301, -.6, 600, 24, 2.3), (298, -15, 600, 24, 1.3),
    (78, 1, 2300, 330, 1.9), (84, -1, 2000, 160, 1.3), (92, 3, 1500, 110, .9), (110, 13, 1050, 80, 1.1), (172, -15, 450, 48, 1.6), (160, -19, 950, 55, 1.2), (209, -19, 1350, 90, 1.2), (205, -14, 1300, 60, 1.), (265, -1, 2600, 300, 1.2), (224, -1, 3700, 260, .8), (62, -1, 1500, 120, 1.1), (330, -2, 1300, 110, 1.1), (315, 3, 1100, 90, .9)]
def dust(p):
    x, y, z = R0 - p[..., 0], p[..., 1], p[..., 2] + SUN_UP; R = np.hypot(x, y); th = np.arctan2(y, x)
    wave = 90 * (cloudy(np.stack([x, y, 0 * z], -1), 5200., 2, 91) - .5); warp = np.stack([cloudy(p, 900., 3, s) for s in (11, 23, 37)], -1) - .5; n = cloudy(p + warp * np.array([1000, 1000, 520]), 620., 7, 5); clump = np.exp(11 * (n - .53))
    k = 2.5e-4 * (1 - np.exp(-(p ** 2).sum(-1) / 420 ** 2)) * np.exp(-(np.maximum(R, 9000) - R0) / 15000) * (.45 + .8 * arms(R * 1.04, th)) / np.cosh((z + wave * 2) / 330) ** 2 * clump
    f = cloudy(p + warp * 330, 210., 6, 71)
    for l, b, d, size, a in CLOUDS:
        l, b = math.radians(l), math.radians(b); c = np.array([math.cos(b) * math.cos(l), math.cos(b) * math.sin(l), math.sin(b)]) * d; q = (((p - c) * np.array([.8, .8, 1.25])) ** 2).sum(-1) / size ** 2 / 1.7; k = k + np.where(q < 9, a / size * .27 * np.exp(-q / 2) * np.exp(13 * (f - .53)), 0)
    return k

def milky_way(count, nl=1200, nb=400, nd=54):
    """Picks stars at random, as often from each place as its light reaches the Sun through the dust."""
    l = np.linspace(0, 2 * np.pi, nl + 1); s = np.linspace(-1, 1, nb + 1); b = np.sign(s) * (.45 * np.abs(s) + .55 * np.abs(s) ** 3) * np.pi / 2; d = np.geomspace(60, 95000, nd + 1)
    lc, bc = (l[1:] + l[:-1]) / 2, (b[1:] + b[:-1]) / 2; dl, db = l[1], np.diff(b); L, B = np.meshgrid(lc, bc, indexing='ij'); u = np.stack([np.cos(B) * np.cos(L), np.cos(B) * np.sin(L), np.sin(B)], -1)
    tau = np.zeros((nl, nb)); weight = np.zeros((nd, nl, nb), np.float32); shade = np.zeros((nd, nl, nb), np.float32); mixes = np.zeros((3, nd, nl, nb), np.float32); area = np.cos(B) * db[None, :] * dl
    for k in range(nd):
        mid = math.sqrt(d[k] * d[k + 1]); step = d[k + 1] - d[k]; p = u * mid; t = dust(p) * step; parts = light(p); seen = 1 - math.exp(-(mid / 1700) ** 2) # the brightest stars close by are in the catalogue already
        e = seen * np.exp(-tau - t / 2) * step * area
        for m in range(3): mixes[m, k] = parts[m] * e
        weight[k] = mixes[:, k].sum(0); shade[k] = tau + t / 2; tau += t
        if k % 10 == 0: print('  ring', k, 'at', int(mid), 'light-years', file=sys.stderr)
    flat = weight.ravel(); total = np.cumsum(flat, dtype=float); print('  light comes from (light-years):', [int(np.interp(q, np.cumsum(weight.sum((1, 2))) / total[-1], d[1:])) for q in (.1, .5, .9)], file=sys.stderr)
    at = np.searchsorted(total, rng.random(count) * total[-1]); k, i, j = np.unravel_index(np.minimum(at, flat.size - 1), weight.shape)
    ll, bb = l[i] + rng.random(count) * dl, b[j] + rng.random(count) * db[j]; dd = d[k] * (d[k + 1] / d[k]) ** rng.random(count); t = shade[k, i, j]
    share = mixes[:, k, i, j] / np.maximum(weight[k, i, j], 1e-30); r = rng.random(count); kind = (r > share[0]).astype(int) + (r > share[0] + share[1]).astype(int)
    T = np.where(kind == 1, 5200 * np.exp(rng.normal(0, .42, count)) + 700, np.where(kind == 0, 4700 * np.exp(rng.normal(0, .17, count)), 4350 * np.exp(rng.normal(0, .13, count))))
    g = np.stack([np.cos(bb) * np.cos(ll), np.cos(bb) * np.sin(ll), np.sin(bb)], -1) * dd[:, None]; return g, np.clip(T, 2600, 24000), t, weight.sum(0)

def galaxy_far(l, b, d, size, thick, tilt, turn, count, T): # another galaxy: a flat disc of stars, with a brighter middle
    r = rng.gamma(2, size, count); a = rng.random(count) * 2 * np.pi; q = np.stack([r * np.cos(a), r * np.sin(a), rng.normal(0, thick, count)], -1); core = rng.random(count) < .22; q[core] *= .25
    ct, st, c, s = math.cos(tilt), math.sin(tilt), math.cos(turn), math.sin(turn); q = np.stack([q[:, 0], q[:, 1] * ct - q[:, 2] * st, q[:, 1] * st + q[:, 2] * ct], -1); q = np.stack([q[:, 0] * c - q[:, 1] * s, q[:, 0] * s + q[:, 1] * c, q[:, 2]], -1)
    l, b = math.radians(l), math.radians(b); w = np.array([math.cos(b) * math.cos(l), math.cos(b) * math.sin(l), math.sin(b)]); e = np.array([-math.sin(l), math.cos(l), 0]); n = np.cross(w, e); return w * d + q[:, :1] * e + q[:, 1:2] * n + q[:, 2:] * w, np.clip(T * np.exp(rng.normal(0, .3, count)), 2800, 20000)

# ---- writing ------------------------------------------------------------------------------------------------------------------

SECTORS = 4 # each face of a cube around the Sun is cut into 4 by 4 pieces; a piece out of sight is not drawn
def sector(u):
    a = np.abs(u); f = np.argmax(a, 1); n = np.arange(len(u)); s = u[n, f] < 0; x, y = u[n, (f + 1) % 3] / a[n, f], u[n, (f + 2) % 3] / a[n, f]
    c = lambda v: np.clip(((np.arctan(v) / (np.pi / 4) + 1) / 2 * SECTORS).astype(int), 0, SECTORS - 1); return (f * 2 + s) * SECTORS * SECTORS + c(y) * SECTORS + c(x)

def write_galaxy(path, count):
    g, T, tau, image = milky_way(count); red = np.minimum(tau, 6); dim = np.minimum(rng.random(count) ** -.62, 14.) # few stars are bright, most are faint
    more = [(280.47, -32.89, 163e3, 2300, 700, .6, 1.9, 3400, 6500, 1.15e-3), (302.8, -44.3, 200e3, 1900, 2200, 1., .8, 1500, 6500, 2.3e-4), (121.17, -21.57, 2.5e6, 17000, 900, 1.34, .9, 900, 4900, 1.3e-4)] # Magellanic Clouds and Andromeda, with their share of the light
    flux = dim / dim.mean(); pos, temp, reds = [g], [T], [red]; fluxes = [flux]
    for l, b, d, size, thick, tilt, turn, n, t, share in more: q, tt = galaxy_far(l, b, d, size, thick, tilt, turn, n, t); pos.append(q); temp.append(tt); reds.append(np.zeros(n) + .2); fluxes.append(np.full(n, share * count / n))
    g, T, red, flux = map(np.concatenate, (pos, temp, reds, fluxes)); d = np.linalg.norm(g, axis=1); w = world((g / d[:, None]) @ AXES); w /= np.linalg.norm(w, axis=1)[:, None]
    a = w / np.abs(w).sum(1)[:, None]; o = a[:, :2].copy(); neg = a[:, 2] < 0; o[neg] = (1 - np.abs(a[neg][:, [1, 0]])) * np.where(a[neg][:, :2] >= 0, 1, -1) # a direction folded into two numbers
    sec = sector(w); order = np.lexsort((rng.random(len(sec)), sec)); starts = np.concatenate([[0], np.cumsum(np.bincount(sec, minlength=6 * SECTORS ** 2))]).astype('<u4')
    rec = np.zeros(len(sec), dtype=[('o', '<i2', 2), ('d', 'u1'), ('t', 'u1'), ('r', 'u1'), ('f', 'u1')]); rec['o'] = np.round(o * 32767); rec['d'] = np.clip(np.round(np.log2(d / 32) / 17 * 255), 0, 255); rec['t'] = np.clip(np.round((np.log(T) - math.log(2500)) / math.log(10) * 255), 0, 255); rec['r'] = np.round(red / 6 * 255); rec['f'] = np.clip(np.round((np.log2(flux) + 6) / 12 * 255), 0, 255)
    with open(path, 'wb') as f: f.write(np.array([0x4c584147, SECTORS], '<u4').tobytes()); f.write(starts.tobytes()); f.write(rec[order].tobytes())
    print('galaxy:', len(rec), 'stars', file=sys.stderr); return image

def write_stars(path, near, hip, old):
    raw = np.frombuffer(open(old, 'rb').read(), dtype=[('q', '<i2', 3), ('p', '<u2')]); e = raw['q'] / 32767.; e /= np.linalg.norm(e, axis=1)[:, None]; mag, bv = (raw['p'] >> 8) / 20. - 2, (raw['p'] & 255) / 80. - .5
    H = np.array([s[1:5] for s in json.load(open(hip))['stars']], float); hd = np.stack([np.cos(H[:, 1]) * np.cos(H[:, 0]), np.cos(H[:, 1]) * np.sin(H[:, 0]), np.sin(H[:, 1])], -1); M = np.zeros(len(e))
    giant = np.clip((bv - .7) / .4, 0, 1) > rng.random(len(e)); M = np.where(giant, rng.normal(.9, .8, len(e)), np.interp(bv, [-.3, 0, .3, .6, .9, 1.4], [-3, .9, 2.6, 4.2, 6, 8.5]) + rng.normal(0, .5, len(e))); dist = PC * 10 ** ((mag - M + 5) / 5); known = 0
    for k in range(0, len(e), 2000): # the measured distance, where the catalogue has the star
        c = e[k:k + 2000] @ hd.T; j = c.argmax(1); ok = (c[np.arange(len(j)), j] > math.cos(math.radians(.03))) & (np.abs(H[j, 3] - mag[k:k + 2000]) < .4) & (H[j, 2] > 3) & (H[j, 2] < 20000); dist[k:k + 2000][ok] = H[j, 2][ok]; known += ok.sum()
    dist = np.clip(dist, 30.5, 9000); w = world(e); nd = np.array([s['p'] for s in near]); nl = np.linalg.norm(nd, axis=1); nm = np.array([s['V'] for s in near]) + 5 * np.log10(nl / PC / 10); c = w @ (nd / nl[:, None]).T; twin = ((c > math.cos(math.radians(.35))) & (np.abs(nm[None] - mag[:, None]) < .9)).any(1) # these are in the list of near stars
    rec = np.zeros(len(e), dtype=[('q', '<i2', 3), ('d', '<u2'), ('m', 'u1'), ('c', 'u1')]); rec['q'] = np.round(w / np.abs(w).max(1)[:, None] * 32767); rec['d'] = np.round(np.log2(dist / 16) * 6000); rec['m'] = np.round((mag + 2) * 20); rec['c'] = raw['p'] & 255; open(path, 'wb').write(rec[~twin].tobytes())
    print('stars:', len(rec), 'of them with a measured distance:', known, 'moved to the near list:', twin.sum(), file=sys.stderr); return w * dist[:, None], twin

def main(out, hip, old_stars, old_sky, cpp=None, ts=None):
    near = near_stars(); near.sort(key=lambda s: np.linalg.norm(s['p'])); w, twin = write_stars(out + '/stars.bin', near, hip, old_stars); lines = []
    for l in open(old_sky).read().splitlines():
        if l.startswith('N'):
            i, name = l[2:].split(' ', 1); i = int(i)
            if not twin[i]: lines.append('N %.2f %.2f %.2f %s' % (*w[i], name))
        else: lines.append(l)
    open(out + '/sky.txt', 'w').write('\n'.join(lines) + '\n'); image = write_galaxy(out + '/galaxy.bin', 720000); np.save('/tmp/galaxy_image.npy', image); q = lambda t: json.dumps(t, ensure_ascii=False)
    num = lambda s: '%.7f, %.7f, %.7f, %.0f, %.4g, %.4g, %.4g, %.2f' % (*s['p'], s['T'], s['L'], s['R'], s['M'], s['V']); head = 'Made by tools/galaxy.py from tools/near_stars.txt. Places in light-years from the Sun, temperature in K, light, radius and mass in Suns, brightness from 32.6 light-years.'
    if cpp: open(cpp, 'w').write('// ' + head + '\n' + ''.join('  {%s, %s, %s, %s},\n' % (q(s['name']), num(s), q(s['kind']), q(s['note'])) for s in near))
    if ts: open(ts, 'w').write('/** ' + head + ' */\nexport const NEAR_STARS: [string, number, number, number, number, number, number, number, number, string, string][] = [\n' + ''.join('  [%s, %s, %s, %s],\n' % (q(s['name']), num(s), q(s['kind']), q(s['note'])) for s in near) + '];\n')

if __name__ == '__main__': main(*sys.argv[1:])
