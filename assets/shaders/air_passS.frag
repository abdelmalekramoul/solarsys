//defines {}
precision highp float;
in vec2 vUv;
out vec4 frag;

#include "air.glsl"

    void main(){
      float muS = vUv.x * 2. - 1., b = uAir.y, r = b + .05; vec3 p0 = vec3(0., r, 0.), L = vec3(sqrt(1. - muS * muS), muS, 0.), E = vec3(0.);
      const int D = 48;
      for (int i = 0; i < D; i++) {
        float y = sqrt((float(i) + .5) / float(D)), ph = 2.399963 * float(i), q = sqrt(1. - y * y); vec3 d = vec3(cos(ph) * q, y, sin(ph) * q), T = vec3(1.);
        float B = r * d.y, end = -B + sqrt(B * B - (r - uAir.z) * (r + uAir.z)), c = dot(d, L), prev = 0.; vec3 pm = phaseM(c); float pR = phaseR(c);
        const int S = 24;
        for (int j = 0; j < S; j++) {
          float f = float(j + 1) / float(S), cur = end * f * f, h = cur - prev; vec3 p = p0 + d * (prev + h * .5), sR, sM; prev = cur;
          float pr = length(p), hh = max(0., pr - b), m = dot(p, L) / pr; vec3 ext = max(airExtinct(hh, sR, sM), vec3(1e-7)), st = exp(-ext * h);
          vec3 ms = texture(tMulti, vec2(m * .5 + .5, hh / (uAir.z - b))).rgb;
          E += T * (toSun(pr, m) * (sR * pR + sM * pm) + ms * (sR + sM)) * (vec3(1.) - st) / ext; T *= st;
        }
      }
      frag = vec4(E * PI_ / float(D), 1.); // cosine-weighted directions
    }