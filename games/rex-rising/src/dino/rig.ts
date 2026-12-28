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
  pad: number; span: number; lift: number; plant: THREE.Vector3; from: THREE.Vector3; cur: THREE.Vector3; swing: number; down: boolean; meta: number; toeP: number; swT: number; plantedYaw: number; plantedFoot: THREE.Quaternion
}
export type Pose = {
  /** 往前咬的出擊量 0..1 */ strike: number; jaw: number; roar: number; crouch: number
  /** 低頭（三角龍衝撞）*/ lower: number; /** 尾巴橫掃 -1..1 */ tailSwing: number; tailLift: number
  /** 身體俯仰、側倒 */ pitch: number; fall: number; /** 騰空高度（世界公尺）*/ air: number; shake: number; eat: number; /** 翻滾（弧度，繞身體長軸）*/ spin: number; /** 甩頭：頸往左右擺 -1..1 */ sweep: number
}
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), v4 = new THREE.Vector3(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), e1 = new THREE.Euler(), M = new THREE.Matrix4()
const Z_ = new THREE.Vector3(), INV = new THREE.Matrix4(), M2 = new THREE.Matrix4(), sA = new THREE.Vector3(), sD = new THREE.Vector3(), sU = new THREE.Vector3(), sP = new THREE.Vector3(), sK = new THREE.Vector3(), sH = new THREE.Vector3(), sT = new THREE.Vector3(), sT2 = new THREE.Vector3(), sB = new THREE.Vector3(), sS = new THREE.Vector3(), sS2 = new THREE.Vector3(), sq = [0, 1, 2, 3, 4].map(() => new THREE.Quaternion()), EYES = ['eye.L', 'eye.R']
/** 兩足恐龍的尾巴：根部往上抬一點，整條略高於水平 */ const TAILUP = [0.05, 0.035, 0.022, 0.012, 0.004, 0]
// 腳底相對建模平面的深度、最遠腳趾到關節的距離（後、前腳，模型單位）。
// 含蒙皮混合的餘量。離地的高度不夠時限制腳趾向下翻的角度。
const SOLES: Record<string, number[]> = {
  rex_adult: [0.019, 1.06], rex_juv: [0.019, 0.79], rex_baby: [0.018, 0.80],
  raptor: [0.018, 0.69], ornitho: [0.017, 0.68],
  trike: [0.034, 0.5, 0.045, 0.39], edmonto: [0.023, 0.42, 0.044, 0.33],
  titan: [0.063, 0.31, 0.033, 0.26], anky: [0.039, 0.36, 0.044, 0.31],
}
const X = new THREE.Vector3(1, 0, 0), UP = new THREE.Vector3(0, 1, 0)
/** 骨向量 d 配側向 side 的正交基底 */
function basis(d: THREE.Vector3, side: THREE.Vector3, out: THREE.Quaternion) {
  v3.copy(d).normalize(); v4.copy(side).addScaledVector(v3, -side.dot(v3)).normalize(); const z = Z_.crossVectors(v4, v3)
  M.makeBasis(v4, v3, z); return out.setFromRotationMatrix(M)
}
class Spring { x = 0; v = 0; constructor(public k: number, public c: number) {} step(t: number, dt: number) { const n = Math.min(4, Math.ceil(dt / 0.012)); const h = dt / n; for (let i = 0; i < n; i++) { this.v += (-(this.x - t) * this.k - this.v * this.c) * h; this.x += this.v * h } return this.x } }

