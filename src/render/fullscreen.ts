import { BufferAttribute, BufferGeometry, GLSL3, Mesh, NoBlending, OrthographicCamera, ShaderMaterial, type IUniform, type RenderTarget, type WebGLRenderer, type WebGLRenderTarget } from 'three';
import { FULLSCREEN_VERT } from './glsl.ts';

const tri = new BufferGeometry();
tri.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const cam = new OrthographicCamera();

/** One shader drawn over a whole image. */
export class Pass {
  readonly material: ShaderMaterial;
  private mesh: Mesh;
  constructor(fragmentShader: string, uniforms: Record<string, IUniform>, defines: Record<string, string | number> = {}) {
    this.material = new ShaderMaterial({
      glslVersion: GLSL3, vertexShader: FULLSCREEN_VERT, fragmentShader: 'precision highp float;\nin vec2 vUv;\nout vec4 frag;\n' + fragmentShader,
      uniforms, defines, depthTest: false, depthWrite: false, blending: NoBlending,
    });
    this.mesh = new Mesh(tri, this.material);
    this.mesh.frustumCulled = false;
  }
  get u() { return this.material.uniforms; }
  render(r: WebGLRenderer, target: WebGLRenderTarget | RenderTarget | null) {
    r.setRenderTarget(target as WebGLRenderTarget | null);
    r.render(this.mesh, cam);
  }
}
