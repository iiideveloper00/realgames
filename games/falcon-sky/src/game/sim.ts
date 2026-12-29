import { Cruise } from './cruise'
import * as THREE from 'three'
import { clamp, damp, lerp, smooth, wrapPi, hyp } from '../core/math'
import { heightAt, surfaceAt, topAt } from '../world/terrain'
import { inCity, wallAt } from '../world/towers'
import { canopy, roofAt } from '../world/trees'
import { homeThermal, thermals } from '../world/wind'
import { Crows, Eagle, Flock, Kind, Pigeon, QUARRY, nestPos, tumble } from './ai'
import { Falcon, Input, type FlightEvents } from './flight'
import { DAILY, FREE, FREEM, FREES, G, Goal, MISSIONS, Marker, Mission, Step } from './missions'
import type { Plan } from './daily'
import { Feather, Life, Move, Save, TRAITS, collect, dayOf, grow, knows, life } from './save'
import { SeaRun } from './sea'
import { AirCatch } from './airCatch'
import { Meadow } from './meadow'
import { Trail } from './trail'
import { Kids, Mate, Murmur, Runner, bare } from './wild'
import { RINGS, Ring } from './ring'
import type { Thermal } from '../world/skysea'

const V3 = THREE.Vector3
/** 手指可以示範的手勢：sink 往下推、release 把按著收翅的手放開 */
export type Hint = 'steer' | 'circle' | 'ring' | 'tuck' | 'pull' | 'brake' | 'sink' | 'release' | 'releaseBrake'
/** 這些步驟的目標在低處：飛太高要往下推，不是收翅 */
const STALL_TARGET = new Set(['pass', 'eagle', 'climb', 'ring']), CLIMB = new Set(['find', 'climb', 'seek'])
const WALL_TIMES = [.4, .8, 1.2], TERRAIN_TIMES = [0, .5, 1, 1.7, 2.6]
const LOW = new Set(['herd', 'pass', 'pick', 'home'])
export type Phase = 'title' | 'fly' | 'nest' | 'result' | 'fail' | 'outro'
export const RADIUS = [1500, 2300, 3100, 3700]
const freshStat = () => ({ assists: 0, precise: 0, released: 0, flap: 0, bumps: 0, miss: 0, hits: 0, low: 0, skim: 0, hurt: 0, splits: 0, style: 0 })
export interface Result { bits: number; fresh: number; score: number; best: number; record: boolean; pts: number; from: Life; to: Life; news: string[]; feathers: Feather[] }

