import * as THREE from 'three'
import {ktx,fields} from '../render/ktx'
import { Rig, type Ground } from './rig'
import { SPECIES, loadSpecies, type Species } from './species'
import { furMaterial, depthMaterial, prepFur, type Look } from './fur'
import { casters, send } from '../render/shared'

/** 毛皮預算：cover＝所有毛殼加起來最多蓋幾個螢幕、tri＝三角形上限；pxm＝一單位外一單位有幾個像素（Stage 每格更新） */
export const FUR_Q = { shells: [14, 7, 3], dist: [4.2, 11], a2c: true, cover: 1.5, tri: 130000, pxm: 900, asp: 2.2, tanH: .5 }
const ROWS = 48, SPH = new THREE.Sphere()
export type Kind = 'meerkat' | 'kit'

/** 一隻狐獴：動作在 rig（姿勢寫 rig.want.*、位置寫 rig.pos / yaw / speed / yawRate），外觀在 look。怎麼行動由 game/ 決定。 */
export class Meerkat {
  rig: Rig; visible = true; /** 主角：補光、近景層數優先 */ hero = false; /** 家人補光 0–1 */ lit = .5; /** 1＝正常，0＝看不見 */ fade = 1; radius: number; /** 目前在畫面裡 */ shown = false
  lod = 1; n = 3; want = 3; cover = 0; dist = 0; row = 0
  /** 牠自己的地面（地下每間房地板高度不同）；沒設就用全場的 */ ground?: Ground
  constructor(public sp: Species, public kind: Kind, public look: Look, public scale: number) { this.rig = new Rig(sp, scale); this.radius = 1.7 * scale }
  /** 看著世界座標的一點（null＝自己東張西望） */
  lookAt(p: THREE.Vector3 | null, w = 1) { if (p) { this.rig.look.copy(p); this.rig.lookW = w } else this.rig.lookW = 0 }
}
type Batch = { mesh: THREE.Mesh; a: THREE.InstancedBufferAttribute; g: THREE.InstancedBufferGeometry; n: number; tris: number }

