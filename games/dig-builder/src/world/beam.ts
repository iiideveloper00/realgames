import type { Scene } from '@babylonjs/core/scene';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial';
import { Effect } from '@babylonjs/core/Materials/effect';
import { damp } from '../core/util';

Effect.ShadersStore.beamVertexShader = 'precision highp float;attribute vec3 position;attribute vec2 uv;uniform mat4 worldViewProjection;varying vec2 v;void main(){v=uv;gl_Position=worldViewProjection*vec4(position,1.);}';
// u：0 中心 1 邊；v：0 燈 1 遠端。v>=2 是燈本身的光暈
Effect.ShadersStore.beamFragmentShader = 'precision highp float;varying vec2 v;uniform vec4 k;void main(){float a;if(v.y>1.5){float r=length(vec2(v.x,v.y-3.));a=pow(max(0.,1.-r),2.6)*1.15*k.y;}else{float s=1.-abs(v.x);a=s*s*pow(1.-v.y,1.5)*.52;}gl_FragColor=vec4(vec3(1.,.90,.66)*a*k.x,1.);}';

/** 燈塔的光：兩道轉動的光束和燈室的光暈，一次畫完 */
export class Beam {
  private m: Mesh; private halo: Mesh; private mat: ShaderMaterial; private hm: ShaderMaterial; private a = 0; private want = 0; private t = 0;
  constructor(scene: Scene, x: number, y: number, z: number) {
    const mk = (n: string) => { const m = new ShaderMaterial(n, scene, 'beam', { attributes: ['position', 'uv'], uniforms: ['worldViewProjection', 'k'] }, false); m.backFaceCulling = false; m.disableDepthWrite = true; m.alphaMode = 1; m.needAlphaBlending = () => true; return m; };
    const pos: number[] = [], uv: number[] = [], ind: number[] = [], L = 62; for (const s of [1, -1]) for (const q of [0, 1]) { const o = pos.length / 3, w = 5.2, e = q ? [0, 1] : [1, 0]; for (const [r, a] of [[.5, .35], [L, w]]) for (const c of [-1, 1]) { pos.push(e[0] * a * c, e[1] * a * c, s * r); uv.push(c, r > 1 ? 1 : 0); } ind.push(o, o + 1, o + 3, o, o + 3, o + 2); }
    const make = (n: string, p: number[], u: number[], i: number[], mt: ShaderMaterial) => { const v = new VertexData(); v.positions = p; v.uvs = u; v.indices = i; const m = new Mesh(n, scene); v.applyToMesh(m); m.material = mt; m.position.set(x, y, z); m.isPickable = false; m.alphaIndex = 30; m.setEnabled(false); return m; };
    this.mat = mk('beam'); this.hm = mk('beamh'); this.m = make('beam', pos, uv, ind, this.mat); this.halo = make('halo', [-3, -3, 0, 3, -3, 0, 3, 3, 0, -3, 3, 0], [-1, 2, 1, 2, 1, 4, -1, 4], [0, 1, 2, 0, 2, 3], this.hm); this.halo.billboardMode = 7;
  }
  on(a: number) { this.want = a; } off() { this.want = this.a = 0; this.m.setEnabled(false); this.halo.setEnabled(false); }
  private k = { x: 0, y: 1, z: 0, w: 0 };
  update(dt: number, t: number) { this.a = damp(this.a, this.want, 1.2, dt); this.t += dt; const on = this.a > .02; if (on !== this.m.isEnabled()) { this.m.setEnabled(on); this.halo.setEnabled(on); } if (!on) return; this.m.rotation.y = t * .55; this.k.x = this.a; this.mat.setVector4('k', this.k as any); /* 光掃過鏡頭時燈室亮一下 */ this.k.y = .75 + .7 * Math.max(0, Math.cos(t * 1.1)) ** 6; this.hm.setVector4('k', this.k as any); }
}
