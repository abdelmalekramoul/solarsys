// A nebula is a volume of gas made of noise. The line of sight crosses it in steps and adds up its light and its dust.
precision highp sampler3D;
#define uShape SHAPE // 0 cloud, 1 shell, 2 web, 3 wings, 4 horse, 5 pillars, 6 ball, 7 spiral: each has a program of its own
in vec2 vQ; out vec4 frag;
uniform sampler3D tNoise; uniform int uSteps; uniform float uSeed, uOct, uGain, uStretch, uHollow, uDust; uniform vec2 uTurn; uniform vec3 uMix; // red, teal, blue
const vec3 RED = vec3(1., .1, .085), TEAL = vec3(.1, .74, .66), BLUE = vec3(.2, .4, 1.);
float n(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return texture(tNoise, (i + f + .5) / 64.).r; }
float cloudy(vec3 p, float oct){ float a = .5, s = 0.; for (int i = 0; i < 12; i++) { float w = min(oct - float(i), 1.); if (w <= 0.) break; s += a * w * (n(p) - .5); p = p.yzx * 2.03 + 7.1; a *= .54; } return s; }
float capsule(vec2 p, vec2 a, vec2 b, float ra, float rb){ vec2 d = b - a; float t = clamp(dot(p - a, d) / dot(d, d), 0., 1.); return length(p - a - d * t) - mix(ra, rb, t); }
float bump(float x, float w){ x /= w; return exp(-x * x); }

