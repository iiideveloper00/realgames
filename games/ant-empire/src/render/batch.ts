// 關節模型合批：整隻動物的所有零件併成一個模型，每個零件的矩陣放在貼圖裡，一種動物不論幾隻都只要一次繪製
import * as THREE from 'three'
import { EYE } from './strip'
import { gen } from '../gen/gen'
import { unpack } from '../gen/pack'

export const PART_V = /* glsl */`
attribute float aPart; uniform highp sampler2D tPart;
mat4 partM(){ int r=gl_InstanceID, c=int(aPart+.5)*4; vec4 a=texelFetch(tPart,ivec2(c,r),0), b=texelFetch(tPart,ivec2(c+1,r),0), d=texelFetch(tPart,ivec2(c+2,r),0); return mat4(a.x,b.x,d.x,0.,a.y,b.y,d.y,0.,a.z,b.z,d.z,0.,a.w,b.w,d.w,1.); }
float partRim(){ return texelFetch(tPart,ivec2(int(aPart+.5)*4+3,gl_InstanceID),0).a; }
vec3 partTint(){ return texelFetch(tPart,ivec2(int(aPart+.5)*4+3,gl_InstanceID),0).rgb; }
`
/** 影子用的材質，只看零件位置；每一種動物一份（貼圖不同），著色器共用 */
function depth(u: Record<string, { value: unknown }>) { const m = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + PART_V).replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=(partM()*vec4(transformed,1.)).xyz;') }; m.customProgramCacheKey = () => 'partDepth'; return m }
/** 引擎給的：第一次出現之前先在看不見的地方畫一次；只上傳有用到的那幾列 */
export const batchKit = { adopt: async (_o: THREE.Object3D, _now?: boolean) => {}, put: (t: THREE.DataTexture, _rows: number) => { t.needsUpdate = true } }
const NONE = new THREE.BufferAttribute(new Float32Array(0), 3)
export class Batch {
  mesh: THREE.Mesh; n = 0; shadowN = -1; parts = 0; first: number[] = []; tex: THREE.DataTexture; data: Float32Array; /** 模型到了、著色器編好了 */ ready = false; private geo = new THREE.InstancedBufferGeometry(); private job: Promise<void> | null = null; private solid = 0; private hair = false
  /** src 是模型的名字（在背景算），counts 是每種零件有幾個。要用之前先叫 want() */
  constructor(parent: THREE.Object3D, private src: string, counts: number[], mat: (u: Record<string, { value: unknown }>) => THREE.Material, public cap: number, shadow = true) {
    for (const n of counts) { this.first.push(this.parts); this.parts += n } this.geo.instanceCount = 0; for (const k of ['position', 'normal', 'color']) this.geo.setAttribute(k, NONE) /* 先佔位：編著色器時要知道有哪些屬性 */
    this.data = new Float32Array(this.parts * 4 * cap * 4); this.tex = new THREE.DataTexture(this.data, this.parts * 4, cap, THREE.RGBAFormat, THREE.FloatType); this.tex.needsUpdate = true
    const u = { tPart: { value: this.tex } }, m = (this.mesh = new THREE.Mesh(this.geo, mat(u))); m.name = src; m.frustumCulled = false; m.matrixAutoUpdate = false; m.castShadow = shadow; m.receiveShadow = true; m.visible = false
    if (shadow) { let before = 0; m.customDepthMaterial = depth(u); m.onBeforeShadow = () => { before = this.geo.instanceCount; if (this.shadowN >= 0 && !m.layers.isEnabled(EYE)) this.geo.instanceCount = this.shadowN; if (this.hair) this.geo.setDrawRange(0, this.solid) }; m.onAfterShadow = () => { this.geo.instanceCount = before; if (this.hair) this.geo.setDrawRange(0, Infinity) } } parent.add(m)
  }
  /** 請背景把模型算好、著色器編好；done 之後才看得到。adopt 換成自己的準備方式（蟻巢用） */
  want(now = false, adopt: (o: THREE.Object3D, now?: boolean) => Promise<void> = batchKit.adopt) { return (this.job ??= gen.body(this.src).then(async (b) => { unpack(b.geo, this.geo); this.solid = b.solid; this.hair = b.solid < b.geo.i!.length; await adopt(this.mesh, now); this.ready = true; this.show() })) }
  /** 寫入第 i 隻、第 p 個零件的矩陣與染色 */
  set(i: number, p: number, m: THREE.Matrix4, r = 1, g = r, b = r, rim = 0) { const e = m.elements, d = this.data; let o = (i * this.parts + p) * 16; d[o++] = e[0]; d[o++] = e[4]; d[o++] = e[8]; d[o++] = e[12]; d[o++] = e[1]; d[o++] = e[5]; d[o++] = e[9]; d[o++] = e[13]; d[o++] = e[2]; d[o++] = e[6]; d[o++] = e[10]; d[o++] = e[14]; d[o++] = r; d[o++] = g; d[o++] = b; d[o] = rim }
  /** 同一隻的零件都同色：先存好這一隻的列與染色，再逐件 part()，不必每件傳一串數字 */
  row(i: number, c: THREE.Color, rim: number) { this.at = i * this.parts; const k = this.ink; k[0] = c.r; k[1] = c.g; k[2] = c.b; k[3] = rim } private at = 0; private ink = new Float32Array(4)
  part(p: number, m: THREE.Matrix4) { const e = m.elements, d = this.data, k = this.ink; let o = (this.at + p) * 16; d[o++] = e[0]; d[o++] = e[4]; d[o++] = e[8]; d[o++] = e[12]; d[o++] = e[1]; d[o++] = e[5]; d[o++] = e[9]; d[o++] = e[13]; d[o++] = e[2]; d[o++] = e[6]; d[o++] = e[10]; d[o++] = e[14]; d[o++] = k[0]; d[o++] = k[1]; d[o++] = k[2]; d[o] = k[3] }
  /** 六足的局部 +Z 就是兩關節的差。直接填三列，不必先組 4×4 再轉置。 */
  bone(p:number, a:THREE.Vector3, b:THREE.Vector3, up:THREE.Vector3, thick=1) {
    const x=b.x-a.x, y=b.y-a.y, z=b.z-a.z, l=Math.sqrt(x*x+y*y+z*z)||1e-4
    let u=up.y*z-up.z*y, v=up.z*x-up.x*z, w=up.x*y-up.y*x
    const n=u*u+v*v+w*w
    if(n<1e-6*l*l){ u=1; v=w=0 }
    else { const inv=1/Math.sqrt(n); u*=inv; v*=inv; w*=inv }
    const d=this.data, i=(this.at+p)*16, k=thick/l, c=this.ink
    d[i]=u*thick; d[i+1]=(y*w-z*v)*k; d[i+2]=x; d[i+3]=a.x
    d[i+4]=v*thick; d[i+5]=(z*u-x*w)*k; d[i+6]=y; d[i+7]=a.y
    d[i+8]=w*thick; d[i+9]=(x*v-y*u)*k; d[i+10]=z; d[i+11]=a.z
    d[i+12]=c[0]; d[i+13]=c[1]; d[i+14]=c[2]; d[i+15]=c[3]
  }
  private views: Float32Array[] = []
  view(row: number) {
    const w = this.parts * 16
    return this.views[row] ??= this.data.subarray(row * w, (row + 1) * w)
  }
  copy(i: number, from: Batch, j: number) { this.view(i).set(from.view(j)) }
  private show() { this.geo.instanceCount = this.n; this.mesh.visible = this.ready && (this.n > 0 || this.shadowN > 0) }
  /** 只傳有在用的那幾列 */
  flush(n = this.n) { this.n = n; this.show(); const r = Math.max(n, this.shadowN); if (r > 0 && this.ready) batchKit.put(this.tex, r) }
}

/** 只把前 n 筆送上顯示晶片；上一格和這一格都是空的就什麼都不送 */
export function send(a: THREE.BufferAttribute, n: number) { const u = a as THREE.BufferAttribute & { was?: number; range?: { start: number; count: number } }; if (!n && !u.was) return; u.was = n; if (!n) return; const range = u.range ??= { start: 0, count: 0 }; range.count = n * a.itemSize; a.clearUpdateRanges(); a.updateRanges.push(range); a.needsUpdate = true }
