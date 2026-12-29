import type { Watch } from './watch'
import type { March } from './march'
import type { Bay } from './bay'
import type { Crown } from './crown'
import { save } from './save'
import { Coach, symbol, type Op } from './coach'
import { Route } from './route'
/** 少年暴龍一撲最遠幾個身位 */ const LEAP = 24
import * as THREE from 'three'
import { G, clamp, damp, lerp, smooth, wrap } from '../core/g'
import { audio } from '../core/audio'
import { buzz } from '../core/haptic'
import { DinoMesh, loadDino, tex, type DinoAsset, type Skin } from '../dino/model'
import { openingSounds } from '../core/opening'
import { ktxInit, ktxSlot, finishTextures, upload } from '../core/ktx'
import { Sky } from '../world/sky'
import { Terrain, makeWater, ground, ashy, molten, fbm2, noise2, LM } from '../world/terrain'
import { Volcano } from '../world/volcano'
import { Plants, uCut, uBody, uHide, uShadow, type Tree } from '../world/plants'
import { Props } from '../world/props'
import { Actor, type Kind } from './actor'
import { Fx, Danger, Trail, Hop } from './fx'
import { Input, SNEAK } from './input'
import { Hud } from '../ui/hud'
import { Bug } from '../world/bug'
import { Flock } from '../world/flock'
import { Weather } from '../world/weather'
import { relic } from '../world/relics'
// 色調映射前先提一點飽和度，叢林的綠與夕陽的橘才不會發灰
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 ACESFilmicToneMapping( vec3 color ) {', 'vec3 ACESFilmicToneMapping( vec3 color ) {\n color = max(vec3(0.0), mix(vec3(dot(color, vec3(0.2126, 0.7152, 0.0722))), color, 1.24));')
const RING9 = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]]
const SELF_H = [4.6, 2.4, 3.6, 0, 4.4]
export class Cancel extends Error {}
export type Stage = 'baby' | 'juv' | 'adult'
export const STAGE = {
  baby: { kind: 'baby' as Kind, s0: 0.092, s1: 0.125, view: 0.62, cam: { d: 1.12, h: 0.37, l: 0.28, fov: 62 }, near: 0.04, sh: 7.5, box: 7, name: '幼龍' },
  juv: { kind: 'juv' as Kind, s0: 0.42, s1: 0.55, view: 1.0, cam: { d: 7.3, h: 3.4, l: 1.45, fov: 58 }, near: 0.12, sh: 27, box: 24, name: '少年暴龍' },
  adult: { kind: 'rex' as Kind, s0: 0.96, s1: 1.08, view: 1.45, cam: { d: 17, h: 9.6, l: 3.0, fov: 52 }, near: 0.4, sh: 48, box: 46, name: '暴龍' },
}
export type Quality = 'low' | 'mid' | 'high'
export const Q = { low: { pr: 1, sh: 1024, tex: 512, nrm: false, plants: 0.6, terr: 0.6, dino: 1024, sky: 1024 }, mid: { pr: 1.4, sh: 1536, tex: 1024, nrm: true, plants: 0.8, terr: 0.85, dino: 1536, sky: 2048 }, high: { pr: 2, sh: 2048, tex: 1024, nrm: true, plants: 1, terr: 1, dino: 2048, sky: 2048 } }
export const DINOS = ['rex_adult', 'rex_baby', 'raptor', 'edmonto', 'rex_juv', 'ornitho', 'trike', 'anky', 'mosa', 'croc', 'titan'] as const
/** 腳印、灰塵只是點綴：壞了就不畫，不擋遊戲 */
const deco = (url: string) => tex(url, false).catch(() => { const t = new THREE.DataTexture(new Uint8Array(4), 1, 1); t.needsUpdate = true; return t as THREE.Texture })
/** 啟動計時：window.__prof 記每一段花幾毫秒 */
const P0: [string, number][] = ((window as any).__prof = [['程式就緒', Math.round(performance.now())]] as [string, number][]); let p0 = performance.now(); export const lap = (k: string) => { const t = performance.now(); P0.push([k, Math.round(t - p0)]); p0 = t }
export class Game {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(55, 2, 0.05, 1500); audio = audio; sky!: Sky; terrain = new Terrain(); plants!: Plants; props!: Props; fx!: Fx; hud = new Hud(); input: Input; flock!: Flock; weather!: Weather; volcano!: Volcano; trail = new Trail(); hop3 = new Hop(); private hopTo: { x: number; z: number; yaw: number; d: number } | null = null; /** 人在火山灰原：畫出整座火山、地面裂縫發光 */ ashOn = false; private ashT = 0; assets: Record<string, DinoAsset> = {}
  actors: Actor[] = []; player!: Actor; stage: Stage = 'baby'; time = 0; scale = 1; private scaleT = 0; private scaleTo = 1; shake = 0; paused = false; playing = false; quality: Quality = 'mid'
  cy = 0; cp = 0.0; private camPos = new THREE.Vector3(); private camLook = new THREE.Vector3(); private lookF = new THREE.Vector3(); focus: Actor | null = null; cine: ((t: number, pos: THREE.Vector3, look: THREE.Vector3) => number | void) | null = null; cineT = 0; private zoom = 1; zoomTo = 1; private freeCam = 0; private side = 1
  /** 咬住不放：連點甩頭撕咬 */ latch: { t: Actor; left: number; n: number; side: number } | null = null
  /** 頭頂頭角力：v 0..1，推到底就贏 */ grap: { t: Actor; armed?: boolean; v: number; left: number; pull: number; gap: number; tap: number; brain: Actor['brain']; ax: number; az: number; done: (ok: boolean) => void } | null = null
  private biteSide = 1; carry: THREE.Object3D | null = null; noLatch = false; eatLab = ''
  hp = 1; grow = 0; private hurtAt = -9; invuln = 0; hidden = false; hideK = 0; ctx = 'bite'; ctxT: Actor | null = null; skillCd = 0; skillMax = 10; objective: { x: number; z: number; near: number; h?: number; a?: Actor; icon?: string } | null = null; eatable: { x: number; z: number; r: number; fn: () => void; crack?: boolean } | null = null
  private waits: { p: () => boolean; ok: () => void; no: (e: Error) => void }[] = []; private busy = 0; get acting() { return this.busy > 0 } onDeath?: () => void; onSkill?: () => void; onCatch?: (a: Actor) => void; tick: ((dt: number) => void) | null = null; stats = { bites: 0, perfect: 0, trees: 0, pushes: 0, hits: 0, roars: 0 }; canPounce = true; lock = false; private sniffT = 0; private snapDone = true; /** 主按鈕現在按下去有用 */ hot = false; idle = 0; frame = { calls: 0, tris: 0 }; tapped = false; private timers: { t: number; f: () => void }[] = []
  /** 手把手示範現在該做的操作 */ coach = new Coach(this)
  constructor(canvas: HTMLCanvasElement, q: Quality) {
    // 場景根節點固定。避免 Three 強迫靜態地形與休眠骨架每格重算整棵世界矩陣。
    this.scene.matrixAutoUpdate = this.terrain.group.matrixAutoUpdate = false
    this.quality = q; this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false }); this.r.debug.checkShaderErrors = import.meta.env.DEV; this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.shadowMap.autoUpdate = false; this.input = new Input(canvas); this.input.onDrag = (x, y) => this.coach.dragged(x, y); this.r.info.autoReset = false
    this.input.leftHand = !!save.leftHand
    this.input.onTap = (x,y) => this.tapTarget(x,y)
    this.input.onReset = () => { this.travel = this.returning = false; this.previousStick = null }
    this.hud.onAct = () => { audio.unlock(); this.coach.press(); audio.play('tap',{vol:.4}); buzz('light') }
  }
  /** 恐龍分兩批：第一眼看得到的先載，其餘開玩後在背景補齊；要用到還沒到的才等 */
  private dl = new Map<string, Promise<void>>()
  private dino(n: string) { let p = this.dl.get(n); if (!p) { const q = Q[this.quality].dino; /* 斷線重試在 grab 裡；真的拿不到就放手，下次要用時再抓 */ p = loadDino(n, n === 'rex_adult' ? q : Math.min(q, 1536)).then(async (a) => { await this.warmDino(a); this.assets[n] = a }); p.catch(() => this.dl.delete(n)); this.dl.set(n, p) } return p }
  /** 需要的恐龍都到齊就回傳 null，否則回傳等待用的 Promise */
  need(names: readonly string[] = DINOS): Promise<unknown> | null { const w = names.filter((n) => !this.assets[n]); return w.length ? Promise.all(w.map((n) => this.dino(n))) : null }
  private bz = 0
  /** 同 need，等的時候亮腳印；後來換場了，舊的那次不會把新的腳印關掉 */
  arrive(names?: readonly string[]): Promise<unknown> | null { const w = this.need(names); if (!w) return null; const k = ++this.bz; document.body.classList.add('busy'); return w.finally(() => { if (k === this.bz) document.body.classList.remove('busy') }) }
  unbusy() { this.bz++; document.body.classList.remove('busy') }
  /** 開玩後補載：一次一隻，貼圖分格送進顯示卡，不讓畫面頓 */
  private streaming = false
  async rest() {
    if (this.streaming) return
    this.streaming = true
    void audio.rest()
    void finishTextures().then(()=>this.plants.refreshTrees())
    // 第一分鐘的蕨叢與下一巢。其他物種交給各關 needs / 圖鑑。
    if (this.playing && this.chapter === 0) {
      for (const n of ['raptor','edmonto']) await this.dino(n).catch(()=>{})
    }
  }
  private async warmDino(a: DinoAsset) {
    if (!this.live) return; const nap = () => new Promise((r) => setTimeout(r, 40)); await upload(()=>this.r.initTexture(a.map)); await upload(()=>this.r.initTexture(a.nrm))
    const d = new DinoMesh(a), f = new THREE.Vector3(); d.traverse((o) => { o.frustumCulled = false }); await this.r.compileAsync(d, this.cam, this.scene).catch(() => {}); this.cam.getWorldDirection(f); d.position.copy(this.cam.position).addScaledVector(f, 2); d.scale.setScalar(1e-4); this.scene.add(d); for (const l of [0, 1, 2]) { d.setLod(l); await nap() } d.retire()
  }
  private live = false
  async load(onp: (f: number) => void, core: readonly string[] = DINOS) {
    const q = Q[this.quality]; let n = 0; const tot = core.length + 12, step = () => onp(++n / tot), T = <X>(p: Promise<X>) => p.then((v) => { step(); return v })
    // 下載最先開始；蓋天空、算植物的時候，檔案在背景到齊、轉檔
    ktxInit(this.r); const at = ktxSlot('tex/plants.ktx2', true, this.quality === 'low' ? 512 : 1024), bc = ktxSlot('tex/bark_c.ktx2', true), bn = ktxSlot('tex/bark_n.ktx2', false)
    const files = Promise.all([T(tex('tex/rock_c.ktx2', true, 512)), T(tex('tex/rock_n.ktx2', false, 256, true)), T(tex('tex/water_n.ktx2', false)), T(deco('tex/print.webp')), T(deco('tex/puff.webp')), T(this.terrain.load(q.tex, q.nrm)), T(at.ready), T(bc.ready), T(bn.ready), ...core.map((m) => T(this.dino(m)))]); files.catch(() => {})
    this.sky = new Sky(this.r, this.scene, q.sky); const L = this.sky.light; L.castShadow = true; L.shadow.mapSize.set(q.sh, q.sh); L.shadow.bias = -0.0004; L.shadow.normalBias = 0.05; audio.deferLoops(); void audio.load(() => {},openingSounds).catch(() => {})
    lap('天空'); this.plants = new Plants(at.t, bc.t, bn.t, this.r); await this.plants.build(q.plants < 0.7 ? 0.65 : 1); this.plants.group.matrixAutoUpdate = false; this.plants.q = q.plants; this.scene.add(this.plants.group); step(); lap('植物')
    // 植物先送出編譯，不等恐龍與地表解碼。
    this.r.compile(this.plants.group, this.cam, this.scene)
    const [rock, rockN, wn, pr, puff] = await files; this.plants.bake()
    lap('下載解碼'); this.scene.add(this.terrain.group); const water = makeWater(this.terrain.heightTex, this.sky.envTex, wn); this.scene.add(water)
    lap('水'); this.props = new Props(rock, bc.t, bn.t); this.scene.add(this.props.group); step()
    lap('道具'); this.fx = new Fx(puff, pr, rock, rockN); this.scene.add(this.fx.group); this.flock = new Flock(); this.scene.add(this.flock.mesh); this.scene.add(this.bug.mesh); this.weather = new Weather(this.sky, this.fx, this.scene); this.scene.add(this.trail.m, this.hop3.m); this.volcano = new Volcano(puff); this.scene.add(this.volcano.group); this.plants.onFall = (x, z, s) => { this.fx.dust(x, z, s * 0.35, 9, 0.5); if (ashy(x, z) < 0.4) this.fx.leaves(x, ground(x, z), z, s * 0.6, 14); this.addShake(0.22, x, z) }
    lap('特效'); this.sky.set('dawn'); lap('畫天空'); this.resize(); await this.prewarm(); step(); lap('預熱收尾'); this.live = true
  }
  /** 植物的陰影著色器也一起送去背景編譯；屬性要跟 three 畫陰影時設的一樣，不然會白編 */
  private warmShadow() {
    const b = new THREE.Group(), rt = new THREE.WebGLRenderTarget(4, 4), seen = new Set<string>()
    this.scene.traverse((o) => { const m = o as THREE.Mesh, d = m.customDepthMaterial, s = m.material as THREE.ShaderMaterial; if (!d || !m.castShadow || seen.has(d.uuid)) return; seen.add(d.uuid); d.side = s.shadowSide ?? (s.side === THREE.DoubleSide ? THREE.DoubleSide : s.side === THREE.FrontSide ? THREE.BackSide : THREE.FrontSide); const c = new THREE.Mesh(m.geometry, d); c.frustumCulled = false; b.add(c) })
    const o = this.r.getRenderTarget(); this.r.setRenderTarget(rt); this.r.compile(b, this.cam, this.scene); this.r.setRenderTarget(o); rt.dispose()
  }
  /** 載入畫面後面先把每一種東西實際畫一次：著色器、貼圖、幾何都在這裡編好送進顯示卡，遊玩途中第一次出現才不會卡住 */
  private async prewarm() {
    const nap = () => new Promise((r) => setTimeout(r)), old = this.actors, box = new THREE.Group(), ds: DinoMesh[] = [], dg: Danger[] = []
    for (const a of Object.values(this.assets)) { this.r.initTexture(a.map); this.r.initTexture(a.nrm); await nap() } lap('龍貼圖上傳')
    for (const a of Object.values(this.assets)) { const d = new DinoMesh(a); ds.push(d); box.add(d) }
    for (const sh of ['lane', 'arc', 'circle'] as const) dg.push(new Danger(box, sh, 0, 0, 0, 2, 0.6, 1)); const warmRift = this.fx.warm(box); (['amber', 'fish', 'horn', 'tooth', 'claw', 'club', 'ribs', 'feather', 'shell', 'meat', 'scute', 'spine'] as const).forEach((k, i) => { const m = relic(k, 0.4); m.position.set(i - 1, 0.5, 0); box.add(m) }); this.props.warm(box); this.bug.come(new THREE.Vector3(this.cam.position.x, 1, this.cam.position.z), 0.1); this.plants.warm(0, 0, 0, box); this.scene.add(box); this.weather.warm(true); this.actors = []
    const look = (x: number, z: number, yaw: number, h: number, back: number, view: number, dl: number) => { const y = ground(x, z); this.cam.near = 0.12; this.cam.far = 1500; this.cam.fov = 60; this.cam.updateProjectionMatrix(); this.plants.view = view; this.cam.position.set(x - Math.sin(yaw) * back, y + h, z - Math.cos(yaw) * back); this.cam.lookAt(x, y + h * 0.3, z); this.cam.updateMatrixWorld(); box.position.set(x, y + 0.2, z); box.traverse((o) => { o.frustumCulled = false }); ds.forEach((d, i) => { d.position.set((i - ds.length / 2) * 0.6, 0, 2); d.scale.setScalar(0.14); d.setLod(dl) }); this.sky.update(0.01, this.cam.position); this.terrain.update(this.cam.position, Q[this.quality].terr); this.plants.update(this.cam, new THREE.Vector3(x, 0, z), 0.01, 60, this.cam.aspect); this.plants.warm(x, y, z); this.props.update(this.cam, 1); this.fx.update(0.001, this.cam.position, 20); const L = this.sky.light, c = L.shadow.camera; c.left = c.bottom = -20; c.right = c.top = 20; c.near = 1; c.far = 260; c.updateProjectionMatrix(); L.target.position.set(x, 0, z); L.position.copy(G.uSunDir.value).multiplyScalar(130).add(L.target.position); this.r.shadowMap.needsUpdate = true; this.r.render(this.scene, this.cam) }
    this.volcano.group.visible = this.trail.m.visible = this.hop3.m.visible = true; G.uLava.value = 1; lap('預熱準備'); const ca = this.r.compileAsync(this.scene, this.cam); this.warmShadow(); lap('送出編譯'); await ca; lap('等編譯'); look(LM.nest[0], LM.nest[1], 0.6, 1.2, 3, 0.62, 0); lap('巢'); await nap();
    // 巢已帶著所有材質預熱。遠方場景共用相同程式，不在首頁逐一出圖。
    this.weather.warm(false); this.volcano.group.visible = this.trail.m.visible = this.hop3.m.visible = false; G.uLava.value = 0; this.scene.remove(box); warmRift.dispose(); for (const d of dg) d.end(); for (const d of ds) d.retire(); this.actors = old; this.fx.clear(); this.bug.off()
  }
  /** 3D 解析度倍率（介面不受影響） */ private res = 1; setRes(k: number) { if (k === this.res) return; this.res = k; this.resize() }
  redraw = true
  resize() { this.redraw = true; const q = Q[this.quality]; this.r.setPixelRatio(Math.min(devicePixelRatio, q.pr) * this.res); this.r.setSize(innerWidth, innerHeight, false); this.cam.aspect = innerWidth / innerHeight; this.cam.updateProjectionMatrix() }
  setQuality(k: Quality) { this.quality = k; const q = Q[k], L = this.sky.light; if (L.shadow.mapSize.x !== q.sh) { L.shadow.mapSize.set(q.sh, q.sh); L.shadow.map?.dispose(); L.shadow.map = null as any; this.shAt = -1 } this.plants.q = q.plants; this.resize() }
  // ---- 流程工具
  until(p: () => boolean) { return new Promise<void>((ok, no) => this.waits.push({ p, ok, no })) }
  wait(s: number) { const t = this.time + s; return this.until(() => this.time >= t || this.ff && this.skippable) }
  /** 真實時間倒數（不受慢動作影響），重來時清掉 */
  later(s: number, f: () => void) { this.timers.push({ t: s, f }) }
  cancel() { this.timers = []; const w = this.waits; this.waits = []; for (const x of w) x.no(new Cancel()) }
  reset() {
    this.watch?.dispose(); this.watch = undefined
    this.march?.dispose(); this.march = undefined; this.shelter = undefined
    this.bay?.dispose(); this.bay = undefined; this.crown?.dispose(); this.crown = undefined; if (this.echo) this.hud.root.classList.remove('echo'); this.echo = undefined; this.cancel(); this.bug.off(); this.bugIn = 12; this.bugLife = 7; this.bugRest = this.miss = 0; this.noLatch = false; this.ashOn = false; this.ashT = 0; this.vista = 0; this.idle = 0; this.nook = null; this.duel = this.rush = this.punch = this.peek = this.swing = 0; this.spin = null; this.ff = this.noSkip = false; for (const a of this.actors) a.dispose(); this.actors = []; this.fx.clear(); this.hazards.clear(); this.focus = null; this.latch = null; this.grap = null; this.ctx = 'bite'; this.hot = false; this.drop(); this.held = null; this.liftable = []; this.onLift = undefined; this.dash = 0; this.hud.push(-1); this.hud.hush(); this.cine = null; this.objective = null; this.eatable = null; this.ctxT = null; this.tick = null; this.scale = this.scaleTo = 1; this.hidden = false; this.lock = false; this.zoom = this.zoomTo = 1; this.skillMax = 10; this.busy = 0; this.skillQ = this.ranT = this.lead = this.sniffT = 0; this.input.reset(true); /* 上一局按下的不能帶到這一局 */ this.invuln = 0; this.canPounce = true; this.skillCd = 0; this.onSkill = undefined; this.onCatch = undefined; this.snapDone = true; this.hud.boss(null); this.hud.eye(0); this.hud.hid(false); this.hud.cine(false); this.hud.bare(false); this.hud.card(null); this.coach.reset(); this.hud.objective(''); for (const p of G.uPush.value) p.set(0, -999, 0, 0.001) }
  setStage(s: Stage, x: number, z: number, yaw: number, grow = 0) { this.calm = 0; this.stage = s; const c = STAGE[s]; this.grow = grow; const a = this.spawn(c.kind, lerp(c.s0, c.s1, grow), x, z, yaw); this.player = a; a.name = 'player'; a.d.mat.userData.uHero.value = s === 'baby' ? 0.45 : 1; this.hp = 1; this.cy = yaw; this.cp = 0; this.cam.near = c.near; this.cam.fov = c.cam.fov; this.cam.updateProjectionMatrix(); this.plants.view = c.view; this.terrain.uTile.value = s === 'baby' ? 1.25 : s === 'juv' ? 2.1 : 3.0; this.skillMax = s === 'adult' ? 9 : 5; this.snapCam(); return a }
  spawn(k: Kind, S: number, x: number, z: number, yaw = 0, skin: Skin = {}) { const a = new Actor(this, k, S, x, z, yaw, skin); a.d.mat.userData.uHero.value = 0; this.actors.push(a); return a }
  remove(a: Actor) { const i = this.actors.indexOf(a); if (i < 0) return; this.actors.splice(i, 1); a.dispose() }
  addGrow(g: number) { this.grow = clamp(this.grow + g) }
  slow(k: number, s: number) { this.scale = k; this.scaleTo = k; this.scaleT = s }
  addShake(v: number, x?: number, z?: number) { if (x !== undefined) { const d = Math.hypot(x - this.cam.position.x, z! - this.cam.position.z), R = 26 * STAGE[this.stage].view; v *= R / (R + d) } this.shake = Math.min(1, this.shake + v) }
  // ---- 事件
  onStep(a: Actor, x: number, y: number, z: number, f: number) {
    if (!this.fx) return; const S = a.S, big = S > 0.8, me = a === this.player, wet = y < 0.04
    if (this.march && y>ground(x,z)+.35) {
      audio.play(big ? 'step_big' : 'step_mid',{x,z,vol:me ? .7 : .36,ref:12,rate:1.1})
      this.fx.p(x,y+.08,z,{s:.32*S,gs:.8,life:.45,a:.36,vy:.48})
      return
    }
    if (big) { audio.play(a.k.step === 'step_mid' ? 'step_mid' : Math.random() < 0.5 ? 'step_big' : 'step_big2', { x, z, vol: (me ? 0.42 : 0.8) * (0.55 + f * 0.6) * Math.min(1.1, S), rate: (a.k.step === 'step_mid' ? 0.7 : 1.02) + Math.random() * 0.12, ref: 15 }); const d = Math.hypot(x - this.cam.position.x, z - this.cam.position.z); if (d < 70) { this.fx.dust(x, z, S * (0.65 + f * 0.7), me ? 5 : 3, 0.34); if (!me && a.k.quad) this.addShake(0.05 * f * (this.stage === 'baby' ? 2 : 0.5), x, z); else this.addShake((me ? 0.055 : this.stage === 'baby' ? 0.42 : 0.12) * (0.4 + f), x, z) } if (!a.k.quad) this.fx.print(x, z, a.yaw, S * 1.45) }
    else if (S > 0.3) { audio.play('step_mid', { x, z, vol: 0.55 * f, rate: 1.15 / Math.sqrt(S * 2) + Math.random() * 0.1, ref: 9 }); if (f > 0.6) this.fx.dust(x, z, S * (me ? 1.25 : 0.8), me ? 5 : 2, me ? 0.34 : 0.24); if (me && f > 0.5) this.addShake(0.16 * f); if (!a.k.quad) this.fx.print(x, z, a.yaw, S * 1.35) }
    else audio.play('step_small', { x, z, vol: me ? 0.55 : 0.7, rate: 0.9 + Math.random() * 0.35, ref: 3 })
    if (!this.march && !wet && S > 0.3 && (this.ashOn || this.fx.rifts.length) && (me || Math.random() < 0.4)) { const h = this.heat(x, z, S * (me ? 0.8 : 0.5)); if (h > 0.4) { this.fx.scorch(x, z, S * 1.6, a.yaw, !a.k.quad); if (me) this.hop(x, z); else if (Math.hypot(x - this.cam.position.x, z - this.cam.position.z) < 40) audio.play('sizzle', { x, z, vol: 0.4 }) } }
    if (wet) { audio.play('splash', { x, z, vol: Math.min(0.7, 0.18 + S * 0.4), rate: 1.4 - Math.min(0.6, S * 0.6), ref: 10 }); this.fx.dust(x, z, S * 0.7, 3) }
  }
  /** 腳下燙不燙：地面的岩漿裂縫，加上劇情裡剛裂開的那條 */
  heat(x: number, z: number, r: number) { let h = 0; for (const [a, b] of RING9) { const X = x + a * r, Z = z + b * r; if (this.ashOn) h = Math.max(h, molten(X, Z)); if (a === 0 || b === 0) for (const f of this.fx.rifts) h = Math.max(h, f.hot(X, Z)) } return h }
  private hopAt = -9; private hotT = 0
  /** 站在岩漿上不動也會燙 */
  /** 快轉時同一格的前一步：只算位置，姿勢留給最後一步 */ sub = false
  /** 這段過場點一下就能略過 */ get skippable() { return this.playing && this.lock && !this.noSkip && this.hud.inCine && !this.hud.carded }
  private roast(dt: number) { const p = this.player; this.hotT -= dt; if (this.hotT > 0 || p.S < 0.3 || p.leap || this.lock || !this.ashOn && !this.fx.rifts.length) return; this.hotT = 0.2; if (this.time - this.hopAt > 1.5 && this.heat(p.x, p.z, p.S * 0.8) > 0.4) { this.fx.scorch(p.x, p.z, p.S * 1.6, p.yaw); this.hop(p.x, p.z) } }
  /** 踩到岩漿：縮腳跳起來、冒煙、腳印變焦黑；只是嚇一跳，不扣血 */
  private hop(x: number, z: number) {
    const p = this.player; audio.play('sizzle', { vol: 0.95, rate: 0.95 + Math.random() * 0.15 }); buzz('medium'); if (this.time - this.hopAt < 1.5 || p.leap || p.strikeT >= 0 || this.latch || this.grap || this.lock) return; this.hopAt = this.time
    /* 往涼的地方跳：優先順著原本的方向 */ const mv = p.sp > 0.6, d0 = mv ? Math.max(p.S * 2.6, p.sp * 0.42) : p.S * 3.4; let by = p.yaw, bs = 9; for (let i = 0; i < 9; i++) { const y = p.yaw + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (mv ? 0.2 : 0.7), s = this.heat(p.x + Math.sin(y) * d0, p.z + Math.cos(y) * d0, p.S * 0.8) + Math.ceil(i / 2) * 0.07; if (s < bs) { bs = s; by = y } }
    p.jumpTo(p.x + Math.sin(by) * d0, p.z + Math.cos(by) * d0, 0.42, p.S * 1.0); if (!mv) p.wantYaw = by; p.target.jaw = 1.1; this.later(0.4, () => { p.target.jaw = 0 }); audio.play('growl_juv', { vol: 0.75, rate: p.S > 0.8 ? 0.78 : 1.15 }); this.addShake(0.2); void x; void z
  }
  onLand(a: Actor) { const big = a.S; if (a.data.flung) { a.data.flung = false; a.stun = 0.75; a.rig.pose.fall = 1; audio.play('thud', { x: a.x, z: a.z, vol: 0.9, rate: 1.3 }); this.fx.dust(a.x, a.z, a.S * 5, 8, 0.55); return } this.fx.dust(a.x, a.z, big * 1.4, 7); audio.play(a.S > 0.3 ? 'thud' : 'step_small', { x: a.x, z: a.z, vol: 0.6, rate: 0.8 + 0.4 / (1 + big) }); if (a === this.player) { this.addShake(0.12); if (a.data.pounce) { a.data.pounce = false; const t = a.data.pt as Actor | null; if (t && !t.dead && t.gap(a.x + Math.sin(a.yaw) * a.front * 0.5, a.z + Math.cos(a.yaw) * a.front * 0.5) < (a.S * 2.1 + 0.4) * (this.coach.known('pounce') ? 1 : 2.2)) /* 第一次撲：按對時機就算數，不因獵物剛好拐彎而落空 */ this.resolve(t, true); else { a.sp *= 0.3; this.coach.slip('pounce') } } } }
  onBreak(a: Actor, t: Tree) { this.plants.break(t, Math.sin(a.yaw), Math.cos(a.yaw), a.sp); audio.play('treefall', { x: t.x, z: t.z, vol: 0.85, ref: 22, rate: 0.9 + Math.random() * 0.25 }); this.fx.leaves(t.x, t.y + t.s * 0.4, t.z, t.s * 0.7, 12); if (a === this.player) { this.stats.trees++; buzz('medium'); this.addShake(0.16) } }
  onBump(a: Actor, t: Tree) { if (a !== this.player || this.time - (a.data.bump ?? -9) < 1.2) return; a.data.bump = this.time; audio.play('thud', { vol: 0.7, rate: 0.7 }); this.addShake(0.2); this.fx.leaves(t.x, t.y + 9, t.z, 6, 14) }
  hurt(dmg: number, from: { x: number; z: number }, kb: number) { const p = this.player; if (this.invuln > 0 || p.dead || this.lock || p.leap || this.grap) return false; if (this.held) audio.play('chirp_hurt', { vol: 0.8 }); this.latch = null; if (dmg >= 0.1) this.coach.slip('dodge'); this.hp = Math.max(save.precise ? 0 : .18, this.hp - dmg); this.stats.hits++; this.invuln = 1.3; this.hurtAt = this.time; p.hurtT = 0.35; p.knock(from, kb); p.strikeT = -1; this.addShake(0.5); buzz('heavy'); this.hud.hurt(); audio.play('thud', { vol: 1 }); audio.play(this.stage === 'baby' ? 'chirp_hurt' : 'growl_juv', { vol: 0.7, rate: this.stage === 'adult' ? 0.6 : 1 }); this.fx.dust(p.x, p.z, p.S * 1.4, 6); if (this.hp <= 0) this.die(); return true }
  private die() { const p = this.player; p.dead = true; p.stop(); p.target.fall = 0.85; this.slow(0.4, 1.4); this.lock = true; this.onDeath?.() }
  /** 附近發亮的藏身處。pull：多近會被吸過去（公尺）；hold：躲好後先蹲多久 */
  nook: { x: number; z: number; pull: number; grab: number; hold: number; in: boolean } | null = null
  private snug(dt: number, m: number, iy: number) {
    const N = this.nook, p = this.player; if (!N || this.stage !== 'baby') return false; const dx = N.x - p.x, dz = N.z - p.z, d = Math.hypot(dx, dz), a = Math.atan2(dx, dz)
    if (N.in) { if (N.hold > 0) { N.hold -= dt; p.stop(); /* 蹲著時推搖桿：轉頭張望 */ p.rig.lookYaw = m > 0.1 ? clamp(wrap(iy - p.yaw), -1.1, 1.1) : 0; return true } p.rig.lookYaw = 0; if (d > 1.1) N.in = false; return false }
    if (d < 0.42 && (this.coach.done('hide') || m > 0.1 && Math.abs(wrap(a - iy)) <= 1.1)) { N.in = true; p.stop(); if (!this.returning && !this.coach.carry('hide')) this.coach.learn('hide'); return true }
    if (m < 0.05) return false
    if (d > N.pull || save.precise) return false; const off = wrap(a - iy); if (!this.coach.done('hide') && Math.abs(off) > 1.1) return false; if (Math.abs(off) > 2.1 && N.pull < 8) return false; const k = N.pull > 8 ? 1 : clamp(1.25 - d / N.pull, 0.35, 0.95); p.wantYaw = iy + off * k; p.wantSp = Math.min(p.run, p.walk + d * 2) * (d < 0.8 ? 0.6 : 1); return true
  }
  /** 現在咬牠有沒有用：1 有用（按鈕亮）、0.5 咬得到但不是該做的事、0 白咬或會被頂回來（收起按鈕） */
  private worth(t: Actor) { if (t.data.canBite && !t.data.canBite()) return 0; const s = t.state, rec = s === 'rec' || t.stun > 0, front = t.zone(this.player) === 'front'; if (t.data.drive) return 0.5; if (t.kind === 'anky') return s === 'rec' ? 1 : 0; if (t.kind === 'titan') return s === 'kneel' || s === 'pile' || s === 'down' ? 0 : 1; if (t.kind === 'mosa') return s === 'beach' ? 1 : 0; if (s === 'charge' || s === 'roaroff' || s === 'gone') return 0; if (!front || rec) return 1; return t.kind === 'trike' && !t.data.grap ? 0 : 0.5 }
  private ranT = 0
  // ---- 主角操作
  private pick(max: number, cone: number, yaw: number) { let best: Actor | null = null, bs = 1e9; const p = this.player; for (const a of this.actors) { if (a === p || a.dead || !a.onBite || a.data.canBite && !a.data.canBite() || a.data.safe > this.time) continue; const g = a.gap(p.x, p.z); if (g > max) continue; const an = Math.abs(wrap(p.to(a) - yaw)); if (save.precise && an > cone && g > p.S * 2.2) continue; const s = g + an * p.S * (save.precise ? 3.5 : .2) + (!save.precise && this.worth(a) < 1 ? max + 10 : 0); if (s < bs) { bs = s; best = a } } return best }
  /** 不屬於任何恐龍的危險範圍：落雷、奔逃的獸群 */
  hazards = new Set<Danger>(); private hopV = { x: 0, z: 0, yaw: 0, d: 0 }
  private th1 = { on: false, left: 0, away: 0, dist: 0, a: null as Actor | null }; private th2 = { ...this.th1 }
  private weigh(b: typeof this.th1, d: Danger, a: Actor | null, max: number) { const p = this.player; if (d.left < -0.05 || d.left > max || !d.has(p.x, p.z, p.r * 0.9)) return; if (b.on && b.left < d.left) return; const s = Math.sin(d.yaw), c = Math.cos(d.yaw), dx = p.x - d.x, dz = p.z - d.z; b.on = true; b.left = d.left; b.a = a; if (d.shape === 'lane') { const l = dx * c - dz * s, sg = l >= 0 ? 1 : -1; b.away = Math.atan2(sg * c, -sg * s); b.dist = d.half - Math.abs(l) + p.r * 1.3 + p.S * 1.8 } else { b.away = Math.atan2(dx, dz); b.dist = d.R - Math.hypot(dx, dz) + p.r * 1.2 + p.S * 1.1 } }
  private threat(max = 0.95) { const b = max > 1 ? this.th2 : this.th1; b.on = false; b.a = null; for (let i = 0; i < this.actors.length; i++) { const a = this.actors[i]; if (a.danger) this.weigh(b, a.danger, a, max) } if (this.hazards.size) for (const d of this.hazards) this.weigh(b, d, null, max); const B = this.fx.bombs; for (let i = 0; i < B.length; i++) { const d = B[i].d; if (d) this.weigh(b, d, null, max) }; return b.on ? b : null }
  perfectWindow() { const th = this.threat(); return !!th && th.left >= 0 && th.left < 0.5 }
  private control(dt: number) {
    const p = this.player, I = this.input; I.poll(); if (I.act || I.skill || I.stick || this.travel) this.preview = 0; this.steer(); const T = I.take(); if (this.coach.ask?.op === 'hatch' ? T.act : T.down) this.tapped = true; if (!this.lock || !this.hud.inCine || this.hud.carded) this.ff = false; else if (T.down && this.playing && !this.noSkip) { this.ff = true; this.coach.learn('skip') } const st = STAGE[this.stage]; this.hud.joy(I.stick); this.coach.touch(T)
    if (this.crown) { this.crown.input(T.act); return }
    if (this.watch) { this.watch.control(T.act,dt); return }
    if (this.march) { this.march.control(T.act, dt); return }
    if (this.bay) { if (T.act) this.bay.dive(); return }
    if (this.echo) {
      p.stop()
      if (this.echo.cue && (T.act || T.skill)) this.echo.answer(T.act && T.skill ? null : T.act)
      this.hot = this.echo.cue === 'echoBite'

      return
    }
    this.freeCam = Math.max(0, this.freeCam - dt); if ((T.camX || T.camY) && this.playing && !p.dead && !this.lock && !this.cine && !this.grap) {
      const pitch = this.cp
      this.cy -= T.camX * 0.0052; this.cp = clamp(pitch + T.camY * 0.0035, -0.32, 0.65); this.freeCam = 1.4
      this.coach.turned(Math.abs(T.camX) + Math.abs(this.cp - pitch) / 0.0035)
    }
    if (this.lock || p.dead || !this.playing) { if (!p.data.auto) p.stop(); return }
    const m = Math.hypot(I.mx, I.my); this.idle = m > 0.1 || T.act ? 0 : this.idle + dt; this.lead = this.idle ? Math.max(0, this.lead - dt) : 0; this.busy = Math.max(0, this.busy - dt); this.invuln = Math.max(0, this.invuln - dt); this.skillCd = Math.max(0, this.skillCd - dt); /* 咬到一半按吼叫：記著，咬完馬上吼 */ this.skillQ = T.skill ? 0.7 : Math.max(0, this.skillQ - dt)
    const F = this.focus && !this.focus.dead && this.focus.onBite ? this.focus : null
    const iy = this.cy + Math.atan2(-I.mx, I.my)
    if (m > .05 && !this.returning) {
      if (this.coach.carry('move')) this.coach.clearHelp('move')
      this.coach.walked(dt)
    }
    if (this.spin) { if (T.act && this.threat()) this.spin = null; else { this.whirl(dt); return } }
    if (!p.leap && p.strikeT < 0 && this.busy <= 0) {
      if (!this.snug(dt,m,iy)) {
        if (m > .02) {
          p.wantYaw = iy
          p.wantSp = (m < SNEAK ? lerp(.15,1,m/SNEAK)*p.walk : lerp(p.walk,p.run,(m-SNEAK)/(1-SNEAK))) * (p.data.wade ?? 1)
        } else p.stop()
      }
    } else if (p.strikeT >= 0) p.wantSp = Math.min(p.wantSp,p.walk)
    p.target.crouch = this.stage === 'baby' && (this.hideK > 0.4 && (m < 0.4 || !save.precise) || !!this.nook?.in) ? 0.75 : 0
    if (this.grap) {
      if (I.my <= .16) this.grap.armed = true
      this.pushing(dt, T.act || !!this.grap.armed && I.my > .16)
      return
    } if (this.latch) { this.thrashing(dt, T.act); return }
    // 情境按鈕：危險時變閃避（比什麼都優先），追獵時變撲擊，靠近食物變進食
    // 停格時 ctxT 就是示範中的獵物。按下後先核對牠還在撲擊範圍內。
    const shown = T.act && this.ctx === 'pounce' && this.hot && this.coach.op === 'pounce' && (!save.precise || !this.coach.known('pounce')) ? this.ctxT : null
    const pinned = shown && this.actors.includes(shown) && !shown.dead && !shown.leap && shown.onBite && !(shown.data.safe > this.time) && this.leapTo(shown).q < p.S * LEAP ? shown : null
    const th = p.leap ? null : this.threat(); this.hot = false; let c = 'bite', lab = '咬', aid: Actor | null = null; this.ctxT = null
    const kid = this.held || th && save.precise ? null : this.near1(); if (th && !kid) { c = 'dodge'; lab = '閃開'; this.hot = th.left < (this.coach.done('dodge') ? 0.62 : 0.5) }
    else if (this.held) { c = 'dash'; lab = '衝'; this.hot = !this.acting && !p.leap && p.strikeT < 0 }
    else if (kid) { c = 'lift'; lab = '叼'; this.hot = true }
    else if (this.eatable && Math.hypot(this.eatable.x - p.x, this.eatable.z - p.z) < this.eatable.r + p.front) { c = this.eatLab ? 'bite' : 'eat'; lab = this.eatLab || '吃'; this.hot = true }
    else if (this.canPounce && this.stage === 'juv') { /* 跑起來就能撲；剛放開搖桿的一會兒也算，單手玩的人來得及去按 */ this.ranT = m > 0.1 && p.sp > p.walk * 0.4 ? 1.4 : this.ranT - dt; const t = pinned ?? this.pick(p.S * 24, 0.95, m > 0.2 ? iy : p.yaw); if (t && !t.leap && (pinned || this.ranT > 0 && t.gap(p.x, p.z) > p.S * 4.5 || t.data.trick && !this.coach.done('pounce') && t.gap(p.x, p.z) <= p.S * 4.5)) { c = 'pounce'; lab = '撲擊'; this.ctxT = t; /* 亮了就一定撲得到 */ this.hot = this.leapTo(t).q < p.S * LEAP } }
    if (c === 'bite' && lab === '咬' && (!this.liftable.length || save.precise)) { this.ctxT = this.pick(p.front + p.S * 4.2, 1.5, m > 0.2 ? iy : p.yaw); if (!this.ctxT && F && F.gap(p.x, p.z) < p.S * 17) aid = F; const v = this.ctxT ? this.worth(this.ctxT) : this.bugNear ? 1 : 0; this.hot = v === 1 }
    this.ctx = c;  { /* 往哪邊閃：地上亮腳印，按鈕上的箭頭也指同一邊 */ const w = p.leap || c === 'eat' ? null : this.threat(1.6); if (w) { const h = this.hopV; h.x = p.x; h.z = p.z; h.yaw = w.away; h.d = Math.min(p.S * 11, Math.max(p.S * 6, w.dist)); this.hopTo = h } if (w) this.hud.side(Math.sin(w.away - this.cy) > 0) }
    /* 閃避比什麼都優先：吼到一半、咬到一半也閃得掉 */ if (T.act && c === 'dodge' && th && !p.leap) { this.busy = this.skillQ = 0; p.strikeT = -1; this.snapDone = true; p.hush() }
    if (T.act && this.busy <= 0 && !p.leap && p.strikeT < 0 && !(this.skillQ > 0 && this.skillCd <= 0 && !this.held)) {
      /* 咬、撲要真的咬到才算學會 */ if (c === 'eat' || c === 'dash') this.coach.learn(c)
      if (c === 'lift' && kid) this.lift(kid)
      else if (c === 'dash') { this.dash = 0.6; this.busy = 0.25; audio.play(p.afloat ? 'splash' : 'whoosh', { vol: 0.7, rate: 0.9 }); audio.play('strain', { vol: 0.35, rate: 1.2 }); if (p.afloat) this.fx.splash(p.x - Math.sin(p.yaw) * p.S * 2, p.z - Math.cos(p.yaw) * p.S * 2, p.S * 1.6); else this.fx.dust(p.x, p.z, p.S * 1.4, 6); buzz('light') }
      else if (this.eatLab && lab === this.eatLab) { const e = this.eatable!; this.biteSide *= -1; p.wantYaw = Math.atan2(e.x - p.x, e.z - p.z); p.strike(this.biteSide); this.snapDone = true; this.busy = 0.55; p.data.bt = null; p.data.lunge = Math.max(0, Math.hypot(e.x - p.x, e.z - p.z) - p.front); audio.play('whoosh', { vol: 0.4 }); this.later(0.2, () => { audio.play('snap', { vol: 0.8 }); e.fn() }) }
      else if (c === 'eat') { const e = this.eatable!; this.busy = 0.75; p.wantYaw = Math.atan2(e.x - p.x, e.z - p.z); p.stop(); p.target.eat = 1; p.target.jaw = 0.8; audio.play('eat', { vol: 0.8, rate: this.stage === 'baby' ? 1.35 : 0.85 }); this.later(0.62, () => { p.target.eat = 0; p.target.jaw = 0 }); e.fn() }
      else if (c === 'dodge' && th) { const d = Math.min(p.S * 11, Math.max(p.S * 6, th.dist)), x = p.x + Math.sin(th.away) * d, z = p.z + Math.cos(th.away) * d; const lx = Math.sin(th.away - p.yaw), roll = this.stage !== 'adult'; p.jumpTo(x, z, roll ? 0.46 + p.S * 0.12 : 0.34 + p.S * 0.10, p.S * (roll ? 0.25 : 0.45), roll ? (lx > 0 ? -1 : 1) * Math.PI * 2 : 0); if (!roll) { p.rig.roll.v += lx > 0 ? -3 : 3 } if (th.a) p.wantYaw = p.yaw = p.yaw + clamp(wrap(p.to(th.a) - p.yaw), -0.5, 0.5); audio.play('whoosh', { vol: 0.8, rate: 1.1 - p.S * 0.25 }); this.fx.dust(p.x, p.z, p.S * 1.3, 6); this.invuln = Math.max(this.invuln, 0.6); if (th.left >= 0 && th.left < (save.precise ? .5 : .8)) { this.coach.learn('dodge'); this.stats.perfect++; this.slow(0.38, 0.55); this.hud.pop('dodge', 'good'); if (th.a) th.a.data.open = 1 } }
      else if (c === 'pounce' && this.ctxT) this.pounce(this.ctxT)
      else { const t = this.ctxT ?? aid, off = t ? wrap(p.to(t) - p.yaw) : 0; if (t && t === F) { this.freeCam = 0; this.swing = 0.9 } if (t && Math.abs(off) > 0.8) { this.spin = { t, y: p.yaw, off, k: 0, dur: 0.12 + Math.abs(off) * 0.075 * (0.7 + p.S * 0.5) }; audio.play('tailwhoosh', { vol: 0.5, rate: 1.25 }); this.fx.dust(p.x, p.z, p.S * 1.3, 5) } else this.bite(t, m > 0.2 ? iy : p.yaw) }
    }
    if (this.dash > 0) { this.dash -= dt; p.sp = Math.max(p.sp, p.run * (p.afloat ? 0.95 : 1.25)) }
    if (T.skill && this.held) { if (this.skillCd <= 0) { this.skillCd = 2.5; audio.play('growl', { vol: 0.5, rate: 0.7 }); this.later(0.7, () => audio.play('chirp1', { vol: 0.6 })); this.onSkill?.() } } else if (this.skillQ > 0 && this.skillCd <= 0 && this.busy <= 0 && p.strikeT < 0 && !p.leap) { this.skillQ = 0; this.skillCd = this.skillMax; this.stats.roars++; const op = this.coach.skillOp; if (this.stage === 'adult') { p.roar(2.1, 'roar', 1); buzz('heavy'); this.busy = 1.25; p.stop(); this.addShake(0.5); /* 有誰被吼到才算學會 */ const target = this.objective?.a, hits = this.roarWave(p, 34)
      if (op === 'call' || op !== 'rally' && hits && (op === 'counter' ? this.focus?.data.won : op === 'drive' ? p.data.skillGlow : op === 'taunt' || op === 'pile' ? (target?.dist(p) ?? Infinity) < 34 : true)) this.coach.learn(op) } else { this.coach.learn(op); this.sniffT = 5; audio.play(this.stage === 'baby' ? 'chirp2' : 'growl_juv', { vol: 0.6 }) } this.onSkill?.() }
    if (this.sniffT > 0) { this.sniffT -= dt; const o = this.objective; if (o && Math.random() < dt * 34) { const a = Math.atan2(o.x - p.x, o.z - p.z), D = Math.min(Math.hypot(o.x - p.x, o.z - p.z), st.cam.d * 5.5), f = Math.random() * D, s = Math.sin(f * 0.9 / st.cam.d + 1) * st.cam.d * 0.12, x = p.x + Math.sin(a) * f + Math.cos(a) * s, z = p.z + Math.cos(a) * f - Math.sin(a) * s; const river = p.swims && p.z > 145
      // 河面上的路徑光沿水線飄，避免近距離時在龍頭前疊成一團黃霧。
      this.fx.p(x, river ? Math.max(0, ground(x, z)) + .36 + Math.random() * .54 : ground(x, z) + st.cam.h * 0.35 * (0.6 + Math.random() * 0.7), z, { vx: Math.sin(a) * st.cam.d * 0.5, vz: Math.cos(a) * st.cam.d * 0.5, s: st.cam.d * (river ? .022 : .075), gs: st.cam.d * (river ? .006 : .03), life: 1.5, a: river ? .52 : .8, c: [2.1, 1.25, 0.45] }) } }
    if (this.time - this.hurtAt > 5 && this.hp < 1) this.hp = Math.min(1, this.hp + dt * 0.055); this.vault()
  }
  private near1() { const p = this.player; let b: Actor | null = null, bd = p.front + p.S * (save.precise ? 2.4 : 3.5); for (const a of this.liftable) { const d = a.dist(p); if (d < bd) { bd = d; b = a } } return b }
  /** 少年跑著碰到倒木：自己一躍而過，不會卡在木頭前面 */
  private vault() { const p = this.player; if (p.S < 0.16 || p.S >= 0.75 || p.leap || p.strikeT >= 0 || p.sp < p.walk * 0.9) return; for (const l of this.props.logs) { const nx = Math.cos(l.yaw), nz = -Math.sin(l.yaw), q = (p.x - l.x) * nx + (p.z - l.z) * nz, f = (p.x - l.x) * Math.sin(l.yaw) + (p.z - l.z) * Math.cos(l.yaw), sd = q >= 0 ? 1 : -1, go = -(Math.sin(p.yaw) * nx + Math.cos(p.yaw) * nz) * sd; if (Math.abs(f) > l.len / 2 + 0.2 || Math.abs(q) > l.r + p.r * 0.7 + 0.9 + p.sp * 0.06 || go < 0.55) continue; const D = Math.abs(q) + l.r + p.r + 1.6, e = D / go, x = p.x + Math.sin(p.yaw) * e, z = p.z + Math.cos(p.yaw) * e; if (ground(x, z) < 0.1) return; p.wantYaw = p.yaw; p.jumpTo(x, z, 0.42 + e * 0.035, l.r * 2 + 0.55); audio.play('whoosh', { vol: 0.7 }); this.fx.dust(p.x, p.z, p.S * 1.5, 6); buzz('light'); return } }
  /** 兩隻暴龍貼身時把身體撐開，頭碰頭、不會整隻穿過去 */
  private apart(dt: number) { const p = this.player, a = this.focus; if (!a || a.kind !== 'rex' || a.dead || a.ghost || p.leap || a.leap || this.grap || this.cine) return; const d = a.dist(p), fp = Math.max(0, Math.cos(p.to(a) - p.yaw)), fa = Math.max(0, Math.cos(a.to(p) - a.yaw)), w = (p.r + a.r) * 0.9 + fp * (p.front * 0.64 - p.r * 0.9) + fa * (a.front * 0.64 - a.r * 0.9); if (d >= w || d < 0.01) return; const k = Math.min(w - d, 11 * dt), s = (a.x - p.x) / d, c = (a.z - p.z) / d; a.x += s * k * 0.7; a.z += c * k * 0.7; p.x -= s * k * 0.3; p.z -= c * k * 0.3 }
  /** 對手在背後時按咬：先甩過身來，再咬下去 */
  private spin: { t: Actor; y: number; off: number; k: number; dur: number } | null = null; /** 咬對手時鏡頭轉快一點 */ private swing = 0
  private whirl(dt: number) { const s = this.spin!, p = this.player; s.k += dt / s.dur; const u = smooth(0, 1, s.k); p.yaw = p.wantYaw = s.y + s.off * u; p.wantSp = 0; if (p.leap || p.hurtT > 0.3 || s.t.dead) { this.spin = null; return } if (s.k >= 1) { this.spin = null; this.bite(s.t, p.to(s.t)) } }
  /** 蜻蜓：小時候隔一陣子會自己飛來，亂咬兩下沒咬到東西也會飛來，咬到就當點心 */
  bug = new Bug(); private miss = 0; private bugIn = 12; private bugLife = 7; private bugRest = 0; /** 咬到幾隻點心 */ snacks = 0; private mouthV = new THREE.Vector3()
  private bugs(dt: number) {
    const p = this.player, b = this.bug; if (this.stage === 'adult' || !this.playing || this.lock || p.dead || p.data.wade) { if (b.on) b.off(); return } const size = this.stage === 'baby' ? 0.2 : 0.27, m = this.mouthV
    if (b.on) { p.rig.mouth(m); const f = p.front * 0.35 + size; m.x += Math.sin(p.yaw) * f; m.z += Math.cos(p.yaw) * f; m.y = Math.max(m.y + size * 0.5, ground(m.x, m.z) + size); b.update(dt, m, size); return }
    this.bugIn -= dt; this.bugRest -= dt; if (this.chapter === 0 && !this.snacks && this.bugRest <= 0 && this.coach.done('move') /* 還在學走，先不來搶鏡頭 */ && !this.eatable && (this.bugIn <= 0 || this.miss >= 2) && !this.hot && !this.grap && !this.latch && !this.threat() && this.actors.every((a) => a === p || a.dead || a.name === 'mom' || a.dist(p) > 9)) { this.bugIn = 24 + Math.random() * 14; this.miss = 0; const a = p.yaw + (Math.random() - 0.5) * 1.4, d = 4 + p.S * 6; b.come(m.set(p.x + Math.sin(a) * d, ground(p.x, p.z) + 2.4, p.z + Math.cos(a) * d), size, this.bugLife); this.bugLife = 7 }
  }
  /** 馬上叫一隻蜻蜓飛到嘴邊，停 life 秒 */
  treat(life = 7) { this.bugIn = this.bugRest = 0; this.bugLife = life }
  private get bugNear() { const p = this.player; if (!this.bug.on) return false; const m = p.rig.mouth(this.mouthV); return m.distanceTo(this.bug.mesh.position) < p.front * 0.8 + 0.7 }
  private snack() { this.miss = 0; this.bugRest = Math.min(12, 2.5 + ++this.snacks * 1.5); const q = this.bug.mesh.position; this.later(0.17, () => { this.coach.learn('bite'); this.bug.off(); audio.play('snap', { vol: 1, rate: 1.3 }); audio.play('eat', { vol: 1, rate: 1.4 }); this.fx.spark(q.x, q.y, q.z, 0.22, [0.5, 0.95, 0.8], 16); this.hud.pop('eat', 'good'); buzz('medium'); this.addShake(0.22); this.slow(0.2, 0.2); this.addGrow(this.chapter === 0 ? .36 : .03); this.hp = Math.min(1, this.hp + 0.2) }) }
  bite(t: Actor | null, yaw: number) { const sn = !t && this.bugNear; if (sn) { const p = this.player, q = this.bug.mesh.position; yaw = Math.atan2(q.x - p.x, q.z - p.z); this.snack() } else this.miss = t ? 0 : this.miss + 1; this.biting(t, yaw) }
  private biting(t: Actor | null, yaw: number) { const p = this.player; this.biteSide *= -1; p.strike(this.biteSide); this.snapDone = false; p.data.bt = t; p.wantYaw = t ? p.to(t) : yaw; const g = t ? clamp(t.gap(p.x + Math.sin(p.wantYaw) * p.front * 0.8, p.z + Math.cos(p.wantYaw) * p.front * 0.8) + p.S * 0.2, 0, p.S * 4.4) : p.S * 1.1; p.data.lunge = g; audio.play('whoosh', { vol: 0.35, rate: 1.5 - p.S * 0.5 }); const fx = p.x + Math.sin(p.wantYaw) * p.front, fz = p.z + Math.cos(p.wantYaw) * p.front; if (!t && this.plants.coverAt(fx, fz) > 0.2) this.later(0.16, () => { this.fx.leaves(fx, ground(fx, fz) + 0.15, fz, 0.5 + p.S, 9); audio.play('rustle', { vol: 0.7 }) }) }
  /** 撲過去要跳多遠：算進獵物逃跑的距離 */ private jumpPlan = { dur: 0, a: 0, q: 0 }
  private leapTo(t: Actor) { const p = this.player, dur = 0.42 + t.gap(p.x, p.z) * 0.022, px = t.x + Math.sin(t.yaw) * t.sp * dur * 0.9, pz = t.z + Math.cos(t.yaw) * t.sp * dur * 0.9; const plan = this.jumpPlan; plan.dur = dur; plan.a = Math.atan2(px - p.x, pz - p.z); plan.q = Math.hypot(px - p.x, pz - p.z) - p.front * 0.55; return plan }
  pounce(t: Actor) { const p = this.player, { dur, a, q: far } = this.leapTo(t), q = Math.min(p.S * LEAP, far); p.wantYaw = p.yaw = a; p.jumpTo(p.x + Math.sin(a) * q, p.z + Math.cos(a) * q, dur, 0.45 + p.S * 1.5); p.data.pounce = true; p.data.pt = t; p.target.jaw = 1.2; this.later(dur + 0.1, () => { p.target.jaw = 0 }); audio.play('growl_juv', { vol: 0.8, rate: 1.15 }); audio.play('whoosh', { vol: 0.7 }); this.fx.dust(p.x, p.z, p.S * 1.6, 7) }
  /** 咬中判定 */
  resolve(t: Actor, jump = false) { if (!jump && t.data.trick && !this.coach.done('pounce')) return; const p = this.player, zn = t.zone(p), r = t.onBite?.(zn, p); if (!r) return; if (r === 'hit' || r === 'crit') this.coach.learn(jump ? 'pounce' : 'bite'); this.stats.bites++; if (r === 'lock') { audio.play('clash', { vol: 0.8 }); return } const m = p.rig.mouth(this.mouthV), S = p.S
    if (r === 'block') { audio.play('clash', { vol: 1 }); this.fx.spark(m.x, m.y, m.z, S * 1.1); this.hud.pop('block', 'bad'); this.hurt(this.stage === 'adult' ? 0.12 : 0.2, t, 9 * Math.sqrt(S)); return }
    audio.play('snap', { vol: 0.9, rate: 1.35 - S * 0.5 }); audio.play('thud', { vol: r === 'armor' ? 0.4 : 0.9 }); this.fx.dust(m.x, m.z, S * 0.9, 4); this.fx.spark(m.x, m.y, m.z, S * (r === 'crit' ? 1.25 : 0.8), r === 'armor' ? [0.7, 0.66, 0.6] : [1.5, 0.95, 0.5]); if (r !== 'armor') { t.hurtT = 0.3; t.knock(p, 3.4 * Math.sqrt(S) * (r === 'crit' ? 1.5 : 1)) } else this.hud.pop('block', 'bad')
    this.addShake(r === 'crit' ? 0.55 : 0.36); this.punch = r === 'crit' ? 1 : 0.6; buzz(r === 'crit' ? 'heavy' : 'medium'); this.slow(0.03, r === 'crit' ? 0.13 : 0.085)
    if (r === 'armor' || this.stage === 'baby') return; const small = t.S * (t.kind === 'raptor' || t.kind === 'ornitho' ? 1 : 3) < S * 0.72
    if (small && this.stage === 'adult') this.fling(t); else if (!small && !t.dead && !t.danger && !this.noLatch && !t.swim && t.kind !== 'titan') { this.latch = { t, left: 1.05, n: 0, side: this.biteSide }; p.strikeT = -1 } }
  /** 小獵物被叼起來甩飛，翻滾落地再爬起來 */
  fling(t: Actor) { const p = this.player, a = p.yaw + this.biteSide * (0.7 + Math.random() * 0.5), d = 8 + Math.random() * 5; t.stun = 0; t.jumpTo(t.x + Math.sin(a) * d, t.z + Math.cos(a) * d, 0.85, 3.2, this.biteSide * Math.PI * 4); t.data.flung = true; this.slow(0.25, 0.16); audio.play('screech', { x: t.x, z: t.z, vol: 0.8, rate: 1.25 }); audio.play('tailwhoosh', { vol: 0.8, rate: 1.3 }) }
  /** 點一次就甩開 */
  private thrashing(dt: number, act: boolean) {
    const L = this.latch!, p = this.player, t = L.t; if (save.precise && this.coach.done('shake')) L.left -= dt; t.stun = Math.max(t.stun, 0.12); p.stop(); p.wantYaw = p.to(t); p.target.strike = 0.62; p.target.jaw = 0.42; this.ctxT = t; this.ctx = 'shake';  this.invuln = Math.max(this.invuln, 0.1); this.idle = 0;
    if (t.dead) { this.releaseBite(); return } if (act) { L.n = 3; this.coach.learn('shake'); L.side *= -1; L.left = Math.max(L.left, 0.5); p.target.sweep = L.side * 1.15; const m = p.rig.mouth(this.mouthV), last = L.n >= 3; audio.play('rip', { vol: 0.75, rate: 0.95 + L.n * 0.08 }); audio.play('growl', { vol: 0.35, rate: 1.4 }); this.fx.spark(m.x, m.y, m.z, p.S * 0.95, [1.3, 0.8, 0.45], 7); this.fx.dust(t.x, t.z, t.S * 1.3, 5); t.hurtT = 0.22; t.rig.roll.v += L.side * 7; const s = L.side * 2.4; t.kx += Math.cos(p.yaw) * s; t.kz -= Math.sin(p.yaw) * s; this.addShake(0.2 + L.n * 0.06); this.slow(0.14, 0.05); buzz(last ? 'heavy' : 'medium')
      if (last) { this.releaseBite(); const z = t.zone(p), r = t.onBite?.(z === 'front' ? 'side' : z, p); if (r === 'hit' || r === 'crit') { t.knock(p, 7 * Math.sqrt(p.S)); this.slow(0.1, 0.12); this.addShake(0.35); audio.play('thud', { vol: 1, rate: 0.8 }) } return } }
    if (L.left <= 0) { this.coach.slip('shake'); this.releaseBite() }
  }
  private releaseBite() { const p = this.player; p.target.strike = 0; p.target.jaw = 0; p.target.sweep = 0; this.latch = null; this.busy = 0.18 }
  /** 開始角力：兩邊頭頂頭，點一下往前推 */
  grapple(t: Actor, pull: number, done: (ok: boolean) => void) { const p = this.player, a = p.to(t), gap = p.front * 0.86 + t.front * 0.86, mx = (p.x + t.x) / 2, mz = (p.z + t.z) / 2; this.latch = null; p.strikeT = -1; t.strikeT = -1; t.threat(null); t.stun = 0; this.grap = { t, armed: this.input.my <= .16, v: 0.45, left: 4.5, pull, gap, tap: this.time, brain: t.brain, ax: Math.sin(a), az: Math.cos(a), done }; t.brain = (q) => { q.stop(); q.wantYaw = a + Math.PI; q.target.lower = 0.42; q.target.jaw = 0.75; q.target.crouch = 0.3 }; p.wantYaw = a; p.jumpTo(mx - Math.sin(a) * gap / 2, mz - Math.cos(a) * gap / 2, 0.24, 0.1); t.jumpTo(mx + Math.sin(a) * gap / 2, mz + Math.cos(a) * gap / 2, 0.24, 0.1); t.wantYaw = a + Math.PI; audio.play('bonk', { vol: 1 }); audio.play('strain', { vol: 0.9 }); this.addShake(0.6); this.slow(0.2, 0.25); this.input.act = false }
  private pushing(dt: number, act: boolean) {
    const q = this.grap!, p = this.player, t = q.t; const learning = !save.precise || !this.coach.done('push'); if (!learning) q.left -= dt; p.stop(); this.idle = 0; this.ctx = 'push'; this.ctxT = t;  p.target.lower = 0.42; p.target.jaw = 0.75; p.target.crouch = 0.3; p.wantYaw = Math.atan2(q.ax, q.az); const v0 = q.v; if (!learning) q.v -= (q.pull + (4.5 - q.left) * 0.008) * dt; if (act) { q.v = 1; q.tap = this.time; this.addShake(0.12); buzz('light'); audio.play('thud', { vol: 0.4, rate: 0.7 + q.v * 0.5 }); this.fx.dust(p.x - q.ax * p.S, p.z - q.az * p.S, p.S * 1.3, 4); p.data.pushT = 0.12 } p.data.pushT = Math.max(0, (p.data.pushT ?? 0) - dt)
    p.target.strike = p.data.pushT > 0 ? 0.5 : 0.12; const mv = (q.v - v0) * 9; if (!p.leap && !t.leap) { p.x += q.ax * mv; p.z += q.az * mv; t.x = p.x + q.ax * q.gap; t.z = p.z + q.az * q.gap; p.target.sweep = Math.sin(this.time * 5) * 0.16; t.target.sweep = -Math.sin(this.time * 5 + 0.6) * 0.16 } if (Math.random() < dt * 9) { this.fx.dust(t.x + q.ax * t.S, t.z + q.az * t.S, t.S * 1.2, 2); this.addShake(0.05) } if (Math.random() < dt * 0.7) audio.play('strain', { vol: 0.7, rate: 0.85 + Math.random() * 0.3 }); this.hud.push(clamp(q.v))
    if (q.v >= 1 || q.v <= 0 || q.left <= 0 || t.dead) { const ok = q.v >= 0.38; this.grap = null; t.brain = q.brain; if (ok && (!learning || q.v >= 1)) this.coach.learn('push'); else this.coach.slip('push'); this.hud.push(-1); p.target = {}; t.target = {}; this.busy = 0.2; if (ok) { t.knock(p, 15); t.rig.roll.v += 9; this.stats.pushes++; this.addShake(0.7); this.slow(0.2, 0.35); audio.play('thud', { vol: 1, rate: 0.65 }); this.fx.dust(t.x, t.z, t.S * 2.4, 12, 0.6); buzz('heavy') } else { p.knock(t, 13); this.invuln = 0; this.hurt(0.13, t, 3) } q.done(ok) }
  }
  /** 叼在嘴裡的東西 */
  // ---- 叼孩子：靠近了按主按鈕就叼起來；叼著時不能咬，主按鈕變成往前衝
  /** 現在可以叼的 */ liftable: Actor[] = []; /** 正叼著的 */ held: Actor | null = null; private loadT = 0; onLift?: (a: Actor) => void; /** 衝刺剩下的秒數 */ private dash = 0; private skillQ = 0
  private lift(a: Actor) { const p = this.player; this.busy = 0.55; p.stop(); p.wantYaw = p.to(a); p.target.eat = p.afloat ? 0.25 : 0.95; p.target.jaw = 0.7; a.brain = null; a.stop(); audio.play('whoosh', { vol: 0.3, rate: 1.2 }); this.later(0.34, () => { this.held = a; this.coach.learn('lift'); this.loadT = 0; a.ghost = true; p.target.eat = 0; p.target.jaw = 0.35; audio.play('chirp1', { vol: 0.9, rate: 1.1 }); buzz('light'); this.hud.pop('lift', 'good'); this.liftable = this.liftable.filter((q) => q !== a); this.onLift?.(a) }) }
  /** 放下來；回傳放下的那隻 */
  putDown() { const a = this.held, p = this.player; if (!a) return null; this.held = null; this.dash = 0; const x = p.x + Math.sin(p.yaw + 0.5) * p.S * 3, z = p.z + Math.cos(p.yaw + 0.5) * p.S * 3; a.ghost = false; const P = a.rig.pose; P.air = 0; P.pitch = 0; a.target = {}; a.place(x, z, p.yaw + 2); p.target.jaw = 0; p.target.eat = 0.7; this.later(0.5, () => { if (!this.held) p.target.eat = 0 }); audio.play('chirp2', { vol: 0.8, rate: 1.1 }); this.fx.dust(x, z, a.S * 3, 4); buzz('light'); return a }
  /** 叼著的孩子掛在嘴邊晃 */
  private haul(dt: number) { const a = this.held; if (!a) return; const p = this.player, m = p.rig.mouth(this.mouthV), S = a.S, k = smooth(0, 0.22, this.loadT += dt), y = p.yaw + 1.45, P = a.rig.pose, sw = Math.sin(this.time * 5.2) * clamp(p.sp / 5, 0.12, 0.6), x = m.x - Math.sin(y) * S * 1.5, z = m.z - Math.cos(y) * S * 1.5; a.yaw = a.wantYaw = y; a.sp = 0; a.x = lerp(a.x, x, k); a.z = lerp(a.z, z, k); a.target.pitch = -0.42 + sw * 0.16; a.target.lower = 0.35; a.target.jaw = Math.max(0, Math.sin(this.time * 1.7)) ** 6 * 0.8; P.air = lerp(P.air, Math.max(0.02, m.y - S * 3.35 - a.floor(a.x, a.z)), k); a.rig.roll.v += Math.cos(this.time * 5.2) * dt * 6 }
  hold(o: THREE.Object3D) { this.drop(); this.carry = o; this.scene.add(o) }
  drop() { this.carry?.removeFromParent(); const o = this.carry; this.carry = null; return o }
  /** 先按著等的吼叫作廢（技能鈕換了用途） */ unqueue() { this.skillQ = 0 }
  /** 回傳吼到幾隻 */
  roarWave(from: Actor, R: number) { for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; this.fx.p(from.x + Math.sin(a) * 3, ground(from.x, from.z) + 0.5, from.z + Math.cos(a) * 3, { vx: Math.sin(a) * 26, vz: Math.cos(a) * 26, s: 1.8, gs: 3.5, life: 0.9, a: 0.32 }) } let n = 0; for (const a of this.actors) if (a !== from && !a.dead && a.dist(from) < R && a.data.onRoar?.(from) === true) n++; return n }
  // ---- 每幀
  /** 推著走或停著不動時，鏡頭慢慢轉向某個目標；玩家自己轉鏡頭時不搶 */
  aim(o: { x: number; z: number }, dt: number, k: number) { const p = this.player; if (this.freeCam <= 0 && (p.sp > 0.4 || this.idle > 0.8)) this.cy += wrap(p.to(o) - this.cy) * (1 - Math.exp(-dt * k)) }
  snapCam() { const p = this.player, c = STAGE[this.stage].cam; this.camLook.set(p.x, ground(p.x, p.z) + c.l, p.z); this.camPos.set(p.x - Math.sin(this.cy) * c.d, ground(p.x, p.z) + c.h, p.z - Math.cos(this.cy) * c.d); this.lookF.copy(this.camLook) }
  private duel = 0; private rush = 0; /** 開闊的地方鏡頭壓低一點、抬頭看遠方：火山、大海 */ vista = 0; private vs = 0; /** 躲好時鏡頭升高，越過葉子偷看 */ private peek = 0; private blow = 0; /** 咬中時鏡頭往前頂一下 */ private punch = 0
  private shelter?: { nook: Game['nook']; angle: number }
  private shelterCamera(eye: THREE.Vector3, look: THREE.Vector3) {
    const p=this.player, d=p.S*16, pad=p.S*4.6
    const base=this.shelter?.nook===this.nook && this.shelter ? this.shelter.angle : this.cy
    // 定住安全的機位。樹根、鼻尖、尾巴任一處進入視線才換邊。
    for (let i=0; i<12; i++) {
      const a=base+Math.ceil(i/2)*(i%2 ? 1 : -1)*Math.PI/6
      const dx=-Math.sin(a), dz=-Math.cos(a)
      const blocks=(x:number,z:number,r:number)=>{
        x-=p.x; z-=p.z
        const t=clamp(x*dx+z*dz,0,d)
        return Math.hypot(x-dx*t,z-dz*t)<r+pad
      }
      let blocked=false
      this.plants.near(p.x,p.z,d+3,t=>{ if (blocks(t.x,t.z,t.r*1.45)) blocked=true })
      if (blocked) continue
      for (const q of this.actors) {
        if (q===p || q.data.hideMe || q.dead) continue
        for (let k=-3; k<=3; k++) {
          const u=(k<0 ? q.k.back : q.k.front)*q.S*k/3
          if (blocks(q.x+Math.sin(q.yaw)*u,q.z+Math.cos(q.yaw)*u,q.r*1.45)) { blocked=true; break }
        }
        if (blocked) break
      }
      if (blocked) continue
      if (this.shelter?.nook!==this.nook || i) this.shelter={nook:this.nook,angle:a}
      eye.set(p.x+dx*d,p.rig.y+p.S*11,p.z+dz*d)
      look.set(p.x-dx*p.S*2,p.rig.y+p.S*3.6,p.z-dz*p.S*2)
      return
    }
    eye.set(p.x,p.rig.y+p.S*18,p.z-.3)
    look.set(p.x,p.rig.y+3*p.S,p.z)
  }
  private camera(dt: number, rdt: number) {
    const c = STAGE[this.stage].cam, p = this.player; this.cineT += rdt; const pos = this.cPos, look = this.cLook; let fov = c.fov
    if (this.cine) { const f = this.cine(this.cineT, pos, look); if (f) fov = f; this.camPos.copy(pos); this.camLook.copy(look) }
    else {
      const k = p.S / STAGE[this.stage].s0, f = this.focus && !this.focus.dead ? this.focus : null, /* 決鬥：越近鏡頭越低越貼，低到肩膀高 */ near = f ? 1 - smooth(13 * p.S, 34 * p.S, p.dist(f)) : 0; this.duel = damp(this.duel, near, 2.2, dt); this.zoom = damp(this.zoom, this.zoomTo * (this.latch ? 0.6 : this.grap ? 0.7 : f ? lerp(0.96, 0.72, near) : 1), this.latch ? 7 : this.grap ? 4 : 1.9, dt); /* 幼龍：長大一點才拉遠；跑的時候鏡頭會落後，先扣掉，牠才不會一跑就變小 */ const baby = this.stage === 'baby', sp = clamp(p.sp / p.run), /* 朝鏡頭跑過來：鏡頭要退，不能再拉近 */ to = Math.cos(p.yaw - this.cy), far = baby ? (1 + 0.3 * this.grow) * (1 - (to > 0 ? 0.28 : 0.3) * to * sp) : 1 - Math.min(0, to) * 0.12 * sp, /* 衝刺：壓低、拉寬，速度感才出得來 */ rush = baby || f ? 0 : smooth(0.55, 0.95, sp); let D = c.d * k * this.zoom * far * (1 - (this.stage === 'juv' ? 0.28 : 0.14) * this.rush), Hh = c.h * k * (0.6 + 0.4 * this.zoom) * far * (1 - 0.54 * this.duel) * (1 - (this.stage === 'juv' ? 0.45 : 0.28) * this.rush)
      const vs = this.vs = damp(this.vs, f || baby ? 0 : this.vista, 1.6, dt); Hh *= 1 - 0.34 * vs; const pk = this.peek = damp(this.peek, baby && this.nook?.in ? 1 : 0, 2.6, dt); D *= 1 + 1.1 * pk; Hh += (0.98 - Hh * 0.5) * pk; const cl = c.l * k + 0.34 * pk
      // 只改追拍，不縮短嗅跡、震動和遮擋判斷使用的距離。近身纏鬥沿用原來的取景。
      const adult = this.stage === 'adult', follow = baby ? 0 : 1 - this.duel
      D *= 1 - follow * (adult ? .24 : .16) * (1 - .55 * this.rush)
      Hh *= 1 - follow * (adult ? .41 : .24)
      D = Math.min(D, p.S * 17.5)
      const rise = this.march?.step === 0 && this.objective ? smooth(12, 38, p.dist(this.objective)) : 0
      Hh -= rise * 2.25
      this.rush = damp(this.rush, rush, rush > this.rush ? 2.6 : 4, dt)
      if (this.grap) { const a = Math.atan2(this.grap.ax, this.grap.az); this.cy += wrap(a + this.side * 1.15 - this.cy) * (1 - Math.exp(-dt * 3)) } else if (this.freeCam <= 0) { if (f) { const a = p.to(f), d = p.dist(f); const off = wrap(this.cy - a); if (Math.abs(off) > 0.12) this.side = Math.sign(off); this.cy += clamp(wrap(a + this.side * lerp(0.6, 1.3, this.duel) - this.cy), -1.6, 1.6) * (1 - Math.exp(-dt * (this.swing > 0 ? 5.5 : 2.4))) * (this.swing > 0 ? 1 : smooth(3, 9, d)); this.swing = Math.max(0, this.swing - dt) } else if (!this.target && p.sp > 0.1) { const dy = wrap(p.yaw - this.cy); if (Math.abs(dy) < 2.5) this.cy += dy * (1 - Math.exp(-dt * 1.35 * Math.min(1, sp * 1.6))) } else if (!this.target && this.idle > 3 && !this.lock) { const dy = wrap(p.yaw + 0.85 - this.cy); this.cy += clamp(dy, -0.5, 0.5) * dt * 0.35 } this.cp = damp(this.cp, 0, 0.7, dt) }
      const gx = p.x, gz = p.z, gy = ground(gx, gz) * 0.35 + p.rig.y * 0.65 - (p.rig.pose.air * 0.6); const pit = this.cp, sx = Math.sin(this.cy), cz = Math.cos(this.cy), hd = Math.cos(pit) * D
      this.lookF.x = damp(this.lookF.x, gx + Math.sin(p.yaw) * p.S * 1.2, 11, dt); this.lookF.z = damp(this.lookF.z, gz + Math.cos(p.yaw) * p.S * 1.2, 11, dt); this.lookF.y = damp(this.lookF.y, gy + cl, 7, dt)
      pos.set(this.lookF.x - sx * hd, 0, this.lookF.z - cz * hd); pos.y = Math.max(this.lookF.y - cl + Hh + Math.sin(pit) * D, ground(pos.x, pos.z) + Hh * 0.42, 0.25 * k)
      this.camPos.x = damp(this.camPos.x, pos.x, 13, dt); this.camPos.z = damp(this.camPos.z, pos.z, 13, dt); this.camPos.y = damp(this.camPos.y, pos.y, 6, dt); { /* 鏡頭不鑽進身體：從嘴到尾巴根整條都要留距離 */ const s = Math.sin(p.yaw), c_ = Math.cos(p.yaw), F = p.front * 1.15, u = clamp((this.camPos.x - p.x) * s + (this.camPos.z - p.z) * c_, -p.S * 3, F), dx = this.camPos.x - p.x - s * u, dz = this.camPos.z - p.z - c_ * u, d = Math.hypot(dx, dz), m = Math.min(D * 0.62, p.S * (baby ? 6.6 : 7.5)); if (d < m && !this.latch && !this.grap) { const o = d > 1e-3 ? (m - d) / d : 0; this.camPos.x += dx * o; this.camPos.z += dz * o } } this.camLook.copy(this.lookF); this.camLook.y += vs * D * 0.27; this.camLook.x += sx * D * 0.22; this.camLook.z += cz * D * 0.22; if (f) { const q = Math.min(lerp(0.34, 0.5, this.duel), 7 * p.S / Math.max(p.dist(f), 1)); this.camLook.x = lerp(this.camLook.x, f.x, q); this.camLook.z = lerp(this.camLook.z, f.z, q) } fov = c.fov + sp * (baby ? 1 : 5) + this.rush * 7 - follow * (2 + this.rush * 3)
      // 灰雨開場留出山口和煙柱，接近孩子時平順回到追拍。
      if (rise) {
        this.camLook.y += rise * 2.8
        fov += rise * 10
      }
    }
    this.shake = Math.max(0, this.shake - rdt * 1.5); const s = this.shake * this.shake, tt = this.time * 21, amp = c.d * 0.045; this.cam.position.copy(this.camPos); this.cam.position.x += noise2(tt, 1) * s * amp; this.cam.position.y += noise2(tt, 9) * s * amp * 1.3;
    const lookAt = this.view.copy(this.camLook)
    if (this.watch?.cp === 21 && !this.cine && this.objective) {
      const near = 1-smooth(9,16,p.dist(this.objective))
      const eye = this.cam.position, d = 10.3*Math.max(1,1.85/this.cam.aspect)
      const x = lerp(p.x,this.objective.x,.48), z = lerp(p.z,this.objective.z,.48)
      eye.lerp(this.fcs.set(x-d*Math.sin(this.cy),ground(x,z)+4.4,z-d*Math.cos(this.cy)),near)
      eye.y = Math.max(eye.y,ground(eye.x,eye.z)+1)
      lookAt.lerp(this.fcs.set(x,ground(x,z)+1.84,z),near)
      fov = lerp(fov,44,near)
    }
    if (this.preview > 0 && this.target && (!this.cine || this.bay || this.crown)) {
      const u = !this.cine && this.preview > 1 ? smooth(1,2.5,this.preview) : 0
      const near = this.cine && this.preview > 1 ? .2*smooth(1,2.5,this.preview) : this.preview <= 1 ? Math.sin(Math.PI*this.preview)*.18 : 0
      const v = this.introTarget
      if (u) {
        const pos = this.cam.position
        pos.lerp(this.fcs.set(v.x-Math.sin(this.cy)*c.d,Math.max(v.y,0)+c.h*.75,v.z-Math.cos(this.cy)*c.d),u)
        pos.y = Math.max(pos.y,ground(pos.x,pos.z)+p.S)
      }
      lookAt.lerp(v, u + near*Math.min(1,c.d/Math.max(1,p.dist(v))))
      this.preview = Math.max(0,this.preview-rdt)
    }
    if (this.nook?.in && !this.cine) this.shelterCamera(this.cam.position,lookAt)
    else if (this.nook && !this.cine) {
      // 迅猛龍從背後走過時，把鏡頭收進牠和幼龍之間，保留原本的高度。
      const eye = this.cam.position, dx = eye.x-p.x, dz = eye.z-p.z, d = Math.hypot(dx,dz)
      let reach = d
      for (const a of this.actors) {
        if (a === p || !a.d.visible || a.dead || d < .01) continue
        const x = a.x-p.x, z = a.z-p.z, r = a.r*2 + .25, along = (x*dx+z*dz)/d
        if (along > 0 && along < d+r && Math.abs(x*dz-z*dx) < r*d)
          reach = Math.min(reach, Math.max(p.S*6,along-r))
      }
      if (reach < d) {
        eye.x = p.x+dx*reach/d; eye.z = p.z+dz*reach/d
        // 收近時一併把視線拉回幼龍，否則原來的遠望角度會把牠擠出下緣。
        lookAt.lerp(this.fcs.set(p.x,p.rig.y+3*p.S,p.z),1-smooth(.55,1,reach/d))
      }
    }
    this.cam.lookAt(lookAt); this.punch = damp(this.punch, 0, 7, rdt); if (this.punch > 0.02) { fov -= this.punch * 7; this.cam.fov = Math.min(this.cam.fov, fov + 1) } this.cam.rotateZ(noise2(tt, 17) * s * 0.035)
    // 矮螢幕把幼龍放在畫面下半部，頭頂留給步驟列和路標，腳下仍留邊。
    if (this.stage === 'baby' && !this.cine) {
      const h = this.hud.height
      this.cam.rotateX(Math.atan(clamp(152/h-.31,0,.17)*2*Math.tan(fov*Math.PI/360)))
    }
    if (Math.abs(this.cam.fov - fov) > 0.05) { this.cam.fov = damp(this.cam.fov, fov, 4, rdt); this.cam.updateProjectionMatrix() } this.cam.updateMatrixWorld()
    const e = this.cam.matrixWorld.elements; audio.lx = this.cine ? this.camPos.x : lerp(this.camPos.x, p.x, 0.5); audio.lz = this.cine ? this.camPos.z : lerp(this.camPos.z, p.z, 0.5); audio.rx = e[0]; audio.rz = e[2]
  }
  watch?: Watch
  march?: March
  bay?: Bay
  crown?: Crown
  echo?: { cue: 'echoBite' | 'echoRoar' | null; answer: (bite: boolean | null) => void }
  canRally() { return (this.objective?.a?.dist(this.player) ?? Infinity) <= 14 }
  update(rdt: number) {
    rdt = Math.min(rdt, 0.05); if (this.paused) return false
    if (this.skippable && this.input.down) this.freeze = 0
    if (this.freeze > 0) { this.freeze -= rdt; this.projectMarker(this.target,rdt); return false }
    if (this.coach.waiting(rdt)) {
      if (this.hud.joy(this.input.stick) || this.redraw) this.projectMarker(this.target ?? this.objective,rdt)
      return false
    }
    if (this.scaleT > 0) { this.scaleT -= rdt } else this.scaleTo = 1; this.scale = this.scaleT > 0 ? this.scale : damp(this.scale, this.scaleTo, 9, rdt); const dt = rdt * this.scale; this.time += dt; this.calm += rdt; { const L = this.timers; for (let i = 0, n = L.length; i < n && L === this.timers; i++) { const t = L[i]; if ((t.t -= rdt) <= 0) { L.splice(i--, 1); n--; t.f() } } }
    const w = this.waits; for (let i = 0, n = w.length; i < n && w === this.waits; i++) { const x = w[i]; let y = false; try { y = x.p() } catch (e) { console.error(e) } if (y) { w.splice(i--, 1); n--; x.ok() } }
    const p = this.player; if (!p) return false; const st = STAGE[this.stage]; this.control(dt); this.bugs(dt); this.tick?.(dt)
    const wantS = lerp(st.s0, st.s1, this.grow); if (Math.abs(p.S - wantS) > 1e-4) { p.S = damp(p.S, wantS, 1.6, dt); p.rig.S = p.S }
    // 咬擊推進與判定
    if (p.strikeT >= 0) { const D = 0.5 * Math.pow(p.S, 0.28) + 0.12, u = p.strikeT / D; if (u > 0.27 && u < 0.5) { const v = (p.data.lunge ?? 0) / (0.23 * D) * dt; p.x += Math.sin(p.yaw) * v; p.z += Math.cos(p.yaw) * v } const t = p.data.bt as Actor | null; if (t && u < 0.4) { p.yaw += clamp(wrap(p.to(t) - p.yaw), -dt * 7, dt * 7); p.wantYaw = p.yaw } if (u >= 0.48 && !this.snapDone) { this.snapDone = true; const hx = p.x + Math.sin(p.yaw) * p.front * 0.95, hz = p.z + Math.cos(p.yaw) * p.front * 0.95; const o = t && !t.dead && t.gap(hx, hz) < p.S * (save.precise ? 1.5 : 3.2) ? t : this.actors.find((a) => a !== p && !a.dead && a.onBite && a.gap(hx, hz) < p.S * 0.8); if (o) this.resolve(o); else audio.play('snap', { vol: 0.4, rate: 1.3 - p.S * 0.4 }) } }
    // 躲藏
    if (this.stage === 'baby') { const c = this.props.inLog(p.x, p.z) || this.nook?.in ? 1 : this.plants.coverAt(p.x, p.z); this.hideK = damp(this.hideK, c, 8, dt); this.hidden = this.hideK > 0.36 } else this.hidden = false
    const cx = this.cam.position.x, cz = this.cam.position.z, V = st.view
    const cine = !!this.cine, tmp = this.tmpA; tmp.length = 0; for (let i = 0; i < this.actors.length; i++) tmp.push(this.actors[i]); this.fr.setFromProjectionMatrix(this.pv.multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse)); if (!this.sub) this.odd++; /* 照畫出來的格數算：快轉一格更新兩次，不然隔格的永遠輪不到 */ let top = 0, furry = 0; /* 一次十隻以上（群聚、結尾合照）：只有主角用最細的，其他省一級、骨架隔格更新 */ const crowd = tmp.length > 10
    for (let i = 0; i < tmp.length; i++) { const a = tmp[i], d = Math.hypot(a.x - cx, a.z - cz), sz = a.S * 11, ratio = sz / Math.max(d, 0.1), near = !a.data.far && ratio > (cine ? 0.35 : 0.62) && (!a.d.fur.length || ++furry <= 1) && ++top <= (crowd ? 0 : 3) /* 一格最多三隻用最細的模型（有絨毛的只算一隻），主角另外算 */, lod = a === p || near ? 0 : ratio > (crowd ? 0.2 : 0.14) ? 1 : 2;
      // 看不到（連影子都進不了畫面）的恐龍：不畫、不算骨架、不上傳；很遠的骨架隔格更新
      const wasVisible = a.d.visible, see = a === p || d < 330 && !a.data.hideMe && (cine && d < 140 || this.sees(a, d)); a.d.visible = see; if (see) { a.d.setLod(lod); a.d.mesh.castShadow = lod < 2 && (!a.data.far || !!this.march || !!this.watch) } const rest = a.sp < 0.05 && !a.leap && !a.dead; /* 主角以外：小的、或站著不動的隔格解姿勢；又小又站著的四格一次 */ a.d.still = (!see || this.sub) && !a.rig.contact || wasVisible && a !== this.held && a !== p && !a.rig.contact && ratio < (crowd && cine ? 0.8 : rest ? 0.4 : 0.2) && ((this.odd + i) & (rest && ratio < 0.14 ? 3 : 1)) !== 0; a.update(dt, a !== p && ratio < 0.25); if (!a.ghost && (!rest || a === p)) this.props.collide(a) }
    this.bay?.pose()
    this.apart(dt)
    { const N = this.nook, L = G.uGlow.value; L.w = damp(L.w, N && !N.in && !this.lock ? 1 : 0, 5, dt); if (L.w < 0.01) L.w = 0; if (N) { L.x = N.x; L.y = N.z } }
    // 植物被身體推開：主角三個點＋最近的大型動物
    const U = G.uPush.value, s = Math.sin(p.yaw), c = Math.cos(p.yaw), r = p.S * 1.5; U[0].set(p.x + s * p.S * 0.4, p.rig.y, p.z + c * p.S * 0.4, r); U[1].set(p.x + s * p.S * 3.0, p.rig.y, p.z + c * p.S * 3.0, r * 0.9); let n: Actor | null = null, nd = 1e9; for (const a of this.actors) if (a !== p) { const d = a.dist(p) / a.S; if (d < nd && a.S > 0.2) { nd = d; n = a } } if (n) { const s2 = Math.sin(n.yaw), c2 = Math.cos(n.yaw); U[2].set(n.x + s2 * n.S, n.rig.y, n.z + c2 * n.S, n.S * 1.7); U[3].set(n.x + s2 * n.S * 3, n.rig.y, n.z + c2 * n.S * 3, n.S * 1.4) } else { U[2].w = U[3].w = 0.001 }
    if (this.rush > 0.25 && p.sp > 2 && !this.lock) { this.blow += dt * 46 * this.rush; const S = p.S, fx = s, fz = c; while (this.blow > 1) { this.blow--; const sd = Math.random() < 0.5 ? -1 : 1, w = sd * S * (1.6 + Math.random() * 6.5), l = S * (1 + Math.random() * 11), x = p.x + fx * l + fz * w, z = p.z + fz * l - fx * w, y = ground(x, z); if (y < 0.1) continue; this.fx.p(x, y + S * (0.15 + Math.random() * 1.5), z, { vx: -fx * p.sp * 0.55 + fz * sd * 1.2, vz: -fz * p.sp * 0.55 - fx * sd * 1.2, vy: 0.6 + Math.random() * 1.6, s: S * (0.22 + Math.random() * 0.34), gs: 0, life: 0.8, a: 0.95, c: Math.random() < 0.7 ? [0.20, 0.30, 0.07] : [0.34, 0.27, 0.12], g: 2.4 }) } }
    this.haul(dt); if (this.carry) { p.rig.mouth(this.carry.position); this.carry.rotation.set(0.2 * Math.sin(this.time * 6) * clamp(p.sp / 4), p.yaw, p.rig.pose.sweep * 0.5) }
    G.uMarch.value = this.march && this.march.step <= 4 ? 1 : 0
    G.uGrove.value = !this.playing ? 0 : this.crown?.scene === 'herd' ? 2 :
      +(this.chapter === 3 || this.chapter === 10 || this.chapter === -1 && (this.liftable.length > 0 || !!this.held) || this.march?.step === 4)
    this.weather.update(dt, this.cam.position, this.cine ? Math.max(8, st.cam.d) : st.cam.d); if (!this.crown && !this.march) this.roast(dt); this.guide(rdt); this.camera(dt, rdt); if (--this.ashT < 0) { this.ashT = 12; const a = ashy(p.x, p.z); this.ashOn = this.stage !== 'baby' && a > (this.ashOn ? 0.02 : 0.4) } this.volcano.update(dt, this.ashOn || !!this.march?.erupting, this.r.domElement.height); G.uLava.value = damp(G.uLava.value, this.ashOn ? 1 : 0, 3, dt); if (!this.ashOn && G.uLava.value < 0.01) G.uLava.value = 0; this.sky.update(dt, this.cam.position); this.terrain.update(this.cam.position, Q[this.quality].terr); const fcs = this.cine ? this.camLook : this.fcs.set(p.x, 0, p.z); this.plants.update(this.cam, fcs, dt, this.cam.fov, this.cam.aspect); this.props.update(this.cam, 0.6 + 0.4 * V * Q[this.quality].plants); this.fx.update(dt, this.cam.position, st.box); this.flock.update(dt, this.cam.position)
    if (this.cine) uCut.value.set(this.camLook.x, this.camLook.y, this.camLook.z, st.cam.d * 0.10); else uCut.value.set(p.x, p.rig.y + st.cam.l * 0.8, p.z, st.cam.d * (this.stage === 'baby' ? 0.17 : 0.24)); uBody.value.set(s * p.front, 0, c * p.front, this.cine ? 0 : p.S * 2.1); uHide.value = damp(uHide.value, this.stage !== 'baby' ? 0 : this.nook?.in ? 0.5 : this.hidden && p.sp < 0.2 ? 0.35 : 0, 4, dt)
    // 陰影跟著鏡頭走，對齊貼素避免閃爍
    const L = this.sky.light, sc = L.shadow.camera, R = st.sh * (this.cine ? 1.1 : 1); if (sc.right !== R) { sc.left = sc.bottom = -R; sc.right = sc.top = R; sc.near = 1; sc.far = 260; sc.updateProjectionMatrix(); L.shadow.normalBias = R * 0.0016; uShadow.uNB.value = R * 0.0016 } const fw = R * 0.52, dx = this.camLook.x - cx, dz = this.camLook.z - cz, dl = Math.hypot(dx, dz) || 1, tx = cx + (dx / dl) * fw, tz = cz + (dz / dl) * fw, g = (2 * R) / L.shadow.mapSize.x * 4, ax = Math.round(tx / g) * g, az = Math.round(tz / g) * g; L.target.position.set(ax, 0, az); L.position.copy(G.uSunDir.value).multiplyScalar(130).add(L.target.position)
    // 介面
    if (this.ctx === 'dodge' && !this.coach.done('dodge') && !p.leap) {
      this.hot = this.perfectWindow()

    }
    // 任務與角色剛更新的技能提示，要在教練可能停格之前畫出來。
    if (this.coach.skillAs === 'rally') p.data.skillGlow = this.canRally()

    this.hud.update(rdt); if (this.playing) { this.hud.life(this.hp, this.grow); this.hud.danger(this.hp < 0.36 ? 0.35 + 0.2 * Math.sin(this.time * 6) : 0) } else this.hud.danger(0)
    this.hop3.update(rdt, this.cine || this.lock ? null : this.hopTo, p.S); this.hopTo = null
    this.coach.update(rdt)
    const dest = this.projectMarker(this.target,rdt) ? this.target : null
    this.trail.update(rdt,!!dest,p.x,p.z,dest ? p.to(dest) : 0,dest ? p.dist(dest) : 0,p.S,p.front,
      this.route.points, dest ? Math.max(.32,Math.min(p.S*5, dest.near || p.S*2)) : 0,this.stalled >= 3 || this.returning, this.march?.floor)
    return true
  }
  chapter = 0
  route = new Route()
  target: Game['objective'] = null
  arrived = false
  returning = false
  progress = false
  private travel = false
  private previousStick: Input['stick'] = null
  private guideKey: unknown
  private best = Infinity
  stalled = 0
  private ringIn = 0
  private preview = 0
  private intro = true
  private introTarget = new THREE.Vector3()
  private view = new THREE.Vector3()
  private aimAt = new THREE.Vector3()
  private freeze = 0
  private lastCue = -10
  private lead = 0
  private activeTarget?: Actor
  private fallback = { x: 0, z: 0, near: 1, h: 1, icon: 'foot' }
  clearGuide() {
    this.route.clear(); this.target = null; this.guideKey = null
    this.travel = this.returning = this.arrived = this.progress = false
    this.stalled = this.preview = 0; this.intro = true; this.best = Infinity
    this.activeTarget = undefined; this.freeze = 0; this.hud.resetSteps(); this.lastCue = -10
  }
  success(op: Op) {
    if (!this.playing || op === 'start' || op === 'skip' || op === 'map') return
    this.stalled = 0
    const first = !this.coach.known(op)
    if ((!first && this.time - this.lastCue < .35) || !this.fx?.spark) return
    this.lastCue = this.time
    const p = this.player
    this.fx.spark(p.x, p.rig.y + p.S*3.5, p.z, p.S, [2,1.4,.45], 9)
    this.audio.play('win',{vol:.24,rate:1.5})
    this.hud.check()
    if (first) this.freeze = .15
    else if (op !== 'move' && this.scale === 1) this.slow(.08,.07)
  }
  private tapTarget(x:number,y:number) {
    if (!this.playing || this.paused || this.hud.carded) return
    if (this.lock && !this.bay && !this.crown && !this.coach.ask) return
    const v = this.view.copy(this.aimAt).project(this.cam)
    const hit = this.hud.hitMark(x,y) || v.z < 1 && Math.hypot((v.x+1)*innerWidth/2-x,(1-v.y)*innerHeight/2-y) < 78
    if (!hit) { this.coach.wrong(); return }
    if (this.coach.action) this.coach.press()
    else if (this.target && !this.arrived) { this.travel = true; this.returning = false }
    this.audio.play('tap',{vol:.4}); buzz('light')
  }
  private steer() {
    const p = this.player, I = this.input, step = this.route.points[0]
    if (!step || !this.target || this.cine || this.lock || this.echo || this.grap || this.latch) return
    const m = Math.hypot(I.mx,I.my)
    if (I.touching && this.returning || I.stick && this.previousStick !== I.stick) {
      if (this.returning) this.stalled = 0
      this.travel = this.returning = false
    }
    this.previousStick = I.stick
    // 接近目的地時收回帶路，讓玩家自己完成動作。
    if (!this.march && !this.watch && this.returning && this.coach.leading && p.dist(this.target) < Math.max(this.target.near*1.6,p.S*14,2)) {
      I.mx = I.my = 0; p.wantYaw = p.to(step); return
    }
    const angle = p.to(step) - this.cy, x = -Math.sin(angle), y = Math.cos(angle)
    const dot = (I.mx*x + I.my*y) / (m || 1)
    if (this.arrived && (this.travel || this.returning || !save.precise && dot > -.3)) {
      this.travel = this.returning = false; I.mx = I.my = 0; p.wantYaw = p.to(this.target)
      return
    }
    if (this.returning && save.precise) this.returning = false
    if (!save.precise && this.stalled >= 2 && dot < -.3) {
      I.mx *= .22; I.my *= .22
    }
    if (this.travel || this.returning || !save.precise && dot > .6) {
      const power = this.returning ? this.stalled >= 7 ? 1 : .68 : this.travel ? 1 : m
      I.mx = power*x; I.my = power*y
    }
    if (this.coach.reach < 50 && (!save.precise || this.travel)) {
      const k = .44/Math.max(.44, Math.hypot(I.mx,I.my)); I.mx *= k; I.my *= k
    }
  }
  private guide(dt:number) {
    const p = this.player, ask = this.coach.ask, q = this.objective
    if (q?.a) { q.x = q.a.x; q.z = q.a.z }
    if (!this.playing || this.hud.carded || (this.march || this.watch) && this.lock) { this.target = null; return }
    let o = q, key: unknown = q?.a ?? q
    const a = this.grap?.t ?? this.latch?.t ?? (this.hot && this.ctxT || this.focus || q?.a)
    const f = this.fallback
    if (ask) {
      f.x = ask.v.x; f.z = ask.v.z; f.h = .36; f.icon = 'crack'; key = ask; o = f
    } else if (this.nook) {
      const n = this.nookM; n.x = this.nook.x; n.z = this.nook.z; o = n; key = this.nook
    } else if (this.bug.on && !this.snacks && this.chapter === 0) {
      const b = this.bug.mesh.position
      f.x = b.x; f.z = b.z; f.h = b.y-ground(b.x,b.z); f.icon = 'bite'; key = this.bug; o = f
    } else if (a && !a.dead && (!q || a !== q.a && !!a.onBite && !this.held && !this.eatable)) {
      f.x = a.x; f.z = a.z; f.h = a.S*4.6; f.icon = 'bite'; key = a; o = f
    } else if (!o) {
      let fallback: Actor | undefined
      for (const t of this.liftable.length ? this.liftable : this.actors) {
        if (t === p || t.dead || t === this.held || !(this.liftable.length || t.name === 'mom' || t.kind === 'baby' || t.onBite)) continue
        if (!fallback || p.dist(t) < p.dist(fallback)) fallback = t
      }
      if (fallback) {
        key = fallback; f.x = fallback.x; f.z = fallback.z; f.h = fallback.S*4; f.icon = fallback.onBite ? 'bite' : 'duo'; o = f
      } else { o = this.target; key = this.guideKey }
    }
    if (!o) return
    const actor = o.a ?? (key instanceof Actor ? key : undefined)
    const flank = actor && actor === this.focus && !this.hot && this.weak()
    if (flank) {
      f.x = flank.x; f.z = flank.z; f.h = flank.y-ground(f.x,f.z); f.icon = 'bite'; o = f
    }
    if (this.activeTarget !== actor) {
      if (this.activeTarget && this.actors.includes(this.activeTarget)) this.activeTarget.d.mat.userData.uHero.value = 0
      this.activeTarget = actor
      if (actor && actor !== p) actor.d.mat.userData.uHero.value = 2
    }
    this.target = Object.assign(this.target ?? {}, o, { a:o.a, h:o.h, icon:o.icon }) as NonNullable<Game['objective']>
    const d = p.dist(o), change = key !== this.guideKey
    const ready = this.hot && this.ctx !== 'dash' && this.ctx !== 'dodge' || p.data.skillGlow && this.skillCd <= 0
    this.arrived = !!(ask || this.crown || this.bay || this.echo || this.nook?.in || ready || this.grap || this.latch ||
      !this.nook && !actor?.onBite && d < Math.min(o.near*.72, 1.6) && !this.liftable.includes(actor!))
    this.aimAt.set(o.x,ground(o.x,o.z)+(o.h ?? p.S*3),o.z)
    if (change) {
      this.guideKey = key; this.best = d; this.stalled = 0
      this.travel = this.returning = false
      // 幼龍只轉向目標，避免鏡頭飛離主角、鑽進遠處的蕨叢。
      if (!this.march && !this.watch && this.stage !== 'baby' && (!this.cine || this.crown || this.bay)) {
        this.preview = this.intro ? 3 : 1
        this.introTarget.copy(this.aimAt); this.intro = false
      }
    }
    this.route.update(this,key,o,dt)
    this.progress = d < this.best - Math.max(.14,p.S*.42)
    if (this.progress) { this.best = d; this.stalled = 0 }
    else if (!this.lock && !this.arrived) this.stalled += dt
    if (this.stalled >= 22 && this.coach.canGuide && !save.precise && !this.arrived && !this.travel && !this.lock) {
      if (!this.returning) { if (this.watch) this.watch.assisted = true; if (this.march) this.march.assisted = true; this.coach.guided(); this.hud.pop('foot','good') }
      this.returning = true
    }
    if (this.arrived || this.lock) this.returning = false
    if (!this.cine && !this.lock && !this.grap && !this.focus && !this.arrived && !this.nook) {
      // 從側後方接近蛋巢，讓蛋和迅猛龍露在暴龍肩膀旁。
      const offset = this.watch?.cp === 21 ? .84*(1-smooth(9,16,d)) : 0
      const turn = wrap(p.to(o)+offset-this.cy)
      this.cy += turn*(1-Math.exp(-dt*(this.stalled >= 3 || this.preview > 0 ? 3 : 1.6)))
    }
    if (!this.arrived && !this.lock && (this.ringIn -= dt) <= 0 && d < 25) {
      this.ringIn = .45 + d*.052
      this.audio.play('tap',{vol:.16,rate:1.5-d*.02})
    }
  }
  private heroBox = new DOMRect()
  private headBox = new DOMRect()
  private projectMarker(o: Game['objective'], dt = 0) {
    const p = this.player
    // 敲蛋、角力和潛水也用固定鏡頭，只有可玩的階段保留指引。
    const interactive = this.crown ? this.crown.active : this.bay ? ['surface','sink','swim'].includes(this.bay.phase) :
      this.echo ? !!this.echo.cue : !!this.coach.ask || !this.lock && !this.cine && !this.nook?.in
    if (!o || !this.playing || !interactive || this.hud.inCine || this.hud.carded) {
      this.trail.m.visible = false
      return this.hud.mark(null,this.cam,0,0)
    }
    const icon = this.bay ? this.bay.phase === 'surface' ? 'dive' : this.bay.phase === 'hit' ? 'bite' : this.chapter === 18 ? 'fish' : 'croc' :
      this.guideKey === this.bug ? 'bug' : this.nook ? 'hid' : o.icon === 'eat' && this.stage === 'baby' ? 'egg' :
      this.coach.action ? symbol(this.coach.action) : this.held ? 'nest' : o.icon ?? (o.a?.onBite ? 'bite' : this.eatLab ? 'fish' : 'foot')
    // Project the body and muzzle separately, including the low side view in the bay.
    const b=this.heroBox, v=this.view, W=this.hud.width/2, H=this.hud.height/2
    v.set(p.x,p.rig.y+p.S*3,p.z).project(this.cam)
    const x=(1+v.x)*W,y=(1-v.y)*H
    if (!p.data.hideMe && p.d && v.z<1) {
      p.rig.mouth(v).project(this.cam)
      const hx=(1+v.x)*W,hy=(1-v.y)*H
      const pad=clamp(H*this.cam.projectionMatrix.elements[5]*p.S*1.65/Math.max(.1,Math.hypot(this.cam.position.x-p.x,this.cam.position.y-p.rig.y,this.cam.position.z-p.z)),20,H*.36)
      b.x=Math.min(x,hx)-pad;b.y=Math.min(y-pad,hy-Math.min(24,pad))
      b.width=Math.abs(x-hx)+2*pad;b.height=Math.max(y,hy)+pad-b.y
    } else b.width=0
    const head=this.headBox, target=this.bay?.rival ?? this.activeTarget
    head.width=0
    if (target && target!==p && !target.dead && target.rig.mouth(v).project(this.cam).z<1) {
      head.x=(1+v.x)*W-25;head.y=(1-v.y)*H-25;head.width=head.height=50
    }
    this.hud.mark(o === this.target ? this.aimAt : this.fcs.set(o.x,ground(o.x,o.z)+(o.h??1),o.z),this.cam,p.dist(o),dt,b,icon,head,this.guideKey,p)
    this.hud.steps(this.chapter,icon,this.watch?.step ?? this.bay?.run.step ?? this.crown?.run.step)
    return true
  }
  private tmpA: Actor[] = []; private fr = new THREE.Frustum(); private pv = new THREE.Matrix4(); private ball = new THREE.Sphere(); private odd = 0
  /** 身體或影子會不會出現在畫面裡 */
  private sees(a: Actor, d: number) { const R = (a.k.front + a.k.back) * a.S * 0.62 + 0.6, b = this.ball, s = G.uSunDir.value; if (d < R * 1.6) return true; b.radius = R * 1.12; const y = a.swim ? a.swim.y : a.rig.y + R * 0.4 + a.rig.pose.air; b.center.set(a.x, y, a.z); if (this.fr.intersectsSphere(b)) return true; if (d > STAGE[this.stage].sh * 1.7) return false; const L = Math.min(4.2 * a.S / Math.max(s.y, 0.12), 40), h = Math.hypot(s.x, s.z) || 1; for (let i = 1; i <= 2; i++) { b.center.set(a.x - s.x / h * L * i / 2, y - 1, a.z - s.z / h * L * i / 2); if (this.fr.intersectsSphere(b)) return true } return false }
  /** 主角在畫面上佔的範圍（像素）：標記不要疊上去 */

  /** 過場時點一下就略過；noSkip 用在需要玩家點擊的過場（破殼） */
  ff = false; noSkip = false

  /** 咬得動的地方：不用文字說明，直接把標記放在那裡 */
  private weakV = new THREE.Vector3(); private fcs = new THREE.Vector3(); private cPos = new THREE.Vector3(); private cLook = new THREE.Vector3()
  private nookM: NonNullable<Game['objective']> = { x: 0, z: 0, near: 0.4, h: 0.9, icon: 'hid' }

  weak() { const p = this.player, f = this.focus; if (!f || f.dead || f.dist(p) > 30) return null; if (f.kind === 'trike' && f.zone(p) === 'front' && !f.danger) { const c = Math.cos(f.yaw), s = Math.sin(f.yaw), k = (p.x - f.x) * c - (p.z - f.z) * s >= 0 ? 1 : -1; const x = f.x + c * k * f.S * 2.2 - s * f.S, z = f.z - s * k * f.S * 2.2 - c * f.S; return this.weakV.set(x, ground(x, z) + f.S * 3.2, z) } if (f.kind === 'anky' && f.state === 'rec') return this.weakV.set(f.x, ground(f.x, f.z) + f.S * 3.6, f.z); return null }
  /** 陰影一秒畫 30 次就夠：60 格時隔一格更新；換場景、鏡頭跳接時馬上更新 */
  private shAt = -1; private shX = 0; private shZ = 0; /** 開場或換關後過了幾秒 */ calm = 0
  render() { this.redraw = false; const T = this.sky.light.target.position, d = this.time - this.shAt; if (d > 0.026 || d < 0 || this.shAt < 0 || this.calm < 0.3 || Math.abs(T.x - this.shX) + Math.abs(T.z - this.shZ) > 6) { this.shAt = this.time; this.shX = T.x; this.shZ = T.z; this.r.shadowMap.needsUpdate = true }
    this.r.info.reset(); this.r.render(this.scene, this.cam); this.frame.calls = this.r.info.render.calls; this.frame.tris = this.r.info.render.triangles }
}
export { Danger, fbm2 }
