in vec4 light; uniform float uPixel, uGain; out vec3 vC; 
uniform vec3 uBeta; // velocity as a share of light speed
vec3 aberrate(vec3 n, out float doppler){
  float b = length(uBeta);
  if (b < 1e-4) { doppler = 1.; return n; }
  vec3 d = uBeta / b; float c = dot(n, d), g = 1. / sqrt(1. - b * b);
  doppler = g * (1. + b * c);
  return normalize((n + d * ((g - 1.) * c + g * b)) / doppler);
}

        void main(){ float dop; vec3 n = aberrate(normalize(position), dop); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * n, 1.); p.z = p.w * .5; gl_Position = p;
          float f = light.w * uGain * min(dop * dop * dop, 20.); float s = clamp(1.7 + 1.5 * log2(1. + f * 2.2), 1.7, 9.); gl_PointSize = s * uPixel * 1.5;
          vec3 c = light.rgb; float sh = clamp((dop - 1.) * .55, -.8, .8); c = c * vec3(1. - sh, 1., 1. + sh);
          vC = c * f / (s * s) * 7.; }