// 城外篇的動作：拉線。車子用鋼索拖出來、水從溪裡拉過來、隊友一點就衝上去。
// 每個任務一個 Op，掛在 Run 上：給動作鈕、標記、每幀更新、檢查點。
import * as THREE from 'three'
import type { Run } from './run.ts'
import type { MissionDef } from '../missions.ts'
import { buzz, pinOf, type Act, type Pin } from './hud.ts'
import { Drag, hoseMat } from './hose.ts'
import { find } from './auto.ts'
import { rankOf } from './meta.ts'
import { Block, blow, Pump, Winch } from '../sim/ops.ts'
import { Cable, hook, steelMat, suckMat, waterMat } from '../render/line.ts'
import { K, type Particles } from '../render/fx.ts'
import { Builder } from '../render/geo.ts'
import { carIn, tankerIn } from '../render/truck.ts'
import { Person } from '../render/people.ts'
export type OAct = Act & { run: () => void; dur?: number; /** 按住就一直作用；回傳按鈕上的進度 */ live?: (hold: boolean, dt: number) => number }
export interface Hint { x: number; z: number; near: number }
const cl = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x), ease = (u: number) => u * u * (3 - 2 * u), rnd = (a = 1) => (Math.random() - 0.5) * 2 * a
const V = new THREE.Vector3(), V2 = new THREE.Vector3()
const PARK_PROGRESS = { idle: 0, carry: 400, loose: 400, on: 900, home: 2200 }
const TUNNEL_PROGRESS = { ...PARK_PROGRESS, home: 3000 }
/** 拋水管、拉繩要滑幾像素 */ const SWIPE = 56
export abstract class Op {
  cancelGesture() {}
  R: Run; /** 這個動作完成了：可以收隊 */ done = false; /** 兩手都拿著東西：不能噴水、不能抱人 */ busy = false
  /** 有沒有水可以噴 */ get canSpray() { return true } /** 還有隊友閒著 */ get spare() { return true }
  private g0 = 0; private gt = 0
  constructor(R: Run) { this.R = R }
  /** 火勢上限：燒到 cap 格以後蔓延越來越慢，不會在玩家忙別的事時整棟燒光 */
  protected cap(n: number, dt: number) { const s = this.R.w.sim; if (s.growth <= 0) return; this.g0 ||= s.growth; if ((this.gt -= dt) > 0) return; this.gt = 0.5; n *= 1 - 0.45 * this.help; this.R.hose.low = 0.3 + 0.5 * this.help; s.growth = this.g0 * Math.max(0.05, 1 - ease(cl((s.totalBurn() - n * 0.6) / (n * 0.6)))) }
  /** 拖得久就偷偷幫忙：兩分鐘後火勢上限往下掉、復燃變慢，手慢的人也打得完 */ protected get help() { return cl((this.R.t - 110) / 130) }
  abstract acts(): OAct[]
  /** 旁邊沒有別的事可做時才出現 */ late(): OAct[] { return [] }
  abstract pins(L: Pin[], cam: THREE.PerspectiveCamera): void
  abstract goal(): string
  /** 第一次才示範的手勢（畫面上一隻手）；要不要讓動作鈕發光 */ gesture() { return '' } glow() { return false }
  /** 結算用 */ facts(): { snaps?: number; wet?: number } { return {} }
  abstract hint(): Hint | null
  abstract update(dt: number): void
  draw(_pt: Particles) {}
  /** 點標記：自己處理掉就回 true（派隊友），不然就是走過去 */ tap(_p: Pin) { return false }
  /** 手勢：這一格上下滑多少。回 true＝用掉了，不轉視角 */ swipe(_ly: number, _dt: number) { return false }
  abstract prog(): number
  abstract save(): unknown
  abstract restore(q: never): void
  abstract dispose(): void
  protected d(x: number, z: number) { return Math.hypot(this.R.p.x - x, this.R.p.z - z) }
  protected pin(L: Pin[], cam: THREE.PerspectiveCamera, x: number, y: number, z: number, icon: string, life = -1) { L.push(pinOf(cam, V.set(x, y, z), icon, life)) }
}
interface TowO { from: [number, number, number]; x: number; z: number; len: number; w: number; d: number; h: number; /** 鉤子扣在車子中心往哪邊多遠、多高 */ at: number; hy: number; obj: THREE.Group; speed?: number; /** 拿鉤子時站哪裡 */ stand: [number, number]; /** 拉車時站哪裡（車子不會撞過來的那一邊） */ reel: [number, number] }
/** 絞盤拖車：拿鉤子→走到車旁扣上→回絞盤旁按住拉車；太緊要放手，車子越燙繃得越快 */
class Tow {
  st: 'idle' | 'carry' | 'on' | 'loose' | 'home' = 'idle'; w: Winch; b: Block; o: TowO; R: Run; line: Drag; cable = new Cable(); hand = hook(); tip = hook(); hot = 0; private ck = 0; pull = false; moved = 0; private bz = 0; private sp = 0; lift = 0
  onHome: () => void = () => {}
  constructor(R: Run, o: TowO) {
    this.R = R; this.o = o; this.w = new Winch(o.len, (o.speed ?? 1.3) * (1 + 0.13 * R.h.save.up.tow)); this.b = new Block(R.w.sim, o.x, o.z, o.w, o.d, o.h, 'plastic', 3, true); this.line = new Drag(R.w.sim, o.from, 60, steelMat(), 0.014); this.line.mesh.visible = false
    this.hand.position.set(-0.2, -0.2, -0.46); this.hand.scale.setScalar(1.25); this.hand.visible = false; R.w.cam.add(this.hand); this.tip.position.set(o.from[0] + 0.12, o.from[1] - 0.1, o.from[2]); R.w.scene.add(this.line.mesh, this.cable.mesh, this.tip, o.obj); this.place() }
  get x() { return this.o.x - this.w.pos } get hx() { return this.x + this.o.at }
  private place() { const { o } = this; o.obj.position.set(this.x, this.lift, o.z); this.b.move(this.x, o.z) }
  private d = (x: number, z: number) => Math.hypot(this.R.p.x - x, this.R.p.z - z)
  acts(d = this.d): OAct[] {
    const { o, R } = this, a = R.h.audio
    if (this.st === 'idle' && d(o.stand[0], o.stand[1]) < (this.R.firstRun ? 2 : 1.6)) return [{ id: 'phook', icon: 'hook', label: '拿鉤子', run: () => { this.st = 'carry'; this.hand.visible = true; this.tip.visible = false; this.line.path = [[o.from[0], o.from[2]]]; this.line.pick(); a.latch(); a.axe(true); buzz(20) } }]
    if ((this.st === 'carry' || this.st === 'loose') && d(this.hx - 0.35, o.z) < (R.firstRun ? 2.15 : 1.75)) return [{ id: 'pclip', icon: 'hook', label: '扣上', hold: true, dur: 0.6, run: () => this.clip() }]
    return [] }
  /** 還沒學會拉車：鋼索鬆的時候讓動作鈕發光，繃緊了就不亮 */ get wait() { return this.by && !(this.R.h.coach?.knows('a_winch') ?? this.R.h.save.seen.winch) && this.w.ten < 0.55 }
  private clip() { const { R, o } = this; this.st = 'on'; this.w.on = true; this.w.ten = 0.2; this.hand.visible = false; this.tip.visible = true; this.line.mesh.visible = false; R.h.audio.axe(true); R.h.audio.ok(); buzz([24, 30, 40]); R.p.shake = Math.max(R.p.shake, 0.25); for (let i = 0; i < 14; i++) R.w.pool.spark(this.hx, o.hy, o.z, 1.6) }
  /** 鉤好了，人也在絞盤旁：可以拉車 */ get by() { const { p } = this.R, [x, , z] = this.o.from; return this.st === 'on' && Math.hypot(p.x - x, p.z - z) < 3.7 }
  late(): OAct[] { return this.by ? [this.live()] : [] }
  private taut = false; private live(): OAct { /* 繃緊了就直接叫他放手，鬆回來才換回去 */ this.taut = this.w.ten > (this.taut ? 0.5 : 0.66); return { id: 'ppull', icon: 'winch', label: this.taut ? '鬆手' : '拉車', hold: true, run: () => {}, live: (h) => { this.pull = h; return this.w.ten } } }
  update(dt: number) {
    const { R, o, w } = this, a = R.h.audio, pool = R.w.pool, t = R.t; const was = w.pos
    if (this.st === 'carry') { this.hand.getWorldPosition(this.line.hand); this.line.trail(R.p.x, R.p.z, dt); this.line.mesh.visible = true }
    if (this.st === 'on') {
      const e = w.step(dt, this.pull && !R.done, this.hot); if (w.pos !== was) { this.place(); /* 擋在路上的人被輕輕推開 */ const p = R.p, dx = p.x - this.x, dz = p.z - o.z; if (Math.abs(dx) < o.w / 2 + 0.4 && Math.abs(dz) < o.d / 2 + 0.4) p.push(0, (dz >= 0 ? 1 : -1) * dt * 2.4)
        this.moved += w.pos - was; if ((this.sp += (w.pos - was) * 9) > 1) { this.sp = 0; const s = Math.random() < 0.5 ? 1 : -1; pool.spark(this.x + rnd(o.w * 0.35), 0.06, o.z + s * o.d * 0.45, 1.2); if (Math.random() < 0.4) pool.add({ x: this.x + o.w * 0.4 + rnd(0.3), y: 0.12, z: o.z + s * o.d * 0.45, vx: 0.5, vy: 0.35, life: 0.9, s0: 0.15, s1: 0.7, r: 0.3, g: 0.29, b: 0.27, a: 0.18 }) } }
      if ((this.ck += dt * (w.v * 12 + (this.pull ? 3 : 0))) > 1) { this.ck = 0; a.click(0.05 + w.ten * 0.09, 700 + w.ten * 2300) } if (w.ten > 0.62 && (this.bz -= dt) < 0) { this.bz = 0.16; buzz(8 + 26 * w.ten); a.tone(300 + w.ten * 520, 0.1, 0.05 * w.ten, 'sawtooth', 0, 330 + w.ten * 560); R.p.shake = Math.max(R.p.shake, 0.1 * w.ten) }
      if (e === 'snap') { R.h.coach?.oops('a_winch'); this.st = 'loose'; a.crash(); a.axe(true); buzz([60, 40, 90]); R.flash = Math.max(R.flash, 0.35); R.p.shake = 1; R.h.hud.big('斷鉤！', true, 1.4); for (let i = 0; i < 22; i++) pool.spark(this.hx - i * 0.12, o.hy, o.z, 2.6); this.cable.off() }
      if (e === 'home') { if(!R.h.guide)R.h.save.seen.winch = 1; this.st = 'home'; this.place(); a.brake(); a.axe(true); buzz([30, 20, 60]); R.p.shake = 0.6; this.onHome() }
      this.pull = false }
    const T = this.tip.position; if (this.st === 'on' || this.st === 'home') { this.cable.set(V.set(o.from[0], o.from[1], o.from[2]), V2.set(this.hx, o.hy + this.lift, o.z), this.st === 'home' ? 0.12 : Math.max(w.v > 0.1 ? 0.22 : 0.06, w.ten), t); T.set(this.hx, o.hy + this.lift, o.z); this.tip.rotation.set(0, 0, 1.5) } else if (this.st === 'loose') { T.set(this.hx - 0.5, 0.06, o.z + 0.2); this.tip.rotation.set(1.5, 0, 0.4) } }
  pins(P: (x: number, y: number, z: number, icon: string, life?: number) => void) { const { o, st } = this; /* 標記放在拿得到鉤子的那個位置，不是鉤子掛著的地方：站到標記下面就有「拿鉤子」 */ if (st === 'idle') P(o.stand[0], o.from[1] + 0.75, o.stand[1], 'hook'); else if (st === 'carry' || st === 'loose') P(this.hx, o.hy + 0.9, o.z, 'hook'); else if (st === 'on' && !this.by) P(o.from[0], o.from[1] + 0.75, o.from[2], 'winch') }
  hint(): Hint | null { const { o, st } = this; return st === 'idle' ? { x: o.stand[0], z: o.stand[1], near: 0.6 } : st === 'carry' || st === 'loose' ? { x: this.hx - 0.9, z: o.z, near: 0.7 } : st === 'on' ? { x: o.reel[0], z: o.reel[1], near: 0.9 } : null }
  save() { return { st: this.st, pos: this.w.pos } }
  restore(q: { st: Tow['st']; pos: number }) { this.st = q.st === 'carry' ? 'idle' : q.st === 'on' ? 'loose' : q.st; this.w.pos = q.pos; this.w.ten = this.w.v = 0; this.w.on = false; this.pull = false; this.hand.visible = false; this.tip.visible = true; this.line.mesh.visible = false; if (this.st === 'idle') this.tip.position.set(this.o.from[0] + 0.12, this.o.from[1] - 0.1, this.o.from[2]); this.cable.off(); this.o.obj.position.set(this.x, this.lift, this.o.z); this.b.jump(this.x, this.o.z) }
  dispose() { this.line.dispose(); this.cable.dispose(); this.hand.traverse(o=>(o as THREE.Mesh).geometry?.dispose()); this.hand.removeFromParent() }
}
// ── 地下停車場：電動車一直復燃，拖出來泡進水槽 ──
class ParkOp extends Op {
  tow: Tow; private flareT = 9; private nag = 0; fill = -1; private water: THREE.Mesh; private gate = new THREE.Group(); private gk = 1; private bub = 0; private val: THREE.Group; static VX = 12.1; static VZ = 12.62
  constructor(R: Run) { super(R); const b = new Builder(), g = new THREE.Group(); carIn(b, 'paintE', 2, false, 'glassE'); b.box('sign3', 0, 0, 0, 0.001, 0.001, 0.001); g.add(b.build({ shadow: true })); this.tow = new Tow(R, { from: [8.75, 0.72, 11], x: 31, z: 11, len: 31 - 12.1, w: 4.5, d: 1.75, h: 1.45, at: -2.28, hy: 0.42, obj: g, speed: 1.95, stand: [9, 13], reel: [9, 13] })
    this.tow.onHome = () => { this.gk = 0.999; R.h.hud.big('✓') }; const w = (this.water = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.58).rotateX(-Math.PI / 2), waterMat())); w.position.set(12.1, 0.08, 11); R.w.scene.add(w); const u = waterMat().uniforms; u.uFl.value.set(0.25, 0.1); u.uLp.value.set(6.5, 6.2, 11, 1.6); u.uLc.value.setRGB(1.2, 1.25, 1.3)
    const q = new Builder(); q.box('blue', 0, 0, 0, 0.07, 1.02, 2.56, 0.02); for (const z of [-0.9, 0, 0.9]) q.box('metalD', 0.05, 0.04, z, 0.05, 0.94, 0.1, 0.01); q.box('yellow', 0, 1.0, 0, 0.12, 0.07, 2.56, 0.02); this.gate.add(q.build({ shadow: true })); this.gate.position.set(14.94, 0.06, 11); this.gate.rotation.z = -1.52; R.w.scene.add(this.gate)
    const v = new Builder(); v.cyl('red', 0, 0, 0, 0.07, 0.07, 0.86, 12); v.geo('yellow', new THREE.TorusGeometry(0.17, 0.02, 8, 22), 0, 0.98, 0, 0, Math.PI / 2); for (let i = 0; i < 3; i++) v.push(0, 0.965, 0, (i * Math.PI) / 3).box('yellow', 0, 0, 0, 0.33, 0.026, 0.026, 0.006).pop(); v.cyl('brass', 0, 0.86, 0, 0.03, 0.03, 0.14, 10); v.tube('red', [[0, 0.3, 0], [0, 0.34, -0.2], [0, 1.06, -0.26], [0, 1.1, -0.5]], 0.045, 10, 8); this.val = v.build({ shadow: true }); this.val.position.set(ParkOp.VX, 0, ParkOp.VZ + 0.32); R.w.scene.add(this.val) }
  acts() { const { tow: t, R } = this; if (t.st === 'home') return this.fill < 0 && this.d(ParkOp.VX, ParkOp.VZ + 0.5) < 1.9 ? [{ id: 'pvalve', icon: 'valve', label: '放水', hold: true, dur: 1, run: () => { this.fill = 0; R.h.audio.latch(); R.h.audio.ok(); buzz([20, 30, 20]) } }] : []; return t.acts() }
  glow() { return this.tow.wait } facts() { return { snaps: this.tow.w.snaps } }
  late() { return this.tow.late() }
  goal() { return this.tow.st === 'home' ? 'valve' : this.tow.st === 'on' ? 'winch' : 'hook' }
  pins(L: Pin[], cam: THREE.PerspectiveCamera) { const { tow: t } = this, P = (x: number, y: number, z: number, i: string, l = -1) => this.pin(L, cam, x, y, z, i, l); if (t.st === 'home') { if (this.fill < 0) P(ParkOp.VX, 1.5, ParkOp.VZ + 0.3, 'valve') } else if (t.st !== 'idle' || this.free) t.pins(P) }
  /** 人都救完，或人就在絞盤旁邊，才提示鉤子 */ private get free() { return this.R.people >= this.R.m.need || this.d(8.75, 11) < 4 }
  hint() { if (this.done) return null; const t = this.tow; if (t.st === 'home') return this.fill < 0 ? { x: ParkOp.VX, z: ParkOp.VZ + 1.3, near: 0.8 } : null; return t.hint() }
  update(dt: number) {
    this.cap(130, dt); const { tow: t, R } = this, b = t.b, pool = R.w.pool, a = R.h.audio, before = t.x; let fire = b.fire(); t.hot = cl(fire * 1.6 - b.wet() * 0.4); t.lift = 0.12 * ease(cl((t.w.pos - (t.o.len - 5.4)) / 1.2)); t.update(dt)
    /* 電池熱失控：隔幾秒又冒火，拖出來泡水才會停 */ if (!b.gone && !R.done) { if ((this.flareT -= dt) < 0) { const f = before === t.x ? fire : b.fire(); this.flareT = (R.people >= R.m.need ? 7 : 11 + 14 * this.help) + Math.random() * 4; if (f < 0.75) { b.flare(0.62); fire = b.fire(); for (let i = 0; i < 20; i++) pool.spark(t.x + rnd(1.8), 0.35, t.o.z + rnd(1), 3.4); for (let i = 0; i < 6; i++) R.w.smokePuff(t.x + rnd(1.6), 0.5, t.o.z + rnd(0.9), rnd(1.4), rnd(1.4), 1); const d = this.d(t.x, t.o.z); if (d < 16) { a.flare(); R.p.shake = Math.max(R.p.shake, 0.35 * (1 - d / 16)) } if (d < 9 && R.los(t.x, t.o.z)) { R.flash = Math.max(R.flash, 0.4); R.blast(t.x, t.o.z, 0.14, 3.2); if (this.nag++ < 2) R.h.hud.big('復燃！', true, 1.4) } } }
      if (Math.random() < dt * (3 + (before === t.x ? fire : b.fire()) * 9)) { const s = Math.random() < 0.5 ? 1 : -1; pool.add({ x: t.x + rnd(1.9), y: 0.3, z: t.o.z + s * 0.95, vx: rnd(0.5), vy: 0.3, vz: s * (1 + Math.random()), life: 1.1, s0: 0.12, s1: 0.75, r: 0.5, g: 0.5, b: 0.5, a: 0.24 }) } }
    /* 閘門升起、放水、整車泡進去 */ if (t.st === 'home' && this.gk > 0) { this.gk = Math.max(0, this.gk - dt * 1.4); this.gate.rotation.z = -1.52 * ease(this.gk) }
    if (this.fill >= 0) { const o = this.fill; this.fill += dt; const u = ease(cl(this.fill / 4.2)); this.water.position.y = 0.08 + u * 0.86; this.val.rotation.y += dt * (this.fill < 1.5 ? 5 : 0); if (this.fill < 6 && (this.bub += dt * 34) > 1) { for (; this.bub > 1; this.bub--) { const k = Math.random(); if (k < 0.55) pool.steam(12.1 + rnd(2.4), 0.3 + u * 0.8, 11 + rnd(1.1), 1.3 * (b.gone ? 0.5 : 1)); else pool.add({ x: ParkOp.VX + rnd(0.1), y: 1.1, z: 12.2, vx: rnd(0.4), vy: 0.6, vz: -1.6 - Math.random(), life: 0.5, s0: 0.06, s1: 0.03, r: 0.6, g: 0.68, b: 0.76, a: 0.6, k: K.dot }) } }
      if (o === 0) { a.burst(900, 0.5, 4.4, 0.35, 'lowpass', 0, 1500, 0, 0.6) } if (o < 2.6 && this.fill >= 2.6) { b.drown(); a.douse(); a.douse(); buzz([30, 40, 60]); R.steamA = 1.2; for (let i = 0; i < 26; i++) pool.add({ x: 12.1 + rnd(2.4), y: 0.9, z: 11 + rnd(1.1), vx: rnd(0.8), vy: 1.6 + Math.random() * 2.2, vz: rnd(0.8), life: 1.2 + Math.random(), s0: 0.6, s1: 2.6, r: 1.6, g: 1.7, b: 1.8, a: 0.24 }) } if (o < 4.4 && this.fill >= 4.4) { this.done = true; a.toot(); a.cheer(); R.h.hud.big('熄了！', false, 1.8); for (const n of [...R.npc, ...R.vics.map((v) => v.p)]) if (n.g.visible) n.hop = 1.2 } } }
  prog() { return this.tow.w.pos * 40 + PARK_PROGRESS[this.tow.st] + (this.fill >= 0 ? 900 : 0) }
  save() { return { t: this.tow.save(), f: this.fill } }
  restore(q: never) { const s = q as { t: { st: Tow['st']; pos: number }; f: number }; this.tow.lift = 0; this.tow.restore(s.t); /* 水放到一半、車已經泡熄了，都要照那一刻還原 */ this.fill = s.f; this.gk = this.tow.st === 'home' ? 0 : 1; this.gate.rotation.z = -1.52 * ease(this.gk); this.water.position.y = 0.08 + 0.86 * ease(cl(s.f / 4.2)); if (s.f >= 2.6) this.tow.b.drown(); this.flareT = 9; this.done = s.f >= 4.4 }
  dispose() { this.tow.dispose() }
}
// ── 山區民宿：車上的水只夠二十幾秒，把手抬泵搬到溪邊、拋吸水管、拉三下 ──
class InnOp extends Op {
  p: Pump; private wetT = 0; private mesh = new THREE.Group(); private feed: Drag; private suck: Drag; private str: THREE.Group; private fly = -1; private dryN = 0; private acc = 0; private accT = 0; private jerk = 0; private emb = 7; private fall: { x: number; z: number; t: number }[] = []; private thump = 0; static AT = [11.8, 23]; static BK = [25.35, 21.4]; static IN = [29.3, 20.3]; private cord = 0; private cordM: THREE.Mesh
  get canSpray() { return !this.p.dry }
  gesture() { const p = this.p; return p.at !== 'bank' || p.on || this.fly >= 0 || this.d(InnOp.BK[0], InnOp.BK[1]) > 2.3 ? '' : p.dipped ? 'sd' : 'su' }
  facts() { return { wet: this.wetT } }
  constructor(R: Run) { super(R); /* 水箱：階級夠高更大；水源不足的日子更小 */ this.p = new Pump(25 * (rankOf(R.h.save.xp) >= 7 ? 1.3 : 1) * (R.gear.press! < 1 ? 0.65 : 1)); const b = new Builder(); b.box('red', 0, 0.16, 0, 0.62, 0.3, 0.44, 0.05); b.box('metalD', 0, 0.44, 0, 0.5, 0.12, 0.36, 0.04); for (const s of [-1, 1]) { b.tube('alu', [[-0.36, 0.04, s * 0.27], [-0.36, 0.56, s * 0.27], [0, 0.62, s * 0.27], [0.36, 0.56, s * 0.27], [0.36, 0.04, s * 0.27]], 0.018, 20, 7) } b.cyl('alu', 0.31, 0.3, 0, 0.12, 0.12, 0.13, 18, 0, -1.571); b.cyl('brass', -0.31, 0.28, 0.08, 0.06, 0.06, 0.12, 14, 0, 1.571); b.box('black', 0, 0.56, -0.1, 0.3, 0.09, 0.2, 0.03); b.cyl('black', 0.05, 0.3, 0.22, 0.11, 0.11, 0.05, 18, 1.571); const fb = b.build({ shadow: true }); this.mesh.add(fb); void  R.w.scene.add(this.mesh)
    this.feed = new Drag(R.w.sim, [10.2, 0.8, 22.95], 60, hoseMat(), 0.03); this.suck = new Drag(R.w.sim, [InnOp.BK[0] + 0.45, 0.3, InnOp.BK[1]], 20, suckMat(), 0.052); const s = new Builder(); s.lathe('alu', [[0, 0], [0.09, 0.02], [0.1, 0.2], [0.06, 0.24], [0.05, 0.3], [0, 0.3]], 0, -0.15, 0, 14); for (let i = 0; i < 4; i++) s.geo('metalD', new THREE.TorusGeometry(0.101, 0.006, 5, 18), 0, -0.1 + i * 0.05, 0, 0, 1.571); this.str = s.build(); R.w.scene.add(this.feed.mesh, this.suck.mesh, this.str)
    this.cordM = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1, 6).translate(0, 0.5, 0), hoseMat()); R.w.scene.add(this.cordM); this.reset() }
  private reset() { const p = this.p; this.mesh.visible = true; this.feed.mesh.visible = p.at !== 'truck'; this.suck.mesh.visible = this.str.visible = p.at === 'bank'; this.cordM.visible = false; this.setHand(p.at === 'hand'); if (p.at === 'truck') { this.mesh.position.set(InnOp.AT[0], 0, InnOp.AT[1]); this.mesh.rotation.y = 0.3 } else if (p.at === 'bank') this.lay() }
  private setHand(on: boolean) { const { R } = this; this.busy = on; R.holdMesh(on ? this.mesh : null); if (!on && this.mesh.parent !== R.w.scene) R.w.scene.add(this.mesh); this.mesh.scale.setScalar(on ? 0.72 : 1); if (on) { this.mesh.position.set(0, -0.32, -0.12); this.mesh.rotation.set(0.12, 0, 0) } else this.mesh.rotation.set(0, 0, 0) }
  private lay() { const [x, z] = InnOp.BK; this.mesh.position.set(x, 0, z); this.mesh.rotation.y = 0; if (this.p.dipped) this.str.position.set(InnOp.IN[0], -0.7, InnOp.IN[1]); else this.str.position.set(x + 0.7, 0.12, z + 0.25); this.str.rotation.set(0, 0, this.p.dipped ? 2.4 : 1.5); this.pipe() }
  private pipe() { const s = this.suck, t = this.str.position; s.held = true; s.path = [[s.start[0], s.start[2]]]; s.hand.copy(t); s.trail(t.x - 0.4, t.z, 1) }
  private get tight() { return this.p.at === 'truck' && (this.p.tank < 0.62 || this.R.people >= this.R.m.need) }
  acts(): OAct[] { const { p, R } = this, a = R.h.audio, [bx, bz] = InnOp.BK
    if (p.at === 'truck' && this.d(InnOp.AT[0], InnOp.AT[1]) < 2.1) return [{ id: 'pcarry', icon: 'pumpT', label: '搬幫浦', hold: true, dur: 0.5, run: () => { p.at = 'hand'; this.feed.path = [[10.2, 22.95]]; this.feed.pick(); this.feed.mesh.visible = true; this.setHand(true); a.latch(); buzz(30) } }]
    if (p.at === 'hand' && this.d(bx, bz) < 2.3) return [{ id: 'pset', icon: 'drop', label: '放下', run: () => this.set() }]
    if (p.at === 'bank' && this.d(bx, bz) < 2.3) { if (!p.dipped && this.fly < 0) return [{ id: 'pdip', icon: 'siphon', label: '拋下水', run: () => { if(!this.R.h.guide)this.R.h.coach?.did('a_siphon'); this.toss() } }]; if (p.dipped && !p.on) return [{ id: 'pcord', icon: 'cord', label: '拉 ' + this.dots, run: () => { this.byKey = true; this.yank(1) } }] } return [] }
  /** 還要拉幾下 */ private get dots() { return '●'.repeat(this.p.pulls) + '○'.repeat(Math.max(0, this.p.need - this.p.pulls)) }
  private set() { const { p, R } = this; if (p.at !== 'hand') return; p.at = 'bank'; this.setHand(false); this.feed.drop(InnOp.BK[0] - 0.4, InnOp.BK[1]); this.feed.trail(R.p.x, R.p.z, 1); this.suck.mesh.visible = this.str.visible = true; this.lay(); R.h.audio.axe(false); R.p.shake = 0.4; buzz(40) }
  /** 這次發動有沒有用到按鈕：按鈕按的不算學會滑 */ private byKey = false
  private toss() { this.fly = 0; this.R.h.audio.burst(700, 0.8, 0.5, 0.3, 'bandpass', 0, 1700); buzz(16) }
  private yank(k: number) { const { p, R } = this, a = R.h.audio; if (this.cord > 0) return; const e = p.cord(k); if (e === 'weak') return; this.cord = 0.4; this.jerk = 1; R.p.shake = Math.max(R.p.shake, 0.3); buzz([18, 20, 30]); a.burst(1300, 2, 0.18, 0.4, 'bandpass', 0, 2600); for (let i = 0; i < (e === 'run' ? 8 : 3); i++) a.tone(58 + i * 3, 0.1, 0.32, 'sawtooth', 0.12 + i * (e === 'run' ? 0.075 : 0.11), 46); const [x, z] = InnOp.BK; for (let i = 0; i < 7; i++) R.w.pool.add({ x: x - 0.1, y: 0.55, z: z - 0.2, vx: -0.6 + rnd(0.4), vy: 0.8 + Math.random(), vz: rnd(0.4), life: 1.1, s0: 0.1, s1: 0.8, r: 0.12, g: 0.12, b: 0.13, a: 0.4 }); if (e === 'run') { R.h.hud.big('水來了！', false, 1.8); a.ok(); this.feed.surge = 0; if(!R.h.guide)R.h.coach?.did(this.byKey ? 'a_cord' : 'sd'); this.wetT = R.t } }
  cancelGesture() { this.acc = this.accT = 0 }
  swipe(ly: number, dt: number) { const { p } = this; if (p.at !== 'bank' || p.on || this.d(InnOp.BK[0], InnOp.BK[1]) > 2.3) { this.acc = 0; return false } /* 有一格沒收到位移不算停；反方向或拖太久才重來 */ /* 示範是 0.67 秒滑 120 像素：照著做一定夠，慢一點、短一點也行 */ if (this.acc && ((this.accT -= dt) < 0 || ly * this.acc < 0)) this.acc = 0; if (!this.acc) this.accT = 0.85; this.acc += ly; if (p.dipped && this.acc > SWIPE) { this.acc = 0; this.byKey = false; this.yank(1) } else if (!p.dipped && this.fly < 0 && this.acc < -SWIPE) { this.acc = 0; this.R.h.coach?.did('su'); this.toss() } return true }
  goal() { return this.p.at === 'truck' ? 'pumpT' : this.p.at === 'hand' ? 'wave' : this.p.dipped ? 'cord' : 'siphon' }
  pins(L: Pin[], cam: THREE.PerspectiveCamera) { const { p } = this, [bx, bz] = InnOp.BK; if (p.at === 'truck') { if (this.tight || this.d(InnOp.AT[0], InnOp.AT[1]) < 3.4) this.pin(L, cam, InnOp.AT[0], 1.15, InnOp.AT[1], 'pumpT', p.tank < 0.62 ? Math.max(0.02, p.tank) : -1) } else if (p.at === 'hand') this.pin(L, cam, bx, 0.9, bz, 'wave'); else if (!p.on && this.d(bx, bz) > 2.3) this.pin(L, cam, bx, 1.1, bz, p.dipped ? 'cord' : 'siphon') }
  hint() { const { p } = this, [bx, bz] = InnOp.BK; if (this.done || p.on) return null; if (p.at === 'truck') return this.tight ? { x: InnOp.AT[0], z: InnOp.AT[1] - 0.9, near: 0.7 } : null; return { x: bx - 1, z: bz, near: 0.8 } }
  update(dt: number) {
    this.cap(95, dt); for (const z of this.R.w.sim.z) z.flash = Math.min(z.flash, 4); const { p, R } = this, h = R.hose, a = R.h.audio, pool = R.w.pool, [bx, bz] = InnOp.BK; const o = p.head; p.step(dt, R.done ? 0 : h.flow); if (p.on) {
      this.done = true
      // 接通溪水後，兩次示範之間少復燃，水柱擦到火邊也有效。
      if (R.firstRun) { R.w.sim.growth = Math.min(R.w.sim.growth, 0.12); R.w.sim.wideStream = true }
    }
    /* 水帶頭有多少水：車上的水用掉就越噴越短；溪水來了就一直是滿的 */ if (p.on) { h.leak = Math.max(h.leak, 1.6); if (p.head >= 1) h.press = Math.max(h.press, 0.62) } h.press = Math.min(h.press, Math.max(0.02, p.press)); if (p.dry && this.dryN === 0) { this.dryN = 1; R.h.hud.big('沒水了！', true, 1.8); a.alarm(); R.say('溪邊有水！', true) } if (!p.on && p.tank < 0.5 && !this.dryN) { this.dryN = -1; R.h.hud.big('水量 ½', true, 1.4); a.alarm() } if (this.dryN < 0 && p.dry) this.dryN = 0
    if (p.at === 'hand') { V.set(0, -0.6, -0.6); this.feed.hand.copy(R.w.cam.localToWorld(V)); this.feed.trail(R.p.x, R.p.z, dt); if (this.d(bx, bz) < 0.95 && (R.h.coach?.knows('a_drop') ?? true)) this.set() }
    if (this.fly >= 0 && !p.dipped) { this.fly = Math.min(1, this.fly + dt * 1.5); const u = this.fly, s = this.str.position; s.set(bx + 0.7 + (InnOp.IN[0] - bx - 0.7) * u, 0.12 + Math.sin(u * Math.PI) * 1.7 - u * 0.8, bz + 0.25 + (InnOp.IN[1] - bz - 0.25) * u); this.str.rotation.z = 1.5 + u * 7.2; this.pipe(); if (u >= 1) { p.dipped = true; this.fly = -1; this.lay(); a.burst(500, 0.7, 0.7, 0.6, 'lowpass', 0, 200); a.douse(); buzz(30); for (let i = 0; i < 22; i++) pool.add({ x: InnOp.IN[0] + rnd(0.3), y: -0.5, z: InnOp.IN[1] + rnd(0.3), vx: rnd(1.6), vy: 1.6 + Math.random() * 2.2, vz: rnd(1.6), life: 0.8, s0: 0.06, s1: 0.03, r: 0.5, g: 0.6, b: 0.7, a: 0.7, k: K.dot }) } }
    if (this.cord > 0) { this.cord -= dt; const u = Math.sin(cl(this.cord / 0.4) * Math.PI), c = this.cordM; c.visible = u > 0.05; c.position.set(bx - 0.02, 0.34, bz + 0.2); V.set(-0.3, 0.75, 0.65).normalize(); c.quaternion.setFromUnitVectors(V2.set(0, 1, 0), V); c.scale.set(1, 0.1 + u * 0.75, 1) } else this.cordM.visible = false
    this.jerk = Math.max(0, this.jerk - dt * 3); if (p.at === 'bank') { const s = p.on ? 0.006 : this.jerk * 0.03; this.mesh.position.set(bx + rnd(s), Math.abs(rnd(s)), bz + rnd(s)); this.mesh.rotation.z = this.jerk * 0.09; if (p.on && (this.thump -= dt) < 0) { this.thump = 0.12; const d = this.d(bx, bz); a.tone(62, 0.09, 0.2 / (1 + d * 0.22), 'sawtooth', 0, 50); if (Math.random() < 0.5) pool.add({ x: bx - 0.15, y: 0.62, z: bz - 0.22, vx: -0.4, vy: 0.9, vz: rnd(0.3), life: 1.2, s0: 0.08, s1: 0.7, r: 0.1, g: 0.1, b: 0.11, a: 0.25 }) } }
    /* 一股水沿著水帶鼓過來，先到車、再到手上 */ if (p.on && p.head < 1) { this.feed.surge = 1 - Math.min(1, p.head * 2); h.surge = p.head * 2 - 1; this.feed.trail(R.p.x, R.p.z, 0.06); (this.feed as unknown as { dirty: boolean }).dirty = true } else if (o < 1 && p.head >= 1) { this.feed.surge = h.surge = -1; (this.feed as unknown as { dirty: boolean }).dirty = true; this.feed.trail(R.p.x, R.p.z, 1); h.press = 1; a.toot(); buzz([40, 30, 80]); R.p.shake = 0.7; R.p.kick += 2.4; for (const n of R.npc) n.hop = 0.8 }
    /* 風把火星吹過院子：落在柴堆上就是新的火 */ if (!R.done && !R.fireOut2 && (this.emb -= dt) < 0) { this.emb = 8 + Math.random() * 5; const s = R.w.sim, Q = R.m.level.props.filter((q) => q.t === 'logs' && s.burn[s.L.idx(q.x, q.z)] < 0.02 && s.wet[s.L.idx(q.x, q.z)] < 0.2 && s.char[s.L.idx(q.x, q.z)] < 0.3); if (Q.length && s.totalBurn() > 5) { const q = Q[(Math.random() * Q.length) | 0]; this.fall.push({ x: q.x, z: q.z, t: 0 }) } }
    for (const f of this.fall) { f.t += dt; const u = cl(f.t / 2.4), sx = 18.5, sz = 10; for (let i = 0; i < 2; i++) if (Math.random() < dt * 40) pool.add({ x: sx + (f.x - sx) * u + rnd(0.6), y: 6.4 * (1 - u * u) + 0.9, z: sz + (f.z - sz) * u + rnd(0.6), vx: (f.x - sx) * 0.35, vy: -0.7 - u, vz: (f.z - sz) * 0.35, life: 0.7, s0: 0.05, s1: 0.02, r: 7, g: 2.4, b: 0.5, a: 1, k: K.dot }); if (u >= 1 && f.t < 99) { f.t = 99; R.w.sim.kindle([{ x: f.x, z: f.z, r: 0.4, burn: 0.4 }]); a.flare() } } while (this.fall.length && this.fall[0].t >= 99) this.fall.shift() }
  prog() { const p = this.p; return (p.at === 'truck' ? 0 : p.at === 'hand' ? 500 : 1200) + (p.dipped ? 500 : 0) + p.pulls * 200 + p.head * 300 - (p.at === 'hand' ? this.d(InnOp.BK[0], InnOp.BK[1]) * 8 : 0) }
  save() { const p = this.p; return { at: p.at, tank: p.tank, dipped: p.dipped, pulls: p.pulls, on: p.on } }
  restore(q: never) { const s = q as { at: Pump['at']; tank: number; dipped: boolean; pulls: number; on: boolean }, p = this.p; p.at = s.at === 'hand' ? 'truck' : s.at; p.tank = Math.max(s.tank, 0.35); p.dipped = s.dipped; p.pulls = s.pulls; p.on = s.on; this.R.w.sim.wideStream = p.on && this.R.firstRun; p.head = s.on ? 1 : 0; this.fly = -1; this.fall = []; this.feed.surge = -1; this.dryN = 0; this.done = p.on; this.reset(); if (p.at === 'bank') { this.feed.path = [[10.2, 22.95], [14, 22.6], [18, 22], [22, 21.6], [InnOp.BK[0] - 0.4, InnOp.BK[1]]]; this.feed.drop(InnOp.BK[0] - 0.4, InnOp.BK[1]); this.feed.trail(0, 0, 1) } }
  dispose() { this.setHand(false); this.feed.dispose(); this.suck.dispose() }
}
// ── 隧道：開風機、派三組隊友、把油罐車拖出來 ──
interface Spot { sampled?: number; cells?: number[]; id: string; x: number; z: number; /** 站哪裡噴 */ sx: number; sz: number; tank?: boolean }
class Squad { p: Person; x: number; z: number; hx: number; hz: number; to: Spot | null = null; path: [number, number][] = []; line: Drag; calm = 0; k = 0
  constructor(R: Run, x: number, z: number, i: number) { this.p = new Person(i % 2 ? 'ffd' : 'ffh'); this.x = this.hx = x; this.z = this.hz = z; this.p.g.position.set(x, 0, z); this.p.g.rotation.y = Math.PI / 2; this.line = new Drag(R.w.sim, [8.4, 0.6, 3.5 + i * 0.12], 90, hoseMat(), 0.028); this.line.path = [[8.4, 3.5 + i * 0.12], [(8.4 + x) / 2, (3.5 + z) / 2]]; R.w.scene.add(this.p.g, this.line.mesh); this.drag(1) }
  drag(dt: number) { this.line.hand.set(this.x + 0.1, 0.95, this.z + 0.05); this.line.trail(this.x, this.z, dt) }
  get there() { return !!this.to && !this.path.length } }