/** 整群一次畫完：每種體型 × 三級細節各一次繪製，影子每種體型一次。 */
export class Herd {
  all: Meerkat[] = []; private free: number[] = []; private bones = new Uint16Array(ROWS * 252); private bt: THREE.DataTexture; private lk: Uint8Array
  private fur: Record<Kind, Batch[]>; private cast: Record<Kind, Batch>; private top = 0; private order: Meerkat[] = []
  static async load(r: THREE.WebGLRenderer) {
    const [, , coat] = await Promise.all([loadSpecies('meerkat'), loadSpecies('kit'), ktx(r,'coat'), prepFur(r),fields(r)])
    r.initTexture(coat); return coat
  }
  constructor(private r: THREE.WebGLRenderer, scene: THREE.Scene, coat: THREE.Texture, capacity=ROWS) {
    for (let i = capacity - 1; i >= 0; i--) this.free.push(i)
    this.bt = new THREE.DataTexture(this.bones.subarray(0,capacity*252), 63, capacity, THREE.RGBAFormat, THREE.HalfFloatType); this.lk = new Uint8Array(capacity*12); this.bt.needsUpdate = true; r.initTexture(this.bt)
    const mk = (sp: Species, lod: number, mat: THREE.Material, max: number, shadow: boolean): Batch => {
      const s = sp.lods[lod], g = new THREE.InstancedBufferGeometry(), il = (a: Int8Array | Uint8Array, n: number, norm: boolean) => n === 3 ? new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(a as any, 4), 3, 0, norm) : new THREE.BufferAttribute(a as any, 4, norm)
      g.setAttribute('position', new THREE.BufferAttribute(s.pos, 3)); g.setAttribute('aJ', il(s.ji, 4, false)); g.setAttribute('aW', il(s.jw, 4, true)); g.setAttribute('normal', il(s.nor, 3, true)); if (!shadow) { g.setAttribute('aPat', il(s.pat, 4, true)); g.setAttribute('aFlow', il(s.flow, 4, true)) }
      // The roster uses hundredths. Stream only the active shells, with no texture
      // lookup per vertex. A bias of 100 preserves negative ear notches.
      if(!shadow){
        const look=new THREE.InstancedInterleavedBuffer(new Uint8Array(max*12),12).setUsage(THREE.DynamicDrawUsage)
        for(const [i,key] of ['iTint','iLook','iMark'].entries())g.setAttribute(key,new THREE.InterleavedBufferAttribute(look,4,i*4))
      }
      g.setIndex(new THREE.BufferAttribute(s.idx, 1)); const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iA', a); g.instanceCount = 0; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5)
      const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.visible = false; if (shadow) { mesh.castShadow = true; mesh.customDepthMaterial = depthMaterial(this.bt); casters(scene).add(mesh) } else { mesh.receiveShadow = true; mesh.renderOrder = -10 + lod; scene.add(mesh) }
      return { mesh, a, g, n: 0, tris: s.tris }
    }
    const make = (k: Kind) => { const sp = SPECIES[k] as Species & { hs: number[] }; const m = furMaterial({ bones: this.bt, coat, furMax: sp.fur, h0: sp.joints.head, hs: sp.hs, a2c: FUR_Q.a2c }); return [mk(sp, 0, m, 64, false), mk(sp, 1, m, 200, false), mk(sp, 2, m, 160, false)] }
    const hide = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); this.fur = { meerkat: make('meerkat'), kit: make('kit') }; this.cast = { meerkat: mk(SPECIES.meerkat, 2, hide, ROWS, true), kit: mk(SPECIES.kit, 2, hide, ROWS, true) }
  }
  add(kind: Kind, look: Look = {}, scale = 1): Meerkat {
    const m = new Meerkat(SPECIES[kind], kind, look, scale); m.row = this.free.pop()!; m.rig.mat = this.bones.subarray(m.row * 252, m.row * 252 + 252); this.all.push(m); this.relook(m); this.top = Math.max(...this.all.map((q) => q.row)) + 1; return m
  }
  remove(m: Meerkat) { const i = this.all.indexOf(m); if (i < 0) return; this.all.splice(i, 1); this.free.push(m.row); this.free.sort((a, b) => b - a); this.top = this.all.reduce((t, q) => Math.max(t, q.row + 1), 0) }
  clear() { for (const m of this.all.slice()) this.remove(m) }
  /** 改了 look 之後叫一次 */
  relook(m: Meerkat) { const l = m.look, o = m.row * 12, t = l.tint || [1, 1, 1]; this.lk.set([t[0], t[1], t[2], l.tail || 0, l.mask || 0, l.pale || 0, 0, m.hero ? 1 : m.lit, l.notch || 0, l.scar || 0, 0, 0].map(v=>Math.round(v*100)+100), o) }
  update(dt: number, ground: Ground, cam: THREE.Camera, frustum: THREE.Frustum, shadowR = 26) {
    const Q = this.order; Q.length = 0; let c = 0, t = 0
    for (const k of ['meerkat', 'kit'] as Kind[]) { for (const b of this.fur[k]) b.n = 0; this.cast[k].n = 0 }
    for (const m of this.all) {
      const p = m.rig.pos, d = (m.dist = cam.position.distanceTo(p)); SPH.center.set(p.x, p.y + .7 * m.scale, p.z); SPH.radius = m.radius; m.shown = m.visible && m.fade > .02 && frustum.intersectsSphere(SPH); const cast = m.visible && d < shadowR
      m.rig.update(dt, m.ground || ground, m.shown || cast || m.hero); const L = this.lk, li = m.row * 12 + 7, w = m.hero ? 1 : m.lit; L[li] = Math.round(w*100)+100
      if (cast) { const b = this.cast[m.kind], a = b.a.array as Float32Array, o = b.n++ * 4; a[o] = m.row + .02 + Math.min(1, Math.max(0, m.rig.w.stand)) * .4; a[o + 1] = 0; a[o + 2] = 1; a[o + 3] = 1 }
      if (!m.shown) continue
      const e = d / Math.max(.5, m.scale); m.lod = e < (m.hero ? FUR_Q.dist[0] * 1.3 : FUR_Q.dist[0]) ? 0 : e < FUR_Q.dist[1] ? 1 : 2; const D = Math.max(.7, d), h = .8 * m.scale, px = m.sp.fur * m.scale * FUR_Q.pxm / D
      m.want = m.lod===2?1:Math.max(m.hero || px > 5 ? 3 : 1, Math.min(FUR_Q.shells[m.lod], px / 1.4)); const v = D * FUR_Q.tanH * 2; m.cover = Math.min(1, h * 1.4 / v) * Math.min(1, h * 1.5 / (v * FUR_Q.asp)) * .55; c += m.cover * m.want; t += m.sp.lods[m.lod].tris * m.want; Q.push(m)
    }
    const k = Math.min(1, FUR_Q.cover / Math.max(c, .01), FUR_Q.tri / Math.max(t, 1)); Q.sort(near)
    for (const m of Q) {
      // Cap after budgeting so distant animals never buy extra shells for neighbours.
      // Keep the existing hysteresis. Beyond six body scales only the solid coat remains.
      const e = m.dist / m.scale
      const limit = Math.max(1, 3 + (3.6 - e) * (e < 3.6 ? 5 : .85))
      const x = m.lod===2?1:Math.min(limit,Math.max(m.hero?4:m.sp.fur * m.scale * FUR_Q.pxm / Math.max(.7, m.dist) > 11 ? 2 : 1, m.want * k))
      if (Math.abs(x - m.n) >= .7) m.n = Math.round(x)
      const n = m.n, b = this.fur[m.kind][m.lod], a = b.a.array as Float32Array, pf = 1 + m.rig.w.puff
      // Keep the same LOD budget for neighbours, but skip shells guaranteed to discard.
      if(m.fade<(FUR_Q.a2c?.06:.45))continue
      const look=(b.g.attributes.iTint as THREE.InterleavedBufferAttribute).data
      const first=b.n
      // Retain the two-layer base silhouette at the transition, taper to the far mesh.
      const base = -.16 - .18 * Math.min(1, Math.max(0, (11 - e) / 5))
      for (let i = 0; i < n && b.n * 4 < a.length; i++) { const o = b.n++ * 4; a[o] = m.row + .02 + Math.min(1, Math.max(0, m.rig.w.stand)) * .4; a[o + 1] = n > 3 ? (n - 1 - i) / n : n === 3 ? S3[i] : n === 2 ? S2[i] : base; a[o + 2] = m.fade; a[o + 3] = pf }
      for(let i=first;i<b.n;i++)for(let j=0;j<12;j++)look.array[i*12+j]=this.lk[m.row*12+j]
    }
    for (const kd of ['meerkat', 'kit'] as Kind[]) { for (const b of this.fur[kd]) this.flush(b); this.flush(this.cast[kd]) }
    this.upload()
  }
  private flush(b: Batch) { b.g.instanceCount = b.n; b.mesh.visible = b.n > 0; if (b.n) send(b.a, b.n * 4)
    const look=(b.g.attributes.iTint as THREE.InterleavedBufferAttribute|undefined)?.data
    if(look&&b.n){look.clearUpdateRanges();look.addUpdateRange(0,b.n*12);look.needsUpdate=true}
  }
  /** 只送用到的那幾列骨架 */
  private upload() { if (!this.top) return; const h = (this.r.properties.get(this.bt) as any).__webglTexture; if (!h) { this.bt.needsUpdate = true; return } const gl = this.r.getContext() as WebGL2RenderingContext, st = this.r.state as any; st.bindTexture(gl.TEXTURE_2D, h); st.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); st.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); st.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 63, this.top, gl.RGBA, gl.HALF_FLOAT, this.bones) }
  /** 暖機：所有繪製都開一次，讓頂點與著色器先進顯示晶片 */
  warm() { for (const k of ['meerkat', 'kit'] as Kind[]) for (const b of [...this.fur[k], this.cast[k]]) { b.g.instanceCount = Math.max(1, b.n); b.mesh.visible = true } }
  stats() { return { n: this.all.length, shown: this.order.length, shells: this.order.map((m) => m.n), lod: this.order.map((m) => m.lod) } }
}
const S3 = [.86, .5, -.18], S2 = [.78, -.34], near = (a: Meerkat, b: Meerkat) => a.dist - b.dist
