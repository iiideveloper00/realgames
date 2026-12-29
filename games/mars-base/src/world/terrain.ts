// 地形：四元樹分塊 LOD（離鏡頭近細、遠粗），高度資料與物理共用同一份。
import { Scene } from '@babylonjs/core/scene'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Buffer, VertexBuffer } from '@babylonjs/core/Buffers/buffer'
import type { DataBuffer } from '@babylonjs/core/Buffers/dataBuffer'
import type { Engine } from '@babylonjs/core/Engines/engine'
import type { Plane } from '@babylonjs/core/Maths/math.plane'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Camera } from '@babylonjs/core/Cameras/camera'
import { G, mat, tex, TerrainPlugin, MarsMat } from './materials'
import { PAD, PIT } from './route'
import type { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { bin, breathe, get } from '../pre'
import type { Cave } from './cave'

/** 一塊磚 32×32 格＋裙襬；每個頂點 20 位元組（位置 3 個浮點＋法線 3 個短整數） */
const Q = 32, NV = (Q + 1) * (Q + 5), SB = 20, SLOTS = 240
interface Tile { i: number; x: number; z: number; s: number; lo: number; hi: number; d: number }
interface Node { x: number; z: number; s: number; kids?: Node[]; t?: Tile }
export interface TMeta { n: number; size: number; lo: number; hi: number; fn: number; fsize: number; flo: number; fhi: number; rocks: number; scarp: [number, number]; probe: [number, number] }
/** 一整片地：高度、遠山、說明、全域貼圖 */
interface Land { h: Float32Array; far: Float32Array; meta: TMeta; nrm: Texture; spl: Texture; pitY: number }
/** 大峽谷的說明檔 */
export interface CMeta extends TMeta { camp: [number, number]; relic: [number, number]; start: [number, number]; gate: [number, number]; route: [number, number][] }
/** 0–65535 還原成公尺 */
const conv = (buf: ArrayBuffer, lo: number, hi: number) => { const u = new Uint16Array(buf), f = new Float32Array(u.length), k = (hi - lo) / 65535; for (let i = 0; i < u.length; i++) f[i] = lo + u[i] * k; return f }
/** 高度圖存成二維差分、高低位元組分開放（一樣的內容，安裝檔裡小四成）：先沿著 x 加回去，再沿著 z 加回去 */
async function undelta(buf: ArrayBuffer, n: number, lo: number, hi: number) {
  const N = n * n, u = new Uint8Array(buf), q = new Uint16Array(N), h = new Float32Array(N), k = (hi - lo) / 65535
  for (let j = 0; j < n; j++) { let c = 0; for (let i = 0; i < n; i++) { const p = j * n + i; c = (c + u[p] + u[N + p] * 256) & 65535; q[p] = j ? (q[p - n] + c) & 65535 : c; h[p] = lo + q[p] * k } if (j % 256 === 255) await breathe() }
  return h
}
export class Terrain {
  h!: Float32Array; far!: Float32Array; meta!: TMeta; mat!: MarsMat
  strataNormal!: Texture
  flightMaps!: Record<'tReg'|'tRegN'|'tRock'|'tRockN'|'tIceT', Texture>
  private root: Node = { x: -4096, z: -4096, s: 8192 }; private idx!: Uint16Array; private budget = 0; nodes = 0
  constructor(private scene: Scene) {}
  async load() {
    // 先讓小 mip 和物理引擎一起下載。材質到第一格繪圖才會讀取大氣資料。
    const s = this.scene, T = (f: string, l = false) => tex(s, f, 1, l), nr = T('terrain_n.webp', true), sp = T('terrain_s.webp', true)
    for (const t of [nr, sp]) { t.wrapU = t.wrapV = 0 }
    this.flightMaps = { tReg: T('regolith.webp'), tRegN: T('regolith_n.webp', true), tRock: T('rock.webp'), tRockN: T('rock_n.webp', true), tIceT: T('ice.webp') }
    this.mat = mat(s, 'terrain', { rough: .95, dust: 0, cut: false }); this.plug = new TerrainPlugin(this.mat, { tNrm: nr, tSpl: sp, ...this.flightMaps, tBed: T('bedrock.webp'), tBedN: this.strataNormal = T('bedrock_n.webp', true), tSand: T('sand.webp'), tSandN: T('sand_n.webp', true) })
    this.mat.specularIntensity = .55;
    // 索引：主面＋四邊裙襬
    const I: number[] = [], w = Q + 1
    for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { const p = j * w + i; I.push(p, p + 1, p + w + 1, p, p + w + 1, p + w) }
    let k = w * w
    const skirt = (get: (i: number) => number, flip: boolean) => { for (let i = 0; i < Q; i++) { const p = get(i), q = get(i + 1), r = k + i, s = k + i + 1; flip ? I.push(p, r, q, q, r, s) : I.push(p, q, r, q, s, r) } k += w }
    skirt(i => i, true); skirt(i => Q * w + i, false); skirt(i => i * w, false); skirt(i => i * w + Q, true)   // 要從外面看得到，才補得住粗細磚之間的縫
    this.idx = new Uint16Array(I)
    const [m, base, b] = await Promise.all([get('./data/terrain.json').then(r=>r.json()),
      bin('./data/height1.bin'),bin('./data/far.bin',132098)])
    this.meta=m
    this.far=conv(b,m.flo,m.fhi)
    if(import.meta.env.PROD){
      const worker=new Worker(new URL('./height.worker.ts',import.meta.url),{type:'module'})
      try{
        await new Promise<void>((resolve,reject)=>{
          worker.onerror=reject
          worker.onmessage=({data})=>{
            if(data.error)return reject(Error(data.error))
            this.h=data.h;this.indices=data.big;resolve()
          }
          worker.postMessage({base,lo:m.lo,hi:m.hi,indices:this.idx,slots:SLOTS},[base])
          // 細部下載期間先解低解析網格、基地高度和地磚索引。碰撞只建立一次。
          bin('./data/height1.part?zigzag=1').then(detail=>worker.postMessage({detail},[detail])).catch(reject)
        })
      }finally{worker.terminate()}
    }else this.h=await undelta(base,m.n,m.lo,m.hi)
    this.carve()
    this.pool(); this.lands[0] = { h: this.h, far: this.far, meta: m, nrm: nr, spl: sp, pitY: this.pitY }
  }
  pitY = 0; cave: Cave | null = null; private plug!: TerrainPlugin; private lands: (Land | null)[] = [null, null]; /** 0 基地、1 大峽谷 */ land = 0; canyon!: CMeta
  /** 先把大峽谷抓下來解開（不影響現在這片地） */
  async load2() {
    if (this.lands[1]) return; const [m, a, b] = await Promise.all([get('./data/canyon.json').then(r => r.json()) as Promise<CMeta>, bin('./data/height2.bin', 2101250), bin('./data/far2.bin', 132098)]); await breathe()
    const h = await undelta(a, m.n, m.lo, m.hi), far = conv(b, m.flo, m.fhi)
    const nrm = tex(this.scene, 'canyon_n.webp', 1, true), spl = tex(this.scene, 'canyon_s.webp', 1, true); for (const t of [nrm, spl]) { t.wrapU = t.wrapV = 0 } this.canyon = m; this.lands[1] = { h, far, meta: m, nrm, spl, pitY: -1e9 }
  }
  get ready2() { const l = this.lands[1]; return !!l && l.nrm.isReady() && l.spl.isReady() }
  /** 貼圖沒下載成功：整片丟掉，下次重抓 */
  drop2() { const l = this.lands[1]; if (!l || this.land === 1) return; l.nrm.dispose(); l.spl.dispose(); this.lands[1] = null }
  /** 暫時用另一片地的高度算東西 */
  peek<R>(k: number, f: () => R): R { const o = this.set(k), r = f(); this.set(o); return r }
  private set(k: number) { const o = this.land, L = this.lands[k]!; this.h = L.h; this.far = L.far; this.meta = L.meta; this.pitY = L.pitY; this.land = k; return o }
  /** 換到另一片地：舊的磚全部收掉，下一格重鋪 */
  use(k: number) { if (k === this.land) return; this.set(k); const L = this.lands[k]!, r = this.root; this.plug.swap({ tNrm: L.nrm, tSpl: L.spl }); if (r.kids) this.drop(r); if (r.t) { this.freeS.push(r.t.i); r.t = undefined; this.nodes-- } this.shown.length = 0; this.owe = this.switching = true }
  /** 挖出天窗坑（裡面會被著色器挖空，看到的是豎井網格），並把降落場整平 */
  private carve() {
    const n = this.meta.n, h = this.h; this.pitY = this.smp(h, n, PIT[0] + 512, PIT[1] + 512); const padY = this.smp(h, n, PAD[0] + 512, PAD[1] + 512)
    for (let j = -16; j <= 16; j++) for (let i = -16; i <= 16; i++) { const r = Math.hypot(i, j), a = (PIT[1] + 512 + j) * n + PIT[0] + 512 + i, b = (PAD[1] + 512 + j) * n + PAD[0] + 512 + i; if (r < 15) { const k = Math.min(1, Math.max(0, (15 - r) / 4)); h[a] += (this.pitY - h[a]) * k } if (r < 9.2) h[a] = this.pitY - 18; else if (r < 10.4) h[a] = this.pitY - .5; if (r < 12) { const k = Math.min(1, (12 - r) / 4); h[b] += (padY - h[b]) * k } }
  }
  /** 在洞裡時整片地形不畫 */
  hide(on: boolean) { this.off = on; this.owe = true }
  private smp(a: Float32Array, n: number, u: number, v: number) {
    u = Math.max(0, Math.min(n - 1.0001, u)); v = Math.max(0, Math.min(n - 1.0001, v)); const i = u | 0, j = v | 0, x = u - i, y = v - j, p = j * n + i, A = a[p], B = a[p + 1], C = a[p + n], D = a[p + n + 1]
    return x > y ? A + (B - A) * x + (D - B) * y : A + (D - C) * x + (C - A) * y    // 與三角形切法一致
  }
  height(x: number, z: number) {
    if (this.cave) return this.cave.height(x, z)
    return this.surface(x, z)
  }
  /** 角色最低不能低於這裡（洞裡的裂口邊緣公式和網格有落差，放寬一點） */
  safe(x: number, z: number) { return this.cave ? this.cave.height(x, z) - 6 : this.surface(x, z) }
  surface(x: number, z: number) {
    const m = this.meta
    return Math.abs(x) <= 512 && Math.abs(z) <= 512 ? this.smp(this.h, m.n, x + 512, z + 512) : this.smp(this.far, m.fn, (x / m.fsize + .5) * (m.fn - 1), (z / m.fsize + .5) * (m.fn - 1))
  }
  normal(x: number, z: number, out = new Vector3(), e = .6) { return out.set(this.height(x - e, z) - this.height(x + e, z), 2 * e, this.height(x, z - e) - this.height(x, z + e)).normalize() }
  /** 所有地形磚住在同一個大緩衝區裡，一塊一格；索引也先替每一格排好，畫的時候綁定一次，逐塊只要說從哪裡開始 */
  private vb!: DataBuffer; private freeS: number[] = []; private f32 = new Float32Array(NV * SB / 4); private i16 = new Int16Array(this.f32.buffer); private u8 = new Uint8Array(this.f32.buffer)
  /** plain：燈照不到的磚；lit：至少有一盞燈照到的磚 */
  meshes: Mesh[] = []; private near: Tile[] = []; private runs: [Tile[], number][] = [[[], 0], [[], 0]]; tris = 0; private off = false
  private indices?:Uint32Array
  private pool() {
    const e = this.scene.getEngine() as Engine; this.vb = e.createDynamicVertexBuffer(SLOTS * NV * SB); for (let i = SLOTS - 1; i >= 0; i--) this.freeS.push(i)
    const b = new Buffer(e, this.vb, true, SB, false, false, true), P = new VertexBuffer(e, b, 'position', { updatable: true, stride: SB, offset: 0, size: 3, type: VertexBuffer.FLOAT, useBytes: true }), N = new VertexBuffer(e, b, 'normal', { updatable: true, stride: SB, offset: 12, size: 3, type: VertexBuffer.SHORT, normalized: true, useBytes: true })
    const nI = this.idx.length, big = this.indices ?? new Uint32Array(SLOTS * nI); if (!this.indices) for (let s = 0, o = 0; s < SLOTS; s++) for (let i = 0, b = s * NV; i < nI; i++) big[o++] = this.idx[i] + b
    this.indices=undefined
    const gl = (e as any)._gl as WebGL2RenderingContext, md = gl.getExtension('WEBGL_multi_draw') as any   // 有這個功能就一次把整排磚送出去；沒有就一塊一塊畫
    let first: Mesh | null = null; this.meshes = ['ground', 'groundL'].map((nm, k) => {
      const m = new Mesh(nm, this.scene); if (first) first.geometry!.applyToMesh(m); else { m.setVerticesBuffer(P, false); m.setVerticesBuffer(N, false); m.setIndices(big, SLOTS * NV); first = m } m.material = this.mat; m.receiveShadows = true; m.isPickable = false; m.alwaysSelectAsActiveMesh = true; m.doNotSyncBoundingInfo = true; m.freezeWorldMatrix(); m.isVisible = false; if (!k) (m as any).noLamp = true
      const run = this.runs[k], cn = new Int32Array(SLOTS).fill(nI), of = new Int32Array(SLOTS)
      ;(m as any)._draw = () => { const L = run[0], n = run[1]; if (md && n > 1) { for (let i = 0; i < n; i++) of[i] = L[i].i * nI * 4; e.applyStates(); (e as any)._reportDrawCall(); md.multiDrawElementsWEBGL(gl.TRIANGLES, cn, 0, gl.UNSIGNED_INT, of, 0, n) } else for (let i = 0; i < n; i++) e.drawElementsType(0, L[i].i * nI, nI, 0); return m }; return m
    })
  }
  // 同一塊磚共用相鄰採樣。保留外圈一格做中央差分，裙邊也用相同的法線。
  private samples = new Float64Array((Q+3)**2)
  private build(n: Node) {
    const i = this.freeS.pop(); if (i === undefined) return false; const w = Q + 1, st = n.s / Q, F = this.f32, I = this.i16, v = BV, sz = SB / 4; let k = 0, lo = 1e9, hi = -1e9
    const h = this.samples, row = Q+3
    for (let z=-1; z<=w; z++) for (let x=-1; x<=w; x++)
      h[(z+1)*row+x+1] = this.surface(n.x+x*st,n.z+z*st)
    const put = (i: number, j: number, dy: number) => { const at=(j+1)*row+i+1, x = n.x + i * st, z = n.z + j * st, y = h[at] - dy, o = k * sz, q = k * SB / 2 + 6; F[o] = x; F[o + 1] = y; F[o + 2] = z; if (y < lo) lo = y; if (y > hi) hi = y; v.set(h[at-1]-h[at+1],2*st,h[at-row]-h[at+row]).normalize(); I[q] = v.x * 32767; I[q + 1] = v.y * 32767; I[q + 2] = v.z * 32767; k++ }
    for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) put(i, j, 0)
    const d = st * 2.4 + .3; for (let i = 0; i < w; i++) put(i, 0, d); for (let i = 0; i < w; i++) put(i, Q, d); for (let i = 0; i < w; i++) put(0, i, d); for (let i = 0; i < w; i++) put(Q, i, d)
    ;(this.scene.getEngine() as Engine).updateDynamicVertexBuffer(this.vb, this.u8, i * NV * SB, NV * SB); n.t = { i, x: n.x, z: n.z, s: n.s, lo, hi, d: 0 }; this.nodes++; return true
  }
  private lp = new Vector3(1e9, 0, 0); private lq = -1; private owe = false; private switching = false
  /** 下一格一定重挑（傳送、離開洞穴、換篇章之後） */
  stale() { this.owe = true }
  /** 眼前的地面都鋪好了 */
  get calm() { return !this.owe }
  /** 地面的貼圖都到了沒 */
  get dressed() { return this.plug.isReadyForSubMesh() }
  update(cam: Camera, quality: number) {
    if (this.cave) return
    const c = cam.globalPosition; if (!this.owe && quality === this.lq && Math.abs(c.x - this.lp.x) + Math.abs(c.y - this.lp.y) + Math.abs(c.z - this.lp.z) < .5) return
    this.lp.copyFrom(c); this.lq = quality; this.K = [.75, .82, 1.02][quality]; this.budget = this.switching ? 16 : this.nodes ? 4 : 400; this.owe = false; this.shown.length = 0; this.visit(this.root)
    // 換地分格上傳，子磚未齊前仍畫父磚。首次開機沿用載入畫面的大額度。
    if (!this.owe) this.switching = false
    for (const t of this.shown) { const x = Math.max(t.x - c.x, c.x - t.x - t.s, 0), z = Math.max(t.z - c.z, c.z - t.z - t.s, 0); t.d = x * x + z * z } this.shown.sort(byD)
  }
  private K = 1; private shown: Tile[] = []
  private visit(n: Node) {
    const c = this.lp, K = this.K, dx = Math.max(n.x - c.x, c.x - n.x - n.s, 0), dz = Math.max(n.z - c.z, c.z - n.z - n.s, 0), y = this.height(Math.max(n.x, Math.min(n.x + n.s, c.x)), Math.max(n.z, Math.min(n.z + n.s, c.z))), h = Math.max(0, c.y - y) * .6, d = Math.sqrt(dx * dx + dz * dz + h * h)
    const inner = n.x < 512 && n.x + n.s > -512 && n.z < 512 && n.z + n.s > -512, min = inner ? 32 : 512
    if (!n.t) this.build(n)
    if (n.s > min && d < n.s * K) {
      if (!n.kids) { const h = n.s / 2; n.kids = [0, 1, 2, 3].map(i => ({ x: n.x + (i & 1) * h, z: n.z + (i >> 1) * h, s: h })) }
      let ok = true
      for (const q of n.kids) if (!q.t && !(this.budget-- > 0 && this.build(q))) { ok = false; this.owe = true }
      if (ok) { for (const q of n.kids) this.visit(q); return }
    } else if (n.kids && d > n.s * K * (this.nodes > SLOTS - 50 ? 1.12 : 2.2)) this.drop(n)   // 平常多留一圈免得來回重建；磚太多就早點回收
    if (n.t) this.shown.push(n.t)
  }
  private drop(n: Node) { for (const k of n.kids!) { if (k.kids) this.drop(k); if (k.t) { this.freeS.push(k.t.i); k.t = undefined; this.nodes-- } } n.kids = undefined }
  /** 每次要畫之前：挑出畫面裡看得到的磚，分成有燈、沒燈兩批 */
  cull(F: Plane[]) {
    const [A, B] = this.runs; A[1] = B[1] = 0; if (!this.off) for (const t of this.shown) {
      let out = false; for (let k = 0; k < 6 && !out; k++) { const p = F[k], n = p.normal; out = n.x * (n.x > 0 ? t.x + t.s : t.x) + n.y * (n.y > 0 ? t.hi : t.lo) + n.z * (n.z > 0 ? t.z + t.s : t.z) + p.d < 0 } if (out) continue
      const R = this.lit(t) ? B : A; R[0][R[1]++] = t
    }
    const [a, b] = this.meshes, va = A[1] > 0, vb = B[1] > 0; if (a.isVisible !== va) a.isVisible = va; if (b.isVisible !== vb) b.isVisible = vb; this.tris = (A[1] + B[1]) * this.idx.length / 3
  }
  private lit(t: Tile) { const { lp } = G; for (let i = 0; i < G.ln; i++) { const q = i * 4, r = lp[q + 3], x = Math.max(t.x - lp[q], 0, lp[q] - t.x - t.s), z = Math.max(t.z - lp[q + 2], 0, lp[q + 2] - t.z - t.s), y = Math.max(t.lo - lp[q + 1], 0, lp[q + 1] - t.hi); if (x * x + y * y + z * z < r * r) return true } return false }
}
const byD = (a: Tile, b: Tile) => a.d - b.d, BV = new Vector3()
