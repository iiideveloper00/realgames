import * as THREE from 'three'
import { clamp, damp, lerp, smooth, wrapPi } from '../core/math'
import { heightAt, surfaceAt } from '../world/terrain'
import { canopy, roofAt } from '../world/trees'
import { homeThermal, thermals } from '../world/wind'
import { Crows, Eagle, Flock, Kind, Pigeon, QUARRY, nestPos, tumble } from './ai'
import { Falcon, Input } from './flight'
import { DAILY, FREE, FREEM, MISSIONS, Marker, Mission, Step } from './missions'
import type { Plan } from './daily'
import { Feather, Life, Save, TRAITS, collect, grow, life } from './save'
import { Meadow } from './meadow'
import { Trail } from './trail'
import { Kids, Mate, Murmur, Runner, bare } from './wild'

const V3 = THREE.Vector3
export type Phase = 'title' | 'fly' | 'nest' | 'result' | 'fail' | 'outro'
export const RADIUS = [1500, 2300, 3100, 3700]
const freshStat = () => ({ flap: 0, bumps: 0, miss: 0, hits: 0, low: 0, skim: 0, hurt: 0, splits: 0, style: 0 })
export interface Result { bits: number; fresh: number; score: number; best: number; record: boolean; pts: number; from: Life; to: Life; news: string[]; feathers: Feather[] }

