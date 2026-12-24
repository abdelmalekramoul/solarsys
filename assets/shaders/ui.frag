in vec2 vUv; in vec4 vTint, vShape; flat in float vKind; out vec4 frag;
uniform sampler2D tFont, tImage;
void main(){
  frag = vTint;
  if (vKind > 3.5) frag.a *= clamp(length(vUv) - vShape.x + .5, 0., 1.);                   // everything outside a circle
  else if (vKind > 2.5) frag.rgb *= texture(tImage, vUv).rgb;                                  // picture
  else if (vKind > 1.5) {                                                                      // box with round corners, filled or as an outline
    vec2 q = abs(vUv) - vShape.xy + vShape.z; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - vShape.z;
    frag.a *= vShape.w > 0. ? clamp(.5 + vShape.w * .5 - abs(d + vShape.w * .5), 0., 1.) : clamp(.5 - d, 0., 1.);
  } else if (vKind > .5) frag.a *= texture(tFont, vUv).r;                                      // letter
}
