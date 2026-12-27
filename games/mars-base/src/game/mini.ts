// 三個動手的小遊戲：轉壓力閥、鑽冰、對準天線。
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Game } from './game'
import { ic } from '../ui/hud'
import { at, cls, VP } from '../ui/view'
import { Drill } from '../base/props'
export interface Mini { joy?: boolean; /** 右下角的大按鈕有用處；沒有的話就收起來，不留一顆按了沒反應的 */ btn?: boolean; start(g: Game): void; /** 重看示範 */ replay?(): void; cancelPress?(): void; update(g: Game, dt: number, held: boolean): void; end?(): void }
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), V = (x: number, y: number, z: number) => new Vector3(x, y, z)

/** 節奏示範：玩家還沒碰之前，指針自己走一輪給他看，手指跟著按下、抬起；一碰就換他。學會以前，停住五秒會再示範 */
export class Beat {
  on: boolean; v: number; dn = true; private idle = 0
  constructor(private up: number, private down: number, private v0: number, on: boolean) { this.on = on; this.v = v0 }
  /** 回傳現在是不是示範中。moved：這一格真的有進度 */
  step(g: Game, dt: number, busy: boolean, moved: boolean, lo: number, hi: number, html: string) {
    this.idle = busy || moved ? 0 : this.idle + dt; if (busy && this.on) { this.on = false; at('#ba').classList.remove('dn') } if (!this.on && this.idle > 5) { this.on = true; this.v = this.v0; this.dn = true } if (!this.on) return false
    const w = hi - lo; if (this.dn && this.v > lo + w * .72) this.dn = false; else if (!this.dn && this.v < lo + w * .2) this.dn = true; this.v = clamp(this.v + (this.dn ? this.up : -this.down) * dt); g.hud.gesture('hold', this.dn ? 'down' : 'up'); at('#ba').classList.toggle('dn', this.dn); g.hud.gauge({ html, v: this.v, lo, hi, p: 0, ghost: true }); return true
  }
}
/** 按住就轉手輪、放開會慢慢退，讓壓力留在綠色區；在畫面上畫圈或推搖桿也一樣 */
export class ValveMini implements Mini {
  btn = true; private was = true; private kick = 0; private easy = 0
  private v = .12; private p = 0; private a: number | null = null; private turn = 0; private t = 0; private over = 0; private g!: Game; vel = 0; private beat!: Beat; private fails = 0; private p0 = 0; private stall = 0; /** 自己在綠色裡放過手 */ private let = false; private bz = false; /** 這次進入操作的遊戲秒數 */ private eff = 0; private assisted = false
  constructor(private done: () => void) {}
  start(g: Game) { this.g = g; this.easy = g.S.step < 7 && !g.run ? 1 : 0; if (this.easy) this.v = .3; const o = g.view('oxy')!; g.camFix = { p: o.world(-.10, 1.24, -2.0), l: o.world(-.05, 1.03, -.72), fov: .60, solo: true }; g.hero.teleport(ground(g, o.world(-1.25, 0, -1.35)), o.m.yaw + .5); this.beat = new Beat(.34, .16, this.v, !g.knows('valve')) }
  cancelPress() { this.bz = this.was = false; this.a = null }
  replay() { this.beat = new Beat(.34, .16, .3, true) }
  update(g: Game, dt: number, held: boolean) {
    const I = g.hud.input, o = g.view('oxy')!; this.t += dt; let d = 0; const cx = VP.w / 2, cy = VP.h * .5
    if (I.pdown || (I.touch && (I.dragX || I.dragY))) { const a = Math.atan2(I.py - cy, I.px - cx); if (this.a !== null) { d = Math.atan2(Math.sin(a - this.a), Math.cos(a - this.a)); if (Math.abs(d) > 1.2) d = 0 } this.a = a } else this.a = null
    if (held && !this.was) this.kick = Math.min(2.4 + this.easy, this.kick + 1.5 + this.easy * 1.1); this.was = held   // 點一下也會轉一小段，只會連點的小孩也修得好
    const k = Math.min(this.kick, dt * 6), green = Math.abs(this.v - .62) < .13 ? .55 / (1 + Math.min(3, this.fails) * .5) : 1; this.kick -= k; d += k + (held ? dt * 3 : 0) + Math.abs(I.mx) * dt * 3; if (d > 0) d *= green
    g.hud.action({ icon: 'valve', label: '轉手輪' }, this.p); this.turn += d; o.valve!.rotation.z = -this.turn; this.vel += (Math.abs(d) / Math.max(dt, .001) - this.vel) * Math.min(1, dt * 8)
    const mid = .62 + .07 * Math.sin(this.t * .55), w = .115 + .03 * this.easy, lo = mid - w, hi = mid + w; if (this.over > 0) this.over -= dt; else this.v += d * .075; this.v = clamp(this.v - dt * (green < 1 ? .05 : .045 + .05 * this.v) * (1 - .5 * this.easy));   /* 第一次修：退得慢、綠色區寬一點、多半的力道會停在綠色裡 */
    g.snd.loop('valve', true, Math.min(1, .12 + this.vel * .16), 1)
    if (this.v > .95 && this.over <= 0) { this.over = 1.1; this.v = .4; this.fails++; this.p = Math.max(0, this.p - (g.knows('valve') ? .25 : .7)); /* 一直按著不放修不好，要放手 */ g.snd.hiss(1); g.jolt(.5); g.hud.toast(ic('warn', '', 'n')) }
    if (this.v > lo && this.v < hi) this.p += dt / (5 - 2.2 * this.easy) * (held && !g.knows('valve') ? .25 : 1) /* 第一次：要在綠色裡放手才算數 */; else this.p = Math.max(0, this.p - dt * .025); g.hero.reachT = 1; const bz = held || I.pdown || Math.abs(I.mx) > .2; if (this.bz && !bz && this.v > lo && this.v < hi) this.let = true; this.bz = bz; this.eff += dt; if (!this.assisted && this.eff > 45) { this.assisted = true; g.hud.assisting() } if (this.assisted) this.p = Math.max(this.p, (this.eff - 45) / 9) /* 試了很久還是不會：幫他修好，但不算學會 */; const demo = !this.assisted && this.beat.step(g, dt, bz, this.p > this.p0, lo, hi, ''); o.needle!.rotation.z = 2.1 - (demo ? this.beat.v : this.v) * 4.2; cls(at('#ba'), 'good', !demo && this.v > lo && this.v < hi)
    if (!demo) { this.stall = this.p > this.p0 ? 0 : this.stall + dt; const tell = !g.knows('valve') || this.stall > 5 || this.over > 0; g.hud.gesture(!tell || (this.v > lo && this.v < hi && !(held && this.v > mid)) ? '' : 'hold', this.v < lo && this.over <= 0 ? 'press' : 'release'); g.hud.gauge({ html: '', v: this.v, lo, hi, p: this.p }) } this.p0 = this.p
    if (this.p > .9 && !this.let && !g.knows('valve') && this.eff <= 45) this.p = .9   // 一直按著不放也會慢慢滿，最後一段要自己放過一次手
    if (this.p >= 1) { if (this.let && !this.assisted) g.learn('valve'); g.endMini(); g.snd.powerUp(); this.done() }
  }
  end() { this.g.snd.loop('valve', false); at('#ba').classList.remove('dn'); cls(at('#ba'), 'good', false) }
}
/** 按住往下鑽；鑽頭太燙，冰會直接變成氣體跑掉 */
export class DrillMini implements Mini {
  btn = true
  private temp = .1; private depth = 0; private lock = 0; private g!: Game; private spin = 0; private beat!: Beat; private d0 = 0; private slow = 0; /** 燒起來以前自己放手讓它涼過 */ private let = false; private bz = false; private eff = 0; private assisted = false
  constructor(private at: Vector3, private done: () => void) {}
  start(g: Game) { this.g = g; const T = g.w.terrain, y = g.yaw; g.drill?.dispose(); g.drill = new Drill(g.w.scene, T, this.at.x, this.at.z, .4); g.w.addCaster(g.drill.meshes); const f = V(Math.sin(y), 0, Math.cos(y)), h = this.at.subtract(f.scale(1.15)); g.hero.teleport(ground(g, h), y); const r = V(f.z, 0, -f.x); g.camFix = { p: this.at.subtract(f.scale(2.5)).add(r.scale(2.9)).add(V(0, 1.75, 0)), l: this.at.add(V(0, 1.0, 0)), fov: .74 }; g.snd.clunk(); this.beat = new Beat(.30, .34, this.temp, !g.knows('drill')) }
  cancelPress() { this.bz = false }
  replay() { this.beat = new Beat(.30, .34, .1, true) }
  update(g: Game, dt: number, held: boolean) {
    const I = g.hud.input, on = (held || I.pdown) && this.lock <= 0, dr = g.drill!; g.hud.action({ icon: 'drill', label: this.lock > 0 ? '' : '按住' }, this.depth); this.lock = Math.max(0, this.lock - dt); this.spin += ((on ? 1 : 0) - this.spin) * Math.min(1, dt * 5); const hard = .8 + .35 * Math.sin(this.depth * 17)
    this.temp = clamp(this.temp + dt * (on ? .23 * hard + this.depth * .05 : -.30 - (this.lock > 0 ? .1 : 0))); const good = this.temp > .28 && this.temp < .78; if (this.bz && !on && this.lock <= 0 && this.temp > .4) this.let = true; this.bz = on; const own = this.let || g.knows('drill'), soft = this.eff > 40 /* 試了很久還是不會：不再倒退，讓他鑽完，但不算學會 */; this.eff += dt; if (soft && !this.assisted) { this.assisted = true; g.hud.assisting() } if (this.assisted) this.depth = Math.max(this.depth, Math.min(1, (this.eff - 40) / 12)); if (on) this.depth = Math.min(own || soft ? 1 : .97, this.depth + dt * (good ? .098 : .05)); dr.set(this.depth, this.spin, dt); g.hero.reachT = 1; g.snd.loop('drill', this.spin > .05, this.spin, 1)
    if (on && Math.random() < dt * 22) { const ice = this.depth > .3; g.w.dust.puff(this.at.x + (Math.random() - .5) * .2, this.at.y + .1, this.at.z + (Math.random() - .5) * .2, (Math.random() - .5) * 1.6, .7 + Math.random() * 1.2, (Math.random() - .5) * 1.6, { s: .10, gs: .55, a: ice ? .34 : .28, c: ice ? 2.6 : 1, life: .9 + Math.random() * .7, g: 2.4 }) }
    if (this.temp >= .985 && this.lock <= 0) { this.lock = 1.9; this.depth = Math.max(0, this.depth - (soft ? 0 : g.knows('drill') ? .07 : .25)); g.snd.hiss(1.5); for (let i = 0; i < 40; i++) g.w.dust.puff(this.at.x, this.at.y + .15, this.at.z, (Math.random() - .5) * 2.2, 1.6 + Math.random() * 2.4, (Math.random() - .5) * 2.2, { s: .16, gs: 1.5, a: .26, c: 4, life: 1.6, g: .4 }); g.hud.toast(ic('temp', '', 'n')) }
    const html = ic('temp', '', this.temp > .78 ? 'n' : '') + ic(this.depth < .3 ? 'down' : 'ice', `${Math.round(this.depth * 100)}%`), demo = !this.assisted && this.beat.step(g, dt, held || I.pdown || this.lock > 0, this.depth > this.d0, .28, .78, html); this.slow = this.depth > this.d0 && good ? 0 : this.slow + dt; this.d0 = this.depth; cls(at('#ba'), 'no', this.lock > 0); cls(at('#ba'), 'good', !demo && good)
    if (!demo) { const hot = this.lock > 0 || this.temp > .68, tell = !g.knows('drill') || this.slow > 5 || this.lock > 0; g.hud.gesture(!tell || (on && !hot) ? '' : 'hold', hot ? 'release' : 'press'); g.hud.gauge({ html, v: this.temp, lo: .28, hi: .78, p: this.depth }) }
    if (this.depth >= 1) { if (this.let && !this.assisted) g.learn('drill'); g.endMini(); dr.core.setEnabled(true); dr.core.position.set(.42, 1.1, 0); g.snd.ok(); this.done() }
  }
  end() { this.g.snd.loop('drill', false); const b = at('#ba'); b.classList.remove('dn'); cls(b, 'no', false); cls(b, 'good', false) }
}
/** 拖曳轉天線，嗶聲越密訊號越強 */
export class DishMini implements Mini {
  private az = 0; private el = 0; private tx: number; private ty: number; private p = 0; private bt = 0; private t = 0; private low = 0; private stall = 0; private eff = 0
  constructor(private done: () => void) { this.tx = (Math.random() < .5 ? -1 : 1) * (.75 + Math.random() * .3); this.ty = .35 + Math.random() * .3 }
  start(g: Game) { const v = g.view('tower')!; g.camFix = { p: v.world(2.9, 10.6, -2.9), l: v.world(0, 9.7, 0), fov: .8 }; v.spin!.rotation.set(0, 0, 0) }
  update(g: Game, dt: number) {
    const I = g.hud.input, v = g.view('tower')!, st = g.w.atmo.storm; this.t += dt; this.az = clamp(this.az + I.dragX * .0042 + I.mx * dt * .7 + Math.sin(this.t * .9) * st * dt * .10, -1.5, 1.5); this.el = clamp(this.el - I.dragY * .0036 + I.my * dt * .6 + Math.sin(this.t * 1.3 + 1) * st * dt * .08, -.8, .8)
    v.spin!.rotation.set(-this.el * .55, this.az, 0); const d = Math.hypot(this.az - this.tx, this.el - this.ty), sig = clamp(Math.exp(-((d / .52) ** 2)) + (Math.random() - .5) * .03); this.bt -= dt; if (this.bt < 0) { this.bt = 1.05 - .95 * sig; g.snd.beep() }
    this.eff += dt; const lost = this.eff > 40; if (lost && this.eff - dt <= 40) g.hud.assisting(); if (lost) { this.tx += (this.az - this.tx) * dt * .2; this.ty += (this.el - this.ty) * dt * .2 }   // 轉很久都找不到：訊號自己靠過來，但不算學會
    const pow = g.power && g.S.sim.on.tower; if (!pow) { this.low += dt; if (this.low > .5) { this.low = -6; g.hud.toast(ic('bolt', '', 'n')) } } else if (sig > .78) this.p += dt / 3.6; else this.p = Math.max(0, this.p - dt * .1)
    g.hud.gauge({ html: pow ? '' : ic('dish') + ic('bolt', '0', 'n'), v: sig, lo: .78, hi: 1, p: this.p })
    // 手指往訊號強的方向拖；到了就收掉，停著別動
    this.stall = sig > .78 ? 0 : this.stall + dt; const n = d || 1; if (!g.S.sim.on.tower) g.hud.gesture('pwr'); else g.hud.gesture(pow && sig < .78 && (!g.knows('dish') || this.stall > 5) ? 'look' : '', 'drag', (this.tx - this.az) / n * 110, (this.el - this.ty) / n * 70)
    if (this.p >= 1) { if (!lost) g.learn('dish'); v.spin!.rotation.set(0, this.az, 0); g.endMini(); g.snd.big(); this.done() }
  }
}
export const ground = (g: Game, p: Vector3) => { p.y = g.w.terrain.height(p.x, p.z); return p }
