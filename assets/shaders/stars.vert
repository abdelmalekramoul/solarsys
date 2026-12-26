// Every star is one point. It is drawn from where the ship is, so near stars shift and grow brighter on the way.
#ifdef GALAXY
in vec2 aDir; in vec4 aData; // direction folded onto a square; distance, temperature, dust in front of it, light
#else
in vec4 light;
#endif
#ifdef GALAXY
#define SMALL 2.6
#else
#define SMALL 1.7
#endif
uniform float uPixel, uGain, uClear; uniform vec3 uShip; // light-years from the Sun
uniform vec3 uBeta; // velocity as a share of light speed
out vec3 vC;
vec3 aberrate(vec3 n, out float doppler){
  float b = length(uBeta);
  if (b < 1e-4) { doppler = 1.; return n; }
  vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b);
  doppler = g * (1. + b * c);
  return normalize((n + d * ((g - 1.) * c + g * b)) / doppler);
}
void main(){
  vec3 c; float f; vec3 n;
#if defined(GALAXY)
  n = vec3(aDir, 1. - abs(aDir.x) - abs(aDir.y)); if (n.z < 0.) n.xy = (1. - abs(n.yx)) * vec2(n.x < 0. ? -1. : 1., n.y < 0. ? -1. : 1.);
  float far = 32. * exp2(17. * aData.x), x = log(.43313 * pow(10., aData.y)); vec3 to = normalize(n) * far - uShip; float now = max(length(to), 8.); n = to / now;
  c = exp(vec3(.0988, -.0282, -.0687) + x * (vec3(-.6258, .1025, .9735) + x * (vec3(.1789, -.2182, -.9178) + x * (vec3(-.0015, .0872, .6535) - x * vec3(0., 0., .1954))))) * exp(aData.z * 6. * vec3(.12, 0., -.18) * (1. - uClear));
  uint h = uint(gl_VertexID) * 747796405u + 2891336453u; h = ((h >> ((h >> 28) + 4u)) ^ h) * 277803737u; // like real stars: many faint ones, a few bright ones
  f = exp2(aData.w * 12. - 6. + aData.z * 7.5 * uClear) * pow(far / now, 1.72) * .254 / (float(h >> 8) / 16777216. + .02);
#elif defined(PLACE)
  vec3 to = position - uShip; float now = max(length(to), 1.); n = to / now; c = light.rgb; f = light.w * pow(now, -1.72);
#else
  n = position; c = light.rgb; f = light.w;
#endif
  float dop; n = aberrate(normalize(n), dop); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * n, 1.); p.z = p.w * .5; gl_Position = p;
  f *= uGain * min(dop * sqrt(dop), 4.); float s = clamp(SMALL + 1.5 * log2(1. + f * 2.2), SMALL, 9.), px = s * uPixel * 1.5; gl_PointSize = max(px, 2.); f *= min(1., px * px / 4.); // a dot smaller than two pixels becomes fainter instead
  float sh = clamp((dop - 1.) * .3, -.45, .45); vC = c * vec3(1. - sh, 1., 1. + sh) * f / (s * s) * 7.;
}
