
#include "depth_vert.glsl"
 
uniform float uStorm, uR, uLocal; uniform vec3 uC; uniform mat3 uToBody;
in float aEvent; in vec4 aSpot; // place and size; size 0 means: pick a new random place every time
float h1(float n){ return fract(sin(mod(n, 6283.) * 12.9898) * 43758.5453); }
float T, S, Q; vec3 Dir, T1, T2; // age 0 to 1, size, dice, place, and two directions along the surface
void storm(){
  float period = mix(24., 58., h1(aEvent + .31)) * (aSpot.w > 0. ? .5 : 1.), ph = uStorm / period + h1(aEvent + .73);
  T = fract(ph); Q = aEvent * 1.7 + mod(floor(ph), 512.) * 3.17;
  float z = h1(Q + 1.) * 2. - 1., a = h1(Q + 2.) * 6.2831853, r = sqrt(max(0., 1. - z * z));
  Dir = aSpot.w > 0. ? aSpot.xyz : vec3(r * cos(a), z, r * sin(a));
  S = aSpot.w > 0. ? aSpot.w * uLocal : .035 + .2 * pow(h1(Q + 3.), 2.6);
  vec3 e = normalize(cross(Dir, abs(Dir.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), n = cross(Dir, e); float b = h1(Q + 4.) * 6.2831853;
  T1 = e * cos(b) + n * sin(b); T2 = cross(Dir, T1);
}
vec3 place(vec3 q){ return uC + (q * uToBody) * uR; } // body axes to world axes, from the camera

        in float aThread, aKind; uniform float uThin; out vec2 vQ; out float vA, vHeat, vSeed, vBody;
        float show, age;
        vec3 path(float u){
          float r1 = h1(aThread * 91.7 + Q), r2 = h1(aThread * 57.3 + Q + 5.), r3 = h1(aThread * 23.9 + Q + 9.);
          if (aKind < .5) { // an arc: plasma leaves one foot, climbs over the top along the magnetic field, and rains down on the other
            age = clamp(T * 1.22 - .2 * r3, 0., 1.);
            float an = 3.14159265 * u, s = sin(an), W = S * mix(.45, .95, h1(Q + 5.)), up = smoothstep(0., .32, age) * (1. - .3 * smoothstep(.6, 1., age));
            float y = pow(max(s, 0.), .82) * S * mix(.72, 1.25, r1) * up, spread = S * .42 * (.12 + s);
            float x = -cos(an) * W * (.82 + .36 * r2) + (r2 - .5) * spread, z = (h1(Q + 6.) - .5) * 1.1 * y + (r1 - .5) * spread + sin(u * 9.4 + uStorm * 1.1 + aThread * 41.) * S * .035 * s;
            y += sin(u * 13. - uStorm * .8 + aThread * 17.) * S * .02 * s;
            float head = age * 2.45; show = smoothstep(head, head - .14, u) * smoothstep(head - 1.62, head - 1.15, u);
            return normalize(Dir + T1 * x + T2 * z) * (1. + y);
          }
          // an explosion: threads thrown out in every direction, slowed by gravity until they fall back
          float H = S * mix(.25, 1.35, r1 * r1), life = .3 + .62 * sqrt(H / (S * 1.35)); age = T / life;
          float s = age - .24 * (1. - u), a = r2 * 6.2831853, far = 4. * H * mix(.05, .8, r3);
          show = step(0., s) * step(s, 1.) * u * u * step(.0001, T);
          s = clamp(s, 0., 1.); vec3 out_ = T1 * cos(a) + T2 * sin(a);
          return normalize(Dir + out_ * far * s) * (1. + 4. * H * s * (1. - s));
        }
        void main(){
          storm();
          float u = position.x; vec3 p0 = place(path(max(u - .012, 0.))), p1 = place(path(min(u + .012, 1.))), p = place(path(u));
          float r = h1(aThread * 7.7 + Q + 2.), body = aKind < .5 && aThread < 3.5 ? 1. : 0.; // the first threads of an arc are thick and dim: the cloud the bright ones run through
          float wide = S * uR * (body > .5 ? (.09 + .07 * r) * (.55 + .45 * sin(3.14159 * u)) : aKind < .5 ? .022 + .036 * r : (.02 + .04 * r) * (.3 + u)), far = length(p), w = max(wide, far * uThin);
          vec3 side = cross(p1 - p0, p); side /= max(length(side), 1e-6);
          p += side * position.y * w;
          vQ = vec2(u, position.y); vSeed = aThread * 13. + Q; vA = show * min(1., wide / w) * (body > .5 ? .62 : aKind < .5 ? .8 : 1.2); vBody = body;
          vHeat = body > .5 ? .22 : aKind < .5 ? .25 + .55 * h1(Q + 8.) * r : 1.1 - .85 * clamp(age, 0., 1.);
          if (vA <= 0.001) { gl_Position = vec4(0., 0., -9., 1.); return; }
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); 
LOG_DEPTH_VERT

        }