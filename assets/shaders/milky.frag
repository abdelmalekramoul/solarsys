//defines {}
precision highp float; in vec3 vDir; out vec4 frag; uniform sampler2D tSky; uniform mat3 uToEq; uniform float uGain; 
uniform vec3 uBeta; // velocity as a share of light speed
vec3 aberrate(vec3 n, out float doppler){
  float b = length(uBeta);
  if (b < 1e-4) { doppler = 1.; return n; }
  vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b);
  doppler = g * (1. + b * c);
  return normalize((n + d * ((g - 1.) * c + g * b)) / doppler);
}

        void main(){ float dop; vec3 n = normalize(vDir);
          // undo the squeeze to find which part of the sky is seen here
          float b = length(uBeta); if (b > 1e-4) { vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b), k = g * (1. - b * c); n = normalize((n + d * ((g - 1.) * c - g * b)) / k); dop = 1. / k; } else dop = 1.;
          vec3 e = uToEq * n; vec2 uv = vec2(.5 - atan(e.y, e.x) / 6.2831853, .5 - asin(clamp(e.z, -1., 1.)) / 3.14159265);
          vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= round(dx.x); dy.x -= round(dy.x);
          vec3 c = textureGrad(tSky, uv, dx, dy).rgb;
          frag = vec4(max(c - .0035, 0.) * vec3(.92, .96, 1.08) * .05 * uGain * min(dop * dop * dop, 12.), 1.); }