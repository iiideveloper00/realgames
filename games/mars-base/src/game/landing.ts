// 降落導引：控制登陸艇的推力與傾斜，在燃料用完前輕輕停進降落場。劇情、補給與每日任務共用。
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import type { Game } from './game'
import type { Mini } from './mini'
import { Lander } from '../actors/lander'
import { Geo } from '../geo'
import { ic } from '../ui/hud'
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), V = (x: number, y: number, z: number) => new Vector3(x, y, z)
export interface LandRes { ok: boolean; stars: number; v: number; d: number; fuel: number; t: number }
export interface LandOpt { pad: [number, number]; from: [number, number]; h: number; wind: number; fuel?: number; vy?: number; first?: boolean; done: (r: LandRes, ship: Lander) => void }
const THRUST = 10.8, GRAV = 3.71

export class LandMini implements Mini {
  joy = true; btn = true; ship!: Lander; pos = V(0, 0, 0); vel = V(0, 0, 0); fuel = 1; t = 0; private g!: Game; private px = 0; private rz = 0; private ring!: Mesh; private down = 0; private res: LandRes | null = null; private told = 0; private gy = 0
  constructor(private o: LandOpt, private reuse?: Lander) {}
  start(g: Game) {
    this.g = g; const o = this.o, T = g.w.terrain; this.gy = T.surface(o.pad[0], o.pad[1]); this.ship = this.reuse ?? new Lander(g.w.scene); this.ship.free(); g.w.addCaster(this.ship.meshes); this.begin(); const r = new Geo(); r.torus(2.6, .07, 48, 5); this.ring = r.mesh('ring', g.w.scene, g.okM, false); g.hud.gesture(o.first ? 'hold' : '')
  }
  private begin() { const o = this.o; this.pos.set(o.pad[0] + o.from[0], this.gy + o.h, o.pad[1] + o.from[1]); this.vel.set(-o.from[0] * .05, o.vy ?? -15, -o.from[1] * .05); this.fuel = o.fuel ?? 1; this.t = this.down = this.px = this.rz = 0; this.res = null; this.ship.thr = 0; this.cam(true) }
  private cam(snap = false) {
    // 高的時候從斜上方看，落點和降落場都在畫面裡；越低越平，最後像站在旁邊看它著地
    const p = this.pos, h = Math.max(0, p.y - this.gy - 4), k = clamp(h / 105) ** .75, e = .20 + .92 * k, D = 13 + 11 * k, T = this.g.w.terrain, c = V(p.x + 2.2 * (1 - k), p.y + 1.6 + Math.sin(e) * D, p.z - Math.cos(e) * D); c.y = Math.max(T.surface(c.x, c.z) + 1.5, c.y); const q = e + .13 + .05 * k; this.g.camFix = { p: c, l: V(c.x - 2.2 * (1 - k) * .8, c.y - Math.sin(q) * 40, c.z + Math.cos(q) * 40), fov: .86, k: snap ? 99 : 8 }
  }
  update(g: Game, dt: number, held: boolean) {
    const I = g.hud.input, s = this.ship, o = this.o, T = g.w.terrain; this.t += dt
    if (this.res) { this.down += dt; s.thr *= Math.exp(-dt * 6); s.update(dt, g.w.cam.position); g.snd.loop('jet', false); if (this.down > 1.7) { const r = this.res; this.kept = true; g.endMini(); r.ok ? o.done(r, s) : (g.startMini(new LandMini({ ...o, first: false }, s))) } return }
    // 第一次玩：先示範按住噴射，會了再示範推搖桿
    if (o.first) { if (held && this.told === 0) { this.told = 1; g.hud.gesture('move') } if (this.told === 1 && Math.hypot(I.mx, I.my) > .3) { this.told = 2; g.hud.gesture('') } }
    const on = (held || g.hud.input.jumpHeld || g.hud.input.keyJump) && this.fuel > 0, wind = o.wind; s.thr += ((on ? 1 : 0) - s.thr) * Math.min(1, dt * 7); this.fuel = Math.max(0, this.fuel - s.thr * dt / 25)
    const tx = I.my * .34, tz = -I.mx * .34; this.px += (tx - this.px) * Math.min(1, dt * 3.2); this.rz += (tz - this.rz) * Math.min(1, dt * 3.2)
    const a = s.thr * THRUST, gust = wind * (Math.sin(this.t * .7) + .6 * Math.sin(this.t * 1.9 + 1)); this.vel.x += (-Math.sin(this.rz) * (a + 2.2) + gust * 1.5) * dt; this.vel.z += (Math.sin(this.px) * (a + 2.2) + gust * .7) * dt; this.vel.y += (a * Math.cos(this.px) * Math.cos(this.rz) - GRAV - this.vel.y * Math.abs(this.vel.y) * .0072) * dt; const dr = Math.exp(-dt * .16); this.vel.x *= dr; this.vel.z *= dr; this.pos.addInPlace(this.vel.scale(dt))
    s.set(this.pos, this.px, this.rz); s.update(dt, g.w.cam.position); g.snd.loop('jet', s.thr > .04, s.thr, 1)
    const gy = Math.max(T.surface(this.pos.x, this.pos.z), Math.hypot(this.pos.x - o.pad[0], this.pos.z - o.pad[1]) < 7 ? this.gy + .1 : -1e9), h = this.pos.y - gy, sp = -this.vel.y, d = Math.hypot(this.pos.x - o.pad[0], this.pos.z - o.pad[1])
    // 噴流把地上的塵土往外吹
    if (h < 26 && s.thr > .2) { const k = (1 - h / 26) * s.thr; for (let i = 0; i < 5; i++) if (Math.random() < k) { const q = Math.random() * 6.283, v = 5 + 11 * k * Math.random(); g.w.dust.puff(this.pos.x + Math.cos(q) * 2, gy + .3, this.pos.z + Math.sin(q) * 2, Math.cos(q) * v, .5 + Math.random() * 1.5, Math.sin(q) * v, { s: .8 + k, gs: 2.6, a: .22 + .16 * k, life: 1.2 + Math.random() * 1.2, g: .6, drag: 1.4 }) } g.jolt(.12 * k * dt * 8) }
    // 照現在的速度會落在哪裡
    const tf = clamp((sp + Math.sqrt(sp * sp + 2 * .8 * Math.max(0, h))) / (2 * .8) * .55, 0, 12), ix = this.pos.x + this.vel.x * tf, iz = this.pos.z + this.vel.z * tf; this.ring.position.set(ix, T.surface(ix, iz) + .25, iz); const near = Math.hypot(ix - o.pad[0], iz - o.pad[1]) < 6; this.ring.material = near ? g.okM : g.noM; const q = 1 + clamp(h / 90) * 1.6; this.ring.scaling.set(q, 1, q)
    const want = 1.3 + h * .105, v = clamp(sp / (want * 2.3)); g.hud.action({ icon: 'jet', label: this.fuel > 0 ? '按住' : '' }, this.fuel); g.hud.gauge({ html: ic('jump', Math.max(0, h).toFixed(0)) + ic('down', Math.max(0, sp).toFixed(1), v > .56 ? 'n' : 'y') + ic('scan', '', near ? 'y' : 'n'), v, lo: .10, hi: .56, p: this.fuel })
    if (this.fuel < .2 && this.told < 5) { this.told = 9; g.snd.beep(2); g.hud.gesture('') }
    if (h <= .12) {
      const vh = Math.hypot(this.vel.x, this.vel.z), ok = sp < 6.2 && vh < 4.2; this.pos.y = gy + .1; const n = !ok ? 0 : 1 + (sp < 3.2 && vh < 2 ? 1 : 0) + (d < 3.2 && sp < 4.2 ? 1 : 0); this.res = { ok, stars: n, v: sp, d, fuel: this.fuel, t: this.t }; g.snd.thud(clamp(sp / 5, .3, 1)); g.jolt(clamp(sp / 5, .3, 1)); this.ring.setEnabled(false); g.hud.action(null); g.hud.gauge(null); this.vel.setAll(0); s.set(this.pos, 0, 0); for (let i = 0; i < 40; i++) { const q = i / 40 * 6.283, v = 3 + Math.random() * 4; g.w.dust.puff(this.pos.x + Math.cos(q) * 2.4, gy + .2, this.pos.z + Math.sin(q) * 2.4, Math.cos(q) * v, .6 + Math.random(), Math.sin(q) * v, { s: .7, gs: 1.8, a: .3, life: 1.8 + Math.random(), g: .9 }) }
      if (ok) { g.snd.ok(); if (n === 3) g.snd.big() } else { g.snd.bad(); g.hud.toast(ic(sp >= 6.2 ? 'down' : 'slope', sp >= 6.2 ? sp.toFixed(1) : '', 'n') + ic('turn')) }
    } else if (h > 420 || d > 420) { this.res = { ok: false, stars: 0, v: 0, d, fuel: this.fuel, t: this.t }; g.hud.toast(ic('turn')) }
    this.cam()
  }
  private kept = false
  end() { if (!this.kept && this.ship) { this.g.w.dropCaster(this.ship.meshes); this.ship.dispose() } this.g.snd.loop('jet', false); this.ring?.dispose(); this.g.hud.gesture('') }
}
