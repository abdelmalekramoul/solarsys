uniform float uNear, uFar, uLogDepth; uniform vec3 uFwd;
void writeDepth(vec3 p){
  float z = max(dot(p, uFwd), uNear);
  gl_FragDepth = uLogDepth > 0. ? log2(z + 1.) * uLogDepth * .5 : uNear * (uFar - z) / (z * (uFar - uNear));
}