const quarryKinds: Kind[] = ['pigeon', 'duck', 'snipe', 'starling']
export class Sim {
  sea: SeaRun | null = null
  airCatch: AirCatch | null = null
  falcon = new Falcon(); flock = new Flock(); eagle = new Eagle(); crows = new Crows(); runner = new Runner(); murmur = new Murmur(); mate = new Mate(); kids = new Kids(); extra: Pigeon[] = [bare(200), bare(201), bare(202)]
  input: Input = { x: 0, y: 0, tuck: false, brake: false }; trail = new Trail(); ring = new Ring(); meadow = new Meadow(); /** 第一章要爬到的高度 */ topY = 290; baseY = 150
  nest = nestPos(); phase: Phase = 'title'; t = 0; real = 0; phaseT = 0; scale = 1; slow = 0; freeze = 0
  mission: Mission = MISSIONS[0]; mi = 0; plan: Plan | null = null; step = 0; stepT = 0; acc = 0; landed = false; delivered = 0; food = .5; danger = 0; stolen = 0; flights = 0
  lock: Pigeon | null = null; cand: Pigeon | null = null; candT = 0; held: Pigeon | null = null; fallen: Pigeon | null = null
  lead = new V3(); ttc = 99; lockDist = 0; eagleLock = false; topSpeed = 0; missT = 0; out = 0; failWhy = ''; failTip = ''; tries = 0; leaves = 0; near2 = 99
  st = freshStat(); chain = 0; res: Result | null = null
  private near = 1e9; private missC = 0; private wasBrake = false; private dive = { on: false, y0: 0, min: 99, top: 0 }; private skimT = 0; private chainT = 0; private brushT = 0; private threadT = 0; private fast = false; private soft = 0
  events: [string, any][] = []
  cruise: Cruise | null
  constructor(public save: Save, private guided = false) {
    this.cruise = guided ? new Cruise(this) : null
    this.applyUpgrades()
  }
  emit = (e: string, d?: any) => { this.events.push([e, d]) }
  get lowStage() { const d = this.dive; return this.st.low ? 4 : !d.on ? 0 : d.top <= 40 ? 1 : d.min >= 15 ? 2 : 3 }
  get kmh() { return this.falcon.speed * 3.6 }
  get inThermal() { return this.falcon.thermal }
  get above() { const p = this.falcon.pos; return p.y - surfaceAt(p.x, p.z) }
  get life() { return life(this.save.pts) }
  /** 本次任務的遊戲時間（秒） */
  t0 = 0
  get cur(): Step { return this.mission.steps[Math.min(this.step, this.mission.steps.length - 1)] }
  // 一次物理更新前，指路、教學、風和輔助都在問同一個目標。移動後再取新位置。
  private cachedMark: Marker | null | undefined
  private caching = false
  private badge: Marker = { p: new V3(), kind: 'nest' }
  mark(p: THREE.Vector3, kind: Marker['kind']) { const m = this.badge; m.p = p; m.kind = kind; return m }
  get marker(): Marker | null {
    if (this.phase !== 'fly') return null
    if (this.cruise) return this.cruise.target
    if (this.caching && this.cachedMark !== undefined) return this.cachedMark
    return this.cachedMark = this.cur.marker?.(this) ?? null
  }
  get radius() {
    const m = this.phase === 'title' ? MISSIONS[this.save.mission] : this.mission
    const reach = this.phase === 'title' && !!m?.place !== this.south ? 0 : m?.reach ?? 0
    return Math.max(reach, RADIUS[Math.min(this.save.stage, 3)])
  }
  get free() { return this.mi === FREE }
  get daily() { return this.mi === DAILY }
  get chasing() { return this.phase === 'fly' && !!this.cur.chase && this.runner.run && !this.held }
  /** 自由翱翔在哪一邊 */ south = false
  missionOf(i: number): Mission { return i === DAILY && this.plan ? this.plan.mission : MISSIONS[i] ?? (this.south ? FREES : FREEM) }
  applyUpgrades() { const s = this.save.stage, f = this.falcon; f.staminaMax = s >= 6 ? 1.4 : s >= 3 ? 1.3 : s >= 1 ? 1.12 : 1; f.tuckPower = s >= 7 ? 1.18 : s >= 2 ? 1.12 : 1; f.mod = { ...(this.save.done || this.mi >= FREE ? TRAITS[this.save.trait] ?? TRAITS[1] : { mod: { drag: 1, dive: 1, turn: 1, tire: 1 } }).mod }; this.tire = f.mod.tire }
  private tire = 1
  private tm = new V3(); private mk = new V3()
  // ---------- 遷徙 ----------
  /** 現在朝哪一道熱氣流去、甩出盤旋後還能乘風滑多久、光柱裡跟上來的比例、離開城市要去的東邊，太陽從那裡出來 */ at = 0; sail = 0; gather = 0; away = new V3(965, 400, 2400); /** 大樓迎風面的那道風 */ gust: Thermal = { x: 163, z: 2105, r: 30, w: 5.2, top: 205 }; /** 鳥群離孩子多遠 */ herdD = 999; private hm = new V3()
  /** 盤旋這個動作能不能用：南方的每一趟都可以 */ get canRing() { return this.cruise ? this.cruise.action === 'up' : !!this.mission.place && this.mission.wander !== undefined && (this.free || RINGS.has(this.cur.id)) }
  /** 鷂鷹守著的那一塊 */ hold = new V3(); /** 換到這一章所在的世界（畫面或測試各自接上） */ static swap: (place: number) => void = () => { }
  /** 盤旋和甩出去時，鏡頭和方向要對著的地方 */
  get ahead(): THREE.Vector3 | null { const id = this.cur.id; if (id === 'break' || id === 'gather' || id === 'lead') return this.away; if (this.mission.gust) return null; const L = this.mission.steps; for (let i = this.step; i < L.length; i++) if (L[i].id === 'sail') { const n = this.stationOf(i) + 1; return n < 3 ? this.hm.set(thermals[n].x, 300, thermals[n].z) : this.nest } return this.nest }
  private stationOf(i: number) { const L = this.mission.steps; let at = 2; for (let j = i + 1; j < L.length; j++) if (L[j].id === 'sail') at--; return at }
  columnMark(n: number, kind: Marker['kind'] = 'thermal'): Marker { const q = n < 0 ? this.gust : thermals[n], y = clamp(this.falcon.pos.y, surfaceAt(q.x, q.z) + 60, q.top - 80), l = (y - 120) * .1; return this.mark(this.mk.set(q.x + l, y, q.z + l * .16), kind) }
  /** 空中交接：要飛到的是伴侶下方那一點，不是伴侶身上 */
  passMark(): Marker { return this.mark(this.mk.copy(this.mate.p).setY(this.mate.p.y - 9), 'prey') }
  get liftHeight() { return 100 - 40 * this.help }
  get kidNear() {
    if (!this.kids.left) return 1
    const k = this.kids.learner(this.falcon.pos)
    if (!k) return 0
    const d = k.p.distanceTo(this.falcon.pos), limit = 70 + 60 * this.help
    return d < limit ? 1 : .95 * limit / d
  }
  get waitingKid() { return this.above > this.liftHeight && this.kidNear < 1 }
  /** 要爬高時：前方天上那一點，高度就是該到的高度；飛過了就往前挪 */
  riseMark(need: number): Marker { const f = this.falcon, m = this.rk, d = hyp(m.x - f.pos.x, m.z - f.pos.z); if (d < 70 || d > 260) { const h = Math.atan2(f.vel.x, f.vel.z); m.set(f.pos.x + Math.sin(h) * 180, 0, f.pos.z + Math.cos(h) * 180) } m.y = surfaceAt(m.x, m.z) + need + 6; return this.mark(m, 'up') }
  private rk = new V3(1e6, 0, 0)
  nextMark(): Marker { return this.at < 3 ? this.columnMark(this.at) : this.clearMark(this.nest, 'perch') }
  /** 還沒吃到的那幾隻先到前面等 */
  wait(n: number, x: number, z: number) { this.kids.post = this.away2.set(x, 24, z); this.murmur.goal = null; this.kids.birds.forEach((k, i) => { if (k.st !== 'off') { k.st = i === n ? 'wait' : k.st === 'wait' ? 'follow' : k.st; k.t = 0 } }); this.herdD = this.baseY = hyp(this.murmur.c.x - x, this.murmur.c.z - z) }
  private away2 = new V3(); private bh = new V3()
  /** 該從哪裡趕：站錯邊就先繞到鳥群後面；已經在後面就回傳 null（直接往孩子那邊壓） */
  behind(): THREE.Vector3 | null {
    const M = this.murmur.c, P = this.kids.post, f = this.falcon.pos; if (!P) return M; let ux = M.x - P.x, uz = M.z - P.z; const l = hyp(ux, uz) || 1; ux /= l; uz /= l; const dx = f.x - M.x, dz = f.z - M.z, s = dx * ux + dz * uz, w = dx * -uz + dz * ux, o = Math.sign(w) || 1
    if (s > 15 && Math.abs(w) < s * 1.6 + 25) return hyp(dx, dz) > 150 ? M : null
    return s < -20 ? this.bh.set(M.x - uz * o * 155, 34, M.z + ux * o * 155) : this.bh.set(M.x + ux * 95 - uz * o * 45, 34, M.z + uz * 95 + ux * o * 45)
  }
  /** 正貼著水面、從鳥群後面往牠們飛 */
  get driving() { if (this.cur.id !== 'herd' || this.behind()) return false; const f = this.falcon, c = this.murmur.c, x = c.x - f.pos.x, z = c.z - f.pos.z; return hyp(x, z) < 125 && f.pos.y - c.y < 70 && x * f.vel.x + z * f.vel.z > 0 }
  /** 鳥群湧到孩子面前：牠衝進去抓到一隻 */
  serve(n: number) { const k = this.kids.birds[n], q = this.spare('snipe'); q.p.copy(k.p); k.has = q; k.st = 'eat'; k.t = 0; this.kids.post = null; this.murmur.goal = null; this.count('flush'); this.style('趕進包圍', 120); this.emit('kidCatch', k); return true }
  thermalMark() { const q = thermals[0]; return this.tm.set(q.x + 12, Math.max(this.falcon.pos.y + 14, heightAt(q.x, q.z) + 90), q.z) }
  /** 把教學用的上升氣流搬到前方一百五十公尺左右：四周沒有比自己高的崖壁，越靠近現在的航向越好 */
  nearThermal() {
    const f = this.falcon, q = thermals[0]; if (!q) return; const a0 = Math.atan2(f.vel.x, f.vel.z), px = f.pos.x + clamp(f.vel.x * 1.5, -70, 70), pz = f.pos.z + clamp(f.vel.z * 1.5, -70, 70); let bs = 1e9, bx = q.x, bz = q.z
    for (let a = 0; a < 21; a++) for (const r of [120, 150, 180, 215, 260]) {
      const w = (a & 1 ? -1 : 1) * Math.ceil(a / 2) * .3, x = px + Math.sin(a0 + w) * r, z = pz + Math.cos(a0 + w) * r; let hi = -99, land = -99; for (let k = 0; k < 8; k++) { const c = k * .785; hi = Math.max(hi, surfaceAt(x + Math.sin(c) * 48, z + Math.cos(c) * 48)); land = Math.max(land, surfaceAt(x + Math.sin(c) * 150, z + Math.cos(c) * 150)) }
      const v = Math.abs(w) * 62 + Math.abs(r - 150) * .5 + Math.max(0, hi - f.pos.y + 25) * 3 + (land < 30 ? 160 : 0) + (hyp(x - this.nest.x, z - this.nest.z) > this.radius - 200 ? 400 : 0); if (v < bs) { bs = v; bx = x; bz = z }
    }
    q.x = bx; q.z = bz
  }
  /** 還不夠高時標記在獵物上方，夠高了才落到獵物身上 */
  over(c: THREE.Vector3, up: number, kind: Marker['kind']): Marker { const f = this.falcon.pos, k = 1 - smooth(up, up + 25, f.y - c.y), x = f.x - c.x, z = f.z - c.z, d = hyp(x, z) || 1, o = k * 115 / d; return this.mark(this.mk.set(c.x + x * o, c.y + (up + 22) * k, c.z + z * o), kind) }
  /** 中間有山擋住時，把標記抬高到飛得過去的方向 */
  clearMark(p: THREE.Vector3, kind: Marker['kind']): Marker { const f = this.falcon.pos, d = hyp(p.x - f.x, p.z - f.z); let y = p.y, hi = 0; if (d > 130) for (let k = 1; k < 9; k++) { const t = k / 10, s = surfaceAt(f.x + (p.x - f.x) * t, f.z + (p.z - f.z) * t) + 20; hi = Math.max(hi, s); y = Math.max(y, f.y + (s - f.y) / t) } return this.mark(this.mk.set(p.x, Math.max(p.y, Math.min(y, hi + 14 + 40 * smooth(200, 900, d))), p.z), kind) }
  overMark() { return this.over(this.flock.c, this.flock.k.id === 'duck' ? 105 : 62, 'flock') }
  flockMark(): Marker { return this.mark(this.flock.c, 'flock') }
  /** 落單或被趕出來的那隻 */
  lone(): Marker | null { const f = this.falcon.pos; let b: Pigeon | null = null, bd = 1e9; for (const q of this.flock.birds) if (!q.hide && (q.st === 'driven' || q.st === 'flee')) { const d = q.p.distanceTo(f); if (d < bd) { bd = d; b = q } } return b ? this.mark(b.p, 'prey') : null }
  goto(id: string) { if (id === 'seek' && this.cur.id === 'dive') this.flub++; let i = Math.min(this.step, this.mission.steps.length - 1); while (i > 0 && this.mission.steps[i].id !== id) i--; if (this.mission.steps[i].id === id && i !== this.step) { this.step = i; this.enter() } }
  private bankStart = -1
  private bankTries = 0
  private bankAttempt = false
  bankReplay = 0
  gateTime = 7
  windMark(side: number) {
    const f = this.falcon, a = Math.atan2(f.vel.x, f.vel.z) - side * (.45 - .55 * this.acc)
    const d = 18 + 12 * this.gateTime
    return this.mark(this.mk.set(f.pos.x + Math.sin(a) * d, f.pos.y + 3, f.pos.z + Math.cos(a) * d), 'quill')
  }
  bankTurn(side: number, dt: number) {
    if (!this.quiet) {
      if (this.bankStart < 0) this.bankStart = this.stepT
      this.bankAttempt = true
    }
    this.bankReplay = Math.max(0, this.bankReplay - dt)
    if ((this.gateTime -= dt) <= 0) {
      this.acc = 0; this.gateTime = 7; this.st.miss++; this.emit('gustMiss')
      if (this.bankAttempt) this.bankTries++
      this.bankAttempt = false
    }
    const i = this.input, f = this.falcon
    this.good = this.stepT > .6 && !f.perched && !i.tuck && !i.brake && i.x * side > .35 && f.bank * side > .18
    this.acc = this.good ? this.acc + dt : 0
    if (this.acc >= .55) {
      if (!this.knows('bank')) this.did('bank')
      this.emit('mote', { p: f.pos.clone(), n: this.step + 1 })
      return true
    }
    // 只算有試過的倒數。短推放開也能獲救，靜置、正確壓翼中則等玩家。
    const trying = !this.quiet && i.x * side > .35 && !i.tuck && !i.brake
    if (this.bankTries >= 2 && this.stepT - this.bankStart >= 35 && this.quiet < 1 && !trying) {
      if (!this.knows('bank')) this.save.cnt.m_bank = 0
      this.emit('assist', { k: 'bank', to: this.step })
      return true
    }
    return false
  }
  private liftBrake = 0
  private counted: Pigeon | null = null
  private enter() {
    this.gateTime = 7; this.bankStart = -1; this.bankTries = this.bankReplay = 0; this.bankAttempt = false; this.liftBrake = this.stepT = this.acc = 0; this.lesson = []; this.triedK = ''; this.good = false; this.attack = null; this.landed = false; this.cur.enter?.(this)
    this.recordStep()
  }
  recordStep() {
    const fed = this.held !== null && this.held === this.counted
    // 同一幀可能連過兩步，事件送出時就固定檢查點和統計。
    const cp = this.cur.cp || this.guided
    const at = cp && (this.step || this.cur.bank || this.sea || this.airCatch || this.free || this.daily) ? { i: this.mi, s: this.step, n: this.mission.steps.length, t: this.t0, v: this.topSpeed, delivery: 1, fed, st: { ...this.st, ...(this.guided ? { guided:1, carrying:this.held ? 1 + quarryKinds.indexOf(this.held.k) : 0, quarry:quarryKinds.indexOf(this.flock.k.id), flights:this.flights } : {}) } } : undefined
    this.emit('step', { text: this.cur.text, i: this.mi, s: this.step, cp, at })
  }
  private flightSlot(i: number) { return i === DAILY ? 'daily' : this.south ? 'south' : 'north' }
  private flightKey(i: number) {
    return i === FREE ? 'free' + Number(this.south) : this.plan?.key + '/' + this.plan?.a + '/' + this.plan?.mission.name
  }
  continueFlight(i: number) {
    const branch = this.save.flights?.[this.flightSlot(i)]
    if (i !== FREE && i !== DAILY) return this.save.at?.i === i ? this.save.at : undefined
    const at = branch?.at
    if (branch?.key === this.flightKey(i) && at?.i === i && at.n === this.missionOf(i).steps.length &&
        Number.isInteger(at.s) && at.s >= 0 && at.s < at.n && Number.isFinite(at.t)) return at
  }
  checkpoint(event: { i: number; cp?: boolean; at?: Save['at'] }) {
    if (!event.cp) return false
    if (this.guided && event.i === this.mi && (this.free || this.daily) && event.at) {
      const flights = this.save.flights ??= {}
      flights[this.flightSlot(event.i)] = {key:this.flightKey(event.i), at:event.at}
    } else if (event.i === this.save.mission && event.i < MISSIONS.length) this.save.at = event.at
    else return false
    if (event.i === 13 && event.at?.s === this.step) event.at.t = this.t0
    if (this.sea && event.at?.s === this.step && event.at.st) this.saveSea(event.at.st)
    if (this.mission.catchRun && event.at?.s === this.step && event.at.st) this.saveCatch(event.at.st)
    return true
  }
  private saveCatch(st: Record<string, number>) {
    st.chain = this.chain; st.chainT = this.chainT
    if (this.airCatch) return this.airCatch.snapshot(st)
    const f = this.falcon
    if (this.cur.id !== 'home' || this.downT > 0 || this.phase !== 'fly') return
    st.px = f.pos.x; st.py = f.pos.y; st.pz = f.pos.z
    st.ax = f.air.x; st.ay = f.air.y; st.az = f.air.z; st.energy = f.stamina
  }
  private saveSea(st: Record<string, number>) {
    const r = this.sea!
    st.distance = r.distance; st.branch = r.branch; st.errors = r.errors; st.elapsed = r.elapsed
    st.helped = +r.helped; st.chain = this.chain; st.chainT = this.chainT
  }
  /** 需要的那一群不在場就放出來；i<0 隨機從哪裡來 */
  ensure(kind: Kind, i: number) { const F = this.flock; if (F.active && F.k.id === kind && F.birds.some(q => !q.hide)) return; F.off(); F.spawn(this.near0(kind, i < 0 ? Math.floor(Math.random() * 9) : i + this.tries), kind) }
  /** 路線上離你 600 公尺左右、正往這邊飛的地方；i 換不同的一處 */
  private near0(kind: Kind, i: number) { const R = QUARRY[kind].route, p = this.falcon.pos, d = R.map(r => hyp(r[0] - p.x, r[1] - p.z)); return R.map((_, k) => [Math.abs(d[k] - 620) + (d[(k + 1) % R.length] > d[k] ? 160 : 0), k]).sort((a, b) => a[0] - b[0])[i % 4][1] }
  spare(k: Kind = 'pigeon') { const q = this.extra.find(q => q.st === 'gone') ?? this.extra[0]; if (this.counted === q) this.counted = null; Object.assign(q, { k, st: 'held', hide: false, limp: 1, t: 0 }); return q }
  /** 第一章的見面禮：一隻鴿子從頭頂飛過、停在正前方；收翅追下去，三秒就抓到 */
  gift: Pigeon | null = null; /** 0 還在前方，1 撞上 */ giftK = 0; private gr = new V3(); private giftS = false
  /** 鏡頭和瞄準圈該盯著的那一隻 */
  get prize() { return this.gift && this.cur.id === 'stoop' ? this.gift : null }
  meet() { if (this.gift || this.held) return; const q = this.spare(), f = this.falcon; q.st = 'stray'; q.limp = 0; this.gift = q; this.giftK = 0; this.giftS = false; A.copy(f.vel).setY(0).normalize(); this.gr.set(A.x * -7 - A.z * 1.5, 2.4, A.z * -7 + A.x * 1.5); q.p.copy(f.pos).add(this.gr); q.v.copy(f.vel) }
  private lure(dt: number) {
    const q = this.gift; if (!q) return; const f = this.falcon, on = this.cur.id === 'stoop', fwd = A.copy(f.vel).normalize(), h = hyp(fwd.x, fwd.z) || 1
    if (on) this.giftK = Math.min(this.past('tuck') ? 1 : .86 /* 點點停停追不到：要按住過一次 */, this.giftK + dt / 3 * (f.tuck > .35 || this.input.tuck ? 1 : 0))
    // 平飛時在前方偏下，收翅以後慢慢滑進你的俯衝線，最後一定在你面前
    const k = this.giftK, gap = (8.5 + 22 * k) * (1 - k) + .8, w = gap * (1 - smooth(.6, .95, k)), rx = -fwd.z / h, rz = fwd.x / h, sway = Math.sin(this.t * 1.5) * .17 * w
    B.set(fwd.x / h, -.24, fwd.z / h).normalize().lerp(fwd, smooth(0, .45, k)).normalize().multiplyScalar(gap); B.x += rx * sway; B.z += rz * sway; B.y += Math.sin(this.t * 2.3) * .06 * w
    if (!on && this.must === 'steer') { const a = .46 * (1 - clamp(this.tried / .9)), s = Math.sin(a), c = Math.cos(a), x = B.x, z = B.z; B.x = x * c - z * s; B.z = z * c + x * s }   // 先飛在右前方：往牠推，牠就回到正前面
    const o = C.copy(this.gr); this.gr.lerp(B, 1 - Math.exp(-(on || this.t0 > .9 ? lerp(1.7, 16, k * k) : 0) * dt)); q.v.copy(f.vel).addScaledVector(o.sub(this.gr), -.6 / Math.max(dt, 1e-4)); q.p.copy(f.pos).add(this.gr)
    const g = surfaceAt(q.p.x, q.p.z) + 3; if (q.p.y < g) q.p.y = g
    q.phase += dt * lerp(5.2, 8, k); q.bank = damp(q.bank, -Math.cos(this.t * 1.5) * .5 * (1 - k), 5, dt)
    if (!on) return
    if (k > .87 && !this.giftS) { this.giftS = true; this.slow = 1.5; this.emit('slowmo') }
    if (k < 1) return
    this.gift = null; q.st = 'held'; q.limp = 1; this.held = q; f.carry = 1; f.invuln = 1; this.slow = Math.max(this.slow, 1); this.freeze = .1; this.st.hits++
    this.emit('hit', { p: f.pos.clone().addScaledVector(fwd, 1.2), v: f.vel.clone().multiplyScalar(1.5), kmh: this.kmh, closing: 14, k: 'pigeon', gift: true }); this.emit('grab'); this.style('第一隻', 100)
  }
  /** 抓到第一隻以後：慢動作演完，鏡頭看一眼巢裡張嘴的孩子，再切回來時巢在斜前方；自己朝巢推一下，風就把你送到家 */
  wind = 0; private glimT = 0; /** 已經自己朝巢推過了，風才開始送 */ homing = false; private homeT = 0
  /** 正在看一眼巢 */ get glimT0() { return this.glimT > 0 }
  sweep() { if (this.cruise) return; this.glimT = this.stepT === 0 && this.slow > 0 ? 1.05 : .01; this.wind = 0 }
  private approach() {
    const f = this.falcon, n = this.nest, a = -Math.PI / 2 + clamp(wrapPi(Math.atan2(f.pos.x - n.x, f.pos.z - n.z) + Math.PI / 2), -.9, .9), x = Math.sin(a), z = Math.cos(a); let y = n.y + 46; for (let d = 60; d <= 200; d += 20) y = Math.max(y, surfaceAt(n.x + x * d, n.z + z * d) + 24)
    const s = z < 0 ? -.62 : .62, c = Math.cos(s), v = Math.sin(s); f.reset(A.set(n.x + x * 185, y, n.z + z * 185), B.set(-x * c - z * v, -.02, -z * c + x * v), 21); f.carry = 1; this.slow = this.freeze = 0; this.scale = 1; this.guard = this.demo = 0; this.wind = 1; this.homing = false; this.homeT = 0; this.trail.reset(); this.emit('glimpse')
  }
  give(k: Kind = 'pigeon') { const q = this.spare(k); q.p.copy(this.falcon.pos); this.held = q; this.fallen = null; this.falcon.carry = 1 }

