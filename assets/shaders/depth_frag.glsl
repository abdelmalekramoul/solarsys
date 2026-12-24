#ifdef LOG_DEPTH
in float vLogZ;
uniform float uLogK;
#define LOG_DEPTH_FRAG gl_FragDepth = log2(vLogZ) * uLogK * .5;
#else
#define LOG_DEPTH_FRAG
#endif
