import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { clamp, damp, smooth, V, wrapPi } from '../core/math'

export interface Stick { up: number; yaw: number; fwd: number; right: number }
/** 0 高輔助（速度指令＋自動懸停） 1 中（姿態指令＋定高） 2 低（姿態指令、總距自己抓） */
export type Assist = 0 | 1 | 2
const G = 9.81
/** 升限：再往上推只會停在這裡，不會一路飛出地圖 */
export const CEIL = 230

/**
 * 飛行模型：升力沿機身上方向，靠傾斜機身才會移動；旋翼與引擎有延遲，機身有轉動慣量。
 * 輔助系統只是代替駕駛打桿，仍然受同一套升力、延遲與陣風限制，所以懸停會漂。
 */
export class Flight {
  pos = V(); vel = V(); q = Quaternion.Identity(); om = V()
  up = V(0, 1, 0); fwd = V(0, 0, 1); right = V(1, 0, 0)
  heading = 0; thrust = G; collective = 0; power = 0.5
  stability = 0 // 升級 0..3
  extLoad = V() // 吊索拉力造成的加速度
  hold: Vector3 | null = null
  tilt = 0
  /** 輔助「輕鬆」：自動守住的最低高度（海面、船、障礙物上方），以及吊人時把桿量變細 */ floor = -99; fine = false; /** 只往前推時，機頭慢慢轉向目標 */ guide = 0; /** 放手懸停時，慢慢飄到要吊的人正上方（水平差） */ pull = V()
  /** 沒推左搖桿時自己下降的速度（輕鬆難度：到吊人高度、機坪上方放手降落） */ sink = 0; /** 升限：吊人點附近比較低，免得飛到索搆不到 */ ceil = CEIL
  /** 自動停靠中：桿量當成細緻的速度指令 */ dock = false; /** 貼壁時輔助系統直接給的側向加速度（機身傾斜來不及反應的部分），用完歸零 */ aid = V(); aiding = false
  parked = false // 輪子在機坪上、沒拉總距：旋翼卸載，重量壓在輪子上
  private dq = new Quaternion(); private home = V(); private trim = V(); private a = V(); private t1 = V(); private t2 = V(); private yawRate = 0; private altHold: number | null = null

  reset(p: Vector3, heading: number) { this.pos.copyFrom(p); this.vel.setAll(0); this.om.setAll(0); Quaternion.RotationYawPitchRollToRef(heading, 0, 0, this.q); this.heading = heading; this.thrust = G; this.hold = null; this.trim.setAll(0); this.altHold = null; this.floor = -99; this.fine = this.dock = false; this.guide = 0; this.sink = 0; this.ceil = CEIL; this.pull.setAll(0); this.aid.setAll(0); this.aiding = false; this.axes() }
  axes() { this.up.set(0, 1, 0).rotateByQuaternionToRef(this.q, this.up); this.fwd.set(0, 0, 1).rotateByQuaternionToRef(this.q, this.fwd); this.right.set(1, 0, 0).rotateByQuaternionToRef(this.q, this.right); this.heading = Math.atan2(this.fwd.x, this.fwd.z); this.tilt = Math.acos(clamp(this.up.y, -1, 1)) }