  /** 從巢邊起飛開始一個任務 */
  begin(i: number, instant = false, from?: Pick<NonNullable<Save['at']>, 's' | 't' | 'st' | 'v' | 'fed'>) {
    if (this.mi !== i) this.tries = 0
    this.airCatch = null; this.sea = null; this.input.swipe = 0; this.eagleLock = false; this.caching = false
    this.mi = i; this.mission = this.missionOf(i)
    if (!this.guided) this.cruise = this.mission.stormRun || this.mission.festival ? new Cruise(this) : null
    Sim.swap(this.mission.place ?? 0); { const h = this.mission.home; if (h) this.nest.set(h.p[0], h.p[1], h.p[2]); else if (!this.mission.place) this.nest.copy(nestPos()) } this.lesson = []; this.waive = null; this.tryT = 0; this.tryK = this.gave = ''; this.wasPushing = this.wasBrake = this.wasTuck = false; this.quiet = 0; this.triedK = ''; this.homing = false; this.lag = 0; this.lagK = -1; this.rk.x = 1e6; this.ring.reset(); this.sail = 0; this.gather = 0; this.at = 0; this.kids.post = null; this.herdD = 999; this.phase = 'fly'; this.phaseT = 0; this.step = 0; this.held = this.fallen = this.lock = this.cand = this.gift = null; this.giftK = 0; this.delivered = 0; this.food = .5; this.danger = 0; this.stolen = 0; this.topSpeed = 0; this.slow = this.freeze = 0; this.scale = 1; this.out = 0; this.missT = 0; this.t0 = 0; this.falcon.dist = 0
    this.glimT = this.wind = 0; this.st = freshStat(); this.chain = 0; this.chainT = 0; this.res = null; this.near = 1e9; this.dive.on = false; this.fast = false; this.leaves = 0; this.soft = 0; this.help = this.idle = this.guard = this.downT = this.maxStep = this.hardT = this.flail = 0; this.flub = this.swoop = this.nag = this.demo = this.demoX = this.noTuck = 0; this.falls = Math.min(this.tries, 2)
    this.flock.off(); this.eagle.mode = 'off'; this.crows.mode = 'off'; this.runner.off(); this.runner.q.st = 'gone'; this.runner.q.hide = true; this.murmur.on = false; this.mate.mode = 'off'; this.mate.has = null; this.kids.off(); this.kids.target = null; for (const q of this.extra) { q.st = 'gone'; q.hide = true }
    this.applyUpgrades(); const f = this.falcon; f.carry = 0
    f.reset(this.nest.clone().add(new V3(-14, 9, 0)), new V3(-.62, .10, -.78), instant ? 15 : 13); f.flapping = 1
    homeThermal(); this.trail.reset(); this.meadow.reset(); this.mission.start?.(this); this.emit('mission', this.mission); if (from) {
      const guided = !!(this.guided && from.st?.guided)
      this.resume(from, guided)
      if ((this.cur.cp || guided) && from.s === this.step) {
        const {guided:_, carrying, quarry, flights, ...stats} = from.st ?? {}
        Object.assign(this.st, stats)
        if (guided) {
          if (carrying && (this.held as Pigeon | null)?.k !== quarryKinds[carrying-1]) this.give(quarryKinds[carrying-1])
          if (this.cur.id === 'dive' && quarryKinds[quarry]) this.ensure(quarryKinds[quarry], 0)
          if (this.free) this.flights = Math.max(0,(flights || 0) - +(this.cur.id === 'seek'))
          if (this.cur.id === 'watch') { this.give(); this.letGo() }
        }
      }
      this.topSpeed = from.v ?? 0
      if (this.cur.id === 'lead') {
        // 已經甩出光柱。離隊動畫中離開時，候鳥已計入收藏，不能回到放飛前。
        const q = thermals[10], gone = this.st.released
        f.reset(gone ? this.away : new V3(q.x + 55, q.top - 60, q.z), new V3(1, .05, 0), 24)
        this.kids.spawn(3, f.pos); this.gather = 1; this.murmur.trap(f, true)
        if (gone) this.murmur.mode = 'away'
        this.emit('dawn')
      }
    }
    if (this.mission.catchRun) {
      const st = from?.s === this.step ? from.st : undefined
      this.chain = st?.chain ?? 0; this.chainT = st?.chainT ?? 0
      if (this.cur.id !== 'home') this.airCatch = new AirCatch(this, this.mission.catchRun === 2, st)
      else {
        if (st && [st.px, st.py, st.pz, st.ax, st.ay, st.az, st.energy].every(Number.isFinite)) {
          const v = B.set(st.ax, st.ay, st.az)
          if (v.lengthSq() > 1 && A.set(st.px, st.py, st.pz).distanceTo(this.nest) < this.radius + 100) {
            f.reset(A, v, v.length()); f.stamina = clamp(st.energy, 0, f.staminaMax)
          }
        }
        this.mate.spawn(f.pos, 'escort')
      }
    }
    if (this.mission.sea) {
      const st = from?.s === this.step ? from.st : undefined
      this.sea = new SeaRun(this.mission.sea === 2, this.mission.steps.length - 1, this.step, st)
      this.chain = st?.chain ?? 0; this.chainT = st?.chainT ?? 0
      this.sea.pose(this, 0)
    }
    // 只看該檢查點的交付狀態，其他獵物的累計數不能判斷這一隻。
    this.counted = from?.s === this.step && this.cur.carry && (from.fed || from.fed === null) ? this.held : null
    if (this.cruise) {
      if (!i) this.step = this.step < 2 ? 1 : this.step === 2 ? 2 : 5
      // 保留海門與接食的原精準獎勵。其他章的舊速度、體力目標在巡航下不再適用。
      if (!this.free && !this.sea && !this.mission.catchRun && !this.mission.stormRun && !this.mission.festival) {
        const guided: Goal[] = [
          { id:'manual', icon:'wing', text:'親手完成', v:'', ok:s => !s.st.assists },
          { id:'timing', icon:'clock', text:'抓準時機', v:'', ok:s => !!s.st.precise && !s.st.assists },
        ]
        // 保留每日抽題與星位。巡航無法自由選高度，守巢和教飛的兩條輪替路線也無法保證達速。
        const slow = [this.plan?.a, this.plan?.b].some(k => k === 'eagle' || k === 'teach')
        let j = 0
        const goals = !this.daily ? guided : this.mission.goals.map(g =>
          g.id === 'style' ? G.style(120) :
          g.id === 'low' || g.id === 'skim' || slow && g.id === 'speed' ? guided[j++] : g)
        this.mission = { ...this.mission, goals }
      }
    }
    this.enter()
    if (this.cruise) { this.cruise.reset(); return }
    { const m = this.marker?.p, n = this.nest; if (m && f.pos.distanceTo(n) < 40) { const a = -Math.PI / 2 + clamp(wrapPi(Math.atan2(m.x - n.x, m.z - n.z) + Math.PI / 2), -1.25, 1.25); f.reset(f.pos.clone(), new V3(Math.sin(a), .1, Math.cos(a)), instant ? 15 : 13); f.flapping = 1 } }   // 從崖邊跳出去就朝著目標那一側
  }
  /** 接著上次做到的地方：退到最近一個能從頭開始的步驟，該帶著的獵物還在爪上 */
  private resume(o: { s: number; t: number }, exact = false) {
    const L = this.mission.steps; let k = clamp(Math.floor(o.s), 0, L.length - 1); while (!exact && k > 0 && !L[k].cp) k--
    if (this.mi === 12 && k > 1) { this.runner.off(); this.runner.q.st = 'gone'; this.runner.q.hide = true }
    this.step = this.maxStep = k; this.t0 = Math.max(0, o.t) * (o.s > k ? k / o.s : 1) /* 舊存檔可能記在兩個檢查點中間：退回去的那一段不收時間 */; if (L[k].id === 'home' && (this.mi || k > 2)) this.falcon.reset(new V3(this.nest.x - 330, this.nest.y + 130, this.nest.z + 420), new V3(.5, 0, -.8), 18); if (L[k].id === 'find') this.falcon.reset(new V3(this.nest.x - 200, this.nest.y + 95, this.nest.z + 330), new V3(.25, .02, -.95), 17); if (L[k].id === 'pass') this.mate.mode = 'off' /* 讓牠重新帶著獵物飛來 */; if (L[k].carry) { this.give(this.mi === 5 || this.mi === 12 ? 'duck' : this.mi === 7 ? 'starling' : 'pigeon'); this.delivered = L.slice(0, k).filter(s => s.id === 'home').length } if (this.mission.stormRun || this.mission.festival) return; if (this.mission.place) this.rejoin(L[k].id); else if (this.mission.raid) { const n = L.slice(0, k).filter(s => s.id === 'eagle').length; this.eagle.hp = 3 - n; if (n > 2) this.eagle.mode = 'off' }
  }
  /** 遷徙途中接著玩：從上一道氣流上方、或這一段開始的地方出發 */
  private rejoin(id: string) {
    const n = this.mission.steps.slice(0, this.step + 1).filter(s => s.id === 'sail').length, f = this.falcon; if (this.mission.wings || this.mission.name === '海峽') { const n0 = 3 - this.mission.steps.filter(s => s.id === 'sail').length + n; if (n) { const q = thermals[n0 - 1], b = id === 'land' ? this.nest : thermals[n0]; f.reset(new V3(q.x, q.top - 80, q.z), new V3(b.x - q.x, 0, b.z - q.z).normalize(), 18) } }
    else if (id === 'break') { const q = thermals[10]; this.at = 10; this.gather = 1; f.reset(new V3(q.x, q.top - 85, q.z), new V3(1, 0, 0), 18); this.murmur.trap(f, true); this.ring.start(this, q) }   // 燈海：牠們已經聚齊了，從光柱頂端接著甩出去
    else if (id === 'land') { const h = this.nest; f.reset(new V3(h.x - 130, h.y + 60, h.z - 330), new V3(.35, 0, .94), 17) }
    this.kids.spawn(3, f.pos)
  }
  fail(why: string, tip = '') { if (this.phase !== 'fly') return; this.phase = 'fail'; this.phaseT = 0; this.failWhy = why; this.failTip = tip; this.tries++; this.emit('fail', why) }
  /** 花式加分：連著做會加倍 */
  style(name: string, n: number) { this.chain = this.chainT > 0 ? Math.min(this.chain + 1, 5) : 1; this.chainT = 9; const p = Math.round(n * (1 + (this.chain - 1) * .25)); this.st.style += p; this.emit('style', { name, p, chain: this.chain }) }
  private count(k: string, n = 1) { this.save.cnt[k] = (this.save.cnt[k] ?? 0) + n }

