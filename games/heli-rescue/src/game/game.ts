import { Engine } from '@babylonjs/core/Engines/engine'
import '@babylonjs/core/Engines/Extensions/engine.rawTexture'
import '@babylonjs/core/Engines/Extensions/engine.dynamicTexture'
import '@babylonjs/core/Engines/Extensions/engine.dynamicBuffer'
import '@babylonjs/core/Engines/Extensions/engine.alpha'
import { Scene } from '@babylonjs/core/scene'
import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera'
import { Color3, Color4 } from '@babylonjs/core/Maths/math.color'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import '@babylonjs/core/Physics/v2/physicsEngineComponent'
import '@babylonjs/core/Physics/joinedPhysicsEngineComponent'
import { HavokPlugin } from '@babylonjs/core/Physics/v2/Plugins/havokPlugin'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox, PhysicsShapeContainer } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import '@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent'
import { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator'
import { SceneInstrumentation } from '@babylonjs/core/Instrumentation/sceneInstrumentation'
import type { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh'
import HavokPhysics from '@babylonjs/havok'
import havokWasm from '@babylonjs/havok/lib/esm/HavokPhysics.wasm?url'
import { Mats, mats } from '../core/mats'
import { download, clamp, damp, DEG, hdist, lerp, smooth, T3, V, wrapPi, slice, rest, breath } from '../core/math'
import { topLayout, topRescue, type Offshore, type TopPhase } from './offshore'
import { eyeFlight, type Eye, type EyePhase } from './eye'
import { Pilot } from './pilot'
import { Pace } from '../core/pace'
import { readyKtx } from '../core/ktx2'
import { WashView } from '../ships/wash'
import type { Wash } from './wash'
import { SlingView } from '../ships/sling'
import type { Sling } from './sling'
import { dayKey, save, store } from '../core/save'
import { Valley } from '../ships/valley'
import { WallHover } from './wall'
import { Waves } from '../sea/waves'
import { Ocean } from '../sea/ocean'
import { coast } from '../sea/isleHeight'
import { bakeDetail } from '../sea/detail'
import { Env, WEATHER } from '../sea/env'
import { Fx } from '../sea/fx'
import { EYE, HeliModel, HOIST, HUB, ROTOR_R, SPOT } from '../heli/model'
import { CEIL, Flight, type Stick } from '../heli/flight'
import { LMIN, Winch } from '../heli/winch'
import { Island, isleH, LIGHT, PAD, PADH } from '../ships/island'
import { cutterS, makeRaft, makeTrawler, type Ship } from '../ships/ship'
import { HOSP, RIG, makeCapsized, makeCity, makeRaftShip, makeRig, makeYacht, WindFarm } from '../ships/structures'
import { FARM, RIGAT, type Zone, inValley, VALLEY } from './places'
import { FireSys, type Flame } from '../sea/fire'
import { Human, prepBody, prepHuman } from '../people/human'
import { Victim } from './victim'
import { Debris } from './debris'
import { fromOf, nextFlight, planFor } from './daily'
import { MISSIONS, type Kit, type Mission, type Step } from './missions'
import type { Outfit, Pose } from '../people/human'
import { crewLevel, hasFac, logRescue } from '../core/save'
import { BaseView } from '../ships/base'
import type { Hud } from '../ui/hud'
import type { Op } from '../ui/lesson'
import type { Input } from '../ui/input'
import type { Sound } from '../audio/audio'
export type View = 'wall' | 'chase' | 'hoist' | 'cockpit'
export interface Group { name: string; left: () => number; n: () => number; at: () => Vector3 | null }
/** 可以降落的地方 */
export interface Pad { p: Vector3; r: number; halfWidth?: number; name: string; site: number }
/** 會走動的配角 */
export interface Npc { /** 動作錯開 */ ph?: number; h: Human; p: Vector3; yaw: number; to: (() => Vector3 | null) | null; speed: number; done: (() => void) | null; site: number; idle: Pose }
export interface Patient { name: string; hp: number; vf: boolean; steady: number; need: number; shocks: number; t: number; beat: number }
export interface Action { label: string; icon: 'water' | 'raft' | 'lamp' | 'sling' | 'brake' | 'refuel'; ready: () => boolean; fn: (mine: boolean) => void; miss?: () => void; nearMiss?: () => void }
export interface Rec { r: string; w: string }
export interface Snap { used?: boolean; credited?: number; aboard: number; total: number; names: Rec[]; score: number; fuel: number; t: number; lost: number; smooth: number; hoists: number; rough: number; hp: number; /** 病患送到時的狀態、連續平穩吊掛、上一個現場（舊的續飛紀錄沒有） */ vitals?: number; chain?: number; /** 貼壁打滑幾次 */ slips?: number; eyeUsed?: boolean; eyeMisses?: number; from?: [number, number] }
export interface Chart { lkp: Vector3; cur: Vector3; mins: number; r: number }

/** 這幾步要停穩才做得成 */
/** 著色器剛編好時，所有貼圖插槽都指著 0 號；貼圖還沒載好就畫（剛進山谷的瀑布），平面圖和天空方塊圖撞號，那一次繪製整個被丟掉。先各給各的號碼 */
const units = (e: any) => { const f = e.bindSamplers; e.bindSamplers = function (this: any, x: any) { f.call(this, x); const c = x.getPipelineContext(); if (c.unitsSet) return; c.unitsSet = true; for (let i = 0; i < x.getSamplers().length; i++) this._bindSamplerUniformToChannel(i, i) } }
const still = (k: string) => k === 'lower' || k === 'raise' || k === 'ldown'
export class Game {
  pilot: Pilot | null = null
  engine: Engine; scene!: Scene; cam!: FreeCamera; waves = new Waves(); ocean!: Ocean; env!: Env; fx!: Fx; heli!: HeliModel; fl = new Flight(); winch!: Winch; isle!: Island
  /** 60 格上限、動態解析度、省電 */ pace = new Pace()
  mode: 'load' | 'title' | 'play' | 'pause' | 'result' = 'load'; time = 0; tier: 0 | 1 | 2 = 2; view: View = 'chase'; ratio = 1
  /** 山谷（第一次去才蓋）、貼壁懸停、河水漲了多少 */ valley: Valley | null = null; wall: WallHover | null = null; flood = 0; slips = 0; private campView = false
  mission: Mission | null = null; ships: Ship[] = []; victims: Victim[] = []; extra: TransformNode[] = []; tick: ((dt: number) => void) | null = null; groups: Group[] = []; chart: Chart | null = null; track: number[] = []
  hp = 100; fuel = 400; fuelMax = 400; salt = 0; aboard = 0; lostN = 0; hold = 0; landed = false; goalText = ''; goalAt: (() => Vector3 | null) | null = null; goalR = 0; timer = 0; timerName = ''; ir = false; light = false
  fire!: FireSys; pads: Pad[] = []; padAt: Pad | null = null; npcs: Npc[] = []; farm: WindFarm | null = null; action: Action | null = null; patient: Patient | null = null; base: BaseView | null = null
  /** 本局累計 */ total = 0; names: Rec[] = []; score = 0; hoists = 0; smooth = 0; rough = 0; chain = 0; landErr = 99; stage = 0; site = 0; place_ = ''; opN = 0; credited = 0; info: (() => string) | null = null; acc = 0
  private cpN = 0; private snapS: Snap | null = null; private tBase = 0; slowT = 0; private punch = 0; private hSwing = 0; private hT = 0; private hearT = 0; private rafts: { n: Ship; mine: boolean; v: Vector3; p: Vector3; t: number }[] = []; private fresh = false; private lv = V(); private sweepT = 0; baseCam = false
  private step: Step | null = null; private cond: (() => boolean) | null = null; private cp = false; private body!: PhysicsBody; private sg: ShadowGenerator | null = null; private ins!: SceneInstrumentation; private engineK = 1; private load = V(); private hoistW = V(); private hoistV = V(); private lx = 0; private ly = 0; private lookT = 0; private cp0 = V(); private cq = Quaternion.Identity(); private camP = V(); private camT = V(); private shake = 0; private fps = 60; private slow = 0; private near: Victim | null = null; private debris: Debris | null = null; private crate: Debris | null = null; private flares: { p: Vector3; v: Vector3; t: number; h: ReturnType<Fx['addHalo']> }[] = []; private lamps: { h: ReturnType<Fx['addHalo']>; node: TransformNode; l: Vector3; matrixVersion?: number }[] = []; private cineAt: Vector3 | null = null; private cineT = 0; private cineL = 0; private panelT = 0; private hintT = 0; private deadT = -1; private start = 0; private lastV = V(); private boilT = 0; private rotorWarn = 0; private low = 0; private raft: TransformNode | null = null; private wantView: View | null = null
  constructor(public canvas: HTMLCanvasElement, public hud: Hud, public input: Input, public snd: Sound) { this.engine = new Engine(canvas, true, { preserveDrawingBuffer: false, stencil: false, powerPreference: 'high-performance', antialias: true, audioEngine: false }, false); this.engine.customAnimationFrameRequester = this.pace.timer as any; this.engine.enableOfflineSupport = false; /* 貼圖改在背景解碼，不佔主執行緒（只在 Chrome 核心驗證過） */ if (/Chrome\//.test(navigator.userAgent)) (this.engine as any)._features.forceBitmapOverHTMLImageElement = true; units(this.engine) }

  firstCutter?: Ship
  private refineOnFlight = false
  private bootProgress?: (k: number, t: string) => void
  async init(progress: (k: number, t: string) => void) {
    this.engine.onContextLostObservable.addOnce(() => {
      // 程式貼圖、薄實例與手動配置的反射貼圖無法只靠 Babylon 自動復原。
      this.pause(true); this.hud.stale()
    })
    this.bootProgress = progress
    const first = this.next(), quick = first.id === 'm1'
    if (!quick) void readyKtx().catch(() => {})
    const hk = physics()
    void hk.catch(() => {}) // 與下面的建模並行，在建立碰撞箱前接回錯誤。
    this.hud.warm()
    const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 600); this.tier = save.quality === 'auto' ? (mobile ? ((navigator as any).deviceMemory ?? 6) >= 6 ? 1 : 0 : 2) : save.quality
    this.rb = [1, 1.35, 1.75][this.tier]; if (!this.pace.uncap) this.pace.from(save.res, save.quality === 'auto' ? save.auto : 0); this.setEco(save.eco, false); const s = (this.scene = new Scene(this.engine)); s.detachControl();
    // Babylon 先查 isReady 再查 isEnabled。先排除整棵關閉的基地、島嶼和人物，仍逐格檢查開關與視錐。
    const active = { data: [] as AbstractMesh[], length: 0 }
    s.getActiveMeshCandidates = () => {
      let n = 0
      for (const m of s.meshes) if (m.isEnabled()) active.data[n++] = m
      active.length = active.data.length = n
      return active
    }
    /* 觸控都走自己的搖桿，不讓引擎再接一份 */ s.clearColor = new Color4(0.02, 0.03, 0.04, 1); s.skipPointerMovePicking = true; s.skipPointerDownPicking = true; s.skipPointerUpPicking = true; s.autoClear = false; s.autoClearDepthAndStencil = true; s.setRenderingAutoClearDepthStencil(1, false)
    this.cam = new FreeCamera('cam', V(0, 30, -30), s); this.cam.minZ = 0.18; this.cam.maxZ = 8000; this.cam.fov = 0.95; this.cam.rotationQuaternion = new Quaternion()
    for (const outfit of ['swimmer', 'crew', 'oilskin', 'captain'] as const) void prepBody(outfit)
    progress(.1, '海浪')
    const detail = waveDetail(this.tier === 0 ? 64 : 128), depth = waveDetail(0)
    new Mats(s, [2, 4, 8][this.tier], this.tier < 2, this.tier === 0 ? /^(rock|hull)_[cn]$/ : null, quick)
    this.env = new Env(s, this.waves)
    const sky = this.watchLoad(this.env.load(first.weather, first.mod, quick))
    void sky.catch(() => {})
    this.heli = new HeliModel()
    this.isle = new Island()
    const island = slice(this.isle.build(s), 5)
    // 人物與碰撞箱不依賴天空貼圖，先讓它們和下載、造機同步進行。
    const crew = Promise.all([prepHuman('swimmer'), prepHuman('crew')])
    const ground = Promise.all([hk, island]).then(([physics, collision]) => {
      s.enablePhysics(V(0, -9.81, 0), new HavokPlugin(true, physics))
      s.physicsEnabled = false
      return slice(collision, 4)
    })
    void crew.catch(() => {}); void ground.catch(() => {})
    await slice(this.heli.build(s), 5)
    progress(.34, '直升機')
    this.ocean = new Ocean(s, this.waves, this.tier, await detail)
    const [heights] = await Promise.all([depth, sky, ground])
    this.ocean.setIsland(heights, 256, 0, 0, 168, 60)
    progress(.51, '天候')
    this.fx = new Fx(s, this.env, this.ocean, this.tier)
    this.fire = new FireSys(s, this.fx, this.env, this.tier)
    this.initBody(); await rest(); progress(0.72, '救生員'); this.snd.prep(); await rest()
    // 人物在背景生成時，分段造第一艘船。任務直接接收這艘船。
    const [boat] = await Promise.all([
      quick && !save.flights?.m1 ? slice(cutterS(s),4) : undefined,
      crew
    ])
    this.firstCutter=boat
    progress(0.82, '島嶼'); await rest()
    this.winch = new Winch(s); await rest()
    this.mate = new Human(s, 'crew'); this.mate.root.rotationQuaternion = new Quaternion(); this.mate.root.setEnabled(false); for (const m of this.isle.root.getChildMeshes()) { m.computeWorldMatrix(true); m.freezeWorldMatrix(); m.doNotSyncBoundingInfo = true } for (const m of this.heli.root.getChildMeshes()) { m.alwaysSelectAsActiveMesh = true; m.doNotSyncBoundingInfo = true } this.pads = [{ p: V(PAD.x, PAD.y + PADH, PAD.z), r: 9.6, name: '基地', site: -1 }]; await frame(); this.base = new BaseView(s, (m, on) => { if (on) this.sg?.addShadowCaster(m); else this.sg?.removeShadowCaster(m) }); this.growBase(); this.paint()
    if (this.tier > 0) { this.env.light.shadowFrustumSize = 46; this.env.light.shadowMinZ = 1; this.env.light.shadowMaxZ = 160; this.sg = new ShadowGenerator(this.tier === 2 ? 1536 : 1024, this.env.light, false, null, true); this.sg.usePercentageCloserFiltering = true; this.sg.filteringQuality = this.tier === 2 ? ShadowGenerator.QUALITY_MEDIUM : ShadowGenerator.QUALITY_LOW; this.sg.bias = 0.002; this.sg.normalBias = 0.02; for (const m of this.heli.casters) { this.sg.addShadowCaster(m); if (m.name !== 'blades') m.receiveShadows = true } for (const m of this.isle.casters) this.sg.addShadowCaster(m) }
    // 海和天空最後畫：被機身、船、島擋住的像素就不用算海面
    const late = (m: any) => (m.name === 'ocean' ? 1 : m.name === 'sky' ? 2 : 0); s.setRenderingOrder(0, (a, b) => late(a.getMesh()) - late(b.getMesh()) || (a._distanceToCamera ?? 0) - (b._distanceToCamera ?? 0))
    this.env.onLightning = (d, dir) => { this.snd.thunder(d); this.fx.strike(d, dir, this.cam.globalPosition) }
    this.winch.onHit = (d, why) => { if (save.assist === 0) d = Math.min(12, d * 0.4); this.winch.hp = Math.max(this.soft ? 30 : 0, this.winch.hp - d * (hasFac('dorm') ? 0.7 : 1)); this.rough++; this.snd.thud(clamp(d / 25, 0.3, 1)); this.hint(`救生員${why}`, true); if (this.winch.hp <= 0) this.fail('救生員受重傷') }; this.winch.onSplash = (p, k) => { this.fx.splash(p, 26 * k, 5 * k + 2); this.snd.splash(k) }
    this.ins = new SceneInstrumentation(s); this.lamp(this.heli.root, V(1.92, 1.27, -7.72), [0.1, 1, 0.3], 0.9, 0.35); this.lamp(this.heli.root, V(-1.92, 1.27, -7.72), [1, 0.08, 0.05], 0.9, 0.35); this.lamp(this.heli.root, V(0, -1.34, -2.4), [1, 0.08, 0.05], 1.2, 0.5)
    this.tune()
    progress(0.9, '準備起飛'); await frame(); let go = false; try { go = await this.rehearse() } catch (e) { if (quick) throw e; console.warn(e) } if (go) this.takeoff(); else if (this.prepared) {
      this.mode = 'title'; this.snd.home = true; this.hud.title(this)
    } else { progress(0.97, ''); this.title(); await Promise.race([s.whenReadyAsync(true), new Promise((r) => setTimeout(r, 4000))]) /* 有哪張圖一直沒來也照樣開門 */ }
    // 真正開門的首頁（含地勤、探照燈）與試飛的場景不同。讓第一格也在載入期間完成。
    await paint(); await this.active()
    if (this.prepared) this.preview(0)
    else if (!go) this.sim(0.001)
    s.render(); await paint(); await this.active()
    this.bootProgress = undefined
    progress(1, '')
    // 留在首頁時不搶下載量，等第一格操作已經開放才排高解析貼圖。
    this.refineOnFlight = quick
    this.engine.runRenderLoop(() => this.frame());  window.addEventListener('resize', () => { this.resting = false; this.engine.resize(); this.frozenDirty = true })
  }
  /** 3D 畫面的解析度；介面是網頁元素，不受影響 */
  private setRatio(r: number) { r = Math.max(0.6, Math.min(r, window.devicePixelRatio || 1, 2)); if (Math.abs(r - this.ratio) < 0.004 && this.ratioOk) return; this.ratioOk = true; this.ratio = r; this.resting = false; this.engine.setHardwareScalingLevel(1 / r); this.frozenDirty = true }
  private ratioOk = false; private rb = 1
  /** 畫質檔換了 */ setQuality(q: 0 | 1 | 2) { this.rb = [1, 1.35, 1.75][q]; this.pace.scale = 1; this.pace.cut = 0; this.tune() }
  /** 省電：30 格、低解析度 */ setEco(on: boolean, tell = true) { this.pace.eco = on; this.pace.fps = on ? 30 : 60; this.pace.settle(); if (tell) { save.eco = on; store(); this.tune() } this.setRatio(this.rb * (on ? 0.74 : this.pace.scale)) }
  private lamp(node: TransformNode, l: Vector3, c: [number, number, number], i: number, size: number) { const h = this.fx.addHalo(c, i, size, 0.0022); this.lamps.push({ h, node, l }); return h }
  private initBody() { const r = this.heli.root; r.rotationQuaternion = Quaternion.Identity(); r.position.set(0, 60, 0); const c = new PhysicsShapeContainer(this.scene), b = (x: number, y: number, z: number, w: number, h: number, d: number) => { const s = new PhysicsShapeBox(V(x, y, z), Quaternion.Identity(), V(w, h, d), this.scene); s.material = { friction: 0.55, restitution: 0.05 }; c.addChild(s) }; b(0, 0.05, 1.0, 2.2, 2.3, 9.0); b(0, 0.75, -6.4, 0.6, 0.7, 6); b(1.36, -1.62, -1.4, 0.2, 0.68, 0.68); b(-1.36, -1.62, -1.4, 0.2, 0.68, 0.68); b(0, -1.70, 3.85, 0.36, 0.5, 0.5); this.body = new PhysicsBody(r, PhysicsMotionType.DYNAMIC, false, this.scene); this.body.shape = c; this.body.setMassProperties({ mass: 6400, inertia: V(14000, 26000, 9000), centerOfMass: V() }); this.body.setGravityFactor(0); this.body.setLinearDamping(0); this.body.setAngularDamping(0); this.body.disablePreStep = false }

  // ---- 任務用的介面 ----
  private cruise = false
  /** 任務開場：已經在路上，朝目標飛著；離目標 d 公尺、從 from 那個方向來 */
  enter(to: Vector3, d: number, y: number, from: Vector3 = PAD, spd = 22) {
    const dx = to.x - from.x, dz = to.z - from.z, l = Math.hypot(dx, dz) || 1, k = Math.min(d, l) / l, v = V(dx / l * spd, 0, dz / l * spd); this.place(V(to.x - dx * k, y, to.z - dz * k), Math.atan2(dx, dz)); this.body.setLinearVelocity(v); this.fl.vel.copyFrom(v); this.lastV.copyFrom(v); this.lv.copyFrom(v); this.cruise = true; this.side = this.sideW * 8; this.liftK = 0.45 // 一開場機身就讓到旁邊，看得到前面
  }
  /** 沿著溪谷進場：從 z0 飛向 z1，機頭順著河，不會一開場就在山裡 */
  enterValley(z0: number, z1: number, y: number) { const v = this.valley!, d = Math.sign(z1 - z0), a = v.river(z0), b = v.river(z0 + d * 70), h = Math.atan2(b.x - a.x, b.z - a.z), u = V(Math.sin(h) * 20, 0, Math.cos(h) * 20); this.place(V(a.x, y, a.z), h); this.body.setLinearVelocity(u); this.fl.vel.copyFrom(u); this.lastV.copyFrom(u); this.lv.copyFrom(u); this.cruise = true; this.side = this.sideW * 8; this.liftK = 0.45 }
  place(p: Vector3, heading: number) { this.cruise = false; if (hdist(p, this.fl.pos) > 60) this.track = []; this.fl.reset(p, heading); const r = this.heli.root; r.position.copyFrom(p); r.rotationQuaternion!.copyFrom(this.fl.q); r.computeWorldMatrix(true); this.body.setLinearVelocity(V()); this.body.setAngularVelocity(V()); this.winch.setOut(false, p); this.camP.set(p.x - Math.sin(heading) * 18, p.y + 6, p.z - Math.cos(heading) * 18); this.camT.set(p.x + Math.sin(heading) * 5, p.y + 2.5, p.z + Math.cos(heading) * 5); this.lx = this.ly = 0; this.lastV.setAll(0) }
  private slot() { const used = new Set(this.ships.flatMap((s) => s.slots)); for (let i = 0; i < 8; i++) if (!used.has(i)) return i; return -1 }
  addShip<T extends Ship>(s: T, _slot = 0, foamW = 5) { s.foamW = foamW; s.site = this.site; s.update(0, this.waves); s.slots = []; const k = this.slot(); if (k >= 0) s.slots.push(k); this.ships.push(s); this.addLamps(s); return s }
  private addLamps(s: Ship) { for (const m of s.casters) if (s.spec.L < 1000) this.sg?.addShadowCaster(m); for (const l of s.lamps) this.lamp(s.root, l.p, l.c, l.i, l.size); if (!s.float || !s.masts.length) return; if (s.spec.L > 100) { const y = s.deckY(-40) + 11.2; this.lamp(s.root, V(0, y + 9, -43), [1, 0.9, 0.7], 2.5, 1.2); this.lamp(s.root, V(9.2, y + 1, -41), [0.1, 1, 0.3], 1.6, 0.8); this.lamp(s.root, V(0, s.deckY(49) + 8.6, 47), [1, 0.9, 0.7], 2.2, 1); this.lamp(s.root, V(3, y + 1.8, -37.5), [1, 0.75, 0.4], 1.6, 1.8) } else this.lamp(s.root, V(0, s.masts[0].p.y, s.masts[0].p.z), [1, 0.85, 0.6], 1.5, 0.7) }
  /** 降落地點 */
  pad(p: Vector3, name: string, r = 9.6, halfWidth?: number) { const q = { p, r, name, site: this.site, halfWidth }; this.pads.push(q); return q }
  npc(o: Outfit, p: Vector3, yaw: number, idle: Pose = 'stand') { const h = new Human(this.scene, o); h.root.rotationQuaternion = Quaternion.RotationYawPitchRoll(yaw, 0, 0); h.pose = idle; h.root.position.copyFrom(p); const n: Npc = { h, p: p.clone(), yaw, to: null, speed: 3.1, done: null, site: this.site, idle }; this.npcs.push(n); return n }
  /** 右側艙門外（世界座標） */
  door(out = 1.9) { const h = this.fl.heading, p = this.fl.pos; return V(p.x + Math.cos(h) * out + Math.sin(h) * 0.9, this.padAt?.p.y ?? p.y - 1.96, p.z - Math.sin(h) * out + Math.cos(h) * 0.9) }
  /** 跑進機艙 */
  board(n: Npc, name: string) { n.to = () => this.door(); n.done = () => this.hop(n, name) }
  /** 玩家自己做對過這個操作了嗎。未做對只在本趟示範逾時後才可代做 */
  can(k: Op) { return (this.pilot && ['lup','ldown','look','ir','light','rwall','rout','release'].includes(k)) || this.hud.les.may(k) }
  /** 遊戲現在正在幫忙飛、幫忙收放索（畫面上會亮出來） */ aid = false
  /** 最近一次救到人的時間 */ private takeT = 0; private overT = -99; handoffSeconds = 0
  /** 「輕鬆」：救到 n 個就算完成，熟手可以一直救下去；過了 s 秒都沒再救到，剩下的人由巡護艇接走 */
  /** who＝只交出這一段的人；後面幾站的家人還在等，不能一起帶走 */
  get mayHandOver() { return !this.pilot && this.soft && this.can('rfwd') && this.can('lyaw') && this.can('lower') && this.can('raise') }
  enough(n = 2, s = 60, who = this.victims) { if (!this.mayHandOver || this.aboard < n || this.time - this.takeT < s || this.winch.riders.length || this.near) return false; this.handOver(who.filter((v) => v.state === 'wait')); return true }
  private handOver(L: Victim[]) { for (const v of L) { v.state = 'lost'; v.light(false); v.human.root.setEnabled(false) } if (L.length && this.time - this.overT > 8) { this.overT = this.time; this.radio('巡護艇', '其他人我們接到了。', '巡護艇接手') } }
  take(name: string, dummy = false) { this.aboard++; this.takeT = this.time; if (!dummy) this.names.push({ r: name, w: this.place_ }); this.score += 300 }
  /** 這個人已經救上來了（重試時名單會留著，不能再放一個出來） */ saved(nm: string) { return this.names.some((q) => q.r === nm) }
  setAction(a: Action | null) { this.action = a; this.hud.action(a) }
  /** 情境動作：放水、投筏、回應燈號 */
  act(mine = false) {
    const a = this.action
    if (this.mode !== 'play' || this.held || this.hud.mapOn || this.blind || this.deadT >= 0 || !a) return false
    if (!a.ready()) { if (mine) a.miss?.(); return false }
    this.mineAct = mine; this.wetT = 0; a.fn(mine)
    // 手動回應當下就推進到續飛點或結算，學習與救援只存一次。逾時援助已在 advance 內。
    if (mine && a.icon === 'lamp') { this.hud.les.got('lamp', false); this.advance() }
    this.snd.click(); return true
  }
  /** 這一次是玩家自己按的 */ private mineAct = false; /** 這一桶淋到火多久 */ private wetT = 0
  bucket(on: boolean) { this.pail = on; if (this.winch.out) this.winch.setOut(false, this.hoistW); this.winch.kind = on ? 'bucket' : 'man'; if (on) this.setAction({ label: '放水', icon: 'water', ready: () => this.winch.out && this.winch.water > (this.soft ? 0.5 : 0.08) && !this.winch.dumping, fn: () => { this.winch.dumping = true; this.snd.splash(1) } }); else this.setAction(null); this.hud.toggles(this) }
  raftDrop(on: boolean) { if (on) { if (this.input.winch > 0) this.hud.cancelLower(); if (this.input.auto > 0) this.input.auto = 0 } this.setAction(on ? { label: '投筏', icon: 'raft', ready: () => !this.rafts.length && this.fl.pos.y < 60, fn: () => this.dropRaft() } : null) }
  private dropRaft() { const s = makeRaftShip(this.scene); s.pos.copyFrom(this.door(1.6)); s.pos.y = this.fl.pos.y - 1; s.root.scaling.setAll(0.35); s.root.position.copyFrom(s.pos); this.rafts.push({ n: s, mine: this.mineAct, v: this.fl.vel.clone(), p: s.pos.clone(), t: 0 }); this.snd.clip() }
  onRaft: ((s: Ship, mine: boolean) => void) | null = null
  /** 固定設施：第一次用到時蓋好，之後一直留在世界裡，遠遠就看得到 */
  zones: Partial<Record<Zone, Ship>> = {}
  zone(k: Zone): Ship { let s = this.zones[k]; if (s) return s; if (k === 'valley') throw new Error('valley'); s = k === 'rig' ? makeRig(this.scene) : k === 'city' ? makeCity(this.scene) : (this.farm = new WindFarm(this.scene, this.mission?.id==='m18' ? topLayout() : FARM, 0.6 + Math.PI)); if (k === 'rig') s.pos.copyFrom(RIGAT); if (k === 'city') s.pos.copyFrom(HOSP.at); s.keep = true; s.site = -1; s.update(0, this.waves); this.ships.push(s); this.addLamps(s); s.night(this.dark); return (this.zones[k] = s) }
  /** 青嵐溪谷：檔案在背景抓，分段蓋好再放進世界 */
  private vWait: Promise<void> | null = null
  openValley() { return (this.vWait ??= (async () => { const [buf] = await Promise.all([download('land/valley.bin'), this.valleyTex()]), v = new Valley(this.scene); v.root.setEnabled(false)
    try {
      await slice(v.build(buf, await this.ocean.foam))
      this.ocean.setIsland(v.land.depth(60), 256, VALLEY.x, VALLEY.z, 750, 60)
    } catch(e){v.dispose(); throw e}
    v.keep = true; v.site = -1; v.update(0, this.waves); this.ships.push(v); this.addLamps(v); this.zones.valley = v; this.valley = v; v.flow(0.001, this.waves, this.cam.globalPosition, this.env, this.ocean, 0) })().catch((e) => { this.vWait = null; throw e })) }
  private async valleyTex() { await frame() }
  /** 營地蓋了新東西 */
  growCamp() { const v = this.valley; if (!v) return; this.lamps = this.lamps.filter((l) => { if (l.node === v.root) { this.fx.removeHalo(l.h); return false } return true }); v.growCamp(); this.addLamps(v) }
  get dark() { return clamp(1.3 - this.env.w.sunI * 0.8, 0.05, 1) }
  private zoneT = 0
  /** 固定設施：太遠或霧裡看不到就不畫；靠近才占用海面白沫的名額 */
  private zoneTick(dt: number) {
    this.zoneT -= dt; if (this.zoneT > 0) return; this.zoneT = 0.5; const far = Math.min(this.tier ? 6000 : 2600, 2.6 / Math.max(1e-5, this.env.w.fog)) /* 霧的濃度是距離平方，到這裡只剩千分之一 */; { const on = Math.hypot(this.cam.globalPosition.x, this.cam.globalPosition.z) < far + 180; if (this.isle.root.isEnabled() !== on) this.isle.root.setEnabled(on); this.base?.show(on) } for (const s of this.ships) if (s.keep) { const w = s === (this.farm as Ship), d = w ? this.farmDistance(this.cam.globalPosition) : hdist(s.pos, this.cam.globalPosition), on = d < far + s.spec.L * 0.5 && (s !== this.valley || this.campView || !!this.mission?.zones?.includes('valley')); if (s.root.isEnabled() !== on) s.root.setEnabled(on); const near = s !== this.valley && d < 420; if (near && !s.slots.length) { for (let i = 0; i < s.foot.length; i++) { const k = this.slot(); if (k >= 0) s.slots.push(k) } if (!w) this.feet(s) } else if (!near && s.slots.length) { for (const k of s.slots) this.ocean.setObj(k, 0, 0, 0, 0, 0, 0, 1, 0); s.slots = [] } }
  }
  private feet(s: Ship) { s.foot.forEach((f, i) => { const k = s.slots[i]; if (k === undefined) return; const a = s.toWorld(V(f[0], 0, f[1])), b = s.toWorld(V(f[2], 0, f[3])); this.ocean.setObj(k, a.x, a.z, b.x, b.z, f[4], f[5], f[6], f[7]) }) }
  /** 新的現場：舊現場等飛遠了再收掉 */
  newSite(name: string) { this.site++; this.place_ = name }
  private sweep() { if (!this.site) return; const p = this.fl.pos, old = new Set<number>(); for (const x of [...this.ships.filter((q) => !q.keep), ...this.victims, ...this.npcs, ...this.fire.list]) if (x.site < this.site) old.add(x.site); if (!old.size) return; for (const q of this.ships) if (!q.keep && hdist(q.pos, p) < 620) old.delete(q.site); for (const v of this.victims) if (v.state === 'wait' || v.state === 'hook' || (v.state === 'safe' && hdist(v.pos, p) < 620)) old.delete(v.site); for (const n of this.npcs) if (hdist(n.p, p) < 500) old.delete(n.site); for (const f of this.fire.list) if (hdist(f.p, p) < 620) old.delete(f.site); if (old.size) this.dropSites((k) => old.has(k)) }
  private dropSites(f: (site: number) => boolean) {
    for (const v of this.victims.filter((v) => f(v.site))) v.remove(); this.victims = this.victims.filter((v) => !f(v.site)); for (const n of this.npcs.filter((n) => f(n.site))) n.h.dispose(); this.npcs = this.npcs.filter((n) => !f(n.site))
    for (const s of this.ships.filter((s) => !s.keep && f(s.site))) { this.lamps = this.lamps.filter((l) => { if (l.node === s.root) { this.fx.removeHalo(l.h); return false } return true }); for (const m of s.casters) this.sg?.removeShadowCaster(m); for (const k of s.slots) this.ocean.setObj(k, 0, 0, 0, 0, 0, 0, 1, 0); s.dispose() } this.ships = this.ships.filter((s) => s.keep || !f(s.site)); this.pads = this.pads.filter((q) => q.site < 0 || !f(q.site)); for (const x of this.fire.list.filter((x) => f(x.site))) this.fire.remove(x)
  }
  flame(p: Vector3, size: number, smoke = true, big = 1): Flame { const x = this.fire.add(p, size, 1, smoke, big); x.site = this.site; return x }
  private farmDistance(p: Vector3) { let d = Infinity; for (const a of this.farm!.at) d = Math.min(d, hdist(a, p)); return d }
  nearShip(p: Vector3, r = 90) { let b: Ship | null = null, d = r; for (const s of this.ships) { const q = s === (this.farm as Ship) ? this.farmDistance(p) : hdist(s.pos, p); if (q < d) { d = q; b = s } } return b }
  victim(o: Outfit, name: string, ship: Ship | null, local: Vector3, pose: Pose = 'wave') { const v = new Victim(this.scene, this.fx, o, name, ship, local, pose); v.site = this.site; v.update(0, 0, this.waves, this.fl.pos, this.ocean.wash, 900); this.victims.push(v); return v }
  /** 目前目標的位置；一格只算一次，介面、鏡頭、輔助都看這一個 */
  get goalNow(): Vector3 | null { if (this.gnT !== this.time || this.gnF !== this.goalAt) { this.gnT = this.time; this.gnF = this.goalAt; const p = this.goalAt?.(); this.gn = p ? this.gnV.copyFrom(p) : null } return this.gn }
  private gnT = -1; private gnF: unknown; private gn: Vector3 | null = null; private gnV = V()
  goal(t: string, at: (() => Vector3 | null) | null, r = 0) { this.goalText = t; this.goalAt = at; this.goalR = r; this.hud.goal(t) }
  /** t＝整句（配音用）；s＝畫面上的兩三個字，畫面自己看得懂的就不寫 */
  radio(who: string, t: string, s = '') { if (s) this.hud.radio(who, s); this.snd.radio(); this.snd.say(t) }
  /** 現在該做的操作：手指示範跟著它走 */ op: Op | '' = ''; /** 索現在在動：1 放、-1 收 */ reel = 0
  /** 一般提示：同一句最多出現三次，會了就不再囉嗦；危險警告才會一直出現 */
  private tipT: Record<string, number> = {}
  hint(t: string, bad = false) { if (!bad) { if (this.time < this.hintT || (save.tips[t] ?? 0) > 2 || Math.abs(this.time - (this.tipT[t] ?? -99)) < 25) return; this.tipT[t] = this.time; save.tips[t] = (save.tips[t] ?? 0) + 1 } this.hintT = this.time + 2.2; this.hud.hint(t, bad) }
  /** 「輕鬆」：不會任務失敗 */ get soft() { return !!this.pilot || save.assist === 0 }
  /** 任務時限的倍率：「輕鬆」多給四分之一 */ ease = 1
  setTimer(s: number, name = '') { if (this.soft) s = 0; /* 輕鬆難度不倒數 */ this.timer = s ? this.time + s : 0; this.timerName = name }
  /** 記下目前進度：失敗後可以從這裡重來，已救上來的人不會消失 */
  checkpoint(n = 1) { this.cp = true; if (n > this.cpN) { this.cpN = n; this.snapS = { used: this.pilot?.used, credited: this.credited, aboard: this.aboard, total: this.total, names: [...this.names], score: this.score, fuel: this.fuel / this.fuelMax, t: this.elapsed, lost: this.lostN, smooth: this.smooth, hoists: this.hoists, rough: this.rough, hp: this.hp, vitals: this.vitals_, chain: this.chain, slips: this.slips, ...(this.eye ? { eyeUsed: this.pilot?.used, eyeMisses: this.eye.misses } : {}), from: [this.from.x, this.from.z] }; const m = this.mission; if (m?.key) { save.resume = { key: m.key, n, s: this.snapS, valley: !!m.zones?.includes('valley'), power: !!m.power, anchorage: !!m.anchorage, offshore: !!m.offshore, eye: !!m.eye }; store() }
      else if (m?.staged && !this.blind) {
        ;(save.flights ??= {})[m.id] = { n, s: this.snapS, weather: m.weather }
        save.ongoing = m.id
        store()
      }
    }
  }
  private forgetFlight(id: string) {
    if (save.flights) delete save.flights[id]
    if (save.ongoing === id) delete save.ongoing
  }
  // 同一頁回首頁，保留任務的生成器、吊索和人物，按玩時從原格接續。
  parked: Mission | null = null
  parkFlight() {
    if (!this.pilot || !this.mission || this.mode !== 'pause') return
    this.parked = this.mission
    this.mode = 'title'
    this.input.enabled = false
    this.hud.title(this)
  }
  /** 直接起飛；有飛到一半的就接著飛 */
  async fly(m: Mission) {
    // 先讓按鈕回饋上屏，不在輸入事件裡截圖、讀寫進度或佈置場景。
    this.hud.depart()
    await paint(); await this.active()
    if (this.parked === m) {
      this.parked = null
      this.mode = 'pause'; this.input.enabled = true
      this.pause(false); this.hud.fade(false)
      return
    }
    if (this.prepared === m && this.mode === 'title' && !save.done.m1 && this.ride === this.soft) {
      this.prepared = null
      this.hud.leave(); this.hud.launch()
      this.wasHard = true; this.snd.home = false
      this.flown(m); this.mode = 'play'; this.input.enabled = true
      this.pace.settle(1); this.hud.fade(false)
    } else if (m.key && save.resume?.key === m.key) this.resume(m)
    else {
      const r=save.flights?.[m.id]
      if(r){this.mission=m;this.cpN=r.n;this.snapS=r.s}
      await this.play(m,r?.n)
    }
  }
  /** 接著上次飛到一半的每日出勤 */
  resume(m: Mission) { const r = save.resume; if (!r || r.key !== m.key) return void this.play(m); this.mission = m; this.cpN = r.n; this.snapS = r.s; void this.play(m, r.n) }
  get elapsed() { return this.time - this.start + this.tBase }
  waiting() { let n = 0; for (const v of this.victims) if (v.state === 'wait' || v.state === 'hook') n++; return n }
  anyFound() { for (const v of this.victims) if (v.found) return true; return false }
  nearestWaiting() { let b: Victim | null = null, d = 1e9; for (const v of this.victims) if (v.state === 'wait' && v.found) { const q = hdist(v.pos, this.fl.pos); if (q < d) { d = q; b = v } } return b }
  lose(v: Victim, why: string) { if(this.pilot)return; if (this.soft) { if (this.aboard > 0 && this.time - this.takeT > 45) this.handOver([v]); return } v.state = 'lost'; v.light(false); v.human.root.setEnabled(false); this.lostN++; this.snd.bad(); this.radio('救生員', '我們晚了一步……') }
  spotOn(on: boolean, mine = false) { if (on && mine) this.hud.les.learn('light'); this.frozenDirty = true; this.light = on; this.fx.spotOn = on; this.hud.toggles(this) }
  private warm: { v: Victim; h: ReturnType<Fx['addHalo']> }[] = []
  /** 熱像只在搜人、而且人就在附近時才用得到；按鈕也只在這時出現 */
  get irNeed() { if (this.mode === 'play' && /找|搜/.test(this.goalText)) for (const v of this.victims) if (v.state === 'wait' && !v.found && hdist(v.pos, this.fl.pos) < 330) return true; return false }
  private lifted: [PBRMaterial, Color3][] = []; private irOff = 0; private irLong = 0
  /** 熱像裡機身、船、平台都是溫的，比海亮；岩石和草地只亮一點 */
  private warmAll() {
    this.matV++; for (const [m, c] of this.lifted) m.emissiveColor = c; this.lifted = []; if (!this.ir) return
    for (const m of this.scene.materials) if (m instanceof PBRMaterial && !m.emissiveTexture && m.alpha > 0.5 && !/human|blade|glass|debris|cloth/i.test(m.name) && m.emissiveColor.r + m.emissiveColor.g + m.emissiveColor.b < 0.05) { this.lifted.push([m, m.emissiveColor]); const k = /rock|grass|conc|padH/.test(m.name) ? 0.08 : /heli/i.test(m.name) ? 0.12 : 0.30; m.emissiveColor = new Color3(k, k, k) }
  }
  toggleIR(mine = false) { this.frozenDirty = true; this.ir = !this.ir; if (mine && this.ir) this.hud.les.learn('ir'); this.irOff = this.irLong = 0; if (this.ir && this.view === 'cockpit') this.setView('chase'); this.warmAll(); this.env.setIR(this.ir); this.heli.ghost(this.ir); for (const v of this.victims) v.human.heat(this.ir, v.human.outfit === 'dummy' ? 0.05 : v.ship ? 1 : 0.85); this.winch.man.heat(this.ir); for (const q of this.warm) this.fx.removeHalo(q.h); this.warm = this.ir ? this.victims.filter((v) => v.human.outfit !== 'dummy').map((v) => ({ v, h: this.fx.addHalo([1, 1, 1], 1.4, 1.8, 0.030) })) : []; this.hud.toggles(this); this.snd.click() }
  setView(v: View) { this.frozenDirty = true; this.view = v; this.heli.setInside(v === 'cockpit'); this.hud.toggles(this) }
  cycleView() { if (this.sling || this.wash) return; const L: View[] = ['chase', 'hoist', 'cockpit']; this.setView(L[(L.indexOf(this.view) + 1) % 3]); this.wantView = this.view; this.snd.click() }
  bigWave(at: Vector3) { this.fx.splash(V(at.x - 4, 3, at.z - 4), 120, 16, 1.2); this.snd.splash(1.6); this.snd.creak(1.2); this.shake = 1 }
  trail(ps: Vector3[], raft: Vector3) {
    this.crate = new Debris(this.scene, V(1.5, 1.0, 1.1), 14, 'cloth', 0.4); ps.slice(0, 14).forEach((p, i) => { this.crate!.add(V(p.x + (Math.random() - 0.5) * 9, 1, p.z + (Math.random() - 0.5) * 9), Quaternion.RotationYawPitchRoll(Math.random() * 6, 0, 0), V(), i % 2 ? [0.95, 0.34, 0.04] : [0.45, 0.33, 0.18]); this.beads.push({ at: this.crate!.items[i].n.position, h: this.fx.addHalo([1, 0.62, 0.26], 0, 1.3, 0.020), i }) })
    this.raft = makeRaft(this.scene); this.raft.position.set(raft.x, 0, raft.z); this.raft.rotationQuaternion = new Quaternion(); this.beads.push({ at: this.raft.position, h: this.fx.addHalo([0.85, 1, 0.92], 0, 1.4, 0.022), i: -1 })
  }
  /** 漂流物上的求救燈：由近到遠一盞接一盞亮，把人帶過去 */ private beads: { at: Vector3; h: ReturnType<Fx['addHalo']>; i: number }[] = []
  slide(s: Ship) { this.debris = new Debris(this.scene, V(2.44, 2.59, 6.06), 10); const cs: [number, number, number][] = [[0.46, 0.07, 0.035], [0.05, 0.14, 0.3], [0.07, 0.24, 0.17], [0.55, 0.24, 0.05]]; for (let i = 0; i < 10; i++) this.debris.add(s.toWorld(V(4 + (i % 2) * 2.6, s.deckY(0) + 6.2 + (i % 3) * 2.8, -33 + i * 6.6)), s.root.rotationQuaternion!, V(Math.cos(s.heading) * 5, 1, -Math.sin(s.heading) * 5), cs[i % 4]); this.snd.crash(); this.shake = 1.2 }
  boil(s: Ship, k: number) { if (this.time < this.boilT || k <= 0) return; this.boilT = this.time + 0.12; const p = s.toWorld(V((Math.random() - 0.5) * 22, 0, -50 + Math.random() * (60 + 40 * k))); p.y = this.waves.height(p.x, p.z); this.fx.splash(p, Math.ceil(6 * k), 5 + 5 * k, 0.9) }
  /** 夜裡：人、船、機身的環境光加亮（只改數值，不重編著色器），才看得出形狀 */
  private lightUp() { this.matV++; const k = 1 + 1.9 * smooth(0.35, 0.85, this.dark); for (const m of this.scene.materials) if (m instanceof PBRMaterial) { const d = (m.metadata ??= {}) as { env?: number }; d.env ??= m.environmentIntensity; m.environmentIntensity = d.env * k } }
  /** 夜裡的光：目標上一道光柱，信號彈和船燈照在浪上 */
  private glow(dt: number) {
    const o = this.ocean, k = smooth(0.35, 0.85, this.dark), fx = this.fx, ga = this.mode === 'play' && !this.cine_ && !this.pilot?.hideRoute ? this.pilot?.marker ?? this.goalNow : null, d = ga ? hdist(ga, this.cam.globalPosition) : 0; o.nl = 0; { const F = this.fire, q = F.heat * 900 * (0.88 + 0.12 * Math.sin(this.time * 11) * Math.sin(this.time * 4.7)); if (q > 500 && !this.ir) o.lampAt(F.core.x, F.core.y + 3, F.core.z, 500, q, q * 0.24, q * 0.03) } /* 火光映在海面，白天也看得到 */ fx.pillarK = !ga ? 0 : damp(fx.pillarK, k > 0 && this.view === 'chase' ? k * 0.75 * smooth(34, 75, d) : 0, 4, dt); if (ga) fx.pillarAt.set(ga.x, ga.y - 0.5, ga.z, 75); if (k <= 0 || this.ir) return
    for (const f of this.flares) o.lampAt(f.p.x, f.p.y, f.p.z, 60, 1500 * f.h.i * k, 420 * f.h.i * k, 200 * f.h.i * k); if (ga && d < 900) o.lampAt(ga.x, Math.max(4, ga.y + 2), ga.z, 30, 620 * k, 380 * k, 180 * k)
    for (const s of this.ships) { if (s === (this.farm as Ship) || (s.keep && s !== this.zones.rig) || hdist(s.pos, this.fl.pos) > 1100) continue; const q = s.keep || s.spec.L > 100 ? 5200 : s.spec.L > 10 ? 1700 : 0; if (q) o.lampAt(s.pos.x, s.pos.y + (s.keep ? RIG.deck + 8 : s.spec.L > 100 ? 26 : 9), s.pos.z, 260, q * k, q * 0.82 * k, q * 0.56 * k) }
  }
  flare(at: Vector3) {
    const p = V(at.x, this.waves.height(at.x, at.z) + 1.5, at.z), h = this.fx.addHalo([1, 0.16, 0.05], 5, 3.5, 0.012)
    h.p.copyFrom(p)
    this.flares.push({ p, v: V(this.env.wind.x * 0.2, 46, this.env.wind.z * 0.2), t: 0, h }); this.snd.flare()
  }
  shakeBy(k: number) { this.shake = Math.max(this.shake, k) }
  /** 上一個現場的位置（每日出勤用來決定下一個現場） */
  from = V()
  cine(at: Vector3, s: number) { this.cineAt = at; this.cineT = 0; this.cineL = s }
  get cinematicTarget(){return this.cineAt}
  get cineT_() { return this.cineT }
  get cine_() { return !!this.eye?.cut || !!this.offshore?.cut || !!this.wash?.finale || !!this.sling?.finale || !!this.cineAt || this.homing > 0 }
  get upWinch() { return save.up.winch }
  /** 今天帶的裝備：每日出勤依任務自動配好 */
  kit: Kit = 'std'

  // ---- 流程 ----
  eye: Eye | null = null
  async jumpEye(level:19|20,phase:EyePhase='start'){
    const m=MISSIONS.find(m=>m.id==='m'+level)!
    await this.play(phase==='start'?m:{...m,run:g=>eyeFlight(g,level===20,phase)})
    if(!this.eye)throw Error('會合載入失敗')
    for(const v of this.victims)if(v.state==='aboard'){
      v.kept=true;v.human.root.setEnabled(true);v.human.root.position.copyFrom(this.door())
      this.seat(v.human,this.seats.length)
    }
  }
  offshore: Offshore | null = null
  async jumpTop(phase:TopPhase='start') {
    const m=MISSIONS.find(m=>m.id==='m18')!
    await this.play(phase==='start' ? m : {...m,run:g=>topRescue(g,phase)})
    if(!this.offshore)throw Error('風場載入失敗')
    for(const v of this.victims)if(v.state==='aboard'){
      v.kept=true
      v.human.root.setEnabled(true)
      v.human.root.position.copyFrom(this.door())
      this.seat(v.human,this.seats.length)
    }
  }
  wash: Wash | null = null
  buildWash(w: Wash) { return new WashView(this,w) }
  async jumpWash(level:16|17, phase:'start'|'work'|'pickup'|'finale'='start') {
    if (save.wash) delete save.wash[level===16 ? 'm16' : 'm17']
    await this.play(MISSIONS[level-1])
    if (!this.wash) throw Error('下洗任務載入失敗')
    if (phase!=='start') {this.wash.preview(phase);if(this.pilot)this.pilot.intro=0}
  }
  sling: Sling | null = null
  buildSling(s: Sling) { return new SlingView(this, s) }
  async jumpSling(level: 14 | 15, phase: 'start' | 'slot' | 'finale' = 'start') {
    const id = level === 14 ? 'm14' : 'm15'
    if (save.cargo) delete save.cargo[id]
    await this.play(MISSIONS[level - 1])
    if (!this.sling) throw Error('吊運載入失敗')
    if (phase !== 'start') {this.sling.preview(phase === 'finale');if(this.pilot)this.pilot.intro=0}
  }
  clear(next?: Mission) {
    this.ocean.mat?.setVector3('uReach',V())
    this.valley?.land.mat?.setFloat('uRidge',0)
    this.eye?.dispose();this.eye=null
    this.offshore?.dispose()
    this.offshore=null
    // 風場和巡護艇一起釋放，避免回到舊關仍在繪製。
    if((this.mission?.id==='m18' || next?.id==='m18') && this.farm){
      this.farm.keep=false
      delete this.zones.farm
      this.farm=null
    }
    this.parked=null; this.pilot=null; this.wash?.dispose(); this.wash = null; this.sling?.dispose(); this.sling = null; this.prepared = null; this.restT = this.helpT = this.helpW = this.helpN = this.stuck = this.age = this.goalSince = this.aimT = this.climbT = 0; this.ck = this.ak = ''; this.cq_ = 1e9; this.pouring = false; this.relax = this.rideGo = this.aid = false; this.loT = this.rideT = this.rideS = 0; this.op = ''; this.homing = 0; this.homeDone = false; this.goT = this.drift = this.driftK = this.takeT = 0; this.overT = -99; this.handoffSeconds = 0; this.topUp = this.sit = this.pail = false; this.busy = this.dockK = 0; this.dockOn = false; this.grabW = null; this.outT = this.dockT = this.handW = this.lift = 0; this.dockAt = null; this.unseat(); this.viewT = 0; for (const r of this.rafts) r.n.dispose(); this.rafts = []; this.dropSites(() => true); this.fire.clear(); this.npcs = []; this.patient = null; this.info = null; this.onRaft = null; this.slowT = 0; this.punch = 0; this.site = 0; this.padAt = null; this.pads = this.pads.slice(0, 1); this.winch.kind = 'man'; this.setAction(null); for (const e of this.extra) e.dispose(); this.extra = []; this.debris?.dispose(); this.debris = null; this.crate?.dispose(); this.crate = null; for (const b of this.beads) this.fx.removeHalo(b.h); this.beads = []; this.raft?.dispose(); this.raft = null; for (const f of this.flares) this.fx.removeHalo(f.h); this.flares = []; this.ocean.clearObjs(); for (const s of this.ships) s.slots = []; this.wall?.dispose(); this.wall = null; this.valley?.reset(); this.flood = 0; this.waves.still(); this.campView = false; this.zoneT = 0; this.farm?.reset(); this.tick = null; this.groups = []; this.chart = null; this.track = []; this.step = null; this.cond = null; this.fx.smokeAt = null; this.cineAt = null; this.goalAt = null; this.goalText = ''; this.winch.riders = []; this.near = null; this.hold = 0; if (this.ir) this.toggleIR() }
  title() { this.clear(); this.time = 0; this.baseCam = false; this.mode = 'title'; this.mission = null; this.input.enabled = false; const got = save.log.slice(-3), L = got.length || !save.tips.flown ? got : ['地勤', '機工長', '地勤員'].map((r) => ({ n: '', r, w: '', d: '' })); this.back = L.length > 0; if (this.back) { // 飛過之後：直升機停在機坪，還沒救到人就由地勤揮手；救過人之後：直升機停在機坪，剛救回來的人對你揮手
      this.place(V(PAD.x, PAD.y + PADH + 1.98, PAD.z), Math.atan2(-TF.x * 0.55 - TR.x * 0.83, -TF.z * 0.55 - TR.z * 0.83)); L.forEach((x, i) => { const e = [0.6, -1.5, 2.5][i], f = i ? -6.2 : -7.4, n = this.npc(/船長|船東/.test(x.r) ? 'captain' : (x.r.length + i) % 2 ? 'oilskin' : 'crew', V(PAD.x + TF.x * f + TR.x * e, PAD.y + PADH, PAD.z + TF.z * f + TR.z * e), Math.atan2(-TF.x, -TF.z) + (e - 1) * 0.06, 'wave'); n.ph = i * 1.7; n.h.phase = 0; n.h.update(1, n.ph) /* 一開始手就舉著，和靜態圖接得上 */ })
    } else this.place(V(120, 22, 150), 0.6); this.spotOn(true); this.setView('chase'); this.hp = 100; this.fuel = this.fuelMax = 400; this.hud.title(this); if (this.snd.music) { this.snd.music.intensity = 0.3; this.snd.music.mood = 'calm' } }
  /** 外層選單、切到背景的時間不計入過場，載入回來也先等外層放行。 */
  private pauses = 0
  private async active(ms = 0) {
    let prev = performance.now(), stopped = this.held, epoch = this.pauses
    while (this.held || ms > 0) {
      const now = await new Promise<number>(r => requestAnimationFrame(r))
      if (epoch === this.pauses && !stopped && !this.held) ms -= Math.max(0, now - prev)
      epoch = this.pauses; stopped = this.held; prev = now
    }
  }
  async toTitle() { const n = this.next(); this.hud.fade(true); await this.active(260); this.blind = true; try { await this.watchLoad(this.env.load(n.weather, n.mod)); await this.active(); this.lightUp(); this.title(); this.quiet(); for (let i = 0; i < 2; i++) await frame(); await Promise.race([this.scene.whenReadyAsync(true), new Promise((r) => setTimeout(r, 2500))]) } catch(e) {
      console.error(e); this.hud.fade(false); this.hud.stale(); return
    } finally { this.blind = false }
    await frame(); await this.active(); this.hud.fade(false)
  }
  /** 島上的設施與燈籠照存檔重畫 */
  growBase() { this.base!.build(save.fac); this.base!.lamps(save.saved); this.growCamp() }
  /** 基地畫面：看島還是看山上的營地 */
  async lookCamp(on: boolean) { if (on === this.campView) return; if (on) { this.hud.fade(true); await this.active(200); try { await this.openValley(); await prepHuman('crew'); await this.active() } catch (e) { /* 山的檔案沒載到：留在基地 */ console.error(e); this.hud.fade(false); this.hud.oops(); return } } if (this.mode !== 'title') { this.hud.fade(false); return } this.campView = on; this.campCut = on; this.zoneT = 0; this.zoneTick(1); if (on) { this.valley!.night(this.dark); await frame(); await Promise.race([this.scene.whenReadyAsync(true), new Promise((r) => setTimeout(r, 3000))]); await this.active(); this.hud.fade(false) } }
  private campCut = false; /** 過場演完直接切回來，不讓鏡頭穿過機身 */ private recut = false
  /** 機身塗裝 */
  paint() { this.matV++; const c = [[1, 1, 1], [0.62, 0.78, 0.95], [1, 0.55, 0.50], [0.5, 1, 0.74], [1, 0.86, 0.32], [0.33, 0.91, 1]][save.skin] ?? [1, 1, 1]; for (const n of ['heliPaint', 'heliBody']) (this.scene.getMaterialByName(n) as any)?.albedoColor.copyFromFloats(c[0], c[1], c[2]) }
  /** 大鍵按下去要飛的那一趟。標題畫面就用它的天色，按下去不必再換天空 */
  next(): Mission { if (this.parked) return this.parked; const k = [save.ongoing, save.resume?.key, save.signals?.n, save.cargoLast, save.washLast, Object.keys(save.done), Object.keys(save.daily).length, save.stat.flights, dayKey()].join('|'); if (!this.up || k !== this.upK) { this.upK = k; this.up = nextFlight(this.missions()) } return this.up }
  private up: Mission | null = null; private upK = ''
  /** dry＝載入時先搭好、還沒交給玩家 */
  // WebView 偶爾不回報貼圖或編譯失敗。只計算前景等待，超時可從原存檔重開。
  private async watchLoad<T>(job:Promise<T>){
    let seconds=0
    const timer=setInterval(()=>{
      if(!this.held && !document.hidden && ++seconds>=45){
        clearInterval(timer)
        this.hud.stale()
      }
    },1000)
    try{return await job}finally{clearInterval(timer)}
  }
  async play(m: Mission, scene: boolean | number = false, dry = false) {
    try { await this.watchLoad(this.load_(m, scene, dry)) } catch (e) { if (dry) throw e; /* 檔案沒載到：回首頁，不要停在黑幕 */ console.error(e); this.mode = 'pause'; this.step = null; await this.toTitle(); this.hud.oops() }
  }
  private async load_(m: Mission, scene: boolean | number, dry: boolean) {
    if (m !== this.mission || !scene) { this.cpN = 0; this.snapS = null; if (!dry && m.key && save.resume?.key === m.key) { save.resume = null; store() } } this.stage = scene === true ? Math.max(1, this.cpN) : +scene; const sn = this.stage ? this.snapS : null
    if (!dry) { this.hud.fade(true); this.hud.leave() } this.input.enabled = false; this.input.park(); this.hud.cancelHolds(); this.input.auto = 0; if (!dry) await paint(); await this.active(); this.blind = true; this.clear(m); if (!dry) await paint(); this.mission = m; if(this.input.single)this.pilot=new Pilot(this); this.kit = m.kit ?? 'std'; this.ease = save.assist === 0 ? 1.25 : 1; await this.env.load(m.weather, m.mod); if(!this.firstCutter) for (const o of ['oilskin', 'captain'] as const) await prepHuman(o); for (const k of m.zones ?? []) { if (k === 'valley') await this.openValley(); else this.zone(k); await frame() } for (const s of this.ships) s.night(this.dark); this.zoneTick(1); this.fx.prime(this.env.w.lightning > 0 || m.id === 'm18' || (!!m.eye && m.id !== 'm19')); await this.active(); if (!dry) this.flown(m); this.time = 0; this.waves.time = 40
    this.hp = 100; this.salt = 0; this.aboard = 0; this.lostN = 0; this.landed = false; this.engineK = 1; this.deadT = -1; this.cp = this.stage > 0; this.total = m.total; this.from = V(); this.vitals_ = 100; this.names = []; this.score = 0; this.hoists = 0; this.smooth = 0; this.rough = 0; this.chain = 0; this.landErr = 99; this.tBase = m.id === 'm16' || m.id === 'm17' ? save.wash?.[m.id]?.t ?? 0 : m.id === 'm13' ? save.signals?.t ?? 0 : m.id === 'm14' || m.id === 'm15' ? save.cargo?.[m.id]?.t ?? 0 : 0; this.credited = 0; this.opN = 0; this.place_ = m.place; this.acc = 0; this.timer = 0; this.hintT = 0; this.shake = 0; this.wantView = null; this.rotorWarn = 0; this.down = this.ride = false; this.flood = 0; this.slips = 0; this.dip = this.liftK = this.side = 0; this.fuelMax = m.fuel * (this.kit === 'tank' ? 1.35 : 1) * [1, 1.25, 1.5, 1.8][save.up.fuel] * (hasFac('fuel') ? 1.12 : 1) * (hasFac('camp1') && m.zones?.includes('valley') ? 1.15 : 1); this.fuel = this.fuelMax * (this.stage ? 0.88 : m.fill ?? 1); if (sn && m.staged) { this.aboard = sn.aboard; this.total = sn.total; this.names = [...sn.names]; this.score = sn.score; this.fuel = this.fuelMax * Math.max(0.5, sn.fuel); this.tBase = sn.t; this.lostN = sn.lost; this.smooth = sn.smooth; this.hoists = sn.hoists; this.rough = sn.rough; this.hp = Math.max(60, sn.hp); this.vitals_ = sn.vitals ?? 100; this.chain = sn.chain ?? 0; this.slips = sn.slips ?? 0; if (sn.from) this.from.set(sn.from[0], 0, sn.from[1]); else if (m.key) this.from.copyFrom(fromOf(planFor(m.key), this.stage)) } this.winch.skill = crewLevel('winch') + (this.kit === 'calm' ? 3 : 0); this.winch.hp = 100; this.winch.level = save.up.winch; this.fl.stability = save.up.stab; this.heli.rpm = 1; this.fl.collective = 0; this.setView('chase'); this.spotOn(false); if (!dry) await paint(); this.hud.play(this); /* 造船、放人分段做，每段之間讓瀏覽器畫一格 */ this.mode = 'pause'; await frame(); await this.active(); this.step = m.run(this, this.stage > 0); this.start = this.time; while (this.open()) { if (dry) await frame(); else await paint(); await this.active() } this.advance(); if (this.snd.music) { const calm = this.env.w.sunI > 1.2 || m.weather === 'moon'; this.snd.music.mood = calm ? 'calm' : 'tense'; this.snd.music.intensity = calm ? 0.35 : 0.45 }
    if (sn) {
      // 外海四關以職稱識別同一艘船上的人。復原後留在名冊，移出待救清單。
      if(/^m[2-5]$/.test(m.id))for(const v of this.victims)if(this.saved(v.name)){
        v.state='aboard'; v.human.root.setEnabled(false); v.light(false)
        if(this.fx.smokeAt===v.pos)this.fx.smokeAt=null
      }
      if (this.pilot) this.pilot.used = !!sn.used
      this.credited = sn.credited ?? 0
    }
    if (sn && this.eye && this.pilot) {
      this.pilot.used = !!(sn.eyeUsed || sn.used)
      this.eye.misses = sn.eyeMisses ?? 0
    }
    const flood=m.id==='m8'||m.id==='m11', cliff=m.id==='m9'
    const bridge=this.sling?.base ?? this.valley?.bridgeAt
    this.ocean.mat?.setVector3('uReach',V(flood?1:cliff?2:this.sling?.bridge?3:m.id==='m3'?4:0,bridge?.x??0,bridge?.z??0))
    if(cliff)this.valley?.land.mat?.setFloat('uRidge',1)
    // 黑幕裡先把人物、船的材質編譯完（時間凍結，最多等 4 秒），免得開場才慢慢冒出來
    if (!dry) await paint()
    this.lightUp(); this.mode = 'pause'; if (this.sg) this.env.light.shadowEnabled = this.env.w.sunI > 0.5; this.blind = true; this.thaw(); await paint(); await this.active(); this.mode = 'play'; this.sim(0.001); this.mode = 'pause'; await paint()
    if (this.sling || this.wash) { this.zoneTick(1); this.valleyTick(0) }
    this.hud.primeMap(this); await paint()
    if (!dry) this.snd.tape?.prime(this.snd.music?.mood === 'tense' ? 'storm' : 'flight'); await frame()
    await this.warmUp(); await this.active()
    if (m.eye || (!dry && m.id === 'm1') || m.id === 'm13' || m.id === 'm18') {
      // 還原正常剔除與粒子後再畫實際開場，強制這一格也畫陰影。
      await paint(); await this.active()
      this.sg?.getShadowMap()?.resetRefreshCounter()
      this.scene.render(); await paint(); await this.active()
    }
    this.blind = false; if (dry) return
    this.mode = 'play'; this.input.enabled = true; this.quiet()
    for (let i = 0; i < 2; i++) await frame(); await this.active(); this.hud.fade(false)
  }
  private flown(m: Mission) { if (!save.tips.flown) { (save.tips as any).flown = 1; store(); this.hud.sky(m.weather) } }
  /** 載入時就按了起飛：搭好的這一場直接開始，不必先回首頁 */
  private takeoff() { this.flown(this.mission!); this.mode = 'play'; this.input.enabled = true; this.hud.early() }
  /** 把眼前這一格畫到過場用的畫布上 */
  still(c: HTMLCanvasElement, ready: () => void) {
    if (this.mode === 'load' || this.blind || !this.canvas.width) return
    this.resting = false
    this.scene.onAfterRenderObservable.addOnce(() => { if (!this.blind && this.copyFrame(c)) ready() })
  }
  copyFrame(c: HTMLCanvasElement) {
    const v = this.canvas, k = Math.min(1, 1280 / v.width), w = Math.round(v.width * k), h = Math.round(v.height * k)
    if (c.width !== w) c.width = w
    if (c.height !== h) c.height = h
    try { c.getContext('2d', { alpha: false })!.drawImage(v, 0, 0, w, h); return true } catch { return false }
  }
  /** 黑幕裡把整場會用到的東西各畫一次（水珠、光柱、閃電、吊桶、座艙、遠處設施）：著色器先編好、模型先送進顯示卡，飛到一半第一次出現才不會頓一下 */
  private firstDraw = true
  private async warmUp() {
    const off = new Set<TransformNode>(), cull: AbstractMesh[] = [], s = this.scene, tmp: { dispose(): void }[] = []; this.fx.arm(); this.heli.ghost(false) /* 熱像的透視機身也先編好 */
    // 每日出勤和巡邏是飛到一半才冒出新的船和人：第一次先在這裡做一份，模型和貼圖就都備好了
    if (!this.stocked && !this.mission?.eye && (this.mission?.kind === 'daily' || this.mission?.kind === 'patrol')) { this.stocked = true; for (const o of ['crew', 'oilskin', 'captain'] as const) { tmp.push(new Human(s, o)); await frame() } for (const mk of [makeYacht, makeTrawler, makeCapsized, makeRaftShip]) { tmp.push(mk(s)); await frame() } }
    for (const m of s.meshes) {
      if (this.valley && !this.mission?.zones?.includes('valley') && m.isDescendantOf(this.valley.root)) continue
      for (let n: TransformNode | null = m; n; n = n.parent as TransformNode | null) if (!n.isEnabled(false)) { off.add(n); n.setEnabled(true) } if (!m.alwaysSelectAsActiveMesh) { cull.push(m); m.alwaysSelectAsActiveMesh = true } }
    try {
      await frame(); await this.brew(); await frame()
      await Promise.race([s.whenReadyAsync(true), new Promise((r) => setTimeout(r, 4000))])
      await paint(); await this.active()
      this.sg?.getShadowMap()?.resetRefreshCounter()
      if (this.firstDraw) {
        // 第一次綁定頂點、編譯陰影與上傳貼圖分批畫。最後再還原整場，包含平常休眠的粒子。
        const visible = s.meshes.filter(m => m.isVisible && m.isEnabled())
        const particles = [this.fx.washPS, this.fx.splashPS, this.fx.smokePS]
        const states = particles.map(p => ({ count: p.manualEmitCount, paused: p.paused }))
        try {
          for (const p of particles) { p.paused = false; p.manualEmitCount = 1 }
          for (let part = 0; part < 3; part++) {
            for (let i = 0; i < visible.length; i++) visible[i].isVisible = i % 3 === part
            s.render(); await paint(); await this.active()
          }
        } finally {
          for (const m of visible) m.isVisible = true
          particles.forEach((p, i) => { p.reset(); p.manualEmitCount = states[i].count; p.paused = states[i].paused })
        }
      } else { s.render(); await paint(); await this.active() }
      s.render()
      if (this.firstDraw) { this.firstDraw = false; this.hud.warmVeil(this); await paint(); await this.active() }
    } finally { for (const n of off) if (!n.isDisposed()) n.setEnabled(false); for (const m of cull) m.alwaysSelectAsActiveMesh = false; for (const t of tmp) t.dispose() }
  }
  /** 分批提交編譯，期間保留觸控與動畫更新。 */
  private async brew() {
    // 一次送出同批的編譯工作，不讓第一個材質擋住其餘下載與編譯。
    const pending = new Set(this.scene.meshes.filter(m => m.isEnabled() && m.material && m.subMeshes?.length))
    const start = performance.now(), count = pending.size
    while (pending.size && performance.now() - start < 6000) {
      let batch = performance.now()
      for (const m of pending) {
        if (m.isDisposed() || m.isReady(true)) pending.delete(m)
        if (performance.now() - batch > 6) { await rest(); batch = performance.now() }
      }
      this.bootProgress?.(.91 + .06 * (1 - pending.size / count), '材質')
      if (pending.size) await frame()
    }
  }
  /** 試飛後保留新玩家第一趟的場景，首頁不推進任務時間。 */
  private prepared: Mission | null = null
  private previewTime = 0
  private async rehearse() {
    const m = this.next()
    if (save.flights?.[m.id] || m.id === 'm14' || m.id === 'm15' || m.id === 'm16' || m.id === 'm17' || m.id === 'm18' || m.offshore || m.power || m.eye) {
      // 首頁的揮手人物仍需要服裝，但先不建溪谷和貨物。
      for (const o of ['oilskin', 'captain'] as const) await prepHuman(o)
      this.lightUp()
      return false
    }
    await this.play(m, false, true)
    if ((window as any).__early && !(m.key && save.resume?.key === m.key)) return true
    if (m.id === 'm1' && !save.tips.flown && !save.log.length) {
      // 保留試飛的船、人、陰影和已初始化的教學。首頁只動鏡頭與旋翼。
      this.prepared = m
    } else { this.clear(); this.mission = null }
    return false
  }
  private preview(dt: number) {
    this.previewTime += dt
    this.camera(dt, this.previewTime)
    this.heli.update(dt, this.previewTime, false)
    this.ocean.update(this.cam.globalPosition, this.env)
    this.fx.update(dt, this.cam, this.fxState)
  }
  /** 暫停頁確認重來。失敗頁重試仍保留續飛點。 */
  restart() {
    const id = this.mission?.id
    if (id && save.flights?.[id]) { this.forgetFlight(id); this.cp = false; store() }
    if (id === 'm16' || id === 'm17') {
      if (save.wash) delete save.wash[id]
      if (save.washLast===id) delete save.washLast
      store()
    }
    if (id === 'm13' || id === 'm14' || id === 'm15') {
      if (id === 'm13') delete save.signals
      else {
        if (save.cargo) delete save.cargo[id]
        if (save.cargoLast === id) delete save.cargoLast
      }
      store()
    }
    this.retry(true)
  }
  retry(scene: boolean) { if (this.mission) void this.play(this.mission, scene && this.cp) }
  get completedStage(){return this.cpN}
  get canScene() { return this.cp }
  private open() { const r = this.step?.next(); if (!r || r.done) return false; this.cond = r.value as () => boolean; return this.cond === breath }
  private advance() { while (this.step) { if (this.cond && !this.cond()) return; const r = this.step.next(); if (r.done) { this.step = null; this.cond = null; if (this.mode === 'play' && this.deadT < 0 && this.mission) this.win(); return } this.cond = r.value as () => boolean } }
  private win() { const m = this.mission!; this.forgetFlight(m.id); this.mode = 'result'; this.input.enabled = false; this.input.park(); this.input.auto = 0; const t = this.wash?.deliveryTime ?? this.sling?.deliveryTime ?? this.elapsed; if (m.finish) { this.snd.good(); if (this.snd.music) { this.snd.music.mood = 'win'; this.snd.music.intensity = 0.4 } save.stat.flights++; m.finish(this, t); store(); return } save.stat.flights++; const assisted = m.id === 'm13' && (save.signals?.assisted || !this.mineAct); if (m.id === 'm13') delete save.signals; logRescue(this.names, m.place); const saved = Math.min(this.aboard, m.total), all = saved >= m.total; let st = 1; if (all) st++; else if (this.soft && saved * 2 >= m.total) st++; if (all && this.soft && m.total > 2) st++; else if (all && this.hp > 65 && this.winch.hp > 60 && t < m.par * 1.25) st++; if (assisted) st = Math.min(st, 2)
    if (this.wash) {
      st = this.wash.stars
      if (save.wash) delete save.wash[this.wash.id]
      if (save.washLast===this.wash.id) delete save.washLast
    }
    if (this.sling) {
      st = this.sling.stars
      if (save.cargo) delete save.cargo[this.sling.id]
      if (save.cargoLast === this.sling.id) delete save.cargoLast
    }
    if(this.eye)st=this.eye.stars
    if(this.offshore)st=this.pilot?.used ? 1 : t<=m.par ? 3 : 2
    if(this.pilot?.used || this.pilot && this.waves.hs>1 && t>m.par)st=Math.min(st,2)
    const first = !save.done[m.id], money = Math.round(m.reward * (0.35 + 0.65 * saved / m.total) * (first ? 1 : 0.6) + (st - 1) * 90 + Math.max(0, (m.par - t) * 0.6)); save.money += money; const o = save.done[m.id]; save.done[m.id] = { stars: Math.max(st, o?.stars ?? 0), best: Math.min(t, o?.best ?? 1e9) }; store(); this.snd.good(); if (this.snd.music) { this.snd.music.mood = 'win'; this.snd.music.intensity = 0.4 } this.hud.result(this, { ok: true, stars: st, money, t, saved, total: m.total, assisted: !!assisted || !!this.pilot?.used || (!!(this.wash || this.sling) && st === 1) }) }
  fail(why: string) {
    if (this.soft || this.deadT >= 0 || this.mode !== 'play') return
    this.deadT = 0; this.input.enabled = false; this.input.park(); this.input.auto = 0; this.snd.bad(); this.failWhy = why
    if (this.action?.icon === 'lamp') {
      this.step = null; this.cond = null; this.groups = []; this.op = ''
      this.action.ready = () => false
      for (const v of this.victims) v.light(false)
    }
  }
  private failWhy = ''; /** 自由巡邏時墜機 */ down = false
  /** 自由巡邏：玩家自己決定收工 */
  endFlight() { if (this.mode === 'pause') { this.hud.pause(false, this); this.mode = 'play'; this.quiet() } if (this.mission?.finish) { this.step = null; this.cond = null; this.win() } }
  /** 「輕鬆」撞到只彈開：機身往上、往外跳一下，馬上又能飛 */
  private bounce() { const v = this.fl.vel, y = this.waves.height(this.fl.pos.x, this.fl.pos.z); this.hp = Math.max(this.hp, 35); this.low = 1.2; v.set(-v.x * 0.4, 6.5, -v.z * 0.4); this.body.setLinearVelocity(v); this.body.setAngularVelocity(V()); this.lastV.copyFrom(v); this.climbY = Math.max(this.fl.pos.y, y) + 14; this.climbT = 2.5; this.shake = 0.9; this.snd.thud(1); this.buzz(60); if (this.fl.pos.y < y + 4) this.fx.splash(V(this.fl.pos.x, y, this.fl.pos.z), 60, 9) }
  private crash(why: string) { if (this.deadT >= 0 || this.homing) return; if (this.soft) return this.bounce(); this.hp = 0; this.snd.crash(); this.shake = 2; this.fx.splash(V(this.fl.pos.x, this.waves.height(this.fl.pos.x, this.fl.pos.z), this.fl.pos.z), 160, 13); this.engineK = 0; this.fail(why) }
  /** 外層要它停（入口網站的選單、切到別的程式）：畫面、計時、聲音、動畫全停，但不跳選單。放開就從同一刻接下去；玩家自己按的暫停不會被放開 */ held = false
  halt(on: boolean) { if (on === this.held) return; this.held = on; this.hud.volumeHold?.(on); this.input.park(); if (on) { this.pauses++; this.hud.cancelHolds() } document.documentElement.classList.toggle('frozen', on); if (on && (this.wash || this.sling) && this.mode === 'play') (this.wash ?? this.sling)!.checkpoint(); else if (on) store(); else this.pace.settle(1); this.quiet() }
  /** 聲音該不該停，只看現在的狀態，不管是誰叫的 */ quiet() { this.snd.suspend(this.held || this.hud.turned || document.hidden || (this.mode === 'pause' && !this.blind)) }
  pause(on: boolean) { if (on && this.mode === 'play') { this.wash?.checkpoint(); this.sling?.checkpoint(); this.hud.openMap(false); this.hud.cancelHolds(); if (this.homing && this.homing < 0.32) this.hud.fade(false); this.mode = 'pause'; this.input.park(); this.hud.pause(true, this); this.snd.suspend(true) } else if (!on && this.mode === 'pause' && !this.blind /* 黑幕裡還在佈置，不能先開始 */) { this.mode = 'play'; this.hud.pause(false, this); if (this.homing && this.homing < 0.32) this.hud.fade(true); this.quiet() } }

  /** 做對了：響一聲、打個勾 */
  praise() { this.snd.good(); this.hud.tick(); this.buzz(20) }
  /** 正在看人進機艙的特寫 */ get closeup() { return this.view === 'hoist' && !this.winch.out && this.viewT > 0 }
  /** 收放索進入有效範圍才可按，待命時仍看得到位置。 */
  get winchCapacity() { return this.upWinch >= 2 || this.kit === 'double' ? 2 : 1 }
  get winchFull() { return this.winch.riders.length >= this.winchCapacity }
  get winchNeed() {
    const w = this.winch, p = this.fl.pos; if (this.mode !== 'play' || this.sling || this.wash || this.action?.icon === 'lamp' || w.kind === 'bucket') return false; if (this.action?.icon === 'raft') return w.out; if (this.ride) return w.riders.length > 0 || this.op === 'lower'; if (w.out || this.input.auto) return true; if (this.landed || /降落|醫院|回家|回來加油/.test(this.goalText)) return false; /* 要降落的地方用不到吊索 */ const R = this.soft ? 22 : 130
    const ga = this.goalNow; if (ga && /圓圈|撈|救|吊|接/.test(this.goalText) && hdist(ga, p) < R) return true; for (const v of this.victims) if (v.state === 'wait' && hdist(v.pos, p) < (v.found ? R : Math.min(R, 40))) return true; return false
  }
  /** 卡住的人（只在「輕鬆」）：5 秒沒進展先比手勢，10 秒放大標記，15 秒遊戲自己幫一步。熟手等久一點才出現 */
  coachLv = 0; private stuck = 0; private ck = ''; private cq_ = 1e9; private helpT = 0; private helpN = 0; /** 卡很久時機工長接手絞車：1 放、-1 收 */ private helpW = 0; /** 同一件事卡了幾秒：卡越久，幫得越久、間隔越短 */ private age = 0; private ak = ''; private lastAboard = -1; private lastRiders = -1; private goalSince = 0; private seeking = false
  /** 搜人的目標點：先指搜索區中心；「輕鬆」找太久，就移到最近的人那裡 */
  seek(c: Vector3) { this.seeking = false; if (save.assist || this.time - this.goalSince < 20) return c; let best: Vector3 | null = null; for (const v of this.victims) if (v.state === 'wait' && !v.found && (!best || hdist(v.pos, this.fl.pos) < hdist(best, this.fl.pos))) best = v.pos; this.seeking = !!best; return best ?? c }
  /** 最近的風機或平台：要逃離的東西 */
  private danger() {
    let best = this.fl.pos, d = Infinity
    for (const s of this.ships) if (s !== (this.farm as Ship)) {
      const q = hdist(s.pos, this.fl.pos)
      if (q < d) { d = q; best = s.pos }
    }
    if (this.farm?.root.isEnabled()) for (const p of this.farm.at) {
      const q = hdist(p, this.fl.pos)
      if (q < d) { d = q; best = p }
    }
    return best
  }
  /** 「輕鬆」自動停靠：朝目標猛衝會自己煞住；一直亂推的小小孩，機身會停在目標正上方，絞車也自己動。一直往外推就放開 */
  private handW = 0; private lift = 0; private busy = 0; private dockK = 0; private dockOn = false; private outT = 0; private hoverT = 0; private reachT = 0; private dockT = 0; private dockN = 0; private dockAt: Vector3 | null = null; private dockY = 0; private outX = 0; private outZ = 0; private pushT = 0; /** 自動停靠時的絞車指令；null 表示照玩家按的 */ private grabW: number | null = null
  private dock(dt: number, st: Stick, ga: Vector3 | null, hov: boolean, home: boolean, yT: number) {
    const fl = this.fl, win = this.winch, T = this.goalText; this.grabW = null; fl.dock = false
    if (this.mode !== 'play' || save.assist || this.deadT >= 0 || this.cineAt || this.homing || this.patient?.vf) { this.dockK = 0; this.dockOn = false; return -1 }
    const mag = Math.max(Math.abs(st.up), Math.abs(st.yaw), Math.abs(st.fwd), Math.abs(st.right)), h = fl.heading, sx = Math.sin(h), cx = Math.cos(h); this.busy = damp(this.busy, mag > 0.55 ? 1 : 0, 0.3, dt)
    const man = win.kind === 'man', rais = man && win.out && (win.riders.length > 0 || T === '收回來' || (!this.waiting() && this.victims.length > 0 && !/圓圈|停在|起飛/.test(T))), d = ga ? hdist(ga, fl.pos) : 1e9, spd = Math.hypot(fl.vel.x, fl.vel.z); const pl = !man && !!ga && /舀|澆/.test(T); if (!man && !home && !pl) return -1; if (rais && !win.riders.length && this.can('raise')) this.grabW = -1 // 沒有人要吊了：機工長一定會把索收回來
    if (ga && (hov || home) && d < 160 && st.fwd > 0 && Math.abs(fl.bearingTo(ga)) < 0.7 && !fl.fine) st.fwd = Math.min(st.fwd, pushFor(3 + Math.sqrt(5.5 * Math.max(0, d - 7)))) // 越近越慢，到了剛好停住
    const wx = sx * st.fwd + cx * st.right, wz = cx * st.fwd - sx * st.right; this.outX = damp(this.outX, wx, 0.8, dt); this.outZ = damp(this.outZ, wz, 0.8, dt); if (ga && !rais && d > 4 && (this.outX * (fl.pos.x - ga.x) + this.outZ * (fl.pos.z - ga.z)) / d > 0.62) this.outT = this.time + 4
    this.pushT = pl && this.dockK > 0.5 && d <= 4 && Math.hypot(this.outX, this.outZ) > 0.55 ? this.pushT + dt : 0; if (this.pushT > 3) { this.pushT = 0; this.outT = this.time + 5 } // 舀水、澆水點上空吸得很牢，推不出四公尺：往同一邊推住三秒就是真的想走，放開
    { const n = this.aboard + win.riders.length + this.hoists; if (n !== this.dockN || !this.dockAt || (ga && hdist(ga, this.dockAt) > 30) || home) { this.dockN = n; this.dockT = 0; if (ga) (this.dockAt ??= V()).copyFrom(ga) } else if (hov && d < 30) this.dockT += dt } // 在目標旁邊耗了十幾秒都沒吊到，也會幫忙停好
    this.dockOn = !this.landed && this.time > this.outT && (rais || (!!ga && (hov || home) && d < (this.dockOn ? 28 : 16))); const w = (this.dockK = damp(this.dockK, this.dockOn ? Math.max(smooth(0.22, 0.5, this.busy), smooth(10, 16, this.dockT), pl ? 1 : 0) : 0, 2.5, dt)); if (w < 0.03) { this.hoverT = 0; return -1 }
    if (yT === yT) this.dockY = yT; const g = ga && !rais ? ga : win.out ? win.pos : fl.pos, r = home ? fl.pos : this.hoistW, ex = clamp((g.x - r.x) * 0.55, -6, 6), ez = clamp((g.z - r.z) * 0.55, -6, 6), k = 1 - 0.92 * w, err = Math.hypot(g.x - r.x, g.z - r.z)
    fl.dock = w > 0.4; st.fwd = st.fwd * k + w * (ex * sx + ez * cx) / 7; st.right = st.right * k + w * (ex * cx - ez * sx) / 7; st.yaw *= 1 - 0.85 * w; const y = home && ga ? (!this.aligned(ga) ? Math.max(fl.pos.y, ga.y + 8) : err < 4 ? -1 : ga.y + 8) : this.dockY || fl.pos.y; if (this.mayGo(y < 0 ? 0 : y - fl.pos.y)) st.up = st.up * (1 - w) + (y < 0 ? 0 : w * clamp((y - fl.pos.y) * 0.12, -0.5, 0.6)); if (Math.abs(st.up) < 0.06) st.up = 0
    if (w > 0.5) { this.stuck = 0; this.helpT = 0
      if (man && rais) { if (this.can('raise') && (this.winchFull || this.input.winchCmd <= 0)) this.grabW = -1 } else if (man && hov && ga && !/停在/.test(T) && this.can('lower')) {
        if (!win.out) { this.hoverT = err < 5 && spd < 3.5 && Math.abs(fl.pos.y - this.dockY) < 8 ? this.hoverT + dt : 0; this.grabW = this.hoverT > 0.8 ? 1 : 0 }
        else this.grabW = this.winchTo(ga)
        if (this.input.winchCmd < 0 && this.busy < 0.35) this.handW = this.time + 8; if (this.time < this.handW) this.grabW = null // 玩家自己按收索（不是亂按），就照玩家的，過一會兒才再幫忙
      } }
    return home && err < 4 && this.aligned(ga) && this.can('ldown') ? clamp((fl.pos.y - (ga?.y ?? 0) - 4) * 0.3, 1.8, 5) : -1
  }
  /** 高度差 dy 可以由遊戲幫忙嗎：還沒自己升過、降過，就留給玩家的左手 */
  private mayGo(dy: number) { return dy > 2 ? this.can('lup') : dy < -2 ? this.can('ldown') : true }
  /** 救生員往目標放：該放、該停、還是先收高 */
  private winchTo(ga: Vector3) {
    const win = this.winch, fl = this.fl, n = this.ride ? null : this.near /* 第一趟直接放到甲板上，再走過去 */, p = win.pos, off = hdist(p, ga), deck = ga.y > 2.2; if (!n && deck && !win.onDeck && p.y < ga.y - 0.5 && off > 1.2) this.lift = this.time + 9; if (p.y > ga.y + 2.6 || win.onDeck || win.L < 4) this.lift = 0; if (!n && this.time < this.lift) return -1 // 掛在船邊：先收到比甲板高，再放
    if (!n && deck && !win.onDeck && off > (this.ride ? 2 : 3.4) && p.y < ga.y + 3 && this.time % 12 < 8) return 0 // 還沒對準，等它盪回來（最多等八秒）
    return n ? (!win.onDeck && !win.inWater && p.y > n.pos.y + 1.6 ? 1 : 0) : (p.y < ga.y - 1.5 || (win.inWater && win.L > fl.pos.y - ga.y + 3)) && off > 3 ? -1 : !win.onDeck && win.L < fl.pos.y - ga.y + 1.5 ? 1 : 0
  }
  /** 比附近的桅杆高一點，不然保護會把機身推開 */
  private overMast(ga: Vector3, y: number) { for (const s of this.ships) if (hdist(s.pos, ga) < s.spec.L) for (const m of s.masts) { const p = s.toWorld(m.p); if (hdist(p, ga) < 34) y = Math.max(y, p.y + 5) } return y }
  /** 第一趟：機長負責對準和穩住，往前推、放索、收索都要玩家自己來；推了才飛、放開就停。三個操作各自做對過一次之後又停了十秒，機長才接手 */
  /** 玩家自己的手（代飛、幫忙改過的不算），手勢提示看這個 */ hand: Stick = { up: 0, yaw: 0, fwd: 0, right: 0 }
  ride = false; private rideGo = false; private loT = 0; private rideT = 0; /** 第一趟：右搖桿放開多久了 */ private rideS = 0; private rideUp = false; private rideY = 0
  private rideTick(dt: number, st: Stick) {
    const fl = this.fl, win = this.winch, ga = this.goalNow, p = this.hand, h = this.hoistW, s = Math.sin(fl.heading), c = Math.cos(fl.heading), got = win.riders.length > 0, go = p.fwd > 0.35; fl.sink = 0; fl.ceil = CEIL; fl.guide = 0; this.grabW = 0; this.coachLv = 0; if (go) { this.rideGo = true; this.rideS = 0 } else this.rideS += dt
    if (!this.can('rfwd') || (!this.rideGo && this.hud.les.knows('rfwd') && this.rideS < 20)) { this.op = 'rfwd'; const k = p.fwd > 0.35 ? 1 : 0.4; st.up *= 0.4; st.yaw *= 0.5; st.fwd *= k; st.right *= 0.4; return } // 還沒往前推過：不會自己飛走，手指一直示範；推別的方向機身也會有反應，只是慢慢的
    if (ga && !got) this.rideY = this.overMast(ga, ga.y + 15); const auto = this.can('rfwd') && this.rideS > 10, dx = ga && !got ? ga.x - h.x : 0, dz = ga && !got ? ga.z - h.z : 0, d = Math.hypot(dx, dz), v = d < 14 ? Math.min(d * 0.55, 6) : go ? Math.min(3 + Math.sqrt(5.5 * (d - 7)), 13 + 10 * clamp(p.fwd)) : auto ? 5.2 : 0, vx = dx / (d || 1) * v, vz = dz / (d || 1) * v, f = vx * s + vz * c, r = vx * c - vz * s, far = d > 25 ? 1 : 0; if (auto && d >= 14) this.aid = true
    fl.dock = v <= 6.2; if (fl.dock) { st.fwd = f / 7; st.right = r / 7 } else { st.fwd = Math.sign(f) * pushFor(Math.abs(f)); st.right = clamp(r / 14 + p.right * 0.25, -1, 1) } st.yaw = clamp(ga && d > 14 ? fl.bearingTo(ga) * 1.3 : 0, -0.8, 0.8) + p.yaw * 0.3 * far; st.up = this.rideY ? clamp((this.rideY - fl.pos.y) * 0.12, -0.5, 0.6) + p.up * 0.25 * far : 0
    if (got) { this.rideT += dt; const pull = this.input.winchCmd < 0; if (pull && this.can('raise')) this.rideUp = true; else if (this.can('raise') && this.rideT > 10 && !this.rideUp) this.rideUp = this.aid = true; this.grabW = this.rideUp || pull ? -1 : 0; if (this.rideUp && !pull) this.aid = true; this.op = 'raise'; return }
    this.rideT = 0; this.rideUp = false; const near = this.loT > 0 ? d < 14 : d < 5.5 && Math.hypot(fl.vel.x, fl.vel.z) < 5; if (!ga) this.op = win.out ? 'raise' : ''; else if (win.out) this.op = win.onDeck ? '' : 'lower'; else if (near) { this.op = 'lower'; this.loT += dt } else { this.op = 'rfwd'; this.loT = 0 }
    if (win.out && ga && win.pos.y < ga.y + 3.4) win.fast = 0.7 /* 快到甲板就放慢，輕輕踩下去 */; if (ga) this.grabW = win.out ? (this.can('lower') || this.input.winchCmd > 0 ? this.winchTo(ga) : 0) : near && (this.input.winchCmd > 0 || (this.can('lower') && this.loT > 10)) ? 1 : 0; if (this.grabW && !this.input.winchCmd) this.aid = true
  }
  /** 最後一個人上來就收工：黑幕一下，看著直升機飛回機坪，不用再自己飛一趟 */
  homing = 0; homeDone = false
  private homePad!: Pad
  goHome(pad = this.pads[0]) {
    if(this.pilot){
      this.goal('回家',()=>pad.p,12)
      this.pilot.flying=true
      this.homeDone=false
      return
    }
    this.homePad = pad; this.homing = 0.001; this.homeDone = false; this.input.auto = 0; this.hud.fade(true) }
  private homeTick(dt: number, st: Stick) {
    const fl = this.fl, pad = this.homePad.p, l = Math.hypot(pad.x, pad.z), ox = this.homePad.site < 0 ? pad.x / l : -1, oz = this.homePad.site < 0 ? pad.z / l : 0, a = this.homing; this.homing += dt; st.up = st.yaw = st.fwd = st.right = 0; fl.dock = false; fl.sink = 0; fl.ceil = CEIL; fl.guide = 0; fl.pull.setAll(0); if (this.homing < 0.32) return
    const y0 = pad.y; if (a < 0.32) { const v = V(-ox * 15, -2, -oz * 15); this.place(V(pad.x + ox * 78 - oz * 16, y0 + 24, pad.z + oz * 78 + ox * 16), Math.atan2(-ox, -oz)); this.body.setLinearVelocity(v); fl.vel.copyFrom(v); this.lastV.copyFrom(v); this.lv.copyFrom(v); this.setView('chase'); this.spotOn(this.dark > 0.45); if (this.homePad.site < 0) for (const [k, o] of [[0, 'crew'], [1, 'oilskin']] as const) this.npc(o, V(pad.x - ox * 8.4 + oz * (k * 2.2 + 0.6), y0, pad.z - oz * 8.4 - ox * (k * 2.2 + 0.6)), Math.atan2(ox, oz), 'wave'); this.hud.fade(false); return }
    const dx = pad.x - fl.pos.x, dz = pad.z - fl.pos.z, d = Math.hypot(dx, dz), vx = dx / (d || 1) * clamp(d * 0.42, 0, 15), vz = dz / (d || 1) * clamp(d * 0.42, 0, 15), s = Math.sin(fl.heading), c = Math.cos(fl.heading), f = vx * s + vz * c, r = vx * c - vz * s
    st.fwd = Math.sign(f) * pushFor(Math.abs(f)); st.right = clamp(r / 14, -1, 1); st.up = clamp(((y0 + 2 + d * 0.27 - fl.pos.y) * 0.9 - 0.6) / 6, -0.8, 0.5);
    if (this.homePad.site < 0) this.homeDone = this.homing > 6.4 || (this.landed && this.homing > 2.5)
    else if (this.landed && this.padAt === this.homePad && this.homing > 2.5) this.homeDone = true
    else if (this.homing > 15) {
      // 接手仍受風偏移時重新對準，再讓物理引擎確認接地。
      this.place(pad.add(V(0, 2.1, 0)), fl.heading); this.homing = 12
    }
  }
  /** 吊桶該放在外面 */ pail = false; bucketIn() { this.pail = false; if(this.pilot && this.winch.out)this.winch.setOut(false,this.hoistW) }
  /** 有人正在跑上飛機：「輕鬆」時機身先停在原地 */ sit = false
  /** 「輕鬆」：離地後一陣子沒往目標前進，機身自己慢慢飛過去；玩家自己飛得動、或明顯想去別的地方，就還給玩家 */
  private goT = 0; private drift = 0; private driftK = 0; private ownT = 0; private wx = 0; private wz = 0; private handT = 0
  private creep(dt: number, st: Stick, ga: Vector3 | null, hov: boolean, home: boolean, yT: number, raw: Stick) {
    const fl = this.fl, h = fl.heading, s = Math.sin(h), c = Math.cos(h), d = ga ? hdist(ga, fl.pos) : 0, stop = hov || home ? 13 : this.seeking && /找/.test(this.goalText) ? 28 : Math.max(22, this.goalR * 0.7), first = !save.done.m1, lim = 9, top = clamp(d * 0.15, 4.5, first ? 11 : 24)
    this.wx = damp(this.wx, s * raw.fwd + c * raw.right, 0.8, dt); this.wz = damp(this.wz, c * raw.fwd - s * raw.right, 0.8, dt); this.handT = Math.max(Math.abs(raw.up), Math.abs(raw.yaw), Math.abs(raw.fwd), Math.abs(raw.right)) > 0.1 ? 0 : this.handT + dt
    const on = !!ga && this.mode === 'play' && this.soft && this.deadT < 0 && !this.cineAt && !this.homing && !this.landed && !this.cruise && !this.patient?.vf && d > stop && this.can('rfwd') && (this.can('lyaw') || Math.abs(fl.bearingTo(ga)) < 0.4) && (first || this.handT < 25)
    if (!on || !ga) { this.goT = this.drift = 0 } else {
      const to = (this.wx * (ga.x - fl.pos.x) + this.wz * (ga.z - fl.pos.z)) / d, vc = (fl.vel.x * (ga.x - fl.pos.x) + fl.vel.z * (ga.z - fl.pos.z)) / d, off = to < -0.5
      if (this.drift) { this.ownT = (to > 0.42 && vc > top * 0.6) || off ? this.ownT + dt : 0; if (this.ownT > (first ? 1 : 2)) { this.drift = 0; this.goT = off ? 0 : lim * 0.6 } } else { this.ownT = 0; this.goT = vc > clamp(d * 0.05, 4, 9) || off ? Math.max(0, this.goT - dt * 1.5) : this.goT + dt; if (this.goT > lim) this.drift = 1 }
    }
    const k = 0.88 * (this.driftK = damp(this.driftK, this.drift, this.drift ? 1.4 : 5, dt)); if (k < 0.02 || !ga) return; if (k > 0.4) this.aid = true
    const b = fl.bearingTo(ga), y = home ? (d > 24 ? ga.y + 24 : ga.y + 10) : yT === yT ? yT : hov ? ga.y + 26 : clamp(fl.pos.y, 26, 80), dy = y - fl.pos.y, v = pushFor(top) * (dy > 9 && d < 70 ? 0.25 : 1), f = Math.cos(b)
    st.yaw = lerp(st.yaw, d > 26 ? clamp(b * 1.3, -0.8, 0.8) : 0, k); st.fwd = lerp(st.fwd, (d > 26 ? Math.max(0, f) : f) * v, k); st.right = lerp(st.right, Math.sin(b) * v * (d > 26 ? 0.5 : 1), k); if (this.mayGo(dy)) st.up = lerp(st.up, clamp(dy * 0.07, -0.4, 0.6), k)
  }
  bridgeTurn = 0
  private coach(dt: number, st: Stick) {
    this.bridgeTurn = 0
    if (this.action?.icon === 'lamp') {
      this.op = this.action.ready() ? 'act' : ''
      this.coachLv = 0
      return
    }
    const raw = this.hand, fl = this.fl, win = this.winch, ga = this.goalNow, T = this.goalText, base = save.done.m1 ? 8 : 5, dn = this.can('ldown'); let k = '', q = 0, show = '', sink = 0, ceil = CEIL, yT = NaN, hov = false, hm = false
    if (this.mode === 'play' && this.deadT < 0 && !this.cineAt && !this.patient?.vf) {
      const d = ga ? hdist(ga, fl.pos) : 0, b = ga ? fl.bearingTo(ga) : 0, home = /回家|回基地|返回|降落|醫院|回來加油/.test(T), nv = this.wall ? null : this.nearestWaiting(), man = win.kind === 'man', scoop = !man && /舀/.test(T), pour = !man && /澆/.test(T), hoist = man && !this.action && (/圓圈/.test(T) || (!!nv && !!ga && hdist(nv.pos, ga) < 40)), near = this.action?.icon === 'raft' ? 17 : hoist ? 13 - 7 * smooth(base * 6, base * 18, this.age) : pour ? 5 : scoop ? 8 : home ? 6 : this.seeking && /找/.test(T) ? 35 : Math.max(30, this.goalR * 1.2)
      // 只用右拇指也玩得完：靠近要吊的人自己降到放得到索的高度，停在機坪上方放手就自己降落
      const aligned = !home || this.aligned(ga), calm = home && aligned && d < 6.5 && !this.landed && Math.hypot(fl.vel.x, fl.vel.z) < 2.2 && Math.abs(st.fwd) < 0.06 && Math.abs(st.right) < 0.06; this.restT = calm ? this.restT + dt : 0
      ceil = Math.max(140, ga ? ga.y + 60 : 0); if (ga && hoist && d < 60) { const y = Math.min(this.overMast(ga, ga.y + 21), ga.y + win.cap - 9); yT = y; if (dn) ceil = Math.min(y + 9, ga.y + win.cap - 4); else ceil = this.lid = Math.min(this.lid, Math.max(ga.y + win.cap + 12, fl.pos.y + 0.5)) /* 還沒學會下降：不替他降，只擋著別越飛越高 */; if (dn && d < 45) sink = clamp((fl.pos.y - (win.out ? ga.y + win.cap - 9 : y)) * 0.45, 0, 3) } else { this.lid = 999; if (dn && this.restT > 0.9) sink = 1.6 } if (sink < 0.15) sink = 0
      hov = hoist || scoop || pour || /停在/.test(T); hm = home; if (hov && !hoist && ga) yT = ga.y + (scoop ? 13 : 21); if (scoop && dn && d < 30) sink = clamp((fl.pos.y - yT) * 0.35, 0, 7)
      if (this.wall && ga && /岩壁/.test(T)) yT = ga.y + 1
      if (T === '起飛' || /拉高/.test(T) || (this.landed && /快飛走|快離開/.test(T)) || (this.landed && ga && d > 30) || (ga && !this.landed && !win.riders.length && d < 60 && fl.pos.y < ga.y + (hoist ? 6 : pour ? 13 : home ? -0.5 : -99)) || (scoop && ga && !win.out && d < 25 && fl.pos.y < 9 && !this.landed)) { k = 'lup'; q = -fl.pos.y }
      else if (this.landed) k = home && ga && !dn ? 'ldown' : ''
      else if (win.out && man && (this.action?.icon === 'raft' || (!ga && T === '吊起船上的人'))) { k = 'raise'; q = win.L }
      else if (this.action?.icon === 'raft' && this.rafts.length) k = ''
      else if (win.out && man && (this.winchFull || (win.riders.length && this.input.winchCmd <= 0) || T === '收回來')) { k = 'raise'; q = win.L }
      else if (win.out && hoist && ga && !win.riders.length && !win.onDeck && !this.near && ((win.pos.y < ga.y - (/圓圈/.test(T) ? 0.3 : 1.5) && hdist(win.pos, ga) < 40) || (win.inWater && hdist(win.pos, ga) > 11 && win.L > fl.pos.y - ga.y + 1))) { k = 'raise'; q = win.L } // 掉到船邊的水裡，或索太長漂遠了：先收高，回到機身下面
      else if (win.out && man && ga && d > 45) { k = 'raise'; q = win.L } // 要飛去別的地方了，索還拖在外面
      else if (/快離開|快飛走/.test(T) && !this.landed) { k = 'away'; q = -hdist(fl.pos, this.danger()); show = ga ? 'rdir' : 'rfwd'; ceil = CEIL }
      else if (this.chart && !this.light && !this.can('light')) k = 'light'
      else if (this.irNeed && !this.ir) k = 'ir'
      else if (this.ir && this.irNeed && !this.can('look')) k = 'look'
      else if (this.wall && ga && d < 30 && Math.abs(fl.pos.y - ga.y) > 16) { k = fl.pos.y > ga.y ? 'ldown' : 'lup'; q = Math.abs(fl.pos.y - ga.y) } // 到岩棚旁邊了，但太高或太低，還貼不上去
      else if (this.wall && ga && d < 30 && Math.hypot(fl.vel.x, fl.vel.z) > (this.soft ? 11 : 7)) { k = 'slow'; show = 'release'; q = Math.hypot(fl.vel.x, fl.vel.z) }
      else if ((scoop || hoist) && ga && d <= near && !win.out && Math.hypot(fl.vel.x, fl.vel.z) >= 8.5) { k = 'slow'; show = 'release'; q = Math.hypot(fl.vel.x, fl.vel.z) } // 衝太快，吊桶放不出來
      else if (this.wall && ga && !this.wall.cap && d <= 30) { k = 'go'; show = 'rdir'; q = d } // 高度、速度都對了，還差一點才吸得上岩壁：繼續往標記推
      else if (ga && this.action?.icon === 'raft' && d < 30 && fl.pos.y >= 58) { k = 'ldown'; q = fl.pos.y } // 太高投不準：先降下來，按鈕才會亮
      else if (ga && this.action?.ready() && ((pour && hdist(ga, this.hitAt) < 6) || (/投/.test(T) && d < 18))) k = 'act'
      else if (!aligned && d < 3 && Math.abs(fl.fwd.z) > 0.32) {
        // 貼近橋心但輪胎跨出橋面，先轉到沿橋的方向。
        this.bridgeTurn = wrapPi((fl.fwd.x < 0 ? -1 : 1) * Math.PI / 2 - fl.heading)
        k = 'go'; show = 'lyaw'; q = Math.abs(this.bridgeTurn) * 5
      }
      else if (ga && (d > near || !aligned)) { k = 'go'; q = d / 4 + Math.abs(b) * 5 /* 轉過去也算有進展 */; show = d > 45 && Math.abs(b) > (this.hud.les.want === 'lyaw' ? 0.25 : 0.5) ? 'lyaw' : hoist && !this.soft && d < 32 && Math.hypot(fl.vel.x, fl.vel.z) > 6 ? 'release' : 'rdir' }
      else if (ga && (home || (scoop && fl.pos.y > yT + 3.5) || (hoist && !win.riders.length && fl.pos.y - ga.y > win.cap - (win.out ? 2 : 8)))) { k = 'ldown'; q = fl.pos.y }
      else if (ga && hoist && (!win.out || (!win.inWater && (!win.onDeck || (/圓圈/.test(T) && hdist(win.pos, ga) > 5)) && !this.near && win.L < win.cap - 0.1))) { k = 'lower'; q = -win.L }
    }
    this.op = (show || (k === 'go' || k === 'away' ? 'rfwd' : k)) as Op; if (!k && this.patient?.vf) this.op = 'release'
    if (k === 'go' && !this.landed && this.can('rfwd')) { if (save.done.m1 && !save.tips.map && !this.can('map') && this.elapsed > 2 && ga && hdist(ga, fl.pos) > 110) { this.op = 'map' }  }
    const soft = this.soft; if (!soft) { sink = 0; ceil = CEIL; yT = NaN; hov = hm = false } // 進階、硬派：只示範，不幫忙
    const stepChanged = T !== this.ak || this.lastAboard !== this.aboard || this.lastRiders !== win.riders.length
    if (stepChanged) { this.ak = T; this.lastAboard = this.aboard; this.lastRiders = win.riders.length; this.age = 0; this.goalSince = this.time } else if (k) this.age += dt; const far = ga ? hdist(ga, fl.pos) : 0, tired = soft ? smooth(base * 6, base * 18, this.age) : 0
    if (tired && still(k) && far < 45) { const m = 1 - 0.6 * tired; st.up *= m; st.yaw *= m; st.fwd *= m; st.right *= m } // 一直亂推的小小孩：手勁變小，機身比較穩
    if (stepChanged || k !== this.ck) { this.ck = k; this.cq_ = q; this.helpT = this.helpW = 0 /* 上一步的代做不能帶到下一步 */; if (!this.input.mine) this.input.auto = 0; this.stuck = tired ? Math.min(this.stuck, base * 2.5) : 0 } else if (this.helpT > 0) { this.cq_ = Math.min(this.cq_, q); this.stuck += dt } else if (q < this.cq_ - 1) { this.cq_ = q; if (far > 60) this.age = 0; if (tired) this.stuck += dt; else this.stuck = 0 } /* 卡很久的人來回晃也會有「進展」，不能一直重新計時 */ else if (k) this.stuck += dt
    if (Math.max(Math.abs(st.up), Math.abs(st.yaw), Math.abs(st.fwd), Math.abs(st.right)) > 0.1 || this.input.winch) this.helpN = 0 // 人還在；都沒人碰就幫三次為止
    if (soft && this.stuck > base * 3 && this.helpN < 3 && !(this.drift && k === 'go') && this.can(k === 'go' || k === 'away' ? 'rfwd' : (k as Op)) && (k !== 'go' || this.can('lyaw'))) { this.helpN++; this.stuck = base * (1.4 + 1.1 * tired); this.helpT = 4.5 + 6 * tired }
    if (this.op && !this.can(this.op)) this.helpT = this.helpW = 0
    const manual = Math.max(Math.abs(raw.up), Math.abs(raw.yaw), Math.abs(raw.fwd), Math.abs(raw.right)) > 0.15 ||
      this.input.winch !== 0 || (this.input.mine && this.input.auto !== 0) || this.input.keys.has('q') || this.input.keys.has('e')
    if (!soft && manual) { this.helpT = this.helpW = 0; if (!this.input.mine) this.input.auto = 0 }
    if (this.op && (soft || !manual) && this.hud.les.takeHelp(this.op)) {
      this.aid = true
      if (this.op === 'ir') this.toggleIR()
      else if (this.op === 'release') st.up = st.yaw = st.right = st.fwd = 0
      else if (this.op === 'act' && this.action?.icon === 'raft') this.act()
      else if (k === 'lup' || k === 'ldown' || k === 'go' || k === 'lower' || k === 'raise') this.helpT = Math.max(this.helpT, 4.5)
    }
    if (!soft && this.helpT <= 0 && !this.input.mine) this.input.auto = 0
    if (this.helpT > 0) {
      this.aid = true; this.helpT -= dt; this.helpW = tired && (k === 'lower' || k === 'raise') ? (k === 'lower' ? 1 : -1) : 0; if (k === 'ir' && !this.ir) { this.toggleIR(); this.helpT = 0 } if (tired && still(k)) st.up = st.yaw = st.fwd = st.right = 0; if (k === 'lup') { if (soft) { this.climbY = (this.padAt?.p.y ?? fl.pos.y) + 15; this.climbT = 3 } else st.up = 0.65 } else if (k === 'lower' || k === 'raise') { if (!this.input.winch && !(this.input.mine && this.input.auto)) { this.input.auto = k === 'lower' ? 1 : -1; this.input.mine = false } } else if (k === 'ldown') { st.up = -0.6 } else if (k === 'away') { const b = fl.bearingTo(this.danger()); st.yaw = 0; st.up = 0.3; st.fwd = -Math.cos(b) * 0.8; st.right = -Math.sin(b) * 0.8 }
      else if (k === 'go' && ga) { const b = fl.bearingTo(ga), d = hdist(ga, fl.pos); st.up = 0; if (d > 45) { st.yaw = clamp(b * 1.4, -1, 1); st.fwd = Math.abs(b) < 0.7 ? clamp(d / 90, 0.25, 0.7) : 0; st.right = 0 } else { const s = clamp(d / 70, 0.16, 0.5); st.yaw = 0; st.fwd = Math.cos(b) * s; st.right = Math.sin(b) * s } }
    }
    if (soft && k === 'away' && this.age > 4 && this.can('rfwd')) this.helpT = Math.max(this.helpT, dt * 2) // 葉片要斷了：發呆超過四秒，機長自己飛開
    this.creep(dt, st, ga, hov, hm, yT, raw)
    { const s = this.dock(dt, st, ga, hov, hm, yT); if (s > 0) sink = s }
    if (this.drift && ga && win.out && win.kind === 'man' && !win.riders.length && hdist(ga, fl.pos) > 45 && this.can('raise')) this.grabW = -1 // 還沒到，先把索收好
    if (this.sit && this.soft && this.landed) st.up = st.yaw = st.fwd = st.right = 0 // 有人正在上機：停好別動
    if (win.kind === 'bucket' && this.mode === 'play' && !this.wantView && this.view !== 'cockpit') { const d = ga && win.out ? hdist(ga, fl.pos) : 999, v = d < (this.view === 'hoist' ? 46 : 26) ? 'hoist' : 'chase'; if (v !== this.view) this.setView(v) } // 飛的時候看前面，到了才看吊桶
    if (win.kind === 'bucket' && this.mode === 'play') { const slow = Math.hypot(fl.vel.x, fl.vel.z) < 8.5; this.grabW = !this.pail ? (win.out ? -1 : null) : win.out ? (win.L < win.cap - 0.05 ? 1 : 0) : slow && !this.landed && fl.pos.y > 8 ? 1 : 0 } // 吊桶自己放、自己收，玩家只管飛和放水
    if (this.grabW && win.kind === 'man') this.aid = true; fl.sink = sink; fl.ceil = ceil; this.coachLv = this.stuck > base * 2 ? 2 : this.stuck > base ? 1 : 0
  }
  // ---- 每幀 ----
  private resting = false
  private titleDt = 0
  frame() {
    if (document.hidden || this.held || this.blind) return
    if (this.mode === 'title' && !this.pace.uncap) {
      this.titleDt += this.pace.dt
      if (this.titleDt < .031) return
      this.pace.dt = this.titleDt
    }
    this.titleDt = 0
    const rest = this.mode === 'pause' || !!this.parked || this.hud.mapOn || this.hud.turned
    if (rest && this.resting) return
    if (this.refineOnFlight && !rest && this.mode === 'play' && this.input.enabled && !this.hud.root.inert) {
      this.refineOnFlight = false
      requestAnimationFrame(() => { void mats.refine(); void this.env.refine() })
    }
    this.resting = rest
    const t0 = performance.now(), raw = this.pace.dt, dt = clamp(raw, 0.001, 0.05); if (this.prepared && this.mode === 'title') this.preview(dt); else if (!rest) { this.slowT -= dt; if(!this.pilot?.pauseFrame(dt)) this.sim(this.slowT > 0 ? dt * 0.35 : dt) } if (!this.blind) { this.chill(); this.scene.render() }
    if (this.mode === 'play' && !this.blind && !this.hud.mapOn && !this.hud.turned && this.pace.watch(performance.now() - t0)) this.tune()
  }
  /** 材質的數值整場幾乎不變：平常凍住，每格只送燈和鏡頭。天候、燈、熱像、塗裝一變就解凍幾格，重新送一次 */
  private cold = false; private cw = 4; private ch = [0, 0, 0, 0, 0]; /** 直接改了材質的值就加一 */ matV = 0
  /** 解凍：燈或天候要換之前叫一次，之後五格都重新算 */
  private thaw() { this.cw = 5; if (this.cold) { this.cold = false; for (const m of this.scene.materials) if (m.isFrozen) m.unfreeze() } }
  private chill() {
    const s = this.scene, e = this.env, k = this.ch, a = Math.round(s.environmentIntensity * 250), b = (e.light.shadowEnabled ? 1 : 0) + (this.fx.spot.isEnabled() ? 2 : 0) + (e.fill.isEnabled() ? 4 : 0) + (this.ir ? 8 : 0) + (this.view === 'cockpit' ? 16 : 0), c = s.environmentTexture?.uniqueId ?? 0, d = s.materials.length
    if (k[0] !== a || k[1] !== b || k[2] !== c || k[3] !== d || k[4] !== this.matV) { k[0] = a; k[1] = b; k[2] = c; k[3] = d; k[4] = this.matV; this.thaw() }
    else if (!this.cold && --this.cw <= 0) { this.cold = true; const live = this.heli.live; for (const m of s.materials) if (m !== live && (m instanceof PBRMaterial || m instanceof ShaderMaterial)) m.freeze() }
  }
  /** 照節奏器的決定調整畫面；記住結果，下次直接從這裡開始 */
  private tune() {
    const p = this.pace; this.setRatio(this.rb * (p.eco ? 0.74 : p.scale)); this.fx.thin = p.cut > 1 ? 0.5 : 1; if (this.sg) this.shadowRate(p.cut > 0 || p.eco ? 0 : 2)
    if (p.uncap || p.eco) return; const r = +p.scale.toFixed(2); if (save.res !== r || save.auto !== p.cut) { save.res = r; save.auto = p.cut; store() }
  }
  /** 陰影每兩格更新一次；0＝清空後不再更新（材質不變，不會重編著色器） */
  private shadowRate(n: number) { const m = this.sg!.getShadowMap()!; if (n === this.shRate) return; this.shRate = n; m.getCustomRenderList = n ? (null as any) : () => []; m.refreshRate = n; m.resetRefreshCounter() }
  private fxState = { heli: V(), heliVel: V(), agl: 0, up: V(), lens: 0, cockpit: false, spotPos: V(), spotAng: 0, spotPow: 0, rpm: 0 }
  private soundState = { rpm: 0, power: 0, speed: 0, wind: 0, agl: 0, hs: 0, rain: 0, inside: false, winch: 0, alarm: 0, duck: 1 }
  private halos(t: number) {
    const e = this.env
    for (const b of this.beads) { b.h.p.set(b.at.x, b.at.y + 1.1, b.at.z); const k = b.i < 0 ? t % 1.1 : (((t * 0.8 - b.i * 0.075) % 1) + 1) % 1; b.h.i = this.ir ? 0 : k < 0.16 ? 6 : 0.9 }
    const dark = e.w.sunI < 1.2 ? 1 : 0.18; for (const l of this.lamps) { (l as any).b ??= l.h.i; if (this.ir || !l.node.isEnabled()) { l.h.i = 0; continue } const matrix = l.node.getWorldMatrix(); if (matrix.updateFlag !== l.matrixVersion) { l.matrixVersion = matrix.updateFlag; Vector3.TransformCoordinatesToRef(l.l, matrix, l.h.p) } l.h.i = (l as any).b * dark * (l.node === this.heli.root && l.l.x === 0 ? (t % 1.2 < 0.12 ? 2 : 0) : 1) }
    if (this.ir) this.heli.ghost(true, this.cam.globalPosition); for (const { v, h } of this.warm) { const p = 0.5 + 0.5 * Math.sin(this.time * 7 + v.pos.x); h.i = 1.1 + 1.7 * p; h.size = 1.6 + 1.8 * p; h.px = 0.026 + 0.030 * p; h.on = v.state === 'wait' || v.state === 'hook'; h.p.set(v.pos.x, v.pos.y + (v.ship ? 1.1 : 1.62) + 0.55 * Math.max(h.size * 0.5, h.px * Vector3.Distance(this.cam.globalPosition, v.pos)), v.pos.z) }
  }
  private lookStart = NaN; private dragAngle = 0
  private syncPanel() {
    this.panelT = 0.12; const f = this.fl; this.heli.panel.show({ pitch: Math.asin(clamp(f.fwd.y, -1, 1)), roll: Math.asin(clamp(f.right.y, -1, 1)), speed: Math.hypot(f.vel.x, f.vel.z) * 1.944, alt: f.pos.y, power: f.power, fuel: this.fuel / this.fuelMax, heading: f.heading })
  }
  private frozenDirty = true
  resetLookLesson() { this.lookStart = NaN; this.dragAngle = 0; this.input.clearLook() }
  private frozenView(dt: number) {
    const i = this.input
    if (this.op === 'look') {
      if (this.view !== 'chase') { this.setView('chase'); this.wasHard = true; this.lookStart = NaN }
      const dx = i.look.dx
      this.camera(dt, this.time)
      const yaw = Math.atan2(this.camT.x - this.camP.x, this.camT.z - this.camP.z)
      if (!Number.isFinite(this.lookStart) || this.hud.les.want !== 'look') { this.lookStart = yaw; this.dragAngle = 0 }
      this.dragAngle += dx * 0.0042
      i.looked = Math.min(Math.abs(this.dragAngle), Math.abs(wrapPi(yaw - this.lookStart)))
    } else {
      this.resetLookLesson()
      if (!this.frozenDirty) return
      this.wasHard = this.view === 'chase' || (this.view === 'wall' && !this.wall)
      this.camera(0, this.time); this.heli.near(Vector3.Distance(this.cam.globalPosition, this.fl.pos), this.view === 'cockpit')
    }
    if (this.view === 'cockpit') this.syncPanel()
    this.frozenDirty = false
    this.halos(this.time); this.spot(); this.glow(0)
    this.fxState.cockpit = this.view === 'cockpit'
    this.fx.update(0, this.cam, this.fxState); this.ocean.update(this.cam.globalPosition, this.env)
  }
  private shRate = -1; private sndT = 0
  /** 換天候時著色器還在編譯：先不畫，免得新貼圖配到舊著色器 */ blind = false
  /** 推進一步世界（測試也會直接呼叫） */
  sim(dt: number) {
    // 第一次查圖或找人時，讓玩家能專心操作實際按鈕，不讓巡航、漂流和倒數帶走目標。
    if (!this.pilot && this.mode === 'play' && !this.blind && (this.op === 'map' || this.op === 'ir' || this.op === 'light' || this.op === 'look') && !this.can(this.op)) {
      Object.assign(this.hand, this.input.read())
      this.frozenView(dt)
      this.hud.update(dt, this, this.fl.pos.y - 1.96 - this.waves.height(this.fl.pos.x, this.fl.pos.z))
      return
    }
    this.frozenDirty = true; this.lookStart = NaN
    if (this.op === 'light' && this.hud.les.skipped('light') && !this.light) this.spotOn(true)
    this.time += dt; const t = this.time, w = this.waves, e = this.env, fl = this.fl, play = this.mode === 'play', st = this.input.read(), win = this.winch; this.input.stick = st; const hd = this.hand; hd.up = st.up; hd.yaw = st.yaw; hd.fwd = st.fwd; hd.right = st.right
    w.time += dt; const fwd = this.look_; this.cam.getDirectionToRef(FORE, fwd); { const ga = play && !this.homing ? this.goalNow : null; e.face = ga ? Math.atan2(ga.x - fl.pos.x, ga.z - fl.pos.z) : null } e.update(dt, fwd); if (this.mode === 'title' || this.mode === 'result') { st.up = st.yaw = st.fwd = st.right = 0 }
    if (this.deadT >= 0) { this.deadT += dt; if (this.deadT > 2.4 && play && this.mission!.kind === 'patrol') { this.step = null; this.cond = null; this.down = true; this.win() } else if (this.deadT > 2.4 && play) { this.mode = 'result'; this.hud.result(this, { ok: false, why: this.failWhy, stars: 0, money: 0, t: t - this.start, saved: this.aboard, total: this.mission!.total }) } }
    const wreck = this.deadT >= 0 && this.hp <= 0
    let agl = 0, gp = -99
    const pilot=(play || !!this.offshore?.finale || !!this.eye?.finale) && !this.homing ? this.pilot : null
    if(pilot)pilot.step(dt)
    if (this.sling || this.wash) {
      if (play) (this.wash ?? this.sling)!.step(dt)
      else if(this.mode==='result' && this.wash?.finale && !this.wash.snow)this.wash.floatRafts(dt)
      this.zoneTick(dt); this.valleyTick(dt)
      agl = fl.pos.y - (this.wash?.floor ?? w.level) - 1.96
    } else {
    let cmd=0
    if(!pilot){
    // 絞車
    this.aid = false; if (win.out && win.kind === 'man' && play && save.assist === 0 && this.deadT < 0 && !this.ride && this.can('raise')) { // 「輕鬆」：離開現場、或扣好人卻一直沒收，機工長自己收索
      const ga = this.goalNow, away = !this.near && !win.riders.length && Math.hypot(st.fwd, st.right) > 0.6 && (!ga || hdist(ga, fl.pos) > 45); this.leaveT = away || (win.riders.length && !this.input.winch) ? this.leaveT + dt : 0; if (this.leaveT > (away ? 1.4 : 9) && !this.input.winch) { this.input.auto = -1; this.input.mine = false } } else this.leaveT = 0
    if (this.input.auto && play) { const nv = this.near; if (this.input.auto > 0 ? win.out && win.kind === 'man' && (win.onDeck || win.inWater || this.winchFull || this.hold > 0 || win.L >= win.cap - 0.05 || (nv && win.pos.y < nv.pos.y + 1.15)) : !win.out) this.input.auto = 0 }
    const requested = play && this.deadT < 0 && !this.homing ? this.grabW ?? ((this.helpT > 0 && this.helpW) || this.input.winchCmd) : 0; cmd = requested > 0 && (this.action?.icon === 'lamp' || this.action?.icon === 'raft' || this.winchFull) ? 0 : requested; this.reel = cmd; if (cmd > 0 && !win.out) { const was = this.input.auto; this.input.auto = 0; const agl = fl.pos.y - w.height(fl.pos.x, fl.pos.z); if (Math.hypot(fl.vel.x, fl.vel.z) > 9) this.hint('先停'); else if (this.landed || agl < 5) this.hint('再飛高'); else if (Math.hypot(fl.pos.x, fl.pos.z) < 130 && isleH(fl.pos.x, fl.pos.z) > 4) this.hint('去海上'); else if (this.wall?.cap) this.hint('先離開'); else { this.input.auto = was; this.unseat(false); this.hoist(); win.setOut(true, this.hoistW); this.snd.clip(); if (win.kind === 'man' && this.view !== 'hoist' && !this.wantView) this.setView('hoist') } }
    if (win.out && cmd < 0 && win.L <= LMIN + 0.02) { this.topT += dt; if (win.steady > 0.3 || (save.assist === 0 && this.topT > 0.8)) this.stow(); else this.hint('太晃') }
    if (win.L > LMIN + 0.05) this.topT = 0
    }
    this.zoneTick(dt); this.valleyTick(dt); if (this.farm?.root.isEnabled()) this.farmTick(dt); for (const s of this.ships) { if (!s.float) continue; s.update(dt, w); if (!s.slots.length) continue; const c = Math.cos(s.heading), n = Math.sin(s.heading), l = s.spec.L * 0.42, i = s.slots[0]; if (s.spec.L > 10) { this.bowSpray(s, n, c, dt); this.deckWash(s, n, c, dt) } this.ocean.setObj(i, s.pos.x - n * l, s.pos.z - c * l, s.pos.x + n * l, s.pos.z + c * l, s.spec.B * 0.42, clamp(0.55 + e.w.hs * 0.12) * clamp(1.6 - s.sink / 24), s.foamW, clamp(1.4 - s.sink / 14)) }
    if(pilot){
      for(const ship of this.ships)if(ship.float)ship.place()
      this.cruise=false
      gp=this.ground()
      agl=fl.pos.y-1.96-Math.max(gp,w.height(fl.pos.x,fl.pos.z))
      const wasLanded=this.landed
      this.landed=!!this.padAt && Math.abs(fl.pos.y-gp-1.96)<.3 && fl.vel.length()<1.3
      if(this.landed && !wasLanded){this.landErr=hdist(fl.pos,this.padAt!.p);this.snd.touch()}
      this.hoist()
      if(!win.out && pilot.work)this.unseat(false)
      if(pilot.cable(this.hoistW,dt))this.stow()
      if(this.goalText==='回家' && this.landed)this.homeDone=true
      // 單桿不推進 Havok，不能讓未消耗的力逐格累積。
    }else{
    if (this.input.auto && !this.input.mine) this.aid = true; if (this.cruise) { const ga = this.goalNow; if (!play || !ga || this.landed || save.assist > 1 || !this.can('rfwd') || hdist(ga, fl.pos) < 170 || Math.max(Math.abs(st.up), Math.abs(st.yaw), Math.abs(st.fwd), Math.abs(st.right)) > 0.12) this.cruise = false; else { this.aid = true; st.fwd = 0.75; st.yaw = clamp(fl.bearingTo(ga) * 1.2, -0.6, 0.6) } } // 開場已經朝目標飛，手一碰就交給玩家
    if (this.ir && play) { this.irOff = this.irNeed ? 0 : this.irOff + dt; this.irLong += dt; if (this.irOff > 2 || (this.irLong > 25 && this.can('look'))) this.toggleIR() } // 找到了、離開了、或掃很久都沒東西：自己切回一般畫面
    if (this.relax) { /* 剛離開岩壁：手指還推著往牆的方向，先不理，鬆過一次再接回來 */ if (Math.hypot(st.right, st.fwd) < 0.12) this.relax = false; else st.right = st.fwd = 0 } win.fast = this.ride ? 1.8 : 1; this.op = ''; if (this.homing) this.homeTick(dt, st); else if (this.ride && play) this.rideTick(dt, st); else if (play && this.deadT < 0 && this.wall?.tick(dt, st)) { this.coachLv = 0; this.op = this.wall!.done ? 'rout' : 'rwall'; if (this.wall!.helping) this.aid = true; this.low = Math.max(this.low, 0.4) } else this.coach(dt, st); if (this.relax && play) this.op = 'release' /* 剛離開岩壁：要先放開右搖桿才推得動 */; { const W = this.wall; this.hud.wall(!!W?.cap && !W.done, !!W?.on, !!W && W.slipping, W?.lo, W?.hi) } if ((this.mimT -= dt) < 0) { this.mimT = 0.066; this.input.mimic(this.aid && play ? st : null) } /* 遊戲在幫忙飛：沒人按的搖桿自己動，看得出是誰在推 */
    { const ga = this.goalNow, idle = Math.abs(st.yaw) < 0.05 && Math.abs(st.right) < 0.15 && st.fwd > 0.4; this.guideT = idle ? this.guideT + dt : 0; fl.guide = play && save.assist === 0 && this.can('lyaw') && ga && this.guideT > 0.8 && hdist(ga, fl.pos) > Math.max(55, this.goalR * 1.3) ? clamp(fl.bearingTo(ga) * 0.9, -0.5, 0.5) : 0 }
    { const nv = play && save.assist === 0 && (win.out ? win.kind === 'man' && !win.riders.length : true) ? this.near ?? this.nearestWaiting() : null, q = nv ? nv.pos : play && save.assist === 0 && win.out && win.kind === 'man' && !win.riders.length ? this.goalNow : null, dx = q ? q.x - this.hoistW.x : 0, dz = q ? q.z - this.hoistW.z : 0, l = Math.hypot(dx, dz); if (l < 15) fl.pull.set(dx, 0, dz); else fl.pull.setAll(0) }
    // 物理子步
    const n = Math.max(1, Math.ceil(dt * 60 - 0.15)), h = dt / n, pe = this.scene.getPhysicsEngine() as any; gp = this.ground()
    const dk = win.out ? this.nearShip(win.pos) : null; for (let i = 0; i < n; i++) {
      fl.pos.copyFrom(this.heli.root.position); fl.q.copyFrom(this.heli.root.rotationQuaternion!); const seaH = w.height(fl.pos.x, fl.pos.z), g = Math.max(seaH, gp); agl = fl.pos.y - 1.96 - g; fl.parked = gp > 2 && agl < 1.15 && st.up < 0.12 && this.climbT <= 0 && Math.hypot(fl.vel.x, fl.vel.z) < 4; if (win.out) this.hoist(); fl.extLoad.copyFrom(this.load).addInPlace(this.avoid)
      const eng = (this.fuel > 0 ? 1 : 0.42) * (1 - 0.22 * smooth(0.5, 1, this.salt)) * (wreck ? 0 : 1); fl.step(h, st, (play || this.deadT >= 0) && !this.homing && !this.wall?.cap ? save.assist : 0, e.wind, e.gust, agl, eng, this.body)
      const sub = seaH + 0.05 - (fl.pos.y - 1.96); if (sub > 0) { const v = fl.vel, k = clamp(sub / 2); v.y += (9.81 * 1.25 * clamp(sub / 1.9) - v.y * 2.2 * k) * h; v.x -= v.x * 1.5 * k * h; v.z -= v.z * 1.5 * k * h; this.body.setLinearVelocity(v); if (play && !wreck) { if (this.low <= 0) { this.low = 0.8; this.damage(9 + Math.max(0, -v.y) * 5, '機身被浪打中'); this.fx.splash(V(fl.pos.x, seaH, fl.pos.z), 40, 8); this.snd.splash(1.2) } if (sub > 2.3) this.crash('掉進海裡') } }
      if (win.out) win.step(h, this.hoistW, this.hoistV, cmd, w, e.wind, e.gust, this.ocean.wash.z, this.load); else this.load.setAll(0); this.debris?.step(w, e.wind); this.crate?.step(w, e.wind); this.lastV.copyFrom(fl.vel); for (const s of this.ships) if (s.float) s.sub((i + 1) / n); pe._step(h); this.body.getLinearVelocityToRef(fl.vel); fl.pos.copyFrom(this.heli.root.position); if (win.out || i === n - 1) this.hoist(); if (win.out) win.post(h, this.hoistW, e.wind, t, dk?.vel ?? null, w)
      const dv = Vector3.Distance(this.lastV, fl.vel); if (dv > (gp > 2 && agl < 1.6 ? 3.4 : 1.9) && play && !wreck && this.low <= 0) { this.low = 0.6; this.damage((dv - 1.2) * 11 * (hasFac('shop') ? 0.75 : 1), '機身碰撞'); this.snd.thud(1); if (this.hp <= 0) this.crash('撞壞了') }
    }
    for (const s of this.ships) if (s.float) s.place(); this.low -= dt; this.heli.root.computeWorldMatrix(true); fl.q.copyFrom(this.heli.root.rotationQuaternion!); fl.axes(); const was = this.landed; this.landed = agl < 0.35 && fl.vel.length() < 1.2 && gp > 2 && (!this.padAt?.halfWidth || this.overPad(this.padAt)); if (this.landed && !was && play && this.padAt) { this.landErr = hdist(fl.pos, this.padAt.p); if (this.time > 3) { this.snd.touch(); if (this.landErr < 1.5) this.hud.pop('◎') } }
    }
    this.acc = damp(this.acc, Math.hypot(fl.vel.x - this.lv.x, fl.vel.y - this.lv.y, fl.vel.z - this.lv.z) / Math.max(dt, 1e-3), 4, dt); this.lv.copyFrom(fl.vel)
    if (play && this.deadT < 0) this.rules(dt, agl)
    }
    this.sweepT -= dt; if (this.sweepT < 0) { this.sweepT = 1.5; this.sweep() } if (this.npcs.length || this.rafts.length) this.crew(dt, t); if (this.pail || this.fire.pour) this.dumpTick(dt); this.fire.update(dt, this.cam.globalPosition); if (this.patient && play && this.deadT < 0) this.vitals(dt)
    // 人物
    for (const v of this.victims) v.update(dt, t, w, fl.pos, this.ocean.wash, 420); this.seatTick(dt, t); this.mateTick(dt, t); if (win.out) win.render(dt, t, this.cam.globalPosition, fl.heading); this.debris?.render(); this.crate?.render(); if (this.raft) { const s = w.sample(this.raft.position.x, this.raft.position.z); this.raft.position.y = s.h; Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly, T3(s.nx, s.ny, s.nz), this.raft.rotationQuaternion!) }
    for (let i = this.flares.length - 1; i >= 0; i--) { const f = this.flares[i]; f.t += dt; f.v.y += (f.t < 1.6 ? -9 : -f.v.y * 2 - 5) * dt; if (f.t > 1.6) { f.v.x = damp(f.v.x, e.wind.x * 0.35, 1, dt); f.v.z = damp(f.v.z, e.wind.z * 0.35, 1, dt) } f.p.addInPlaceFromFloats(f.v.x * dt, f.v.y * dt, f.v.z * dt); f.h.p.copyFrom(f.p); f.h.i = (f.t < 1 ? 2.5 : 5) * (0.8 + 0.2 * Math.sin(t * 40)) * smooth(17, 14, f.t); if (f.t > 17) { this.fx.removeHalo(f.h); this.flares.splice(i, 1) } }
    this.tick?.(dt); this.advance(); if(this.mode==='play')this.pilot?.focus(); this.camera(dt, t); this.heli.update(dt, t, e.w.rain > 0.1); this.spot(); const ns = this.cam.globalPosition
    this.halos(t); this.glow(dt); const inside = this.view === 'cockpit' && this.mode === 'play'; this.heli.near(Vector3.Distance(this.cam.globalPosition, fl.pos), inside); const fx = this.fxState
    fx.heli = fl.pos; fx.heliVel = fl.vel; fx.agl = this.wash?.snow ? agl : fl.pos.y - 1.96 - w.height(fl.pos.x, fl.pos.z); fx.up = fl.up
    fx.lens = this.mode === 'title' || this.cineAt ? 0 : 1; fx.cockpit = inside; fx.rpm = this.heli.rpm
    fx.spotPos = Vector3.TransformCoordinatesToRef(SPOT, this.heli.root.getWorldMatrix(), this.cp0)
    fx.spotAng = (13 + save.up.light * 2.2) * DEG; fx.spotPow = 1 + save.up.light * 0.55
    this.fx.update(dt, this.cam, fx); this.ocean.update(ns, e)
    this.ocean.heliShadow.set(fl.pos.x - e.sunDir.x / e.sunDir.y * fl.pos.y, fl.pos.z - e.sunDir.z / e.sunDir.y * fl.pos.y, 6.8, e.w.sunI > 2 ? clamp(1.2 - fl.pos.y / 130) : 0)
    this.base?.light(this.dark, e.tone); if (this.sg) { const f = this.ships.length && win.out ? win.pos : fl.pos, L = this.env.light, d = Vector3.Distance(f, fl.pos), c = d > 18 ? 18 / d : 1; L.position.set(fl.pos.x + (f.x - fl.pos.x) * 0.5 * c + e.sunDir.x * 70, fl.pos.y + (f.y - fl.pos.y) * 0.5 * c + e.sunDir.y * 70, fl.pos.z + (f.z - fl.pos.z) * 0.5 * c + e.sunDir.z * 70); const on = e.w.sunI > 0.5; if (L.shadowEnabled !== on) L.shadowEnabled = on }
    if (inside && (this.panelT -= dt) < 0) this.syncPanel()
    this.snd.home = this.mode === 'title' || this.mode === 'result'; this.sndT += dt; if (this.sndT > 0.045) { const dt = this.sndT; this.sndT = 0; const audio = this.soundState
      audio.rpm = this.mode === 'load' ? 0 : this.heli.rpm * (wreck ? Math.max(0, 1 - this.deadT) : 1); audio.power = fl.power; audio.speed = fl.vel.length(); audio.wind = e.wind.length() + e.gust.length(); audio.agl = agl; audio.hs = w.hs; audio.rain = e.w.rain; audio.inside = inside; audio.winch = win.out && win.speed !== 0 ? Math.sign(win.speed) : 0; audio.alarm = play && this.deadT < 0 ? (this.rotorWarn > 0.8 || (agl < 3.2 && !this.landed && fl.vel.y < 1 && gp < 2) ? 2 : this.fuel / this.fuelMax < 0.12 || this.rotorWarn > 0 ? 1 : 0) : 0; audio.duck = this.mode === 'result' ? 0.3 : 1; this.snd.update(dt, audio)
    }
    if (this.snd.music && play) { const crit = this.timer ? clamp(1 - (this.timer - t) / 200) : 0, base = e.w.sunI > 2 ? 0.3 : 0.45; this.snd.music.intensity = Math.max(base + (win.out ? 0.18 : 0) + crit * 0.4, (this.mission?.id === 'm4' && !this.groups.length && this.timer) || (this.mission?.id === 'm6' && this.timerName === '油槽爆炸' && this.timer) ? 1 : 0) }
    this.hud.update(dt, this, agl)
  }
  /** 山谷：河在流、水位漲、換成山谷的水深圖 */
  private valleyTick(dt: number) {
    const v = this.valley, w = this.waves, on = !!v && v.root.isEnabled(), p = this.mode === 'play' ? this.fl.pos : this.cam.globalPosition, near = on && inValley(p, 260); this.ocean.useMap(near ? 2 : 1); if (!on || !v) { if (w.flow) w.still(); return }
    const k = damp(w.flow, near ? (this.env.w.rain > 0.3 ? 1 : 0.6) : 0, 1.5, dt); w.flow = k < 0.01 ? 0 : k; w.level = damp(w.level, near ? this.flood : 0, 0.8, dt); w.fz += dt * 3.4 * w.flow; if (w.fz > 640) w.fz -= 640; v.flow(dt, w, this.cam.globalPosition, this.env, this.ocean, this.time, this.mission?.id==='m8'||this.mission?.id==='m11')
  }
  /** 山谷裡：機身別撞山。「輕鬆」自己爬高、自己讓開；其他難度撞到就是撞到 */
  private hillT = 0; private hillY = -99; private crag(easy: boolean, floor: number, spd: number) {
    const v = this.valley!, p = this.fl.pos, vel = this.fl.vel, w = this.wall, hug = !!w && (w.cap || (Math.hypot(p.x - w.tgt.x, p.z - w.tgt.z) < 34 && Math.abs(p.y - w.tgt.y) < 24)); if (hug) return w!.cap ? -99 : Math.max(0, v.land.h(p.x, p.z)) + 6
    this.hillT -= this.hillStep; if (this.hillT < 0) { this.hillT = 0.1; let y = v.land.h(p.x, p.z); for (const q of [0.8, 1.7, 2.6]) y = Math.max(y, v.land.h(p.x + vel.x * q, p.z + vel.z * q) - (q - 0.8) * 3); this.hillY = y }
    const hub = p.y + 2.5; for (let i = 0; i < 8; i++) { const { x, z } = rotorDirs[i]; for (let r = 9; r <= 17; r += 8) { const h = v.land.h(p.x + x * r, p.z + z * r); if (h < hub - 0.8) continue; const d = r - ROTOR_R; if (save.assist < 2) { /* 「進階」也會讓一點，但不會自己爬高 */ const vi = vel.x * x + vel.z * z, k = clamp((vi + 1.2 - 0.3 * d) * 2, 0, 9) * (easy ? 1 : 0.6); this.avoid.x -= x * k; this.avoid.z -= z * k; if (easy && spd > 3 && vi > 1 && h - hub < 26) { this.climbY = Math.max(this.climbT > 0 ? this.climbY : 0, h + 7); this.climbT = 1.2 } } if (r < 10) this.rotorWarn = Math.max(this.rotorWarn, clamp((h - hub + 3) / 5)); break } }
    if (!easy) { this.scrape -= this.hillStep; for (let i = 0; i < 6; i++) { const { x, z } = scrapeDirs[i]; if (v.land.h(p.x + x * 6.6, p.z + z * 6.6) <= hub) continue; if (vel.x * x + vel.z * z > 7) { this.crash('旋翼撞到山壁'); break } /* 慢慢擦到：彈開、受一點傷，不會一碰就墜機 */ { const k = vel.x * x + vel.z * z + 3.4; if (k > 0) this.push(-x * k, Math.max(0, 0.8 - vel.y), -z * k) } /* 補到「每秒往外 3.4 公尺」為止，碰幾格都一樣，不會越彈越快 */ if (this.scrape < 0) { this.scrape = 1.2; this.damage(12, '旋翼擦到山壁'); this.shakeBy(0.9); this.snd.thud(0.8) } break } if (!this.padAt && v.land.h(p.x, p.z) > p.y - 1.6) this.crash('撞到山') }
    return easy && !this.padAt ? Math.max(floor, this.hillY + 9) : floor
  }
  /** 離開岩壁後，右搖桿要先鬆開一次 */ relax = false; private hillStep = 0.02; private scrape = 0
  /** 給機身一個推力（離開岩壁、浪頭掀起） */ push(x: number, y: number, z: number) { const v = this.fl.vel; v.x += x; v.y += y; v.z += z; this.body.setLinearVelocity(v); this.lastV.copyFrom(v); this.low = 0.6 }
  /** 借用的暫存向量（用完就丟） */ v3(x: number, y: number, z: number) { return T3(x, y, z) }
  /** 跑到艙門的人：抓住門框爬進來、坐到長椅上 */
  hop(n: Npc, name?: string) { const i = this.npcs.indexOf(n); if (i >= 0) this.npcs.splice(i, 1); n.to = null; this.seat(n.h, this.seats.filter((s) => s.h !== this.winch.man).length, true); if (name) { this.take(name); this.buzz(30) } this.snd.clip() }
  private overPad(q: Pad) {
    const p = this.fl.pos
    if (!q.halfWidth) return hdist(p, q.p) < q.r
    const dz = p.z - q.p.z
    if (Math.abs(p.x - q.p.x) >= q.r || Math.abs(dz) >= q.halfWidth) return false
    // 紅橋半寬 4.3。兩側輪胎沿橋寬的最大投影，含胎寬與半徑（heli/model）。
    const { right, up, fwd } = this.fl
    const side = Math.abs(right.z), radial = Math.hypot(fwd.z, up.z)
    return Math.abs(dz + 3.85 * fwd.z - 1.70 * up.z) + 0.13 * side + 0.17 * radial + 0.065 <= 4.3 &&
      Math.abs(dz - 1.4 * fwd.z - 1.62 * up.z) + 1.36 * side + 0.245 * radial + 0.095 <= 4.3
  }
  private aligned(at: Vector3 | null) {
    if (at) for (const q of this.pads) if (q.halfWidth && q.p.x === at.x && q.p.z === at.z) return this.overPad(q)
    return true
  }
  private ground() { const p = this.fl.pos; for (const q of this.pads) if (this.overPad(q) && p.y > q.p.y - 1) { this.padAt = q; return q.p.y } this.padAt = null; return -99 }
  /** 船頭劈浪：往下栽的時候打出水花 */
  private bowSpray(s: Ship, n: number, c: number, dt: number) { s.bowT -= dt; if (this.waves.hs < 1.6 || s.bowT > 0 || hdist(s.pos, this.fl.pos) > 260) return; const l = s.spec.L * 0.47, x = s.pos.x + n * l, z = s.pos.z + c * l, h = this.waves.height(x, z), b = s.toWorld(T3(0, s.deckY(l), l), T3()).y, k = clamp((h - b + s.spec.D * 0.62) / 2); if (k < 0.12) { s.bowT = 0.15; return } s.bowT = 1.6 + Math.random(); this.fx.splash(V(x, h + 0.4, z), Math.round(14 + 30 * k), 4 + 6 * k + s.spec.L * 0.03, 1); if (hdist(s.pos, this.fl.pos) < 90) this.snd.splash(0.5 * k) }
  /** 浪高過船舷：水花甩上甲板 */
  private deckWash(s: Ship, n: number, c: number, dt: number) { s.washT -= dt; if (s.washT > 0 || s.spec.L > 120 || this.waves.hs < 1.2 || hdist(s.pos, this.fl.pos) > 170) return; s.washT = 0.22; const lz = (Math.random() - 0.55) * s.spec.L * 0.8, sd = Math.random() < 0.5 ? -1 : 1, p = s.toWorld(T3(sd * s.half(lz), s.deckY(lz), lz), T3()), k = clamp((this.waves.height(p.x, p.z) - p.y + 0.7) / 1.8); if (k < 0.2) return; s.washT = 0.9 + Math.random() * 1.2; const q = -sd * (3 + 4 * k); this.fx.splash(V(p.x, p.y + 0.3, p.z), Math.round(10 + 26 * k), 2.5 + 3.5 * k, 0.9, c * q, -n * q); if (hdist(s.pos, this.fl.pos) < 80) this.snd.splash(0.35 * k) }
  private farmT = 0
  private farmTick(dt: number) { const F = this.farm!; F.turn(dt); if (F.slots.length < 3) return; this.farmT -= dt; if (this.farmT > 0) return; this.farmT = 0.5; const L = [...F.at].sort((a, b) => hdist(a, this.fl.pos) - hdist(b, this.fl.pos)); for (let i = 0; i < 3; i++) this.ocean.setObj(F.slots[i], L[i].x, L[i].z, L[i].x, L[i].z, 3.4, 0.9, 5, 0.8) }
  /** 配角走動、救生筏落水 */
  private crew(dt: number, t: number) {
    for (const n of this.npcs) { if (!n.h.root.isEnabled()) continue; const g = n.to?.(); if (g) { const dx = g.x - n.p.x, dz = g.z - n.p.z, l = Math.hypot(dx, dz); if (l < 0.5) { n.to = null; n.h.pose = n.idle; const f = n.done; n.done = null; f?.() } else { const s = Math.min(l, n.speed * dt); n.p.x += dx / l * s; n.p.z += dz / l * s; n.p.y = damp(n.p.y, g.y, 6, dt); n.h.pose = n.speed > 2 ? 'run' : 'stand'; n.yaw += clamp(wrapPi(Math.atan2(dx, dz) - n.yaw), -1, 1) * Math.min(1, dt * 8) } } if (!g && n.idle === 'wave' && n.h.pose === 'wave' && !this.wall && hdist(n.p, this.fl.pos) >= 170 && n.h.root.position.equals(n.p)) continue; n.h.root.position.copyFrom(n.p); Quaternion.RotationYawPitchRollToRef(n.yaw, n.h.pose === 'lie' ? -Math.PI / 2 : 0, 0, n.h.root.rotationQuaternion!); if (hdist(n.p, this.fl.pos) < 170) n.h.update(dt, t + (n.ph ?? 0)) }
    for (let i = this.rafts.length - 1; i >= 0; i--) { const r = this.rafts[i]; r.t += dt; r.v.y -= 9.81 * dt; r.v.x *= 1 - 0.25 * dt; r.v.z *= 1 - 0.25 * dt; r.p.addInPlaceFromFloats(r.v.x * dt, r.v.y * dt, r.v.z * dt); const h = this.waves.height(r.p.x, r.p.z); r.n.root.position.copyFrom(r.p); r.n.root.rotationQuaternion = Quaternion.RotationYawPitchRoll(r.t * 2, r.t * 3, 0); if (r.p.y < h) { this.rafts.splice(i, 1); this.fx.splash(V(r.p.x, h, r.p.z), 46, 7); this.snd.splash(1); r.n.root.scaling.setAll(1); r.n.pos.set(r.p.x, h, r.p.z); this.addShip(r.n, 0, 2.5); (r.n as any).born = this.time; this.onRaft?.(r.n, r.mine) } }
  }
  /** 吊桶放水：依落下時間推算落點，淋到的火就變小 */
  hitAt = V(); private aimT = 0; private pouring = false
  private dumpTick(dt: number) {
    const w = this.winch, on = w.out && w.kind === 'bucket'; if (!on) { if (this.fire.pour) this.fire.dump(w.pos, w.vel, 0); return } let near: Flame | null = null; for (const f of this.fire.list) if (!near || hdist(f.p, w.pos) < hdist(near.p, w.pos)) near = f; const y = near && hdist(near.p, w.pos) < 60 ? near.p.y : 0, h = Math.max(0, w.pos.y - 1 - y), tf = Math.sqrt(2 * h / 9.81) * 0.92; this.hitAt.set(w.pos.x + (w.vel.x * 0.9) * tf + this.env.wind.x * 0.04 * tf * tf, y, w.pos.z + (w.vel.z * 0.9) * tf + this.env.wind.z * 0.04 * tf * tf)
    { const q = this.soft && /澆/.test(this.goalText) ? this.goalNow : null; this.aimT = q && this.can('act') && !w.dumping && w.water > 0.4 && q.y < w.pos.y - 1 && hdist(q, this.hitAt) < 4.5 ? this.aimT + dt : 0; if (!this.pilot && this.aimT > 6) { this.aimT = 0; this.aid = true; this.act() } } /* 自己放過水之後，停在火的正上方卻沒按：機工長幫忙放 */ this.fire.dump(T3(w.pos.x, w.pos.y - 0.9, w.pos.z), w.vel, w.dumping ? 1 : 0); if (this.pouring && !w.dumping && this.mineAct && !this.wetT) this.hud.les.miss('water'); this.pouring = w.dumping; if (!w.dumping) return; const q = dt / 1.15; for (const f of this.fire.list) { if (f.k <= 0 || f.p.y > w.pos.y) continue; const d = hdist(f.p, this.hitAt); if (d > 8) continue; this.wetT += dt; if (f.smoke && this.mineAct && !this.hud.les.knows('act')) this.hud.les.got('water') /* 自己放的水真的淋到火才算學會 */; f.k = Math.max(0, f.k - q * 1.9 * clamp(1.45 - d / 8) * (5 / f.size)); if (Math.random() < dt * 14) this.fire.puff(f.p, 5); if (f.k <= 0.12) { f.k = 0; this.fire.puff(f.p, 34); this.snd.steam(); this.score += 80; this.hud.pop('✓', this.fire.alive ? `×${this.fire.alive}` : ''); this.buzz(40) } }
  }
  /** 病患生命跡象：飛得越粗魯掉得越快；心律不整時要穩住機身讓醫官電擊 */
  private vitals(dt: number) {
    const p = this.patient!, lv = crewLevel('medic'), tough = (hasFac('med') ? 0.8 : 1) * (1 - 0.04 * lv), g = this.acc, tl = this.fl.tilt, rough = this.jolt = Math.min(4, Math.max(0, g - 3) * 0.32 + Math.max(0, Math.hypot(this.fl.om.x, this.fl.om.z) - 0.42) * 3); // 巡航時機身本來就會前傾，只看加減速和晃動的快慢
     p.t += dt; p.hp = clamp(p.hp - dt * tough * (0.12 + rough * (save.assist ? 1 : 0.4) + (p.vf ? 0.9 : 0)), this.soft ? Math.min(30, p.hp) : 0, 100)
    if (p.vf) { const h = this.hand, neutral = (this.pilot?.task==='heart' && this.aid) || Math.max(Math.abs(h.up), Math.abs(h.yaw), Math.abs(h.right), Math.abs(h.fwd)) < 0.05, ok = neutral && g < 1.5 && tl < 0.16 && Math.abs(this.fl.vel.y) < 2.2; p.steady = clamp(p.steady + (ok ? dt : !this.soft ? -dt * 1.4 : neutral && this.can('release') ? dt * 0.3 : 0), 0, p.need); if (p.steady >= p.need) { p.vf = false; p.steady = 0; p.shocks++; p.hp = Math.min(100, p.hp + 14); this.snd.shock(); this.shake = 0.5; this.score += 150; this.buzz(80); this.hud.tick() } }
    p.beat -= dt; if (p.beat < 0) { p.beat = p.vf ? 0.23 : 60 / (78 + (100 - p.hp) * 0.6); this.snd.ecg(p.vf) } if (rough > 0.9 && !p.vf) this.hint('輕一點', true); if (p.hp <= 0) this.fail('沒能趕上')
  }
  private avoid = V(); private climbY = 0; private climbT = 0; private guideT = 0; private leaveT = 0; private liftT = 0; private topT = 0; private mimT = 0; private lid = 999; private stocked = false; private landT = 0; private landY = 0; vitals_ = 100; /** 病患現在感受到的粗魯程度 */ jolt = 0
  buzz(ms: number) { if (save.vib) try { navigator.vibrate?.(ms) } catch { /* 不支援 */ } }
  /** 吊掛儀上的目標：碰得到的人，沒有就最近一個還在等的 */ get reachNow() { return this.near ?? this.nearestWaiting() }
  private hm = new Matrix(); private look_ = V(); /** 吊索出口在世界裡的位置（介面用） */ get hoistAt() { return this.hoistW }
  private hoist() { const m = this.hm; Matrix.ComposeToRef(Vector3.OneReadOnly as Vector3, this.heli.root.rotationQuaternion!, this.heli.root.position, m); Vector3.TransformCoordinatesToRef(HOIST, m, this.hoistW); const r = this.hoistW.subtractToRef(this.heli.root.position, T3()), o = this.fl.om; this.hoistV.set(this.fl.vel.x + o.y * r.z - o.z * r.y, this.fl.vel.y + o.z * r.x - o.x * r.z, this.fl.vel.z + o.x * r.y - o.y * r.x) }
  /** 拉上來的人：從吊索拉進艙門、坐到長椅上，之後一直看得到 */
  private tq = new Quaternion(); private seats: { h: Human; t: number; a: Vector3; i: number; run?: boolean }[] = []; private viewT = 0
  private seat(h: Human, i: number, run = false) { const W = Matrix.Invert(this.heli.root.computeWorldMatrix(true)); this.seats.push({ h, t: 0, a: Vector3.TransformCoordinates(h.root.position, W), i, run }); h.root.rotationQuaternion ??= new Quaternion() }
  private unseat(all = true) { for (const s of this.seats) if (s.h === this.winch.man) s.h.root.setEnabled(this.winch.out); else if (all) s.h.dispose(); this.seats = all ? [] : this.seats.filter((s) => s.h !== this.winch.man) }
  private seatTick(dt: number, t: number) {
    if (this.viewT > 0 && (this.viewT -= dt) <= 0 && this.view === 'hoist' && !this.winch.out && !this.wantView) this.setView('chase')
    if(this.wash?.snow && this.wash.finale)return // 艙外會合由 WashView 排位
    if (!this.seats.length) return
    for (let i=this.seats.length-1;i>=0;i--) {
      const s=this.seats[i]
      if(s.i>2 && s.t>=1.2 && s.h!==this.winch.man){s.h.dispose();this.seats.splice(i,1)}
    }
    if (!this.aboard && this.seats.some((s) => s.t > 4)) { this.unseat(); return }
    const R = this.heli.root, W = R.getWorldMatrix(), near = Vector3.DistanceSquared(this.cam.globalPosition, this.fl.pos) < 900
    for (const s of this.seats) { const first = s.t === 0; s.t += dt; if (s.i > 2 && s.t > 1.2) { if (s.h.root.isEnabled(false)) s.h.root.setEnabled(false); continue } const p = T3(); Vector3.LerpToRef(s.a, T3(1.0, -0.86, 0.62), smooth(0, 0.5, s.t), p); Vector3.LerpToRef(p, T3(-0.55, -0.89, 1.3 - 0.72 * Math.min(2, s.i)), smooth(0.5, 1.15, s.t), p); s.h.pose = s.t < 0.42 ? (s.run ? 'step' : 'sling') : s.t < 0.95 ? 'kneel' : 'sit'; Vector3.TransformCoordinatesToRef(p, W, s.h.root.position); Quaternion.RotationYawPitchRollToRef(-Math.PI / 2 + Math.PI * smooth(0.75, 1.25, s.t), 0, 0, this.tq), R.rotationQuaternion!.multiplyToRef(this.tq, s.h.root.rotationQuaternion!); if (first || s.t < 2.6 || near && (s.t * 10 | 0) % 40 < 6) s.h.update(dt, t) }
  }
  /** 坐在艙門邊理吊索的機工長：放索和貼壁接人時才出現 */
  private mate: Human | null = null; private mq = new Quaternion()
  private mateTick(dt: number, t: number) {
    const on = this.mode === 'play' && (this.winch.out && this.winch.kind === 'man' || !!this.wall?.cap) && this.view !== 'cockpit', m = this.mate; if (!m) return; if (m.root.isEnabled() !== on) m.root.setEnabled(on); if (!on) return
    const W = this.heli.root.getWorldMatrix(); m.pose = this.wall?.cap ? 'reach' : this.winch.riders.length ? 'pull' : 'pull'; Vector3.TransformCoordinatesToRef(T3(0.72, this.wall?.cap ? -0.89 : -1.32, 1.62), W, m.root.position); Quaternion.RotationYawPitchRollToRef(1.35, 0, 0, this.mq); this.heli.root.rotationQuaternion!.multiplyToRef(this.mq, m.root.rotationQuaternion!); m.update(dt, t)
  }
  private stow() { const w = this.winch, n = w.riders.length; let who = ''; if (n) { this.seat(w.man, 9); this.viewT = 1.25 } for (const r of w.riders) { const v = this.victims.find((q) => q.human === r)!; v.state = 'aboard'; v.kept = true; this.seat(r, this.seats.filter((s) => s.h !== w.man).length); this.take(v.name, r.outfit === 'dummy'); who = v.name } w.riders = []; w.setOut(false, this.hoistW); if (n) w.man.root.setEnabled(true); this.snd.clip(); this.buzz(30)
    if (n) { this.snd.good(); this.hoists += n; save.stat.hoists += n; const q = this.hSwing, good = q < 0.13 ? 2 : q < 0.22 ? 1 : 0; if (good) { this.chain++; this.smooth += n; save.stat.smooth += n; this.score += good * 60 + Math.min(this.chain, 5) * 20 } else { this.chain = 0; if (q > 0.34) this.rough++ } this.hud.pop(good === 2 ? '超穩！' : good === 1 ? '很穩' : `+${n}`, this.chain > 1 ? `×${this.chain}` : '') } if (n && this.pilot && this.aboard<this.total && /^m[2-5]$/.test(this.mission!.id)) this.checkpoint(1+this.aboard)
    if (this.view === 'hoist' && !this.wantView && !n) this.setView('chase'); this.wantView = null }
  damage(d: number, why: string) { if (this.homing) return; if (save.assist === 0) d *= 0.6; this.buzz(60); this.hp = Math.max(this.soft ? 35 : 0, this.hp - d); this.shake = Math.max(this.shake, clamp(d / 15, 0.3, 1.5)); if (!this.soft) this.hint(why + '！', true); if (this.hp <= 0) this.crash(why) }
  private rules(dt: number, agl: number) {
    const fl = this.fl, w = this.winch, t = this.time; this.fuel = Math.max(save.assist === 0 ? this.fuelMax * 0.04 : 0, this.fuel - dt * (save.assist === 0 ? 0.75 : 1) * (this.landed ? 0.3 : 0.72 + 0.56 * fl.power)); /* 輕鬆難度燒得慢，快沒油就自己補回來 */ if (this.soft) { if (this.fuel < this.fuelMax * 0.08) this.topUp = true; if (this.topUp) { this.fuel += dt * this.fuelMax * 0.07; if (this.fuel > this.fuelMax * 0.6) this.topUp = false } } if (this.fuel <= 0) { this.hint('沒油了！', true); if (agl < 3.5) this.fail('沒油了') }
    if (this.mission?.kind === 'patrol' && this.landed && this.padAt?.site === -1) { if (this.fuel < this.fuelMax) { this.fuel = Math.min(this.fuelMax, this.fuel + dt * this.fuelMax * 0.07); this.hp = Math.min(100, this.hp + dt * 3) } if (this.names.length > this.credited) { const L = this.names.slice(this.credited); logRescue(L, ''); this.credited = this.names.length; this.aboard = 0
      const r = save.flights?.patrol
      if (r) { r.s.credited = Math.min(this.credited,r.s.names.length); r.s.aboard = 0 }
      store(); this.hud.pop(`+${L.length}`) } }
    if (this.landed && this.padAt?.name === '營地' && hasFac('camp2')) this.hp = Math.min(100, this.hp + dt * 6)
    this.salt = clamp(this.salt + dt * (agl < 4 && !this.landed && fl.pos.y < 14 ? 0.10 : -0.06)); if (this.salt > 0.5) this.hint('太低了！', true)
    if(!this.pilot){
    // 旋翼淨空
    this.rotorWarn = 0; this.avoid.setAll(0); const hub = Vector3.TransformCoordinatesToRef(HUB, this.heli.root.getWorldMatrix(), this.cp0), easy = save.assist === 0, st = this.input.stick, push = Math.hypot(st.fwd, st.right) > 0.3, spd = Math.hypot(fl.vel.x, fl.vel.z); this.climbT -= dt; { const ga = this.goalNow, first = this.goalText === '起飛', go = easy && this.can('lup') && this.mode === 'play' && !!this.padAt && (st.fwd > 0.4 || (first && st.up > -0.5 && Math.max(Math.abs(st.up), Math.abs(st.yaw), Math.abs(st.fwd), Math.abs(st.right)) > 0.3)) && (!ga || hdist(ga, fl.pos) > 30); this.liftT = go ? this.liftT + dt : 0; if (this.liftT > 0.3) { this.climbY = this.padAt!.p.y + 15; this.climbT = Math.max(this.climbT, first ? 4 : 1.5) } } /* 停在機坪只往前推：自己拉起來；第一次起飛時推哪根搖桿、往哪推都算數 */ let floor = this.padAt ? this.padAt.p.y + 0.76 : Math.max(0, w0(this, fl.pos)) + 6 + this.waves.hs * 0.35; if (this.climbT > 0) floor = Math.max(floor, this.climbY)
    if (easy && !this.padAt && Math.hypot(fl.pos.x, fl.pos.z) < 260) { this.landT -= dt; if (this.landT < 0) { this.landT = 0.12; this.landY = Math.max(isleH(fl.pos.x, fl.pos.z), isleH(fl.pos.x + fl.vel.x * 1.6, fl.pos.z + fl.vel.z * 1.6)) + 6 } floor = Math.max(floor, this.landY) } // 島上：順著地形高度走
    const chk = (x: number, y: number, z: number, r: number) => { const d = Math.hypot(x - hub.x, z - hub.z) - r - ROTOR_R; if (easy && d < 2 && fl.pos.y > y - 1.6) floor = Math.max(floor, y - 0.4); if (easy && d >= 7 && d < 60 && hub.y - 1.2 < y && spd > 6) { const dx = x - hub.x, dz = z - hub.z, l = Math.hypot(dx, dz), vi = (fl.vel.x * dx + fl.vel.z * dz) / l, off = Math.abs(dx * fl.vel.z - dz * fl.vel.x) / spd; if (vi > 0 && off < r + ROTOR_R + 4) { const a = clamp((vi - 0.25 * d - Math.sqrt(7 * Math.max(0, d - 6))) * 1.5, 0, 6); this.avoid.x -= dx / l * a; this.avoid.z -= dz / l * a; if (push && y - hub.y < 20) { this.climbY = Math.max(this.climbT > 0 ? this.climbY : 0, y + 1); this.climbT = 1.5 } } } if (hub.y - 1.2 < y) { if (d < 0 && hub.y - 0.25 < y) this.crash('旋翼撞到了'); else if (d < 7) { this.rotorWarn = Math.max(this.rotorWarn, 1 - d / 7); if (easy && push && y - hub.y < 20) { this.climbY = Math.max(this.climbT > 0 ? this.climbY : 0, y + 1); this.climbT = 1.5 } if (easy) { const l = Math.hypot(x - hub.x, z - hub.z) || 1, nx = (hub.x - x) / l, nz = (hub.z - z) / l, vi = -(fl.vel.x * nx + fl.vel.z * nz), a = clamp((vi - 0.25 * Math.max(0, d - 0.6)) * 3, 0, 14); this.avoid.x += nx * a; this.avoid.z += nz * a } } } }; // 輔助「高」：靠近障礙物會自動煞住
    for (const s of this.ships) if (hdist(s.pos, fl.pos) < s.spec.L && s !== (this.farm as Ship)) for (const m of s.masts) { const p = s.toWorld(m.p, T3()); chk(p.x, p.y, p.z, m.r) } if (this.farm && fl.pos.x > FARM[0].x - 150 && fl.pos.x < FARM[FARM.length - 1].x + 150 && fl.pos.z > FARM[0].z - 150 && fl.pos.z < FARM[FARM.length - 1].z + 150) { if (easy) this.farm.fend(hub, fl.vel, ROTOR_R, push, this.avoid); const s = Math.sin(this.farm.yaw), c = Math.cos(this.farm.yaw); for (const a of this.farm.towers(fl.pos)) { chk(a.x, 86.5, a.z, 2.8); chk(a.x + s * 5.5, 85, a.z + c * 5.5, 2.4); chk(a.x - s * 7, 86.5, a.z - c * 7, 2.6) } for (const g of this.farm.segs(fl.pos)) { const ax = g.b.x - g.a.x, ay = g.b.y - g.a.y, az = g.b.z - g.a.z, k = clamp(((hub.x - g.a.x) * ax + (hub.y - g.a.y) * ay + (hub.z - g.a.z) * az) / (ax * ax + ay * ay + az * az)), x = g.a.x + ax * k, y = g.a.y + ay * k, z = g.a.z + az * k, h = Math.hypot(x - hub.x, z - hub.z) - ROTOR_R - g.r, v = Math.abs(y - hub.y) - 1.2; if (v < 0 && h < 0) this.crash('撞到葉片'); else if (v < 5 && h < 4.5) this.rotorWarn = Math.max(this.rotorWarn, 1 - Math.max(h, v, 0) / 5) } } for (const m of this.base?.masts ?? []) chk(m.p.x, m.p.y, m.p.z, m.r); chk(LIGHT.x, 42.5, LIGHT.z, 2.5); chk(24, 26, 6, 0.2); if (easy) chk(10, 26, -6, 10); if (easy) for (const s of this.ships) if (s !== (this.farm as Ship) && s !== this.valley && !this.padAt && hdist(s.pos, fl.pos) < s.spec.L * 0.5 + 8) { const c = Math.cos(s.heading), n = Math.sin(s.heading), dx = fl.pos.x - s.pos.x, dz = fl.pos.z - s.pos.z, lz = dx * n + dz * c, lx = dx * c - dz * n; if (Math.abs(lz) < s.spec.L * 0.5 + 5 && Math.abs(lx) < s.spec.B * 0.5 + 6) { const y = s.pos.y + s.deckY(clamp(lz, -s.spec.L / 2, s.spec.L / 2)) + 6; if (fl.pos.y > y - 5) floor = Math.max(floor, y) } }
    if (easy && this.zones.rig?.root.isEnabled()) { const dx = fl.pos.x - RIGAT.x, dz = fl.pos.z - RIGAT.z, r = Math.hypot(dx, dz) || 1, y = this.winch.out ? 50 : 40, low = y - fl.pos.y; if (r < 72 && low > 0 && !this.landed) { floor = Math.max(floor, y); const a = clamp((72 - r) * 0.4, 0, 9) * clamp(low / 8); this.avoid.x += dx / r * a; this.avoid.z += dz / r * a } } // 「輕鬆」：平台底下不能鑽，太低就先升高再靠近
    this.hillStep = dt; if (this.valley?.root.isEnabled() && inValley(fl.pos, -14)) floor = this.crag(easy, floor, spd); fl.floor = easy && this.fuel > 0 ? floor : -99; fl.fine = easy && w.out && w.kind === 'man' && w.L > 2.5; if (this.rotorWarn > 0.25) this.hint('太近了！', true)
    // 接人
    const cap = this.winchCapacity; const far = easy ? clamp((this.reachT - 4) * 0.5, 0, 9) : 0; let best: Victim | null = null, bd = 99; w.give = easy && !w.riders.length; if (w.out && w.kind === 'man' && w.riders.length < cap) for (const v of this.victims) if (v.state === 'wait' && (!this.chart || v.found)) { const d = hdist(v.pos, w.pos), dy = Math.abs(v.pos.y + 0.95 - w.pos.y); if (d < bd && d < (!easy ? 6.5 : v.ship ? 8 + far : 15) && dy < 3.6 + far * 0.5) { bd = d; best = v } } if (this.near && this.near !== best && this.near.state === 'wait') this.near.human.pose = this.near.ship ? this.near.posed : this.near.human.outfit === 'dummy' ? 'stand' : 'water'; if (best && best !== this.near && best.human.outfit !== 'dummy') best.human.pose = 'reach'; this.near = best; w.walk = best ? best.pos : easy && w.out && w.onDeck && /圓圈/.test(this.goalText) ? this.goalNow ?? null : null; /* 踩到甲板了：自己走到圓圈裡 */ if (best && !w.riders.length) { this.hearT -= dt; if (this.hearT < 0) { this.hearT = 0.95 - 0.35 * clamp(1 - bd / 6.5); this.snd.heart(clamp(1.1 - bd / 7)) } } if (w.riders.length) { this.hT += dt; if (this.hT > 1.2 && w.L > 4) this.hSwing = Math.max(this.hSwing, w.swing) }
    { const q = easy && this.dockK > 0.5 && w.out && w.kind === 'man' && !w.riders.length ? best ?? this.nearestWaiting() : null; this.reachT = q && hdist(q.pos, w.pos) < 16 ? Math.min(24, this.reachT + dt) : Math.max(0, this.reachT - dt) } // 頂上很窄、站不穩：救生員在旁邊晃了幾秒，對方就自己伸手過來
    if (best && bd < (easy ? 1.8 : 1.35) + far && Math.abs(best.pos.y + 0.95 - w.pos.y) < 1.7 + far * 0.6) { best.found = true; this.hold += dt * (this.ride ? 1.6 : 1) / ((1.7 - 0.25 * this.upWinch) * (1 - 0.05 * crewLevel('diver'))); if (this.hold >= 1) { this.hold = 0; best.state = 'hook'; best.light(false); best.human.root.setEnabled(true); w.addRider(best.human); this.snd.clip(); this.snd.hook(); this.slowT = 0.6; this.punch = 1; this.hSwing = 0; this.hT = 0; this.buzz(45); this.radio('救生員', '扣好了，收！'); if (!this.ride && !this.can('raise')) this.hint('慢慢收') } } else this.hold = Math.max(0, this.hold - dt * 0.7)
    }
    // 發現落海者

    const R = (this.ir ? 190 + save.up.light * 45 : this.light ? 75 + save.up.light * 30 : e_(this.env.w.sunI)) * (hasFac('radar') ? 1.35 : 1), cp = this.cam.globalPosition, cf = this.look_; this.cam.getDirectionToRef(FORE, cf); for (const v of this.victims) if (!v.found && v.state === 'wait' && (!this.chart || (this.can('light') && this.can('ir') && this.can('look')))) { const d = Vector3.Distance(cp, v.pos), c = ((v.pos.x - cp.x) * cf.x + (v.pos.y - cp.y) * cf.y + (v.pos.z - cp.z) * cf.z) / d, lit = this.ir || !this.light ? c > 0.82 : Vector3.Dot(v.pos.subtractToRef(this.fx.spot.position, T3()).normalize(), this.fx.spotDir) > 0.95 && c > 0.75; v.yaw += 0; (v as any).see = d < R && lit ? ((v as any).see ?? 0) + dt : 0; if ((v as any).see > 0.7) { v.found = true; this.snd.good(); this.radio('救生員', '看到了！在那邊！') } }
    if (this.track.length < 2 || Math.hypot(this.track[this.track.length - 2] - fl.pos.x, this.track[this.track.length - 1] - fl.pos.z) > 18) { this.track.push(fl.pos.x, fl.pos.z); if (this.track.length > 1200) this.track.splice(0, 2) }
    { const r = Math.hypot(fl.pos.x, fl.pos.z); if (r > 2000 && !(this.valley?.root.isEnabled() && fl.pos.x > -2640 && fl.pos.x < 900 && fl.pos.z > -2840 && fl.pos.z < -700)) { const k = clamp((r - 2000) / 200) * 9 / r; this.avoid.x -= fl.pos.x * k; this.avoid.z -= fl.pos.z * k; if (r > 2100) this.hint('回頭', true) } } if (w.out && w.swing > 0.5 && t > this.hintT && !this.ride && !(this.soft && w.kind === 'bucket')) this.hint('放手')
  }
  /** 吊掛鏡頭在機身右側的位置 */ boom = V(6.6, 0.7, -1.0); private aim = V(0, -1, 0)
  private spot() { if (!this.light && this.fx.spotLevel < 0.0001) return; const fl = this.fl, s = this.fx.spot.position, c = this.cam.globalPosition, f = this.look_; this.cam.getDirectionToRef(FORE, f); let p: Vector3; const nw = this.winch.out && !this.winch.riders.length ? this.near ?? this.nearestWaiting() : null, wp = this.winch.pos, tgt = nw && hdist(nw.pos, fl.pos) < 24 ? nw.pos : this.winch.out ? T3(wp.x, this.winch.onDeck ? wp.y - 1 : this.nearShip(wp, 60) ? wp.y - 3 : 0, wp.z) : null; const ga = this.goalNow, gd = ga ? hdist(ga, fl.pos) : 0; this.fx.spotFar = 0; if(this.pilot && this.mode==='play'){p=this.pilot.target;if(this.mission?.id==='m3')this.fx.spotFar=.34+.66*smooth(25,80,this.pilot.distance)} else if (this.wall?.cap) { const l = this.wall.L, a = this.valley!.pos; p = T3(a.x + l.p[0] - l.n[0] * l.deep * 0.4, l.p[1] + 0.4, a.z + l.p[2] + 1) } else if (tgt) p = tgt; else if (ga && this.mode === 'play' && !this.homing && this.dark > 0.45 && gd > 26) { const b = Math.atan2(ga.x - fl.pos.x, ga.z - fl.pos.z) + Math.sin(this.time * 0.95) * 0.34 * clamp(gd / 110, 0.25, 1), r = Math.min(gd, 118) * (0.80 + 0.20 * Math.sin(this.time * 0.41 + 1)); p = T3(fl.pos.x + Math.sin(b) * r, 0, fl.pos.z + Math.cos(b) * r); this.fx.spotFar = smooth(24, 60, r) } /* 夜裡：探照燈自己往標記的方向左右掃 */ else if (this.view !== 'hoist' && this.mode === 'play' && f.y < -0.06) { const k = Math.min(c.y / -f.y, 210); p = T3(c.x + f.x * k, c.y + f.y * k, c.z + f.z * k) } else p = T3(fl.pos.x + fl.fwd.x * 46, 0, fl.pos.z + fl.fwd.z * 46); this.fx.spotDist = Vector3.Distance(p, s); const d = T3(p.x - s.x, p.y - s.y, p.z - s.z).normalize(); if (d.y > -0.12) { d.y = -0.12; d.normalize() } Vector3.LerpToRef(this.aim, d, 0.12, this.aim); this.aim.normalize(); this.fx.spotDir.copyFrom(this.aim) }
  private camera(dt: number, t: number) {
    const fl = this.fl, c = this.cam, look = this.input.look, P = T3(), T = T3(), up = T3(0, 1, 0); let fov = 0.92, k = 6; this.lx += look.dx * 0.0042; this.ly = clamp(this.ly + look.dy * 0.0032, -0.75, 0.9); look.dx = look.dy = 0; if (look.active) this.lookT = 2.6; else this.lookT -= dt; if (this.lookT < 0 && !this.chart) { this.lx = damp(this.lx, 0, 1.6, dt); this.ly = damp(this.ly, 0, 1.6, dt) } this.lx = wrapPi(this.lx)
    const W = this.heli.root.getWorldMatrix(), spd = Math.hypot(fl.vel.x, fl.vel.z), H = this.waves; let hard = false
    if (this.eye?.cut) {
      this.eye.camera(P,T); hard=true; fov=this.eye.reveal?1.18:.93
    } else if (this.offshore?.cut) {
      this.offshore.camera(P,T); hard=true; fov=.9
    } else if (this.pilot && this.mode==='play' && !this.cine_ && !this.homing) {
      this.pilot.camera(P,T); hard=true; fov=.91
    } else if (this.sling || this.wash) { (this.wash ?? this.sling)!.camera(P, T); hard = true; fov = 0.95 }
    else if (this.cineAt) { this.cineT += dt; const a = 2.2 + this.cineT * 0.05, p = this.cineAt, v = this.valley?.root.isEnabled() && inValley(p) ? this.valley : null; if (v) { /* 山谷：站在下游的河上往上游看，浪迎面來 */ const z = p.z - v.pos.z + (p.y > 12 ? 142 : 112) - this.cineT * 4, x = v.pos.x + v.land.river(z), q = v.pos.z + z; P.set(x + 7, Math.max(17 + p.y * (p.y > 12 ? 1.6 : 0.55) + this.waves.level, v.land.h(x + 7, q) + 9, this.waves.lift(x, q) + 9), q); T.set(p.x, 5 + p.y * 0.8, p.z) } else P.set(p.x + Math.sin(a) * 125, 34 + p.y * 0.8, p.z + Math.cos(a) * 125); if (!v) T.set(p.x, 9 + p.y * 0.9, p.z); hard = this.cineT < dt * 1.5; k = 3; fov = 0.75; if (this.cineT > this.cineL) { this.cineAt = null; this.recut = true } }
    else if (this.homing > 0.32) { const pad = this.homePad.p, l = Math.hypot(pad.x, pad.z), ox = this.homePad.site < 0 ? pad.x / l : -1, oz = this.homePad.site < 0 ? pad.z / l : 0; P.set(pad.x - ox * 21 + oz * 7, pad.y + (this.homePad.site < 0 ? 3 : 8), pad.z - oz * 21 - ox * 7); T.set(pad.x + (fl.pos.x - pad.x) * 0.45, pad.y + 1.4 + (fl.pos.y - pad.y) * 0.55, pad.z + (fl.pos.z - pad.z) * 0.45); fov = 0.84; hard = true }
    else if (this.mode === 'title' && this.campView && this.valley) { hard = this.campCut; this.campCut = false; const v = this.valley, a = t * 0.05 + 2.4, r = 52; P.set(v.camp.x + Math.sin(a) * r, v.camp.y + 24, v.camp.z + Math.cos(a) * r); for (let i = 0; i < 6 && v.land.h(P.x, P.z) > P.y - 3; i++) P.y += 6; T.set(v.camp.x + Math.cos(a) * 14, v.camp.y + 3, v.camp.z - Math.sin(a) * 14); fov = 0.74; k = 2.2 }
    else if (this.mode === 'title' && this.baseCam && !this.campView) { const a = t * 0.05 + 2.1, r = 118; P.set(Math.sin(a) * r, 47, Math.cos(a) * r); const q = T3(Math.cos(a), 0, -Math.sin(a)); T.set(q.x * 44, 13, q.z * 44); fov = 0.74; k = 2.2 }
    else if (this.mode === 'title' && this.back && !this.campView) { const y = PAD.y + PADH, w = Math.sin(t * 0.16) * 0.5, asp = this.hud.aspect, k0 = asp > 1 ? 1 : 0; P.set(PAD.x - TF.x * 15 + TR.x * w, y + 2.6 + w * 0.2, PAD.z - TF.z * 15 + TR.z * w); T.set(PAD.x - TR.x * 5.6 * k0, y + 2.1, PAD.z - TR.z * 5.6 * k0); fov = 0.76; hard = true }
    else if (this.mode === 'title') { const a = fl.heading + 2.5 + Math.sin(t * 0.07) * 0.5, asp = this.hud.aspect, D = clamp(42.5 / asp, 17, 26); /* 機身讓到右半邊，不壓到標題字 */ P.set(fl.pos.x + Math.sin(a) * D, fl.pos.y + 1.2 + Math.sin(t * 0.11) * 2.5, fl.pos.z + Math.cos(a) * D); T.copyFrom(fl.pos); T.y += 0.2; const r = T3(Math.cos(a), 0, -Math.sin(a)); T.addInPlace(r.scale(asp > 1 ? 8.4 : 0)); fov = 0.76; hard = this.time < 0.2 }
    else if (this.view === 'cockpit') { Vector3.TransformCoordinatesToRef(EYE, W, P); const q = this.tq; Quaternion.RotationYawPitchRollToRef(clamp(this.lx, -2, 2), 0.15 + this.ly * 0.8, 0, q); const d = T3(0, 0, 1).rotateByQuaternionToRef(q, T3()); Vector3.TransformNormalToRef(d, W, d); T.copyFrom(P).addInPlace(d); up.copyFrom(fl.up); fov = 1.12; hard = true }
    else if (this.view === 'wall' && this.wall) { // 從右後方看：往右推就是往岩壁靠；鏡頭被山埋住就往外、往上讓
      const s = Math.sin(fl.heading), q = Math.cos(fl.heading), V0 = this.valley!.land; let lx = 1.2, ly = 4.6; const lz = -15.5; for (let i = 0; i < 7; i++) { if (V0.h(fl.pos.x + q * lx + s * lz, fl.pos.z - s * lx + q * lz) < fl.pos.y + ly - 1.4) break; lx -= 1.5; ly += 0.7 } P.set(fl.pos.x + q * lx + s * lz, fl.pos.y + ly, fl.pos.z - s * lx + q * lz); T.set(fl.pos.x + q * 2.2, fl.pos.y - 0.6, fl.pos.z - s * 2.2); fov = 0.74; k = 3.2 }
    else if (this.view === 'hoist') { const w = this.winch, L = w.out ? w.L : 12; Vector3.TransformCoordinatesToRef(this.boom, W, P); const hy = w.out ? w.pos : T3(this.hoistW.x, this.hoistW.y - 12, this.hoistW.z); T.set((hy.x * 0.75 + this.hoistW.x * 0.25), hy.y, (hy.z * 0.75 + this.hoistW.z * 0.25)); T.x += Math.sin(fl.heading) * (0.8 + L * 0.05); T.z += Math.cos(fl.heading) * (0.8 + L * 0.05); up.set(Math.sin(fl.heading) * 0.8, 0.6, Math.cos(fl.heading) * 0.8); fov = clamp(1.08 - L * 0.0155, 0.60, 1.08) * (1 - this.ly * 0.35) * (1 - 0.24 * smooth(0, 1, this.punch)); hard = true; if (!w.out && this.viewT > 0) { Vector3.TransformCoordinatesToRef(T3(0.5, -0.35, 0.7), W, T); Vector3.TransformCoordinatesToRef(T3(3.7, 1.0, -0.9), W, P); up.set(0, 1, 0); fov = 0.95 } if (w.kind === 'bucket') { T.y = hy.y - 12; fov = 0.92 } }
    else { const a = fl.heading + this.lx, ga = this.mode === 'play' && !this.landed ? this.goalNow ?? null : null, pail = this.winch.kind === 'bucket' ? 0.3 : 1 /* 滅火時不往下看，火和煙一直在畫面裡 */, lift = (this.liftK = damp(this.liftK, ga && !this.ir ? pail * (0.45 + 0.55 * smooth(190, 70, hdist(ga, fl.pos))) : 0, 1.2, dt)), el = 0.24 + 0.22 * lift + 0.10 * clamp(spd / 22) * (1 - 0.6 * lift) + this.ly * 0.8 + (this.chart ? 0.08 : 0) + (this.ir ? 0.05 : 0) + (this.dip = damp(this.dip, ga && !this.ir /* 熱像要看得到地平線，鏡頭不往下壓 */ ? clamp(Math.atan2(fl.pos.y - ga.y, hdist(ga, fl.pos)) - 0.22, 0, 0.40) * pail : 0, 0.9, dt)), /* 目標在下面就飛高一點往下看 */ D = 18.5 + spd * 0.06 + 3.5 * lift; { const b = ga ? wrapPi(Math.atan2(ga.x - fl.pos.x, ga.z - fl.pos.z) - a) : 0; if (Math.abs(b) > 0.3 && Math.abs(b) < 2.6) this.sideW = Math.sign(b); this.side = damp(this.side, ga ? this.sideW * lerp(5.4, 8.4, smooth(40, 110, hdist(ga, fl.pos))) * (this.ir ? 0.75 : 1) : 0, 1.1, dt) } /* 鏡頭往目標那一側平移，機身讓開，看得到前面的人和船 */ const sx = Math.cos(a) * this.side, sz = -Math.sin(a) * this.side; P.set(fl.pos.x - Math.sin(a) * Math.cos(el) * D, fl.pos.y + 1.4 + Math.sin(el) * D, fl.pos.z - Math.cos(a) * Math.cos(el) * D); T.set(fl.pos.x + Math.sin(a) * 5, fl.pos.y + 2.5 - this.dip * 20, fl.pos.z + Math.cos(a) * 5); P.x += sx; P.z += sz; T.x += sx; T.z += sz; fov = 0.88 + clamp(spd / 55) * 0.14; k = 9; const g = Math.max(H.height(P.x, P.z) + 1.4, this.valley?.root.isEnabled() ? this.valley.land.h(P.x, P.z) + 2.2 : -99); if (P.y < g) P.y = g }
    if (this.wasHard !== hard || (this.recut && !this.cineAt && this.cineT > this.cineL + 1e-6)) { this.wasHard = hard; this.recut = false; this.camP.copyFrom(P); this.camT.copyFrom(T) } if (hard) { this.camP.copyFrom(P); if (this.view === 'hoist' && !this.cineAt && this.mode === 'play') { const m = 1 - Math.exp(-7 * dt); Vector3.LerpToRef(this.camT, T, m, this.camT) } else this.camT.copyFrom(T) } else { const m = 1 - Math.exp(-k * dt); this.camP.addInPlace(T3(fl.vel.x * dt, fl.vel.y * dt, fl.vel.z * dt).scaleInPlace((this.view === 'chase' || this.view === 'wall') && !this.cineAt ? 1 : 0)); Vector3.LerpToRef(this.camP, P, m, this.camP); this.camT.addInPlace(T3(fl.vel.x * dt, fl.vel.y * dt, fl.vel.z * dt).scaleInPlace((this.view === 'chase' || this.view === 'wall') && !this.cineAt ? 1 : 0)); Vector3.LerpToRef(this.camT, T, m, this.camT) }
    this.punch = Math.max(0, this.punch - dt / 1.5); this.shake = damp(this.shake, 0, 2.4, dt); const s = this.shake * 0.16 + (this.view === 'cockpit' ? 0.004 : 0.012) * this.env.gustLevel; c.position.set(this.camP.x + shakeAt(t, 1) * s, this.camP.y + shakeAt(t, 2) * s, this.camP.z + shakeAt(t, 3) * s); const d = this.camT.subtractToRef(this.camP, T3()).normalize(), rx = Vector3.CrossToRef(up, d, T3()).normalize(), uy = Vector3.CrossToRef(d, rx, T3()); Quaternion.RotationQuaternionFromAxisToRef(rx, uy, d, this.cq); c.rotationQuaternion!.copyFrom(this.cq); c.fov = dt ? damp(c.fov, fov, 5, dt) : fov; c.computeWorldMatrix()
  }
  /** 首頁：停在機坪、有人揮手的那一種 */ private back = false; private liftK = 0; private side = 0; private sideW = 1; private dip = 0; private topUp = false; private restT = 0; private wasHard = false
  /** 除錯統計 */
  stats() { let tris = 0; for (const m of this.scene.getActiveMeshes().data.slice(0, this.scene.getActiveMeshes().length)) tris += (m.getTotalIndices() / 3) * Math.max(1, (m as any).thinInstanceCount || 1); let tex = 0; for (const x of this.engine.getLoadedTexturesCache()) { if (!x.isReady) continue; if ((x as any).bytes) { tex += (x as any).bytes; continue } const bpp = x.type === 0 ? (x.format === 6 ? 1 : 4) : x.type === 2 ? 8 : 4; tex += x.width * x.height * bpp * (x.isCube ? 6 : 1) * Math.max(1, (x as any).depth || 1) * (x.generateMipMaps ? 1.33 : 1) } return { draws: this.ins.drawCallsCounter.current, tris: Math.round(tris), texMB: +(tex / 1048576).toFixed(1), fps: Math.round(this.engine.getFps()), ratio: this.ratio, tier: this.tier } }
  missions() { return MISSIONS }
}
const FORE = V(0, 0, 1)
/** 首頁鏡頭的前方與右方（從島內往外海看） */
const TF = V(0.985, 0, -0.174), TR = V(-0.174, 0, -0.985)
const directions = (n: number, step: number) => Array.from({length:n}, (_, i) => ({ x: Math.sin(i * step), z: Math.cos(i * step) }))
const rotorDirs = directions(8, .7854), scrapeDirs = directions(6, 1.0472)
const w0 = (g: Game, p: Vector3) => Math.min(2, g.waves.height(p.x, p.z) * 0.5)
const shakeAt = (t: number, q: number) => Math.sin(t * 37 + q) * 0.6 + Math.sin(t * 61 + q * 2) * 0.4
async function physics() {
  const bytes = await download(havokWasm)
  const raw = new Uint8Array(bytes)[0] === 31
    ? await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    : bytes
  await rest() // 解壓與建立物理世界分成不同工作，讓出主執行緒。
  return HavokPhysics({ wasmBinary: raw })
}
function waveDetail(n: number) {
  return new Promise<Uint8Array>((resolve, reject) => {
    const w = new Worker(new URL('../sea/detail.worker.ts', import.meta.url), { type: 'module' })
    const timer = setTimeout(() => { w.terminate(); reject() }, 6000)
    w.onmessage = e => { clearTimeout(timer); w.terminate(); resolve(e.data) }
    w.onerror = e => { e.preventDefault(); clearTimeout(timer); w.terminate(); reject() }
    w.postMessage(n)
  }).catch(() => slice(n ? bakeDetail(n) : coast(), 5))
}
const frame = () => new Promise<void>((r) => setTimeout(r, 0))
/** 等瀏覽器把按下去的樣子畫出來 */
const paint = () => new Promise<void>((r) => { setTimeout(r, 120); requestAnimationFrame(() => setTimeout(r, 0)) })
/** 要飛到這個速度，搖桿要推多少（輕鬆難度的前進曲線反過來算） */
const pushFor = (v: number) => { let s = Math.min(1, v / 30); for (let i = 0; i < 5; i++) s -= (s * (12 + 42 * s * s) - v) / (12 + 126 * s * s); return clamp(s) }
/** 白天肉眼看得比較遠 */
const e_ = (sun: number) => (sun > 1.2 ? 85 : 45)