export class Sim {
  falcon = new Falcon(); flock = new Flock(); eagle = new Eagle(); crows = new Crows(); runner = new Runner(); murmur = new Murmur(); mate = new Mate(); kids = new Kids(); extra: Pigeon[] = [bare(200), bare(201), bare(202)]
  input: Input = { x: 0, y: 0, tuck: false, brake: false }; trail = new Trail(); meadow = new Meadow(); /** 第一章要爬到的高度 */ topY = 290; baseY = 150
  nest = nestPos(); phase: Phase = 'title'; t = 0; real = 0; phaseT = 0; scale = 1; slow = 0; freeze = 0
  mission: Mission = MISSIONS[0]; mi = 0; plan: Plan | null = null; step = 0; stepT = 0; acc = 0; landed = false; delivered = 0; food = .5; danger = 0; stolen = 0; flights = 0
  lock: Pigeon | null = null; cand: Pigeon | null = null; candT = 0; held: Pigeon | null = null; fallen: Pigeon | null = null
  lead = new V3(); ttc = 99; lockDist = 0; eagleLock = false; topSpeed = 0; missT = 0; out = 0; failWhy = ''; failTip = ''; tries = 0; leaves = 0; near2 = 99
  st = freshStat(); chain = 0; res: Result | null = null
  private near = 1e9; private missC = 0; private wasBrake = false; private dive = { on: false, y0: 0, min: 99, top: 0 }; private skimT = 0; private chainT = 0; private brushT = 0; private threadT = 0; private fast = false; private soft = 0
  events: [string, any][] = []
  constructor(public save: Save) { this.applyUpgrades() }
  emit = (e: string, d?: any) => { this.events.push([e, d]) }
  get kmh() { return this.falcon.speed * 3.6 }
  get inThermal() { return this.falcon.thermal }
  get above() { const p = this.falcon.pos; return p.y - surfaceAt(p.x, p.z) }
  get life() { return life(this.save.pts) }
  /** 本次任務的遊戲時間（秒） */
  t0 = 0
  get cur(): Step { return this.mission.steps[Math.min(this.step, this.mission.steps.length - 1)] }
  get marker(): Marker | null { return this.phase === 'fly' ? this.cur.marker?.(this) ?? null : null }
  get radius() { return Math.max(this.mission.reach ?? 0, RADIUS[Math.min(this.save.stage, 3)]) }
  get free() { return this.mi === FREE }
  get daily() { return this.mi === DAILY }
  get chasing() { return this.phase === 'fly' && !!this.cur.chase && this.runner.run && !this.held }
  missionOf(i: number): Mission { return i === DAILY && this.plan ? this.plan.mission : MISSIONS[i] ?? FREEM }
  applyUpgrades() { const s = this.save.stage, f = this.falcon; f.staminaMax = s >= 6 ? 1.4 : s >= 3 ? 1.3 : s >= 1 ? 1.12 : 1; f.tuckPower = s >= 7 ? 1.18 : s >= 2 ? 1.12 : 1; f.mod = { ...(this.save.done || this.mi >= FREE ? TRAITS[this.save.trait] ?? TRAITS[1] : { mod: { drag: 1, dive: 1, turn: 1, tire: 1 } }).mod }; this.tire = f.mod.tire }
  private tire = 1
  private tm = new V3(); private mk = new V3()
  thermalMark() { const q = thermals[0]; return this.tm.set(q.x + 12, Math.max(this.falcon.pos.y + 14, heightAt(q.x, q.z) + 90), q.z) }
  /** 把教學用的上升氣流搬到前方一百五十公尺左右：四周沒有比自己高的崖壁，越靠近現在的航向越好 */
  nearThermal() {
    const f = this.falcon, q = thermals[0]; if (!q) return; const a0 = Math.atan2(f.vel.x, f.vel.z), px = f.pos.x + clamp(f.vel.x * 1.5, -70, 70), pz = f.pos.z + clamp(f.vel.z * 1.5, -70, 70); let bs = 1e9, bx = q.x, bz = q.z
    for (let a = 0; a < 21; a++) for (const r of [120, 150, 180, 215, 260]) {
      const w = (a & 1 ? -1 : 1) * Math.ceil(a / 2) * .3, x = px + Math.sin(a0 + w) * r, z = pz + Math.cos(a0 + w) * r; let hi = -99, land = -99; for (let k = 0; k < 8; k++) { const c = k * .785; hi = Math.max(hi, surfaceAt(x + Math.sin(c) * 48, z + Math.cos(c) * 48)); land = Math.max(land, surfaceAt(x + Math.sin(c) * 150, z + Math.cos(c) * 150)) }
      const v = Math.abs(w) * 62 + Math.abs(r - 150) * .5 + Math.max(0, hi - f.pos.y + 25) * 3 + (land < 30 ? 160 : 0) + (Math.hypot(x - this.nest.x, z - this.nest.z) > this.radius - 200 ? 400 : 0); if (v < bs) { bs = v; bx = x; bz = z }
    }
    q.x = bx; q.z = bz
  }
  /** 還不夠高時標記在獵物上方，夠高了才落到獵物身上 */
  over(c: THREE.Vector3, up: number, kind: Marker['kind']): Marker { const f = this.falcon.pos, k = 1 - smooth(up, up + 25, f.y - c.y), x = f.x - c.x, z = f.z - c.z, d = Math.hypot(x, z) || 1, o = k * 115 / d; return { p: this.mk.set(c.x + x * o, c.y + (up + 22) * k, c.z + z * o), kind } }
  /** 中間有山擋住時，把標記抬高到飛得過去的方向 */
  clearMark(p: THREE.Vector3, kind: Marker['kind']): Marker { const f = this.falcon.pos, d = Math.hypot(p.x - f.x, p.z - f.z); let y = p.y, hi = 0; if (d > 130) for (let k = 1; k < 9; k++) { const t = k / 10, s = surfaceAt(f.x + (p.x - f.x) * t, f.z + (p.z - f.z) * t) + 20; hi = Math.max(hi, s); y = Math.max(y, f.y + (s - f.y) / t) } return { p: this.mk.set(p.x, Math.max(p.y, Math.min(y, hi + 14 + 40 * smooth(200, 900, d))), p.z), kind } }
  overMark() { return this.over(this.flock.c, this.flock.k.id === 'duck' ? 105 : 62, 'flock') }
  flockMark(): Marker { return { p: this.flock.c, kind: 'flock' } }
  /** 落單或被趕出來的那隻 */
  lone(): Marker | null { const f = this.falcon.pos; let b: Pigeon | null = null, bd = 1e9; for (const q of this.flock.birds) if (!q.hide && (q.st === 'driven' || q.st === 'flee')) { const d = q.p.distanceTo(f); if (d < bd) { bd = d; b = q } } return b ? { p: b.p, kind: 'prey' } : null }
  goto(id: string) { if (id === 'seek' && this.cur.id === 'dive') this.flub++; let i = Math.min(this.step, this.mission.steps.length - 1); while (i > 0 && this.mission.steps[i].id !== id) i--; if (this.mission.steps[i].id === id && i !== this.step) { this.step = i; this.enter() } }
  private enter() { this.stepT = this.acc = 0; this.landed = false; this.cur.enter?.(this); this.emit('step', this.cur) }
  /** 需要的那一群不在場就放出來；i<0 隨機從哪裡來 */
  ensure(kind: Kind, i: number) { const F = this.flock; if (F.active && F.k.id === kind && F.birds.some(q => !q.hide)) return; F.off(); F.spawn(this.near0(kind, i < 0 ? Math.floor(Math.random() * 9) : i + this.tries), kind) }
  /** 路線上離你 600 公尺左右、正往這邊飛的地方；i 換不同的一處 */
  private near0(kind: Kind, i: number) { const R = QUARRY[kind].route, p = this.falcon.pos, d = R.map(r => Math.hypot(r[0] - p.x, r[1] - p.z)); return R.map((_, k) => [Math.abs(d[k] - 620) + (d[(k + 1) % R.length] > d[k] ? 160 : 0), k]).sort((a, b) => a[0] - b[0])[i % 4][1] }
  spare() { const q = this.extra.find(q => q.st === 'gone') ?? this.extra[0]; Object.assign(q, { st: 'held', hide: false, limp: 1, t: 0 }); return q }
  /** 第一章的見面禮：一隻鴿子從頭頂飛過、停在正前方；收翅追下去，三秒就抓到 */
  gift: Pigeon | null = null; /** 0 還在前方，1 撞上 */ giftK = 0; private gr = new V3(); private giftS = false
  /** 鏡頭和瞄準圈該盯著的那一隻 */
  get prize() { return this.gift && this.cur.id === 'stoop' ? this.gift : null }
  meet() { if (this.gift || this.held) return; const q = this.spare(), f = this.falcon; q.k = 'pigeon'; q.st = 'stray'; q.limp = 0; this.gift = q; this.giftK = 0; this.giftS = false; A.copy(f.vel).setY(0).normalize(); this.gr.set(A.x * -7 - A.z * 1.5, 2.4, A.z * -7 + A.x * 1.5); q.p.copy(f.pos).add(this.gr); q.v.copy(f.vel) }
  private lure(dt: number) {
    const q = this.gift; if (!q) return; const f = this.falcon, on = this.cur.id === 'stoop', fwd = A.copy(f.vel).normalize(), h = Math.hypot(fwd.x, fwd.z) || 1
    if (on) this.giftK = Math.min(1, this.giftK + dt / 3 * (f.tuck > .35 ? 1 : .4 * smooth(3, 6, this.stepT)))
    // 平飛時在前方偏下，收翅以後慢慢滑進你的俯衝線，最後一定在你面前
    const k = this.giftK, gap = (8.5 + 22 * k) * (1 - k) + .8, w = gap * (1 - smooth(.6, .95, k)), rx = -fwd.z / h, rz = fwd.x / h, sway = Math.sin(this.t * 1.5) * .17 * w
    B.set(fwd.x / h, -.24, fwd.z / h).normalize().lerp(fwd, smooth(0, .45, k)).normalize().multiplyScalar(gap); B.x += rx * sway; B.z += rz * sway; B.y += Math.sin(this.t * 2.3) * .06 * w
    const o = C.copy(this.gr); this.gr.lerp(B, 1 - Math.exp(-(on || this.t0 > .9 ? lerp(1.7, 16, k * k) : 0) * dt)); q.v.copy(f.vel).addScaledVector(o.sub(this.gr), -.6 / Math.max(dt, 1e-4)); q.p.copy(f.pos).add(this.gr)
    const g = surfaceAt(q.p.x, q.p.z) + 3; if (q.p.y < g) q.p.y = g
    q.phase += dt * lerp(5.2, 8, k); q.bank = damp(q.bank, -Math.cos(this.t * 1.5) * .5 * (1 - k), 5, dt)
    if (!on) return
    if (k > .87 && !this.giftS) { this.giftS = true; this.slow = 1.5; this.emit('slowmo') }
    if (k < 1) return
    this.gift = null; q.st = 'held'; q.limp = 1; this.held = q; f.carry = 1; f.invuln = 1; this.slow = Math.max(this.slow, 1); this.freeze = .1; this.save.prey++; this.st.hits++; this.count('pigeon')
    this.emit('hit', { p: f.pos.clone().addScaledVector(fwd, 1.2), v: f.vel.clone().multiplyScalar(1.5), kmh: this.kmh, closing: 14, k: 'pigeon', gift: true }); this.emit('grab'); this.style('第一隻', 100)
  }
  /** 抓到第一隻以後：慢動作演完，鏡頭看一眼巢裡張嘴的孩子，再切回來時風已經把你往巢推；怎麼按都會到 */
  wind = 0; private glimT = 0
  sweep() { this.glimT = this.stepT === 0 && this.slow > 0 ? 1.05 : .01; this.wind = 0 }
  private approach() {
    const f = this.falcon, n = this.nest, a = -Math.PI / 2 + clamp(wrapPi(Math.atan2(f.pos.x - n.x, f.pos.z - n.z) + Math.PI / 2), -.9, .9), x = Math.sin(a), z = Math.cos(a); let y = n.y + 46; for (let d = 60; d <= 200; d += 20) y = Math.max(y, surfaceAt(n.x + x * d, n.z + z * d) + 24)
    f.reset(A.set(n.x + x * 185, y, n.z + z * 185), B.set(-x, -.08, -z), 21); f.carry = 1; this.slow = this.freeze = 0; this.scale = 1; this.guard = this.demo = 0; this.wind = 1; this.trail.reset(); this.emit('glimpse')
  }
  give() { const q = this.spare(); q.p.copy(this.falcon.pos); this.held = q; this.fallen = null; this.falcon.carry = 1 }

