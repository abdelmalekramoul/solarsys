//defines {}
precision highp float; 
#include "depth_frag.glsl"
 in vec3 vW; uniform vec3 uTint; uniform vec4 uHot; vec3 star(vec3 c) { return mix(c * uTint, dot(c, vec3(.3, .5, .2)) * uHot.rgb, uHot.a); } // the Sun's fire in the colours of another star
out vec4 frag; uniform float uTime, uClose, uNearness; uniform vec3 uPole; 
#include "noise.glsl"
 
      vec3 glow(vec3 d, float r, float lat, float t){
        float rays = fbm(vec3(d * 3.2 + t)) * .75 + fbm(vec3(d * 11. + t * 2. + r * .12)) * .45;
        float stream = pow(1. - abs(lat), 3.) * .8 + .45; // long streamers near the equator, short plumes at the poles
        float f = pow(1. / r, 3.4) * (.35 + rays * 1.15) * stream + pow(1. / r, 9.) * .9;
        vec3 c = vec3(1., .97, .94) * f * smoothstep(7., 3., r) * .55;
        float pr = smoothstep(.62, .8, fbm(vec3(d * 6.5 + 4. + t))); // prominences
        return c + vec3(1., .22, .16) * pr * smoothstep(.09, 0., r - 1. - .045 * pr) * 1.6 * (1. - uNearness);
      } 
uniform vec3 uC; uniform float uR; uniform mat3 uToBody;
// nearest approach of the line of sight to the centre, in solar radii, measured from the centre
vec3 closest(vec3 d){ return -(uC - d * dot(d, uC)) / uR; }

        void main(){ 
LOG_DEPTH_FRAG

          vec3 d = normalize(vW), q = closest(d), me = -uC / uR; float r = length(q);
          if (dot(d, uC) < 0.) { r = length(me); q = me; }
          if (r < .9996 || r > 7.) discard;
          // low over the surface the glow hugs the horizon and the sky above turns black
          float high = length(me) - 1., low = 1. - smoothstep(.05, 1.4, high), lift = dot(d, uC) < 0. ? 1. + 2. * dot(d, normalize(me)) : (r - 1.) / max(high, 1e-4);
          vec3 e = q / r; frag = vec4(star(glow(e, max(r, 1.), dot(e, uPole), uTime * .00006) * uClose * mix(vec3(1.), vec3(.7, .36, .2), uNearness) * mix(1., .62 * exp(-2.6 * lift) + .02, low)), 1.); }