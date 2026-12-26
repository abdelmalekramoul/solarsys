//defines {}
precision highp float; 
#include "depth_frag.glsl"
 in vec3 vW; uniform vec3 uTint; uniform vec4 uHot; vec3 star(vec3 c) { return mix(c * uTint, dot(c, vec3(.3, .5, .2)) * uHot.rgb, uHot.a); } // the Sun's fire in the colours of another star
out vec4 frag; uniform float uTime, uStorm, uNearness, uFine; 
#include "noise.glsl"
 
uniform vec3 uC; uniform float uR; uniform mat3 uToBody;
// nearest approach of the line of sight to the centre, in solar radii, measured from the centre
vec3 closest(vec3 d){ return -(uC - d * dot(d, uC)) / uR; }
 
#include "write_depth.glsl"

        vec2 cells(vec3 p){ vec3 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(float(x), float(y), float(z)); vec3 o = hash33(i + g); vec3 r = g + o * .8 + .1 - f; float d = dot(r, r); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return sqrt(vec2(a, b)); }
        void main(){
          vec3 d = normalize(vW), q = closest(d); float qq = dot(q, q), along = dot(d, uC);
          if (qq >= 1. || along < 0.) discard;
          float h = sqrt(1. - qq); vec3 n = q - d * h; // surface normal, world axes
          writeDepth(d * (along - h * uR));
          vec3 p = uToBody * n; float mu = h;
          vec3 limb = vec3(1.) - vec3(.45, .58, .74) * (1. - mu) - vec3(.08, .12, .1) * (1. - mu) * (1. - mu);
          // spots live in two belts either side of the equator
          float belt = smoothstep(.62, .3, abs(p.y)) * smoothstep(.05, .16, abs(p.y));
          float s = fbm(p * 5.5 + vec3(0., 3.7, uTime * 1e-5)) * .7 + vnoise(p * 23.) * .3;
          float pen = smoothstep(.60, .645, s) * belt, umb = smoothstep(.655, .69, s) * belt;
          float gran = 0., web = 0., hot = 0.;
          if (uNearness > .01) {
            vec2 c = cells(p * 260. + vec3(uStorm * .02)); vec2 c2 = cells(p * 90. + vec3(3.) + uStorm * .006);
            gran = (smoothstep(0., .28, c.y - c.x) - .72) * .42 + (smoothstep(0., .35, c2.y - c2.x) - .7) * .16; gran *= uNearness * (1. - .82 * uFine);
            // rivers of plasma dragged about by the magnetic field
            vec3 w = p * 16. + vec3(0., uStorm * .012, 0.); vec3 bend = vec3(vnoise(w), vnoise(w + 7.3), vnoise(w + 13.1)) - .5;
            web = abs(fbm(p * 34. + bend * 3.2 + uStorm * .01) - .48) * 4.5; web = 1. - smoothstep(0., .55, web);
            hot = smoothstep(.55, .78, fbm(p * 7. + bend * .8 + vec3(uStorm * .004)));
          }
          if (uFine > .01) { // seen from low down: boiling cells pulled out of shape by the flow between them
            vec3 w = p * 620. + vec3(0., uStorm * .03, 0.), e = vec3(vnoise(w), vnoise(w + 4.1), vnoise(w + 8.7)) - .5; vec3 g = p * 1250. + e * 1.9;
            vec2 c3 = cells(g + vec3(uStorm * .04)); float f = fbm(g * 3.1 + e * 2. - vec3(uStorm * .07)), f2 = fbm(p * 210. + e * .8 + vec3(uStorm * .015));
            gran += (smoothstep(.75, .1, c3.x) * .34 - .2 + (f - .47) * .95 + (f2 - .47) * 1.1) * uFine; hot += smoothstep(.6, .8, f2 * .75 + f * .3) * .5 * uFine;
          }
          float fac = smoothstep(.5, .75, fbm(p * 14. + 9.)) * belt * (1. - mu) * .5; // bright faculae near the edge
          vec3 c = vec3(1., .93, .83) * limb * (1. + gran + fac);
          c *= mix(vec3(1.), vec3(.62, .5, .4), pen); c *= mix(vec3(1.), vec3(.2, .13, .09), umb);
          // through a filter, as the eye would need from here: deep orange with bright active regions
          vec3 fire = mix(vec3(.62, .13, .015), vec3(1.35, .52, .09), clamp(.42 + gran * 1.1 + web * .32, 0., 1.)); fire = mix(fire, vec3(2.4, 1.45, .55), clamp(hot * (.35 + web * .8), 0., 1.)); fire *= mix(1., .28, umb) * mix(1., .7, pen);
          fire *= .55 + .45 * mu; fire += vec3(1.6, .5, .1) * pow(1. - mu, 4.) * .5;
          frag = vec4(star(mix(c * 260.0 * mix(1., .006, uNearness), fire * 1.05, uNearness * uNearness)), 1.); }