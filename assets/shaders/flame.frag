//defines {}

precision highp float;
uniform sampler2D tDepth; uniform vec2 uRes; uniform float uTime;

#include "read_depth.glsl"


#include "noise.glsl"

// 1 in front of what is already drawn, fading softly where the two meet
float clear_(float z, float soft){ float d = viewDepth(texture(tDepth, gl_FragCoord.xy / uRes).r); return clamp((d - z) / soft, 0., 1.); }

      uniform vec4 uP; /* power, vacuum 0-1, seed, length in radii */ uniform vec3 uC; in vec3 vN, vW, vA; in float s; out vec4 frag;
      void main(){ vec3 V = normalize(vW); float f = abs(dot(normalize(vN), V)); float along = abs(dot(normalize(vA), V)); f = mix(min(1., f / max(.02, sqrt(1. - min(1., along * along)))), .92, smoothstep(.965, 1., along)); // seen along its length the whole flame glows
        float z = -(viewMatrix * vec4(vW, 1.)).z;
        float n = vnoise(vec3(vN.xy * .7, s * 9. - uTime * 26. + uP.z)) * .5 + .75;
        float core = pow(f, mix(3.2, 2.6, uP.y)) * n;
        float fall = pow(max(1. - s, 0.), mix(1.4, 3.4, uP.y)) * mix(.35, 1., smoothstep(0., mix(.015, .05, uP.y), s));
        float rings = mix(1. + 1.5 * pow(.5 + .5 * cos(s * uP.w * 2.4), 6.) * (1. - s), 1., uP.y);
        vec3 c = mix(uC, vec3(1., .95, .9), clamp(core * fall * 1.4 * (1. - uP.y * .7), 0., 1.));
        frag = vec4(c * core * fall * rings * uP.x * mix(7., .8, uP.y) * clear_(z, .6), 1.); }