const VENT_ROOMS = [1, 2, 3, 4]
class TunnelOp extends Op {
  private wanted: Spot[] = []
  private assigned(tank = false) {
    let n = 0
    for (const q of this.sq) if (tank ? q.there && q.to?.tank : q.to) n++
    return n
  }
  tow: Tow; fanOn = 0; heat = 0.12; sq: Squad[]; private lever: THREE.Object3D; private vented = false; private out = -1; private trailT = 16; private spots: Spot[] = [{ id: 'a', x: 40.5, z: 3, sx: 37.4, sz: 5.4 }, { id: 'b', x: 52.5, z: 8, sx: 49.3, sz: 5.2 }, { id: 't', x: 0, z: 8, sx: 0, sz: 5.6, tank: true }]; private al = 0; static FX = 21.4; static FZ = 1.05; private turn = 0; private taught = false
  constructor(R: Run) { super(R); const b = new Builder(), g = new THREE.Group(); tankerIn(b); g.add(b.build({ shadow: true })); this.tow = new Tow(R, { from: [8.95, 0.8, 8], x: 45, z: 8, len: 45 - 14.5, w: 8.5, d: 2.5, h: 2.6, at: -4.3, hy: 0.62, obj: g, speed: 2.15, stand: [9.9, 8], reel: [10.4, 5.7] }); this.tow.onHome = () => this.escape()
    this.sq = [[15.4, 4.6], [16.6, 3.3], [17.6, 4.9]].map(([x, z], i) => new Squad(R, x, z, i)); const c = new Builder(); c.box('yellow', 0, 0.7, 0, 0.7, 1.0, 0.3, 0.03); c.box('black', 0, 0.8, 0.155, 0.5, 0.8, 0.02, 0.01); c.box('exitg', 0, 1.48, 0.16, 0.3, 0.08, 0.02, 0.006); const box = c.build({ shadow: true }); box.position.set(TunnelOp.FX, 0, TunnelOp.FZ - 0.35); const l = new Builder(); l.box('red', 0, 0, 0, 0.07, 0.42, 0.05, 0.015); l.sphere('red', 0, 0.44, 0, 0.055); this.lever = l.build(); this.lever.position.set(TunnelOp.FX, 1.12, TunnelOp.FZ - 0.16); this.lever.rotation.x = 0.7; R.w.scene.add(box, this.lever) }
  private spotXZ(s: Spot): [number, number, number, number] { return s.tank ? [this.tow.x, s.z, this.tow.x + 0.6, 5.7] : [s.x, s.z, s.sx, s.sz] }
  private burnAt(x: number, z: number, r = 2.6) { const s = this.R.w.sim, { L } = s; let b = 0; for (const k of s.list) { const X = ((k % L.nx) + 0.5) * 0.25 - x, Z = (((k / L.nx) | 0) + 0.5) * 0.25 - z; if (X * X + Z * Z < r * r) b += s.burn[k] } return b }
  private hotSpot(s: Spot) {
    if (s.tank) return this.tow.st !== 'home' && (this.heat > (this.R.firstRun ? 0.15 : 0.25) || this.tow.st === 'on')
    // 火場每 0.1 秒重建燃燒格清單。只存固定車旁的格號，隊友灑水後仍讀當下火量。
    const sim = this.R.w.sim, cells = s.cells ??= []
    if (s.sampled !== sim.t) {
      s.sampled = sim.t; cells.length = 0
      const nx = sim.L.nx
      for (const k of sim.list) {
        const dx = ((k % nx) + 0.5) * 0.25 - s.x, dz = (((k / nx) | 0) + 0.5) * 0.25 - s.z
        if (dx * dx + dz * dz < 2.6 * 2.6) cells.push(k)
      }
    }
    let sum = 0
    for (const k of cells) if ((sum += sim.burn[k]) > 1.2) return true
    return false
  }
  /** 要人手的地方：燒著、還沒派人 */ private want() { const l = this.wanted; l.length = 0
    if (this.out < 0) outer: for (const s of this.spots) {
      for (const q of this.sq) if (q.to === s) continue outer
      if (this.hotSpot(s)) l.push(s)
    }
    return l }
  acts(): OAct[] { const { R } = this, a = R.h.audio; if (!this.fanOn && this.d(TunnelOp.FX, TunnelOp.FZ) < 1.9) return [{ id: 'pfan', icon: 'fan', label: '開風機', hold: true, dur: 0.7, run: () => { this.fanOn = 0.001; a.axe(true); a.burst(200, 0.5, 3, 0.7, 'lowpass', 0, 900, 0, 2.2); buzz([30, 30, 60]); R.h.hud.big('排煙！') } }]; /* 人都救出來了才拖車 */ return this.tow.st === 'idle' && R.people < R.m.need ? [] : this.tow.acts() }
  glow() { return this.tow.wait } facts() { return { snaps: this.tow.w.snaps } }
  late() { return this.tow.late() }
  goal() { return !this.fanOn ? 'fan' : this.tow.st === 'on' ? 'winch' : this.out >= 0 ? 'out' : 'hook' }
  get spare() { return this.sq.some((q) => !q.to) }
  tap(p: Pin) { if (p.icon !== 'squad') return false; let b: Spot | null = null, bd = 3; for (const s of this.want()) { const [x, z] = this.spotXZ(s), d = Math.hypot(x - p.wx, z - p.wz); if (d < bd) { bd = d; b = s } } if (b) this.send(b); return !!b }
  private send(s: Spot) { const { R } = this, [, , x, z] = this.spotXZ(s); let q: Squad | null = null, b = 1e9; for (const o of this.sq) { const d = Math.hypot(o.x - x, o.z - z) + (o.to?.tank ? 200 : o.to ? 60 : 0) /* 守油罐的那個不抽走 */; if (d < b) { b = d; q = o } } if (!q) return; q.to = s; q.calm = 0; q.path = find(R.map(), q.x, q.z, x, z).slice(1); if (!q.path.length) q.path = [[x, z]]; q.p.hop = 0.5; R.h.audio.hey(0); R.h.audio.click(0.12, 1800); buzz(18); this.taught = true }
  pins(L: Pin[], cam: THREE.PerspectiveCamera) { const P = (x: number, y: number, z: number, i: string, l = -1) => this.pin(L, cam, x, y, z, i, l), t = this.tow; for (const s of this.want()) P(s.tank ? t.x : s.x, s.tank ? 3 : 2, s.z, 'squad', s.tank ? 1 - this.heat : -1); if (!this.fanOn) P(TunnelOp.FX, 1.9, TunnelOp.FZ, 'fan'); else if (t.st === 'on') { /* 人在絞盤旁：油罐車上標它有多燙；走開了：標記指回絞盤 */ if (!t.by) P(8.95, 1.55, 8, 'winch', 1 - this.heat); else if (!L.some((q) => q.icon === 'squad' && Math.abs(q.wx - t.x) < 1)) P(t.x, 3, t.o.z, 'winch', 1 - this.heat) } else if (t.st !== 'home' && (this.R.people >= this.R.m.need || t.st !== 'idle')) t.pins(P) }
  hint() { if (this.done || this.out >= 0) return null; if (!this.fanOn) return { x: TunnelOp.FX, z: TunnelOp.FZ + 0.75, near: 0.7 }; return this.tow.st === 'idle' && this.R.people < this.R.m.need ? null : this.tow.hint() }
  /** 油罐車出來了：全員往外跑，裡面最後一爆 */
  private escape() { const { R } = this; this.out = 0; R.h.hud.big('撤！', true, 1.6); R.h.audio.alarm(); for (const q of this.sq) { q.to = null; q.path = find(R.map(), q.x, q.z, q.hx - 1.5, q.hz).slice(1) } }
  update(dt: number) {
    const { R, tow: t } = this, s = R.w.sim, a = R.h.audio, pool = R.w.pool, PL = R.w.street as { fan?: number } | null; if(R.h.guide && this.spare && this.out<0){const spot=this.want()[0];if(spot)this.send(spot)} if (this.fanOn) { this.fanOn = Math.min(1, this.fanOn + dt * 0.35); this.lever.rotation.x += (-0.7 - this.lever.rotation.x) * Math.min(1, dt * 9); blow(s, VENT_ROOMS, this.fanOn * 0.55, dt); s.growth = Math.min(s.growth, R.firstRun ? 0.14 : 0.42); if (Math.random() < dt * 7 * this.fanOn) pool.add({ x: R.p.x - 3 + rnd(4), y: 0.6 + Math.random() * 3.4, z: R.p.z + rnd(3), vx: 7, life: 0.9, s0: 0.3, s1: 1.1, r: 0.35, g: 0.36, b: 0.38, a: 0.07 }) } if (PL) PL.fan = this.fanOn
    /* 罐子受熱：旁邊燒得越旺越快；水澆下去就降 */ if (this.out < 0 && !R.done) { const near = this.burnAt(t.x, t.o.z, 6), cool = t.b.wet(), team = this.assigned(true); this.heat = cl(this.heat + dt * ((0.0036 + Math.min(0.016, near * 0.0013)) * Math.min(1, 0.3 + R.t / 170) * R.w.k + (t.st === 'on' ? 0.004 : 0) - team * 0.022 - cool * 0.035)); if (this.heat > 0.7 && (this.al -= dt) < 0) { this.al = 1.1; a.tone(1250, 0.12, 0.1, 'square'); buzz(20) }
      if(R.h.guide?.auto)this.heat=Math.min(this.heat,.94)
      if (this.heat >= 1) { if (!this.vented) { this.vented = true; this.heat = 0.5; a.boom(0.9); a.flare(); R.flash = 1.1; R.p.shake = 1; R.h.hud.big('快降溫！', true, 1.8); for (let i = 0; i < 40; i++) pool.spark(t.x + rnd(0.6), 3, t.o.z, 5); R.blast(t.x, t.o.z, 0.4, 6) } else { this.heat = 1; a.boom(1.6); R.flash = 2; R.p.shake = 1.4; R.p.heat = 1; R.finish(false, 'tank') } } }
    t.hot = this.heat; t.update(dt); if (this.heat > 0.45 && Math.random() < dt * 12 * this.heat) pool.steam(t.x + rnd(3), 2.9, t.o.z + rnd(0.5), this.heat)
    /* 漏油又燒到新的車 */ if (this.out < 0 && (this.trailT -= dt * (R.firstRun ? 0.25 : 1)) < 0) { this.trailT = 17 + Math.random() * 7; const c = [[46, 3], [35, 3], [52.5, 8], [40.5, 3]].sort(() => Math.random() - 0.5).find(([x, z]) => this.burnAt(x, z) < 0.6 && s.L.fuel[s.L.idx(x, z)] > 0.1); if (c) { s.L.each(c[0] - 0.8, c[1] - 0.8, 1.6, 1.6, (k) => { s.wet[k] = Math.min(s.wet[k], 0.05) }); a.flare(); s.kindle([{ x: c[0], z: c[1], r: 0.7, burn: 0.5 }]); if (!this.spots.some((q) => q.x === c[0])) this.spots.push({ id: 'n' + c[0], x: c[0], z: c[1], sx: c[0] - 2.6, sz: 5.5 }) } }
    /* 一格只重算得了一條線：輪流先，才不會最後那位永遠排不到 */ this.turn++; for (let i = 0; i < this.sq.length; i++) this.squad(this.sq[(i + this.turn) % this.sq.length], dt); R.h.hud.nudge(!this.taught && !R.carry && !!this.want().length)
    if (this.out >= 0) { const o = this.out; this.out += dt; const B = 3.4, x = 24; if (o < B && this.out >= B) { a.boom(1.7); a.crash(); R.flash = 1.3; R.p.shake = 1.4; buzz([90, 60, 160]); for (let i = 0; i < 60; i++) pool.spark(20.5 + rnd(1), 0.6 + Math.random() * 4, 5.5 + rnd(4), 7); if (R.p.x > 20) { R.p.push(-1.2, 0); R.p.heat = Math.min(0.9, R.p.heat + 0.3) } s.kindle([{ x: 40.5, z: 3, r: 1, burn: 1 }]) }
      if (this.out > B && this.out < B + 2.6) { const u = this.out - B, k = cl(u * 5) * cl((2.6 - u) / 1.4); for (let i = 0; i < 6; i++) R.w.fl.extra.push({ x: x - 3.4 * cl(u * 3) + (i % 3) * 0.5 + (i > 2 ? 0.7 : 0), y: i > 2 ? 1.5 : 0.05, z: 2.4 + (i % 3) * 3 - (i > 2 ? 0.5 : 0), w: 4.6, h: 3.6, k, seed: i * 0.17 }); if (Math.random() < dt * 26) pool.add({ x: 20, y: 3.6 + Math.random() * 1.4, z: 5.5 + rnd(4), vx: -3.4, vy: 1.6, vz: rnd(1), life: 2.4, s0: 1.4, s1: 5, r: 0.7 * k + 0.05, g: 0.3 * k + 0.05, b: 0.12 * k + 0.05, a: 0.8 }) }
      if (o < B + 3 && this.out >= B + 3) { this.done = true; a.toot(); a.cheer(); for (const n of [...R.npc, ...this.sq.map((q) => q.p), ...R.vics.map((v) => v.p)]) if (n.g.visible) n.hop = 1.6; R.h.hud.big('全員平安！', false, 2.2) } const sky = (R.w.street as { sky?: THREE.Mesh } | null)?.sky, u = (sky?.material as THREE.ShaderMaterial | undefined)?.uniforms.uDawn; if (u && this.out > B + 1) u.value = Math.min(0.55, u.value + dt * 0.16) } }
  private squad(q: Squad, dt: number) {
    const { R } = this, s = R.w.sim, g = q.p.g; q.p.update(dt); if (q.path.length) { let m = dt * (rankOf(this.R.h.save.xp) >= 8 ? 6 : 4.4); while (m > 0 && q.path.length) { const [x, z] = q.path[0], l = Math.hypot(x - q.x, z - q.z); if (l <= m) { q.x = x; q.z = z; m -= l; q.path.shift() } else { q.x += ((x - q.x) / l) * m; q.z += ((z - q.z) / l) * m; g.rotation.y = Math.atan2(x - q.x, z - q.z); m = 0 } } g.position.set(q.x, Math.abs(Math.sin(R.t * 12 + q.hx)) * 0.07, q.z); q.drag(dt); return }
    /* 人到了，線還差最後一段：補到跟上為止 */ if (q.line.late) q.drag(dt); g.position.set(q.x, 0, q.z); if (!q.to) { if (this.out >= 0) g.rotation.y += (Math.PI / 2 - g.rotation.y) * Math.min(1, dt * 4); return } const x = q.to.tank ? this.tow.x : q.to.x, z = q.to.z, wx = x + 0.6, wz = 5.7; if (q.to.tank && Math.abs(wx - q.x) > 1.6) { q.path = [[wx - 0.4, wz]]; return } g.rotation.y = Math.atan2(x - q.x, z - q.z); if ((q.k += dt) > 0.2) { q.k = 0; for (let i = 0; i < 2; i++) s.splash(x + rnd(q.to.tank ? 3 : 1.8), 1, z + rnd(0.8), 0.42, true) }
    /* 那邊滅了：回報一聲，等下一次派遣 */ q.calm = this.hotSpot(q.to) ? 0 : q.calm + dt; if (q.calm > (R.firstRun ? 12 : 3) && !q.to.tank) { q.to = null; q.p.hi = 1.2; R.h.audio.toot() } else if (q.to.tank && this.tow.st === 'home') q.to = null }
  draw(pt: Particles) { const t = this.R.t; for (const q of this.sq) { if (!q.there || !q.to) continue; const x = q.to.tank ? this.tow.x : q.to.x, z = q.to.z, dx = x - q.x, dz = z - q.z, l = Math.hypot(dx, dz) || 1, H = q.to.tank ? 2.4 : 1.1, ox = q.x + (dx / l) * 0.6, oz = q.z + (dz / l) * 0.6; for (let i = 0; i < 16; i++) { const u = (i / 16 + t * 2.2 + (i % 3) * 0.02) % 1, j = Math.sin(i * 7.7 + t * 9) * u * 0.35, y = 1.05 + (H - 1.05) * u + Math.sin(u * Math.PI) * 0.45; pt.put(K.streak, ox + (x - ox) * u + j, y + j * 0.5, oz + (z - oz) * u, 0.05 + u * 0.1, (dx / l) * 0.5, 0.1 - u * 0.3, (dz / l) * 0.5, 0.8, 0.9, 1, 0.5 * (1 - u * 0.5)) } for (let i = 0; i < 3; i++) { const u = (t * 1.3 + i / 3) % 1; pt.put(K.puff, x + Math.sin(i * 5 + q.hx) * 1.2, H + u * 1.1, z - (dz / l) * 0.8, 0.7 + u * 1.1, i, i * 0.3, 0, 0.8, 0.86, 0.95, 0.16 * (1 - u)) } } }
  prog() { return (this.fanOn ? 600 : 0) + this.tow.w.pos * 40 + TUNNEL_PROGRESS[this.tow.st] + this.assigned() * 60 }
  save() { return { t: this.tow.save(), f: this.fanOn, h: this.heat } }
  restore(q: never) { const s = q as { t: { st: Tow['st']; pos: number }; f: number; h: number }; this.tow.restore(s.t); this.fanOn = s.f ? 1 : 0; this.heat = Math.min(s.h, 0.4); this.vented = false; for (const spot of this.spots) spot.sampled = undefined; this.out = -1; this.done = false; for (const o of this.sq) { o.to = null; o.path = []; o.x = o.hx; o.z = o.hz; o.p.g.position.set(o.x, 0, o.z); o.line.path = [[o.line.start[0], o.line.start[2]]]; o.drag(1) } if (s.t.st === 'home') this.escape() }
  dispose() { this.tow.dispose(); for (const q of this.sq) { q.p.dispose(); q.line.dispose() } this.R.h.hud.nudge(false) }
}
export function opOf(m: MissionDef, R: Run): Op | null { return m.street === 'park' ? new ParkOp(R) : m.street === 'inn' ? new InnOp(R) : m.street === 'tunnel' ? new TunnelOp(R) : null }
