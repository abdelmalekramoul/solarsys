precision highp float; in vec2 vUv; out vec4 frag; uniform sampler2D tColor; void main(){ frag = texelFetch(tColor, ivec2(gl_FragCoord.xy), 0); }
