import { limit } from '../core/limit'
import * as THREE from 'three'
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js'
import { Sky } from './sky'
import { Terrain } from './terrain'
import { Trail } from './trail'
import { Forest } from './forest'
import { Snowfall, Puffs } from './particles'
import { ScentFX } from './scentfx'
import { Spring } from './spring'
import { U, VIEW, hookCasters } from './shared'
import { breathe } from './field'
import { FUR_Q, balanceFur } from '../animal/animal'
import { RigSkeleton } from '../animal/rig'

export type Tier = 'low' | 'mid' | 'high'
export const TIERS = {
  low: { pr: 1, shadow: 1024, half: 22, trail: 512, snow: 1000, near: 13, mid: 52, far: 260, shells: [9, 5, 3], hero: 3.1, aa: false, grass: .6, cover: .6, tri: 110000 },
  mid: { pr: 1.35, shadow: 1536, half: 28, trail: 1024, snow: 1800, near: 17, mid: 60, far: 360, shells: [12, 7, 4], hero: 6, aa: true, grass: .8, cover: 1, tri: 170000 },
  high: { pr: 2, shadow: 2048, half: 34, trail: 2048, snow: 3000, near: 21, mid: 68, far: 430, shells: [14, 7, 3], hero: 7, aa: true, grass: 1, cover: 1.7, tri: 196000 },
}
/** 畫面組裝：天空、雪地、樹林、粒子、氣味 */
export class Stage {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(52, 1, .12, 3600); sky!: Sky; trail!: Trail; terrain!: Terrain; forest!: Forest; snow!: Snowfall; puffs!: Puffs; scent!: ScentFX; spring!: Spring; frustum = new THREE.Frustum(); prScale = 1; private pm = new THREE.Matrix4()
  constructor(public canvas: HTMLCanvasElement, public tier: Tier) {
    const Q = TIERS[tier]; Stage.fur(Q); FUR_Q.a2c = Q.aa
    this.r = new THREE.WebGLRenderer({ canvas, antialias: Q.aa, powerPreference: 'high-performance' }); this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.info.autoReset = false; this.r.debug.checkShaderErrors = !!import.meta.env.DEV   // 正式版不逐支同步檢查，少停等
    hookCasters(this.r, this.scene); this.resize(); addEventListener('resize', () => this.resize())
  }
  private static fur(Q: (typeof TIERS)[Tier]) { FUR_Q.shells = Q.shells; FUR_Q.dist[0] = Q.hero; FUR_Q.cover = Q.cover; FUR_Q.tri = Q.tri }
  async load() {
    const L = new THREE.TextureLoader(), K = new KTX2Loader().setWorkerLimit(2).detectSupport(this.r); const T = async (n: string) => { const t: THREE.Texture = await limit(K.loadAsync(`tex/${n}.ktx2`), 8000).catch(() => L.loadAsync(`tex/${n}.webp`)); t.colorSpace = THREE.SRGBColorSpace;   // 壓縮貼圖在背景執行緒解；解不了的機器退回 webp
      t.wrapS = t.wrapT = n === 'bark' || n === 'birch' ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.anisotropy = 4; return t }
    const Q = TIERS[this.tier], pics = Promise.all(['spruce', 'twigs', 'grass', 'bark', 'birch'].map((n) => T(n))); await breathe(0)   // 圖先去抓，同時一樣一樣搭場景，每搭一樣讓一下
    RigSkeleton.stock(this.r, 20); this.sky = new Sky(this.r, this.scene); this.sky.setShadow(Q.shadow, Q.half); this.trail = new Trail(Q.trail, 44); this.trail.prime(this.r); await breathe(0); this.terrain = new Terrain(this.scene, this.trail); await breathe(0); this.snow = new Snowfall(this.scene, Q.snow); this.puffs = new Puffs(this.scene); this.scent = new ScentFX(this.scene); await breathe(0)
    const five = await pics, [spruce, twigs, grass, bark, birch] = five; for (const t of five) { this.r.initTexture(t); await breathe(0) } K.dispose(); this.spring = new Spring(this.scene, grass, bark, this.puffs); await breathe(0); this.forest = await new Forest(this.scene, this.r).plant({ spruce, twigs, grass, bark, birch }); this.forest.dist = { near: Q.near, mid: Q.mid, far: Q.far, shadow: Q.half + 3 }; this.forest.density = Q.grass
  }
  /** 執行中換畫質（反鋸齒要下次啟動才會變） */
  setTier(t: Tier) { this.tier = t; const Q = TIERS[t]; Stage.fur(Q); this.sky.setShadow(Q.shadow, Q.half); this.snow.setMax(Q.snow); if (this.forest) { this.forest.dist = { near: Q.near, mid: Q.mid, far: Q.far, shadow: Q.half + 3 }; this.forest.density = Q.grass } this.resize() }
  resize() { const w = (VIEW.w = innerWidth), h = (VIEW.h = innerHeight); this.r.setPixelRatio(Math.min(devicePixelRatio || 1, TIERS[this.tier].pr) * this.prScale); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix() }
  /** 先更新視錐（給動物裁切用） */
  prep() { FUR_Q.tanH = Math.tan(this.cam.fov * Math.PI / 360); FUR_Q.asp = this.cam.aspect; FUR_Q.pxm = this.r.domElement.height / (2 * FUR_Q.tanH); this.cam.updateMatrixWorld(); this.frustum.setFromProjectionMatrix(this.pm.multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse)) }
  /** 鏡頭到這個點之間的枝葉也會讓開（被圍的鹿、灰熊） */ look2: THREE.Vector3 | null = null
  private shadowAt = new THREE.Vector3(Infinity, 0, 0)
  private shadowSun = new THREE.Vector3()
  private shadowAge = 0
  render(dt: number, focus: THREE.Vector3) {
    this.tick(dt, focus)
    // 跑動、換景、日照改變時保持逐格更新，停下時仍追蹤呼吸與步態。
    const sm = this.r.shadowMap
    this.shadowAge += dt
    const refresh = !dt || this.shadowAge >= .032 || !focus.equals(this.shadowAt) || !this.shadowSun.equals(U.uSunDir.value)
    if (refresh) { this.shadowAge = 0; this.shadowAt.copy(focus); this.shadowSun.copy(U.uSunDir.value) }
    sm.autoUpdate = refresh
    try { this.r.render(this.scene, this.cam) } finally { sm.autoUpdate = true }
  }
  /** 載入時的第一張最貴（送頂點和貼圖、問著色器的接口）：一樣一樣畫，畫一下讓一下，慢手機才不會一口氣停 0.1 秒 */
  async thaw(focus: THREE.Vector3) {
    this.tick(0, focus); await breathe(0); const q = this.scene.children.filter((o) => o.visible && !(o as THREE.Light).isLight); for (const o of q) o.visible = false; const sm = this.r.shadowMap
    try { this.r.render(this.scene, this.cam); sm.autoUpdate = false; await breathe(12); for (const o of q) { o.visible = true; this.r.render(this.scene, this.cam); o.visible = false; await breathe(12) } } finally { sm.autoUpdate = true; for (const o of q) o.visible = true }
  }
  /** 影子用的材質 compileAsync 不管，等到第一次畫影子才編，主執行緒得停下來等。換上去、對著一張小畫布先送到背後編 */
  shade() {
    const S = this.scene, rt = new THREE.WebGLRenderTarget(4, 4), q: Promise<unknown>[] = [], old = this.r.getRenderTarget(), back = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide } as const
    S.traverse((o) => {
      const a = o as THREE.Mesh, m = a.material as THREE.MeshStandardMaterial; if (!a.isMesh || !a.castShadow || Array.isArray(m)) return; const d = (a.customDepthMaterial || new THREE.MeshDepthMaterial()) as THREE.MeshDepthMaterial
      d.side = m.shadowSide ?? back[m.side as 0 | 1 | 2]; d.map = m.map ?? null; d.alphaMap = m.alphaMap ?? null; d.alphaTest = m.alphaToCoverage ? .5 : m.alphaTest; a.material = d; this.r.setRenderTarget(rt); q.push(this.r.compileAsync(a, this.cam, S)); a.material = m
    }); this.r.setRenderTarget(old); rt.dispose(); return Promise.all(q)
  }
  valley = false
  valleyTracks = false
  private tick(dt: number, focus: THREE.Vector3) {
    balanceFur(); U.uTime.value += dt; if (!this.valley) this.spring.update(dt); U.uFocus.value.copy(focus); U.uFocus2.value.copy(this.look2 || focus); this.r.info.reset(); this.sky.update(dt, focus); if (!this.valley || this.valleyTracks) this.trail.update(this.r, focus.x, focus.z, U.uFog.value.z); if (!this.valley) this.forest.update(dt, this.cam, this.frustum); this.snow.update(dt); this.puffs.update(dt); this.scent.update(dt, this.cam.position)
  }
}
