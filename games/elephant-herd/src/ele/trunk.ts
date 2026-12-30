import type { Pose } from './pose'
import { clamp, damp, lerp } from '../core/g'
/** 鼻子：12 節彈簧。每節兩個角度（c 往前上捲、w 往左擺），目標姿勢由動作給，靈巧度決定彈簧多硬、會不會甩過頭。 */
export const NT = 12
export type TrunkAct = 'idle' | 'reach' | 'curl' | 'up' | 'hose' | 'mouth' | 'ground' | 'back' | 'flail'
/** 各節的目標捲度（弧度，正＝往前往上） */
const SHAPE: Record<Exclude<TrunkAct, 'reach' | 'flail'>, number[]> = {
  idle: [-0.10, -0.12, -0.11, -0.08, -0.04, 0, 0.03, 0.06, 0.10, 0.15, 0.2, 0.22],
  curl: [0.22, 0.2, 0.16, 0.14, 0.16, 0.2, 0.28, 0.36, 0.46, 0.55, 0.62, 0.6],
  up: [0.5, 0.46, 0.38, 0.3, 0.2, 0.1, 0.02, -0.06, -0.1, -0.12, -0.1, 0],
  hose: [0.36, 0.34, 0.26, 0.2, 0.12, 0.06, 0.02, 0, -0.02, -0.04, -0.04, 0],
  mouth: [0.05, 0.02, -0.05, -0.12, -0.2, -0.34, -0.46, -0.54, -0.55, -0.45, -0.3, -0.2],
  ground: [-0.04, -0.02, 0, 0, 0, 0, 0.02, 0.05, 0.12, 0.3, 0.42, 0.3],
  back: [0.55, 0.55, 0.5, 0.42, 0.34, 0.3, 0.3, 0.3, 0.28, 0.2, 0.1, 0.1],
}
export class Trunk {
  /** 目前角度與速度 */ c = new Float32Array(NT); w = new Float32Array(NT); private vc = new Float32Array(NT); private vw = new Float32Array(NT); private tc = new Float32Array(NT); private tw = new Float32Array(NT)
  act: TrunkAct = 'idle'; /** 靈巧度 0..1 */ skill = 1; /** 伸手要碰的點（模型空間） */ target = [0, 0, 3]; /** 0..1 動作做到多滿 */ amt = 1; /** 捲著東西：末端多捲一點 */ hold = 0
  private t = Math.random() * 50; private first: number; private P: number[] = [0, 0, 0]; private hd: number; private seg: number[] = []; private px: Float32Array = new Float32Array((NT + 1) * 3); /** 地面高度（模型空間） */ floor = 0; private lift = 0; private sway = 0; private swing = 0; err = 9
  constructor(private pose: Pose) { this.first = pose.s.idx.tr1; this.hd = pose.s.idx.head; const r = pose.s.rest, f = this.first; for (let i = 0; i < NT; i++) { const a = (f + i) * 3, b = i < NT - 1 ? (f + i + 1) * 3 : -1, e = b < 0 ? pose.s.meta.tip : [r[b], r[b + 1], r[b + 2]]; this.seg.push(e[0] - r[a], e[1] - r[a + 1], e[2] - r[a + 2]) } }
  /** ax：身體往前的加速度、turn：轉身速度，會把鼻子甩起來（模型單位） */
  update(dt: number, ax: number, turn: number, step: number) {
    const s = this.skill; this.t += dt; const t = this.t, A = this.act, tc = this.tc, tw = this.tw
    const idle = SHAPE.idle, sh = A === 'reach' || A === 'flail' ? idle : SHAPE[A]
    this.sway = damp(this.sway, clamp(turn, -2, 2), 4, dt); this.swing = damp(this.swing, clamp(ax, -4, 4), 6, dt)
    for (let i = 0; i < NT; i++) {
      const u = i / (NT - 1), live = A === 'idle' ? 1 : 0.35
      let c = lerp(idle[i], sh[i], this.amt) + live * (Math.sin(t * 0.8 - u * 2.4) * 0.028 + Math.sin(t * 0.37 + 1 + u * 1.2) * 0.03) * (0.4 + u) + step * 0.02 * Math.sin(u * 3)
      let w = live * (Math.sin(t * 0.53 - u * 1.9) * 0.03 + Math.sin(t * 0.21 + 2) * 0.02) * (0.3 + u)
      if(A==='idle'&&i>6){
        const sniff=u*u*Math.max(0,Math.sin(t*1.27-.5))**2
        w+=.076*sniff*Math.sin(t*3.1+u*2);c+=.053*sniff*Math.cos(t*3.9-u*3)
      }
      if (A === 'idle') { const curious = Math.max(0, Math.sin(t * 0.23 + 4)) ** 3; c += curious * (i < 4 ? 0.16 : i > 7 ? 0.12 : 0.02); w += curious * Math.sin(t * 0.9) * 0.05 }
      if (A === 'flail') { c = 0.10 + Math.sin(t * 7.5 - u * 3.2) * 0.34 * (0.3 + u); w = Math.sin(t * 5.3 - u * 2.6 + 1) * 0.30 * (0.3 + u) }
      if (this.hold && i > 7) c += this.hold * 0.42
      // 還不會用：目標本身就在亂飄
      const n = (1 - s) * (1 - s); c += n * 0.07 * Math.sin(t * 3.1 + i * 0.7) * (0.3 + u); w += n * 0.08 * Math.sin(t * 2.3 + i * 0.9 + 2) * (0.3 + u)
      tc[i] = c; tw[i] = w
    }
    if (A === 'reach') this.reach()
    // 貼到地就把末端往前捲，不要插進土裡
    this.lift = damp(this.lift, this.low() < 0 ? 1 : 0, 9, dt)
    const h = Math.min(dt, 0.05) / 2, fast = A === 'idle' ? 0.55 : 1
    for (let k = 0; k < 2; k++) for (let i = 0; i < NT; i++) {
      const u = i / (NT - 1), K = lerp(46, 150, s) * lerp(1, 0.5, u) * fast, D = 2 * Math.sqrt(K) * lerp(0.17, 0.86, s) * (A === 'idle' ? 1.3 : 1), inert = (0.25 + u * 1.3)
      const c = tc[i] + this.lift * (i > 5 ? 0.17 : 0.04) - this.swing * 0.035 * inert, w = tw[i] - this.sway * 0.075 * inert
      this.vc[i] += (K * (c - this.c[i]) - D * this.vc[i]) * h; this.vw[i] += (K * (w - this.w[i]) - D * this.vw[i]) * h; this.c[i] = clamp(this.c[i] + this.vc[i] * h, -0.75, 0.75); this.w[i] = clamp(this.w[i] + this.vw[i] * h, -0.6, 0.6)
    }
    for (let i = 0; i < NT; i++) this.pose.e(this.first + i, -this.c[i], this.w[i], 0)
  }
  /** 一甩：給末端一個衝量（打到自己、噴嚏、揮沙） */
  kick(c: number, w: number) { for (let i = 0; i < NT; i++) { const u = i / NT; this.vc[i] += c * (0.3 + u); this.vw[i] += w * (0.3 + u) } }
  private low() { const p = this.pose.p, f = this.first; let m = 9; for (let i = 5; i < NT; i++) m = Math.min(m, p[(f + i) * 3 + 1] - this.floor - 0.10); return m }
  /** 平面 CCD：先把整條鼻子轉向目標，再在那個平面裡一節一節彎過去 */
  private reach() {
    const p = this.pose, h = this.hd * 4, g = p.g, f = this.first * 3, tc = this.tc, tw = this.tw
    // 目標換到頭的座標
    const X = -g[h], Y = -g[h + 1], Z = -g[h + 2], W = g[h + 3], vx = this.target[0] - p.p[f], vy = this.target[1] - p.p[f + 1], vz = this.target[2] - p.p[f + 2], cx = Y * vz - Z * vy + W * vx, cy = Z * vx - X * vz + W * vy, cz = X * vy - Y * vx + W * vz
    const lx = vx + 2 * (Y * cz - Z * cy), ly = vy + 2 * (Z * cx - X * cz), lz = vz + 2 * (X * cy - Y * cx)
    const rho = Math.hypot(lx, Math.max(0.25, lz)), side = clamp(Math.atan2(lx, Math.max(0.25, lz + 0.35)), -1.1, 1.1), S = this.seg, q = this.px
    for (let i = 0; i < NT; i++) tw[i] += side * (i < 6 ? 0.155 : 0.012)
    const tz = lz < 0.2 ? lz : rho * Math.cos(clamp(Math.abs(side), 0, 0.3) * 0.3), ty = ly
    for (let it = 0; it < 7; it++) {
      let a = 0, y = 0, z = 0; for (let i = 0; i < NT; i++) { q[i * 3] = y; q[i * 3 + 1] = z; a += tc[i]; const c = Math.cos(a), s = Math.sin(a), sy = S[i * 3 + 1], sz = S[i * 3 + 2]; y += c * sy + s * sz; z += c * sz - s * sy }
      let ey = y, ez = z; this.err = Math.hypot(ey - ty, ez - tz); if (this.err < 0.02) break
      for (let i = NT - 2; i >= 0; i--) {
        const by = q[i * 3], bz = q[i * 3 + 1], a1 = Math.atan2(ez - bz, -(ey - by)), a2 = Math.atan2(tz - bz, -(ty - by)); let d = a2 - a1; if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2
        d = clamp(d, -0.16, 0.16); const n = clamp(tc[i] + d, -0.42, 0.6); d = n - tc[i]; tc[i] = n; const c = Math.cos(d), s = Math.sin(d), y0 = ey - by, z0 = ez - bz; ey = by + c * y0 + s * z0; ez = bz + c * z0 - s * y0
      }
    }
    for (let i = 0; i < NT; i++) { tc[i] = lerp(SHAPE.idle[i], tc[i], this.amt); tw[i] *= this.amt }
  }
}
