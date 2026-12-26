import * as THREE from 'three'
import type { DinoMesh } from './model'
import { clamp, damp, lerp, smooth, wrap, TAU } from '../core/g'
/**
 * 程序化步態。雕塑空間（公尺、以成體尺寸）內解 IK，再由外層縮放成實際體型。
 * 站立腳鎖在世界座標，不滑步；步幅與步頻依 Alexander 的動態相似公式由髖高與速度決定，
 * 所以同一套程式：小的自然碎步快跑、大的自然沉重緩慢。
 */
type LegCfg = { hip: string; knee: string; ank: string; toe: string; root: string; off: number; dir: 1 | -1 }
export type RigCfg = { legs: LegCfg[]; spine: string[]; neck: string[]; head: string; jaw?: string; tail: string[]; quad?: boolean; duty?: number; sway?: number; bob?: number; stride?: number }
export const BIPED: RigCfg = {
  legs: [{ hip: 'femur.L', knee: 'tibia.L', ank: 'meta.L', toe: 'toe.L', root: 'pelvis', off: 0, dir: 1 }, { hip: 'femur.R', knee: 'tibia.R', ank: 'meta.R', toe: 'toe.R', root: 'pelvis', off: 0.5, dir: 1 }],
  spine: ['spine1', 'chest'], neck: ['neck1', 'neck2', 'neck3'], head: 'head', jaw: 'jaw', tail: ['tail1', 'tail2', 'tail3', 'tail4', 'tail5', 'tail6'],
}
export const QUAD: RigCfg = {
  legs: [
    { hip: 'femur.L', knee: 'tibia.L', ank: 'meta.L', toe: 'toe.L', root: 'pelvis', off: 0, dir: 1 }, { hip: 'femur.R', knee: 'tibia.R', ank: 'meta.R', toe: 'toe.R', root: 'pelvis', off: 0.5, dir: 1 },
    { hip: 'hum.L', knee: 'fore.L', ank: 'wrist.L', toe: 'hand.L', root: 'chest', off: 0.27, dir: -1 }, { hip: 'hum.R', knee: 'fore.R', ank: 'wrist.R', toe: 'hand.R', root: 'chest', off: 0.77, dir: -1 }],
  spine: ['spine1', 'chest'], neck: ['neck1', 'neck2'], head: 'head', jaw: 'jaw', tail: ['tail1', 'tail2', 'tail3', 'tail4', 'tail5'], quad: true, duty: 0.68,
}
type Leg = LegCfg & {
  H: THREE.Vector3; L1: number; L2: number; L3: number; rest: THREE.Vector3; restA: number
  bf: THREE.Quaternion; bt: THREE.Quaternion; bm: THREE.Quaternion
  plant: THREE.Vector3; from: THREE.Vector3; cur: THREE.Vector3; swing: number; down: boolean; meta: number; toeP: number; swT: number
}
export type Pose = {
  /** 往前咬的出擊量 0..1 */ strike: number; jaw: number; roar: number; crouch: number
  /** 低頭（三角龍衝撞）*/ lower: number; /** 尾巴橫掃 -1..1 */ tailSwing: number; tailLift: number
  /** 身體俯仰、側倒 */ pitch: number; fall: number; /** 騰空高度（世界公尺）*/ air: number; shake: number; eat: number; /** 翻滾（弧度，繞身體長軸）*/ spin: number; /** 甩頭：頸往左右擺 -1..1 */ sweep: number
}
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), v4 = new THREE.Vector3(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), e1 = new THREE.Euler(), M = new THREE.Matrix4()
const X = new THREE.Vector3(1, 0, 0), UP = new THREE.Vector3(0, 1, 0)
/** 骨向量 d 配側向 side 的正交基底 */
function basis(d: THREE.Vector3, side: THREE.Vector3, out: THREE.Quaternion) {
  v3.copy(d).normalize(); v4.copy(side).addScaledVector(v3, -side.dot(v3)).normalize(); const z = new THREE.Vector3().crossVectors(v4, v3)
  M.makeBasis(v4, v3, z); return out.setFromRotationMatrix(M)
}
class Spring { x = 0; v = 0; constructor(public k: number, public c: number) {} step(t: number, dt: number) { const n = Math.min(4, Math.ceil(dt / 0.012)); const h = dt / n; for (let i = 0; i < n; i++) { this.v += (-(this.x - t) * this.k - this.v * this.c) * h; this.x += this.v * h } return this.x } }

