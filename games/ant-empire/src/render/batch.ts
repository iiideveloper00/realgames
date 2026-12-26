// 關節模型合批：整隻動物的所有零件併成一個模型，每個零件的矩陣放在貼圖裡，一種動物不論幾隻都只要一次繪製
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

/** solid 會投影；hair 只在主畫面畫（剛毛的影子看不出來，省下一半三角形） */
export interface Part { solid: THREE.BufferGeometry; hair?: THREE.BufferGeometry | null; n: number }
export const PART_V = /* glsl */`
attribute float aPart; uniform highp sampler2D tPart;
mat4 partM(){ int r=gl_InstanceID, c=int(aPart+.5)*4; vec4 a=texelFetch(tPart,ivec2(c,r),0), b=texelFetch(tPart,ivec2(c+1,r),0), d=texelFetch(tPart,ivec2(c+2,r),0); return mat4(a.x,b.x,d.x,0.,a.y,b.y,d.y,0.,a.z,b.z,d.z,0.,a.w,b.w,d.w,1.); }
float partRim(){ return texelFetch(tPart,ivec2(int(aPart+.5)*4+3,gl_InstanceID),0).a; }
vec3 partTint(){ return texelFetch(tPart,ivec2(int(aPart+.5)*4+3,gl_InstanceID),0).rgb; }
`
export class Batch {
  mesh: THREE.Mesh; geo = new THREE.InstancedBufferGeometry(); n = 0; shadowN = -1; parts = 0; first: number[] = []; tex: THREE.DataTexture; data: Float32Array; private solidIdx = 0
  constructor(parent: THREE.Object3D, defs: Part[], mat: (u: Record<string, { value: unknown }>) => THREE.Material, public cap: number, shadow = true) {
    const S: THREE.BufferGeometry[] = [], H: THREE.BufferGeometry[] = [], tag = (g: THREE.BufferGeometry, k: number) => { const c = g.clone(); c.setAttribute('aPart', new THREE.BufferAttribute(new Float32Array(c.attributes.position.count).fill(k), 1)); return c }
    for (const d of defs) { this.first.push(this.parts); for (let i = 0; i < d.n; i++) { S.push(tag(d.solid, this.parts)); if (d.hair) H.push(tag(d.hair, this.parts)); this.parts++ } }
    for (const g of S) this.solidIdx += g.index!.count
    const g = mergeGeometries([...S, ...H])!; for (const k of Object.keys(g.attributes)) this.geo.setAttribute(k, g.attributes[k]); this.geo.setIndex(g.index); this.geo.instanceCount = 0
    this.data = new Float32Array(this.parts * 4 * cap * 4); this.tex = new THREE.DataTexture(this.data, this.parts * 4, cap, THREE.RGBAFormat, THREE.FloatType)
    const u = { tPart: { value: this.tex } }, m = (this.mesh = new THREE.Mesh(this.geo, mat(u))); m.frustumCulled = false; m.matrixAutoUpdate = false; m.castShadow = shadow; m.receiveShadow = true
    if (shadow) {
      const dm = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); dm.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + PART_V).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=(partM()*vec4(transformed,1.)).xyz;') }; dm.customProgramCacheKey = () => 'partDepth'; m.customDepthMaterial = dm
      m.onBeforeShadow = () => { if (this.shadowN >= 0) this.geo.instanceCount = this.shadowN; if (H.length) this.geo.setDrawRange(0, this.solidIdx) }; m.onAfterShadow = () => { this.geo.instanceCount = this.n; this.geo.setDrawRange(0, Infinity) }
    }
    parent.add(m)
  }
  /** 寫入第 i 隻、第 p 個零件的矩陣與染色 */
  set(i: number, p: number, m: THREE.Matrix4, r = 1, g = r, b = r, rim = 0) { const e = m.elements, d = this.data; let o = (i * this.parts + p) * 16; d[o++] = e[0]; d[o++] = e[4]; d[o++] = e[8]; d[o++] = e[12]; d[o++] = e[1]; d[o++] = e[5]; d[o++] = e[9]; d[o++] = e[13]; d[o++] = e[2]; d[o++] = e[6]; d[o++] = e[10]; d[o++] = e[14]; d[o++] = r; d[o++] = g; d[o++] = b; d[o] = rim }
  copy(i: number, from: Batch, j: number) { const w = this.parts * 16; this.data.set(from.data.subarray(j * w, (j + 1) * w), i * w) }
  flush(n = this.n) { this.n = n; this.geo.instanceCount = n; this.mesh.visible = n > 0 || this.shadowN > 0; this.tex.needsUpdate = true }
}
