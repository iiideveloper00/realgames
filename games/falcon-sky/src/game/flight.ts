import * as THREE from 'three'
import { clamp, damp, lerp, smooth, wrapPi, hyp } from '../core/math'
import { heightAt, normalAt, place, surfaceAt } from '../world/terrain'
import { wallAt } from '../world/towers'
import { windAt } from '../world/wind'

const g = 9.81, RHO = 1.2
/** hug：貼著樹冠飛時由輔助給的航跡角；sprint：衝刺（體力換速度） */
export interface Input { swipe?: number; x: number; y: number; tuck: boolean; brake: boolean; hug?: number; sprint?: boolean }
export interface FlightEvents { crash?(why: string): void; bump?(k: number): void; splash?(): void; perch?(): void; flap?(): void; leaves?(k: number): void }

/** 遊隼的飛行：重量、升力、誘導阻力、寄生阻力都用真實量級（0.9 kg、翼面積 0.13 m²、收翅截面約 13 cm²） */
export class Falcon {
  pos = new THREE.Vector3(); air = new THREE.Vector3(0, 0, 15); vel = new THREE.Vector3(); wind = new THREE.Vector3()
  bank = 0; tuck = 0; brake = 0; stamina = 1; staminaMax = 1; load = 1; flapping = 0; phase = 0; stall = 0; carry = 0
  lift = 0; thermal = 0; ridge = 0; perched = false; alpha = .05; turn = 0; agl = 100; dist = 0; invuln = 0; tired = 0; tuckPower = 1; /** 剛撞過陡壁的剩餘秒數 */ wallT = 0; /** 熱氣流多托一點 */ boon = 0; /** 1 = 拉起時動作放緩，畫面才不會甩 */ calm = 0; private scrape = 0
  /** 趕路：離目標還遠時拍得更有力，路程不拖 */
  boost = 0; tail = new THREE.Vector3(); sprint = 0; safe: 0 | 1 | 2 = 0; mod = { drag: 1, dive: 1, turn: 1, tire: 1 }
  /** 導引：鎖定獵物時微幅修正（方向、強度） */
  aim: THREE.Vector3 | null = null; aimK = 0
  get speed() { return this.air.length() }
  reset(p: THREE.Vector3, dir: THREE.Vector3, v = 14) {
    this.pos.copy(p); this.air.copy(dir).normalize().multiplyScalar(v); this.bank = this.tuck = this.brake = this.sprint = this.flapping = this.stall = this.tired = this.wallT = this.scrape = 0; this.wind.set(0, 0, 0); this.perched = false; this.load = 1; this.invuln = 1.5; this.stamina = this.staminaMax; this.vel.copy(this.air)
  }
  step(dt: number, inp: Input, t: number, ev: FlightEvents = {}) {
    this.invuln = Math.max(0, this.invuln - dt); this.wallT = Math.max(0, this.wallT - dt); this.scrape = Math.max(0, this.scrape - dt * .3)
    if (this.perched) {
      this.stamina = Math.min(this.staminaMax, this.stamina + dt / 5); this.load = 1; this.flapping = damp(this.flapping, 0, 6, dt); this.tuck = damp(this.tuck, 0, 6, dt); this.brake = damp(this.brake, 0, 6, dt); this.bank = damp(this.bank, 0, 6, dt)
      return
    }
    const w = windAt(this.pos, t)
    w.v.y += Math.max(w.thermal, 0) * this.boon; w.v.add(this.tail); this.wind.lerp(w.v, 1 - Math.exp(-2.2 * dt)); this.thermal = damp(this.thermal, w.thermal, 4, dt); this.ridge = damp(this.ridge, w.ridge, 4, dt)
    this.tuck = damp(this.tuck, inp.tuck ? 1 : 0, inp.tuck ? 6 : 7.5, dt); this.brake = damp(this.brake, inp.brake && !inp.tuck ? 1 : 0, 7, dt)
    const a = this.air, V = Math.max(a.length(), .5), T = this.tuck, m = .9 + this.carry * .18, q = .5 * RHO * V * V
    const S = lerp(.13, .034, T), CLm = lerp(1.65, 1.05, T) + this.brake * .35, nmax = 9.5
    const Lmax = Math.min(q * S * CLm, nmax * m * g)
    const gam = Math.asin(clamp(a.y / V, -1, 1)), hd = Math.atan2(a.x, a.z), y = clamp(inp.y, -1, 1)
    // --- 想要的航跡角 ---
    let want: number
    const trim = -.108 * smooth(27, 17, V) - .30 * smooth(9.5, 6, V)
    if (y >= 0) want = trim + y * lerp(.44, 1.32, smooth(17, 46, V)); else want = trim + y * .95
    const dive = y > 0 ? -1.10 + y * .95 : -1.10 + y * .36
    want = lerp(want, dive, T); want = lerp(want, Math.min(want, .05) , this.brake * .6)
    const hug = inp.hug !== undefined; if (hug) want = clamp(inp.hug!, -.55, .8)
    let latCmd = inp.x * this.mod.turn * (hug ? 1.3 : 1) * lerp(16, 38, smooth(15, 62, V)) * (1 - .35 * T) * lerp(1, .8, this.brake)
    let rate = clamp((want - gam) * lerp(2.4, 3.0, T), -1.5, lerp(1.7, 1.15, this.calm))
    if (this.aim && this.aimK > 0) {                     // 俯衝導引：把速度方向往提前點拉
      const d = tmp.copy(this.aim).normalize(), eg = Math.asin(clamp(d.y, -1, 1)) - gam, eh = wrapPi(Math.atan2(d.x, d.z) - hd), k = this.aimK
      rate = lerp(rate, clamp(eg * 5, -2.4, 2.4) + y * .45, k); latCmd = lerp(latCmd, clamp(-eh * 5 * V * Math.cos(gam), -70, 70) + inp.x * 12, k)
    }
    const latMax = Math.max(0, Lmax / m) , vert = clamp(V * rate + g * Math.cos(gam), -.45 * latMax, 1e9)
    let aV = vert, aL = latCmd; const need = hyp(aV, aL)
    let st = 0; if (need > latMax) { st = need / Math.max(latMax, .1) - 1; const k = latMax / need; aV *= k; aL *= k }
    this.stall = damp(this.stall, V < 10.5 ? clamp(st * 1.2) : 0, 6, dt)
    const L = m * hyp(aV, aL)
    this.load = damp(this.load, L / (m * g), 9, dt); this.turn = aL / V
    // --- 阻力與推力 ---
    const b = lerp(1.05, .36, T), CDA = lerp(.0042 * this.mod.drag, .00118, T) * (1 + .62 * smooth(90, 109, V)) + this.brake * .075 + this.stall * .03 + this.carry * .0016
    const D = q * CDA + (L * L) / (q * Math.PI * b * b * .84 + .05) * lerp(1, .55, T)
    const canFlap = this.stamina > .015 && !inp.tuck && this.tired <= 0
    this.sprint = damp(this.sprint, hug && inp.sprint && canFlap ? 1 : 0, 5, dt)
    const wantFlap = hug ? (canFlap ? .72 + .28 * this.sprint : .42) : canFlap && ((y > .18 && V < 24) || V < 10 || (gam < -.02 && V < 11.5)) ? clamp(.45 + Math.max(y, 0) * .75 + (V < 10 ? .3 : 0)) : 0
    this.flapping = damp(this.flapping, wantFlap, 7, dt)
    const F = Math.min(this.flapping * 4.1, 56 * this.flapping / V) * (1 + .95 * this.sprint + .9 * this.boost)
    if (hug) { this.stamina += dt * (this.sprint > .3 ? -this.sprint * this.mod.tire / 11 : 1 / 26); if (this.stamina <= .015) { this.stamina = 0; this.tired = 2.2 } }
    else if (this.flapping > .1) { this.stamina -= dt * this.flapping * this.mod.tire * (1 + this.carry * .08) * (1 - .5 * this.boost) / 40; if (this.stamina <= .015) { this.stamina = 0; this.tired = 2.5 } }
    else this.stamina += dt / (this.thermal > 1 || this.ridge > 1 ? 18 : 38) * (T > .5 ? .5 : 1)
    this.tired = Math.max(0, this.tired - dt); this.stamina = clamp(this.stamina, 0, this.staminaMax)
    const oph = this.phase; this.phase += dt * lerp(9, 30, this.flapping) * (1 + .22 * this.sprint) * (.75 + .25 * this.flapping); if (this.flapping > .25 && Math.floor((oph + 1.6) / 6.283) !== Math.floor((this.phase + 1.6) / 6.283)) ev.flap?.()
    // --- 積分（空氣參考系） ---
    const f = F1.copy(a).divideScalar(V), rgt = R1.set(-f.z, 0, f.x); if (rgt.lengthSq() < 1e-6) rgt.set(-1, 0, 0); rgt.normalize()
    const up = U1.crossVectors(rgt, f).normalize()
    const gK = lerp(1, 1.4 * this.tuckPower * this.mod.dive, T * smooth(-.25, -.7, gam))
    a.addScaledVector(up, aV * dt).addScaledVector(rgt, aL * dt).addScaledVector(f, (F - D) / m * dt); a.y -= g * dt * lerp(1, gK, 1)
    const vb = Math.atan2(aL, Math.max(aV, g * .55)); this.bank = damp(this.bank, clamp(vb, -1.45, 1.45), 5.5, dt)
    this.alpha = damp(this.alpha, clamp(L / Math.max(q * S, .3) * .16, -.1, .42) + this.brake * .35, 8, dt)
    this.vel.copy(a).add(this.wind); this.pos.addScaledVector(this.vel, dt); this.dist += this.vel.length() * dt; this.lift = this.vel.y
    this.ground(ev); if (place) this.wall(ev)
  }
  /** 樓房：擦到牆面彈開，慢慢落在屋頂上就停下來 */
  private wall(ev: FlightEvents) {
    const p = this.pos, w = wallAt(p.x, p.y, p.z, .55); if (w.deep <= 0 || this.perched) return
    if (w.roof) { p.y += w.deep; this.agl = 0; if (this.speed < 12.5 && this.invuln <= 0) { this.perched = true; this.air.multiplyScalar(.01); this.vel.set(0, 0, 0); ev.perch?.(); return } if (this.air.y < 2) { if (this.vel.y < -6 && this.invuln <= 0) { this.invuln = .8; ev.bump?.(-this.vel.y) } this.air.y = 3 } return }
    p.x += w.nx * w.deep; p.z += w.nz * w.deep; const vn = -(this.vel.x * w.nx + this.vel.z * w.nz); if (vn <= 0) return
    this.air.x += w.nx * (vn * 1.15 + 1.5); this.air.z += w.nz * (vn * 1.15 + 1.5); if (vn > 5) { this.air.multiplyScalar(.86); this.wallT = Math.max(this.wallT, .35); if (this.invuln <= 0) { this.invuln = .7; this.stamina = Math.max(0, this.stamina - .07); ev.bump?.(vn) } }
  }
  private ground(ev: FlightEvents) {
    const p = this.pos, h = heightAt(p.x, p.z), s = Math.max(h, 0); this.agl = p.y - s
    if (this.agl > .35) return
    p.y = s + .35
    if (h < 0) {
      const vn = -this.vel.y
      if (vn > 24) { ev.crash?.('撞上海面') ; return }
      this.air.y = Math.max(Math.abs(this.air.y) * .3, 3.2) - Math.min(this.wind.y, 0); this.air.x *= .84; this.air.z *= .84; if (this.invuln <= 0) { this.stamina = Math.max(0, this.stamina - .08); this.invuln = 1; ev.splash?.() }
      if (this.stamina <= 0 && this.speed < 9) ev.crash?.('體力耗盡，落入海中')
      return
    }
    const n = normalAt(p.x, p.z, 3, N1), vn = -this.vel.dot(n)
    if (this.speed < 12.5 && n.y > .62 && this.invuln <= 0) { this.perched = true; this.air.multiplyScalar(.01); this.vel.set(0, 0, 0); ev.perch?.(); return }
    const hard = vn > 17 && this.speed > 21 && this.invuln <= 0 && this.safe !== 1   // 斜撞：重傷彈開還能飛；正面俯衝撞上、或已經沒力氣，才算失敗
    if (hard && !this.safe && (vn > 30 || this.stamina < .4)) { ev.crash?.('撞上地面'); return }
    if (vn > 0) { this.air.addScaledVector(n, vn * 1.35 + 1.5).multiplyScalar(.80); p.addScaledVector(n, .3)
      if (n.y < .62) {   // 陡壁：乾淨地彈開，留出轉身的空間，不會黏在崖面上一路擦
        const q = hyp(n.x, n.z) || 1, x = n.x / q, z = n.z / q, o = this.air.x * x + this.air.z * z; if (o < 9) { this.air.x += x * (9 - o); this.air.z += z * (9 - o) } this.air.y = Math.max(this.air.y, 1.5); this.wallT = 1.4
      }
      if (this.invuln <= 0 && vn > 3) { this.stamina = Math.max(0, this.stamina - (hard ? .40 : .10 / (1 + this.scrape))); this.scrape = Math.min(4, this.scrape + 1); this.invuln = hard ? 1.6 : .8; ev.bump?.(vn) } }
  }
  takeoff(dir: THREE.Vector3) { this.perched = false; this.air.copy(dir).setY(0).normalize().multiplyScalar(11); this.air.y = 3.4; this.pos.y += .5; this.invuln = 1.2; this.flapping = 1; this.wind.set(0, 0, 0) }
  /** 撞進樹冠：減速、掉體力 */
  brush(k: number, dt: number) { this.air.multiplyScalar(Math.exp(-k * 1.6 * dt)); this.stamina = Math.max(0, this.stamina - k * .16 * dt) }
}
const tmp = new THREE.Vector3(), F1 = new THREE.Vector3(), R1 = new THREE.Vector3(), U1 = new THREE.Vector3(), N1 = new THREE.Vector3()
void surfaceAt
