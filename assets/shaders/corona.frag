//defines {}
precision highp float; 
#include "depth_frag.glsl"
 in vec2 vQ; uniform vec3 uTint; uniform vec4 uHot; vec3 star(vec3 c) { return mix(c * uTint, dot(c, vec3(.3, .5, .2)) * uHot.rgb, uHot.a); } // the Sun's fire in the colours of another star
out vec4 frag; uniform float uTime, uClose, uNearness; uniform vec3 uRight, uUp, uPole; 
#include "noise.glsl"
 
      vec3 glow(vec3 d, float r, float lat, float t){
        float rays = fbm(vec3(d * 3.2 + t)) * .75 + fbm(vec3(d * 11. + t * 2. + r * .12)) * .45;
        float stream = pow(1. - abs(lat), 3.) * .8 + .45; // long streamers near the equator, short plumes at the poles
        float f = pow(1. / r, 3.4) * (.35 + rays * 1.15) * stream + pow(1. / r, 9.) * .9;
        vec3 c = vec3(1., .97, .94) * f * smoothstep(7., 3., r) * .55;
        float pr = smoothstep(.62, .8, fbm(vec3(d * 6.5 + 4. + t))); // prominences
        return c + vec3(1., .22, .16) * pr * smoothstep(.09, 0., r - 1. - .045 * pr) * 1.6 * (1. - uNearness);
      }
        void main(){ 
LOG_DEPTH_FRAG

          float r = length(vQ); if (r < .97 || r > 7. || uClose >= 1.) discard; vec3 d = (uRight * vQ.x + uUp * vQ.y) / r;
          frag = vec4(star(glow(d, r, dot(d, uPole), uTime * .00006) * (1. - uClose)), 1.); }