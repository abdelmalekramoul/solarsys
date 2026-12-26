//defines {}
precision highp float; 
#include "depth_frag.glsl"
 in vec2 vQ; in float vA, vHeat, vSeed, vBody; uniform vec3 uTint; uniform vec4 uHot; vec3 star(vec3 c) { return mix(c * uTint, dot(c, vec3(.3, .5, .2)) * uHot.rgb, uHot.a); } // the Sun's fire in the colours of another star
out vec4 frag; uniform float uStorm; 
#include "noise.glsl"

        void main(){ 
LOG_DEPTH_FRAG

          float n = vnoise(vec3(vQ.x * 17. - uStorm * 1.5, vSeed, vQ.y * 1.3)) * .65 + vnoise(vec3(vQ.x * 53. - uStorm * 3.1, vSeed + 9., vQ.y * 2.6)) * .35;
          if (vBody > .5) n = n * .45 + fbm(vec3(vQ.x * 9. - uStorm * .9, vSeed, vQ.y * 2.2)) * .75;
          float soft = max(exp(-vQ.y * vQ.y * 3.4) - .034, 0.), heat = clamp(vHeat * (.35 + n) + soft * .22 - .12, 0., 1.);
          vec3 c = mix(vec3(1., .13, .015), vec3(1., .62, .2), smoothstep(.15, .75, heat)); c = mix(c, vec3(1., .93, .75), smoothstep(.72, 1., heat));
          frag = vec4(star(c * soft * vA * (.25 + 1.5 * n * n + heat * .9) * 1.15), 1.); }