  update(dtReal: number) {
    const dt0 = Math.min(dtReal, this.cruise ? .1 : .05); this.real += dt0; this.phaseT += dt0
    // 命中瞬間停格一下，再接慢動作（每次出手最多 1.7 秒真實時間）
    if (this.freeze > 0) { this.freeze -= dt0; this.scale = .02 } else { const want = this.slow > 0 ? .27 : 1; this.slow = Math.max(0, this.slow - dt0); this.scale = damp(this.scale, want, this.slow > 0 ? 14 : 7, dt0) }
    if (this.glimT > 0 && this.phase === 'fly' && (this.glimT -= dt0) <= 0) this.approach()
    const dt = dt0 * this.scale; this.t += dt
    if (this.cruise && this.phase === 'fly') this.chainT = Math.max(0, this.chainT - dt)
    if (this.phase === 'fly') { const n = Math.max(1, Math.ceil(dt / .017)); for (let i = 0; i < n && this.phase === 'fly'; i++) this.cruise ? this.cruise.tick(dt / n, dt0 / n) : this.tick(dt / n) }
    else if (this.phase !== 'title') { if (this.flock.active) this.flock.step(dt, this.t, this.falcon, null, 99, 1, this.emit); this.eagle.step(dt, this.t, this.falcon, this.nest, () => { }) }
    // 追風和海蝕門只重生位置，挑戰成績跟著有效飛行時間走。仍由原本的存檔時機寫入。
    const snapshot = this.free || this.daily ? this.continueFlight(this.mi) : this.save.at
    if ((this.mi === 13 || this.sea || this.mission.catchRun) && snapshot?.i === this.mi && this.step === snapshot.s) {
      snapshot.t = this.t0
      if (snapshot.st) snapshot.st.miss = this.st.miss
      if (this.sea && snapshot.st) this.saveSea(snapshot.st)
      if (this.mission.catchRun && snapshot.st) this.saveCatch(snapshot.st)
    }
  }
  private flightInput: Input = { x: 0, y: 0, tuck: false, brake: false }
  private flightEvents: FlightEvents = {
    crash: why => this.crash(why), bump: k => { this.st.bumps++; this.emit('bump', k) },
    splash: () => this.emit('splash'), perch: () => this.emit('perch'), flap: () => this.emit('flap'),
  }
  private aimVector = new V3()
  private tick(dt: number) {
    if (this.airCatch) {
      this.stepT += dt; this.t0 += dt; this.chainT -= dt
      const event = this.airCatch.tick(this, dt)
      this.topSpeed = Math.max(this.topSpeed, this.falcon.speed)
      if (event === 'home') { this.airCatch = null; this.mate.set('escort'); this.emit('returnFlight') }
      if (event) this.next()
      return
    }
    if (this.sea) {
      this.stepT += dt; this.t0 += dt; this.chainT -= dt
      const event = this.sea.tick(this, dt, dt / this.scale)
      this.topSpeed = Math.max(this.topSpeed, this.falcon.speed)
      if (event === 'gate') this.next()
      if (event === 'end') this.arrive()
      return
    }
    if (this.downT > 0) { if ((this.downT -= dt) <= 0) this.recover(); else { this.flock.step(dt, this.t, this.falcon, null, 99, this.mission.easy, this.emit); return } }
    const f = this.falcon, inp = this.input, S = this.st; this.missC -= dt; this.chainT -= dt
    const i = this.flightInput; i.x = inp.x; i.y = inp.y; i.tuck = inp.tuck; i.brake = inp.brake; i.sprint = i.hug = undefined
    this.cachedMark = undefined; this.caching = true
    // 仍推著搖桿亂按不算重新接手。回中再推，或在中立時新按動作鍵才取消救援。
    const tilt = inp.x * inp.x + inp.y * inp.y
    this.quiet = tilt < .12 ** 2 && !inp.tuck && !inp.brake ? this.quiet + dt : 0
    if (this.mi !== 13 || this.quiet <= 25) { this.stepT += dt; this.t0 += dt }
    const guide = this.guiding, push = tilt > .35 ** 2 && !this.wasPushing
    if (guide === 'pass' ? push && !inp.tuck && this.following(this.passHint, this.direction(this.passHint))
      : guide && (push || tilt < .12 ** 2 && (inp.tuck && !this.wasTuck || inp.brake && !this.wasBrake))) this.takeControl()
    if (tilt > .35 ** 2 || tilt < .12 ** 2) this.wasPushing = tilt > .35 ** 2
    const fresh = inp.tuck && !this.wasTuck; this.wasTuck = inp.tuck; if (!inp.tuck) this.ring.hold = false; this.learn(dt); this.stall(dt)
    // 領地邊界：先提醒，再輕輕把頭轉回來
    const hx = this.nest.x - f.pos.x, hz = this.nest.z - f.pos.z, hd = hyp(hx, hz)
    if (hd > this.radius) { this.out += dt; if (this.out > 0 && this.out - dt <= 0) this.emit('border'); const e = wrapPi(Math.atan2(hx, hz) - Math.atan2(f.air.x, f.air.z)); i.x = lerp(i.x, clamp(-e * 2, -1, 1), smooth(0, 320, hd - this.radius)) } else this.out = Math.min(this.out, 0)
    const R = this.ring, auto = R.on && this.demo > 0; if (R.on) { this.idle = 0; this.guard = 0; this.trail.rest(dt); this.coach(dt); if (this.demo > 0) { this.demo -= dt; i.tuck = true } } else { if (R.hold) i.tuck = false; /* 甩出去以後手指還按著：放開再按才是俯衝 */ this.trail.step(dt, this); this.guide(dt, i); if (this.canRing) R.sense(dt, this, i) }
    const ring = R.on
    if (this.wind > 0 && !this.homing) { const e = this.off(this.nest.x, this.nest.z); i.tuck = i.brake = false; i.y = Math.max(i.y, 0); if (inp.x * e < -.1 && Math.abs(inp.x) > .35 && (this.homeT += dt) > .35 || this.homeT > 0 && Math.abs(e) < .12 || (this.wind += dt) > 13) this.homing = true }   // 轉彎早就學過了：等十二秒還沒推，才由風送
    else if (this.wind > 0) { const D = Math.max(hd, 20); i.x = clamp(-this.off(this.nest.x, this.nest.z) * 2.2 + inp.x * .22, -1, 1); i.y = clamp((Math.atan2(this.nest.y + 12 + D * .10 - f.pos.y, D) - Math.asin(clamp(f.vel.y / Math.max(f.speed, 1), -1, 1))) * 2.4 + inp.y * .12, -.6, 1); i.tuck = i.brake = false }   // 順風回家：搖桿只會讓身體晃一晃
    if (f.pos.y > 830) i.y = Math.min(i.y, lerp(1, -.2, smooth(830, 880, f.pos.y)))
    if (f.perched && this.canGo && (hyp(i.x, i.y) > .3 || i.tuck) && this.stepT > .3) { f.takeoff(f.vel.lengthSq() > .1 ? f.vel : this.tm.set(-hx, 0, -hz).lengthSq() > 1 ? this.tm.set(hx, 0, hz) : this.tm.set(-1, 0, 0)); this.emit('takeoff') }
    // 還在低空時持續煞車會耗盡體力，給過鬆鍵提示後讓爬升輸入生效。
    if (this.cur.id === 'lift' && this.above <= this.liftHeight && this.stepT > 5 && i.y > .35) i.brake = false
    // 放手鍵
    if (this.cur.act === 'drop' && this.held) { if (inp.brake && !this.wasBrake) { this.letGo(); this.did('drop') } i.brake = false }
    this.wasBrake = inp.brake
    { const m = this.cur.id === 'home' ? hd : this.cur.id === 'seek' || this.cur.id === 'find' ? this.marker?.p.distanceTo(f.pos) ?? 0 : this.cur.id === 'dive' && !this.fallen && !this.held ? this.flock.c.distanceTo(f.pos) + 200 : 0; f.boost = damp(f.boost, smooth(this.cur.id === 'home' ? 150 : 380, this.cur.id === 'home' ? 380 : 620, m), 2, dt); const q = this.marker?.p ?? (this.cur.id === 'dive' ? this.lock?.p : null), l = q ? hyp(q.x - f.pos.x, q.z - f.pos.z) || 1 : 1; f.tail.set(q ? (q.x - f.pos.x) / l : 0, 0, q ? (q.z - f.pos.z) / l : 0).multiplyScalar(this.wind > 0 ? !this.homing ? 0 : inp.tuck ? 18 : 11 : f.boost * (f.tuck > .3 ? 0 : 9)); if (this.sail > 0) { this.sail -= dt; const k = smooth(0, 8, this.sail) * (1 - f.tuck), v = hyp(f.vel.x, f.vel.z) || 1; f.tail.set(f.vel.x / v * 9 * k, 0, f.vel.z / v * 9 * k) } }   // 趕路時順風，路程不拖
    this.caching = false
    const c0 = this.cur; this.locking(dt, i)
    f.boon = c0.id === 'climb' || c0.id === 'lift' ? .35 + this.help : this.help * .5; if ((c0.id === 'seek' || c0.id === 'dive') && this.flock.active && !this.flock.stay && this.stepT > 12 && this.flock.c.distanceTo(f.pos) < 800) this.flock.loiter()   // 追了一陣子，鳥群就在附近兜圈子，不會越飛越遠
    f.mod.tire = this.tire * (1 - .8 * this.help)
    f.safe = this.chasing ? 1 : this.mission.raid && f.pos.distanceToSquared(this.nest) < 8100 ? 2 : 0   // 貼樹冠時高度由輔助控制，擦到地面只掉速度，不算墜落
    if (this.chasing && !f.perched) this.hug(i, dt); else this.soft = Math.max(0, this.soft - dt)
    if (this.mission.place && !ring) this.street(i)
    if (ring) { if (!auto && !this.past('fling')) i.tuck = fresh; R.step(dt, this, i); if (!R.on && fresh && this.cur.learn === 'fling' && !this.knows('fling')) this.did('fling') }   // 第一次甩出去：鈕亮了以後按下去的那一下才算
    else f.step(dt, i, this.t, this.flightEvents)
    // 先判定這一格的長按、放手和甩出，再決定要不要帶過。
    this.patience(dt)
    if (this.phase !== 'fly' || this.downT > 0) return
    this.lure(dt); this.topSpeed = Math.max(this.topSpeed, f.speed); this.save.best = Math.max(this.save.best, this.kmh); if (f.flapping > .4) S.flap += dt
    this.tricks(dt)
    this.flock.step(dt, this.t, f, this.lock, this.ttc, lerp(this.mission.easy, 1.2, this.help * .85), this.emit)
    this.crows.step(dt, this.t, f, this.emit)
    if (!this.mission.place) this.meadow.step(dt, f, this.flock.active || this.murmur.on || this.chasing || !!this.mission.raid || !!this.held && this.mi !== 0 || !!this.gift || !!this.fallen, this.emit)
    this.eagle.ease = Math.min(this.tries, 3) * .8 + this.help * 3 + (this.rookie ? 1.2 : 0) + (this.mission.place ? 2 : 0); this.mate.soft = this.murmur.soft = this.help; this.eagle.soft = this.mission.place ? Math.max(.45, this.help) : this.help   /* 鷂鷹比金鵰小得多 */
    this.danger = clamp(this.danger + this.eagle.step(dt, this.t, f, this.mission.place ? this.hold : this.nest, this.emit, this.must !== 'repel' || this.attack?.k === 'repel') / (60 + 16 * (3 - this.eagle.hp) + 22 * Math.min(this.tries, 3)) - (this.eagle.mode === 'raid' ? 0 : dt / 60))
    this.runner.shy = this.must === 'sprint'; this.runner.give = smooth(110, 200, this.hardT); this.runner.step(dt, f, this.emit); if (this.murmur.mode === 'beam' || this.murmur.mode === 'away') this.murmur.swirl(dt, f, R, this.gather); else if (this.murmur.on) this.murmur.step(dt, f, this.emit, this.free || this.past('split') || this.attack?.k === 'split'); if (this.murmur.mode === 'herd') this.herdD = this.kids.post ? hyp(this.murmur.c.x - this.kids.post.x, this.murmur.c.z - this.kids.post.z) : 999; if (this.murmur.on && this.flock.k.id === 'starling') this.flock.c.copy(this.murmur.c)
    const learningPass = this.must === 'pass'
    this.mate.step(dt, f, this.flock, this.fallen, this.nest, this.emit, !learningPass || this.good, learningPass)
    this.kids.step(dt, this.t, f, this.kids.target, this.nest, this.emit, R); if (this.mission.wings) this.tireKids(dt)
    for (let j = 0; j <= this.extra.length; j++) { const q = this.extra[j] ?? this.runner.q; if (q.st === 'fall' || q.st === 'down') { q.t += dt; tumble(q, dt, this.t, this.emit) } }
    this.react(); this.prey(dt)
    if (f.stamina <= 0 && f.speed < 7 && f.agl < 2 && heightAt(f.pos.x, f.pos.z) < 0) this.crash('體力耗盡，落入海中')
    const away = this.quiet > 25
    if (away && this.cur.bank) { this.bankStart = -1; this.bankTries = 0; this.bankAttempt = false }
    if (!away) this.mission.always?.(this, dt); if (this.phase !== 'fly' || away && !this.free) return   // 手放開很久了：故事停在這裡等，不會自己過關、不會自己到家，也不會挨餓失敗
    // 回巢
    const nd = hyp(f.pos.x - this.nest.x, f.pos.z - this.nest.z), ny = f.pos.y - this.nest.y, wantsNest = this.cur.id === 'home'
    if (nd < 50 && ny > -32 && ny < 125 && wantsNest && this.must !== 'brake' && this.stepT > .5 && this.glimT <= 0 && (this.homing || this.wind <= 0)) this.arrive()
    // 落腳：靠近而且夠慢，才停得上去；太快就會飛過頭
    if (this.cur.id === 'land' && !ring && this.must !== 'brake' && nd < 26 + 14 * this.help + clamp(this.stepT - 35, 0, 16) && ny > -14 && ny < 34 + 20 * this.help && this.stepT > .5) { if (f.speed < 15.5 + 7 * this.help || f.perched) this.arrive(); else if (this.fastT <= 0) { this.fastT = 5; this.emit('tooFast') } } this.fastT -= dt
    if (this.phase === 'fly' && this.cur.run(this, dt)) this.next()
  }
  private fastT = 0
  /** 樓間：快要擦到牆時幫忙帶開一點 */
  private street(i: Input) {
    const f = this.falcon, p = f.pos, v = f.vel; if (f.perched || !inCity(p.x, p.z, 40)) return
    for (const T of WALL_TIMES) { const w = wallAt(p.x + v.x * T, p.y + v.y * T, p.z + v.z * T, 2.2); if (w.deep <= 0 || w.roof) continue; const e = wrapPi(Math.atan2(w.nx, w.nz) - Math.atan2(v.x, v.z)); i.x = lerp(i.x, clamp(-e * 1.2, -1, 1), (1.15 - T * .5) * (.5 + .4 * this.help)); return }
  }
  /** 帶著孩子飛海：在海上會慢慢沒力，盤旋時休息；真的飛不動了就一起退回上一道氣流 */
  private tireKids(dt: number) {
    const f = this.falcon, sea = heightAt(f.pos.x, f.pos.z) < 0, R = this.ring; let low = 1
    for (const k of this.kids.birds) { if (k.st === 'off') continue; k.e = clamp(k.e + dt * (R.on ? .035 + .09 * R.str : f.perched ? .2 : sea ? -(1 + (f.pos.y < 40 ? .8 : 0) - .35 * this.help) / 82 * (1 + k.id * .1) : .03)); low = Math.min(low, k.e) }
    this.kidE = low; if (low <= 0 && this.downT <= 0 && this.cur.id !== 'land') { this.downT = .75; this.falls++; this.emit('kidTired'); this.back = true }
  }
  /** 最累的那隻孩子還剩多少力氣 */ kidE = 1; private back = false
  next() { if (this.step >= this.mission.steps.length - 1) return; if (!this.cruise && this.cur.id === 'ring' && this.ring.kettle >= 8) this.count('kettle'); this.step++; if (!this.cruise) this.emit('stepDone'); this.enter() }
  /** 其他動物在這一刻發生的事，影響到任務狀態的在這裡接 */
  private react() {
    for (let n = 0; n < this.events.length; n++) {
      const e = this.events[n]; if (e[2 as any]) continue; (e as any)[2] = true; const d = e[1]
      switch (e[0]) {
        case 'mateHas': this.fallen = null; break
        case 'passDrop': if (this.must === 'pass') this.did('pass'); this.fallen = d; break
        case 'kidCatch': this.count('teach'); this.fallen = null; this.style('學會了', 120); break
        case 'kidMiss': if (!this.held && d) { const q = this.extra.concat(this.flock.birds, this.runner.q).find(q => (q.st === 'fall' || q.st === 'down') && !q.hide); this.fallen = q ?? null } break
        case 'split': this.hitLesson('split'); this.st.splits++; this.style('衝散鳥群', 60); if (this.cur.id === 'split') this.flock.burst(this.falcon.pos, A.copy(this.falcon.vel).setY(this.falcon.vel.y * .3).normalize()); break
        case 'eagleDive': this.flub += .8; break
        case 'eagleHit': this.hitLesson('repel'); this.flub *= .5; this.count('eagle'); this.freeze = .07; this.style(this.mission.place ? '擊退鷂鷹' : '擊退金鵰', 100); break
        case 'eagleGrab': this.st.hurt++; if (this.held) { const h = this.held; h.st = 'fall'; h.t = 0; h.v.copy(this.falcon.vel).multiplyScalar(.4); this.held = null; this.fallen = h; this.falcon.carry = 0; this.emit('dropped') } break
        case 'peck': this.st.hurt++; break
        case 'doves': if (d.dive) this.style('衝散野鴿', 40); break
        case 'crowsGone': if (!this.falcon.perched) this.count('crows'); break
      }
    }
  }
  letGo() { const q = this.held!, f = this.falcon; q.st = 'fall'; q.t = 0; q.v.copy(f.vel).multiplyScalar(.55); this.held = null; f.carry = 0; if (!this.kids.drop(q, f.pos)) this.fallen = q; this.emit('letGo', q) }
  // ---------- 幫忙：放手時自己朝目標飛、快撞地時拉起；摔了或卡住就多幫一點 ----------
  /** 0..1。前兩章一開始就有一點，之後只在摔過或卡很久才出現 */
  help = 0; idle = 0; /** 自動拉起中（秒） */ guard = 0; /** 摔落後，還要幾秒才回到空中 */ downT = 0; private falls = 0; private maxStep = 0; private hardT = 0; /** 搖桿來回亂甩的程度：瞄準的人不會每秒換方向 */ private flail = 0; private get dist2() { return this.runner.q.p.distanceTo(this.falcon.pos) } private fx = 0; private fy = 0; /** 已經替玩家把這一次俯衝按住（秒） */ private swoop = 0; /** 這一隻已經衝空幾次；抓到就歸零 */ private flub = 0
  // ---------- 學操作：第一次出現的動作，只示範、不代勞，等玩家自己做過才往下 ----------
  /** 手放開幾秒了；和 idle 不同，盤旋時也算，而且只看玩家自己的手 */ quiet = 0; /** 從暫停頁叫出來重看的示範，做完一個換下一個 */ lesson: Move[] = []; private tried = 0; private triedK = ''
  knows(k: Move) { return knows(this.save, k) }
  /** 這一步第一次用到、玩家還沒親手做過的動作 */
  get must(): Move | null { const k = this.cur.learn; return k && !this.cur.wait?.(this) && !this.past(k) ? k : null }
  /** 一直在試、示範也一直在，還是做不到：這一次由遊戲帶過去，不記成學會，下一次碰到再教 */ private waive: { k: Move; to: number } | null = null; private tryT = 0; private tryK = ''; private gave = ''; private wasTuck = false; private wasPushing = false
  /** 學會了，或這一次先帶過 */ past(k: Move) { return knows(this.save, k) || !!this.waive && this.waive.k === k && this.step <= this.waive.to }
  private patience(dt: number) {
    const m = this.must, k = m ?? (this.cur.id === 'reach' && this.canRing && !this.past('ring') ? 'ring' : null); if (!k) return; if (k !== this.tryK) { this.tryK = k; this.tryT = 0 }
    if (m ? !this.open(m) : this.ring.on || this.ring.entering) return
    if (this.wind > 0 || this.glimT > 0 || this.quiet > 4) return
    // 保留連續嘗試之間的短暫空檔，但放手時不帶過。盤旋還要對準圈心，不能無限延長。
    if (this.attack?.k === k || k === 'pass' && this.mate.hold >= .3) return
    if (this.good && this.triedK === k && (k !== 'ring' || this.tried <= 1)) return
    if ((this.tryT += dt) < (this.gave.includes(k) ? 20 : m ? 45 : 70) || this.quiet > 0) return
    this.save.cnt['m_' + k] = 0   // 過章後仍要再教，不能用舊檔的章節推定為已學會
    this.attack = null; this.waive = { k, to: this.step + (m ? 0 : 1) }; this.emit('assist', this.waive); this.gave += k + ' '; this.tryT = 0; this.hardT += 60; this.lag = Math.max(this.lag, 9)
  }
  private takeControl() {
    this.waive = null; this.swoop = this.demo = this.demoX = this.tryT = 0
    this.triedK = ''; this.good = false; this.mate.hold = 0
  }
  /** 重看一次：先重看這一步真正要做的，再來才是通用的 */
  review() {
    if (this.airCatch) { this.airCatch.reviewing = true; return }
    if (this.sea) { this.sea.reviewing = true; return }
    if (this.cur.bank) { this.nag = 0; this.bankReplay = 1.5; return }
    if (this.guiding) this.takeControl()
    this.lesson = []; this.triedK = ''; this.nag = 0; const m = this.must; if (m && this.open(m) || this.wind > 0 || this.glimT > 0) return   // 正在學新動作：手指本來就指著它，不另外插隊
    const c = this.cur, id = c.id, R = this.ring, L: Move[] = R.on ? R.busy(this) || id === 'reach' && R.t < 6 ? ['ring'] : ['fling'] : id === 'climb' && this.inThermal > .2 ? ['circle'] : this.chasing ? ['steer', 'sprint'] : c.act === 'drop' && this.held ? ['drop']
      : id === 'land' && this.nd < 260 && !this.high ? ['steer', 'brake'] : id === 'lift' || id === 'find' || id === 'climb' ? ['steer', 'pull'] : id === 'herd' || id === 'pick' || id === 'pass' ? ['steer'] : ['stoop', 'dive', 'split', 'eagle'].includes(id) ? ['steer', 'tuck'] : ['steer', 'pull', 'tuck']
    this.lesson = L
  }
  private get nd() { return hyp(this.nest.x - this.falcon.pos.x, this.nest.z - this.falcon.pos.z) }
  /** 這個動作現在做得了嗎？要不要示範 */
  private open(k: Move) {
    switch (k) {
      case 'pass': return !!this.mate.has
      case 'circle': return this.falcon.thermal > .2
      case 'ring': case 'fling': return this.ring.on
      case 'sprint': return this.chasing
      case 'drop': return this.cur.act === 'drop' && !!this.held
      case 'brake': return !this.falcon.perched && !this.ring.on && this.nd < 260 && !(this.cur.id === 'land' && this.high)
      default: return !this.ring.on
    }
  }
  /** 手指指的方向，玩家正在推 */ get along() { return this.following(this.teach, this.way) }
  following(t: Hint | null, w: number) { if (t === 'ring') return this.toCore() > .3; const i = this.input; return w === 0 ? i.x > .35 : w === 4 ? i.x < -.35 : w === 6 ? i.y > .35 : w === 2 ? i.y < -.3 : false }
  // 只記住這一趟親手發動的俯衝，真正接觸目標後才寫入學習紀錄。
  private attack: { k: 'aim' | 'repel' | 'split'; target: Pigeon | null; until: number } | null = null
  private hitLesson(k: 'aim' | 'repel' | 'split') {
    if (this.attack?.k !== k) return
    if (this.must === k) this.did(k)
    this.attack = null
  }
  private get passHint(): Hint {
    const dy = this.mate.p.y - 9 - this.falcon.pos.y
    return this.input.tuck ? 'release' : dy < -4 ? 'sink' : dy > 4 ? 'pull' : 'steer'
  }
  private attackReady(k: 'aim' | 'repel' | 'split') {
    const p = k === 'split' ? this.murmur.c : k === 'repel' ? this.eagleLock && this.eagle.p : this.lock?.p
    return !!p && this.falcon.pos.y > p.y + (k === 'aim' ? 15 : 25) && this.aimed(p, 1.3)
  }
  /** 玩家這一刻是不是正在做對：方向對、推到位、按對鍵。畫面上的手指會變淡，但要做滿才收 */ good = false
  private learn(dt: number) {
    const r = this.input, l = hyp(r.x, r.y), R = this.ring
    const a = this.attack
    if (a && (a.until < this.t0 || r.brake || !r.tuck && this.falcon.tuck < .25 || a.k === 'aim' && a.target !== this.lock)) this.attack = null
    { const m = this.must; if (this.lesson.length && m && this.open(m)) this.lesson = [] }
    while (this.lesson.length && !this.open(this.lesson[0])) this.lesson.shift()   // 盤旋甩出去了、鴿子抓到了：做不到的就不再教
    const again = this.lesson.length > 0, k = this.lesson[0] ?? this.must; this.good = false
    if (!k) { this.triedK = ''; return } if (k !== this.triedK) { this.triedK = k; this.tried = 0 } if (k === 'fling' || !this.open(k) || this.wind > 0 || this.glimT > 0) return
    // 新規則：鎖定後從上方按住，或親手飛到伴侶下方。判斷只讀原始輸入。
    if (k === 'aim' || k === 'repel' || k === 'split' || k === 'pass') {
      this.good = k === 'pass' ? this.mate.inRange && !r.tuck && this.following(this.passHint, this.direction(this.passHint))
        : r.tuck && !r.brake && this.attackReady(k)
      if (k === 'pass') return
      this.tried = this.good ? this.tried + dt : 0
      if (this.tried >= .3 && !this.attack) this.attack = { k, target: this.lock, until: this.t0 + 8 }
      return
    }
    let need = .9; const on = this.good = k === 'steer' ? again ? Math.abs(r.x) > .35 : r.x > .35 : k === 'pull' ? (need = .7, r.y > .35) : k === 'circle' ? r.x * Math.sign(this.orbit()) > .25 : k === 'ring' ? (need = .6, l > .35 && (R.str > .5 || this.toCore() > .3)) : k === 'herd' ? (need = 1, this.quiet < 1.5 && this.driving) /* 對準了就不必一直推；手要在操作 */ : k === 'drop' ? false : k === 'brake' ? (need = .35, r.brake && !r.tuck) : k === 'sprint' ? (need = .5, r.tuck && this.falcon.stamina > .1) : (need = 1, r.tuck)
    if (!on) { if (k === 'tuck' || k === 'sprint' || k === 'brake' || k === 'herd') this.tried = Math.max(0, this.tried - dt * 4); return }   // 這幾個要連續做：點點停停湊不滿
    if ((this.tried += dt) < need || k === 'ring' && R.str < .5) return
    this.did(k)
  }
  /** 親手做對了一次 */
  private did(k: Move) { this.triedK = ''; if (this.lesson[0] === k) this.lesson.shift(); if (!knows(this.save, k) || !this.save.cnt['m_' + k]) this.count('m_' + k); this.nag = this.tryT = 0; this.lag = 0; this.emit('learned', k) }
  /** 推的方向和光柱的方向有多一致，-1..1 */
  private toCore() { const R = this.ring, X = this.input.x, Y = this.save.invert ? -this.input.y : this.input.y, dx = R.core.x - R.c.x, dz = R.core.z - R.c.z, s = Math.sin(R.yaw), c = Math.cos(R.yaw), l = hyp(X, Y) * hyp(dx, dz) || 1; return ((-dx * c + dz * s) * X + (dx * s + dz * c) * Y) / l }
  /** 幾秒沒有更靠近目標了。和手放開無關：一直推錯、一直按錯也算 */ lag = 0; private lagK = -1; private lagD = 0
  private stall(dt: number) {
    const c = this.cur, k = this.mi * 100 + this.step, p = c.bar && !STALL_TARGET.has(c.id) ? null : this.toward, d = p ? p.distanceTo(this.falcon.pos) : c.bar ? -c.bar(this) * 600 : 0
    if (k !== this.lagK || d < this.lagD - 25) { this.lagK = k; this.lagD = d; this.lag = 0 } else { this.lag += dt; if (d > this.lagD + 150) this.lagD = d }
  }
  /** 手指該往哪推：0 右、2 下、4 左、6 上（一格 45 度）；-1 是左右都推推看 */
  get way() { return this.direction(this.teach) }
  direction(t: Hint | null) {
    if (this.cur.bank) return this.cur.bank > 0 ? 0 : 4
    if (t === 'pull') return 6; if (t === 'sink') return 2
    if (t === 'circle') return this.orbit() < 0 ? 4 : 0
    if (t === 'ring') { const R = this.ring, dx = R.core.x - R.c.x, dz = R.core.z - R.c.z, s = Math.sin(R.yaw), c = Math.cos(R.yaw); return (Math.round(Math.atan2(-(dx * s + dz * c), -dx * c + dz * s) / .7854) + 8) % 8 }
    if ((this.must === 'pass' || this.guiding === 'pass') && this.mate.has) return this.lean > 0 ? 4 : 0
    if (this.lesson[0]) return -1; if (this.must === 'steer') return 0
    const e = this.lean; this.leanS = Math.abs(e) > .35 ? -Math.sign(e) : Math.abs(e) < .15 ? 0 : this.leanS; return this.leanS ? this.leanS > 0 ? 0 : 4 : -1
  }
  /** 要去的地方偏左還是偏右（弧度，正的在左邊）；追進街道時看的是下一個街角 */
  private get lean() { if (this.chasing && this.runner.city) { const g = this.runner.lead(this.falcon.pos); return this.off(g[0], g[1]) } const p = this.toward; return p ? this.off(p.x, p.z) : 0 }
  private leanS = 0
  /** 現在該去的地方 */ private get toward() { return this.marker?.p ?? this.lock?.p ?? (this.eagleLock ? this.eagle.p : this.chasing ? this.runner.q.p : null) }
  /** 同一個手勢示範了幾秒還沒照做 */ nag = 0; private nagK = ''; /** 自己示範收翅中（秒） */ demo = 0; private demoX = 0; private noTuck = 0; private puff = false; private dip = 0; /** 太靠近獵物正上方：先飛開一點，回頭才俯衝得下去 */ private wide = false
  /** 這四種組合動作救援時，讓持續按錯的按鍵暫時讓位給引導。 */
  private get guiding() {
    const w = this.waive
    return w && this.step === w.to && (w.k === 'aim' || w.k === 'repel' || w.k === 'split' || w.k === 'pass') ? w.k : null
  }
  private guide(dt: number, i: Input) {
    const guiding = this.guiding
    if (guiding) {
      i.brake = i.tuck = false; i.x = i.y = 0
      if (guiding !== 'pass' && this.attackReady(guiding)) this.swoop = 4
    }
    if (!this.cur.bank) this.coach(dt)
    const f = this.falcon, c = this.cur, still = hyp(i.x, i.y) < .12 && !i.tuck && !i.brake; this.idle = still ? this.idle + dt : 0
    if (this.step > this.maxStep) { this.maxStep = this.step; this.hardT *= .4; this.falls = Math.max(0, this.falls - 1) } else if (!(this.must && this.quiet > 2)) this.hardT += dt
    { const x = this.input.x, y = this.input.y, l = hyp(x, y); this.flail = Math.max(0, this.flail - dt * .2); if (l > .4 && (x * this.fx + y * this.fy) / l < .3) { this.fx = x / l; this.fy = y / l; this.flail = Math.min(this.flail + 1, 9) } }
    const early = this.mi <= 1 && !this.save.done; this.help = clamp(smooth(2, 6, this.flail) * smooth(12, 40, this.hardT) * .5 + (early ? .3 : this.mi <= 3 && !this.save.done ? .12 : 0) + this.falls * .25 + clamp((this.hardT - (early ? 18 : 45)) / (early ? 50 : 100)) * .6 + Math.min(this.st.miss * .06 + this.flub * .13, .5) + (this.waive && this.step <= this.waive.to ? .6 : 0) /* 先帶過的這一步：明顯幫到底 */)
    // 帶食落地仍持續煞車：鬆鍵示範後才帶飛，落地短暫鬆鍵不會重置救援。
    if (c.id === 'lift' && this.canGo && (f.perched || i.brake || this.liftBrake >= 45) && this.above <= this.liftHeight) this.liftBrake += dt
    else this.liftBrake = 0
    if (this.liftBrake >= 45) {
      if (this.liftBrake - dt < 45) this.emit('assist', { k: 'lift', to: this.step })
      i.brake = false; i.y = .85
    }
    if (f.perched) { if (this.idle > 3 && this.stepT > 3 && this.canGo && this.must !== 'brake') i.x = .5; return }
    const h = this.help, m = (c.id === 'lift' || c.id === 'watch' ? null : c.id === 'pass' ? D0.copy(this.mate.v).multiplyScalar(clamp(f.pos.distanceTo(this.mate.p) / 22, .3, 2.5)).add(this.mate.p).setY(this.mate.p.y - 13) : c.id === 'herd' ? this.behind() ?? this.murmur.c : this.marker?.p) ?? this.lock?.p ?? (this.chasing ? this.runner.q.p : null), rest = smooth(1, 2.4, this.idle), up = c.id === 'dive' && !this.fallen && !this.held && m ? (this.flock.k.id === 'duck' ? 66 : this.flock.k.id === 'starling' ? 16 : 46) * (1 - smooth(.3, .9, -this.input.y)) : 0 /* 還沒收翅前保持在獵物上方，不要慢慢滑到同高 */, led = this.trail.lost * (this.rookie || this.flail > 2 ? .8 : 0), k = this.must === 'herd' ? rest /* 還沒自己趕過：不替他轉到鳥群後面 */ : Math.max(rest, led, h > .35 ? Math.min((h - .2) * 1.2, .9) : 0); if ((h > .5 || led > .5) && i.tuck && CLIMB.has(c.id) && !(m && f.pos.y > m.y + 15)) i.tuck = false   // 卡了很久又還不夠高：先別往下掉

    // 還不熟的人在熱氣流裡：往下推只推一點、收翅只衝一下，不會一直掉回原點
    if (c.id === 'climb' && this.rookie) { if (i.y < 0) i.y *= .35; this.dip = i.tuck ? this.dip + dt : Math.max(0, this.dip - dt * .5); if (this.dip > .8) i.tuck = false } else this.dip = 0
    // 掉到比目標還低、被懸崖或大樓擋著很久：有一陣風把你托上去
    if ((c.id === 'reach' || c.id === 'land' || c.id === 'pass') && m && h > .35 && f.pos.y < m.y + 6 && hyp(m.x - f.pos.x, m.z - f.pos.z) < 420) { i.tuck = false; f.air.y = Math.max(f.air.y, 6.5 * smooth(.35, .7, h) * smooth(0, 14, m.y + 6 - f.pos.y)) }
    // 卡很久時，對準了點一下就會衝到底，不用一直按著
    const foe = guiding === 'split' ? this.murmur.c : c.id === 'dive' && this.lock ? this.lock.p : c.id === 'eagle' && this.eagleLock ? this.eagle.p : null; if (!this.must && h > (c.id === 'eagle' ? .3 : .55) && i.tuck && foe && f.pos.y > foe.y + 12 && this.aimed(foe, 1.3)) this.swoop = 7
    if (this.swoop > 0) { this.swoop -= dt; if (!foe || i.brake && c.id === 'dive' || f.pos.y < foe.y + 3) this.swoop = 0; else { i.tuck = true; i.x *= .15; i.y *= .15 } }
    // 剛才已經幫忙拉起，手指卻還按著：先平飛，不會一下俯衝一下拉起
    if (!i.tuck || this.chasing || c.id === 'dive' && this.lock && f.pos.y > this.lock.p.y + 28 && this.aimed(this.lock.p)) this.noTuck = 0; else if (this.noTuck > 0 && this.swoop <= 0) { this.noTuck = f.agl < 80 ? Math.max(this.noTuck - dt, .1) : this.noTuck - dt; i.tuck = false }
    if (this.demo > 0) { this.demo -= dt; if (this.guard > 0 || this.stepT < .1) this.demo = 0; else { i.tuck = true; i.y *= .2 } }
    if (this.chasing && this.waive?.k === 'sprint' && this.step <= this.waive.to) { i.brake = false; i.tuck = Math.abs(this.off(this.runner.q.p.x, this.runner.q.p.z)) < .9 }   // 試了很久都沒衝起來：這一段由遊戲帶著衝
    if (this.chasing && h > .6 && i.brake && this.dist2 > 9) i.brake = false   // 追不上時不小心按到煞車，不算
    if (this.chasing && h > .25) { if (f.stamina < .1) this.puff = true; else if (f.stamina > .5) this.puff = false; if (this.puff) i.tuck = false }   // 一直按著衝刺：喘一口氣再衝，不會整路沒力
    if (this.demoX > 0) { this.demoX -= dt; i.x = .6 }
    if (guiding && guiding !== 'pass' && this.swoop <= 0) {
      const p = foe || (guiding === 'repel' ? this.eagle.p : this.flock.c)
      i.x = clamp(-this.off(p.x, p.z) * 1.6, -1, 1)
      i.y = f.pos.y < p.y + 70 && f.stamina > .2 ? .9 : .05
    }
    else if (this.swoop > 0) { /* 交給瞄準輔助 */ }
    else if (rest > 0 && (this.must && (c.id === 'steer' || c.id === 'stoop' || c.id === 'find' || c.id === 'home' || c.id === 'herd') || this.wind > 0 && !this.homing)) {   // 還沒動手：在崖邊的海上慢慢繞圈等你，不掉高度、不耗力氣
      const near = c.id === 'home', M = this.murmur.c, P = this.kids.post, hd = c.id === 'herd' && P, u = hd ? 220 / (hyp(M.x - P.x, M.z - P.z) || 1) : 0; i.x = lerp(i.x, hd ? this.orbit(M.x + (M.x - P.x) * u, M.z + (M.z - P.z) * u, 80, .3) : near ? this.orbit(this.nest.x - 200, this.nest.z + 60, 110, .2) : this.orbit(this.nest.x - 330, this.nest.z + 150, 190, .12), rest); f.air.y = Math.max(f.air.y, clamp(((hd ? 62 : near ? this.nest.y + 60 : c.id === 'find' ? 230 : 350) - f.pos.y) * .05, -9, 5)); f.stamina = Math.max(f.stamina, f.staminaMax * .9)
    }
    else if (c.hint === 'circle' && f.thermal > .25 && (h > 0 || rest > 0) && this.must !== 'circle') i.x = lerp(i.x, this.orbit(), Math.max(rest, clamp(.45 + h * .6)))
    else if (c.bank) { if (this.quiet > 1) f.air.y = Math.max(f.air.y, 0) }
    else if (k > 0) {
      let x: number | null = null
      if (m && hyp(m.x - f.pos.x, m.z - f.pos.z) > 22) x = clamp(-this.off(m.x, m.z) * 1.5, -1, 1)
      if (c.id === 'dive' && m && !this.fallen && !this.held && this.flock.k.id !== 'starling') { const D = hyp(m.x - f.pos.x, m.z - f.pos.z), H = f.pos.y - m.y; if (H > 24) this.wide = this.wide ? D < H * 1.25 + 25 : D < H * .6; else this.wide = false; if (this.wide) x = clamp(-this.off(2 * f.pos.x - m.x, 2 * f.pos.z - m.z) * 1.5, -1, 1) } else this.wide = false
      if (x !== null) i.x = lerp(i.x, x, k)
      const lk = c.id === 'lift' && !this.waitingKid ? Math.max(rest, clamp((h - .3) * 1.4)) : 0; if (lk > 0) { if (f.stamina < .15) this.puff = true; else if (f.stamina > .6) this.puff = false; i.x = lerp(i.x, .35, lk); i.y = lerp(i.y, this.puff ? .05 : .85, lk); if (h > .45) i.tuck = i.brake = false }   // 要爬高卻放著手：繞著圈自己拍上去
      if (m && !this.chasing && this.must !== 'pull' && (h > .25 || led > .4 || this.idle > 2.4 && !this.mission.goals.some(g => g.id === 'save')) && !i.tuck && (this.marker?.kind !== 'thermal' || m.y - f.pos.y > 25) && f.stamina > .12) { const D = Math.max(hyp(m.x - f.pos.x, m.z - f.pos.z), 30); let y = clamp((Math.atan2(m.y + up + 6 - f.pos.y, D) - Math.asin(clamp(f.vel.y / Math.max(f.speed, 1), -1, 1))) * 2.4, -.5, 1); if (m.y + up - f.pos.y > 14 && f.stamina > .3) y = Math.max(y, .75)   /* 要爬高就確實拍翅，不要慢慢平飛 */; i.y = lerp(i.y, y, Math.max(k * .8, rest)) }
    }
    if (c.id === 'land' && (h > .35 || rest > .2)) { const D = hyp(this.nest.x - f.pos.x, this.nest.z - f.pos.z), e = Math.abs(this.off(this.nest.x, this.nest.z)); if (e < .7 && this.high) i.tuck = true; else if (D < 120 && e < .6 && this.must !== 'brake') i.brake = f.speed > 12.5; else if (D < 95 && e > 1) i.x = lerp(i.x, 0, k) }   // 放手也會自己慢下來停好
    f.calm = 0; if (this.chasing || !(h > 0 || rest > 0 || this.rookie)) { this.guard = 0; return }
    // 前方地勢：沿著現在的航向看三秒
    let top = -1e9; for (const T of TERRAIN_TIMES) { const y = topAt(f.pos.x + f.vel.x * T, f.pos.z + f.vel.z * T) - f.vel.y * T * .25; if (y > top) top = y }
    const V = Math.max(f.speed, 8), down = -f.vel.y, room = f.pos.y - top
    if (down > 6) { const R = Math.max(V * V / 38, V / 1.12), need = R * (1 - Math.sqrt(Math.max(0, 1 - (down / V) ** 2))) + down * .3 + 7; if (room < need && !(this.lock && (this.ttc < .55 && this.lead.y > top + 5 || this.swoop > 0 && this.ttc < 2.4 && this.lead.y > top + 2.5 && room > 3 + down * .35))) this.guard = .45 }
    this.guard = Math.max(0, this.guard - dt); if (this.guard > 0) { if (i.tuck) this.noTuck = 3.5; i.tuck = false; i.y = 1; f.calm = smooth(8, 26, room); return }
    if (!i.tuck && (i.y > -.3 || h > .5) && c.act !== 'drop') { const lift = smooth(34, 10, room) * (c.id === 'home' && hyp(this.nest.x - f.pos.x, this.nest.z - f.pos.z) < 160 ? .5 : 1); if (lift > i.y) i.y = lerp(i.y, lift, Math.min(1, lift * 3)) }
  }
  /** 學會以後又卡住：示範了九秒還沒照做，才自己做一次給玩家看；畫面會同時把那顆鈕按亮。還沒學會的動作絕不代做 */
  private coach(dt: number) {
    if (this.cur.act === 'drop' && this.held && this.above >= 60 - 25 * this.help && this.quiet <= 25 &&
      (this.waive?.k === 'drop' && this.step === this.waive.to || this.knows('drop') && this.input.brake && this.wasBrake && this.stepT > 20 && !this.lesson.length)) {
      if (this.waive?.k === 'drop') this.waive = null
      this.letGo()
      return
    }
    const k = this.teach; if (!k) { this.nag = Math.max(0, this.nag - dt); return }
    if (k !== this.nagK) { this.nagK = k; this.nag = Math.min(this.nag, 1) } if (this.demo > 0 || this.swoop > 0) return
    if (this.lesson.length || this.must || k === 'release' || k === 'releaseBrake' || k === 'sink' || this.quiet > 4 && (k === 'steer' || k === 'pull')) { this.nag = Math.min(this.nag + dt, 4); return }   // 正在學的動作不替他做
    if (this.quiet > 25 && !this.free) return   // 人不在：故事停著等，也不替他按
    if ((this.nag += dt) < (this.cur.id === 'dive' ? this.idle > 5 ? 1.6 : lerp(9, 1.6, this.help) : this.cur.id === 'stoop' ? 3.5 : this.canRing ? 6 : 9)) return; this.nag = Math.min(this.nag, 4)
    if (k === 'tuck') { if (this.cur.id === 'dive' && this.lock) this.swoop = 7; else this.demo = this.chasing ? 2 : 3.6 } else if (k === 'circle' && this.canRing) { if (!this.past('ring')) return; const q = this.ring.near(this); if (q) this.ring.start(this, q) } else if (k === 'steer' || k === 'circle') this.demoX = 1.6; else if (k === 'brake' && this.cur.act === 'drop' && this.held) this.letGo()
  }
  /** 風在帶路、或遊戲替他轉一下：畫面上的搖桿跟著動，看得出是在幫忙。0＝沒有在幫，正負是左右 */
  get nudging() { if (this.guiding) return clamp(-this.lean * 1.6, -.8, .8) || .01; return this.input.x || this.input.y ? 0 : this.demoX > 0 ? .6 : this.wind > 0 && this.homing ? clamp(-this.off(this.nest.x, this.nest.z) * 2.2, -.8, .8) || .01 : 0 }
  /** 收翅鍵該不該亮成按下的樣子（玩家沒按、但正在示範） */
  get pressing() { return (this.demo > 0 || this.swoop > 0) && !this.input.tuck }
  /** 繞著熱氣流中心轉：離中心遠就收緊，太近就放開 */
  private orbit(cx = NaN, cz = 0, R = 42, b = .42) { const f = this.falcon, q = this.canRing && this.ring.near(this) || thermals[0], lean = (f.pos.y - 120) * .1; if (cx !== cx) { cx = q.x + lean; cz = q.z + lean * .16 } const dx = cx - f.pos.x, dz = cz - f.pos.z, d = hyp(dx, dz) || 1, side = Math.sign(dx * -f.vel.z + dz * f.vel.x) || 1, want = Math.atan2(dx, dz) + side * 1.5708 * clamp(1.9 - d / R, 0, 1); return clamp(side * b - wrapPi(want - Math.atan2(f.vel.x, f.vel.z)) * 1.3, -1, 1) }
  /** 停著時能不能再飛：只有真的在交差（回巢、落腳）那一步，停在巢邊才算到家 */ get canGo() { return this.must === 'brake' || this.cur.id === 'land' && this.falcon.pos.y <= this.nest.y - 14 || this.falcon.pos.distanceTo(this.nest) > 20 || this.cur.id !== 'home' && this.cur.id !== 'land' }
  /** 離落腳處還太高：先收翅往下 */ private get high() { const f = this.falcon.pos, D = hyp(this.nest.x - f.x, this.nest.z - f.z); return f.y - this.nest.y > 42 + D * .42 }
  private off(x: number, z: number) { const f = this.falcon; return wrapPi(Math.atan2(x - f.pos.x, z - f.pos.z) - Math.atan2(f.vel.x, f.vel.z)) }
  /** 摔落：不算失敗。暗一下，回到附近的空中，手上的東西和進度都還在 */
  private crash(why: string) { if (this.downT > 0) return; this.attack = null; this.downT = .75; this.falls++; this.st.bumps++; this.chain = 0; this.chainT = 0; this.slow = 0; this.lock = this.cand = null; this.guard = 0; this.emit('crash', why) }
  private recover() {
    if (this.back) { this.back = false; const q = thermals[Math.max(0, this.cur.id === 'reach' ? this.at - 1 : Math.min(this.at, 2))]; this.falcon.pos.set(q.x - 60, 0, q.z - 70); for (const k of this.kids.birds) k.e = Math.max(k.e, .75) }
    const f = this.falcon, m = this.marker?.p ?? this.nest, d = A.set(m.x - f.pos.x, 0, m.z - f.pos.z); if (d.lengthSq() < 400) d.set(-.6, 0, -.8); d.normalize()
    let top = 0; for (let k = -1; k < 9; k++) top = Math.max(top, topAt(f.pos.x + d.x * k * 45, f.pos.z + d.z * k * 45)); f.reset(B.set(f.pos.x, Math.min(top + 95, 700), f.pos.z), d, 17); f.stamina = f.staminaMax * .85; f.invuln = 2.5; this.dive.on = false; this.emit('recover')
  }
  /** 現在該示範的手勢；畫面和自動測試共用同一套判斷。正在學的動作一直示範到做對為止，不會碰一下就收 */
  get teach(): Hint | null {
    if (this.sea || this.airCatch) return null
    if (this.phase !== 'fly' || this.downT > 0 || this.glimT > 0) return null
    if (this.cur.bank) return this.input.tuck ? 'release' : this.input.brake ? 'releaseBrake' : 'steer'
    // 救援時玩家可能跟著示範放開雙手。故事停下來等人時，仍需示範怎麼接回。
    if (this.guiding) return this.quiet < 5 ? null : this.guiding === 'pass' ? this.passHint : 'steer'
    if (this.wind > 0) return this.homing ? null : 'steer'
    const L = this.lesson[0], f = this.falcon, i = this.input, k = L ?? this.must
    if (k === 'brake' && f.perched) return i.brake ? 'releaseBrake' : 'pull'
    if (this.ring.hold && i.tuck && this.held) return 'release'
    // 回巢時一直按收翅：先放開，再依巢的位置轉向。
    if (!L && this.cur.id === 'home' && this.stepT > 2 && i.tuck) return 'release'
    if (!L && this.guard > 0 && !this.chasing && k !== 'steer' && k !== 'tuck') return this.cur.id === 'pick' && this.fallen && i.tuck ? 'release' : 'pull'
    if (k === 'bank') return 'steer'
    if (k === 'pass' && this.mate.has) return this.passHint
    if (k === 'aim' || k === 'repel' || k === 'split') {
      if (i.brake) return 'releaseBrake'
      if (this.attack?.k === k || this.attackReady(k)) return 'tuck'
      if (i.tuck) return 'release'
      const p = k === 'split' ? this.murmur.c : k === 'repel' ? this.eagle.p : this.lock?.p ?? this.flock.c
      return f.pos.y < p.y + 40 ? 'pull' : 'steer'
    }
    if (k && this.open(k) && !(k === 'brake' && !L && (this.nd > 240 || Math.abs(this.off(this.nest.x, this.nest.z)) > .9 && !f.perched))) { if (k !== 'sprint' && k !== 'pass') { if (k === 'drop') return i.brake ? 'releaseBrake' : 'brake'; if (k === 'fling') return this.input.tuck ? 'release' : 'tuck'; if (k !== 'herd') return k; const c = this.murmur.c; if (f.pos.y - c.y > 62 && hyp(c.x - f.pos.x, c.z - f.pos.z) < 260) return 'sink'; return this.driving || this.quiet >= 4 || Math.abs(this.lean) > .3 ? 'steer' : null } if (k === 'sprint' && f.stamina > .2) return 'tuck' }
    const t = this.cue; if (t) return t
    // 手放開四秒，或一直在推、在按，卻五秒沒有更靠近：再示範一次，指著要去的方向
    const dull = this.quiet >= 4; if (!dull && this.lag < 5 || this.demo > 0 || this.swoop > 0 || this.demoX > 0) return null
    if (f.perched) return this.canGo ? 'pull' : null; if (this.ring.on) return !dull && this.toCore() > .3 ? null : 'ring'
    const p = this.toward; if (p && !this.chasing) { const D = hyp(p.x - f.pos.x, p.z - f.pos.z), H = p.y - f.pos.y; if (H > 25 && D < H * 5) return dull || i.y < .3 ? 'pull' : null; if (H < -60 && D < -H * 2.5 && LOW.has(this.cur.id)) return dull || i.y > -.3 ? 'sink' : null }
    return dull || Math.abs(this.lean) > .35 ? 'steer' : null
  }
  /** 還沒卡住也該提醒的：這一步眼前就要做的動作 */
  private get cue(): Hint | null {
    const f = this.falcon, i = this.input, id = this.cur.id, h = this.cur.hint; if (this.ring.hold && i.tuck && this.stepT > 1.2) return 'release'
    if (h === 'steer') return Math.abs(i.x) > .4 ? null : 'steer'
    if (h === 'orbit') return this.ring.on ? id === 'reach' && this.ring.t > 6 && this.quiet < 25 && !i.tuck ? 'tuck' : null : !this.canRing || !this.ring.near(this) ? null : 'circle'
    if (h === 'land' && this.high) return i.tuck || Math.abs(this.off(this.nest.x, this.nest.z)) > .7 ? null : 'tuck'
    if (h === 'land') return this.stepT > 2 && f.pos.distanceTo(this.nest) < 170 && f.speed > 15 && !i.brake ? 'brake' : null
    if (id === 'sail' || id === 'break') return this.ring.on && !i.tuck ? 'tuck' : null
    if (h === 'circle') return f.thermal > .4 && Math.abs(i.x) < .25 ? 'circle' : null
    if (h === 'tuck') return i.tuck ? null : 'tuck'
    if (id === 'lift' && this.waitingKid) return i.tuck ? 'release' : 'brake'
    if (id === 'lift' && this.above <= this.liftHeight) return i.brake ? 'releaseBrake' : i.y > .4 ? null : 'pull'
    if (id === 'pick' && this.fallen && i.tuck && this.stepT > .4) return 'release'   // 打下來以後要把手放開，才接得到
    if (id === 'pass' && this.mate.has && f.pos.y > this.mate.p.y - 1 && hyp(this.mate.p.x - f.pos.x, this.mate.p.z - f.pos.z) < 70) return i.y < -.3 ? null : 'sink'
    if (id === 'herd' && f.pos.y - this.murmur.c.y > 70 && hyp(this.murmur.c.x - f.pos.x, this.murmur.c.z - f.pos.z) < 260) return i.y < -.3 ? null : 'sink'
    if (this.chasing) return f.stamina > .5 && f.pos.distanceTo(this.runner.q.p) > 30 && !i.tuck ? 'tuck' : null
    if (this.cur.act === 'drop' && this.held) return i.brake ? 'releaseBrake' : 'brake'
    if (!i.tuck && (this.rookie || this.lag > 5 || this.quiet >= 4)) {
      if (this.eagleLock && f.pos.y > this.eagle.p.y + 34 && this.aimed(this.eagle.p)) return 'tuck'
      if (id === 'dive' && this.lock && f.pos.y > this.lock.p.y + (this.lock.k === 'duck' ? 58 - 25 * this.help : this.lock.k === 'starling' ? 6 : 26) && this.aimed(this.lock.p)) return 'tuck'
      if (id === 'split' && f.pos.y > this.murmur.c.y + 35 && this.aimed(this.murmur.c)) return 'tuck'
    }
    return null
  }
  /** 還不熟：抓到的獵物還少，或這一章正不順 */
  get rookie() { return this.help > .2 || this.save.prey < 4 || this.mi === 3 && !this.save.done }
  private aimed(p: THREE.Vector3, k = 1) { const f = this.falcon.pos, d = hyp(p.x - f.x, p.z - f.z); const h = f.y - p.y; return Math.abs(this.off(p.x, p.z)) < .5 * k && d < h * 2.8 * k + 30 && d > h * .5 }

