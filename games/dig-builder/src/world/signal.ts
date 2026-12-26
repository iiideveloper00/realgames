import type { Scene } from '@babylonjs/core/scene';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';

const N = 22, R = .34;
/** 裝料架上的號誌：紅燈往前開，綠燈＝到位、正在裝 */
export class Signal {
  mesh: Mesh; private col = new Float32Array((N + 1) * 8 + 32); private on: boolean | null = null; private t = 0; private lit = false;
  constructor(scene: Scene, x: number, y: number, z: number) {
    const pos: number[] = [], ind: number[] = [], nor: number[] = []; for (const s of [-1, 1]) { const o = pos.length / 3; pos.push(.03, 0, s * .46); for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; pos.push(.02, Math.sin(a) * R, s * .46 + Math.cos(a) * R); } for (let i = 0; i < N; i++) ind.push(o, o + 1 + i, o + 1 + (i + 1) % N); }
    const o = pos.length / 3; for (const [a, b, c] of [[0, -.5, -1], [0, .5, -1], [0, .5, 1], [0, -.5, 1], [-.3, -.5, -1], [-.3, .5, -1], [-.3, .5, 1], [-.3, -.5, 1]]) pos.push(a, b, c); for (const [a, b, c, d] of [[0, 1, 2, 3], [1, 5, 6, 2], [0, 4, 5, 1], [3, 2, 6, 7]]) ind.push(o + a, o + b, o + c, o + a, o + c, o + d); for (let i = 0; i < pos.length / 3; i++) nor.push(1, 0, 0);
    const vd = new VertexData(); vd.positions = pos; vd.indices = ind; vd.normals = nor; vd.colors = this.col; this.mesh = new Mesh('signal', scene); vd.applyToMesh(this.mesh, true); this.mesh.position.set(x, y, z); this.mesh.isPickable = false; const m = new StandardMaterial('signal', scene); m.disableLighting = true; m.emissiveColor = Color3.White(); m.backFaceCulling = false; this.mesh.material = m; this.set(false); this.mesh.setEnabled(false);
  }
  private paint() { const c = this.col, g = this.on ? this.lit : false, k = [this.on ? [.16, .03, .02] : [1, .16, .08], g ? [.25, 1, .42] : [.03, .20, .08]]; c.fill(1); for (let s = 0; s < 2; s++) for (let i = 0; i <= N; i++) { const o = (s * (N + 1) + i) * 4, w = i ? 1 : 1.5; for (let q = 0; q < 3; q++) c[o + q] = Math.min(1, k[s][q] * w + (i ? 0 : k[s][q] > .5 ? .35 : 0)); } for (let i = (N + 1) * 2; i < c.length / 4; i++) { c[i * 4] = .03; c[i * 4 + 1] = .032; c[i * 4 + 2] = .035; } this.mesh.updateVerticesData('color', c); }
  set(on: boolean) { if (on === this.on) return; this.on = on; this.t = 0; this.lit = true; this.paint(); }
  /** 綠燈剛亮時閃三下，之後恆亮 */
  update(dt: number) { if (!this.on || this.t > 1.2) return; this.t += dt; const l = this.t > 1.2 || this.t % .36 < .22; if (l !== this.lit) { this.lit = l; this.paint(); } }
}
