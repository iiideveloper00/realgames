// 新篇章「洋流與巨影」：順流而行、鯨落、福順號後艙、巨影。每一關一個類別；滑翔翼是整章共用的新動作
import * as THREE from 'three'
import { DAILY, MISSIONS, smooth } from './config'
import { height } from './world'
import type { Ctx, Target } from './creatures'
import type { Track } from './audio'
import type { Dives } from './dives'
import type { Game } from './game'
import type { Tex } from './tex'
import type { ZoneId } from './daily'
import type { Ball, Solid } from './zones'
import { Rays, Rocks, Stream, Wings } from './stream'
import { T3, V, lazyMatrix } from './util'

type V3 = THREE.Vector3
/** 一關（同一個地方也給每日下潛用） */
export abstract class Lv {
  group = new THREE.Group(); /** 這一關自己的配樂 */ song: Track = ''; /** 掛在別人身上的（大眼睛裝在魷魚頭上）：也要先編好著色器 */ far: THREE.Object3D[] = []; balls: Ball[] = []; solids: Solid[] = []; targets: Target[] = []
  constructor(public c: Ch2) {}
  get g() { return this.c.g } get d() { return this.c.d }
  /** 這一關或今天的海域就在這裡 */ on = false; /** 現在要關燈：用手勢教 */ dark = false; /** 燈關著才對，別提醒開燈 */ night = false; /** 要停下來等：等了多少（0–1），不用等就是 -1；圈圈畫在 at */ settle = -1; at: V3 = V(); /** 靠太快了，放慢 */ slow = false; /** 逆流變強、翼還張著：先收起來 */ fold = false
  collected?():number[]
  restoreCollected?(data:number[]):void
  signal?(manual?:boolean): boolean
  interrupt?(reason?: 'move' | 'lamp' | 'film'): void
  exitFilm = false
  readyPing = false
  /** 這一趟跟它無關：收起來 */ idle() {} start(_ck: string) {} day(_r: () => number) {} tick(_dt: number, _x: Ctx) {} goals(_dt: number) {} flow(_p: V3, _o: V3) {} collect(_id: string) {} /** 自己的跟拍鏡頭（被拖著跑時）；傳回視野 */ cam(_p: V3, _look: V3) { return 62 } see(_cam: V3) {} stars(): [boolean, boolean] { return [false, false] }
}

