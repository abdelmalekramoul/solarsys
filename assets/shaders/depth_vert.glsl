// Depth that stays exact from a hand's width to the edge of the Solar System. Where the chip can count depth
// backwards (EXT_clip_control) nothing is needed; elsewhere each pixel stores the logarithm of its distance.
#ifdef LOG_DEPTH
out float vLogZ;
#define LOG_DEPTH_VERT vLogZ = 1. + gl_Position.w;
#else
#define LOG_DEPTH_VERT
#endif