  // ---------- 貼樹冠：高度自動跟著樹冠起伏，左右閃高樹交給玩家 ----------
  private roofAhead = (t: number) => { const f = this.falcon; return roofAt(f.pos.x + f.vel.x * t, f.pos.z + f.vel.z * t) }
  private hug(i: Input, dt: number) {
    if (this.runner.city) { this.alley(i, dt); return }
    const f = this.falcon, r = this.runner, q = r.q, V = Math.max(f.speed, 12); this.soft = Math.min(1, this.soft + dt)
    i.sprint = i.tuck; i.tuck = false; const L = this.roofAhead
    const H = Math.max(L(.1) - 1, L(.45), L(.9), L(1.4) - 2) + 5.2 + (i.y > 0 ? i.y * 13 : i.y * 5); i.hug = Math.atan2(H - f.pos.y, V * lerp(1.6, .85, this.soft))
    const d = f.pos.distanceTo(q.p), c = B.copy(q.p).sub(f.pos).normalize().dot(A.copy(f.vel).normalize())
    if (d < 36 && c > .75) { f.aim = this.aimVector.copy(q.p).addScaledVector(q.v, Math.min(d / V, .8)).sub(f.pos); f.aimK = (r.tired ? .62 : .26) * smooth(36, 9, d) * smooth(.75, .95, c) }
    if (d < (r.tired ? 3.0 : 1.9) + 4 * r.give + V * dt && f.speed > 13 && !r.shy) {
      if (!r.tired) this.style('直接擒住', 160); q.st = 'held'; q.limp = 1; this.held = q; this.ring.hold = this.input.tuck; this.demo = 0; r.on = r.run = false; this.st.hits++; this.count('runner'); this.freeze = .05; this.emit('grab'); this.emit('caught')
    } else if (r.lost > 4.5) { r.off(); this.st.miss++; this.emit('runnerLost'); this.goto('seek') }
  }
  /** 樓間：高度跟著牠，轉彎和衝刺交給你 */
  private alley(i: Input, dt: number) {
    const f = this.falcon, r = this.runner, q = r.q, V = Math.max(f.speed, 12); this.soft = Math.min(1, this.soft + dt); i.sprint = i.tuck; i.tuck = false
    i.hug = Math.atan2(q.p.y + 1.4 + i.y * 6 - f.pos.y, V * lerp(1.6, .9, this.soft))
    // 順著牠飛過的街角走：放手也會自己轉彎，推了就聽你的
    { const g = r.lead(f.pos), rest = smooth(1, 2.4, this.idle); i.x = lerp(i.x, clamp(-this.off(g[0], g[1]) * 1.9, -1, 1), Math.max(rest, .34 + .5 * this.help)) }
    const d = f.pos.distanceTo(q.p), c = B.copy(q.p).sub(f.pos).normalize().dot(A.copy(f.vel).normalize())
    if (d < 44 && c > .5 && r.seen(f.pos)) { f.aim = this.aimVector.copy(q.p).addScaledVector(q.v, Math.min(d / V, .7)).sub(f.pos); f.aimK = ((r.tired ? .66 : .36) + .3 * this.help) * smooth(44, 12, d) * smooth(.5, .9, c) }
    if (d < (r.tired ? 3.2 : 2) + 4 * r.give + V * dt && f.speed > 11 && !r.shy) { if (!r.tired) this.style('直接擒住', 160); q.st = 'held'; q.limp = 1; this.held = q; this.ring.hold = this.input.tuck; this.demo = 0; r.on = r.run = false; this.st.hits++; this.count('city'); this.freeze = .05; this.emit('grab'); this.emit('caught') }
    else if (r.lost > 5.5) { r.off(); this.st.miss++; this.emit('runnerLost'); this.goto('seek') }
  }
  // ---------- 花式：低空拉起、掠水、貼樹、破風 ----------
  private tricks(dt: number) {
    const f = this.falcon, V = f.speed, D = this.dive, S = this.st, water = heightAt(f.pos.x, f.pos.z) < 0
    if (f.tuck > .5 && f.vel.y < -22) { if (!D.on) { D.on = true; D.y0 = f.pos.y; D.min = 99; D.top = 0 } D.top = Math.max(D.top, V) }
    if (D.on) { D.min = Math.min(D.min, f.agl); if (f.vel.y > -4) { D.on = false; if (D.min < 15 && D.top > 40) { S.low++; this.style('低空拉起', 60 + Math.round((15 - D.min) * 4)) } } else if (V < 18) D.on = false }
    if (V > 83.4 && !this.fast) { this.fast = true; this.style('時速三百', 80) } else if (V < 50) this.fast = false
    this.skimT = water && f.agl < 3 && V > 19 ? this.skimT + dt : 0; if (this.skimT > .9) { this.skimT = -4; S.skim++; this.count('skim'); this.style('掠水', 40) }
    // 樹冠碰撞
    this.brushT -= dt; this.threadT -= dt; const c = f.agl < 32 && !f.perched ? canopy(f.pos.x, f.pos.y, f.pos.z) : null; this.leaves = c?.deep ?? 0; this.near2 = c?.gap ?? 99
    if (c && c.deep > 0) { f.brush(c.deep * (this.chasing ? .8 : 1), dt); if (this.brushT <= 0) { S.bumps++; this.chain = 0; this.chainT = 0; this.emit('leaves') } this.brushT = .8; this.threadT = 1.4 }
    else if (c && c.gap < 1.5 && V > 21 && this.threadT <= 0) { this.threadT = 1.3; this.style('貼樹掠過', 20) }
  }

