#!/usr/bin/env python3
"""Turns famous.txt into code: python3 famous.py CPP_FILE TS_FILE"""
import json, math, sys
HERE = __file__.rsplit('/', 1)[0] if '/' in __file__ else '.'
EPS = math.radians(23.4392911); CE, SE = math.cos(EPS), math.sin(EPS)
rows = []
for line in open(HERE + '/famous.txt'):
    if line.startswith('#') or not line.strip(): continue
    name, group, shape, ra, de, ly, size, T, R, look, note = [x.strip() for x in line.split('|')]
    h, m, s = map(float, ra.split()); d, dm, ds = map(float, de.replace('-', '').split()); sign = -1 if de.startswith('-') else 1; ly = float(ly)
    a, b = math.radians(15 * (h + m / 60 + s / 3600)), math.radians(sign * (d + dm / 60 + ds / 3600)); x, y, z = math.cos(b) * math.cos(a), math.cos(b) * math.sin(a), math.sin(b)
    p = (x * ly, (-SE * y + CE * z) * ly, -(CE * y + SE * z) * ly); rows.append((name, group, shape, p, float(size), float(T), float(R), [float(v) for v in look.split()], note))
q = lambda t: json.dumps(t, ensure_ascii=False); num = lambda r: '%.9g, %.9g, %.9g, %.6g, %.6g, %.6g' % (*r[3], r[4], r[5], r[6]); head = 'Made by tools/famous.py from tools/famous.txt. Places in light-years from the Sun, size across in light-years, temperature in K, radius in Suns.'
open(sys.argv[1], 'w').write('// ' + head + '\n' + ''.join('  {%s, %s, %s, %s, {%s}, %s},\n' % (q(r[0]), q(r[1]), q(r[2]), num(r), ', '.join('%g' % v for v in r[7]), q(r[8])) for r in rows))
open(sys.argv[2], 'w').write('/** ' + head + ' */\nexport const FAMOUS: [string, string, string, number, number, number, number, number, number, number[], string][] = [\n' + ''.join('  [%s, %s, %s, %s, [%s], %s],\n' % (q(r[0]), q(r[1]), q(r[2]), num(r), ', '.join('%g' % v for v in r[7]), q(r[8])) for r in rows) + '];\n')
print(len(rows), 'famous things')