  /** 從巢邊起飛開始一個任務 */
  begin(i: number, instant = false, from?: { s: number; t: number }) {
    if (this.mi !== i) this.tries = 0
    this.mi = i; this.mission = this.missionOf(i); this.phase = 'fly'; this.phaseT = 0; this.step = 0; this.held = this.fallen = this.lock = this.cand = this.gift = null; this.giftK = 0; this.delivered = 0; this.food = .5; this.danger = 0; this.stolen = 0; this.topSpeed = 0; this.slow = this.freeze = 0; this.scale = 1; this.out = 0; this.missT = 0; this.t0 = 0; this.falcon.dist = 0
    this.glimT = this.wind = 0; this.st = freshStat(); this.chain = 0; this.chainT = 0; this.res = null; this.near = 1e9; this.dive.on = false; this.fast = false; this.leaves = 0; this.soft = 0; this.help = this.idle = this.guard = this.downT = this.maxStep = this.hardT = this.flail = 0; this.flub = this.swoop = this.nag = this.demo = this.demoX = this.noTuck = 0; this.falls = Math.min(this.tries, 2)
    this.flock.off(); this.eagle.mode = 'off'; this.crows.mode = 'off'; this.runner.off(); this.runner.q.st = 'gone'; this.runner.q.hide = true; this.murmur.on = false; this.mate.mode = 'off'; this.mate.has = null; this.kids.off(); this.kids.target = null; for (const q of this.extra) { q.st = 'gone'; q.hide = true }
    this.applyUpgrades(); const f = this.falcon; f.carry = 0
    f.reset(this.nest.clone().add(new V3(-14, 9, 0)), new V3(-.62, .10, -.78), instant ? 15 : 13); f.flapping = 1
    homeThermal(); this.trail.reset(); this.meadow.reset(); this.mission.start?.(this); this.emit('mission', this.mission); if (from) this.resume(from); this.enter()
    { const m = this.marker?.p, n = this.nest; if (m && f.pos.distanceTo(n) < 40) { const a = -Math.PI / 2 + clamp(wrapPi(Math.atan2(m.x - n.x, m.z - n.z) + Math.PI / 2), -1.25, 1.25); f.reset(f.pos.clone(), new V3(Math.sin(a), .1, Math.cos(a)), instant ? 15 : 13); f.flapping = 1 } }   // 從崖邊跳出去就朝著目標那一側
  }
  /** 接著上次做到的地方：退到最近一個能從頭開始的步驟，該帶著的獵物還在爪上 */
  private resume(o: { s: number; t: number }) {
    const L = this.mission.steps; let k = clamp(Math.floor(o.s), 0, L.length - 1); while (k > 0 && !L[k].cp) k--
    this.step = this.maxStep = k; this.t0 = Math.max(0, o.t); if (L[k].id === 'home' && (this.mi || k > 2)) this.falcon.reset(new V3(this.nest.x - 330, this.nest.y + 130, this.nest.z + 420), new V3(.5, 0, -.8), 18); if (L[k].id === 'find') this.falcon.reset(new V3(this.nest.x - 200, this.nest.y + 95, this.nest.z + 330), new V3(.25, .02, -.95), 17); if (L[k].carry) { this.give(); this.delivered = L.slice(0, k).filter(s => s.id === 'home').length } if (this.mission.raid) { const n = L.slice(0, k).filter(s => s.id === 'eagle').length; this.eagle.hp = 3 - n; if (n > 2) this.eagle.mode = 'off' }
  }
  fail(why: string, tip = '') { if (this.phase !== 'fly') return; this.phase = 'fail'; this.phaseT = 0; this.failWhy = why; this.failTip = tip; this.tries++; this.emit('fail', why) }
  /** 花式加分：連著做會加倍 */
  style(name: string, n: number) { this.chain = this.chainT > 0 ? Math.min(this.chain + 1, 5) : 1; this.chainT = 9; const p = Math.round(n * (1 + (this.chain - 1) * .25)); this.st.style += p; this.emit('style', { name, p, chain: this.chain }) }
  private count(k: string, n = 1) { this.save.cnt[k] = (this.save.cnt[k] ?? 0) + n }

