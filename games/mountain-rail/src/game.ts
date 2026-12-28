/** 遊戲規則：任務流程、事件、評分、存檔 */
import * as THREE from 'three'
import { Chase } from './chase.ts'
import { RescueScene } from './rescue.ts'
import { World, FLY, type CamMode } from './world.ts'
import { UI, ICON, TAP, onTap, onHold, onOut, inAim, type Hud, type Ghost } from './ui.ts'
import { titleHtml, partOf, homeOf, snowAt } from './title.ts'
import { Snow, deep } from './snow.ts'
import { FIGS } from './snowline.ts'
import { Sound } from './audio.ts'
import { Sim, RACK, type CarSpec } from './physics.ts'
import { RouteMap, whereAt, type Here } from './map.ts'
import { Side } from './side.ts'
import { MISSIONS, legsOf, type Mission, type Step, type Evt } from './missions.ts'
import { timetable, tableOf, dailyById, dayKey, dayNum, addDay, levelOf, CLOUD } from './daily.ts'
import { LOOK, type Look } from './season.ts'
import { A, DN, DS, DD, SPUR, SPUR_AT, SAND_FROM, STUB, STATIONS, STOPS, PATHS, Path, CLOUD_Y, altitude, type Station } from './route.ts'
import { LINES, CAP, VOICED } from './lines.ts'
import { load, store, closed, tripOf, behind, sandbox, sessionOnly, purchase, trouble, townLv, LV, type Save } from './save.ts'
import { Animal, Person, fit, has } from './creatures.ts'
import { early, rest } from './jobs.ts'
import { Coach, Steam, Plow } from './loco.ts'
import { textMat, loopOff, bendSign, type Signal } from './track.ts'
import { D_INST, Kit } from './kit.ts'
import { LogCar, MailCar, MarketCar, logMesh, bagMesh } from './cars.ts'
import { GOODS, good, Stall, type Good } from './stall.ts'
import { PAINT, HORN, GARAGE, unlocked, stamps, towns } from './garage.ts'
import { fx, std, G as GU } from './mats.ts'
import { car, type CarKind } from './train.ts'
import { MOODS } from './env.ts'
import { breathe, clamp, damp, lerp, nap, noise, rng, ss, hy, VH, VW } from './util.ts'
// 每段按由左至右的號誌放行，下一段換一組。
const CODES = [[1,0], [2,0,1], [0,2,1,2]] as const
const lessonKeys: Record<string, string> = Object.create(null)
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), KM = 3.6
type Ev = { e: Evt, s: number, p: Path, haz: boolean, done: boolean, bagDistance?: number, waitingFlag?: boolean, upd: (dt: number) => void, off?: () => void }
type Walker = { p: Person, t: number, go: () => void, end?: () => void, on: boolean }
type St = 'title' | 'drive' | 'result' | 'fail' | 'shop' | 'map' | 'pause' | 'day' | 'garage' | 'load' /* 黑幕後面：車已就位、時間不走，等顯示卡消化完 */
/** 失敗畫面：一句話，加上下次該用的東西 */
const FAIL: Record<string, [string, string[]]> = { hit: ['撞飛了', ['brake']], escaped: ['車廂溜走了', ['fast']], edge: ['越過停車線', ['brake']], derail: ['出軌了', ['brake']], rock: ['撞上落石', ['brake']], signal: ['闖了紅燈', ['brake', 'horn']], back: ['一路倒滑', ['brake', 'fast']], buffer: ['撞上擋車器', ['brake']], runaway: ['衝過側線', ['horn']], missed: ['過站不停', ['brake']], tree: ['撞上倒木', ['brake']], cargo: ['木頭滾光了', ['brake']], snow: ['被雪追上了', ['flake']] }
const PRICE = { loco: [180, 320, 520], coach: [150, 260, 420], boiler: [240, 420], brake: [220, 380], sand: [160, 280], view: [600], diesel: [900], rotor: [280, 520] } as Record<keyof Save['up'], number[]>
/** 修車廠：部位在車上哪裡（x、y、z、鏡頭距離）、每修一級差多少 */
const PART: Partial<Record<keyof Save['up'], [number, number, number, number]>> = { boiler: [-.45, 1.75, -1.1, 4.6], brake: [-.75, .55, -.3, 4.4], sand: [0, 2.36, -1.62, 4.2], rotor: [0, 1.6, -4.3, 5.6] }
const GAIN: Partial<Record<keyof Save['up'], [string, number]>> = { boiler: ['steam', .16], brake: ['brake', .16], sand: ['sand', .8], view: ['coin', .15], rotor: ['fan', .24] }, DIRT = [.72, .5, .26, .05]
/** 過了哪一關就一定會了；LATER＝在哪幾關先不教（一關只多教一樣） */
const AFTER: Record<string, string> = { cord: 'm1', gau: 'm1', mini: 'm1', cam: 'm1', coal: 'm2', sand: 'm3', water: 'm4' }, /** 每一關開頭教哪幾樣，照順序，玩家自己做到才換下一樣；其他的（鬆汽門、煞車、換向、手煞車……）用到才教 */ TEACH: Record<string, string[]> = { m1: ['regUp', 'cord', 'look', 'cam'], m2: ['coal', 'mini'], m3: ['sand'], m4: ['water'] }, MAIN = ['m1', 'm2', 'm3', 'm4'], LATER: Record<string, string[]> = { coal: ['m1'], sand: ['m1', 'm2'], water: ['m1', 'm2', 'm3'] }
/** 修車廠發亮的範圍：線段兩端與半徑（車身座標） */
const GLOW: Record<keyof Save['up'], [number, number, number, number, number, number, number]> = { loco: [0, 1.7, -2.4, 0, 1.7, 1, 2.6], coach: [0, 1.7, -2.6, 0, 1.7, 2.6, 2.7], view: [0, 1.7, -2.6, 0, 1.7, 2.6, 2.7], diesel: [0, 1.7, -2.4, 0, 1.7, 2.4, 2.6], boiler: [0, 1.75, -2.8, 0, 1.75, .8, .95], brake: [0, .42, -2.2, 0, .42, 1.8, 1], sand: [0, 2.3, -1.62, 0, 2.5, -1.62, .55], rotor: [-.5, 1.3, -4.4, .5, 1.3, -4.4, 1.9] }
const ITEMS: [keyof Save['up'], string][] = [['loco', '老樟號'], ['coach', '客車'], ['boiler', '鍋爐'], ['brake', '煞車'], ['sand', '砂箱'], ['view', '觀景車'], ['diesel', '山嵐號'], ['rotor', '雪犁號']]
const automatic = new WeakSet<Game>()
export class Game {
  st: St = 'title'; sim = new Sim(); save = load(); m: Mission = MISSIONS[0]; i = 0; clk = 0; sc = [100, 100, 0, 0, 0, 0]; earn = 0; ev: Ev[] = []; dwell = 0; private dw: { t: number, end: () => boolean, fin: () => void, quiet?: boolean } | null = null; private sw = 0; private walkers: Walker[] = []; private folk: { p: Person, path: Path, s: number, n: number }[] = []; private windows: { g: THREE.Group, p: Person }[] = []; private spawned = new Set<string>(); private T = 0; private legs: ReturnType<typeof legsOf> = []; private leg = 0; private prof!: { len: number }; private base: number[] = []
  get auto() { return automatic.has(this) }
  set auto(on: boolean) { if (on) { sandbox(); automatic.add(this) } else automatic.delete(this) }
  fast = false; private talkQ: string[] = []; private talkT = 0; private said = new Map<string, number>(); private failT = 0; private failWhy = ''; private still = 0; private joint = 0; private hudN = 0; private redo = false; private falls2 = 0; private crawl = 0; private bolt = 6; private ghostK = ''; private night = 0; private nightT = 0; private birds = 1; private bugs = 0; private bolts = 0; private wetT = 0; private sel: keyof Save['up'] = 'loco'; private flash = 0; private oppS = 0; private oppV = 0; private oppOn = false; private slick = false; private pushing = false; private coalT = 0; private backS = 0; private rows: [string, number][] = []; private resultT = -1; private starN = 0; private titleT = 0; log: string[] = []; onExit = () => { }
  private saw: { x: number, p: number, d: number, n: number, on: boolean, t: number, /** 這一刀有司爐幫忙 */ crew?: boolean, stroke: (v: number) => void } | null = null; private armT = 0; private bagWindow = false; private bags = [0, 0]; private clr: number[] = []; private falls: { m: THREE.Mesh, v: THREE.Vector3, w: number, t: number }[] = []; private pickCar = 0; private grew: [string, number, number] | null = null
  snow!: Snow; private snowRun: Generator | null = null; /** 首頁先鋪好的是哪一關的雪 */ private snowM: Mission | null = null; /** 首頁停在哪裡 */ private at0 = { p: A as Path, s: 128 }; /** 由遊戲控制車速（雪崩）；numb＝被雪球打到慢下來 */ private cruise = 0; private numb = 0; private snowDrag = 0; private cogN = 0; private aimT = 0
  side!: Side; private sig!: Signal; private rockM!: THREE.InstancedMesh; private crates: THREE.Mesh[] = []; private flag!: THREE.Mesh
  constructor(public w: World, public ui: UI, public au: Sound) {
    addEventListener('resize', () => { this.mw = 0 })
    this.snow = new Snow(w, { bonus: (n, notes) => this.bonus(n, notes), buzz: n => this.ui.buzz(n), au: this.au, hurt: (a, b) => { this.sc[0] -= a; this.sc[1] -= b; if (this.cruise) this.numb = 1.7 }, made: id => { if (!this.save.figs.includes(id)) { this.save.figs.push(id); store(this.save) } }, kept: id => this.save.figs.includes(id) }); u0(this)
    this.side = new Side(w); this.sig = w.tr.addSignal(A, 3010, -1); { const g = new THREE.IcosahedronGeometry(1, 3), p = g.attributes.position, uv = g.attributes.uv, q = V(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); const k = 1 + .3 * noise(q.x * 1.3 + 5, q.y * 1.3 + q.z * 1.7) + .1 * noise(q.x * 3.7, q.z * 3.7 + q.y * 3); p.setXYZ(i, q.x * k * 1.12, q.y * k * .84, q.z * k); uv.setXY(i, q.x * .5 + q.y * .3, q.z * .5 - q.y * .3) } g.computeVertexNormals(); this.rockM = new THREE.InstancedMesh(g, std({ map: 'rock', rough: 1, n: 1.4, color: 0xb0a698 }), 10); this.rockM.castShadow = this.rockM.receiveShadow = true; this.rockM.customDepthMaterial = D_INST; this.rockM.frustumCulled = false; this.rockM.visible = false; w.sc.add(this.rockM) }
    const cm = [std({ map: 'wood', rough: .8, color: 0xc9a878 }), textMat('急件', { bg: '#e9dfc6', fg: '#a01d10', w: 256, h: 192, font: '800 96px "Noto Sans TC","Microsoft JhengHei",sans-serif' })]; for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(.44, .32, .32), [cm[0], cm[0], cm[0], cm[0], cm[1], cm[1]]); c.castShadow = true; this.crates.push(c) }
    this.flag = new THREE.Mesh(new THREE.PlaneGeometry(.55, .4, 6, 3).translate(.3, .1, 0), fx(new THREE.MeshStandardMaterial({ color: 0x0e8a45, side: THREE.DoubleSide, roughness: .9 }), 'flag')); const u = this.ui; u.onAny = () => { this.skip(); if (this.au.ctx?.state !== 'running' || this.au.deaf) this.au.start() }; this.bindActions(); u.onPause = () => this.pause(); u.stopped = () => Math.abs(this.sim.v) < .3; u.onCam = () => this.camera(); u.onRev = () => this.reverser(); u.onCoal = () => this.coal(); u.onNotch = () => this.au.ratchet(); u.onDrag = (x, y) => { if (this.saw?.on) this.sawMove(x); else if (this.st === 'drive') w.drag(x, y); else if (this.st === 'title' || this.st === 'shop' || this.st === 'garage') this.orbit -= x / VW * 3 };
    this.sim.onClank = (v, i) => { if (this.st !== 'drive') return; this.au.clank(v * (i ? .6 : 1)); if (v > .3) { this.w.shake = Math.max(this.w.shake, v * 1.4); this.sc[0] -= (this.launch > 0 || this.roll < 15 ? .2 : 1) * Math.min(3, Math.max(0, v - .45) * 5); if (this.m.job === 'log') this.spill(Math.max(0, v - .5) * 7) } }; w.onChuff = (p, k) => { if (p > .02) this.au.chuff(p, k, Math.abs(this.sim.v), w.inTunnel); if (this.w.mode < 2 && p > .3) this.w.shake = Math.max(this.w.shake, p * .25); if (this.launch > 0 && p > .02) { this.w.shake = Math.max(this.w.shake, .34); this.ui.buzz(14); if (!this.fast) this.au.chuff(Math.max(.55, p), k + 1, 0, w.inTunnel) } }
    const s = this.save.set; this.au.vol = { music: s.music, sfx: s.sfx, voice: s.voice }; w.mode = s.cam as CamMode; addEventListener('pointerdown', this.tapToot, true); w.onAuto = n => { s.qa = { s: n, k: dayKey(), h: w.half ? 1 : 0 }; store(this.save) }; this.style(); this.town(); this.stage()
  }
  private bindActions() {
    trouble.on = () => this.ui.warnSave()
    trouble.clear = () => this.ui.saved()
    this.ui.free = () => this.st === 'drive' && !this.ui.frozen && !this.saw?.on && !this.failWhy && !this.routing
    this.ui.onCouple = down => {
      this.latch = down && !!this.chase?.touching && this.st === 'drive' && !this.ui.frozen
      if (!down && this.chase) this.chase.hold = 0
    }
    this.ui.onSignal = n => this.signalTap(n)
    this.ui.onDid = k => this.learn(k)
    this.ui.onAct = () => this.act()
    this.ui.onMap = () => this.route()
  }
  private act() { if (this.dw) { if (this.dw.t > 1 && !this.dw.quiet) this.dw.t = 99 } else if (this.m.job === 'mail' && this.armT <= 0) { this.armT = 1.15; this.au.ratchet(); this.au.clank(.25); this.ui.buzz(20) } }
  orbit = 0
  /** 塗裝與汽笛 */
  style() { const c = PAINT[this.save.paint] ?? PAINT.green; GU.uLiv.value.setRGB(c[0], c[1], c[2]); this.au.horn(HORN[this.save.horn] ?? HORN.three) }
  /** 開場先把會用到的車、動物、人物、道具畫過一次，途中才不會卡。載入期間連對向車與看不到的車廂都要備好 */
  warm() { return this.warmP ??= (this.brokeP.catch(() => 0), this.warmUp().catch(e => { console.warn('沒準備好', e); this.broke(e); throw e })) } private warmP?: Promise<void>; hot = false; busy = false; /** 道路與車廂都在載入時備好 */ private ok = [false, false]; private okF: (() => void)[] = []; private okP = [0, 1].map(i => new Promise<void>(r => { this.okF[i] = () => { this.ok[i] = true; r() } })); /** 沒載好：背景準備失敗，或等太久 */ onBroken = () => { }; private broke!: (e: unknown) => void; private brokeP = new Promise<never>((_, no) => { this.broke = no }); private ready(m: Mission) { return Promise.race([this.okP[this.first(m) ? 0 : 1], this.brokeP, new Promise<never>((_, no) => setTimeout(no, 45000, new Error('等太久')))]) } /** 還沒進三維就按了出發：已經等過了，不再擺出發的樣子 */ quick = false; /** 有人按了出發在等：遠處的東西趕快補完 */ private rush = false
  /** 從首頁那一站直接開出去 */ private first(m: Mission) { return m.id === 'm1' || (m.p === this.at0.p && Math.abs(m.s - this.at0.s) < 5 && !m.ev.some(e => e.k === 'animal' && e.kind === 'deer')) }
  /** 首頁先鋪完雪和遠處的橋、車站，再編譯與離屏繪製。 */
  async prepareScene() {
    while (this.snowRun) { if (this.snowRun.next().done) this.snowRun = null; else await breathe() }
    await this.w.later(breathe)
  }
  async prepareRoad() {
    await this.warm()
    await this.w.upload()
    await this.w.warm([])
    await this.w.settle()
    this.hot = true
  }
  private firstHerd: Animal[] = []
  private async warmUp() {
    const h = () => 0, all: CarKind[] = ['steam', 'tender', 'coach', 'coach2', 'view', 'med', 'wood', 'diesel', 'mail', 'work', 'log1', 'log2', 'log3', 'plow', 'market'], a = this.kinds(MISSIONS[0].kinds).concat('coach2', 'diesel', 'wood'), T = this.ui
    const soon = () => this.w.pace()
    const go = async (F: (() => THREE.Object3D)[], p0: number, p1: number, g: () => Promise<unknown>) => { const L: THREE.Object3D[] = []; for (const f of F) { await g(); L.push(f()) } this.busy = true; await this.w.compile([...L, ...this.w.cold()], g); await this.w.warm(L, p => T.prog(p0 + p * (p1 - p0)), g, false, true); this.busy = false; for (const o of L) if (o.userData.tmp) o.traverse(q => (q as THREE.SkinnedMesh).isSkinnedMesh && (q as THREE.SkinnedMesh).skeleton.dispose()) }
    const tmp = <T extends THREE.Object3D>(o: T) => { o.userData.tmp = 1; return o }
    fit('goat', await early.goat); this.rm.set(await early.map as Uint8ClampedArray<ArrayBuffer>); await breathe(); this.rm.prepareRails(); await breathe()
    const fm = early.farm.then(([b, e]) => { fit('buffalo', b); fit('egret', e) }).catch(() => 0) /* 沒有牛也能開 */; await fm; this.side.path(); await soon(); this.side.rider(); await soon(); this.w.lit()
    const deer = early.deer.then(q => fit('deer', q)); await deer; rest(); const F = has('buffalo') ? this.side.sample() : []
    /* 首群水牛的骨架和骨骼貼圖直接留給第一關使用。 */
    const opening = this.opening()
    const herd = MISSIONS[0].ev.find(e => e.k === 'cow')!
    const cattle = Array.from({ length: opening === MISSIONS[0] ? herd.n : 0 }, () => () => {
      const a = new Animal(has('buffalo') ? 'buffalo' : 'goat', this.w.ground(herd.p, herd.s))
      this.firstHerd.push(a)
      return a.g
    })
    /* 第一關限速牌也會產生畫布貼圖。 */ await go([...cattle, ...F.map(o => () => tmp(o)), () => tmp(new Animal('goat', h).g), ...[0, 1, 2, 3, 4, 5].map(i => () => tmp(new Person(i).g)), () => this.firstSign = this.signFor(MISSIONS[0].ev.find(e => e.k === 'bend')!), ...GOODS.map(k => () => this.ware(k)), () => this.flag, () => this.crates[0], () => tmp(new Animal('deer', h).g), () => bagMesh(), () => logMesh(.3, 2), () => this.w.veg.fallen(.7), ...this.snow.sample().map(o => () => o), () => this.snow.g], .8, .9, soon)
    if (has('buffalo') && opening.p === A && opening.s === 128 && !this.save.ck?.i &&
        !(LOOK[this.lookOf(opening)!]?.dark ?? opening.mood === 'night') && !opening.rain) { await soon(); const start = this.side.prepareStart(); await this.w.warm(start, undefined, soon, false, true) }
    this.okF[0]()
    await go([...a, ...all.filter(k => !a.includes(k))].map(k => () => car(k).g), .9, 1, soon); this.okF[1]()
  }
  /** 測試用：指定月份 */ month = 0
  private town() { if (this.w.town.set(STATIONS.map(q => townLv(this.save.town[q.id] ?? 0)), this.month || undefined)) this.w.relight() }
  /** 今天的時刻表；第一次打開時記住司機等級，當天不再變 */
  today() { const k = dayKey(), S = this.save; if (S.today.k !== k) { S.today = { k, lv: levelOf(S.stars) }; store(S) } return { k, T: tableOf(S, k), got: S.days[k] ?? [] } }
  /** 開到一半的那一趟；給了 m 就只在是同一趟時才算 */
  opening() { return this.half() ?? this.next() }
  private half(m?: Mission) { const c = this.save.ck, q = c && this.find(c.m, c.tp); return q && (!m || (q.id === m.id && q.intro === m.intro)) ? q : null }
  /** 從卡片進去：開到一半的那一趟接著開，不會把進度丟掉 */
  private open(m: Mission) { if (this.half(m)) this.start(m, this.save.ck!.i, true); else this.start(m) }
  private find(id: string, tp?: string) { return MISSIONS.find(q => q.id === id) ?? dailyById(id, tp) }
  /* ───── 共用 ───── */
  get step(): Step { return this.m.steps[Math.min(this.i, this.m.steps.length - 1)] }
  get front() { const s = this.sim; return s.facing > 0 ? s.s + s.cars[0].len / 2 : s.tail } get rear() { const s = this.sim; return s.facing > 0 ? s.tail : s.s - s.cars[0].len / 2 }
  get kmh() { return Math.abs(this.sim.v) * KM }
  /** 對向列車要用的車：每種車只有一輛，自己這列正在用的就換別種，不然車廂會被搬到對面去 */ private others(K: CarKind[]) { const mine = this.w.train.cars; const used = new Set(mine), out: CarKind[] = []; for (const k of K) { const q = [k, 'wood', 'coach', 'med', 'coach2', 'view'].find(x => !used.has(car(x as CarKind))) as CarKind | undefined; if (q) { used.add(car(q)); out.push(q) } } return out }
  private kinds(k: CarKind[]): CarKind[] { if (k[0] === 'diesel') return k; let o = [...k]; if (o[0] === 'plow') { if (this.save.up.view) o = o.map(q => q === 'coach2' ? 'view' : q); return o } const s = this.save; if (s.up.view && o.length > 2) { const i = o.lastIndexOf('coach2'); if (i >= 0) o[i] = 'view'; else if (o.includes('coach') && !o.includes('med')) o.push('view') } if (s.up.diesel && s.useDiesel) o = ['diesel', ...o.filter(q => q !== 'steam' && q !== 'tender')]; return o }
  /** 修車的地方：人在哪條線就在哪條線的月台，不用等另一頭的地面補齊 */ private yard(k: CarKind[], raw = false) { const q = this.at0; this.rig(k, q.p, q.s, 1, raw) }
  private rig(kinds: CarKind[], p: Path, s: number, f: 1 | -1, raw = false) { const w = this.w; this.shopRig = ''; w.tr.open(p === DS || p === DD); w.train.setup(raw ? kinds : this.kinds(kinds)); for (const c of w.train.cars) { if (c instanceof LogCar) c.set(5); if (c instanceof MailCar) { c.arm.rotation.y = 1.5; c.out = 0; c.bag.visible = false } } const c: CarSpec[] = w.train.cars.map(q => ({ len: q.len, mass: q.mass, name: q.name })); this.sim.setup(c, p, s, f); this.sim.rev = f; this.sim.tune = { boiler: this.save.up.boiler, brake: this.save.up.brake, sand: this.save.up.sand, diesel: w.train.loco.name.includes('山嵐') || !w.train.steam }; this.paint(); this.place(0) }
  /** 首頁擺哪一列車：還沒過第一關就擺第一關那列，出發時才接得上 */ private home(): CarKind[] { return this.save.stars.m1 ? ['steam', 'tender', 'coach', 'coach2'] : MISSIONS[0].kinds }
  /** 換景色：雪、櫻花、紅葉 */ private season(l?: Look, dark = !!l && LOOK[l].dark) { const q = l ? LOOK[l] : null; this.w.env.season(q?.fall ?? 0, q?.se ?? [0, 0, 0], dark); this.w.veg.season(q?.se ?? [0, 0, 0]); this.look1 = l } private look1: Look | undefined
  /** 測試用：指定首頁的景色 */ view: Look | null | undefined = undefined
  private homeLk(): Look | undefined { return this.view !== undefined ? this.view ?? undefined : snowAt(this.save) ? partOf(this.save, this.hour ?? undefined) === 'night' ? 'snownight' : 'snow' : homeOf(this.save) }
  /** 這一趟的景色；第一關跟著今天的首頁走 */ private lookOf(m: Mission): Look | undefined { return m.look ?? (m.id === 'm1' ? snowAt(this.save) && this.view === undefined ? homeOf(this.save) : this.homeLk() : undefined) }
  paint() { const D = DIRT, u = this.look2(); for (const c of this.w.train.cars) c.dirt = c instanceof MarketCar ? .05 : c instanceof Plow ? [.24, .14, .05][u.rotor] : c === this.w.train.loco || c.name.includes('煤') ? D[u.loco] : D[u.coach]; this.trim(u) }
  /** 看得到的零件裝上去 */ private trim(u = this.save.up) { for (const c of this.w.train.cars) c.fit(c instanceof Coach ? [u.coach] : c instanceof Steam ? [u.loco, u.boiler, u.brake, u.sand] : c instanceof Plow ? [u.rotor] : []) }
  /** 修車廠裡：正在看的那一項先裝上下一級給人看 */ private look2(): Save['up'] { const u = { ...this.save.up }; if (this.st === 'shop' && PRICE[this.sel].length > 1) u[this.sel] = Math.min(PRICE[this.sel].length, u[this.sel] + 1); return u }
  private carS: number[] = []
  private otherS: number[] = []
  private readonly flatRoll: number[] = []
  private readonly siding = loopOff(STATIONS[0])
  private cheer = () => { this.bonus(5); this.ui.buzz(15) }
  private opposed(at: number) {
    const off = this.w.opp.off, s = this.otherS
    s.length = off.length
    for (let i = 0; i < off.length; i++) s[i] = at + off[i]
    return s
  }
  private place(dt: number) { const s = this.sim, t = this.w.train; t.drv = s.drv; t.dist = s.dist * 1; t.place(s.path, s.S(this.carS), s.facing, s.roll, clamp(Math.abs(s.v) / 12), this.T); void dt }
  talk(id: string, gap = 25, force = false) { const l = this.said.get(id) ?? -1e9; if (this.T - l < gap) return; this.said.set(id, this.T); if (force) this.talkQ = []; if (this.talkT > 0 && !force) { if (this.talkQ.length < 2) this.talkQ.push(id); return } this.log.push(id); const q = LINES[id]; if (!q) return; /* 新的班次沒有開場台詞 */ const t = q[1], c = (id === 'leaf' || id === 'slip') && this.later('sand') ? '' /* 還沒教撒砂：司爐代勞，不叫他找沒有的按鈕 */ : CAP[id], v = VOICED.has(id); if (!c && !v) return; this.talkT = v ? 1.4 + t.length * .17 : 2.2; if (c && !this.fast) this.ui.say(c, this.talkT); if (v) this.au.say(id) }
  /** 路上賺到的馬上進口袋，中途回家也不會不見 */ private paid = 0
  private pending?: (() => void)[]
  private gain(n: number, credited?: (amount: number) => void) {
    this.earn += n
    const trip = this.layN, total = this.earn
    // 同一續玩點共用累計入帳金額。重跑同一段只補差額，鎖失敗也能在下一次或結算補齊。
    let amount = 0
    const pay = () => {
      const result = store(this.save, s => {
        if (this.ui.frozen || this.st === 'pause' || (this.st === 'result' && this.resultT >= 0)) return false
        const id = this.checkpoint && tripOf(this.checkpoint)
        if (this.layN !== trip || (id && closed(s, id))) return false
        const paid = Math.max(this.paid, id ? s.advances?.[id] ?? 0 : 0)
        amount = Math.max(0, total - paid)
        s.cash += amount
        if (id) {
          (s.advances ??= {})[id] = Math.max(paid,total)
          if (s.ck && tripOf(s.ck) === id) s.ck.paid = Math.max(s.ck.paid ?? 0,total)
        }
        return true
      }, () => {
        this.paid = Math.max(this.paid, total)
        if (amount > 0) credited?.(amount)
      })
      const retry = (ok: boolean) => {
        if (!ok && (this.ui.frozen || this.st === 'pause') && this.layN === trip) (this.pending ??= []).push(pay)
        return ok
      }
      return typeof result === 'boolean' ? retry(result) : result.then(retry)
    }
    return pay()
  }
  private bonus(n: number, notes = 2) { return this.gain(n, amount => { this.ui.pop(`${ICON.coin}+${amount}`); this.au.coin(notes) }) }
  camera(m?: CamMode) { const w = this.w; w.mode = (m ?? (w.mode + 1) % 3) as CamMode; w.oy = w.op = 0; w.cut(); this.save.set.cam = w.mode; store(this.save); this.au.click() }
  coal() { if (this.st !== 'drive' || this.sim.tune.diesel || this.coalT > 0) return; this.coalT = .55; this.sim.coal(); this.au.shovel(); this.ui.buzz(20) }
  reverser() { const s = this.sim; if (Math.abs(s.v) > .5) { this.ui.buzz([20, 40, 20]); return } this.au.ratchet(); this.au.clank(.3); this.ui.buzz(30); const st = this.step; if (st.k === 'switch' && this.sw === 1) { s.flipPath(st.to); s.rev = s.facing; this.sw = 0; this.advance(); return } s.rev = (-s.rev) as 1 | -1 }
  private settling = false
  back() { if (this.settling || this.leave || this.ui.frozen) return; if (document.getElementById('set')) this.shut(); else if (this.st === 'drive') this.pause(); else if (this.st === 'pause') this.resume(); else if (this.st === 'title') this.onExit(); else this.title() }
  /* ───── 畫面 ───── */
  title() { if (this.st === 'pause') this.au.resume(); /* 換場換到一半回首頁：那一趟不要了，之後出什麼事都不管 */ if (this.going || this.leave) { this.trip++; this.waitN++; this.mid = this.going = this.rush = false; this.leave = null; this.ui.fade(false) } this.stage(); this.menu() }
  /** 首頁的佈景 */
  stage() {
    this.clear(); this.st = 'title'; const w = this.w, u = this.ui; w.env.rainT = 0; w.env.extraFogT = 0; w.env.seaOn = false; const tm = partOf(this.save, this.hour ?? undefined); this.nightT = this.night = tm === 'night' ? 1 : tm === 'dusk' ? .35 : 0; this.birds = tm === 'morning' ? 1 : 0; this.bugs = tm === 'morning' ? .3 : 1; const lk = this.homeLk(); this.season(lk, tm === 'night'); const sn = snowAt(this.save); if (lk === 'snow' || sn) this.birds = this.bugs = 0; w.heavy = 0; this.at0 = sn ? { p: sn.p, s: sn.s } : { p: A, s: 128 }; this.rig(sn ? sn.kinds : this.home(), this.at0.p, this.at0.s, 1); if (sn) { this.snowRun = this.snow.lay(sn.ev, sn.p, sn.s, this.save.up.rotor); this.snowM = sn } this.riders(); { /* 夜裡的首頁：月亮放在車的後上方，正好從鏡頭看得到，車頂勾出一圈光 */ const v = V(.745, 0, .667).transformDirection(w.train.loco.m); if (tm === 'night') { w.aim = -8; w.lampK = .4 } w.env.set(tm === 'night' ? { ...MOODS.night, zen: 0x142a52, az: Math.atan2(v.x, -v.z) * 180 / Math.PI + 13, el: 15, sunI: 1.5, envI: 2.6, hor: 0x54749c, fog: 0x2a4062, fogSun: 0x5f7fae, clouds: .5, cloudCol: 0x6f88ac, exp: 1.75, ...(lk === 'snow' ? { hor: 0x5f80ac, fog: 0x3c5478, envI: 1.7, exp: 1.4 } : {}) } : sn ? 'snowsun' : lk ? LOOK[lk].mood : tm, true) } w.cut(); this.orbit = 0; this.titleT = 0; this.debut = !!sn && !this.save.seen.includes('snow'); if (this.debut) { this.save.seen.push('snow'); store(this.save); u.big('雪山線'); this.toot = 1.6 } u.show(false); u.hush(); this.crowd(STOPS.find(q => PATHS[q.path] === this.at0.p && Math.abs(q.stop - this.at0.s) < 9) ?? STATIONS[0], 'idle'); this.au.play('home')
  }
  /** 首頁的按鈕；want＝載入時就先按好的 */
  menu(want = '') {
    if (this.save.stars.m1 && !want) this.today(); const F: Record<string, () => void> = { go: () => this.open(this.opening()), map: () => this.map(), day: () => this.day(), shop: () => this.shop(), set: () => this.settings(() => this.title()) }; if (F[want]) { this.pressed = this.ui.el.scr.querySelector(`[data-a=${want}]`); F[want](); return } const h = titleHtml(this.save); /* 開機時先畫的那一頁還在、內容也一樣：留著不重畫，正按著的那一下才不會不見 */ if (this.ui.page === h && this.ui.el.scr.querySelector('#title')) return; this.bind(this.ui.screen(h, 'title'), F)
  }
  next() { return MISSIONS.find(q => !this.save.stars[q.id]) ?? MISSIONS[MISSIONS.length - 1] }
  private bind(r: HTMLElement, f: Record<string, (e: HTMLElement) => void>) { for (const b of r.querySelectorAll<HTMLElement>('[data-a]')) (b.dataset.h ? onHold : onTap)(b, () => { this.pressed = b; if (this.st !== 'pause') this.au.start(); /* 停著看地圖時按放大鏡，聲音不要自己回來 */ this.au.click(); f[b.dataset.a!]?.(b) }) } private pressed: HTMLElement | null = null
  /** 開到一半的那張卡：點下去接著開（亮著播放圖示）；要從頭來就按住角落的重來 */
  private again(m: Mission, i: number, h: string, c = '') { return this.half(m) ? `<div class="mw ${c}">${h}<i class="on">${ICON.play}</i><button class="ib hd" data-h="1" data-a="re" data-i="${i}" aria-label="從頭來">${ICON.retry}</button></div>` : h }
  map() {
    const opening = this.opening(), current = MISSIONS.includes(opening) ? opening : this.next()
    this.st = 'map'; const r = this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${ICON.back}</button></div><div class="cards">${MISSIONS.map((m, i) => { const n = this.save.stars[m.id] ?? 0, lock = i > 0 && !this.save.stars[MISSIONS[i - 1].id]; return this.again(m, i, `<button class="mc ${lock ? 'lock' : ''}" data-a="${lock ? 'no' : 'm'}" data-i="${i}"><i class="ph" style="background-image:url(cards/${m.chase ? m.chase === 'night' ? 'l-stars' : 'm1' : m.id === 's5' ? 'l-snownight' : m.id === 's6' ? 's1' : m.id}.webp)"></i>${!n && !lock ? TAP(.8) : ''}${m === current ? '<span class="here">目前位置</span>' : ''}<b>${m.name}</b><div class="sr">${lock ? ICON.lock : [1, 2, 3].map(q => n >= q ? ICON.star : ICON.star0).join('')}</div></button>`) }).join('')}</div>`, 'map')
    this.bind(r, { back: () => this.title(), m: e => this.open(MISSIONS[+e.dataset.i!]), re: e => this.start(MISSIONS[+e.dataset.i!]), no: () => this.ui.buzz(30) }); /* 直接捲到下一個要跑的 */ const C = r.querySelector<HTMLElement>('.cards'), k = MISSIONS.indexOf(current), c = C?.children[k] as HTMLElement | undefined; if (C && c) C.scrollLeft = c.offsetLeft + c.offsetWidth / 2 - C.clientWidth / 2
  }
  /** 第一次整修免費，讓人馬上看到差別 */
  private locked(k = this.sel) { return (k === 'diesel' || k === 'rotor') && !this.save.stars.m4 }
  private gift(k = this.sel) { return !this.locked(k) && !Object.values(this.save.up).some(q => q) && PRICE[k].length > 1 }
  /** 還差幾趟買得起 */
  private trips(p: number) { return Math.max(1, Math.ceil((p - this.save.cash) / Math.max(120, this.save.pay || 220))) }
  shop() {
    this.st = 'shop'; if (this.night > .9 && this.w.env.cur.el < 20) { /* 夜裡修車：月亮移到鏡頭這一側，看得清漆面 */ const v = V(-.98, 0, -.2).transformDirection(this.w.train.loco.m); this.w.env.set({ ...MOODS.night, az: Math.atan2(v.x, -v.z) * 180 / Math.PI, el: 42, sunI: 4.6, envI: 3, hor: 0x33496a }, true) } { const k = this.sel, q = k === 'view' ? 'steam,tender,view' : k === 'diesel' ? 'diesel,coach' : k === 'rotor' ? 'plow,coach' : 'steam,tender,coach,coach2'; if (q !== this.shopRig) { this.yard(q.split(',') as CarKind[], true); this.shopRig = q } else this.paint() }
    const u = this.save.up, price = (k: keyof Save['up']) => PRICE[k][u[k]]; const lock = (k: keyof Save['up']) => this.locked(k)
    const part = this.sel, level = u[part], cost = this.gift(part) ? 0 : price(part)
    const r = this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${ICON.back}</button><button class="ib " data-a="gar" aria-label="車庫">${ICON.car}</button></div><div id="cash">${ICON.coin}${this.save.cash}</div><div id="mark"></div>${this.shopBtn()}<div class="list">${ITEMS.map(([k, n]) => { const p = price(k), own = p === undefined; return `<button class="it ${k === this.sel ? 'sel' : ''} ${own ? 'own' : this.gift(k) ? 'free' : p > this.save.cash ? 'no' : 'can'}" data-a="sel" data-k="${k}"><i class="ph" style="background-image:url(cards/${k}.webp)"></i><b>${n}</b><p class="pip">${PRICE[k].map((_, x) => `<s class="${u[k] > x ? 'on' : ''}"></s>`).join('')}</p><span>${lock(k) ? ICON.lock : own ? ICON.ok : ICON.coin + (this.gift(k) ? 0 : p)}</span>${own || lock(k) || this.gift(k) || p <= this.save.cash ? '' : `<em><u style="width:${Math.max(4, 100 * this.save.cash / p)}%"></u></em>`}</button>` }).join('')}</div>`, 'shop')
    this.mark = r.querySelector<HTMLElement>('#mark'); const sel = r.querySelector<HTMLElement>('.sel'); sel?.scrollIntoView({ inline: 'center', block: 'nearest' }); this.bind(r, { back: () => this.title(), gar: () => { this.look(); this.garage() }, sel: e => { this.sel = e.dataset.k as keyof Save['up']; this.glowT = 0; if (PRICE[this.sel][u[this.sel]] !== undefined) { this.au.clank(.35); this.pump2 = .4; this.ui.buzz(15) } this.shop() }, earn: () => { const c = this.half(); if (c) { this.open(c); return } const n = MISSIONS.find(q => !this.save.stars[q.id]); const { T, got } = this.today(), d = T.find((_, i) => !got[i]); if (n ?? d) this.start((n ?? d)!); else { this.title(); this.day() } }, use: () => { this.save.useDiesel = !this.save.useDiesel; store(this.save); this.shop() }, buy: button => purchase(this.save, candidate => {
      if (this.st !== 'shop' || this.sel !== part || !button.isConnected || this.ui.frozen) return false
      if (u[part] !== level || cost === undefined || cost !== (this.gift(part) ? 0 : price(part)) || cost > this.save.cash || lock(part)) {
        this.ui.buzz(40); this.shop(); return false
      }
      candidate.cash -= cost; candidate.up[part]++; if (part === 'diesel') candidate.useDiesel = true
      return true
    }, () => {
      this.au.clank(.4); this.au.coin(4); this.flash = 1; this.shop()
    }) })
  }
  /** 今日班次：車站時刻牌 */
  day() {
    this.st = 'day'; const { k, T, got } = this.today(), S = this.save, [, mo, da] = k.split('-').map(Number), done = T.every((_, i) => got[i]), pic = (m: Mission) => `<i class="ph" style="background-image:url(cards/l-${m.chase ? 'maple' : m.steps.some(q => q.k === 'stop' && q.load === 'stall') ? m.p === DS ? 'fair' : 'market' : m.kinds[0] === 'plow' ? 'plow' : m.look}.webp)"></i>`, nx = timetable(addDay(k, 1), levelOf(S.stars))
    const row = (m: Mission, i: number) => this.again(m, i, `<button class="tr ${got[i] ? 'ok' : ''}" data-a="run" data-i="${i}">${i === T.findIndex((_, j) => !got[j]) ? TAP(1.5) : ''}<time>${m.time}</time><b>${m.name}</b>${pic(m)}<span class="sr">${got[i] ? [1, 2, 3].map(q => got[i] >= q ? ICON.star : ICON.star0).join('') : ''}</span></button>`, 'r')
    const cal = Array.from({ length: 14 }, (_, i) => { const d = addDay(k, i - 13), g = S.days[d] ?? [], n = g.filter(q => q > 0).length; return `<u class="${n ? 'n' + n : ''} ${d === k ? 'now' : ''}">${+d.slice(8)}</u>` }).join('')
    /* 只列今天三班會到的站，其他的在收車和地圖上看 */ const go = new Set(T.map(m => m.to)), tw = STATIONS.filter(q => go.has(q.id)).map(q => { const n = S.town[q.id] ?? 0, l = townLv(n); return `<div><b>${q.name}</b><span>${[1, 2, 3, 4, 5].map(x => `<s class="${l >= x ? 'on' : ''}"></s>`).join('')}</span></div>` }).join('')
    const r = this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${ICON.back}</button><button class="ib " data-a="gar" aria-label="車庫">${ICON.car}</button></div><div class="board"><h2>${mo} 月 ${da} 日</h2><div class="trs">${T.map(row).join('')}</div>${done ? `<p class="nx">明天${pic(nx[1])}${nx[1].name}</p>` : ''}</div><div class="side"><div class="cal"><div>${cal}</div></div><div class="tw">${tw}</div></div>`, 'day')
    this.bind(r, { back: () => this.title(), gar: () => { this.look(); this.garage() }, run: e => this.open(T[+e.dataset.i!]), re: e => this.start(T[+e.dataset.i!]) })
  }
  /** 車庫展示：先把選到的塗裝或車輛擺出來 */
  private look() { this.st = 'garage'; const S = this.save, q = GARAGE[this.pickCar], o = q.ok(S), c = PAINT[o && q.kind === 'paint' ? q.id : S.paint] ?? PAINT.green; GU.uLiv.value.setRGB(c[0], c[1], c[2]); this.yard(q.show && o ? (q.show === 'diesel' ? ['diesel', 'coach'] : q.show === 'plow' ? ['plow', 'coach'] : ['steam', 'tender', q.show as CarKind]) : ['steam', 'tender', 'coach', 'coach2']) }
  /** 車庫：看收藏、換塗裝和汽笛 */
  garage() {
    this.st = 'garage'; const S = this.save, it = GARAGE[this.pickCar], own = it.ok(S), use = it.kind === 'paint' ? S.paint === it.id : it.kind === 'horn' ? S.horn === it.id : false, sw = (q: typeof it) => q.kind === 'paint' ? `<i class="sw" style="background:rgb(${PAINT[q.id].map(c => Math.round(255 * Math.pow(c, 1 / 2.2))).join()})"></i>` : `<i class="sw ic">${q.kind === 'horn' ? ICON.horn : ICON.car}</i>`
    const r = this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${ICON.back}</button><button class="ib " data-a="shop" aria-label="修車廠">${ICON.tools}</button></div><div id="cash">${ICON.car}${unlocked(S).length}/${GARAGE.length}</div>${own && it.kind !== 'car' && !use ? `<div class="buy"><button class="pl" data-a="use">換上</button></div>` : ''}<div class="list">${GARAGE.map((q, i) => { const o = q.ok(S), u = q.kind === 'paint' ? S.paint === q.id : S.horn === q.id; return `<button class="it g ${i === this.pickCar ? 'sel' : ''} ${o ? '' : 'no'}" data-a="sel" data-i="${i}">${sw(q)}<b>${q.name}</b><span>${u && q.kind !== 'car' ? ICON.ok : o ? '' : ICON[q.need![0]] + (q.need![1] ? `${Math.min(q.need![1], q.need![0] === 'stamp' ? stamps(S) : towns(S))}/${q.need![1]}` : '')}</span></button>` }).join('')}</div>`, 'shop')
    r.querySelector<HTMLElement>('.sel')?.scrollIntoView({ inline: 'center', block: 'nearest' });     this.bind(r, { back: () => { this.style(); this.title() }, shop: () => { this.style(); this.yard(['steam', 'tender', 'coach', 'coach2']); this.shop() }, sel: e => { this.pickCar = +e.dataset.i!; this.look(); const q = GARAGE[this.pickCar]; if (q.kind === 'horn' && q.ok(S)) { this.au.horn(HORN[q.id]); this.toot = .9 } this.garage() }, use: () => { if (it.kind === 'paint') S.paint = it.id; else S.horn = it.id; store(S); this.style(); this.au.stamp(); this.flash = 1; this.garage() } })
  }
  private toot = 0; private glowT = 0; /** 換上零件時鏡頭湊近一下 */ private pump2 = 0
  private shopRig = ''; private mark: HTMLElement | null = null
  /** 現在 → 修好後：長條一前一後疊著比；外觀類直接在車上來回變 */
  private cmp() {
    const k = this.sel, u = this.save.up[k], n = PRICE[k].length, g = GAIN[k], max = u >= n; if (k === 'diesel') return `<div class="cmp">${ICON.coal.replace('<svg', '<svg class="x"')}${ICON.water.replace('<svg', '<svg class="x"')}</div>`
    if (!g) return `<div class="cmp"><i class="sw r${u}"></i>${max ? '' : `<em>▸</em><i class="sw r${u + 1}"></i>`}</div>`; const w = (l: number) => 34 + 66 * l / n
    return `<div class="cmp">${ICON[g[0]]}<div class="bars"><s style="width:${w(u)}%"></s>${max ? '' : `<s class="up" style="width:${w(u + 1)}%"></s>`}</div><b>+${Math.round(g[1] * (max ? u : u + 1) * 100)}%</b></div>`
  }
  private shopBtn() { const p = PRICE[this.sel][this.save.up[this.sel]]; if (p === undefined) return this.sel !== 'diesel' ? `<div class="buy">${this.cmp()}</div>` : `<div class="buy">${this.cmp()}<button class="pl g s" data-a="use">換車頭</button></div>`; const lk = this.locked(), free = this.gift(), ok = free || p <= this.save.cash; if (!ok || lk) return `<div class="buy">${this.cmp()}<button class="pl g earn" data-a="earn" aria-label="再跑幾趟就買得起">${ICON.play}${lk ? ICON.lock : `${ICON.car}<b>×${this.trips(p)}</b>`}</button></div>`; return `<div class="buy">${this.cmp()}<button class="pl ${free ? 'gift' : ''}" data-a="buy">${free ? '免費' : ''}整修${free ? TAP(1) : ''}</button></div>` }
  /** 開車中只有三條聲音，五秒沒動就自己回去開車；畫質在首頁 */
  private shut = () => { }
  settings(done: () => void) {
    const s = this.save.set, q = s.q; const r = this.ui.screen(`<div class="card">${([['music', '配樂'], ['sfx', '音效'], ['voice', '語音']] as const).map(([k, n]) => `<label class="sl" aria-label="${n}"><span>${ICON[k]}</span><input type="range" min="0" max="100" value="${s[k] * 100}" data-v="${k}"></label>`).join('')}<div class="sl"><span>${ICON.pic}</span><div class="seg">${[[-1, '自動'], [0, '高'], [2, '中'], [4, '低']].map(([v, n]) => `<button data-a="q" data-q="${v}" class="${q === v ? 'on' : ''}">${n}</button>`).join('')}</div></div><div class="btns" style="margin-top:2.4vh"><button class="ib eco${s.eco ? ' on' : ''}" data-a="eco" aria-label="省電">${ICON.eco}</button><button class="ib" data-a="ok" aria-label="完成">${ICON.ok}</button></div></div>`, 'set')
    r.querySelectorAll<HTMLInputElement>('input').forEach(e => e.addEventListener('input', () => { const k = e.dataset.v as 'music'; s[k] = +e.value / 100; this.au.setVol(k, s[k]) })); this.bind(r, { q: e => { s.q = +e.dataset.q!; this.w.auto = s.q < 0; if (s.q >= 0) { this.w.half = false; this.w.res = 1; this.w.apply(s.q) } r.querySelectorAll('.seg button').forEach(b => b.classList.toggle('on', b === e)) }, eco: e => { s.eco = !s.eco; this.w.setEco(s.eco); e.classList.toggle('on', s.eco) }, ok: () => shut() }); for (const e of r.querySelectorAll('input')) e.addEventListener('change', () => store(this.save)); let open = true; const shut = this.shut = () => { if (!open) return; open = false; store(this.save); done() }; onOut(r.firstElementChild as HTMLElement, () => { this.au.click(); shut() })
  }
  pause() { if (this.st !== 'drive') return; if (this.chase) this.chasePoint(); if (this.m.id === 's6' && !this.dw && !this.failWhy) this.point(false, this.sim.s); this.ui.letGo(); this.ui.holdLevers(true); this.st = 'pause'; this.ui.hush(); const r = this.ui.screen(`<div class="card">${([['re', '重來', 'retry'], ['home', '回車站', 'home']] as const).map(([a, l, i]) => `<button class="ib hd" data-h="1" data-a="${a}" aria-label="${l}">${ICON[i]}</button>`).join('')}<button class="ib" data-a="how" aria-label="怎麼開">${ICON.q}</button></div><label class="vo" aria-label="音量"><span>${ICON.sfx}</span><input type="range" min="0" max="100" value="${this.save.set.vol * 100}"></label><button class="ib hot" data-a="go" aria-label="繼續開">${ICON.play}${TAP(5)}</button>`, 'pz'); /* 小孩常誤按：右邊只有「繼續」，會離開的都在左上角、要按住；音量直接放左下 */ { const e = r.querySelector('input')!; e.addEventListener('input', () => { this.save.set.vol = +e.value / 100; this.au.setAll(this.save.set.vol) }); e.addEventListener('change', () => store(this.save)) } this.bind(r, { go: () => this.resume(), re: () => this.m.id === 's6' ? this.start(this.m,0,false) : this.start(this.m, this.i, this.i > 0), home: () => this.title(), how: () => this.how() }); onOut(r.firstElementChild as HTMLElement, () => { this.au.click(); this.resume() }); this.au.suspend(); this.stay(r) }
  /** 重看一次怎麼開：這一趟用得到的，一樣一樣比給你看。點一下換下一樣 */
  private how() {
    if (this.routing) {
      this.ui.signals(CODES[this.i],this.code,true,this.i+1)
      const r = this.ui.screen('<button class="ib hot" data-a="go" aria-label="繼續開">' + ICON.play + '</button>', 'how')
      this.bind(r, { go: () => this.resume() })
      return
    }
    const u = this.ui, E = u.el, S = this.snow, mail = this.m.job === 'mail', up = (k: string) => !!E[k] && !E[k].matches('.hide,.wait') && E[k].getClientRects().length > 0 && getComputedStyle(E[k]).opacity !== '0', K: Ghost[] = /* 正在鋸木頭、擺攤、逃雪崩：只教現在這一樣 */ this.chase ? ['regUp','regDown',...(this.chase.night ? ['cord'] as const : []),'couple','brkUp','brkDown'] : this.saw?.on ? ['saw'] : this.stall ? ['sell'] : this.cruise ? ['aim'] : [...(mail && !this.dw ? ['act'] as const : []), ...(up('reg') ? ['regUp', 'regDown'] as const : []), ...(up('hand') ? ['hand'] as const : up('brk') ? ['brkUp', 'brkDown'] as const : []), ...(['cord', 'coal', 'water', 'sand', 'rev'] as const).filter(up), ...(this.plow && this.m.ev.some(e => e.k === 'snow') ? ['aim'] as const : []), 'look', ...(['mini', 'cam'] as const).filter(up)]
    const r = u.screen(`<button class="ib hot" data-a="go" aria-label="繼續開">${ICON.play}</button><div class="dots">${K.map(() => '<s></s>').join('')}</div>`, 'how'), D = r.querySelectorAll('.dots s'); let i = -1, t = 9, last = performance.now(); u.demo = true; u.ring(null); u.due = 0; u.ax = VW * .5; u.ay = VH * .42
    if (K[0] === 'sell') { const q = this.stall!.hint(); u.ax = q.left + q.width * .74; u.ay = q.top + q.height * .44 } else { const q = this.cruise ? S.ball() : this.plow ? S.drift()?.pos ?? S.next()?.pos : null; if (q) { const o = S.px(V().copy(q), V()); if (o.z < 1 && inAim(o.x) && o.y > VH * .2 && o.y < VH * .8) { u.ax = o.x; u.ay = o.y } } } if (K[0] === 'act') u.act(ICON.bag)
    if (this.chase) u.act(ICON.couple)
    const end = (f: () => void) => { if (!u.demo) return; u.demo = false; if (K[0] === 'act' || this.chase?.linked) u.act(null); u.ghost('', 0); u.redo(); f() }, next = () => { if (K[i] === 'act') u.act(null); if (++i >= K.length) { end(() => { this.st = 'drive'; this.pause() }); return } t = 0; u.redo(); D.forEach((e, j) => e.classList.toggle('on', j <= i)) }
    const loop = (n: number) => { if (!u.demo) return; if (!r.querySelector('#how') || this.st !== 'pause') { end(() => { }); return } if (u.frozen) { last = n; requestAnimationFrame(loop); return } const dt = Math.min(.05, Math.max(0, (n - last) / 1000)); last = n; if ((t += dt) > 3.4) next(); if (u.demo) { /* 郵袋：圈縮進按鈕的那一刻按 */ if (K[i] === 'act') { u.due = clamp(1 - (t % 1.7) / 1.1); u.ring(u.due) } u.ghost(K[i], dt); requestAnimationFrame(loop) } }; requestAnimationFrame(loop)
    this.bind(r, { go: () => end(() => this.resume()) }); r.firstElementChild!.addEventListener('pointerup', e => { if (!u.frozen && !(e.target as HTMLElement).closest('button')) { this.au.click(); next() } })
  }
  /** 有一根手指從暫停前就一直在推桿子：那是還在開車，五秒後自己繼續 */
  private stay(r: HTMLElement) { let n = 0; const t = setInterval(() => { if (this.ui.frozen) return; if (this.st !== 'pause' || !r.isConnected) { clearInterval(t); return } n = this.ui.active(600) ? n + 1 : 0; if (n >= 10) { clearInterval(t); this.resume() } }, 500) }
  resume() { this.ui.cancelMap = undefined; if (this.st !== 'pause') return; this.st = 'drive'; this.ui.holdLevers(false); this.ui.screen(''); this.au.resume() }
  /* ───── 地圖 ───── */
  rm = new RouteMap(() => this.w.hf)
  private mapHere: Here = { p: A, s: 0, legs: [], leg: 0, next: '', haz: [] }
  private here(): Here {
    const h = this.mapHere
    h.p = this.sim.path; h.s = this.sim.s; h.legs = this.legs; h.leg = this.leg
    h.next = this.step.k === 'spur' ? '避難側線' : ''
    for (let i = this.i; i < this.m.steps.length; i++) {
      const t = this.m.steps[i]
      if (t.k === 'stop') { h.next = t.st.name; break }
    }
    if (this.m.id === 's6' && this.step.k === 'pass') h.next = this.i ? '調度三' : '調度二'
    let n = 0
    for (const e of this.ev) if (e.haz && !e.done) h.haz[n++] = e
    h.haz.length = n
    return h
  }
  /** 還要開多遠到下一站（公尺） */
  private left() { if (this.m.id === 's6' && this.step.k === 'pass') return Math.max(0, this.step.s - this.sim.s)
    if (this.chase) return Math.max(0,this.chase.left)
    const n = this.m.steps.slice(this.i).find(q => q.k === 'stop'); if (!n) return Math.max(0, SPUR_AT - this.sim.s); let D = 0; for (let k = this.leg; k < this.legs.length; k++) { const q = this.legs[k], a = k === this.leg ? this.sim.s : q.a; if (q.p === n.p && n.s <= q.b + 1 && n.s >= q.a) return Math.max(0, D + n.s - a); D += q.b - a } return D }
  /** 整條路線的大地圖；看的時候車子停在原地等 */
  route() {
    if (this.st !== 'drive' && this.st !== 'pause') return; this.ui.letGo(); this.ui.holdLevers(true); this.st = 'pause'; this.ui.hush(); this.au.suspend(); const H = this.here(), D = this.left(), p = this.sim.path; let zoom = 0, to = 0, k = 1; const pan: [number, number] = [0, 0]
    const r = this.ui.screen(`<canvas></canvas><div class="ping"><i></i></div><div class="now">${whereAt(p, this.sim.s)}${H.next ? `<small>${H.next}　${D > 1000 ? (D / 1000).toFixed(1) + ' km' : Math.round(D) + ' m'}</small>` : ''}</div><div class="bt"><button class="ib " data-a="zoom" aria-label="放大">${ICON.zin}</button><button class="ib hot" data-a="go" aria-label="繼續開">${ICON.play}${TAP(this.save.stars[this.m.id] ? 5 : 1.5)}</button></div>`, 'route'), c = r.querySelector('canvas')!
    this.bind(r, { go: () => this.resume(), zoom: () => zoomTo(1 - to) }); const q = Math.min(2, devicePixelRatio || 1); let id = -1, x = 0, y = 0, mv = 0, t0 = 0, due = 0, on = false; /** 碰著地圖的手指 */ const P = new Map<number, [number, number, number, number]>(); this.ui.cancelMap = () => { P.clear(); id = -1 }; let gap = 0; const wide = () => { const [a, b] = [...P.values()]; return hy(a[0] - b[0], a[1] - b[1]) }, zoomTo = (z: number) => { to = z; pan[0] = pan[1] = 0; kick(); r.querySelector('[data-a=zoom]')!.innerHTML = to ? ICON.zout : ICON.zin }
    c.addEventListener('pointerdown', e => { P.set(e.pointerId, [e.clientX, e.clientY, performance.now(), 0]); if (P.size > 1) { /* 兩指：張開放大、捏起縮小，放開也不算點一下 */ id = -1; if (P.size === 2) gap = wide(); return } id = e.pointerId; x = e.clientX; y = e.clientY; mv = 0; t0 = performance.now(); try { c.setPointerCapture(id) } catch { /* 合成事件 */ } }); c.addEventListener('pointermove', e => { const f = P.get(e.pointerId); if (f) { f[3] += Math.abs(e.clientX - f[0]) + Math.abs(e.clientY - f[1]); f[0] = e.clientX; f[1] = e.clientY } if (P.size === 2) { const g = wide(); if (Math.abs(g - gap) > VH * .12) { const z = g > gap ? 1 : 0; gap = g; if (z !== to) zoomTo(z) } return } if (e.pointerId !== id) return; pan[0] = clamp(pan[0] + (e.clientX - x) * q * k, -4200, 4200); pan[1] = clamp(pan[1] + (e.clientY - y) * q * k, -2000, 2000); mv += Math.abs(e.clientX - x) + Math.abs(e.clientY - y); x = e.clientX; y = e.clientY; kick() }); const up = (e: PointerEvent) => { P.delete(e.pointerId); id = -1 }; c.addEventListener('pointerup', e => { const n = performance.now(), f = P.get(e.pointerId), tap = e.pointerId === id ? mv < 12 && n - t0 < 500 : /* 左手拇指一直放著，右手點一下也算；兩指一起放的不算 */ P.size === 2 && !!f && f[3] < 12 && n - f[2] < 400 && [...P.values()].some(o => o !== f && f[2] - o[2] > 600); up(e); if (tap) { this.au.click(); this.resume() } }); c.addEventListener('pointercancel', up)
    const box = ['.now', '.bt'].map(s => { const b = r.querySelector(s)!.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2, b.width + 6, b.height + 6] }), ping = r.querySelector<HTMLElement>('.ping')!, /** 有拖、有縮放、畫面大小變了才重畫；放著看不做事 */ kick = () => { if (!on) { on = true; requestAnimationFrame(draw) } }, draw = () => { on = false; if (!c.isConnected) return; if (this.ui.frozen) { kick(); return } /* 高刷新率螢幕也只畫 60 格 */ const nw = performance.now(); if (nw < due) { kick(); return } due = Math.max(due + 16.6, nw + 4); const W = Math.round(c.clientWidth * q), G = Math.round(c.clientHeight * q); if (c.width !== W || c.height !== G) { c.width = W; c.height = G } zoom += (to - zoom) * .2; if (Math.abs(to - zoom) < .004) zoom = to; k = this.rm.big(c, H, zoom, pan, box); const N = this.rm.ring; ping.style.display = N ? '' : 'none'; if (N) ping.style.transform = `translate(${N[0] / q}px,${N[1] / q}px)`; if (zoom !== to) kick() }; kick(); if (document.fonts?.status === 'loading') void document.fonts.ready.then(kick); const ro = new ResizeObserver(() => { if (!c.isConnected) ro.disconnect(); else if (c.width !== Math.round(c.clientWidth * q) || c.height !== Math.round(c.clientHeight * q)) kick() }); ro.observe(c)
  }
  /* ───── 任務 ───── */
  private clear() {
    if (this.rescueScene) {
      this.rescueScene.dispose(); this.rescueScene = undefined; this.chase = undefined
      this.ui.root.classList.remove('rescue','bridge')
      this.ui.el.act.classList.remove('ready')
      this.ui.el.act.removeAttribute?.('aria-label')
      this.ui.el.act.style.removeProperty?.('--coupled')
    }
     this.settling = this.routing = false; this.ui.root.classList.remove('routing'); this.ui.holdLevers(false); this.layN++; this.mid = false; this.side.clear(); if (this.vista) { this.vista = null; this.w.far(null, 0) } this.snow.clear(); this.snowRun = null; this.snowM = null; this.cruise = this.numb = this.snowDrag = this.aimT = 0; this.ui.root.classList.remove('chase', 'vend', 'sawing'); this.stall?.off(); this.stall = null; this.guests = [0, 0]; this.vends = 0; this.gave.clear(); this.rested.clear(); this.leavers = []; this.ui.aim(0, 0, 0, 0); if (this.show) { this.show = null; this.town() } for (const e of this.ev) e.off?.(); this.ev = []; for (const f of this.folk) { this.w.sc.remove(f.p.g); f.p.hold(null); f.p.rig.mesh.skeleton.dispose() } this.folk = []; for (const q of this.windows) { q.g.removeFromParent(); q.p.rig.mesh.skeleton.dispose() } this.windows = []; this.walkers = []; this.saw = null; this.leave = null; this.come = -1; this.halt = 0; this.sim.bend = null; this.w.fly = 0; this.w.aim = -27; this.w.lampK = 1; this.armT = 0; this.bags = [0, 0]; this.clr = []; for (const f of this.falls) this.w.sc.remove(f.m); this.falls = []; this.spawned.clear(); this.w.puffs.list.length = 0; this.w.opp.g.visible = this.oppOn = false; this.rockM.visible = false; this.dw = null; this.talkQ = []; this.talkT = 0; this.said.clear(); this.w.override = null; this.ui.ghost('', 0); this.ghostK = ''; this.ui.act(null); this.ui.vig(0); this.ui.limit(0, false); this.ui.stopMeter(null, null); this.sw = 0; this.pushing = this.slick = false; this.failT = 0; this.resultT = -1; this.w.train.g.visible = true; this.sig.set('green'); this.ui.el.brk.classList.remove('dead'); this.ui.el.hand.classList.add('hide'); this.ui.el.brk.classList.remove('hide'); this.ui.el.rev.classList.add('hide'); this.sim.drag = 0; this.still = this.crawl = 0 }
  private profile(m: Mission) { const L = legsOf(m); let len = 0; const base: number[] = []; for (const l of L) { base.push(len); len += l.b - l.a } const n = 160, y = new Float32Array(n + 1); for (let i = 0; i <= n; i++) { const q = i / n * len; let k = L.length - 1; while (k > 0 && base[k] > q) k--; y[i] = L[k].p.at(L[k].p.y, L[k].a + q - base[k]) } return { L, base, len, y } }
  start(m: Mission, i = 0, keep = false) {
    if (this.st === 'pause' && !this.ui.frozen) this.au.resume()
    if (!this.fast && /title|map|day|shop|garage/.test(this.st)) { if (!this.leave) this.guard(() => this.depart(m, i, keep)); return }
    if (!this.fast && !this.ok[this.first(m) ? 0 : 1]) {
      // 規則要的資料還沒到：按鈕自己跑進度，好了就發車；中途換頁就不算
      const scr = this.ui.el.scr.firstElementChild; this.ui.until(.8); this.ui.busy(this.pressed); const n = ++this.waitN; /* 連按兩個地方時，以最後一次為準 */ this.rush = true; void this.ready(m).then(() => { this.rush = false; if (n === this.waitN && scr === this.ui.el.scr.firstElementChild) this.start(m, i, keep) }, () => { this.rush = false; this.onBroken() }); return
    }
    this.curtain(m, i, keep)
  }
  /** 記下超過預算的單一步驟，供正式版的 Performance 時間軸對照。 */
  private layStep(it: Generator, part: number) {
    const start = performance.now(), done = !!it.next().done
    if (performance.now() - start > 8) performance.measure('rail-lay-' + part, { start })
    return done
  }
  private leave: { t: number, P?: THREE.Vector3 } | null = null
  /** 從首頁那一側出發：車馬上鳴笛開動，不等也不蓋黑幕。第一關就在同一列車、同一條軌道上，天色在行進中亮起來，鏡頭飛到車後面 */
  private async depart(m: Mission, i: number, keep: boolean) {
    if (this.leave) return; performance.mark('rail-depart'); const w = this.w, s = this.sim, n = ++this.waitN, L: { t: number, P?: THREE.Vector3 } = this.leave = { t: 0 }
    this.ui.root.classList.add('departing')
    // 先送出按下的畫面，下一格才動存檔、車輛及場景。
    const raf = () => new Promise(r => requestAnimationFrame(r))
    await raf(); do { await raf() } while (this.ui.frozen && this.leave === L)
    this.ui.root.classList.remove('departing')
    if (this.leave !== L || n !== this.waitN) return
    if (this.st === 'shop' || this.st === 'garage') { this.style(); this.trim() } this.ui.screen(''); this.ui.root.classList.remove('off'); this.ui.busy(null); this.st = 'title'; this.titleT = Math.max(this.titleT, 4); this.toot = 1.2; s.bc.fill(.1); s.kick = 3.4; this.au.clank(.4); this.ui.buzz([30, 40, 60]); if (!this.save.d0) { this.save.d0 = dayNum(dayKey()); if (!this.save.pax.length && m.id === 'm1') this.save.pax = [0, 3, 2]; store(this.save) }
    else if (!this.save.pax.length && m.id === 'm1') { this.save.pax = [0, 3, 2]; store(this.save) } for (const f of this.folk) f.p.wantWave = 1; const same = i === 0 && !keep && m.p === this.at0.p && m.s === this.at0.s && !this.shopRig && this.kinds(m.kinds).every((k, j, a) => car(k) === w.train.cars[j] && a.length === w.train.cars.length) && this.look1 === this.lookOf(m)
    const q = this.quick; this.quick = false; this.rush = true; try { await this.ready(m) } catch { this.rush = false; if (this.leave === L) { this.leave = null; this.onBroken() } return } this.rush = false; while (this.leave === L && n === this.waitN && (this.ui.frozen || L.t < (q ? .15 : .35))) await raf(); if (this.leave !== L || n !== this.waitN) return; if (!same) { this.curtain(m, i, keep); return }
    this.going = true; const it = this.lay(m, 0, false, false, true); let k = -1, part = 0; for (let d = false; !d;) { /* 一格裡能做幾段就做幾段 */ const t = performance.now(); do { d = this.layStep(it, part++); if (k < 0) k = this.layN } while (!d && k === this.layN && performance.now() - t < 2); do { await raf() } while (this.ui.frozen && k === this.layN); if (k !== this.layN) { return } }
    await w.upload()
    await raf()
    if (k !== this.layN) return
    const cold = w.veil()
    await w.unveil(cold)
    if (k !== this.layN) return
    await raf()
    await w.warm([])
    await w.pace()
     /* 外層叫停著：等放行再出發 */ while (this.ui.frozen && k === this.layN) await raf(); if (k !== this.layN) return
    performance.mark('rail-drive'); this.leave = null; this.going = false; this.st = 'drive'; w.override = null; w.fly = FLY; this.ui.show(true); this.ui.big(m.name, m.id === 's6'); if (m.intro) this.talk(m.intro); this.beginCode()
  }
  /** 其他換場：整片蒸汽湧上來，後面換好再散開 */
  private curtain(m: Mission, i: number, keep: boolean) {
    this.going = true; const covering = this.ui.fade(true, this.night > .5), fast = this.fast, it = this.lay(m, i, keep, fast)
    /* 蒸汽後面分幾格慢慢擺：每擺一段就等顯示卡跟上，不會一口氣停住 */ const go = async (live = () => true) => { const open = () => { this.going = false; this.ui.fade(false, this.night > .5); if (this.m !== m || (this.st !== 'load' && !fast)) return; performance.mark('rail-drive'); this.st = 'drive'; if (i === 0 && !m.chase) { this.ui.big(m.name, m.id === 's6'); if (m.intro) this.talk(m.intro) } this.beginCode() }; if (fast) { this.w.now(); while (!it.next().done); open(); return }
      // GPU 已經追上也不能把餘下所有工作擠在同一格。
      let since = performance.now()
      const budget = async () => {
        if (performance.now() - since >= 4) {
          await new Promise(r => requestAnimationFrame(r))
          since = performance.now()
        }
      }
      const pace = async () => { await this.w.pace(200); await budget() }
      /* 自己這列車先一節一節蓋好 */ for (const k of this.kinds(m.kinds)) { car(k); await pace(); while (live() && this.ui.frozen) await nap(100); if (!live()) return } let part = 0; this.layStep(it, part++); const n = this.layN; this.mid = true; try { for (let d = false; !d;) { await pace(); while (live() && this.ui.frozen) await nap(100); if (!live() || n !== this.layN) { /* 擺到一半換了別的畫面：這一趟作廢 */ if (live() && this.st !== 'load') { this.going = false; this.ui.fade(false) } return } d = this.layStep(it, part++) } { /* 這一關才放進場景的幾何與貼圖也要上傳 */ await this.w.upload(); const c = this.w.cold(); if (c.length) await this.w.compile(c, budget); if (n === this.layN) await this.w.warm(this.plow ? [this.snow.g] : [], undefined, budget) } } catch (e) { if (n === this.layN) this.mid = false; throw e } if (!live() || n !== this.layN) return; this.mid = false; await this.w.settle(); while (live() && this.ui.frozen) await nap(100); if (live() && n === this.layN) open() }
    if (fast) void go(); else this.guard(async live => { await nap(430); await covering; while (live() && this.ui.frozen) await nap(100); if (live()) await go(live) })
  }
  /** 換場的保險：途中出了錯，或四十五秒還沒好（停住的時候不算），就收掉蒸汽給一顆重來，不會永遠蓋著。已經改去別的地方，舊的那一趟出什麼事都不管 */
  private trip = 0; private guard(job: (/** 這一趟還算數嗎 */ live: () => boolean) => Promise<unknown>) {
    const n = ++this.trip, live = () => n === this.trip; let t = 0; const on = () => live() && (this.going || !!this.leave), no = (e: unknown) => { clearInterval(id); if (!on()) return; console.warn('換場失敗', e); this.trip++; this.layN++; this.waitN++; this.mid = this.going = this.rush = false; this.leave = null; this.ui.fade(false); this.st = 'load'; this.onBroken() }
    const id = setInterval(() => { if (!on()) clearInterval(id); else if (!document.hidden && !this.ui.frozen && ++t > 45) no('等太久') }, 1000); job(live).then(() => clearInterval(id), no)
  }
  /** 正在黑幕後面擺場景：主迴圈先不動 */ mid = false; private layN = 0
  /** 只認這一趟建立或續玩的存檔，合併進來的另一趟不可清除。 */
  private checkpoint: Save['ck'] = null
  private *lay(m: Mission, i: number, keep: boolean, fast: boolean, /** 首頁那列車直接接過去：車、人、鏡頭都不重擺 */ soft = false) {
      const original = this.checkpoint, resume = keep
      if (keep && (!this.save.ck || this.save.ck.m !== m.id || this.save.ck.i !== i ||
          (this.save.ck.tp && m.intro !== 'd_' + this.save.ck.tp) || closed(this.save, tripOf(this.save.ck)) ||
          (original && (this.st === 'pause' || this.st === 'fail') && tripOf(original) !== tripOf(this.save.ck)))) {
        keep = false; i = 0
      }
      if (soft) this.layN++; else { this.clear(); this.st = fast ? 'drive' : 'load'; this.T = 0 } this.m = m; this.i = i; this.backS = 0; this.failWhy = ''; const u = this.ui, w = this.w, ck = this.save.ck; let at = 0, clr: number[] = [], pos: number | undefined; this.checkpoint = null
      if (keep && ck && ck.m === m.id && ck.i === i && (!ck.tp || m.intro === 'd_' + ck.tp)) { this.checkpoint = ck; this.sc = [...ck.sc]; this.earn = ck.cash; this.paid = ck.paid ?? 0; this.clk = ck.t; this.guests = [...(ck.guests ?? [0, 0])]; this.vends = ck.vends ?? 0; pos = ck.pos; at = ck.at ?? (/* 改版前沒記鋸到哪：會存檔就表示至少鋸完第一棵 */ i === 0 && m.job === 'clear' && !ck.clr ? (m.ev.find(e => e.k === 'tree') as { s: number } | undefined)?.s ?? 0 : 0); clr = [...(ck.clr ?? [])] } else { this.sc = [100, 100, 0, 0, 0, 0]; this.earn = this.paid = 0; this.clk = 0; if (!resume && i === 0 && ck?.m === m.id && (!ck.tp || m.intro === 'd_' + ck.tp)) {
        if (m.id === 's6' && this.save.advances?.[tripOf(ck)] === 0) delete this.save.advances[tripOf(ck)]
        this.save.ck = null
      } }
      const stop = m.steps[i]
      const dispatch = m.id === 's6' && this.checkpoint
      // 舊版可能存到錯過白嶺的失敗格。保留已完成的調度，從上一個通過點重新煞車。
      if (dispatch && stop?.k === 'stop' && pos !== undefined && pos > stop.s + 170) {
        const entry = m.steps[i-1]
        if (entry?.k === 'pass') {
          pos = dispatch.pos = entry.s
          dispatch.vel = 0; dispatch.brake = 1; dispatch.rev = 1
        }
      }
      // 舊檔若停在倒滑中，或倒車已退過月台，原地煞住重新起步。
      if (dispatch && pos !== undefined && ((dispatch.rev !== -1 && (dispatch.vel ?? 0) < -.25) ||
          (dispatch.rev === -1 && stop?.k === 'stop' && pos < stop.s - 12))) {
        dispatch.vel = 0; dispatch.brake = 1; dispatch.rev = 1
      }
      this.code = this.checkpoint?.code ?? 0
      this.aided = !!this.checkpoint?.aided
      let p = m.p, s = m.s, f: 1 | -1 = 1, v = 0; for (let j = 0; j < i; j++) { const q = m.steps[j]; v = 0; if (q.k === 'switch') { p = q.to; s = q.p.len - q.park; f = (-f) as 1 | -1 } else { p = q.p; s = q.s; if (q.k === 'pass') v = q.v } } if (at) { /* 倒木已經清掉的那一段不用再走一次 */ s = Math.max(s, at + 6); v = 0 } if (pos !== undefined) { s = pos; v = ck?.vel ?? 0 } this.cleared = at; this.clr = clr; if (!soft) this.rig(m.kinds, p, s, f); if (v) { this.sim.u.fill(v * f); this.sim.brake = 0; this.sim.bc.fill(0) }
      if (dispatch && pos !== undefined) {
        this.sim.rev = dispatch.rev ?? 1
        if (!dispatch.rev && stop?.k === 'stop' && pos >= stop.s) { v = 0; this.sim.u.fill(0) }
        this.sim.brake = dispatch.brake ?? (v ? 0 : 1)
        this.sim.bc.fill(this.sim.brake)
      }
      yield; const pr = this.profile(m); this.legs = pr.L; this.base = pr.base; this.prof = { len: pr.len }; this.leg = this.legs.findIndex(l => l.p === p && s >= l.a - 60 && s < l.b - 1); if (this.leg < 0) this.leg = 0
      yield; const lo = this.lookOf(m), lk = lo ? LOOK[lo] : null, day = (m.id.startsWith('d-') && m.job !== 'plow') || m.id === 'm1', mood = lk && day ? lk.mood : m.mood, wet = lk && day ? m.wet * .4 : m.wet; this.season(lo); w.env.rainT = lk && day ? 0 : m.rain; w.env.extraFogT = 0; w.env.seaOn = !!m.sea || (day && lo === 'sea'); w.env.cy.value = m.sea ? CLOUD_Y : CLOUD[m.intro.slice(2)] ?? CLOUD_Y; yield; if (soft) w.env.set(mood, false, 1.5); else w.env.set(mood, true); yield; this.wetT = wet; this.sim.wet = wet; this.sim.burn = m.id === 'm1' ? .75 : .85; this.roll = soft ? 2 : 0; this.rest = !soft; this.sim.kick = m.job === 'log' ? 1.8 : 3.4; this.launch = w.heavy = soft ? 4 : 0; this.sim.mercy = this.falls2; this.nightT = lk && day ? +lk.dark : mood === 'night' || mood === 'snownight' ? 1 : mood === 'storm' ? .35 : mood === 'dusk' ? .4 : mood === 'mist' ? .12 : mood === 'alpenglow' ? .15 : 0; if (!soft) this.night = this.nightT; const snow = !!lk?.se[0]; this.birds = snow || this.nightT > .9 ? 0 : lk && day ? .8 : mood === 'morning' ? 1 : mood === 'mist' ? .5 : mood === 'dusk' ? .3 : 0; this.bugs = snow ? 0 : mood === 'dusk' || this.nightT > .9 ? 1 : mood === 'morning' || mood === 'sakura' ? .35 : 0; this.bolts = mood === 'storm' ? 1 : 0; this.bolt = 5; this.halt = 0; this.sim.bend = null; this.handed = soft && !this.knows('reg')
      yield; if (i === 0 && p === A && s === 128) { this.come = 158; const K = this.others(this.sim.tune.diesel ? ['steam', 'tender'] : ['diesel', 'wood']); for (const k of K) { car(k); yield } w.opp.setup(K); for (const c of w.opp.cars) c.dirt = .3; w.opp.g.visible = true; this.greet(0) } else this.come = -1
      this.side.set(!m.chase && !w.env.rainT && this.nightT < .7); yield; for (const e of m.ev) { const o = this.event(e); if (o && !(o.p === p && o.s < s - 5) && !(this.legIx(o.p) < this.leg)) this.ev.push(o); else o?.off?.(); yield } if (soft && this.snowM === m) { if (this.snowRun) yield* this.snowRun as Generator<undefined>; this.snowRun = null } else if (m.kinds[0] === 'plow') { if (soft) { this.snow.clear(); this.snowRun = null } yield* this.snow.lay(m.ev, m.p, s, this.save.up.rotor, this.checkpoint?.figs) } yield; u.inp.reg = dispatch || !this.did('regUp') ? 0 : v ? .5 : soft ? .3 : 0; u.inp.brake = dispatch ? this.sim.brake : v || soft ? 0 : 1; u.inp.hand = u.inp.sand = u.inp.inj = false; u.inp.whistle = 0; u.sync(); u.screen('')
      // 首頁無遮幕，先在看不見的位置量好儀表與操作區，交車時只切換可見性。
      if (soft) u.el.hud.classList.add('staging')
      u.show(true); yield; this.veil(); this.held = null; this.grab = this.gone = false; for (const k of ['reg', 'brk']) u.el[k].classList.remove('auto'); this.helpN = this.helpT = this.idle = 0; this.helpK = ''; this.mine = {}; this.bad0 = this.sawT = this.own = -9; this.miss = false; this.lastHorn = ''; this.cordT = 0; this.braked = false; this.slowK = 1; this.lag = this.stuck = this.hornTime = this.wrong = 0; this.crewT = -99; this.speedRule = this.lagK = this.must = ''; u.root.classList.remove('held'); u.call(''); if (!soft) w.cut(); w.oy = w.op = 0; this.au.play(this.past(m, p, s)); u.el.coal.classList.toggle('hide', this.sim.tune.diesel); u.el.water.classList.toggle('hide', this.sim.tune.diesel); u.el.sand.classList.toggle('hide', this.plow)
      yield; /* 路邊的人和牛在黑幕後面先放好，揭開才不會停格 */ for (let i = 0; i < 2; i++) { this.side.update(0, 0, s, p === A, () => { }); yield } const here = STOPS.find(q => PATHS[q.path] === p && Math.abs(q.stop - s) < 6); /* 沿線動物在第一格原本一次建立整群。先擺在發車位置，時間不走。 */
      for (const e of this.ev) if (e.p === p && (e.e.k === 'cow' || e.e.k === 'animal') && e.s - this.front > 122 && e.s - this.front < 340) { e.upd(0); yield }
      if (here) { if (!soft) this.crowd(here, 'start'); this.spawned.add(here.id) } u.el.act.classList.toggle('low', m.job === 'mail'); if (i === 0 && m.begin === 'med') this.loadMed(here!); yield
      if (m.chase) {
        const night = m.chase === 'night', saved = this.checkpoint?.chase
        w.opp.setup([night ? 'coach' : 'wood']); w.opp.g.visible = true; w.opp.dist = 0
        const c = this.chase = new Chase(night, m.steps[0].s, this.front, w.opp.loco.len + .1, saved)
        this.rescueScene = new RescueScene(w, c)
        this.latch = false; this.finale = this.chaseIdle = 0; this.chaseHint = ''; this.bridgeAlarm = false
        if (night) {
          w.env.set({ ...MOODS.night, sunI: 1.32, envI: 2.25, hor: 0x304361 }, true)
          // 接掛與煞車鏡頭在 +X 側，身體朝窗外，頭和招手的前臂越過窗框。
          for (const [id,z] of [[1,-1.97],[3,1.97],[2,0]]) {
            const p = new Person(id), g = new THREE.Group()
            p.dir = Math.PI / 2; p.wantWave = p.wave = 1; p.t = id
            g.position.set(.48,.6,z); g.rotation.z = -.46; g.add(p.g)
            w.opp.loco.g.add(g); this.windows.push({ g, p })
          }
        }
        u.inp.brake = this.sim.brake = saved?.brake ?? 0
        u.inp.reg = this.sim.reg = saved?.reg ?? 0
        this.sim.bc.fill(u.inp.brake); u.sync()
        u.root.classList.add('rescue'); u.el.act.setAttribute?.('aria-label','按住接掛')
        for (const k of ['mini','reg','brk','cord','gau','cam']) u.el[k].classList.remove('wait')
        this.solo = true; this.rescueScene.update(0,this.front)
        if (!this.checkpoint) this.point(false,this.sim.s)
        yield
      }
      this.hud(true); yield
  }
  /** 接著開：已經開過的路段讓天色變過的（出洞口放晴、落石清掉雨變小、逃過雪崩天暗下來），要接上，不會又退回剛出發的樣子。回傳該放的音樂 */
  private past(m: Mission, p: Path, s: number) {
    const w = this.w, was = (k: Evt['k']) => m.ev.some(e => { const q = e as { k: string, p?: Path, s: number, e?: number }; return q.k === k && q.p === p && (q.e ?? q.s) < s - 5 })
    if (was('glow')) { w.env.season(0, [1, 0, 0], false); w.env.rainT = 0; w.env.set('alpine', true); return 'dawn' }
    if (was('ava')) { this.nightT = this.night = .6; return 'mist' }
    if (m.id === 'm3' && was('rock')) { w.env.set('rift', true); w.env.rainT = .32; this.nightT = this.night = .25; this.wetT = this.sim.wet = .55; this.bolts = 0 } return m.music
  }
  /** 牛擋著：遊戲自己把車停在前面（0–1 的煞車、慢慢靠過去的汽門） */ private halt = 0; private creep = 0; private herd = -1; private back0 = 0; /** 車是首頁那邊開過來的，還沒教過汽門 */ private handed = false
  private roll = 0; private waitN = 0;  private going = false
  private legIx(p: Path) { return this.legs.findIndex(l => l.p === p) }
  /** 這一步裡已經清到哪一棵倒木 */ private cleared = 0
  private code = 0; private aided = false; private signalTime = 0; private routing = false
  private beginCode() {
    if (this.m.id !== 's6' || !CODES[this.i] || this.code >= CODES[this.i].length) return
    this.routing = true; this.signalTime = 0
    const u = this.ui
    u.letGo(); u.hush(); u.ghost('',0); u.way(''); u.call('')
    u.signals(CODES[this.i],this.code,!this.did('dispatch'),this.i+1)
    this.point(false,this.sim.s)
  }
  private signalTap(n: number, aid = false) {
    if (!this.routing || this.st !== 'drive' || this.ui.frozen) return
    const seq = CODES[this.i]
    if (n !== seq[this.code]) {
      this.ui.buzz(40); this.au.clank(.35); this.ui.signals(seq,this.code,true,this.i+1)
      return
    }
    this.aided ||= aid
    this.code++; this.signalTime = 0
    this.au.bell(660 + n * 165,.12)
    this.routing = this.code < seq.length
    this.ui.signals(seq,this.code,!this.did('dispatch'),this.i+1)
    if (!this.routing && !this.aided) this.got('dispatch')
    if (!this.routing && !this.fast) this.hud(true)
    this.point(false,this.sim.s)
  }
  private signalWait(dt: number) {
    const seq = CODES[this.i], before = this.signalTime
    this.signalTime += dt
    if (before < 5 && this.signalTime >= 5) this.ui.signals(seq,this.code,true,this.i+1)
    if (before < 20 && this.signalTime >= 20) { this.recall(); this.ui.signals(seq,this.code,true,this.i+1) }
    if (this.auto || this.signalTime >= 40) {
      if (!this.auto) this.ui.aid('lamp'+seq[this.code])
      this.signalTap(seq[this.code],true)
    }
  }
  private point(reset = false, /** 不在車站上：記下現在（或這裡）的位置和車速 */ pos?: number) {
    const dispatch = this.m.id === 's6', previous = this.checkpoint
    if (dispatch && pos !== undefined) {
      const st = this.step
      // 前進進站時留著煞車區之前的點。已換向倒回月台時可安全接續。
      if (this.sim.rev === this.sim.facing && this.sim.v * this.sim.facing < -.25) return
      if (st.k === 'stop' && this.sim.rev === -1 && pos < st.s - 12) return
      if (this.failWhy || this.sim.derail || (st.k === 'stop' && pos >= st.s - 95 &&
          (pos > st.s + 170 || this.sim.rev !== -1 || this.sim.v > 0))) return
    }
    if (reset) this.clk = 0
    this.checkpoint = { ...(this.chase ? { chase: this.chase.save(this.ui.inp) } : {}), ...(dispatch ? { code: this.code, aided: this.aided, rev: this.sim.rev, brake: this.ui.inp.brake } : {}), tripId: this.checkpoint ? tripOf(this.checkpoint) : Math.max(Date.now(), (this.save.expired ?? 0) + 1).toString(36) + '-' + Math.random().toString(36).slice(2), m: this.m.id, i: this.i, t: this.clk, cash: this.earn, sc: [...this.sc], paid: this.paid, tp: this.m.id.startsWith('d-') ? this.m.intro.slice(2) : undefined, figs: [...this.snow.did], at: this.cleared || undefined, clr: this.clr.length ? [...this.clr] : undefined, pos, vel: pos === undefined ? undefined : dispatch ? this.sim.v : Math.abs(this.sim.v), guests: this.guests[1] ? [...this.guests] : undefined, vends: this.vends || undefined }
    // 本頁可能先因為改設定而讀到另一頁的過洞點或結算紀錄。
    const disk = this.save.ck
    if (closed(this.save, tripOf(this.checkpoint)) || (disk && disk !== previous &&
        (behind(this.checkpoint,disk) || (disk.m === this.m.id && disk.tp === this.checkpoint.tp && tripOf(disk) !== tripOf(this.checkpoint))))) return
    // 未領過獎的長途班次也須保留它的有效身分。
    const advances = this.save.advances ??= {}
    advances[tripOf(this.checkpoint)] ??= this.paid
    this.save.ck = this.checkpoint
    store(this.save)
  }
  private advance() { this.i++; this.cleared = 0; if (this.i >= this.m.steps.length) { this.finish(); return } const l = this.legIx(this.sim.path); if (l >= 0) for (let k = this.legs.length - 1; k >= 0; k--) if (this.legs[k].p === this.sim.path && this.sim.s >= this.legs[k].a - 30) { this.leg = k; break } this.still = 0
    if (this.m.id === 's6') { this.code = 0; this.aided = false; this.beginCode() }
    else this.point()
  }
  private person(i: number, p: Path, s: number, x: number, y: number, dir: number) { const q = new Person(i), P = this.w.at(p, s, x, y); q.g.position.copy(P); q.dir = dir; q.g.rotation.y = -dir; q.update(0); this.w.sc.add(q.g); this.folk.push({ p: q, path: p, s, n: i }); return q }
  private waving(dt: number) { for (const q of this.windows) { q.p.update(dt); q.p.rig.b.head.rotation.x = .42 } }
  /** 載過的乘客探出首頁那列車的窗戶揮手 */
  private riders() { const c = this.w.train.cars.filter(q => q instanceof Coach), L = this.w.train.loco; this.save.pax.slice(0, 4).forEach((i, k) => { /* 第一位坐進駕駛室，離鏡頭最近 */ const cab = !k && L instanceof Steam, v = cab ? L : c[k > 2 ? 1 : 0] ?? c[0]; if (!v) return; const p = new Person(i), g = new THREE.Group(); p.dir = -Math.PI / 2; p.g.rotation.y = Math.PI / 2; p.wantWave = p.wave = 1; p.t = k * 1.7; if (cab) { g.position.set(-.5, 1.09, 2.45); g.rotation.z = .36 } else { g.position.set(-.5, .66, [-2.95, -2.95, .985, -.985][k]); g.rotation.z = .5 } g.add(p.g); v.g.add(g); this.windows.push({ g, p }) }) }
  /** 月台上的人 */
  private crowd(st: Station, mode: 'idle' | 'start' | 'wait' | 'off') { if (this.m.job && this.m.job !== 'pax' && mode === 'wait') mode = 'off'; const p = PATHS[st.path], x = st.side, th = (s: number) => p.at(p.th, s) - x * Math.PI / 2, n = (this.w.tier === 2 ? 3 : 2) + (townLv(this.save.town[st.id] ?? 0) >= 3 ? 1 : 0); const m = this.person(4, p, st.stop - 5, x * 3.1, .455, th(st.stop)); if (mode === 'start') { m.wantWave = 1; this.walkers.push({ p: m, t: 9, go: () => { m.wantWave = 0 }, on: false }) } if (mode === 'wait' || mode === 'idle') { const c = this.w.train.cars.findIndex(q => q.name.includes('檜木') || q.name.includes('觀景')), o = this.w.train.off[Math.max(c, 0)] ?? 12; for (let i = 0; i < n; i++) this.person([0, 3, 2, 1][i], p, st.stop - o + 3.8 - i * 1.15, x * (2.7 + (i % 2) * .5), .455, th(st.stop)) } if (mode === 'off') this.person(1, p, st.stop - 20, x * 3.3, .455, th(st.stop)).wantWave = 1; if (st.id === 'yd') for (const [a, b] of [[0, -9], [3, -10.2]]) this.person(a, p, st.stop + b, x * 3.2, .455, th(st.stop)).wantWave = 1 }
  private door(c: number, z: number, x: number, y: number, st: Station) { return V(x * st.side * this.sim.facing, y, z).applyMatrix4(this.w.train.cars[c].m) }
  private coachAt() { return this.w.train.cars.findIndex(q => q.name.includes('檜木') || q.name.includes('觀景')) }
  private board(st: Station, off: boolean) {
    const c = this.coachAt(), p = PATHS[st.path]; if (c < 0) return; const W = this.folk.filter(f => f.path === p && Math.abs(f.s - st.stop) < 40 && f.p !== this.folk.find(q => q.s === st.stop - 5)?.p).slice(0, 4)
    if (!off && W.length) { this.save.pax = W.map(f => f.n); store(this.save) }
    if (!off) W.forEach((f, i) => this.walkers.push({ p: f.p, t: .5 + i * 1.25, on: false, go: () => { f.p.wantWave = 0; f.p.go([this.door(c, -3.8, 1.5, .455, st), this.door(c, -3.8, .55, .85, st)]) }, end: () => { f.p.g.visible = false } }))
    else for (let i = 0; i < (this.w.tier === 2 ? 3 : 2); i++) { const q = this.person([2, 0, 5][i], p, st.stop, 0, .85, 0); q.g.position.copy(this.door(c, -3.8, .5, .85, st)); q.g.visible = false; const out = this.w.at(p, st.stop - this.w.train.off[c] + 6 + i * 1.3, st.side * (3.2 - i * .3), .455); this.walkers.push({ p: q, t: .8 + i * 1.4, on: false, go: () => { q.g.visible = true; q.go([this.door(c, -3.8, 1.5, .5, st), out]) }, end: () => { q.wantWave = 1 } }) }
  }
  private loadMed(st: Station) {
    const c = this.w.train.cars.findIndex(q => q.name === '貨車'), p = PATHS[st.path]; if (c < 0) return; this.sim.brake = 1; let n = 0; for (let i = 0; i < 3; i++) { const q = this.person([0, 5, 2][i], p, st.stop - this.w.train.off[c] + 2 + i * 1.3, st.side * 3.4, .455, 0); q.hold(this.crates[i]); this.walkers.push({ p: q, t: .3 + i * 1.5, on: false, go: () => q.go([this.door(c, .15, 1.75, .455, st), this.door(c, .15, 1.38, .455, st)]), end: () => { q.hold(null); this.au.shovel(); n++; q.go([this.w.at(p, st.stop - this.w.train.off[c] - 3 - i, st.side * 3.3, .455)]) } }) } { const f = this.w.train.off[c], a = this.sim.s - f; this.w.override = { p: this.w.at(p, a + 7.5, st.side * 3.9, 2.0), t: this.w.at(p, a + .4, st.side * 1.8, 1.25), fov: 48 }; this.w.cut() } this.hold(() => n >= 3, () => { this.talk('go'); this.talk('storm') })
  }
  private unloadMed(st: Station) { const c = this.w.train.cars.findIndex(q => q.name === '貨車'), p = PATHS[st.path]; if (c < 0) return; for (let i = 0; i < 2; i++) { const q = this.person([5, 2][i], p, st.stop, 0, .455, 0); q.g.position.copy(this.door(c, .15, 1.4, .455, st)); q.g.visible = false; q.hold(this.crates[i]); this.walkers.push({ p: q, t: 1.6 + i * 1.8, on: false, go: () => { q.g.visible = true; q.go([this.door(c, .15, 2, .455, st), this.w.at(p, st.stop - 14 + i * 2, st.side * 3.6, .455)]) } }) } }
  /** 停站鏡頭：站在月台看上下車／會車 */
  private platform(st: Station, meet: boolean) { const p = PATHS[st.path], c = Math.max(this.coachAt(), 1), S = this.sim.s, sd = st.side, o = this.w.train.off[c]; this.w.override = meet ? { p: this.w.at(p, S + 10, sd * .9, 3.1), t: this.w.at(p, S - 8, -sd * 2.4, 1.3), fov: 52 } : { p: this.w.at(p, S - o + 12, sd * 3.9, 2.15), t: this.w.at(p, S - o + 1.5, sd * 1.7, 1.35), fov: 50 } }
  /* ───── 市集列車：靠站擺攤 ───── */
  private stall: Stall | null = null; private guests = [0, 0]; private wares: Partial<Record<Good, THREE.Object3D>> = {}; private leavers: Person[] = []; private vends = 0
  private ware(g: Good) { let o = this.wares[g]; if (!o) { const k = new Kit(); good(k, g, 'paint'); o = this.wares[g] = k.build(this.w.tr.M, false) } const q = o.clone(); q.scale.setScalar(1.25); return q }
  private vend(st: Station) {
    const w = this.w, u = this.ui, c = w.train.cars.findIndex(q => q instanceof MarketCar), sd = st.side * this.sim.facing, pos = (z: number, x: number, y = .455) => V(x * sd, y, z).applyMatrix4(w.train.cars[c].m), H = V(), /* 三個位置都避開遮陽棚的柱子 */ SL = [-2.07, -.88, .1], nth = this.vends++, first = (!this.save.got.includes('market') && nth === 0) || !this.did('sell'), q = rng(977 + nth * 31 + (this.save.runs % 997))
    u.stopMeter(null, null); u.root.classList.add('chase', 'vend'); w.override = { p: pos(-.62, -.42, 2.0), t: pos(-.88, 2.2, 1.6), fov: 57 }; w.cut(); const kinds = GOODS.slice(0, first ? 3 : nth === 0 ? 4 : 5), n = first ? 6 : 8; this.guests[1] += n; this.leavers = []
    for (const f of this.folk) if (f.path === PATHS[st.path] && Math.abs(f.s - st.stop) < 30) f.p.g.visible = false
    this.stall = new Stall(u.root, {
      guest: (s, i) => { const p = this.person([0, 3, 2, 1, 5, 4][i % 6], PATHS[st.path], st.stop, 0, .455, 0), far = i % 2 ? 1 : -1; p.g.position.copy(pos(SL[s] - 2.6 + far * .8, 4.1)); p.dir = -Math.atan2(0, 1); p.pace = 2.3; p.go([pos(SL[s] - .5, 2.6), pos(SL[s], 1.86)]); return p },
      leave: (p, g) => { if (g) p.hold(this.ware(g)); p.pace = 1.7; const sg = p.g.position.distanceTo(pos(4, 1.86)) < 4 ? 1 : -1; p.go([pos(-.85 + sg * 2.2, 3.1), pos(-.85 + sg * 9, 3.7)]); this.leavers.push(p) },
      head: (p, out) => { H.copy(p.g.position); H.y += 1.98; H.project(w.cam); if (H.z > 1) return null; out[0] = (H.x * .5 + .5) * VW; out[1] = (.5 - H.y * .5) * VH; return out },
      sold: (n2, x, y) => { this.gain(n2, amount => { this.au.coin(Math.min(5, 1 + (this.stall?.run ?? 1))); u.plus(amount, x, y) }); u.buzz(14) }, miss: () => { u.buzz([20, 40, 20]); this.au.clank(.25) }, hit: crew => { this.guests[0]++; if (crew) u.aid('sell'); else this.got('sell') },
    }, kinds, n, q, first)
  }
  private hold(end: () => boolean, fin: () => void, quiet = false) { this.dw = { t: 0, end, fin, quiet }; const u = this.ui; u.inp.reg = 0; u.inp.brake = 1; u.sync() }
  private arrive(st: Extract<Step, { k: 'stop' }>, err: number) {
    const s = this.sim, late = this.clk - st.par, a = Math.abs(err), acc = clamp(100 - Math.max(0, a - .6) * 11, 0, 100), pun = clamp(100 - Math.max(0, late) * 1.4, 0, 100); this.sc[2] += acc; this.sc[3]++; this.sc[4] += pun; this.sc[5]++; this.gain(Math.round(acc * .3), () => { if (a < 2.5) this.au.coin(a < .8 ? 5 : 2) }); this.redo = false; this.falls2 = 0; this.ui.pop([.8, 2.5, 6].map(q => a < q ? ICON.star : ICON.star0).join('')); this.au.bell(880, .12); s.u.fill(0); s.rev = s.facing
    const last = this.i === this.m.steps.length - 1, big = st.st.kind === 'main'; let done = () => this.walkers.every(q => !q.on && q.t > 900); if (st.load === 'off') { this.board(st.st, true); if (this.m.begin === 'med') { this.unloadMed(st.st); this.talk('med_ok') } } else if (st.load === 'cargo') { this.board(st.st, true); this.talk(this.m.job === 'mail' ? 'mail_ok' : this.m.job === 'log' ? 'log_ok' : 'clear_ok') } else if (st.load === 'stall') { this.vend(st.st); done = () => !this.stall || this.stall.done } else if (st.load !== 'meet') this.board(st.st, false); else { this.board(st.st, true); if (this.clk > st.par) this.talk('meet_late'); else this.talk('meet_ok'); const d0 = done; done = () => d0() && (!this.oppOn || this.oppS < st.s - 50) }
    if (st.load !== 'stall') this.platform(st.st, st.load === 'meet'); this.hold(() => done(), () => { if (this.stall) { this.stall = null; this.ui.root.classList.remove('chase', 'vend') } if (last) { this.i++; this.finish(); return } this.advance(); this.clk = 0; this.point(true); const m = this.folk.find(f => f.s === st.s - 5); if (m) { m.p.wantWave = 1; this.walkers.push({ p: m.p, t: 8, go: () => { m.p.wantWave = 0 }, on: false }) } this.ui.big('發車') }, st.load === 'stall'); void big
  }
  /* 同一支汽笛的不同用途分開教。第一次要在有效範圍內拉住，司爐僅放行這次。 */
  private hornRule = ''
  private lastHorn = ''
  private signalStopped(d: number) { return d < 70 && Math.abs(this.sim.v) < .12 }
  private hornTime = 0
  private hornCleared(rule: string, urgent: boolean) {
    if (this.auto || this.did(rule)) return this.sim.whistle > .3
    if (this.lastHorn !== rule) this.cordT = 0
    this.hornRule = rule
    this.hint('cord')
    if (this.held?.k === 'whistle' && this.sim.whistle > .3) return true
    if (this.ui.cordDown && this.cordT >= (rule === 'spur' ? .5 : .45) && this.sim.whistle > .3) { this.got(rule); return true }
    if (urgent) this.must = 'cord'
    return false
  }
  /** 同一對推桿在彎道、落石、齒軌、運木時有不同的安全速度。已經夠慢就不要求多按。 */
  private speedRule = ''; private speedStart = 0
  private speedLesson(rule: string, v: number, target: number) {
    if (this.auto) return
    const I = this.ui.inp
    if (v <= target) {
      if (this.speedRule === rule && Math.max(this.mine.regDown ?? -99, this.mine.brkUp ?? -99) >= this.speedStart && this.speedStart > this.crewT) this.got(rule)
      if (this.speedRule === rule) this.speedRule = ''
      return
    }
    const k = I.reg >= .06 ? 'regDown' : 'brkUp'
    if (k === 'brkUp' && I.brake >= .4) return
    this.hint(k)
    if (this.did(rule) || this.rested.has(rule)) return
    if (this.speedRule !== rule) this.speedStart = this.T
    this.speedRule = rule
    this.needB = .4
    this.must = k
  }
  /* ───── 事件 ───── */
  private event(e: Evt): Ev | null {
    const w = this.w, G = this, u = this.ui, base = { e, haz: true, done: false }
    if (e.k === 'cross') { const c0 = w.tr.crossing, P0 = e.p ?? A, c = { ...c0, s: P0 === A ? c0.s : A.len - c0.s }; let whi = 0, bt = 0, arm = 0, res = 0; const o: Ev = { ...base, s: c.s, p: P0, haz: false, upd: dt => { const d = c.s - G.front, on = d < 210 && c.s > G.rear - 10; if (on || arm || !bt) { arm = damp(arm, on ? 1 : 0, 1.6, dt); if (!on && arm < .0001) arm = 0; for (const q of c.arms) q.rotation.z = -q.userData.e * 1.4 * (1 - arm); for (let i = 0; i < c.lights.length; i++) c.lights[i].emissiveIntensity = on && (Math.floor(G.T * 2.4) + i) % 2 ? 9 : 0; if (!on) bt = -1 } if (on && (bt -= dt) < 0) { bt = .42; if (d > -30) G.au.bell(1040, .1 * clamp(1.2 - Math.abs(d) / 220)) } const cow = G.T < G.herd; if (d < 180 && d > 20 && res === 0 && !cow) { G.talk('cross'); G.hint('cord') } if (!res && d < 180 && d > 0 && !cow && G.hornCleared('cross', d < 55)) whi += G.hornRule ? .46 : dt; if (whi > .45 && !res) { res = 1; G.bonus(20); G.talk('cross_ok') } if (d < 0 && !res) { res = 2; G.sc[1] -= 8; G.talk('cross_no') } if (!on && d < 0) o.done = true }, off: () => { for (const q of c.arms) q.rotation.z = -q.userData.e * 1.4; c.lights.forEach(l => { l.emissiveIntensity = 0 }) } }; return o }
    if (e.k === 'animal') {
      let L: Animal[] = [], st = 0, whi = 0, gone = 0; const h = w.ground(e.p, e.s); const o: Ev = { ...base, s: e.s, p: e.p, upd: dt => {
        const d = e.s - G.front; if (!L.length && d < 340) { const R = rng(e.s); for (let i = 0; i < e.n; i++) { const a = new Animal(e.kind, h), q = w.at(e.p, e.s + 3 + i * 2.6, (R() - .5) * 1.5); a.x = q.x; a.z = q.z; a.dir = R() * 6.28; a.t = R() * 9; w.sc.add(a.g); L.push(a) } } for (const a of L) a.update(dt); if (d < 185 && st === 0) { st = 1; G.talk(e.kind === 'deer' ? 'deer' : 'goat', 25, true) } if (st === 1) G.hint('cord'); if (st < 2 && d < 190 && G.hornCleared('animal', d < 85)) whi += G.hornRule ? .46 : dt; const near = d < 14 + Math.abs(G.sim.v) * 1.5
        if (st < 2 && L.length && (whi > .3 || near)) { const good = whi > .3; st = 2; const th = e.p.at(e.p.th, e.s); const L2 = w.at(e.p, e.s, -7), R2 = w.at(e.p, e.s, 7), y0 = e.p.at(e.p.y, e.s), sd = Math.abs(w.hf.height(L2.x, L2.z) - y0) < Math.abs(w.hf.height(R2.x, R2.z) - y0) ? -1 : 1; L.forEach((a, i) => a.scare(th + sd * (1.15 + i * .14), (good ? .15 : .02) + i * (good ? .28 : .1))); e.kind === 'deer' ? G.au.bark() : G.au.bleat(); if (good) { G.bonus(30); G.talk('anim_ok') } else { G.sc[1] -= 10; G.sc[0] -= 6; G.talk('anim_near', 5, true) } o.haz = false } if (st === 2 && (gone += dt) > 11) { o.done = true; o.off!() }
      }, off: () => { for (const a of L) { w.sc.remove(a.g); a.rig.mesh.skeleton.dispose() } L = [] } }; return o }
    if (e.k === 'fog') { const o: Ev = { ...base, haz: false, s: e.a, p: e.p, upd: () => { const f = G.front, on = f > e.a && f < e.b; w.env.extraFogT = on ? .02 : 0; if (on) G.talk('fog', 999); if (f > e.b + 10) o.done = true }, off: () => { w.env.extraFogT = 0 } }; return o }
    if (e.k === 'slick') { const o: Ev = { ...base, haz: false, s: e.a, p: e.p, upd: () => { const f = G.front; G.slick = f > e.a && f < e.b; if (f > e.a - 70) G.talk('leaf', 999); if (G.slick && !G.sim.sand && G.sim.sandLeft > .2 && G.sim.slip > .1) G.hint('sand'); if (f > e.b) { o.done = true; G.slick = false } }, off: () => { G.slick = false } }; return o }
    if (e.k === 'signal') {
      let st = 0, who: Person | null = null, t = 0, wh = 0; const sg = this.sig; sg.set('dark'); const spot = w.at(e.p, e.s + 5, -2.5); spot.y = Math.max(w.hf.height(spot.x, spot.z), spot.y - .5); const o: Ev = { ...base, s: e.s, p: e.p, upd: dt => {
        const d = e.s - G.front; if (!who && d < 330) { who = G.person(4, e.p, e.s + 6, -6.2, 0, 0); who.g.position.y = w.hf.height(who.g.position.x, who.g.position.z) } if (d < 270) G.talk('sig', 999); if (st === 0) G.slow(d - 10); if (st < 2) {
          st = G.signalStopped(d) ? 1 : 0
          if (st === 1) G.hint('cord')
          else if (d < 70 && G.kmh < 9) G.hint(G.ui.inp.reg >= .06 ? 'regDown' : 'brkUp')
          if (st === 1 && G.hornCleared('signal', true)) wh += G.hornRule ? .46 : dt
          else wh = 0
          if (wh > .35) { st = 2; o.waitingFlag = true; G.ghostK = G.must = ''; t = 0; who?.go([spot]) }
        }
        if (st === 2) { t += dt; if (who?.done && t > 1.2) { st = 3; t = 0; const f = G.flag; who.rig.b.a2R.add(f); f.position.set(0, -.3, -.05); f.rotation.set(0, 0, -1.6); who.wantWave = 1; who.dir = e.p.at(e.p.th, e.s) + Math.PI; G.talk('sig_ok', 5, true); G.bonus(40); o.haz = false } } if (st === 3) { t += dt; if (who) who.dir = damp(who.dir, e.p.at(e.p.th, e.s) + Math.PI, 3, dt); if (d < -40) { o.done = true; sg.set('green') } } if (st < 3 && d < -4) G.fail('signal')
      }, off: () => { sg.set('green') } }; return o }
    if (e.k === 'rock') {
      type R = { s: number, x: number, r: number, t: number, d: number, a: THREE.Vector3, b: THREE.Vector3, rot: number, out: number, y: number }; const L: R[] = []; let st = 0, tk = 0; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), ax = V(1, .2, 0).normalize(), rm = this.rockM; const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: dt => {
        const d = e.s - G.front; if (st === 0 && d < 165) { st = 1; o.haz = true; const l = w.at(e.p, e.s, -10), r = w.at(e.p, e.s, 10), sd = w.hf.height(l.x, l.z) > w.hf.height(r.x, r.z) ? -1 : 1, q = rng(31); for (let i = 0; i < 9; i++) { const rr = .22 + q() * .3 + (i < 2 ? .16 : 0), s = e.s + q() * 7, x = i < 5 ? (q() - .5) * 1.7 : sd * (1.6 + q() * 1.6), a = w.at(e.p, s + q() * 4 - 2, sd * (10 + q() * 5)); a.y = w.hf.height(a.x, a.z) + 1; const b = w.at(e.p, s, x); b.y = Math.abs(x) < 1.3 ? b.y - .16 + rr * .7 : w.hf.height(b.x, b.z) + rr * .4; L.push({ s, x, r: rr, t: -i * .13, d: 1.35 + q() * .5, a, b, rot: q() * 6, out: 0, y: b.y }) } rm.visible = true; rm.count = L.length; G.talk('rock', 999, true); G.w.shake = 1.6; G.au.thunder(.6) }
        if (st) { let on = 0, hit = false; const F = G.front, v = Math.abs(G.sim.v); if (o.haz && (G.speedRule === 'rock' || d < (v * v - 6) / .74 + 12)) G.speedLesson('rock', v, 2.7); L.forEach((k, i) => { if (k.t < k.d) { const t0 = k.t; k.t += dt; const t = clamp(k.t / k.d), P = k.a.clone().lerp(k.b, t * (.55 + .45 * t)); P.y = lerp(k.a.y, k.b.y, t * t) + Math.abs(Math.sin(t * 8)) * (1 - t) * 1.1; k.rot += dt * 9 * (1 - t * .6); M.compose(P, Q.setFromAxisAngle(ax, k.rot + i), V(k.r, k.r, k.r)); if (t0 < k.d && k.t >= k.d) { G.au.rock(.35 + k.r); G.w.shake = Math.max(G.w.shake, k.r * 1.6); for (let j = 0; j < 3; j++) w.puffs.add(P.x, P.y, P.z, (Math.random() - .5) * 2, .8, (Math.random() - .5) * 2, { life: 1.4, s0: .3, s1: 1.7, a: .4, col: [.5, .45, .38] }) } } else {
          if (Math.abs(k.x) < 1.15) { on++; if (F > k.s - k.r) { if (v > 4.4 && G.st === 'drive') { G.fail('rock'); return } hit = true; if (tk <= 0) { tk = .25; G.au.rock(.25 + v * .1); G.w.shake = Math.max(G.w.shake, .5) } k.s = F + k.r; k.x += (Math.sign(k.x) || 1) * v * dt * (.16 + k.r * .2); k.rot += v * dt / k.r } } else if (k.out < 1 && Math.abs(k.x) < 1.4) { k.out = Math.min(1, k.out + dt * 1.4) } const P = w.at(e.p, k.s, k.x + Math.sign(k.x) * k.out * 1.5); P.y = Math.abs(k.x) < 1.15 ? P.y - .16 + k.r * .7 : k.out > 0 && k.out <= 1 && Math.abs(k.x) < 1.4 ? lerp(P.y - .16 + k.r * .7, w.hf.height(P.x, P.z) + k.r * .4, k.out) : k.y; M.compose(P, Q.setFromAxisAngle(ax, k.rot + i + k.out * 3), V(k.r, k.r, k.r)) } rm.setMatrixAt(i, M) }); rm.instanceMatrix.needsUpdate = true; tk -= dt; G.pushing = hit
          if (st === 1 && v < 2.7 && d < 60) { st = 2; G.talk('rock_push', 999, true) } if (st < 3 && on === 0 && L.every(k => k.t >= k.d)) { st = 3; G.pushing = false; o.haz = false; G.bonus(60); G.talk('rock_ok'); if (G.m.id === 'm3') { /* 路通了，雨也小了：雲縫透光 */ w.env.set('rift', false, .3); w.env.rainT = .32; G.nightT = .25; G.wetT = .55; G.bolts = 0 } } if (d < -120) { o.done = true; o.off!() } }
      }, off: () => { rm.visible = false; G.pushing = false } }; return o }
    if (e.k === 'cow') return this.cows(e, base); if (e.k === 'bend') return this.curve(e, base); if (e.k === 'tree') return this.tree(e, base); if (e.k === 'bag') return this.post(e, base)
    if (e.k === 'cornice' || e.k === 'ice' || e.k === 'glow' || e.k === 'ava' || e.k === 'fest') return this.winter(e, base)
    if (e.k === 'clear') { const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: () => { const f = G.front; if (f > e.s && f < 4000) { if (!w.env.seaOn) { w.env.seaOn = true; w.env.rainT = .3; G.bolts = 0 } if (f > e.s + 130 && w.env.rainT) { w.env.set('dawn'); w.env.rainT = 0; G.wetT = .1; G.nightT = 0; G.birds = .7; G.au.play('dawn', 4) } if (f > 2620) { o.done = true; G.talk('sun', 999, true); if (!G.fast) u.big('雲海日出') } } } }; return o }
    if (e.k === 'runaway') {
      let st = 0, wh = 0, t = 0; const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: dt => {
        const f = G.front, S = G.sim, q = G.tv.set(1, .5, 4.6).applyMatrix4(w.train.cars[0].m); if (st === 0 && f > e.s) { st = 1; S.airFail = true; S.brake = 0; u.inp.brake = 0; u.inp.reg = 0; u.sync(); u.el.brk.classList.add('hide'); u.el.hand.classList.remove('hide'); G.au.burst(1800, .3, 2.6, .8, 'highpass', .003, .4); G.au.rock(.7); w.shake = 1.5; G.talk('burst', 999, true); G.au.play('runaway', .5); u.big('煞車失靈'); u.buzz([80, 50, 120]); G.point() } if (st) t += dt; if (st >= 1 && t < 3.5) for (let i = 0; i < 2; i++) w.puffs.add(q.x, q.y, q.z, (Math.random() - .5) * 3, 1, (Math.random() - .5) * 3, { life: .9, s0: .15, s1: 1.4, a: .5 }); if (st >= 1 && S.reg > .02) { S.reg = 0 } if (st >= 1 && st < 4 && Math.abs(S.v) > 8.4) { if (!u.inp.hand) { if (S.handHeat < .45) G.hint('hand') } else if (Math.abs(S.v) > 11 && !u.inp.sand && S.sandLeft > .05) G.hint('sand') } if (S.handHeat > .72) G.talk('heat', 14)
        if (st === 1 && f > 2060) { st = 2; G.talk('spur', 999, true) } if (st === 2) { G.hint('cord'); if (G.hornCleared('spur', SPUR_AT - S.s < 65)) wh += G.hornRule ? .51 : dt; if (wh > .5) { st = 3; G.talk('spur_ok', 999, true); G.au.ratchet(); G.au.clank(.6); G.bonus(80) } } if ((st === 2 || st === 3) && S.s > SPUR_AT - 6 && S.path === DN) { if (st === 3) { S.swapPath(SPUR); st = 4 } else if (S.s > SPUR_AT + 30) G.fail('runaway') }
        if (st === 4) { let n = 0; for (const x of S.q) if (x * S.facing > SAND_FROM) n++; S.drag = n ? 1.7 * Math.min(1, n / 2) : 0; if (n && Math.abs(S.v) > .5) { w.shake = Math.max(w.shake, clamp(Math.abs(S.v) / 7) * 1.4); if (Math.random() < .8) for (const sd of [-1, 1]) { const g = V(sd * .6, .1, -2.6).applyMatrix4(w.train.cars[0].m); w.puffs.add(g.x, g.y, g.z, (Math.random() - .5) * 2 + sd, 1.6, (Math.random() - .5) * 2, { life: 1.5, s0: .3, s1: 2.6, a: .5, col: [.7, .58, .4] }) } if (Math.random() < .3) G.au.burst(500, .5, .4, .3, 'lowpass') } }
      } }; return o }
    return null
  }
  /** 牛站在軌道上：不鳴笛牠不走。車會自己停在牠前面，撞不到，也不算失敗 */
  private cows(e: Extract<Evt, { k: 'cow' }>, base: { e: Evt, haz: boolean, done: boolean }): Ev {
    const w = this.w, G = this, h = w.ground(e.p, e.s), kind = has('buffalo') ? 'buffalo' : 'goat', th = e.p.at(e.p.th, e.s); let L: Animal[] = [], st = 0, whi = 0, wait = 0, gone = 0, self = false; const C = w.at(e.p, e.s, 0), focus = w.at(e.p, e.s + 1, 0), y0 = e.p.at(e.p.y, e.s), hd = (x: number) => { const q = w.at(e.p, e.s, x); return Math.abs(w.hf.height(q.x, q.z) - y0) }, sd = e.sd ?? (hd(-7) < hd(7) ? -1 : 1), off = (a: Animal) => Math.abs((a.x - C.x) * Math.cos(th) + (a.z - C.z) * Math.sin(th))
    let poseTime = 0
    const o: Ev = { ...base, s: e.s, p: e.p, upd: dt => {
      const d = e.s - G.front, v = Math.abs(G.sim.v); if (!L.length && d < 340) { const R = rng(e.s); for (let i = 0; i < e.n; i++) { const a = (G.m === MISSIONS[0] && G.firstHerd.pop()) || new Animal(kind, h), q = w.at(e.p, e.s + 1.2 + i * 1.5, (i - (e.n - 1) / 2) * 1.5 - sd * .3); a.x = q.x; a.z = q.z; a.dir = th + sd * (1.35 + R() * .5) + (i === 1 ? Math.PI : 0); a.t = R() * 9; a.pace = kind === 'goat' ? 4 : 2.5; if (i === e.n - 1 && e.n > 2) a.g.scale.setScalar(.64); a.rig.slow = true; w.sc.add(a.g); L.push(a) } }
      // 遠處站定的牛群只需更新呼吸和抬頭。鳴笛後逐格跑開，碰撞與等待仍逐格判斷。
      poseTime += dt
      if (!dt || st >= 2 || d < 40 || poseTime >= (d > 80 ? 1 / 15 : 1 / 30) - .0001) {
        for (const a of L) a.update(poseTime)
        poseTime = 0
      }
      if (d < -4 && st < 3) { st = 3; o.haz = false; gone = 0; G.back0 = 0 } /* 已經過去了就不再管 */
      if (st === 0 && d < 122) { st = 1; G.au.moo(.5); G.talk('cow', 25, true); for (const a of L) { a.state = 'alert'; a.delay = 1e9 } /* 抬頭看火車 */ }
      if (st > 0 && st < 3 && d < 112 && d > 3) { const q = w.poi; q.n = 1; q.side = -sd; q.p.copy(focus); q.p.y += .9 } if (st === 1) { G.herd = G.T + 1; const know = G.did('cord') && G.did('cow'), able = know && G.did('brkUp'); if (know && (v < 6 || d < 95)) G.asked = G.T; G.hint('cord'); if (G.hornCleared('cow', d < v * 3.5 + 16)) whi += G.hornRule ? .46 : dt; /* 都學會了才幫忙停、幫忙拉；沒學會就讓時間停在這裡，等他自己拉 */ if (able) G.stopAt(d - 7); else if (d < v * 3.5 + 16) G.must = 'cord'; if (d < 26 && v < 2) wait += dt; if (!G.hornRule && wait > (able ? 3 : 40) /* 還不會的多等一會兒，但不會永遠擋在這裡 */ && !G.held) { self = true; G.held = { k: 'whistle', t: 1.1 }; G.ui.aid('cord') } if (whi > .3) { st = 2; L.forEach((a, i) => { a.state = 'alert'; a.delay = .1 + i * .35; a.wantDir = th + sd * (1.5 + (i - 1) * .16) }); G.au.moo(); setTimeout(() => G.au.moo(.7, 1.5), 500); if (!self && G.T - G.crewT > 3) G.bonus(30); G.talk('anim_ok') } }
      if (st === 2) { G.herd = G.T + 1; gone += dt; if (L.every(a => off(a) > 3.1)) { st = 3; o.haz = false; if (G.back0 > 0) { G.back0 = 0; u0.nudge('brake', 0); u0.nudge('reg', Math.max(.6, u0.inp.reg)); u0.regrip(); G.au.ratchet(); G.au.clank(.3) } } else if (G.did('brkUp')) G.stopAt(d - 6) } if (st === 3 && ((gone += dt) > 16 || d < -90)) { o.done = true; o.off!() }
    }, off: () => { for (const a of L) { w.sc.remove(a.g); a.rig.mesh.skeleton.dispose() } L = []; G.back0 = 0 } }; const u0 = this.ui; return o
  }
  /** 牛擋在前面、正等著鳴笛：這時候點畫面任何地方都算拉汽笛 */ private asked = -9
  private tapToot = (e: PointerEvent) => { if (this.ui.frozen || this.st !== 'drive' || this.auto || this.T - this.asked > .25 || (e.target as HTMLElement).closest?.('#pause,#mini,#cord' + (Math.abs(this.sim.v) > 2 ? ',#reg,#brk' : ''))) return; /* 還在開的時候，拉桿就是拉桿 */ this.asked = -9; this.held = { k: 'whistle', t: .8 }; this.ui.buzz(20) }
  /** 前面 d 公尺一定要停住：來不及的時候遊戲自己收汽門、拉煞車 */
  /** 剛剛是遊戲幫忙減速的：過彎夠慢了，也由遊戲放開 */ private eased = false
  private stopAt(d: number) { const v = Math.abs(this.sim.v), I = this.ui.inp, D = Math.max(0, d), need = v * v / (2 * Math.max(.5, D)); if (this.auto || !(need > .5 || (this.back0 > 0 && D < 60))) return; if (!this.back0) { this.back0 = 1; this.au.clank(.3); this.ui.aid('brk'); for (const k of ['reg', 'brk']) this.ui.el[k].classList.add('auto') } /* 照著「還剩多遠就該多慢」開：太快就煞，太慢就給一點汽，慢慢靠過去 */ const t = Math.min(6.5, Math.sqrt(2 * .42 * D)), stop = D < 1.2; this.halt = stop ? 1 : v > t ? clamp((v - t) * .45 + .12, .1, 1) : v > t * .9 ? .04 : 0; this.creep = !stop && v < t * .8 ? .4 : 0; I.reg = this.creep; I.brake = this.halt; this.ui.sync() }
  /** 要減速的彎：黃牌子寫著多快。太快車廂就歪，乘客尖叫；剛剛好就加錢 */
  private firstSign?: THREE.Group
  private signFor(e: Extract<Evt, { k: 'bend' }>) {
    const mid = Math.min(e.a + 90, (e.a + e.b) / 2)
    return bendSign(Math.round(e.v * KM / 5) * 5, e.p.at(e.p.k, mid) > 0, this.w.tr.M)
  }
  private curve(e: Extract<Evt, { k: 'bend' }>, base: { e: Evt, haz: boolean, done: boolean }): Ev {
    const w = this.w, G = this, m = Math.min(e.a + 90, (e.a + e.b) / 2), R = e.p.at(e.p.k, m) > 0, s0 = e.a - 74, g = this.firstSign && MISSIONS[0].ev.includes(e) ? this.firstSign : this.signFor(e); g.rotation.y = -e.p.at(e.p.th, s0); { const x = R ? -2.7 : 2.7; g.position.copy(w.at(e.p, s0, x)); g.position.y = Math.max(w.hf.height(g.position.x, g.position.z), g.position.y - .5) } w.sc.add(g); let top = 0, cry = 0, n = 0, st = 0
    this.sim.bend = { p: e.p, a: e.a, b: e.b, v: e.v }; const o: Ev = { ...base, haz: false, s: e.a, p: e.p, upd: dt => {
      const f = G.front, d = e.a - f, S = G.sim, v = Math.abs(S.v); g.visible = d < 330 && d > -160; if (d < 190 && f < e.b && (G.speedRule === 'bend' || (d > 0 && v * v - e.v * e.v > 2 * .42 * (d - 24)))) G.speedLesson('bend', v, e.v * 1.04); if (d < 190 && f < e.b && G.T > G.herd && v < e.v * .93 && G.ui.inp.brake > .08) { if (G.eased) { G.eased = false; G.ui.nudge('brake', 0); G.ui.nudge('reg', Math.max(.35, G.ui.inp.reg)); G.ui.regrip(); G.au.ratchet() } else G.hint('brkDown') } if (d < 0 && f < e.b) { st = 1; top = Math.max(top, S.over); if ((cry -= dt) < 0 && S.over > 1.1) { cry = 2.1; n++; G.au.scream(); G.ui.buzz([40, 30, 60]) } if (S.over > 1.12 && Math.random() < .7) { const c = w.train.cars[1 + Math.floor(Math.random() * (w.train.cars.length - 1))], q = V(R ? -.45 : .45, .06, (Math.random() - .5) * 5).applyMatrix4(c.m); w.puffs.add(q.x, q.y, q.z, (Math.random() - .5) * 2, 1.4 + Math.random() * 1.6, (Math.random() - .5) * 2, { life: .5, s0: .07, s1: .02, a: 1, col: [1, .5 + Math.random() * .3, .16], add: 1, buoy: -9, drag: .4 }) } }
      if (st === 1 && G.rear > e.b) { st = 2; if (!n) G.bonus(20) } if (d < -400) { o.done = true; o.off!() }
    }, off: () => { w.sc.remove(g); if (g !== G.firstSign) g.traverse(q => { const m = q as THREE.Mesh; if (m.isMesh) m.geometry.dispose() }); if (G.sim.bend?.a === e.a) G.sim.bend = null } }; return o
  }
  /** 雪山線的路上 */
  private winter(e: Extract<Evt, { k: 'cornice' | 'ice' | 'glow' | 'ava' | 'fest' }>, base: { e: Evt, haz: boolean, done: boolean }): Ev {
    const w = this.w, G = this, u = this.ui; let st = 0, t = 0, fest: THREE.Object3D | null = null, shot = false; const at = (s: number, x: number, y: number) => w.at(e.p, clamp(s, 0, e.p.len), x, y).clone()
    if (e.k === 'cornice' || e.k === 'ice') { const o: Ev = { ...base, s: e.s, p: e.p, upd: () => { const d = e.s - G.front; if (d < 5) { o.done = true; o.haz = false } else if (e.k === 'ice' && d < 75 && !st) { G.hint('cord'); if (G.hornCleared('ice', d < 42)) { st = 1; o.haz = false } } } }; return o }
    if (e.k === 'glow') { const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: () => { if (G.front < e.s) return; o.done = true; /* 出洞口：一瞬間白光，然後是雲上的大晴天 */ w.env.season(0, [1, 0, 0], false); w.env.rainT = 0; w.env.set('alpine', true); w.env.flash = 1.1; G.au.play('dawn', 2); G.au.bell(1175, .1); G.au.bell(1568, .08, .15); if (!G.fast) u.big('雲上') } }; return o }
    if (e.k === 'fest') { const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: dt => {
      const f = G.front; if (!st && f > e.s - 40 && w.env.cur.stars! < .5) { w.env.season(1, [1, 0, 0], true); w.env.set('snownight', true); G.nightT = G.night = 1; w.aim = -8; w.lampK = .5; const q = stopOf('cy', DD); fest = lanterns(w, DD, q.stop - 62, q.stop + 30); w.sc.add(fest); for (let i = 0; i < 7; i++) G.person([0, 3, 2, 1, 5, 0, 3][i], DD, q.stop - 2 - i * 4.2, q.side * (3.3 + (i % 2) * .6), .455, DD.at(DD.th, q.stop) - q.side * Math.PI / 2).wantWave = 1 } if (st && G.dw) { const q = stopOf('cy', DD), k = clamp(G.dw.t / 9); w.override = { p: at(q.stop + 14 + k * 3, q.side * 3.4, 2.5 + k * .8), t: at(q.stop - 24, q.side * .4, 8.5 + k * 3.5), fov: 64 }; if (!shot) { shot = true; w.cut(); u.root.classList.add('chase'); G.snow.boom = [at(q.stop - 78, -30, 0), at(q.stop - 96, 0, 0), at(q.stop - 82, 32, 0)] } } if (!st && f > 1682) { st = 1; w.aim = -27; w.lampK = 1; G.snow.fest = 60; const q = stopOf('cy', DD); G.snow.boom = [at(q.stop + 40, 34, 0), at(q.stop + 60, -30, 0), at(q.stop + 95, 10, 0)]; const P = at(1684, 0, 1.4); for (let i = 0; i < 46; i++) w.puffs.add(P.x + (Math.random() - .5) * 3, P.y + Math.random() * 2, P.z + (Math.random() - .5) * 3, (Math.random() - .5) * 12, Math.random() * 6, (Math.random() - .5) * 12, { life: 1.6, s0: .7, s1: 3.8, a: .7, col: [.93, .96, 1.02], buoy: -1.4 }); w.shake = 1.8; G.au.rock(1); u.buzz([60, 30, 120]); G.au.play('home', 1); G.bonus(100) } if (st && (t += dt) > 1.4 && st < 2) { st = 2; for (const [a, b] of [[523, 0], [659, .16], [784, .32], [1046, .5]]) G.au.bell(a, .16, b) } }, off: () => { if (fest) { w.sc.remove(fest); fest.traverse(q => (q as THREE.Mesh).geometry?.dispose()); fest = null } } }; return o }
    /* 雪崩：先看到山上那片雪滑下來，再換成從車頭前面往後看，邊逃邊噴 */ let look = V(), hi = V(); const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: dt => {
      const f = G.front, S = G.snow, s = G.sim; if (st) t += dt
      if (st === 0 && f > e.s) { st = 1; const l = at(G.rear - 60, -60, 0), r = at(G.rear - 60, 60, 0); hi = w.hf.height(l.x, l.z) > w.hf.height(r.x, r.z) ? l : r; hi.y = w.hf.height(hi.x, hi.z); G.cruise = 9; G.au.thunder(.1); G.au.rock(1); u.buzz([80, 60, 80, 60, 160]); w.shake = 2; G.au.play('runaway', .6); S.start(e.p, G.rear); S.ava = Math.max(2, G.rear - 78); /* 從雪崩前一點點接：退出再回來，還是從這裡開始逃 */ G.point(false, G.sim.s - (f - e.s) - 3); w.cut(); u.root.classList.add('chase') }
      if (st === 1) { /* 第一眼：車在前景，後面整片雪煙壓過來 */ const k = ss(0, 1.8, t); w.override = { p: at(f + 13 + k * 3, 3.4, 3.2 + k * 1.4), t: look.copy(at(G.rear - 14, 0, 4)), fov: 50 }; if (t > 1.8) { st = 2; G.cruise = 11.2; if (!G.fast) u.big('快逃') } }
      if (st === 2) { const d = e.e - f, x = 3.6; w.override = { p: at(Math.min(f + 14, e.e + 12), d < 22 ? x * clamp(d / 22) : x, d < 22 ? 2.6 + clamp(d / 22) * 1.8 : 4.4), t: at(G.rear - 5, -1.2, 2.4), fov: 54 }; if (S.ball() && (!S.finger || S.lock?.pos !== S.ball()) && (!G.seen.includes('ava') || G.calm > 5 || G.T - G.aimT > 6)) G.ghostK = 'aim'; if (S.gap < 2.5) { G.fail('snow'); return } if (f > e.e + 6) { st = 3; t = 0; G.unaim(); w.override = null; w.cut() } }
      if (st === 3) { /* 進洞：回頭看洞口被雪封住 */ w.override = { p: at(f - 6, 1.2, 3.1), t: at(e.e - 4, 0, 2), fov: 58 }; G.cruise = 8; if (G.rear > e.e + 8 && t > .4 && t < 50) { t = 50; const P = at(e.e + 1, 0, 1), D = at(e.e + 30, 0, 1).sub(P).normalize(); S.slam(P, D); S.stop(); w.shake = 2.6; G.au.rock(1); G.au.thunder(.05); u.buzz([160, 60, 60]); G.sc[4] += 0 } if (t > 51.9) { st = 4; o.done = true; G.cruise = 0; w.override = null; w.cut(); G.bonus(80); G.nightT = .6; G.au.play('mist', 2); u.root.classList.remove('chase'); u.inp.reg = .5; u.inp.brake = 0; u.sync(); /* 逃過了就是逃過了 */ G.point(false, G.sim.s) } }
    } }; return o
  }
  private unaim() { this.snow.aim(0, 0, false); this.ui.aim(0, 0, 0, 0) }
  /** 噴雪：準星、第一次的手勢、太深太快的提醒、齒軌的聲音 */
  /** 開的是雪犁車（除雪班、補給班，還有雪山市集）：要鏟雪、噴雪 */ get plow() { return this.m.kinds[0] === 'plow' }
  private plough(dt: number, v: number) {
    const w = this.w, S = this.snow, s = this.sim, u = this.ui, I = u.inp; this.numb = Math.max(0, this.numb - dt); s.snow = this.snowDrag = S.update(dt, s.path, this.front, this.rear, v * Math.sign(s.v * s.facing || 1), this.hornRule === 'ice' && !this.did('ice') && this.held?.k !== 'whistle' ? 0 : s.whistle, this.auto, /* 噴過雪人（雪球）以後，才由司爐幫忙瞄 */ this.fresh && this.seen.includes(this.cruise ? 'ava' : 'aim'), this.fresh && this.did('ledge'))
    { /* 真的做成了才算學會：雪人堆滿、雪簷噴掉、雪球打碎 */ const q = S.lock as { fill?: number, hp?: number, assisted?: boolean } | null, got = (k: string) => { if (this.seen.includes(k) || this.auto) return; this.seen.push(k); store(this.save); u.good(); this.au.bell(1318, .1) }; if (S.finger && q && !q.assisted) { if (q.fill !== undefined || this.cruise) this.aimT = this.T; if (q.fill === undefined &&  (q.hp ?? 1) <= 0) got(this.cruise ? 'ava' : 'x:ledge') } if (S.made !== this.madeN) { this.madeN = S.made; /* 這一個全程由玩家噴滿才算 */ if (!this.auto && S.made && S.own) got('aim') } S.known = this.seen.includes('aim') } const V0 = this.tv; if (S.finger) { const q = S.lock as { fill?: number, hp?: number, pos: THREE.Vector3 } | null; if (q) S.px(V0.copy(S.want), V0); u.aim(q ? V0.x : S.finger[0], q ? V0.y : S.finger[1], q ? q.fill ?? 1 - (q.hp ?? 1) : 0, q ? 2 : 1) } else u.aim(0, 0, 0, 0)
    /* 快到站、開太快、雪太重的時候，先教煞車 */ const st = this.step, busy = s.over > 1 || S.strain > 1.02 || (st.k === 'stop' && st.p === s.path && st.s - s.s < v * v / .84 + 40), old = this.calm > 5 || this.T - this.aimT > 8 /* 一直沒噴到 */
    const drift = this.cruise ? null : S.drift()
    if (!this.auto && S.flow > .3 && !this.ghostK && !this.cruise && !busy) {
      // 先決定最急的目標，再看手指有沒有對準。噴對雪簷時不能改叫他去噴旁邊的雪人。
      const led = old || !this.did('ledge') ? drift : null
      const f = !led && (old || !this.seen.includes('aim')) ? S.next() : null
      const target = led ?? f
      if (target && !(S.finger && S.lock?.pos === target.pos)) {
        S.px(V0.copy(target.pos).setY(target.pos.y + (f ? f.top * .5 : 0)), V0)
        if ((this.aimN = (this.aimN + 1) % 6) === 0) this.aimOk = V0.z < 1 && inAim(V0.x) && document.elementFromPoint(V0.x, V0.y)?.id === 'c'
        if (this.aimOk && V0.z < 1 && inAim(V0.x)) {
          u.ax = V0.x; u.ay = V0.y; this.ghostK = 'aim'; this.led = !!led; this.aimTarget = target.pos
        }
      }
    }
    if (this.ghostK === 'aim' && !this.cruise && !S.crew && !(this.led ? this.did('ledge') : this.seen.includes('aim'))) this.must = 'aim'
    if (this.ghostK === 'aim' && this.cruise) {
      const b = this.aimTarget = S.ball()
      if (b) { S.px(V0.copy(b), V0); u.ax = V0.x; u.ay = V0.y }
      if (!b || V0.z >= 1 || !inAim(u.ax) || u.ay <= 0 || u.ay >= VH || document.elementFromPoint(u.ax, u.ay)?.id !== 'c') this.ghostK = ''
      else if (!this.seen.includes('ava') && S.reach(b)) this.must = 'aim'
    }
    if (this.ghostK === 'aim' && S.crew && S.crewTarget !== this.aimTarget) S.crew = 0
    if (!this.cruise) { const f = drift && (this.led || (S.finger && S.lock?.pos === drift.pos)) ? drift : S.next() ?? drift; if (f) { const q = w.shoot; q.p.copy(f.pos).y += 1.6; q.side = f.side; q.n = 1; q.hold = !!S.finger } }
    if (S.strain > 1.02 && !this.cruise && !this.ghostK) this.hint(I.reg > .06 ? 'regDown' : 'brkUp')
    /* 齒軌：進去前先慢下來；咬上去以後一齒一齒地響 */ for (const r of s.path.rack) { const d = r.a - this.front; if (d < 130 && this.front < r.b && (this.speedRule === 'rack' || v * v - RACK * RACK > 2 * .4 * (d - 14))) this.speedLesson('rack', v, RACK + .4) } if (s.cog) { const n = Math.floor(s.s / .42); if (n !== this.cogN) { this.cogN = n; this.au.cog(v); if (v > RACK + .6) { w.shake = Math.max(w.shake, .7); for (let i = 0; i < 4; i++) { const q = V0.set((Math.random() - .5) * .3, .12, -1.5).applyMatrix4(w.train.loco.m); w.puffs.add(q.x, q.y, q.z, (Math.random() - .5) * 3, 1 + Math.random() * 2, (Math.random() - .5) * 3, { life: .4, s0: .07, s1: .02, a: 1.4, col: [1, .6, .2], add: 1, buoy: -9 }) } } } }
  } private tv = V(); private aimN = 0; private aimOk = false; private madeN = 0
  /** 倒木：停車，下去用雙人鋸鋸兩刀，再把中段推下坡 */
  private tree(e: Extract<Evt, { k: 'tree' }>, base: { e: Evt, haz: boolean, done: boolean }): Ev {
    const w = this.w, G = this, g = new THREE.Group(), p = e.p, L = w.at(p, e.s, -6.5), R = w.at(p, e.s, 6.5), hl = w.hf.height(L.x, L.z), hr = w.hf.height(R.x, R.z), up = hl > hr ? -1 : 1, X = 1.5, r = .31; const q = new THREE.Quaternion(), at = (x: number, y: number, z = 0) => w.at(p, e.s, x, y, z), lay = (m: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) => { m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.copy(q.setFromUnitVectors(V(0, 0, 1), b.clone().sub(a).normalize())) }
    const mid = logMesh(r, X * 2, 3), A0 = at(-X, .24), B0 = at(X, .24); lay(mid, A0, B0); g.add(mid); const bt = at(up * 5.6, 0); bt.y = Math.max(w.hf.height(bt.x, bt.z) + .4, A0.y - .2); const I = at(up * X, .24), but = logMesh(r * 1.12, I.distanceTo(bt), 5); lay(but, I, bt); g.add(but); const O = at(-up * X, .24), out = at(-up * 11, 0); out.y = Math.max(w.hf.height(out.x, out.z) + .7, O.y - 3); const cr = w.veg.fallen(.74); cr.position.copy(O); cr.quaternion.setFromUnitVectors(V(0, 1, 0), out.clone().sub(O).normalize()); g.add(cr); w.sc.add(g)
    const bl = new THREE.Group(); { const k = new Kit(); k.tint(.62, .64, .66); k.box('iron', 0, 0, 0, .012, .15, 1.7, 0); for (let i = 0; i < 22; i++) k.box('iron', 0, -.085, -.82 + i * .078, .01, .04, .034, 0); k.tint(.62, .42, .24); for (const z of [-.9, .9]) k.cylY('wood', 0, .1, z, .022, .36, 8); bl.add(k.build(w.tr.M)) } bl.visible = false; g.add(bl); let st = 0, crew: Person[] = [], roll = 0, t0 = 0; const th = p.at(p.th, e.s)
    const cutAt = (i: number) => (i ? -up : up) * X * .97, face = (n: number) => { const x = cutAt(n); crew.forEach((c, i) => { const z = i ? 1.18 : -1.18, P = at(x, 0, z); P.y = w.ground(p, e.s)(P.x, P.z); c.g.position.copy(P); c.dir = th + (i ? 0 : Math.PI); c.work = 0 }); bl.position.copy(at(x, .24 + r + .08)); bl.rotation.set(0, -th, 0); const sd = x > 0 ? 1 : -1; w.override = { p: at(x + sd * 2.7, 1.75, 2.75), t: at(x - sd * .15, .5, .1), fov: 46 } }
    const o: Ev = { ...base, s: e.s, p, upd: dt => {
      const d = e.s - G.front, v = Math.abs(G.sim.v); if (d < 230) G.talk('tree', 999, true); if (st === 0) { G.slow(d - 9); if (d < .5) { if (v > 2.6) { G.fail('tree'); return } G.sim.u.fill(0); G.au.clank(.4) } if (d < 60 && d > 26 && G.still > 1) { G.talk('tree_near', 12); if (G.ui.inp.reg < .28) G.hint('regUp') } if (d < 26 && G.still > .35) { st = 1; t0 = G.sawT = G.T; G.talk('saw', 999, true); const S = G.saw = { x: 0, p: 0, d: 0, n: 0, on: true, t: 0, stroke: (k: number) => { G.au.burst(1500 + k * 500, 1.4, .16, .1 + k * .12, 'bandpass', .02, .15, 900); const c = at(cutAt(S.n), .2); for (let i = 0; i < 2; i++) w.puffs.add(c.x, c.y, c.z, (Math.random() - .5) * 1.2, .5, (Math.random() - .5) * 1.2, { life: .7, s0: .05, s1: .3, a: .5, col: [.86, .66, .42], buoy: -3 }) } }; bl.visible = true; crew = [0, 1].map(i => G.person(i ? 2 : 0, p, e.s, 0, 0, 0)); face(0); if (!G.fast) G.ui.root.classList.add('sawing'); w.cut(); G.hold(() => st === 3, () => { if (!G.fast) { G.ui.root.classList.remove('sawing'); G.ui.show(true) } for (const c of crew) { c.work = null; c.go([w.at(p, e.s - 4, -up * 3.4, w.hf.height(at(-up * 3.4, 0, 4).x, at(-up * 3.4, 0, 4).z) - p.at(p.y, e.s))]); c.wantWave = 1 } G.saw = null; o.haz = false; const sec = G.T - t0; G.clr.push(clamp(118 - sec * 1.5, 40, 100)); G.cleared = e.s; G.bonus(60); G.talk('tree_ok', 5, true); G.point() }, true) } }
      if (st === 1 && G.saw) { const S = G.saw; /* 四十秒都沒人拉鋸子：司爐他們自己鋸這一刀，不算學會 */ if (!G.auto && G.T - G.sawT >= 20 && G.T - G.sawT - dt < 20) G.recall(); if (!G.auto && G.T - G.sawT > 40) { if (!S.crew) { S.crew = true; G.ui.aid('saw') } S.x = Math.sin(G.T * 6); S.p += dt * .16; const k = Math.sign(Math.cos(G.T * 6)); if (k !== S.d) { S.d = k; S.stroke(.5) } } const x = at(cutAt(S.n), .24 + r + .08 - S.p * r * 2, S.x * .34); bl.position.copy(x); crew.forEach((c, i) => { c.work = (i ? -1 : 1) * S.x }); if (S.p >= 1) { S.p = 0; S.n++; if (!S.crew) G.got('saw'); S.crew = false; G.au.rock(.5); G.au.burst(700, .8, .3, .4, 'bandpass', .002, .3, 200); w.shake = .8; G.ui.buzz([30, 30, 60]); if (S.n >= 2) { st = 2; S.on = false; bl.visible = false; t0 += 0 } else { G.sawT = G.T; G.ui.again(); face(1) } } }
      if (st === 2) { roll += dt; const k = clamp(roll / 1.5), P = at(-up * 3.6 * k * k, .24, 0), h = w.hf.height(P.x, P.z) + r * .8; P.y = lerp(P.y, Math.min(P.y, h), ss(.35, .9, k)); mid.position.copy(P); mid.rotateZ(0); q.setFromAxisAngle(V(Math.sin(th), 0, -Math.cos(th)), 0); mid.quaternion.setFromUnitVectors(V(0, 0, 1), V(Math.sin(th + k * 1.5 + Math.PI / 2 * (1 - k)), -.12 * k, -Math.cos(th + k * 1.5 + Math.PI / 2 * (1 - k))).normalize()); if (roll - dt < .9 && roll >= .9) G.au.rock(.8); if (roll > 1.9) st = 3 } if (d < -150) { o.done = true; o.off!() }
    }, off: () => { w.sc.remove(g); g.traverse(q => (q as THREE.Mesh).geometry && !(q as THREE.InstancedMesh).isInstancedMesh && (q as THREE.Mesh).geometry.dispose()); G.saw = null } }; return o
  }
  sawMove(dx: number) { const S = this.saw; if (!S?.on) return; const x = clamp(S.x + clamp(dx / VW * 5.2, -.5, .5), -1, 1), m = x - S.x; if (!m) return; S.x = x; S.p += Math.abs(m) * .062; if (Math.abs(m) > .004) this.sawT = this.T; if (Math.sign(m) !== S.d && Math.abs(m) > .01) { S.d = Math.sign(m); S.stroke(clamp(Math.abs(m) * 6)); this.ui.buzz(6) } }
  /** 郵袋柱：鐵臂伸出去的時候經過才接得到 */
  private post(e: Extract<Evt, { k: 'bag' }>, base: { e: Evt, haz: boolean, done: boolean }): Ev {
    const w = this.w, G = this, g = new THREE.Group(), k = new Kit(), p = e.p; k.tint(.9); k.cylY('paint', 0, 1.1, 0, .055, 3.4, 10); k.tint(.72, .1, .06); for (const y of [.5, 1.5, 2.45]) k.cylY('paint', 0, y, 0, .06, .32, 10); k.tint(.2); k.beam('iron', V(0, 2.55, 0), V(.62, 2.55, 0), .05, .05); k.beam('iron', V(0, 2.15, 0), V(.4, 2.55, 0), .03, .03); g.add(k.build(w.tr.M)); const b = bagMesh(); b.position.set(.6, 2.5, 0); g.add(b); g.applyMatrix4(new THREE.Matrix4().makeRotationY(-p.at(p.th, e.s))); g.position.copy(w.at(p, e.s, -2.55)); w.sc.add(g); this.bags[1]++; const mailIndex = w.train.cars.findIndex(c => c instanceof MailCar); let collected = false, pd = 1e9, bagT = 0, bagC: MailCar | null = null; const drop = () => { if (bagC) bagC.bag.visible = false; bagC = null }
    const o: Ev = { ...base, haz: false, s: e.s, p, upd: dt => {
      if (bagC && (bagT -= dt) <= 0) drop(); if (mailIndex < 0) return; const i = mailIndex, car = w.train.cars[i] as MailCar
      const d = e.s - (G.sim.q[i] * G.sim.facing + 1.5), v = G.sim.u[i] * G.sim.facing
      o.bagDistance = collected ? -1 : d
      g.visible = d < 260 && d > -120
      if (d < -110) { o.done = true; o.off!(); return }
      if (collected) return
      b.rotation.z = Math.sin(G.T * 1.7 + e.s) * .06
      if (d < 200) G.talk('bag', 999, true)
      if (d < 70 && d > 0) {
        G.ui.act(G.armT > 0 ? null : ICON.bag)
        // 低速爬坡會快速失速，縮短預告時間。停車時先教起步。
        if (v >= .04 && d <= v * 12 && G.armT <= 0) {
          const lead = lerp(.45, .75, ss(1, 3, v))
          G.ui.due = clamp((d / v - lead) / 3)
          G.ui.ring(G.ui.due)
          if (G.save.runs < 9 || !G.did('bag') || G.calm > 5 || G.miss) G.hint('act')
          if (G.ui.due <= .02 && !G.auto) {
            if (!G.did('bag')) G.must = 'act'
            else if (G.fresh) G.bagWindow = true // 第一次跑這班，第二、三袋也留些反應時間
          }
        } else G.ui.ring(null)
      } else if (pd > 0 && pd < 70) G.ui.act(null)
      if (pd > 0 && d <= 0) { if (car.out > .55) { /* 自己按的、而且接到了才算學會 */ if (G.T - G.own < 1.6 && !G.auto) { G.got('bag'); G.miss = false } collected = true; b.visible = false; car.bag.visible = true; G.bags[0]++; G.au.clank(.5); G.bonus(16 + Math.round(v * 3), G.bags[0]); G.ui.buzz([20, 20, 40]); bagT = 1.5; bagC = car } else { G.ui.pop(`<span class="miss">${ICON.bag}</span>`); G.talk('bag_no', 20); /* 沒接到：下一袋再示範一次 */ G.miss = true } } pd = d
    }, off: () => { drop(); w.sc.remove(g); g.traverse(q => { (q as THREE.Mesh).geometry?.dispose() }) } }; return o
  }
  /** 木頭受力：扣完整度，每少二成掉一根 */
  private spill(n: number) {
    if (n <= 0 || this.dw) return; const a = this.sc[1]; this.sc[1] = Math.max(0, a - n); for (let q = 80; q >= 20; q -= 20) if (a >= q && this.sc[1] < q) { const c = [...this.w.train.cars].reverse().find(c => c instanceof LogCar && c.left > 2) as LogCar | undefined; if (!c) continue; const f = c.top(); this.w.sc.add(f); const sd = Math.sign(this.sim.path.at(this.sim.path.k, this.sim.s)) * -1 || 1, X = V(sd, 0, 0).transformDirection(c.m); this.falls.push({ m: f, v: X.multiplyScalar(2.6).add(V(0, 1, 0)), w: 5, t: 0 }); c.set(c.left - 1); this.au.rock(.9); this.w.shake = 1.4; this.talk('log_no', 8, true); this.ui.buzz([60, 40, 90]) }
    if (this.sc[1] <= 0) this.fail('cargo')
  }
  private tumble(dt: number) { for (const f of this.falls) { if (f.t > 6) continue; f.t += dt; f.v.y -= 9.8 * dt; f.m.position.addScaledVector(f.v, dt); const h = this.w.hf.height(f.m.position.x, f.m.position.z) + .3; if (f.m.position.y < h) { if (f.v.y < -2) this.au.rock(.6); f.m.position.y = h; f.v.y = Math.abs(f.v.y) * .22; f.v.x *= 1 - 1.6 * dt; f.v.z *= 1 - 1.6 * dt; f.w *= 1 - 1.2 * dt } f.m.rotateZ(f.w * dt) } }
  hint(k: string) { if (this.later(k)) { this.stoke(k); return } this.ghostK = k; this.unveil(k) }
  /* ───── 第一趟：東西用到才亮出來；沒人動就由司爐幫一步 ───── */
  private get seen() { return this.save.seen } private helpK = ''; private helpT = 0; private helpN = 0; private helpV = 0; private held: { k: 'whistle' | 'inj' | 'sand' | 'hand', t: number } | null = null; private letgo = false
  private get rookie() { return this.m.id === 'm1' && !this.save.stars.m1 }
  private knows(k: string) { return this.seen.includes(k) || !!this.save.stars[AFTER[k] ?? 'm1'] }
  /** 這一關還不教的：司爐自己做，不出按鈕也不出手勢 */
  private later(k: string) { return !!LATER[k]?.includes(this.m.id) && !this.knows(k) }
  private stokeT = 0
  private stoke(k: string) { if (this.held || this.T < this.stokeT) return; this.stokeT = this.T + 1.6; if (k === 'coal') this.coal(); else if (k === 'water') this.held = { k: 'inj', t: 5 }; else if (k === 'sand') this.held = { k: 'sand', t: 2 } }
  /** 已開放的按鈕常駐，未教的耗材到該關再出現。 */ private fresh = false; private solo = false
  private veil() { const E = this.ui.el, S = this.save, m = this.m; this.fresh = m.id.startsWith('d-') ? !S.best[m.intro] : !S.stars[m.id]; this.solo = this.fresh; for (const k in AFTER) E[k].classList.toggle('wait', k === 'gau' ? !this.knows(k) : this.later(k)); E.hud.classList.toggle('known', this.knows('reg')) }
  private flashControl(e: HTMLElement) {
    if (e.classList.contains('new')) return
    const done = (a: AnimationEvent) => {
      if (a.target !== e || a.animationName !== 'nw') return
      e.classList.remove('new')
      e.removeEventListener('animationend', done)
      e.removeEventListener('animationcancel', done)
    }
    e.addEventListener('animationend', done)
    e.addEventListener('animationcancel', done)
    e.classList.add('new')
  }
  private unveil(...ks: string[]) { for (const k of ks) { const e = this.ui.el[k]; if (!e?.classList.contains('wait')) continue; if (!this.seen.includes(k)) { this.seen.push(k); store(this.save) } e.classList.remove('wait'); this.flashControl(e) } }
  private launch = 0; private rest = true
  private help(dt: number, v: number, d: number | null) {
    if (v < .06) this.rest = true; else if (this.rest && v > .12 && this.sim.reg > .1) { this.rest = false; this.launch = 7 } if (this.launch > 0) this.launch -= dt; this.w.heavy = this.launch /* 起步：煙、震動、排汽聲都放大 */
    const I = this.ui.inp, s = this.sim; if (this.handed && (this.did('regUp') || I.reg >= .5 || I.brake > .1)) this.handed = false; if (v > 1.5 && !this.gone && !this.handed) { this.gone = true; this.unveil('gau'); if (this.rookie) this.bonus(10); /* 開得動就先給個好消息 */ if (this.did('regUp') && !this.knows('reg')) { this.seen.push('reg'); store(this.save); this.ui.el.hud.classList.add('known') } } /* 汽壓不對、煤水不夠、或自己動手加煤加水，汽壓錶才出來 */ if (this.solo && (this.coalT > 0 || I.inj || s.P < 6.6 || s.P > 10.7 || (!s.tune.diesel && (s.bed < .45 || s.W < .34)) || s.airFail)) { this.solo = false; const e = this.ui.el.gau; this.flashControl(e) } if (this.i > 0) this.unveil('cam'); if (!s.tune.diesel) { if (s.bed < .45) { if (this.later('coal')) this.stoke('coal'); else this.unveil('coal') } if (s.W < .34) { if (this.later('water')) this.stoke('water'); else this.unveil('water') } }
    if (this.held) { const h = this.held; if ((h.t -= dt) <= 0) { this.held = null; if (h.k === 'whistle') I.whistle = this.ui.cordDown ? .45 : 0; else I[h.k] = false } else if (h.k === 'whistle') I.whistle = .9; else I[h.k] = true }
    if (this.ghostK === 'release') { this.large(''); return }
    if (this.must === 'act' || this.bagWindow) { this.idle = 0; this.large('act'); return }
    // 汽門推了、煞車卻還踩著：煞車自己鬆開。自己鬆過一次煞車以後才幫
    const sig = this.signalAhead(), up = !!s.path && s.path.at(s.path.g, s.s) * s.facing > .015
    if (!this.auto && this.did('brkDown') && !sig && !s.airFail && this.sw !== 1 && (v < .08 || this.roll < 2.5) && I.reg >= (up ? .5 : .28) && I.brake > .08 && !this.ui.el.brk.classList.contains('drag')) { if ((this.easeT += dt) > .25) { this.easeT = -.6; this.ui.nudge('brake', 0); this.au.ratchet(); this.au.clank(.2) } } else this.easeT = Math.min(0, this.easeT + dt)
    // 第一趟衝過頭之前，司爐接手把車停進月台；不讓新手第一站就失敗
    if (this.rookie && this.did('brkUp') && !this.auto && d !== null && d > (this.grab ? -45 : -11) && (v > .25 || (this.grab && d < 11)) && s.rev === s.facing) { /* 停早了（離停車位置還超過 11 公尺）就放手，讓車再往前 */ const need = v * v / (2 * (Math.max(0, d) + 4)); if (need > .62 || this.grab) { if (!this.grab) { this.grab = true; this.au.clank(.4); this.ui.aid('brk'); this.au.ratchet(); for (const k of ['reg', 'brk']) this.ui.el[k].classList.add('auto') } I.reg = 0; I.brake = this.grabB = v < .4 && d < 11 ? .7 : need < .1 ? 0 : clamp(need * 1.05 + .06); this.ui.sync(); this.large(''); return } } else if (this.grab) { this.grab = false; for (const k of ['reg', 'brk']) this.ui.el[k].classList.remove('auto') }
    // 五秒還沒開動：不管手在亂按什麼，司爐直接鬆煞車、汽門推到一半，車子先走起來（已經拿過星的關卡等十秒）
    if (this.cruise) { this.large(''); return }
    { let go = v < .5 && !this.must && !this.dw && this.clearAhead(d); if (go) for (const q of this.ev) if (q.haz && !q.done && q.p === s.path && q.s - this.front < 90 && q.s > this.front - 5) { go = false; break } const can = this.did('regUp') && (I.brake < .1 || this.did('brkDown')); this.idle = go && can ? this.idle + dt : v > .8 || this.dw ? 0 : this.idle; if (!this.auto && go && can && this.idle > (this.save.stars[this.m.id] && !this.rookie ? 10 : 6)) { this.idle = -3; this.ui.aid('reg'); this.ui.nudge('brake', 0); this.ui.nudge('reg', Math.max(I.reg, up ? .75 : .55)); this.ui.regrip(); this.au.ratchet(); this.au.clank(.3); this.large(''); this.helpT = 0; this.letgo = true; return } }
    const easy = this.rookie || this.falls2 > 1 || (this.still > 4 && /^(brkDown|regUp)$/.test(this.ghostK)) /* 哪一關都一樣：停著發呆就幫忙開走 */, slow = easy ? 1 : 2.5, /** 還沒自己做過 */ pend = !!this.ghostK && !/^(keep|aim|look|mini|cam|sell|saw)/.test(this.ghostK) && !this.did(this.ghostK); if (this.hornRule || (this.speedRule && this.must) || (pend && this.slowK < .6)) { /* 停著等他：出口在 wait() */ this.large(this.ghostK); return } if (this.auto || !(easy || pend || (/^[ms]\d$/.test(this.m.id) && !this.save.stars[this.m.id])) || /^(keep|look|mini|cam)/.test(this.ghostK)) { this.large(''); return } const k = this.ghostK, now = /^reg/.test(k) ? I.reg : /^brk/.test(k) ? I.brake : /* 只看手勢要的那一個，左手晃汽門、右手亂按別的都不算有動 */ this.held ? 0 : k === 'cord' ? (I.whistle ? 7 : 0) : k === 'water' ? (I.inj ? 7 : 0) : k === 'sand' ? (I.sand ? 7 : 0) : k === 'hand' ? (I.hand ? 7 : 0) : 0
    if (k !== this.helpK || !k || Math.abs(now - this.helpV) > .02) { if (Math.abs(now - this.helpV) > .02 && !this.letgo) this.helpN = 0; this.letgo = false; this.helpK = k; this.helpV = now; this.helpT = 0; this.large(''); return }
    const hurry = k === 'regDown' || k === 'brkUp' || k === 'cord', on = this.helpN > 0, big = hurry ? 1.2 : on ? 1.5 : 4, /* 還沒自己做過的：先放大，二十秒再從頭比一次，四十秒還是不動才由司爐做這一次（不算學會） */ act = pend ? 40 : hurry ? (on ? 2 : 5) : on ? 4 : 9; this.helpT += dt / (pend ? 1 : slow); if (pend && this.helpT >= 20 && this.helpT - dt < 20) this.recall(); this.large(this.helpT > big ? k : ''); if (k === 'cord' && this.T < this.herd) return; /* 牛擋路：只把拉環放大，讓他自己拉 */ if (this.helpT < act) return
    this.helpT = 0; this.helpN++; this.letgo = true; delete this.mine[k]; this.ui.aid(k); if (k === 'regDown' || k === 'brkUp') this.eased = true; if (k === 'regUp') this.ui.nudge('reg', I.reg + .55); else if (k === 'regDown') this.ui.nudge('reg', 0); else if (k === 'brkUp') this.ui.nudge('brake', I.brake + .3); else if (k === 'brkDown') this.ui.nudge('brake', v < .3 ? 0 : I.brake - .3); else if (k === 'coal') this.coal(); else if (k === 'cord') this.held = { k: 'whistle', t: .9 }; else if (k === 'water') this.held = { k: 'inj', t: 4 }; else if (k === 'sand') this.held = { k: 'sand', t: 1.5 }; else if (k === 'hand') this.held = { k: 'hand', t: 1.4 }; else if (k === 'rev') this.reverser(); else if (k === 'act') { this.own = -9; this.ui.onAct() }
    if (/reg|brk/.test(k)) { this.au.ratchet(); this.ui.regrip() }
  } private idle = 0; private easeT = 0; private grab = false; private gone = false; private grabB = 0
  fail(why: string) { if (this.st !== 'drive' || this.failWhy) return; if (['missed', 'back', 'buffer', 'signal'].includes(why)) this.redo = true; if (!this.chase) this.falls2 = Math.min(3, this.falls2 + 1); this.failWhy = why; this.failT = 0; this.log.push('FAIL ' + why + ' @' + this.sim.s.toFixed(0)); this.au.crash(); this.w.shake = 2.4; this.ui.buzz([120, 60, 200]); this.ui.hush(); this.ui.ghost('', 0); this.au.play('', .6) }
  private failCard() { const [t, icons] = FAIL[this.failWhy], d = this.failWhy === 'back' && !this.sim.tune.diesel && this.sim.P < 5 ? ['brake', 'coal'] : icons; this.st = 'fail'; this.ui.show(false); const r = this.ui.screen(`<div class="card"><h2>${t}<em>${d.map(q => ICON[q]).join('')}</em></h2><div class="btns"><button class="ib hot big" data-a="re" aria-label="再試一次">${ICON.retry}${TAP(3)}</button><button class="ib " data-a="home" aria-label="回車站">${ICON.home}</button></div></div>`, 'fl'); this.bind(r, { re: () => this.start(this.m, this.i, true), home: () => this.title() }) }
  /* ───── 結算 ───── */
  /** 運量變成小鎮的成長 */
  private grow(m: Mission, n: number, S: Save) {
    const id = m.to ?? 'sk', a = S.town[id] ?? 0
    S.town[id] = a + n
    return () => {
      this.grew = [id, a, a + n]
      if (townLv(a + n) > townLv(a) && !this.fast) this.show = { t: 0, st: STATIONS.findIndex(q => q.id === id), lv: townLv(a + n) }
      else this.town()
    }
  }
  /** 小鎮升級：鏡頭先去看，新房子落成，再出票券 */
  /** 測試用：指定首頁是幾點 */
  hour: number | null = null
  private rec = ''
  private show: { t: number, st: number, lv: number, eye?: number[] } | null = null
  private reveal(dt: number) { const q = this.show!, w = this.w, S = w.town.sites.filter(s => s.st === q.st).slice(q.lv * 2 - 2, q.lv * 2), h = S[0]; if (!h || q.t > 4.2) { this.show = null; if (h) { w.override = null; w.cut() } if (!h || q.t > 8) this.town(); if (!this.vista) this.ui.el.scr.firstElementChild?.classList.remove('hide'); return } const f = V(0, 0, 1).applyAxisAngle(V(0, 1, 0), h.ry), r = V(f.z, 0, -f.x), c = V(h.x, h.y, h.z), k = q.t * .5, eye = ([sd, fw, up]: number[], k: number) => { const p = c.clone().addScaledVector(f, fw - k).addScaledVector(r, sd * (1 - k * .28)); p.y = Math.max(w.hf.height(p.x, p.z) + 2.2, h.y + up); return p }; /* 挑一個沒被站房、月台棚擋住的位置 */ if (!q.eye) q.eye = [[7, 14, 3.4], [-7, 14, 3.4], [11, 9, 4.5], [-11, 9, 4.5], [5, 18, 9], [-5, 18, 9], [0, 10, 14]].find(e => w.open(eye(e, 0), V(c.x, c.y + 2.6, c.z).addScaledVector(f, 4.5))) ?? [0, 8, 16]; const p = eye(q.eye, k); w.override = { p, t: c.add(V(0, 1.4, 0)), fov: 50 }; if (!q.t) w.cut(); const t0 = q.t; q.t += dt; if (t0 < 1.1 && q.t >= 1.1) { this.town(); this.au.stamp(); this.au.rock(.5); this.ui.pop(`${STATIONS[q.st].name}　${ICON.town.repeat(q.lv)}`); this.ui.buzz([30, 40, 60]); w.shake = .5; for (const g of S) for (let i = 0; i < 22; i++) { const a = i / 22 * 6.28; w.puffs.add(g.x + Math.cos(a) * 4, g.lo + .4, g.z + Math.sin(a) * 3.4, Math.cos(a) * 1.6, .7, Math.sin(a) * 1.6, { life: 1.6, s0: .7, s1: 3, a: .5, col: [.62, .52, .4], buoy: .2 }) } } }
  /** 開完一關：鏡頭拉高往後退，天色暗下來，遠方的山和下一站的燈火露出來 */
  private vista: { t: number, /** 鏡頭最後的高度，要高過前面的山坡 */ H: number, L: THREE.Vector3, D: THREE.Vector3, N: THREE.Vector3 } | null = null
  private far(dt: number) {
    const q = this.vista!, w = this.w, t0 = q.t; q.t += dt; const k = ss(0, 3.4, q.t), S = V(-q.D.z, 0, q.D.x), p = q.L.clone().addScaledVector(q.D, -13 - 20 * k - q.t * .25).addScaledVector(S, 5 + 5 * k); p.y = Math.max(lerp(q.L.y + 4.5, q.H, k), w.hf.height(p.x, p.z) + 3); /* 最後望向下一站：燈火落在畫面中間偏上 */ const e = (q.N.y + 14 - p.y) / hy(q.N.x - p.x, q.N.z - p.z) - .05, a = q.L.clone().addScaledVector(q.D, 40).setY(q.L.y + 3), t = p.clone().addScaledVector(q.D, 200); t.y = p.y + 200 * e; t.lerp(a, 1 - k); w.override = { p, t, fov: 46 }; if (!t0) w.cut()
    w.far(q.N, ss(1.4, 3, q.t)); if (t0 < 3.6 && q.t >= 3.6) this.ui.el.scr.firstElementChild?.classList.remove('hide')
  }
  /** 點一下就跳過 */
  private skip() { if (this.st !== 'result') return; if (this.show) this.show.t = 9; else if (this.vista && this.vista.t < 3.5) { this.vista.t = 3.5 } }
  private finish() {
    if (this.st === 'result') return
    this.st = 'result'
    const id = this.checkpoint && tripOf(this.checkpoint)
    this.resultT = -1
    const trip = this.layN
    const live = () => this.st === 'result' && this.layN === trip && this.resultT < 0
    const settle = (): void | Promise<void> => {
      if (!live() || this.settling) return
      this.settling = true
      let show: (() => void) | undefined
      const result = store(this.save, S => {
        if (!live() || this.ui.frozen) return false
        const duplicate = !!id && closed(S, id)
        const paid = Math.max(this.paid, id ? S.advances?.[id] ?? 0 : 0)
        if (id && !duplicate) (S.settled ??= []).push(id)
        show = this.score(duplicate, S, paid)
        return true
      }, () => { this.settling = false; show?.() })
      const failed = (ok: boolean) => {
        if (ok || !live()) return
        if (this.ui.frozen) {
          (this.pending ??= []).push(() => { if (live()) { this.settling = false; settle() } })
          return
        }
        this.settling = false
        this.ui.show(false)
        const r = this.ui.screen(`<div class="card"><h2>進度未存</h2><div class="btns"><button class="ib" data-a="session" aria-label="僅本次遊玩">僅本次<br>不存檔</button><button class="ib hot big" data-a="re" aria-label="重試">${ICON.retry}</button><button class="ib" data-a="home" aria-label="車站">${ICON.home}</button></div></div>`, 'fl')
        const retry = () => { if (!live() || this.settling) return; this.ui.screen(''); return settle() }
        this.bind(r, { re: retry, session: () => { if (live() && !this.settling) { sessionOnly(); return retry() } }, home: () => this.title() })
      }
      if (typeof result === 'boolean') failed(result)
      else return result.then(failed)
    }
    return settle()
  }
  private score(duplicate: boolean, S: Save, paid: number) {
    const s = this.sc, m = this.m, n = s[3], R: [string, number][] = [['平穩', clamp(s[0], 0, 100)], ['舒適', clamp(s[1], 0, 100)]]; if (this.chase) { R[0] = ['接掛', this.chase.score]; R[1] = ['煞停',this.chase.precision] } if (m.job === 'mail') R[1] = [`郵袋 ${this.bags.join('/')}`, this.bags[1] ? 100 * clamp(this.bags[0] / this.bags[1]) : 100]; if (m.job === 'log') R[1] = ['木頭', clamp(s[1], 0, 100)]; if (m.job === 'clear' && this.clr.length) R[1] = ['除障', this.clr.reduce((a, b) => a + b, 0) / this.clr.length]; if (m.job === 'plow' && this.snow.total) R[1] = ['雪人', 100 * this.snow.made / this.snow.total]; if (m.job === 'market' && this.guests[1]) { R[1] = ['客人', 100 * this.guests[0] / this.guests[1]]; if (this.snow.total) R.push(['雪人', 100 * this.snow.made / this.snow.total]) } if (n) R.push(['準點', s[4] / s[5]], ['停站', s[2] / n]); const avg = R.reduce((a, b) => a + b[1], 0) / R.length; const starN = avg >= 85 ? 3 : avg >= 64 ? 2 : 1; const pay = duplicate ? 0 : Math.round((m.pay * (.55 + avg / 100 * .6) + this.earn) * (this.save.up.view ? 1.15 : 1)); const old = S.stars[m.id] ?? 0, ds = /^d-(\S+)-(\d)-\d$/.exec(m.id)
    let news: string[] = [], grow: (() => void) | undefined, rec = ''
    if (!duplicate) {
      const had = unlocked(S)
      S.cash += Math.max(0, pay - paid); S.pay = Math.round(S.pay ? (S.pay + pay) / 2 : pay); S.stars[m.id] = Math.max(old, starN); S.best[m.id] = Math.max(S.best[m.id] ?? 0, Math.round(avg)); if (S.ck && this.checkpoint && tripOf(S.ck) === tripOf(this.checkpoint)) S.ck = null; S.tut = true; S.runs++; S.km += this.prof.len / 1000; if (ds) { delete S.stars[m.id]; delete S.best[m.id]; const o = S.best[m.intro] ?? 0, nb = Math.round(avg); if (nb > o) { S.best[m.intro] = nb; if (o) rec = `${o} → ${nb}` } /* 星星照第幾班記：今天那一班真的是這一趟才蓋章（接著開改版前或別的分頁留下的那趟，可能不是） */ const g = S.today.k === ds[1] && tableOf(S, ds[1])[+ds[2]]?.intro !== m.intro ? [0, 0, 0] : S.days[ds[1]] ??= [0, 0, 0], first = !g[+ds[2]]; g[+ds[2]] = Math.max(g[+ds[2]], starN); if (first) grow = this.grow(m, 1 + starN, S); const ks = Object.keys(S.days).sort(); while (ks.length > 500) delete S.days[ks.shift()!] } else grow = this.grow(m, starN, S); if (m.job && m.job !== 'pax' && !S.got.includes(m.job)) S.got.push(m.job); const fresh = unlocked(S).filter(q => !had.includes(q)); { /* 新拿到的塗裝馬上換上 */ const c = fresh.find(q => PAINT[q]); if (c) { S.paint = c } } news = fresh.map(q => GARAGE.find(g => g.id === q)!.name)
    }
    return () => {
    // 結算已包含全部途中獎金，即使全程沒有續玩點也不能再補款。
    this.paid = Math.max(this.paid, this.earn)
    this.rows = R; this.starN = starN; this.rec = rec; grow?.(); if (news.length) this.style()
    this.resultT = 0; this.ui.show(false); this.ui.ghost('', 0); this.ui.act(null); this.au.play('home'); this.log.push('DONE ' + m.id + ' ' + avg.toFixed(0) + ' pay ' + pay)
    const ix = MISSIONS.indexOf(m), nx = ix < 0 ? undefined : MISSIONS[ix + 1], from = this.chase ? m.name : STOPS.find(q => Math.abs(q.stop - m.s) < 5 && PATHS[q.path] === m.p)?.name ?? '雲頂', to = m.steps.at(-1)!, tn = to.k === 'stop' ? to.st.name : '避難側線'
    const r = this.ui.screen(`<div class="tk"><h2>${from} ⟶ ${tn}</h2><div class="mid"><div class="rows">${R.map(([k, v]) => `<div class="row"><span>${k}</span><em><u data-w="${v}"></u></em></div>`).join('')}</div><div class="st"><div>${[1, 2, 3].map(q => this.starN >= q ? ICON.star : ICON.star0).join('')}</div></div></div>${this.growRow(news)}<div class="foot"><div class="pay">${ICON.coin}<span id="pay">0</span></div><div class="btns">${ds ? `<button class="ib hot big" data-a="day" aria-label="今日班次">${ICON.day}${TAP(6)}</button>` : nx ? `<button class="ib hot big" data-a="nx" aria-label="下一趟">${ICON.play}${TAP(old ? 6 : 4)}</button>` : `<button class="ib hot big" data-a="map" aria-label="任務">${ICON.map}</button>`}<button class="ib " data-a="shop" aria-label="修車廠">${ICON.tools}</button><button class="ib " data-a="home" aria-label="車站">${ICON.home}</button></div></div></div>`, 'res'); (r as HTMLElement & { pay?: number }).pay = pay; const g1 = nx && !old && [...nx.steps].reverse().find(q => q.k === 'stop'); if (g1 && g1.k === 'stop' && !nx.chase && !this.fast) { const N = V(), L = V().setFromMatrixPosition(this.w.train.loco.m); g1.p.pos(g1.s, N); const D = N.clone().sub(L).setY(0).normalize(); let H = L.y + 22; for (let i = 0; i < 300; i += 12) H = Math.max(H, this.w.hf.height(L.x + D.x * i, L.z + D.z * i) + 20 - i * .02); this.vista = { t: 0, H, L, D, N }; this.w.env.rainT = this.w.env.extraFogT = 0; this.w.env.set({ ...MOODS.dusk, zen: 0x24375f, hor: 0xd9926c, fog: 0x8d7f90, fogSun: 0xe9a274, fogD: .0011, fogH: 150, sunI: 1.5, envI: .85, el: 7, exp: .92, stars: .6 }, false, 1.5); this.nightT = .8 }
    if (this.show || this.vista) r.firstElementChild?.classList.add('hide')
    this.bind(r, { nx: () => nx && this.start(nx), day: () => { this.title(); this.day() }, map: () => { this.title(); this.map() }, shop: () => { this.title(); this.shop() }, home: () => this.title() })
    }
  }
  private growRow(news: string[]) { const g = this.grew; let h = ''; if (g) { const l = townLv(g[2]), up = l > townLv(g[1]), a = l ? LV[l - 1] : 0, b = LV[l] ?? g[2]; h = `<div class="gr ${up ? 'up' : ''}"><span>${STATIONS.find(q => q.id === g[0])!.name}</span><em><u style="width:${b > a ? Math.min(100, 100 * (g[2] - a) / (b - a)) : 100}%"></u></em><b>${ICON.town}${l}</b></div>` } if (this.rec) { h += `<div class="gr up"><b>${ICON.stamp}${this.rec}</b></div>`; this.rec = '' } if (news.length) h += `<div class="gr up"><b>${ICON.car}${news.join('、')}</b></div>`; this.grew = null; return h }
  /* ───── 每幀 ───── */
  tick(dt: number) {
    if (this.mid || this.ui.frozen) return
    if (this.st !== 'pause' && this.pending?.length) for (const f of this.pending.splice(0)) f()
    if (this.st === 'load') dt = 0; this.T += dt; const w = this.w, s = this.sim, u = this.ui; if (this.st === 'pause') return; GU.uGlA.value = 0
    if ((this.talkT -= dt) <= 0 && this.talkQ.length) { const id = this.talkQ.shift()!; this.said.delete(id); this.talk(id) }
    for (const q of this.walkers) { if (q.t > 900) continue; if (!q.on) { if ((q.t -= dt) <= 0) { q.on = true; q.go() } } else if (q.p.done || !q.p.path.length) { q.on = false; q.t = 999; q.end?.() } } for (const f of this.folk) if (f.p.g.visible) {
      const p = f.p
      if (!p.path.length && !p.rig.mesh.visible && dt) { p.t += dt; if (!p.rig.lod(p.g)) continue; p.t -= dt }
      p.update(dt)
    }
    if (this.st === 'title' || this.st === 'shop' || this.st === 'map' || this.st === 'day' || this.st === 'garage') { this.toot -= dt; s.whistle = this.toot > 0 ? .9 : 0; this.titleT += dt; const L = this.leave; if (L) { /* 已經按了出發：慢慢開出去，場景在行進中換好 */ L.t += dt; if (this.did('regUp')) { s.brake = 0; s.reg = s.v < (s.s > 178 ? 1 : 2.5) ? .6 : .1 } else { /* 還沒自己推過汽門：車留在月台上，等他推 */ s.brake = 1; s.reg = 0 } w.heavy = 3; w.shake = Math.max(w.shake, .3); this.greet(dt) } else { s.reg = 0; s.brake = 1 } s.P = 8.6; s.bed = .6; s.W = .7; s.step(dt); this.place(dt); this.waving(dt); this.showroom(dt); w.steam(dt, s, s.whistle); if (this.snowRun && !this.going && this.snowRun.next().done) this.snowRun = null; if (this.st === 'title' && this.at0.p !== A) this.snow.idle(dt, this.at0.p) }
    else if (this.st === 'drive' || this.st === 'load') this.drive(dt * this.slowK, dt); else { s.reg = 0; s.brake = 1; s.step(dt); this.place(dt); w.steam(dt, s, 0); w.view(dt, s.path, s.s, s.facing, 1, s.v, false); if (this.st === 'result' && this.show) this.reveal(dt); else if (this.st === 'result' && this.vista && this.vista.t < 3.6) this.far(dt); else if (this.st === 'result' && this.resultT >= 0) this.tally(dt) }
    if (this.bolts && (this.bolt -= dt) < 0) { this.bolt = 7 + Math.random() * 9; w.env.flash = .7 + Math.random() * .6; this.au.burst(0.01, 1, .01, 0); setTimeout(() => this.au.thunder(.5 + Math.random() * .6), 500 + Math.random() * 1300) }
    this.night = damp(this.night, this.nightT, .4, dt); w.lights(this.night, this.rescueScene?.lamp); s.wet = damp(s.wet, this.slick ? .95 : this.wetT, 1.5, dt); if (this.flash > 0) { this.flash -= dt }
    const D = s.tune.diesel, near = w.mode === 0 ? 1 : w.mode === 1 ? .85 : .55, q = s.path; const sound = this.soundState ??= {} as Parameters<Sound['update']>[1]
    sound.v = this.routing ? 0 : this.st === 'drive' ? s.v * this.slowK : s.v; sound.reg = s.reg; sound.P = s.P; sound.brake = s.airFail ? 0 : s.bc[0]; sound.whistle = !this.routing && s.P > 1 ? s.whistle : 0; sound.popping = s.popping && !D; sound.inj = s.injector; sound.bed = s.bed; sound.slip = s.slip; sound.over = s.over; sound.rain = w.env.rainAmt; sound.wind = w.env.rainAmt * .7 + ss(120, 240, w.cam.position.y) * .35; sound.bugs = this.bugs * (1 - w.env.rainAmt); sound.river = q === A ? clamp(1 - Math.abs(s.s - 666) / 70) : 0; sound.near = near; sound.tunnel = w.inTunnel; sound.hand = s.hand * (1 - s.handHeat * .5); sound.diesel = D; sound.birds = this.birds * (1 - w.inTunnel); sound.train = 1; sound.rotor = this.snow.near || this.snow.ava >= 0 ? clamp(this.snow.spinV / 15) : 0; sound.jet = this.snow.flow; sound.ava = this.snow.ava >= 0 ? clamp(1.25 - this.snow.gap / 60) : 0
    this.au.update(dt, sound)
  }
  /** 雪山線第一次出現：鏡頭從遠處的雪山推到雪犁車前 */ private debut = false
  private showroom(dt: number) { const w = this.w, g = this.st === 'garage' ? GARAGE[this.pickCar] : null, k = this.st === 'shop' ? this.sel : 'loco', T = w.train, c = g ? (g.show && !/diesel|plow/.test(g.show) && g.ok(this.save) ? T.cars.length - 1 : 0) : k === 'coach' || k === 'view' ? Math.max(this.coachAt(), 1) : 0, a = .84 + Math.sin(this.titleT * .11) * .26 + this.orbit, shop = this.st === 'shop' || !!g, close = shop ? 7.4 : 8.6, L = T.cars[c], yb = shop ? 1.9 : 1.35, nose = L instanceof Plow && !shop, ti = Math.min(1, this.titleT / (this.debut ? 6 : 3.5)), e = 1 - (1 - ti) ** 3, far = (1 - e) * (this.debut ? 4 : 1), flip = nose && (this.at0.p === DD || !!STATIONS.find(q => PATHS[q.path] === this.at0.p && Math.abs(q.stop - this.at0.s) < 60 && q.side < 0)) ? -1 : 1; const P = V(Math.sin(nose ? a - .3 : a) * (close + (nose ? 4 : 0) + far * 5) * -flip, yb + far * 2 + .35 * Math.sin(this.titleT * .17), -Math.cos(nose ? a - .3 : a) * (close + (nose ? 4.4 : 0) + far * 4) - .4).applyMatrix4(L.m), Tg = V(shop ? 0 : nose ? flip > 0 ? 1.4 : .6 : .6, shop ? 1.0 : nose ? 2 : 1.75, shop ? 0 : nose ? flip > 0 ? -5.6 : .6 : 1.2).applyMatrix4(L.m); P.y = Math.max(P.y, w.hf.height(P.x, P.z) + .5); if (this.leave) { /* 鏡頭先站在原地看車開過來，再跟上去 */ const q = this.leave; q.P ??= P.clone(); P.lerpVectors(q.P, P, ss(2.4, 5.5, q.t)) } w.override = { p: P, t: Tg, fov: shop ? 46 : 44 }
    const pt = this.st === 'shop' ? PART[this.sel] : undefined, m = this.st === 'shop' ? this.mark : null; if (pt) { P.set(-Math.sin(a) * pt[3], pt[1] * .55 + .7, pt[2] - Math.cos(a) * pt[3]).applyMatrix4(L.m); Tg.set(pt[0] * .4, pt[1] - .62, pt[2]).applyMatrix4(L.m) }
    if (this.pump2 > 0) { this.pump2 -= dt; P.lerp(Tg, Math.sin(Math.max(0, this.pump2) / .4 * Math.PI) * .12) }
    w.view(dt, this.sim.path, this.sim.s, 1, 1, 0, false); if (this.st === 'shop') { const g = GLOW[this.sel], t = this.glowT += dt; GU.uGl0.value.set(g[0], g[1], g[2], 1).applyMatrix4(L.m).setW(g[6]); GU.uGl1.value.set(g[3], g[4], g[5]).applyMatrix4(L.m); GU.uGlA.value = /* 輪廓亮兩下就退掉，不蓋住車的質感 */ t < 2.1 ? (.5 - .5 * Math.cos(t * 6)) * (1.5 - t * .5) / w.env.cur.exp : 0 }
    if (m) { m.classList.toggle('on', !!pt); if (pt) { const q = V(pt[0], pt[1], pt[2]).applyMatrix4(L.m).project(w.cam); m.style.transform = `translate(${(q.x * .5 + .5) * VW}px,${(.5 - q.y * .5) * VH}px)` } }
  }
  private tally(dt: number) { if (this.vista) this.far(dt); this.resultT += dt; const t = this.resultT, r = this.ui.el.scr as HTMLElement & { pay?: number }; r.querySelectorAll<HTMLElement>('[data-w]').forEach((e, i) => { if (t > .25 + i * .28 && !e.style.width) { e.style.width = e.dataset.w + '%'; this.au.click() } }); const p = r.querySelector('#pay'); if (p && t < 2.1) { const value = String(Math.round((r.pay ?? 0) * ss(.6, 1.9, t))); if (p.textContent !== value) p.textContent = value }; if (t > 2 && t < 90) { const e = r.querySelector('.st'); if (e && !e.classList.contains('go')) { e.classList.add('go'); this.au.stamp(); this.au.coin(5) } } }
  private soundState?: Parameters<Sound['update']>[1]
  private chase?: Chase
  private rescueScene?: RescueScene
  private latch = false
  private chaseIdle = 0
  private bridgeAlarm = false
  private finale = 0
  private chasePoint() {
    const c = this.chase
    if (!c || this.failWhy || this.finale || c.touching) return
    // 保留能重新對速或煞停的位置，避免讀檔下一格必撞。
    if (c.linked) {
      if (c.left < 52) return
    } else {
      const gap = c.rear - this.front, top = c.night ? 6.75 : 6
      // 扣掉重新加速損失的距離，並在終點前留出收汽、對速和煞停的空間。
      const room = (c.left - 48) * (top / (c.night ? 5.05 : 3.5) - 1)
      if (gap < 23 || gap > 130 || c.left < 115 || gap + 10 + (top - this.sim.v) ** 2 / 1.2 > room) return
    }
    this.point(false, this.sim.s)
  }
  /** 正式量測跳到最後一段。這條路不經過教學、不發學會記號。 */
  rescueAt(stage: 'match' | 'bridge') {
    sandbox()
    const c = this.chase
    if (!c) return
    const s = this.sim, I = this.ui.inp
    c.horn = true; c.linked = stage === 'bridge'; c.touching = false
    c.rear = c.edge - c.length - (c.linked ? 58 : 163)
    c.speed = c.linked ? 6.4 : c.night ? 5 : 3.4
    s.q[0] = c.rear - (c.linked ? 0 : 4) - s.cars[0].len / 2
    s.u[0] = c.speed + (c.linked ? 0 : .68)
    I.reg = c.linked ? .7 : .13; I.brake = 0; this.ui.sync()
    this.place(0); this.rescueScene!.update(0,this.front); this.w.cut()
  }
  private driveChase(dt: number, c: Chase) {
    const s = this.sim, u = this.ui, I = u.inp, w = this.w, scene = this.rescueScene!
    if (this.finale) {
      this.finale += dt
      scene.update(this.fast ? 0 : dt,this.front,0,clamp(this.finale / 2.5))
      w.view(dt,s.path,s.s,1,1,0,false)
      if (this.finale > 2.8) this.finish()
      return
    }
    if (this.auto) {
      sandbox()
      const k = c.hint(this.front,s.v,I)
      if (k === 'regUp') I.reg = .62
      if (k === 'regDown') I.reg = 0
      if (k === 'brkUp') I.brake = c.linked ? .72 : .36
      if (k === 'brkDown') I.brake = 0
    }
    const oldV = s.v, oldHint = this.chaseHint
    const event = c.step(dt,this.front,s.v,I,this.auto || u.cordDown,this.auto || this.latch,s.path.at(s.path.g,c.rear))
    s.reg = I.reg; s.brake = s.bc[0] = I.brake; s.whistle = I.whistle
    s.acc = dt ? (c.v - s.v) / dt : 0
    s.q[0] += c.ds; s.u[0] = c.v; s.dist += c.ds; s.drv += c.ds / .42
    s.roll[0] = s.path.at(s.path.k,s.s) * s.v * s.v * .11
    this.clk += dt; this.place(dt); this.waving(dt)
    // 快轉不會更新粒子壽命，略過途中連續排出的火花與水霧。
    scene.update(this.fast ? 0 : dt,this.front)
    if (event === 'hit' || event === 'escaped' || event === 'edge') {
      if (event !== 'escaped') scene.burst(c.rear,true)
      this.fail(event)
      return
    }
    if (event === 'contact' || event === 'coupled' || event === 'crossed' || event === 'help') {
      const lock = c.linked
      this.au.ratchet(); this.au.clank(lock ? .9 : .42); w.shake = lock ? 1.8 : .8
      u.buzz(lock ? [30,40,70] : 25)
      if (event === 'help') u.aid(lock ? 'act' : 'cord')
      if (event === 'coupled') this.got('couple')
      if (event === 'crossed') this.got('cord')
      if (lock) { scene.burst(c.rear,true); this.au.bell(880,.18); this.latch = false }
      if (event !== 'contact') this.chasePoint()
    } else if (s.s - (this.checkpoint?.pos ?? this.m.s) > 60) this.chasePoint()
    if (c.night && c.left < 76 && !this.bridgeAlarm) {
      this.bridgeAlarm = true; u.root.classList.add('bridge'); this.au.rock(.65); w.shake = 2
      scene.burst(c.edge + 11,false); w.env.flash = .46
    }
    if (event === 'safe') {
      this.finale = .001; s.u.fill(0); c.speed = 0
      // 出票前切走也保留已煞穩的位置。續玩仍由原趟次的結算發獎。
      this.point(false,s.s)
      // 快轉略過一般 HUD，先同步停穩這一格再播成功動畫。
      u.sync(); this.hud(true)
      u.goal(`<span>${ICON.halt}</span><b>${c.left.toFixed(1)} m</b><span class="ok">0 km/h</span>`)
      u.ghost('',0); u.way(''); u.act(null); u.stopMeter(null,null)
      this.au.bell(1046,.24); this.au.coin(3); u.buzz([35,55,120])
      scene.burst(this.front,false); if (c.night) scene.splash()
      u.big(c.night ? '全員平安' : '接回來了')
      return
    }
    const joint = Math.floor(s.s / 9.6)
    if (joint !== this.joint) { this.joint = joint; this.au.clack(s.v,.8) }
    w.steam(dt,s,s.whistle); w.view(dt,s.path,s.s,1,1,s.v,u.drag, c.night ? 0 : 1 - ss(6,22,s.s - this.m.s))
    if (oldV > .2 && I.brake > .12) this.braked = true
    this.prove(s.v,dt)
    const k = this.chaseHint = c.hint(this.front,s.v,I)
    this.ghostK = k
    // 接掛後早停不會再觸發「溜走」。只幫停住的這一步，行進中的對速、煞車仍由玩家做。
    if (c.linked && !s.v && !c.still && !this.auto) {
      if (oldHint !== k) this.idle = 0
      this.idle += dt
      if (this.idle >= 20 && this.idle - dt < 20) this.recall()
      if (this.idle >= 40) {
        this.idle = 0
        this.rescue(k)
      }
    } else this.idle = 0
    if (oldHint !== k) this.chaseIdle = 0
    if ((this.chaseIdle += dt) >= 5) { u.again(); this.chaseIdle = 0; if (c.waited >= 19) this.au.bell(740,.18) }
    u.brakeTarget = c.linked ? .72 : .35
    const act = u.el.act
    if (c.linked) { if (act.classList.contains('ready')) act.classList.remove('ready'); if (!act.classList.contains('hide')) u.act(null) }
    else {
      u.act(ICON.couple)
      if (act.classList.contains('ready') !== c.touching) act.classList.toggle('ready',c.touching)
      if (c.touching) act.style.setProperty('--coupled', Math.round(c.hold / .9 * 360) + 'deg')
    }
    if (this.fast) return
    u.ghost(k,dt)
    const gap = c.rear - this.front, delta = s.v - c.speed
    if (++this.hudN % 3 === 0 || event || oldHint !== k) {
      const d = c.linked ? c.left : gap
      const mark = c.crossing ? 'horn' : c.linked ? 'halt' : 'couple'
      const q = w.beside(s.path, c.crossing ? c.cross : c.linked ? c.edge : c.rear, 0, this.wp)
      q.y += 2.6; q.project(w.cam)
      const spread = VW < 650 ? .045 : .14
      const x = q.z > 1 ? .5 : clamp(.5 + .5 * q.x,.5 - spread,.5 + spread)
      u.way(mark,x * VW,clamp(.5 - q.y * .5,.35,.41) * VH,.8)
      const stat = c.linked ? '煞停' : c.touching ? '按住' : (delta > 0 ? '+' : '') + (delta * KM).toFixed(1)
      const color = c.linked ? d < 12 ? 'ok' : '' : delta > c.limit ? 'late' : delta >= 0 ? 'ok' : ''
      u.goal(`<span>${ICON[mark]}</span><b>${Math.max(0,d).toFixed(d < 10 ? 1 : 0)} m</b><span class="${color}">${stat}</span>`)
      this.hud(this.hudN % 12 === 0, c.linked ? d - 5 : null)
    }
  }
  private chaseHint: Ghost = ''
  private drive(dt: number, dt0 = dt) {
    const w = this.w, s = this.sim, u = this.ui, I = u.inp, st = this.step; this.ghostK = this.must = this.hornRule = ''; this.needB = .25; this.led = this.bagWindow = false; this.aimTarget = null; if (this.failWhy) { this.failT += dt; if (this.failWhy === 'hit') this.rescueScene?.update(dt,this.front,this.failT); s.u = s.u.map(q => q * Math.exp(-dt * 2.4)); if (this.failWhy === 'derail') s.roll = s.roll.map((r, i) => damp(r, (Math.sign(r) || 1) * (.1 + .24 * clamp(Math.abs(r) * 8) + i * .02), 3, dt)); s.reg = 0; for (let i = 0; i < s.n; i++) s.q[i] += s.u[i] * dt; this.place(dt); w.view(dt, s.path, s.s, s.facing, 1, s.v, false); if (this.failT > 1.5) this.failCard(); return }
    if (this.chase) { this.driveChase(dt, this.chase); return }
    if (this.routing) { w.view(dt0, s.path, s.s, s.facing, 1, 0, false); this.signalWait(dt0); return }
    if (this.auto) { sandbox(); this.pilot(dt) } const H = this.halt; this.halt = 0; this.waving(dt); if (this.stall) { this.stall.update(dt, this.auto); for (const p of this.leavers) if (!p.path.length) p.g.visible = false } this.coalT -= dt; this.clk += this.dw ? 0 : dt
    if (this.cruise && !this.dw) { /* 逃命時由司爐控制車速，玩家專心瞄準 */ const g = s.path.at(s.path.g, s.s) * s.facing, e = Math.min(this.cruise, this.lim * .92) * (this.numb > 0 ? .52 : 1) - Math.abs(s.v); s.reg = clamp(e * .6 + Math.max(0, g) * 8); s.brake = clamp(-e * .45 + Math.max(0, -g) * 8.6 - (e > 0 ? e : 0)); s.whistle = I.whistle; s.sand = s.injector = false; I.reg = s.reg; I.brake = s.brake; u.sync() }
    else if (this.dw) { s.reg = 0; s.brake = 1; s.sand = false; s.whistle = s.P > 1 ? I.whistle : 0; s.injector = false; s.u.fill(0); const main = this.rear > 0; if (main) { s.bed = damp(s.bed, .8, .5, dt); s.W = damp(s.W, .82, .6, dt); s.sandLeft = damp(s.sandLeft, 1, .8, dt); s.P = damp(s.P, Math.max(s.P, 9), .4, dt) } this.dw.t += dt; if (this.dw.t > 3 && this.dw.t < 90 && !this.dw.quiet) u.due = 0, u.act(this.dw.t > 5 ? ICON.play : null); if ((this.dw.t > 2.2 && this.dw.end()) || (this.dw.t > 60 && !this.dw.quiet)) { const f = this.dw.fin; this.dw = null; u.act(null); w.override = null; for (const q of this.walkers) if (q.t <= 900 && !(q.t > 5 && !q.on)) { q.t = 999; if (q.p.path.length) { q.p.path = [] } q.end?.() } f(); if (this.st !== 'drive') return } }
    else { s.reg = this.grab || H ? 0 : I.reg; s.brake = Math.max(H, this.grab ? this.grabB : 0, I.brake); s.sand = I.sand; s.whistle = (s.tune.diesel || s.P > 1) ? I.whistle : 0; s.hand = damp(s.hand, I.hand ? 1 : 0, 6, dt); s.injector = I.inj }
    const px = s.drag; if (this.pushing) s.drag = Math.max(px, .28); s.step(dt); if (this.pushing) s.drag = px
    this.place(dt); for (const e of this.ev) if (!e.done && e.p === s.path || e.e.k === 'runaway') { if (!e.done) e.upd(dt) } if (this.failWhy) return
    if (this.plow) { this.plough(dt, Math.abs(s.v)); if (this.failWhy) return }
    { const j = this.m.job; if (this.armT > 0) this.armT -= dt; if (j === 'mail' || j === 'log') for (const c of w.train.cars) { if (c instanceof MailCar) { c.out = damp(c.out, this.armT > 0 ? 1 : 0, this.armT > 0 ? 16 : 5, dt); c.arm.rotation.y = 1.5 * (1 - c.out) } if (c instanceof LogCar) { const i = w.train.cars.indexOf(c); c.lean = damp(c.lean, clamp((s.roll[i] ?? 0) * 2.2, -.2, .2), 4, dt); c.logs.rotation.z = c.lean * .5; c.logs.position.x = -c.lean * .35 } } if (j === 'log') { if (!this.dw && (s.over > .9 || this.speedRule === 'log')) this.speedLesson('log', s.over, .9); this.tumble(dt); if (s.over > .93 && !this.dw) this.spill((s.over - .9) * 46 * dt) } }
    // 每次從停止起步，前十秒特別有力，之後慢慢回到平常
    { const k0 = this.rookie ? 1.3 : .4; this.roll = Math.abs(s.v) < .3 ? 0 : this.roll + dt; s.kick = lerp(this.m.job === 'log' ? 1.8 : 3.4 /* 原木怕晃，起步輕一點 */, k0, ss(9, 15, this.roll)) }
    this.greet(dt); this.side.update(dt, s.whistle, s.s, s.path === A, this.cheer)
    // 進站前的人群
    if (st.k === 'stop' && !this.spawned.has(st.st.id) && st.p === s.path && st.s - s.s < 280) { this.spawned.add(st.st.id); this.crowd(st.st, st.load === 'on' ? 'wait' : 'off') } for (let i = this.folk.length - 1; i >= 0; i--) { const f = this.folk[i]; if (f.path === s.path && s.s - f.s > 190) { w.sc.remove(f.p.g); f.p.rig.mesh.skeleton.dispose(); this.folk.splice(i, 1) } } if (st.k === 'stop' && st.load === 'meet') this.meet(dt, st)
    // 步驟
    const v = Math.abs(s.v), dir = s.v * s.facing; this.still = v < .06 ? this.still + dt : 0; this.crawl = v < .7 ? this.crawl + dt : 0; let d: number | null = null; const needRev = st.k === 'switch' && this.sw === 1; let revShow = needRev || s.rev !== s.facing
    if (!this.dw) {
      if (st.k === 'stop' && st.p === s.path) { d = st.s - s.s; if (this.still > .45 && Math.abs(d) < 12) { this.arrive(st, d); d = null; this.grab = false } else { if (this.still > 1.5 && d >= 12 && d < 70 && I.reg < .1) this.talk('short', 9); if (d < -12) { revShow = true; if (v < 3) this.talk('over', 12); if (s.rev === s.facing && v < .3) this.hint('rev') } if (d < -170) { this.fail('missed'); return } if (d < 200 && d > 40 && this.m.id === 'm1') this.talk('t_stop', 60) } }
      else if (st.k === 'switch' && st.p === s.path) { d = null; const S = st.p.len - STUB; if (s.s > S - 170) this.talk('sw1', 999); if (this.sw === 0) { const need = S + 3 - this.rear, room = s.path.len - 1.4 - this.front; if (v > .3) this.slow(need + (room - need) * .35, room) } if (this.rear > S + 3) { if (this.still > .3 && this.sw === 0) { this.sw = 1; this.au.ratchet(); this.au.clank(.7); this.talk(st.line, 5, true) } if (this.sw === 0) this.hint(I.reg > .05 ? 'regDown' : 'brkUp') } if (needRev) { this.hint(I.reg > .05 ? 'regDown' : 'rev'); u.el.rev.classList.add('need') } }
      else if (st.k === 'pass' && s.path === st.p && s.s > st.s) { this.advance(); if (this.routing) return } else if (st.k === 'spur' && s.path === SPUR && s.s > SAND_FROM && this.still > .7) { this.i++; this.talk('saved', 5, true); this.au.play('dawn', 2); s.drag = 0; this.hold(() => this.dw!.t > 4.5, () => this.finish()) }
    }
    if (!needRev && u.el.rev.classList.contains('need')) u.el.rev.classList.remove('need'); if (u.el.rev.classList.contains('hide') === revShow) u.el.rev.classList.toggle('hide', !revShow)
    // 失敗與警告
    if (s.derail) { this.fail('derail'); return } const end = s.path.len - 1.4; if (this.front > end && s.path !== SPUR) { if (v > 2.4) { this.fail('buffer'); return } if (dir > 0) { s.u.fill(0); s.q = s.q.map(q => q - (this.front - end) * s.facing) } } else if (st.k === 'switch' && this.front > end - 26 && v > 1.5) this.talk('buffer', 6)
    if (dir < -.25 && s.rev === s.facing) { this.backS += v * dt; if (this.backS > 1.5) this.talk('back', 9); if (this.backS > 70) this.fail('back') } else if (dir >= 0) this.backS = 0; if (s.rev !== s.facing && v > .3 && this.sw !== 1 && ((d !== null && d > 190) || (s.facing > 0 && s.tail < 4))) { this.fail('back'); return } if (s.slip > .35) this.talk('slip', 14); if (s.over > 1.02) this.talk('fast', 9); const gr = s.path.at(s.path.g, s.s); if (!s.tune.diesel && v < .3 && I.reg > .6 && s.P < 5 && gr > .02) { this.talk('stall', 15); if (!this.ghostK && s.bed < .9) this.hint('coal') }
    if (this.failWhy) return
    if (this.m.id === 's6' && !this.dw && s.s - (this.checkpoint?.pos ?? this.m.s) >= 75) this.point(false,s.s)
    // 評分
    if (v > .3) { if (Math.abs(s.acc) > 1.3 && !((this.launch > 0 || (this.roll < 15 && s.acc * s.rev > 0)) && s.brake < .1)) this.sc[0] -= 8 * dt; /* 起步有力是遊戲給的，不扣平穩 */ if (s.slip > .3) this.sc[0] -= 3 * dt; if (s.over > .97 && this.m.job !== 'log') this.sc[1] -= (s.over - .9) * (s.bend && s.s > s.bend.a - 20 && s.s < s.bend.b + 40 ? 4 : 38) * dt } if (this.save.km >= 0) { /* 里程於結算時累加 */ }
    // 鋼軌接縫
    const jn = Math.floor((s.s + 2) / 9.6); if (jn !== this.joint) { this.joint = jn; this.au.clack(v, w.mode === 2 ? .5 : 1); if (w.mode === 0) w.shake = Math.max(w.shake, clamp(v / 14) * .5) } if (s.over > 1) w.shake = Math.max(w.shake, (s.over - .95) * 2)
    w.steam(dt, s, s.whistle); w.view(dt0, s.path, s.s, s.facing, 1, s.v, u.drag); this.teach(d, v, dt0); /* 正在等他做哪一樣，手就比哪一樣 */ if (this.must) this.ghostK = this.must
    if (this.ghostK === 'cord' && !s.tune.diesel && s.P <= 1) {
      // 鍋爐要有時間回壓，不可停住物理等待無法發出的汽笛。
      this.must = this.hornRule = ''
      this.ghostK = ''
      this.hint(s.lowWater ? 'water' : I.inj ? 'release' : s.bed < .45 ? 'coal' : I.reg >= .06 ? 'regDown' : s.airFail || u.el.brk.classList.contains('hide') ? 'hand' : 'keepB')
    }
    this.prove(v, dt0); this.wait(dt0, v); this.help(dt0, v, d); if (!(this.hudN % 2) || u.drag || this.dw) this.lead(); u.vig((s.over - .98) * 2.2); u.brakeTarget = this.needB; if (!this.fast) u.ghost(this.saw?.on ? this.saw.p < .3 || this.calm > 5 || this.T - this.sawT > (this.did('saw') ? 3 : .8) ? 'saw' : '' : this.failWhy || this.st !== 'drive' || (this.dw && this.ghostK !== 'act') ? '' : this.ghostK as Ghost, dt0); if (++this.hudN % 3 === 0 && !this.fast && !this.stall && !this.saw?.on) this.hud(this.hudN % 12 === 0, d)
  }
  /** 從青竹發車時，對向列車剛好從旁邊的股道進站 */
  private come = -1
  private greet(dt: number) {
    if (this.come < 0) return; const w = this.w, st = STATIONS[0], T = w.opp; if (this.oppOn || this.sim.path !== A || this.sim.s > 400) { this.come = -1; if (!this.oppOn) T.g.visible = false; return }
    if (this.come <= 32 && dt) return
    const v = Math.min(9, Math.sqrt(Math.max(0, this.come - 32) * 2 * .55)); this.come -= v * dt; T.dist += v * dt; T.drv = T.dist / .42; T.place(A, this.opposed(this.come), -1, this.flatRoll, clamp(v / 12), this.T, this.siding); if (v > .5 && Math.random() < .1) this.au.clack(v, .5); if (this.T > .9 && !this.said.has('horn')) { this.said.set('horn', this.T); for (const [f, a] of [[311, 0], [370, 0], [311, .55], [370, .55]]) this.au.tone(f, .42, .07, 'sawtooth', 0, .5, a, .03) }
  }
  /** 會車：對向柴油列車 */
  private meet(dt: number, st: Extract<Step, { k: 'stop' }>) {
    const w = this.w, off = loopOff(st.st), late = this.clk > st.par; if (!this.oppOn) { if (st.s - this.sim.s > 260 && !this.dw) return; this.oppOn = true; w.opp.setup(this.others(this.sim.tune.diesel ? ['steam', 'tender', 'wood'] : ['diesel', 'wood', 'view'])); for (const c of w.opp.cars) c.dirt = .3; w.opp.g.visible = true; this.oppS = late ? st.s + 6 : st.s + 230; this.oppV = 0 }
    const go = !!this.dw && this.dw.t > (late ? 1.5 : .2), tv = go ? (this.oppS < st.s - 60 ? 9 : 7.2) : 0; this.oppV = damp(this.oppV, tv, go ? .7 : 2, dt); this.oppS -= this.oppV * dt; w.opp.dist -= this.oppV * dt * -1; w.opp.drv = w.opp.dist / .42; w.opp.place(A, this.opposed(this.oppS), -1, this.flatRoll, clamp(this.oppV / 12), this.T, off); if (go && this.oppV > 1 && Math.random() < .3) { const q = w.opp.cars[0], h = V(0, 2.6, -1.6).applyMatrix4(q.m); w.puffs.add(h.x, h.y, h.z, 0, 3, 0, { life: 1.4, s0: .2, s1: 1.5, a: .22, col: [.2, .2, .2] }) } if (go && this.dw!.t > 1.2 && !this.said.has('horn')) { this.said.set('horn', this.T); for (const [f, a] of [[311, 0], [370, 0], [311, .55], [370, .55]]) this.au.tone(f, .42, .09, 'sawtooth', 0, .5, a, .03) } if (this.oppV > .5 && Math.random() < .12) this.au.clack(this.oppV, clamp(1 - Math.abs(this.oppS - this.sim.s) / 60) * .8)
  }
  /** 前面沒事、也還沒到站：這時候停著就是該開走 */
  private clearAhead(d: number | null) { const s = this.sim; return (d === null || d > 11) && s.rev === s.facing && this.sw !== 1 && !s.airFail && !this.signalAhead() }
  private signalAhead() { const f = this.front; for (const q of this.ev) if (q.e.k === 'signal' && q.haz && !q.done && q.p === this.sim.path && q.s - f < 70 && q.s > f - 5) return true; return false }
  /** 這個動作玩家自己做過了嗎（過了關不算，司爐代做的也不算） */
  private did(k: string) { return this.seen.includes(lessonKeys[k] ??= 'x:' + k) }
  /** 玩家自己做到了：記住，打個勾，才教下一樣 */
  private got(k: string) { if (this.did(k) || this.auto) return; this.seen.push('x:' + k); store(this.save); if (k === this.ghostK || k === 'saw') { this.ui.good(); this.au.bell(1318, .1); this.ui.buzz(18) } }
  /** 玩家最後一次自己動每個控制項的時間 */ private mine: Record<string, number> = {}; private cordT = 0; private braked = false; private bad0 = -9; private sawT = -9; private miss = false; /** 現在的手比的是雪簷 */ private led = false; private aimTarget: THREE.Vector3 | null = null
  private aimRule() { return this.cruise ? 'ava' : this.led ? 'ledge' : 'aim' }
  /** 推桿和汽笛看結果：推到車會動、收到底、煞到停、拉夠久，才算學會 */
  private recent(k: string, t = 3) { return this.T - (this.mine[k] ?? -99) < t }
  private prove(v: number, dt: number) {
    if (this.auto) return; const I = this.ui.inp; /* 汽門：自己推的、而且車真的因此開動了，或推到近一半 */ if ((I.reg >= .45 && this.recent('regUp')) || (I.reg >= .28 && v > .5 && this.sim.acc * this.sim.rev > .05 && this.recent('regUp', 6))) this.got('regUp'); if (I.reg < .06 && this.recent('regDown')) this.got('regDown'); if (I.brake < .08 && this.recent('brkDown')) this.got('brkDown'); if (!this.did('cord') || this.hornRule) { this.cordT = this.held?.k !== 'whistle' && this.ui.cordDown /* 手指真的還拉著：點一下多響的那半秒不算 */ && I.whistle > .3 && this.sim.whistle > .3 ? this.cordT + dt : 0; if (this.cordT > .45) this.got('cord') } else this.cordT = 0; this.lastHorn = this.hornRule; if (this.braked && v < .2) { if ((I.brake > .12 || this.dw) && this.recent('brkUp', 60)) this.got('brkUp'); this.braked = false }
  }
  /** 正在等玩家自己做的是哪一樣、時間現在走多快（1＝平常，0＝停住） */ private must = ''; private needB = .25; private lag = 0; private lagK = ''; private slowK = 1; private stuck = 0; private crewT = -9
  /** 第一次遇到、還沒自己做過的操作：遊戲不代做，時間慢慢停下來，手和按鈕放大等他；一做，時間就接著走 */
  private wait(dt: number, v: number) {
    const k = this.ghostK, I = this.ui.inp, S = this.snow, L = /^(cord|look|cam|mini|coal|water|sand)$/, known = !k || k === 'release' || /^(keep|keepB|regUp|brkDown|rev)$/.test(k) || (/* 郵袋：等到圈縮到底才停下來等，太早停會教錯時機 */ k === 'act' ? true : k === 'aim' ? (/* 還噴不到就先不等 */ this.cruise > 0 && !S.reach(S.ball())) || this.seen.includes(this.cruise ? 'ava' : this.led ? 'x:ledge' : 'aim') : this.did(k)), M = this.must
    const q = M || k, rule = q === 'aim' ? this.aimRule() : q, doing = q === 'cord' ? I.whistle > .3 && (this.held?.k === 'whistle' || (!this.hornRule && this.ui.cordDown)) : q === 'water' ? I.inj : q === 'sand' ? I.sand : q === 'hand' ? I.hand : q === 'look' ? this.ui.drag : q === 'aim' ? ((!!S.finger || S.crew > 0) && !!this.aimTarget && S.lock?.pos === this.aimTarget) : q === 'regDown' ? I.reg < .06 : q === 'brkUp' ? I.reg < .06 && I.brake >= this.needB - .02 : q === 'act' ? this.armT > 0 : false
    if (rule !== this.lagK) { this.lagK = rule; this.lag = this.stuck = 0 } if (k && !known && !doing) this.lag += dt; const on = !this.auto && !this.failWhy && !this.dw && !this.saw?.on && (q === 'act' ? !!M : v > .3) && !doing && (!!M || (!known && this.lag > (L.test(k) ? 4.5 : 2.5)))
    this.slowK = on ? this.slowK < .03 || (M === 'act' && v < .7) ? 0 : damp(this.slowK, 0, M ? 7 : 4, dt) : this.bagWindow ? damp(this.slowK, .4, 9, dt) : this.slowK > .97 ? 1 : damp(this.slowK, 1, 9, dt); const c = this.ui.root.classList; if (c.contains('held') !== this.slowK < .6) c.toggle('held')
    /* 停在這裡等也要有出口，不可以卡住：二十秒沒做成就從頭再比一次；四十秒還是不行，這一次由司爐做（冒出司爐帽），不算學會，下次遇到再教。早就會的、或這一趟幫過的，等八秒 */
    if (!this.auto && this.hornRule && q === 'cord' && !this.held && !this.did(this.hornRule)) {
      const t = this.hornTime
      this.hornTime += dt
      if (t < 20 && this.hornTime >= 20) this.recall()
      if (this.hornTime >= 40) { this.hornTime = 0; this.rescue('cord') }
      return
    }
    this.hornTime = 0
    if (this.slowK === 0) { const soon = !this.speedRule && (this.did(rule) || this.gave.has(rule)), t0 = this.stuck; this.stuck += dt; if (!soon && t0 < 20 && this.stuck >= 20) this.recall(); if (this.stuck > (soon ? 8 : 40) && !this.held) { this.stuck = 0; this.rescue(q) } }
  }
  /** 這一趟司爐代做過哪幾樣；這一趟先不再教哪幾樣 */ private gave = new Set<string>(); private rested = new Set<string>()
  /** 等太久了：響一聲，手從頭再比一次 */
  private recall() { this.bad0 = this.T; this.ui.again(); this.au.bell(1175, .1); this.ui.buzz(18) }
  /** 等不到：司爐做這一次。不記成學會 */
  private rescue(k: string) {
    const I = this.ui.inp; // 停住時遊戲時鐘也停了，先前推了一點的紀錄不能算成司爐完成的動作。
    delete this.mine[k]
    if (this.speedRule && k === 'brkUp') { this.rested.add(this.speedRule); this.speedRule = '' }
    if (k === 'brkUp') { delete this.mine.regDown; this.braked = false }
    const rule = k === 'aim' ? this.aimRule() : k; this.gave.add(rule); this.rested.add(rule); this.crewT = this.T; this.ui.aid(k)
    if (k === 'regUp') this.ui.nudge('reg', .55)
    if (k === 'brkDown') this.ui.nudge('brake', 0)
    if (k === 'cord') this.held = { k: 'whistle', t: 1.3 }; else if (k === 'regDown') { this.ui.nudge('reg', 0); this.au.clank(.2) } else if (k === 'brkUp') { this.ui.nudge('reg', 0); this.ui.nudge('brake', Math.max(I.brake, this.needB + .04)); this.au.ratchet() } else if (k === 'act') { this.own = -9; this.ui.onAct() } else if (k === 'aim') { this.snow.aim(0, 0, false); this.snow.crew = 4; this.snow.crewRule = rule; this.snow.crewTarget = this.aimTarget } else if (k === 'coal') this.coal(); else if (k === 'water') this.held = { k: 'inj', t: 4 }; else if (k === 'sand') this.held = { k: 'sand', t: 2 }; else if (k === 'hand') this.held = { k: 'hand', t: 3 }
    if (/^(reg|brk)/.test(k)) this.ui.regrip()
  }
  /** 放大手和按鈕：正在等他、或剛剛做反了，就一直放大 */
  private large(k: string) { const g = this.saw?.on ? this.T - this.sawT > 20 ? 'saw' : '' : this.ghostK; this.ui.call((this.slowK < .6 || this.T - this.bad0 < 2.5) && !/^(aim|look|keep|keepB|)$/.test(g) ? g : k) }
  private wrong = 0
  private learn(k: string) { if (this.st !== 'drive' || this.auto || this.ui.frozen || this.routing) return; if (k === 'cord') { this.cordT = 0; if (this.chase) this.chase.hornTime = 0 } this.mine[k] = this.T; /* 做反了、或按了別的：馬上放大，手從頭再比一次 */ { const g = this.ghostK, R: Record<string, string> = { regUp: 'regDown', regDown: 'regUp', brkUp: 'brkDown', brkDown: 'brkUp' }; if (g && g !== k && (R[k] === g || this.slowK < .6 || ++this.wrong >= 2)) { this.wrong = 0; this.bad0 = this.T; this.ui.again() } else if (g === k) this.wrong = 0 } if (k === 'act') { if (this.m.job === 'mail' && !this.dw && this.armT <= 0) this.own = this.T; return } if (/^(regUp|regDown|brkUp|brkDown|cord)$/.test(k)) return; const s = this.sim; if (this.w.override || this.did(k) || /* 按了沒有作用的不算 */ (k === 'rev' && Math.abs(s.v) > .5) || (k === 'coal' && (s.bed > .97 || this.coalT > 0 || s.tune.diesel)) || (k === 'water' && s.W > .97) || (k === 'sand' && s.sandLeft < .03)) return; this.got(k) }
  /** 上一次自己按大按鈕（伸鐵臂）的時間 */ private own = -9
  /** 這一關還沒學會的下一樣。以前的關沒學到的也在這裡補。快到站、前面有狀況、或遊戲正在幫忙停車時先不教 */
  private lesson(v: number, d: number | null) {
    const s = this.sim, f = this.front; if ((d !== null && d < v * v / .84 + 60) || s.rev !== s.facing || s.airFail || this.back0 > 0 || this.grab) return ''; for (const q of this.ev) if ((q.haz || q.e.k === 'cross') && !q.done && q.p === s.path && q.s - f < 70 && q.s > f - 5) return ''
    for (const m of MAIN) if (m === this.m.id || this.save.stars[m]) for (const k of TEACH[m]) { if (this.did(k) || this.rested.has(k) || /* 雪山上手指按畫面是瞄準噴雪，這時候教轉頭看會打架 */ (k === 'look' && this.snow.aims) || (k === 'mini' && s.reg < .05 && v < 1.2) || (k === 'cam' && !this.i) || ((k === 'coal' || k === 'water') && s.tune.diesel) || /* 現在做了也沒用 */ (k === 'coal' && s.bed > .9) || (k === 'water' && s.W > .9) || (k === 'sand' && (s.sandLeft < .1 || this.plow))) continue; if (k === 'regUp' && this.ui.inp.brake > .1 && !this.did('brkDown')) return 'brkDown'; if (k !== 'regUp' && v <= 1.2) return ''; return k } return ''
  }
  /** 多久沒碰畫面了 */ private calm = 0
  /** 一次只示範一樣：現在最該做的那一樣。沒有特別要做的時候，手就停在桿子上 */
  private teach(d: number | null, v: number, dt: number) {
    this.calm = this.ui.active(300) ? 0 : this.calm + dt; if (this.dw) { if (!this.ghostK && this.dw.t > 5.3 && !this.dw.quiet && (this.rookie || this.calm > 5)) this.ghostK = 'act'; return } if (this.cruise) return; /* 逃雪崩時只教噴雪球，不插別的課 */ this.teach1(d, v); if (this.ghostK || this.back0 > 0) return
    const s = this.sim, I = this.ui.inp; if (v < .5 || s.rev !== s.facing || s.airFail || !(this.rookie || this.calm > 5)) return
    const k = I.brake > .06 ? v < 2.5 && (d === null || d > 16) ? 'brkDown' : 'keepB' : I.reg < .45 && v < Math.min(6, this.lim * .6) && (d === null || d > 150) ? 'regUp' : 'keep'; /* 開過的路線：好好開著就不打擾 */ if (this.fresh || k === 'regUp' || k === 'brkDown') this.ghostK = k
  }
  private teach1(d: number | null, v: number) {
    const s = this.sim, I = this.ui.inp; if (this.dw || this.ghostK) return; const first = !this.save.stars.m1 || this.redo || this.fresh, D = v * v / (first ? .84 : 1.7) + Math.min(first ? 16 : 6, v * 4 + 1.5), up = !!s.path && s.path.at(s.path.g, s.s) * s.facing > .015
    if (this.handed && v > .3 && (d === null || d > 200)) { this.hint('regUp'); return }
    // 開過頭：先停下，再換向；快到站：停車比加煤重要
    if (d !== null && s.rev !== s.facing && this.sw !== 1) { // 倒車回月台：慢慢退，到了就停
      if (d > 12) { if (v > .3) this.slow(0); else this.hint('rev') } else if (d > -4) { if (v > .15) this.slow(0) } else if (v < .3) this.hint(I.brake > .1 ? 'brkDown' : 'regUp'); else if (v > 3 && I.reg > .06) this.hint('regDown'); else this.slow(-d); return
    }
    if (d !== null && d < -12) { if (v > .3) this.slow(0); return }
    if (s.v * s.facing < -.3 && s.rev === s.facing) { if (I.brake < .6) this.hint('brkUp'); return }
    if (d !== null && v > .3 && d > 1 && d < D) { this.slow(d); if (first && !this.ghostK && d > 24 && I.brake > .08 && I.reg < .06) { const dec = -s.acc * Math.sign(s.v || 1); if (dec > .1 && v * v / (2 * dec) < d * .6 - 8) this.hint('brkDown') } return }
    if (s.over > (this.m.job === 'log' ? .9 : 1) && !s.airFail) { /* 木頭在 .93 就開始掉，先提醒 */ if (I.reg > .06) this.hint('regDown'); else if (I.brake < .4) this.hint('brkUp'); if (this.ghostK) return }
    if (!(s.slip > .5 || (!s.tune.diesel && (s.bed < (first ? .4 : .26) || s.W < .22)))) { const L = this.lesson(v, d); if (L) { this.hint(L); return } }
    // 停著不動太久：示範鬆煞車、推汽門（等號誌的時候除外）
    if (v < .7 && this.crawl > (first ? .6 : 5) && this.clearAhead(d)) { if (I.reg < (up ? .5 : .28) && (I.brake <= .1 || this.did('brkDown'))) { /* 自己鬆過煞車以後，汽門推上去煞車會跟著鬆開：只要一個動作就走得了。還沒鬆過就先教鬆煞車 */ this.talk('t_reg', 30); this.hint('regUp'); return } if (I.brake > .1) { this.talk('t_brk', 30); this.hint('brkDown'); return } if (I.reg < .3 || (this.crawl > 7 && I.reg < .9 && s.slip < .3)) { this.talk('t_reg', 30); this.hint('regUp'); return } }
    if (this.i === 0 && v > 1.2) this.talk('t_go', 999); if (d !== null && d < D) return
    if (!s.tune.diesel) { if (s.bed < (first ? .4 : .26)) { this.talk('t_coal', 40); this.hint('coal'); return } if (s.W < .22) { this.talk('t_water', 40); this.hint('water'); return } } if (s.slip > .5) { if (s.sandLeft > .02) this.hint('sand'); else if (I.reg > .55) this.hint('regDown') }
  }
  /** 前方 d 公尺要停：還沒收汽門、或煞得不夠，才出手勢 */
  private slow(d: number, wall = 0) { const s = this.sim, I = this.ui.inp, v = Math.abs(s.v); if (v < .15 || d > v * v / .84 + Math.min(16, v * 4 + 1.5) + (wall ? 25 : 0)) return; /* 還沒自己停過車：再不煞就來不及的時候，停在這裡等他煞夠 */ if (I.reg < .06 && I.brake > .12) this.braked = true; if (!this.did('brkUp')) { const need = v * v / (2 * (Math.max(0, d) + (wall ? 1.5 : 4))); if (need > .5) { this.needB = clamp(need * 1.05 + .05, .25, .95); if (I.reg > .06) this.must = 'regDown'; else if (I.brake < this.needB - .02) { this.must = 'brkUp'; this.hint('brkUp'); return } } } if (I.reg > .06) { this.hint('regDown'); return } const dec = Math.max(.04, -s.acc * Math.sign(s.v || 1)); if (I.brake < .95 && v * v / (2 * dec) > d + (wall ? 1 : 5)) this.hint('brkUp'); else if (v < 1.4 && I.brake < .3 && !wall && s.path.at(s.path.g, s.s) * Math.sign(s.v || 1) > .012 && d < 16) this.hint('brkUp'); else if (wall && I.brake > .08 && dec > .1 && v * v / (2 * dec) < d - 12) this.hint('brkDown') }
  /** 前方的標記：先指擋路的東西，沒有就指下一站。遠的時候沿著鐵軌指，近了就停在要停的地方 */
  private wp = V(); private wy = .29; private lead() {
    const u = this.ui, s = this.sim, w = this.w; if (this.fast) return; if (this.dw || this.failWhy || w.override || w.fly > 0 || this.cruise || !s.path) { u.way(''); return }
    const f = this.front; let k = '', S = 1e9; for (const q of this.ev) { const ahead = q.bagDistance ?? q.s - f; if (q.done || q.p !== s.path || (q.e.k === 'signal' ? ahead < -4 : ahead <= 0) || ahead > 170 || q.s > S || !(q.haz || q.e.k === 'cross' || q.e.k === 'bag')) continue; const c = q.e.k; k = c === 'cow' || c === 'animal' ? 'cow' : c === 'cross' || c === 'ice' ? 'horn' : c === 'bag' ? 'bag' : c === 'signal' ? /* 先停，停好了換成鳴笛 */ !q.waitingFlag && (s.tune.diesel || s.P > 1) && this.signalStopped(q.s - f) ? 'horn' : 'halt' : 'warn'; S = q.s }
    if (!k) { let i = this.i; while (this.m.id !== 's6' && this.m.steps[i]?.k === 'pass') i++; const t = this.m.steps[i]; if (!t) { u.way(''); return } k = t.k === 'stop' ? 'stn' : t.k === 'pass' ? 'lamp' : 'sw'; S = t.k === 'spur' ? s.path === SPUR ? 1e9 : SPUR_AT : t.p !== s.path ? 1e9 : t.k === 'switch' ? /* 車頭要開到這裡，車尾才過得了轉轍器 */ Math.min(s.path.len - 3, t.p.len - STUB + 5 + f - this.rear) : t.s; if (this.sw === 1) k = 'rev' } else S += 1
    const D = S - f, a = clamp(D, -30, 95), q = w.beside(s.path, clamp(f + a, 0, s.path.len), 0, this.wp); q.y += D < 60 ? 3.6 : 5.2; q.project(w.cam); const back = q.z > 1, rx = (back ? -q.x : q.x) * .5 + .5, ry = back ? .8 : .5 - q.y * .5, x = clamp(rx, .2, .72), y = clamp(ry, this.wy += ((this.talkT > 0 ? .41 : .29) - this.wy) * .15 /* 有字的時候讓到字下面 */, .66); /* 目標在畫面外：尖角朝著它 */ u.way(k, x * VW, y * VH, lerp(1.12, .86, clamp(D / 220)), back ? (rx < .5 ? 1.57 : -1.57) : Math.abs(rx - x) > .05 || Math.abs(ry - y) > .14 ? Math.atan2((ry - y) * VH, (rx - x) * VW) - Math.PI / 2 : 0)
  }
  /* ───── 抬頭顯示 ───── */
  private mw = 0; private mh = 0; private hk = 0; private plate = 0; private lim = 99; private hud0: Hud = { P: 0, bed: 0, W: 0, v: 0, vmax: 0, reg: 0, brake: 0, slip: 0, sand: 0, handHeat: 0, diesel: false, plow: false, low: false, solo: false, hw: true, hb: true }
  /** 停著時轉了螢幕：錶盤要重畫 */ dials() { this.ui.gauges(this.hud0) }
  private hud(slow: boolean, d: number | null = null) {
    const s = this.sim, u = this.ui, v = Math.abs(s.v), st = this.step; let lim = this.lim, plate = this.plate; if (s.path && (this.hk = (this.hk + 1) % 4) === 0) { lim = 99; plate = 0; for (let a = 0; a < 26 + v * v / .9; a += 7) { const S = s.s + a; if (S > s.path.len) break; const l = s.lim(s.path, S); if (a < 60) lim = Math.min(lim, l); if (v > Math.sqrt(l * l + 2 * .42 * a) * .86 && (!plate || l < plate)) plate = l } this.lim = lim; this.plate = plate } const hot = s.over > .98 || (plate > 0 && v > plate * 1.1); { /* 前面有落石：牌子直接寫慢慢推的速度 */ const rk = this.ev.some(q => q.e.k === 'rock' && q.haz && !q.done && q.p === s.path && q.s - this.front < 70); if (this.chase) u.limit(this.chase.curve ? 23 : 0, v > 6.35); else if (rk) u.limit(10, v > 2.9); else u.limit(plate ? Math.max(10, Math.floor(plate * KM / 5) * 5) : 0, hot) }
    { const h = this.hud0; h.P = this.plow ? 2.5 + Math.min(1.4, this.snow.strain) * 6.4 : s.tune.diesel ? 8 + s.reg * 2 : s.P; h.bed = Math.min(1, s.bed); h.W = s.W; h.v = v * KM; h.vmax = lim * KM; h.reg = s.reg; h.brake = s.brake; h.slip = s.slip; h.sand = s.sandLeft; h.handHeat = s.handHeat; h.diesel = s.tune.diesel; h.plow = this.plow; h.low = s.lowWater; h.solo = this.solo; h.hw = this.knows('water'); h.hb = this.knows('coal'); u.gauges(h) }; const dec = -s.acc * Math.sign(s.v || 1); u.stopMeter(d !== null && d < 95 && d > -40 && !this.dw ? d : null, d !== null && dec > .12 ? d - Math.sign(s.v * s.facing) * v * v / (2 * dec) : null)
    if (!slow) return; { /* 現在按了沒用的就暗下來 */ const E = u.el, f = (id: string, b: boolean) => { if (E[id].classList.contains('off') !== b) E[id].classList.toggle('off', b) }; f('coal', s.bed > .97); f('water', s.W > .96); f('sand', s.sandLeft < .03); f('rev', v > .5); f('cord', !s.tune.diesel && s.P <= 1) } { const m = u.el.mini; if (!m.classList.contains('wait')) { if (!this.mw) { this.mw = m.clientWidth; this.mh = m.clientHeight } if (this.mw) { const H = this.here(); this.rm.base(u.el.minic as HTMLCanvasElement, H, this.mw); u.mini(this.rm.pose(H, this.mw, this.mh)) } } }
    if (this.chase) return
    if (this.m.id === 's6' && st.k === 'pass') {
      const last = this.m.steps.at(-1)!
      const left = (last.k === 'stop' ? last.par : 0) - this.clk, t = Math.abs(left)
      u.goal(`<span>${ICON.lamp}</span><b>${Math.max(0,Math.ceil(st.s - s.s))} m</b><span class="${left < 0 ? 'late' : ''}">${ICON.clock}${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}</span>`)
      return
    }
    let g = ''; let tgt: Step = st; for (let k = this.i; k < this.m.steps.length && tgt.k === 'pass'; k++) tgt = this.m.steps[k]; if (tgt.k === 'stop') { let D = 0; for (let k = this.leg; k < this.legs.length; k++) { const q = this.legs[k], a = k === this.leg ? s.s : q.a; if (q.p === tgt.p && tgt.s <= q.b + 1 && tgt.s >= q.a) { D += tgt.s - a; break } D += q.b - a } const r = tgt.par - this.clk, mm = Math.floor(Math.abs(r) / 60), sec = String(Math.floor(Math.abs(r) % 60)).padStart(2, '0'); g = `<span>${tgt.st.name}</span><b${D < -3 ? ` class="late">${ICON.rev}` : '>'}${D > 1000 ? (D / 1000).toFixed(1) + ' km' : D < -3 ? Math.round(-D) + ' m' : Math.max(0, Math.round(D)) + ' m'}</b><span class="${r < 0 ? 'late' : ''}">${ICON.clock}${mm}:${sec}</span>` } else if (tgt.k === 'switch') g = this.sw ? `<span>${ICON.rev}</span>` : `<span>${ICON.sw}</span><b>${Math.max(0, Math.ceil(tgt.p === s.path ? tgt.p.len - STUB + 3 - this.rear : tgt.s - s.s))} m</b>`; else if (tgt.k === 'spur' && s.airFail) g = `<span>${ICON.sw}</span><b>${Math.max(0, Math.round(SPUR_AT - s.s))} m</b>`; if (this.m.job === 'log') g += `<span class="${this.sc[1] < 60 ? 'late' : ''}">${ICON.log}${Math.round(this.sc[1])}%</span>`; else if (this.m.job === 'mail') g += `<span>${ICON.bag}${this.bags.join('/')}</span>`; else if (this.snow.total) g += `<span>${ICON.man}${this.snow.made}/${this.snow.total}</span>`; u.goal(this.dw ? '' : g)
  }
  /* ───── 自動駕駛（測試用） ───── */
  bad = ''
  private pilot(dt: number) {
    const s = this.sim, w0 = this.w.train.cars, I = this.ui.inp, st = this.step, v = Math.abs(s.v), dir = 1; I.whistle = 0; I.hand = false; I.sand = false; if (this.saw?.on) { this.sawMove(Math.sin(this.T * 7) > 0 ? VW * .03 : -VW * .03); return } if (this.dw) return; if (st.k === 'switch' && this.sw === 1) { I.reg = 0; I.brake = 1; if (v < .05) this.reverser(); this.ui.sync(); return } const tgt = this.m.steps.slice(this.i).find(q => q.k !== 'pass')!; let D = tgt.k === 'spur' ? 1e4 : tgt.p === s.path ? tgt.s - s.s : 1e4, lim = 14
    for (const e of this.ev) { if (e.done || e.p !== s.path || (this.bad === 'blind' && e.e.k !== 'cross')) continue; const d = e.s - this.front; if (e.e.k === 'cross' && d < 150 && d > 60) I.whistle = 1; if ((e.e.k === 'animal' || e.e.k === 'cow') && e.haz && d < 170 && d > 0) { I.whistle = 1 } if (e.e.k === 'signal' && e.haz) { if (d < 45 && v < .1) I.whistle = 1; lim = Math.min(lim, Math.sqrt(2 * .35 * Math.max(0, d - 14))) } if (e.e.k === 'tree' && e.haz) lim = Math.min(lim, Math.sqrt(2 * .35 * Math.max(0, d - 9))); if (e.e.k === 'bag' && this.bad !== 'whistle') { const i = w0.findIndex(c => c instanceof MailCar), q = e.s - (s.q[i] * s.facing + 1.5); if (q > 0 && q < v * .5 && this.armT <= 0) this.ui.onAct() } if (e.e.k === 'rock' && d < 170 && d > -30 && e.haz) lim = Math.min(lim, d > 25 && this.still < .1 && !this.said.has('rock_push') ? Math.sqrt(2 * .35 * Math.max(0, d - 22)) : 2.4) }
    if (this.bad === 'whistle') I.whistle = 0; if (this.bad === 'fast') lim = 20; else for (let a = 0; a < 120; a += 6) { const S = s.s + a; if (S < s.path.len) lim = Math.min(lim, Math.sqrt((s.lim(s.path, S) * .93) ** 2 + 2 * .3 * a)) } if (s.airFail) { I.reg = 0; if (this.bad !== 'none') { this.pump = s.handHeat > .5 ? false : s.handHeat < .15 ? true : this.pump; I.hand = this.pump && v > 9.3; I.sand = I.hand && v > 11.5 } if (s.s > 2080 && s.s < 2200 && this.bad !== 'whistle') I.whistle = 1; this.ui.sync(); return }
    if (this.plow) { for (let a = 0; a < 60; a += 5) { const p = this.snow.pace(s.path, this.front + a); if (p < 90) lim = Math.min(lim, Math.sqrt(p * p + 2 * .25 * a)) } for (const e of this.ev) if (e.e.k === 'ice' && e.haz && !e.done && e.s - this.front < 60 && e.s > this.front) I.whistle = .8 }
    lim = Math.min(lim, Math.sqrt(2 * .4 * Math.max(D - .5, 0))); if (this.m.id === 'm4') lim = Math.min(lim, 9); if (this.m.job === 'log' && this.bad !== 'fast') lim = Math.min(lim, 8.5) * .9; const g = s.path.at(s.path.g, s.s) * dir, e = lim - v; I.reg = e > 0 ? Math.min(.95, .25 + e * .35 + Math.max(0, g) * 8) : 0; I.brake = e < -.25 ? Math.min(1, -e * .45 + Math.max(0, -g) * 5) : 0; if (D < 6 && v < .4 && D > .4) { I.reg = .35 + g * 8; I.brake = 0 } if (D < .4 || lim < .06) { I.reg = 0; I.brake = 1 } if (s.slip > .1 || this.slick) I.sand = true; if (I.reg > 0) I.reg = Math.min(I.reg, .93 * s.mu() * 134000 / (43000 * Math.min(1, 7.4 / Math.max(.1, v)) * Math.min(1.06, s.P / 9.5))); if (s.bed < .6 && this.bad !== 'nofire') this.coal(); I.inj = s.W < .35 || (I.inj && s.W < .6); this.ui.sync(); void dt
  }
  private pump = true
  info() { const s = this.sim; return { st: this.st, m: this.m.id, i: this.i, s: +s.s.toFixed(1), v: +(s.v * KM).toFixed(1), P: +s.P.toFixed(1), W: +s.W.toFixed(2), bed: +s.bed.toFixed(2), clk: +this.clk.toFixed(0), dw: !!this.dw, sc: this.sc.map(q => +q.toFixed(0)), earn: this.earn, cash: this.save.cash, over: +s.over.toFixed(2), ...this.w.stats, tier: this.w.step } }
}
void DN
const stopOf = (id: string, p: Path) => STOPS.find(q => q.id === id && PATHS[q.path] === p)!
/** 慶典：軌道上方一串一串的燈籠 */
function lanterns(w: World, p: Path, a: number, b: number) { const k = new Kit(), n = Math.round((b - a) / 11), P = (s: number, x: number, y: number) => w.at(p, s, x, y).clone(); for (let i = 0; i <= n; i++) { const s = lerp(a, b, i / n), l = P(s, -5.2, 5.4), r = P(s, 5.2, 5.4); k.tint(.2); for (const q of [l, r]) k.cylY('iron', q.x, q.y - 2.7, q.z, .05, 5.6, 6); const M = Array.from({ length: 9 }, (_, j) => { const t = j / 8; return l.clone().lerp(r, t).setY(lerp(l.y, r.y, t) - Math.sin(t * Math.PI) * .7) }); k.tint(.1); k.pipe('iron', M.map(q => [q.x, q.y, q.z] as [number, number, number]), .012, 4); for (let j = 1; j < 8; j++) { const q = M[j]; j % 2 ? k.tint(1.25, .16, .08) : k.tint(1.2, .62, .1); k.at(q.x, q.y - .34, q.z, () => k.add('lampion', new THREE.SphereGeometry(.27, 10, 8).scale(1, .85, 1))) } } return k.build(w.tr.M, false) }
const u0 = (G: Game) => { const u = G.ui; u.aims = () => G.st === 'drive' && G.snow.aims; u.onAim = (x, y, on) => G.snow.aim(x, y, on) }
