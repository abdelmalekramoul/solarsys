in vec4 light; out vec3 vC; // lines between the stars of a constellation
void main(){ vC = light.rgb; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); p.z = p.w * .5; gl_Position = p; }
