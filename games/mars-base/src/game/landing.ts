// 降落導引：控制登陸艇的推力與傾斜，在燃料用完前輕輕停進降落場。劇情、補給與每日任務共用。
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import type { Game } from './game'
import type { Mini } from './mini'
import { Craft, Lander } from '../actors/lander'
import { Geo } from '../geo'
import { ic } from '../ui/hud'
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), V = (x: number, y: number, z: number) => new Vector3(x, y, z)
export interface LandRes { ok: boolean; assisted: boolean; manual: boolean; stars: number; v: number; d: number; fuel: number; t: number }
export interface LandOpt { pad: [number, number]; from: [number, number]; h: number; wind: number; fuel?: number; vy?: number; first?: boolean; /** 大火箭：鏡頭拉遠幾倍 */ big?: number; /** 落在圈外也讓他過，只是沒有星星 */ loose?: boolean; /** 已經重來幾次：三次以後開始幫忙 */ miss?: number; done: (r: LandRes, ship: any) => void }
const THRUST = 10.8, GRAV = 3.71

export class LandMini implements Mini {
  joy = true; btn = true; ship!: Craft; pos = V(0, 0, 0); vel = V(0, 0, 0); fuel = 1; t = 0; private g!: Game; private px = 0; private rz = 0; private ring!: Mesh; private down = 0; private res: LandRes | null = null; private told = 0; private burns = 0; private burn = false; private tip = ''; private gy = 0
  constructor(private o: LandOpt, private reuse?: Craft) {}
  start(g: Game) {
    this.g = g; const o = this.o, T = g.w.terrain; if ((o.miss ?? 0) > 2) g.hud.assisting(); this.gy = T.surface(o.pad[0], o.pad[1]); this.ship = this.reuse ?? new Lander(g.w.scene); this.ship.free(); this.ship.root.setEnabled(true); g.w.addCaster(this.ship.meshes); this.begin(); const r = new Geo(); r.torus(2.6, .07, 48, 5); this.ring = r.mesh('ring', g.w.scene, g.okM, false)
  }
  private begin() { const o = this.o; this.pos.set(o.pad[0] + o.from[0], this.gy + o.h, o.pad[1] + o.from[1]); this.vel.set(-o.from[0] * .05, o.vy ?? -15, -o.from[1] * .05); this.fuel = o.fuel ?? 1; this.t = this.down = this.px = this.rz = 0; this.res = null; this.ship.thr = 0; this.cam(true) }
  private cam(snap = false) {
    // 高的時候從斜上方看，落點和降落場都在畫面裡；越低越平，最後像站在旁邊看它著地
    const p = this.pos, h = Math.max(0, p.y - this.gy - 4), k = clamp(h / 105) ** .75, e = .20 + .92 * k, B = this.o.big ?? 1, D = (13 + 11 * k) * B, T = this.g.w.terrain, c = V(p.x + 2.2 * (1 - k), p.y + 1.6 * B * B + Math.sin(e) * D, p.z - Math.cos(e) * D); c.y = Math.max(T.surface(c.x, c.z) + 1.5, c.y); const q = e + .13 + .05 * k; this.g.camFix = { p: c, l: V(c.x - 2.2 * (1 - k) * .8, c.y - Math.sin(q) * 40, c.z + Math.cos(q) * 40), fov: .86, k: snap ? 99 : 8 }
  }
  private auto=false
  get presenting(){return this.auto || !!this.res}
  private helped=false
  target(){return V(this.o.pad[0],this.gy+.4,this.o.pad[1])}
  update(g: Game, dt: number, held: boolean) {
    const I = g.hud.input, s = this.ship, o = this.o, T = g.w.terrain; this.t += dt
    if (this.res) { this.down += dt; s.thr *= Math.exp(-dt * 6); s.update(dt, g.w.cam.position); g.snd.loop('jet', false); if (this.down > 1.7) { const r = this.res; this.kept = true; g.endMini(); r.ok ? o.done(r, s) : (g.startMini(new LandMini({ ...o, first: true /* 摔了就再教一次 */, miss: (o.miss ?? 0) + 1 }, s))) } return }
    if(I.act)this.auto=true
    if(!this.auto && g.takeHelp('land',this.t)){this.auto=this.helped=true}
    if(this.auto)this.ring.setEnabled(false)
    if(!this.auto&&this.pos.y-this.gy>4){
      this.vel.y=0
      this.pos.x+=I.mx*dt*5;this.pos.z+=I.my*dt*5
      s.set(this.pos,0,0);s.update(dt,g.w.cam.position);this.cam()
      this.ring.position.copyFrom(this.target())
      g.hud.action({icon:'jet',label:'降落'});g.hud.gesture('hold','tap')
      return
    }
    const on = (this.auto || held || g.hud.input.jumpHeld || g.hud.input.keyJump) && this.fuel > 0, aid = this.helped?1:clamp(((o.miss ?? 0) - 2) / 3) /* 一直降不好的人：風變小、自己往圈裡飄、落得慢一點，不再摔 */, wind = o.wind * (1 - aid); if (on) this.burns += dt; s.thr += ((on ? 1 : 0) - s.thr) * Math.min(1, dt * 7); this.fuel = Math.max(0, this.fuel - s.thr * dt / 25)
    const tx = I.my * .34, tz = -I.mx * .34; this.px += (tx - this.px) * Math.min(1, dt * 3.2); this.rz += (tz - this.rz) * Math.min(1, dt * 3.2)
    const a = s.thr * THRUST, gust = wind * (Math.sin(this.t * .7) + .6 * Math.sin(this.t * 1.9 + 1)); this.vel.x += (-Math.sin(this.rz) * (a + 2.2) + gust * 1.5) * dt; this.vel.z += (Math.sin(this.px) * (a + 2.2) + gust * .7) * dt; this.vel.y += (a * Math.cos(this.px) * Math.cos(this.rz) - GRAV - this.vel.y * Math.abs(this.vel.y) * .0072) * dt; if (aid) { const h = Math.max(0, this.pos.y - this.gy), k = aid * dt; this.vel.x += ((o.pad[0] - this.pos.x) * .16 - this.vel.x) * k; this.vel.z += ((o.pad[1] - this.pos.z) * .16 - this.vel.z) * k; const m = -(2.4 + h * .16); if (this.vel.y < m) this.vel.y += (m - this.vel.y) * Math.min(1, k * 4) } const dr = Math.exp(-dt * .16); this.vel.x *= dr; this.vel.z *= dr; if(this.auto){
      const h=Math.max(0,this.pos.y-this.gy)
      this.vel.x=(o.pad[0]-this.pos.x)*1.35
      this.vel.z=(o.pad[1]-this.pos.z)*1.35
      this.vel.y=-Math.min(42,1.7+h*.8)
      if(h<5 && Math.hypot(this.vel.x,this.vel.z)>2)this.vel.y=0
    }
    this.pos.addInPlace(this.vel.scale(dt))
    s.set(this.pos, this.px, this.rz); s.update(dt, g.w.cam.position); g.snd.loop('jet', s.thr > .04, s.thr, 1)
    const gy = Math.max(T.surface(this.pos.x, this.pos.z), Math.hypot(this.pos.x - o.pad[0], this.pos.z - o.pad[1]) < 7 ? this.gy + .1 : -1e9), h = this.pos.y - gy, sp = -this.vel.y, d = Math.hypot(this.pos.x - o.pad[0], this.pos.z - o.pad[1])
    if (o.big) { const r = s as any; r.leg = clamp(1.6 - h / 45); r.fin = 1 }   // 快到地面才張開腳
    // 噴流把地上的塵土往外吹
    if (h < 26 && s.thr > .2) { const k = (1 - h / 26) * s.thr; for (let i = 0; i < 5; i++) if (Math.random() < k) { const q = Math.random() * 6.283, v = 5 + 11 * k * Math.random(); g.w.dust.puff(this.pos.x + Math.cos(q) * 2, gy + .3, this.pos.z + Math.sin(q) * 2, Math.cos(q) * v, .5 + Math.random() * 1.5, Math.sin(q) * v, { s: .8 + k, gs: 2.6, a: .22 + .16 * k, life: 1.2 + Math.random() * 1.2, g: .6, drag: 1.4 }) } g.jolt(.12 * k * dt * 8) }
    // 照現在的速度會落在哪裡
    const tf = clamp((sp + Math.sqrt(sp * sp + 2 * .8 * Math.max(0, h))) / (2 * .8) * .55, 0, 12), ix = this.pos.x + this.vel.x * tf, iz = this.pos.z + this.vel.z * tf; this.ring.position.set(ix, T.surface(ix, iz) + .25, iz); const near = Math.hypot(ix - o.pad[0], iz - o.pad[1]) < 6; this.ring.material = near ? g.okM : g.noM; const q = 1 + clamp(h / 90) * 1.6; this.ring.scaling.set(q, 1, q)
    const top = Math.max(8.4, (1.3 + h * .105) * 2.3) /* 快到地面時標準不再一直變嚴，不然會在半空中上上下下 */, v = clamp(sp / top), soon = (sp + (GRAV - sp * Math.abs(sp) * .0072 - a) * .4) / top; g.hud.action({ icon: 'jet', label: '降落' }, this.fuel); g.hud.gauge({ html: ic('jump', Math.max(0, h).toFixed(0)) + ic('down', Math.max(0, sp).toFixed(1), v > .56 ? 'n' : 'y') + ic('scan', '', near ? 'y' : 'n'), v, lo: .10, hi: .56, p: this.fuel })
    g.hud.gesture(this.auto?'':'hold','tap')
    if (this.fuel < .2 && this.told < 5) { this.told = 9; g.snd.beep(2) }
    if (h <= .12) {
      const vh = Math.hypot(this.vel.x, this.vel.z), soft = sp < 6.2 && vh < 4.2, ok = soft && (d < 9 || !!o.loose); this.pos.y = gy + .1; const n = !ok || d >= 9 ? 0 : aid ? 1 : 1 + (sp < 3.2 && vh < 2 ? 1 : 0) + (d < 3.2 && sp < 4.2 ? 1 : 0); this.res = { ok, assisted: !!aid, manual: ok && d < 9 && !aid && this.burns > .3, stars: n, v: sp, d, fuel: this.fuel, t: this.t }; g.snd.thud(clamp(sp / 5, .3, 1)); g.jolt(clamp(sp / 5, .3, 1)); this.ring.setEnabled(false); g.hud.gesture(''); if (this.res.manual) g.learn('land'); g.hud.action(null); g.hud.gauge(null); this.vel.setAll(0); s.set(this.pos, 0, 0); for (let i = 0; i < 40; i++) { const q = i / 40 * 6.283, v = 3 + Math.random() * 4; g.w.dust.puff(this.pos.x + Math.cos(q) * 2.4, gy + .2, this.pos.z + Math.sin(q) * 2.4, Math.cos(q) * v, .6 + Math.random(), Math.sin(q) * v, { s: .7, gs: 1.8, a: .3, life: 1.8 + Math.random(), g: .9 }) }
      if (ok) { g.snd.ok(); if (n === 3) g.snd.big() } else { g.snd.bad(); g.hud.toast((soft ? ic('scan', `${Math.round(d)} m`, 'n') : ic(sp >= 6.2 ? 'down' : 'slope', sp >= 6.2 ? sp.toFixed(1) : '', 'n')) + ic('turn')) }
    } else if (h > 420 || d > 420) { this.res = { ok: false, assisted: !!aid, manual: false, stars: 0, v: 0, d, fuel: this.fuel, t: this.t }; g.hud.toast(ic('turn')) }
    this.cam()
  }
  replay() { this.o = { ...this.o, first: true } }
  private kept = false
  end() { if (!this.kept && this.ship && !this.o.big) { this.g.w.dropCaster(this.ship.meshes); this.ship.dispose() } this.g.snd.loop('jet', false); this.ring?.dispose(); this.g.hud.gesture('') }
}