/** 巨影之後的測線。靠近只會開始監聽，不能像漂流浮標一樣碰到就撿走。 */
export class Echo extends Lv {
  private stations = [V(-93,-104,-245), V(86,-125,-305), V(60,-210,-465), V(-104,-200,-480), V(-92,-90,-315)]
  private home = V()
  private stopAid = false
  private quietAid = new Set<'film' | 'lamp'>()
  private resetWait() { this.quietAid.clear(); this.stopAid = false; for (const k of ['film','lamp','stop','ping']) this.g.tries['echo:' + k] = 0 }
  private helped = false
  private manual = 0
  private quiet = 0
  private beacon = { p: this.at, txt: '感測器', k: 'o' as const }
  private back = { p: this.home, txt: '磐石號', k: 's' as const }
  private dots: [number, number] = [0, this.stations.length]
  start() {
    this.manual = this.quiet = 0
    this.resetWait(); this.helped = this.exitFilm = this.readyPing = this.dark = false
    this.night = true
    this.settle = -1
    this.d.sens.place(this.stations, 2.1)
    this.at.copy(this.stations[0])
    const p = this.g.ship.position
    this.home.set(p.x + 7, -1.5, p.z - 4)
  }
  collected(){return [this.g.step,this.manual,+this.helped]}
  restoreCollected([n,manual,helped]:number[]){
    if(!Number.isInteger(n)||n<0||n>this.stations.length)return
    this.g.step=n;this.manual=manual;this.helped=!!helped
    this.d.sens.list.forEach((q,i)=>q.got=i<n)
    if(n<this.stations.length)this.at.copy(this.stations[n])
  }
  interrupt(reason: 'move' | 'lamp' | 'film' = 'move') {
    const moving = reason === 'move'
    if (moving && (this.stopAid || this.g.helm && this.settle>=0)) return
    if (this.quiet > 0 && this.quiet < 3 && this.g.stuck('echo:' + (moving ? 'stop' : reason), this.quiet)) {
      if (moving) this.stopAid = true
      else this.quietAid.add(reason)
    }
    if (!moving && this.quietAid.has(reason)) {
      this.helped = true
      if (reason === 'lamp') this.g.sub.lamp = false
      else this.d.film.on = false
      return
    }
    this.quiet = 0; this.readyPing = false
    if (this.settle >= 0) this.settle = 0
  }
  private stopped() {
    const { sub, inp } = this.g
    return (!!this.g.helm || !inp.lt) && Math.abs(inp.lever) < .16 && sub.vel.lengthSq() < 1.9 ** 2
  }
  tick(dt: number) {
    const g = this.g, p = this.stations[g.step]
    if (!p) return
    const d2 = p.distanceToSquared(g.sub.pos), near = d2 <= 15 ** 2
    this.exitFilm = near && this.d.film.on
    this.dark = near && g.sub.lamp && g.pw > 0
    this.slow = !near && d2 < 24 ** 2 && g.sub.vel.lengthSq() > 3.4 ** 2
    const listening = near && !this.dark && !this.d.film.on
    if (!near) { this.stopAid = false; this.quietAid.clear() }
    if (listening && this.stopAid && (!this.quiet || !this.stopped())) this.brake()
    const prev = this.quiet
    this.quiet = listening && this.stopped() ? Math.min(3, prev + dt) : 0
    this.settle = listening ? this.quiet / 3 : -1
    this.readyPing = this.quiet === 3 && g.sonarT >= 2.2
    if (prev < 3 && this.quiet === 3) { this.stopAid = false; this.quietAid.clear(); g.snd.play('tick'); g.fx.bubbles(p, 12, .6) }
    // 每站每個動作分開累計，短暫放手或切換按鈕不會把先前的嘗試抹掉。
    const phase = !near ? '' : this.exitFilm ? 'film' : this.dark ? 'lamp' : !this.quiet ? 'stop' : this.readyPing ? 'ping' : ''
    if (!phase || !g.stuck('echo:' + phase, dt)) return
    this.helped = true
    if (phase === 'film' || phase === 'lamp') this.quietAid.add(phase)
    if (phase === 'film') this.d.film.on = this.exitFilm = false
    else if (phase === 'lamp') g.sub.lamp = this.dark = false
    else if (phase === 'stop') this.brake()
    else this.accept(false)
  }
  private brake() {
    const g = this.g
    this.stopAid = true; this.helped = true
    g.inp.clear(); g.inp.setLever(0)
    g.sub.vel.setScalar(0); g.sub.thrust = g.sub.bal = 0
  }
  signal(manual=true) {
    const g = this.g
    if (this.quiet < 3 || g.sonarT < 2.2 || (g.sub.lamp && g.pw > 0) || this.d.film.on ||
        !this.stopped() || this.at.distanceToSquared(g.sub.pos) > 15 ** 2) return false
    this.accept(manual && !this.helped)
    return true
  }
  private accept(manual: boolean) {
    const g = this.g, q = this.d.sens.list[g.step]
    if (manual) this.manual++
    else g.pulse(q.p)
    q.got = true
    g.fx.bubbles(q.p, 30, 1)
    g.snd.play('scanok', .85, .85 + g.step * .1)
    g.progress()
    g.step++
    this.resetWait(); this.helped = false
    this.quiet = 0
    this.dark = this.readyPing = this.slow = false
    this.settle = -1
    if (g.step < this.stations.length) this.at.copy(this.stations[g.step])
    g.save()
  }
  goals() {
    const g = this.g
    this.dots[0] = g.step
    if (g.step < this.stations.length) {
      g.objs.push(this.beacon)
      g.hud.objective(this.exitFilm ? '收起攝影' : this.dark ? '關燈' : this.readyPing ? '回傳聲納' : this.settle >= 0 ? '靜聽' : '找感測器', '', this.dots)
    } else {
      g.objs.push(this.back)
      g.hud.objective('回船上', '', this.dots)
      const p = g.sub.pos, h = g.ship.position
      if (p.y > -5 && Math.hypot(p.x - h.x, p.z - h.z) < 20) this.d.done()
    }
  }
  stars(): [boolean, boolean] { return [this.manual === this.stations.length, this.g.pw >= 40] }
}
/** 繫泊解碼。亮起時用相同訊號回應，錯過一拍只重來這一碼。 */
export class Cipher extends Lv {
  readonly anchor = V(0, -48, -192)
  private codes = ['lamp', 'sonar', 'sonar', 'lamp', 'lamp', 'sonar'] as const
  private nodes = [-8, 5, -3, 8, -6, 2].map((x,i) => V(x, -47 + (i % 2 ? 2 : -1), -208 - i % 3 * 2))
  private target = { p: this.at, txt: '', k: 'o' as const }
  private beat = 0
  private helped = false
  private miss = false
  private get window() { return this.g.step < 2 ? 5 : 3.6 }
  get cue() { return this.beat >= 0 ? this.codes[this.g.step] : undefined }
  start(ck: string) {
    const g = this.g, [, step, aid, miss, time, lamp] = ck.split(':')
    g.step = /^[0-5]$/.test(step) ? Number(step) : 0; this.helped = aid === '1'; this.miss = miss === '1'
    this.d.time = (Number(time) || 0) / 10
    g.sub.reset(this.anchor.x, this.anchor.y, this.anchor.z, 0)
    g.sub.lamp = lamp === '1'
    this.d.sens.place(this.nodes, 1.8)
    this.d.sens.list.forEach((q,i) => q.got = i < g.step)
    this.at.copy(this.nodes[g.step])
    this.beat = -.65; this.settle = 0; this.readyPing = false
  }
  checkpoint() {
    return ['pulse', this.g.step, +this.helped, +this.miss, Math.round(this.d.time * 10), +this.g.sub.lamp].join(':')
  }
  tick(dt: number) {
    const g = this.g
    if (g.step >= this.codes.length) return
    const prev = this.beat
    this.beat += dt
    if (prev < 0 && this.beat >= 0) {
      g.snd.play('tick'); g.pulse(this.at)
    }
    if (this.beat >= this.window) { this.mistake(); this.beat = -.65; g.hud.redo() }
    this.settle = this.cue ? 1 - this.beat / this.window : 0
    this.readyPing = this.cue === 'sonar'
    if (g.stuck('pulse', dt)) this.accept(false)
  }
  private mistake() {
    if (!this.miss) { this.miss = true; this.g.save() }
  }
  reply(a: string,manual=true) {
    if (!this.cue) return
    if (a !== this.cue) {
      this.mistake()
      this.g.snd.play('tick', .6, .6); this.g.hud.redo()
      return
    }
    if (a === 'lamp') this.g.sub.lamp = !this.g.sub.lamp
    else this.g.snd.play('ping')
    this.accept(manual)
  }
  private accept(manual: boolean) {
    const g = this.g
    if (!manual) this.helped = true
    this.d.sens.list[g.step].got = true
    g.fx.bubbles(this.at, 34, .8); g.pulse(this.at); g.snd.play('scanok')
    g.step++; g.progress(); g.tries.pulse = 0
    this.beat = -.85; this.settle = 0; this.readyPing = false
    if (manual && !g.s.lab.pulse) g.s.lab.pulse = 1
    if (g.step === this.codes.length) { this.d.done(); return }
    this.at.copy(this.nodes[g.step])
    g.save()
  }
  goals() {
    this.g.objs.push(this.target)
    this.g.hud.objective('', '', [this.g.step, this.codes.length])
  }
  stars(): [boolean, boolean] { return [!this.helped, !this.helped && !this.miss] }
}
const ZL: ZoneId[] = ['stream', 'fall', 'stern'], UP = V(0, 1, 0), a0 = V()
export class Ch2 {
  lv: Lv[] = []; solids: Solid[] = []; /** 正在播的一段鏡頭：有值時潛艇停住、介面淡出 */ cine: { p: V3; look: V3; fov: number } | null = null; wings = new Wings(); balls: Ball[] = []; hold = 0; /** 正搭著的流、搭得多穩（0–1） */ st: Stream | null = null; tk = 0; fwd = V(); hits = 0; /** 被拖著跑：搖桿改成上下左右閃 */ tow = false; ax = 0; ay = 0; /** 安全的路在哪一邊（0＝上，順時針為正）、差多遠、現在是不是正往那邊推 */ dodge = 0; need = 0; right = false; /** 正在流裡面（有沒有張開翼都算） */ inS = false; private spill = 0; private was = 0; private hum = 0
  constructor(public g: Game, public d: Dives, public t: Tex, public rock: THREE.Material) { g.sub.hull.add(this.wings.o) }
  add(l: Lv) { this.lv.push(l); lazyMatrix(l.group); this.g.scene.add(l.group); this.balls.push(...l.balls); this.solids.push(...l.solids); this.g.life.targets.push(...l.targets) }
  /** 現在這一趟歸哪一關管 */
  // 解碼只用既有感測器，不必為它同步建立鯨落、後艙和巨影。
  private decoder = new Cipher(this)
  get cipher() { return this.g.mission === 11 ? this.decoder : null }
  get cur(): Lv | null { const m = this.g.mission; if (m === 11) return this.decoder; return m >= 6 && m < MISSIONS.length ? this.lv[m - 6] ?? null : m === DAILY ? this.lv[ZL.indexOf(this.d.day!.zone)] ?? null : null }
  start(ck: string) { this.wings.on = false; this.wings.k = this.was = 0; this.wings.size(this.g.s.ups.wing); this.wings.update(.001, 0, 0); this.st = null; this.tk = 0; this.hits = 0; this.hold = 0; this.cine = null; this.tow = false; this.ax = this.ay = this.need = 0; this.right = false; const L = this.cur; for (const l of this.lv) { l.settle = -1; l.dark = l.night = l.exitFilm = l.readyPing = l.slow = l.fold = false; l.on = l === L; if (l !== L) l.idle() } if (L && this.g.mission !== DAILY) L.start(ck) }
  /** 滑翔翼：順流而行那一關學會，之後到處都能用 */
  get can() { const g = this.g; return g.mission !== 11 && (g.mission === 6 || !!g.s.fin[6]) && !g.arm && !g.cl && !this.d.film.on && !this.d.isIce && !this.d.bag.on && !g.carry && !this.cine && !this.tow && this.hold <= 0 && g.sub.pos.y < -1.2 }
  toggle() { this.wings.on = !this.wings.on; const g = this.g; g.snd.play('servo', 1, this.wings.on ? 1.35 : .9); if (this.wings.on) { g.snd.play('blow', .45, 1.5); for (const s of [-1, 1]) g.fx.bubbles(g.sub.hull.localToWorld(T3(s * 1.6, .3, .3)), 12, .5, .05) } }
  flow(p: V3, o: V3) { this.st = null; this.tk = 0; this.inS = false; for (const l of this.lv) l.flow(p, o) }
  /** 流的推力：翼張開才接得滿；想往旁邊飛就往旁邊帶 */
  push(s: Stream, f: number, p: V3, o: V3) {
    if (f <= .01) return; if (f > .2) this.inS = true; const W = this.wings.k, S = this.g.sub, t = s.T[s.i], v = T3().copy(t); if (W > 0) { const a = S.fwd.dot(t); if (a > 0) v.lerp(S.fwd, .7 * W * a).normalize() } const sp = s.S * f * (.42 + .58 * W) * (1 + W * .08 * this.g.s.ups.wing); o.addScaledVector(v, sp); const e = s.d - s.R * .5; if (W > 0 && e > 0) o.addScaledVector(T3().subVectors(s.P[s.i], p).addScaledVector(t, -T3().subVectors(s.P[s.i], p).dot(t)), .55 * W * e / Math.max(1, s.d)); if (f * W > this.tk) { this.st = s; this.tk = f * W }
  }
  tick(dt: number, x: Ctx) {
    const g = this.g, s = g.sub, W = this.wings, cam = x.cam; this.hold -= dt; if (W.on && !this.can) W.on = false; W.update(dt, this.tk, g.t); for (const l of this.lv) { l.see(cam); if (l.on && g.mode === 'dive') l.tick(dt, x) } if (g.mode !== 'dive') return
    this.cipher?.tick(dt)
    if (this.tk > .3) { g.pw = Math.min(100, g.pw + dt * 1.7 * this.tk); g.progress() }
    /* 翼尖拉出細細的氣泡線，越快越密 */ const v = s.vel.length(); if (W.k > .8 && v > 4.5 && (this.spill -= dt * v) < 0) { this.spill = 1.5; for (const q of [-1, 1]) g.fx.bubbles(s.hull.localToWorld(T3(q * 3.6, .6, .6)), 1, .06, .030, T3().copy(s.vel).multiplyScalar(.5)) }
    const on = this.tk > .35 ? 1 : 0; if (on !== this.was) { this.was = on; if (on) { if (W.on && !g.helm) { g.s.wing = (g.s.wing ?? 0) + 1; g.prA = 'use' } /* 真的乘上流才算會用 */; g.snd.play('blow', .7, .55); g.shake = Math.max(g.shake, .22) } } if (on && (this.hum -= dt) < 0) { this.hum = 1.15; g.snd.play('blow', .16, .42 + Math.random() * .1) }
  }
}

