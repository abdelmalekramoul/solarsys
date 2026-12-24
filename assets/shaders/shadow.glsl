precision highp sampler2DShadow;
uniform sampler2DShadow tShadow0, tShadow1, tShadow2;
uniform mat4 uShadowM[3];
uniform vec4 uShadowInfo; // on, reversed depth, texel size, unused
uniform vec3 uShadowSize;
float shadowTap(sampler2DShadow t, vec3 c, float bias){
  float s = 0., k = uShadowInfo.z; c.z += uShadowInfo.y > .5 ? bias : -bias;
  #if SOFT > 1
  for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) s += texture(t, vec3(c.xy + vec2(float(i), float(j)) * k, c.z));
  return s / 9.;
  #elif SOFT > 0
  for (int i = 0; i < 4; i++) s += texture(t, vec3(c.xy + vec2(float(i & 1) - .5, float(i >> 1) - .5) * 1.4 * k, c.z));
  return s / 4.;
  #else
  return texture(t, c);
  #endif
}
float sunShadow(vec3 w, vec3 N, float slope){
  if (uShadowInfo.x < .5) return 1.;
  for (int i = 0; i < 3; i++) {
    float texel = uShadowSize[i] * uShadowInfo.z;
    vec3 p = (uShadowM[i] * vec4(w + N * texel * (1.2 + 2.2 * slope), 1.)).xyz;
    vec3 e = abs(p - .5);
    float edge = max(e.x, e.y);
    if (edge > .485 || e.z > .5) continue;
    float s = i == 0 ? shadowTap(tShadow0, p, 2e-5) : i == 1 ? shadowTap(tShadow1, p, 3e-5) : shadowTap(tShadow2, p, 4e-5);
    return i == 2 ? mix(s, 1., smoothstep(.4, .485, edge)) : s;
  }
  return 1.;
}
