import { SeaRun } from '../game/sea'
import type { SeaGate } from './seaGate'
import * as THREE from 'three'
import { VIEW } from '../core/view'
import { clamp, damp, lerp, noise2, smooth, wrapPi, hyp } from '../core/math'
import { sunDirOf, turnMood, G, MOODS, Mood, SeasonK, applyMood, current, installAtmos, skyLight, season, setSeason } from './atmos'
import { feathersReady, nestTex, painted, wearCoats } from '../birds/coat'
import { loadBaked } from '../core/baked'
import { flightTextures, initKtx, loadPack, setup, stack } from '../core/ktx'
import type { BirdKind } from '../birds/species'
import { TerrainMesh, bakeMaps, bakeSun, fetchPlace, landed, place, rebakeMaps, setPlace, forestAt, groundMat, fieldTex, heightAt, loadTerrain, noiseData, prebake, surfaceAt, tick, world } from './terrain'
import { roofAt } from './trees'
import { Clouds, cloudMat, makeNoiseTex, makeRiver, makeSea, makeSky, riverMat } from './skysea'
import { placeThermals, thermals } from './wind'
import type { City } from './city'
import { LAMP, POSTS, makeProps } from './props'
import { Updraft } from './updraft'
import { BEAM, inCity, wallAt } from './towers'
import { HOMES, type Spot } from '../game/missions'
import { Forest, prebakeTrees, treeMats } from './forest'
import { Breeze, Particles, Post, Wake, makeRain, makeSnow } from './fx'
import { Plumes, makeNest, rockMaterial, scatterRocks, type Rocks } from './nest'
import { Chick, chickKit, downMaterial, eggs, fluffOn } from './chick'
import { Beasts } from './beasts'
import { Reeds, Turf, reedMat, turfMat } from './turf'
import { frame, slice, type Job } from '../core/slice'
import { Bird, restPose } from '../birds/bird'
import { Crowd, Swarm, orient } from '../birds/crowd'
import { spec } from '../birds/species'
import type { Sim } from '../game/sim'
import type { Mote } from '../game/trail'
import type { Falcon } from '../game/flight'
import type { Kind, Pigeon } from '../game/ai'

const V3 = THREE.Vector3
// 與 style.css 的兩顆圓鈕、小地圖、暫停和搖桿共用 CSS 像素，投影時不讀 DOM。
function blocked(x: number, y: number, pad: number, stickX: number, stickY: number, radius: number, ui?: Overlay) {
  const h = VIEW.h, right = VIEW.w - VIEW.right, bottom = h - VIEW.bottom
  const tuck = clamp(.27 * h, 88, 112), brake = clamp(.19 * h, 64, 80)
  return (x - stickX) ** 2 + (y - stickY) ** 2 < (radius + pad) ** 2 ||
    Math.abs(x - VIEW.w / 2) < 95 + pad && y > bottom - (ui?.gauge ?? 42) - pad ||
    !!ui?.status && y < VIEW.top + 55 + pad && x > right - 330 - pad && x < right - 182 + pad ||
    !!ui?.liftX && Math.abs(x - ui.liftX) < 48 + pad && Math.abs(y - ui.liftY!) < 60 + pad ||
    !!ui?.caption && y < ui.caption + pad && Math.abs(x - VIEW.w / 2) < 145 + pad ||
    (right - 26 - tuck / 2 - x) ** 2 + (bottom - 24 - tuck / 2 - y) ** 2 < (tuck / 2 + pad) ** 2 ||
    (right - 40 - tuck - brake / 2 - x) ** 2 + (bottom - 18 - brake / 2 - y) ** 2 < (brake / 2 + pad) ** 2 ||
    (right - 120 - x) ** 2 + (VIEW.top + 56 - y) ** 2 < (46 + pad) ** 2 ||
    y < VIEW.top + 66 + pad && (x < VIEW.left + 215 + pad || x > right - 70 - pad)
}
interface Overlay { gauge: number; status: boolean; caption: number; liftX?: number; liftY?: number }
export interface Tier { pr: number; msaa: number; lod: number; near: number; far: number; shadow: number; taps: number; rain: number }
export const TIERS: Tier[] = [
  { pr: 1, msaa: 0, lod: .62, near: 48, far: 800, shadow: 512, taps: 5, rain: 600 },
  { pr: 1.35, msaa: 2, lod: .71, near: 78, far: 1200, shadow: 1024, taps: 7, rain: 1100 },
  { pr: 1.75, msaa: 4, lod: .88, near: 90, far: 1600, shadow: 2048, taps: 10, rain: 1500 },
]
/** 晴天時整體提亮、翅膀上緣陽光亮邊的強度 */ export const RIM = { lit: .15, edge: .24, /** 往下看海面上的金鵰要多亮 */ gold: 5, /** 風雨裡暗岩壁前的亮邊 */ storm: 3, /** 翼尖氣流 */ wake: .75, /** 岩壁前壓暗 */ dim: .72 }
export type View = 'title' | 'chase' | 'nest' | 'outro'

export function catchCamera(cam: THREE.PerspectiveCamera, p: THREE.Vector3, a: NonNullable<Sim['airCatch']>) {
  const arc = a.reach, wide = a.out ? smooth(0, 58, a.distance - a.last) : 0
  cam.position.copy(p)
  cam.position.z += 2.6 - .47 * arc + .32 * wide
  cam.position.x += a.roll * .38
  cam.position.y += .72 + wide * .36
  cam.lookAt(tmp.copy(p).setY(p.y + .63 - .27 * arc))
  cam.rotateZ(-a.roll * .11); cam.near = .23; cam.fov = 58 - arc * 5; cam.updateProjectionMatrix()
}

