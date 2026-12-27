import type { Scene } from '@babylonjs/core/scene';
import { Mesh } from '@babylonjs/core/Meshes/mesh';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { MaterialPluginBase } from '@babylonjs/core/Materials/materialPluginBase';
import { RawTexture } from '@babylonjs/core/Materials/Textures/rawTexture';
import { Texture } from '@babylonjs/core/Materials/Textures/texture';
import { Constants } from '@babylonjs/core/Engines/constants';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture';
import { PAVE } from './portland';
import type { V2 } from '../geo/build';

const C = .2, NX = Math.round(PAVE.hx * 2 / C), NZ = Math.round(PAVE.hz * 2 / C), X0 = PAVE.cx - PAVE.hx, Z0 = PAVE.cz - PAVE.hz, LOOSE = .17, FLAT = .1;
/** 分成幾條來回壓 */ export const LANES = 5;
/** 沒壓的瀝青是一粒一粒的、鬆鬆亮亮；壓過變平、變深、有一點光 */
class PavePlugin extends MaterialPluginBase {
  constructor(m: PBRMaterial, readonly mask: BaseTexture, readonly no: BaseTexture) { super(m, 'Pave', 200, { PAVEP: false }); this._enable(true); }
  getClassName() { return 'PavePlugin'; } prepareDefines(d: any) { d.PAVEP = true; } getSamplers(s: string[]) { s.push('tMk', 'tNo'); }
  bindForSubMesh(u: any) { u.setTexture('tMk', this.mask); u.setTexture('tNo', this.no); }
  getCustomCode(t: string): any {
    if (t === 'vertex') return null; return {
      CUSTOM_FRAGMENT_DEFINITIONS: 'uniform sampler2D tMk; uniform sampler2D tNo; float vK; float vG;',
      CUSTOM_FRAGMENT_UPDATE_ALBEDO: `
{ vec2 p=vPositionW.xz; vec2 q=(p-vec2(${X0.toFixed(2)},${Z0.toFixed(2)}))/vec2(${(PAVE.hx * 2).toFixed(2)},${(PAVE.hz * 2).toFixed(2)}); vK=texture2D(tMk,q).r; vec3 a=texture2D(tNo,p*1.9).rgb,b=texture2D(tNo,p*.23+.3).rgb,c=texture2D(tNo,p*4.7+.6).rgb;
 float g=c.r*.6+a.g*.4; vG=g; vec3 lo=mix(vec3(.012,.0115,.011),vec3(.105,.10,.092),smoothstep(.38,.68,g)); vec3 hi=vec3(.034,.034,.036)*(.82+.36*b.r)+smoothstep(.62,.74,c.g)*.035; surfaceAlbedo=mix(lo,hi,vK);
 // 滾輪邊緣的壓痕
 float d=(texture2D(tMk,q+vec2(0.,.012)).r-texture2D(tMk,q-vec2(0.,.012)).r)+(texture2D(tMk,q+vec2(.006,0.)).r-texture2D(tMk,q-vec2(.006,0.)).r); surfaceAlbedo*=1.-clamp(abs(d),0.,1.)*.45; }`,
      CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS: 'metallicRoughness=vec2(0.,mix(.93-vG*.35,.52,vK));',
      CUSTOM_FRAGMENT_BEFORE_LIGHTS: '{ float e=(1.-vK)*.55+.03; normalW=normalize(normalW+vec3((texture2D(tNo,vPositionW.xz*4.7+vec2(.012,0.)+.6).r-vG)*e*2.2,0.,(texture2D(tNo,vPositionW.xz*4.7+vec2(0.,.012)+.6).r-vG)*e*2.2)); }',
    };
  }
}
/** 剛鋪的瀝青：滾過的格子記在一張小圖裡，只有圖要傳，網格不動 */
export class Pave {
  mesh: Mesh; private k = new Uint8Array(NX * NZ); private tex: RawTexture; private n = 0; private dirty = false; private far = [0, 0] as V2;
  constructor(scene: Scene, noise: BaseTexture) {
    this.tex = new RawTexture(this.k, NX, NZ, Constants.TEXTUREFORMAT_R, scene, false, false, Texture.BILINEAR_SAMPLINGMODE); this.tex.wrapU = this.tex.wrapV = Texture.CLAMP_ADDRESSMODE;
    const m = new PBRMaterial('pave', scene); m.metallic = 0; m.roughness = 1; m.albedoColor = Color3.White(); m.maxSimultaneousLights = 1; m.forceIrradianceInFragment = true; new PavePlugin(m, this.tex, noise);
    const h = LOOSE, x0 = X0, x1 = X0 + PAVE.hx * 2, z0 = Z0, z1 = Z0 + PAVE.hz * 2, b = .16, P: number[] = [], N: number[] = [], I: number[] = []; const q = (v: number[][], n: number[]) => { const o = P.length / 3; for (const p of v) { P.push(...p); N.push(...n); } I.push(o, o + 1, o + 2, o, o + 2, o + 3); };
    q([[x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]], [0, 1, 0]); q([[x0 - b, 0, z0 - b], [x1 + b, 0, z0 - b], [x1, h, z0], [x0, h, z0]], [0, .7, -.7]); q([[x1 + b, 0, z1 + b], [x0 - b, 0, z1 + b], [x0, h, z1], [x1, h, z1]], [0, .7, .7]); q([[x1 + b, 0, z0 - b], [x1 + b, 0, z1 + b], [x1, h, z1], [x1, h, z0]], [.7, .7, 0]); q([[x0 - b, 0, z1 + b], [x0 - b, 0, z0 - b], [x0, h, z0], [x0, h, z1]], [-.7, .7, 0]);
    const v = new VertexData(); v.positions = P; v.normals = N; v.indices = I; const s = this.mesh = new Mesh('pave', scene); v.applyToMesh(s); m.backFaceCulling = false; s.material = m; s.position.y = PAVE.y; s.isPickable = false; s.receiveShadows = true; s.freezeWorldMatrix(); s.setEnabled(false);
  }
  begin() { this.k.fill(0); this.n = 0; this.dirty = true; this.mesh.setEnabled(true); this.update(); } hide() { this.mesh.setEnabled(false); }
  /** 一個滾筒壓過去；回傳新壓到幾格 */
  roll(x: number, z: number, yaw: number, hw: number, hl: number) {
    const s = Math.sin(yaw), c = Math.cos(yaw), R = Math.hypot(hw, hl), i0 = Math.max(0, Math.floor((x - R - X0) / C)), i1 = Math.min(NX - 1, Math.ceil((x + R - X0) / C)), j0 = Math.max(0, Math.floor((z - R - Z0) / C)), j1 = Math.min(NZ - 1, Math.ceil((z + R - Z0) / C)); let n = 0; for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j * NX + i; if (this.k[k] > 200) continue; const dx = X0 + (i + .5) * C - x, dz = Z0 + (j + .5) * C - z; if (Math.abs(dx * s + dz * c) > hl || Math.abs(dx * c - dz * s) > hw) continue; if (!this.k[k]) { this.n++; n++; } this.k[k] = Math.min(255, this.k[k] + 90); this.dirty = true; } return n;
  }
  update() { if (this.dirty) { this.dirty = false; this.tex.update(this.k); } }
  /** 存檔：壓過、沒壓過輪流的長度 */
  save() { const o: number[] = []; let v = 0, n = 0; for (const k of this.k) { const q = k ? 1 : 0; if (q !== v) { o.push(n); v = q; n = 0; } n++; } o.push(n); return o; }
  load(o: number[]) { if (o.reduce((a, b) => a + b, 0) !== NX * NZ) return; let p = 0, v = 0; this.n = 0; for (const l of o) { if (v) { this.k.fill(255, p, p + l); this.n += l; } p += l; v = 1 - v; } this.dirty = true; this.update(); }
  get done() { return this.n / (NX * NZ); }
  finish() { this.k.fill(255); this.n = NX * NZ; this.dirty = true; this.update(); }
  /** 第幾條的中線、還剩多少沒壓 */
  lane(n: number) { return Z0 + 1 + n * (PAVE.hz * 2 - 2) / (LANES - 1); }
  left(n: number) { const c = Math.round((this.lane(n) - Z0) / C); let e = 0, a = 0; for (let j = Math.max(0, c - 4); j < Math.min(NZ, c + 4); j++) for (let i = 3; i < NX - 3; i += 2) { a++; if (!this.k[j * NX + i]) e++; } return e / a; }
  /** 離車最近、還沒壓的地方（同一條先壓完） */
  rough(x: number, z: number): V2 | null { let b = 1e9, o: V2 | null = null; for (let j = 2; j < NZ - 2; j += 4) for (let i = 2; i < NX - 2; i += 4) { let e = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) if (!this.k[(j + a) * NX + i + c]) e++; if (e < 3) continue; const X = X0 + (i + .5) * C, Z = Z0 + (j + .5) * C, q = Math.abs(X - x) * 1.6 + Math.abs(Z - z) - (this.far[0] === i ? 1.5 : 0); if (q < b) { b = q; o = [X, Z]; this.far[0] = i; } } return o; }
}
void FLAT;
