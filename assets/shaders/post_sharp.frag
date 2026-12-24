// Last step: the finished picture is laid over the whole screen and sharpened where that brings out detail
// without halos (contrast adaptive sharpening). `uAmount` 0 to 1.
precision highp float;
in vec2 vUv; out vec4 frag;
uniform sampler2D tColor; uniform vec2 uPx; uniform float uAmount;
void main(){
  vec3 e = texture(tColor, vUv).rgb;
  vec3 b = texture(tColor, vUv - vec2(0., uPx.y)).rgb, h = texture(tColor, vUv + vec2(0., uPx.y)).rgb, d = texture(tColor, vUv - vec2(uPx.x, 0.)).rgb, f = texture(tColor, vUv + vec2(uPx.x, 0.)).rgb;
  vec3 lo = min(e, min(min(b, h), min(d, f))), hi = max(e, max(max(b, h), max(d, f)));
  vec3 w = sqrt(clamp(min(lo, 1. - hi) / max(hi, vec3(.001)), 0., 1.)) * -mix(.06, .2, uAmount);
  vec3 c = (e + (b + h + d + f) * w) / (1. + 4. * w);
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5; // hides the steps in dark skies
  frag = vec4(clamp(c, 0., 1.) + n / 255., 1.);
}
