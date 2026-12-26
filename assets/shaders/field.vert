// A star in the telescope: its place on the picture is worked out beforehand, because the numbers of a graphics chip are too coarse at a high magnification.
in vec3 tint; // the colour; position: place on the picture, and light
uniform float uPixel; out vec3 vC; out float vR, vS;
void main(){
  float f = position.z, s = clamp(1.8 + 1.2 * log2(1. + f * 1.6), 1.8, 8.5), px = max(s * uPixel * 1.5, 2.); vS = smoothstep(5., 70., f); vR = mix(1., 8., vS);
  gl_PointSize = px * vR; gl_Position = vec4(position.xy, .5, 1.); vC = tint * f / (s * s) * 7.;
}