// light in rgb, dust in a
vec4 cloud(vec3 q){
  float R = length(q); if (R > 1.3) return vec4(0.);
  vec3 s = vec3(uSeed, uSeed * 1.7, uSeed * .6), w = vec3(n(q * 1.6 + s), n(q * 1.6 + s + 9.2), n(q * 1.6 + s + 23.7)) - .5, g = q * 1.7 + s + w * 1.5;
  float low = cloudy(g, 3.), env = 1. - smoothstep(.3, 1., R + low * 1.5);
  if (uHollow > 0.) env *= smoothstep(uHollow * .5, uHollow * 1.1, length(q * vec3(1., 1., .3)) + low * .6);
  if (env < .004) return vec4(0.);
  float fine = cloudy(g * 3.7 + w * 3., uOct - 2.), rid = 1. - abs(cloudy(g * 2.1 + 31., min(uOct, 7.))) * 5.;
  float d = env * max(0., .3 + low * 1.5 + fine * 1.7); d *= .55 + 1.3 * max(rid, 0.) * max(rid, 0.);
  float lane = smoothstep(.06, .2, cloudy(q * 1.5 + s.zxy + w * 1.6, uOct) + .05 - q.z * .1) * uDust;
  float ion = exp(-R * R * 5.), side = smoothstep(-.15, .6, dot(q, vec3(.55, .75, .2)) + low * .8);
  vec3 c = RED * uMix.x * d * (1.1 - .55 * ion * uMix.y) + TEAL * uMix.y * d * (ion * 2.1 + .12) + BLUE * uMix.z * (d * .5 + env * .16) * (.35 + side * 1.4);
  return vec4(c * (1. - .75 * min(lane, 1.)), d * .5 + lane * env * 7.);
}
vec4 shell(vec3 q){
  float R = length(q); if (R > 1.3) return vec4(0.);
  vec3 s = vec3(uSeed); float low = cloudy(q * 1.8 + s, 3.), fine = cloudy(q * 6. + s * 2. + low * 3., uOct - 1.), rr = R * (1. + low * .3 + .1 * (q.y * q.y - q.z * q.z)), h = uHollow;
  float ray = cloudy(vec3(normalize(q + 1e-4) * 9. + s), 4.), belt = smoothstep(.15, .95, length(q.xy) / max(R, .01)), wall = bump(rr - h, h > .68 ? .055 : .1) * (.75 + fine * 2.6) * (.12 + 1.5 * belt), inner = (bump(rr - h * .55, .14) * (h < .55 ? 1.6 : .4) * belt + .16 * (1. - smoothstep(h * .7, h, rr))) * (.8 + fine * 2.), out1 = (1. - smoothstep(h, 1.02, rr)) * smoothstep(h * .9, h * 1.05, rr) * (.22 + ray * .9);
  float r1 = smoothstep(h - .12, h + .1, rr + fine * .15);
  vec3 c = RED * uMix.x * (max(wall, 0.) * r1 * 1.5 + max(out1, 0.)) + TEAL * uMix.y * (max(wall, 0.) * (1. - r1) * 1.7 + max(inner, 0.)) + BLUE * uMix.z * (max(inner, 0.) * .8 + bump(rr, .25) * .3);
  return vec4(c * 1.3, max(wall, 0.) * .4);
}
vec4 web(vec3 q){ // what is left of an exploded star: thin threads
  float R = length(q); if (R > 1.25) return vec4(0.);
  vec3 s = vec3(uSeed), w = vec3(n(q * 2.1 + s), n(q * 2.1 + s + 5.), n(q * 2.1 + s + 11.)) - .5; float low = cloudy(q * 1.4 + s + 3., 3.);
  float a = cloudy(q * 2.3 + w * 2.4 + s, uOct), b = cloudy(q * 3.4 - w * 2. + s * 3., uOct), k = uHollow > .8 ? 46. : 70.;
  float env = uHollow > 0. ? smoothstep(uHollow * .72, uHollow * .9, R + low * .2) * (1. - smoothstep(uHollow > .8 ? .93 : .7, 1., R + low * .5)) : 1. - smoothstep(.45, 1., R + low * 1.6);
  if (uHollow > .8) env *= smoothstep(-.05, .16, low + .25 * abs(q.x) - .06) * 1.6; // only pieces of the ring are left
  else if (uHollow > 0.) env *= .25 + 2.2 * smoothstep(-.02, .22, low);
  float t1 = exp(-abs(a) * k), t2 = exp(-abs(b) * k), core = exp(-R * R * 6.) * (.6 + a * 1.6);
  vec3 c = env * (RED * uMix.x * t1 * 3.4 + TEAL * uMix.y * t2 * 3. + TEAL * uMix.y * t1 * .3) * (uHollow > .8 ? 1. : 1.5) + (uHollow > 0. ? BLUE * uMix.z * env * (t2 * .8 + .1) : mix(BLUE, vec3(.8, .85, 1.), .3) * uMix.z * core * .7);
  return vec4(c, 0.);
}
vec4 wings(vec3 q){
  float R = length(q); if (R > 1.3) return vec4(0.);
  vec3 s = vec3(uSeed); float low = cloudy(q * 2.2 + s, 3.), fine = cloudy(q * 5. + s + low * 2., uOct - 1.), x = abs(q.x), rho = length(q.yz);
  if (uHollow > .5) { // two bubbles of dust that hide the star between them
    float d = length(vec3((x - .45) / .5, q.yz / .4)) + low * .22 + fine * .5, wall = bump(d - .9, .13), skirt = bump(q.x * .9 + low * .3, .05) * smoothstep(.95, .3, rho) * (.4 + fine * 2.);
    vec3 c = vec3(1., .62, .36) * uMix.x * wall * (1.1 + fine * 4.) + vec3(.8, .6, 1.) * uMix.z * max(skirt, 0.) + vec3(1., .8, .6) * bump(R, .1) * 2.;
    return vec4(max(c, 0.) * 1.6, wall * 3.);
  }
  float w = .07 + .62 * pow(x, .85) * (1. + low * .8), wall = bump(rho / w - .82, .3) * (.7 + fine * 3.) + .16 * smoothstep(1.05, .5, rho / w), end = (1. - smoothstep(.5, 1., R + low * .9 + fine * .4)) / (.35 + x * 1.6);
  float streak = .7 + 1.6 * cloudy(vec3(q.x * 1.6, q.yz / w * 3.) + s, 5.), waist = bump(q.x, .05) * smoothstep(.3, .1, rho);
  vec3 c = max(wall, 0.) * end * max(streak, 0.) * (mix(RED, vec3(1., .6, .4), .35) * uMix.x + TEAL * uMix.y * bump(x, .35) * 1.5 + BLUE * uMix.z * bump(x, .16) * 2.);
  return vec4(c * 1.5, waist * 14. * uDust * 4.);
}
vec4 curtain(vec3 q, float teal){ // glowing gas behind the dark clouds
  float R = length(q.xy) + cloudy(q * 1.6 + uSeed, 3.) * .8, e = (1. - smoothstep(.35, 1.02, R)) * smoothstep(.1, .3, q.z) * (1. - smoothstep(.6, .9, q.z)); if (e <= 0.) return vec4(0.);
  float f = .55 + cloudy(vec3(q.x * 5., q.y * (teal > .5 ? 4. : 1.3), q.z * 2.) + uSeed, uOct) * 1.8;
  return vec4(e * max(f, 0.) * (RED * uMix.x * mix(1.7, .9, teal) + TEAL * uMix.y * (.4 + teal * 1.8 * exp(-R * R * 2.)) + BLUE * uMix.z * .5), 0.);
}
vec4 dark(float d, float z, float fine, vec3 body, vec3 glow){ // a dark cloud with an edge that glows in the light of the stars above
  d += fine; float in1 = smoothstep(.015, -.03, d) * bump(z, .16), rim = bump(d - .008, .02) * bump(z, .12);
  return vec4(body * in1 * 9. * (.6 + fine * 7.) + glow * rim * 3.5, in1 * 42.);
}
vec4 horse(vec3 q){
  vec3 p = q * 1.15; float fine = cloudy(vec3(p.xy * 5., p.z * 2.) + uSeed, uOct) * .12, low = cloudy(vec3(p.xy * 2., 1.) + uSeed, 3.);
  float d = capsule(p.xy, vec2(.03, -.6), vec2(.03, .04), .2, .13); // neck, head, muzzle, ears, and the bank of dust they rise from
  d = min(d, capsule(p.xy, vec2(.03, .1), vec2(-.2, .02), .125, .075)); d = min(d, capsule(p.xy, vec2(-.2, .02), vec2(-.27, -.06), .075, .06)); d = min(d, capsule(p.xy, vec2(.07, .16), vec2(.1, .29), .05, .012)); d = min(d, p.y + .42 + low * .5 + .12 * sin(p.x * 3.));
  vec4 a = curtain(q, 0.) * smoothstep(-.62, -.4, q.y), b = dark(d, q.z + .1, fine, vec3(.03, .014, .009), RED * uMix.x * .5); return a + b * (1. - smoothstep(.7, 1.2, length(q.xy) + low * .8));
}
vec4 pillars(vec3 q){
  vec2 p = q.xy * 2.; float fine = cloudy(vec3(p * 5., q.z * 3.) + uSeed, uOct) * .17, low = cloudy(vec3(p * 1.5, 2.) + uSeed, 3.) * .3; p.x += low * .35;
  float d = capsule(p, vec2(-.34, -1.1), vec2(-.2, .62), .2, .085); d = min(d, capsule(p, vec2(-.2, .62), vec2(-.12, .7), .1, .05));
  d = min(d, capsule(p, vec2(.03, -1.1), vec2(.1, .16), .15, .07)); d = min(d, capsule(p, vec2(.36, -1.1), vec2(.32, -.12), .13, .05)); d = min(d, p.y + .86 + low);
  return curtain(q, 1.) + dark(d * .7, q.z + .05, fine, vec3(.12, .055, .022), vec3(1., .66, .34) * .6) * (1. - smoothstep(.7, 1.15, length(q.xy) + low));
}
vec4 ball(vec2 q){ float r = length(q), k = 1. / (1. + r * r / (uHollow * uHollow)); return vec4(vec3(1., .82, .6) * pow(k, 1.25) * (1. - smoothstep(.6, 1., r)) * .2, 0.); }
vec4 spiral(vec2 q){ // the whole of another galaxy, seen at a slant
  vec2 p = vec2(q.x, q.y / .225); float r = length(p), a = atan(p.y, p.x), low = cloudy(vec3(p * 3., 4.), min(uOct, 6.)), arm = .5 + .5 * cos(2. * a + 9.5 * log(r + .05) + low * 3.5), bulge = exp(-length(vec2(q.x, q.y * 1.7)) / .045);
  float disc = exp(-r / .27) * (1. - smoothstep(.8, 1.05, r)), lane = smoothstep(.45, .95, .5 + .5 * cos(2. * a + 9.5 * log(r + .05) + 1.3 + low * 4.)) * smoothstep(.1, .22, r) * smoothstep(.75, .45, r) * (p.y < 0. ? .8 : .35);
  vec3 c = mix(vec3(1., .78, .55), vec3(.55, .7, 1.), smoothstep(.08, .55, r)) * disc * (.35 + .9 * arm * (1. + low * 2.)) * .5 + vec3(1., .8, .56) * bulge * .9 + vec3(1., .3, .35) * disc * smoothstep(.2, .34, low) * arm * smoothstep(.2, .4, r) * .8;
  return vec4(c * (1. - .75 * lane) * .7, 0.);
}
void main(){
  vec2 q = vec2(vQ.x * uTurn.x + vQ.y * uTurn.y, vQ.y * uTurn.x - vQ.x * uTurn.y);
  if (uShape >= 6) { frag = vec4((uShape == 6 ? ball(q) : spiral(q)).rgb * uGain, 0.); return; }
  q.x /= uStretch; float r = dot(q, q); if (r > 1.69) discard;
  float z1 = sqrt(1.69 - r), h = 2. * z1 / float(uSteps); vec3 S = vec3(0.); float T = 1.;
  for (int i = 0; i < uSteps; i++) {
    vec3 p = vec3(q, -z1 + (float(i) + .5) * h);
    vec4 c = uShape == 0 ? cloud(p) : uShape == 1 ? shell(p) : uShape == 2 ? web(p) : uShape == 3 ? wings(p) : uShape == 4 ? horse(p) : pillars(p);
    float t = exp(-c.a * h); S += T * c.rgb * h * (.5 + .5 * t); T *= t; if (T < .01) break;
  }
  frag = vec4(S * uGain, 1. - T);
}
