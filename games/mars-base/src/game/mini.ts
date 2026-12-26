// 三個動手的小遊戲：轉壓力閥、鑽冰、對準天線。
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Game } from './game'
import { ic } from '../ui/hud'
import { Drill } from '../base/props'
export interface Mini { joy?: boolean; /** 右下角的大按鈕有用處；沒有的話就收起來，不留一顆按了沒反應的 */ btn?: boolean; start(g: Game): void; update(g: Game, dt: number, held: boolean): void; end?(): void }
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), V = (x: number, y: number, z: number) => new Vector3(x, y, z)

/** 按住就轉手輪、放開會慢慢退，讓壓力留在綠色區；在畫面上畫圈或推搖桿也一樣 */
export class ValveMini implements Mini {
  btn = true; private was = true; private kick = 0; private used = 0; private easy = 0
  private v = .12; private p = 0; private a: number | null = null; private turn = 0; private t = 0; private over = 0; private g!: Game; vel = 0
  constructor(private done: () => void) {}
  start(g: Game) { this.g = g; this.easy = g.S.step < 7 && !g.run ? 1 : 0; if (this.easy) this.v = .3; const o = g.view('oxy')!; g.camFix = { p: o.world(-.10, 1.24, -2.0), l: o.world(-.05, 1.03, -.72), fov: .60, solo: true }; g.hero.teleport(ground(g, o.world(-1.25, 0, -1.35)), o.m.yaw + .5); g.hud.gesture('hold') }
  update(g: Game, dt: number, held: boolean) {
    const I = g.hud.input, o = g.view('oxy')!; this.t += dt; let d = 0; const cx = innerWidth / 2, cy = innerHeight * .5
    if (I.pdown || (I.touch && (I.dragX || I.dragY))) { const a = Math.atan2(I.py - cy, I.px - cx); if (this.a !== null) { d = Math.atan2(Math.sin(a - this.a), Math.cos(a - this.a)); if (Math.abs(d) > 1.2) d = 0 } this.a = a } else this.a = null
    if (held && !this.was) this.kick = Math.min(2.4 + this.easy, this.kick + 1.5 + this.easy * 1.1); this.was = held   // 點一下也會轉一小段，只會連點的小孩也修得好
    const k = Math.min(this.kick, dt * 6), green = Math.abs(this.v - .62) < .13 ? .55 : 1; this.kick -= k; d += k + (held ? dt * 3 : 0) + Math.abs(I.mx) * dt * 3; if (d > 0) d *= green; if (Math.abs(d) > .002) this.used += dt; if (this.used > .5) g.hud.gesture('')
    g.hud.action({ icon: 'valve', label: '轉手輪' }, this.p); this.turn += d; o.valve!.rotation.z = -this.turn; this.vel += (Math.abs(d) / Math.max(dt, .001) - this.vel) * Math.min(1, dt * 8)
    const mid = .62 + .07 * Math.sin(this.t * .55), w = .115 + .03 * this.easy, lo = mid - w, hi = mid + w; if (this.over > 0) this.over -= dt; else this.v += d * .075; this.v = clamp(this.v - dt * (green < 1 ? .05 : .045 + .05 * this.v) * (1 - .5 * this.easy));   /* 第一次修：退得慢、綠色區寬一點、多半的力道會停在綠色裡 */
    g.snd.loop('valve', true, Math.min(1, .12 + this.vel * .16), 1)
    if (this.v > .95 && this.over <= 0) { this.over = 1.1; this.v = .4; this.p = Math.max(0, this.p - .05); g.snd.hiss(1); g.jolt(.5); g.hud.toast(ic('warn', '', 'n')) }
    if (this.v > lo && this.v < hi) this.p += dt / (5 - 2.2 * this.easy); else this.p = Math.max(0, this.p - dt * .025); o.needle!.rotation.z = 2.1 - this.v * 4.2; g.hero.reachT = 1; g.hud.gauge({ html: '', v: this.v, lo, hi, p: this.p }); if (this.p >= 1) { g.endMini(); g.snd.powerUp(); this.done() }
  }
  end() { this.g.snd.loop('valve', false) }
}
/** 按住往下鑽；鑽頭太燙，冰會直接變成氣體跑掉 */
export class DrillMini implements Mini {
  btn = true
  private temp = .1; private depth = 0; private lock = 0; private g!: Game; private spin = 0
  constructor(private at: Vector3, private done: () => void) {}
  start(g: Game) { this.g = g; const T = g.w.terrain, y = g.yaw; g.drill?.dispose(); g.drill = new Drill(g.w.scene, T, this.at.x, this.at.z, .4); g.w.addCaster(g.drill.meshes); const f = V(Math.sin(y), 0, Math.cos(y)), h = this.at.subtract(f.scale(1.15)); g.hero.teleport(ground(g, h), y); const r = V(f.z, 0, -f.x); g.camFix = { p: this.at.subtract(f.scale(2.5)).add(r.scale(2.9)).add(V(0, 1.75, 0)), l: this.at.add(V(0, 1.0, 0)), fov: .74 }; g.snd.clunk() }
  update(g: Game, dt: number, held: boolean) {
    const I = g.hud.input, on = (held || I.pdown) && this.lock <= 0, dr = g.drill!; g.hud.action({ icon: 'drill', label: this.lock > 0 ? '' : '按住' }, this.depth); this.lock = Math.max(0, this.lock - dt); this.spin += ((on ? 1 : 0) - this.spin) * Math.min(1, dt * 5); const hard = .8 + .35 * Math.sin(this.depth * 17)
    this.temp = clamp(this.temp + dt * (on ? .23 * hard + this.depth * .05 : -.30 - (this.lock > 0 ? .1 : 0))); const good = this.temp > .28 && this.temp < .78; if (on) this.depth = clamp(this.depth + dt * (good ? .098 : .05)); dr.set(this.depth, this.spin, dt); g.hero.reachT = 1; g.snd.loop('drill', this.spin > .05, this.spin, 1)
    if (on && Math.random() < dt * 22) { const ice = this.depth > .3; g.w.dust.puff(this.at.x + (Math.random() - .5) * .2, this.at.y + .1, this.at.z + (Math.random() - .5) * .2, (Math.random() - .5) * 1.6, .7 + Math.random() * 1.2, (Math.random() - .5) * 1.6, { s: .10, gs: .55, a: ice ? .34 : .28, c: ice ? 2.6 : 1, life: .9 + Math.random() * .7, g: 2.4 }) }
    if (this.temp >= .985 && this.lock <= 0) { this.lock = 1.9; this.depth = Math.max(0, this.depth - .07); g.snd.hiss(1.5); for (let i = 0; i < 40; i++) g.w.dust.puff(this.at.x, this.at.y + .15, this.at.z, (Math.random() - .5) * 2.2, 1.6 + Math.random() * 2.4, (Math.random() - .5) * 2.2, { s: .16, gs: 1.5, a: .26, c: 4, life: 1.6, g: .4 }); g.hud.toast(ic('temp', '', 'n')) }
    g.hud.gauge({ html: ic('temp', '', this.temp > .78 ? 'n' : '') + ic(this.depth < .3 ? 'down' : 'ice', `${Math.round(this.depth * 100)}%`), v: this.temp, lo: .28, hi: .78, p: this.depth }); if (this.depth >= 1) { g.endMini(); dr.core.setEnabled(true); dr.core.position.set(.42, 1.1, 0); g.snd.ok(); this.done() }
  }
  end() { this.g.snd.loop('drill', false) }
}
/** 拖曳轉天線，嗶聲越密訊號越強 */
export class DishMini implements Mini {
  private az = 0; private el = 0; private tx: number; private ty: number; private p = 0; private bt = 0; private t = 0; private low = 0
  constructor(private done: () => void) { this.tx = (Math.random() < .5 ? -1 : 1) * (.75 + Math.random() * .3); this.ty = .35 + Math.random() * .3 }
  start(g: Game) { const v = g.view('tower')!; g.camFix = { p: v.world(2.9, 10.6, -2.9), l: v.world(0, 9.7, 0), fov: .8 }; g.hud.gesture('look'); v.spin!.rotation.set(0, 0, 0) }
  update(g: Game, dt: number) {
    const I = g.hud.input, v = g.view('tower')!, st = g.w.atmo.storm; this.t += dt; if (Math.abs(I.dragX) + Math.abs(I.dragY) > 2) g.hud.gesture(''); this.az = clamp(this.az + I.dragX * .0042 + I.mx * dt * .7 + Math.sin(this.t * .9) * st * dt * .10, -1.5, 1.5); this.el = clamp(this.el - I.dragY * .0036 + I.my * dt * .6 + Math.sin(this.t * 1.3 + 1) * st * dt * .08, -.8, .8)
    v.spin!.rotation.set(-this.el * .55, this.az, 0); const d = Math.hypot(this.az - this.tx, this.el - this.ty), sig = clamp(Math.exp(-((d / .52) ** 2)) + (Math.random() - .5) * .03); this.bt -= dt; if (this.bt < 0) { this.bt = 1.05 - .95 * sig; g.snd.beep() }
    const pow = g.power && g.S.sim.on.tower; if (!pow) { this.low += dt; if (this.low > .5) { this.low = -6; g.hud.toast(ic('bolt', '', 'n')); if (!g.S.sim.on.tower) g.hud.gesture('pwr') } } else if (sig > .78) this.p += dt / 3.6; else this.p = Math.max(0, this.p - dt * .1)
    g.hud.gauge({ html: pow ? '' : ic('dish') + ic('bolt', '0', 'n'), v: sig, lo: .78, hi: 1, p: this.p }); if (this.p >= 1) { v.spin!.rotation.set(0, this.az, 0); g.endMini(); g.snd.big(); this.done() }
  }
}
export const ground = (g: Game, p: Vector3) => { p.y = g.w.terrain.height(p.x, p.z); return p }
