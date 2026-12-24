// Puts the air in front of everything else. The air may have been worked out on fewer pixels: each pixel then takes
// it from those neighbours that lie at about the same distance, so that edges stay sharp.
precision highp float;
in vec2 vUv;
out vec4 frag;
uniform sampler2D tColor, tDepth, tS, tT;
uniform float uDown;
#include "read_depth.glsl"
void main(){
  ivec2 at = ivec2(gl_FragCoord.xy); vec3 S, T;
  if (uDown < 1.01) { S = texelFetch(tS, at, 0).rgb; T = texelFetch(tT, at, 0).rgb; }
  else {
    float z = min(viewDepth(texelFetch(tDepth, at, 0).r), 1e18), k = 0.; vec2 q = gl_FragCoord.xy / uDown - .5; ivec2 b = ivec2(floor(q)), top = textureSize(tS, 0) - 1; vec2 f = q - vec2(b); S = T = vec3(0.);
    for (int i = 0; i < 4; i++) {
      ivec2 o = ivec2(i & 1, i >> 1), p = clamp(b + o, ivec2(0), top); float zi = min(viewDepth(texelFetch(tDepth, ivec2((vec2(p) + .5) * uDown), 0).r), 1e18);
      float w = (o.x == 1 ? f.x : 1. - f.x) * (o.y == 1 ? f.y : 1. - f.y) + .002; w /= .004 + abs(z - zi) / min(z, zi);
      S += texelFetch(tS, p, 0).rgb * w; T += texelFetch(tT, p, 0).rgb * w; k += w;
    }
    S /= k; T /= k;
  }
  frag = vec4(texelFetch(tColor, at, 0).rgb * T + S, 1.);
}