  // ---------- 鎖定、提前量、擊落 ----------
  private locking(dt: number, i: Input) {
    const f = this.falcon, dir = A.copy(f.vel).normalize(), can = !!this.cur.hunt && !this.cur.wait?.(this) && !this.held && !this.fallen
    f.aim = null; f.aimK = 0; this.eagleLock = false; this.ttc = 99
    if (this.fallen && !i.tuck) {       // 撿獵物：大致對準就幫忙帶過去，專心控制高度與速度即可
      const q = this.fallen, L = C.copy(q.p).sub(f.pos); L.y += q.st === 'down' ? 3 : .6; const d = L.length(); L.addScaledVector(q.v, Math.min(d / Math.max(f.speed, 8), 2)).addScaledVector(f.wind, -Math.min(d / Math.max(f.speed, 8), 2)); const c = B.copy(L).normalize().dot(dir)
      if (d < 120 && c > .4) { f.aim = this.aimVector.copy(L); f.aimK = .76 * smooth(.4, .8, c) }
    }
    if (this.mission.raid && this.cur.id === 'eagle' && this.eagle.mode !== 'off' && this.eagle.mode !== 'leave' && this.eagle.hp > 0) { this.track(this.eagle.p, this.eagle.v, dt, i, .55, this.rookie ? 1 : .65); this.eagleLock = this.lockDist < 420 && B.copy(this.eagle.p).sub(f.pos).normalize().dot(dir) > .55; return }
    if (this.cur.id === 'split' && i.tuck && f.tuck > .3) {   // 俯衝鳥群：稍微幫忙對準最密的地方
      const L = C.copy(this.murmur.c).sub(f.pos), T = L.length() / Math.max(f.speed, 28); L.addScaledVector(this.murmur.v, T).addScaledVector(f.wind, -T); const c = B.copy(L).normalize().dot(dir); if (c > .3) { f.aim = this.aimVector.copy(L); f.aimK = .5 * smooth(.3, .8, c) }
    }
    if (!can) { this.lock = this.cand = null; return }
    const K = this.flock.k
    if (this.lock) {
      const q = this.lock; B.copy(q.p).sub(f.pos); const d = B.length(), c = B.divideScalar(d).dot(dir)
      if (q.hide || q.st === 'fall' || q.st === 'gone' || q.st === 'held' || d > 640) { this.lock = null; return }
      this.missT = c < .1 ? this.missT + dt : q.p.y > f.pos.y + 25 && d > 90 ? this.missT + dt * .4 : 0; if (this.missT > 1.1) { this.lock = null; this.missT = 0; this.emit('lostLock'); return }
      this.track(q.p, q.v, dt, i, lerp(.50, .62, smooth(.6, .85, this.mission.easy)) + .3 * this.help, q.st === 'stray' || q.st === 'driven' || q.st === 'flee' && q.id < K.stray ? 1 : .8)
      // 擊中判定：與獵物的相對軌跡最近距離
      const closing = C.copy(f.vel).sub(q.v).length()
      if (d < K.hit * (1 + this.help) + closing * dt) {
        if (!this.past('aim') && this.attack?.k !== 'aim' && (this.cur.learn === 'aim' || this.cur.id === 'seek' && this.mission.steps[this.step + 1]?.learn === 'aim')) return
        if (closing > (K.id === 'starling' ? 5 : 13 - 6 * this.help) && f.speed > K.need * (1 - .4 * this.help)) { this.strike(q, closing) } else if (d < 1.4) { q.alert = 2; q.st = 'flee'; q.t = 0; q.cool = 0; this.lock = null; this.st.miss++; this.emit('tooSlow', { need: K.need * (1 - .4 * this.help), closing: f.speed > K.need * (1 - .4 * this.help) }); this.slow = 0 }
      } else if (d > this.near + 2 && this.near < 9 && c < 0) { if (this.missC <= 0) { this.st.miss++; this.emit('miss') } this.missC = 4; this.slow = 0; this.near = 1e9 } else this.near = c > 0 ? d : Math.min(this.near, d)
      return
    }
    // 尋找目標：視線錐內、比自己低、優先落單
    let best: Pigeon | null = null, bs = 1.0
    if (f.pos.distanceTo(this.flock.c) < 640) for (const q of this.flock.birds) {
      if (q.hide || q.st === 'fall' || q.st === 'down' || q.st === 'gone' || q.st === 'held') continue
      B.copy(q.p).sub(f.pos); const d = B.length(), c = B.divideScalar(d).dot(dir); if (d > 520 || c < lerp(.42, .1, this.help)) continue
      const s = Math.acos(c) + d / 900 - (q.st === 'driven' ? .8 : q.st === 'stray' || K.id === 'starling' ? .42 : 0) + (q.p.y > f.pos.y ? .4 : 0); if (s < bs) { bs = s; best = q }
    }
    if (best !== this.cand) { if (!best || !this.cand || this.candT > .25) { this.cand = best; this.candT = 0 } } else if (best) { this.candT += dt; if (this.candT > (best.st === 'driven' || K.id === 'starling' ? .2 : .45)) { this.lock = best; this.near = 1e9; this.missT = 0; this.emit('lock', best) } }
  }
  private track(p: THREE.Vector3, v: THREE.Vector3, dt: number, i: Input, k: number, easy: number) {
    const f = this.falcon; B.copy(p).sub(f.pos); const d = this.lockDist = B.length(), V = Math.max(f.speed, i.tuck ? 42 : 24)
    // 解攔截時間 |r + vτ| = Vτ（扣掉風的影響：用地速差）
    let tau = d / V; for (let n = 0; n < 4; n++) tau = C.copy(B).addScaledVector(v, tau).length() / V
    this.lead.copy(p).addScaledVector(v, Math.min(tau, 3)); const closing = -C.copy(v).sub(f.vel).dot(B) / d; this.ttc = closing > 2 ? d / closing : 99
    const L = C.copy(this.lead).sub(f.pos).addScaledVector(f.wind, -Math.min(tau, 3)), ang = this.aimVector.copy(L).normalize().dot(A.copy(f.air).normalize())
    if (f.tuck > .35 && i.tuck) {
      f.aim = this.aimVector.copy(L); f.aimK = Math.min(.92, k * easy * smooth(.55, .93, ang) * smooth(520, 260, d) + this.help * .7 * smooth(.3, .8, ang) * smooth(300, 160, d))
      if (this.swoop > 0) f.aimK = Math.max(f.aimK, .92 * smooth(.1, .5, ang))
      if (this.ttc < .85 && closing > 19 && ang > .9 && this.slow <= 0 && this.near > 25) { this.slow = 1.7; this.near = 24; this.emit('slowmo') }
    } else if (d > 60 && !i.tuck) this.near = 1e9
    void dt
  }
  private strike(q: Pigeon, closing: number) { this.hitLesson('aim'); this.flub = 0;
    const f = this.falcon, drop = this.dive.on ? this.dive.y0 - f.pos.y : 0; q.st = 'fall'; q.t = 0; q.v.lerp(f.vel, .16); q.v.y = Math.min(q.v.y, -2); this.lock = this.cand = null; this.fallen = q; this.slow = Math.max(this.slow, .6); this.freeze = .085; this.near = 1e9; this.st.hits++; f.invuln = .6
    this.emit('hit', { p: q.p.clone(), v: q.v.clone(), kmh: this.kmh, closing, k: q.k })
    if (drop > 220) this.style('高空一擊', 80); if (this.st.miss === 0) this.style('一擊即中', 60)
  }
  private prey(dt: number) {
    const f = this.falcon, q = this.fallen
    if (this.held) { this.held.p.copy(f.pos); this.held.p.y -= .25; f.carry = 1; return }
    f.carry = 0; if (!q) return
    if (q.st === 'gone' || q.st === 'held') { this.fallen = null; return }
    // 初次交接先讓伴侶撿起，不能搶在牠之前直接回巢。
    if (!this.past('pass') && (this.cur.id === 'pass' || this.cur.id === 'dive' && this.mission.steps[this.step + 1]?.id === 'pass')) return
    if (this.cur.id === 'pick' && this.input.tuck && (this.help < .5 || this.stepT < 45)) return   // 收著翅膀伸不出腳：放手才接得到（畫面上正在示範放手）
    const d = f.pos.distanceTo(q.p), r = q.st === 'down' ? 9 : 3.9
    if (d < r + f.speed * dt && q.t > .45 && f.speed < 60) { if (q.st === 'fall') { if (q.id >= 200 || this.mate.mode !== 'off') { this.count('pass'); this.style('空中接食', 100) } else this.style('半空接住', 50) } q.st = 'held'; q.limp = 1; this.held = q; this.fallen = null; this.emit('grab') }
  }
  /** 餵食與任務結束 */
  arrive() {
    this.ring.on = false; this.kids.post = null
    const f = this.falcon; this.phase = 'nest'; this.phaseT = this.wind = 0; this.landed = true; f.perched = true; f.air.set(0, 0, 0); f.vel.set(0, 0, 0); f.stamina = f.staminaMax; f.tuck = f.flapping = 0; this.slow = 0
    const fed = !!this.held, freshFood = fed && this.held !== this.counted, kind = this.held?.k ?? 'pigeon'
    if (this.held) {
      // 回巢動畫也會存檔。接續同一個回巢檢查點，不能重複計入同一隻獵物。
      const current = this.continueFlight(this.mi)
      const at = current?.s === this.step ? current : undefined
      if (freshFood) { this.save.prey++; this.count(kind) }
      if (at) at.fed = true
      this.counted = null
      this.held.st = 'gone'; this.held.hide = true; this.held.t = 0; this.held = null; f.carry = 0; this.delivered++; this.food = clamp(this.food + .42)
    }
    if (this.eagle.mode === 'steal') this.eagle.mode = 'leave', this.eagle.t = 0
    if (this.crows.mode === 'mob') this.crows.mode = 'leave', this.crows.t = 0
    const news = this.free && freshFood ? grow(this.save, 1).news : []; const fe = collect(this.save); this.emit('nest', { fed, news, fe, kind })
    // 巡航抵達就結清，餵食和日出只負責展示。背景回收前的 nest 事件會存下完整進度。
    if (this.cruise && this.missionComplete && !this.res) this.finish()
  }
  get missionComplete() { return this.phase === 'nest' && !this.free && (this.step >= this.mission.steps.length - 1 || !!this.cruise && this.mi === 0 && this.step >= 2) }
  /** 巢穴畫面結束後呼叫：接著飛、或結算 */
  leaveNest() {
    if (this.phase !== 'nest') return
    if (this.missionComplete) {
      if (!this.res) this.finish()
      this.phaseT = 0
      this.phase = this.mi === 3 || this.mi === 7 || this.mi === 11 ? 'outro' : 'result'
      this.applyUpgrades(); this.emit('complete', this.mission)
      return
    }
    this.phase = 'fly'; this.phaseT = 0; this.landed = false; const f = this.falcon; f.perched = false; this.flock.off(); this.mate.has = null
    const h = this.mission.home; if (h) f.reset(new V3(h.p[0] + Math.sin(h.yaw) * 14, h.p[1] + 5, h.p[2] + Math.cos(h.yaw) * 14), new V3(Math.sin(h.yaw), .05, Math.cos(h.yaw)), 14); else f.reset(this.nest.clone().add(new V3(-14, 9, 0)), new V3(-.62, .10, -.78), 14); f.flapping = 1; if (this.kids.n) this.kids.spawn(this.kids.n, this.nest)
    this.step = this.free ? 0 : this.step + 1; this.enter(); this.cruise?.begin(); this.emit('takeoff')
  }
  /** 結算：星等、分數、成長點數、羽毛 */
  finish() {
    if (this.res) return
    const s = this.save, m = this.mission, i = this.mi; this.phaseT = 0
    let bits = 1; m.goals.forEach((g, n) => { if (g.ok(this)) bits |= 2 << n })
    if (this.cruise && this.cruise.assists) bits = 1
    const score = Math.round(300 + this.st.style + this.topSpeed * 3.6 + Math.max(0, m.par * 1.4 - this.t0) * 1.5); let old = 0, best = 0, pts = 0
    if (this.daily && this.plan) {
      const T = dayOf(s, this.plan.key); old = T.bits | s.hist[T.k]; best = T.best; if (!old) { s.days++; pts++ } T.bits |= bits; T.best = Math.max(best, score); T.n++; s.hist[T.k] = (s.hist[T.k] ?? 0) | T.bits
      const ks = Object.keys(s.hist).sort(); while (ks.length > 60) delete s.hist[ks.shift()!]
    } else { old = s.stars[i] ?? 0; best = s.cnt['m' + i] ?? 0; if (!old) pts++; s.stars[i] = old | bits; s.cnt['m' + i] = Math.max(best, score); s.stage = Math.max(s.stage, i + 1); s.mission = Math.max(s.mission, i + 1); if (i === 3 && !s.done) { s.done = true; if (!s.fam.length) for (let n = 0; n < 3; n++) s.fam.push({ n, y: 0 }) } }
    const fresh = bits & ~old; for (let n = 0; n < 3; n++) if (fresh >> n & 1) pts++
    if (this.sea) this.count('edge', this.st.hits)
    if (m.festival && !this.daily) s.cnt.festival = Math.max(s.cnt.festival || 0, m.festival)
    if (m.catchRun) this.count('talon', this.st.hits)
    s.top = Math.max(s.top, score); const g = grow(s, pts), feathers = collect(s)
    if (s.at?.i === i) s.at = undefined
    if (this.daily && s.flights?.daily?.key === this.flightKey(i)) delete s.flights.daily
    this.res = { bits, fresh, score, best, record: score > best, pts, ...g, feathers }
  }
}
const A = new V3(), B = new V3(), C = new V3(), D0 = new V3()