export class Rig {
  d: DinoMesh; c: RigCfg; legs: Leg[]; S: number
  x = 0; z = 0; y = 0; yaw = 0; speed = 0; private lastYaw = 0; turn = 0; vx = 0; vz = 0; private px = 0; private pz = 0
  phase = Math.random(); amp = 0
  pose: Pose = { strike: 0, jaw: 0, roar: 0, crouch: 0, lower: 0, tailSwing: 0, tailLift: 0, pitch: 0, fall: 0, air: 0, shake: 0, eat: 0, spin: 0, sweep: 0 }
  lookYaw = 0; lookPitch = 0; private ly = 0; private lp = 0
  dip = new Spring(120, 13); private tail: Spring[]; roll = new Spring(60, 9); private gy = 0; private slopeP = 0; private slopeR = 0; private t = Math.random() * 99
  private blink = 2 + Math.random() * 3; private eyeT = 0; private eyeY = 0; fresh = true
  onStep?: (x: number, y: number, z: number, side: number, force: number) => void
  hipH: number; private jawR: number
  constructor(d: DinoMesh, cfg: RigCfg, S: number, private ground: (x: number, z: number) => number) {
    this.d = d; this.c = cfg; this.S = S; this.hipH = d.asset.meta.hip; this.jawR = THREE.MathUtils.degToRad(d.asset.meta.jawOpen ?? 0)
    this.tail = cfg.tail.map((_, i) => new Spring(46 - i * 5, 7.5 - i * 0.5))
    this.legs = cfg.legs.map((l) => {
      const r = d.rest, H = r[l.hip], K = r[l.knee], A = r[l.ank], T = r[l.toe]
      const f = K.clone().sub(H), t = A.clone().sub(K), m = T.clone().sub(A)
      return { ...l, H, L1: f.length(), L2: t.length(), L3: m.length(), rest: T.clone(), restA: Math.atan2(-m.z, -m.y), bf: basis(f, X, new THREE.Quaternion()).invert(), bt: basis(t, X, new THREE.Quaternion()).invert(), bm: basis(m, X, new THREE.Quaternion()).invert(),
        plant: new THREE.Vector3(), from: new THREE.Vector3(), cur: new THREE.Vector3(), swing: 0, down: true, meta: Math.atan2(-m.z, -m.y), toeP: 0, swT: 0 }
    })
  }
  place(x: number, z: number, yaw: number) { this.x = this.px = x; this.z = this.pz = z; this.yaw = this.lastYaw = yaw; this.fresh = true }
  setScale(S: number) { this.S = S; this.fresh = true }
  private toWorld(p: THREE.Vector3, o: THREE.Vector3) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return o.set(this.x + (p.x * c + p.z * s) * this.S, 0, this.z + (-p.x * s + p.z * c) * this.S) }
  private mul(b: string, x: number, y: number, z: number, order: THREE.EulerOrder = 'YXZ') { const o = this.d.bones[b]; if (o) { e1.set(x, y, z, order); o.quaternion.setFromEuler(e1) } }
  /** 頭部（嘴尖）世界座標 */
  mouth(o: THREE.Vector3) { const m = this.d.asset.meta.mouth ?? [0, 3, 4]; o.set(m[0], m[1], m[2]).sub(this.d.rest.head); return this.d.bones.head.localToWorld(o) }
  update(dt: number, lite = false) {
    if (dt <= 0) return
    this.t += dt; const S = this.S, p = this.pose, c = this.c, B = this.d.bones, hipW = this.hipH * S
    const mvx = (this.x - this.px) / dt, mvz = (this.z - this.pz) / dt; this.px = this.x; this.pz = this.z
    this.vx = damp(this.vx, mvx, 14, dt); this.vz = damp(this.vz, mvz, 14, dt)
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), fwd = this.vx * sy + this.vz * cy
    this.speed = Math.hypot(this.vx, this.vz); this.turn = damp(this.turn, wrap(this.yaw - this.lastYaw) / dt, 10, dt); this.lastYaw = this.yaw
    // ---- 步頻：λ/h = 2.3 (v²/gh)^0.3
    const veff = Math.max(this.speed, Math.abs(this.turn) * hipW * 0.42), moving = veff > hipW * 0.06 && p.air <= 0.001
    const fr = veff * veff / (9.81 * hipW), lam = Math.max(hipW * 0.55, 2.3 * Math.pow(Math.max(fr, 1e-4), 0.3) * hipW * (c.stride ?? 1)), freq = moving ? veff / lam : 0
    const run = smooth(0.35, 1.6, fr), duty = lerp(c.duty ?? 0.62, c.quad ? 0.5 : 0.4, run)
    this.amp = damp(this.amp, moving ? 1 : 0, 6, dt); this.phase = (this.phase + freq * dt) % 1
    // ---- 腳
    let gsum = 0, gF = 0, gB = 0, nF = 0, nB = 0, gL = 0, gR = 0
    for (const l of this.legs) {
      const home = this.toWorld(l.rest, v1); home.y = this.ground(home.x, home.z)
      if (this.fresh) { l.plant.copy(home); l.cur.copy(home); l.down = true; l.swing = 0 }
      const ph = (this.phase + l.off) % 1, want = moving && ph >= duty, sT = freq > 0 ? (1 - duty) / freq : 0.3
      const drift = Math.hypot(l.cur.x - home.x, l.cur.z - home.z)
      if (l.down) {
        l.cur.copy(l.plant)
        const other = this.legs.every((k) => k === l || k.down)
        if (want && (l.swT <= 0)) { l.down = false; l.swing = 0; l.from.copy(l.cur) }
        else if (!moving && drift > 0.10 * hipW && other) { l.down = false; l.swing = 0; l.from.copy(l.cur) }
        else if (drift > 1.25 * hipW) { l.plant.copy(home); l.cur.copy(home) }
        l.swT = want ? l.swT : 0
      }
      if (!l.down) {
        const dur = moving ? clamp(sT, 0.08, 1.1) : 0.34 * Math.sqrt(hipW / 1.2) + 0.08
        l.swing += dt / dur
        const s = clamp(l.swing), rem = (1 - s) * dur, lead = moving ? rem + duty / Math.max(freq, 0.01) * 0.5 : 0, cap = hipW * 0.95
        let lx = this.vx * lead, lz = this.vz * lead; const ll = Math.hypot(lx, lz); if (ll > cap + this.speed * rem) { const k = (cap + this.speed * rem) / ll; lx *= k; lz *= k }
        const tx = home.x + lx, tz = home.z + lz, e = s * s * (3 - 2 * s), ty = this.ground(tx, tz)
        l.cur.set(lerp(l.from.x, tx, e), lerp(l.from.y, ty, e), lerp(l.from.z, tz, e))
        l.cur.y += Math.sin(Math.PI * Math.pow(s, 0.85)) * hipW * lerp(0.10, 0.24, run) * (c.quad ? 0.7 : 1) * (moving ? 1 : 0.5)
        if (s >= 1) { l.down = true; l.plant.copy(l.cur); l.plant.y = ty; l.swT = moving && want ? 1 : 0; const f = lerp(0.35, 1, clamp(this.speed / (hipW * 2.2))); this.dip.v -= f * 0.9 * (c.quad ? 0.5 : 1); this.roll.v += (l.H.x > 0 ? 1 : -1) * f * 0.35; if (!this.fresh) this.onStep?.(l.cur.x, ty, l.cur.z, l.H.x > 0 ? 1 : -1, f) }
      }
      const g = l.down ? l.plant.y : home.y; gsum += g; if (l.H.z > 0.8) { gF += g; nF++ } else { gB += g; nB++ }; if (l.H.x > 0) gL += g; else gR += g
    }
    // ---- 身體高度與坡度
    const n = this.legs.length, gt = gsum / n
    if (this.fresh) { this.gy = gt }
    this.gy = damp(this.gy, gt, 9, dt)
    const span = 1.2 * hipW, slF = this.ground(this.x + sy * span, this.z + cy * span) - this.ground(this.x - sy * span, this.z - cy * span)
    this.slopeP = damp(this.slopeP, clamp(-Math.atan2(slF, 2 * span) * (c.quad ? 0.95 : 0.45), -0.4, 0.4), 6, dt); this.slopeR = damp(this.slopeR, c.quad ? clamp((gL - gR) / n * 2 / (hipW * 0.6), -0.2, 0.2) : 0, 5, dt)
    const w = this.phase * TAU, breath = Math.sin(this.t * lerp(2.2, 5.5, clamp(this.speed / (hipW * 3))) / Math.max(0.55, Math.sqrt(hipW)))
    const dip = this.dip.step(0, dt), A = this.amp, H = this.hipH
    const bob = A * H * lerp(0.016, -0.045, run) * Math.cos(2 * w + (c.quad ? 0.6 : -duty * TAU)) * (c.bob ?? 1)
    const y = this.gy + p.air
    this.y = y; this.d.position.set(this.x, y, this.z); this.d.rotation.set(0, this.yaw, 0); this.d.scale.setScalar(S)
    const ro = B.root; const crouch = p.crouch * 0.30 + run * 0.045 * A
    ro.position.set(0, H + bob + dip * H * 0.055 - crouch * H - p.fall * H * 0.62 - Math.abs(Math.sin(p.spin / 2)) * H * 0.36, 0)
    // 側倒：繞身體長軸
    const lean = clamp(-this.turn * this.speed / 9.81 * 0.55, -0.22, 0.22)
    e1.set(this.slopeP + p.pitch, 0, this.slopeR + lean + this.roll.step(0, dt) * 0.05 + p.fall * 1.38 + p.spin, 'YXZ'); ro.quaternion.setFromEuler(e1)
    // 骨盆：往支撐側傾、隨腿扭轉
    const sw = Math.sin(w), cw = Math.cos(w), sway = (c.sway ?? 1) * A
    ro.position.x = -Math.sin(w + 0.35) * 0.045 * H * 0.35 * sway * (1 - run * 0.5)
    const py = -cw * 0.085 * sway, pr = sw * 0.05 * sway * (1 - run * 0.4), sh = p.shake * Math.sin(this.t * 38) * 0.05
    this.mul('pelvis', -p.strike * 0.04 + p.roar * -0.03, py, pr)
    this.ly = damp(this.ly, clamp(this.lookYaw, -1.5, 1.5), 5, dt); this.lp = damp(this.lp, clamp(this.lookPitch, -0.8, 0.8), 5, dt)
    const tl = clamp(this.turn * 0.35, -0.5, 0.5), ly = this.ly + tl
    const st = p.strike, ro_ = p.roar, lo = p.lower, et = p.eat, ns = c.spine.length
    c.spine.forEach((b, i) => this.mul(b, (st * 0.10 - ro_ * 0.10 + lo * 0.10 + et * 0.16) + breath * 0.004 - run * A * 0.015, -py * (i ? 1.0 : 0.55) + ly * 0.10 + p.sweep * 0.09, -pr * 0.9 + sh * 0.3))
    if (!lite && B.chest) { const k = 1 + breath * 0.010; B.chest.scale.set(k, 1, 1) }
    // 頸：抵銷身體起伏，讓頭穩住；走路時頭略為前後點動
    const nn = c.neck.length, nod = Math.cos(2 * w + 0.9) * 0.028 * A * (1 - run * 0.4), slope = this.slopeP + p.pitch
    // 出擊：先後縮成 S 形，再整條頸往前打直
    const nx = [st * 0.34 - ro_ * 0.10 + lo * 0.32 + et * 0.42, st * 0.10 - ro_ * 0.14 + lo * 0.20 + et * 0.30, st * -0.12 - ro_ * 0.02 + lo * 0.10 + et * 0.16]
    c.neck.forEach((b, i) => this.mul(b, nx[i] + (nod + this.lp * 0.55) / nn - slope * 0.18, ly * 0.62 / nn - py * 0.2 + p.sweep * 0.80 / nn, sh - p.sweep * 0.10))
    this.mul(c.head, -st * 0.30 + ro_ * 0.02 + lo * 0.28 + et * 0.12 - nod * 1.2 + this.lp * 0.35 - slope * 0.3 + Math.sin(this.t * 0.7) * 0.012, ly * 0.28 + Math.sin(this.t * 0.43) * 0.03 * (1 - A), sh * 1.6 + tl * 0.12 - p.sweep * 0.34)
    // 顎：雕塑時張開 jawR，閉合＝轉回去；呼吸時微張
    if (c.jaw && B[c.jaw]) this.mul(c.jaw, -this.jawR * (1 - clamp(p.jaw + Math.max(0, breath) * 0.035 * (0.4 + run), 0, 1.75)), 0, 0)
    // 尾：逐節彈簧滯後，走路時反向擺動、轉彎時甩出
    const nt = c.tail.length
    for (let i = 0; i < nt; i++) {
      const k = (i + 1) / nt, target = -this.turn * 0.16 * (0.6 + k) + Math.sin(w - 0.9 - i * 0.62) * 0.062 * A * (c.sway ?? 1) * (1 - run * 0.35) + Math.sin(this.t * 0.8 - i * 0.7) * 0.018 + (p.tailSwing - p.sweep * 0.7) * 0.42 * (0.5 + k)
      const a = this.tail[i].step(target, dt)
      this.mul(c.tail[i], -p.tailLift * 0.10 * (1 - k * 0.7) + Math.sin(2 * w - 1.2 - i * 0.7) * 0.014 * A + (i > 1 ? 0.010 : -0.006) + slope * 0.12 - st * 0.02 + p.crouch * 0.05 + p.fall * 0.03, (i ? 0 : -py) + a, i ? 0 : -pr)
    }
    // ---- 腿 IK（在雕塑空間、以 root 之下骨盆／胸為父）
    this.d.updateMatrixWorld(true)
    const inv = M.clone().copy(this.d.matrixWorld).invert()
    for (const l of this.legs) this.solve(l, inv, duty, moving, run)
    // ---- 眼與臉
    if (!lite) {
      this.blink -= dt; if (this.blink < -0.2) this.blink = 1.6 + Math.random() * 4.5
      const bl = Math.max(this.blink < 0 ? Math.sin(clamp(-this.blink / 0.2) * Math.PI) : 0, p.fall, st * 0.25), la = this.d.asset.meta.lidAxis
      if (la && B['lid.L']) { v1.set(la[0], la[1], la[2]).normalize(); B['lid.L'].quaternion.setFromAxisAngle(v1, bl * 1.9); v1.set(la[0], -la[1], -la[2]).normalize(); B['lid.R'].quaternion.setFromAxisAngle(v1, bl * 1.9) }
      this.eyeT -= dt; if (this.eyeT < 0) { this.eyeT = 0.4 + Math.random() * 2.2; this.eyeY = (Math.random() - 0.5) * 0.35 }
      for (const s of ['eye.L', 'eye.R']) if (B[s]) { e1.set(0, clamp(this.eyeY + this.lookYaw * 0.2, -0.3, 0.3), 0); B[s].quaternion.setFromEuler(e1) }
      // 前肢小幅擺動
      if (!c.quad && B['hum.L']) { const a = 0.10 * A * Math.sin(w * 2) + breath * 0.03 + ro_ * -0.25; this.mul('hum.L', a, 0, 0.05); this.mul('hum.R', a, 0, -0.05); this.mul('fore.L', -0.15 - run * 0.3 * A + a, 0, 0); this.mul('fore.R', -0.15 - run * 0.3 * A - a, 0, 0) }
    }
    this.fresh = false
  }
  private solve(l: Leg, inv: THREE.Matrix4, duty: number, moving: boolean, run: number) {
    const B = this.d.bones, ph = (this.phase + l.off) % 1, p = this.pose
    // 目標（雕塑空間）
    const T = v1.copy(l.cur).applyMatrix4(inv); T.y += l.rest.y
    const hb = B[l.hip], par = hb.parent!; const H = v2.setFromMatrixPosition(hb.matrixWorld).applyMatrix4(inv)
    if (p.air > 0.001 || p.fall > 0.3) { const k = Math.max(clamp(p.air / (this.hipH * this.S * 0.12)), smooth(0.3, 0.8, p.fall)); T.lerp(v3.set(l.rest.x + (H.x - l.H.x), H.y - (l.H.y - l.rest.y) * 0.80, H.z + (l.rest.z - l.H.z) + (p.fall > 0.3 ? 0.4 : -0.55 * l.dir)), k) }
    // 蹠骨角：站立中段接近靜止姿、離地前腳跟抬起、擺動時收折
    let a = l.restA, tp = 0
    if (moving) {
      if (l.down) { const s = clamp(ph / duty), off = smooth(0.62, 1, s); a += lerp(-0.16, 0.12, s) * l.dir + off * 0.62; T.y += off * 0.11 * this.hipH * 0.5; tp = off * 0.75 }
      else { const s = clamp(l.swing); a += Math.sin(Math.PI * Math.min(1, s * 1.15)) * lerp(0.75, 1.15, run) * (1 - s * 0.3) - smooth(0.6, 1, s) * 0.12; tp = lerp(0.95, -0.30, smooth(0.05, 0.75, s)) * (1 - smooth(0.85, 1, s)) }
    } else if (!l.down) { a += Math.sin(Math.PI * l.swing) * 0.35; tp = Math.sin(Math.PI * l.swing) * 0.4 }
    l.meta += (a - l.meta) * 0.5; l.toeP += (tp - l.toeP) * 0.45
    // 髖→踝過遠時，讓蹠骨往髖的方向伸直
    const side = v4.set(1, 0, 0); let ang = l.meta
    const A = new THREE.Vector3(), reach = (l.L1 + l.L2) * 0.992
    for (let i = 0; i < 6; i++) { A.set(T.x, T.y + Math.cos(ang) * l.L3, T.z + -Math.sin(ang) * l.L3 * -1); A.z = T.z + Math.sin(ang) * l.L3; if (A.distanceTo(H) <= reach) break; const to = Math.atan2(H.z - T.z, H.y - T.y); ang += clamp(to - ang, -0.22, 0.22) }
    const D = new THREE.Vector3().subVectors(A, H); let len = D.length(); if (len > reach) { D.multiplyScalar(reach / len); A.copy(H).add(D); len = reach }
    const u = D.clone().divideScalar(len), ca = clamp((l.L1 * l.L1 + len * len - l.L2 * l.L2) / (2 * l.L1 * len), -1, 1), sa = Math.sqrt(1 - ca * ca)
    // 膝朝前（後腿）或肘朝後（前腿），並略往外
    const pole = new THREE.Vector3(Math.sign(l.H.x) * 0.10, 0, l.dir); pole.addScaledVector(u, -pole.dot(u)).normalize()
    const K = H.clone().addScaledVector(u, l.L1 * ca).addScaledVector(pole, l.L1 * sa)
    side.crossVectors(u, pole).multiplyScalar(-l.dir); if (side.x < 0) side.negate()
    const inQ = q3.setFromRotationMatrix(M.copy(inv)).normalize()
    const set = (b: string, a_: THREE.Vector3, b_: THREE.Vector3, bind: THREE.Quaternion, parent: THREE.Quaternion) => { const q = basis(b_.clone().sub(a_), side, new THREE.Quaternion()).multiply(bind); B[b].quaternion.copy(parent).invert().multiply(q); return q }
    const pq = par.getWorldQuaternion(new THREE.Quaternion()).premultiply(inQ)
    const qf = set(l.hip, H, K, l.bf, pq), qt = set(l.knee, K, A, l.bt, qf), T2 = A.clone().add(new THREE.Vector3(0, -Math.cos(ang) * l.L3, -Math.sin(ang) * l.L3)); if (len >= reach) T2.copy(T)
    const qm = set(l.ank, A, T2, l.bm, qt)
    q1.setFromAxisAngle(X, l.toeP + (l.down ? this.slopeP * 1.2 : 0)); B[l.toe].quaternion.copy(q2.copy(qm).invert()).multiply(q1)
  }
}
export { UP }
