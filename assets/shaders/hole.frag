// The black hole: each line of sight is bent by its gravity, step by step, and meets the glowing disc around it once, twice or never.
precision highp sampler3D;
in vec2 vQ; out vec4 frag; uniform sampler3D tNoise; uniform float uGain, uTime;
float n(vec3 p){ vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); return texture(tNoise, (i + f + .5) / 64.).r; }
void main(){
  vec2 b = vQ * 12.; float R = length(b); if (R > 14.) discard; // in radii of the black hole
  vec3 p = vec3(b, -26.), v = vec3(0., 0., 1.), N = normalize(vec3(.12, .96, -.25)), X = normalize(cross(N, vec3(0., 0., 1.))), Y = cross(N, X), S = vec3(0.); vec3 hh = cross(p, v); float h2 = dot(hh, hh), T = 1., s0 = dot(p, N);
  for (int i = 0; i < 150; i++) {
    float r = length(p); if (r < 1.) { T = 0.; break; } if (p.z > 26. && v.z > 0. || r > 40.) break;
    float dt = clamp(r * .11, .04, 2.2); v -= 1.5 * h2 * p / (r * r * r * r * r) * dt; vec3 q = p + v * dt; float s1 = dot(q, N);
    if (s0 * s1 < 0.) {
      vec3 m = mix(p, q, s0 / (s0 - s1)); float d = length(m);
      if (d > 2.4 && d < 11.) {
        float a = atan(dot(m, Y), dot(m, X)), w = uTime * 3.2 / pow(d, 1.5); vec2 e = vec2(cos(a - w), sin(a - w));
        float gas = n(vec3(e * 3.2, d * 2.6)) * .6 + n(vec3(e * 7., d * 6.5)) * .4, fall = smoothstep(2.4, 3.3, d) * pow(3.2 / d, 2.3) * (1. - smoothstep(6., 9.5, d));
        vec3 flow = normalize(cross(N, m)) * sqrt(.5 / max(d - 1., 1.)); float g = 1. / (1. + dot(flow, normalize(v))), near = pow(clamp(g, .3, 2.2), 3.) * sqrt(1. - 1. / d); // the side that comes towards us is brighter
        float I = fall * (.25 + 1.5 * gas * gas) * near * 3.2, k = min(1., fall * 1.6);
        S += T * I * mix(vec3(1., .36, .09), vec3(1., .86, .68), clamp(I * .32 * g, 0., 1.)); T *= 1. - .7 * k;
      }
    }
    s0 = s1; p = q;
  }
  float edge = smoothstep(14., 11.5, R); frag = vec4(S * uGain * edge, (1. - T) * edge);
}
