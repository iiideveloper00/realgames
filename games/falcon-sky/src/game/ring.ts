import * as THREE from 'three'
import { clamp, damp, hyp, lerp, smooth, wrapPi } from '../core/math'
import { surfaceAt } from '../world/terrain'
import { wallAt } from '../world/towers'
import { thermals } from '../world/wind'
import type { Thermal } from '../world/skysea'
import type { Input } from './flight'
import type { Sim } from './sim'

/** 盤旋：搖桿推的不是鳥，是整個圈子。上升最強的地方是一道會飄移的光柱，把圈子蓋在它上面就升得快，其他的鷹也會靠過來一起轉 */
/** 哪些步驟可以盤旋；趕鳥、追鴿子、落腳時不要突然轉起圈來 */
export const RINGS = new Set(['reach', 'ring', 'gather', 'sail', 'break', 'eagle'])
export class Ring {
  on = false; t = 0; /** 圈心 */ c = new THREE.Vector3(); /** 光柱現在的位置（腳下那一點） */ core = new THREE.Vector3(); side = 1; a = 0; r = 11
  /** 圈子蓋住光柱的程度、爬升率、一起轉的鷹有幾隻 */ str = 0; up = 0; kettle = 0; /** 鏡頭朝哪個方向看 */ yaw = 0; q: Thermal | null = null
  private cool = 0; private acc = 0; private wait = 0; private ang = 9; private still = 0; private n = 0; /** 剛甩出去：手指還按著收翅，先不要往下衝 */ hold = false
  get entering() { return this.acc > 0 }
  reset() { this.on = false; this.t = this.str = this.up = this.kettle = this.cool = this.acc = this.wait = this.still = this.n = 0; this.hold = false; this.q = null }
  /** 這個高度的熱氣柱中心：被風吹斜，光柱在裡面慢慢繞 */
  place(q: Thermal, y: number, t: number, wander: number) { const l = (y - 120) * .1; return this.core.set(q.x + l + Math.sin(t * .23) * wander + Math.sin(t * .61 + 2) * wander * .35, y, q.z + l * .16 + Math.cos(t * .19 + 1) * wander) }
  /** 最近、而且進得去的那一道 */
  near(s: Sim) { const p = s.falcon.pos; let b: Thermal | null = null, bd = 78; for (const q of s.mission.gust ? [s.gust] : thermals) { const l = (p.y - 120) * .1, d = hyp(p.x - q.x - l, p.z - q.z - l * .16); if (d < bd && p.y < q.top - (s.must ? 8 : 34) && p.y > surfaceAt(q.x, q.z) + 14) { bd = d; b = q } } return b }
  /** 進圈：在氣流裡畫圈、或往一邊壓住半秒。做過一次以後，飛進來一會兒也會自己轉起來 */
  sense(dt: number, s: Sim, i: Input) {
    this.cool = Math.max(0, this.cool - dt); const f = s.falcon; if (this.cool > 0 || f.perched || i.brake || f.tuck > .4 && s.input.tuck) { this.acc = this.wait = 0; this.ang = 9; return }
    const q = this.near(s); if (!q) { this.acc = this.wait = 0; this.ang = 9; return }
    const X = s.input.x, Y = s.input.y, l = hyp(X, Y), a = Math.atan2(X, Y); const side = Math.abs(X) > .35, turn = l > .4 && this.ang < 8 ? Math.min(Math.abs(wrapPi(a - this.ang)), .5) * .5 : 0; this.acc = side || turn ? this.acc + (side ? dt * lerp(1.1, 2, smooth(.35, .8, Math.abs(X))) : 0) + turn : Math.max(0, this.acc - dt); this.ang = l > .4 ? a : 9   // 和畫面上的手指同一個門檻：推到 .35 就在算，推淺一點只是久一點
    this.wait += dt * (s.rookie ? 1.4 : 1); if (this.acc < 1 && this.wait < (s.past('ring') && (s.cur.id === 'ring' || s.cur.id === 'reach') ? 3.2 : 1e9)) return
    this.start(s, q, Math.abs(X) > .2 ? Math.sign(X) : 0)
  }
  start(s: Sim, q: Thermal, side = 0) {
    const f = s.falcon, h = Math.atan2(f.vel.x, f.vel.z), rx = -Math.cos(h), rz = Math.sin(h), l = (f.pos.y - 120) * .1
    if (!side) side = Math.sign((q.x + l - f.pos.x) * rx + (q.z + l * .16 - f.pos.z) * rz) || 1
    this.on = true; this.q = q; this.t = this.acc = this.wait = this.still = 0; this.side = side; this.r = 14; this.str = 0; this.up = f.vel.y; this.c.set(f.pos.x + rx * side * this.r, f.pos.y, f.pos.z + rz * side * this.r); this.a = Math.atan2(f.pos.x - this.c.x, f.pos.z - this.c.z); this.yaw = h; this.n = Math.floor(this.kettle); s.demo = 0; s.emit('ringOn')
  }
  /** 盤旋中的一小步：直接決定獵隼的位置、速度和姿勢 */
  step(dt: number, s: Sim, i: Input) {
    const f = s.falcon, q = this.q!, X = i.x, Y = s.save.invert ? -i.y : i.y, idle = hyp(X, Y) < .12; this.t += dt; this.still = idle ? this.still + dt : 0
    // 鏡頭慢慢轉向要去的那一邊，推桿的方向才對得上
    const m = s.ahead; if (m) this.yaw += clamp(wrapPi(Math.atan2(m.x - f.pos.x, m.z - f.pos.z) - this.yaw), -1, 1) * dt * .5
    const W = s.mission.wander ?? 12, k = this.place(q, f.pos.y, s.t, W), sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), led = s.past('ring') && !s.knows('ring'), sp = led ? 3.5 : 9.5, help = led ? .9 : s.must === 'ring' ? idle ? 0 : .22 : Math.max(s.help * .9, smooth(1.5, 3.5, this.still) * .9, s.rookie ? .25 : 0)   // 還沒學會：有推才幫一點，不替他推；試了很久還是不行（led）才帶他過去
    this.c.x += (sy * Y - cy * X) * sp * dt + .7 * dt; this.c.z += (cy * Y + sy * X) * sp * dt
    { const dx = k.x - this.c.x, dz = k.z - this.c.z, d = hyp(dx, dz), v = Math.min(d, 7) * (.10 + help * 1.1) * dt; if (d > .1) { this.c.x += dx / d * v; this.c.z += dz / d * v } if (d > 46) { this.c.x += dx / d * (d - 46); this.c.z += dz / d * (d - 46) } }
    const e = hyp(k.x - this.c.x, k.z - this.c.z); this.str = damp(this.str, Math.exp(-((e / 12) ** 2)), 3, dt); this.r = damp(this.r, lerp(12.5, 9.5, this.str), 1.5, dt)
    const roof = smooth(q.top - 8, q.top - 60, f.pos.y), V = 12.5; this.up = damp(this.up, lerp(.6, q.w * 1.45 + Math.min(this.kettle, 24) * .06, this.str) * roof, 2, dt); this.kettle = clamp(this.kettle + dt * (this.str > .5 ? .62 * this.str : -.12), 0, 24 + 16 * (s.save.cnt.kettle ?? 0)); if (Math.floor(this.kettle) > this.n) { this.n = Math.floor(this.kettle); s.emit('join', this.n) }
    this.a -= this.side * V / this.r * dt; const sa = Math.sin(this.a), ca = Math.cos(this.a); f.pos.set(this.c.x + sa * this.r, f.pos.y + this.up * dt, this.c.z + ca * this.r)
    // 樓邊的上升氣流：圈子被推到牆上就輕輕彈回來
    { const w = wallAt(f.pos.x, f.pos.y, f.pos.z, .8); if (w.deep > 0 && !w.roof) { this.c.x += w.nx * w.deep; this.c.z += w.nz * w.deep; f.pos.x += w.nx * w.deep; f.pos.z += w.nz * w.deep } }
    f.air.set(-this.side * ca * V, this.up * .4, this.side * sa * V); f.vel.copy(f.air).setY(this.up); f.bank = damp(f.bank, this.side * (.72 + .12 * Math.sin(s.t * 1.7)), 4, dt); f.wind.set(0, 0, 0); f.tuck = damp(f.tuck, 0, 7, dt); f.brake = damp(f.brake, 0, 7, dt); f.flapping = damp(f.flapping, this.str < .2 && this.t > 2 ? .35 : 0, 4, dt); f.phase += dt * lerp(7, 24, f.flapping); f.sprint = f.boost = 0; f.alpha = damp(f.alpha, .1, 6, dt); f.load = 1.3; f.lift = this.up; f.thermal = this.up; f.agl = f.pos.y - surfaceAt(f.pos.x, f.pos.z); f.stall = 0; f.dist += V * dt; f.stamina = Math.min(f.staminaMax, f.stamina + dt / 9)
    // 只有亮著的收翅鍵能甩出去；暗的按了沒有反應
    if (i.tuck && this.t > .5 && !this.busy(s)) this.leave(s, hyp(X, Y) > .35 ? Math.atan2(sy * Y - cy * X, cy * Y + sy * X) : null, true)
  }
  /** 還在爬升：收翅鍵是暗的，按了不算 */
  busy(s: Sim) { return this.on && (s.cur.id === 'ring' || s.cur.id === 'gather') && (s.mission.gust || this.q === thermals[s.at]) }
  /** 收翅甩出去：順著要去的方向長長地滑一段 */
  leave(s: Sim, dir: number | null, fling: boolean) {
    const f = s.falcon, m = s.ahead, to = m ? Math.atan2(m.x - f.pos.x, m.z - f.pos.z) : this.yaw, h = dir === null ? to : to + clamp(wrapPi(dir - to), -1.1, 1.1), up = s.cur.leap ? 15 : 1.5
    this.on = false; this.cool = 3; this.hold = true; s.sail = fling ? 46 : 12; f.air.set(Math.sin(h) * (fling ? 25 : 16), up, Math.cos(h) * (fling ? 25 : 16)); f.vel.copy(f.air); f.bank = 0; f.invuln = Math.max(f.invuln, .8); s.demo = 0; s.emit('ringOff', fling)
  }
}
