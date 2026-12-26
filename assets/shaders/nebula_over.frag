// Lays the finished clouds over the stars: a quick picture while the telescope moves, a fine one as soon as it rests.
in vec2 vUv; out vec4 frag; uniform sampler2D tQuick, tFine; uniform float uK;
void main(){ frag = mix(texture(tQuick, vUv), texture(tFine, vUv), uK); }