/** 畫面這一側的全部東西：載入、場景、鏡頭、鳥的姿勢。只讀取遊戲邏輯，不改它 */
export class Stage {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(52, 2, .35, 17000); post!: Post; tier = 1
  terrain!: TerrainMesh; turf!: Turf; reeds!: Reeds; sea!: THREE.Mesh; river!: THREE.Mesh; sky!: THREE.Mesh; clouds!: Clouds; forest!: Forest; nest!: THREE.Group; parts!: Particles; rain!: ReturnType<typeof makeRain>; snow!: ReturnType<typeof makeSnow>
  falcon!: Bird; eagle!: Bird; juv!: Bird; mate!: Bird; prey!: Record<Kind, Crowd>; mates!: Crowd; swarm!: Swarm; crows!: Crowd; gulls!: Crowd; juvs!: Crowd
  sun = new THREE.DirectionalLight(0xffffff, 1); private lit = false
  rocks: Rocks[] = []
  beasts = new Beasts()
  chicks: Chick[] = []; private kidsN: Bird[] = []; private fluff: THREE.Object3D[] = []; private eggs!: THREE.Mesh
  /** 畫面三角形快超過預算時縮多少（0～1，真的到 27.6 萬才用到 1.5）：先縮地形的細緻範圍，再縮近樹的範圍。飛行和巢邊各記各的，離開巢邊時森林馬上是完整的 */ private fit = [0, 1]
  t = 0; view: View = 'title'; shake = 0; punch = 0; flash = 0; dim = 0; dimTo = 0; aim = new V3(); fovAdd = 0; stats = { calls: 0, tris: 0 }
  private camDir = new V3(0, 0, 1); private camP = new V3(); private camUp = new V3(0, 1, 0); private D = 2.7; private roll = 0; private camQ = new THREE.Quaternion(); private snap = true; private look = new V3(); private leafT = 0; private boom = 0; private hugK = 0
  breeze = new Breeze(); wake = new Wake(); city: City | null = null; props: THREE.Mesh | null = null; updraft = new Updraft(); /** 南方：停在哪個落腳處 */ spot: Spot = HOMES.light
  private show = { p: new V3(), v: new V3(0, 0, 12), bank: 0, phase: 0, flap: 0, t: 0, k: 0 }
  constructor(canvas: HTMLCanvasElement) {
    installAtmos(); applyMood(MOODS.day)
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false })
    this.r.debug.checkShaderErrors = location.hash === '#check'   // 逐支查錯會讓載入變慢，只在測試時開
    this.r.toneMapping = THREE.NoToneMapping; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.scene.fog = new THREE.Fog(0) as any
  }
  /** 載入：最慢的著色器一開始就交給背景編譯，同時在背景解高度圖和貼圖；主執行緒的工作切成小段，首頁的按鈕隨時按得動 */
  async load(tier: number, step: (k: number, t: string) => void, mood: string, sea0: SeasonK, first = 0) {
    this.tier = tier; const r = this.r, S = this.scene, T = TIERS[tier], mark = (k: number, t: string) => { performance.mark(t); step(k, t) }, go = <X>(g: Job<X>) => slice(g, () => 16)
    for (const e of ['EXT_texture_filter_anisotropic', 'OES_texture_half_float_linear', 'OES_texture_float_linear', 'EXT_color_buffer_float', 'EXT_color_buffer_half_float', 'WEBGL_multisampled_render_to_texture']) r.extensions.has(e)   // 先問好：著色器排進去之後再問會被卡住
    const kit = loadBaked('./data/mesh0.bin')
    const land = loadTerrain(() => {}, first)
    const textures = import.meta.env.PROD ? flightTextures() : this.fullTextures()
    const incoming = Promise.all([land, kit, textures])
    void incoming.catch(() => {}) // 在下方 await 之前也接住立即的網路錯誤
    mark(.05, '開始'); await tick()
    S.updateMatrixWorld = f => { for (const o of S.children) if (o.visible) o.updateMatrixWorld(f) };   // 藏起來的整棵都不用算；一出現，同一格畫之前就會補上
    this.sun.castShadow = true; S.add(this.sun, this.sun.target); setSeason(sea0); applyMood(MOODS[mood], 1); this.post = new Post(r, T.msaa); this.sea = makeSea(tier); this.sky = makeSky(); S.add(this.sea, this.sky); await tick()
    const g = new THREE.PlaneGeometry(1, 1), early = new THREE.Group(), bakes = prebake(r), rock = new THREE.InstancedMesh(g, rockMaterial(null, null), 1); early.add(...[groundMat(), turfMat(), reedMat(), cloudMat(), riverMat(), ...treeMats(), rockMaterial(null, null)].map(m => new THREE.Mesh(g, m)), rock, this.sea.clone(), this.sky.clone())
    // 第一趟飛行才下載巢和雛鳥。先用原本的小平面編譯相同的材質，不等巢的貼圖或模型。
    const map = new THREE.Texture(), down = downMaterial(map)
    const twigs = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial(), 1)
    twigs.setColorAt(0, new THREE.Color())
    early.add(twigs, new THREE.Mesh(g, new THREE.MeshStandardMaterial()), new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map })),
      new THREE.Mesh(g, down), new THREE.SkinnedMesh(g, down), new THREE.Mesh(g, this.plumes.mesh.material),
      new THREE.Mesh(g, new THREE.MeshBasicMaterial({ colorWrite:false, depthWrite:false })))
    const shaders = this.compile(early), shots = prebakeTrees(r); mark(.15, '著色器送編'); await tick()
    const [,,{core:CL,ground}] = await incoming
    placeThermals(); G.tNoise.value = makeNoiseTex(noiseData); await bakes; mark(.35, '烘山影'); bakeMaps(r); await tick(); this.mood(mood, sea0); await tick()
    mark(.45, '種下整片森林'); const [spr, lea, cl, wn] = [setup(CL[0], 2), setup(CL[1], 2), setup(CL[2], 1), setup(CL[3], 2, true)]; wearCoats(['falcon', 'gull', 'pigeon'], CL.slice(4)); G.tWaterN.value = wn
    await shots; this.forest = new Forest(r, { spruce: spr, leaves: lea, rock: spr }); S.add(this.forest.group); this.clouds = new Clouds(cl, thermals); S.add(this.clouds.mesh); if (!place) { this.river = makeRiver(); S.add(this.river) } mark(.55, '梳理羽毛'); await tick()
    this.falcon = await go(Bird.make(spec('falcon'))); this.falcon.mesh.castShadow = this.falcon.mesh.receiveShadow = true; S.add(this.falcon.mesh)
    this.gulls = await go(Crowd.make(spec('gull'), 26, { dihedral: .05, amp: .5 })); this.parts = new Particles(); this.rain = makeRain(T.rain); this.snow = makeSnow(T.rain * .7 | 0); this.swarm = new Swarm(1900); S.add(this.swarm.mesh, this.wake.mesh, this.beasts.group, this.gulls.mesh, this.parts.mesh, this.rain.mesh, this.snow.mesh, this.breeze.mesh); mark(.7, '堆起海崖'); await tick()
    const [alb,det] = ground, rm = this.rockM = rockMaterial(alb, det); this.terrain = new TerrainMesh({ albedo: alb, detail: det }); S.add(this.terrain.mesh); this.turf = new Turf(fieldTex()[0], fieldTex()[1]); this.reeds = new Reeds(fieldTex()[0]); S.add(this.reeds.mesh); S.add(this.turf.mesh); await tick()
    this.rocks = this.rockSets[place] = await go(scatterRocks(rm)); S.add(...this.rocks); this.nest = new THREE.Group(); this.nest.position.set(world.nest[0], world.nest[1] + .13, world.nest[2]); S.add(this.nest); S.add(this.updraft.group); if (place) { await this.build(); this.dress() }
    if (import.meta.env.PROD) this.low = [...CL, alb, det]
    this.setTier(tier); mark(.85, '起風了'); await tick(); await shaders; await this.compile(S); mark(.95, '暖機'); this.warmup(); mark(.99, '好了')
  }
  private cliff?: Promise<void>
  private scenery() {
    return this.cliff ??= (async () => {
      if (import.meta.env.PROD) await loadBaked('./data/cliff.bin')
      const g = await slice(makeNest(this.rockM), this.lim)
      g.visible = false
      g.position.copy(this.nest.position)
      this.scene.add(g)
      try {
        await this.warm(g)
        this.nest.add(...g.children.slice())
        this.twigState = -1
      } finally { g.removeFromParent() }
    })().catch(e => { this.cliff = undefined; throw e })
  }
  private low?: THREE.Texture[]
  private codec = false
  private decoder() { if (!this.codec) { initKtx(this.r); this.codec = true } }
  private async fullTextures() {
    this.decoder()
    const [core,g] = await Promise.all([loadPack('./tex/core.bin'),loadPack('./tex/ground.bin')])
    return {core,ground:[stack(g.slice(0,6),2),stack(g.slice(6),2)]}
  }
  // 換的是同一種 sampler，保留原材質與著色器。每格至多初始化一張（含其 mip）。
  async sharpen() {
    const kin = this.kin().catch(console.warn)
    const low = this.low
    if (!low) return kin
    this.low = undefined
    this.decoder()
    const core = loadPack('./tex/core.bin').catch(() => null)
    const ground = loadPack('./tex/ground.bin').catch(() => null)
    const swap = async (i: number, t: THREE.Texture) => {
      await new Promise<void>(done => requestAnimationFrame(() => done()))
      const old = low[i]
      setup(t,old.anisotropy,old.wrapS === THREE.RepeatWrapping)
      t.colorSpace = old.colorSpace
      this.r.initTexture(t)
      this.scene.traverse(o => {
        const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial & THREE.ShaderMaterial
        if (!m) return
        if (m.map === old) m.map = t
        const maps = m.userData?.rockMaps
        if (maps && i >= 7) maps[i === 7 ? 'tAlb' : 'tDet'].value = t
        for (const k in m.uniforms) if (m.uniforms[k].value === old) m.uniforms[k].value = t
      })
      if (i >= 7) this.rockM.userData.rockMaps[i === 7 ? 'tAlb' : 'tDet'].value = t
      if (G.tWaterN.value === old) G.tWaterN.value = t
      old.dispose()
    }
    // 巢邊模型先獨立暖機，避免和第一趟高解析替換落在同一格。
    await kin
    const cl = await core
    if (cl) {
      for (const i of [4,6,3,2,5,0,1]) {
        await swap(i,cl[i])
        if (i>=4) wearCoats([(['falcon','gull','pigeon'] as const)[i-4]], [cl[i]], true)
      }
      await frame()
      this.forest.refresh()
    }
    const g = await ground
    if (g?.every(t => t.isCompressedTexture && Number(t.format) !== THREE.RGBAFormat && t.mipmaps?.length)) for (let i=0;i<2;i++) {
      await frame()
      await swap(7+i,stack(g.slice(i*6,i*6+6),2))
    }
  }
  private rockM!: THREE.Material; private rockSets: Rocks[][] = []; private built: Promise<void> | null = null
  /** 南方才有的東西：城市、燈塔、木樁。只做一次，之後留著 */
  /** 只做一次；做到一半斷線就把結果清掉，下次再要才會重來 */
  private once(k: 'built' | 'rest' | 'firstJob' | 'kinJob', f: () => Promise<void>) { return this[k] ??= f().catch(e => { this[k] = null; throw e }) }
  private build() { return this.once('built', async () => {
    await frame()
    const { City } = await import('./city')
    const city = new City(), props = makeProps()
    city.group.visible = props.visible = false
    this.scene.add(city.group, props)
    // 未暖好的城市不能讓另一個進關請求跳過等待。
    try { await city.warmOrders(() => this.warm(city.group, props)) }
    catch (e) { this.scene.remove(city.group, props); throw e }
    this.city = city; this.props = props
  }) }
  /** 先在背景把另一個世界準備好，換過去時就不用等 */
  async prep(k: number) { if (landed(k) && (!k || this.city)) return; await fetchPlace(k); if (k) await this.build() }
  /** 換到另一個世界（畫面是暗的時候做）：同一組貼圖換內容，兩邊的石頭和樹各留一份 */
  async goto(k: number) {
    if (k === place) return; await this.prep(k); setPlace(k); placeThermals(); this.invalidateWarmup(); rebakeMaps(this.r); this.terrain.ranges(); await frame()
    for (const q of this.rocks) q.visible = false; if (!this.rockSets[k]) { this.rockSets[k] = await slice(scatterRocks(this.rockM), this.lim); this.scene.add(...this.rockSets[k]) } this.rocks = this.rockSets[k]; for (const q of this.rocks) q.visible = true
    if (!k) { if (!this.river) { this.river = makeRiver(); this.scene.add(this.river) } this.nest.position.set(world.nest[0], world.nest[1] + .13, world.nest[2]) }
    this.clouds.move(thermals); this.lit = false; this.dress(); this.forest.update(this.cam, true); this.snap = true; this.invalidateWarmup()
  }
  /** 哪個世界就擺出哪個世界的東西 */
  private dress() { const s = place === 1; if (this.river) this.river.visible = !s; if (this.city) this.city.group.visible = s; if (this.props) this.props.visible = s; (this.sea.material as any).uniforms.uCalm.value = s ? 1 : 0; this.updraft.off() }
  /** 巢裡的一家做好了沒 */ brood = false; private kinJob: Promise<void> | null = null; private firstJob: Promise<void> | null = null; private plumes = new Plumes()
  /** 首頁停在巢邊：孩子多大（look）、這個階段走了多少（k）；null＝還沒帶過獵物回家，首頁是飛行 */ home: { look: number; k: number } | null = null; /** 這一眼只看孩子，自己還在外面 */ away = false
  /** 鏡頭現在是不是在巢邊 */ get atNest() { return this.view === 'nest' || !place && this.view === 'title' && !!this.home && this.brood }
  setHome(h: { look: number; k: number } | null) { this.home = h; if (h) { this.setNest(h.look, false); this.snap = true } }
  /** 其他的鳥都做好了沒 */ full = false; /** 有人在等，不要慢慢來 */ hurry = false; private rest: Promise<void> | null = null
  /** 首頁和第一章用不到的鳥：首頁出現後才在背景一種一種做，要用到的章節先等它 */
  more() { return this.once('rest', () => this.others()) }
  /** 第一章一開始就要看到的那隻鴿子 */
  first() { return this.once('firstJob', () => this.crowd('pigeon', 32, { dihedral: .16, amp: .95 }).then(c => { this.prey = { pigeon: c } as typeof this.prey })) }
  /** 巢裡的一家：去過巢的人一開頁就先做這些 */
  kin() { return this.once('kinJob', () => this.nestling()) }
  /** 帶回來的羽毛 */
  async feathers(L: { kind: BirdKind; cell: number }[]) { if (!L.length || await feathersReady()) this.plumes.set(L) }
  private lim = () => this.hurry ? 4 : 3
  private kit1: Promise<void> | null = null; /** 首頁和第一章用不到的模型 */ private models() { return this.kit1 ??= loadBaked('./data/mesh1.bin').catch(e => { this.kit1 = null; throw e }) }
  private async bird(k: BirdKind) { await Promise.all([painted(k), k === 'eagle' ? this.models() : null]); const b = await slice(Bird.make(spec(k)), this.lim); b.mesh.castShadow = false; b.mesh.visible = false; this.scene.add(b.mesh); try { await this.warm(b.mesh) } catch (e) { b.mesh.removeFromParent(); throw e } return b }
  private async crowd(k: BirdKind, n: number, o: { dihedral: number; amp: number }) { await painted(k); if (k !== 'pigeon') await this.models(); const c = await slice(Crowd.make(spec(k), n, o), this.lim); c.mesh.visible = false; this.scene.add(c.mesh); c.begin(); c.add(Crowd.eye, qT.identity(), 0); c.add(tmp.copy(Crowd.eye).setX(Crowd.eye.x + 400), qT, 0); c.end(); try { await this.warm(c.mesh) } catch (e) { c.mesh.removeFromParent(); throw e } c.begin(); c.end(); c.mesh.visible = true; return c }
  private async nestling() {
    this.decoder()
    await Promise.all([this.scenery(),painted('juvenile'),loadBaked(import.meta.env.PROD ? './data/nest.bin' : './data/mesh1.bin')])
    this.juv = (await this.bird('juvenile')).thin(8); this.mate = (await this.bird('falcon')).thin(8); await slice(this.buildNestBirds(), this.lim)
    for (const o of [this.eggs, this.plumes.mesh, ...this.chicks.map(c => c.g)]) await this.warm(o); for (const b of this.kidsN) await this.warm(b.mesh)
    this.eggs.position.set(0, 0, 0); this.plumes.mesh.position.set(0, 0, 0); this.nest.add(this.eggs, this.plumes.mesh, ...this.chicks.map(c => c.g)); this.eggs.visible = false; for (const c of this.chicks) c.g.visible = false; this.brood = true
  }
  /** 正在飛就先等著：別章的鳥等回到巢邊、暫停或首頁再做，有章節在等就不等 */
  private async calm() { while (this.view === 'chase' && !this.hurry && !this.idle) await new Promise(r => setTimeout(r, 250)) }
  /** 暫停或開著面板，畫面沒有在動 */ idle = false
  private async others() {
    // 切成小段：每次只排一種鳥，預留時間給音效及首頁繪製
    await this.warmFlight(); await this.kin()
    const P = this.prey, C = async (k: BirdKind, n: number, dihedral: number, amp: number) => { await this.calm(); return this.crowd(k, n, { dihedral, amp }) }
    P.duck ??= await C('duck', 16, .06, .75); P.snipe ??= await C('snipe', 10, .02, .85); P.starling ??= await C('starling', 52, .08, .8)
    this.juvs ??= await C('juvenile', 3, .08, .6); this.mates ??= await C('falcon', 40, .06, .6); await this.calm(); this.eagle ??= await this.bird('eagle'); this.crows ??= await C('crow', 8, .08, .6)
    this.full = true
  }
  /** 著色器在背景編譯，不卡畫面 */
  private async compile(o: THREE.Object3D) { const r = this.r, a = r.getRenderTarget(); r.setRenderTarget(this.post.rt); const p = r.compileAsync(o, this.cam, this.scene); r.setRenderTarget(a); await p }
  /** 編譯好之後往看不見的那張畫布畫一次，貼圖和模型先送上顯示晶片，進場不卡 */
  private festival?: import('./balloons').Balloons
  async openFestival() {
    const { Balloons } = await import('./balloons')
    const sky = new Balloons()
    sky.group.visible = false
    this.scene.add(sky.group)
    try { await this.warm(sky.group); this.festival = sky }
    catch (e) { sky.dispose(); throw e }
  }
  private squall?: import('./storm').Storm
  async openStorm() {
    const { Storm } = await import('./storm')
    const storm = new Storm(this.terrain.uni, (this.sea.material as THREE.ShaderMaterial).uniforms.uReef.value, this.props!)
    storm.group.visible = false
    this.scene.add(storm.group)
    try { await this.warm(storm.group, this.props!); this.squall = storm } catch (e) { storm.dispose(); throw e }
  }
  private falls?: import('./falls').Falls
  async openFalls(m: import('../game/missions').Mission) {
    const { Falls } = await import('./falls')
    const falls = new Falls(this.terrain.uni, m.steps.length - 2, (this.sea.material as THREE.ShaderMaterial).uniforms.uReef.value)
    falls.group.visible = false
    this.scene.add(falls.group)
    try { await this.warm(falls.group); this.falls = falls } catch (e) { falls.dispose(); throw e }
  }
  private gate?: SeaGate
  async openSea(cave: boolean, count: number) {
    const { SeaGate } = await import('./seaGate')
    const gate = new SeaGate(new SeaRun(cave, count, 0), this.terrain.uni, (this.sea.material as THREE.ShaderMaterial).uniforms.uReef.value)
    gate.group.visible = false
    this.scene.add(gate.group)
    try { await this.warm(gate.group); this.gate = gate } catch (e) { gate.dispose(); throw e }
  }
  closeSea() {
    if (this.festival) {
      this.festival.dispose(); this.festival = undefined
      this.juv.mesh.visible = false
      this.juv.mesh.scale.setScalar(this.juv.sp.scale)
      this.juv.uni.uLit.value = this.juv.uni.uEdge.value = 0
      this.breeze.off()
    }
    if (this.squall) {
      this.squall.dispose(); this.squall = undefined
      this.juv.mesh.scale.setScalar(this.juv.sp.scale)
      this.juv.uni.uEdge.value = this.juv.uni.uLit.value = 0
      this.breeze.off()
    }
    this.falls?.dispose(); this.falls = undefined
    if (!this.gate) return
    this.gate.dispose(); this.gate = undefined
  }
  private async warm(...L: THREE.Object3D[]) {
    for (const o of L) { await frame(); await this.compile(o) } await frame()
    this.drawWarm(L)
  }
  private draws = 0
  private invalidateWarmup() { this.draws++; this.warmState = 'cold' }
  private drawWarm(L: THREE.Object3D[]) {
    this.invalidateWarmup()
    const S = this.scene, r = this.r, old: [THREE.Object3D, boolean, boolean][] = []; for (const o of S.children) if (!(o as THREE.Light).isLight && !L.includes(o)) { old.push([o, o.visible, o.frustumCulled]); o.visible = false }
    let cast = false
    for (const o of L) o.traverse(q => { old.push([q, q.visible, q.frustumCulled]); q.visible = true; q.frustumCulled = false; cast ||= q.castShadow })
    // 首頁開始畫之後 shadowMap 已關閉自動更新，暖機也要實際畫過投影替身。
    if (cast) r.shadowMap.needsUpdate = this.snapS = true
    const rt = r.getRenderTarget()
    try { r.setRenderTarget(this.post.rt); r.render(S, this.cam) }
    finally { r.setRenderTarget(rt); for (const [q, v, f] of old) { q.visible = v; q.frustumCulled = f } }
  }
  /** 載入時就把所有會用到的東西畫過一次：著色器編譯與貼圖上傳都在載入畫面完成，進場不卡 */
  private warmup() {
    const S = this.scene, cam = this.cam, L: [THREE.Object3D, boolean, boolean][] = [], C = [this.gulls], p = new V3()
    cam.position.set(world.nest[0] - 9, world.nest[1] + 6, world.nest[2] - 9); cam.lookAt(this.nest.position); cam.updateMatrixWorld(); this.terrain.update(cam); this.forest.update(cam, true); for (const k of this.rocks) k.pick(cam, 800); this.sun.position.copy(cam.position); this.sun.target.position.copy(this.nest.position); this.sun.target.updateMatrixWorld()
    p.copy(this.nest.position); p.y += 1; Crowd.eye.copy(cam.position); tmp.copy(p).addScaledVector(cam.getWorldDirection(tmp2), 150); for (const c of C) { c.begin(); c.add(p, qT.identity(), 0); c.add(tmp, qT, 0); c.end() } this.beasts.prime(p); this.swarm.update(1, new Float32Array([tmp.x, tmp.y, tmp.z]), new Float32Array([0, 0, 1]), cam.position, 0, () => false)
    for (const k of [0, 1, 2, 3, 4.9, 5]) this.parts.emit(k, p, ZERO, 1, .1, .1, .1); this.parts.update(.001, 0, cam.position, cam.getWorldDirection(tmp2), 0); this.rain.update(0, ZERO, 1); this.snow.update(0, ZERO, 1, 400); this.updraft.column(p, 1, 1, 6); this.updraft.circle(p, p.y, 40, 0, 1, 1, 1)
    // Turf 沒有每實例屬性，第一次 update 前 instanceCount 是 Infinity，強制可見也畫不出草。
    this.turf.update(cam, 0, true, this.nest.position, this.terrain)
    this.wake.update(.016, p, tmp, cam.position, 1); this.breeze.mesh.visible = true
    // 第一次收翅會進入速度模糊和風線分支，載入畫面先走一次。
    const u = this.post.mat.uniforms
    this.invalidateWarmup(); u.uBlur.value = .12; u.uRush.value = .5
    S.traverse(o => { L.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false }); this.post.render(S, cam); for (const [o, v, f] of L) { o.visible = v; o.frustumCulled = f }
    u.uBlur.value = u.uRush.value = 0
    for (const c of C) { c.begin(); c.end() } this.updraft.off(); this.beasts.off(); this.swarm.off(); this.parts.update(9, 0, cam.position, tmp2, 0); this.wake.off(); this.rain.update(0, ZERO, 0); this.snow.update(0, ZERO, 0, 400); this.breeze.off(); this.snap = true
  }
  // 首頁與轉場共用同一趟。近、遠鴿都放在鏡頭前，尾流要有兩個以上的取樣才有面積。
  private opening?: Promise<void>
  warmFlight() {
    return this.opening ??= this.drawFlight().catch(e => { this.opening = undefined; throw e })
  }
  private async drawFlight() {
    await this.first(); await frame()
    const c = this.prey.pigeon, eye = Crowd.eye.copy(this.cam.position), dir = this.cam.getWorldDirection(tmp2)
    c.begin()
    for (const d of [7, 400]) c.add(tmp.copy(eye).addScaledVector(dir, d), qT.identity(), .4, 0, 0, 1.75)
    c.end()
    try { this.drawWarm([c.mesh, this.falcon.mesh]) } finally { c.begin(); c.end() }
    await frame()
    const v = this.cam.getWorldDirection(tmp2), p = tmp.copy(this.cam.position).addScaledVector(v, 6)
    try {
      this.breeze.update(.2, p, v, tmp3.copy(p).addScaledVector(v, 90), 1)
      for (let j = 0; j < 4; j++) {
        p.y += .18
        this.wake.update(.016, p, tmp3.copy(p).setX(p.x + .5), this.cam.position, 1)
      }
      this.drawWarm([this.breeze.mesh, this.wake.mesh])
    } finally { this.wake.off(); this.breeze.off() }
  }
  warmState: 'cold' | 'waiting' | 'ready' | 'failed' | 'timeout' = 'cold'
  private fence?: Promise<void>
  finishWarmup(limit = 180) {
    if (this.warmState === 'ready') return Promise.resolve()
    return this.fence ??= this.pollWarmup(limit).finally(() => { this.fence = undefined })
  }
  private async pollWarmup(limit: number) {
    const gl = this.r.getContext() as WebGL2RenderingContext
    let submitted = this.draws, sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
    if (!sync) { this.warmState = 'failed'; return }
    this.warmState = 'waiting'
    try {
      gl.flush()
      const until = performance.now() + limit
      do {
        await frame()
        const status = gl.clientWaitSync(sync, 0, 0)
        if (status === gl.ALREADY_SIGNALED || status === gl.CONDITION_SATISFIED) {
          if (submitted === this.draws) { this.warmState = 'ready'; return }
          // 等待期間又送了資料，所有共用這次等待的起飛都要等到最新一批，沿用原期限。
          if (performance.now() >= until) break
          gl.deleteSync(sync); submitted = this.draws; sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
          if (!sync) { this.warmState = 'failed'; return }
          this.warmState = 'waiting'; gl.flush()
        } else if (status !== gl.TIMEOUT_EXPIRED) { this.warmState = 'failed'; return }
      } while (performance.now() < until)
      this.warmState = 'timeout'
    } finally { if (sync) gl.deleteSync(sync) }
  }
  /** 巢裡的一家：蛋、絨毛雛鳥、換羽中的幼鳥、快離巢的幼鳥，全部是立體模型 */
  private *buildNestBirds(): Job<void> {
    const k = yield* chickKit(nestTex[0]), q = yield* fluffOn(this.juv), sg = new THREE.SphereGeometry(1, 12, 8), sm = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })   // 陰影替身：看不見、只投影，省掉整隻鳥再畫一遍
    const proxy = (o: THREE.Object3D, L: number[][]) => { for (const [y, z, rx, ry, rz] of L) { const m = new THREE.Mesh(sg, sm); m.position.set(0, y, z); m.scale.set(rx, ry, rz); m.castShadow = true; o.add(m) } }
    this.eggs = yield* eggs(nestTex[1]); const put = (o: THREE.Object3D) => { o.visible = false; o.position.copy(this.nest.position); this.scene.add(o) }; put(this.eggs); put(this.plumes.mesh); yield   // 先放在場景裡暖好，再搬進巢
    for (let i = 0; i < 3; i++) {
      const c = new Chick(k); proxy(c.g, [[.062, -.004, .064, .062, .064], [.17, .024, .034, .034, .038]]); this.chicks.push(c); put(c.g); yield
      const b = new Bird(this.juv.sp, 0, undefined, this.juv).slim(); b.mesh.visible = false; b.mesh.receiveShadow = true; b.mesh.castShadow = false; proxy(b.mesh, [[0, .02, .052, .050, .14], [.004, -.20, .034, .010, .14], [.03, .135, .028, .030, .034]]); this.kidsN.push(b); this.scene.add(b.mesh); this.fluff.push(b.attach(q, k.mat)); yield
    }
  }
  /** 解析度倍率：撐不住時先降這個，介面不受影響 */ private rk = 1
  setTier(k: number, scale = 1) {
    const same = this.tier === k && this.set1; this.tier = k; this.rk = scale; if (same) { this.resize(); return } this.set1 = true; const T = TIERS[k]; this.terrain.rangeK = T.lod; this.terrain.uni.uHi.value = k ? 1 : 0; this.forest.nearR = T.near; this.forest.farR = T.far; this.post.mat.uniforms.uTaps.value = T.taps
    this.post.samples(T.msaa)
    const s = this.sun.shadow; if (s.mapSize.x !== T.shadow) { this.invalidateWarmup(); s.mapSize.set(T.shadow, T.shadow); s.map?.dispose(); s.map = null as any; this.snapS = true /* 下一格就重畫陰影，不然那一格沒有陰影圖可以取樣，整個畫面會漏畫 */ } this.resize(); this.forest.update(this.cam, true)
  }
  private set1 = false; private rw = 0; private rh = 0
  resize() { const w = innerWidth, h = innerHeight, p0 = Math.min(devicePixelRatio || 1, TIERS[this.tier].pr) * this.rk; if (w === this.rw && h === this.rh && this.r.getPixelRatio() === p0) return; this.invalidateWarmup(); this.rw = w; this.rh = h; this.r.setDrawingBufferSize(w, h, p0); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); const pr = this.r.getPixelRatio(); this.post.size(Math.max(2, Math.floor(w * pr)), Math.max(2, Math.floor(h * pr))) }
  /** 換天氣與季節：山影重烘、環境光重拍 */
  mood(k: string, s: SeasonK = season) { const S = season; setSeason(s); this.turn = -1; if ((current as any).k === k && S === s && this.lit) return this.lamps(); applyMood(MOODS[k], 1); (current as any).k = k; bakeSun(this.r, G.uSunDir.value); skyLight(); this.lit = true; this.lamps() }
  /** 城市的窗燈、光柱、樓影跟著天色走；從南方的存檔打開時城市比天色晚做好，所以每次都要對一遍（沒變就不重算） */
  private lamps() { const k = (current as any).k as string, m = MOODS[k]; if (!this.city || !place || !m) return; this.city.mood(m.lit ?? (k === 'dusk' ? .85 : k === 'mist' || k === 'glow' ? .22 : 0), m.beam ?? 0); if (k === 'night') this.city.prime(sunDirOf(MOODS.dawn), this.r) }
  /** 日出：一邊飛、天一邊亮 */ private turn = -1
  sunrise() { if (this.turn < 0) this.turn = 0 }
  private brighten(dt: number) { const a = this.turn; this.turn = Math.min(1, a + dt / 6.5); if (a < .28 && this.turn >= .28) this.city?.swap(); turnMood(MOODS.night, MOODS.dawn, this.turn); if (((a * 40) | 0) !== ((this.turn * 40) | 0)) skyLight(); this.city?.mood(1 - .75 * this.turn, Math.max(0, 1 - this.turn * 1.4), true); if (this.turn >= 1) this.turn = -1; this.lit = false }
  cut() { this.snap = this.snapS = true; const u = this.post?.mat.uniforms; if (u) u.uBlur.value = u.uRush.value = 0 }

  // ---------- 主角姿勢 ----------
  private body(b: Bird, f: Falcon, dt: number, sx: number, target: THREE.Vector3 | null, claws = 0) {
    const P = b.pose, V = f.speed, T = f.tuck, k = (r: number) => 1 - Math.exp(-r * dt), to = (key: keyof typeof P, v: number, r = 9) => { P[key] += (v - P[key]) * k(r) }
    P.phase = f.phase; to('amp', f.flapping * .68, 12); to('fold', T * lerp(.66, 1, smooth(26, 58, V)), 10); to('sweep', lerp(.12, .85, smooth(13, 42, V)) * (1 - f.brake * .9) + T * .3)
    to('dihedral', .05 + .10 * smooth(2, 6, f.load) + f.brake * .22 + f.stall * .2); to('bend', clamp((f.load - 1) / 4.5, -.3, 1.5), 12); to('twist', clamp(f.alpha * .45 + f.brake * .25, -.1, .45))
    to('spread', clamp(.10 + f.brake * .85 + smooth(13, 8, V) * .6 + Math.max(f.load - 1.2, 0) * .10, 0, 1) * (1 - T)); to('tailPitch', f.brake * .5 + clamp((f.load - 1) * .05, -.05, .2), 8); to('tailRoll', sx * .5 * (1 - T), 6)
    if (claws) P.legs = .18 + .82 * claws; else to('legs', f.brake * .8 + (f.carry ? .12 : 0), 6); to('flutter', smooth(22, 78, V) * (.35 + .65 * T) + clamp((f.load - 2.5) / 5) * .8, 10); to('brake', f.brake)
    let hy = sx * -.45, hp = 0; if (target) { q1.copy(b.mesh.quaternion).invert(); tmp.copy(target).sub(f.pos).applyQuaternion(q1).normalize(); hy = clamp(Math.atan2(tmp.x, tmp.z), -1.1, 1.1); hp = clamp(Math.asin(clamp(tmp.y, -1, 1)), -.7, .5) } to('headYaw', hy, 6); to('headPitch', hp, 6)
    if (f.perched) { P.fold = 1; P.amp = 0; P.legs = .36; P.headPitch = -.62; tmp.copy(f.air.lengthSq() > 1e-6 ? f.air : this.camDir).setY(0); orient(tmp.lengthSq() < 1e-6 ? tmp.set(0, 0, 1) : tmp, 0, b.mesh.quaternion, .8) } else { orient(f.air, f.bank, qT, f.alpha * .45); b.mesh.quaternion.slerp(qT, this.snap || claws ? 1 : k(16)) }
    b.mesh.position.copy(f.pos); b.apply(this.t)
  }
  // ---------- 每幀 ----------
  frame(dt: number, s: Sim, input: { x: number; y: number }, draw = true) {
    const g = dt * s.scale; this.t += g; G.uTime.value = this.t; const cam = this.cam, f = s.falcon, d3 = this.view === 'chase'
    const nv = this.atNest; if (!nv && this.wasNest) { for (const b of this.brood ? [this.falcon, this.mate] : [this.falcon]) b.mesh.scale.setScalar(b.sp.scale); for (const b of this.kidsN) b.mesh.visible = false } if (nv !== this.wasNest) this.terrain.rangeK = TIERS[this.tier].lod * (nv ? .55 : 1); this.wasNest = nv
    if (!nv && (this.view === 'title' || this.view === 'outro')) { if (place) this.southShow(dt, s); else this.showcase(dt) } else {
      this.falcon.mesh.visible = true; if (this.brood) this.juv.mesh.visible = false; if (this.full && this.view === 'title') { this.juvs.begin(); this.juvs.end(); this.mates.begin(); this.mates.end() }
      if (d3 && s.airCatch) {
        const a = s.airCatch
        this.rk2 = this.pz = this.hugK = 0
        this.falcon.mesh.scale.setScalar(this.falcon.sp.scale)
        this.body(this.falcon, f, g, a.roll, a.out ? null : a.food.p, a.reach)
        if (!s.cruise) catchCamera(cam, f.pos, a)
      } else if (d3 && s.sea && this.gate) {
        this.rk2 = this.pz = this.hugK = 0
        this.falcon.mesh.scale.setScalar(this.falcon.sp.scale)
        this.body(this.falcon, f, g, s.sea.roll, null)
        this.gate.camera(s.sea, f, cam)
      } else if (d3 && s.cruise) {
        this.rk2 = this.pz = this.hugK = 0
        this.falcon.mesh.scale.setScalar(this.falcon.sp.scale)
        if (!s.cruise.festival?.contact) this.body(this.falcon, f, g, s.ring.on ? 0 : input.x, s.cruise.target.p)
      } else if (d3) { const tg = s.lock?.p ?? s.prize?.p ?? (s.eagleLock ? s.eagle.p : null) ?? (s.chasing ? s.runner.q.p : null) ?? s.fallen?.p ?? (s.kids.target?.p ?? null); this.body(this.falcon, f, g, s.ring.on ? 0 : input.x, tg); this.chase(dt, s, tg); this.ringCam(dt, s) } else if (place) this.ledgeCam(dt, !!s.mission.stormRun); else this.nestCam(dt, s)
    }
    if (d3 && s.cruise) {
      s.cruise.camera(cam)
      if (s.mi === 4 || s.mi === 7 || (s.mi === 9 && s.cur.id === 'land') || s.mi === 10 || s.mi === 11 || s.mi === 14 || s.mi === 15) {
        const size = s.mi === 11 ? 1.36 - .20*smooth(50,68,cam.fov) : 1.40
        this.falcon.mesh.scale.setScalar(this.falcon.sp.scale * size)
      }
      this.falcon.mesh.visible = !s.cruise.preview || cam.position.distanceTo(f.pos) > 1.15
    }
    if (!draw) { this.snap = false; return }
    const festival = d3 && this.festival && s.cruise?.festival
    if (this.festival) {
      this.festival.group.visible = !!festival
      if (festival) { this.festival.frame(festival); this.lit = false }
    }
    const storm = d3 && this.squall && s.cruise?.storm
    if (this.squall) this.squall.group.visible = !!storm
    if (storm && this.squall) {
      if (!this.idle) this.squall.frame(s.cruise!, g, this.parts)
      if (storm.clear) this.lit = false
    }
    if (this.falls) {
      this.falls.group.visible = !!s.airCatch && d3
      if (!s.airCatch) this.falls.clearSurf()
      if (s.airCatch && d3 && !this.idle) this.falls.frame(s.airCatch, g, this.parts)
    }
    if (this.gate && s.sea && d3 && !this.idle) {
      this.gate.group.visible = true
      if (this.gate.frame(s.sea, g, this.parts)) { skyLight(); this.lit = false }
    }
    // 群鳥：鏡頭後面和小到看不見的不畫
    cam.getWorldDirection(e2); const seen = this.seen
    Crowd.eye.copy(this.cam.position); this.gullsAt(cam.position, d3 ? s.sea : null, d3 && s.mi === 9); if (d3 && !place) this.beasts.update(s.meadow, f, seen); else this.beasts.off(); if (this.prey) this.birds(s, g, seen)
    if (festival) {
      const r = festival, b = this.juv, a = r.action
      this.mate.mesh.visible = false
      if (r.contact) this.perch(this.falcon, f.pos, Math.atan2(r.heading.x,r.heading.z),
        { bow:r.pressure*.82, hy:r.final ? .65 : .3*Math.sin(s.t*3), wing:r.kick ? smooth(.04,.19,a) : .5*smooth(.71,.49,a), wave:s.t*16 })
      b.mesh.visible = r.hideout(r.index)
      if (b.mesh.visible) {
        b.uni.uLit.value = .14; b.uni.uEdge.value = .48
        if (r.kick && a > .12) {
          Object.assign(b.pose,REST)
          b.pose.phase = s.t*22; b.pose.amp = .76
          b.mesh.position.copy(r.child); b.mesh.scale.setScalar(b.sp.scale*.92)
          orient(r.heading,.24,b.mesh.quaternion,.08); b.apply(this.t)
        } else this.perch(b,r.child,-1.1,{ size:.92, hy:-.6, bow:.18+.14*Math.sin(s.t*3), wing:.42*(1-r.sun), wave:s.t*18 })
      }
    }
    if (storm) {
      const b = this.juv, child = storm.child, a = storm.burst
      b.mesh.visible = true
      b.uni.uLit.value = .38 + .42 * current.storm
      b.uni.uEdge.value = 1.1
      if (!s.step && !a) {
        const d = cam.position.distanceTo(child), size = Math.max(1,this.birdSize(d,.39,false,null))
        this.perch(b, tmp2.copy(child).setY(5.8), Math.atan2(-f.vel.x,-f.vel.z),
          { size, wing:.84+.07*Math.sin(s.t*5), wave:s.t*10, hp:.18*Math.sin(s.t*3) })
      } else {
        const p = b.pose
        Object.assign(p,REST)
        p.phase = s.t * 21
        p.amp = .29 + .38 * storm.warning * (1-storm.spread)
        p.dihedral = .13; p.spread = .42; p.headYaw = -.43 * (1-storm.spread)
        b.mesh.position.copy(child)
        b.mesh.scale.setScalar(.89*b.sp.scale)
        orient(storm.heading, f.bank*.72 + .09*Math.sin(s.t*3.3), b.mesh.quaternion, .07)
        b.apply(this.t)
      }
    }
    if (this.turn >= 0) this.brighten(dt)
    // 天氣與閃電
    G.uFlash.value = this.flash = Math.max(0, this.flash - dt * 3.2) * (Math.random() < .25 ? .6 : 1); this.rain.update(g, d3 ? f.vel : ZERO, current.snow ? 0 : current.storm * (nv ? .8 : 1)); this.snow.update(g, d3 ? f.vel : nv ? ZERO : this.show.v, current.snow, this.post.rt.height); this.leafFall(dt)
    if (festival) {
      const start = tmp.copy(f.pos).addScaledVector(festival.heading, 14)
      this.breeze.update(g, start, tmp2.copy(s.cruise!.right).multiplyScalar(festival.side * 10), f.pos, 1.5 * festival.gust)
      this.parts.motes = NONE
    } else if (storm) {
      const start = tmp.copy(f.pos).addScaledVector(storm.heading, 27)
      this.breeze.update(g, start, tmp2.copy(storm.heading).negate(), f.pos, 1.45 * storm.warning)
      this.parts.motes = NONE
    } else if (d3 && !s.sea && !s.airCatch) { this.breeze.update(g, f.pos, f.vel, s.trail.to, s.trail.show * (1 - T01(f.tuck)) * (1 - .4 * current.storm)); this.parts.motes = s.trail.motes } else { this.breeze.off(); this.parts.motes = NONE }
    if (d3) {   // 獵隼背後是什麼：海面和風雨裡的岩壁是暗的，翅膀要亮；向陽的岩壁和天空是亮的，維持深色
      if (s.sea) { this.rimWant = 1; this.rimDim = 0 }
      else if (this.snap || this.snapB || (this.rimFrame++ & 1) === 0) {
        const v = tmp2.copy(f.pos).sub(cam.position).normalize(), low = v.y < -.03, L = low ? Math.min(f.pos.y / -v.y, 2600) : 700; let want = low ? (current as any).k === 'glow' ? .15 : 1 : 0, dim = 0   /* 濕地的淺水反著天光，是亮的 */
        for (let k = 1; k <= 9; k++) { const q = L * (k / 9) ** 1.6, x = f.pos.x + v.x * q, z = f.pos.z + v.z * q; if (heightAt(x, z) > Math.max(f.pos.y + v.y * q, .5)) { want = smooth(.5, .9, current.storm); dim = 1 - want; break } }
        this.rimWant = want; this.rimDim = dim
      }
      const want = this.rimWant, dim = this.rimDim
      this.behind = this.snapB ? want : damp(this.behind, want, 3, g); this.dimK = this.snapB ? dim : damp(this.dimK, dim, dim > this.dimK ? 7 : 1.6, g); this.snapB = false; const dk = smooth(.3, .6, this.dimK) * (1 - this.pz); this.behind = Math.min(this.behind, 1 - dk); this.falcon.uni.uDim.value = RIM.dim * dk   /* 岩壁和海面交界時偏向深色，不停在中間灰 */
      const b = this.falcon, m = b.mesh; tmp.copy(b.tip).multiplyScalar(m.scale.x).applyQuaternion(m.quaternion).add(m.position); tmp3.copy(b.tip).setX(-b.tip.x).multiplyScalar(m.scale.x).applyQuaternion(m.quaternion).add(m.position)
      this.wake.update(g, tmp, tmp3, cam.position, f.perched ? 0 : RIM.wake * Math.max(this.behind * smooth(.5, .9, current.storm), smooth(1.6, 3.6, f.load) * .8, f.tuck * .3) * smooth(10, 17, f.speed))
    } else { this.snapB = true; this.wake.off(); this.falcon.uni.uDim.value = 0 }
    { const st = smooth(.5, .9, current.storm), K = RIM.edge * (.12 + .88 * this.behind); this.falcon.uni.uLit.value = d3 ? Math.max(current.storm * (1 + .7 * this.behind), current.snow ? 0 : (current as any).k === 'glow' ? .10 : (current as any).k === 'mist' ? .4 * this.behind : 0, f.tuck * .42, .03 + RIM.lit * this.behind) : 0; this.falcon.uni.uEdge.value = d3 ? lerp((1 - current.storm) * (current.snow ? .3 : 1) * K, RIM.storm * this.behind, st) : 0 }
    if (storm) {
      this.falcon.uni.uLit.value = .12 + .47 * current.storm
      this.falcon.uni.uEdge.value = .28 + 1.1 * current.storm
      this.falcon.uni.uDim.value = 0
    }
    if (d3 && (s.mi === 4 || s.mi === 7 || s.mi === 10)) {
      const u = this.falcon.uni
      u.uDim.value *= .16
      u.uLit.value = .49 + .21*smooth(50,78,cam.fov)
      u.uEdge.value = .78
    }
    if (d3 && !s.mi && s.cruise?.bird) {
      this.falcon.uni.uDim.value = .64
      this.falcon.uni.uLit.value = .025
    }
    if (d3 && place && G.uNight.value > 0) {
      this.falcon.uni.uLit.value += .52 * G.uNight.value
      this.falcon.uni.uEdge.value += .65 * G.uNight.value
    }
    // 岩縫內只給掠射角天光。出海後沿用原本並翼和落日的低補光。
    if (d3 && s.sea) {
      const u = this.falcon.uni, out = s.sea.out
      u.uLit.value = out ? .045 + .11 * current.storm : 0
      u.uEdge.value = out ? .08 + .18 * current.storm : 0
      u.uDim.value = 0
      u.uFl.value.w = out ? 0 : 1
    }
    this.parts.update(g, s.t, cam.position, e2, d3 ? clamp(f.thermal * .4 + f.ridge * .2) * (1 - current.storm) : 0)
    // 鏡頭晃動
    this.shake = Math.max(0, this.shake - dt * 1.8); const sh = this.shake * this.shake * .05 + (d3 ? smooth(42, 95, f.speed) * .006 + f.sprint * this.hugK * .0022 + clamp((f.load - 4) / 5) * .008 : 0); if (sh > 0) { const w = performance.now() * .001; cam.rotateX(noise2(w * 21, 3) * sh); cam.rotateY(noise2(w * 19, 9) * sh); cam.rotateZ(noise2(w * 17, 5) * sh * .8) }
    cam.updateMatrixWorld(); this.lights(); { const q = this.fit[nv ? 1 : 0] * 2; const x = Math.max(0, q - 2) * .1; this.terrain.trim = 1 - (nv ? .34 : .22) * Math.min(1, q) - x; this.forest.k = 1 - (nv ? .46 : .3) * clamp(q - 1) - x }
    if (festival) { this.terrain.trim = Math.min(.39, this.terrain.trim); this.forest.k = Math.min(.34, this.forest.k) }
    if (storm) { this.terrain.trim = Math.min(.57, this.terrain.trim); this.forest.k = Math.min(.45, this.forest.k) }
    // 廣角畫進更多山林，按視野收短遠處細節距離，市區把面數留給街道。
    if (d3 && (s.mi === 4 || s.mi === 7 || s.mi === 10 || s.mi === 11)) {
      const wide = smooth(50, 84, cam.fov)
      this.terrain.trim = Math.min(this.terrain.trim, (place ? .78 : 1) - .28*wide)
      this.forest.k = Math.min(this.forest.k, 1 - .30*wide)
    }
    const marsh = d3 && s.mi === 9
    this.terrain.uni.uMarsh.value = +marsh
    this.terrain.update(cam); this.forest.update(cam); this.turf.update(cam, cam.position.y - surfaceAt(cam.position.x, cam.position.z), nv && !place, this.nest.position, this.terrain); this.reeds.update(cam, !!place, marsh); if (place) this.city?.frame(cam, d3 && s.mi === 10); this.draft(s, d3); { const nd = cam.position.distanceTo(this.nest.position); this.nest.visible = nd < 900 && !place; const seen = nv || nd < 5 || e2.dot(tmp2.copy(this.nest.position).sub(cam.position)) > nd * .35; const twigs = nd < 70 && seen, state = +twigs + 2 * +nv
      if (this.twigState !== state) {
        this.twigState = state
        for (const c of this.nest.children) if (c.userData.twig) { c.visible = twigs; c.castShadow = c.userData.twig > 1 && nv }
      }   /* 飛行時影子只算獵隼身邊一公尺多，上千根巢枝不必畫進影子；巢在背後時整個不畫 */ if (!this.wasNest && this.brood) { this.eggs.visible = false; for (const c of this.chicks) c.g.visible = false } } for (const k of this.rocks) k.pick(cam, TIERS[this.tier].far * (this.wasNest ? .32 : 1)); (this.sea.material as any).uniforms.uC.value.set(cam.position.x, cam.position.z); (this.sea.material as any).uniforms.uAmp.value = 1 + current.storm * 1.3; this.clouds.update(cam.position)
    // 後處理
    const u = this.post.mat.uniforms; this.dim = damp(this.dim, this.dimTo, 9, dt); u.uDim.value = this.dim; u.uExp.value = current.exposure; u.uSlow.value = damp(u.uSlow.value, s.slow > 0 ? 1 : 0, 8, dt); u.uSat.value = damp(u.uSat.value, 0.97 - .26 * u.uSlow.value - current.storm * .08, 6, dt)
    u.uBlur.value = damp(u.uBlur.value, d3 ? (smooth(38, 96, f.speed) * .20 * (1 - s.slow * .3) + this.punch * .1 + f.sprint * this.hugK * .10) * (s.cruise ? s.mi === 10 ? .055 : .26 : 1) : 0, 9, dt); this.punch = Math.max(0, this.punch - dt * 2.5); u.uRed.value = damp(u.uRed.value, d3 && f.stamina < .12 ? .5 + .3 * Math.sin(performance.now() * .008) : 0, 5, dt); u.uVig.value = .24 + (d3 ? smooth(40, 95, f.speed) * .22 * (1 - f.tuck * .7) + clamp((f.load - 4) / 5) * .3 : .08)
    u.uRush.value = damp(u.uRush.value, d3 ? smooth(30, 62, f.speed) * f.tuck : 0, 6, dt)
    if (d3) { tmp.copy(f.vel).normalize().multiplyScalar(200).add(f.pos).project(cam); if (tmp.z < 1) (u.uC.value as THREE.Vector2).lerp(v2.set(clamp(tmp.x * .5 + .5), clamp(tmp.y * .5 + .5)), 1 - Math.exp(-6 * dt)) } else (u.uC.value as THREE.Vector2).set(.5, .5)
    this.snap = false; this.post.render(this.scene, cam); this.stats.calls = this.post.calls; { const a = this.post.tris, m = Math.max(a, this.stats.tris), i = nv ? 1 : 0; this.stats.tris = a; if (m > 250e3) this.fit[i] = Math.min(m > 276e3 ? 1.5 : Math.max(1, this.fit[i]), this.fit[i] + (m > 276e3 ? .4 : m > 268e3 ? .16 : m > 259e3 ? .05 : .01)); else if (m < 232e3) this.fit[i] = Math.max(0, this.fit[i] - .003) }
  }
  private seen = (p: THREE.Vector3) => { const d = tmp2.copy(p).sub(this.cam.position).length(); return d < 6 || d < 900 && tmp2.dot(e2) > d * .3 }
  // CSS 像素換算成世界翼展。遠景批次本身已放大，側身和收翼時改用較短的身長。
  private birdSize(d:number, span:number, batched=true, facing:THREE.Quaternion|null=qT) {
    // 本地垂直軸在螢幕橫軸的分量。翻身時改用烘焙模型量得的軀幹厚度。
    if (facing) {
      const q = q1.copy(this.cam.quaternion).invert().multiply(facing)
      const y = 2 * (q.x*q.y - q.z*q.w)
      span = Math.sqrt(span*span*(1-y*y) + .073*.073*y*y)
    }
    const px = VIEW.h * .5 * this.cam.projectionMatrix.elements[5]
    return 30 * d / (span * px * (batched ? 1 + 3.4 * clamp((d - 7) / 88) : 1))
  }
  private put(s: Sim, q: Pigeon) {
    const pg = this.prey, f = s.falcon
    if (q.hide || q.st === 'gone') return
    if (s.airCatch && q === s.airCatch.food && this.view === 'chase') {
      const a = s.airCatch, b = this.falcon
      if (a.out || a.index && a.distance - a.drops[a.index - 1] < 1.92 * a.speed) {
        b.footAt(tmp); tmp.add(tmp2.set(0, -.065, 0).applyQuaternion(b.mesh.quaternion))
        pg.pigeon.add(tmp, b.mesh.quaternion, 0, 0, 1)
      } else {
        orient(q.v, q.spin, qT, -.18)
        pg.pigeon.add(q.p, qT, 0, 0, 1, (s.cruise ? -1 : 1) * Math.max(this.birdSize(q.p.distanceTo(this.cam.position),.24), 1 + (s.cruise ? 1.38 : .55) * smooth(1, 5, q.p.distanceTo(f.pos))))
      }
      return
    }
    if (q === s.held) { if (this.view === 'chase') { tmp.copy(this.falcon.footPos).applyQuaternion(this.falcon.mesh.quaternion).add(f.pos); tmp.y -= .10; orient(f.vel, f.bank * .5, qT, -.15); pg[q.k].add(tmp, qT, 0, 0, 1) } return }
    if (!this.seen(q.p)) return
    if (q.st === 'fall') { e1.set(q.spin * 1.3, q.spin * .8, q.spin); qT.setFromEuler(e1) } else if (q.st === 'down') { e1.set(-.2 + q.spin * .3, q.id, 2.6); qT.setFromEuler(e1) } else orient(q.v, q.bank, qT, q.st === 'held' ? -.15 : .1)
    const target = q === s.cruise?.bird
    let size = target ? 1 + 1.15 * smooth(1, 4, q.p.distanceTo(f.pos)) : q === s.gift ? 1.75 - .75 * smooth(.9, 1, s.giftK) : 1
    let glide = q.st === 'run' && s.runner.tired ? .25 : 0
    if (q.k === 'pigeon') {
      const d = q.p.distanceTo(this.cam.position)
      glide = .72 * smooth(5, 10, d)
      size = Math.max(size, this.birdSize(d, glide > .7 || q.limp ? .28 : .22))
    }
    pg[q.k]?.add(q.p, qT, q.phase % 1, glide, q.limp, target && !s.mi ? -size : size)
  }
  /** 獵物、椋鳥大群、烏鴉、金鵰、家人 */
  private birds(s: Sim, g: number, seen: (p: THREE.Vector3) => boolean) {
    const cam = this.cam, f = s.falcon
    const pg = this.prey, on0 = this.view !== 'title' && this.view !== 'outro'; for (const k in pg) pg[k as Kind].begin()
    if (this.view === 'nest' && this.fed && place) { const p = this.spot.p, y = this.spot.yaw; e1.set(-.1, y + 1.2, 2.75); qT.setFromEuler(e1); tmp.set(p[0] + Math.sin(y) * .1 + Math.cos(y) * .24, p[1] + .05, p[2] + Math.cos(y) * .1 - Math.sin(y) * .24); pg[this.food].add(tmp, qT, 0, 0, 1) } else if (this.view === 'nest' && this.fed) { const n = this.nest.position; e1.set(-.1, .35, 2.75); qT.setFromEuler(e1); tmp.set(n.x + Math.cos(-2.32) * .27 + Math.sin(-2.32) * .20, n.y + .165, n.z - Math.sin(-2.32) * .27 + Math.cos(-2.32) * .20); pg[this.food].add(tmp, qT, 0, 0, 1) }   // 帶回來的獵物
    if (on0) {
      if (s.flock.active) for (const q of s.flock.birds) this.put(s, q)
      for (const q of s.extra) this.put(s, q)
      this.put(s, s.runner.q)
      if (s.meadow.on && !s.flock.active && this.view === 'chase') for (const q of s.meadow.doves) { if (!seen(q.p)) continue; orient(q.v, q.bank, qT, .1); pg.pigeon.add(q.p, qT, q.ph % 1, 0, 0, Math.max(1,this.birdSize(q.p.distanceTo(cam.position),.22))) }
    }
    // 第一章只需鴿子，也要畫草地上的野鴿。
    if (!this.full) { for (const k in pg) pg[k as Kind].end(); return }
    // 椋鳥群：近的畫精細、遠的一次畫完
    if (on0 && s.murmur.on) { const M = s.murmur, W = this.swarm.tint, bm = M.mode === 'beam' && !!G.uNight.value; if (M.mode === 'free') W.uTint.value.setRGB(.022, .019, .021); else if (M.mode === 'herd') W.uTint.value.setRGB(.27, .245, .215); else W.uTint.value.setRGB(.17, .15, .125); W.uAxis.value.set(BEAM.x, BEAM.z, bm ? 1 : 0); W.uSize.value = M.mode === 'herd' ? 1.75 : 1; W.uGlow.value.setRGB(.50, .62, .74); const bw = M.mode === 'beam' || M.mode === 'away', lim = M.mode === 'herd' ? 0 : bw ? 60 : 46; pg.starling.cut = bw ? .06 : 1; this.swarm.update(M.n, M.p, M.d, cam.position, bw ? 26 : 24, i => { if (pg.starling.n >= lim) return false; tmp.fromArray(M.p, i * 3); if (!seen(tmp)) return true; tmp2.fromArray(M.d, i * 3); orient(tmp2, Math.sin(this.t * .8 + i) * .5, qT, .05); pg.starling.add(tmp, qT, (this.t * 9 + i * .618) % 1, i % 4 ? 0 : .6); return true }) } else this.swarm.off()
    for (const k in pg) pg[k as Kind].end()
    if (on0) this.family(s, g)
    const cr = this.crows; cr.begin(); if (s.crows.mode !== 'off' && this.view !== 'title') for (const q of s.crows.birds) { if (!seen(q.p)) continue; orient(q.v, q.bank, qT, .08); cr.add(q.p, qT, q.phase % 1, 0) } cr.end()
    const E = s.eagle, eye = tmp.copy(E.p).sub(cam.position), on = E.mode !== 'off' && this.view !== 'title' && this.view !== 'outro' && eye.dot(e2) > eye.length() * .3 - 25   /* 在鏡頭後面就不送出去畫：一隻有兩萬五千個三角形 */; this.eagle.mesh.visible = on
    if (on) { const P = this.eagle.pose; P.phase = E.phase; const far = smooth(14, 90, E.p.distanceTo(cam.position)); P.amp = E.flap * .55 + far * .3; P.fold = E.tuck * .8 + (E.mode === 'stunned' ? .35 : 0); P.dihedral = .16; P.spread = .35 + E.talons * .5; P.legs = E.talons; P.twist = E.talons * .3; P.flutter = .2; P.headPitch = -E.talons * .3; orient(E.v, E.bank * (1 - far * .5) + far * .22 * Math.sin(this.t * 1.15), qT, .05 + E.talons * .55); /* 遠看時把翅膀面轉向鏡頭一些，才不會只剩一條線 */ tmp.set(0, 1, 0).applyQuaternion(qT); tmp2.copy(cam.position).sub(E.p).normalize().multiplyScalar(1.1 * far).add(tmp).normalize(); qT.premultiply(qF.setFromUnitVectors(tmp, tmp2)); this.eagle.mesh.quaternion.slerp(qT, 1 - Math.exp(-8 * g)); this.eagle.mesh.position.copy(E.p); this.eagle.mesh.scale.setScalar(this.eagle.sp.scale * lerp(1, 6, far)); const dist = E.p.distanceTo(cam.position), gold = smooth(12, 42, dist), low = smooth(.36, .2, G.uSunDir.value.y) * gold * smooth(-.475, -.445, (cam.position.y - E.p.y) / -dist); this.eagle.uni.uLit.value = lerp(.6, RIM.gold, gold) * (1 - low); this.eagle.uni.uEdge.value = lerp(.25, 1.3, gold) * (1 - current.storm) * (1 - low); (this.eagle.mesh.material as THREE.MeshStandardMaterial).color.setScalar(lerp(1 + RIM.gold * .5 * gold, .2, low))   /* 夕陽在背後：往海平線看要深色剪影，往下看深色的海面要亮，才分得開 */; this.eagle.apply(this.t) }
  }
  /** 伴侶與幼鳥：離鏡頭近的用精細骨架，遠的用群體模型 */
  private family(s: Sim, g: number) {
    if (this.view === 'chase') this.mate.mesh.castShadow = false   // 空中的同伴影子落不到任何東西上，不必再畫一遍
    const cam = this.cam.position, M = s.mate, k = 1 - Math.exp(-9 * g), on = M.mode !== 'off' && this.view === 'chase', near = on && M.p.distanceTo(cam) < 20; this.mates.begin(); if (this.view === 'chase') this.mate.mesh.visible = near; if (near) this.mate.mesh.scale.setScalar(this.mate.sp.scale)
    if (on) { orient(M.v, M.bank, qT, .04 + M.talons * .3); if (near) { const b = this.mate, P = b.pose; Object.assign(P, REST); P.phase = M.phase; P.amp = M.flap * .62; P.fold = M.tuck; P.sweep = .15 + M.tuck * .3; P.spread = .15 + M.talons * .5; P.legs = Math.max(M.talons, M.has ? .25 : 0); P.dihedral = .06; P.flutter = .15; P.headYaw = clamp(-M.bank * .5, -.6, .6); b.mesh.quaternion.slerp(qT, k); b.mesh.position.copy(M.p); b.apply(this.t) } else this.mates.add(M.p, qT, (M.phase / 6.283) % 1, 1 - M.flap) } if (place) this.kettle(s); this.mates.end()
    let best = -1, bd = place ? 6.5 : 14; const kids = s.kids.birds; for (let i = 0; i < kids.length; i++) { const q = kids[i]; if (q.st !== 'off') { const d = q.p.distanceTo(cam); if (d < bd) { bd = d; best = i } } } this.juvs.begin(); this.juv.mesh.visible = best >= 0 && this.view === 'chase'
    if (this.view === 'chase') for (let i = 0; i < kids.length; i++) { const q = kids[i]; if (q.st === 'off') continue; orient(q.v, q.bank, qT, .05); if (i === best) { const b = this.juv, P = b.pose; Object.assign(P, REST); P.phase = q.phase; P.amp = q.flap * .6; P.dihedral = .10; P.spread = .3; P.sweep = .1; P.legs = q.has ? .3 : 0; P.flutter = .1; if (this.kidId !== i) b.mesh.quaternion.copy(qT); else b.mesh.quaternion.slerp(qT, k); this.kidId = i; b.mesh.position.copy(q.p); b.mesh.scale.setScalar(b.sp.scale*Math.max(1,this.birdSize(bd,.38,false,b.mesh.quaternion))); b.apply(this.t) } else this.juvs.add(q.p, qT, (q.phase / 6.283) % 1, 1 - q.flap, 0, Math.max(1,this.birdSize(q.p.distanceTo(cam),.38))) } this.juvs.end()
  }
  private kidId = -1
  /** 鷹柱：先是遠遠幾隻在盤旋，跟著你轉得越久、靠過來的越多 */
  private flockAt(q: { x: number; z: number; r: number }, cy: number, n: number, side: number) {
    for (let i = 0; i < Math.ceil(n); i++) { const k = clamp(n - i), w = (this.t * (.30 + (i % 5) * .035) + i * 2.4) * -side, y = cy + ((i * 13.7) % 58) - 26 + Math.sin(this.t * .2 + i) * 3, l = (y - 120) * .1, R = 13 + (i % 6) * 4.6 + 90 * (1 - k) ** 2; if (y < surfaceAt(q.x, q.z) + 12) continue; tmp.set(q.x + l + Math.sin(w) * R, y, q.z + l * .16 + Math.cos(w) * R); if (!this.seen(tmp)) continue; tmp2.set(-side * Math.cos(w), .06, side * Math.sin(w)); orient(tmp2, side * .42, qT, .04); this.mates.add(tmp, qT, (this.t * 2.2 + i * .37) % 1, Math.sin(this.t * .5 + i * 2.7) > .86 ? 0 : 1, 0, 1.05 + (i % 4) * .16) }
  }
  private kettle(s: Sim) {
    if (this.view !== 'chase' || !s.canRing || s.murmur.on || s.mission.gust) { if (this.view === 'chase' && s.mission.gust && s.ring.on) this.flockAt(s.gust, s.falcon.pos.y + 8, Math.min(s.ring.kettle, 7), s.ring.side); return }
    const R = s.ring, m = s.marker; if (R.on && R.q) this.flockAt(R.q, s.falcon.pos.y + 6, 5 + R.kettle, R.side); else { let b = null as (typeof thermals)[0] | null, bd = 1e9; const p = m?.kind === 'thermal' ? m.p : s.falcon.pos; for (const q of thermals) { const d = hyp(q.x - p.x, q.z - p.z); if (d < bd) { bd = d; b = q } } if (b) this.flockAt(b, clamp(s.falcon.pos.y + 14, 120, b.top - 60), 9, 1) }
  }
  /** 上升的光柱和圈子 */
  private draft(s: Sim, d3: boolean) {
    const U = this.updraft, R = s.ring, f = s.falcon.pos; if (!d3 || !s.canRing) { U.off(); return }
    if (R.on && R.q) {
      U.column(R.core, 1, R.str, R.q.w * 1.5)
      // 巡航鏡頭和環帶幾乎同高，側看整圈會在地平線上疊成一條亮線。
      U.circle(R.c, f.y, R.r, R.a, R.side, s.cruise ? 0 : smooth(0, .8, R.t) * .9, R.str)
      return
    }
    const m = s.marker, q = s.mission.gust ? s.gust : m && (m.kind === 'thermal' || m.kind === 'light') ? thermals.reduce((a, b) => hyp(b.x - m.p.x, b.z - m.p.z) < hyp(a.x - m.p.x, a.z - m.p.z) ? b : a) : null; if (!q || s.cur.id === 'sail') { U.off(); return }
    if (s.cruise) { U.column(s.cruise.target.p, 1, .4, q.w * 1.5); U.circle(ZERO, 0, 1, 0, 1, 0, 0); return }
    tmp.copy(R.place(q, clamp(f.y, 40, q.top - 40), s.t, s.mission.wander ?? 12)); U.column(tmp, smooth(520, 260, tmp.distanceTo(f)), .3, q.w * 1.5); U.circle(ZERO, 0, 1, 0, 1, 0, 0)
  }
  private lights() {
    this.falcon.mesh.castShadow = this.rk2 < .9 && G.uNight.value < .5;
    const L = this.sun, nest = this.atNest, c = L.shadow.camera, R = nest ? 3.2 : 1.35, p = nest ? place ? tmp.set(this.spot.p[0], this.spot.p[1] + .1, this.spot.p[2]) : tmp.set(world.nest[0], world.nest[1] + .3, world.nest[2]) : this.falcon.mesh.position
    L.color.copy(G.uSunCol.value); L.target.position.copy(p); L.position.copy(p).addScaledVector(G.uSunDir.value, nest ? 12 : 4); if (c.right !== R || c.far !== (nest ? 30 : 110)) { c.left = c.bottom = -R; c.right = c.top = R; c.near = .5; c.far = nest ? 30 : 110; c.updateProjectionMatrix(); L.shadow.bias = nest ? -.0006 : -.00006; L.shadow.normalBias = nest ? .02 : .005 } L.target.updateMatrixWorld()
    const S = this.r.shadowMap; S.autoUpdate = false; if (this.shN++ % 2 === 0 || this.shNest !== nest || this.snapS) { S.needsUpdate = true; this.shP.copy(p); this.shNest = nest; this.snapS = false; this.shK = 0 } else { this.shD.makeTranslation(this.shP.x - p.x, this.shP.y - p.y, this.shP.z - p.z); L.shadow.matrix.multiply(this.shD); this.shP.copy(p) }
  }
  private shN = 0; private shNest = false; private snapS = true; private shK = 0; private shP = new V3(); private shD = new THREE.Matrix4()
  /** 追尾鏡頭：速度越快越貼近、視角越寬；傾斜跟一半；有目標時把目標留在畫面裡 */
  private pz = 0; private dimK = 0
  private chase(dt: number, s: Sim, tg: THREE.Vector3 | null) {
    const f = s.falcon, cam = this.cam, V = f.speed, T = f.tuck, sl = s.slow > 0 ? 1 : 0, pz = this.pz = damp(this.pz, s.prize && T > .25 ? 1 : 0, 3.5, dt), hg = this.hugK = damp(this.hugK, s.chasing ? 1 : 0, 2.5, dt), k = (r: number) => this.snap ? 1 : 1 - Math.exp(-r * dt)
    tmp.copy(f.vel); if (tmp.lengthSq() < 4) tmp.copy(this.camDir); tmp.normalize(); tmp.y = clamp(tmp.y > 0 ? tmp.y * .55 : tmp.y, -.88, .8); tmp.normalize()
    if (tg) { const d = tmp2.copy(tg).sub(f.pos), l = d.length(); d.divideScalar(Math.max(l, .1)); const c = d.dot(tmp); if (c > (s.eagleLock ? -.1 : .25)) tmp.lerp(d, (s.fallen ? .42 : s.eagleLock ? .55 : s.chasing ? .55 : T > .4 ? .24 : .40) * smooth(4, 30, l) * smooth(s.eagleLock ? -.1 : .25, .6, c)).normalize() }
    // 迷路時鏡頭慢慢帶向目標
    { const L = s.trail.lost * (1 - T) * (tg ? 0 : s.rookie ? 1 : .5); if (L > .02) { const a = clamp(wrapPi(Math.atan2(s.trail.to.x - f.pos.x, s.trail.to.z - f.pos.z) - Math.atan2(tmp.x, tmp.z)), -.62, .62) * L * .85, c = Math.cos(a), n = Math.sin(a); tmp.set(tmp.x * c + tmp.z * n, tmp.y, tmp.z * c - tmp.x * n) } }
    this.camDir.lerp(tmp, k(lerp(3.4, 6.5, clamp(T + smooth(25, 60, V))))).normalize()
    // 俯衝：靠近、抬高、偏一點，看得到收起的翅膀和背
    const D = lerp(2.3, 1.04, T) + clamp((f.load - 1) * .12, -.2, .6) * (1 - T * .7) + f.brake * .3 - sl * lerp(.35, .06, T) + pz * .95 + hg * (.55 - .5 * f.sprint) + this.boom; this.D += (D - this.D) * k(4); this.roll += (clamp(-f.bank * .24, -.17, .17) - this.roll) * k(2.8); this.boom = damp(this.boom, 0, 2, dt)
    r1.set(-this.camDir.z, 0, this.camDir.x).normalize(); u1.crossVectors(r1, this.camDir).normalize()
    this.camP.copy(f.pos).addScaledVector(this.camDir, -this.D).addScaledVector(u1, lerp(.92 + current.storm * .2, .56, T) + hg * .30 - pz * .04).addScaledVector(r1, sl * .42 * (1 - T * .4) + T * (1 - sl) * .2 + pz * .28)
    const g = surfaceAt(this.camP.x, this.camP.z) + .9; if (this.camP.y < g) this.camP.y = g; if (place && inCity(this.camP.x, this.camP.z, 5)) this.clearWall(this.camP)
    cam.position.copy(this.camP); this.look.copy(f.pos).addScaledVector(this.camDir, 9).addScaledVector(u1, lerp(-2.0, -2.85, T)); if ((sl || pz > .02) && tg) { tmp.copy(f.pos).sub(this.camP).normalize(); tmp2.copy(tg).sub(this.camP).normalize(); this.look.lerp(e2.copy(this.camP).addScaledVector(tmp, 5.2).addScaledVector(tmp2, 4.8), .85 * Math.max(sl, pz)) }   // 慢動作時主角與獵物同框
    this.camUp.copy(u1).multiplyScalar(Math.cos(this.roll)).addScaledVector(r1, -Math.sin(this.roll)); cam.up.copy(this.camUp); cam.lookAt(this.look); cam.up.set(0, 1, 0)
    if (this.snap) this.camQ.copy(cam.quaternion); else { this.camQ.rotateTowards(cam.quaternion, dt * (s.chasing ? 2.4 : 1.9)); cam.quaternion.copy(this.camQ) }   // 轉頭速度有上限，亂推也不會甩到暈
    const fov = lerp(50, lerp(82, 70, T), smooth(18, 92, V)) - sl * (24 + 6 * pz) + this.punch * 8 + hg * (9 + 9 * f.sprint); this.fovAdd = 0; cam.fov += (fov - cam.fov) * k(4.5); cam.near = .35; cam.updateProjectionMatrix()
    // 穿過樹冠：葉子四散
    if (s.leaves > 0) { this.leafT -= dt; if (this.leafT < 0) { this.leafT = .04; this.parts.emit(3, f.pos, tmp.copy(f.vel).multiplyScalar(.4), 4, 3, .10, 1.4) } } else if (s.near2 < 1.6 && V > 18 && Math.random() < dt * 22) this.parts.emit(3, f.pos, tmp.copy(f.vel).multiplyScalar(.15), 1, 2, .08, 1.2)
    if (f.agl < 5 && heightAt(f.pos.x, f.pos.z) < 0 && V > 16 && Math.random() < dt * 14) this.parts.emit(1, tmp.copy(f.pos).setY(.2), tmp2.copy(f.vel).multiplyScalar(.25), 1, 1.5, .5, .9)
  }
  /** 鏡頭不要鑽進樓裡 */
  private clearWall(p: THREE.Vector3) { for (let n = 0; n < 2; n++) { const w = wallAt(p.x, p.y, p.z, .75); if (w.deep <= 0) return; if (w.roof) p.y += w.deep; else { p.x += w.nx * w.deep; p.z += w.nz * w.deep } } }
  // ---------- 盤旋：鏡頭退到圈子外面，看得到自己、光柱和要去的方向 ----------
  private rk2 = 0; private wasRing = false; private rYaw = 0; private rP = new V3(); private rC = new V3(); private rQ = new THREE.Quaternion()
  private ringCam(dt: number, s: Sim) {
    const R = s.ring, on = R.on, f = s.falcon.pos, cam = this.cam, first = on && (!this.wasRing || this.snap); this.wasRing = on; this.rk2 = this.snap ? on ? 1 : 0 : damp(this.rk2, on ? 1 : 0, on ? 2.4 : 3.4, dt); this.falcon.mesh.scale.setScalar(this.falcon.sp.scale * (1 + .55 * this.rk2)); /* 鏡頭退遠時主角畫大一點 */ if (this.rk2 < .004) { this.rk2 = 0; return }
    if (on) { if (first) { this.rYaw = R.yaw; this.rC.copy(R.c).setY(f.y) } this.rYaw += wrapPi(R.yaw - this.rYaw) * (1 - Math.exp(-3 * dt)); const e = 1 - Math.exp(-3.2 * dt); this.rC.x += (lerp(R.c.x, f.x, .66) - this.rC.x) * e; this.rC.z += (lerp(R.c.z, f.z, .66) - this.rC.z) * e; this.rC.y += (f.y - this.rC.y) * (1 - Math.exp(-6 * dt)) }
    const sy = Math.sin(this.rYaw), cy = Math.cos(this.rYaw), D = 6.3; this.rP.set(this.rC.x - sy * D, this.rC.y + 2.25, this.rC.z - cy * D); const g = surfaceAt(this.rP.x, this.rP.z) + 1; if (this.rP.y < g) this.rP.y = g; if (inCity(this.rP.x, this.rP.z, 5)) this.clearWall(this.rP)
    const k = this.rk2 * this.rk2 * (3 - 2 * this.rk2); this.rQ.copy(cam.quaternion); cam.position.lerp(this.rP, k); cam.lookAt(tmp.set(this.rC.x + sy * 6, this.rC.y + .7, this.rC.z + cy * 6)); cam.quaternion.slerpQuaternions(this.rQ, tQ.copy(cam.quaternion), k); cam.fov = lerp(cam.fov, 56, k); cam.updateProjectionMatrix()
  }
  // ---------- 南方的落腳處：獵隼和孩子排排站，背後就是這一章的風景 ----------
  private ledgeCam(dt: number, rescued = false) {
    const cam = this.cam, S = this.spot, [x, y, z] = S.p, Y = S.yaw, t = this.feed += dt, a = Y + LEDGE_CAM[S.k][0] + Math.sin(t * .12) * .08, R = LEDGE_CAM[S.k][1] + .5 * Math.exp(-t * .5), up = LEDGE_CAM[S.k][2]
    cam.position.set(x + Math.sin(a) * R, y + up, z + Math.cos(a) * R); cam.up.set(0, 1, 0); const rx = Math.cos(a), rz = -Math.sin(a), o = LEDGE_CAM[S.k][3]; cam.lookAt(x + rx * o, y + .30, z + rz * o); cam.fov = 40; cam.near = .08; cam.updateProjectionMatrix(); if (!this.brood) return
    const f = this.ledgePos.set(x, y, z), eat = this.fed ? smooth(.8, 1.4, t % 1.9) * smooth(1.85, 1.45, t % 1.9) : 0; this.perch(this.falcon, f, Y, { hy: Math.sin(t * .6) * .6 * (1 - eat), hp: Math.sin(t * .43) * .1, bow: eat, size: 1.02 }); this.falcon.mesh.receiveShadow = true; this.mate.mesh.visible = false; this.eggs.visible = false; for (const c of this.chicks) c.g.visible = false
    if (rescued) {
      const lean = smooth(.15, 2.1, t)
      const kid = this.kidsN[0]
      for (const b of this.kidsN) b.mesh.visible = b === kid
      this.fluff[0].visible = false
      const angle = .26 - .14 * lean
      this.perch(kid, this.seatV.set(LAMP.x+2.6*Math.cos(angle),y,LAMP.z+2.6*Math.sin(angle)), 2.7,
        { size:.91, hy:.35, bow:.24*lean, wing:(1-lean)*.64, wave:t*16 })
      this.perch(this.falcon, f, Y, { hy:.62*lean, bow:.32*lean })
      cam.position.set(x+1.84, y+.49, z+1.17-.45*lean)
      cam.lookAt(x,y+.23,z+.24)
      return
    }
    this.kidsN.forEach((b, i) => { b.mesh.visible = true; this.fluff[i].visible = false; const ex = i === Math.floor(t / 4) % 3 ? smooth(.3, 1, t % 4) * smooth(3, 2.2, t % 4) : 0; const p = this.seat(S, i); this.perch(b, p, Y + [.35, -.3, .15][i] + (S.k === 'light' ? this.seatA : 0), { hy: Math.sin(t * .7 + i * 2.3) * .7, hp: .1 * Math.sin(t * .5 + i), size: [.92, .97, .90][i], wing: ex * .8, wave: t * 17, up: .95 - ex * .2 }) })
  }
  private ledgePos = new V3(); private seatV = new V3(); private seatA = 0
  private seat(S: Spot, i: number) {
    const [x, y, z] = S.p, v = this.seatV; this.seatA = 0; if (S.k === 'post') { const q = POSTS[i + 1]; return v.set(-420 + q[0], q[2], 420 + q[1]) }
    if (S.k === 'light') { const a0 = Math.atan2(x - LAMP.x, z - LAMP.z), a = a0 + [-.22, .22, .45][i]; this.seatA = a - a0; return v.set(LAMP.x + Math.sin(a) * 2.6, y, LAMP.z + Math.cos(a) * 2.6) }
    return v.set(x + [-.62, .66, 1.3][i], y, z + [.05, 0, .07][i])
  }
  // ---------- 南方的首頁與尾聲：帶著孩子往下一站飛 ----------
  showK = 0
  private southShow(dt: number, s: Sim) {
    const h = this.show, cam = this.cam, P = SHOW[clamp(this.showK, 0, 4)]; h.t += dt; const L = hyp(P[3], P[4]), dx = P[3] / L, dz = P[4] / L, d = (h.t * 12.5) % P[5], sw = Math.sin(h.t * .22) * 9, out = this.view === 'outro'; if (d < 12.5 * dt) this.snap = true
    h.p.set(P[0] + dx * d - dz * sw, P[1] + Math.sin(h.t * .3) * 3, P[2] + dz * d + dx * sw); h.v.set(dx * 12.5 - dz * Math.cos(h.t * .22) * 2, Math.cos(h.t * .3) * .9, dz * 12.5 + dx * Math.cos(h.t * .22) * 2); h.bank = damp(h.bank, Math.sin(h.t * .22) * .16, 2, dt); h.flap = damp(h.flap, this.t % 9 < 2.6 ? 1 : 0, 4, dt); h.phase += dt * lerp(8, 25, h.flap)
    const f = this.falcon, Q = f.pose; Object.assign(Q, REST); Q.phase = h.phase; Q.amp = h.flap * .6; Q.sweep = .18; Q.dihedral = .05; Q.spread = .16; Q.flutter = .12; Q.bend = .08; Q.headYaw = Math.sin(this.t * .5) * .5; f.mesh.visible = true; orient(h.v, h.bank, qT, .03); f.mesh.quaternion.slerp(qT, this.snap ? 1 : 1 - Math.exp(-6 * dt)); f.mesh.position.copy(h.p); f.apply(this.t)
    const all = this.full, yaw = Math.atan2(dx, dz); if (all) { this.mate.mesh.visible = false; this.juv.mesh.visible = true; this.juvs.begin(); for (let i = 0; i < 3; i++) { const w = this.t * 1.1 + i * 2, sx = [1.35, -1.5, .6][i] + Math.sin(w) * .22, b = [-1.7, -2.4, -3.7][i] + Math.sin(w * .7) * .3; tmp.set(h.p.x - dz * -sx + dx * b, h.p.y + [-.1, .25, .5][i] + Math.sin(w * 1.3) * .2, h.p.z - dx * sx + dz * b); orient(h.v, h.bank + Math.sin(w * 1.7) * .22, qT, .05); if (i === 0) { const J = this.juv; J.mesh.scale.setScalar(J.sp.scale); Object.assign(J.pose, REST); J.pose.phase = h.phase * 1.12 + 1; J.pose.amp = .35 + .3 * Math.sin(w * .8); J.pose.dihedral = .10; J.pose.spread = .3; J.mesh.position.copy(tmp); J.mesh.quaternion.copy(qT); J.apply(this.t) } else this.juvs.add(tmp, qT, ((h.phase * 1.08 + i) / 6.283) % 1, .4 + .35 * Math.sin(w * .6)) } this.juvs.end()
      this.mates.begin(); if (P[6]) this.flockAt({ x: h.p.x + dx * 60 - dz * 26, z: h.p.z + dz * 60 + dx * 26, r: 40 }, h.p.y + 6, 10 + Math.min(s.save.cnt.kettle ?? 0, 3) * 8, 1); this.mates.end() }
    const a = yaw + (out ? 2.5 + Math.sin(h.t * .1) * .4 : Math.PI + .62 + Math.sin(h.t * .085) * .4), R = out ? 4.6 : 1.55, el = out ? .16 : .16 + Math.sin(h.t * .11) * .10; cam.position.copy(h.p).add(tmp.set(Math.sin(a) * Math.cos(el) * R, Math.sin(el) * R, Math.cos(a) * Math.cos(el) * R)); const g = surfaceAt(cam.position.x, cam.position.z) + 1; if (cam.position.y < g) cam.position.y = g
    tmp2.copy(h.p).sub(cam.position).normalize(); r1.set(-tmp2.z, 0, tmp2.x).normalize(); cam.up.set(0, 1, 0); cam.lookAt(tmp.copy(h.p).addScaledVector(r1, out ? 0 : -.46).add(tmp2.set(0, out ? .2 : .06, 0))); cam.fov = out ? 46 : 44; cam.near = .2; cam.updateProjectionMatrix()
  }
  /** 秋天：樹林上方隨風飄的落葉 */
  private leafFall(dt: number) { const a = G.uSeason.value.y; if (a < .5 || this.wasNest) return; const c = this.cam.position; if (Math.random() > dt * 16 || c.y - surfaceAt(c.x, c.z) > 70 || forestAt(c.x, c.z) < .15) return; this.cam.getWorldDirection(tmp); tmp.multiplyScalar(12 + Math.random() * 26).add(c); tmp.x += (Math.random() - .5) * 30; tmp.z += (Math.random() - .5) * 30; tmp.y = Math.min(tmp.y + 4, roofAt(tmp.x, tmp.z) + 7 * Math.random() + 1); this.parts.emit(3, tmp, tmp2.set(1.5, -.4, .3), 1, 1.5, .15, 4) }
  // ---------- 標題與結尾：沿著海崖滑翔 ----------
  private coast(z: number) { let x = world.nest[0] - 420; while (x < world.nest[0] + 500 && surfaceAt(x, z) < 45) x += 7; return x }
  resetShow(z = world.nest[2] - 760) { const h = this.show; h.p.set(this.coast(z) - 60, 120, z); h.v.set(0, 0, 12); h.t = 0; h.k = 0; this.snap = true }
  private showcase(dt: number) {
    const h = this.show, cam = this.cam; h.t += dt; if (h.p.z > 3000) this.resetShow(-3000); const x0 = this.coast(h.p.z + 30), x1 = this.coast(h.p.z + 90), tx = Math.min(x0, x1) - 46, ty = clamp(surfaceAt(x0 + 40, h.p.z + 30) + 16, 105, 190)
    const ax = clamp((tx - h.p.x) * .10 - h.v.x * .55, -3.2, 3.2), ay = clamp((ty - h.p.y) * .10 - h.v.y * .7, -1.4, 1.4); h.v.x += ax * dt; h.v.y += ay * dt; h.v.z = 12.5; h.p.addScaledVector(h.v, dt); h.bank = damp(h.bank, -Math.atan(ax / 9.8) * 1.0 + Math.sin(this.t * .6) * .10, 2, dt); const cyc = this.t % 9; h.flap = damp(h.flap, cyc < 2.3 || ay > .9 ? 1 : 0, 4, dt); h.phase += dt * lerp(8, 25, h.flap)
    const f = this.falcon, P = f.pose; Object.assign(P, REST); P.phase = h.phase; P.amp = h.flap * .6; P.sweep = .18; P.dihedral = .05; P.spread = .16; P.twist = .03; P.flutter = .12; P.bend = .08; P.headYaw = Math.sin(this.t * .5) * .5; P.headPitch = -.12 + Math.sin(this.t * .33) * .1; f.mesh.visible = true; orient(h.v, h.bank, qT, .03); f.mesh.quaternion.slerp(qT, this.snap ? 1 : 1 - Math.exp(-6 * dt)); f.mesh.position.copy(h.p); f.apply(this.t)
    const out = this.view === 'outro', all = this.full, kin = all && (out || this.company === 1), pair = all && !out && this.company === 2; if (all) { this.juv.mesh.visible = kin; this.mate.mesh.visible = pair; this.juvs.begin(); this.mates.begin(); this.mates.end() }
    if (pair) { const w = this.t * .5, M = this.mate; Object.assign(M.pose, REST); M.pose.phase = h.phase * .97 + 1.4; M.pose.amp = h.flap * .55; M.pose.sweep = .15; M.pose.spread = .14; M.pose.flutter = .1; M.pose.headYaw = .4; tmp.copy(h.p).add(tmp2.set(1.5 + Math.sin(w) * .4, .30 + Math.sin(w * 1.3) * .25, -2.3 + Math.cos(w * .7) * .5)); orient(h.v, h.bank + Math.sin(w * 1.1) * .12, qT, .03); M.mesh.quaternion.copy(qT); M.mesh.position.copy(tmp); M.apply(this.t) }
    if (kin) for (let i = 0; i < 3; i++) {   // 幼鳥跟在旁邊，還不太穩
      const w = this.t * 1.1 + i * 2, a = h.t < 6 ? lerp(-14, 0, smooth(0, 6, h.t)) : 0; tmp.copy(h.p).add(tmp2.set([1.25, -1.35, .5][i] + Math.sin(w) * .22, [-.15, .2, .55][i] + Math.sin(w * 1.3) * .2, (out ? [-1.0, -1.5, -2.6] : [-2.0, -2.9, -3.8])[i] + a + Math.sin(w * .7) * .3)); const bk = h.bank + Math.sin(w * 1.7) * .28; orient(h.v, bk, qT, .06)
      if (i === 0) { const J = this.juv; J.mesh.scale.setScalar(J.sp.scale); Object.assign(J.pose, REST); J.pose.phase = h.phase * 1.12 + 1; J.pose.amp = .35 + .3 * Math.sin(w * .8); J.pose.dihedral = .10; J.pose.spread = .3; J.pose.sweep = .1; J.mesh.position.copy(tmp); J.mesh.quaternion.copy(qT); J.apply(this.t) } else this.juvs.add(tmp, qT, ((h.phase * 1.08 + i) / 6.283) % 1, .35 + .35 * Math.sin(w * .6))
    } if (all) this.juvs.end()
    // 鏡頭：由側前方慢慢繞行，主角留在畫面右側讓出標題
    const a = out ? -2.35 + Math.sin(h.t * .10) * .5 : -.95 + Math.sin(h.t * .085) * .62, R = out ? 4.6 : 1.45, el = out ? .16 : .13 + Math.sin(h.t * .11) * .16; cam.position.copy(h.p).add(tmp.set(Math.sin(a) * Math.cos(el) * R, Math.sin(el) * R, Math.cos(a) * Math.cos(el) * R)); const g = surfaceAt(cam.position.x, cam.position.z) + 1; if (cam.position.y < g) cam.position.y = g
    tmp2.copy(h.p).sub(cam.position).normalize(); r1.set(-tmp2.z, 0, tmp2.x).normalize(); cam.up.set(0, 1, 0); cam.lookAt(tmp.copy(h.p).addScaledVector(r1, out ? 0 : -.44).add(tmp2.set(0, out ? .2 : .06, 0))); cam.fov = out ? 46 : 44; cam.near = .2; cam.updateProjectionMatrix()
  }
  // ---------- 巢邊 ----------
  feed = -1; stage = 0; fed = false; company: 0 | 1 | 2 = 0
  /** look：0 蛋、1 絨毛雛鳥、2 換羽中、3 快離巢、4 空巢（只剩一對成鳥）；fed：這趟有帶食物回來 */
  setNest(look: number, fed: boolean, food: Kind = 'pigeon') { this.raise = 0; this.away = false; this.stage = look; this.fed = fed; this.feed = 0; this.food = food }
  /** 鏡頭往上抬多少：開場大字要留位置 */ raise = 0
  /** 獵隼背後是不是海：深色的海面前面翅膀要亮，淺色的岩壁前面要暗 */ private behind = 0; private snapB = true
  private food: Kind = 'pigeon'; private wasNest = false
  /** 停棲：身體直立、腳站在 foot，頭轉回水平 */
  private perch(b: Bird, foot: THREE.Vector3, yaw: number, o: { hy?: number; hp?: number; bow?: number; size?: number; wing?: number; wave?: number; up?: number } = {}) {
    const P = b.pose, bow = o.bow ?? 0, w = o.wing ?? 0, s = b.sp.scale * (o.size ?? 1), up = (o.up ?? .95) - bow * .62; Object.assign(P, REST); P.fold = 1 - w; P.amp = w * .55; P.phase = o.wave ?? 0; P.dihedral = .2 * w; P.legs = (1.72 - up) / 2.47; P.spread = .1 + w * .5; P.headYaw = o.hy ?? 0; P.headPitch = -up * .84 + (o.hp ?? 0) - bow * .75; P.flutter = .03 + w * .3; P.tailPitch = -.05
    const m = b.mesh; m.visible = true; m.scale.set(s * 1.12, s * 1.12, s); e1.set(-up, yaw, 0, 'YXZ'); m.quaternion.setFromEuler(e1); m.position.set(0, 0, 0); b.apply(this.t); b.footAt(tmp3); m.position.copy(foot).sub(tmp3).setY(foot.y - tmp3.y)
  }
  private nestCam(dt: number, s: Sim) {
    const cam = this.cam, n = this.nest.position, L = this.stage; this.feed += dt; const T = this.view === 'title', gk = T ? this.home!.k : .5, a = -2.32 + (T ? Math.sin(this.feed * .07) * .12 : Math.sin(this.feed * .12) * .10), R = T ? 2.12 : 1.62 + .30 * Math.exp(-this.feed * .5); cam.position.set(n.x + Math.sin(a) * R, n.y + (T ? this.home!.look ? .56 : .82 : .60), n.z + Math.cos(a) * R); const g = surfaceAt(cam.position.x, cam.position.z) + .25; if (cam.position.y < g && g < n.y + 1) cam.position.y = g; cam.up.set(0, 1, 0); { const o = T ? -.60 : 0; cam.lookAt(n.x + .02 + Math.cos(a) * o, n.y + .24 + this.raise + (T ? .06 : 0), n.z + .1 - Math.sin(a) * o) } cam.fov = 40; cam.near = .08; cam.updateProjectionMatrix()
    const A0 = -2.32, R1 = r1.set(Math.cos(A0), 0, -Math.sin(A0)), F = u1.set(Math.sin(A0), 0, Math.cos(A0)), t = this.feed, at = (x: number, y: number, z: number) => tmp.set(n.x + R1.x * x + F.x * z, n.y + y, n.z + R1.z * x + F.z * z)
    if (!this.brood) return
    // 成鳥站在巢緣；帶了食物就一口一口撕下來餵
    const bow = this.fed && L > 0 && L < 4 ? smooth(.8, 1.4, t % 1.9) * smooth(1.85, 1.45, t % 1.9) : L === 0 ? .25 + .2 * Math.sin(t * .5) : 0
    const pair = L === 0 || L === 4, adult = pair ? (T ? 1.25 : 1.14) : 1.02
    this.perch(this.falcon, at(.47, .15, -.10), A0 - 1.05 + bow * -.25, { hy: .75 + Math.sin(t * .7) * .35 * (1 - bow), hp: Math.sin(t * .43) * .1, bow, size: adult }); this.falcon.mesh.receiveShadow = true; if (this.away) this.falcon.mesh.visible = false
    // 抱卵期從鏡頭前也看得到守巢的伴侶。孩子離巢後兩隻成鳥留在同一個畫面。
    this.mate.mesh.visible = this.mate.mesh.castShadow = pair
    if (pair) this.perch(this.mate, at(-.32, .16, .09), A0 + .72, {
      hy: -.46 + Math.sin(t*.6+2)*.42, bow: .12 + .12*Math.sin(t*1.2), size: adult
    })
    this.eggs.visible = L === 0; this.eggs.position.y = .066
    this.chicks.forEach((c, i) => {
      const on = L === 1 && (s.mi !== 0 || i < 2); c.g.visible = on; if (!on) return; const w = t * 4.2 + i * 1.9, beg = s.mi === 0 && !this.fed ? .8 + .2 * Math.sin(w) : (!this.fed || t < 9) ? smooth(-.1, .35, Math.sin(w)) * smooth(-1, .2, Math.sin(t * .9 + i * 2.1)) : 0
      c.g.position.set(R1.x * [-.33, -.13, .09][i] + F.x * [.02, .13, .03][i], .072, R1.z * [-.33, -.13, .09][i] + F.z * [.02, .13, .03][i]); c.g.rotation.y = A0 + [.35, .12, .30][i] + Math.sin(t * .5 + i) * .06; c.g.scale.setScalar([1.04, 1.12, .98][i] * lerp(.84, 1.14, gk) * (this.fed ? 1 + .16 * smooth(.6, 2, t) : 1)); c.g.rotation.z = Math.sin(t * 1.1 + i * 2) * .03; c.pose(Math.sin(t * .8 + i * 2.2) * .55 * (1 - beg) + .35 * beg, Math.sin(t * .6 + i * 1.7) * .16, .10 * Math.sin(t * .9 + i) + beg * .15, beg, .3 * Math.sin(t * .7 + i) + beg * .7, Math.sin(t * 5 + i))
    })
    this.kidsN.forEach((b, i) => {
      const on = L === 2 || L === 3; b.mesh.visible = on; this.fluff[i].visible = L === 2; if (!on) return; const big = L === 3, ex = big && i === Math.floor(t / 5) % 3 ? smooth(.4, 1.1, t % 5) * smooth(3.6, 2.8, t % 5) : 0, beg = this.fed && t < 8 ? smooth(.2, .7, Math.sin(t * 3.1 + i * 2)) : 0   // 輪流張開翅膀練習拍動
      this.perch(b, at([-.42, -.15, .13][i], big ? .13 : .085, [-.02, .15, .02][i]), A0 + [.30, .05, -.1][i], { hy: Math.sin(t * .7 + i * 2.3) * .7, hp: .1 * Math.sin(t * .5 + i) + beg * .3, size: (big ? [.90, .95, .88][i] : [.74, .79, .72][i]) * lerp(.95, 1.05, gk), wing: ex * .85, wave: t * 17, up: .92 - ex * .25 })
    })
    void s
  }
  private twigState = -1
  private rimFrame = 0; private rimWant = 0; private rimDim = 0
  private gullsAt(c: THREE.Vector3, sea: SeaRun | null, marsh: boolean) {
    const g = this.gulls; g.begin()
    if (marsh && Math.abs(c.z - 420) < 130) {
      // 木樁後方兩側的水鳥貼著潮溝飛，避開降落標記。
      for (let i=0; i<5; i++) {
        const a = this.t*.32+i*.39, side = i<3 ? 1 : -1
        tmp.set(-420+side*(14+5*Math.cos(a)),1.7+.45*Math.sin(2*a),431+10*Math.sin(a))
        if (tmp2.copy(tmp).sub(c).dot(e2)<0) continue
        orient(tmp2.set(-side*.5*Math.sin(a),.04,Math.cos(a)),side*.24,qT)
        g.add(tmp,qT,(this.t*2.75+i*.34)%1,i%2,0,1.45)
      }
    }
    if (sea && !sea.cave) {
      orient(sea.point(sea.distance + 21, tmp2).sub(sea.gull).setY(0), .34 * Math.sin(this.t * 1.4), qT)
      g.add(sea.gull, qT, this.t * 2.8 % 1, .4, 0, 1.12)
    }
    if (current.storm < .5) {
      let a0 = -1, a1 = -1, d0 = 1500, d1 = 1500; for (let i = 0; i < thermals.length; i++) { const t = thermals[i], d = hyp(t.x - c.x, t.z - c.z); if (d < d0) { a1 = a0; d1 = d0; a0 = i; d0 = d } else if (d < d1) { a1 = i; d1 = d } }   // 最近的兩道熱氣流
      for (let n = 0; n < 2; n++) { const far = n ? d1 : d0, q = thermals[n ? a1 : a0]; if (!q) continue; const gy = Math.max(surfaceAt(q.x, q.z), 0), by = smooth(650, 300, far) /* 靠近時海鷗就在身邊一起盤旋 */, base = lerp(gy + 75, clamp(c.y - 6, gy + 34, gy + 260), by), gap = lerp(26, 9, by); for (let i = 0; i < 8; i++) { const w = this.t * (.26 + i * .012) + i * 2.4, R = q.r * (.42 + (i % 4) * .13), y = base + i * gap + Math.sin(this.t * .1 + i) * gap * .54, lean = (y - 120) * .1; tmp.set(q.x + lean + Math.cos(w) * R, y, q.z + lean * .16 + Math.sin(w) * R); if (tmp2.copy(tmp).sub(c).dot(e2) < -5) continue; tmp2.set(-Math.sin(w), .05, Math.cos(w)); orient(tmp2, .42, qT); const fl = Math.sin(this.t * .7 + i * 3) > .82; g.add(tmp, qT, (this.t * 2.6 + i * .37) % 1, fl ? 0 : 1) } }
      // 沿崖滑翔的幾隻
      if (!place)
      for (let i = 0; i < 8; i++) { const z = world.nest[2] + ((i * 311 + this.t * 11 * (i & 1 ? 1 : -1)) % 1600 + 1600) % 1600 - 800, x = this.coastC(z) - 26 - (i % 3) * 16, y = surfaceAt(x + 60, z) * .55 + 34 + (i % 4) * 11 + Math.sin(this.t * .5 + i) * 4; tmp.set(x, y, z); if (tmp2.copy(tmp).sub(c).dot(e2) < -5) continue; tmp2.set(Math.sin(this.t * .4 + i) * .2, 0, i & 1 ? 1 : -1); orient(tmp2, Math.sin(this.t * .5 + i) * .3, qT); g.add(tmp, qT, (this.t * 2.4 + i * .3) % 1, Math.sin(this.t * .5 + i * 2) > .5 ? 0 : 1) }
    } g.end()
  }
  private cc = new Map<number, number>()
  private coastC(z: number) { const a = Math.floor(z / 40), v = (i: number) => { let x = this.cc.get(i); if (x === undefined) { x = this.coast(i * 40); this.cc.set(i, x) } return x }; const x0 = v(a), x1 = v(a + 1), t = z / 40 - a; return lerp(x0, x1, t) }
  /** 用到的貼圖（算顯示記憶體用） */
  textures() { const S = new Set<THREE.Texture>(), add = (v: any) => { if (v?.isTexture) S.add(v) }; for (const u of Object.values(G)) add((u as any).value); this.scene.traverse(o => { for (const m of [(o as THREE.Mesh).material].flat() as any[]) if (m) { for (const k in m) add(m[k]); for (const k in m.uniforms ?? {}) add(m.uniforms[k].value) } }); add(this.scene.environment); return S }
  /** 投影到螢幕；off 代表在畫面外，已夾到邊緣 */
  project(p: THREE.Vector3, margin = 46, out: { x: number; y: number; off: boolean; ang: number } = { x: 0, y: 0, off: false, ang: 0 }, stickX = Math.max(VIEW.w * .22, VIEW.left + 112), stickY = Math.min(VIEW.h * .7, VIEW.h - VIEW.bottom - 112), radius = Math.min(64, .17 * VIEW.h), ui?: Overlay, bank = 0) {
    const w = VIEW.w, h = VIEW.h
    if (bank) {
      // 壓翼看左右，不追世界座標。窄框放不下完整留白時，縮到箭頭和數字的實際範圍。
      out.off = true; out.ang = bank * Math.PI / 2
      const edge = bank > 0 ? w - VIEW.right : VIEW.left
      for (let pad = margin; pad >= 40; pad -= 18) {
        for (let j = 0; j <= 8; j++) {
          const x = lerp(edge - bank * pad, w / 2 + bank * 22, j / 8)
          for (let k = 0; k < 7; k++) {
            const y = clamp(h * (.45 + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * .1), VIEW.top + pad, h - VIEW.bottom - pad)
            // 水平推桿的手指不會向上移，窄框可用底圈上方的空位。
            const reach = pad === 40 && y < stickY ? Math.min(radius, Math.max(46, VIEW.h * .17)) : radius
            if (!blocked(x, y, pad, stickX, stickY, reach, ui)) { out.x = x; out.y = y; return out }
          }
        }
      }
      out.x = edge - bank * 44; out.y = VIEW.top + 96
      return out
    }
    tmp.copy(p).project(this.cam); tmp2.copy(p).applyMatrix4(this.cam.matrixWorldInverse); const behind = tmp2.z > 0; let x = tmp.x, y = tmp.y; if (behind) { x = -x; y = -y }
    const l = VIEW.left + margin, r = w - VIEW.right - margin, t = VIEW.top + margin, b = h - VIEW.bottom - margin
    const sx = (x * .5 + .5) * w, sy = (.5 - y * .5) * h
    const off = behind || sx < l || sx > r || sy < t || sy > b || blocked(sx, sy, margin, stickX, stickY, radius, ui)
    let px = sx, py = sy
    if (off) {
      if (behind && hyp(x, y) < .2) y = -1
      const k = Math.max(Math.abs(x), Math.abs(y), .001)
      px = clamp((x / k + 1) * w / 2, l, r); py = clamp((1 - y / k) * h / 2, t, b)
      // 沿同一個方向向內找空位，箭頭仍指向原來的目標。
      const dx = (w / 2 - px) / 16, dy = (h / 2 - py) / 16
      for (let j = 0; j < 16 && blocked(px, py, margin, stickX, stickY, radius, ui); j++) { px += dx; py += dy }
      // 搖桿可能被拖到畫面中央，整條射線都被擋時，再從兩側找位置。
      if (blocked(px, py, margin, stickX, stickY, radius, ui)) {
        search: for (const row of [.5, .75, .25, 1, 0]) for (let i = 0; i <= 8; i++) {
          const ax = lerp(l, r, x > 0 ? 1 - i / 8 : i / 8), ay = lerp(t, b, row)
          if (!blocked(ax, ay, margin, stickX, stickY, radius, ui)) { px = ax; py = ay; break search }
        }
      }
    }
    out.x = px; out.y = py; out.off = off; out.ang = off && !behind ? Math.atan2(sx - px, py - sy) : Math.atan2(x * w, y * h); return out
  }
}
const REST = restPose()
const tmp = new V3(), tmp2 = new V3(), tmp3 = new V3(), r1 = new V3(), u1 = new V3(), qT = new THREE.Quaternion(), qF = new THREE.Quaternion(), q1 = new THREE.Quaternion(), e1 = new THREE.Euler(), e2 = new V3(), v2 = new THREE.Vector2(), tQ = new THREE.Quaternion(), ZERO = new V3(), NONE: Mote[] = [], T01 = (t: number) => smooth(.2, .6, t)
/** 落腳處的鏡頭：[從正面偏多少, 多遠, 多高, 主角往旁邊讓多少] */
const LEDGE_CAM: Record<Spot['k'], number[]> = { light: [.95, 2.3, .52, .35], post: [.8, 3.0, .35, .3], ledge: [1.0, 2.3, .42, .4], crown: [.9, 2.6, .5, .4] }
/** 首頁在哪裡飛：[x, y, z, 往哪裡, 往哪裡, 多長, 有沒有鷹群] */
const SHOW = [[40, 170, -2560, .12, 1, 1500, 1], [-760, 44, 40, .55, 1, 900, 0], [-900, 92, 1560, 1, .02, 1700, 0], [-40, 250, 1760, .02, 1, 560, 0], [-1040, 250, 3100, -.35, 1, 800, 1]]
export type { Mood }
