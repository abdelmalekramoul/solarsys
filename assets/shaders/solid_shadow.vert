void main(){ mat4 M = modelMatrix;
  #ifdef INSTANCED
    M = M * instanceMatrix;
  #endif
  gl_Position = projectionMatrix * viewMatrix * M * vec4(position, 1.); }
