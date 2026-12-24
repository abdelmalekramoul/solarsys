
#include "depth_vert.glsl"
 out vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; 
LOG_DEPTH_VERT
 }