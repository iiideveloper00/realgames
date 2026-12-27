// 第一人稱消防員：移動、碰撞、蹲低、氣瓶、耐熱、鏡頭晃動
import * as THREE from 'three'
import { C } from '../sim/level.ts'
import type { FireSim } from '../sim/fire.ts'
export interface Gear { air: number; heat: number; speed: number; pump: number; hose: number; /** 換瓶速度 */ refill?: number; /** 水源：小於 1 時水壓掉得快、回得慢 */ press?: number }
/** 升級等級 0–3 → 實際數值 */
export const gearOf = (u: { air: number; gear: number; pump: number }): Gear => ({ air: [300, 370, 440, 520][u.air], heat: [1, 1.12, 1.24, 1.36][u.gear], speed: [1, 1.07, 1.13, 1.2][u.gear], pump: [1, 1.18, 1.36, 1.55][u.pump], hose: [0, 3, 6, 10][u.pump] })
/** 腳下九個點（圓周八個加中心） */ const NINE = [-1, -1, 1, -1, -1, 1, 1, 1, 0, 0, 1, 0, -1, 0, 0, 1, 0, -1]
export class Player {
  x = 0; z = 0; yaw = 0; pitch = 0; eye = 1.62; crouch = false; vx = 0; vz = 0; air = 1; heat = 0; temp = 22; smoke = 0; steam = 0; stride = 0; bob = 0; safe = false; shake = 0; kick = 0; roll = 0; load = 1; busy = 0; t = 0; breath = 0; rate = 0.26; step = 0; fall = 0; hurt = 0
  sim: FireSim; gear: Gear; /** 額外耐熱幾倍 */ shield = 1; onStep: (hard: number) => void = () => {}
  constructor(sim: FireSim, gear: Gear) { this.sim = sim; this.gear = gear; const s = sim.L.def.spawn; this.x = s.x; this.z = s.z; this.yaw = s.yaw; this.pitch = s.pitch ?? 0 }
  free(x: number, z: number, r = 0.21) { const { L } = this.sim; for (let q = 0; q < 18; q += 2) { const a = NINE[q] * r, b = NINE[q + 1] * r, k = L.idx(x + a, z + b); if (k < 0 || L.blocked(k)) return false } return true }
  look(dx: number, dy: number) { this.yaw -= dx * 0.0036; this.pitch = Math.max(-1.25, Math.min(1.2, this.pitch - dy * 0.0032)) }
  /** 往世界方向推（水柱反作用力等） */
  push(dx: number, dz: number) { if (this.free(this.x + dx, this.z)) this.x += dx; if (this.free(this.x, this.z + dz)) this.z += dz }
  update(dt: number, mx: number, my: number, limit?: (x: number, z: number) => boolean) {
    const s = this.sim; this.t += dt; const c = Math.cos(this.yaw), n = Math.sin(this.yaw); const sp = (this.crouch ? 1.45 : 2.55) * this.gear.speed * this.load * (this.busy > 0 ? 0.25 : 1); this.busy = Math.max(0, this.busy - dt)
    const wx = (mx * c + my * n) * sp, wz = (my * c - mx * n) * sp; const a = Math.min(1, dt * 9); this.vx += (wx - this.vx) * a; this.vz += (wz - this.vz) * a
    const nx = this.x + this.vx * dt, nz = this.z + this.vz * dt; const ok = (x: number, z: number) => this.free(x, z) && (!limit || limit(x, z))
    const x0 = this.x, z0 = this.z; if (ok(nx, nz)) { this.x = nx; this.z = nz } else if (ok(nx, this.z)) { this.x = nx; this.vz *= 0.5 } else if (ok(this.x, nz)) { this.z = nz; this.vx *= 0.5 } else { this.vx *= 0.3; this.vz *= 0.3 }
    // 卡在門框或家具角：往旁邊能過的方向滑，過門不用對得很準
    const wl = Math.hypot(wx, wz); if (wl > 0.4 && ((this.x - x0) * wx + (this.z - z0) * wz) / wl < wl * dt * 0.35) { const ux = wx / wl, uz = wz / wl; for (const o of [0.1, -0.1, 0.2, -0.2, 0.3, -0.3, 0.4, -0.4]) if (ok(this.x - uz * o + ux * 0.12, this.z + ux * o + uz * 0.12)) { const q = Math.sign(o) * dt * 1.4; if (ok(this.x - uz * q, this.z + ux * q)) { this.x -= uz * q; this.z += ux * q } break } }
    if (!this.free(this.x, this.z)) this.unstick()
    const v = Math.hypot(this.vx, this.vz); this.stride += v * dt; const L = this.crouch ? 0.55 : 0.78; if (this.stride > L) { this.stride -= L; this.step ^= 1; this.onStep(this.load < 1 ? 1 : 0.6) }
    this.bob = Math.sin((this.stride / L) * Math.PI) * Math.min(1, v / 1.6); const H = this.crouch ? 0.74 : 1.62; this.eye += (H - this.eye) * Math.min(1, dt * 7)
    this.smoke += (s.smokeAt(this.x, this.eye, this.z) - this.smoke) * Math.min(1, dt * 3); this.temp += (s.tempAt(this.x, this.eye, this.z) - this.temp) * Math.min(1, dt * 1.6)
    const r = s.L.roomAt(this.x, this.z); this.steam = r >= 0 ? s.z[r].steam : 0
    const out = this.safe || (r >= 0 && s.L.rooms[r].out)
    // 耐熱：超過約 95 度開始累積，低姿勢明顯較好；離開熱區慢慢散熱
    const dose = Math.max(0, this.temp - 95) / 330 + (this.steam > 0.35 && this.temp > 110 ? 0.12 : 0); this.heat = Math.max(0, Math.min(1.02, this.heat + dt * (dose > 0 ? Math.min(0.2, dose * 0.095) / this.gear.heat / this.shield : -(out ? 0.09 : 0.035))))
    const eff = 1 + v * 0.16 + (this.load < 1 ? 0.35 : 0) + this.heat * 0.5; this.rate += ((0.22 + eff * 0.09 + this.heat * 0.18) - this.rate) * dt * 0.6; this.breath += dt * this.rate
    if (!out) this.air = Math.max(0, this.air - (dt * eff * 0.86) / this.gear.air); else this.air = Math.min(1, this.air + dt * 0.10 * (this.gear.refill ?? 1))
    this.shake = Math.max(0, this.shake - dt * (0.6 + this.shake)); this.kick *= Math.exp(-dt * 9); this.hurt = Math.max(0, this.hurt - dt)
  }
  private unstick() { for (let r = 0.1; r < 1.6; r += 0.1) for (let a = 0; a < 12; a++) { const x = this.x + Math.cos(a * 0.5236) * r, z = this.z + Math.sin(a * 0.5236) * r; if (this.free(x, z)) { this.x = x; this.z = z; return } } }
  apply(cam: THREE.PerspectiveCamera) {
    const t = this.t, sh = this.shake * this.shake, br = Math.sin(this.breath * 6.283); const jx = (Math.sin(t * 47) + Math.sin(t * 31.3)) * 0.018 * sh, jy = (Math.sin(t * 53 + 1) + Math.sin(t * 37.7)) * 0.016 * sh
    cam.position.set(this.x + jx, this.eye + Math.abs(this.bob) * 0.035 - 0.012 + br * 0.006 + jy - this.fall, this.z)
    cam.rotation.set(this.pitch + br * 0.003 + this.kick * 0.02 + jy * 0.9, this.yaw + jx * 0.6, this.roll + this.bob * 0.006 * (this.step ? 1 : -1) + sh * Math.sin(t * 41) * 0.02, 'YXZ')
  }
  /** 視線方向（單位向量） */
  dir(o = new THREE.Vector3()) { const p = Math.cos(this.pitch); return o.set(-Math.sin(this.yaw) * p, Math.sin(this.pitch), -Math.cos(this.yaw) * p) }
  cell() { return this.sim.L.idx(this.x, this.z) }
  static C = C
}
