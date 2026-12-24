uniform vec4 uBlock[4];
uniform float uSunAng;
float sunSeen(vec3 pKm, vec3 L){
  float s = 1.;
  for (int i = 0; i < 4; i++) {
    if (uBlock[i].w <= 0.) continue;
    vec3 d = uBlock[i].xyz - pKm; float l = length(d), c = dot(d, L);
    if (c <= 0. || l < uBlock[i].w) continue;
    float sep = length(d - L * c) / l, a = uBlock[i].w / l; // small angles
    float R = a / uSunAng, x = sep / uSunAng, hid;
    if (R > 12.) hid = 1. - smoothstep(-1., 1., x - R); // a world so wide that its edge looks straight
    else if (x >= 1. + R) hid = 0.;
    else if (x <= abs(R - 1.)) hid = min(1., R * R);
    else hid = (acos(clamp((x * x + 1. - R * R) / (2. * x), -1., 1.)) + R * R * acos(clamp((x * x + R * R - 1.) / (2. * x * R), -1., 1.)) - .5 * sqrt(max(0., (1. + R - x) * (x + 1. - R) * (x - 1. + R) * (x + 1. + R)))) / 3.14159265;
    s *= 1. - clamp(hid, 0., 1.);
  }
  return s;
}