  step(dt: number, s: Stick, level: Assist, wind: Vector3, gust: Vector3, agl: number, engine: number, body: PhysicsBody | null) {
    const assist: Assist = this.dock ? 0 : level /* 自動停靠、貼壁：桿量是速度指令，每種難度都一樣 */; if (body) { body.getLinearVelocityToRef(this.vel); body.getAngularVelocityToRef(this.om) }
    this.axes()
    const h = this.heading, F = this.t1.set(Math.sin(h), 0, Math.cos(h)), Rx = F.z, Rz = -F.x, v = this.vel, a = this.a.setAll(0)
    const gk = 1 - 0.17 * this.stability
    // 空氣阻力（相對風）
    const wx = wind.x + gust.x * gk - v.x, wy = gust.y * gk - v.y * 1.6, wz = wind.z + gust.z * gk - v.z, sp = Math.hypot(wx, wz), cd = 0.030 + 0.0030 * sp
    const dx = wx * cd, dy = wy * 0.10, dz = wz * cd
    // 想要的水平加速度
    const vf = v.x * F.x + v.z * F.z, vr = v.x * Rx + v.z * Rz; let af = 0, ar = 0, av = 0, yawIn = s.yaw; const max = 5.4 + this.stability * 0.3
    const centered = Math.abs(s.fwd) < 0.05 && Math.abs(s.right) < 0.05
    if (assist === 0) {
      const bank = Math.abs(s.yaw) < 0.05 ? smooth(6, 15, vf) : 0; yawIn += s.right * 0.85 * bank + this.guide // 只用右拇指也能轉彎
      const fine = this.fine || this.dock, cmdF = fine ? s.fwd * 7 : s.fwd > 0 ? s.fwd * (12 + 42 * s.fwd * s.fwd) : s.fwd * 14, cmdR = s.right * (fine ? 7 : 14 * (1 - 0.55 * bank))
      if (this.aiding) this.hold = null; else if (centered && Math.hypot(v.x, v.z) < 1.8) { if (!this.hold) this.hold = this.home.copyFrom(this.pos) } else if (!centered) this.hold = null
      let ex = 0, ez = 0; if (this.hold) { this.hold.x += clamp(this.pull.x * 0.5, -1.1, 1.1) * dt; this.hold.z += clamp(this.pull.z * 0.5, -1.1, 1.1) * dt; ex = clamp(this.hold.x - this.pos.x, -4, 4); ez = clamp(this.hold.z - this.pos.z, -4, 4); if (Math.hypot(this.hold.x - this.pos.x, this.hold.z - this.pos.z) > 7) this.hold = null }
      const kp = 0.34 + 0.07 * this.stability, kd = centered ? 0.92 + 0.12 * this.stability : 0.75
      af = (cmdF - vf) * kd + (ex * F.x + ez * F.z) * kp; ar = (cmdR - vr) * kd + (ex * Rx + ez * Rz) * kp
      // 只會補償平均風，陣風來不及補 → 懸停會被推著漂
      const mx = (wind.x - v.x) * cd, mz = (wind.z - v.z) * cd; this.trim.x = damp(this.trim.x, mx, 0.9, dt); this.trim.z = damp(this.trim.z, mz, 0.9, dt); af -= this.trim.x * F.x + this.trim.z * F.z; ar -= this.trim.x * Rx + this.trim.z * Rz
    } else {
      this.hold = null; const m = assist === 1 ? 6.0 : 7.0; af = s.fwd * m; ar = s.right * m * 0.8
      if (assist === 1) { af -= vf * 0.10 + (centered ? clamp(vf, -4, 4) * 0.28 : 0); ar -= vr * 0.16 + (centered ? clamp(vr, -4, 4) * 0.28 : 0) }
    }
    const l = Math.hypot(af, ar), lim = assist === 0 ? max : 6.8; if (l > lim) { af *= lim / l; ar *= lim / l }
    // 垂直
    if (assist < 2) {
      let cmd = s.up > 0 ? s.up * 7.5 : s.up * 6; const auto = assist === 0 && this.sink > 0 && Math.abs(s.up) <= 0.06; if (auto) cmd = -this.sink; cmd = Math.min(cmd, Math.max(-4, (this.ceil - this.pos.y) * 0.4)); const fh = this.pos.y - this.floor, lim = -fh * (fh > 0 ? 0.7 : 1.1), held = assist === 0 && fh < 60 && cmd < lim; if (held) cmd = Math.min(lim, 5) // 越接近最低高度降得越慢，低於它就自己爬回來
      if (Math.abs(s.up) > 0.06 || held || auto) this.altHold = null; else if (this.altHold === null && Math.abs(v.y) < 0.7) this.altHold = this.pos.y
      av = (cmd - v.y) * 1.15 + (this.altHold !== null ? clamp(this.altHold - this.pos.y, -3, 3) * 0.55 : 0); av = clamp(av, -4.2, 4.6)
    } else { this.collective = clamp(this.collective + s.up * dt * 3.2, -5, 6); if (Math.abs(s.up) < 0.05) this.collective = damp(this.collective, clamp(-v.y * 0.35, -1.2, 1.2), 0.22, dt); av = this.collective }
    // 地面效應：貼近海面升力變大、氣流變亂
    const ge = 1 + 0.13 * Math.exp(-Math.max(0, agl) / 5)
    const want = clamp((G + av) / Math.max(0.6, this.up.y) / (1 + (ge - 1) * 0.85), 2, 15.2) * engine * (this.parked ? 0.55 : 1); this.thrust = damp(this.thrust, want, 3.0, dt); this.power = damp(this.power, clamp(0.38 + (this.thrust - G) * 0.07 + Math.abs(sp) * 0.004), 2, dt)
    // 機身只傾一部分、水平推力補回來：加速一樣快，但機頭不會栽到看不見前面
    const lean = [0.4, 0.62, 1][assist], hz = this.thrust * ge / lean; a.set(this.up.x * hz + dx, this.up.y * this.thrust * ge - G + dy, this.up.z * hz + dz).addInPlace(this.extLoad); if (this.aiding) { a.addInPlace(this.aid); this.aiding = false }
    if (this.parked) { af = ar = 0; this.hold = null; this.altHold = null }
    // 姿態：以力矩把升力方向轉到想要的方向，帶慣性
    const ux = (F.x * af + Rx * ar) * lean, uz = (F.z * af + Rz * ar) * lean, uy = G, ul = Math.hypot(ux, uy, uz), tx = ux / ul, ty = uy / ul, tz = uz / ul, u = this.up
    const ex = u.y * tz - u.z * ty, ez = u.x * ty - u.y * tx; const kp = 5.2 + this.stability * 0.7, kd = 3.6 + this.stability * 0.35
    let ax = ex * kp - this.om.x * kd, az = ez * kp - this.om.z * kd; const al = Math.hypot(ax, az), am = 2.6; if (al > am) { ax *= am / al; az *= am / al }
    const shake = 0.05 * smooth(3, 22, Math.hypot(gust.x, gust.z)) * gk; ax += Math.sin(this.pos.x * 3 + v.x * 7) * shake; az += Math.sin(this.pos.z * 3 + v.z * 5) * shake
    const spd = Math.hypot(v.x, v.z); this.yawRate = damp(this.yawRate, yawIn * (1.15 - 0.45 * smooth(12, 45, spd)), 2.6, dt)
    let turn = 0; if (spd > 9 && assist < 2) { turn = clamp(vr * 0.045, -0.5, 0.5) * smooth(9, 24, spd) } // 協調轉彎
    const ay = (this.yawRate + turn + (gust.x * Rx + gust.z * Rz) * -0.006 * gk - this.om.y) * 3.4
    this.om.x += ax * dt; this.om.y += ay * dt; this.om.z += az * dt
    v.x += a.x * dt; v.y += a.y * dt; v.z += a.z * dt
    if (body) { body.setLinearVelocity(v); body.setAngularVelocity(this.om) } else { this.pos.addInPlace(this.t2.copyFrom(v).scaleInPlace(dt)); this.integrate(dt) }
  }
  private integrate(dt: number) { const o = this.om; this.dq.set(o.x * dt / 2, o.y * dt / 2, o.z * dt / 2, 0).multiplyToRef(this.q, this.dq); this.q.addInPlace(this.dq); this.q.normalize() }
  bearingTo(p: Vector3) { return wrapPi(Math.atan2(p.x - this.pos.x, p.z - this.pos.z) - this.heading) }
}
