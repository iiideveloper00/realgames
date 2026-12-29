/** 遊戲規則：任務流程、事件、評分、存檔 */
import * as THREE from 'three'
import { NightTrain } from './eve.ts'
import { FogRescue, rear as fogRear } from './fog.ts'
import { Chase } from './chase.ts'
import { Timber } from './timber.ts'
import { RescueScene } from './rescue.ts'
import { World, type CamMode } from './world.ts'
import { UI, ICON, TAP, onTap, onOut } from './ui.ts'
import { Guidance } from './guide.ts'
import { titleHtml, partOf, homeOf, snowAt, portalButton, portalHome } from './title.ts'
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
import { VOICED } from './lines.ts'
import { load, store, closed, tripOf, behind, sandbox, sessionOnly, purchase, trouble, townLv, type Save } from './save.ts'
import { Animal, Person, fit, has } from './creatures.ts'
import { early, job, rest } from './jobs.ts'
import { Coach, Steam, Plow } from './loco.ts'
import { BAZAAR, textMat, loopOff, bendSign, type Signal } from './track.ts'
import { D_INST, Kit } from './kit.ts'
import { LogCar, MailCar, MarketCar, logMesh, bagMesh } from './cars.ts'
import { GOODS, GICON, good, Stall, type Good } from './stall.ts'
import { PAINT, HORN, GARAGE, unlocked, stamps, towns } from './garage.ts'
import { fx, std, G as GU } from './mats.ts'
import { car, type CarKind } from './train.ts'
import { MOODS } from './env.ts'
import { breathe, clamp, damp, lerp, nap, noise, rng, ss, hy, VH, VW } from './util.ts'
// 每段按由左至右的號誌放行，下一段換一組。
const CODES = [[1,0], [2,0,1], [0,2,1,2]] as const
const lessonKeys: Record<string, string> = Object.create(null)
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), KM = 3.6
type Ev = { e: Evt, s: number, p: Path, haz: boolean, done: boolean, bagDistance?: number, cleared?: boolean, waitingFlag?: boolean, upd: (dt: number) => void, off?: () => void }
type Walker = { p: Person, t: number, go: () => void, end?: () => void, on: boolean }
type St = 'title' | 'drive' | 'result' | 'fail' | 'shop' | 'map' | 'pause' | 'day' | 'garage' | 'load' /* 黑幕後面：車已就位、時間不走，等顯示卡消化完 */
/** 失敗畫面：一句話，加上下次該用的東西 */
const FAIL: Record<string, [string, string[]]> = { shifted: ['貨索鬆脫',['brake','sand']], hit: ['撞飛了', ['brake']], escaped: ['車廂溜走了', ['fast']], edge: ['越過停車線', ['brake']], derail: ['出軌了', ['brake']], rock: ['撞上落石', ['brake']], signal: ['闖了紅燈', ['brake', 'horn']], back: ['一路倒滑', ['brake', 'fast']], buffer: ['撞上擋車器', ['brake']], runaway: ['衝過側線', ['horn']], missed: ['過站不停', ['brake']], tree: ['撞上倒木', ['brake']], cargo: ['木頭滾光了', ['brake']], snow: ['被雪追上了', ['flake']] }
const PRICE = { loco: [180, 320, 520], coach: [150, 260, 420], boiler: [240, 420], brake: [220, 380], sand: [160, 280], view: [600], diesel: [900], rotor: [280, 520] } as Record<keyof Save['up'], number[]>
/** 修車廠：部位在車上哪裡（x、y、z、鏡頭距離）、每修一級差多少 */
const PART: Partial<Record<keyof Save['up'], [number, number, number, number]>> = { boiler: [-.45, 1.75, -1.1, 4.6], brake: [-.75, .55, -.3, 4.4], sand: [0, 2.36, -1.62, 4.2], rotor: [0, 1.6, -4.3, 5.6] }
const GAIN: Partial<Record<keyof Save['up'], [string, number]>> = { boiler: ['steam', .16], brake: ['brake', .16], sand: ['sand', .8], view: ['coin', .15], rotor: ['fan', .24] }, DIRT = [.72, .5, .26, .05]
/** 修車廠發亮的範圍：線段兩端與半徑（車身座標） */
const GLOW: Record<keyof Save['up'], [number, number, number, number, number, number, number]> = { loco: [0, 1.7, -2.4, 0, 1.7, 1, 2.6], coach: [0, 1.7, -2.6, 0, 1.7, 2.6, 2.7], view: [0, 1.7, -2.6, 0, 1.7, 2.6, 2.7], diesel: [0, 1.7, -2.4, 0, 1.7, 2.4, 2.6], boiler: [0, 1.75, -2.8, 0, 1.75, .8, .95], brake: [0, .42, -2.2, 0, .42, 1.8, 1], sand: [0, 2.3, -1.62, 0, 2.5, -1.62, .55], rotor: [-.5, 1.3, -4.4, .5, 1.3, -4.4, 1.9] }
const ITEMS: [keyof Save['up'], string][] = [['loco', '老樟號'], ['coach', '客車'], ['boiler', '鍋爐'], ['brake', '煞車'], ['sand', '砂箱'], ['view', '觀景車'], ['diesel', '山嵐號'], ['rotor', '雪犁號']]
const automatic = new WeakSet<Game>()
export class Game {
  st: St = 'title'; sim = new Sim(); save = load(); m: Mission = MISSIONS[0]; i = 0; clk = 0; sc = [100, 100, 0, 0, 0, 0]; earn = 0; ev: Ev[] = []; dwell = 0; private dw: { t: number, end: () => boolean, fin: () => void, quiet?: boolean } | null = null; private sw = 0; private walkers: Walker[] = []; private folk: { p: Person, path: Path, s: number, n: number }[] = []; private windows: { g: THREE.Group, p: Person }[] = []; private spawned = new Set<string>(); private T = 0; private legs: ReturnType<typeof legsOf> = []; private leg = 0; private prof!: { len: number }; private base: number[] = []
  get auto() { return automatic.has(this) }
  set auto(on: boolean) { if (on) { sandbox(); automatic.add(this) } else automatic.delete(this) }
  fast = false; private talkQ: string[] = []; private talkT = 0; private said = new Map<string, number>(); private failT = 0; private failWhy = ''; private still = 0; private joint = 0; private hudN = 0; private redo = false; private falls2 = 0; private crawl = 0; private bolt = 6; private night = 0; private nightT = 0; private birds = 1; private bugs = 0; private bolts = 0; private wetT = 0; private sel: keyof Save['up'] = 'loco'; private flash = 0; private oppS = 0; private oppV = 0; private oppOn = false; private slick = false; private pushing = false; private coalT = 0; private backS = 0; private rows: [string, number][] = []; private resultT = -1; private starN = 0; private titleT = 0; log: string[] = []; onExit = () => { }
  private saw: { x: number, p: number, d: number, n: number, on: boolean, t: number, /** 這一刀有司爐幫忙 */ crew?: boolean, stroke: (v: number) => void } | null = null; private armT = 0; private bags = [0, 0]; private clr: number[] = []; private falls: { m: THREE.Mesh, v: THREE.Vector3, w: number, t: number }[] = []; private pickCar = 0; private mail: number[] = []
  snow!: Snow; private snowRun: Generator | null = null; /** 首頁先鋪好的是哪一關的雪 */ private snowM: Mission | null = null; /** 首頁停在哪裡 */ private at0 = { p: A as Path, s: 128 }; /** 由遊戲控制車速（雪崩）；numb＝被雪球打到慢下來 */ private cruise = 0; private numb = 0; private snowDrag = 0; private cogN = 0
  side!: Side; private sig!: Signal; private rockM!: THREE.InstancedMesh; private crates: THREE.Mesh[] = []; private flag!: THREE.Mesh
  eve?: NightTrain
  fog?: FogRescue
  timber?: Timber
  private rumbleDelay = 0
  constructor(public w: World, public ui: UI, public au: Sound) {
    this.snow = new Snow(w, { bonus: (n, notes) => this.bonus(n, notes), buzz: n => this.ui.buzz(n), au: this.au, hurt: (a, b) => { this.sc[0] -= a; this.sc[1] -= b; if (this.cruise) this.numb = 1.7 }, made: id => { if (!this.save.figs.includes(id)) { this.save.figs.push(id); store(this.save) } }, kept: id => this.save.figs.includes(id) })
    this.side = new Side(w); this.sig = w.tr.addSignal(A, 3010, -1); { const g = new THREE.IcosahedronGeometry(1, 3), p = g.attributes.position, uv = g.attributes.uv, q = V(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); const k = 1 + .3 * noise(q.x * 1.3 + 5, q.y * 1.3 + q.z * 1.7) + .1 * noise(q.x * 3.7, q.z * 3.7 + q.y * 3); p.setXYZ(i, q.x * k * 1.12, q.y * k * .84, q.z * k); uv.setXY(i, q.x * .5 + q.y * .3, q.z * .5 - q.y * .3) } g.computeVertexNormals(); this.rockM = new THREE.InstancedMesh(g, std({ map: 'rock', rough: 1, n: 1.4, color: 0xb0a698 }), 10); this.rockM.castShadow = this.rockM.receiveShadow = true; this.rockM.customDepthMaterial = D_INST; this.rockM.frustumCulled = false; this.rockM.visible = false; w.sc.add(this.rockM) }
    const cm = [std({ map: 'wood', rough: .8, color: 0xc9a878 }), textMat('急件', { bg: '#e9dfc6', fg: '#a01d10', w: 256, h: 192, font: '800 96px "Noto Sans TC","Microsoft JhengHei",sans-serif' })]; for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(.44, .32, .32), [cm[0], cm[0], cm[0], cm[0], cm[1], cm[1]]); c.castShadow = true; this.crates.push(c) }
    this.flag = new THREE.Mesh(new THREE.PlaneGeometry(.55, .4, 6, 3).translate(.3, .1, 0), fx(new THREE.MeshStandardMaterial({ color: 0x0e8a45, side: THREE.DoubleSide, roughness: .9 }), 'flag')); const u = this.ui; u.onAny = () => { this.skip(); if (this.au.ctx?.state !== 'running' || this.au.deaf) this.au.start() }; this.bindActions(); u.onPause = () => this.pause(); u.stopped = () => Math.abs(this.sim.v) < .3; u.onNotch = () => this.au.ratchet(); u.onDrag = (x, y) => { if (this.saw?.on) this.sawMove(x); else if (this.st === 'title' || this.st === 'shop' || this.st === 'garage') this.orbit -= x / VW * 3 };
    this.sim.onClank = (v, i) => { if (this.st !== 'drive') return; this.au.clank(v * (i ? .6 : 1)); if (v > .3) { this.w.shake = Math.max(this.w.shake, v * 1.4); this.sc[0] -= (this.launch > 0 || this.roll < 15 ? .2 : 1) * Math.min(3, Math.max(0, v - .45) * 5); if (this.m.job === 'log') this.spill(Math.max(0, v - .5) * 7) } }; w.onChuff = (p, k) => { if (p > .02) this.au.chuff(p, k, Math.abs(this.sim.v), w.inTunnel); if (this.w.mode < 2 && p > .3) this.w.shake = Math.max(this.w.shake, p * .25); if (this.launch > 0 && p > .02) { this.w.shake = Math.max(this.w.shake, .34); this.ui.buzz(14); if (!this.fast) this.au.chuff(Math.max(.55, p), k + 1, 0, w.inTunnel) } }
    const s = this.save.set; this.au.vol = { music: s.music, sfx: s.sfx, voice: s.voice }; w.mode = 2; w.onAuto = n => { s.qa = { s: n, k: dayKey(), h: w.half ? 1 : 0 }; store(this.save) }; this.style(); this.town(); this.stage()
  }
  private bindActions() {
    trouble.on = () => this.ui.warnSave()
    trouble.clear = () => this.ui.saved()
    const u=this.ui
    u.free=()=>this.st==='drive' && !this.guide.intro && !u.frozen && !this.failWhy && !this.lockedLever()
    u.onLever=(n,attempt)=>this.lever(n,attempt)
    u.onSignal=n=>this.signalTap(n)
    u.onAct=()=>{ if(this.auto) this.armT=1.15; else if(this.guide.action) this.operate(true) }
    u.onHelp=()=>this.assistStep()
    u.onTarget=()=>this.operate(true)
  }
  orbit = 0
  /** 塗裝與汽笛 */
  style() { const c = PAINT[this.save.paint] ?? PAINT.green; GU.uLiv.value.setRGB(c[0], c[1], c[2]); this.au.horn(HORN[this.save.horn] ?? HORN.three) }
  hot=false; busy=false; quick=false
  private rush=false
  onBroken=()=>{}
  private first(m:Mission){ return m.id==='m1' && this.at0.p===A && !this.half(m) }
  async prepareScene(){
    while(this.snowRun){ if(this.snowRun.next().done)this.snowRun=null;else await breathe() }
  }
  private road?:Promise<void>
  private ready(m:Mission){
    if(this.first(m))return Promise.resolve()
    return this.prepareRoad()
  }
  prepareRoad(){
    return this.road ??= this.extend()
  }
  private async extend(){
    const gate=()=>this.rush?breathe():new Promise(r=>requestAnimationFrame(r))
    const animals=Promise.allSettled([
      early.farm.then(([b,e])=>{fit('buffalo',b);fit('egret',e)}),
      ...['goat','deer'].map(k=>job(1,'body',k).then(q=>fit(k,q)))
    ]).then(rest)
    await Promise.all([animals,this.w.later(gate)])
    this.hot=true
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
  talk(id: string, gap = 25, force = false) { const l = this.said.get(id) ?? -1e9; if (this.T - l < gap) return; this.said.set(id, this.T); if (force) this.talkQ = []; if (this.talkT > 0 && !force) { if (this.talkQ.length < 2) this.talkQ.push(id); return } this.log.push(id); const n=VOICED[id]; if(n) { this.talkT=1.4+n*.17; this.au.say(id) } }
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
  reverser() { const s = this.sim; if (Math.abs(s.v) > .5) { this.ui.buzz([20, 40, 20]); return } this.au.ratchet(); this.au.clank(.3); this.ui.buzz(30); const st = this.step; if (st.k === 'switch' && this.sw === 1) { s.flipPath(st.to); this.w.cut(); s.rev = s.facing; this.sw = 0; this.advance(); return } s.rev = (-s.rev) as 1 | -1 }
  private settling = false
  back() { if (this.settling || this.leave || this.ui.frozen) return; if (this.dismiss) this.dismiss(); else if (document.getElementById('set')) this.shut(); else if (this.st === 'drive') this.pause(); else if (this.st === 'pause') this.resume(); else if (this.st === 'title') this.onExit(); else this.title() }
  /* ───── 畫面 ───── */
  title() { if (this.st === 'pause') this.au.resume(); /* 換場換到一半回首頁：那一趟不要了，之後出什麼事都不管 */ if (this.going || this.leave) { this.trip++; this.waitN++; this.mid = this.going = this.rush = false; this.leave = null; this.ui.fade(false) } this.stage(); this.menu() }
  /** 首頁的佈景 */
  stage() {
    this.clear(); this.st = 'title'; const w = this.w, u = this.ui; w.env.rainT = 0; w.env.extraFogT = 0; w.env.seaOn = false; const tm = partOf(this.save, this.hour ?? undefined); this.nightT = this.night = tm === 'night' ? 1 : tm === 'dusk' ? .35 : 0; this.birds = tm === 'morning' ? 1 : 0; this.bugs = tm === 'morning' ? .3 : 1; const lk = this.homeLk(); this.season(lk, tm === 'night'); const sn = snowAt(this.save); if (lk === 'snow' || sn) this.birds = this.bugs = 0; w.heavy = 0; this.at0 = sn ? { p: sn.p, s: sn.s } : { p: A, s: 128 }; this.rig(sn ? sn.kinds : this.home(), this.at0.p, this.at0.s, 1); if (sn) { this.snowRun = this.snow.lay(sn.ev, sn.p, sn.s, this.save.up.rotor); this.snowM = sn } this.riders(); { /* 夜裡的首頁：月亮放在車的後上方，正好從鏡頭看得到，車頂勾出一圈光 */ const v = V(.745, 0, .667).transformDirection(w.train.loco.m); if (tm === 'night') { w.aim = -8; w.lampK = .4 } w.env.set(tm === 'night' ? { ...MOODS.night, zen: 0x142a52, az: Math.atan2(v.x, -v.z) * 180 / Math.PI + 13, el: 15, sunI: 1.5, envI: 2.6, hor: 0x54749c, fog: 0x2a4062, fogSun: 0x5f7fae, clouds: .5, cloudCol: 0x6f88ac, exp: 1.75, ...(lk === 'snow' ? { hor: 0x5f80ac, fog: 0x3c5478, envI: 1.7, exp: 1.4 } : {}) } : sn ? 'snowsun' : lk ? LOOK[lk].mood : tm, true) } w.cut(); this.orbit = 0; this.titleT = 0; this.debut = !!sn && !this.save.seen.includes('snow'); if (this.debut) { this.save.seen.push('snow'); store(this.save); u.big('雪山線'); this.toot = 1.6 } u.show(false); u.hush(); this.crowd(STOPS.find(q => PATHS[q.path] === this.at0.p && Math.abs(q.stop - this.at0.s) < 9) ?? STATIONS[0], 'idle'); this.au.play('home')
  }
  /** 首頁的按鈕；want＝載入時就先按好的 */
  menu(want = '') {
    if (this.save.stars.m1 && !want) this.today(); const F: Record<string, () => void> = { portal: portalHome, go: () => this.open(this.opening()), map: () => this.map(), day: () => this.day(), shop: () => this.shop(), set: () => this.settings(() => this.title()) }; if (F[want]) { this.pressed = this.ui.el.scr.querySelector(`[data-a=${want}]`); F[want](); return } const h = titleHtml(this.save); /* 開機時先畫的那一頁還在、內容也一樣：留著不重畫，正按著的那一下才不會不見 */ if (this.ui.page === h && this.ui.el.scr.querySelector('#title')) return; this.bind(this.ui.screen(h, 'title'), F)
  }
  next() { return MISSIONS.find(q => !this.save.stars[q.id]) ?? MISSIONS[MISSIONS.length - 1] }
  private bind(r: HTMLElement, f: Record<string, (e: HTMLElement) => void>) {
    for (const b of r.querySelectorAll<HTMLElement>('[data-a]')) onTap(b, () => {
      if (this.ui.frozen || !b.isConnected) return
      this.pressed=b
      if(this.st!=='pause') this.au.start()
      this.au.click()
      const a=b.dataset.a!, run=()=>f[a]?.(b)
      if ((a==='home'||a==='re') && (this.st==='pause'||this.st==='map'||this.st==='day')) this.confirm(run)
      else run()
    })
  }
  private pressed: HTMLElement | null = null
  private again(m: Mission, i: number, h: string, c = '') { return this.half(m) ? `<div class="mw ${c}">${h}<i class="on">${ICON.play}</i><button class="ib hd" data-a="re" data-i="${i}" aria-label="從頭來">${ICON.retry}</button></div>` : h }
  map() {
    const opening = this.opening(), current = MISSIONS.includes(opening) ? opening : this.next()
    this.st = 'map'; const r = this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${ICON.back}</button><button class="ib" data-a="set" aria-label="設定">${ICON.gear}</button><button class="ib" data-a="shop" aria-label="修車廠">${ICON.tools}</button>${this.save.stars.m1 ? `<button class="ib" data-a="day" aria-label="今日班次">${ICON.day}</button>` : ''}</div><div class="cards">${MISSIONS.map((m, i) => { const n = this.save.stars[m.id] ?? 0, lock = i > 0 && !this.save.stars[MISSIONS[i - 1].id]; return this.again(m, i, `<button class="mc ${lock ? 'lock' : ''}" data-a="${lock ? 'no' : 'm'}" data-i="${i}"><i class="ph" style="background-image:url(cards/${m.eve ? 'l-'+m.look : m.fog ? 'l-sea' : m.timber ? m.timber === 'storm' ? 'm3' : 'm2' : m.chase ? m.chase === 'night' ? 'l-stars' : 'm1' : m.id === 's5' ? 'l-snownight' : m.id === 's6' ? 's1' : m.id}.webp)"></i>${!n && !lock ? TAP(.8) : ''}${m === current ? '<span class="here">目前位置</span>' : ''}<b>${m.name}</b><div class="sr">${lock ? ICON.lock : [1, 2, 3].map(q => n >= q ? ICON.star : ICON.star0).join('')}</div></button>`) }).join('')}</div>`, 'map')
    this.bind(r, { set:()=>this.settings(()=>this.map()), day:()=>this.day(), shop:()=>this.shop(), back: () => this.title(), m: e => this.open(MISSIONS[+e.dataset.i!]), re: e => this.start(MISSIONS[+e.dataset.i!]), no: () => this.ui.buzz(30) }); /* 直接捲到下一個要跑的 */ const C = r.querySelector<HTMLElement>('.cards'), k = MISSIONS.indexOf(current), c = C?.children[k] as HTMLElement | undefined; if (C && c) C.scrollLeft = c.offsetLeft + c.offsetWidth / 2 - C.clientWidth / 2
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
    this.st = 'day'; const { k, T, got } = this.today(), S = this.save, [, mo, da] = k.split('-').map(Number), done = T.every((_, i) => got[i]), pic = (m: Mission) => `<i class="ph" style="background-image:url(cards/${m.timber === 'storm' ? 'm3' : 'l-' + (m.chase ? 'maple' : m.steps.some(q => q.k === 'stop' && q.load === 'stall') ? m.p === DS ? 'fair' : 'market' : m.kinds[0] === 'plow' ? 'plow' : m.look)}.webp)">${m.timber ? ICON.log : ''}</i>`, nx = timetable(addDay(k, 1), levelOf(S.stars))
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
  /** 關閉設定後回到開啟它的選單。 */
  private shut = () => { }
  settings(done: () => void) {
    const s = this.save.set, q = s.q; const r = this.ui.screen(`<div class="card">${([['music', '配樂'], ['sfx', '音效'], ['voice', '語音']] as const).map(([k, n]) => `<label class="sl" aria-label="${n}"><span>${ICON[k]}</span><input type="range" min="0" max="100" value="${s[k] * 100}" data-v="${k}"></label>`).join('')}<div class="sl"><span>${ICON.pic}</span><div class="seg">${[[-1, '自動'], [0, '高'], [2, '中'], [4, '低']].map(([v, n]) => `<button data-a="q" data-q="${v}" class="${q === v ? 'on' : ''}">${n}</button>`).join('')}</div></div><div class="btns" style="margin-top:2.4vh"><button class="ib eco${s.eco ? ' on' : ''}" data-a="eco" aria-label="省電">${ICON.eco}</button><button class="ib" data-a="ok" aria-label="完成">${ICON.ok}</button></div></div>`, 'set')
    r.querySelectorAll<HTMLInputElement>('input').forEach(e => e.addEventListener('input', () => { const k = e.dataset.v as 'music'; s[k] = +e.value / 100; this.au.setVol(k, s[k]) })); this.bind(r, { q: e => { s.q = +e.dataset.q!; this.w.auto = s.q < 0; if (s.q >= 0) { this.w.half = false; this.w.res = 1; this.w.apply(s.q) } r.querySelectorAll('.seg button').forEach(b => b.classList.toggle('on', b === e)) }, eco: e => { s.eco = !s.eco; this.w.setEco(s.eco); e.classList.toggle('on', s.eco) }, ok: () => shut() }); for (const e of r.querySelectorAll('input')) e.addEventListener('change', () => store(this.save)); let open = true; const shut = this.shut = () => { if (!open) return; open = false; store(this.save); done() }; onOut(r.firstElementChild as HTMLElement, () => { this.au.click(); shut() })
  }
  pause() {
    if (this.st !== 'drive') return
    if (!this.eve && !this.fog && !this.timber && !this.chase && this.m.id!=='s6' && !this.dw && !this.failWhy && !this.cruise && !this.sim.airFail)
      this.point(false,this.sim.s)
    if ((this.eve || this.fog) && !this.finale) this.point(false,this.sim.s)
    if (this.chase) this.chasePoint()
    if (this.timber) this.timberPoint()
    if (this.m.id === 's6' && !this.dw && !this.failWhy) this.point(false,this.sim.s)
    this.ui.letGo(); this.ui.holdLevers(true)
    this.st = 'pause'; this.ui.hush(); this.au.suspend()
    this.pauseMenu()
  }
  private pauseMenu() {
    const s=this.save.set
    const button=(a:string,label:string,k:string,on=false)=>`<button class="ib ${on?'selected':''}" data-a="${a}" aria-label="${label}">${ICON[k]}</button>`
    const r=this.ui.screen(`<div class="card">
      ${button('re','重來','retry')}${button('home','回車站','stn')}${button('map','地圖','map')}${button('set','設定','gear')}
      ${button('hands','左右互換','rev',s.leftHand)}${button('assist','幫忙','crew',!s.precise)}${button('cam','車側視角','cam',this.w.mode===1)}${button('how','怎麼開','q')}${portalButton()}
      </div><button class="ib hot" data-a="go" aria-label="繼續開">${ICON.play}${TAP(3)}</button>`, 'pz')
    this.bind(r,{
      go:()=>this.resume(), portal:portalHome, map:()=>this.route(),
      set:()=>this.settings(()=>this.pauseMenu()),
      re:()=>this.start(this.m,0,false), home:()=>this.title(),
      hands:()=>{ s.leftHand=!s.leftHand; this.ui.fit(s.leftHand); store(this.save); this.pauseMenu() },
      assist:()=>{ s.precise=!s.precise; this.guide.go=false; this.guide.helped=0; store(this.save); this.pauseMenu() },
      cam:()=>{ this.camera(this.w.mode===1?2:1); this.pauseMenu() },
      how:()=>{ this.guide.replay=3; this.resume() }
    })
  }
  private dismiss?: () => void
  private confirm(action:()=>void) {
    const d=document.createElement('div')
    d.id='confirm'; d.className='scr'
    d.innerHTML=`<div class="card"><button class="ib hot" data-a="no" aria-label="否">✕</button><button class="ib" data-a="yes" aria-label="是">${ICON.ok}</button></div>`
    this.ui.el.scr.appendChild(d)
    const close=this.dismiss=()=>{ d.remove(); this.dismiss=undefined }
    this.bind(d,{ no:close, yes:()=>{ close(); action() } })
  }
  resume() { this.ui.cancelMap = undefined; if (this.st !== 'pause') return; this.st = 'drive'; this.ui.holdLevers(false); this.ui.screen(''); this.au.resume() }
  /* ───── 地圖 ───── */
  rm = new RouteMap(() => this.w.hf)
  private mapHere: Here = { p: A, s: 0, legs: [], leg: 0, next: '', haz: [] }
  private here(): Here {
    const h = this.mapHere
    h.p = this.eve?.main ?? this.sim.path; h.s = this.sim.s; h.legs = this.legs; h.leg = this.leg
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
    if (this.st !== 'drive' && this.st !== 'pause') return; this.ui.letGo(); this.ui.holdLevers(true); this.st = 'pause'; this.ui.hush(); this.au.suspend(); const H = this.here(), D = this.left(), p = H.p; let zoom = 0, to = 0, k = 1; const pan: [number, number] = [0, 0]
    const r = this.ui.screen(`<canvas></canvas><div class="ping"><i></i></div><div class="now">${whereAt(p, this.sim.s)}${H.next ? `<small>${H.next}　${D > 1000 ? (D / 1000).toFixed(1) + ' km' : Math.round(D) + ' m'}</small>` : ''}</div><div class="bt"><button class="ib " data-a="zoom" aria-label="放大">${ICON.zin}</button><button class="ib hot" data-a="go" aria-label="繼續開">${ICON.play}${TAP(this.save.stars[this.m.id] ? 5 : 1.5)}</button></div>`, 'route'), c = r.querySelector('canvas')!
    this.bind(r, { go: () => this.resume(), zoom: () => zoomTo(1 - to) }); const q = Math.min(2, devicePixelRatio || 1); let id = -1, x = 0, y = 0, mv = 0, t0 = 0, due = 0, on = false; /** 碰著地圖的手指 */ const P = new Map<number, [number, number, number, number]>(); this.ui.cancelMap = () => { P.clear(); id = -1 }; let gap = 0; const wide = () => { const [a, b] = [...P.values()]; return hy(a[0] - b[0], a[1] - b[1]) }, zoomTo = (z: number) => { to = z; pan[0] = pan[1] = 0; kick(); r.querySelector('[data-a=zoom]')!.innerHTML = to ? ICON.zout : ICON.zin }
    c.addEventListener('pointerdown', e => { P.set(e.pointerId, [e.clientX, e.clientY, performance.now(), 0]); if (P.size > 1) { /* 兩指：張開放大、捏起縮小，放開也不算點一下 */ id = -1; if (P.size === 2) gap = wide(); return } id = e.pointerId; x = e.clientX; y = e.clientY; mv = 0; t0 = performance.now(); try { c.setPointerCapture(id) } catch { /* 合成事件 */ } }); c.addEventListener('pointermove', e => { const f = P.get(e.pointerId); if (f) { f[3] += Math.abs(e.clientX - f[0]) + Math.abs(e.clientY - f[1]); f[0] = e.clientX; f[1] = e.clientY } if (P.size === 2) { const g = wide(); if (Math.abs(g - gap) > VH * .12) { const z = g > gap ? 1 : 0; gap = g; if (z !== to) zoomTo(z) } return } if (e.pointerId !== id) return; pan[0] = clamp(pan[0] + (e.clientX - x) * q * k, -4200, 4200); pan[1] = clamp(pan[1] + (e.clientY - y) * q * k, -2000, 2000); mv += Math.abs(e.clientX - x) + Math.abs(e.clientY - y); x = e.clientX; y = e.clientY; kick() }); const up = (e: PointerEvent) => { P.delete(e.pointerId); id = -1 }; c.addEventListener('pointerup', e => { const n = performance.now(), f = P.get(e.pointerId), tap = e.pointerId === id ? mv < 12 && n - t0 < 500 : /* 左手拇指一直放著，右手點一下也算；兩指一起放的不算 */ P.size === 2 && !!f && f[3] < 12 && n - f[2] < 400 && [...P.values()].some(o => o !== f && f[2] - o[2] > 600); up(e); if (tap) { this.au.click(); this.resume() } }); c.addEventListener('pointercancel', up)
    const box = ['.now', '.bt'].map(s => { const b = r.querySelector(s)!.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2, b.width + 6, b.height + 6] }), ping = r.querySelector<HTMLElement>('.ping')!, /** 有拖、有縮放、畫面大小變了才重畫；放著看不做事 */ kick = () => { if (!on) { on = true; requestAnimationFrame(draw) } }, draw = () => { on = false; if (!c.isConnected) return; if (this.ui.frozen) { kick(); return } /* 高刷新率螢幕也只畫 60 格 */ const nw = performance.now(); if (nw < due) { kick(); return } due = Math.max(due + 16.6, nw + 4); const W = Math.round(c.clientWidth * q), G = Math.round(c.clientHeight * q); if (c.width !== W || c.height !== G) { c.width = W; c.height = G } zoom += (to - zoom) * .2; if (Math.abs(to - zoom) < .004) zoom = to; k = this.rm.big(c, H, zoom, pan, box); const N = this.rm.ring; ping.style.display = N ? '' : 'none'; if (N) ping.style.transform = `translate(${N[0] / q}px,${N[1] / q}px)`; if (zoom !== to) kick() }; kick(); if (document.fonts?.status === 'loading') void document.fonts.ready.then(kick); const ro = new ResizeObserver(() => { if (!c.isConnected) ro.disconnect(); else if (c.width !== Math.round(c.clientWidth * q) || c.height !== Math.round(c.clientHeight * q)) kick() }); ro.observe(c)
  }
  /* ───── 任務 ───── */
  private clear() {
    this.w.tr?.undress?.()
    GU.uSe.value.w=0
    this.dismiss=undefined; this.rumbleDelay=0; this.ui.letGo()
    this.ui.el.hud.classList.remove('staging')
    this.finale=0
    if(this.eve) {
      this.eve.dispose(); this.eve=undefined
      this.ui.root.classList.remove('eve','fogRun')
      this.ui.el.midnight.textContent=''
      this.ui.el.midnight.classList.remove('count')
      this.ui.el.hud.classList.remove('cinema')
    }
    if(this.fog) { this.fog.dispose(); this.fog=undefined; this.ui.root.classList.remove('fogRun') }
    if (this.timber) { this.timber.dispose(); this.timber=undefined }
    if (this.rescueScene) {
      this.rescueScene.dispose(); this.rescueScene = undefined; this.chase = undefined
      this.ui.root.classList.remove('rescue','bridge')
    }
     this.settling = this.routing = false; this.ui.root.classList.remove('routing'); this.ui.holdLevers(false); this.layN++; this.mid = false; this.side.clear(); if (this.vista) { this.vista = null; this.w.far(null, 0) } this.snow.clear(); this.snowRun = null; this.snowM = null; this.cruise = this.numb = this.snowDrag = 0; this.ui.root.classList.remove('chase', 'vend', 'sawing'); this.stall?.off(); this.stall = null; this.guests = [0, 0]; this.vends = 0; this.leavers = []; if (this.show) { this.show = null; this.town() } for (const e of this.ev) e.off?.(); this.ev = []; for (const f of this.folk) { this.w.sc.remove(f.p.g); f.p.hold(null); f.p.rig.mesh.skeleton.dispose() } this.folk = []; for (const q of this.windows) { q.g.removeFromParent(); q.p.rig.mesh.skeleton.dispose() } this.windows = []; this.walkers = []; this.saw = null; this.leave = null; this.come = -1; this.sim.bend = null; this.w.fly = 0; this.w.aim = -27; this.w.lampK = 1; this.armT = 0; this.bags = [0, 0]; this.clr = []; for (const f of this.falls) this.w.sc.remove(f.m); this.falls = []; this.spawned.clear(); this.w.puffs.list.length = 0; this.w.opp.g.visible = this.oppOn = false; this.rockM.visible = false; this.dw = null; this.talkQ = []; this.talkT = 0; this.said.clear(); this.w.override = null; this.ui.vig(0); this.sw = 0; this.pushing = this.slick = false; this.failT = 0; this.resultT = -1; this.w.train.g.visible = true; this.sig.set('green'); this.sim.drag = 0; this.still = this.crawl = 0 }
  private profile(m: Mission) { const L = legsOf(m); let len = 0; const base: number[] = []; for (const l of L) { base.push(len); len += l.b - l.a } const n = 160, y = new Float32Array(n + 1); for (let i = 0; i <= n; i++) { const q = i / n * len; let k = L.length - 1; while (k > 0 && base[k] > q) k--; y[i] = L[k].p.at(L[k].p.y, L[k].a + q - base[k]) } return { L, base, len, y } }
  start(m: Mission, i = 0, keep = false) {
    if (this.st === 'pause' && !this.ui.frozen) this.au.resume()
    if (!this.fast && /title|map|day|shop|garage/.test(this.st)) { if (!this.leave) this.guard(() => this.depart(m, i, keep)); return }
    if (!this.fast && !this.hot && !this.first(m)) {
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
    // 同一列車和月台已經實際畫過，對向車也已由 unveil 完成編譯。
    if(!this.first(m)) { await w.warm([],undefined,undefined,true,true); await w.pace() }
     /* 外層叫停著：等放行再出發 */ while (this.ui.frozen && k === this.layN) await raf(); if (k !== this.layN) return
    performance.mark('rail-drive'); this.leave = null; this.going = false; this.st = 'drive'; w.override = null; w.fly = 1.2; this.ui.el.hud.classList.remove('staging'); this.ui.show(true); this.beginCode()
  }
  /** 其他換場：整片蒸汽湧上來，後面換好再散開 */
  private curtain(m: Mission, i: number, keep: boolean) {
    this.going = true; const covering = this.ui.fade(true, this.night > .5), fast = this.fast, it = this.lay(m, i, keep, fast)
    /* 蒸汽後面分幾格慢慢擺：每擺一段就等顯示卡跟上，不會一口氣停住 */ const go = async (live = () => true) => { const open = () => { this.going = false; this.ui.fade(false, this.night > .5); if (this.m !== m || (this.st !== 'load' && !fast)) return; performance.mark('rail-drive'); this.st = 'drive'; this.beginCode() }; if (fast) { this.w.now(); while (!it.next().done); open(); return }
      // GPU 已經追上也不能把餘下所有工作擠在同一格。
      let since = performance.now()
      const budget = async () => {
        if (performance.now() - since >= 4) {
          await new Promise(r => requestAnimationFrame(r))
          since = performance.now()
        }
      }
      const pace = async () => { await this.w.pace(200); await budget() }
      /* 自己這列車先一節一節蓋好 */ for (const k of m.fog || m.eve ? m.kinds : this.kinds(m.kinds)) { car(k); await pace(); while (live() && this.ui.frozen) await nap(100); if (!live()) return } let part = 0; this.layStep(it, part++); const n = this.layN; this.mid = true; try { for (let d = false; !d;) { await pace(); while (live() && this.ui.frozen) await nap(100); if (!live() || n !== this.layN) { /* 擺到一半換了別的畫面：這一趟作廢 */ if (live() && this.st !== 'load') { this.going = false; this.ui.fade(false) } return } d = this.layStep(it, part++) } { /* 這一關才放進場景的幾何與貼圖也要上傳 */ await this.w.upload(); const c = this.w.cold(); if (c.length) await this.w.compile(c, budget); if (n === this.layN) await this.w.warm(this.plow ? [this.snow.g] : [], undefined, budget) } } catch (e) { if (n === this.layN) this.mid = false; throw e } if (!live() || n !== this.layN) return; this.mid = false; await this.w.settle(); while (live() && this.ui.frozen) await nap(100); if (live() && n === this.layN) open() }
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
      this.mail = (this.checkpoint?.mail ?? []).filter((a,i,L)=>L.indexOf(a)===i && m.ev.some(e=>e.k==='bag' && e.s===a))
      this.bags=[this.mail.length,0]
      let p = m.p, s = m.s, f: 1 | -1 = 1, v = 0; for (let j = 0; j < i; j++) { const q = m.steps[j]; v = 0; if (q.k === 'switch') { p = q.to; s = q.p.len - q.park; f = (-f) as 1 | -1 } else { p = q.p; s = q.s; if (q.k === 'pass') v = q.v } } if (at) { /* 倒木已經清掉的那一段不用再走一次 */ s = Math.max(s, at + 6); v = 0 } if (pos !== undefined) { s = pos; v = ck?.vel ?? 0 } this.cleared = at; this.clr = clr; if (!soft) this.rig(m.kinds, p, s, f, !!(m.fog || m.eve)); if (v) { this.sim.u.fill(v * f); this.sim.brake = 0; this.sim.bc.fill(0) }
      if (dispatch && pos !== undefined) {
        this.sim.rev = dispatch.rev ?? 1
        if (!dispatch.rev && stop?.k === 'stop' && pos >= stop.s) { v = 0; this.sim.u.fill(0) }
        this.sim.brake = dispatch.brake ?? (v ? 0 : 1)
        this.sim.bc.fill(this.sim.brake)
      }
      yield; const pr = this.profile(m); this.legs = pr.L; this.base = pr.base; this.prof = { len: pr.len }; this.leg = this.legs.findIndex(l => l.p === p && s >= l.a - 60 && s < l.b - 1); if (this.leg < 0) this.leg = 0
      if (m.timber) this.leg=this.legIx(p)
      // uSe.w 只標示本趟的沿線佈景，切換天色仍保留，離開時歸零。
      const alpine=m.id==='s1'||m.id==='s3'||m.id==='s4', market=m.intro==='d_market'
      const valley=m.id==='m1'||m.id==='r1'
      GU.uSe.value.w=alpine?1:market?2:valley?3:m.id==='t1'?4:m.id==='f1'?5:0
      yield; const lo = this.lookOf(m), lk = lo ? LOOK[lo] : null, day = !m.eve && (m.id.startsWith('d-') && m.job !== 'plow') || m.id === 'm1', mood = m.fog ? m.mood : m.timber==='mill' ? 'seadawn' : lk && day ? lk.mood : m.mood, wet = lk && day ? m.wet * .4 : m.wet; this.season(m.id==='t1'?'maple':lo); w.env.rainT = lk && day ? 0 : m.rain; w.env.extraFogT = 0; w.env.seaOn = !!m.sea || (day && lo === 'sea'); w.env.cy.value = m.sea ? CLOUD_Y : CLOUD[m.intro.slice(2)] ?? CLOUD_Y; yield; if (soft) w.env.set(mood, false, 1.5); else w.env.set(mood, true); yield; this.wetT = wet; this.sim.wet = wet; this.sim.burn = m.id === 'm1' ? .75 : .85; this.roll = soft ? 2 : 0; this.sim.kick = m.job === 'log' ? 1.8 : 3.4; this.launch = w.heavy = soft ? 4 : 0; this.sim.mercy = this.falls2; this.nightT = lk && day ? +lk.dark : mood === 'night' || mood === 'snownight' ? 1 : mood === 'storm' ? .35 : mood === 'dusk' ? .4 : mood === 'mist' ? .12 : mood === 'alpenglow' ? .15 : 0; if (!soft) this.night = this.nightT; const snow = !!lk?.se[0]; this.birds = snow || this.nightT > .9 ? 0 : lk && day ? .8 : mood === 'morning' ? 1 : mood === 'mist' ? .5 : mood === 'dusk' ? .3 : 0; this.bugs = snow ? 0 : mood === 'dusk' || this.nightT > .9 ? 1 : mood === 'morning' || mood === 'sakura' ? .35 : 0; this.bolts = mood === 'storm' ? 1 : 0; this.bolt = 5; this.sim.bend = null
      yield; if (i === 0 && p === A && s === 128) { this.come = 158; const K = this.others(this.sim.tune.diesel ? ['steam', 'tender'] : ['diesel', 'wood']); for (const k of K) { car(k); yield } w.opp.setup(K); for (const c of w.opp.cars) c.dirt = .3; w.opp.g.visible = true; this.greet(0) } else this.come = -1
      if(w.tr.dress && (alpine || market || valley)){
        yield* w.tr.dress(m.id,market)
        if(market) for(const [s,side] of BAZAAR){
          for(const j of [-1,1]){
            const at=s+j*1.85, off=side*(j<0?8.25:6.36), P=w.at(A,at,off)
            const person=this.person(j<0?3:1,A,at,off,0,A.at(A.th,at)+j*side*1.57)
            person.g.position.y=w.hf.height(P.x,P.z); person.rig.slow=true
          }
          yield
        }
      }
      this.side.set(!m.eve && !m.fog && !m.chase && !w.env.rainT && this.nightT < .7); yield; for (const e of m.ev) { const o = this.event(e); if (o && !(o.p === p && o.s < s - (e.k==='bag'?30:5)) && !(this.legIx(o.p) < this.leg)) this.ev.push(o); else o?.off?.(); yield } if (soft && this.snowM === m) { if (this.snowRun) yield* this.snowRun as Generator<undefined>; this.snowRun = null } else if (m.kinds[0] === 'plow') { if (soft) { this.snow.clear(); this.snowRun = null } yield* this.snow.lay(m.ev, m.p, s, this.save.up.rotor, this.checkpoint?.figs) } yield; u.inp.reg = dispatch || !this.did('regUp') ? 0 : v ? .5 : soft ? .3 : 0; u.inp.brake = dispatch ? this.sim.brake : v || soft ? 0 : 1; u.inp.hand = u.inp.sand = u.inp.inj = false; u.inp.whistle = 0; u.sync(); u.screen('')
      if (soft) u.el.hud.classList.add('staging')
      u.navigation(false); u.show(true); yield
      this.guide=new Guidance()
      const armed=this.checkpoint?.armed
      if(armed!==undefined && this.ev.some(o=>o.e.k==='bag' && o.s===armed && !this.mail.includes(o.s))) {
        this.guide.mail=armed; this.armT=Infinity
        for(const c of w.train.cars)if(c instanceof MailCar)c.out=1
      }
      if(m.id==='m1' && s>m.s+20)this.guide.previewed=true
      this.guide.steps=m.eve?(m.eve==='lake'?['meet','guests','bloom']:['car','couple','wheel']):m.fog?['lamp','push','sun']:m.timber?['log',m.timber==='storm'?'sw':'car','stn']:m.chase?['car','couple','halt']:
        m.id==='m1'?['cow','horn','stn']:
        ['wheel',m.id==='s6'?'lamp':m.id==='m4'?'horn':m.job==='mail'?'bag':this.plow?'flake':m.ev.some(e=>e.k==='cow')?'horn':m.steps.some(q=>q.k==='switch')?'sw':'car',m.job==='market'?'bag':m.id==='m4'?'halt':'stn']
      u.fit(!!this.save.set.leftHand)
      if(!v && !dispatch) { u.inp.reg=u.inp.brake=0; u.sync() }
      this.slowK=1; this.herd=-1; w.mode=this.save.set.cam===1?1:2; w.oy=w.op=0
      if(!soft) w.cut()
      this.au.play(this.past(m,p,s))
      yield; /* 路邊的人和牛在黑幕後面先放好，揭開才不會停格 */ for (let i = 0; i < 2; i++) { this.side.update(0, 0, s, p === A, () => { }); yield } const here = STOPS.find(q => PATHS[q.path] === p && Math.abs(q.stop - s) < 6); /* 沿線動物在第一格原本一次建立整群。先擺在發車位置，時間不走。 */
      for (const e of this.ev) if (m.id!=='m1' && e.p === p && (e.e.k === 'cow' || e.e.k === 'animal') && e.s - this.front > 122 && e.s - this.front < 340) { e.upd(0); yield }
      if (here) { if (!soft) this.crowd(here, 'start'); this.spawned.add(here.id) } if (i === 0 && pos===undefined && m.begin === 'med') this.loadMed(here!); yield
      if (m.timber) {
        const saved=this.checkpoint?.timber
        // 固定在裝車場的地面座標，讀檔與下坡後也不跟車移動。
        const a=m.p.at(m.p.th,m.s)
        w.ter?.yard.set(m.p.x[m.s],m.p.z[m.s],Math.cos(a),Math.sin(a))
        this.timber=new Timber(w,u,this.au,m.timber==='storm',m.steps.at(-1)!.s,saved,
          ()=>this.st==='drive' && !u.frozen && !this.mid,
          manual=>{
            if (manual) { this.guide.awaitInput=false; this.got('hoist'); this.joy() }
            else if(this.timber?.load.misses && ++this.guide.wrong===2) this.guide.slow=1.6
            this.point(false,this.sim.s)
          },m.id==='t1'||m.id==='t2')
        if(i && !saved) this.timber.jump()
        this.sim.cars.slice(1).forEach(c=>c.mass=m.timber==='storm'?19:15)
        u.inp.reg=0; u.inp.brake=this.sim.brake=saved && v ? this.checkpoint?.brake ?? 0 : 0
        this.sim.sandLeft=saved?.sand??1; this.sim.brakeHeat=saved?.heat??0
        this.sim.bc.fill(u.inp.brake); u.sync()
        if(!this.checkpoint) this.point(false,this.sim.s)
        yield
      }
      if(m.eve) {
        if(w.zoom>1) { w.zoom=1; w.cam.clearViewOffset() }
        const lake=m.eve==='lake'
        for(const k of lake?['diesel','wood'] as const:['coach','coach2','view'] as const) { car(k); yield }
        const e=this.eve=new NightTrain(w,lake,m.steps[0].s,this.checkpoint?.eve)
        this.sim.path=e.path
        this.guide.eve=true
        u.root.classList.add('eve','fogRun')
        yield* e.build()
        if(lake) {
          this.night=this.nightT=1
          w.env.set({...MOODS.stars,sunI:1.05,envI:1.76,hor:0x354779,fogD:.0036,fogH:34,fog:0x253661},true)
          for(let i=0;i<9;i++) {
            const p=new Person(i===3?1:i%6), g=new THREE.Group()
            p.dir=Math.PI/2; p.t=i*1.37
            g.position.set(.49,.63,[-1.97,0,1.97][i%3]);g.rotation.z=-.46
            g.add(p.g);w.train.cars[2+Math.floor(i/3)].g.add(g)
            this.windows.push({g,p}); yield
          }
          const a=e.forks[2].at
          for(let i=0;i<2;i++) {
            const p=this.person(i,e.side,a+50-9*i,3.3,.55,e.side.th[a+51]-Math.PI/2)
            p.wantWave=1;e.family.push(p)
          }
        }
        u.inp.reg=v?1:0;u.inp.brake=0;u.sync()
        this.place(0); e.update(this.sim,0,0)
        if(!this.checkpoint)this.point(false,s)
        yield
      }
      if(m.fog) {
        if(w.zoom>1) { w.zoom=1; w.cam.clearViewOffset() }
        w.opp.setup(['diesel','coach'])
        this.night=this.nightT=.52
        const fog=this.fog=new FogRescue(w,m.steps[0].s,this.checkpoint?.fog,m.id==='f1')
        u.root.classList.add('fogRun')
        yield
        for(const [id,z] of [[1,-2.955],[3,-.985],[0,0],[2,1.97],[5,2.955]]) {
          const p=new Person(id), g=new THREE.Group()
          p.dir=-Math.PI/2; p.t=id*1.7; p.wantWave=id===3?1:0
          g.position.set(-.48,.61,z); g.rotation.z=.46; g.add(p.g)
          w.opp.cars[1].g.add(g); this.windows.push({g,p})
          yield
        }
        u.inp.reg=v?fog.notch(this.front):0; u.inp.brake=0; u.sync()
        fog.touching=fog.phase===1 && this.front>=fogRear-.003
        fog.update(this.sim,0,0); w.cut()
        if(!this.checkpoint) this.point(false,this.sim.s)
        yield
      }
      if (m.chase) {
        const night = m.chase === 'night', saved = this.checkpoint?.chase
        w.opp.setup([night ? 'coach' : 'wood']); w.opp.g.visible = true; w.opp.dist = 0
        const c = this.chase = new Chase(night, m.steps[0].s, this.front, w.opp.loco.len + .1, saved)
        this.rescueScene = new RescueScene(w, c)
        this.latch = false; this.finale = 0; this.bridgeAlarm = false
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
        u.root.classList.add('rescue'); this.rescueScene.update(0,this.front)
        if (!this.checkpoint) this.point(false,this.sim.s)
        yield
      }
      this.plan(0); yield
  }
  /** 接著開：已經開過的路段讓天色變過的（出洞口放晴、落石清掉雨變小、逃過雪崩天暗下來），要接上，不會又退回剛出發的樣子。回傳該放的音樂 */
  private past(m: Mission, p: Path, s: number) {
    const w = this.w, was = (k: Evt['k']) => m.ev.some(e => { const q = e as { k: string, p?: Path, s: number, e?: number }; return q.k === k && q.p === p && (q.e ?? q.s) < s - 5 })
    if (was('glow')) { this.clouds(); w.env.season(0, [1, 0, 0], false); w.env.rainT = 0; w.env.set('alpine', true); return 'dawn' }
    if (was('ava')) { this.nightT = this.night = .6; return 'mist' }
    if (m.id === 'm3' && was('rock')) { w.env.set('rift', true); w.env.rainT = .32; this.nightT = this.night = .25; this.wetT = this.sim.wet = .55; this.bolts = 0 } return m.music
  }
  private roll = 0; private waitN = 0;  private going = false
  private legIx(p: Path) { return this.legs.findIndex(l => l.p === p) }
  /** 這一步裡已經清到哪一棵倒木 */ private cleared = 0
  private code = 0; private aided = false; private routing = false
  private beginCode() {
    if (this.m.id !== 's6' || !CODES[this.i] || this.code >= CODES[this.i].length) return
    this.routing = true; this.guide.key=''; this.ui.root.classList.add('routing')
    const u = this.ui
    u.letGo(true); u.hush() // 行駛中轉入調度，手指可能還按著。
    this.plan(0)
    this.point(false,this.sim.s)
  }
  private signalTap(n: number, aid = false) {
    if (!this.routing || this.st !== 'drive' || this.ui.frozen) return
    const seq = CODES[this.i]
    if (n !== seq[this.code]) {
      this.ui.buzz(40); this.au.clank(.35); if(++this.guide.wrong===2) this.guide.slow=1.6
      return
    }
    this.aided ||= aid
    this.code++
    this.au.bell(660 + n * 165,.12)
    this.routing = this.code < seq.length; this.ui.root.classList.toggle('routing',this.routing)
    if (!this.routing && !this.aided) this.got('dispatch')
    this.point(false,this.sim.s)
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
    this.checkpoint = {
      ...(this.m.job==='mail'?{mail:[...this.mail],armed:this.armT===Infinity?this.guide.mail:undefined}:{}),
      ...(this.eve ? {eve:this.eve.save()} : {}), ...(this.fog ? {fog:this.fog.save()} : {}), ...(this.timber ? {timber:this.timber.load.save(this.sim), brake:this.ui.inp.brake} : {}), ...(this.chase ? { chase: this.chase.save(this.ui.inp) } : {}), ...(dispatch ? { code: this.code, aided: this.aided, rev: this.sim.rev, brake: this.ui.inp.brake } : {}), tripId: this.checkpoint ? tripOf(this.checkpoint) : Math.max(Date.now(), (this.save.expired ?? 0) + 1).toString(36) + '-' + Math.random().toString(36).slice(2), m: this.m.id, i: this.i, t: this.clk, cash: this.earn, sc: [...this.sc], paid: this.paid, tp: this.m.id.startsWith('d-') ? this.m.intro.slice(2) : undefined, figs: [...this.snow.did], at: this.cleared || undefined, clr: this.clr.length ? [...this.clr] : undefined, pos, vel: pos === undefined ? undefined : dispatch ? this.sim.v : Math.abs(this.sim.v), guests: this.guests[1] ? [...this.guests] : undefined, vends: this.vends || undefined }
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
  private advance() { this.joy(); this.i++; this.cleared = 0; if (this.i >= this.m.steps.length) { this.finish(); return } const l = this.legIx(this.sim.path); if (l >= 0) for (let k = this.legs.length - 1; k >= 0; k--) if (this.legs[k].p === this.sim.path && this.sim.s >= this.legs[k].a - 30) { this.leg = k; break } this.still = 0
    if (this.m.id === 's6') { this.code = 0; this.aided = false; this.beginCode() }
    else this.point(false,this.timber ? this.sim.s : undefined)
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
    u.root.classList.add('chase', 'vend'); w.override = { p: pos(-.62, -.42, 2.0), t: pos(-.88, 2.2, 1.6), fov: 57 }; w.cut(); const kinds = GOODS.slice(0, first ? 3 : nth === 0 ? 4 : 5), n = first ? 6 : 8; this.guests[1] += n; this.leavers = []
    for (const f of this.folk) if (f.path === PATHS[st.path] && Math.abs(f.s - st.stop) < 30) f.p.g.visible = false
    this.stall = new Stall(u.root, {
      guest: (s, i) => { const p = this.person([0, 3, 2, 1, 5, 4][i % 6], PATHS[st.path], st.stop, 0, .455, 0), far = i % 2 ? 1 : -1; p.g.position.copy(pos(SL[s] - 2.6 + far * .8, 4.1)); p.dir = -Math.atan2(0, 1); p.pace = 2.3; p.go([pos(SL[s] - .5, 2.6), pos(SL[s], 1.86)]); return p },
      leave: (p, g) => { if (g) p.hold(this.ware(g)); p.pace = 1.7; const sg = p.g.position.distanceTo(pos(4, 1.86)) < 4 ? 1 : -1; p.go([pos(-.85 + sg * 2.2, 3.1), pos(-.85 + sg * 9, 3.7)]); this.leavers.push(p) },
      head: (p, out) => { H.copy(p.g.position); H.y += 1.98; H.project(w.cam); if (H.z > 1) return null; out[0] = (H.x * .5 + .5) * VW; out[1] = (.5 - H.y * .5) * VH; return out },
      sold: (n2, x, y) => { this.gain(n2, amount => { this.au.coin(Math.min(5, 1 + (this.stall?.run ?? 1))); u.plus(amount, x, y) }); u.buzz(14) }, miss: () => { u.buzz([20, 40, 20]); this.au.clank(.25) }, hit: crew => { this.guests[0]++; if (!crew) this.got('sell') },
    }, kinds, n, q, first)
  }
  private hold(end: () => boolean, fin: () => void, quiet = false) { this.dw = { t: 0, end, fin, quiet }; this.guide.go=false; this.guide.own=0; const u = this.ui; u.inp.reg = 0; u.inp.brake = 1; u.sync() }
  private arrive(st: Extract<Step, { k: 'stop' }>, err: number) {
    const s = this.sim, late = this.clk - st.par, a = Math.abs(err), acc = clamp(100 - Math.max(0, a - .6) * 11, 0, 100), pun = clamp(100 - Math.max(0, late) * 1.4, 0, 100); this.sc[2] += acc; this.sc[3]++; this.sc[4] += pun; this.sc[5]++; this.gain(Math.round(acc * .3), () => { if (a < 2.5) this.au.coin(a < .8 ? 5 : 2) }); this.redo = false; this.falls2 = 0; this.ui.pop([.8, 2.5, 6].map(q => a < q ? ICON.star : ICON.star0).join('')); this.au.bell(880, .12); s.u.fill(0); s.rev = s.facing; this.joy()
    const last = this.i === this.m.steps.length - 1, big = st.st.kind === 'main'; let done = () => this.walkers.every(q => !q.on && q.t > 900); if (this.timber) {
      this.au.ratchet(); this.ui.buzz([25,45,25])
      done=()=>this.dw!.t>3
    } else if (st.load === 'off') { this.board(st.st, true); if (this.m.begin === 'med') { this.unloadMed(st.st); this.talk('med_ok') } } else if (st.load === 'cargo') { this.board(st.st, true); this.talk(this.m.job === 'mail' ? 'mail_ok' : this.m.job === 'log' ? 'log_ok' : 'clear_ok') } else if (st.load === 'stall') { this.vend(st.st); done = () => !this.stall || this.stall.done } else if (st.load !== 'meet') this.board(st.st, false); else { this.board(st.st, true); if (this.clk > st.par) this.talk('meet_late'); else this.talk('meet_ok'); const d0 = done; done = () => d0() && (!this.oppOn || this.oppS < st.s - 50) }
    if (!this.timber && st.load !== 'stall') this.platform(st.st, st.load === 'meet'); this.hold(() => done(), () => { if (this.stall) { this.stall = null; this.ui.root.classList.remove('chase', 'vend') } if (last) { this.i++; this.finish(); return } this.advance(); this.clk = 0; this.point(true); const m = this.folk.find(f => f.s === st.s - 5); if (m) { m.p.wantWave = 1; this.walkers.push({ p: m.p, t: 8, go: () => { m.p.wantWave = 0 }, on: false }) } this.ui.inp.brake=0; this.ui.sync() }, st.load === 'stall'); void big
  }
  private signalStopped(d: number) { return d < 70 && Math.abs(this.sim.v) < .12 }
  private hornCleared(rule:string, at:number) {
    if (this.auto) return this.sim.whistle>.3
    if (rule!=='cow' && rule!=='cross' && rule!=='spur' && !(rule==='animal' && this.m.id==='m1')) return true
    const g=this.guide
    if (g.honked!==at || this.sim.whistle<.3) return false
    if (g.manual) { this.got('cord'); this.got(rule); this.joy() }
    return true
  }
  /* ───── 事件 ───── */
  private event(e: Evt): Ev | null {
    const w = this.w, G = this, u = this.ui, base = { e, haz: true, done: false }
    if (e.k === 'cross') { const c0 = w.tr.crossing, P0 = e.p ?? A, c = { ...c0, s: P0 === A ? c0.s : A.len - c0.s }; let whi = 0, bt = 0, arm = 0, res = 0; const o: Ev = { ...base, s: c.s, p: P0, haz: false, upd: dt => { const d = c.s - G.front, on = d < 210 && c.s > G.rear - 10; if (on || arm || !bt) { arm = damp(arm, on ? 1 : 0, 1.6, dt); if (!on && arm < .0001) arm = 0; for (const q of c.arms) q.rotation.z = -q.userData.e * 1.4 * (1 - arm); for (let i = 0; i < c.lights.length; i++) c.lights[i].emissiveIntensity = on && (Math.floor(G.T * 2.4) + i) % 2 ? 9 : 0; if (!on) bt = -1 } if (on && (bt -= dt) < 0) { bt = .42; if (d > -30) G.au.bell(1040, .1 * clamp(1.2 - Math.abs(d) / 220)) } const cow = G.T < G.herd; if (d < 180 && d > 20 && res === 0 && !cow) { G.talk('cross');  } if (!res && d < 180 && d > 0 && !cow && G.hornCleared('cross', c.s)) whi += G.auto ? dt : .46; if (whi > .45 && !res) { res = 1; o.cleared=true; G.bonus(20); G.talk('cross_ok') } if (d < 0 && !res) { res = 2; G.sc[1] -= 8; G.talk('cross_no') } if (!on && d < 0) o.done = true }, off: () => { for (const q of c.arms) q.rotation.z = -q.userData.e * 1.4; c.lights.forEach(l => { l.emissiveIntensity = 0 }) } }; return o }
    if (e.k === 'animal') {
      let L: Animal[] = [], st = 0, whi = 0, gone = 0; const h = w.ground(e.p, e.s); const o: Ev = { ...base, s: e.s, p: e.p, upd: dt => {
        const d = e.s - G.front; if (!L.length && d < 340) { const R = rng(e.s); for (let i = 0; i < e.n; i++) { const a = new Animal(e.kind, h), q = w.at(e.p, e.s + 3 + i * 2.6, (R() - .5) * 1.5); a.x = q.x; a.z = q.z; a.dir = R() * 6.28; a.t = R() * 9; w.sc.add(a.g); L.push(a) } } for (const a of L) a.update(dt); if (d < 185 && st === 0) { st = 1; G.talk(e.kind === 'deer' ? 'deer' : 'goat', 25, true) } if (st < 2 && d < 190 && G.hornCleared('animal', e.s)) whi += !G.auto && G.m.id==='m1' ? .46 : dt; const near = d < 14 + Math.abs(G.sim.v) * 1.5
        if (st < 2 && L.length && (whi > .3 || near)) { const good = whi > .3; st = 2; const th = e.p.at(e.p.th, e.s); const L2 = w.at(e.p, e.s, -7), R2 = w.at(e.p, e.s, 7), y0 = e.p.at(e.p.y, e.s), sd = Math.abs(w.hf.height(L2.x, L2.z) - y0) < Math.abs(w.hf.height(R2.x, R2.z) - y0) ? -1 : 1; L.forEach((a, i) => a.scare(th + sd * (1.15 + i * .14), (good ? .15 : .02) + i * (good ? .28 : .1))); e.kind === 'deer' ? G.au.bark() : G.au.bleat(); if (good) { G.bonus(30); G.talk('anim_ok') } else { G.sc[1] -= 10; G.sc[0] -= 6; G.talk('anim_near', 5, true) } o.haz = false } if (st === 2 && (gone += dt) > 11) { o.done = true; o.off!() }
      }, off: () => { for (const a of L) { w.sc.remove(a.g); a.rig.mesh.skeleton.dispose() } L = [] } }; return o }
    if (e.k === 'fog') { const o: Ev = { ...base, haz: false, s: e.a, p: e.p, upd: () => { const f = G.front, on = f > e.a && f < e.b; w.env.extraFogT = on ? .02 : 0; if (on) G.talk('fog', 999); if (f > e.b + 10) o.done = true }, off: () => { w.env.extraFogT = 0 } }; return o }
    if (e.k === 'slick') { const o: Ev = { ...base, haz: false, s: e.a, p: e.p, upd: () => { const f = G.front; G.slick = f > e.a && f < e.b; if (f > e.a - 70) G.talk('leaf', 999); if (f > e.b) { o.done = true; G.slick = false } }, off: () => { G.slick = false } }; return o }
    if (e.k === 'signal') {
      let st = 0, who: Person | null = null, t = 0, wh = 0; const sg = this.sig; sg.set('dark'); const spot = w.at(e.p, e.s + 5, -2.5); spot.y = Math.max(w.hf.height(spot.x, spot.z), spot.y - .5); const o: Ev = { ...base, s: e.s, p: e.p, upd: dt => {
        const d = e.s - G.front; if (!who && d < 330) { who = G.person(4, e.p, e.s + 6, -6.2, 0, 0); who.g.position.y = w.hf.height(who.g.position.x, who.g.position.z) } if (d < 270) G.talk('sig', 999); if (st < 2) {
          st = G.signalStopped(d) ? 1 : 0
          if (st === 1 && G.hornCleared('signal', e.s)) wh += dt
          else wh = 0
          if (wh > .35) { st = 2; o.waitingFlag = true; t = 0; who?.go([spot]) }
        }
        if (st === 2) { t += dt; if (who?.done && t > 1.2) { st = 3; t = 0; const f = G.flag; who.rig.b.a2R.add(f); f.position.set(0, -.3, -.05); f.rotation.set(0, 0, -1.6); who.wantWave = 1; who.dir = e.p.at(e.p.th, e.s) + Math.PI; G.talk('sig_ok', 5, true); G.bonus(40); o.haz = false } } if (st === 3) { t += dt; if (who) who.dir = damp(who.dir, e.p.at(e.p.th, e.s) + Math.PI, 3, dt); if (d < -40) { o.done = true; sg.set('green') } } if (st < 3 && d < -4) G.fail('signal')
      }, off: () => { sg.set('green') } }; return o }
    if (e.k === 'rock') {
      type R = { s: number, x: number, r: number, t: number, d: number, a: THREE.Vector3, b: THREE.Vector3, rot: number, out: number, y: number }; const L: R[] = []; let st = 0, tk = 0; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), ax = V(1, .2, 0).normalize(), rm = this.rockM; const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: dt => {
        const d = e.s - G.front; if (st === 0 && d < 165) { st = 1; o.haz = true; const l = w.at(e.p, e.s, -10), r = w.at(e.p, e.s, 10), sd = w.hf.height(l.x, l.z) > w.hf.height(r.x, r.z) ? -1 : 1, q = rng(31); for (let i = 0; i < 9; i++) { const rr = .22 + q() * .3 + (i < 2 ? .16 : 0), s = e.s + q() * 7, x = i < 5 ? (q() - .5) * 1.7 : sd * (1.6 + q() * 1.6), a = w.at(e.p, s + q() * 4 - 2, sd * (10 + q() * 5)); a.y = w.hf.height(a.x, a.z) + 1; const b = w.at(e.p, s, x); b.y = Math.abs(x) < 1.3 ? b.y - .16 + rr * .7 : w.hf.height(b.x, b.z) + rr * .4; L.push({ s, x, r: rr, t: -i * .13, d: 1.35 + q() * .5, a, b, rot: q() * 6, out: 0, y: b.y }) } rm.visible = true; rm.count = L.length; G.talk('rock', 999, true); G.w.shake = 1.6; G.au.thunder(.6) }
        if (st) { let on = 0, hit = false; const F = G.front, v = Math.abs(G.sim.v); L.forEach((k, i) => { if (k.t < k.d) { const t0 = k.t; k.t += dt; const t = clamp(k.t / k.d), P = k.a.clone().lerp(k.b, t * (.55 + .45 * t)); P.y = lerp(k.a.y, k.b.y, t * t) + Math.abs(Math.sin(t * 8)) * (1 - t) * 1.1; k.rot += dt * 9 * (1 - t * .6); M.compose(P, Q.setFromAxisAngle(ax, k.rot + i), V(k.r, k.r, k.r)); if (t0 < k.d && k.t >= k.d) { G.au.rock(.35 + k.r); G.w.shake = Math.max(G.w.shake, k.r * 1.6); for (let j = 0; j < 3; j++) w.puffs.add(P.x, P.y, P.z, (Math.random() - .5) * 2, .8, (Math.random() - .5) * 2, { life: 1.4, s0: .3, s1: 1.7, a: .4, col: [.5, .45, .38] }) } } else {
          if (Math.abs(k.x) < 1.15) { on++; if (F > k.s - k.r) { if (v > 4.4 && G.st === 'drive') { G.fail('rock'); return } hit = true; if (tk <= 0) { tk = .25; G.au.rock(.25 + v * .1); G.w.shake = Math.max(G.w.shake, .5) } k.s = F + k.r; k.x += (Math.sign(k.x) || 1) * v * dt * (.16 + k.r * .2); k.rot += v * dt / k.r } } else if (k.out < 1 && Math.abs(k.x) < 1.4) { k.out = Math.min(1, k.out + dt * 1.4) } const P = w.at(e.p, k.s, k.x + Math.sign(k.x) * k.out * 1.5); P.y = Math.abs(k.x) < 1.15 ? P.y - .16 + k.r * .7 : k.out > 0 && k.out <= 1 && Math.abs(k.x) < 1.4 ? lerp(P.y - .16 + k.r * .7, w.hf.height(P.x, P.z) + k.r * .4, k.out) : k.y; M.compose(P, Q.setFromAxisAngle(ax, k.rot + i + k.out * 3), V(k.r, k.r, k.r)) } rm.setMatrixAt(i, M) }); rm.instanceMatrix.needsUpdate = true; tk -= dt; G.pushing = hit
          if (st === 1 && v < 2.7 && d < 60) { st = 2; G.talk('rock_push', 999, true) } if (st < 3 && on === 0 && L.every(k => k.t >= k.d)) { st = 3; G.pushing = false; o.haz = false; G.bonus(60); G.talk('rock_ok'); if (G.m.id === 'm3') { /* 路通了，雨也小了：雲縫透光 */ w.env.set('rift', false, .3); w.env.rainT = .32; G.nightT = .25; G.wetT = .55; G.bolts = 0 } } if (d < -120) { o.done = true; o.off!() } }
      }, off: () => { rm.visible = false; G.pushing = false } }; return o }
    if (e.k === 'cow') return this.cows(e, base); if (e.k === 'bend') return this.curve(e, base); if (e.k === 'tree') return this.tree(e, base); if (e.k === 'bag') return this.post(e, base)
    if (e.k === 'cornice' || e.k === 'ice' || e.k === 'glow' || e.k === 'ava' || e.k === 'fest') return this.winter(e, base)
    if (e.k === 'clear') { const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: () => { const f = G.front; if (f > e.s && f < 4000) { if (!w.env.seaOn) { w.env.seaOn = true; w.env.rainT = .3; G.bolts = 0 } if (f > e.s + 130 && w.env.rainT) { w.env.set('dawn'); w.env.rainT = 0; G.wetT = .1; G.nightT = 0; G.birds = .7; G.au.play('dawn', 4) } if (f > 2620) { o.done = true; G.talk('sun', 999, true); if (!G.fast) u.big('雲海日出') } } } }; return o }
    if (e.k === 'runaway') {
      let st = 0, wh = 0, t = 0; const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: dt => {
        const f = G.front, S = G.sim, q = G.tv.set(1, .5, 4.6).applyMatrix4(w.train.cars[0].m); if (st === 0 && f > e.s) { st = 1; S.airFail = true; S.brake = 0; u.inp.brake = 0; u.inp.reg = 0; u.sync(); G.au.burst(1800, .3, 2.6, .8, 'highpass', .003, .4); G.au.rock(.7); w.shake = 1.5; G.talk('burst', 999, true); G.au.play('runaway', .5); u.big('煞車失靈'); u.buzz([80, 50, 120]); G.point() } if (st) t += dt; if (st >= 1 && t < 3.5) for (let i = 0; i < 2; i++) w.puffs.add(q.x, q.y, q.z, (Math.random() - .5) * 3, 1, (Math.random() - .5) * 3, { life: .9, s0: .15, s1: 1.4, a: .5 }); if (st >= 1 && S.reg > .02) { S.reg = 0 } if (S.handHeat > .72) G.talk('heat', 14)
        if (st === 1 && f > 2060) { st = 2; G.talk('spur', 999, true) } if (st === 2) { if (G.hornCleared('spur', SPUR_AT)) wh += G.auto ? dt : .55; if (wh > .5) { st = 3; G.talk('spur_ok', 999, true); G.au.ratchet(); G.au.clank(.6); G.bonus(80) } } if ((st === 2 || st === 3) && S.s > SPUR_AT - 6 && S.path === DN) { if (st === 3) { S.swapPath(SPUR); st = 4 } else if (S.s > SPUR_AT + 30) G.fail('runaway') }
        if (st === 4) { let n = 0; for (const x of S.q) if (x * S.facing > SAND_FROM) n++; S.drag = n ? 1.7 * Math.min(1, n / 2) : 0; if (n && Math.abs(S.v) > .5) { w.shake = Math.max(w.shake, clamp(Math.abs(S.v) / 7) * 1.4); if (Math.random() < .8) for (const sd of [-1, 1]) { const g = V(sd * .6, .1, -2.6).applyMatrix4(w.train.cars[0].m); w.puffs.add(g.x, g.y, g.z, (Math.random() - .5) * 2 + sd, 1.6, (Math.random() - .5) * 2, { life: 1.5, s0: .3, s1: 2.6, a: .5, col: [.7, .58, .4] }) } if (Math.random() < .3) G.au.burst(500, .5, .4, .3, 'lowpass') } }
      } }; return o }
    return null
  }
  /** 牛站在軌道上：不鳴笛牠不走。車會自己停在牠前面，撞不到，也不算失敗 */
  private cows(e: Extract<Evt, { k: 'cow' }>, base: { e: Evt, haz: boolean, done: boolean }): Ev {
    const w = this.w, G = this, h = w.ground(e.p, e.s), th = e.p.at(e.p.th, e.s); let L: Animal[] = [], st = 0, whi = 0, wait = 0, gone = 0, self = false; const C = w.at(e.p, e.s, 0), focus = w.at(e.p, e.s + 1, 0), y0 = e.p.at(e.p.y, e.s), hd = (x: number) => { const q = w.at(e.p, e.s, x); return Math.abs(w.hf.height(q.x, q.z) - y0) }, sd = e.sd ?? (hd(-7) < hd(7) ? -1 : 1), off = (a: Animal) => Math.abs((a.x - C.x) * Math.cos(th) + (a.z - C.z) * Math.sin(th))
    let poseTime = 0
    const o: Ev = { ...base, s: e.s, p: e.p, upd: dt => {
      const d = e.s - G.front, v = Math.abs(G.sim.v); if (L.length<e.n && d<340 && (G.m.id!=='m1' || d<150 && (has('buffalo') || d<140))) {
        const R=rng(e.s)
        for(let i=0;i<L.length;i++){R();R()}
        const end=d<140?e.n:L.length+1
        for(let i=L.length;i<end;i++){ const a = new Animal('buffalo', h), q = w.at(e.p, e.s + 1.2 + i * 1.5, (i - (e.n - 1) / 2) * 1.5 - sd * .3); a.x = q.x; a.z = q.z; a.dir = th + sd * (1.35 + R() * .5) + (i === 1 ? Math.PI : 0); a.t = R() * 9; a.pace = 2.5; if (i === e.n - 1 && e.n > 2) a.g.scale.setScalar(.64); a.rig.slow = true; w.sc.add(a.g); L.push(a) } }
      // 遠處站定的牛群只需更新呼吸和抬頭。鳴笛後逐格跑開，碰撞與等待仍逐格判斷。
      poseTime += dt
      if (!dt || st >= 2 || d < 40 || poseTime >= (d > 80 ? 1 / 15 : 1 / 30) - .0001) {
        for (const a of L) a.update(poseTime)
        poseTime = 0
      }
      if (d < -4 && st < 3) { st = 3; o.haz = false; gone = 0;  } /* 已經過去了就不再管 */
      if (st === 0 && d < 122) { st = 1; G.au.moo(.5); G.talk('cow', 25, true); for (const a of L) { a.state = 'alert'; a.delay = 1e9 } /* 抬頭看火車 */ }
      if (st > 0 && st < 3 && d < 112 && d > 3) { const q = w.poi; q.n = 1; q.side = -sd; q.p.copy(focus); q.p.y += .9 } if (st === 1) { G.herd = G.T + 1; if (G.hornCleared('cow',e.s)) whi+=.46; if (whi > .3) { st = 2; L.forEach((a, i) => { a.state = 'alert'; a.delay = .1 + i * .35; a.wantDir = th + sd * (1.5 + (i - 1) * .16) }); G.au.moo(); if (G.guide.manual) G.bonus(30); G.talk('anim_ok') } }
      if (st === 2) { G.herd = G.T + 1; gone += dt; if (L.every(a => off(a) > 3.1)) { st = 3; o.haz = false; } } if (st === 3 && ((gone += dt) > 16 || d < -90)) { o.done = true; o.off!() }
    }, off: () => { for (const a of L) { w.sc.remove(a.g); a.rig.mesh.skeleton.dispose() } L = [];  } }; const u0 = this.ui; return o
  }
  /** 要減速的彎：黃牌子寫著多快。太快車廂就歪，乘客尖叫；剛剛好就加錢 */
  private firstSign?: THREE.Group
  private signFor(e: Extract<Evt, { k: 'bend' }>) {
    const mid = Math.min(e.a + 90, (e.a + e.b) / 2)
    return bendSign(Math.round(e.v * KM / 5) * 5, e.p.at(e.p.k, mid) > 0, this.w.tr.M)
  }
  private curve(e: Extract<Evt, { k: 'bend' }>, base: { e: Evt, haz: boolean, done: boolean }): Ev {
    const w = this.w, G = this, m = Math.min(e.a + 90, (e.a + e.b) / 2), R = e.p.at(e.p.k, m) > 0, s0 = e.a - 74, g = MISSIONS[0].ev.includes(e) ? this.firstSign ??= this.signFor(e) : this.signFor(e); g.rotation.y = -e.p.at(e.p.th, s0); { const x = R ? -2.7 : 2.7; g.position.copy(w.at(e.p, s0, x)); g.position.y = Math.max(w.hf.height(g.position.x, g.position.z), g.position.y - .5) } w.sc.add(g); let top = 0, cry = 0, n = 0, st = 0
    this.sim.bend = { p: e.p, a: e.a, b: e.b, v: e.v }; const o: Ev = { ...base, haz: false, s: e.a, p: e.p, upd: dt => {
      const f = G.front, d = e.a - f, S = G.sim, v = Math.abs(S.v); g.visible = d < 330 && d > -160; if (d < 0 && f < e.b) { st = 1; top = Math.max(top, S.over); if ((cry -= dt) < 0 && S.over > 1.1) { cry = 2.1; n++; G.au.scream(); G.ui.buzz([40, 30, 60]) } if (S.over > 1.12 && Math.random() < .7) { const c = w.train.cars[1 + Math.floor(Math.random() * (w.train.cars.length - 1))], q = V(R ? -.45 : .45, .06, (Math.random() - .5) * 5).applyMatrix4(c.m); w.puffs.add(q.x, q.y, q.z, (Math.random() - .5) * 2, 1.4 + Math.random() * 1.6, (Math.random() - .5) * 2, { life: .5, s0: .07, s1: .02, a: 1, col: [1, .5 + Math.random() * .3, .16], add: 1, buoy: -9, drag: .4 }) } }
      if (st === 1 && G.rear > e.b) { st = 2; if (!n) G.bonus(20) } if (d < -400) { o.done = true; o.off!() }
    }, off: () => { w.sc.remove(g); if (g !== G.firstSign) g.traverse(q => { const m = q as THREE.Mesh; if (m.isMesh) m.geometry.dispose() }); if (G.sim.bend?.a === e.a) G.sim.bend = null } }; return o
  }
  /** 雪山線的路上 */
  private clouds() {
    if(this.m.id!=='s3') return
    this.w.env.cy.value=DS.y[2372]-25
    this.w.env.seaOn=true
  }
  private winter(e: Extract<Evt, { k: 'cornice' | 'ice' | 'glow' | 'ava' | 'fest' }>, base: { e: Evt, haz: boolean, done: boolean }): Ev {
    const w = this.w, G = this, u = this.ui; let st = 0, t = 0, fest: THREE.Object3D | null = null, shot = false; const at = (s: number, x: number, y: number) => w.at(e.p, clamp(s, 0, e.p.len), x, y).clone()
    if (e.k === 'cornice' || e.k === 'ice') { const o: Ev = { ...base, s: e.s, p: e.p, upd: () => { const d = e.s - G.front; if (d < 5) { o.done = true; o.haz = false } else if (e.k === 'ice' && d < 75 && !st) { if (G.hornCleared('ice',e.s)) { st = 1; o.haz = false } } } }; return o }
    if (e.k === 'glow') { const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: () => { if (G.front < e.s) return; o.done = true; /* 出洞口：一瞬間白光，然後是雲上的大晴天 */ G.clouds(); w.env.season(0, [1, 0, 0], false); w.env.rainT = 0; w.env.set('alpine', true); w.env.flash = 1.1; G.au.play('dawn', 2); G.au.bell(1175, .1); G.au.bell(1568, .08, .15); if (!G.fast) u.big('雲上') } }; return o }
    if (e.k === 'fest') { const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: dt => {
      const f = G.front; if (!st && f > e.s - 40 && w.env.cur.stars! < .5) { w.env.season(1, [1, 0, 0], true); w.env.set('snownight', true); G.nightT = G.night = 1; w.aim = -8; w.lampK = .5; const q = stopOf('cy', DD); fest = lanterns(w, DD, q.stop - 62, q.stop + 30); w.sc.add(fest); for (let i = 0; i < 7; i++) G.person([0, 3, 2, 1, 5, 0, 3][i], DD, q.stop - 2 - i * 4.2, q.side * (3.3 + (i % 2) * .6), .455, DD.at(DD.th, q.stop) - q.side * Math.PI / 2).wantWave = 1 } if (st && G.dw) { const q = stopOf('cy', DD), k = clamp(G.dw.t / 9); w.override = { p: at(q.stop + 14 + k * 3, q.side * 3.4, 2.5 + k * .8), t: at(q.stop - 24, q.side * .4, 8.5 + k * 3.5), fov: 64 }; if (!shot) { shot = true; w.cut(); u.root.classList.add('chase'); G.snow.boom = [at(q.stop - 78, -30, 0), at(q.stop - 96, 0, 0), at(q.stop - 82, 32, 0)] } } if (!st && f > 1682) { st = 1; w.aim = -27; w.lampK = 1; G.snow.fest = 60; const q = stopOf('cy', DD); G.snow.boom = [at(q.stop + 40, 34, 0), at(q.stop + 60, -30, 0), at(q.stop + 95, 10, 0)]; const P = at(1684, 0, 1.4); for (let i = 0; i < 46; i++) w.puffs.add(P.x + (Math.random() - .5) * 3, P.y + Math.random() * 2, P.z + (Math.random() - .5) * 3, (Math.random() - .5) * 12, Math.random() * 6, (Math.random() - .5) * 12, { life: 1.6, s0: .7, s1: 3.8, a: .7, col: [.93, .96, 1.02], buoy: -1.4 }); w.shake = 1.8; G.au.rock(1); u.buzz([60, 30, 120]); G.au.play('home', 1); G.bonus(100) } if (st && (t += dt) > 1.4 && st < 2) { st = 2; for (const [a, b] of [[523, 0], [659, .16], [784, .32], [1046, .5]]) G.au.bell(a, .16, b) } }, off: () => { if (fest) { w.sc.remove(fest); fest.traverse(q => (q as THREE.Mesh).geometry?.dispose()); fest = null } } }; return o }
    /* 雪崩：先看到山上那片雪滑下來，再換成從車頭前面往後看，邊逃邊噴 */ let look = V(), hi = V(); const o: Ev = { ...base, haz: false, s: e.s, p: e.p, upd: dt => {
      const f = G.front, S = G.snow, s = G.sim; if (st) t += dt
      if (st === 0 && f > e.s) { st = 1; const l = at(G.rear - 60, -60, 0), r = at(G.rear - 60, 60, 0); hi = w.hf.height(l.x, l.z) > w.hf.height(r.x, r.z) ? l : r; hi.y = w.hf.height(hi.x, hi.z); G.cruise = 9; G.au.thunder(.1); G.au.rock(1); u.buzz([80, 60, 80, 60, 160]); w.shake = 2; G.au.play('runaway', .6); S.start(e.p, G.rear); S.ava = Math.max(2, G.rear - 78); /* 從雪崩前一點點接：退出再回來，還是從這裡開始逃 */ G.point(false, G.sim.s - (f - e.s) - 3); w.cut(); u.root.classList.add('chase') }
      if (st === 1) { /* 第一眼：車在前景，後面整片雪煙壓過來 */ const k = ss(0, 1.8, t); w.override = { p: at(f + 13 + k * 3, 3.4, 3.2 + k * 1.4), t: look.copy(at(G.rear - 14, 0, 4)), fov: 50 }; if (t > 1.8) { st = 2; G.cruise = 11.2; if (!G.fast) u.big('快逃') } }
      if (st === 2) { const d = e.e - f, x = 3.6; w.override = { p: at(Math.min(f + 14, e.e + 12), d < 22 ? x * clamp(d / 22) : x, d < 22 ? 2.6 + clamp(d / 22) * 1.8 : 4.4), t: at(G.rear - 5, -1.2, 2.4), fov: 54 }; if (!G.auto && S.gap<6) S.ava=G.rear-6; if (G.auto && S.gap < 2.5) { G.fail('snow'); return } if (f > e.e + 6) { st = 3; t = 0; G.unaim(); w.override = null; w.cut() } }
      if (st === 3) { /* 進洞：回頭看洞口被雪封住 */ w.override = { p: at(f - 6, 1.2, 3.1), t: at(e.e - 4, 0, 2), fov: 58 }; G.cruise = 8; if (G.rear > e.e + 8 && t > .4 && t < 50) { t = 50; const P = at(e.e + 1, 0, 1), D = at(e.e + 30, 0, 1).sub(P).normalize(); S.slam(P, D); S.stop(); w.shake = 2.6; G.au.rock(1); G.au.thunder(.05); u.buzz([160, 60, 60]); G.sc[4] += 0 } if (t > 51.9) { st = 4; o.done = true; G.cruise = 0; w.override = null; w.cut(); G.bonus(80); G.nightT = .6; G.au.play('mist', 2); u.root.classList.remove('chase'); u.inp.reg = .5; u.inp.brake = 0; u.sync(); /* 逃過了就是逃過了 */ G.point(false, G.sim.s) } }
    } }; return o
  }
  private unaim() { this.snow.aim(0,0,false) }
  /** 開的是雪犁車（除雪班、補給班，還有雪山市集）：要鏟雪、噴雪 */ get plow() { return this.m.kinds[0] === 'plow' }
  private plough(dt: number, v: number) {
    const S=this.snow,s=this.sim,w=this.w
    this.numb=Math.max(0,this.numb-dt)
    const made=S.made
    s.snow=this.snowDrag=S.update(dt,s.path,this.front,this.rear,v*Math.sign(s.v*s.facing||1),s.whistle,this.auto,false,false)
    const q=S.lock as {hp?:number,assisted?:boolean}|null
    if (S.manualJet && !this.auto && (S.made>made && S.own || q && !q.assisted && (q.hp??1)<=0)) {
      this.got(S.crewRule); this.joy(); S.manualJet=false
    }
    if (s.cog) { const n = Math.floor(s.s / .42); if (n !== this.cogN) { this.cogN = n; this.au.cog(v); if (v > RACK + .6) { w.shake = Math.max(w.shake, .7); for (let i = 0; i < 4; i++) { const q = this.tv.set((Math.random() - .5) * .3, .12, -1.5).applyMatrix4(w.train.loco.m); w.puffs.add(q.x, q.y, q.z, (Math.random() - .5) * 3, 1 + Math.random() * 2, (Math.random() - .5) * 3, { life: .4, s0: .07, s1: .02, a: 1.4, col: [1, .6, .2], add: 1, buoy: -9 }) } } } }
  } private tv = V()
  /** 倒木：停車，下去用雙人鋸鋸兩刀，再把中段推下坡 */
  private tree(e: Extract<Evt, { k: 'tree' }>, base: { e: Evt, haz: boolean, done: boolean }): Ev {
    const w = this.w, G = this, g = new THREE.Group(), p = e.p, L = w.at(p, e.s, -6.5), R = w.at(p, e.s, 6.5), hl = w.hf.height(L.x, L.z), hr = w.hf.height(R.x, R.z), up = hl > hr ? -1 : 1, X = 1.5, r = .31; const q = new THREE.Quaternion(), at = (x: number, y: number, z = 0) => w.at(p, e.s, x, y, z), lay = (m: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) => { m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.copy(q.setFromUnitVectors(V(0, 0, 1), b.clone().sub(a).normalize())) }
    const mid = logMesh(r, X * 2, 3), A0 = at(-X, .24), B0 = at(X, .24); lay(mid, A0, B0); g.add(mid); const bt = at(up * 5.6, 0); bt.y = Math.max(w.hf.height(bt.x, bt.z) + .4, A0.y - .2); const I = at(up * X, .24), but = logMesh(r * 1.12, I.distanceTo(bt), 5); lay(but, I, bt); g.add(but); const O = at(-up * X, .24), out = at(-up * 11, 0); out.y = Math.max(w.hf.height(out.x, out.z) + .7, O.y - 3); const cr = w.veg.fallen(.74); cr.position.copy(O); cr.quaternion.setFromUnitVectors(V(0, 1, 0), out.clone().sub(O).normalize()); g.add(cr); w.sc.add(g)
    const bl = new THREE.Group(); { const k = new Kit(); k.tint(.62, .64, .66); k.box('iron', 0, 0, 0, .012, .15, 1.7, 0); for (let i = 0; i < 22; i++) k.box('iron', 0, -.085, -.82 + i * .078, .01, .04, .034, 0); k.tint(.62, .42, .24); for (const z of [-.9, .9]) k.cylY('wood', 0, .1, z, .022, .36, 8); bl.add(k.build(w.tr.M)) } bl.visible = false; g.add(bl); let st = 0, crew: Person[] = [], roll = 0, t0 = 0; const th = p.at(p.th, e.s)
    const cutAt = (i: number) => (i ? -up : up) * X * .97, face = (n: number) => { const x = cutAt(n); crew.forEach((c, i) => { const z = i ? 1.18 : -1.18, P = at(x, 0, z); P.y = w.ground(p, e.s)(P.x, P.z); c.g.position.copy(P); c.dir = th + (i ? 0 : Math.PI); c.work = 0 }); bl.position.copy(at(x, .24 + r + .08)); bl.rotation.set(0, -th, 0); const sd = x > 0 ? 1 : -1; w.override = { p: at(x + sd * 2.7, 1.75, 2.75), t: at(x - sd * .15, .5, .1), fov: 46 } }
    const o: Ev = { ...base, s: e.s, p, upd: dt => {
      const d = e.s - G.front, v = Math.abs(G.sim.v); if (d < 230) G.talk('tree', 999, true); if (st === 0) { if (d < .5) { if (v > 2.6) { G.fail('tree'); return } G.sim.u.fill(0); G.au.clank(.4) } if (d < 60 && d > 26 && G.still > 1) { G.talk('tree_near', 12);  } if (d < 26 && G.still > .35) { st = 1; t0 = G.T; G.talk('saw', 999, true); const S = G.saw = { x: 0, p: 0, d: 0, n: 0, on: true, t: 0, stroke: (k: number) => { G.au.burst(1500 + k * 500, 1.4, .16, .1 + k * .12, 'bandpass', .02, .15, 900); const c = at(cutAt(S.n), .2); for (let i = 0; i < 2; i++) w.puffs.add(c.x, c.y, c.z, (Math.random() - .5) * 1.2, .5, (Math.random() - .5) * 1.2, { life: .7, s0: .05, s1: .3, a: .5, col: [.86, .66, .42], buoy: -3 }) } }; bl.visible = true; crew = [0, 1].map(i => G.person(i ? 2 : 0, p, e.s, 0, 0, 0)); face(0); if (!G.fast) G.ui.root.classList.add('sawing'); w.cut(); G.hold(() => st === 3, () => { if (!G.fast) { G.ui.root.classList.remove('sawing'); G.ui.show(true) } for (const c of crew) { c.work = null; c.go([w.at(p, e.s - 4, -up * 3.4, w.hf.height(at(-up * 3.4, 0, 4).x, at(-up * 3.4, 0, 4).z) - p.at(p.y, e.s))]); c.wantWave = 1 } G.saw = null; o.haz = false; const sec = G.T - t0; G.clr.push(clamp(118 - sec * 1.5, 40, 100)); G.cleared = e.s; G.bonus(60); G.talk('tree_ok', 5, true); G.point() }, true) } }
      if (st === 1 && G.saw) { const S = G.saw; if (G.guide.sawing) { S.crew=!G.guide.manual; S.x = Math.sin(G.T * 6); S.p += dt * .86; const k = Math.sign(Math.cos(G.T * 6)); if (k !== S.d) { S.d = k; S.stroke(.5) } } const x = at(cutAt(S.n), .24 + r + .08 - S.p * r * 2, S.x * .34); bl.position.copy(x); crew.forEach((c, i) => { c.work = (i ? -1 : 1) * S.x }); if (S.p >= 1) { S.p = 0; S.n++; G.guide.sawing=false; if (!S.crew) G.got('saw'); S.crew = false; G.au.rock(.5); G.au.burst(700, .8, .3, .4, 'bandpass', .002, .3, 200); w.shake = .8; G.ui.buzz([30, 30, 60]); if (S.n >= 2) { st = 2; S.on = false; bl.visible = false; t0 += 0 } else { face(1) } } }
      if (st === 2) { roll += dt; const k = clamp(roll / 1.5), P = at(-up * 3.6 * k * k, .24, 0), h = w.hf.height(P.x, P.z) + r * .8; P.y = lerp(P.y, Math.min(P.y, h), ss(.35, .9, k)); mid.position.copy(P); mid.rotateZ(0); q.setFromAxisAngle(V(Math.sin(th), 0, -Math.cos(th)), 0); mid.quaternion.setFromUnitVectors(V(0, 0, 1), V(Math.sin(th + k * 1.5 + Math.PI / 2 * (1 - k)), -.12 * k, -Math.cos(th + k * 1.5 + Math.PI / 2 * (1 - k))).normalize()); if (roll - dt < .9 && roll >= .9) G.au.rock(.8); if (roll > 1.9) st = 3 } if (d < -150) { o.done = true; o.off!() }
    }, off: () => { w.sc.remove(g); g.traverse(q => (q as THREE.Mesh).geometry && !(q as THREE.InstancedMesh).isInstancedMesh && (q as THREE.Mesh).geometry.dispose()); G.saw = null } }; return o
  }
  sawMove(dx: number) { const S = this.saw; if (!S?.on) return; const x = clamp(S.x + clamp(dx / VW * 5.2, -.5, .5), -1, 1), m = x - S.x; if (!m) return; S.x = x; S.p += Math.abs(m) * .062; if (Math.sign(m) !== S.d && Math.abs(m) > .01) { S.d = Math.sign(m); S.stroke(clamp(Math.abs(m) * 6)); this.ui.buzz(6) } }
  /** 郵袋柱：鐵臂伸出去的時候經過才接得到 */
  private post(e: Extract<Evt, { k: 'bag' }>, base: { e: Evt, haz: boolean, done: boolean }): Ev {
    const w = this.w, G = this, g = new THREE.Group(), k = new Kit(), p = e.p; k.tint(.9); k.cylY('paint', 0, 1.1, 0, .055, 3.4, 10); k.tint(.72, .1, .06); for (const y of [.5, 1.5, 2.45]) k.cylY('paint', 0, y, 0, .06, .32, 10); k.tint(.2); k.beam('iron', V(0, 2.55, 0), V(.62, 2.55, 0), .05, .05); k.beam('iron', V(0, 2.15, 0), V(.4, 2.55, 0), .03, .03); g.add(k.build(w.tr.M)); const b = bagMesh(); b.position.set(.6, 2.5, 0); g.add(b); g.applyMatrix4(new THREE.Matrix4().makeRotationY(-p.at(p.th, e.s))); g.position.copy(w.at(p, e.s, -2.55)); w.sc.add(g); this.bags[1]++; const mailIndex = w.train.cars.findIndex(c => c instanceof MailCar); let collected = this.mail.includes(e.s), pd = mailIndex<0?0:e.s-(this.sim.q[mailIndex]*this.sim.facing+1.5), bagT = 0, bagC: MailCar | null = null; const drop = () => { if (bagC) bagC.bag.visible = false; bagC = null }
    b.visible=!collected && pd>0
    const o: Ev = { ...base, haz: false, s: e.s, p, upd: dt => {
      if (bagC && (bagT -= dt) <= 0) drop(); if (mailIndex < 0) return; const i = mailIndex, car = w.train.cars[i] as MailCar
      const d = e.s - (G.sim.q[i] * G.sim.facing + 1.5), v = G.sim.u[i] * G.sim.facing
      o.bagDistance = collected ? -1 : d
      g.visible = d < 260 && d > -120
      if (d < -110) { o.done = true; o.off!(); return }
      if (collected) return
      b.rotation.z = Math.sin(G.T * 1.7 + e.s) * .06
      if (d < 200) G.talk('bag', 999, true)
      if (pd > 0 && d <= 0) { if (car.out > .55) { /* 自己按的、而且接到了才算學會 */ if (G.guide.manual && G.guide.mail===e.s && !G.auto) { G.got('bag'); G.joy() } G.armT=0; collected = true; b.visible = false; car.bag.visible = true; G.mail.push(e.s); G.bags[0]++; G.au.clank(.5); G.bonus(16 + Math.round(v * 3), G.bags[0]); G.ui.buzz([20, 20, 40]); bagT = 1.5; bagC = car; G.point(false,G.sim.s) } else { G.ui.pop(`<span class="miss">${ICON.bag}</span>`); G.talk('bag_no', 20); /* 沒接到：下一袋再示範一次 */ G.armT=0 } } pd = d
    }, off: () => { drop(); w.sc.remove(g); g.traverse(q => { (q as THREE.Mesh).geometry?.dispose() }) } }; return o
  }
  /** 木頭受力：扣完整度，每少二成掉一根 */
  private spill(n: number) {
    if (n <= 0 || this.dw) return; const a = this.sc[1]; this.sc[1] = Math.max(0, a - n); for (let q = 80; q >= 20; q -= 20) if (a >= q && this.sc[1] < q) { const c = [...this.w.train.cars].reverse().find(c => c instanceof LogCar && c.left > 2) as LogCar | undefined; if (!c) continue; const f = c.top(); this.w.sc.add(f); const sd = Math.sign(this.sim.path.at(this.sim.path.k, this.sim.s)) * -1 || 1, X = V(sd, 0, 0).transformDirection(c.m); this.falls.push({ m: f, v: X.multiplyScalar(2.6).add(V(0, 1, 0)), w: 5, t: 0 }); c.set(c.left - 1); this.au.rock(.9); this.w.shake = 1.4; this.talk('log_no', 8, true); this.ui.buzz([60, 40, 90]) }
    if (this.sc[1] <= 0) this.fail('cargo')
  }
  private tumble(dt: number) { for (const f of this.falls) { if (f.t > 6) continue; f.t += dt; f.v.y -= 9.8 * dt; f.m.position.addScaledVector(f.v, dt); const h = this.w.hf.height(f.m.position.x, f.m.position.z) + .3; if (f.m.position.y < h) { if (f.v.y < -2) this.au.rock(.6); f.m.position.y = h; f.v.y = Math.abs(f.v.y) * .22; f.v.x *= 1 - 1.6 * dt; f.v.z *= 1 - 1.6 * dt; f.w *= 1 - 1.2 * dt } f.m.rotateZ(f.w * dt) } }
  guide = new Guidance()
  private get seen() { return this.save.seen }
  private get rookie() { return this.m.id === 'm1' && !this.save.stars.m1 }
  private launch = 0
  private slowK = 1
  private lim = 12
  private herd = -1
  private joy() {
    const g=this.guide
    if (this.auto || g.freeze>0) return
    g.freeze=.09; g.glance=1; g.wrong=0
    this.ui.navigation(false)
    this.ui.pop(ICON.star+ICON.ok+ICON.star)
    this.au.bell(1046,.14); this.ui.buzz(18)
  }
  private lever(n:number,attempt=true) {
    const g=this.guide
    if (!g || this.st!=='drive' || this.ui.frozen || this.auto) return
    g.awaitInput=false
    if(g.go) g.idle=g.away=0
    g.go=false; g.helped=0
    if (Math.sign(n)!==Math.sign(g.notch)) { if (attempt && ++g.wrong===2) g.slow=1.6; g.own=0 }
    else {
      g.wrong=0
      g.own=n; g.slow=0
      if(n>0)g.idle=g.away=0
      if (!n && Math.abs(this.sim.v)>.5 && !this.did('coast')) { this.got('coast'); this.joy() }
    }
  }
  private operate(manual:boolean) {
    if (this.st!=='drive' || this.ui.frozen || this.failWhy || this.auto) return
    const g=this.guide, action=g.action, t=this.timber, c=this.chase
    if(manual) g.awaitInput=false
    if (g.intro>0) { g.intro=0; this.w.cut(); return }
    if (!action) {
      if (manual && this.ui.free()) {
        g.go=true; g.helped=0; g.own=0
        this.ui.inp.reg=1; this.ui.inp.brake=0; this.ui.sync()
        this.au.ratchet()
      }
      return
    }
    g.action=''; g.hand=''; g.manual=manual; g.wait=0; g.slow=0
    this.ui.consumeAction()
    if (!manual) g.helped=2
    this.au.ratchet()
    if(action==='back') {
      g.backing=true;g.go=false;g.own=0
      this.ui.inp.reg=0;this.ui.inp.brake=1;this.ui.sync()
    }
    else if(action==='turn' && this.eve?.fork && !this.eve.thrown) {
      const e=this.eve
      if(e.fork!.at-this.sim.s-e.front<15) this.sc[0]=Math.max(0,this.sc[0]-18)
      e.throwLever(manual)
      const p=this.w.at(e.main,e.fork!.at,e.lake?1.59:-1.59,.25)
      for(let i=0;i<9;i++)this.w.puffs.add(p.x,p.y,p.z,Math.cos(i)*2,1+i*.29,Math.sin(i)*2,
        {life:.24+i*.035,s0:.105,s1:.015,a:1,buoy:-6,col:[2.6,1.25,.24]})
      g.fork=undefined
      this.au.clank(.78);this.au.bell(830,.14);this.ui.buzz([18,30,42])
      this.w.shake=.43
      if(manual)this.got('turn')
      this.point(false,this.sim.s)
    }
    else if(this.fog && (action==='push' || action==='horn')) {
      const f=this.fog, push=action==='push'
      f.act(push)
      if(!manual) f.aided=true
      if(push) {
        this.ui.navigation(false); f.burst(); this.w.shake=1.3; this.au.clank(.9); this.ui.buzz([32,40,75])
        this.au.bell(880,.18)
      } else { g.whistle=1; this.ui.inp.whistle=1; this.au.bell(660,.15) }
      if(manual) { this.got(push?'push':'cord'); this.joy() }
      this.point(false,this.sim.s)
    }
    else if (action==='log') t?.placeLog(manual)
    else if (action==='lamp') this.signalTap(CODES[this.i][this.code],!manual)
    else if (action==='play' && this.dw) this.dw.t=99
    else if (action==='couple' && c?.touching) { this.latch=true; if (!manual) c.aided=true }
    else if (action==='horn') {
      g.whistle=1; g.greenDelay=1; this.ui.inp.whistle=1
      if (!c) g.honked=g.target
      else if (!manual) c.aided=true
    } else if (action==='bag') { this.armT=Infinity; g.mail=g.target }
    else if (action==='sell' && this.stall) {
      const q=this.stall.g.find(q=>q.st===1)
      if (q) this.stall.give(q.want,this.ui.el.context,!manual)
    } else if (action==='saw') g.sawing=true
    else if (g.point && this.plow) {
      const S=this.snow
      g.snow=S.crewTarget=g.point; S.crewRule=action; S.crew=4; S.manualJet=manual
    }
    if (manual && action==='play') this.got('play')
    if (manual && ['lamp','play','sell'].includes(action)) this.joy()
  }
  private plan(dt:number) {
    const g=this.guide,s=this.sim,p=s.path,v=Math.abs(s.v),I=this.ui.inp
    if(this.eve) { this.planEve(dt,this.eve); return }
    const step=this.step,c=this.chase,t=this.timber,f=this.front
    let target=step.k==='switch'?step.park:step.k==='spur' && p===SPUR?SAND_FROM+8:step.s
    let icon=step.k==='switch'?'sw':step.k==='spur'?'halt':step.k==='pass'?(this.m.id==='s6'?'lamp':'wheel'):'stn'
    let action='',point:THREE.Vector3|null=null,range:number|undefined
    let stop=step.k==='stop'||step.k==='switch'?target-s.s:Infinity
    let speed=this.m.job==='log'?7.5:t?Math.min(11.5,t.load.limit||10):13
    // 依前方軌道、齒軌與列車長度逐段計算安全速度。
    if(g.track!==p || Math.abs(s.s-g.scanned)>=1.5) {
      g.track=p; g.scanned=s.s; g.trackLimit=Infinity
      for(let a=Math.min(0,this.rear-s.s);a<150;a+=6) {
        const at=clamp(s.s+a,0,p.len), limit=s.lim(p,at)*.92
        g.trackLimit=Math.min(g.trackLimit,Math.sqrt(limit*limit+Math.max(0,a-8)*.94))
      }
    }
    speed=Math.min(speed,g.trackLimit)
    g.avalanche=!!this.cruise
    if (this.plow) for(let a=0;a<75;a+=10) speed=Math.min(speed,Math.sqrt(this.snow.pace(p,f+a)**2+a*.7))
    for(const q of this.ev) {
      if(q.p!==p || q.done) continue
      const k=q.e.k, d=q.s-f
      if (k==='rock' && q.haz) speed=Math.min(speed,Math.sqrt(6+Math.max(0,d-14)*.8))
      if ((k==='signal'||k==='tree') && q.haz) stop=Math.min(stop,d-9)
      if (k==='cow' && q.haz) stop=Math.min(stop,d-7)
      if (q.s>target || (q.bagDistance??d)<-1) continue
      if (k==='cow' && q.haz || k==='cross' && !q.cleared) {
        target=q.s; icon=k==='cow'?'cow':'horn'
        if (d<(k==='cow'?120:165) && d>0 && g.honked!==q.s && (k==='cow'||this.T>this.herd)) action='horn'
        if (k==='cross' && g.honked!==q.s) stop=Math.min(stop,d-8)
      } else if (this.m.id==='m1' && k==='animal' && q.haz && d<180 && g.honked!==q.s) {
        target=q.s; icon=action='horn'; stop=Math.min(stop,d-28)
      } else if (k==='bag' && (q.bagDistance??d)>0) {
        target=q.s; icon='bag'; range=q.bagDistance??d
        action=g.mail!==q.s && range<42?'bag':''
      } else if ((k==='tree'||k==='rock'||k==='signal') && q.haz) {
        target=q.s; icon=k==='signal'?'lamp':k==='tree'?'log':'warn'; action=''
      }
    }
    if(step.k==='spur' && p===DN && f>2060 && g.honked!==SPUR_AT) {
      target=SPUR_AT; icon=action='horn'; stop=SPUR_AT-f-22
    }
    const fog=this.fog
    if(fog) {
      target=fog.target(f)
      g.beacon=fog.phase!==1
      icon=g.steps[fog.phase]
      range=Math.max(0,target-(target===fog.crest?s.s:f))
      action=fog.touching?'push':fog.phase===0 && fog.gate-f<=42?'horn':''
    }
    else if (t?.loading) { target=s.s; icon='log'; action=t.ready?'log':'' }
    else if (this.routing) { target=s.s; icon=['sun','man','star'][CODES[this.i][this.code]]; action='lamp' }
    else if (this.dw) {
      target=s.s; icon='stn'; action=''
      if (this.saw?.on) { icon='tools'; if(!g.sawing) action='saw' }
      else if (this.stall) {
        const guest=this.stall.g.find(q=>q.st===1)
        if (guest) { point=guest.p.g.position; action='sell'; icon='bag' }
      } else if (!this.dw.quiet && this.dw.t>1) { icon='play'; action='play' }
    } else if (c) {
      target=c.crossing?c.cross:c.linked?c.edge:c.rear
      icon=c.crossing?'horn':c.linked?'halt':'couple'
      action=c.crossing && !g.whistle?'horn':c.touching && !this.latch?'couple':''
      stop=c.linked?c.left-5:Infinity
    } else if(this.plow) {
      const S=this.snow, b=S.ball(), l=S.drift(), fig=S.next()
      if (S.crewTarget && S.manualJet && g.snow===S.crewTarget) point=g.snow
      else if (this.cruise && S.reach(b)) point=b
      else if (!this.cruise && S.flow>.1) point=l?.pos??fig?.pos??null
      if (point) {
        icon=point===fig?.pos?'man':'flake'
        action=S.crew>0?'':this.cruise?'ava':l?.pos===point?'ledge':'aim'
        range=Math.hypot(point.x-S.tipW.x,point.z-S.tipW.z)
        target=clamp(S.railAt(point)??f+range,0,p.len)
      }
    }
    if(step.k==='stop' && !this.dw && !c && !fog && step.p===p && stop<=-12){
      target=step.s;point=null;range=-stop;icon='rev';action=g.backing?'':'back'
    }
    const d=range??(c ? c.linked?c.left:target-f : target-s.s)
    const key=this.i+':'+icon+':'+action+':'+(this.routing?this.code:t?.loading?t.load.offsets.length:this.stall?.ok??'')
    if (key!==g.key || point!==g.point) {
      g.delay=g.wait=g.away=g.idle=0; g.wrong=0; g.last=d
      g.key=key; g.slow=0
    }
    g.idle = d<g.last-.08 ? 0 : g.idle+dt
    g.away = d>g.last+.001 || I.brake>.2 && v<.2 && stop>10 ? g.away+dt : 0
    if (Math.abs(g.last-d)>.08) g.last=d
    g.wait=action?g.wait+dt:0
    g.action=action; g.icon=icon; g.target=clamp(target,0,p.len); g.point=point
    g.distance=Math.max(0,d); g.stop=stop; g.speed=speed
    // 調度支線與救援有獨立物理，地標也對齊實際止動位置。
    const halt=fog?fog.pushed?fog.crest:s.s+(fog.phase===0?fog.gate-10:fogRear)-f:
      p===SPUR?SAND_FROM+8:s.s+stop
    if(fog)g.speed=fog.pushed?(I.reg<=.67?4.65:5.45):7.1
    if(s.airFail)g.speed=Math.min(g.speed,9)
    const braking=Math.max(11,v*v*.82+8)
    if(!Number.isFinite(halt) || Math.abs(halt-g.haltAt)>.1 || halt-s.s>braking || !Number.isFinite(g.brakeAt))g.brakeAt=halt-braking
    g.haltAt=halt
    g.notch=stop<Math.max(11,v*v*.82+8) ? -2/3 : speed<12 && v>speed-.12 ? -1/3 : v>speed-.7 && speed<12 ? 0 : 1
    if (g.notch<0 && v<.25 && stop>6) g.notch=1
    const part=clamp((this.base[this.leg]+s.s-this.legs[this.leg].a)/this.prof.len)
    g.progress=part
    const final=this.i===this.m.steps.length-1
    // 三格記整段路的里程碑，細部目標由軌道上的標記獨立顯示。
    const arrived=final && (this.stall || step.k==='stop' && step.s-s.s<100 || p===SPUR)
    g.phase=this.finale?3:fog?fog.phase:c?c.linked?2:c.touching?1:0:
      t?t.loading?0:arrived?2:1:
      this.m.id==='m1'?this.i?2:icon==='cow'?0:icon==='horn'?1:2:
      this.m.id==='s6'?this.i===2 && !this.routing?2:this.i?1:0:
      this.m.id==='m4'?p===SPUR?2:this.i?1:0:arrived?2:
      this.i || s.s>this.m.s+1?1:0
    if (g.distance<55 && g.distance>1 && !this.dw && v>.5 && (g.pulse-=dt)<=0) {
      g.pulse=.45+g.distance*.025; this.au.bell(740,.035)
    }
    if(fog) g.notch=fog.notch(f)
    const lock=this.lockedLever()
    g.cue=action?'tap':lock?'':g.notch>0?'up':g.notch<0?'down':'coast'
    const need=action || (!lock && (Math.sign(g.notch)!==Math.sign(I.reg-I.brake) || g.idle>=3))
    const horn=step.k==='spur'?'spur':this.m.id==='m1' && this.i>0?'animal':'cord'
    const lesson=action==='horn'?horn:action==='log'?'hoist':action==='lamp'?'dispatch':
      action || (g.notch>0?'regUp':g.notch<0?'brkUp':'coast')
    if (lesson!==g.lesson) { g.lesson=lesson; g.delay=0 }
    const learned=this.did(lesson)
    if(!fog && this.ui.touching) g.awaitInput=false
    if(!need || this.ui.touching || g.awaitInput) g.delay=0
    else g.delay+=dt
    g.hand=g.intro>0 || (!action && g.greenDelay>0)?'':g.replay>0?g.cue:!need?'':g.wait>=3 || g.idle>=3 || g.delay>=3 || g.wrong>=2 || !learned ? g.cue : ''
    if(fog) {
      if(this.finale || fog.seating) { g.hand=g.action=''; return }
      if(!action && !lock && (!I.reg || (g.notch<1 ? I.reg>.67 : I.reg<.67))) g.hand='up'
      // 持續反推、點錯地方也能脫困。計時不受重複觸控重設。
      fog.wrong=!action && I.brake>.1?fog.wrong+dt:0
      fog.wait=action || (!I.reg && v<.2)?fog.wait+dt:0
      if(g.awaitInput || this.auto || g.intro) { fog.wait=fog.wrong=0; return }
      if(Math.max(fog.wrong,fog.wait)>=6-1e-6) {
        if(!g.helped) g.glance=1
        g.helped=2
        if(learned && !this.ui.touching && fog.wait>=20) this.assistStep()
      }
      return
    }
    if(action==='back' || this.auto || g.intro || g.awaitInput) return
    const blocked=Math.max(g.wait,g.idle,g.away)
    if((blocked>=6 || g.wrong>=2) && (action || !lock && need && (g.idle>=6 || g.away>=6))) {
      if(!g.helped) g.glance=1
      g.helped=2
      if(learned && !this.save.set.precise && g.delay>=20-1e-6)this.assistStep()
    }
  }
  // 初見只示範；玩家主動點司爐才協助一步，不能取得操作記號。
  private assistStep(){
    const g=this.guide, I=this.ui.inp, fog=this.fog
    if(this.st!=='drive' || this.ui.frozen || this.auto || this.failWhy || g.intro || !g.helped || g.awaitInput || g.action==='back')return
    g.own=0
    if(g.action)this.operate(false)
    else if(!this.lockedLever()){
      g.go=!fog && !this.eve && g.notch>0
      I.reg=g.go?1:Math.max(0,g.notch); I.brake=Math.max(0,-g.notch); this.ui.sync()
    } else return
    if(this.eve){this.eve.aided=true;this.eve.wait=this.eve.wrong=0;this.point(false,this.sim.s)}
    if(fog){fog.aided=true;fog.wait=fog.wrong=0}
    g.awaitInput=true;g.delay=g.idle=g.away=g.wait=0
  }
  private lockedLever() {
    return !!(this.eve?.scene || this.guide?.backing || this.guide?.action==='back' || this.timber?.loading || this.routing || this.dw || this.cruise || this.chase?.waiting || this.fog?.touching || this.fog?.seating || this.finale)
  }
  private drive(dt:number) {
    const g=this.guide,u=this.ui,s=this.sim,w=this.w
    if (!g || this.failWhy) { this.move(dt,dt); return }
    if (this.auto) g.intro=0
    g.greenDelay=Math.max(0,g.greenDelay-dt)
    if (g.freeze>0) { g.freeze-=dt; return }
    g.freeze=0
    g.helped=Math.max(0,g.helped-dt)
    g.slow=Math.max(0,g.slow-dt); g.replay=Math.max(0,g.replay-dt)
    g.whistle=Math.max(0,g.whistle-dt)
    if (!this.auto) u.inp.whistle=g.whistle?1:0
    if (!g.key) this.plan(0)
    if(!this.auto && !g.previewed && this.m.id==='m1' && g.icon==='cow' && s.s>=this.m.s+20 && !u.touching) {
      g.previewed=true; g.intro=1.8
    }
    const intro=g.intro>0 && this.st==='drive'
    if (intro) {
      g.intro=Math.max(0,g.intro-dt)
      const k=ss(.2,1.2,g.intro),a=lerp(s.s,g.target,k)
      if(k===1) this.ev.find(q=>q.e.k==='cow' && q.s===g.target)?.upd(0)
      w.override={p:w.at(s.path,a+5-7.6*k,-7+5.6*k,4.3-2.3*k),t:w.at(s.path,a+1.6+k,0,1.25-.42*k),fov:56-15*k}
      if(w.gl) w.gl.toneMappingExposure=w.env.cur.exp*(1+.55*k)
      w.cut(k===1?41:undefined);w.view(dt,s.path,s.s,s.facing,1,0,false);w.override=null
      if(!g.intro) w.cut()
    } else {
      const waiting=/^(aim|ledge|ava|bag)$/.test(g.action)
      this.slowK=this.auto ? 1 : g.slow>0 ? .35 : waiting ? g.action==='bag' && this.did('bag') ? .45 : .18 : 1
      if (!u.touching && (g.glance>0 || g.away>3)) {
        g.glance=Math.max(0,g.glance-dt)
        w.oy=w.op=0
        if (w.shoot && !this.lockedLever() && Math.abs(s.v)>.01) {
          const q=w.shoot
          if(g.point) q.p.copy(g.point)
          else { s.path.pos(clamp(g.target,s.s,s.s+32),q.p); q.p.y+=1.7 }
          q.side=1; q.n=1; q.hold=false
        }
      }
      this.move(dt*this.slowK,dt)
      if (this.st!=='drive' || this.failWhy) return
      this.plan(dt)
    }
    if (!this.fast || !this.auto) {
      const visible=!intro && this.st==='drive' && !this.going && g.freeze<=0 && !this.finale && !this.eve?.scene && !this.fog?.seating &&
        (!this.dw || g.action==='sell' || g.action==='saw') && !(this.timber?.loading && u.el.hoist.hidden)
      u.navigation(visible)
      if(visible) g.project(s.path,s.s,w.cam,this.T,this.timber?.loading?u.hoist:undefined)
      else g.path=''
      const guest=this.stall?.g.find(q=>q.st===1)
      u.guide(g,this.lockedLever(),guest?GICON[guest.want]:'')
    }
  }
  // 只調整列車實際出力，不把安全煞車寫回玩家選的格位。
  private regulate() {
    const s=this.sim,g=this.guide,I=this.ui.inp,v=s.v*s.facing
    s.rev=s.facing
    s.injector=!s.tune.diesel && s.W<.48
    if(!s.tune.diesel && s.bed<.58) this.coal()
    s.sand=this.slick || s.slip>.02 || !!this.timber && (this.timber.load.risk>.28 || g.stop<100)
    s.hand=s.airFail && v>8 ? .7 : 0
    if(s.airFail) g.speed=Math.min(g.speed,9)
    const easy=!this.save.set.precise
    const approach=Math.sqrt(Math.max(0,g.stop-1)*1.15)
    const safe=Math.min(g.speed,easy?approach:Infinity)
    if (g.go) { s.reg=Math.max(.5,I.reg); s.brake=0 }
    if (easy && g.stop<5) { s.brake=1; s.reg=0 }
    if (v>=safe-.1) { s.reg=0; s.brake=Math.max(s.brake,clamp((v-safe)*.65+.15)) }
    if (s.airFail && s.path===SPUR && s.s>SAND_FROM) { s.reg=0; s.hand=1 }
    if (this.ev.some(q=>q.e.k==='ice' && !q.done && q.p===s.path && q.s-this.front<68)) s.whistle=1
    if (g.own>0 && v>.18 && !this.did('regUp')) { this.got('regUp'); g.own=0; this.joy() }
    if (g.own<0 && I.brake>.12 && v>.12 && s.acc*s.facing<-.1 && !this.did('brkUp')) {
      this.got('brkUp'); g.own=0; this.joy()
    }
    return safe
  }
  private guardSpeed(limit:number,dt:number) {
    const s=this.sim,g=this.guide
    let v=s.v*s.facing
    // 緩坡防溜與重車起步輔助，保留車廂間的相對速度。
    const floor=s.reg>.15 && !this.save.set.precise && g.stop>5 ?
      Math.min(s.reg*5,Math.max(0,g.lastSpeed)+dt*.75) : 0
    const safe=clamp(v,floor>limit?limit:floor,limit)
    if (safe!==v) for(let i=0;i<s.n;i++) s.u[i]+=(safe-v)*s.facing
    if (limit<.1 || g.stop<4 && !this.save.set.precise) s.u.fill(0)
    g.lastSpeed=s.v*s.facing
    s.derail=false
  }
  fail(why: string) { if (this.st !== 'drive' || this.failWhy) return; if (['missed', 'back', 'buffer', 'signal'].includes(why)) this.redo = true; if (!this.chase) this.falls2 = Math.min(3, this.falls2 + 1); this.ui.navigation(false); this.failWhy = why; this.failT = 0; this.log.push('FAIL ' + why + ' @' + this.sim.s.toFixed(0)); this.au.crash(); this.w.shake = 2.4; this.ui.buzz([120, 60, 200]); this.ui.hush(); this.au.play('', .6) }
  private failCard() { const [t, icons] = FAIL[this.failWhy], d = this.failWhy === 'back' && !this.sim.tune.diesel && this.sim.P < 5 ? ['brake', 'coal'] : icons; this.st = 'fail'; this.ui.show(false); const r = this.ui.screen(`<div class="card"><h2>${t}<em>${d.map(q => ICON[q]).join('')}</em></h2><div class="btns"><button class="ib hot big" data-a="re" aria-label="再試一次">${ICON.retry}${TAP(3)}</button><button class="ib " data-a="home" aria-label="回車站">${ICON.home}</button></div></div>`, 'fl'); this.bind(r, { re: () => this.start(this.m, this.i, true), home: () => this.title() }) }
  /* ───── 結算 ───── */
  /** 運量變成小鎮的成長 */
  private grow(m: Mission, n: number, S: Save) {
    const id = m.to ?? 'sk', a = S.town[id] ?? 0
    S.town[id] = a + n
    return () => {
      if (townLv(a + n) > townLv(a) && !this.fast && !m.eve && !m.fog) this.show = { t: 0, st: STATIONS.findIndex(q => q.id === id), lv: townLv(a + n) }
      else this.town()
    }
  }
  /** 小鎮升級：鏡頭先去看，新房子落成，再出票券 */
  /** 測試用：指定首頁是幾點 */
  hour: number | null = null
  private show: { t: number, st: number, lv: number, eye?: number[] } | null = null
  private reveal(dt: number) { const q = this.show!, w = this.w, S = w.town.sites.filter(s => s.st === q.st).slice(q.lv * 2 - 2, q.lv * 2), h = S[0]; if (!h || q.t > 4.2) { this.show = null; if (h) { w.override = null; w.cut() } if (!h || q.t > 8) this.town(); if (!this.vista) this.ui.el.scr.firstElementChild?.classList.remove('hide'); return } const f = V(0, 0, 1).applyAxisAngle(V(0, 1, 0), h.ry), r = V(f.z, 0, -f.x), c = V(h.x, h.y, h.z), k = q.t * .5, eye = ([sd, fw, up]: number[], k: number) => { const p = c.clone().addScaledVector(f, fw - k).addScaledVector(r, sd * (1 - k * .28)); p.y = Math.max(w.hf.height(p.x, p.z) + 2.2, h.y + up); return p }; /* 挑一個沒被站房、月台棚擋住的位置 */ if (!q.eye) q.eye = [[7, 14, 3.4], [-7, 14, 3.4], [11, 9, 4.5], [-11, 9, 4.5], [5, 18, 9], [-5, 18, 9], [0, 10, 14]].find(e => w.open(eye(e, 0), V(c.x, c.y + 2.6, c.z).addScaledVector(f, 4.5))) ?? [0, 8, 16]; const p = eye(q.eye, k); w.override = { p, t: c.add(V(0, 1.4, 0)), fov: 50 }; if (!q.t) w.cut(); const t0 = q.t; q.t += dt; if (t0 < 1.1 && q.t >= 1.1) { this.town(); this.au.stamp(); this.au.rock(.5); this.ui.pop(`${STATIONS[q.st].name}　${ICON.town.repeat(q.lv)}`); this.ui.buzz([30, 40, 60]); w.shake = .5; for (const g of S) for (let i = 0; i < 22; i++) { const a = i / 22 * 6.28; w.puffs.add(g.x + Math.cos(a) * 4, g.lo + .4, g.z + Math.sin(a) * 3.4, Math.cos(a) * 1.6, .7, Math.sin(a) * 1.6, { life: 1.6, s0: .7, s1: 3, a: .5, col: [.62, .52, .4], buoy: .2 }) } } }
  /** 開完一關：鏡頭拉高往後退，天色暗下來，遠方的山和下一站的燈火露出來 */
  private vista: { t: number, /** 鏡頭最後的高度，要高過前面的山坡 */ H: number, L: THREE.Vector3, D: THREE.Vector3, N: THREE.Vector3 } | null = null
  private far(dt: number) {
    const q = this.vista!, w = this.w, t0 = q.t; q.t += dt; const k = ss(0, 3.4, q.t), S = V(-q.D.z, 0, q.D.x), p = q.L.clone().addScaledVector(q.D, -13 - 20 * k - q.t * .25).addScaledVector(S, 5 + 5 * k); p.y = Math.max(lerp(q.L.y + 4.5, q.H, k), w.hf.height(p.x, p.z) + 3); /* 最後望向下一站：燈火落在畫面中間偏上 */ const e = (q.N.y + 14 - p.y) / hy(q.N.x - p.x, q.N.z - p.z) - .05, a = q.L.clone().addScaledVector(q.D, 40).setY(q.L.y + 3), t = p.clone().addScaledVector(q.D, 200); t.y = p.y + 200 * e; t.lerp(a, 1 - k); w.override = { p, t, fov: 46 }; if (!t0) w.cut()
    w.far(q.N, ss(1.4, 3, q.t)); if (t0 < 3.6 && q.t >= 3.6) this.ui.el.scr.firstElementChild?.classList.remove('hide')
  }
  /** 點一下就跳過 */
  private skip() { if(this.st==='drive' && this.guide.intro){this.guide.intro=0;this.w.cut()} if (this.st !== 'result') return; if (this.show) this.show.t = 9; else if (this.vista && this.vista.t < 3.5) { this.vista.t = 3.5 } }
  private finish() {
    if (this.st === 'result') return
    this.st = 'result'
    this.ui.navigation(false)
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
    const s = this.sc, m = this.m, n = s[3], R: [string, number][] = [['平穩', clamp(s[0], 0, 100)], ['舒適', clamp(s[1], 0, 100)]]; if(this.eve) {
      R[0]=[ICON.branch,s[0]]
      R[1]=[ICON.clock,clamp(100-Math.max(0,this.clk-(this.eve.lake?240:170))*4,0,100)]
    } if(this.fog) { R[0][0]='輕靠'; R[1][0]='推行' } if (this.timber) { R[0]=['配重',this.timber.load.precision]; R[1]=['穩貨',100-this.timber.load.damage] } if (this.chase) { R[0] = ['接掛', this.chase.score]; R[1] = ['煞停',this.chase.precision] } if (m.job === 'mail') R[1] = [`郵袋 ${this.bags.join('/')}`, this.bags[1] ? 100 * clamp(this.bags[0] / this.bags[1]) : 100]; if (m.job === 'log') R[1] = ['木頭', clamp(s[1], 0, 100)]; if (m.job === 'clear' && this.clr.length) R[1] = ['除障', this.clr.reduce((a, b) => a + b, 0) / this.clr.length]; if (m.job === 'plow' && this.snow.total) R[1] = ['雪人', 100 * this.snow.made / this.snow.total]; if (m.job === 'market' && this.guests[1]) { R[1] = ['客人', 100 * this.guests[0] / this.guests[1]]; if (this.snow.total) R.push(['雪人', 100 * this.snow.made / this.snow.total]) } if (n) R.push(['準點', s[4] / s[5]], ['停站', s[2] / n]); const avg = R.reduce((a, b) => a + b[1], 0) / R.length; const starN = this.eve?.aided ? 1 : this.eve && (R[1][1]<100 || R[0][1]<100) ? (avg>=64?2:1) : this.fog?.aided || this.timber?.load.assists ? 1 : avg >= 85 ? 3 : avg >= 64 ? 2 : 1; const pay = duplicate ? 0 : Math.round((m.pay * (.55 + avg / 100 * .6) + this.earn) * (this.save.up.view ? 1.15 : 1)); const old = S.stars[m.id] ?? 0, ds = /^d-(\S+)-(\d)-\d+$/.exec(m.id)
    let news: string[] = [], grow: (() => void) | undefined
    if (!duplicate) {
      const had = unlocked(S)
      S.cash += Math.max(0, pay - paid); S.pay = Math.round(S.pay ? (S.pay + pay) / 2 : pay); S.stars[m.id] = Math.max(old, starN); S.best[m.id] = Math.max(S.best[m.id] ?? 0, Math.round(avg)); if (S.ck && this.checkpoint && tripOf(S.ck) === tripOf(this.checkpoint)) S.ck = null; S.tut = true; S.runs++; S.km += this.prof.len / 1000; if (ds) { delete S.stars[m.id]; delete S.best[m.id]; const o = S.best[m.intro] ?? 0, nb = Math.round(avg); if (nb > o) S.best[m.intro] = nb; /* 星星照第幾班記：今天那一班真的是這一趟才蓋章（接著開改版前或別的分頁留下的那趟，可能不是） */ const g = S.today.k === ds[1] && tableOf(S, ds[1])[+ds[2]]?.intro !== m.intro ? [0, 0, 0] : S.days[ds[1]] ??= [0, 0, 0], first = !g[+ds[2]]; g[+ds[2]] = Math.max(g[+ds[2]], starN); if (first) grow = this.grow(m, 1 + starN, S); const ks = Object.keys(S.days).sort(); while (ks.length > 500) delete S.days[ks.shift()!] } else grow = this.grow(m, starN, S); if (m.timber && !S.got.includes('log')) S.got.push('log'); if (m.job && m.job !== 'pax' && !S.got.includes(m.job)) S.got.push(m.job); const fresh = unlocked(S).filter(q => !had.includes(q)); { /* 新拿到的塗裝馬上換上 */ const c = fresh.find(q => PAINT[q]); if (c) { S.paint = c } } news = fresh.map(q => GARAGE.find(g => g.id === q)!.name)
    }
    return () => {
    // 結算已包含全部途中獎金，即使全程沒有續玩點也不能再補款。
    this.paid = Math.max(this.paid, this.earn)
    this.rows = R; this.starN = starN; grow?.(); if (news.length) this.style()
    this.resultT = 0; this.ui.show(false); this.au.play('home'); this.log.push('DONE ' + m.id + ' ' + avg.toFixed(0) + ' pay ' + pay)
    const ix = MISSIONS.indexOf(m), nx = ix < 0 ? undefined : MISSIONS[ix + 1]
    const stars=[1,2,3].map(q=>this.starN>=q?ICON.star:ICON.star0).join('')
    const primary=ds?'day':nx?'nx':'map'
    const r=this.ui.screen(`<div class="tk" data-summit><div class="st"><div>${stars}</div></div><div class="btns">
      <button class="ib" data-a="home" aria-label="主頁">${ICON.home}</button>
      <button class="ib" data-a="re" aria-label="重玩">${ICON.retry}</button>
      <button class="ib hot big" data-a="${primary}" aria-label="${ds?'今日班次':nx?'下一關':'選關'}">${ds?ICON.day:nx?ICON.play:ICON.map}</button>
    </div></div>`, 'res')
    Object.assign(r,{pay})
    const g1 = nx && !old && [...nx.steps].reverse().find(q => q.k === 'stop'); if (g1 && g1.k === 'stop' && !m.eve && !m.fog && !nx.eve && !nx.fog && !nx.chase && !nx.timber && !this.fast) { const N = V(), L = V().setFromMatrixPosition(this.w.train.loco.m); g1.p.pos(g1.s, N); const D = N.clone().sub(L).setY(0).normalize(); let H = L.y + 22; for (let i = 0; i < 300; i += 12) H = Math.max(H, this.w.hf.height(L.x + D.x * i, L.z + D.z * i) + 20 - i * .02); this.vista = { t: 0, H, L, D, N }; this.w.env.rainT = this.w.env.extraFogT = 0; this.w.env.set({ ...MOODS.dusk, zen: 0x24375f, hor: 0xd9926c, fog: 0x8d7f90, fogSun: 0xe9a274, fogD: .0011, fogH: 150, sunI: 1.5, envI: .85, el: 7, exp: .92, stars: .6 }, false, 1.5); this.nightT = .8 }
    if (this.show || this.vista) r.firstElementChild?.classList.add('hide')
    this.bind(r, { nx: () => nx && this.start(nx), day: () => { this.title(); this.day() }, map: () => { this.title(); this.map() }, re: () => this.start(m), home: () => this.title() })
    }
  }
  /* ───── 每幀 ───── */
  tick(dt: number) {
    if (this.mid || this.ui.frozen || this.st==='pause') return
    if (this.pending?.length) for (const f of this.pending.splice(0)) f()
    if (this.st === 'load') dt = 0; this.T += dt; const w = this.w, s = this.sim, u = this.ui; GU.uGlA.value = 0
    if ((this.talkT -= dt) <= 0 && this.talkQ.length) { const id = this.talkQ.shift()!; this.said.delete(id); this.talk(id) }
    for (const q of this.walkers) { if (q.t > 900) continue; if (!q.on) { if ((q.t -= dt) <= 0) { q.on = true; q.go() } } else if (q.p.done || !q.p.path.length) { q.on = false; q.t = 999; q.end?.() } } for (const f of this.folk) if (f.p.g.visible) {
      const p = f.p
      if (!p.path.length && !p.rig.mesh.visible && dt) { p.t += dt; if (!p.rig.lod(p.g)) continue; p.t -= dt }
      p.update(dt)
    }
    if (this.st === 'title' || this.st === 'shop' || this.st === 'map' || this.st === 'day' || this.st === 'garage') { this.toot -= dt; s.whistle = this.toot > 0 ? .9 : 0; this.titleT += dt; const L = this.leave; if (L) { /* 已經按了出發：慢慢開出去，場景在行進中換好 */ L.t += dt; if (this.did('regUp')) { s.brake = 0; s.reg = s.v < (s.s > 178 ? 1 : 2.5) ? .6 : .1 } else { /* 還沒自己推過汽門：車留在月台上，等他推 */ s.brake = 1; s.reg = 0 } w.heavy = 3; w.shake = Math.max(w.shake, .3); this.greet(dt) } else { s.reg = 0; s.brake = 1 } s.P = 8.6; s.bed = .6; s.W = .7; s.step(dt); this.place(dt); this.waving(dt); this.showroom(dt); w.steam(dt, s, s.whistle); if (this.snowRun && !this.going && this.snowRun.next().done) this.snowRun = null; if (this.st === 'title' && this.at0.p !== A) this.snow.idle(dt, this.at0.p) }
    else if (this.st === 'drive' || this.st === 'load') this.drive(dt); else if (this.st==='result' && this.eve) {
      this.eve.midnight?.ripple(dt)
      if(this.resultT>=0)this.tally(dt)
    } else { s.reg = 0; s.brake = 1; s.step(dt); this.place(dt); w.steam(dt, s, 0); w.view(dt, s.path, s.s, s.facing, 1, s.v, false); if (this.st === 'result' && this.show) this.reveal(dt); else if (this.st === 'result' && this.vista && this.vista.t < 3.6) this.far(dt); else if (this.st === 'result' && this.resultT >= 0) this.tally(dt) }
    if (this.bolts && (this.bolt -= dt) < 0) { this.bolt = 7 + Math.random() * 9; w.env.flash = .7 + Math.random() * .6; this.au.burst(0.01, 1, .01, 0); this.rumbleDelay=.5+Math.random()*1.3 }
    if(this.rumbleDelay>0 && (this.rumbleDelay-=dt)<=0) this.au.thunder(.5+Math.random()*.6)
    this.night = damp(this.night, this.nightT, .4, dt); w.lights(this.night, this.fog?.lamp ?? this.rescueScene?.lamp); s.wet = damp(s.wet, this.slick ? .95 : this.wetT, 1.5, dt); if (this.flash > 0) { this.flash -= dt }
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
  private tally(dt: number) {
    if(this.vista)this.far(dt)
    const before=this.resultT
    this.resultT+=dt
    if(before<.45 && this.resultT>=.45) {
      this.ui.el.scr.querySelector('.st')?.classList.add('go')
      this.au.stamp();this.au.coin(5)
    }
  }
  private soundState?: Parameters<Sound['update']>[1]
  private chase?: Chase
  private rescueScene?: RescueScene
  private latch = false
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
  private planEve(dt:number,e:NightTrain) {
    const g=this.guide,s=this.sim,I=this.ui.inp,f=e.fork
    const gap=f?f.at-s.s-e.front:Infinity
    const turn=!!f && !e.thrown && gap<=47
    const cut=!!(this.finale || e.scene)
    g.phase=this.finale?3:e.phase
    g.icon=g.steps[e.phase]
    g.target=e.target(s.s)
    g.distance=Math.max(0,g.target-s.s-(f && !(e.lake && e.done===2 && e.thrown)?e.front:0))
    g.progress=clamp((s.s-this.m.s)/this.prof.len)
    g.fork=turn?f:undefined
    g.action=turn && !cut?'turn':''
    g.notch=1;g.speed=e.limit
    const key=e.done+':'+g.action+':'+g.target
    if(key!==g.key) {
      g.key=key;g.wrong=g.idle=g.wait=e.wait=e.wrong=0
    }
    g.cue=turn?'tap':'up'
    g.hand=cut?'':turn || !I.reg || g.replay?g.cue:''
    if(cut || this.auto) { g.helped=0; return }
    // 按錯也計時。初見只重播並亮出司爐，主動求助也只過這一步。
    e.wrong=I.brake>0?e.wrong+dt:0
    if(e.wrong>=6) {
      I.brake=0; this.ui.sync(); e.wrong=0; g.glance=1
    }
    if(g.awaitInput) { e.wait=0; return }
    e.wait=turn || !I.reg?e.wait+dt:0
    g.wait=turn?e.wait:0; g.idle=turn?0:e.wait
    if(e.wait>=5 || g.wrong>=2) g.hand=g.cue
    if(e.wait>=6) {
      g.helped=1
      if(e.wait>=10 && this.did(turn?'turn':'regUp'))this.assistStep()
    }
  }
  private driveEve(dt:number,e:NightTrain) {
    const s=this.sim,w=this.w,u=this.ui,I=u.inp,g=this.guide
    if(this.auto) {
      sandbox()
      if(g.action==='turn')e.throwLever(false)
      I.reg=1;I.brake=0
    }
    if(this.finale) {
      const was=this.finale
      this.finale+=dt
      s.whistle=this.finale<.8?1:0
      if(e.lake) {
        if(was<3 && Math.floor(was)!==Math.floor(this.finale))this.au.bell(660+110*Math.floor(this.finale),.24)
        if(e.midnight?.burst(was,this.finale)) {
          w.env.flash=.24
          this.au.burst(105,.82,.56,.45,'lowpass',.008,.75,52)
          this.au.burst(2900,.54,.13,.3,'bandpass',.018,.46,740)
          u.buzz(32)
        }
      }
      if(this.finale>=e.duration) { this.finish(); return }
    } else {
      const event=e.step(s,dt,I.reg,I.brake)
      this.clk+=dt
      if(g.own>0 && s.v>.2) { this.got('regUp'); g.own=0 }
      if(event==='finish') {
        this.finale=.001;u.navigation(false)
        I.reg=I.brake=0;u.sync()
        this.point(false,s.s);this.au.bell(1046,.24)
      } else if(event==='board' || event==='couple') {
        u.navigation(false);g.own=0;I.reg=I.brake=0;u.sync()
        this.au.clank(.92);this.au.bell(740,.17);u.buzz([30,42,80])
        w.shake=.78
        const q=w.at(s.path,s.s+(e.lake?-10:e.front-9),e.lake?1:0,.65)
        for(let i=0;i<14;i++) w.puffs.add(q.x,q.y,q.z,Math.sin(i)*2,Math.random(),Math.cos(i),
          {life:.6+Math.random()*.7,s0:.06,s1:.78,a:.46,drag:1.2,buoy:.55})
      } else if(event==='depart' || event==='pass') {
        this.au.bell(988,.16);this.point(false,s.s)
      } else if(!e.scene && s.s-(this.checkpoint?.pos??0)>95)this.point(false,s.s)
      const joint=Math.floor(s.s/9.6)
      if(joint!==this.joint) {this.joint=joint; this.au.clack(s.v,.68)}
    }
    if(e.lake) {
      const el=u.el.midnight
      const left=Math.max(0,Math.ceil(240-this.clk))
      const label=this.finale?this.finale<3?String(Math.ceil(3-this.finale)):'':String(Math.floor(left/60))+':'+String(left%60).padStart(2,'0')
      if(el.textContent!==label) {
        el.textContent=label;el.classList.toggle('count',!!this.finale)
      }
      for(let i=0;i<this.windows.length;i++) {
        const q=this.windows[i]
        q.g.visible=(i!==0 && i!==3 || e.aboard) && (!!this.finale || !!e.scene || i<6)
        q.p.wantWave=this.finale>.1*i || e.scene>0?1:0
        if(q.g.visible)q.p.update(dt)
      }
    }
    this.place(dt);e.update(s,dt,this.finale)
    if(!this.fast)w.steam(dt,s,s.whistle)
    w.view(dt,s.path,s.s,1,1,s.v,false)
  }
  eveAt(stage:string) {
    sandbox()
    const e=this.eve
    if(!e || stage==='start')return
    const s=this.sim, I=this.ui.inp
    const count=stage==='finish'||stage==='fireworks'?e.forks.length:stage==='family'||stage==='board'?2:stage==='second'?1:0
    for(let i=0;i<count;i++){e.throwLever(false);e.thrown=false;e.done++}
    const f=e.fork
    if(stage==='couple' || stage==='board')e.throwLever(false)
    const pos=f?e.thrown?f.end-1.1:f.at-e.front-22:e.finish
    for(let i=s.n-1;i>=0;i--)s.q[i]+=pos-s.s
    I.reg=f?1:0;I.brake=0;s.u.fill(f?e.thrown?1:4:0);this.ui.sync()
    if(stage==='fireworks') this.finale=5.3
    this.plan(0);this.driveEve(0,e)
  }
  fogAt(stage:string) {
    sandbox()
    const f=this.fog
    if(!f || stage==='start') return
    const s=this.sim, I=this.ui.inp
    f.signal=stage==='signal'?0:2
    f.pushed=stage==='climb' || stage==='summit'
    const pos=stage==='signal'?f.gate-26:stage==='approach'?fogRear-31:
      stage==='climb'?2670:stage==='summit'?f.crest:fogRear-s.cars[0].len/2
    const d=pos-s.s
    for(let i=0;i<s.n;i++) s.q[i]+=d
    f.touching=stage==='contact'
    I.reg=stage==='climb'?1:stage==='approach'?1/3:0
    s.u.fill(I.reg?4:0); I.brake=0; this.ui.sync()
    this.place(0); f.update(s,0,0); this.w.cut(); this.plan(0)
  }
  private driveFog(dt:number,f:FogRescue) {
    const s=this.sim,u=this.ui,I=u.inp,w=this.w,g=this.guide
    if(this.auto) {
      sandbox()
      if(g.action) { f.act(g.action==='push'); f.aided=true }
      I.reg=f.notch(this.front); I.brake=0
    }
    if(this.finale) {
      this.finale+=dt
      s.whistle=this.finale<1.25?1:0
      if(this.finale>8.4) { this.finish(); return }
    } else {
      const contact=f.touching
      const e=f.step(s,dt,I.reg,I.brake)
      s.whistle=I.whistle
      this.clk+=dt
      if(e==='summit') {
        this.finale=.001; g.action=g.hand=''; u.navigation(false)
        I.reg=I.brake=0; u.sync(); this.point(false,s.s)
        w.env.set('seadawn',false,1.15); this.nightT=0
        this.au.bell(1046,.24); this.au.play('dawn'); u.buzz([35,55,120])
        w.cut()
      } else if(e) {
        if(e==='bump') this.sc[0]=56
        g.own=0; I.reg=I.brake=0; u.sync()
        this.au.clank(e==='bump' ? .7 : .35); w.shake=e==='bump'?1:.32
        u.buzz(e==='bump'?60:18); this.point(false,s.s)
      } else {
        if(f.pushed && I.reg>.67 && f.notch(this.front)<1)
          this.sc[1]=Math.max(35,this.sc[1]-dt*1.1)
        if(g.own>0 && s.v>.2) this.got('regUp')
        if(g.own<0 && s.acc<-.1 && s.v>.2) this.got('brkUp')
        if(!contact && s.s-(this.checkpoint?.pos??0)>90) this.point(false,s.s)
      }
      const joint=Math.floor(s.s/9.6)
      if(joint!==this.joint) { this.joint=joint; this.au.clack(s.v,.8) }
    }
    this.place(dt); f.update(s,dt,this.finale)
    if(w.opp.g.visible) {
      for(let i=0;i<this.windows.length;i++) this.windows[i].p.wantWave=
        this.finale>.12*i || f.compression>0 || !f.pushed && i===1?1:0
      this.waving(dt)
    }
    if(!this.fast) w.steam(dt,s,s.whistle)
    w.view(dt,s.path,s.s,1,1,s.v,false)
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
    const g=this.guide
    let input=I
    if (!this.auto && !this.save.set.precise) {
      const gap=c.rear-this.front
      const goal=c.linked?Math.min(6.4,Math.sqrt(Math.max(0,c.left-5)*1.5)):c.speed+Math.min(2.5,.55+gap*.075)
      const power=(goal-s.v)*1.9+.18
      if (c.linked && c.left<45 || !c.linked && (gap<30 || s.v>goal || g.go)) {
        input={...I,reg:clamp(power),brake:c.linked && c.left<6?1:clamp(-power)}
      }
      // 遇到持續反推，保留追趕距離，等玩家鬆煞車或點司爐。
      if (!c.linked && !c.waiting && !I.reg && !g.go && !g.whistle && (s.v<.1 || gap>(c.night?110:74))) dt=0
      if (!c.linked && gap<6) s.u[0]=Math.min(s.v,c.speed+.7)
    }
    // 第一次推桿前，兩車一起等。即使玩家留在起點看示範也不會被判追丟。
    const waiting=!this.auto && !c.linked && !c.waiting && !I.reg && !s.v && s.s===this.m.s
    if(waiting)dt=0
    const event = c.step(dt,this.front,s.v,input,this.auto || g.whistle>0,this.auto || this.latch,s.path.at(s.path.g,c.rear),false)
    s.reg = input.reg; s.brake = s.bc[0] = input.brake; s.whistle = I.whistle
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
      if (event==='coupled' && g.manual) { this.got('couple'); this.joy() }
      if (event==='crossed' && g.manual) { this.got('cord'); this.joy() }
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
      u.sync(); this.joy()
      this.au.bell(1046,.24); this.au.coin(3); u.buzz([35,55,120])
      scene.burst(this.front,false); if (c.night) scene.splash()
      u.big(c.night ? '全員平安' : '接回來了')
      return
    }
    const joint = Math.floor(s.s / 9.6)
    if (joint !== this.joint) { this.joint = joint; this.au.clack(s.v,.8) }
    if(c.waiting || waiting)w.cut()
    w.steam(dt,s,s.whistle); w.view(dt,s.path,s.s,1,1,s.v,false,c.night?0:1-ss(6,22,s.s-this.m.s))
    if(g.own>0 && s.v>.2) this.got('regUp')
    if(g.own<0 && s.acc<-.1) this.got('brkUp')
  }
  private timberPoint() {
    const s=this.sim, t=this.step, c=this.timber!.load
    if (this.failWhy || this.dw || s.derail || s.rev!==s.facing || s.v*s.facing<-.05 ||
        c.risk>.82 || c.damage>70 || t.s-s.s<Math.max(85,s.v*s.v*1.55)) return
    this.point(false,s.s)
  }
  /** 量測定位，沿用當前載具與軌道。 */
  timberAt(stage:'run'|'bridge'|'bend') {
    if (!this.timber) return
    sandbox()
    const s=this.sim, pos=stage==='run'?1730:stage==='bridge'?1158:1298
    this.w.mode=2; this.timber.jump()
    const d=pos-s.s
    for(let i=0;i<s.n;i++) s.q[i]+=d*s.facing
    s.u.fill(stage==='run'?8.5:8.1); s.bc.fill(0)
    this.ui.inp.reg=this.ui.inp.brake=s.brake=0
    this.ui.sync(); this.place(0); this.timber.drive(s,0); this.w.cut()
  }
  private freight(dt:number) {
    const t=this.timber!, c=t.load, s=this.sim, v=Math.abs(s.v), I=this.ui.inp
    t.drive(s,dt)
    if (this.dw) { t.deliver(s,this.dw.t); return }
    if(this.auto && c.damage>=100) { this.fail('shifted'); return }
    if(s.s-(this.checkpoint?.pos ?? 0)>=80) this.timberPoint()
  }
  private move(dt: number, dt0 = dt) {
    const w = this.w, s = this.sim, u = this.ui, I = u.inp, st = this.step; if (this.failWhy) { this.failT += dt; if (this.failWhy === 'hit') this.rescueScene?.update(dt,this.front,this.failT); s.u = s.u.map(q => q * Math.exp(-dt * 2.4)); if (this.failWhy === 'derail') s.roll = s.roll.map((r, i) => damp(r, (Math.sign(r) || 1) * (.1 + .24 * clamp(Math.abs(r) * 8) + i * .02), 3, dt)); s.reg = 0; for (let i = 0; i < s.n; i++) s.q[i] += s.u[i] * dt; this.place(dt); w.view(dt, s.path, s.s, s.facing, 1, s.v, false); if (this.failT > 1.5) this.failCard(); return }
    if(!this.auto && !this.dw && st.k==='stop' && st.p===s.path && (s.s>=st.s+12 || this.guide.backing) && !this.fog && !this.chase) {
      // 過站先穩住，玩家點一次箭頭才沿原軌退回，保留車廂間距與本趟進度。
      s.u.fill(0);s.reg=0;s.brake=1
      if(!this.guide.backing && this.guide.action==='back')return
      if(this.guide.backing) {
        const d=Math.min(s.s-st.s,dt*5)
        for(let i=0;i<s.n;i++)s.q[i]-=d*s.facing
        s.dist-=d;s.drv-=d/.42
        if(s.s<=st.s+.01){this.guide.backing=false;this.still=0}
      }
      this.place(dt);w.cut();w.view(dt0,s.path,s.s,s.facing,1,0,false)
      return
    }
    if(this.timber?.loading) {
      if(this.auto) sandbox()
      w.view(dt0,s.path,s.s,s.facing,1,0,false)
      this.timber.loadingTick(dt0,this.auto)
      return
    }
    if (this.eve) { this.driveEve(dt,this.eve); return }
    if (this.fog) { this.driveFog(dt,this.fog); return }
    if (this.chase) { this.driveChase(dt, this.chase); return }
    if (this.routing) { w.cut(); w.view(dt0, s.path, s.s, s.facing, 1, 0, false); if(this.auto) this.signalTap(CODES[this.i][this.code],true); return }
    if (this.auto) { sandbox(); this.pilot(dt) } this.waving(dt); if (this.stall) { this.stall.update(dt, this.auto, false); for (const p of this.leavers) if (!p.path.length) p.g.visible = false } this.coalT -= dt; this.clk += this.dw ? 0 : dt
    if (this.cruise && !this.dw) { /* 逃命時由司爐控制車速，玩家專心瞄準 */ const g = s.path.at(s.path.g, s.s) * s.facing, e = Math.min(this.cruise, this.lim * .92) * (this.numb > 0 ? .52 : 1) - Math.abs(s.v); s.reg = clamp(e * .6 + Math.max(0, g) * 8); s.brake = clamp(-e * .45 + Math.max(0, -g) * 8.6 - (e > 0 ? e : 0)); s.whistle = I.whistle; s.sand = s.injector = false; I.reg = s.reg; I.brake = s.brake; u.sync() }
    else if (this.dw) { s.reg = 0; s.brake = 1; s.sand = false; s.whistle = s.P > 1 ? I.whistle : 0; s.injector = false; s.u.fill(0); const main = this.rear > 0; if (main) { s.bed = damp(s.bed, .8, .5, dt); s.W = damp(s.W, .82, .6, dt); s.sandLeft = damp(s.sandLeft, 1, .8, dt); s.P = damp(s.P, Math.max(s.P, 9), .4, dt) } this.dw.t += dt; if ((this.dw.t > 2.2 && this.dw.end()) || (this.dw.t > 10 && !this.dw.quiet)) { const f = this.dw.fin; this.dw = null; w.override = null; w.cut(); for (const q of this.walkers) if (q.t <= 900 && !(q.t > 5 && !q.on)) { q.t = 999; if (q.p.path.length) { q.p.path = [] } q.end?.() } f(); if (this.st !== 'drive') return } }
    else { s.reg=I.reg; s.brake=I.brake; s.sand=I.sand; s.whistle=I.whistle; s.hand=I.hand?1:0; s.injector=I.inj }
    const assisted=!this.auto && !this.dw && !this.cruise
    const limit=assisted?this.regulate():Infinity
    const px=s.drag
    if(this.pushing) s.drag=Math.max(px,.28)
    s.step(dt)
    if(assisted) this.guardSpeed(limit,dt)
    if(this.pushing) s.drag=px
    this.place(dt); for (const e of this.ev) if (!e.done && e.p === s.path || e.e.k === 'runaway') { if (!e.done) e.upd(dt) } if (this.failWhy) return
    if(this.timber) { this.freight(dt); if(this.failWhy) return }
    if (this.plow) { this.plough(dt, Math.abs(s.v)); if (this.failWhy) return }
    { const j = this.m.job; if (this.armT > 0) this.armT -= dt; if (j === 'mail' || j === 'log') for (const c of w.train.cars) { if (c instanceof MailCar) { c.out = damp(c.out, this.armT > 0 ? 1 : 0, this.armT > 0 ? 16 : 5, dt); c.arm.rotation.y = 1.5 * (1 - c.out) } if (c instanceof LogCar) { const i = w.train.cars.indexOf(c); c.lean = damp(c.lean, clamp((s.roll[i] ?? 0) * 2.2, -.2, .2), 4, dt); c.logs.rotation.z = c.lean * .5; c.logs.position.x = -c.lean * .35 } } if (j === 'log') { this.tumble(dt); if (s.over > .93 && !this.dw) this.spill((s.over - .9) * 46 * dt) } }
    // 每次從停止起步，前十秒特別有力，之後慢慢回到平常
    { const k0 = this.rookie ? 1.3 : .4; this.roll = Math.abs(s.v) < .3 ? 0 : this.roll + dt; s.kick = lerp(this.m.job === 'log' ? 1.8 : 3.4 /* 原木怕晃，起步輕一點 */, k0, ss(9, 15, this.roll)) }
    this.greet(dt); this.side.update(dt, s.whistle, s.s, s.path === A, this.cheer)
    // 進站前的人群
    if (!this.timber && st.k === 'stop' && !this.spawned.has(st.st.id) && st.p === s.path && st.s - s.s < 280) { this.spawned.add(st.st.id); this.crowd(st.st, st.load === 'on' ? 'wait' : 'off') } for (let i = this.folk.length - 1; i >= 0; i--) { const f = this.folk[i]; if (f.path === s.path && s.s - f.s > 190) { w.sc.remove(f.p.g); f.p.rig.mesh.skeleton.dispose(); this.folk.splice(i, 1) } } if (st.k === 'stop' && st.load === 'meet') this.meet(dt, st)
    // 步驟
    const v=Math.abs(s.v),dir=s.v*s.facing
    this.still=v<.06?this.still+dt:0
    if(!this.dw) {
      if(st.k==='stop' && st.p===s.path) {
        const d=st.s-s.s
        if(this.still>.35 && (Math.abs(d)<12 || !this.auto && !this.save.set.precise && d<0 && d> -40)) {
          if(!this.auto && !this.save.set.precise) {
            for(let i=0;i<s.n;i++) s.q[i]+=d*s.facing
            this.place(0)
          }
          this.arrive(st,d)
        } else if(d< -170) { this.fail('missed'); return }
      } else if(st.k==='switch' && st.p===s.path) {
        if(this.rear>st.p.len-STUB+3 && this.still>.3) {
          this.sw=1
          if(!this.auto) { this.reverser(); I.reg=.67; I.brake=0; u.sync() }
        }
      } else if (st.k==='pass' && s.path===st.p && s.s>st.s) this.advance()
      else if (st.k==='spur' && s.path===SPUR && s.s>SAND_FROM && this.still>.7) {
        this.i++; s.drag=0; this.hold(()=>this.dw!.t>4.5,()=>this.finish())
      }
    }
    // 失敗與警告
    if (s.derail) { this.fail('derail'); return } const end = s.path.len - 1.4; if (this.front > end && s.path !== SPUR) { if (v > 2.4) { this.fail('buffer'); return } if (dir > 0) { s.u.fill(0); s.q = s.q.map(q => q - (this.front - end) * s.facing) } } else if (st.k === 'switch' && this.front > end - 26 && v > 1.5) this.talk('buffer', 6)
    if (dir < -.25 && s.rev === s.facing) { this.backS += v * dt; if (this.backS > 1.5) this.talk('back', 9); if (this.backS > 70) this.fail('back') } else if (dir >= 0) this.backS = 0; if (s.rev !== s.facing && v > .3 && this.sw !== 1 && ((st.s-s.s>190) || (s.facing > 0 && s.tail < 4))) { this.fail('back'); return } if (s.slip > .35) this.talk('slip', 14); if (s.over > 1.02) this.talk('fast', 9)
    if (this.failWhy) return
    if (this.m.id === 's6' && !this.dw && s.s - (this.checkpoint?.pos ?? this.m.s) >= 75) this.point(false,s.s)
    // 評分
    if (v > .3) { if (Math.abs(s.acc) > 1.3 && !((this.launch > 0 || (this.roll < 15 && s.acc * s.rev > 0)) && s.brake < .1)) this.sc[0] -= 8 * dt; /* 起步有力是遊戲給的，不扣平穩 */ if (s.slip > .3) this.sc[0] -= 3 * dt; if (s.over > .97 && this.m.job !== 'log') this.sc[1] -= (s.over - .9) * (s.bend && s.s > s.bend.a - 20 && s.s < s.bend.b + 40 ? 4 : 38) * dt } if (this.save.km >= 0) { /* 里程於結算時累加 */ }
    // 鋼軌接縫
    const jn = Math.floor((s.s + 2) / 9.6); if (jn !== this.joint) { this.joint = jn; this.au.clack(v, w.mode === 2 ? .5 : 1); if (w.mode === 0) w.shake = Math.max(w.shake, clamp(v / 14) * .5) } if (s.over > 1) w.shake = Math.max(w.shake, (s.over - .95) * 2)
    if(!s.v && s.path===SPUR)w.cut()
    w.steam(dt,s,s.whistle); w.view(dt0,s.path,s.s,s.facing,1,s.v,false)
    this.launch=Math.max(0,this.launch-dt)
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
    const w = this.w, off = loopOff(st.st), late = this.clk > st.par; if (!this.oppOn) { if (st.s - this.sim.s > 260 && !this.dw) return; this.oppOn = true; w.opp.setup(this.others(this.sim.tune.diesel ? ['steam', 'tender', 'wood'] : ['diesel', 'wood', 'view'])); for (const c of w.opp.cars) c.dirt = .3; w.opp.g.visible = true; this.oppS = late ? st.s + 6 : st.s + 12; this.oppV = 0 }
    const go = !!this.dw && this.dw.t > (late ? 1.5 : .2), tv = go ? (this.oppS < st.s - 60 ? 9 : 7.2) : 0; this.oppV = damp(this.oppV, tv, go ? .7 : 2, dt); this.oppS -= this.oppV * dt; w.opp.dist -= this.oppV * dt * -1; w.opp.drv = w.opp.dist / .42; w.opp.place(A, this.opposed(this.oppS), -1, this.flatRoll, clamp(this.oppV / 12), this.T, off); if (go && this.oppV > 1 && Math.random() < .3) { const q = w.opp.cars[0], h = V(0, 2.6, -1.6).applyMatrix4(q.m); w.puffs.add(h.x, h.y, h.z, 0, 3, 0, { life: 1.4, s0: .2, s1: 1.5, a: .22, col: [.2, .2, .2] }) } if (go && this.dw!.t > 1.2 && !this.said.has('horn')) { this.said.set('horn', this.T); for (const [f, a] of [[311, 0], [370, 0], [311, .55], [370, .55]]) this.au.tone(f, .42, .09, 'sawtooth', 0, .5, a, .03) } if (this.oppV > .5 && Math.random() < .12) this.au.clack(this.oppV, clamp(1 - Math.abs(this.oppS - this.sim.s) / 60) * .8)
  }
  /** 這個動作玩家自己做過了嗎（過了關不算，司爐代做的也不算） */
  private did(k: string) { return this.seen.includes(lessonKeys[k] ??= 'x:' + k) }
  /** 玩家自己做到了：記住，打個勾，才教下一樣 */
  private got(k:string) {
    if(this.auto || this.did(k)) return
    this.seen.push('x:'+k); store(this.save)
    this.joy()
    this.guide.freeze=.18
  }
  dials() { this.ui.fit(!!this.save.set.leftHand) }
  /* ───── 自動駕駛（測試用） ───── */
  bad = ''
  private pilot(dt: number) {
    const s = this.sim, w0 = this.w.train.cars, I = this.ui.inp, st = this.step, v = Math.abs(s.v), dir = 1; I.whistle = 0; I.hand = false; I.sand = false; if (this.saw?.on) { this.sawMove(Math.sin(this.T * 7) > 0 ? VW * .03 : -VW * .03); return } if (this.dw) return; if (st.k === 'switch' && this.sw === 1) { I.reg = 0; I.brake = 1; if (v < .05) this.reverser(); this.ui.sync(); return } const tgt = this.m.steps.slice(this.i).find(q => q.k !== 'pass')!; let D = tgt.k === 'spur' ? 1e4 : tgt.p === s.path ? tgt.s - s.s : 1e4, lim = 14
    if (this.timber) {
      const c=this.timber.load
      const target=Math.min(c.long ? 11.8 : 9.6,(c.limit || 10)*.95,Math.sqrt((c.long ? .49 : .75)*Math.max(0,D-1)))
      const effort=(target-v)*.72+s.path.at(s.path.g,s.s)*9.81+.055+v*v*.0011
      I.reg=D<2?0:clamp(effort,0,.85)
      I.brake=D<2?1:clamp(-effort*1.16)
      I.sand=c.risk>.4 || D<95
      this.ui.sync()
      return
    }
    for (const e of this.ev) { if (e.done || e.p !== s.path || (this.bad === 'blind' && e.e.k !== 'cross')) continue; const d = e.s - this.front; if (e.e.k === 'cross' && d < 150 && d > 60) I.whistle = 1; if ((e.e.k === 'animal' || e.e.k === 'cow') && e.haz && d < 170 && d > 0) { I.whistle = 1 } if (e.e.k === 'signal' && e.haz) { if (d < 45 && v < .1) I.whistle = 1; lim = Math.min(lim, Math.sqrt(2 * .35 * Math.max(0, d - 14))) } if (e.e.k === 'tree' && e.haz) lim = Math.min(lim, Math.sqrt(2 * .35 * Math.max(0, d - 9))); if (e.e.k === 'bag' && this.bad !== 'whistle') { const i = w0.findIndex(c => c instanceof MailCar), q = e.s - (s.q[i] * s.facing + 1.5); if (q > 0 && q < v * .5 && this.armT <= 0) this.ui.onAct() } if (e.e.k === 'rock' && d < 170 && d > -30 && e.haz) lim = Math.min(lim, d > 25 && this.still < .1 && !this.said.has('rock_push') ? Math.sqrt(2 * .35 * Math.max(0, d - 22)) : 2.4) }
    if (this.bad === 'whistle') I.whistle = 0; if (this.bad === 'fast') lim = 20; else for (let a = 0; a < 120; a += 6) { const S = s.s + a; if (S < s.path.len) lim = Math.min(lim, Math.sqrt((s.lim(s.path, S) * .93) ** 2 + 2 * .3 * a)) } if (s.airFail) { I.reg = 0; if (this.bad !== 'none') { this.pump = s.handHeat > .5 ? false : s.handHeat < .15 ? true : this.pump; I.hand = this.pump && v > 9.3; I.sand = I.hand && v > 11.5 } if (s.s > 2080 && s.s < 2200 && this.bad !== 'whistle') I.whistle = 1; this.ui.sync(); return }
    if (this.plow) { for (let a = 0; a < 60; a += 5) { const p = this.snow.pace(s.path, this.front + a); if (p < 90) lim = Math.min(lim, Math.sqrt(p * p + 2 * .25 * a)) } for (const e of this.ev) if (e.e.k === 'ice' && e.haz && !e.done && e.s - this.front < 60 && e.s > this.front) I.whistle = .8 }
    lim = Math.min(lim, Math.sqrt(2 * .4 * Math.max(D - .5, 0))); if (this.m.id === 'm4') lim = Math.min(lim, 9); if (this.m.job === 'log' && this.bad !== 'fast') lim = Math.min(lim, 8.5) * .9; const g = s.path.at(s.path.g, s.s) * dir, e = lim - v; I.reg = e > 0 ? Math.min(.95, .25 + e * .35 + Math.max(0, g) * 8) : 0; I.brake = e < -.25 ? Math.min(1, -e * .45 + Math.max(0, -g) * 5) : 0; if (D < 6 && v < .4 && D > .4) { I.reg = .35 + g * 8; I.brake = 0 } if (D < .4 || lim < .06) { I.reg = 0; I.brake = 1 } if (s.slip > .1 || this.slick) I.sand = true; if (I.reg > 0) I.reg = Math.min(I.reg, .93 * s.mu() * 134000 / (43000 * Math.min(1, 7.4 / Math.max(.1, v)) * Math.min(1.06, s.P / 9.5))); if (s.bed < .6 && this.bad !== 'nofire') this.coal(); I.inj = s.W < .35 || (I.inj && s.W < .6); this.ui.sync(); void dt
  }
  private pump = true
  info() { const s = this.sim; return { st: this.st, m: this.m.id, i: this.i, s: +s.s.toFixed(1), v: +(s.v * KM).toFixed(1), P: +s.P.toFixed(1), W: +s.W.toFixed(2), bed: +s.bed.toFixed(2), clk: +this.clk.toFixed(0), dw: !!this.dw, sc: this.sc.map(q => +q.toFixed(0)), earn: this.earn, cash: this.save.cash, over: +s.over.toFixed(2), ...(this.timber ? {logs:this.timber.load.offsets.length, lean:this.timber.load.lean, damage:this.timber.load.damage} : {}), ...(this.eve?{turns:this.eve.done,thrown:this.eve.thrown,scene:this.eve.scene,finale:this.finale}:{}), ...this.w.stats, tier: this.w.step } }
}
void DN
const stopOf = (id: string, p: Path) => STOPS.find(q => q.id === id && PATHS[q.path] === p)!
/** 慶典：軌道上方一串一串的燈籠 */
function lanterns(w: World, p: Path, a: number, b: number) { const k = new Kit(), n = Math.round((b - a) / 11), P = (s: number, x: number, y: number) => w.at(p, s, x, y).clone(); for (let i = 0; i <= n; i++) { const s = lerp(a, b, i / n), l = P(s, -5.2, 5.4), r = P(s, 5.2, 5.4); k.tint(.2); for (const q of [l, r]) k.cylY('iron', q.x, q.y - 2.7, q.z, .05, 5.6, 6); const M = Array.from({ length: 9 }, (_, j) => { const t = j / 8; return l.clone().lerp(r, t).setY(lerp(l.y, r.y, t) - Math.sin(t * Math.PI) * .7) }); k.tint(.1); k.pipe('iron', M.map(q => [q.x, q.y, q.z] as [number, number, number]), .012, 4); for (let j = 1; j < 8; j++) { const q = M[j]; j % 2 ? k.tint(1.25, .16, .08) : k.tint(1.2, .62, .1); k.at(q.x, q.y - .34, q.z, () => k.add('lampion', new THREE.SphereGeometry(.27, 10, 8).scale(1, .85, 1))) } } return k.build(w.tr.M, false) }
