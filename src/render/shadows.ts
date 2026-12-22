import { DepthTexture, GreaterEqualCompare, LessEqualCompare, LinearFilter, Matrix4, OrthographicCamera, Quaternion, Scene, UnsignedIntType, Vector3, Vector4, WebGLRenderTarget, type IUniform, type WebGLRenderer } from 'three';

/** Sun shadows for everything near the camera: three squares, each about nine times wider than the last. */
export class Shadows {
  readonly scene = new Scene();
  readonly sizes = [70, 900, 16000];
  private cams = this.sizes.map(() => new OrthographicCamera());
  private targets: WebGLRenderTarget[];
  private size: number;
  private frame = 0;
  readonly uniforms: Record<string, IUniform>;
  enabled = true;

  constructor(r: WebGLRenderer, size: number) {
    this.size = size;
    this.scene.matrixWorldAutoUpdate = false;
    const reversed = r.capabilities.reversedDepthBuffer;
    this.targets = this.sizes.map(() => {
      const d = new DepthTexture(size, size, UnsignedIntType);
      d.compareFunction = reversed ? GreaterEqualCompare : LessEqualCompare;
      d.minFilter = d.magFilter = LinearFilter;
      return new WebGLRenderTarget(size, size, { depthTexture: d, generateMipmaps: false });
    });
    for (const t of this.targets) { r.setRenderTarget(t); r.clear(true, true, false); }
    r.setRenderTarget(null);
    this.uniforms = {
      tShadow0: { value: this.targets[0].depthTexture }, tShadow1: { value: this.targets[1].depthTexture }, tShadow2: { value: this.targets[2].depthTexture },
      uShadowM: { value: this.sizes.map(() => new Matrix4()) },
      uShadowInfo: { value: new Vector4(0, reversed ? 1 : 0, 1 / size, 0) },
      uShadowSize: { value: new Vector3(...this.sizes) },
    };
  }

  private q = new Quaternion(); private m = new Matrix4(); private a = new Vector3(); private x = new Vector3(); private y = new Vector3();

  /**
   * @param sun direction to the Sun, world axes
   * @param anchor camera position in the planet's own axes, used to keep shadow edges from crawling
   * @param rot planet orientation
   * @param shipOnly far from any ground only the smallest square is needed
   */
  render(r: WebGLRenderer, on: boolean, sun: Vector3, anchor: Vector3, rot: Quaternion, focus: Vector3, shipOnly = false) {
    const u = this.uniforms;
    u.uShadowInfo.value.x = on && this.enabled && !shipOnly ? 1 : 0;
    if (!on || !this.enabled) return;
    this.frame++;
    const up = Math.abs(sun.y) > 0.9 ? this.x.set(1, 0, 0) : this.x.set(0, 1, 0);
    this.m.lookAt(sun, this.a.set(0, 0, 0), up);
    this.q.setFromRotationMatrix(this.m);
    this.x.set(1, 0, 0).applyQuaternion(this.q);
    this.y.set(0, 1, 0).applyQuaternion(this.q);
    this.a.copy(anchor).applyQuaternion(rot);
    const reversed = u.uShadowInfo.value.y > 0.5;
    for (let i = 0; i < (shipOnly ? 1 : 3); i++) {
      if (i === 2 && this.frame % 4 !== 1 && this.frame > 8) { this.shift(i); continue; }
      const S = this.sizes[i], half = S / 2, c = this.cams[i], texel = S / this.size;
      const f = i === 0 ? focus : null;
      // move in whole texels as seen from the ground
      const px = (f ? f.dot(this.x) : 0), py = (f ? f.dot(this.y) : 0);
      const wx = this.a.dot(this.x) + px, wy = this.a.dot(this.y) + py;
      const sx = px - (wx - Math.round(wx / texel) * texel), sy = py - (wy - Math.round(wy / texel) * texel);
      const depth = Math.max(S * 1.5, 9000);
      c.left = -half; c.right = half; c.top = half; c.bottom = -half; c.near = 0; c.far = depth * 2;
      c.position.copy(this.x).multiplyScalar(sx).addScaledVector(this.y, sy).addScaledVector(sun, depth);
      c.quaternion.copy(this.q);
      c.updateMatrixWorld(true);
      c.updateProjectionMatrix();
      r.setRenderTarget(this.targets[i]);
      r.clear(true, true, false);
      r.render(this.scene, c);
      const P = u.uShadowM.value[i] as Matrix4;
      // to 0..1 in x and y; depth is already 0..1 in reversed mode
      P.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, reversed ? 1 : 0.5, reversed ? 0 : 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
      this.last[i].copy(this.a);
      this.base[i].copy(P);
    }
    r.setRenderTarget(null);
  }

  private last = this.sizes.map(() => new Vector3());
  private base = this.sizes.map(() => new Matrix4());
  /** The widest square is redrawn every fourth frame; in between it slides with the camera. */
  private shift(i: number) {
    const d = this.a.clone().sub(this.last[i]);
    (this.uniforms.uShadowM.value[i] as Matrix4).copy(this.base[i]).multiply(this.m.makeTranslation(d.x, d.y, d.z));
  }
}
