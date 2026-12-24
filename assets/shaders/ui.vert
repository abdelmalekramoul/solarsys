// Letters, boxes and lines of the instruments. x and y are in points of the screen, z says what kind of thing it is.
in vec4 tint, surf; uniform vec2 uSize;
out vec2 vUv; out vec4 vTint, vShape; flat out float vKind;
void main(){ vUv = uv; vTint = tint; vShape = surf; vKind = position.z; gl_Position = vec4(position.x / uSize.x * 2. - 1., 1. - position.y / uSize.y * 2., 0., 1.); }
