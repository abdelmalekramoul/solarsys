in vec3 vC; in float vR, vS; out vec4 frag;
void main(){
  vec2 q = (gl_PointCoord * 2. - 1.) * vR; float r = dot(q, q), c = r < 1. ? exp(-r * 4.5) * (1. - r) : 0.;
  if (vS > 0.) { vec2 a = abs(q), e = max(1. - a / vR, 0.); c += vS * ((exp(-a.x * 7.) * e.y * e.y * e.y + exp(-a.y * 7.) * e.x * e.x * e.x) * .16 + exp(-sqrt(r) * 1.7) * .09 * e.x * e.y); } // the cross of light that a telescope adds to bright stars
  if (c <= 0.) discard; frag = vec4(vC * c, 1.);
}
