// 引擎、場景、物理、鏡頭後製與畫質。遊戲規則在 game.ts。
import { pref, setPref } from '../pref'
import { slim } from '../world/slim'
import { outside } from '../world/group'
import { Engine } from '@babylonjs/core/Engines/engine'
import { Scene } from '@babylonjs/core/scene'
import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color4 } from '@babylonjs/core/Maths/math.color'
import { HavokPlugin } from '@babylonjs/core/Physics/v2/Plugins/havokPlugin'
import type { PhysicsEngine } from '@babylonjs/core/Physics/v2/physicsEngine'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeHeightField, PhysicsShapeMesh } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { PhysicsRaycastResult } from '@babylonjs/core/Physics/physicsRaycastResult'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { SubMesh } from '@babylonjs/core/Meshes/subMesh'
import type { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh'
import { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator'
import { DefaultRenderingPipeline } from '@babylonjs/core/PostProcesses/RenderPipeline/Pipelines/defaultRenderingPipeline'
import { ImageProcessingConfiguration } from '@babylonjs/core/Materials/imageProcessingConfiguration'
import { SceneInstrumentation } from '@babylonjs/core/Instrumentation/sceneInstrumentation'
import '@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent'
import '@babylonjs/core/Physics/joinedPhysicsEngineComponent'
import '@babylonjs/core/Physics/v2/physicsEngineComponent'
import '@babylonjs/core/Engines/Extensions/engine.dynamicBuffer'
import '@babylonjs/core/Rendering/depthRendererSceneComponent'
import { bin } from '../pre'
import HavokPhysics from '@babylonjs/havok'
import wasmUrl from '@babylonjs/havok/lib/esm/HavokPhysics.wasm?url'
import { makeMats } from '../mats'
import { Atmosphere } from '../world/atmo'
import { StarSky } from '../world/stars'
import { G, settle, thaw, updateLamps } from '../world/materials'
import { Terrain } from '../world/terrain'
import { Rocks } from '../world/rocks'
import { Dust, Tracks } from '../world/fx'
import { DustFront } from '../world/front'
import { SITES } from '../base/props'
import { PAD, PIT } from '../world/route'
import { QS, Q, guess } from './quality'
import { setTone } from '../world/tone'
import { useKtx, texBytes } from '../world/ktx'

/** 先畫近的東西，再畫石頭、地面，天空最後：後面被擋住的部分顯示晶片就不用算 */
const ord = (m: any) => m.ord ??= m.name === 'sky' ? 9 : m.name === 'groundL' ? 6 : m.name.startsWith('ground') ? 7 : /^(rock|pit)/.test(m.name) ? 5 : /^astro/.test(m.name) ? 0 : 1
const byOrd = (a: SubMesh, b: SubMesh) => { const p = a.getMesh(), q = b.getMesh(); return (p as any).marsOrder - (q as any).marsOrder || p.uniqueId - q.uniqueId }
const SR = new Vector3(), SU = new Vector3(), gap = (x: number, z: number, p: Vector3) => { const a = Math.max(x - p.x, 0, p.x - x - 128), b = Math.max(z - p.z, 0, p.z - z - 128); return Math.sqrt(a * a + b * b) }
/** 又小又貼地的東西不投影，省下繪製次數 */
const SMALL = new Set(['soil', 'door', 'leaves', 'stems', 'needle', 'valve', 'cable', 'dial', 'scr'])
// Babylon 的新增通知在下一輪事件才到。讀取本格新增的尾段，避免少畫第一格。
export class EnabledMeshes {
  private active=new Set<AbstractMesh>()
  private listeners=new Map<AbstractMesh,(enabled:boolean)=>void>()
  private end=0
  constructor(private scene:Scene){
    scene.onMeshRemovedObservable.add(m=>{
      const listen=this.listeners.get(m)
      if(listen){
        m.onEffectiveEnabledStateChangedObservable.removeCallback(listen)
        this.listeners.delete(m); this.active.delete(m)
      }
      this.end=0 // scene.meshes 移除後會向前遞補
    })
  }
  current(){
    const all=this.scene.meshes
    while(this.end<all.length){
      const m=all[this.end++]
      if(this.listeners.has(m))continue
      const listen=(enabled:boolean)=>{if(enabled)this.active.add(m);else this.active.delete(m)}
      m.onEffectiveEnabledStateChangedObservable.add(listen)
      this.listeners.set(m,listen); listen(m.isEnabled())
    }
    return this.active
  }
}
export class World {
  private enabled:EnabledMeshes
  engine: Engine; scene: Scene; cam: FreeCamera; atmo!: Atmosphere; stars!: StarSky; terrain!: Terrain; rocks!: Rocks; dust!: Dust; tracks!: Tracks; front!: DustFront; pe!: PhysicsEngine; sg!: ShadowGenerator; pipe: DefaultRenderingPipeline | null = null; q: Q; qi: number; scale = 1; inst: SceneInstrumentation; casters = new Set<AbstractMesh>(); private ray = new PhysicsRaycastResult(); private sf = new Vector3(1e9, 0, 0); shadowTex = 0
  constructor(public canvas: HTMLCanvasElement) {
    this.qi = Number(pref('q') ?? guess()); if (!(this.qi in QS)) this.qi = 1; this.q = QS[this.qi]
    this.engine = new Engine(canvas, true, { powerPreference: 'high-performance', stencil: false, antialias: true, alpha: false, preserveDrawingBuffer: false, audioEngine: false, doNotHandleContextLost: true }, false)
    const ft = (this.engine as unknown as { _features: { forceBitmapOverHTMLImageElement: boolean } })._features; ft.forceBitmapOverHTMLImageElement = typeof createImageBitmap === 'function'   // 圖片在背景執行緒解碼，載入時主執行緒不會卡住
    useKtx(this.engine)
    Scene.MaxDeltaTime = 50   // 跟遊戲自己的上限一致：卡一大格之後不要連補好幾步物理
    const s = this.scene = new Scene(this.engine, { useGeometryUniqueIdsMap: true, useMaterialMeshMap: true, useClonedMeshMap: true }); s.clearColor = new Color4(.3, .18, .1, 1); s.skipPointerMovePicking = s.skipPointerDownPicking = s.skipPointerUpPicking = true; s.autoClear = true; s.dispatchAllSubMeshesOfActiveMeshes = true; s.animationsEnabled = false; s.particlesEnabled = false; s.detachControl(); s.getActiveMeshCandidates = () => this.pick() as any; s.setRenderingOrder(0, byOrd)
    this.enabled=new EnabledMeshes(s)
    s.onMeshRemovedObservable.add(m => this.casters.delete(m))
    this.cam = new FreeCamera('cam', new Vector3(0, 6, -20), s); this.cam.minZ = .12; this.cam.maxZ = 9000; this.cam.fov = .82; this.cam.inputs.clear(); this.cam.rotationQuaternion = null as any
    this.inst = new SceneInstrumentation(s); addEventListener('resize', () => this.engine.resize())
  }
  async load(prog: (k: number, t?: string) => Promise<void>) {
    const s = this.scene, sh = Promise.all([import('@babylonjs/core/Shaders/pbr.fragment'), import('@babylonjs/core/Shaders/pbr.vertex')]); await prog(.05, '啟動物理引擎')
    const physics=bin(wasmUrl).then(wasmBinary=>HavokPhysics({wasmBinary,locateFile:()=>wasmUrl} as any))
    physics.catch(()=>{})
    this.terrain=new Terrain(s)
    const land=this.terrain.load()
    land.catch(()=>{})
    await prog(.12)
    const hk = await physics; s.enablePhysics(new Vector3(0, -3.71, 0), new HavokPlugin(true, hk)); this.pe = s.getPhysicsEngine() as unknown as PhysicsEngine; this.pe.setSubTimeStep(1000 / 60)
    await prog(.2, '點亮火星的天空'); this.atmo = new Atmosphere(s); G.atmo = this.atmo; this.stars = new StarSky(s); this.atmo.mat.setMatrix('uStar', this.stars.inv); this.atmo.mat.setVector3('uBand', StarSky.band); await prog(.24); await sh; slim('pbrPixelShader'); slim('pbrVertexShader'); makeMats(s)
    await prog(.3, '鋪開岩原與隕石坑'); await land
    await prog(.5, '散落幾千顆岩石'); this.rocks = new Rocks(s, this.terrain); await this.rocks.load(this.terrain.meta.rocks, () => prog(.55))
    this.rocks.clearForever(PIT[0], PIT[1], 14.5); this.rocks.clearForever(PAD[0], PAD[1], 10.5); for (const [x, z] of [[-16.5, -7], [-15, -12], [-13.5, -17]]) this.rocks.clearForever(x, z, 4.2); for (const d of SITES) this.rocks.clearForever(d.x, d.z, 3.4); G.pitY = this.terrain.pitY
    this.dust = new Dust(s, this.terrain); this.tracks = new Tracks(s, this.terrain); this.front = new DustFront(s)
    await prog(.6, '讓地面撐得住你'); this.ground()
    await prog(.63); const ip = s.imageProcessingConfiguration; ip.toneMappingEnabled = true; ip.toneMappingType = ImageProcessingConfiguration.TONEMAPPING_ACES; ip.contrast = 1.12; ip.exposure = 1.2; ip.vignetteEnabled = true; ip.vignetteWeight = 1.1; ip.vignetteColor = new Color4(.05, .02, .01, 0)
    this.apply()
    for (const m of this.rocks.casters) this.casters.add(m)
  }
  /** 每片地各自的碰撞：不在場的那片把遮罩關掉 */
  private bodies: PhysicsBody[][] = [[], []]; land = 0; private solids = [new Uint8Array(65), new Uint8Array(65)]
  /** 先把大峽谷準備好；physics：連碰撞地面也做好（會佔一小段主執行緒，選在黑幕或過場裡） */
  async load2(physics = false) { await this.terrain.load2(); await this.rocks.load2(); if (physics && !this.bodies[1].length) this.terrain.peek(1, () => this.ground()) }
  /** 換到另一片地 */
  use(k: number) {
    if (k === this.land) return; this.terrain.use(k); this.rocks.use(k); if (!this.bodies[k].length) this.ground(); this.land = k; this.atmo.canyon = !!k; this.solid = this.solids[k]; for (let i = 0; i < 2; i++) for (const b of this.bodies[i]) b.shape!.filterMembershipMask = i === k ? 9 : 0; if (this.rb) this.rb.shape!.filterMembershipMask = k ? 0 : 9
    this.snX = 1e9; G.pitY = this.terrain.pitY; this.dust.clear(); this.tracks.clear(); this.sf0.set(1e9, 0, 0); thaw(4)
  }
  private ground() {
    const T = this.terrain, N = T.meta.n, d = new Float32Array(N * N); for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) d[(N - 1 - z) * N + x] = T.h[z * N + x]
    const sh = new PhysicsShapeHeightField(1024, 1024, N, N, d, this.scene); sh.material = { friction: .9, restitution: .02 }; sh.filterMembershipMask = T.land === this.land ? 9 : 0; const n = new TransformNode('ground', this.scene), b = new PhysicsBody(n, PhysicsMotionType.STATIC, false, this.scene); b.shape = sh; this.bodies[T.land].push(b)
    if (!T.land) this.rockBody()
  }
  private rb: PhysicsBody | null = null; private rn = -1
  /** 外圍的大石頭走到附近才做碰撞，一格一格來；人已經在裡面（傳送、讀檔）就馬上做好 */
  private solid = this.solids[0]
  private snT = 0; private snX = 1e9; private snZ = 0
  solidNear(a: Vector3, b: Vector3) {
    const jump = Math.abs(a.x - this.snX) + Math.abs(a.z - this.snZ) > 8; if (!jump && ++this.snT % 12) return; this.snX = a.x; this.snZ = a.z   // 十二格看一次就夠；人被傳送時馬上看
    let one = false; for (let c = this.land ? 0 : 1; c < 65; c++) { if (this.solid[c]) continue; if (!c) { if (Math.min(Math.hypot(a.x, a.z), Math.hypot(b.x, b.z)) > 130) continue; this.solid[0] = 1; const o = this.solidRocks(0); if (o) this.bodies[1].push(o); continue } const x = ((c - 1) & 7) * 128 - 512, z = ((c - 1) >> 3) * 128 - 512, d = Math.min(gap(x, z, a), gap(x, z, b)); if (d > 70 || (one && d > 14)) continue; this.solid[c] = 1; const o = this.solidRocks(c); if (o) this.bodies[this.land].push(o); one = true }
  }
  private solidRocks(cell: number) { const c = this.rocks.collider(cell); if (!c) return null; const rs = new PhysicsShapeMesh(c, this.scene); rs.material = { friction: .8, restitution: .03 }; rs.filterMembershipMask = 9; const n2 = new TransformNode('rocksB', this.scene), rb = new PhysicsBody(n2, PhysicsMotionType.STATIC, false, this.scene); rb.shape = rs; c.dispose(); return rb }
  /** 大石頭的碰撞；只有真的少了石頭才重建 */
  rockBody() {
    if (this.land) return; const n = this.rocks.goneKey(); if (n === this.rn) return; this.rn = n; if (this.rb) { this.rb.shape?.dispose(); this.rb.transformNode.dispose(); this.rb.dispose() } this.rb = this.solidRocks(0)
  }
  /** 套用畫質（解析度、陰影、後製）。自動換檔沿用陰影過濾方式，調整貼圖大小 */
  apply(auto = false) {
    const q = this.q = QS[this.qi]; thaw(this.sg && (auto || !q.post === !this.sgPost) ? 3 : 40)   // 標準與省電之間只換陰影圖的大小，材質不必整批重查（重查會在玩的時候頓一下）
    this.engine.setHardwareScalingLevel(1 / (Math.min(devicePixelRatio || 1, q.dpr) * this.scale)); G.detail = q.detail; this.engine.resize()
    if (this.sg && auto && this.shadowTex === q.shadow) this.sn = 0; else if (this.sg && this.shadowTex !== q.shadow && (auto || !q.post === !this.sgPost)) { this.sg.mapSize = this.shadowTex = q.shadow; this.sg.getShadowMap()!.refreshRate = 0; this.sn = 0 } else if (!this.sg || this.shadowTex !== q.shadow) { const old = this.sg?.getShadowMap()?.renderList ?? []; this.sg?.dispose(); this.sgPost = q.post; const L = this.atmo.light; L.autoUpdateExtends = false; L.autoCalcShadowZBounds = false; const g = this.sg = new ShadowGenerator(q.shadow, L); g.usePercentageCloserFiltering = true; g.filteringQuality = q.post ? ShadowGenerator.QUALITY_HIGH : ShadowGenerator.QUALITY_LOW; g.bias = .0022; g.normalBias = .02; g.darkness = 0; this.shadowTex = q.shadow; g.getShadowMap()!.renderList = old; g.getShadowMap()!.refreshRate = 0; this.sn = 0 }
    // 標準、省電：材質直接輸出到螢幕（畫布自己有多重取樣），沒有任何整張畫面的搬動；精緻才開泛光
    if (q.post && !this.pipe) { const p = this.pipe = new DefaultRenderingPipeline('pipe', true, this.scene, [this.cam]); p.samples = 4; p.fxaaEnabled = true; p.bloomEnabled = true; p.bloomThreshold = 2.6; p.bloomWeight = .32; p.bloomKernel = 48; p.bloomScale = .4; p.imageProcessingEnabled = true } else if (!q.post && this.pipe) { this.pipe.dispose(); this.pipe = null; this.scene.imageProcessingConfiguration.applyByPostProcess = false }
  }
  /** 動態解析度：只有 3D 畫面跟著變，介面不變 */
  fit(k: number) { this.scale = k; if (this.q !== QS[this.qi]) this.apply(true); else this.engine.setHardwareScalingLevel(1 / (Math.min(devicePixelRatio || 1, this.q.dpr) * k)) }
  setQuality(i: number) { this.qi = Math.max(0, Math.min(2, i)); this.scale = 1; setPref('q', String(this.qi)); this.apply() }
  addCaster(ms: AbstractMesh[]) { thaw(3); for (const m of ms) if (!SMALL.has(m.name) && (m as any).castS !== false && !(m as any).noShadow) this.casters.add(m) }
  dropCaster(ms: AbstractMesh[]) { for (const m of ms) this.casters.delete(m) }
  /** 陰影視野跟著焦點走，並對齊像素避免閃爍 */
  private sn = 0; private sgPost = false; private sf0 = new Vector3(1e9, 0, 0)
  private shadowTime = 0
  /** 用秒數限制刷新，避免不限格數時重複畫同一片陰影。傳送與快速移動立即更新。 */
  shadowDue(f: Vector3, dt: number) {
    const period = this.q.every === 1 ? 1/60 : 1/15
    this.shadowTime += dt
    if (this.sn++ && this.shadowTime < period - .0001 && Vector3.DistanceSquared(f, this.sf0) <= 2.2) return false
    this.shadowTime = Math.max(0, Math.min(period, this.shadowTime - period))
    return true
  }
  shadows(f: Vector3) {
    this.sf0.copyFrom(f); this.sg.getShadowMap()!.resetRefreshCounter(); const L = this.atmo.light, D = this.q.shadowDist; L.orthoLeft = -D; L.orthoRight = D; L.orthoTop = D; L.orthoBottom = -D; L.shadowMinZ = 10; L.shadowMaxZ = 250
    const list = this.sg.getShadowMap()!.renderList!
    for (const m of list) if (m.skeleton && m.parent) (m.parent as any).casting = false
    const d = L.direction, s = 2 * D / this.shadowTex, r = SR, u = SU; Vector3.CrossToRef(d, (Math.abs(d.y) > .95 ? Vector3.LeftHandedForwardReadOnly : Vector3.UpReadOnly) as Vector3, r); r.normalize(); Vector3.CrossToRef(r, d, u); const a = Math.round(Vector3.Dot(f, r) / s) * s, b = Math.round(Vector3.Dot(f, u) / s) * s, c = Vector3.Dot(f, d) - 125; L.position.set(r.x * a + u.x * b + d.x * c, r.y * a + u.y * b + d.y * c, r.z * a + u.z * b + d.z * c)
    let n = 0
    for (const m of this.casters) {
      if (!m.isEnabled() || !m.isVisible) continue
      if (!m.name.startsWith('rock') && m.name !== 'prime') {
        if (!m.isWorldMatrixFrozen) m.getWorldMatrix()
        const p = m.getBoundingInfo().boundingSphere, v = p.centerWorld, radius = p.radiusWorld
        if (Vector3.DistanceSquared(v, f) > (D * 1.5 + radius) ** 2) continue
        // 依光源的正交投影裁切。畫面外的物件仍能投影進畫面。
        if (Math.abs(d.y) <= .95 && !m.skeleton && !m.hasThinInstances && (Math.abs(Vector3.Dot(v, r) - a) > D + radius ||
          Math.abs(Vector3.Dot(v, u) - b) > D + radius)) continue
      }
      if (m.skeleton && m.parent) (m.parent as any).casting = true
      if (list.length) list[n] = m; else list.push(m)
      n++
    }
    list.length = n
  }
  private rayFilter = { collideWith: 1 }
  cast(a: Vector3, b: Vector3, mask = 1) { this.rayFilter.collideWith = mask; this.pe.raycastToRef(a, b, this.ray, this.rayFilter); return this.ray.hasHit ? this.ray : null }
  /** 觀星時由小遊戲自己轉天空 */ gaze = false
  /** 任務用的曝光倍率（夜裡的隕石雨調亮一點） */
  gain = 1; /** 沙塵暴裡的閃光 */ bolt = 0
  /** 每影格的環境更新 */
  stage?: AbstractMesh[]
  stageGround=false
  env(dt: number, focus: Vector3, light?: () => void, fixedShadows=false) {
    const due = (!fixedShadows || !this.sn) && this.shadowDue(focus, dt); this.atmo.update(dt, due); light?.(); (this.scene.imageProcessingConfiguration as any)._exposure = this.atmo.exposure * this.gain * (1 + this.bolt);   // 走公開的設定會讓所有材質每格重新檢查，白白多花四成時間
    setTone(this.engine, !this.pipe, this.scene.imageProcessingConfiguration.exposure)
    if (!this.gaze) this.stars.set(this.atmo.hour); this.atmo.mat.setMatrix('uStar', this.stars.inv); this.stars.update(dt, this.cam.position, this.engine.getRenderHeight() / this.engine.getRenderWidth(), this.atmo.cave ? 0 : Math.max(this.atmo.k[3], this.atmo.alt * .9), this.atmo.k[0])
    this.front.update(dt, this.atmo, this.cam.position)
    if (this.timing) this.count('sky')
    if (due) { this.shadows(focus); if (this.timing) this.count('shadowList') }
    updateLamps(focus); settle(this.atmo.shT, this.scene.environmentIntensity); if (this.stage) return; this.terrain.update(this.cam, this.qi); this.rocks.update(this.cam.position, this.qi)
  }
  /** 每格要檢查的網格清單：關掉的、影子替身、畫面外的靜物都不必送進引擎那一長串流程 */
  private pickN = 0
  private cand: { data: AbstractMesh[]; length: number } = { data: [], length: 0 }
  private pick() {
    const s = this.scene, F = s.frustumPlanes, o = this.cand, ms = this.stage ?? this.enabled.current(); let n = 0; const id = ++this.pickN, grouped = this.rocks?.grouped; if (!this.stage || this.stageGround) this.terrain?.cull(F)
    for (const mesh of ms) {
      const m = mesh as any
      if (!m.isVisible || !m.layerMask || (this.stage && !m.isEnabled())) continue
      if (grouped && m.rockBatch) continue
      if (m.who && outside(m.who, F, id)) continue   // 鏡頭外的車、拖車、隊友和居民
      if (m._isWorldMatrixFrozen && !m.alwaysSelectAsActiveMesh) { const b = m.getBoundingInfo().boundingSphere, c = b.centerWorld, r = -b.radiusWorld; let k = 0; for (; k < 6; k++) { const p = F[k], q = p.normal; if (q.x * c.x + q.y * c.y + q.z * c.z + p.d < r) break } if (k < 6) continue }
      // 同一個網格的材質可能切換。每格只讀一次，不在每一對排序比較時再取。
      m.marsOrder = ord(m) * 4294967296 + (m.material?.uniqueId ?? 0)
      o.data[n++] = m
    }
    if(o.data.length>n)o.data.length=n
    o.length = n; return o
  }
  /** 分開讀取 Babylon 內部階段，平常不掛額外觀察器。 */
  timing: { update: number; render: number; peak: number; at: number; peakUpdate: number; peakRender: number } | null = null
  private stamp = 0
  private frames = 0
  private systems: Record<string, { calls: number; ms: number; peak: number }> = {}
  beginUpdate() { this.frames++; this.stamp = performance.now() }
  count(name: string) {
    const t = performance.now(), ms = t - this.stamp
    const s = this.systems[name] ??= { calls: 0, ms: 0, peak: 0 }
    s.calls++; s.ms += ms; s.peak = Math.max(s.peak, ms)
    this.stamp = t
  }
  profile(on: boolean) {
    this.frames = 0; this.systems = {}
    this.timing = on ? { update: 0, render: 0, peak: 0, at: 0, peakUpdate: 0, peakRender: 0 } : null
    const i = this.inst
    i.captureActiveMeshesEvaluationTime = i.captureRenderTargetsRenderTime = i.capturePhysicsTime = i.captureRenderTime = on
  }
  stats() { const e = this.engine; let tris = this.stage && !this.stageGround ? 0 : this.terrain.tris; for (const m of this.scene.getActiveMeshes().data.slice(0, this.scene.getActiveMeshes().length)) { const k = (m as any).thinInstanceCount || (m as any).forcedInstanceCount || 1; if (m.material === this.rocks.mat && this.rocks.grouped) tris += this.rocks.tris; else if (m.material !== this.terrain.mat) tris += (m.getTotalIndices() / 3) * (m.isEnabled() ? k : 0) } let tex = 0; for (const t of e.getLoadedTexturesCache()) tex += texBytes.get(t) ?? t.width * t.height * (t.isCube ? 6 : 1) * (t.type === 2 ? 8 : 4) * (t.generateMipMaps ? 1.33 : 1); const i = this.inst; return { stagesMs: i.captureRenderTime ? { ...this.timing, frames: this.frames, systems: Object.fromEntries(Object.entries(this.systems).map(([name, s]) =>
      [name, { ...s, perFrame: s.ms / Math.max(1, this.frames) }])), post: !!this.pipe, shadowSize: this.shadowTex, particles: this.dust.count, active: i.activeMeshesEvaluationTimeCounter.current, targets: i.renderTargetsRenderTimeCounter.current, physics: i.physicsTimeCounter.current, draw: i.renderTimeCounter.current, lights: G.ln, candidates: this.cand.length } : undefined, draws: this.inst.drawCallsCounter.current, tris: Math.round(tris), texMB: Math.round(tex / 1048576), fps: Math.round(e.getFps()), res: `${e.getRenderWidth()}x${e.getRenderHeight()}`, q: this.q.name, meshes: this.scene.meshes.length } }
}
