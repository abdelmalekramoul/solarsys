//defines {}
precision highp float; 
#include "depth_frag.glsl"
 in vec2 vQ; in float vK, vT; out vec4 frag; 
#include "noise.glsl"

        void main(){ 
LOG_DEPTH_FRAG
 float r = length(vQ); if (r > 1.) discard; float n = vnoise(vec3(vQ / max(r, .01) * 4., vT * 20.)); float g = pow(1. - r, 2.2) * (.7 + .6 * n) + exp(-r * r * 60.) * 2.;
          frag = vec4(mix(vec3(1., .45, .12), vec3(1., .95, .85), clamp(g, 0., 1.)) * g * vK * 5.5, 1.); }