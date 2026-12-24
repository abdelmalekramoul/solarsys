//defines {}
precision highp float; 
#include "depth_frag.glsl"
 in vec3 vW; out vec4 frag; uniform sampler2D tRing; uniform vec3 uSun, uSunE, uCenter, uPole; 
#include "noise.glsl"

        void main(){ 
LOG_DEPTH_FRAG

          vec3 rel = vW - uCenter; float r = length(rel), x = (r - 74500000.0) / 65720000.0; if (x < 0. || x > 1.) discard;
          vec4 t = texture(tRing, vec2(x, .5)); if (t.r > .98 && t.a < .02) discard;
          float px = fwidth(r), fine = vnoise(vec3(r / 9000., 1., 1.)) * smoothstep(9000., 2000., px) + vnoise(vec3(r / 1100., 7., 2.)) * smoothstep(1100., 250., px);
          float a = clamp(t.a * (.94 + .3 * (fine - .5 * step(px, 9000.))), 0., 1.);
          vec3 V = normalize(-vW); float sunSide = dot(uSun, uPole), eye = dot(V, uPole), mu0 = abs(sunSide), mu = max(abs(eye), .02);
          // planet's shadow across the rings
          float b = dot(rel, uSun), off = length(rel - uSun * b), sh = b < 0. ? smoothstep(57555940.0, 59363980.0, off) : 1.;
          float tau = -log(max(1. - a, .004)), c = dot(uSun, V), phase = .55 + .9 * pow(max(c, 0.), 6.) + .5 * pow(max(-c, 0.), 4.);
          float back = (1. - exp(-tau * (1. / mu + 1. / mu0))) * mu0 / (mu + mu0), thru = mu0 / max(abs(mu0 - mu), .02) * abs(exp(-tau / max(mu0, .03)) - exp(-tau / mu));
          float k = sunSide * eye > 0. ? back : thru * .55;
          vec3 ice = mix(vec3(.93, .85, .74), vec3(.98, .92, .84), t.r) * (.55 + .7 * t.r);
          float alpha = clamp(1. - exp(-tau / mu), 0., 1.);
          vec3 col = ice * uSunE * .33 * k * phase * sh * 3.4;
          frag = vec4(col / max(alpha, .02), alpha); }