// ───────── 6 順流而行 ─────────
/** 第 i 塊石頭背後的靜水 */ const LEE = (i: number, o: V3) => o.set(RK[i][0] - RK[i][2] - 1.5, -46.5, RK[i][1])
/** 逆流段的石頭：左右交錯，每一塊背後都有一小塊靜水 */
const RK: [number, number, number, number][] = [[84, -125, 4.0, 19], [96.5, -135, 4.2, 20], [109, -125, 4.2, 18], [121, -133, 5.2, 19]]
export class Drift extends Lv {
  private currents: Stream[]; A: Stream; B: Stream; C: Stream; rocks: Rocks; rays = new Rays(); private p = [V(), V(), V(), V()]; private s = [0, 0, 0]; private stuck = 0; private aim = V(); private told = false; /** 第一次要展翼乘流才接得到浮標；試很久都沒張開就放行 */ private free = false; get shut() { const g = this.g; return !g.helm && g.step === 0 && !g.s.wing && !this.free } /** 逆流一直過不去：流變弱 */ private ease = 1; private home = V(-64, -32, -100)
  constructor(c: Ch2) {
    super(c); this.A = new Stream([[-101, -15, -40], [-99, -17.5, -58], [-92, -20, -78], [-77, -25.5, -96], [-65, -34, -115], [-54, -39, -132], [-28, -43, -142], [-2, -39, -135], [18, -45, -144], [42, -41, -136], [66, -47, -131]], { R: 5, S: 7.8, n: 210, seed: 11, skip: (p) => (Math.abs(p.z + 116) < 9 ? c.d.arch.solid(p) < .5 : false) })
    this.B = new Stream([[132, -46, -129], [121, -46, -124.5], [109, -46, -133], [96.5, -46, -126.5], [84, -47, -133], [72, -47, -129]], { R: 9, S: 13, n: 170, seed: 23, gust: true, skip: (p) => this.lee(p) > .3 || RK.some(([x, z, r]) => Math.hypot(p.x - x, p.z - z) < r + 1) }); this.C = new Stream([[70, -51, -133], [69, -42, -127], [66, -26, -116], [63, -9, -104], [62, -3.4, -98]], { R: 6.5, S: 7.5, n: 70, seed: 37 })
    this.currents = [this.A, this.B, this.C]; this.rocks = new Rocks(RK, c.rock, 700); this.balls = this.rocks.balls; this.targets = [this.rays.t]; this.group.add(this.A.mesh, this.B.mesh, this.C.mesh, this.rocks.mesh, this.rays.mesh)
  }
  /** 躲在石頭背後的程度：越靠近石頭正後方越靜 */
  lee(p: V3) { let k = 0; for (const [x, z, r] of RK) { const a = x + 1.5 - p.x, b = Math.abs(p.z - z); if (a > 0 && a < r * 3.1) k = Math.max(k, (1 - smooth(r * .85, r * 1.45, b)) * (1 - smooth(r * 2.1, r * 3.1, a))) } return k }
  private set(v: boolean) { this.A.on = this.B.on = this.C.on = v; this.rays.show(v); if (v) this.rays.put(V(-70, -30, -98), V(.4, -.2, -.9)) }
  idle() { this.set(false) }
  start(ck: string) {
    const g = this.g; this.told = false; this.stuck = 0; this.free = false; this.ease = 1; this.set(true); this.s = [.26, .46, .66].map((k) => k * this.A.L); this.p[3].set(114.6, -52, -133); this.d.sens.place(this.p, 2.3); for (const o of this.d.sens.list) o.got = false; this.buoys(0)
    if (ck === 'up') { g.step = 1; for (let i = 0; i < 3; i++) this.d.sens.list[i].got = true; this.d.picked = 3; g.sub.reset(70, -46, -130, -1.571); g.sub.sync(0) } else this.d.say('m6a')
  }
  day(r: () => number) { this.set(true); const n = this.d.day!.goals.find((q) => q.id === 'sensor')?.n ?? 0, ps = this.dp = Array.from({ length: n }, () => V()); this.ds = ps.map((_, i) => (.16 + .68 * (i + r() * .5) / Math.max(1, n)) * this.A.L); this.da = ps.map(() => r() * 6.28); this.d.sens.place(ps, 2.3); this.dayT(0) }
  collected(){return this.d.sens.list.map(q=>+q.got)}
  restoreCollected(taken:number[]){
    for(const [i,q] of this.d.sens.list.entries())if(taken[i]&&!q.got){q.got=true;this.d.picked++}
    if(this.d.picked===4)this.g.step=2
  }
  private dp: V3[] = []; private ds: number[] = []; private da: number[] = []
  private dayT(dt: number) { for (let i = 0; i < this.dp.length; i++) { const p = this.dp[i]; this.ds[i] = Math.min(this.A.L - 8, this.ds[i] + dt * .5); this.lay(p, this.ds[i], this.da[i], 2.4) } }
  private lay(p: V3, s: number, a: number, r: number) { this.A.at(s, p); const t = this.A.dir(s, T3()), e = T3().crossVectors(t, UP).normalize(); p.addScaledVector(e, Math.cos(a) * r); p.y += Math.sin(a) * r }
  private buoys(dt: number) { const L = this.d.sens.list, g = this.g, in0 = this.c.st === this.A, s0 = this.A.s; for (let i = 0; i < 3; i++) { if (L[i]?.got) continue; this.s[i] = Math.min(this.A.L - 7, this.s[i] + dt * this.A.S * .30); if (in0 && this.s[i] < s0 - 9 && s0 < this.A.L - 46) this.s[i] = s0 + 38 /* 漏接的，從前面再漂過來一次 */; this.lay(this.p[i], this.s[i], i * 2.3 + .5 + g.t * .12, 2.3) } }
  flow(p: V3, o: V3) { for (const s of this.currents) { if (!s.on) continue; const d = s.find(p); if (d > s.R * 1.2) continue; let f = (1 - smooth(s.R * .74, s.R * 1.2, d)) * s.g; if (s === this.B) f *= (1 - .97 * this.lee(p)) * this.ease; if (s === this.A) f *= 1 - smooth(s.L - 12, s.L, s.s); this.c.push(s, f, p, o) } }
  see(cam: V3) { this.group.visible = cam.x < 500 && cam.y > -150 && cam.z > -240; this.rocks.mesh.visible = Math.hypot(cam.x - 103, cam.z + 130) < 105 }
  tick(dt: number, x: Ctx) {
    const st = this.c.st; for (const s of this.currents) s.tick(dt, x.t, st === s, x.cam); this.rays.update(dt, x, st === this.B ? null : st, this.home); if (this.g.mission === DAILY) return this.dayT(dt); this.buoys(dt)
    const g = this.g; /* 陣風打在艇身上 */ if (this.B.on && this.B.d < this.B.R && this.B.g > .8 && this.lee(g.sub.pos) < .4) { g.shake = Math.max(g.shake, .09); if (Math.random() < dt * 14) g.fx.bubbles(T3().copy(g.sub.pos).add(T3(7, (Math.random() - .5) * 5, (Math.random() - .5) * 7)), 1, .3, .05, T3(-13, 0, 0)); if (g.step === 1 && this.c.wings.k < .1) { this.stuck += dt; if (this.stuck > 1.2) this.d.say('m6b') } }
    if (g.step === 0 && this.shut && (this.c.inS || this.p.some((q) => q.distanceTo(g.sub.pos) < 9)) && g.stuck('wing', dt, 60)) this.free = true; if (g.step === 1 && this.B.d < this.B.R * 1.3 && g.stuck('lee', dt, 90)) this.ease = .4
    const G = this.B.g; if (g.step === 1 && G > .7 && this.gp <= .7 && Math.abs(g.sub.pos.x - 100) < 45) g.snd.play('blow', .55, .4); this.gp = G
  }
  private gp = 0; /** 逆流段下一個要躲的石頭 */ private nx = -1
  goals() {
    const g = this.g, s = g.sub, H = g.hud, L = this.d.sens.list, ob = g.objs, n = this.d.picked
    if (g.step === 0) { const W = this.c.wings; if (!W.on && !this.told && this.c.tk === 0) H.objective('展開滑翔翼', '', [n, 4]); else { this.told = true; H.objective('接住浮標', '', [n, 4]) } let b = -1, bs = 1e9; for (let i = 0; i < 3; i++) if (!L[i].got && this.s[i] < bs) { bs = this.s[i]; b = i } if ((!g.helm || !n) && ((this.shut && !this.c.inS) || (this.A.d > this.A.R * 1.3 && this.A.s < this.A.L * .8))) { this.A.at(Math.max(6, Math.min(this.A.s + 12, bs)), this.aim); ob.push({ p: this.aim, txt: '洋流', k: 'o' }) } else if (b >= 0) ob.push({ p: L[b].p, txt: '浮標', k: 'o' }); if (L[0].got && L[1].got && L[2].got) { g.step = 1; g.s.ck = 'up'; g.save() } }
    this.fold = false; if (g.step === 1) { H.objective('躲著流前進', '', [n, 4]); const hard = this.B.g > .7, lee = this.lee(s.pos) > .5; this.fold = hard && !lee && this.c.wings.on && this.B.d < this.B.R; /* 一塊石頭一塊石頭往前：流強時指最近的靜水，流弱才指下一塊 */ if (!(hard && lee)) { let b = -1, bd = 1e9; for (let i = 0; i < RK.length; i++) { LEE(i, a0); if (hard) { const d = a0.distanceTo(s.pos); if (d < bd) { bd = d; b = i } } else if (b < 0 && a0.x > s.pos.x + 3) b = i } this.nx = b } if (this.nx >= 0 && this.B.d < this.B.R * 1.6) ob.push({ p: LEE(this.nx, this.aim), txt: '', k: 'o' }); else ob.push({ p: L[3].p, txt: '浮標', k: 'o' }); if (L[3].got) { g.step = 2; this.d.say('m6c') } }
    if (g.step === 2) { const q = g.ship.position; H.objective('乘流回船上', '', [4, 4]); if (s.pos.y < -30 && this.c.st !== this.C) { this.C.at(6, this.aim); ob.push({ p: this.aim, txt: '上升流', k: 's' }) } else ob.push({ p: this.aim.set(q.x + 7, -1.5, q.z - 4), txt: '磐石號', k: 's' }); if (Math.hypot(s.pos.x - q.x, s.pos.z - q.z) < 20 && s.pos.y > -5) this.d.done() }
  }
  stars(): [boolean, boolean] { return [this.c.hits === 0, this.g.pw >= 70] }
}
