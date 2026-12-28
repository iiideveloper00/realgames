// 六足程序化步態：三角步態，支撐期腳掌鎖定在世界座標（不滑步），擺動期投影到真實表面
import * as THREE from 'three'
import { V, clamp, smooth, lerp } from '../core/math'
import { settle, groundH, SOLID } from '../world/sdf'
import { HIPS } from './antgeo'

export const BODY_H = 1.62
const HOME: [number, number][] = [[1.85, 2.35], [2.75, 0.05], [2.25, -2.5]]
const LEN: [number, number, number][] = [[1.75, 1.6, 1.25], [1.85, 1.75, 1.35], [2.25, 2.15, 1.6]]
export interface Leg { foot: THREE.Vector3; from: THREE.Vector3; to: THREE.Vector3; n: THREE.Vector3; swing: number }
const _p = V(), _m = V(), _n = V(), _v = V(), _h = V(), _k = V(), _a = V(), _pole = V(), _d = V()
export class AntBody {
  c = V(); n = V(0, 1, 0); f = V(0, 0, 1); q = new THREE.Quaternion(); vel = V(); s = 1; turn = 0
  legs: Leg[] = Array.from({ length: 6 }, () => ({ foot: V(), from: V(), to: V(), n: V(0, 1, 0), swing: -1 }))
  phase = Math.random(); t = Math.random() * 99
  /** 主角才有的亮邊：0～1 */ hero = 0; tint = new THREE.Color(1, 1, 1); headS = 1; gasterS = 1
  jaw = 0.2; headP = 0; headY = 0; gasterP = 0; curl = 0; lift = 0; reach = 0; feel = 0.4; fly = false; /** 浮在水面上划 */ paddle = false; sdfMode = SOLID; lite = false; visible = true; flat = false
  private m = new THREE.Matrix4(); private pc = V(); private x = V(); private z = V()
  basis() { this.x.crossVectors(this.n, this.f).normalize(); this.z.crossVectors(this.x, this.n); this.m.makeBasis(this.x, this.n, this.z); this.q.setFromRotationMatrix(this.m) }
  home(i: number, out: THREE.Vector3) { const k = i % 3, sd = i < 3 ? 1 : -1; return out.set(HOME[k][0] * sd * this.s, -BODY_H * this.s, HOME[k][1] * this.s).applyQuaternion(this.q).add(this.c) }
  private plant(p: THREE.Vector3, n: THREE.Vector3) { if (this.flat) { const d = _k.copy(p).sub(this.c).dot(this.n) + BODY_H * this.s; p.addScaledVector(this.n, -d); n.copy(this.n) } else if (this.lite) { p.y = groundH(p.x, p.z); n.set(0, 1, 0) } else { const s = this.s; p.addScaledVector(this.n, 0.5 * s); settle(p, 0.03, this.sdfMode, n, 3, 2 * s) } }
  snap() { this.basis(); for (let i = 0; i < 6; i++) { const l = this.legs[i]; this.home(i, l.foot); this.plant(l.foot, l.n); l.swing = -1 } }
  gait(dt: number) {
    this.t += dt; const s = this.s, v = this.vel.length(), eff = v + Math.abs(this.turn) * 2.2 * s, stride = (4.3 + v * 0.045) * s
    const mv = _m.copy(this.c).sub(this.pc); this.pc.copy(this.c)
    if (this.fly || this.paddle) { const w = this.fly ? 24 : 9, near = mv.lengthSq() < (14 * s) ** 2; for (let i = 0; i < 6; i++) { const l = this.legs[i]; if (near) l.foot.add(mv) /* 腳跟著身體一起飛，不然會被拉得很長 */; this.home(i, _p); _p.addScaledVector(this.n, (0.9 + 0.7 * Math.sin(this.t * w + i * 2)) * s); l.foot.lerp(_p, 0.35); l.swing = -1 } return }
    // 支撐腿尚未使用擺動終點，先把算過的落腳位置放在那裡。
    let need = 0; for (let i = 0; i < 6; i++) { const l = this.legs[i]; if (l.swing < 0) need = Math.max(need, l.foot.distanceToSquared(this.home(i, l.to))) }
    if (need > (6 * s) ** 2) return this.snap()
    const rate = eff > 0.6 * s ? eff / stride : need > (1.1 * s) ** 2 ? 2.2 : 0
    this.phase = (this.phase + rate * dt) % 1; const SW = 0.42
    for (let i = 0; i < 6; i++) {
      const l = this.legs[i], tri = i === 0 || i === 2 || i === 4 ? 0 : 0.5, ph = (this.phase + tri) % 1
      if (l.swing < 0 && ph < SW && rate > 0) {
        l.swing = 0; l.from.copy(l.foot); l.to.addScaledVector(this.vel, Math.min(0.5, (0.29 + SW) / rate)); this.plant(l.to, l.n)
      }
      if (l.swing >= 0) {
        l.swing = Math.max(l.swing + (Math.max(rate, 2) * dt) / SW, rate > 0 && ph < SW ? ph / SW : 0)
        const u = Math.min(1, l.swing), e = u * u * (3 - 2 * u); l.foot.lerpVectors(l.from, l.to, e).addScaledVector(this.n, Math.sin(u * 3.1416) * 0.75 * s); if (u >= 1) { l.foot.copy(l.to); l.swing = -1 }
      }
    }
  }
  /** 解一條腿，寫出 髖→膝→踝→足 四點 */
  leg(i: number, out: THREE.Vector3[]) {
    const k = i % 3, sd = i < 3 ? 1 : -1, s = this.s, L = LEN[k], hip = out[0].set(HIPS[k][0] * sd, -0.4, HIPS[k][1]).multiplyScalar(s).applyQuaternion(this.q).add(this.c); hip.addScaledVector(this.n, this.lift * s).addScaledVector(this.f, this.reach * s)
    const foot = out[3].copy(this.legs[i].foot)
    if (this.curl > 0) { _p.set(0.9 * sd, -0.55 - 0.2 * k, (k - 1) * -0.5).multiplyScalar(s).applyQuaternion(this.q).add(this.c); foot.lerp(_p, this.curl) }
    _d.copy(hip).sub(foot); _d.addScaledVector(this.n, -_d.dot(this.n)); const flat = _d.length() || 1; _d.divideScalar(flat)
    const ta = L[2] * s, ank = out[2].copy(foot).addScaledVector(_d, ta * 0.8).addScaledVector(this.n, ta * 0.6)
    const l1 = L[0] * s, l2 = L[1] * s; _v.copy(ank).sub(hip); let D = _v.length(); const mx = (l1 + l2) * 0.985
    if (D > mx) { ank.copy(hip).addScaledVector(_v, mx / D); D = mx; _v.copy(ank).sub(hip) } _v.divideScalar(D || 1)
    const a = clamp((l1 * l1 - l2 * l2 + D * D) / (2 * D), -l1, l1), h = Math.sqrt(Math.max(0, l1 * l1 - a * a))
    _pole.copy(this.n).addScaledVector(_d, -0.35); _pole.addScaledVector(_v, -_pole.dot(_v)).normalize()
    out[1].copy(hip).addScaledVector(_v, a).addScaledVector(_pole, h)
  }
}
export { lerp, smooth, _h, _k, _a, _n }