  update(dtReal: number) {
    const dt0 = Math.min(dtReal, .05); this.real += dt0; this.phaseT += dt0
    // 命中瞬間停格一下，再接慢動作（每次出手最多 1.7 秒真實時間）
    if (this.freeze > 0) { this.freeze -= dt0; this.scale = .02 } else { const want = this.slow > 0 ? .27 : 1; this.slow = Math.max(0, this.slow - dt0); this.scale = damp(this.scale, want, this.slow > 0 ? 14 : 7, dt0) }
    if (this.glimT > 0 && this.phase === 'fly' && (this.glimT -= dt0) <= 0) this.approach()
    const dt = dt0 * this.scale; this.t += dt
    if (this.phase === 'fly') { const n = Math.max(1, Math.ceil(dt / .017)); for (let i = 0; i < n && this.phase === 'fly'; i++) this.tick(dt / n) }
    else if (this.phase !== 'title') { if (this.flock.active) this.flock.step(dt, this.t, this.falcon, null, 99, 1, this.emit); this.eagle.step(dt, this.t, this.falcon, this.nest, () => { }) }
  }
  private tick(dt: number) {
    if (this.downT > 0) { if ((this.downT -= dt) <= 0) this.recover(); else { this.flock.step(dt, this.t, this.falcon, null, 99, this.mission.easy, this.emit); return } }
    const f = this.falcon, inp = this.input, S = this.st; this.stepT += dt; this.t0 += dt; this.missC -= dt; this.chainT -= dt
    const i: Input = { x: inp.x, y: inp.y, tuck: inp.tuck, brake: inp.brake }
    // 領地邊界：先提醒，再輕輕把頭轉回來
    const hx = this.nest.x - f.pos.x, hz = this.nest.z - f.pos.z, hd = Math.hypot(hx, hz)
    if (hd > this.radius) { this.out += dt; if (this.out > 0 && this.out - dt <= 0) this.emit('border'); const e = wrapPi(Math.atan2(hx, hz) - Math.atan2(f.air.x, f.air.z)); i.x = lerp(i.x, clamp(-e * 2, -1, 1), smooth(0, 320, hd - this.radius)) } else this.out = Math.min(this.out, 0)
    this.trail.step(dt, this); this.guide(dt, i)
    if (this.wind > 0) { const D = Math.max(hd, 20); i.x = clamp(-this.off(this.nest.x, this.nest.z) * 2.2 + inp.x * .22, -1, 1); i.y = clamp((Math.atan2(this.nest.y + 12 + D * .10 - f.pos.y, D) - Math.asin(clamp(f.vel.y / Math.max(f.speed, 1), -1, 1))) * 2.4 + inp.y * .12, -.6, 1); i.tuck = i.brake = false }   // 順風回家：搖桿只會讓身體晃一晃
    if (f.pos.y > 830) i.y = Math.min(i.y, lerp(1, -.2, smooth(830, 880, f.pos.y)))
    if (f.perched && f.pos.distanceTo(this.nest) > 20 && (Math.hypot(i.x, i.y) > .3 || i.tuck) && this.stepT > .3) { f.takeoff(f.vel.lengthSq() > .1 ? f.vel : this.tm.set(-hx, 0, -hz).lengthSq() > 1 ? this.tm.set(hx, 0, hz) : this.tm.set(-1, 0, 0)); this.emit('takeoff') }
    // 放手鍵
    if (this.cur.act === 'drop' && this.held) { if (inp.brake && !this.wasBrake) this.letGo(); i.brake = false }
    this.wasBrake = inp.brake
    { const m = this.cur.id === 'home' ? hd : this.cur.id === 'seek' || this.cur.id === 'find' ? this.marker?.p.distanceTo(f.pos) ?? 0 : this.cur.id === 'dive' && !this.fallen && !this.held ? this.flock.c.distanceTo(f.pos) + 200 : 0; f.boost = damp(f.boost, smooth(this.cur.id === 'home' ? 150 : 380, this.cur.id === 'home' ? 380 : 620, m), 2, dt); const q = this.marker?.p ?? (this.cur.id === 'dive' ? this.lock?.p : null), l = q ? Math.hypot(q.x - f.pos.x, q.z - f.pos.z) || 1 : 1; f.tail.set(q ? (q.x - f.pos.x) / l : 0, 0, q ? (q.z - f.pos.z) / l : 0).multiplyScalar(this.wind > 0 ? inp.tuck ? 18 : 11 : f.boost * (f.tuck > .3 ? 0 : 9)) }   // 趕路時順風，路程不拖
    const c0 = this.cur; this.locking(dt, i)
    f.boon = c0.id === 'climb' || c0.id === 'lift' ? .35 + this.help : this.help * .5; if ((c0.id === 'seek' || c0.id === 'dive') && this.flock.active && !this.flock.stay && this.stepT > 12 && this.flock.c.distanceTo(f.pos) < 800) this.flock.loiter()   // 追了一陣子，鳥群就在附近兜圈子，不會越飛越遠
    f.mod.tire = this.tire * (1 - .8 * this.help)
    f.safe = this.chasing ? 1 : this.mission.raid && f.pos.distanceToSquared(this.nest) < 8100 ? 2 : 0   // 貼樹冠時高度由輔助控制，擦到地面只掉速度，不算墜落
    if (this.chasing && !f.perched) this.hug(i, dt); else this.soft = Math.max(0, this.soft - dt)
    f.step(dt, i, this.t, { crash: why => this.crash(why), bump: k => { S.bumps++; this.emit('bump', k) }, splash: () => this.emit('splash'), perch: () => this.emit('perch'), flap: () => this.emit('flap') })
    if (this.phase !== 'fly' || this.downT > 0) return
    this.lure(dt); this.topSpeed = Math.max(this.topSpeed, f.speed); this.save.best = Math.max(this.save.best, this.kmh); if (f.flapping > .4) S.flap += dt
    this.tricks(dt)
    this.flock.step(dt, this.t, f, this.lock, this.ttc, lerp(this.mission.easy, 1.2, this.help * .85), this.emit)
    this.crows.step(dt, this.t, f, this.emit)
    this.meadow.step(dt, f, this.flock.active || this.murmur.on || this.chasing || !!this.mission.raid || !!this.held && this.mi !== 0 || !!this.gift || !!this.fallen, this.emit)
    this.eagle.ease = Math.min(this.tries, 3) * .8 + this.help * 3 + (this.rookie ? 1.2 : 0); this.eagle.soft = this.mate.soft = this.murmur.soft = this.help
    this.danger = clamp(this.danger + this.eagle.step(dt, this.t, f, this.nest, this.emit) / (60 + 16 * (3 - this.eagle.hp) + 22 * Math.min(this.tries, 3)) - (this.eagle.mode === 'raid' ? 0 : dt / 60))
    this.runner.step(dt, f, this.emit); this.murmur.step(dt, f, this.emit); if (this.murmur.on && this.flock.k.id === 'starling') this.flock.c.copy(this.murmur.c)
    this.mate.step(dt, f, this.flock, this.fallen, this.nest, this.emit); this.kids.step(dt, this.t, f, this.kids.target, this.nest, this.emit)
    for (const q of [...this.extra, this.runner.q]) if (q.st === 'fall' || q.st === 'down') { q.t += dt; tumble(q, dt, this.t, this.emit) }
    this.react(); this.prey(dt)
    if (f.stamina <= 0 && f.speed < 7 && f.agl < 2 && heightAt(f.pos.x, f.pos.z) < 0) this.crash('體力耗盡，落入海中')
    this.mission.always?.(this, dt); if (this.phase !== 'fly') return
    // 回巢
    const nd = Math.hypot(f.pos.x - this.nest.x, f.pos.z - this.nest.z), ny = f.pos.y - this.nest.y, wantsNest = this.cur.id === 'home'
    if (nd < 50 && ny > -32 && ny < 125 && wantsNest && this.stepT > .5 && this.glimT <= 0) this.arrive()
    if (this.phase === 'fly' && this.cur.run(this, dt)) this.next()
  }
  private next() { if (this.step >= this.mission.steps.length - 1) return; this.step++; this.emit('stepDone'); this.enter() }
  /** 其他動物在這一刻發生的事，影響到任務狀態的在這裡接 */
  private react() {
    for (let n = 0; n < this.events.length; n++) {
      const e = this.events[n]; if (e[2 as any]) continue; (e as any)[2] = true; const d = e[1]
      switch (e[0]) {
        case 'mateHas': this.fallen = null; break
        case 'passDrop': this.fallen = d; break
        case 'kidCatch': this.count('teach'); this.fallen = null; this.style('學會了', 120); break
        case 'kidMiss': if (!this.held && d) { const q = this.extra.concat(this.flock.birds, this.runner.q).find(q => (q.st === 'fall' || q.st === 'down') && !q.hide); this.fallen = q ?? null } break
        case 'split': this.st.splits++; this.style('衝散鳥群', 60); if (this.cur.id === 'split') this.flock.burst(this.falcon.pos, A.copy(this.falcon.vel).setY(this.falcon.vel.y * .3).normalize()); break
        case 'eagleDive': this.flub += .8; break
        case 'eagleHit': this.flub *= .5; this.count('eagle'); this.freeze = .07; this.style('擊退金鵰', 100); break
        case 'eagleGrab': this.st.hurt++; if (this.held) { const h = this.held; h.st = 'fall'; h.t = 0; h.v.copy(this.falcon.vel).multiplyScalar(.4); this.held = null; this.fallen = h; this.falcon.carry = 0; this.emit('dropped') } break
        case 'peck': this.st.hurt++; break
        case 'doves': if (d.dive) this.style('衝散野鴿', 40); break
        case 'crowsGone': if (!this.falcon.perched) this.count('crows'); break
      }
    }
  }
  private letGo() { const q = this.held!, f = this.falcon; q.st = 'fall'; q.t = 0; q.v.copy(f.vel).multiplyScalar(.55); this.held = null; f.carry = 0; if (!this.kids.drop(q)) this.fallen = q; this.emit('letGo', q) }
  // ---------- 幫忙：放手時自己朝目標飛、快撞地時拉起；摔了或卡住就多幫一點 ----------
  /** 0..1。前兩章一開始就有一點，之後只在摔過或卡很久才出現 */
  help = 0; idle = 0; /** 自動拉起中（秒） */ guard = 0; /** 摔落後，還要幾秒才回到空中 */ downT = 0; private falls = 0; private maxStep = 0; private hardT = 0; /** 搖桿來回亂甩的程度：瞄準的人不會每秒換方向 */ private flail = 0; private get dist2() { return this.runner.q.p.distanceTo(this.falcon.pos) } private fx = 0; private fy = 0; /** 已經替玩家把這一次俯衝按住（秒） */ private swoop = 0; /** 這一隻已經衝空幾次；抓到就歸零 */ private flub = 0
  /** 同一個手勢示範了幾秒還沒照做 */ nag = 0; private nagK = ''; /** 自己示範收翅中（秒） */ demo = 0; private demoX = 0; private noTuck = 0; private puff = false; private dip = 0; /** 太靠近獵物正上方：先飛開一點，回頭才俯衝得下去 */ private wide = false
  private guide(dt: number, i: Input) {
    this.coach(dt)
    const f = this.falcon, c = this.cur, still = Math.hypot(i.x, i.y) < .12 && !i.tuck && !i.brake; this.idle = still ? this.idle + dt : 0
    if (this.step > this.maxStep) { this.maxStep = this.step; this.hardT *= .4; this.falls = Math.max(0, this.falls - 1) } else this.hardT += dt
    { const x = this.input.x, y = this.input.y, l = Math.hypot(x, y); this.flail = Math.max(0, this.flail - dt * .2); if (l > .4 && (x * this.fx + y * this.fy) / l < .3) { this.fx = x / l; this.fy = y / l; this.flail = Math.min(this.flail + 1, 9) } }
    const early = this.mi <= 1 && !this.save.done; this.help = clamp(smooth(2, 6, this.flail) * smooth(12, 40, this.hardT) * .5 + (early ? .3 : this.mi <= 3 && !this.save.done ? .12 : 0) + this.falls * .25 + clamp((this.hardT - (early ? 18 : 45)) / (early ? 50 : 100)) * .6 + Math.min(this.st.miss * .06 + this.flub * .13, .5))
    if (f.perched) { if (this.idle > 3 && this.stepT > 3 && f.pos.distanceTo(this.nest) > 20) i.x = .5; return }
    const h = this.help, m = (c.id === 'pass' ? D0.copy(this.mate.v).multiplyScalar(clamp(f.pos.distanceTo(this.mate.p) / 22, .3, 2.5)).add(this.mate.p).setY(this.mate.p.y - 13) : this.marker?.p) ?? this.lock?.p ?? (this.chasing ? this.runner.q.p : null), rest = smooth(1, 2.4, this.idle), up = c.id === 'dive' && !this.fallen && !this.held && m ? (this.flock.k.id === 'duck' ? 66 : this.flock.k.id === 'starling' ? 16 : 46) * (1 - smooth(.3, .9, -this.input.y)) : 0 /* 還沒收翅前保持在獵物上方，不要慢慢滑到同高 */, led = this.trail.lost * (this.rookie || this.flail > 2 ? .8 : 0), k = Math.max(rest, led, h > .35 ? Math.min((h - .2) * 1.2, .9) : 0); if ((h > .5 || led > .5) && i.tuck && ['find', 'climb', 'seek'].includes(c.id) && !(m && f.pos.y > m.y + 15)) i.tuck = false   // 卡了很久又還不夠高：先別往下掉

    // 還不熟的人在熱氣流裡：往下推只推一點、收翅只衝一下，不會一直掉回原點
    if (c.id === 'climb' && this.rookie) { if (i.y < 0) i.y *= .35; this.dip = i.tuck ? this.dip + dt : Math.max(0, this.dip - dt * .5); if (this.dip > .8) i.tuck = false } else this.dip = 0
    // 卡很久時，對準了點一下就會衝到底，不用一直按著
    const foe = c.id === 'dive' && this.lock ? this.lock.p : c.id === 'eagle' && this.eagleLock ? this.eagle.p : null; if (h > (c.id === 'eagle' ? .3 : .55) && i.tuck && foe && f.pos.y > foe.y + 12 && this.aimed(foe, 1.3)) this.swoop = 7
    if (this.swoop > 0) { this.swoop -= dt; if (!foe || i.brake && c.id === 'dive' || f.pos.y < foe.y + 3) this.swoop = 0; else { i.tuck = true; i.x *= .15; i.y *= .15 } }
    // 剛才已經幫忙拉起，手指卻還按著：先平飛，不會一下俯衝一下拉起
    if (!i.tuck || this.chasing || c.id === 'dive' && this.lock && f.pos.y > this.lock.p.y + 28 && this.aimed(this.lock.p)) this.noTuck = 0; else if (this.noTuck > 0 && this.swoop <= 0) { this.noTuck = f.agl < 80 ? Math.max(this.noTuck - dt, .1) : this.noTuck - dt; i.tuck = false }
    if (this.prize && i.tuck && this.demo <= 0 && this.guard <= 0) this.demo = 3.4   // 第一次俯衝：點一下就幫忙按到抓到為止
    if (this.demo > 0) { this.demo -= dt; if (this.guard > 0 || this.stepT < .1) this.demo = 0; else { i.tuck = true; i.y *= .2 } }
    if (this.chasing && h > .6 && i.brake && this.dist2 > 9) i.brake = false   // 追不上時不小心按到煞車，不算
    if (this.chasing && h > .25) { if (f.stamina < .1) this.puff = true; else if (f.stamina > .5) this.puff = false; if (this.puff) i.tuck = false }   // 一直按著衝刺：喘一口氣再衝，不會整路沒力
    if (this.demoX > 0) { this.demoX -= dt; i.x = .6 }
    if (this.swoop > 0) { /* 交給瞄準輔助 */ }
    else if (c.hint === 'circle' && f.thermal > .25 && (h > 0 || rest > 0)) i.x = lerp(i.x, this.orbit(), Math.max(rest, clamp(.45 + h * .6)))
    else if (k > 0) {
      let x: number | null = null
      if (m && Math.hypot(m.x - f.pos.x, m.z - f.pos.z) > 22) x = clamp(-this.off(m.x, m.z) * 1.5, -1, 1)
      if (c.id === 'dive' && m && !this.fallen && !this.held && this.flock.k.id !== 'starling') { const D = Math.hypot(m.x - f.pos.x, m.z - f.pos.z), H = f.pos.y - m.y; if (H > 24) this.wide = this.wide ? D < H * 1.25 + 25 : D < H * .6; else this.wide = false; if (this.wide) x = clamp(-this.off(2 * f.pos.x - m.x, 2 * f.pos.z - m.z) * 1.5, -1, 1) } else this.wide = false
      if (x !== null) i.x = lerp(i.x, x, k)
      const lk = c.id === 'lift' ? Math.max(rest, clamp((h - .3) * 1.4)) : 0; if (lk > 0) { if (f.stamina < .15) this.puff = true; else if (f.stamina > .6) this.puff = false; i.x = lerp(i.x, .35, lk); i.y = lerp(i.y, this.puff ? .05 : .85, lk); if (h > .45) i.tuck = i.brake = false }   // 要爬高卻放著手：繞著圈自己拍上去
      if (m && !this.chasing && (h > .25 || led > .4 || this.idle > 2.4 && !this.mission.goals.some(g => g.id === 'save')) && !i.tuck && (this.marker?.kind !== 'thermal' || m.y - f.pos.y > 25) && f.stamina > .12) { const D = Math.max(Math.hypot(m.x - f.pos.x, m.z - f.pos.z), 30); let y = clamp((Math.atan2(m.y + up + 6 - f.pos.y, D) - Math.asin(clamp(f.vel.y / Math.max(f.speed, 1), -1, 1))) * 2.4, -.5, 1); if (m.y + up - f.pos.y > 14 && f.stamina > .3) y = Math.max(y, .75)   /* 要爬高就確實拍翅，不要慢慢平飛 */; i.y = lerp(i.y, y, Math.max(k * .8, rest)) }
    }
    f.calm = 0; if (this.chasing || !(h > 0 || rest > 0 || this.rookie)) { this.guard = 0; return }
    // 前方地勢：沿著現在的航向看三秒
    let top = -1e9; for (const T of [0, .5, 1, 1.7, 2.6]) { const y = surfaceAt(f.pos.x + f.vel.x * T, f.pos.z + f.vel.z * T) - f.vel.y * T * .25; if (y > top) top = y }
    const V = Math.max(f.speed, 8), down = -f.vel.y, room = f.pos.y - top
    if (down > 6) { const R = Math.max(V * V / 38, V / 1.12), need = R * (1 - Math.sqrt(Math.max(0, 1 - (down / V) ** 2))) + down * .3 + 7; if (room < need && !(this.lock && (this.ttc < .55 && this.lead.y > top + 5 || this.swoop > 0 && this.ttc < 2.4 && this.lead.y > top + 2.5 && room > 3 + down * .35))) this.guard = .45 }
    this.guard = Math.max(0, this.guard - dt); if (this.guard > 0) { if (i.tuck) this.noTuck = 3.5; i.tuck = false; i.y = 1; f.calm = smooth(8, 26, room); return }
    if (!i.tuck && (i.y > -.3 || h > .5) && c.act !== 'drop') { const lift = smooth(34, 10, room) * (c.id === 'home' && Math.hypot(this.nest.x - f.pos.x, this.nest.z - f.pos.z) < 160 ? .5 : 1); if (lift > i.y) i.y = lerp(i.y, lift, Math.min(1, lift * 3)) }
  }
  /** 示範了九秒還沒照做，就自己做一次給玩家看；畫面會同時把那顆鈕按亮 */
  private coach(dt: number) {
    const k = this.teach; if (!k) { this.nag = Math.max(0, this.nag - dt); return }
    if (k !== this.nagK) { this.nagK = k; this.nag = Math.min(this.nag, 1) } if (this.demo > 0 || this.swoop > 0) return
    if ((this.nag += dt) < (this.cur.id === 'dive' ? this.idle > 5 ? 1.6 : lerp(9, 1.6, this.help) : this.cur.id === 'stoop' ? 3.5 : 9)) return; this.nag = Math.min(this.nag, 4)
    if (k === 'tuck') { if (this.cur.id === 'dive' && this.lock) this.swoop = 7; else this.demo = this.chasing ? 2 : 3.6 } else if (k === 'steer' || k === 'circle') this.demoX = 1.6; else if (k === 'brake' && this.cur.act === 'drop' && this.held) this.letGo()
  }
  /** 收翅鍵該不該亮成按下的樣子（玩家沒按、但正在示範） */
  get pressing() { return (this.demo > 0 || this.swoop > 0) && !this.input.tuck }
  /** 繞著熱氣流中心轉：離中心遠就收緊，太近就放開 */
  private orbit() { const f = this.falcon, q = thermals[0], lean = (f.pos.y - 120) * .1, dx = q.x + lean - f.pos.x, dz = q.z + lean * .16 - f.pos.z, d = Math.hypot(dx, dz) || 1, side = Math.sign(dx * -f.vel.z + dz * f.vel.x) || 1, want = Math.atan2(dx, dz) + side * 1.5708 * clamp(1.9 - d / 42, 0, 1); return clamp(side * .42 - wrapPi(want - Math.atan2(f.vel.x, f.vel.z)) * 1.3, -1, 1) }
  private off(x: number, z: number) { const f = this.falcon; return wrapPi(Math.atan2(x - f.pos.x, z - f.pos.z) - Math.atan2(f.vel.x, f.vel.z)) }
  /** 摔落：不算失敗。暗一下，回到附近的空中，手上的東西和進度都還在 */
  private crash(why: string) { if (this.downT > 0) return; this.downT = .75; this.falls++; this.st.bumps++; this.chain = 0; this.chainT = 0; this.slow = 0; this.lock = this.cand = null; this.guard = 0; this.emit('crash', why) }
  private recover() {
    const f = this.falcon, m = this.marker?.p ?? this.nest, d = A.set(m.x - f.pos.x, 0, m.z - f.pos.z); if (d.lengthSq() < 400) d.set(-.6, 0, -.8); d.normalize()
    let top = 0; for (let k = -1; k < 9; k++) top = Math.max(top, surfaceAt(f.pos.x + d.x * k * 45, f.pos.z + d.z * k * 45)); f.reset(B.set(f.pos.x, Math.min(top + 95, 700), f.pos.z), d, 17); f.stamina = f.staminaMax * .85; f.invuln = 2.5; this.dive.on = false; this.emit('recover')
  }
  /** 現在該示範的手勢；畫面和自動測試共用同一套判斷 */
  get teach(): 'steer' | 'circle' | 'tuck' | 'pull' | 'brake' | null {
    if (this.phase !== 'fly' || this.downT > 0) return null
    const f = this.falcon, i = this.input, h = this.cur.hint, m = this.marker
    if (this.guard > 0 && !this.chasing) return 'pull'
    if (h === 'steer') return Math.abs(i.x) > .4 ? null : 'steer'
    if (h === 'circle') return f.thermal > .4 && Math.abs(i.x) < .25 ? 'circle' : null
    if (h === 'tuck') return i.tuck ? null : 'tuck'
    if (h === 'pull') return i.y > .4 ? null : 'pull'
    if (this.chasing) return f.stamina > .5 && f.pos.distanceTo(this.runner.q.p) > 30 && !i.tuck ? 'tuck' : null
    if (this.cur.act === 'drop' && this.held) return 'brake'
    if (!i.tuck && this.rookie) {
      if (this.eagleLock && f.pos.y > this.eagle.p.y + 34 && this.aimed(this.eagle.p)) return 'tuck'
      if (this.cur.id === 'dive' && this.lock && f.pos.y > this.lock.p.y + (this.lock.k === 'duck' ? 58 - 25 * this.help : this.lock.k === 'starling' ? 6 : 26) && this.aimed(this.lock.p)) return 'tuck'
      if (this.cur.id === 'split' && f.pos.y > this.murmur.c.y + 35 && this.aimed(this.murmur.c)) return 'tuck'
    }
    if (m?.kind === 'nest' && this.mi <= 1 && m.p.distanceTo(f.pos) < 170 && f.speed > 24 && !i.brake) return 'brake'
    return null
  }
  /** 還不熟：抓到的獵物還少，或這一章正不順 */
  get rookie() { return this.help > .2 || this.save.prey < 4 || this.mi === 3 && !this.save.done }
  private aimed(p: THREE.Vector3, k = 1) { const f = this.falcon.pos, d = Math.hypot(p.x - f.x, p.z - f.z); const h = f.y - p.y; return Math.abs(this.off(p.x, p.z)) < .5 * k && d < h * 2.8 * k + 30 && d > h * .5 }