export class Rig {
  d: DinoMesh; c: RigCfg; legs: Leg[]; S: number
  x = 0; z = 0; y = 0; yaw = 0; speed = 0; private lastYaw = 0; turn = 0; vx = 0; vz = 0; private px = 0; private pz = 0
  phase = Math.random(); amp = 0; /** 現在一秒走幾個完整步伐 */ freq = 0; private turnS = 0
  pose: Pose = { strike: 0, jaw: 0, roar: 0, crouch: 0, lower: 0, tailSwing: 0, tailLift: 0, pitch: 0, fall: 0, air: 0, shake: 0, eat: 0, spin: 0, sweep: 0 }
  braceRoll = 0; lookYaw = 0; lookPitch = 0; private ly = 0; private lp = 0
  /** 角力共用接觸點。dx、dy、dz 是頭骨俯轉後，前緣相對頭關節的模型座標。 */
  contact?: { x: number; y: number; z: number; pitch: number; dx: number; dy: number; dz: number; weight: number; foot: number }
  onDig?: (x: number, z: number) => void
  dip = new Spring(120, 13); private tail: Spring[]; roll = new Spring(60, 9); private gy = 0; private footPitch = 0; private footRoll = 0; private slopeP = 0; private slopeR = 0; private t = Math.random() * 99
  private blink = 2 + Math.random() * 3; private eyeT = 0; private eyeY = 0; fresh = true
  onStep?: (x: number, y: number, z: number, side: number, force: number) => void
  hipH: number; private jawR: number
  constructor(d: DinoMesh, cfg: RigCfg, S: number, private ground: (x: number, z: number) => number) {
    this.d = d; this.c = cfg; this.S = S; this.hipH = d.asset.meta.hip; this.jawR = THREE.MathUtils.degToRad(d.asset.meta.jawOpen ?? 0)
    this.tail = cfg.tail.map((_, i) => new Spring(46 - i * 5, 7.5 - i * 0.5))
    this.legs = cfg.legs.map((l) => {
      const r = d.rest, H = r[l.hip], K = r[l.knee], A = r[l.ank], T = r[l.toe]
      const f = K.clone().sub(H), t = A.clone().sub(K), m = T.clone().sub(A)
      const foot = SOLES[d.asset.name], i = l.dir === 1 ? 0 : 2
      return { ...l, pad: foot?.[i] ?? 0, span: foot?.[i+1] ?? this.hipH * 0.32, lift: 0, H, L1: f.length(), L2: t.length(), L3: m.length(), rest: T.clone(), restA: Math.atan2(-m.z, -m.y), bf: basis(f, X, new THREE.Quaternion()).invert(), bt: basis(t, X, new THREE.Quaternion()).invert(), bm: basis(m, X, new THREE.Quaternion()).invert(),
        plant: new THREE.Vector3(), from: new THREE.Vector3(), cur: new THREE.Vector3(), swing: 0, down: true, meta: Math.atan2(-m.z, -m.y), toeP: 0, swT: 0, plantedYaw: NaN, plantedFoot: new THREE.Quaternion() }
    })
  }
  place(x: number, z: number, yaw: number) { this.x = this.px = x; this.z = this.pz = z; this.yaw = this.lastYaw = yaw; this.vx = this.vz = this.turn = this.turnS = 0; this.fresh = true }
  setScale(S: number) { this.S = S; this.fresh = true }
  private toWorld(p: THREE.Vector3, o: THREE.Vector3, s: number, c: number) { return o.set(this.x + (p.x * c + p.z * s) * this.S, 0, this.z + (-p.x * s + p.z * c) * this.S) }
  private mul(b: string, x: number, y: number, z: number, order: THREE.EulerOrder = 'YXZ') { const o = this.d.bones[b]; if (o) o.rotation.set(x, y, z, order) }
  /** 頭部（嘴尖）世界座標 */
  mouth(o: THREE.Vector3) { const m = this.d.asset.meta.mouth ?? [0, 3, 4]; o.set(m[0], m[1], m[2]).sub(this.d.rest.head); return this.d.bones.head.localToWorld(o) }
  update(dt: number, lite = false) {
    if (dt <= 0) return
    this.t += dt; const S = this.S, p = this.pose, c = this.c, B = this.d.bones, hipW = this.hipH * S
    const mvx = (this.x - this.px) / dt, mvz = (this.z - this.pz) / dt; this.px = this.x; this.pz = this.z
    this.vx = damp(this.vx, mvx, 14, dt); this.vz = damp(this.vz, mvz, 14, dt)
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), fwd = this.vx * sy + this.vz * cy
    this.speed = Math.hypot(this.vx, this.vz); this.turn = damp(this.turn, wrap(this.yaw - this.lastYaw) / dt, 10, dt); this.turnS = damp(this.turnS, this.turn, 3.2 / Math.sqrt(hipW + 0.2), dt); this.lastYaw = this.yaw
    // ---- 步頻：λ/h = 2.3 (v²/gh)^0.3。兩足的步幅有上限（大的更保守），再快就靠步頻，腿才不會被拉成直的高蹺
    const two = !c.quad, big = smooth(0.9, 2.8, hipW)
    const veff = Math.max(this.speed, Math.abs(this.turn) * hipW * (two ? 0.62 : 0.42)), moving = veff > hipW * 0.06 && p.air <= 0.001
    const fr = veff * veff / (9.81 * hipW), lam = Math.max(hipW * 0.55, Math.min(2.3 * Math.pow(Math.max(fr, 1e-4), 0.3) * (two ? 0.86 : 1), two ? lerp(2.75, 2.2, big) : 2.8) * hipW * (c.stride ?? 1)), freq = this.freq = moving ? veff / lam : 0
    // 四足快跑時縮短支撐距離、壓低重心，讓腳尖在著地期間都在腿的可及範圍。
    const run = smooth(0.35, 1.6, fr), duty = two ? Math.min(lerp(0.63, 0.36, run), lerp(0.78, 0.86, big) * hipW / lam) : Math.min(lerp(c.duty ?? 0.62, 0.5, run), lerp(0.68, 0.78, run) * hipW / lam)
    this.amp = damp(this.amp, moving ? 1 : 0, 6, dt); this.phase = (this.phase + freq * dt) % 1
    // ---- 腳
    let gsum = 0, gF = 0, gB = 0, nF = 0, nB = 0, gL = 0, gR = 0
    for (const l of this.legs) {
      /* 兩足走起來腳印幾乎在同一條線上：往身體中線收 */ const home = this.toWorld(two ? v2.set(l.rest.x * lerp(1, lerp(0.30, 0.16, run), this.amp), l.rest.y, l.rest.z) : l.rest, v1, sy, cy)
      if (this.contact && l.dir === 1 && Math.sign(l.H.x) === this.contact.foot) {
        home.x -= sy * hipW * 0.14; home.z -= cy * hipW * 0.14
      }
      home.y = this.ground(home.x, home.z)
      if (this.fresh) { l.plantedYaw = NaN; l.plant.copy(home); l.cur.copy(home); l.down = true; l.swing = 0 }
      const ph = (this.phase + l.off) % 1, want = moving && ph >= duty, sT = freq > 0 ? (1 - duty) / freq : 0.3
      if (l.down) {
        const drift2 = (l.cur.x - home.x) ** 2 + (l.cur.z - home.z) ** 2
        l.cur.copy(l.plant)
        let other = true; if (two || !moving) for (const k of this.legs) if (k !== l && !k.down) other = false
        /* 急轉彎時腳被甩太遠就提早抬 */ if (two && moving && !want && other && drift2 > (0.66 * hipW) ** 2) { l.down = false; l.swing = 0; l.from.copy(l.cur) } else
        if (want && (l.swT <= 0)) { l.down = false; l.swing = 0; l.from.copy(l.cur) }
        else if (!moving && drift2 > (0.10 * hipW) ** 2 && other) { l.down = false; l.swing = 0; l.from.copy(l.cur) }
        else if (drift2 > (1.25 * hipW) ** 2) { l.plantedYaw = NaN; l.plant.copy(home); l.cur.copy(home) }
        l.swT = want ? l.swT : 0
      }
      // 畫面外也會抬腳、落地，不能等到解骨架才作廢上一步的方向。
      if ((two || this.contact) && (!l.down || p.air || p.fall)) l.plantedYaw = NaN
      if (!l.down) {
        if (this.contact?.weight && l.dir === 1 && !l.swing) this.onDig?.(l.cur.x, l.cur.z)
        const dur = moving ? clamp(sT, 0.08, 1.1) : 0.34 * Math.sqrt(hipW / 1.2) + 0.08
        l.swing += dt / dur
        const s = clamp(l.swing), rem = (1 - s) * dur, lead = moving ? rem + duty / Math.max(freq, 0.01) * 0.5 : 0, cap = hipW * 0.95
        let lx = this.vx * lead, lz = this.vz * lead; const ll = Math.hypot(lx, lz); if (ll > cap + this.speed * rem) { const k = (cap + this.speed * rem) / ll; lx *= k; lz *= k }
        const tx = home.x + lx, tz = home.z + lz, e = s * s * (3 - 2 * s), ty = this.ground(tx, tz)
        l.cur.set(lerp(l.from.x, tx, e), lerp(l.from.y, ty, e), lerp(l.from.z, tz, e))
        // 支撐時不挪腳。爪離地才向後刨，再收回下一個落點。
        if (this.contact && l.dir === 1) {
          const dig = hipW * 0.14 * Math.sin(Math.PI * Math.min(1, s * 2)) * this.contact.weight
          l.cur.x -= sy * dig; l.cur.z -= cy * dig; l.cur.y += dig * 0.32
        }
        /* 抬腳要看得出來；擺過支撐腳時往外讓一點，兩腿不會穿過去 */ const up = Math.sin(Math.PI * Math.pow(s, two ? 0.72 : 0.85)); l.cur.y += up * hipW * (two ? lerp(lerp(0.17, 0.12, big), lerp(0.33, 0.24, big), run) : lerp(0.07, 0.168, run)) * (moving ? 1 : 0.5); if (two && moving) { const o = Math.sin(Math.PI * s) * Math.sign(l.H.x) * hipW * 0.055; l.cur.x += o * cy; l.cur.z -= o * sy }
        if (s >= 1) { l.down = true; l.plant.copy(l.cur); l.plant.y = ty; l.swT = moving && want ? 1 : 0; const f = lerp(0.35, 1, clamp(this.speed / (hipW * 2.2))); this.dip.v -= f * 0.9 * (c.quad ? 0.5 : 1); this.roll.v += (l.H.x > 0 ? 1 : -1) * f * (two ? 0.6 : 0.35); if (!this.fresh) this.onStep?.(l.cur.x, ty, l.cur.z, l.H.x > 0 ? 1 : -1, f) }
      }
      l.lift = l.down ? 0 : Math.max(0, (l.cur.y - this.ground(l.cur.x, l.cur.z)) / S)
      const g = l.down ? l.plant.y : home.y; gsum += g; if (l.H.z > 0.8) { gF += g; nF++ } else { gB += g; nB++ }; if (l.H.x > 0) gL += g; else gR += g
    }
    // ---- 身體高度與坡度
    const n = this.legs.length, gt = gsum / n
    if (this.fresh) { this.gy = gt }
    this.gy = damp(this.gy, gt, 9, dt)
    const span = 1.2 * hipW, slF = this.ground(this.x + sy * span, this.z + cy * span) - this.ground(this.x - sy * span, this.z - cy * span)
    const incline = -Math.atan2(slF, 2 * span)
    this.slopeP = damp(this.slopeP, clamp(incline * (c.quad ? 0.95 : 0.45), -0.4, 0.4), 6, dt); this.slopeR = damp(this.slopeR, c.quad ? clamp((gL - gR) / n * 2 / (hipW * 0.6), -0.2, 0.2) : 0, 5, dt)
    const w = this.phase * TAU, breath = Math.sin(this.t * lerp(2.2, 5.5, clamp(this.speed / (hipW * 3))) / Math.max(0.55, Math.sqrt(hipW)))
    const dip = this.dip.step(0, dt), A = this.amp, H = this.hipH
    const bob = A * H * (two ? lerp(lerp(0.026, 0.018, big), lerp(0.044, 0.032, big), run) : lerp(0.016, -0.025, run)) * Math.cos(2 * w + (c.quad ? 0.6 : -duty * TAU + Math.PI * run)) * (c.bob ?? 1)
    const y = this.gy + p.air
    this.y = y; this.d.position.set(this.x, y, this.z); this.d.rotation.set(0, this.yaw, 0); this.d.scale.setScalar(S)
    /* 看不到的恐龍：腳步聲和位置照算，姿勢就不解了 */ if (this.d.still && !this.fresh) return
    // 貼合地面的腳掌不能跟著軀幹延遲傾斜，否則上坡時前爪會插進土裡。
    this.footPitch = clamp(incline, -0.4, 0.4)
    const cross = this.ground(this.x + cy * span, this.z - sy * span) - this.ground(this.x - cy * span, this.z + sy * span)
    this.footRoll = clamp(Math.atan2(cross, 2 * span), -0.3, 0.3)
    const ro = B.root; const crouch = p.crouch * 0.30 + (two ? lerp(0.055, lerp(0.10, 0.075, big), run) : lerp(0.09, 0.115, run)) * A
    ro.position.set(0, H + bob + dip * H * 0.055 - crouch * H - p.fall * H * 0.62 - Math.abs(Math.sin(p.spin / 2)) * H * 0.36, 0)
    // 側倒：繞身體長軸
    const lean = clamp(-this.turn * this.speed / 9.81 * 0.55, -0.22, 0.22) + (two ? clamp(-this.turn * 0.022, -0.09, 0.09) : 0)
    e1.set(this.slopeP + p.pitch, 0, this.slopeR + lean + this.braceRoll + this.roll.step(0, dt) * 0.05 + p.fall * 1.38 + p.spin, 'YXZ'); ro.quaternion.setFromEuler(e1)
    // 骨盆：往支撐側傾、隨腿扭轉
    const sw = Math.sin(w), cw = Math.cos(w), sway = (c.sway ?? 1) * A
    /* 重心移到撐地的那隻腳上，另一邊的胯往下沉、往前送 */ const mid = Math.cos(w - duty * Math.PI); ro.position.x = two ? mid * 0.026 * H * sway * (1 - run * 0.55) : -Math.sin(w + 0.35) * 0.045 * H * 0.35 * sway * (1 - run * 0.5)
    const py = -cw * (two ? 0.115 : 0.085) * sway, pr = (two ? mid * 0.075 : sw * 0.05) * sway * (1 - run * 0.4), sh = p.shake * Math.sin(this.t * 38) * 0.05
    this.mul('pelvis', -p.strike * 0.04 + p.roar * -0.03, py, pr)
    this.ly = damp(this.ly, clamp(this.lookYaw, -1.5, 1.5), 5, dt); this.lp = damp(this.lp, clamp(this.lookPitch, -0.8, 0.8), 5, dt)
    const tl = clamp(this.turn * (two ? 0.3 : 0.35), -0.62, 0.62), ly = this.ly + tl
    const st = p.strike, ro_ = p.roar, lo = p.lower, et = p.eat, ns = c.spine.length
    for (let i = 0; i < c.spine.length; i++) this.mul(c.spine[i], (st * 0.10 - ro_ * 0.10 + lo * 0.10 + et * 0.16) + breath * 0.004 - run * A * 0.015, -py * (i ? 1.0 : 0.55) + ly * 0.10 + (two ? tl * 0.12 : 0) + p.sweep * 0.09, -pr * 0.9 + sh * 0.3)
    // 前腿接在胸骨上，非等比縮放會拉動已著地的前腳。
    if (two && !lite && B.chest) { const k = 1 + breath * 0.010; B.chest.scale.set(k, 1, 1) }
    // 頸：抵銷身體起伏，讓頭穩住；走路時頭略為前後點動
    const nn = c.neck.length, nod = Math.cos(2 * w + 0.9) * 0.028 * A * (1 - run * 0.4), /* 點頭：頸根往前送、上段往回收，頭跟著步伐前後動但眼睛保持水平 */ peck = two ? Math.cos(2 * w - duty * TAU + 0.7) * lerp(0.085, 0.045, big) * A * (1 - run * 0.35) * (1 - clamp(st + lo + et)) : 0, slope = this.slopeP + p.pitch
    // 出擊：先後縮成 S 形，再整條頸往前打直
    const n0 = st * 0.34 - ro_ * 0.10 + lo * 0.32 + et * 0.42, n1 = st * 0.10 - ro_ * 0.14 + lo * 0.20 + et * 0.30, n2 = st * -0.12 - ro_ * 0.02 + lo * 0.10 + et * 0.16
    for (let i = 0; i < nn; i++) this.mul(c.neck[i], (i === 0 ? n0 : i === 1 ? n1 : n2) + (nod + this.lp * 0.55) / nn - slope * 0.18 + (i === 0 ? peck : i === nn - 1 ? -peck * 0.62 : -peck * 0.12), ly * 0.62 / nn - py * 0.2 + p.sweep * 0.80 / nn, sh - p.sweep * 0.10)
    this.mul(c.head, -st * 0.30 + ro_ * 0.02 + lo * 0.28 + et * 0.12 - nod * 1.2 - peck * 0.26 + this.lp * 0.35 - slope * 0.3 + Math.sin(this.t * 0.7) * 0.012, ly * 0.28 + Math.sin(this.t * 0.43) * 0.03 * (1 - A), sh * 1.6 + tl * 0.12 - p.sweep * 0.34)
    if (this.contact) {
      this.braceNeck(this.contact)
      if (!this.contact.weight) { this.contact = undefined; this.onDig = undefined }
    }
    // 顎：雕塑時張開 jawR，閉合＝轉回去；呼吸時微張
    if (c.jaw && B[c.jaw]) this.mul(c.jaw, -this.jawR * (1 - clamp(p.jaw + Math.max(0, breath) * 0.035 * (0.4 + run), 0, 1.75)), 0, 0)
    // 尾：逐節彈簧滯後，走路時反向擺動、轉彎時甩出
    const nt = c.tail.length, tf = two ? clamp(1.45 / Math.sqrt(hipW + 0.1), 0.85, 3) : 1 /* 小的尾巴擺得快 */, flick = two ? clamp((this.turn - this.turnS) * 0.085, -0.2, 0.2) + clamp(this.turnS * 0.032, -0.085, 0.085) : 0
    for (let i = 0; i < nt; i++) {
      const k = (i + 1) / nt, /* 轉身：先往反方向甩出去平衡，再跟著彎回來 */ target = (two ? flick * (0.7 + k * 0.6) : -this.turn * 0.16 * (0.6 + k)) + (two ? 0 : Math.sin(w - 0.9 - i * 0.62) * 0.062 * A * (c.sway ?? 1) * (1 - run * 0.35)) + Math.sin(this.t * 0.8 - i * 0.7) * 0.018 + (p.tailSwing - p.sweep * 0.7) * 0.42 * (0.5 + k)
      /* 步伐的擺動不經過彈簧：跑得快時彈簧跟不上，後半段會變成一根直棍。越往尾尖彎越多，左右一波、上下兩波 */
      const a = this.tail[i].step(target, dt * tf) + (two ? -Math.sin(w - 1.5 - i * 0.75) * (0.045 + i * 0.030) * A * (c.sway ?? 1) * (1 - run * 0.25) : 0)
      this.mul(c.tail[i], (two ? 0.06 : -0.10) * p.tailLift * (1 - k * 0.7) + Math.sin(2 * w - 1.2 - i * 0.7) * (two ? (0.010 + i * 0.018) * (1 - run * 0.4 * (1 - big)) /* 小隻跑得快，擺太大像在抖 */ : 0.014) * A + (two ? TAILUP[i] ?? 0 : i > 1 ? 0.010 : -0.006) + slope * (two ? (i ? 0.02 : -0.55) : 0.12) - st * 0.02 + p.crouch * (two ? 0.012 : 0.05) + p.fall * (two ? -0.03 : 0.03), (i ? 0 : -py) + a, i ? 0 : -pr)
    }
    // ---- 腿 IK（在雕塑空間、以 root 之下骨盆／胸為父）
    // 胸骨的祖先已包含骨盆。左右腳共用父骨轉換，不必逐腿往上走到場景根節點。
    ;(c.quad ? B.chest : B.pelvis).updateWorldMatrix(true, false)
    const inv = INV.copy(this.d.matrixWorld).invert()
    inv.decompose(sB, q3, sS2)
    let parent: THREE.Object3D | null = null
    for (const l of this.legs) {
      const par = B[l.hip].parent!
      if (par !== parent) {
        parent = par
        par.matrixWorld.decompose(sB, sq[0], sS2)
        sq[0].premultiply(q3)
      }
      this.solve(l, inv, duty, moving, run)
    }
    // ---- 眼與臉
    if (!lite) {
      this.blink -= dt; if (this.blink < -0.2) this.blink = 1.6 + Math.random() * 4.5
      const bl = Math.max(this.blink < 0 ? Math.sin(clamp(-this.blink / 0.2) * Math.PI) : 0, p.fall, st * 0.25), la = this.d.asset.meta.lidAxis
      if (la && B['lid.L']) { v1.set(la[0], la[1], la[2]).normalize(); B['lid.L'].quaternion.setFromAxisAngle(v1, bl * 1.9); v1.set(la[0], -la[1], -la[2]).normalize(); B['lid.R'].quaternion.setFromAxisAngle(v1, bl * 1.9) }
      this.eyeT -= dt; if (this.eyeT < 0) { this.eyeT = 0.4 + Math.random() * 2.2; this.eyeY = (Math.random() - 0.5) * 0.35 }
      for (const s of EYES) if (B[s]) { e1.set(0, clamp(this.eyeY + this.lookYaw * 0.2, -0.3, 0.3), 0); B[s].quaternion.setFromEuler(e1) }
      // 前肢小幅擺動
      if (!c.quad && B['hum.L']) { const a = 0.10 * A * Math.sin(w * 2) + breath * 0.03 + ro_ * -0.25; this.mul('hum.L', a, 0, 0.05); this.mul('hum.R', a, 0, -0.05); this.mul('fore.L', -0.15 - run * 0.3 * A + a, 0, 0); this.mul('fore.R', -0.15 - run * 0.3 * A - a, 0, 0) }
    }
    this.fresh = false
  }
  private braceNeck(hit: NonNullable<Rig['contact']>) {
    const { bones: b, rest } = this.d, base = b.neck1, mid = b.neck2, head = b.head, w = hit.weight
    // 先在胸骨空間解兩段頸骨，坡度、呼吸和重心偏移都已經包含在內。
    const chest = base.parent!
    chest.updateWorldMatrix(true, false)
    const axis = sD.set(hit.x - (Math.cos(this.yaw) * hit.dx + Math.sin(this.yaw) * hit.dz) * this.S, hit.y - hit.dy * this.S,
      hit.z - (Math.cos(this.yaw) * hit.dz - Math.sin(this.yaw) * hit.dx) * this.S).applyMatrix4(INV.copy(chest.matrixWorld).invert()).sub(base.position)
    const a = v1.subVectors(rest.neck2, rest.neck1), b2 = v2.subVectors(rest.head, rest.neck2)
    const l = a.length(), r = b2.length(), d = axis.length()
    const bend = Math.acos(clamp((d*d - l*l - r*r) / (2*l*r), -1, 1))
    const angle = Math.atan2(b2.y, b2.z) - Math.atan2(a.y, a.z) - bend
    q1.setFromAxisAngle(X, angle)
    const reach = b2.applyQuaternion(q1).add(a)
    // 超出頸部行程時將差額分散在各節，不能為了對頭而拖動已落地的腳。
    const k = 1 + w * (d / reach.length() - 1)
    base.quaternion.slerp(q2.setFromUnitVectors(reach.normalize(), axis.normalize()), w)
    mid.quaternion.slerp(q1, w)
    if (b.neck3) b.neck3.quaternion.slerp(q3.identity(), w)
    for (let o = head; o !== base; o = o.parent as THREE.Bone)
      o.position.subVectors(rest[o.name], rest[o.parent!.name]).multiplyScalar(k)
    head.parent!.getWorldQuaternion(q2).invert()
    q1.setFromEuler(e1.set(hit.pitch, this.yaw, 0, 'YXZ'))
    head.quaternion.slerp(q2.multiply(q1), w)
  }
  private bend(b: string, a: THREE.Vector3, c: THREE.Vector3, bind: THREE.Quaternion, parent: THREE.Quaternion, side: THREE.Vector3, o: THREE.Quaternion) { basis(sB.copy(c).sub(a), side, o).multiply(bind); this.d.bones[b].quaternion.copy(sq[4].copy(parent).invert().multiply(o)); return o }
  private solve(l: Leg, inv: THREE.Matrix4, duty: number, moving: boolean, run: number) {
    const B = this.d.bones, ph = (this.phase + l.off) % 1, p = this.pose
    // 目標（雕塑空間）
    const T = sT.copy(l.cur).applyMatrix4(inv); T.y += l.rest.y + l.pad
    const hb = B[l.hip], par = hb.parent!; const H = sH.copy(hb.position).applyMatrix4(par.matrixWorld).applyMatrix4(inv)
    if (p.air > 0.001 || p.fall > 0.3) { const k = Math.max(clamp(p.air / (this.hipH * this.S * 0.12)), smooth(0.3, 0.8, p.fall)); T.lerp(v3.set(l.rest.x + (H.x - l.H.x), H.y - (l.H.y - l.rest.y) * 0.80, H.z + (l.rest.z - l.H.z) + (p.fall > 0.3 ? 0.4 : -0.55 * l.dir)), k) }
    // 蹠骨角：站立中段接近靜止姿、離地前腳跟抬起、擺動時收折
    let a = l.restA, tp = 0
    if (moving) {
      if (l.down) { const s = clamp(ph / duty), off = smooth(0.62, 1, s); a += this.c.quad ? lerp(-0.04, 0.04, s) * l.dir + off * 0.08 : lerp(-0.24, 0.20, s) + off * 0.62; tp = off * 0.75 }
      else { const s = clamp(l.swing); a += Math.sin(Math.PI * Math.min(1, s * 1.15)) * lerp(0.75, 1.15, run) * (1 - s * 0.3) - smooth(0.6, 1, s) * 0.12; tp = lerp(0.95, -0.30, smooth(0.05, 0.75, s)) * (1 - smooth(0.85, 1, s)) }
    } else if (!l.down) { a += Math.sin(Math.PI * l.swing) * 0.35; tp = Math.sin(Math.PI * l.swing) * 0.4 }
    // 四足落腳前逐漸回正腕踝。支撐期過度捲曲會拖動混合綁在腕踝上的肉墊。
    if (this.c.quad && !l.down) a = lerp(a, l.restA - 0.04 * l.dir, smooth(0.68, 1, l.swing))
    l.meta += (a - l.meta) * (this.c.quad ? l.down ? 1 : lerp(0.5, 1, smooth(0.7, 1, l.swing)) : 0.5); l.toeP += (tp - l.toeP) * 0.45
    // 髖→踝過遠時，讓蹠骨往髖的方向伸直
    const side = sS.set(1, 0, 0); let ang = l.meta
    const A = sA, reach = (l.L1 + l.L2) * (this.c.quad ? 0.992 : 0.965)
    let to = 0, heelY = 0, heelZ = 0
    for (let i = 0; i < 6; i++) {
      heelY = Math.cos(ang) * l.L3; heelZ = Math.sin(ang) * l.L3
      A.set(T.x, T.y + heelY, T.z + heelZ)
      if (A.distanceToSquared(H) <= reach * reach) break
      if (!i) to = Math.atan2(H.z - T.z, H.y - T.y)
      ang += clamp(to - ang, -0.22, 0.22)
    }
    const D = sD.subVectors(A, H); let len = D.length(); if (len > reach) { D.multiplyScalar(reach / len); A.copy(H).add(D); len = reach }
    const u = sU.copy(D).divideScalar(len), ca = clamp((l.L1 * l.L1 + len * len - l.L2 * l.L2) / (2 * l.L1 * len), -1, 1), sa = Math.sqrt(1 - ca * ca)
    // 膝朝前（後腿）或肘朝後（前腿），並略往外
    const pole = sP.set(Math.sign(l.H.x) * (this.c.quad ? 0.10 : 0.05), 0, l.dir); pole.addScaledVector(u, -pole.dot(u)).normalize()
    const K = sK.copy(H).addScaledVector(u, l.L1 * ca).addScaledVector(pole, l.L1 * sa)
    side.crossVectors(u, pole).multiplyScalar(-l.dir); if (side.x < 0) side.negate()
    const pq = sq[0]
    const qf = this.bend(l.hip, H, K, l.bf, pq, side, sq[1]), qt = this.bend(l.knee, K, A, l.bt, qf, side, sq[2]), T2 = len >= reach ? sT2.copy(T) : sT2.set(A.x, A.y - heelY, A.z - heelZ)
    const qm = this.bend(l.ank, A, T2, l.bm, qt, side, sq[3])
    const roll = clamp(l.toeP, -l.lift / (l.span * 0.85), l.lift / l.span)
    q1.setFromEuler(e1.set(this.footPitch + roll, 0, this.footRoll, 'ZXY'))
    // 支撐腳保留落地時的世界朝向，身體轉彎不能把爪尖拖著轉。
    if ((!this.c.quad || this.contact) && l.down && !p.air && !p.fall) {
      if (!Number.isFinite(l.plantedYaw)) {
        l.plantedYaw = this.yaw; l.plantedFoot.copy(q1)
      } else q1.setFromAxisAngle(UP, l.plantedYaw - this.yaw).multiply(l.plantedFoot)
    }
    B[l.toe].quaternion.copy(q2.copy(qm).invert().multiply(q1))
  }
}
export { UP }
