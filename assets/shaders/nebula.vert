// A square in front of the camera that covers one nebula; vQ is the place on it, 1 is its edge.
uniform vec4 uBox; uniform vec2 uA, uB, uC; out vec2 vQ;
void main(){ vec2 k = position.xy * .5 + .5; vQ = uA + uB * k.x + uC * k.y; gl_Position = vec4(mix(uBox.xy, uBox.zw, k), .5, 1.); }