  // ---------- 貼樹冠：高度自動跟著樹冠起伏，左右閃高樹交給玩家 ----------
  private hug(i: Input, dt: number) {
    const f = this.falcon, r = this.runner, q = r.q, V = Math.max(f.speed, 12); this.soft = Math.min(1, this.soft + dt)
    i.sprint = i.tuck; i.tuck = false; const L = (T: number) => roofAt(f.pos.x + f.vel.x * T, f.pos.z + f.vel.z * T)
    const H = Math.max(L(.1) - 1, L(.45), L(.9), L(1.4) - 2) + 5.2 + (i.y > 0 ? i.y * 13 : i.y * 5); i.hug = Math.atan2(H - f.pos.y, V * lerp(1.6, .85, this.soft))
    const d = f.pos.distanceTo(q.p), c = B.copy(q.p).sub(f.pos).normalize().dot(A.copy(f.vel).normalize())
    if (d < 36 && c > .75) { f.aim = C.copy(q.p).addScaledVector(q.v, Math.min(d / V, .8)).sub(f.pos).clone(); f.aimK = (r.tired ? .62 : .26) * smooth(36, 9, d) * smooth(.75, .95, c) }
    if (d < (r.tired ? 3.0 : 1.9) + V * dt && f.speed > 13) {
      if (!r.tired) this.style('直接擒住', 160); q.st = 'held'; q.limp = 1; this.held = q; r.on = r.run = false; this.st.hits++; this.count('runner'); this.save.prey++; this.freeze = .05; this.emit('grab'); this.emit('caught')
    } else if (r.lost > 4.5) { r.off(); this.st.miss++; this.emit('runnerLost'); this.goto('seek') }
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
      if (d < 120 && c > .4) { f.aim = L.clone(); f.aimK = .76 * smooth(.4, .8, c) }
    }
    if (this.mission.raid && this.cur.id === 'eagle' && this.eagle.mode !== 'off' && this.eagle.mode !== 'leave' && this.eagle.hp > 0) { this.track(this.eagle.p, this.eagle.v, dt, i, .55, this.rookie ? 1 : .65); this.eagleLock = this.lockDist < 420 && B.copy(this.eagle.p).sub(f.pos).normalize().dot(dir) > .55; return }
    if (this.cur.id === 'split' && i.tuck && f.tuck > .3) {   // 俯衝鳥群：稍微幫忙對準最密的地方
      const L = C.copy(this.murmur.c).sub(f.pos), T = L.length() / Math.max(f.speed, 28); L.addScaledVector(this.murmur.v, T).addScaledVector(f.wind, -T); const c = B.copy(L).normalize().dot(dir); if (c > .3) { f.aim = L.clone(); f.aimK = .5 * smooth(.3, .8, c) }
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
        if (closing > (K.id === 'starling' ? 5 : 13 - 6 * this.help) && f.speed > K.need * (1 - .4 * this.help)) { this.strike(q, closing) } else if (d < 1.4) { q.alert = 2; q.st = 'flee'; q.t = 0; q.cool = 0; this.lock = null; this.st.miss++; this.emit('tooSlow'); this.slow = 0 }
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
    const L = C.copy(this.lead).sub(f.pos).addScaledVector(f.wind, -Math.min(tau, 3)), ang = L.clone().normalize().dot(A.copy(f.air).normalize())
    if (f.tuck > .35 && i.tuck) {
      f.aim = L.clone(); f.aimK = Math.min(.92, k * easy * smooth(.55, .93, ang) * smooth(520, 260, d) + this.help * .7 * smooth(.3, .8, ang) * smooth(300, 160, d))
      if (this.swoop > 0) f.aimK = Math.max(f.aimK, .92 * smooth(.1, .5, ang))
      if (this.ttc < .85 && closing > 19 && ang > .9 && this.slow <= 0 && this.near > 25) { this.slow = 1.7; this.near = 24; this.emit('slowmo') }
    } else if (d > 60 && !i.tuck) this.near = 1e9
    void dt
  }
  private strike(q: Pigeon, closing: number) { this.flub = 0;
    const f = this.falcon, drop = this.dive.on ? this.dive.y0 - f.pos.y : 0; q.st = 'fall'; q.t = 0; q.v.lerp(f.vel, .16); q.v.y = Math.min(q.v.y, -2); this.lock = this.cand = null; this.fallen = q; this.slow = Math.max(this.slow, .6); this.freeze = .085; this.near = 1e9; this.save.prey++; this.st.hits++; this.count(q.k); f.invuln = .6
    this.emit('hit', { p: q.p.clone(), v: q.v.clone(), kmh: this.kmh, closing, k: q.k })
    if (drop > 220) this.style('高空一擊', 80); if (this.st.miss === 0) this.style('一擊即中', 60)
  }
  private prey(dt: number) {
    const f = this.falcon, q = this.fallen
    if (this.held) { this.held.p.copy(f.pos); this.held.p.y -= .25; f.carry = 1; return }
    f.carry = 0; if (!q) return
    if (q.st === 'gone' || q.st === 'held') { this.fallen = null; return }
    const d = f.pos.distanceTo(q.p), r = q.st === 'down' ? 9 : 3.9
    if (d < r + f.speed * dt && q.t > .45 && f.speed < 60) { if (q.st === 'fall') { if (q.id >= 200 || this.mate.mode !== 'off') { this.count('pass'); this.style('空中接食', 100) } else this.style('半空接住', 50) } q.st = 'held'; q.limp = 1; this.held = q; this.fallen = null; this.emit('grab') }
  }
  /** 餵食與任務結束 */
  private arrive() {
    const f = this.falcon; this.phase = 'nest'; this.phaseT = this.wind = 0; this.landed = true; f.perched = true; f.air.set(0, 0, 0); f.vel.set(0, 0, 0); f.stamina = f.staminaMax; f.tuck = f.flapping = 0; this.slow = 0
    const fed = !!this.held, kind = this.held?.k ?? 'pigeon'; if (this.held) { this.held.st = 'gone'; this.held.hide = true; this.held.t = 0; this.held = null; f.carry = 0; this.delivered++; this.food = clamp(this.food + .42) }
    if (this.eagle.mode === 'steal') this.eagle.mode = 'leave', this.eagle.t = 0
    if (this.crows.mode === 'mob') this.crows.mode = 'leave', this.crows.t = 0
    const news = this.free && fed ? grow(this.save, 1).news : []; const fe = collect(this.save); this.emit('nest', { fed, news, fe, kind })
  }
  get missionComplete() { return this.phase === 'nest' && !this.free && this.step >= this.mission.steps.length - 1 }
  /** 巢穴畫面結束後呼叫：接著飛、或結算 */
  leaveNest() {
    if (this.phase !== 'nest') return
    if (this.missionComplete) { this.finish(); return }
    this.phase = 'fly'; this.phaseT = 0; this.landed = false; const f = this.falcon; f.perched = false; this.flock.off(); this.mate.has = null
    f.reset(this.nest.clone().add(new V3(-14, 9, 0)), new V3(-.62, .10, -.78), 14); f.flapping = 1; if (this.kids.n) this.kids.spawn(this.kids.n, this.nest)
    this.step = this.free ? 0 : this.step + 1; this.enter(); this.emit('takeoff')
  }
  /** 結算：星等、分數、成長點數、羽毛 */
  private finish() {
    const s = this.save, m = this.mission, i = this.mi; this.phaseT = 0
    let bits = 1; m.goals.forEach((g, n) => { if (g.ok(this)) bits |= 2 << n })
    const score = Math.round(300 + this.st.style + this.topSpeed * 3.6 + Math.max(0, m.par * 1.4 - this.t0) * 1.5); let old = 0, best = 0, pts = 0
    if (this.daily && this.plan) {
      const T = s.today.k === this.plan.key ? s.today : s.today = { k: this.plan.key, bits: 0, best: 0, n: 0 }; old = T.bits; best = T.best; if (!old) { s.days++; pts++ } T.bits |= bits; T.best = Math.max(best, score); T.n++; s.hist[T.k] = T.bits
      const ks = Object.keys(s.hist).sort(); while (ks.length > 60) delete s.hist[ks.shift()!]
    } else { old = s.stars[i] ?? 0; best = s.cnt['m' + i] ?? 0; if (!old) pts++; s.stars[i] = old | bits; s.cnt['m' + i] = Math.max(best, score); s.stage = Math.max(s.stage, i + 1); s.mission = Math.max(s.mission, i + 1); if (i === 3 && !s.done) { s.done = true; if (!s.fam.length) for (let n = 0; n < 3; n++) s.fam.push({ n, y: 0 }) } }
    const fresh = bits & ~old; for (let n = 0; n < 3; n++) if (fresh >> n & 1) pts++
    s.top = Math.max(s.top, score); const g = grow(s, pts), feathers = collect(s)
    this.res = { bits, fresh, score, best, record: score > best, pts, ...g, feathers }
    this.phase = i === 3 || i === 7 ? 'outro' : 'result'; this.applyUpgrades(); this.emit('complete', m)
  }
}
const A = new V3(), B = new V3(), C = new V3(), D0 = new V3()
