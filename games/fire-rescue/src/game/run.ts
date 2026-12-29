// 一次出勤：玩家、水帶、門窗、受困者、事件、檢查點、任務進度
import { Guidance, type Destination } from './guidance.ts'
import * as THREE from 'three'
import type { MissionDef } from '../missions.ts'
import type { Door, VictimDef } from '../sim/level.ts'
import { LYING, Person, type Who } from '../render/people.ts'
import { Trail } from '../render/trail.ts'
import { K } from '../render/fx.ts'
import type { ViewModel, Pose } from '../render/viewmodel.ts'
import { World } from './world.ts'
import { opOf, type Op, type OAct } from './ops.ts'
import { Drag, Hose } from './hose.ts'
import { Player, gearOf, type Gear } from './player.ts'
import { Ahead, Auto, find, type Grid } from './auto.ts'
import { view } from './screen.ts'
import { type Demo, FIRST, hold, IDLE, NEW, tap, type Coach } from './coach.ts'
import { buzz, pinOf, type Hud, type Act, type Pin, type VicIcon } from './hud.ts'
import { C, FUEL } from '../sim/level.ts'
import type { Sound } from './audio.ts'
import type { Input } from './input.ts'
import { Pipes, readPipes, joinPipes } from './pipes.ts'
import { count, keep, resync, store, type Save } from './save.ts'
import { has } from './meta.ts'
export interface Vic { d: VictimDef; who: Who; p: Person; x: number; z: number; state: 'wait' | 'carried' | 'safe' | 'lost'; life: number; max: number; seen: boolean; cryT: number; bonus: boolean; yaw: number; /** 剛被放下：先別又自動抱起來 */ hush?: number; /** 救出來以後待在誰身邊、離地多高（在阿嬤腿上） */ by?: Person; up?: number }
export interface Result { ok: boolean; why: string; time: number; saved: string[]; who: Who[]; people: number; pets: number; all: boolean; water: number; stars: number; m: MissionDef; air: number; heat: number; bd: number; left: number; snaps?: number; wet?: number }
const OPI = new Set(['hook', 'winch', 'valve', 'pumpT', 'wave', 'siphon', 'cord', 'fan'])
export interface Host { guide?: Guidance; hud: Hud; audio: Sound; input: Input; save: Save; vm: ViewModel; end(r: Result): void; settle?(r: Result): void; /** 教學的手（測試時沒有） */ coach?: Coach }
export const whoOf = (v: VictimDef): Who => (v.kind === 'cat' ? 'cat' : v.kind === 'dog' ? (v.look ? 'shiba' : 'dog') : v.kind === 'child' ? (v.look ? 'girl' : 'kid') : (['ama', 'agong', 'man', 'worker', 'clerk', 'guard', 'boss', 'hiker', 'driver'] as Who[])[v.kind === 'elder' ? v.look ?? 0 : [2, 2, 3, 4, 5, 6, 7, 8][v.look ?? 0]])
/* 每格問好幾次：共用同一個結果陣列，呼叫端要馬上拆開用 */ const F2: [number, number] = [0, 0]
const FACE = (o: { x: number; z: number }, p: Player) => { const dx = o.x - p.x, dz = o.z - p.z, d = Math.hypot(dx, dz) || 1; F2[0] = d; F2[1] = (-Math.sin(p.yaw) * dx - Math.cos(p.yaw) * dz) / d; return F2 }
/** 這顆鈕在教學裡叫什麼：圖示一樣、做法不同的（拿鉤子是點、扣上是按住）分開記 */
const LESSON = new Set(['phook', 'pclip', 'pvalve']), lessonId = (a: Act) => 'a_' + (LESSON.has(a.id) ? a.id : a.icon)
export class Run {
  m: MissionDef; w: World; h: Host; p: Player; hose: Hose; gear: Gear; vics: Vic[]; npc: Person[] = []; t = 0; over = 0; done = false; tic = false; ticK = 0; mask = 0; felt = new Map<number, number>(); carry: Vic | null = null; hold = 0; private holdId = ''; axeT = 0; private hitAt = 0; private hit: (() => void) | null = null; flash = 0; fade = 1; evacT = -1; evac = false; private jets: { x: number; z: number; dx: number; dz: number; t: number }[] = []; private snap: unknown = null; hasSnap = false; private said = new Set<string>(); private tutS = 0; private tutT = 0; private oilCd = 0; falling = 0; steamA = 0; wetV = 0; retries = 0; bottle = 0; private dry = 0; onDeliver: (v: Vic) => void = () => {}; paused = false; tutorial: boolean; dmg = 0; carryMesh: THREE.Object3D | null = null; /** 城外篇的動作 */ op: Op | null = null
  pipes?: Pipes
  // 同局才續接。別頁通關或重開後，舊盤的點擊不帶入新盤。
  syncPipes() {
    const p=this.pipes, {save,coach}=this.h
    if (!p || this.done) return false
    resync(save)
    const round=p.state.round
    if (save.pipes) {
      p.state=joinPipes(p.state,save.pipes)
      const elapsed=p.state.ms!/1000
      this.t=round===p.state.round ? Math.max(this.t,elapsed) : elapsed
      p.paint()
      if (round!==p.state.round) { coach?.none(); p.idle=5; return false }
    }
    return true
  }
  savePipes() {
    const p=this.pipes
    if (!p || this.done) return
    p.state.ms=Math.round(this.t*1000)
    p.state.time=Math.floor(p.state.ms/1000)
    this.h.save.pipes=structuredClone(p.state)
    store(this.h.save)
  }
  pipeSteps(j:number){this.h.guide?.steps(['straight',[2,3,5,6].includes(j)?'elbow':'pipe','heat'],1)}
  turnPipe(i:number,manual=true) {
    const p=this.pipes, {save,coach,audio}=this.h
    if (!p || !this.syncPipes()) return
    if (!p.turn(i)) { coach?.fumble('pipe'); this.h.guide?.miss(); return }
    if(p.next!==undefined)this.pipeSteps(p.next)
    this.h.guide?.success(!p.state.left[i]?'pipe':'',manual)
    coach?.none()
    if (!p.state.left[i] && !this.h.guide) { if(manual)coach?.did('pipe'); audio.ok() }
    if (p.next===undefined) {
      // 學會操作的回呼也會存檔，發獎前再確認這局仍有效。
      resync(save)
      if (save.pipes && save.pipes.round!==p.state.round) { this.syncPipes(); return }
      this.t=Math.round(Math.max(this.t,(save.pipes?.ms??0)/1000)*1000)/1000
      save.pipes=readPipes({round:p.state.round+1,left:[],time:0})
      this.finish(true)
    } else {
      this.savePipes()
    }
  }
  private readonly appliances: MissionDef['level']['props']
  constructor(m: MissionDef, w: World, h: Host) {
    if (m.id==='pipes') { this.pipes=new Pipes(h.save.pipes); this.t=this.pipes.state.ms!/1000 }
    this.appliances = m.level.props.filter(g => g.t === 'gas' || g.t === 'stove')
    this.m = m; this.w = w; this.h = h; const S = h.save, cond = (m as { cond?: string }).cond; this.gear = gearOf(S.up); this.gear.air *= (has(S, 4) ? 1.15 : 1) * (cond === 'oldtank' ? 0.72 : 1); this.gear.refill = has(S, 2) ? 2 : 1; this.rookie = m.id === 'kitchen' && !S.best.kitchen?.stars; this.newbie = !S.best['date' in m ? 'warehouse' : m.id]?.stars; this.firstRun = !('date' in m) && this.newbie; if (this.firstRun) {
      this.gear.air *= 2
      if (m.evac) w.sim.growth *= 0.55
      if (m.id === 'park' || m.id === 'tunnel') this.gear.heat *= 2
    }
    if (this.rookie) this.gear.heat *= 1.4; this.gear.press = cond === 'lowwater' ? 0.55 : 1; w.lampK = has(S, 1) ? 1.35 : 1; this.p = new Player(w.sim, this.gear); this.tutorial = !h.save.seen.tut
    const s: [number, number, number] = w.street ? ('hose' in w.street ? w.street.hose : [w.street.road.park + 0.12, 1.18, w.street.road.z - 1.32]) : [0.72, 0.95, w.sim.L.def.spawn.z + 1.2]; this.hose = new Hose(w.sim, w.pool, s, m.hose + this.gear.hose, this.gear.pump); this.hose.leak = this.gear.press!; w.scene.add(this.hose.mesh); this.layHose()
    this.vics = m.level.victims.map((d) => { const who = whoOf(d), p = new Person(who); p.g.position.set(d.x, 0, d.z); const yaw = ((d.r ?? 0) * Math.PI) / 180; p.g.rotation.y = yaw; w.scene.add(p.g); return { d, who, p, x: d.x, z: d.z, state: 'wait', life: (d.life ?? 300) * (has(S, 3) ? 1.15 : 1), max: (d.life ?? 300) * (has(S, 3) ? 1.15 : 1), seen: false, cryT: 3 + Math.random() * 4, bonus: d.kind === 'cat' || d.kind === 'dog', yaw } })
    // 步行時工具固定在原位，危險時再發光提示。
    h.hud.have('fog', true); h.hud.have('cr', true); h.hud.have('tic', true)
    const sp = m.level.spawn; const N: [Who, number, number, number][] = m.street === 'stair' ? [['medic', sp.x - 0.35, sp.z - 1.9, 0.9]] : 'npc' in w.street! ? w.street.npc : [['medic', w.street!.road.park - 5.6, w.street!.road.z - 1.9, 2.9], ['ff', w.street!.road.park - 1.2, w.street!.road.z - 2.1, 3.3]]; for (const [who, x, z, r] of N) { const p = new Person(who); p.g.position.set(x, 0, z); p.g.rotation.y = r; w.scene.add(p.g); this.npc.push(p) }
    if(h.guide)h.guide.trail=this.trail.light()
    w.scene.add(this.trail.m); w.cam.add(h.vm.root); this.hose.onSteam = (k) => (this.steamA = Math.min(1.4, this.steamA + k * 0.8)); this.p.onStep = (k) => h.audio.step(k); w.cam.fov = 60; w.resize(); this.op = opOf(m, this); this.save()
  }
  private layHose() { const p = this.p, s = this.hose.start; this.hose.pick(); this.hose.path = [[s[0], s[2]]]; const n = Math.ceil(Math.hypot(p.x - s[0], p.z - s[2]) / 0.4); for (let i = 1; i <= n; i++) this.hose.path.push([s[0] + ((p.x - s[0]) * i) / n, s[2] + ((p.z - s[2]) * i) / n]); this.hose.len = 0; this.hose.press = 1 }
  // ── 檢查點 ──
  save() { if (this.done) return; this.snap = { s: this.w.sim.snapshot(), t: this.t, p: { x: this.p.x, z: this.p.z, yaw: this.p.yaw }, v: this.vics.map((v) => ({ x: v.x, z: v.z, state: v.state === 'carried' ? 'wait' : v.state, life: v.life, seen: v.seen })), evac: this.evac, evacT: this.evacT, said: [...this.said], op: this.op?.save() } }
  cancelGesture() {
    this.pulled1 = false; this.hold = this.lookT = 0; this.holdId = ''
    this.dropN = this.h.input.dropped; this.lookN = this.h.input.looked
    this.op?.cancelGesture()
  }
  restore() {
    this.cancelGesture()
    this.undoT = this.jetT = this.coolT = this.axeT = this.hitAt = this.h.vm.swing = 0; this.hit = null
    this.cool = null; this.hotOut = false
    const q = this.snap as { s: ReturnType<World['sim']['snapshot']>; t: number; p: { x: number; z: number; yaw: number }; v: { x: number; z: number; state: Vic['state']; life: number; seen: boolean }[]; evac: boolean; evacT: number; said: string[]; op?: unknown }; this.w.sim.restore(q.s); this.t = q.t; const p = new Player(this.w.sim, this.gear); p.x = q.p.x; p.z = q.p.z; p.yaw = q.p.yaw; p.onStep = this.p.onStep; this.p = p; this.vics.forEach((v, i) => { const s = q.v[i]; v.x = s.x; v.z = s.z; v.hush = 0; v.state = s.state; v.life = Math.max(s.life, v.max * 0.35); v.seen = s.seen; if (v.state !== 'safe') { v.up = 0; v.by = undefined } v.p.g.visible = true; v.p.g.position.set(v.x, v.up ?? 0, v.z); v.p.g.scale.setScalar(v.up ? 1.2 : 1) }); this.trots = []; this.gaze = 0; this.evac = q.evac; /* 沒逃出來過的，每次多給十五秒 */ this.evacT = q.evacT < 0 ? -1 : Math.max(q.evacT, 45) + 15 * Math.min(3, this.retries + 1); this.said = new Set(q.said)
    this.target=this.firePoint=undefined;this.flowing=this.ownJet=this.ownWork=false;this.work='';this.travel=0
    if(this.h.guide){this.h.input.guideRoot?.remove?.();this.h.guide=new Guidance(this.h);this.h.guide.trail=this.trail.light()}
    this.carry = null; this.setCarry(null); this.done = false; this.outed = false; this.over = 0; this.falling = 0; this.flash = 0; this.jets = []; this.dry = 0; this.felt.clear(); this.tic = false; this.fade = 1; this.w.pool.list = []; this.hose.drops = []; this.w.view.panes.forEach((m, i) => (m.visible = !this.w.sim.L.wins[i].broken)); this.w.st.update(1); this.layHose(); this.op?.restore(q.op as never); /* 失敗前要去的地方、走到一半的路、開到一半的門都不算了，不然標記和手會指著舊的 */ this.auto.stop(); this.way = this.who = null; this.wayT = this.hotT = this.flameT = this.homeT = this.homeP = this.footT = 0; this.hotC = -1; this.flameOn = this.led = this.foot = false; this.hereR = -9; this.eyed.clear(); this.risky.clear(); this.openT = this.hold = this.pushT = this.gateT = this.leaveT = 0; this.holdId = ''; this.knob = null; this.bend.T = null; this.gaze = 0; this.pet = null; this.h.hud.select(null); this.h.hud.reset(); this.h.input.reset(); this.h.coach?.reset(); this.winch = 0; this.pulled1 = false; this.retries++; this.hasSnap = this.vics.some((v) => v.state === 'safe') }
  private once(k: string, f: () => void) { if (this.said.has(k)) return; this.said.add(k); f() }
  say(t: string, now = false, key = '') { this.h.hud.radio(t, undefined, now); if (key) this.h.audio.say(key) }
  los(x: number, z: number) { const { L } = this.w.sim, p = this.p, d = Math.hypot(x - p.x, z - p.z), n = Math.ceil(d / 0.2); for (let i = 1; i < n; i++) { const k = L.idx(p.x + ((x - p.x) * i) / n, p.z + ((z - p.z) * i) / n); if (k < 0) continue; if (L.solid[k] || (L.door[k] >= 0 && L.doors[L.door[k]].open01 < 0.4)) return false } return true }
  inExit() { const { x, z } = this.p; for (const e of this.m.level.exits) if (x > e.x && x < e.x + e.w && z > e.z && z < e.z + e.d) return true; return false }
  get saved() { return this.vics.filter((v) => v.state === 'safe') }
  get people() { let n = 0; for (const v of this.vics) if (!v.bonus && v.state === 'safe') n++; return n }
  // ── 互動 ──
  /** 手上捧著大東西（手抬泵）：放到抱人的那個位置 */
  holdMesh(o: THREE.Object3D | null) { const vm = this.h.vm; if (vm.bundle) vm.bundle.visible = !o && !this.carryMesh; if (o) vm.carry.add(o) }
  private acts(): OAct[] | [] {
    const O = this.op, q = O && !this.carry ? O.acts() : []; if (O?.busy || q.length) return q; const a = this.acts0(); return a.length || !O || this.carry ? a : O.late() }
  private acts0(): OAct[] | [] {
    const p = this.p, s = this.w.sim, { L } = s, out: (Act & { run: () => void; dur?: number })[] = [], c = this.carry
    const doorFirst = (v: Vic) => { const [, fv] = FACE(v, p); return L.doors.some((d) => { if (d.kind === 'gap' || d.kind === 'roller' || d.state === 'broken' || d.target > 0.7) return false; const [q, f] = FACE(d, p); return q < 1.4 && f > 0.8 && f > fv + 0.04 }) }
    if (!c) { let best: Vic | null = null, bd = this.firstRun ? 1.85 : 1.55; for (const v of this.vics) { if (v.state !== 'wait') continue; const [d, f] = FACE(v, p); if (d < bd && (f > 0.25 || d < 0.7) && this.los(v.x, v.z)) { bd = d; best = v } } if (best && !doorFirst(best)) { const v = best, k = v.d.kind; out.push({ id: 'v' + v.d.id, icon: v.bonus ? 'paw' : k === 'adult' ? 'carry' : k === 'elder' ? 'support' : 'child', label: v.bonus || k === 'child' ? '抱起' : '救人', hold: true, dur: k === 'adult' ? 1 : 0.6, run: () => this.lift(v) }); return out } }
    let D: Door | null = null, dd = 1.4; for (const d of L.doors) { if (d.kind === 'gap' || d.kind === 'roller' || d.state === 'broken') continue; const [q, f] = FACE(d, p); if (q < dd && f > 0.45) { dd = q; D = d } }
    if (D) { const d = D, felt = this.t - (this.felt.get(d.idx) ?? -99) < 30, open = d.target > 0.7, crack = d.target > 0.1 && !open
      const O: Act & { run: () => void; dur?: number } = { id: 'o' + d.idx, icon: 'door', label: '開門', run: () => { d.target = 1; d.state = 'open'; this.undoT = this.t + 1.8; this.h.save.seen.door = 1; this.h.audio.latch(); this.h.audio.creak() } }, X = { id: 'x' + d.idx, icon: 'close', label: '關門', run: () => { d.target = 0; d.state = 'closed' as const; this.undoT = this.t + 0.7; this.h.audio.latch() } }, R = { id: 'c' + d.idx, icon: 'crack', label: '開縫', run: () => { d.target = 0.22; d.state = 'crack' as const; this.h.audio.latch() } }, T = { id: 't' + d.idx, icon: 'hand', label: '摸門把', hold: true, dur: 0.55, run: () => this.feel(d) }
      if (open) { if (!c && dd > 0.75 && this.t > this.undoT) return [undefined as never, X] } else if (crack) return c ? [{ ...O, label: '打開' }] : [{ ...O, label: '打開' }, X]; else if (d.locked) { if (!c) return [{ id: 'k' + d.idx, icon: 'axe', label: '破門' + '・'.repeat(Math.max(1, Math.ceil(d.hp / (d.kind === 'steel' ? 26 : 36)))), run: () => this.chop(d) }, ...(felt ? [] : [T])] } else if (c) return [O]; else { const L = felt ? (this.risky.has(d.idx) ? [R, O] : [O, R]) : [T, O]; return this.h.save.seen.door ? L : [L[0]] } }
    if (c) { if (!this.inExit() && this.t > this.undoT) out.push(undefined as never, { id: 'drop', icon: 'drop', label: '放下', run: () => this.putDown() }); return out }
    if (!this.hose.held && this.hose.dropAt) { const [d] = FACE({ x: this.hose.dropAt[0], z: this.hose.dropAt[1] }, p); if (d < 1.3) return [{ id: 'hose', icon: 'hose', label: '拿水帶', run: () => { this.hose.pick(); this.h.audio.latch() } }] }
    for (const g of this.appliances) { const [d, f] = FACE(g, p); if (d > 1.45 || f < 0.4) continue; if (g.t === 'gas' && s.gasOn) return [{ id: 'gas', icon: 'valve', label: '關瓦斯', hold: true, dur: 0.9, run: () => { s.gasOn = false; this.h.audio.latch(); this.h.audio.ok(); this.save2() } }]; if (g.t === 'stove' && s.oilBurning()) return [{ id: 'lid', icon: 'lid', label: '蓋鍋蓋', hold: true, dur: 1.1, run: () => { s.lid(); this.h.audio.axe(true); this.h.audio.ok(); this.h.hud.big('蓋住了！'); for (let i = 0; i < 6; i++) this.w.pool.steam(g.x, 1, g.z + 0.2, 0.6) } }] }
    for (const w of L.wins) { if (w.broken || w.sill > 2) continue; const [d, f] = FACE(w, p); if (d < 1.25 && f > 0.6 && L.roomAt(p.x, p.z) === w.room) return [undefined as never, { id: 'w' + w.idx, icon: 'glass', label: '破窗', run: () => this.swing(() => { s.breakWin(w.idx) }) }] }
    if (this.canLeave() && this.inExit()) return [{ id: 'leave', icon: 'truck', label: '收隊', run: () => this.finish(true) }]
    return out
  }
  private save2() { /* 小進度不建檢查點，避免把危險狀態存進去 */ }
  /** 摸過的門把：涼的往下冒藍白色涼氣，燙的發紅、往上竄熱氣。不用圖示，看門把就懂 */
  private knob: { d: Door; T: number; t: number; y: number; p: number; Y: number; P: number; l: number } | null = null
  private breathe(dt: number) {
    const K0 = this.knob, W = this.w; W.breath = null; if (!K0) return; const { d, T } = K0, v = W.view.doors.find((q) => q.d === d); if ((K0.t += dt) > 2.3 || !v || d.state === 'broken') { this.knob = null; return }
    const X = d.ax === 'x', s = (X ? this.p.z - d.z : d.x - this.p.x) > 0 ? 1 : -1, at = v.leaf.localToWorld(this.pv.set(d.kind === 'roller' ? 0 : d.w - 0.23, 1.02, s * 0.11)); /* 眼睛跟著看向門把，看完轉回來；自己滑了畫面就不帶 */ { const p = this.p, q = K0, L = Math.hypot(at.x - p.x, at.z - p.z); if (q.Y === 9) { let e = Math.atan2(-(at.x - p.x), -(at.z - p.z)) - p.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); q.Y = Math.max(-0.3, Math.min(0.3, e * 0.6)); q.P = Math.max(-0.4, Math.min(0.1, Math.atan2(at.y - p.eye, L) + 0.12 - p.pitch)) } if (this.h.input.looked === q.l) { const g = q.t < 1.5 ? 1 - Math.exp(-q.t * 6) : Math.max(0, 1 - (q.t - 1.5) * 2.2), u = g * g * (3 - 2 * g); p.yaw += q.Y * u - q.y; p.pitch += q.P * u - q.p; q.y = q.Y * u; q.p = q.P * u } } W.breath = { x: at.x, y: at.y, z: at.z, nx: X ? 0 : -s, nz: X ? s : 0, hot: T > 110 ? 1 : T > 50 ? 0.45 : 0, t: K0.t, k: Math.min(1, K0.t * 7) * Math.min(1, (2.3 - K0.t) * 2.5) } }
  private feel(d: Door) { this.felt.set(d.idx, this.t); const s = this.w.sim, T = d.temp, risk = Math.max(d.a >= 0 ? s.backdraftRisk(d.a) : 0, d.b >= 0 ? s.backdraftRisk(d.b) : 0), h = this.h; h.audio.touch(T > 110 ? 1 : T > 50 ? 0.4 : 0); this.felt.set(d.idx, this.t); if (risk > 0.5 || T > 110) this.risky.add(d.idx); else this.risky.delete(d.idx); if (risk > 0.5) { h.hud.big('先開縫！', true, 2.4); h.audio.alarm() } else this.knob = { d, T, t: 0, y: 0, p: 0, Y: 9, P: 0, l: h.input.looked }
    /* 手貼著的地方：涼的往下沉一片白霧，燙的往上冒熱氣 */ const p = this.p, X = d.ax === 'x', gx = X ? Math.max(d.x - d.w * 0.3, Math.min(d.x + d.w * 0.3, p.x)) : d.x + Math.sign(p.x - d.x) * 0.12, gz = X ? d.z + Math.sign(p.z - d.z) * 0.12 : Math.max(d.z - d.w * 0.3, Math.min(d.z + d.w * 0.3, p.z)), hot = T > 110; for (let i = 0; i < 14; i++) this.w.pool.add({ x: gx + (X ? (Math.random() - 0.5) * 0.5 : 0), y: 1.15 + (Math.random() - 0.5) * 0.4, z: gz + (X ? 0 : (Math.random() - 0.5) * 0.5), vx: (Math.random() - 0.5) * 0.25, vy: hot ? 0.5 + Math.random() * 0.7 : -0.35 - Math.random() * 0.5, vz: (Math.random() - 0.5) * 0.25, life: 0.9 + Math.random() * 0.7, s0: 0.1, s1: 0.42, r: hot ? 1.7 : 0.42, g: hot ? 0.5 : 0.85, b: hot ? 0.14 : 1.5, a: hot ? 0.2 : 0.26 }) }
  /** 摸過很燙的門：主按鈕換成先開縫 */
  private risky = new Set<number>()
  private koT = 0; private peak: number[] = []; private wetT = 0
  /** 一間房的火被水壓滅：給聲音、提示和輕震 */
  private outs = 0; private hotAt: ([number, number, number] | undefined)[] = []
  private knock(dt: number) {
    this.h.hud.hit(this.hose.hitFire > 0.35); this.wetT = this.hose.hitFire > 0 ? 2.5 : this.wetT - dt; if ((this.koT -= dt) > 0) return; this.koT = 0.35; const s = this.w.sim, { L } = s, n = L.rooms.length, now = new Float32Array(n); for (const i of s.list) { const r = L.room[i]; if (s.burn[i] <= 0.06 || r < 0) continue; now[r] += s.burn[i]; if (s.burn[i] > 0.12) this.hotAt[r] = [((i % L.nx) + 0.5) * C, Math.max(0.2, L.top[i]), (((i / L.nx) | 0) + 0.5) * C] }
    for (let r = 0; r < n; r++) { this.peak[r] = Math.max(this.peak[r] ?? 0, now[r]); if (this.peak[r] > 2.2 && now[r] < 0.12 && this.wetT > 0) { this.peak[r] = 0; this.h.audio.douse(); buzz([18, 40, 28]); this.outs++; /* 一團火滅了：白色蒸氣衝起來、嘶一聲、手機震一下；門外的隊友按兩聲喇叭、跳起來 */ const q = this.hotAt[r]; if (q) { for (let i = 0; i < 16; i++) this.w.pool.add({ x: q[0] + (Math.random() - 0.5) * 0.7, y: q[1] * (0.6 + Math.random() * 0.5), z: q[2] + (Math.random() - 0.5) * 0.6, vx: (Math.random() - 0.5) * 0.8, vy: 1.9 + Math.random() * 1.6, vz: (Math.random() - 0.5) * 0.8, life: 0.6 + Math.random() * 0.4, s0: 0.35, s1: 1.3, r: 2.3, g: 2.4, b: 2.6, a: 0.22 }) } this.steamA = Math.max(this.steamA, 0.35); this.flash = Math.max(this.flash, 0.07); if (this.inExit()) { this.h.audio.toot(); for (const v of this.npc) if (v.who === 'ff' || v.who === 'medic') v.hop = 0.8 } if (this.outs === 1) this.h.hud.big('✓') } } }
  private swing(f: () => void) { if (this.axeT > 0.62) return; this.axeT = 1.25; this.h.vm.swing = 1; this.hitAt = 0.21; this.hit = f }
  private chop(d: Door) { this.swing(() => { const m = d.kind === 'steel'; d.hp -= m ? 26 : 36; this.h.audio.axe(m); this.p.shake = Math.max(this.p.shake, 0.55); this.p.kick -= 1.2; buzz(30); const X = (d.x + this.p.x) / 2, Z = (d.z + this.p.z) / 2; for (let i = 0; i < 12; i++) m ? this.w.pool.spark(d.x + (X - d.x) * 0.3, 1.05, d.z + (Z - d.z) * 0.3, 1.2) : this.w.pool.add({ x: X, y: 1.1, z: Z, vx: (Math.random() - 0.5) * 2.4, vy: Math.random() * 2, vz: (Math.random() - 0.5) * 2.4, life: 0.7, s0: 0.03, s1: 0.02, r: 0.3, g: 0.2, b: 0.1, a: 1, k: K.dot }); if (d.hp <= 0) { if(!this.h.guide)this.h.coach?.did('a_axe'); d.state = 'broken'; d.target = 1; d.locked = false; this.h.audio.crash(); this.p.shake = 0.9; for (let i = 0; i < 8; i++) this.w.smokePuff(d.x, 0.3 + Math.random() * 1.4, d.z, 0, 0, 0.3) } }) }
  /** 剛開的門、剛抱起的人：連按兩下不會馬上又關上、放下 */
  private undoT = 0
  private lift(v: Vic) { this.carry = v; this.undoT = this.t + 1.8; v.state = 'carried'; v.seen = true; v.p.g.visible = false; if (this.hose.held) this.hose.drop(this.p.x + Math.sin(this.p.yaw) * 0.1, this.p.z + Math.cos(this.p.yaw) * 0.1); this.tic = false; this.p.busy = 0.5; this.setCarry(v); this.h.audio.ok(); }
  private dim: Person | null = null
  private setCarry(v: Vic | null) { const vm = this.h.vm; /* 抱在胸前離頭燈太近：毛色調暗，放下再還原 */ this.dim?.m.color.multiplyScalar(1 / 0.6); this.dim = v?.bonus ? v.p : null; this.dim?.m.color.multiplyScalar(0.6); if (this.carryMesh) { vm.carry.remove(this.carryMesh); this.carryMesh = null } if (vm.bundle) vm.bundle.visible = !v?.bonus; if (v?.bonus && !v.p.g.children.length) void v.p.ready.then(() => { if (this.carry === v) this.setCarry(v) }, () => {}); if (v?.bonus) { const g = new THREE.Group(); const o = v.p.g.children[0]?.clone() as THREE.Mesh | undefined; if (o) { o.material = v.p.m; g.add(o); const s = v.who === 'cat' ? 0.78 : 0.72; g.scale.setScalar(s); const [x, y, r] = v.who === 'cat' ? [-0.16, -0.015, 0.35] : v.who === 'shiba' ? [-0.08, 0.05, 0.2] : [-0.04, -0.06, 0.35]; /* 臉要露在手的上面 */ g.position.set(x, y, 0.05); g.rotation.y = r } vm.carry.add(g); this.carryMesh = g } }
  private putDown() { const v = this.carry; if (!v) return; const p = this.p, x = p.x - Math.sin(p.yaw) * 0.55, z = p.z - Math.cos(p.yaw) * 0.55; const ok = p.free(x, z, 0.12); v.x = ok ? x : p.x; v.z = ok ? z : p.z; v.state = 'wait'; v.hush = this.t + 20; v.p.g.position.set(v.x, 0, v.z); v.p.g.visible = true; this.carry = null; this.setCarry(null) }
  private deliver() { const v = this.carry!; v.state = 'safe'; keep(this.h.save, whoOf(v.d)); this.carry = null; this.setCarry(null); const n = this.npc[0].g.position, i = this.saved.filter((q) => !q.bonus).length; /* 躺著的人佔的地方長，依身長排開才不會疊在一起 */ const wide = (q: Vic) => (LYING.includes(q.who) ? 1.9 : 0.85); v.x = n.x + (this.m.street === 'stair' ? 0.75 : 1.6 + this.saved.reduce((a, q) => a + (q.bonus ? 0 : q === v ? wide(q) / 2 : wide(q)), 0)); v.z = n.z + (this.m.street === 'stair' ? -0.1 : -0.35); v.yaw = this.m.street === 'stair' ? 0.6 : Math.PI + 0.3; v.p.g.position.set(v.x, 0, v.z); v.p.g.rotation.y = v.yaw; v.p.g.visible = !(this.m.street === 'stair' && i > 1); if (v.bonus) this.give(v, null); else if (v.p.g.visible && !LYING.includes(v.who)) for (const q of this.saved) if (q.who === 'cat' && q.p.g.visible) this.give(q, q.p.g.position); this.layHose(); if (!(this.m.evac?.flare && this.people >= this.m.need)) this.h.audio.win(); this.h.hud.big(`救出${v.d.name}！`, false, 1.8); this.p.shake = 0; this.onDeliver(v); if (this.m.evac && !this.evac && this.people >= this.m.evac.after && this.people < this.m.need) this.startEvac(); this.save(); this.hasSnap = true }
  private startEvac() { const e = this.m.evac!, v = this.vics.find((q) => e.flare ? q.state === 'wait' : q.d.id === e.who); if (!v || this.done) return; this.evac = true; this.evacT = e.sec; v.seen = true
    if (e.flare) this.w.sim.kindle(e.flare)
    this.w.sim.growth *= 1.7; this.h.audio.alarm(); this.h.audio.play('danger'); /* 中間只留倒數，警告一句放上面；剩下的人有標記 */ if (!e.flare) this.h.hud.big('', false, 0.1); this.say(e.flare ? '走廊起火！' : '屋頂將塌', true, 'roof') }
  canLeave() { return !this.carry && this.people >= this.m.need && (!this.op || this.op.done) && (!this.m.fire || this.fireOut()) }
  private outed = false; /** 人都救完、只剩滅火：拖得愈久，門檻愈寬 */ private mop = 0
  /** 壓到剩一點點就算控制住：之後不再復燃，不讓人追著最後一格火跑 */
  get fireOut2() { return this.outed }
  fireOut() { if (this.op && !this.op.done) return false; const s = this.w.sim; if (!this.outed && s.totalBurn() < Math.max(1.2, s.peak * Math.min(this.firstRun && this.m.id === 'inn' ? 0.38 : 0.2, 0.05 + this.mop * 0.006)) && !s.oilBurning()) { this.outed = true; s.growth = 0; s.revision++; for (const i of s.list) s.burn[i] *= 0.3; s.heat.fill(0) } return this.outed }
  finish(ok: boolean, why = '') {
    if (this.done) return; this.h.guide?.hide(); this.done = true; this.over = ok ? 1.5 : 1.1; const pets = this.saved.filter((v) => v.bonus).length, all = this.vics.every((v) => v.state === 'safe'); this.h.hud.acts([]); this.h.coach?.none()
    this.res = { ok, why, time: this.t, saved: this.saved.map((v) => v.d.name), who: this.saved.map((v) => whoOf(v.d)), people: this.people, pets, all, water: this.w.sim.waterUsed, stars: ok ? Math.max(1, 1 + (all ? 1 : 0) + (this.t <= this.m.par ? 1 : 0) - (this.pulled ? 1 : 0)) : 0, m: this.m, air: this.p.air, heat: this.maxHeat, bd: this.bds, left: this.evac ? Math.max(0, this.leftT) : 0, ...this.op?.facts() }; if (ok && this.h.guide?.assisted)this.res.stars=1; if (ok) { if (!this.pipes && !this.h.guide?.assisted) this.h.save.seen.tut = 1; this.h.settle?.(this.res); this.h.audio.win() } else this.h.audio.fail() }
  res: Result | null = null; maxHeat = 0; bds = 0; private leftT = 0
  // ── 每幀 ──
  private auto = new Auto(); private grid: Grid | null = null; private doorW = false
  /** 找路用的格子：牆與家具不能走，燒著、會塌、鎖著的地方盡量繞 */
  map(): Grid { if (this.grid) return this.grid; const s = this.w.sim, L = s.L; const nx = L.nx, wall = (k: number) => L.solid[k] === 1 || L.obst[k] > 0.35 || s.hole[k] === 1; return (this.grid ??= { nx, nz: L.nz, cs: C, x0: 0, z0: 0, wall, solid: (k) => L.solid[k] === 1, cost: (k) => { if (wall(k) || wall(k + 1) || wall(k - 1) || wall(k + nx) || wall(k - nx)) return 0; return L.weak[k] ? 32 : 1 + (L.weak[k + 2] || L.weak[k - 2] || L.weak[k + 2 * nx] || L.weak[k - 2 * nx] ? 10 : 0) + (s.burn[k] > 0.05 ? 14 : 0) + (L.door[k] >= 0 && L.doors[L.door[k]].locked ? 28 : 0) }, gate: (k) => { const d = L.door[k] >= 0 ? L.doors[L.door[k]] : null; return d && d.kind !== 'gap' && d.state !== 'broken' && d.open01 < 0.55 ? d : null } }) }
  /** 點標記或地板：自己走過去。門關著就停在門口等玩家開 */
  private walk(dt: number) {
    const { p, h } = this, s = this.w.sim, L = s.L, inp = h.input, A = this.auto; if (this.done || this.falling || p.heat > 0.6) { if (A.g) A.stop(); while (inp.take('tap')) {} h.hud.select(null); return false }
    while (inp.take('tap')) { const [tx, ty] = inp.tap, q = inp.tapPin ?? h.hud.pick(tx, ty); if (q) { if (q.icon === 'squad') { if (this.op?.tap(q)) this.h.coach?.did('sq') } else { this.toPin(q); this.h.coach?.did('pt') } } else { this.h.coach?.fumble('pt'); this.h.coach?.fumble('sq'); const g = this.floor(tx, ty); if (g) { A.go({ x: g.x, z: g.z, near: 0.35 }); h.hud.select({ wx: g.x, wy: 0.1, wz: g.z } as Pin); h.audio.click(0.08, 1500) } } }
    if (!A.g && !this.grid) return false; this.doorW = !!A.g && L.doors.some((d) => d.open01 < 0.7 && Math.hypot(d.x - p.x, d.z - p.z) < 1.4); const had = !!A.g; A.step(dt, p, inp, this.map(), (x, z) => this.los(x, z), this.doorW); if (had && !A.g && A.force) this.openT = 2; if (A.g && A.force && A.atGate > 0.5 && this.openT <= 0) { this.openT = 2; A.atGate = -4 } if (this.openT > 0) { const o = this.openT; this.openT -= dt; for (const [at, id] of [[1.5, 't'], [0.5, 'o']] as const) if (o > at && this.openT <= at) { const a = this.acts()[0]; if (a?.id[0] === id && this.knows(lessonId(a)) && this.safeDoor(a)) a.run() } } if (A.turn || A.tilt) { p.yaw += A.turn; p.pitch += A.tilt } if (!A.g) h.hud.select(null); else inp.moved += dt; return !!A.g || this.openT > 0 }
  private toPin(q: Pin, lead = false) { const A = this.auto; const F = lead && !this.h.save.best.kitchen, dq = Math.hypot(q.wx - this.p.x, q.wz - this.p.z), nh = dq < 2.8 ? Math.max(1.2, dq - 0.8) : 2.3; this.h.hud.select(q); /* 已經在火旁邊還點它：再靠近一點 */ const O = OPI.has(q.icon) ? this.op?.hint() : null; if (O) A.go({ x: O.x, z: O.z, near: O.near, fx: q.wx, fz: q.wz }, lead, F); else if (q.icon === 'out') { const [x, z] = this.homeTo(); A.go({ x, z, near: 0.8 }, lead, F) } else A.go(q.icon === 'heat' ? { x: q.wx, z: q.wz, near: nh, see: true, fx: q.wx, fz: q.wz, fy: 0.5 } : { x: q.wx, z: q.wz, near: q.icon === 'door' ? 0.8 : 1.15, see: q.icon !== 'door', fx: q.wx, fz: q.wz, fy: q.icon === 'door' ? undefined : 0.5 }, lead, F); this.h.audio.click(0.12, 1800) }
  /** 進展：換房間、開門、看到人、救到人、噴中火都算 */
  prog() { const s = this.w.sim, o = this.op?.prog() ?? 0, here = s.L.roomAt(this.p.x, this.p.z); let k = here + this.hold + o; /* 噴水要真的在滅同一間的火才算進展，對著門噴不算 */ let f = 0; for (const i of s.list) if (s.L.room[i] === here) f += s.burn[i]; if (f > 0.5) k += this.h.hud.good * 0.001; for (const d of s.L.doors) if (d.open01 > 0.7) k += 50; for (const v of this.vics) k += (v.seen ? 1e3 : 0) + (v.state === 'carried' ? 1e4 : v.state === 'safe' ? 3e4 : 0); return k }
  /** 卡住了：往標記走；裡面還沒看到人，就往最近的聲音走 */
  /** 這個操作玩家自己做對過了沒：沒有的話，遊戲不替他做 */ private knows(id: string) { return this.h.coach?.knows(id) ?? true }
  private safeDoor(a: OAct) {
    if (a.id[0] !== 'o' || !this.firstRun || this.m.id !== 'warehouse') return true
    const s = this.w.sim, d = s.L.doors[+a.id.slice(1)]
    return (d.a < 0 || s.backdraftRisk(d.a) <= 0.3) && (d.b < 0 || s.backdraftRisk(d.b) <= 0.3)
  }
  help() { if (this.auto.g || this.done || this.p.heat > 0.4 || !this.knows('mv') || !this.knows('lk')) return; /* 派隊友也教過了、還有人閒著 */ if (this.op?.spare && this.h.coach?.knows('sq')) { const s = this.h.hud.find('squad'); if (s && this.op.tap(s)) return } const a = this.acts()[0]; if (a && (a.id[0] === 't' || a.id[0] === 'o')) { if (this.knows(lessonId(a)) && this.safeDoor(a)) a.run(); return } const q = this.h.hud.suggest(); if (q) { this.toPin(q, true); return } if (this.carry) return; let b: Vic | null = null, bd = 1e9; for (const v of this.vics) { const d = Math.hypot(v.x - this.p.x, v.z - this.p.z); if (v.state === 'wait' && !v.bonus && d < bd) { bd = d; b = v } } if (b) this.auto.go({ x: b.x, z: b.z, near: 1.15, see: true, fx: b.x, fz: b.z, fy: 0.5 }, true, !this.h.save.best.kitchen) }
  private lookT = 0; private lookN = 0; private dropN = NaN; /** 自己滑過畫面了 */ private swiped = -1; /** 帶到門口之後，替他摸門把、開門（要他自己做過才會） */ private openT = 0
  /** 往前推的時候：附近有門就把視線慢慢帶向門；正前方是牆就停在一步外，不讓整個畫面只剩牆 */
  private wall(dt: number) {
    const { p } = this, inp = this.h.input, { L } = this.w.sim; if (inp.looked !== this.lookN) { this.lookN = inp.looked; this.lookT = 0.8; this.swiped++ } this.lookT -= dt; if (inp.my > -0.2 || this.carry) return 1
    const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), at = (r: number) => L.idx(p.x + fx * r, p.z + fz * r); let hit = 9; for (let r = 0.25; r < 1.3; r += 0.1) { const k = at(r); if (k < 0 || L.solid[k] || (L.door[k] >= 0 && L.doors[L.door[k]].open01 < 0.5)) { hit = r; break } }
    let D: Door | null = null, b = L.rooms[L.roomAt(p.x, p.z)]?.out ? 6 : 2.6; /* 門外頂著牆走：順著牆帶到門口 */ for (const d of L.doors) { const q = Math.hypot(d.x - p.x, d.z - p.z); if (q < b && q > 0.35 && this.los2(d)) { b = q; D = d } }
    /* 頂著門一直往前推：先摸門把，涼的就推開；燙手的門不代勞，要自己決定（第一次出勤頂太久，就示範一次：先開縫，再打開） */
    if (D && b < 1.35 && D.open01 < 0.5) { const hot = this.risky.has(D.idx); if ((this.pushT += dt) > 1.1) { const a = this.acts()[0], id = a?.id[0]; if (a && this.knows(lessonId(a)) && this.safeDoor(a) && (id === 't' || (id === 'o' && !hot) || (this.rookie && hot && this.pushT > 4 && (id === 'c' || id === 'o')))) { this.pushT = 0; a.run() } else if (!hot || !this.rookie) this.pushT = 0 } } else this.pushT = Math.max(0, this.pushT - dt * 0.4)
    if (D && !this.care && (hit < 1.3 || (b < 6 && !inp.spray && !!L.rooms[L.roomAt(p.x, p.z)]?.out))) { let e = (b < 1.25 && Math.abs(D.ax === 'x' ? D.x - p.x : D.z - p.z) < 0.35 ? (D.ax === 'x' ? (D.z < p.z ? 0 : Math.PI) : D.x < p.x ? Math.PI / 2 : -Math.PI / 2) : Math.atan2(-(D.x - p.x), -(D.z - p.z))) - p.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); if (Math.abs(e) < 1.5) { if (this.lookT <= 0 && this.knows('lk')) p.yaw += Math.max(-1.5 * dt, Math.min(1.5 * dt, e * dt * 3)); if (Math.abs(e) > 0.35) return 1 } }
    const k = at(hit), door = k >= 0 && L.door[k] >= 0, stop = door ? 0.9 : 0.85
    /* 正前方的東西在燒：停在一步半外，先噴熄再走 */ const B = this.w.sim.burn; for (let r = 0.3; r < 1.9; r += 0.12) for (const o of [0, 0.18, -0.18]) { const q = L.idx(p.x + fx * r - fz * o, p.z + fz * r + fx * o); if (q >= 0 && L.solid[q]) { r = 9; break } if (q >= 0 && B[q] > 0.2 && L.obst[q] > 0.3) return Math.max(0, Math.min(1, (r - 1.5) / 0.3)) }
    return hit < 9 && Math.hypot(p.vx, p.vz) < 9 ? Math.max(0, Math.min(1, (hit - stop) / 0.3)) : 1 }
  /** 門前沒有牆擋著 */
  /** 標記放哪：看得到就放在目標上；被牆擋住就放在走過去、現在看得到的最遠那一點，不疊在牆上 */
  private bend = { T: null as unknown, t: 0, x: 0, z: 0, gx: 0, gz: 0 }
  private aim(T: { x: number; z: number }, y: number) { const p = this.p, B = this.bend; if (this.los2(T)) { B.T = null; let X = T.x, Z = T.z; if (!this.los2(T, 0.12)) { /* 斜著看門洞、被門框遮住：往自己這側挪半步 */ let b = 1e9; for (const [a, c] of [[0.55, 0], [-0.55, 0], [0, 0.55], [0, -0.55]]) { const q = Math.hypot(T.x + a - p.x, T.z + c - p.z); if (q < b && this.los2({ x: T.x + a, z: T.z + c }, 0.12)) { b = q; X = T.x + a; Z = T.z + c } } } return this.pv.set(X, y, Z) }
    if (B.T !== T || this.t > B.t) { const first = B.T !== T; B.T = T; B.t = this.t + 0.3; let q: [number, number] | null = null; for (const n of find(this.map(), p.x, p.z, T.x, T.z)) { if (!this.los2({ x: n[0], z: n[1] })) break; q = n } const d = q ? Math.hypot(q[0] - p.x, q[1] - p.z) : 0; if (q && d > 0.3) { const k = Math.max(1, 1.4 / d); B.gx = p.x + (q[0] - p.x) * k; B.gz = p.z + (q[1] - p.z) * k } else { B.gx = T.x; B.gz = T.z } if (first) { B.x = B.gx; B.z = B.gz } }
    B.x += (B.gx - B.x) * 0.12; B.z += (B.gz - B.z) * 0.12; return this.pv.set(B.x, Math.min(y, 1.3), B.z) }
  private los2(d: { x: number; z: number }, end = 0.4) { const { L } = this.w.sim, n = Math.ceil(Math.hypot(d.x - this.p.x, d.z - this.p.z) / 0.15); for (let i = 1; i < n; i++) { const x = this.p.x + ((d.x - this.p.x) * i) / n, z = this.p.z + ((d.z - this.p.z) * i) / n; if (Math.hypot(d.x - x, d.z - z) < (end < 0.4 ? end : Math.max(0.4, n * 0.04))) break; const k = L.idx(x, z); if (k < 0 || L.solid[k]) return false } return true }
  /** 噴水時準心附近有火：慢慢把水柱帶過去（油火不帶，那要用水霧） */
  private assist(dt: number, k: number) {
    if (!k || !this.knows('sa')) return; const { p } = this, s = this.w.sim, { L } = s; let ax = 0, ay = 0, w = 0, far = 0
    for (const i of s.list) { const b = s.burn[i]; if (b < 0.12 || L.mat[i] === FUEL.oil) continue; const x = ((i % L.nx) + 0.5) * C - p.x, z = (((i / L.nx) | 0) + 0.5) * C - p.z, d = Math.hypot(x, z); if (d > 7 || d < 0.5) continue; let e = Math.atan2(-x, -z) - p.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); if (Math.abs(e) > (d < 3 ? 1.5 : 0.6)) continue; const v = Math.atan2(Math.max(0.12, L.top[i] * 0.7) - p.eye, d) - p.pitch; if (Math.abs(v) > 0.8) continue; const q = b / (0.02 + e * e + v * v * 0.5) / (1 + d * 0.3); ax += e * q; ay += v * q; far += d * q; w += q }
    if (!w) return; this.tilt0 = 0.5; const q = Math.min(1, dt * 7); ax /= w; ay /= w; const m = Math.max(1.2, (far / w) * 0.8), x = p.x - Math.sin(p.yaw + ax) * m, z = p.z - Math.cos(p.yaw + ax) * m; /* 隔著牆的火不算 */ if (!this.los(x, z)) return; this.brace = 0.35; p.yaw += Math.max(-2.6 * dt, Math.min(2.6 * dt, ax * q)); const v = Math.max(-1.4 * dt, Math.min(1.4 * dt, ay * q)); p.pitch += v; this.tilted += v }
  /** 噴著火的時候站穩：水帶會往後頂，腳步自然變慢 */
  private brace = 0; private px = 0; private pz = 0
  /** 門外燒著的東西太燙，靠不進去：往它那邊的分量拿掉，會沿著邊繞過去 */
  private hot(dt: number, mx: number, my: number) {
    const { p } = this, s = this.w.sim, { L } = s; this.brace -= dt; const k = this.brace > 0 ? (this.tutorial ? 0.3 : 0.62) : 1; this.px = mx * k; this.pz = my * k; if (!this.inExit() || (!mx && !my)) return
    let x = 0, z = 0, w = 0; for (const i of s.list) { const b = s.burn[i]; if (b < 0.15) continue; const r = L.room[i]; if (r < 0 || !L.rooms[r].out) continue; const dx = ((i % L.nx) + 0.5) * C - p.x, dz = (((i / L.nx) | 0) + 0.5) * C - p.z, d = Math.hypot(dx, dz) || 1; if (d > 2) continue; const q = b * (2.1 - d); x += (dx / d) * q; z += (dz / d) * q; w += q }
    const l = Math.hypot(x, z); if (w < 0.05 || l < 1e-3) return; x /= l; z /= l; const c = Math.cos(p.yaw), n = Math.sin(p.yaw), wx = this.px * c + this.pz * n, wz = this.pz * c - this.px * n, t = wx * x + wz * z; if (t <= 0) return; const ox = wx - x * t, oz = wz - z * t; this.px = ox * c - oz * n; this.pz = ox * n + oz * c }
  /** 還沒進門就往旁邊越走越遠：走不出去，視線慢慢轉回門口 */
  private leash(dt: number) {
    const { p } = this, inp = this.h.input; if (this.op || !this.inExit() || (!inp.mx && !inp.my)) return 1; const O = this.w.sim.L.doors.filter((d) => d.out); let D: Door | null = null, near = 1e9, x0 = 1e9, x1 = -1e9; for (const d of O) { x0 = Math.min(x0, d.x); x1 = Math.max(x1, d.x); const q = Math.hypot(d.x - p.x, d.z - p.z); if (q < near) { near = q; D = d } } if (!D) return 1; /* 兩扇門之間可以自由走；往兩側或往馬路走遠才算離開 */ const far = (x: number, z: number) => Math.hypot((x - Math.max(x0, Math.min(x1, x))) * 1.25, z - D!.z), b = far(p.x, p.z), r0 = this.lead0 ||= far(p.x, p.z) + 1.2; if (b < r0) return 1
    const c = Math.cos(p.yaw), s = Math.sin(p.yaw), wx = inp.mx * c + inp.my * s, wz = inp.my * c - inp.mx * s, l = Math.hypot(wx, wz) || 1; if (((D.x - p.x) * wx + (D.z - p.z) * wz) / near / l > 0.7) return 1; const k = Math.min(1, (b - r0) / 1.6); let e = Math.atan2(-(D.x - p.x), -(D.z - p.z)) - p.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); if (this.lookT <= 0 && this.knows('lk')) p.yaw += Math.max(-2 * dt, Math.min(2 * dt, e * dt * 4)) * k; return 1 - k }
  /** 第一次進門前：往前推的時候，視線慢慢帶回大門。正在學轉頭、剛自己轉過的不搶；自己轉過以後只輕輕帶。回傳左右橫移要打幾折 */
  private front: Door | null = null
  private face(dt: number) {
    if (this.gaze > 0 || !this.rookie || this.inside || this.carry || this.done) return 1; const { p } = this, inp = this.h.input, S = this.m.level.spawn; if (!this.front) { let b = 99; for (const d of this.w.sim.L.doors) { const q = Math.hypot(d.x - S.x, d.z - S.z); if (d.out && q < b) { b = q; this.front = d } } } const D = this.front; if (!D || (inp.spray && this.lookT > 0) || this.brace > 0) return inp.spray ? 0.3 : 1; const own = this.swiped > 0; if (!this.knows('lk') || (own && (this.lookT > -1.7 || inp.my > -0.3))) return 1
    const d = Math.hypot(D.x - p.x, D.z - p.z); let e = (d < 1.2 && Math.abs(D.x - p.x) < 0.5 ? (D.ax === 'x' ? (D.z < p.z ? 0 : Math.PI) : D.x < p.x ? Math.PI / 2 : -Math.PI / 2) : Math.atan2(-(D.x - p.x), -(D.z - p.z))) - p.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); const a = Math.abs(e), v = a > 0.14 ? (a - 0.14) * 9 + 0.4 : a * 1.5; p.yaw += Math.sign(e) * Math.min(a, dt * Math.min(own ? 1.1 : 5, v)); return 0.3 }
  /** 抱著人：地上亮出腳印到出口；五秒沒靠近，就把視線帶著走，直到自己滑畫面為止 */
  private trail = new Trail(); private homeB = 1e9; private homeT = 0; private homeP = 0; private homeL = 0; private led = false; private gateT = 0; private footT = 0; /** 地上有路線可以跟 */ private foot = false
  private guide(dt: number) {
    const { p } = this, inp = this.h.input, on = !!this.carry && !this.done && !this.falling && !this.inExit(); if (!on) { this.homeB = 1e9; this.homeT = this.homeP = 0; this.led = false; const c = this.h.coach, q = !this.done && !this.falling && c && (this.rookie || c.tour || !c.knows('mv') || c.idle >= c.wait) ? this.h.hud.suggest() : null, near = !q || Math.hypot(q.wx - p.x, q.wz - p.z) < 1.6; if (!near && (this.footT -= dt) <= 0) { this.footT = 0.4; this.trail.set(find(this.map(), p.x, p.z, q.wx, q.wz)) } if (near) this.footT = 0; this.foot = !near; this.trail.update(dt, this.t, !near); return } this.foot = true;
    if ((this.homeP -= dt) <= 0) { this.homeP = 0.3; this.trail.set(find(this.map(), p.x, p.z, ...this.homeTo())); if (this.trail.len < this.homeB - 0.7) { this.homeB = this.trail.len; this.homeT = 0 } }
    /* 玩熟的人先不亮，走錯了才亮 */ this.homeT += dt; const vet = !!this.h.save.best.warehouse && !!this.h.save.best[this.m.id]; if (inp.looked !== this.homeL) { this.homeL = inp.looked; this.led = false; this.homeT = Math.min(this.homeT, 2) } if (this.homeT > (this.rookie ? 3 : 5) && this.knows('lk')) this.led = true; this.trail.update(dt, this.t, !vet || this.led)
    if (this.led && !this.auto.g) { /* 看向直線走得過去的最遠一點，不會被繞桌子的小彎帶偏 */ const q = this.lead(); if (q) { let e = Math.atan2(-(q[0] - p.x), -(q[1] - p.z)) - p.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); p.yaw += Math.max(-2.1 * dt, Math.min(2.1 * dt, e * dt * 4)) } }
    /* 抱著人頂著關上的門：替他推開（燙手的門除外） */ if (inp.my < -0.2 && this.nearA && (this.gateT += dt) > 0.9) { this.gateT = 0; const a = this.acts()[0]; if (a?.id[0] === 'o' && !this.risky.has(+a.id.slice(1)) && this.knows(lessonId(a)) && this.safeDoor(a)) a.run() } else if (!this.nearA) this.gateT = 0 }
  /** 沿著路線、直線走得過去的最遠一點：自動轉頭和教學的手都指這裡 */
  /** 現在走哪幾道門出去 */ private outWay() { const { p } = this, s = this.w.sim; return s.L.roomAt(p.x, p.z) < 0 ? [] : s.L.route(p.x, p.z, (r) => (s.z[r].T > 300 ? 9 : 0) + (s.z[r].burning > 12 ? 9 : 0)) }
  /** 出去之後站哪裡：最後那道門外最近的一點。腳印、手、標記都走同一條路，不會一個往前門、一個往側門 */
  private homeTo(): [number, number] { const e = this.m.level.exits[0], D = this.outWay().at(-1) ?? this.m.level.spawn; return [Math.max(e.x + 0.6, Math.min(e.x + e.w - 0.6, D.x)), Math.max(e.z + 0.6, Math.min(e.z + e.d - 0.6, D.z))] }
  private lead() { let q: [number, number] | null = null; for (const f of [5, 4, 3, 2.2, 1.4, 0.8]) { q = this.trail.ahead(f); if (q && this.straight(q[0], q[1])) break } return q }
  private straight(x: number, z: number) { const { p } = this, g = this.map(), n = Math.ceil(Math.hypot(x - p.x, z - p.z) / 0.12), W = this.w.sim.L.weak, by = (A: ArrayLike<number>, k: number) => A[k] || A[k + 1] || A[k - 1] || A[k + g.nx] || A[k - g.nx], H = by(W, p.cell()) ? this.w.sim.hole : W; for (let i = 1; i <= n; i++) { /* 裂開的地板留一步的距離，手指偏一點也不會踩上去；已經站在旁邊了，就只避開塌掉的洞 */ const h = Math.floor((p.z + ((z - p.z) * i) / n) / C) * g.nx + Math.floor((p.x + ((x - p.x) * i) / n) / C); if (by(H, h)) return false; if (i < 3) continue; const c = g.cost(Math.floor((p.z + ((z - p.z) * i) / n) / C) * g.nx + Math.floor((p.x + ((x - p.x) * i) / n) / C)); /* 裂開的地板不能直直踩過去；人貼著牆站的那一小段不算擋住 */ if (c >= 32 || (!c && (i > 6 || g.wall!(Math.floor((p.z + ((z - p.z) * i) / n) / C) * g.nx + Math.floor((p.x + ((x - p.x) * i) / n) / C))))) return false } return true }
  /** 救出來的貓狗放到地上，自己跑過去：阿嬤在就跳到她腿上，不然坐在那個人腳邊。全程在地上，不從鏡頭前飛過去 */
  private trots: { v: Vic; path: [number, number][]; who: Person; end: THREE.Vector3; ry: number; lap: boolean; up: number }[] = []; private gaze = 0; private pet: THREE.Object3D | null = null
  private give(v: Vic, at: THREE.Vector3 | null) {
    const p = this.p, L = this.saved.filter((q) => !q.bonus && q.p.g.visible && !LYING.includes(q.who)), own = (v.who === 'cat' && L.find((q) => q.who === 'ama')) || L[0]; let P = own?.p ?? null; if (!P) { let b = -9; for (const q of [...(this.w.street?.folk ?? []), ...this.npc]) { const [d, f] = FACE(q.g.position, p); const k = f * 0.5 - d * 0.25; if (d < 9 && k > b) { b = k; P = q } } } if (!P || v.by === P) return
    const g = P.g, r = g.rotation.y, lap = v.who === 'cat' && P.who === 'ama', f = lap ? 0.27 : 0.34, sd = lap ? 0 : 0.4, end = new THREE.Vector3(g.position.x + Math.sin(r) * f + Math.cos(r) * sd, g.position.y + (lap ? 0.4 : 0), g.position.z + Math.cos(r) * f - Math.sin(r) * sd)
    /* 從手上放下來：至少離鏡頭一步，才不會整隻貼在眼前 */ let path = find(this.map(), at ? at.x : p.x, at ? at.z : p.z, end.x, end.z); if (!at) { let k = path.findIndex(([x, z]) => Math.hypot(x - p.x, z - p.z) > 1.15); if (k < 0) k = path.length; path = path.slice(k) } const s = path.shift() ?? [end.x, end.z]; path.push([end.x, end.z])
    v.p.g.position.set(s[0], 0, s[1]); v.p.g.scale.setScalar(1); v.p.g.visible = true; v.x = end.x; v.z = end.z; v.up = end.y; v.by = P; this.trots = this.trots.filter((j) => j.v !== v); this.trots.push({ v, path, who: P, end, ry: r + 0.25, lap, up: 0 }); this.homeL = this.h.input.looked; this.pet = v.p.g; this.gaze = 1 + path.length * C / 4.6 }
  private trot(dt: number) { const p = this.p
    for (const j of this.trots) { const g = j.v.p.g, o = g.position; let m = dt * 4.6; while (m > 0 && j.path.length) { const [x, z] = j.path[0], l = Math.hypot(x - o.x, z - o.z); if (l <= m) { o.x = x; o.z = z; m -= l; j.path.shift() } else { o.x += ((x - o.x) / l) * m; o.z += ((z - o.z) / l) * m; m = 0 } }
      const l = Math.hypot(j.end.x - o.x, j.end.z - o.z), near = j.path.length < 2; if (near && l < 0.4) j.up = Math.min(1, j.up + dt * 4); const u = j.up * j.up * (3 - 2 * j.up); o.y = near && l < 0.4 ? j.end.y * u + (j.lap ? Math.sin(u * Math.PI) * 0.1 : 0) : Math.abs(Math.sin(this.t * 15)) * 0.06; g.rotation.y = j.lap && near ? j.ry : Math.atan2(p.x - o.x, p.z - o.z); if (j.lap) g.scale.setScalar(1 + 0.2 * u); j.v.yaw = g.rotation.y
      if (j.up >= 1 && !j.path.length) { o.copy(j.end); if (j.lap) j.who.hi = 1.2; else j.who.hop = 0.8; if (j.v.who === 'cat') this.h.audio.meow(0, 1); else this.h.audio.bark(0, 1); buzz([14, 30, 14]) } }
    const J = this.pet; /* 看著牠跑過去、坐好；自己轉了視線就不搶 */ if (this.gaze > 0 && (!J || this.done || (this.gaze -= dt) <= 0 || this.h.input.looked !== this.homeL)) this.gaze = 0; if (J && this.gaze > 0) { let e = Math.atan2(-(J.position.x - p.x), -(J.position.z - p.z)) - p.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); p.yaw += Math.max(-3 * dt, Math.min(3 * dt, e * dt * 6)) }
    this.trots = this.trots.filter((j) => j.up < 1 || j.path.length > 0) }
  /** 往開著的門走，身體慢慢靠到門中間：不必對準，也不會卡在門框 */
  private lean = false; private care: Vic | null = null; private nod = 0; private calm = 0; private seenLook = 0
  /** 第一次出勤，進門後貓先叫一聲，自己跑到眼前坐下；你走開了，牠再追到前面 */
  private kitT = 0; private kitGo = false; private kitP: [number, number][] = []; private kitN = 0; private kitM = 0
  private kitty(dt: number) {
    if (!this.rookie || !this.inside || this.carry || this.done || this.inExit()) return; const v = this.vics.find((q) => q.who === 'cat'); if (!v || v.state !== 'wait' || this.t < (v.hush ?? 0)) return
    const { p } = this, a = this.h.audio, [d, f] = FACE(v, p), see = this.los(v.x, v.z); if ((this.kitT += dt) < 0.35) return; if (this.kitT - dt < 0.35) { this.kitGo = true; this.kitM = 0 }
    const pan = Math.sin(Math.atan2(v.x - p.x, -(v.z - p.z)) + p.yaw) * 0.8; if ((this.kitM -= dt) < 0) { this.kitM = this.kitGo ? 1.3 : 2.6; a.meow(pan, Math.max(0.55, 1 - d * 0.06)); v.cryT = 9 }
    if (this.kitGo ? d < 1.45 && f > 0.8 && see : d < 2.2 && f > 0.35 && see) { if (this.kitGo) { this.kitGo = false; v.p.hop = 0.4; a.meow(pan, 1); this.kitM = 2 } v.p.g.position.y = 0; return } this.kitGo = true
    if ((this.kitN -= dt) <= 0 || !this.kitP.length) { this.kitN = 0.25; let gx = p.x, gz = p.z; for (const r of [1.3, 1, 0.75]) { const x = p.x - Math.sin(p.yaw) * r, z = p.z - Math.cos(p.yaw) * r; if (this.straight(x, z)) { gx = x; gz = z; break } } this.kitP = find(this.map(), v.x, v.z, gx, gz).slice(1) }
    let m = dt * (d > 4 ? 4.2 : 3); while (m > 0 && this.kitP.length) { const [x, z] = this.kitP[0], l = Math.hypot(x - v.x, z - v.z); if (l <= m) { v.x = x; v.z = z; m -= l; this.kitP.shift() } else { v.x += ((x - v.x) / l) * m; v.z += ((z - v.z) / l) * m; m = 0 } }
    const g = v.p.g; g.position.set(v.x, Math.abs(Math.sin(this.kitT * 11)) * 0.07, v.z); v.yaw = g.rotation.y = Math.atan2(p.x - v.x, p.z - v.z) }
  /** 身邊有待救的人或動物：視線自己轉過去、低頭看著他。自己按過三次「抱起」之後就不代勞 */
  private tend(dt: number) {
    const { p } = this, inp = this.h.input; let v: Vic | null = null, b = 1.6; if (inp.looked !== this.seenLook) { this.seenLook = inp.looked; this.calm = 0; this.nod = 0 } else this.calm += dt
    if (!this.carry && !this.done && this.calm > 0.7 && this.knows('lk') && /* 沒噴到火的亂噴不算在忙 */ (this.wetT <= 0 || this.rookie) && this.brace <= 0 && (this.h.save.seen.lift ?? 0) < 3) for (const q of this.vics) { if (q.state !== 'wait' || this.t < (q.hush ?? 0)) continue; const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < b && this.los(q.x, q.z)) { b = d; v = q } }
    this.care = v; if (!v) { if (this.nod) { const k = Math.abs(this.nod) < 0.01 ? this.nod : this.nod * Math.min(1, dt * 2.6); p.pitch -= k; this.nod -= k } return }
    let e = Math.atan2(-(v.x - p.x), -(v.z - p.z)) - p.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); p.yaw += Math.max(-2.6 * dt, Math.min(2.6 * dt, e * dt * 5)); const to = Math.max(-0.75, Math.atan2((v.bonus ? 0.25 : 0.65) - p.eye, Math.max(0.6, b))), m = Math.max(-1.3 * dt, Math.min(1.3 * dt, (to - p.pitch) * dt * 4)); p.pitch += m; this.nod += m }
  private funnel(dt: number) {
    const { p } = this, l = Math.hypot(this.px, this.pz); if (l < 0.2) return; const c = Math.cos(p.yaw), n = Math.sin(p.yaw), wx = (this.px * c + this.pz * n) / l, wz = (this.pz * c - this.px * n) / l
    for (const d of this.w.sim.L.doors) { if (d.open01 < 0.7 || d.w > 1.9) continue; const X = d.ax === 'x', dn = X ? d.z - p.z : d.x - p.x, off = X ? d.x - p.x : d.z - p.z, v = X ? wz : wx; if (Math.abs(dn) > 1.5 || Math.abs(off) > d.w / 2 + 0.55 || Math.abs(off) < 0.06 || (Math.abs(dn) > 0.3 && v * Math.sign(dn) < 0.3)) continue; const s = Math.sign(off) * Math.min(Math.abs(off), dt * 1.5 * l); p.push(X ? s : 0, X ? 0 : s); return } }
  /** 挑高的鐵皮倉庫：牆面很大片，誰都容易轉向 */ private get iron() { return this.m.street === 'yard' }
  private wallT = 0; private sx = 0; private sz = 0; private sT = 0; private pathT = 0; private toA = 0
  /** 整個畫面都是牆：兩秒後視線慢慢轉向下一個門口（隔著牆就先轉向最空曠、又往那邊去的方向） */
  private unwall(dt: number) {
    const { p } = this, inp = this.h.input, { L } = this.w.sim, ray = (a: number, m: number) => { const sx = -Math.sin(a), cz = -Math.cos(a); for (let r = 0.25; r < m; r += 0.15) { const k = L.idx(p.x + sx * r, p.z + cz * r); if (k < 0 || L.solid[k] || (L.door[k] >= 0 && L.doors[L.door[k]].open01 < 0.5)) return r; if (L.obst[k] > 0.35 && L.top[k] > 1.5) return r } return m }
    /* 推了一秒多還在原地（被家具或牆角擋住）也算 */ const push = Math.hypot(inp.mx, inp.my) > 0.3; if (!push || Math.hypot(p.x - this.sx, p.z - this.sz) > 0.35) { this.sx = p.x; this.sz = p.z; this.sT = 0 } else this.sT += dt
    if (!this.knows('lk') || this.care || this.lookT > 0 || this.brace > 0 || this.wetT > 0 || inp.hold || this.auto.g || this.nearA) { this.spin = 0; this.wallT = Math.max(0, this.wallT - dt * 2); return }
    if (this.spin <= 0 && !push && this.h.coach) { this.wallT = Math.max(0, this.wallT - dt * 2); return }
    /* 新手：離牆兩步多、左右都是牆也算（倉庫的鐵皮牆、貨架） */ const five = (m: number) => [0, 0.35, -0.35, 0.7, -0.7].every((o) => ray(p.yaw + o, m + 0.2) < m), green = !this.h.save.best.warehouse || this.iron, wide = green && five(2.7), /* 牆遠一點、但該走的門不在眼前：多等一下才轉 */ far = green && !wide && this.lost() && five(3.8), /* 大倉庫裡沒在轉視角，該去的方向又偏出畫面：不等撞牆就轉回去 */ astray = (this.iron || this.rookie) && !this.inExit() && this.calm > 0.9 && this.lost(), flat = wide || far || astray || (ray(p.yaw, 1.9) < 1.8 && Math.max(ray(p.yaw + 0.3, 1.6), ray(p.yaw - 0.3, 1.6)) < 1.5);
    /* 一旦開始轉就轉到路的方向才停，不然只會停在牆的另一塊 */ if (this.spin <= 0) { if ((!flat && this.sT < 1.2) || (!push && (this.h.coach ? true : !inp.spray && this.calm < 1.2))) { this.wallT = Math.max(0, this.wallT - dt * 2); return } if ((this.wallT += dt) < (this.sT > 1.2 ? 0.1 : astray ? 0.5 : far ? 1.8 : 1.1)) return; this.spin = 2.6; this.pathT = 0 } this.spin -= dt
    let D = this.way, b = 1e9; const main = this.h.coach ? this.h.hud.suggest() : null, V = main ? { x: main.wx, z: main.wz } : this.carry ? null : this.who; if (main) D = null; if (!D && !V) for (const d of L.doors) { const q = Math.hypot(d.x - p.x, d.z - p.z); if (q > 0.5 && q < b && (d.a === L.roomAt(p.x, p.z) || d.b === L.roomAt(p.x, p.z))) { b = q; D = d } } const T = D ?? V ?? this.w.blaze(), to = T ? Math.atan2(-(T.x - p.x), -(T.z - p.z)) : p.yaw + 1.6
    /* 推著走不動（被家具擋住）：看一步半前的路，才繞得過去；其他時候看遠一點：看得到門就看門，不然看路上看得到的最遠那一點 */ if (T && (this.pathT -= dt) <= 0) { this.pathT = 0.4; const P = find(this.map(), p.x, p.z, T.x, T.z); let i = Math.min(P.length - 1, 6); if (this.sT < 1) { if (this.los2(T)) i = -1; else for (let j = Math.min(P.length - 1, 24); j > i; j--) if (this.los2({ x: P[j][0], z: P[j][1] }, 0.1)) { i = j; break } } const q = i < 0 ? [T.x, T.z] : P[i]; this.toA = q && (i < 0 || P.length > 3) ? Math.atan2(-(q[0] - p.x), -(q[1] - p.z)) : 99 }
    let a = to; if (T && this.toA < 90) a = this.toA; else if (!D || !this.los2(D)) { let s = -9; for (let i = 0; i < 24; i++) { const q = p.yaw + (i / 24) * 6.283, v = Math.min(3.5, ray(q, 3.6)) * 0.6 + Math.cos(q - to) * 1.2; if (v > s) { s = v; a = q } } } let e = a - p.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); p.yaw += Math.max(-1.7 * dt, Math.min(1.7 * dt, e * dt * 4)); if (Math.abs(e) < 0.12) { this.spin = this.wallT = this.sT = 0 } }
  /** 要走的方向不在畫面中間（偏了三十五度以上），或走廊太短根本沒路 */
  private lost() { const p = this.p, T = this.way ?? this.who ?? (this.iron ? this.w.blaze() : null); if (!T) return !this.iron; let e = Math.atan2(-(T.x - p.x), -(T.z - p.z)) - p.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); return Math.abs(e) > 0.6 || !this.los2(T) }
  /** 第一次出勤：熱得慢一點，也不會熱到失敗 */
  readonly firstRun: boolean; private rookie = false; /** 這一關還沒過過（每日、臨時的，看倉庫過了沒） */ private newbie = false; private leaveT = 0; private spin = 0; private pushT = 0; private lead0 = 0; private nearA = false; private tilted = 0; private tilt0 = 0
  /** 點到地板的哪裡：太遠、點到牆或家具就不算 */
  private floor(sx: number, sy: number) { const c = this.w.cam, v = this.pv.set((sx / view.w) * 2 - 1, 1 - (sy / view.h) * 2, 0.5).unproject(c).sub(c.position).normalize(); if (v.y > -0.09) return null; const t = c.position.y / -v.y; if (t > 12) return null; const x = c.position.x + v.x * t, z = c.position.z + v.z * t; return this.los(x, z) ? { x, z } : null }
  private exitTarget?:[number,number]
  private connected=false
  private travel=0
  private flowing=false
  private ownJet=false
  private work=''
  private ownWork=false
  private pulledDistance=0
  private scan=0
  private firePoint?:Destination
  private target?:Destination
  private renew=0
  private manualSpray=false
  private nozzle(dt:number,far:boolean){
    const s=this.w.sim,{L}=s,p=this.p
    if((this.scan-=dt)>0 && this.firePoint && s.burn[L.idx(this.firePoint.x,this.firePoint.z)]>.05)return this.firePoint
    this.scan=.16
    let best=Infinity
    this.firePoint=undefined
    for(const k of s.list){
      if(s.burn[k]<.035 || L.mat[k]===FUEL.oil)continue
      const x=(k%L.nx+.5)*C,z=(Math.floor(k/L.nx)+.5)*C,d=Math.hypot(p.x-x,p.z-z)
      if(d>=best)continue
      const visible=d<7 && this.los(x,z)
      if(!visible && !far)continue
      const score=d+(visible?0:20)
      if(score<best){best=score;this.firePoint={x,z,y:Math.max(.24,L.top[k]*.8),icon:'straight',id:'fire'+k}}
    }
    return this.firePoint
  }
  private destination(dt:number):Destination{
    const {m,p,w,op,hose,carry}=this,s=w.sim,done=this.people>=m.need
    const point=(x:number,z:number,icon:string,id=icon,y=1.1)=>({x,z,icon,id,y})
    const next=op && !op.done && !carry ? op.hint():null
    if(!carry && !op && !this.connected && hose.held && !this.flowing){
      const hydrant=m.level.props.find(a=>a.t==='hydrant' && Math.hypot(p.x-a.x,p.z-a.z)<1.55)
      if(hydrant)return point(hydrant.x,hydrant.z,'hose','hydrant')
    }
    if(next && (done||op!.goal()!=='hook')){
      const tool=op!.goal()
      // 取鉤、掛鉤圖示相同，但角色要走到另一端，距離必須重新起算。
      return point(next.x,next.z,tool,tool==='hook'?tool+'@'+Math.round(next.x)+','+Math.round(next.z):tool)
    }
    if(carry || done && (!m.fire || this.fireOut())){
      // 穿過房間交界時房號會短暫變成 -1，這趟仍沿原出口走。
      const [x,z]=this.exitTarget??=this.homeTo()
      return point(x,z,'out')
    }
    if(!hose.held && hose.dropAt && !op?.busy)return point(...hose.dropAt,'hose')
    if(done && s.oilBurning()){
      const pan=this.appliances.find(a=>a.t==='stove')
      if(pan)return point(pan.x,pan.z,'lid')
    }
    const f=this.canSpray && this.nozzle(dt,done)
    // 初次出勤的水柱示範還在等操作，不能因為過了 15 秒就把按鈕換成門。
    if(f && (done || this.flowing || m.id==='kitchen' && !hose.used && !this.inside))return f
    let who:Vic|undefined,score=Infinity
    for(const v of this.vics)if(v.state==='wait' && (!v.bonus || this.los(v.x,v.z) && Math.hypot(p.x-v.x,p.z-v.z)<2.6)){
      const d=Math.hypot(p.x-v.x,p.z-v.z)
      if(d<score){score=d;who=v}
    }
    if(f && !op && score>1.85 && (this.t<15 || Math.hypot(p.x-f.x,p.z-f.z)<3.2)){
      // 走到救援路線的門前，先讓玩家開門，不要被附近復燃的小火搶走按鈕。
      const atDoor=s.L.doors.some(d=>d.kind!=='gap' && d.kind!=='roller' && d.target<.7 &&
        d.state!=='broken' && Math.hypot(d.x-p.x,d.z-p.z)<1.5 && this.los2(d))
      if(!atDoor)return f
    }
    if(who)return point(who.x,who.z,who.bonus?'paw':who.d.kind==='child'?'child':'carry','v'+who.d.id,.95)
    const [x,z]=this.homeTo()
    return point(x,z,'out')
  }
  private rescue(dt:number,g:Guidance){
    const {h,p,w,hose,m,op}=this,{sim:s,cam}=w,{L}=s,i=h.input,map=this.map()
    if(g.freeze>0){g.freeze-=dt;return}
    if(this.done){g.steps(['straight','carry','out'],3);this.hud(dt,false);return}
    if(!this.inExit())this.inside=true
    this.kitty(dt);this.trot(dt)
    if(g.auto){
      p.heat=Math.min(.82,p.heat);p.air=Math.max(.25,p.air)
      if(this.evac)this.evacT=Math.max(12,this.evacT)
      for(const v of this.vics)v.life=Math.max(20,v.life)
      s.growth=Math.min(s.growth,.16);s.wideStream=true
    }
    p.crouch=p.smoke>(p.crouch?.12:.22)||p.temp>100||!!L.weak[p.cell()]
    this.tic=p.smoke>(this.tic?.23:.4) || (m as {cond?:string}).cond==='dark' && !this.inExit()
    p.load=this.carry?.87:1;p.safe=this.inExit()
    if((this.renew-=dt)<=0 || !this.target){
      this.target=this.destination(.16);this.renew=.16
    }
    let t=this.target
    if(g.route(dt,map,p,t))this.trail.set(g.path)
    let door:Door|undefined
    for(let j=0;j<g.path.length;j++){
      const k=L.idx(...g.path[j]),d=L.doors[L.door[k]]
      if(d && d.kind!=='gap' && d.kind!=='roller' && d.state!=='broken' && d.target<.7){
        door=d;t={x:d.x,z:d.z,y:1.25,id:'door'+d.idx,icon:d.locked?'axe':'door'}
        if(j<g.path.length-1){g.path.length=j+1;this.trail.set(g.path)}
        break
      }
    }
    const d=Math.hypot(t.x-p.x,t.z-p.z),fire=t.icon==='straight'
    g.tick(dt,t.id,d)
    if(i.touching){
      if(!this.manualSpray)this.flowing=false
      if(!this.ownWork){this.work='';this.hold=0}
    }
    const v=this.vics.find(v=>'v'+v.d.id===t.id && v.state==='wait')
    let action:OAct|undefined
    if(door && d<(this.work===t.id?2.3:1.45) && this.los2(door)){
      const D=door
      action={id:t.id,icon:t.icon,label:'開門',run:()=>{
        if(D.locked){this.chop(D);return}
        // 高溫門先開縫，以水霧壓低門後熱煙。
        if(D.target<.1 && [D.a,D.b].some(r=>r>=0 && s.backdraftRisk(r)>.3)){
          D.target=.22;D.state='crack';h.audio.latch();return
        }
        D.state='open';D.target=1;h.audio.latch();h.audio.creak()
      }}
    }else if(v && d<1.85 && this.los(v.x,v.z))action={id:t.id,icon:t.icon,label:'救人',run:()=>this.lift(v)}
    // 絞盤能不能操作由鋼索端點判定，指路的落腳點在車道旁，兩者有偏移。
    else if(t.icon==='winch' && !this.carry)action=op?.late()[0]
    else if(!door && !v && !fire && !this.carry && d<2.6){
      if(t.icon==='out' && this.inExit() && this.canLeave())action={id:'leave',icon:'truck',label:'收隊',run:()=>this.finish(true)}
      else if(t.icon==='lid' && d<1.9 && this.los(t.x,t.z))action={id:'lid',icon:'lid',label:'蓋鍋蓋',run:()=>{s.gasOn=false;s.lid();h.audio.axe(true)}}
      else if(t.id==='hydrant')action={id:t.id,icon:'hose',label:'接管',run:()=>{
        this.connected=true;hose.start=[t.x,.55,t.z];hose.path=[[t.x,t.z]];hose.len=0;hose.press=1;hose.low=.8;h.audio.latch()
      }}
      else if(t.icon==='hose' && d<1.65)action={id:'hose',icon:'hose',label:'接管',run:()=>hose.pick()}
      else if(t.icon!=='out')action=op?.acts()[0]??op?.late()[0]
    }
    const shoot=fire && d<6.9 && this.los(t.x,t.z) && this.canSpray
    if(!shoot && this.flowing){this.flowing=false;this.ownJet=false}
    if(this.work && action?.id!==this.work){
      if(this.work==='pcord' && op?.done)g.success('a_cord',this.ownWork)
      if(this.work==='ppull' && op?.goal()!=='winch')g.success('a_winch',this.ownWork)
      this.work='';this.hold=0
    }
    const button=this.flowing || this.work?'':action?.icon??(shoot?'straight':'')
    const request=g.request(!!button,action?lessonId(action):'sp')
    if(request){
      if(shoot){this.flowing=true;this.manualSpray=this.ownJet=request==='manual'}
      else if(action){this.work=action.id;this.ownWork=request==='manual';this.hold=0}

    }
    const movement=g.steer(p,map,t,dt,!!action||shoot,shoot)
    const [mx,my]=this.work || this.flowing?[0,0]:movement
    if(!mx && !my)p.vx=p.vz=0
    const beforeX=p.x,beforeZ=p.z
    p.update(dt,mx,my,g.auto?undefined:hose.allow)
    if(g.helping && (p.x!==beforeX || p.z!==beforeZ))g.assisted=true
    if((mx||my) && Math.hypot(t.x-p.x,t.z-p.z)<d-.001 && !g.helping){
      this.travel+=Math.hypot(p.x-beforeX,p.z-beforeZ)
      if(this.travel>.32){
        if(g.walking)g.moved('pt')
        else if(i.mx||i.my)g.moved('mv')
        this.travel=0
      }
    }
    if(g.auto && (s.hole[p.cell()]||L.weak[p.cell()] && s.tread(p.cell(),0)<.1)){p.x=beforeX;p.z=beforeZ}
    s.advance(dt*(g.slow?.35:1))
    if(action && this.work){
      if(action.live){
        action.live(action.label!=='鬆手',dt);this.hold=.5
        const pos=op?.prog()??0
        if(Math.abs(pos-this.pulledDistance)>6){this.pulledDistance=pos;g.made()}
      }
      else if(door?.locked){if(this.axeT<=0)action.run()}
      else if(door && door.target>.1 && door.target<.7 && this.hold<.8){
        this.hold+=dt
        for(const r of [door.a,door.b])if(r>=0){const z=s.z[r];z.gas=Math.max(0,z.gas-dt*2);z.T=Math.max(50,z.T-dt*300)}
      }else if((this.hold+=dt/(action.dur??.18))>=1){
        action.run()
        if(door?.state==='crack' || action.id==='pcord' && op && !op.done)this.hold=0
        else{
          if(this.ownWork && v)count(h.save,'lift')
          g.success(lessonId(action),this.ownWork);this.work='';this.hold=0
          this.target=undefined
        }
      }
    }
    if(this.axeT>0){this.axeT-=dt;if(this.hit && (this.hitAt-=dt)<=0){this.hit();this.hit=null;if(door?.state==='broken'){g.success('a_axe',this.ownWork);this.work='';this.target=undefined}}}
    const mist=door?.state==='crack' && !!this.work
    const want=this.flowing || mist
    hose.fog=mist || p.smoke>.32 && d<3
    const {vm}=h
    vm.tail.getWorldPosition(hose.hand);if(hose.held)hose.trail(p.x,p.z,dt)
    p.apply(cam);cam.updateMatrixWorld()
    const tip=vm.tip.getWorldPosition(this.v1)
    if(tip.distanceTo(cam.position)>1.8)tip.copy(cam.position)
    const dir=this.v2.set(t.x,t.y,t.z).sub(tip).normalize()
    hose.update(dt,want,p,tip,dir,w.tier.drops)
    if(want && !mx && !my){p.x=beforeX;p.z=beforeZ}
    if(this.flowing && shoot && hose.flow>.1){
      const hit=s.splash(t.x,t.y,t.z,dt*hose.flow*3,hose.fog)
      if(hit && s.burn[L.idx(t.x,t.z)]<=.05){
        if(this.ownJet){g.success('sp');this.ownJet=false}else g.made()
        if(!this.manualSpray)this.flowing=false
        this.target=undefined
      }
    }
    this.knock(dt);op?.update(dt)
    for(const v of this.vics)this.vic(v,dt)
    if(this.carry && this.inExit()){this.deliver();this.exitTarget=undefined;g.success();this.target=undefined}
    for(const n of this.npc)n.update(dt)
    this.events(dt)
    if(g.auto)p.heat=Math.min(p.heat,.92)
    this.vitals(dt)
    if(this.evac){
      if(this.inExit() && this.people>=m.need)this.leftT=this.evacT
      h.hud.count(this.done || g.auto && this.evacT<=12 ? -1 : this.evacT)
    }
    if(this.people>=m.need && m.fire)this.mop+=dt
    if(this.canLeave() && this.inExit() && !this.carry && !this.done)this.finish(true)
    this.hud(dt,want)
    vm.update(dt,{pose:this.carry||op?.busy?'carry':this.axeT>0?'axe':hose.held?'hose':'none',flow:hose.flow,fog:hose.fog,vx:0,bob:p.bob,look:[0,0],size:1,breath:p.breath,low:0})
    if(g.age<3 && !i.mx && !i.my && !this.flowing && this.los(t.x,t.z)){
      const k=Math.min(1,(3-g.age)/2)
      cam.position.lerp(this.v1.set(t.x,t.y+.3,t.z),.58*k*k)
      cam.lookAt(t.x,t.y,t.z)
    }
    this.trail.update(dt,this.t,true)
    if(m.need>1)g.tally(this.people,m.need)
    const stage=this.carry || this.canLeave()?2:fire || door || op && !op.done?0:1
    if(action)t={...t,icon:action.icon}
    g.world(cam,t,this.work || this.flowing?'':button,[op?'hose':m.fire?'straight':'door','carry','out'],stage)
    if(this.work||this.flowing||g.walking||this.done)h.coach?.none()
    else g.show()
  }
  update(dt: number) {
    /* 水帶、鋼索一格最多重算一條，免得一起送上顯示卡 */ Drag.tok = 1
    const { p, h, hose } = this, s = this.w.sim, { L } = s, inp = h.input; if (!this.done) this.t += dt; if (this.done && (this.over -= dt) <= 0 && this.res) { const r = this.res; this.res = null; h.end(r); return }
    if (this.pipes) {
      if(h.guide && h.guide.freeze>0){h.guide.freeze-=dt;return}
      this.pipes.tick(this.t,this.m.par)
      const g=h.guide,j=this.pipes.next
      if(!this.done && g && j!==undefined){
        g.tick(dt,'pipe'+j,this.pipes.state.left[j])
        this.pipeSteps(j)
        if(g.due('pipe')){g.consume();this.turnPipe(j,false)}
        else g.show({id:'pipe',kind:'tap',at:'.pipes [data-a=p'+j+']'})
      }else if (!this.done && h.coach) this.pipes.teach(h.coach,dt)
      return
    }
    if(h.guide){this.rescue(dt,h.guide);return}
    /* 拋水管、拉繩看手指真的滑了幾像素，不受視角靈敏度、螢幕寬度影響；按著水柱瞄準的不算 */ const drag = inp.spray ? 0 : inp.dropped - this.dropN || 0; this.dropN = inp.dropped; let [lx, ly] = inp.look2(); if (this.op?.swipe(drag, dt)) ly = 0; const sl = this.done ? 0.2 : 1; if (!this.falling) p.look(lx * sl, ly * sl); /* 抬頭（或低頭）太久又沒在做事：慢慢轉回水平，才不會整片天花板 */ if (lx || ly || inp.spray || inp.hold || this.auto.g || (this.flat < 2 && p.pitch < 0.45 && p.pitch > -0.85)) this.flat = 0; else if ((this.flat += dt) > 2) { p.pitch += (-0.06 - p.pitch) * Math.min(1, dt * 1.8); if (Math.abs(p.pitch + 0.06) < 0.05) this.flat = 0 } const c = h.coach; if (inp.take('crouch')) { p.crouch = !p.crouch; h.audio.step(0.5); if (p.crouch) c?.did('cr') } if (inp.take('fog')) { hose.fog = !hose.fog; h.audio.click(0.15, 1400); if (hose.fog) c?.did('fg'); else { c?.did('fs'); this.jetT = this.t + 15 } } if (inp.take('tic') && !this.carry) { this.tic = !this.tic; h.audio.click(0.12, 3000); if (this.tic) c?.did('ti') } if (inp.take('drop') && this.carry) this.putDown()
    /* 還沒過關的人抱著人、有蹲低：熱得慢一點，兩手都沒空，不能噴水 */ p.shield = this.firstRun && this.m.id === 'apartment' && p.crouch ? 2.5 : this.carry && p.crouch && !this.h.save.best[this.m.id] ? 1.7 : 1; p.load = this.carry ? { adult: 0.64, elder: 0.76, child: 0.9, cat: 0.96, dog: 0.86 }[this.carry.d.kind] : 1; p.safe = this.inExit(); let lead = 1; const go = this.walk(dt), still = this.done || this.falling; if (!still) { if (go) this.hot(dt, this.auto.mx, this.auto.my); else { lead = this.leash(dt); this.kitty(dt); this.tend(dt); this.unwall(dt); const side = this.face(dt); this.hot(dt, inp.mx * lead * side, inp.my * this.wall(dt) * lead) } } this.guide(dt); this.trot(dt); this.breathe(dt); if (!still) { if ((this.lean || (this.care && inp.my < -0.2)) && !go) { this.px *= 0.25; this.pz *= 0.25 } this.funnel(dt) } p.update(dt, still ? 0 : this.px, still ? 0 : this.pz, hose.allow); s.advance(dt)
    // 樓板
    const cell = p.cell(), st = s.tread(cell, dt * Math.min(1, Math.hypot(p.vx, p.vz) + 0.3) * (p.crouch ? 0.4 : 1)); if (cell >= 0 && L.weak[cell] && st < 0.72 && !this.falling) { p.shake = Math.max(p.shake, 0.28); if (!this.said.has('creak' + ((this.t / 1.3) | 0))) { this.said.add('creak' + ((this.t / 1.3) | 0)); h.audio.groan() } this.once('floor', () => h.hud.big('地板將塌', true, 1.8)) } if (cell >= 0 && s.hole[cell] && !this.falling) { this.falling = 0.01; h.audio.crash(); p.shake = 1 } if (this.falling) { this.falling += dt; p.fall = Math.min(2.3, this.falling * this.falling * 5); if (this.falling > 0.7) this.finish(false, 'floor') }
    // 動作
    const A = this.done || this.falling ? [] : this.acts(), a0 = A[0], a1 = A[1]; this.nearA = !!a0; h.hud.acts(A); const near = a0?.id ?? ''; if (inp.take('act') && a0 && !a0.hold) { /* 破門要敲到破、拉繩要拉到發動，才算會 */ a0.run(); if (a0.icon !== 'axe' && a0.icon !== 'cord') c?.did(lessonId(a0)) } /* 副按鈕一律點一下就做 */ if (inp.take('act2') && a1) { this.hold = 0; this.holdId = ''; a1.run(); c?.did('b_' + a1.icon) }
    /* 往人或動物身上靠：慢慢抱起來，不按鈕也行；站在旁邊什麼都不做，四秒後也會抱起（按過三次的人就不代勞） */ const isV = a0?.id[0] === 'v' && !this.done, paw = a0?.icon === 'paw', /* 自己按住做過一次，之後才代勞 */ can = !!a0 && this.knows(lessonId(a0)), lean = this.lean = can && isV && inp.my < -0.3 && (!paw || !!this.care), auto = can && ((isV && !!this.care && inp.my < 0.3) || (this.rookie && !this.done && (a0?.id === 'lid' || a0?.id === 'gas')))
    if (a0?.live) { this.hold = 0; this.holdId = ''; const k = a0.live(inp.hold && !this.done, dt); h.hud.progress(k, k > 0.66) } else if (a0?.hold && (inp.hold || lean || auto) && !this.done) { if (this.holdId !== near) { this.holdId = near; this.hold = 0 } this.hold += inp.hold ? dt / (a0.dur ?? 0.8) : lean ? (paw ? dt / 2 : (dt / (a0.dur ?? 0.8)) * 0.6) : dt / 4; if (this.hold >= 1) { if (isV && inp.hold) { count(this.h.save,'lift') } if (inp.hold) c?.did(lessonId(a0)); this.hold = 0; this.holdId = ''; inp.hold = false; a0.run() } } else if (this.hold > 0) this.hold = Math.max(0, this.hold - dt * (this.care || this.rookie ? 0.4 : 3)); if (!a0?.live) h.hud.progress(this.hold)
    /* 第一次出勤：人救到、火也滅了，在門外站五秒就收隊（自己按過「收隊」的才代勞） */ if (this.rookie && a0?.id === 'leave' && this.knows('a_truck')) { if ((this.leaveT += dt) > 5) { this.leaveT = -99; a0.run() } } else this.leaveT = 0
    if (this.axeT > 0) { this.axeT -= dt; if (this.hit && (this.hitAt -= dt) <= 0) { this.hit(); this.hit = null } }
    // 水帶與噴水
    const vm = h.vm, ask = inp.spray && !this.carry && this.axeT <= 0 && !this.done && !this.op?.busy, want = ask && (this.op?.canSpray ?? true); if (ask && !want) this.once('nowater' + ((this.t / 6) | 0), () => h.hud.big('沒水了！', true)); if (want) this.assist(dt, lx || ly ? 0 : 1); else if (this.tilted) { /* 火滅了：把剛才低頭的角度還回去 */ if (ly) this.tilted = 0; else if ((this.tilt0 -= dt) < 0) { const v = Math.abs(this.tilted) < 0.01 ? this.tilted : this.tilted * Math.min(1, dt * 2.6); p.pitch -= v; this.tilted -= v } } const nz = vm.tip.getWorldPosition(this.v1), dir = p.dir(this.v2); if (nz.distanceTo(this.w.cam.position) > 2) nz.copy(this.w.cam.position); vm.tail.getWorldPosition(hose.hand); if (hose.held) hose.trail(p.x, p.z, dt); hose.update(dt, want, p, nz, dir, this.w.tier.drops); this.op?.update(dt); this.knock(dt); if (hose.taut > 0.05 && Math.hypot(inp.mx, inp.my) > 0.3) this.once('taut' + ((this.t / 14) | 0), () => h.hud.big('水帶到限'))
    // 受困者
    for (const v of this.vics) this.vic(v, dt); if (!this.done && this.carry && this.inExit()) this.deliver(); for (const n of this.npc) n.update(dt)
    /* 眼前有人或動物（救出來的、圍觀的也算）：頭燈調暗，才不會照得發白 */ { let q = 9; const near = (g: THREE.Object3D, out: boolean) => { if (!g.visible) return; const [d, f] = FACE(g.position, p), e = out && d > 2 ? d + (d - 2) * 1.5 : d; if (f > 0.7 && e < q) q = e }; for (const v of this.vics) near(v.p.g, v.state !== 'wait'); for (const n of this.npc) near(n.g, true); for (const n of this.w.street?.folk ?? []) near(n.g, true); this.w.face = q * 0.6 }
    // 門縫吸氣提示
    if (Math.random() < dt * 9) for (const d of L.doors) { if (d.kind === 'gap' || d.open01 > 0.5 || (d.x - p.x) ** 2 + (d.z - p.z) ** 2 > 60) continue; const zz = [d.a, d.b].map((r) => (r >= 0 ? s.z[r] : null)), hot = zz.findIndex((z) => z && z.s > 1 && z.T > 200); if (hot < 0) continue; const side = hot === 0 ? 1 : -1, ph = Math.sin(this.t * 2.6), X = d.ax === 'x', sx = X ? 0 : side * 0.17, sz = X ? side * 0.17 : 0; if (ph > 0) this.w.pool.add({ x: d.x + sx + (X ? (Math.random() - 0.5) * d.w : 0), y: Math.random() < 0.6 ? d.h - 0.05 : 0.05, z: d.z + sz + (X ? 0 : (Math.random() - 0.5) * d.w), vx: sx * 2.4, vy: 0.25, vz: sz * 2.4, life: 1.1, s0: 0.1, s1: 0.5, r: 0.12, g: 0.11, b: 0.1, a: 0.55 }) }
    this.events(dt); this.script(dt); this.teach(dt, A, want && hose.flow > 0.05); this.vitals(dt); this.hud(dt, want)
    // 手部與鏡頭
    const pose: Pose = this.carry || this.op?.busy ? 'carry' : this.axeT > 0 ? 'axe' : a0?.id[0] === 't' && this.hold > 0 ? 'touch' : this.knob && this.knob.t < 1.7 && !inp.spray ? 'none' : hose.held ? 'hose' : 'none'; vm.touch01 = this.hold; p.apply(this.w.cam); vm.update(dt, { pose, flow: hose.flow, fog: hose.fog, vx: 0, bob: p.bob, look: [lx, ly], size: this.carry ? { adult: 1, elder: 0.9, child: 0.45, cat: 1, dog: 1 }[this.carry.d.kind] : 1, breath: p.breath, low: 0 })
  }
  private vic(v: Vic, dt: number) {
    const p = this.p, s = this.w.sim, h = this.h; if (v.p.g.visible) v.p.update(dt); if (v.state === 'safe' || v.state === 'lost' || this.done) return
    const x = v.state === 'carried' ? p.x : v.x, z = v.state === 'carried' ? p.z : v.z, sm = s.smokeAt(x, 0.6, z), T = s.tempAt(x, 0.5, z); v.life -= dt * (this.firstRun ? 0.55 : 1) * (0.4 + sm * 0.8 + Math.min(2.4, Math.max(0, (T - 60) / 110))) * (v.state === 'carried' ? 0.4 : 1) * (this.evac ? 0.3 : 1)
    if (v.life <= 0) { v.state = 'lost'; v.p.g.visible = false; if (this.carry === v) { this.carry = null; this.setCarry(null) } h.audio.fail(); if (!v.bonus && this.vics.filter((q) => !q.bonus && q.state !== 'lost').length < this.m.need) this.finish(false, 'late'); return }
    if (v.state === 'carried') return; const [d, f] = FACE(v, p), los = d < 11 && this.los(v.x, v.z); if (!v.seen && los && f > 0.4 && (d < 2.2 || this.tic || (d < 7 && s.smokeAt(v.x, 0.8, v.z) < 0.45 && p.smoke < 0.5))) { v.seen = true; h.audio.tone(1040, 0.25, 0.08, 'triangle'); h.hud.big(`${v.d.name}！`) }
    if (d < 6.5 && v.d.state === 'sit') { const want = Math.atan2(p.x - v.x, p.z - v.z); let e = want - v.p.g.rotation.y; e = Math.atan2(Math.sin(e), Math.cos(e)); v.p.g.rotation.y += Math.max(-1, Math.min(1, e * 1.6)) * dt * 2.6 }
    if ((v.cryT -= dt) < 0 && d < 22) { v.cryT = 4.5 + Math.random() * 4; const a = Math.atan2(v.x - p.x, -(v.z - p.z)) + p.yaw, pan = Math.sin(a) * 0.8, k = Math.min(1, 1.6 / (0.6 + d * 0.28)) * (los ? 1 : 0.6); if (v.who === 'cat') h.audio.meow(pan, k); else if (v.who === 'dog') h.audio.bark(pan, k); else if (v.d.state === 'down') h.audio.knock(pan, k); else { h.audio.cough(pan, k, v.d.kind === 'child' ? 1.5 : 1); if (v.d.kind === 'child') h.audio.knock(pan, k * 0.6) } if (d < 15 && !(los && f > 0.75 && p.smoke < 0.4)) h.hud.cry(a) }
  }
  blast(x: number, z: number, k: number, R: number) { const p = this.p, d = Math.hypot(p.x - x, p.z - z); if (d > R) return; const e = (1 - d / R) * k * (p.crouch ? 0.4 : 1) * (this.hose.flow > 0.3 && this.hose.fog ? 0.55 : 1) / this.gear.heat; p.heat = Math.min(1.02, p.heat + e); this.dmg = Math.max(this.dmg, e * 2); p.push(((p.x - x) / (d + 0.1)) * 0.5, ((p.z - z) / (d + 0.1)) * 0.5) }
  private events(dt: number) {
    const s = this.w.sim, { L } = s, h = this.h, p = this.p, a = h.audio; this.oilCd -= dt; const here = L.roomAt(p.x, p.z)
    for (const e of s.drain()) {
      if (e.t === 'charge') { a.suck(); p.shake = Math.max(p.shake, 0.3); h.hud.big('退後！', true) }
      else if (e.t === 'backdraft') { this.bds++; const d = L.doors[e.door!], X = d.ax === 'x', sd = e.room === d.a ? 1 : -1; a.boom(1.2); this.flash = 1.5; p.shake = 1.2; for (let i = 0; i < 26; i++) this.w.pool.spark(d.x, 0.5 + Math.random() * 1.5, d.z, 5); for (let i = 0; i < 12; i++) this.w.smokePuff(d.x, 0.4 + Math.random() * 1.6, d.z, X ? 0 : sd * 3, X ? sd * 3 : 0, 1); this.jets.push({ x: d.x, z: d.z, dx: X ? 0 : sd, dz: X ? sd : 0, t: 1.7 }); if (this.los(d.x + (X ? 0 : sd * 0.4), d.z + (X ? sd * 0.4 : 0))) this.blast(d.x, d.z, 0.95, 7.5) }
      else if (e.t === 'flashover') { if (L.rooms[e.room!].out) continue; a.boom(0.8); this.flash = Math.max(this.flash, here === e.room ? 1.3 : 0.4); p.shake = Math.max(p.shake, 0.8); if (here === e.room) { this.blast(p.x, p.z, 0.62, 5); h.hud.big('快出去！', true, 1.8) } }
      else if (e.t === 'rollover') { if (here === e.room) { a.flare(); this.lowT = 5 } }
      else if (e.t === 'window') { this.w.view.breakWin(e.win!); const d = Math.hypot(e.x! - p.x, e.z! - p.z); if (d < 18) { const an = Math.atan2(e.x! - p.x, -(e.z! - p.z)) + p.yaw; a.glass(Math.sin(an) * 0.8) } for (let i = 0; i < 10; i++) this.w.pool.add({ x: e.x!, y: 1 + Math.random(), z: e.z!, vx: (Math.random() - 0.5) * 2, vy: Math.random(), vz: (Math.random() - 0.5) * 2, life: 0.8, s0: 0.03, s1: 0.02, r: 0.6, g: 0.7, b: 0.75, a: 0.9, k: K.dot }) }
      else if (e.t === 'oilflare') { if (this.oilCd > 0) continue; this.oilCd = 0.9; a.flare(); this.flash = Math.max(this.flash, 0.6); this.jets.push({ x: e.x!, z: e.z!, dx: 0, dz: 0, t: 0.8 }); this.blast(e.x!, e.z!, 0.26, 4); h.hud.big('別沖水！', true, 1.8); this.fogT = 5 }
      else if (e.t === 'collapse') { a.crash(); a.boom(0.35); p.shake = Math.max(p.shake, 0.7); for (let i = 0; i < 10; i++) this.w.smokePuff(e.x! + Math.random() - 0.5, 0.1, e.z! + Math.random() - 0.5, 0, 0, 0.6) }
    }
    for (const j of this.jets) { j.t -= dt; const u = 1 - j.t / 1.7; for (let i = 0; i < 4; i++) this.w.fl.extra.push({ x: j.x + j.dx * (0.5 + i * 0.9 * Math.min(1, u * 4)) + (Math.random() - 0.5) * 0.15, y: j.dx || j.dz ? 0.25 + i * 0.1 : 0.85, z: j.z + j.dz * (0.5 + i * 0.9 * Math.min(1, u * 4)), w: 1.5 + i * 0.35, h: j.dx || j.dz ? 2.1 : 1.6, k: Math.min(1, j.t * 1.6), seed: 0.11 + i * 0.23 }) } this.jets = this.jets.filter((j) => j.t > 0)
  }
  private vitals(dt: number) {
    const p = this.p, h = this.h; if (this.done) return; this.maxHeat = Math.max(this.maxHeat, p.heat); if (p.air <= 0) { this.dry += dt; p.heat = Math.min(1.02, p.heat + dt * 0.10); this.once('dry', () => { h.hud.big('沒氣了！', true, 2); h.audio.alarm() }) } if (p.air < 0.25) this.once('low', () => h.audio.alarm()); if (p.air > 0.5) this.said.delete('low')
    if (p.heat > 0.55) this.lowT = Math.max(this.lowT, 1); if (this.rookie && p.air > 0) p.heat = Math.min(p.heat, 0.94); if (p.heat >= 1) this.finish(false, p.air <= 0 ? 'air' : 'heat')
    if (this.evac && !this.done) { if (this.evacT > 0) { /* 第一次過這關的人：手在示範的時候，倒數放慢，照著做才來得及 */ const o = this.evacT; this.evacT -= dt * (this.newbie && h.coach?.cur ? 0.15 : 1); if (this.evacT < 20 && Math.ceil(o) !== Math.ceil(this.evacT)) h.audio.tone(this.evacT < 6 ? 1500 : 1000, 0.1, 0.1, 'square'); const k = 1 - this.evacT / this.m.evac!.sec; for (const z of this.w.sim.z) if (z.H > 4) { z.roll = Math.max(z.roll, k * 0.9); z.T = Math.max(z.T, 90 + k * 260); z.s = Math.max(z.s, z.H * (0.25 + k * 0.38)); z.dens = Math.max(z.dens, 0.45 + k * 0.5) } if (this.evacT <= 0) this.big() } }
  }
  /** 倒數結束：整棟閃燃 */
  private big() { if (this.m.evac?.flare && this.people < this.m.need) { this.h.hud.count(-1); this.finish(false, 'missing'); return } const s = this.w.sim; this.h.audio.boom(1.6); this.flash = 2; this.p.shake = 1.4; s.z.forEach((z, i) => { if (!s.L.rooms[i].out && z.H > 4) s.flashover(i) }); if (this.people >= this.m.need) { if (!this.inExit()) { this.pulled = true; this.p.heat = 0.9 } this.finish(true) } else { if (!this.inExit()) this.p.heat = 1; this.finish(false, 'evac') } }
  /** 人都救完了又回頭找寵物、來不及出來：隊友拉一把，少一顆星 */
  pulled = false
  private script(dt: number) {
    const m = this.m, h = this.h.hud, s = this.w.sim, { p } = this, out = this.inExit(), left = this.vics.some((v) => v.bonus && v.state === 'wait') ? 1 : 0; if (this.done) return
    this.lowT -= dt; this.fogT -= dt; h.glow('cr', this.lowT > 0 && !p.crouch); h.glow('fog', this.fogT > 0 && !this.hose.fog);
    if (m.evac?.flare && out && this.canLeave()) {
      this.leftT = this.evacT; h.count(-1); h.goal(''); h.pins([]); this.finish(true); return
    }
    if (this.evac) { h.count(Math.max(0, this.evacT)); const pet = left > 0 && this.people >= m.need && this.evacT > 2.3; if (pet) { h.goal('out'); this.once('petgo', () => this.say('還有動物', true, 'pet')); if (!this.leftT) this.leftT = this.evacT; if (this.evacT < 14 && out) this.evacT = Math.min(this.evacT, 2.2) } else { h.goal(this.people >= m.need || this.carry ? 'out' : ''); if (this.people >= m.need && out) { if (!this.said.has('final')) this.leftT = this.evacT; this.once('final', () => { this.evacT = Math.min(this.evacT, 2.2) }) } } }
    else if (this.people < m.need) h.goal(this.carry ? 'out' : '')
    else if (this.op && !this.op.done) h.goal(this.op.goal())
    else if (m.fire && !this.fireOut()) { this.mop += dt; h.goal('heat', Math.min(0.99, s.totalBurn() / s.peak)) }
    else if (this.canLeave()) { h.goal('truck'); this.once('ok', () => { this.h.audio.ok(); if (left) this.say('還有動物', false, 'pet') }); if (!left && out) this.finish(true) }
    this.pins(out) }
  private eyed = new Map<Vic, number>()
  /** 現在看得到（剛被門框擋住半秒內也算，標記才不會閃） */
  private sees(v: Vic) { if (this.los(v.x, v.z)) this.eyed.set(v, this.t); return this.t - (this.eyed.get(v) ?? -9) < 0.5 }
  private lowT = 0; private fogT = 0; private pv = new THREE.Vector3(); private v1 = new THREE.Vector3(); private v2 = new THREE.Vector3(); private hotC = -1; private hotT = 0
  private hereR = -9; private hereT = 0; private who: Vic | null = null; private flat = 0; private inside = false; private way: Door | null = null; private wayT = 0
  /** 要去哪裡：入口、出口、剩下的火、看到的人，直接標在畫面上 */
  private pins(out: boolean) {
    const m = this.m, p = this.p, s = this.w.sim, cam = this.w.cam, L: Pin[] = [], done = this.people >= m.need, home = !out && (!!this.carry || p.air < 0.25 || (done && (!this.op || this.op.done) && (this.evac || !m.fire || this.fireOut()))); p.apply(cam); cam.updateWorldMatrix(false, false)
    if (!out) this.inside = true; else if (!this.inside && !this.carry) { let D: Door | null = null, b = 99; for (const d of s.L.doors) { const u = s.L.rooms[d.a], v = s.L.rooms[d.b]; if ((!u || !!u.out) === (!v || !!v.out)) continue; const q = Math.hypot(d.x - m.level.spawn.x, d.z - m.level.spawn.z); if (q < b) { b = q; D = d } } if (D) L.push(pinOf(cam, this.pv.set(D.x, Math.hypot(D.x - p.x, D.z - p.z) > 2.4 ? D.h + 0.25 : 1.75, D.z), 'door')) }
    if (home) { // 出口標記一站一站帶：先指最近該過的門，不會指著牆壁
      if (this.t > this.wayT) { this.wayT = this.t + 0.3; if (s.L.roomAt(p.x, p.z) >= 0) { const w = this.outWay(); this.way = w.length && Math.hypot(w[0].x - p.x, w[0].z - p.z) < 1.1 ? (w[1] ?? null) : (w[0] ?? null) } }
      const n = this.npc[0].g.position, D = this.way; L.push(pinOf(cam, D ? this.aim(D, Math.min(1.7, D.h * 0.75)) : this.pv.set(n.x, 2, n.z), 'out')) }
    /* 還沒看到人：只標下一扇該過的門，不說人在哪；到了同一間才指出來。標記一直都在，不用猜 */
    else if (!this.carry && !done && !L.length) {
      if (this.t > this.wayT) { this.wayT = this.t + 0.3; const r = s.L.roomAt(p.x, p.z); if (r !== this.hereR) { this.hereR = r; this.hereT = this.t } let b = 1e9; const had = this.way; this.way = null; this.who = null; for (const v of this.vics) { const d = Math.hypot(v.x - p.x, v.z - p.z); /* 近的先救，但撐不久的往前排 */ const k = d + v.life / 15; if (v.state === 'wait' && !v.bonus && k < b) { b = k; this.who = v } } if (r >= 0 && this.who) { const w = s.L.route(p.x, p.z, (q) => (s.z[q].T > 300 ? 9 : 0) + (s.z[q].burning > 12 ? 9 : 0), this.who); this.way = (w.length && w[0].open01 > 0.7 && Math.hypot(w[0].x - p.x, w[0].z - p.z) < 1.1 ? w[1] : w[0]) ?? null } if (had && !this.way) this.hereT = this.t }
      const D = this.way, v = this.who; /* 看過但隔著牆：一樣指下一個門口，不指牆後的人 */ if (v && !(v.seen && this.sees(v))) { if (D) L.push(pinOf(cam, this.aim(D, Math.min(1.7, D.h * 0.75)), 'door')); else L.push(pinOf(cam, this.aim(v, 1.15), v.d.kind === 'child' ? 'child' : 'person', v.life / v.max)) } }
    if (this.auto.g?.near === 0.35) L.push(pinOf(cam, this.pv.set(this.auto.g.x, 0.1, this.auto.g.z), 'dot'))
    if (!this.carry) for (const v of this.vics) if (v.state === 'wait' && (v.seen || (this.evac && v.d.id === m.evac!.who)) && this.sees(v)) L.push(pinOf(cam, this.pv.set(v.x, /* 走近了就抬高，不蓋住臉 */ Math.hypot(v.x - p.x, v.z - p.z) > 1.7 ? 1.15 : 1.75, v.z), v.bonus ? 'paw' : v.d.kind === 'child' ? 'child' : 'person', v.life / v.max))
    if (done && m.fire && !this.carry && !(this.op && !this.op.done && !this.op.hint) && !this.fireOut()) { if (this.t > this.hotT) { this.hotT = this.t + 0.6; let b = -1e9; this.hotC = -1; const R0 = s.L.roomAt(p.x, p.z); /* 先滅近的、同一間的，滅完才指下一把；只挑最旺的會叫人在兩把火之間來回跑 */ for (const i of s.list) { if (s.burn[i] < 0.06 || s.L.mat[i] === FUEL.oil) continue; const v = Math.min(0.5, s.burn[i]) - (s.L.room[i] === R0 ? 0 : 0.25) - 0.08 * Math.hypot(((i % s.L.nx) + 0.5) * C - p.x, (((i / s.L.nx) | 0) + 0.5) * C - p.z); if (v > b) { b = v; this.hotC = i } } } if (this.hotC >= 0) { const x = ((this.hotC % s.L.nx) + 0.5) * C, z = (((this.hotC / s.L.nx) | 0) + 0.5) * C; L.push(pinOf(cam, this.pv.set(x, 1.5, z), 'heat')) } }
    /* 鍋子燒起來：水會讓它爆開，標的是鍋蓋 */ if (!this.carry && s.oilBurning()) { const g = m.level.props.find((q) => q.t === 'stove'); if (g && (done || s.L.roomAt(p.x, p.z) === s.L.roomAt(g.x, g.z + 0.5))) L.push(pinOf(cam, this.pv.set(g.x, 1.5, g.z), 'lid')) }
    /* 水帶放在地上：要用水的時候指回去 */ const lost = !this.carry && !this.hose.held && !!this.hose.dropAt && !this.op?.busy, wet = lost && this.flame(); this.h.hud.prior = wet ? 'hose' : ''; if (lost) { const [x, z] = this.hose.dropAt!; if (done || wet || Math.hypot(x - p.x, z - p.z) > 1.6) L.push(pinOf(cam, this.pv.set(x, 0.7, z), 'hose')) }
    if (this.op && !this.op.done && !this.carry) this.op.pins(L, cam)
    /* 不管在哪、在做什麼，畫面上一定有一個標記指著下一步 */ if (!L.length && !this.done) { const h = this.op && !this.op.done && !this.carry ? this.op.hint() : null, n = this.npc[0].g.position; L.push(h ? pinOf(cam, this.pv.set(h.x, 1.5, h.z), this.op!.goal()) : pinOf(cam, this.pv.set(n.x, 2, n.z), out && !this.carry ? 'truck' : 'out')) }
    this.h.hud.pins(L) }
  /** 最近那把擋在眼前的火（四步內、看得到、在正前方附近）：該噴水了 */
  private flameT = 0; private flameOn = false; /** 那把火在準心的左邊（正）、上面（正）多少 */ private flameE = 0; private flameP = 0; private flameD = 0; private duel = 0; private duelX = 0; private duelZ = 0
  /** 油鍋不算：對它噴水會爆開，那個要蓋鍋蓋 */
  private flame() {
    if (this.t < this.flameT) return this.flameOn; this.flameT = this.t + 0.25; const p = this.p, s = this.w.sim, { L } = s; this.flameOn = false; let b = 4.2
    for (const k of s.list) { if (s.burn[k] < 0.16 || L.mat[k] === FUEL.oil) continue; const x = ((k % L.nx) + 0.5) * C, z = (((k / L.nx) | 0) + 0.5) * C, [d, f] = FACE({ x, z }, p); if (d < b && f > 0.72 && this.los(x, z)) { b = d; this.flameOn = true; const e = Math.atan2(-(x - p.x), -(z - p.z)) - p.yaw; this.flameE = Math.atan2(Math.sin(e), Math.cos(e)); this.flameD = d; this.flameP = Math.atan2(Math.max(0.12, L.top[k] * 0.7) - p.eye, d) - p.pitch } } return this.flameOn }
  private head = new Ahead(); private exitWay = new Ahead()
  private hotOut = false; /** 剛切回水柱：這段時間先別又教開水霧 */ private jetT = 0
  /** 最近的涼快地方：往十六個方向直直走，挑一路上最不燙、走完也不燙的。都很燙就沒有 */
  private cool: { x: number; z: number } | null = null; private coolT = 0; /** 已經退到涼的地方，等身體涼下來 */ private rest = false
  private refuge() { const { p } = this, s = this.w.sim, g = this.map(), hot = (x: number, z: number) => Math.max(0, s.tempAt(x, p.eye, z) - 95) / 330, h0 = hot(p.x, p.z); let b = h0 > 0 ? 1e9 : 0; this.cool = h0 > 0 ? null : { x: p.x, z: p.z }; if (!h0) return
    for (let a = 0; a < 16; a++) { const X = Math.sin(a * 0.3927), Z = Math.cos(a * 0.3927); let sum = 0; for (let i = 1; i <= 32; i++) { const x = p.x + X * i * 0.3, z = p.z + Z * i * 0.3, k = s.L.idx(x, z); if (k < 0 || (i > 2 ? !g.cost(k) : g.wall!(k)) || g.gate?.(k) || s.L.weak[k]) break; if (s.burn[k] > 0.05) sum += 0.3; if (i % 4) continue; const d = hot(x, z); sum += d; if (d < 0.02 && sum + i * 0.004 < b) { b = sum + i * 0.004; this.cool = { x, z } } } } }
  /** 快撐不住了：退到最近的涼快地方（不能叫人穿過火退）；附近都燙，才往進來的路退 */
  private flee(): Demo | null { const { p } = this; this.hotOut = p.heat > (this.hotOut ? 0.25 : 0.5); this.rest = false; if (!this.hotOut) { this.coolT = 0; return null } if (this.t >= this.coolT) { this.coolT = this.t + 0.4; this.refuge() } const C1 = this.cool; if (C1 && Math.hypot(C1.x - p.x, C1.z - p.z) < 0.5) { this.rest = true; return null } const q = C1 ?? this.exitWay.at(this.t, this.map(), p, this.m.level.spawn), l = Math.hypot(q.x - p.x, q.z - p.z), X = (q.x - p.x) / l, Z = (q.z - p.z) / l, sn = Math.sin(p.yaw), cs = Math.cos(p.yaw); return l > 0.3 ? this.h.coach!.push(X * cs - Z * sn, X * sn + Z * cs, this.h.input, 'back') : null }
  /** 往世界上那一點走：在眼前推搖桿，在旁邊先滑畫面 */ private toward(q: { x: number; z: number }) { const p = this.p; return this.h.coach!.toward(Math.atan2(-(q.x - p.x), -(q.z - p.z)) - p.yaw, this.h.input) }
  private winch = 0; private pulled1 = false
  /** 教學的手：現在用得到什麼就教什麼，急的排前面。學會了就收著，停住五秒再示範一次現在該做的 */
  private get canSpray() {
    return !this.done && this.axeT <= 0 && !this.carry && this.hose.held && this.hose.press > 0.02 && !this.op?.busy && (this.op?.canSpray ?? true)
  }
  private teach(dt: number, A: OAct[] | [], flowing = false) {
    const c = this.h.coach, { p, op, hose } = this, i = this.h.input, H = this.h.hud, a0 = A[0], free = this.canSpray; H.glow('a1', !this.done && !this.carry && (this.tutorial ? !!a0 : !!op?.glow())); if (!c) return; /* 倒數撤離沒有時間等五秒：一停手就指路 */ c.wait = this.evac ? 0.4 : this.firstRun ? 0.65 : this.rookie ? FIRST : this.newbie ? NEW : IDLE; c.watch(dt, i, 'mv', free && flowing); if (this.done || this.falling) { c.none(); return }
    /* 拉車：還繃著的時候自己放手，做對兩次就算會了。斷鉤、走開、鬆回來了都不算 */ const taut = a0?.label === '鬆手'; if (!a0?.live) this.pulled1 = false; else { if (i.hold) this.pulled1 = taut; else if (this.pulled1) { this.pulled1 = false; if (i.released && ++this.winch > 1) c.did('a_winch') } /* 繃緊了還按著：不管學過沒有，馬上示範放手 */ if (taut && i.hold) { c.teach(dt, [{ id: 'letgo', kind: 'lift', at: '.a1' }], true); return } }
    const g = op && !this.carry ? op.gesture() : '', far = this.foot && this.trail.len > 0.9 ? this.lead() : null, q = H.suggest(), sq0 = op && !this.carry ? H.find('squad') : null, /* 隊友都在忙就不再叫人派，不然會把他們調來調去；油罐例外 */ sq = sq0 && (op!.spare || sq0.life! >= 0) && (!sq0.off || !c.knows('sq') || (sq0.life! >= 0 && sq0.life! < 0.5)) ? sq0 : null, next = far ? { x: far[0], z: far[1] } : q ? this.head.at(this.t, this.map(), p, { x: q.wx, z: q.wz }, 0.7, c.quiet) : null, go = next ? this.toward(next) : null, fire = this.flame() && free, A1 = A[1], to = next ? Math.atan2(-(next.x - p.x), -(next.z - p.z)) - p.yaw : 0, e = Math.atan2(Math.sin(to), Math.cos(to)); c.wet(hose.hitFire > 0.35, fire, dt)
    /* 開了一條縫、裡面還會轟出來：先往縫裡噴水霧，涼了才教打開 */ const D = free && a0?.id[0] === 'o' ? this.w.sim.L.doors[+a0.id.slice(1)] : null, S = this.w.sim, gas = !!D && D.target > 0.1 && Math.max(D.a >= 0 ? S.backdraftRisk(D.a) : 0, D.b >= 0 ? S.backdraftRisk(D.b) : 0) > 0.3
    /* 眼前有火就先噴，進去才不會被燙倒；同一個地方噴了八秒還滅不完（電池、整排貨架），只要路是通的就叫他繼續走 */ if (Math.hypot(p.x - this.duelX, p.z - this.duelZ) > 2.5) { this.duelX = p.x; this.duelZ = p.z; this.duel = 0 } this.duel = fire && i.spraying ? this.duel + dt : fire ? this.duel : Math.max(0, this.duel - dt); const fight = fire && (this.duel < 8 || !c.knows('sp') || !next || (this.duel < 24 && ((q?.icon === 'heat' && Math.hypot(q.wx - p.x, q.wz - p.z) < 5) || p.heat > 0.22)) || (Math.abs(Math.atan2(Math.sin(this.flameE - e), Math.cos(this.flameE - e))) < 0.5 && this.flameD < Math.hypot(next.x - p.x, next.z - p.z) + 0.6 && this.flameD < 3.4)), aim = fight && c.knows('sp') && !c.knows('sa')
    const K = this.w.sim.L
    let frail = false
    if (K.def.weak && next && !p.crouch) {
      const dx = Math.sin(p.yaw + e), dz = Math.cos(p.yaw + e)
      for (let r = 0; r <= 2; r += 0.5) { const k = K.idx(p.x - dx * r, p.z - dz * r); if (k >= 0 && K.weak[k]) { frail = true; break } }
    }
    /* 熱到一半以上還站著：不管學過什麼，先教退開 */ const away = this.flee(); if (away || this.rest) { c.teach(dt, away ? [away] : [free && fire && !hose.fog && tap('fg', '.fogb', 'Q'), fight && hold('sp', '.spray', 'R'), !p.crouch && tap('cr', '.crb', 'C')], true); return }
    c.teach(dt, [
      g && { id: g, kind: 'drag', at: [view.w * 0.62, view.h * (g === 'su' ? 0.68 : 0.34)], v: [0, g === 'su' ? -120 : 120] },
      free && this.fogT > 0 && !hose.fog && tap('fg', '.fogb', 'Q'), /* 前面的地板裂了：蹲著才撐得住 */ (this.lowT > 0 || frail || (this.firstRun && this.m.id === 'warehouse' && (gas || a0?.icon === 'crack'))) && !p.crouch && tap('cr', '.crb', 'C'),
      c.basics(i, go, Math.abs(e) > 0.12 ? e : fire ? this.flameE : e),
      gas && !hose.fog && tap('fg', '.fogb', 'Q'), gas && hold('sp', '.spray', 'R'),
      a0 && !gas && (a0.live && taut ? { id: 'a_winch', kind: 'lift', at: '.a1' } : { ...(a0.hold ? hold : tap)(lessonId(a0), '.a1', 'E'), loose: !!a0.live }),
      /* 畫面外要人手的地方：第一次、或油罐快撐不住了才指過去；不然一直叫人左右轉頭 */ sq && (sq.off ? this.toward({ x: sq.wx, z: sq.wz }) : { id: 'sq', kind: 'tap', at: [sq.x, sq.y] }),
      /* 水霧射程短：噴了五秒還搆不到，切回水柱 */ fight && hose.fog && !(this.fogT > 0) && !gas && this.duel > 5 && this.flameD > 1.8 && p.heat < 0.5 && tap('fs', '.fogb', 'Q'),
      aim && c.aim(this.flameE, this.flameP, i), fight && hold('sp', '.spray', 'R'),
      /* 站著想的時候：標記可以直接點 */ q && !q.off && !a0 && !fire && !c.knows('pt') && c.idle > 2.5 && { id: 'pt', kind: 'tap', at: [q.x, q.y] }, go, !a0 && !go && c.push(0, -1, i),
      /* 副按鈕：用得到的才教（鎖著的門先摸、濃煙裡破窗）。關門、放下教了反而會照做 */ A1 && c.idle > 1 && (A1.icon === 'hand' || (A1.icon === 'glass' && p.smoke > 0.22)) && tap('b_' + A1.icon, '.a2', 'F'),
      !p.crouch && (p.smoke > 0.22 || c.tour) && tap('cr', '.crb', 'C'), !this.carry && !this.tic && (p.smoke > 0.42 || c.tour) && tap('ti', '.ticb', 'T'), free && !hose.fog && ((p.heat > 0.3 && fire && this.t > this.jetT) || c.tour) && tap('fg', '.fogb', 'Q'), c.tour && free && hold('sp', '.spray', 'R')]) }
  private hud(dt: number, want: boolean) {
    const { p, h, hose } = this; if (!h.guide && h.hud.due) { const L: VicIcon[] = []; for (const v of this.vics) { if (v.bonus && v.d.hidden && !v.seen && v.state === 'wait') continue; L.push({ id: v.d.id, icon: v.bonus ? 'paw' : v.d.kind === 'child' ? 'child' : 'person', state: v.state === 'wait' ? (v.seen ? 'seen' : 'unknown') : v.state, life: v.life / v.max, bonus: v.bonus }) } h.hud.vics(L) } h.hud.gauges(p.air, p.air * this.gear.air, p.heat, hose.press); h.hud.mode(hose.fog, p.crouch, this.tic, this.canSpray); h.hud.update(dt); const u = this.w.pl.comp.uniforms, W0 = this.w
    this.ticK += ((this.tic ? 1 : 0) - this.ticK) * Math.min(1, dt * 9); u.uTic.value = h.guide || this.ticK < 0.02 ? 0 : 1; const asp = view.w / view.h; u.uTicR.value.set(0.5, 0.52 - (1 - this.ticK) * 0.9, Math.min(0.40, asp * 0.21), 0.27); this.mask += (1 - this.mask) * Math.min(1, dt * 2.4); this.fade = Math.max(0, this.fade - dt * 4); this.flash *= Math.exp(-dt * 3.4); this.dmg = Math.max(0, this.dmg - dt * 0.9); this.steamA *= Math.exp(-dt * 1.6); this.wetV += ((want && hose.fog ? 0.55 : 0) + p.steam * 0.9 - this.wetV) * Math.min(1, dt * 0.7)
    const ex = p.breath % 1; u.uMask.value = this.mask; u.uBreath.value = (ex > 0.4 && ex < 0.9 ? Math.sin(((ex - 0.4) / 0.5) * 3.14) : 0) * (0.35 + p.heat * 0.5) * (this.tic ? 0.3 : 1); u.uWetV.value = Math.min(0.9, this.wetV); u.uHeatV.value = Math.max(this.dmg, Math.max(0, p.heat - 0.35) * 1.5); u.uFlash.value = this.flash; u.uDark.value = Math.max(0, p.heat - 0.75) * 2.2 + (p.air <= 0 ? 0.35 : 0) + (this.falling ? this.falling : 0); u.uHaze.value = Math.min(1, Math.max(0, p.temp - 60) / 260); u.uSat.value = 1 - Math.max(0, p.heat - 0.6) * 0.9; u.uFade.value = Math.max(this.fade, this.done && !this.res?.ok ? 1 - this.over : 0)
    h.audio.mix({ fire: W0.near, roar: W0.roar, flow: hose.flow, fog: hose.fog, steam: this.steamA, breath: p.breath, rate: p.rate, mask: true, low: p.air < 0.2, amb: this.inExit() ? 1 : 0.4 }) }
  draw() { this.hose.draw(this.w.pt); this.op?.draw(this.w.pt) }
  dispose() { this.carry=null; this.trail.dispose(); this.setCarry(null); this.w.cam.remove(this.h.vm.root); this.hose.dispose(); this.op?.dispose(); for (const v of [...this.vics.map((q) => q.p), ...this.npc]) v.dispose(); const u = this.w.pl.comp.uniforms; for (const k of ['uMask', 'uBreath', 'uWetV', 'uHeatV', 'uTic', 'uFlash', 'uDark', 'uHaze', 'uFade']) u[k].value = 0; u.uSat.value = 1 }
}
