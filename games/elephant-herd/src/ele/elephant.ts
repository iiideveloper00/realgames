import type { Skel } from './asset'
import { Pose, arc } from './pose'
import { Trunk } from './trunk'
import { clamp, damp, lerp, smooth, wrap, TAU } from '../core/g'
/**
 * 一頭象的動作：位置與轉向由外面給，這裡只負責「看起來像真的在走」。
 * 側序步行：左後 → 左前 → 右後 → 右前，支撐比永遠 ≥0.56，任何時候都有腳在地上，沒有騰空。站立腳鎖在世界座標。
 */
type Leg = { u: number; l: number; f: number; off: number; front: boolean; sx: number; L1: number; L2: number; a: number[]; b: number[]; home: number[]; ank: number[]; x: number; y: number; z: number; fx: number; fy: number; fz: number; swing: number; down: boolean; done: boolean; q1: number[]; q2: number[]; tilt: number }
export type Ground = (x: number, z: number) => number
const t0 = [0, 0, 0], t1 = [0, 0, 0], qa = [0, 0, 0, 1]
export class Elephant {
  revision = 0
  readonly pressure=new Float32Array(4)
  get feet(){return this.legs as readonly Leg[]}
  pose: Pose; trunk: Trunk; x = 0; y = 0; z = 0; yaw = 0; /** 縮放：1＝成體 */ S = 1
  speed = 0; vx = 0; vz = 0; phase = Math.random(); amp = 0; private legs: Leg[] = []; private px = 0; private pz = 0; private pyaw = 0; turn = 0; private acc = 0; private t = Math.random() * 60; private fresh = true
  /** 耳朵：0 放鬆慢搧、1 全張開（警戒、威嚇） */ alert = 0; private al = 0; /** 趴下 0..1（1＝肚子貼地） */ lie = 0; /** 前腳先撐起來時，後半身還在地上（-1..1，正＝前低） */ rock = 0; /** 身體側傾、俯仰（弧度，外加的搖晃） */ roll = 0; pitch = 0
  /** 頭要看的方向（相對身體；左右、上下） */ lookYaw = 0; lookPitch = 0; private hy = 0; private hp = 0; /** 張嘴 0..1 */ jaw = 0; /** 閉眼 0..1（另有自然眨眼） */ shut = 0; private blink = 1 + Math.random() * 4; private eyeR = 0
  /** 每次腳落地：位置、力道 0..1、前腳與否 */ onStep?: (x: number, y: number, z: number, force: number, front: boolean) => void
  private ex = [0, 0]; private ev = [0, 0]; private tail = [0, 0, 0, 0, 0, 0, 0, 0]; private belly = 0; private bv = 0; private gy = 0; private gp = 0; private gr = 0; private i: Record<string, number>; H: number; wet = 0; private kneel = 0
  constructor(public skel: Skel, S: number, private ground: Ground, skill = 1) {
    this.pose = new Pose(skel); this.trunk = new Trunk(this.pose); this.trunk.skill = skill; this.S = S; this.H = skel.meta.hip; const I = this.i = skel.idx, r = skel.rest, v = (n: string) => [r[I[n] * 3], r[I[n] * 3 + 1], r[I[n] * 3 + 2]]
    for (const [k, off, front] of [['h', 0, false], ['f', 0.16, true]] as const) for (const [sd, o2] of [['.L', 0], ['.R', 0.5]] as const) {
      const A = v(k + 'a' + sd), B = v(k + 'b' + sd), C = v(k + 'c' + sd)
      this.legs.push({ u: I[k + 'a' + sd], l: I[k + 'b' + sd], f: I[k + 'c' + sd], off: off + o2, front, sx: Math.sign(A[0]), L1: Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), L2: Math.hypot(C[0] - B[0], C[1] - B[1], C[2] - B[2]), a: [B[0] - A[0], B[1] - A[1], B[2] - A[2]], b: [C[0] - B[0], C[1] - B[1], C[2] - B[2]], home: [C[0], 0, C[2]], ank: C, x: 0, y: 0, z: 0, fx: 0, fy: 0, fz: 0, swing: 0, down: true, done: false, q1: [0, 0, 0, 1], q2: [0, 0, 0, 1], tilt: 0 })
    }
  }
  place(x: number, z: number, yaw: number) { this.x = this.px = x; this.z = this.pz = z; this.yaw = this.pyaw = yaw; this.fresh = true; this.speed = this.vx = this.vz = this.turn = 0 }
  /** 世界座標 → 模型空間 */
  toModel(x: number, y: number, z: number, o: number[]) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), dx = (x - this.x) / this.S, dz = (z - this.z) / this.S; o[0] = dx * c - dz * s; o[1] = (y - this.y) / this.S; o[2] = dx * s + dz * c; return o }
  toWorld(p: number[], o: number[]) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), x = p[0], y = p[1], z = p[2]; o[0] = this.x + (x * c + z * s) * this.S; o[1] = this.y + y * this.S; o[2] = this.z + (z * c - x * s) * this.S; return o }
  /** 鼻尖、眼睛、尾巴尖的世界座標 */
  tip(o: number[]) { const m = this.skel.meta.tip; this.pose.point(this.i.tr12, m[0], m[1], m[2], o); return this.toWorld(o, o) }
  tailTip(o: number[]) { const k = this.i.tail4 * 3, r = this.skel.rest; this.pose.point(this.i.tail4, r[k], r[k + 1] - 0.25, r[k + 2], o); return this.toWorld(o, o) }
  bone(n: string, o: number[]) { const k = this.i[n] * 3, p = this.pose.p; o[0] = p[k]; o[1] = p[k + 1]; o[2] = p[k + 2]; return this.toWorld(o, o) }
  update(dt: number, lite = false) {
    if (dt <= 0) return; dt = Math.min(dt, 0.1); this.t += dt; const { S, H, i: I, pose: P } = this, h = H * S, t = this.t
    if (this.fresh) { this.px = this.x; this.pz = this.z; this.pyaw = this.yaw }
    const k = 1 - Math.exp(-14 * dt), ovx = this.vx, ovz = this.vz; this.vx += ((this.x - this.px) / dt - this.vx) * k; this.vz += ((this.z - this.pz) / dt - this.vz) * k; this.px = this.x; this.pz = this.z
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), fwd = this.vx * sy + this.vz * cy; this.speed = Math.hypot(this.vx, this.vz); this.acc = damp(this.acc, ((this.vx - ovx) * sy + (this.vz - ovz) * cy) / dt / S, 8, dt)
    this.turn = damp(this.turn, wrap(this.yaw - this.pyaw) / dt, 8, dt); this.pyaw = this.yaw
    // ---- 步頻：步幅隨速度加長，再快就靠步頻
    const veff = this.speed + Math.abs(this.turn) * h * 0.42, moving = veff > h * 0.05 && this.lie < 0.35, fr = veff * veff / (9.81 * h), run = smooth(0.25, 1.1, fr), duty = lerp(0.76, 0.56, run), /* 站立期腳掃過的距離不超過腿搆得到的範圍 */ lam = Math.min(clamp(1.66 * Math.pow(Math.max(fr, 1e-4), 0.24), 0.5, 2.0), (0.80 - .065 * clamp(Math.abs(this.turn))) / duty) * h, freq = moving ? veff / lam : 0
    this.amp = damp(this.amp, moving ? 1 : 0, 5, dt); this.phase = (this.phase + freq * dt) % 1
    let gF = 0, gH = 0, gL = 0, gR = 0; const up = 1 - this.lie
    for (const L of this.legs) {
      const hx = L.home[0], hz = L.home[2] + (this.lie > 0.01 ? (L.front ? 0.55 : 0.42) * this.lie : 0), X = this.x + (hx * cy + hz * sy) * S, Z = this.z + (hz * cy - hx * sy) * S
      if (this.fresh) { L.x = X; L.z = Z; L.y = this.ground(X, Z); L.down = true; L.swing = 0; L.done = false }
      const ph = (this.phase + 1 - L.off) % 1, want = moving && ph >= duty
      if (L.down) {
        L.y = damp(L.y, this.ground(L.x, L.z), 6, dt) // 腳下的土被挖走，腳要跟著踩下去
        const d2 = (L.x - X) ** 2 + (L.z - Z) ** 2; if (!want) L.done = false; let free = true; if (!moving) for (const q of this.legs) if (!q.down) free = false
        if ((want && !L.done) || (!moving && free && d2 > (0.10 * h) ** 2)) { L.down = false; L.swing = 0; L.fx = L.x; L.fy = L.y; L.fz = L.z } else if (d2 > (0.95 * h) ** 2) { L.x = X; L.z = Z; L.y = this.ground(X, Z) }
      }
      if (!L.down) {
        const dur = moving ? clamp((1 - duty) / Math.max(freq, 0.05), 0.10, 1.2) : 0.30 * Math.sqrt(h) + 0.12; L.swing = Math.min(1, L.swing + dt / dur)
        const s = L.swing, rem = (1 - s) * dur, lead = moving ? rem + duty / Math.max(freq, 0.05) * 0.5 : 0; let lx = this.vx * lead, lz = this.vz * lead; const cap = 0.62 * h + this.speed * rem, ll = Math.hypot(lx, lz); if (ll > cap) { lx *= cap / ll; lz *= cap / ll }
        // 轉彎時落點跟著身體轉
        const r = this.turn * lead * 0.8, ox = X - this.x, oz = Z - this.z, tx = X + lx + oz * r, tz = Z + lz - ox * r, ty = this.ground(tx, tz), e = s * s * (3 - 2 * s)
        L.x = lerp(L.fx, tx, e); L.z = lerp(L.fz, tz, e); L.y = lerp(L.fy, ty, e) + Math.sin(Math.PI * Math.pow(s, 0.8)) * h * lerp(0.055, 0.125, run) * (moving ? 1 : 0.7)
        if (s >= 1) { L.down = true; L.done = want; L.y = ty; const f = clamp(0.35 + this.speed / (h * 1.6)); this.bv -= f * 0.8; this.onStep?.(L.x, L.y, L.z, f, L.front) }
      }
      const g = L.down ? L.y : this.ground(X, Z); if (L.front) gF += g / 2; else gH += g / 2; if (L.sx > 0) gL += g / 2; else gR += g / 2
    }
    for(let j=0;j<4;j++){
      const leg=this.legs[j]
      this.pressure[j]=damp(this.pressure[j],leg.down?1:0,leg.down?24:14,dt)
    }
    const gt = (gF + gH) / 2; this.gy = this.fresh ? gt : damp(this.gy, gt, 9, dt); this.y = this.gy
    const wide = (this.legs[2].home[2] - this.legs[0].home[2]) * S; this.gp = damp(this.gp, clamp(-Math.atan2(gF - gH, wide), -0.5, 0.5), 6, dt); this.gr = damp(this.gr, clamp((gR - gL) / (h * 0.7), -0.25, 0.25), 5, dt)
    this.fresh = false; if (lite) return
    // ---- 身體：一步兩次起伏、左右重心轉移、呼吸
    const w = this.phase * TAU, A = this.amp, br = Math.sin(t * 1.15 / Math.sqrt(S)) , lie = this.lie
    this.bv += (-this.belly * 70 - this.bv * 7) * dt; this.belly += this.bv * dt
    const bob = A * H * lerp(0.010, 0.020, run) * Math.cos(2 * w + 1.2), drop = lie * (H - 0.86) + this.kneel, sway = A * Math.sin(w + 0.5) * lerp(0.022, 0.03, run)
    P.clear(); const rk = this.rock * (1 - Math.abs(lie - 0.5) * 0.4)
    P.e(I.root, this.gp * 0.9 + this.pitch + rk * 0.42, 0, this.gr + this.roll + sway); P.e(I.pelvis, 0, -A * Math.sin(w) * 0.05, -A * Math.sin(w + 0.9) * 0.035)
    P.e(I.spine, -bob * 0.4 + br * 0.004, clamp(this.turn * 0.16, -0.16, 0.16), 0); P.e(I.chest, br * 0.005, clamp(this.turn * 0.16, -0.16, 0.16) + A * Math.sin(w) * 0.04, A * Math.sin(w + 2.3) * 0.03)
    // 頭：隨前腳點、往要去的方向先轉
    this.hy = damp(this.hy, clamp(this.lookYaw + this.turn * 0.25, -0.9, 0.9), 3.5, dt); this.hp = damp(this.hp, clamp(this.lookPitch, -0.6, 0.7), 3.5, dt)
    const nod = A * Math.sin(2 * w + 0.4) * lerp(0.028, 0.05, run), counter = -(this.gp * 0.7 + this.pitch * 0.8 + rk * 0.3)
    P.e(I.neck, this.hp * 0.45 + nod + counter * 0.5, this.hy * 0.45, -sway * 0.6); P.e(I.head, this.hp * 0.55 + nod * 0.8 + counter * 0.5 + br * 0.006, this.hy * 0.55, -sway * 0.5 - this.hy * 0.08); P.e(I.jaw, -0.10 + this.jaw * 0.5 + Math.max(0, Math.sin(t * 0.31)) * 0.02, 0, 0)
    // 耳朵：慢慢搧（大的更慢），警戒張開
    this.al = damp(this.al, this.alert, 5, dt); const fq = lerp(2.6, 1.5, smooth(0.3, 1, S)) , fl = Math.max(0, Math.sin(t * 0.33 + this.S * 9)) * 0.5 + 0.5
    for (const [j, n, m, sd] of [[0, 'ea.L', 'eb.L', 1], [1, 'ea.R', 'eb.R', -1]] as const) {
      const flap = Math.sin(t * fq + j * (.37+.22*Math.sin(t*.73))) * 0.24 * fl * (1 - this.al * 0.75), tg = lerp(-0.34 + flap, 0.42, this.al) - A * run * 0.12 + this.belly * 0.5
      const K = 55; this.ev[j] += ((tg - this.ex[j]) * K - this.ev[j] * 6.5) * dt; this.ex[j] += this.ev[j] * dt; P.e(I[n], 0, this.ex[j] * sd, 0); P.e(I[m], 0, clamp(-this.ev[j] * 0.085 + this.ex[j] * 0.25, -0.5, 0.5) * sd, 0)
    }
    // 尾巴
    for (let j = 0; j < 4; j++) { const sw = Math.sin(t * 1.7 + 1 - j * 0.6) * (0.05 + 0.05 * Math.max(0, Math.sin(t * 0.41 + 3))) + A * Math.sin(w - j * 0.5) * 0.06 - this.turn * 0.05; const v = this.tail[j + 4] += ((sw - this.tail[j]) * 60 - this.tail[j + 4] * 7) * dt; this.tail[j] += v * dt; P.e(I['tail' + (j + 1)], -(0.03 + run * 0.20 * (j === 0 ? 2 : 0.4)) , 0, this.tail[j]) }
    // 眼睛
    this.blink -= dt; if (this.blink < -0.16) this.blink = 1.8 + Math.random() * 4.5; const bk = Math.max(this.shut, this.blink < 0 ? 1 - Math.abs(this.blink + 0.08) / 0.08 : 0), ax = this.skel.meta.lidAxis; this.eyeR = damp(this.eyeR, bk, 40, dt)
    P.axis(I['lid.L'], ax[0], ax[1], ax[2], this.eyeR * 1.35); P.axis(I['lid.R'], ax[0], -ax[1], -ax[2], this.eyeR * 1.35)
    // ---- 先解軀幹與頭，再放腿，最後鼻子
    const ry = -drop + bob + this.belly * 0.05 * H + br * 0.003; P.solve(0, P.s.n, 0, ry, 0)
    // 腿太直搆不到地：整個身體再低一點
    let need = -9; for (const L of this.legs) this.leg(L, up, (v) => { need = Math.max(need, v) }); this.kneel = damp(this.kneel, clamp(this.kneel + need, 0, H * 0.35), need > 0 ? 24 : 9, dt)
    this.trunk.floor = (this.ground(this.x + sy * h * 0.9, this.z + cy * h * 0.9) - this.y) / S; this.trunk.update(dt, this.acc, this.turn, A * Math.sin(2 * w))
    // 第二次只有四肢和鼻子的旋轉變了。三種體型的這兩組骨頭各自連續，沒有其他子骨。
    P.solve(I['fa.L'], I['hc.R'] + 1)
    P.solve(I.tr1, I.tr12 + 1)
    this.revision++
  }
  private leg(L: Leg, up: number, need: (v: number) => void) {
    const P = this.pose, p = P.p, o = L.u * 3, hx = p[o], hy = p[o + 1], hz = p[o + 2], A = this.toModel(L.x, L.y, L.z, t0)
    // 抬腳時腳掌往後勾（前腳的腕、後腳的踝）
    const air = L.down ? 0 : Math.sin(Math.PI * L.swing), push = L.down ? 0 : Math.max(0, 1 - L.swing * 2.2), tl = (L.front ? 0.75 : 0.5) * air * (0.4 + this.amp * 0.6) + push * 0.15, lieF = 1 - up; L.tilt = tl
    // 腳掌跟著整條腿一起斜（真象的腿像鐘擺，腳踝不會獨自站直）
    const ah = L.ank[1]; let qx = hx - A[0], qy = hy - A[1], qz = hz - A[2]; const ql = 0.78 * up / Math.hypot(qx, qy, qz); qx *= ql * 0.6; qy = qy * ql + 1 - 0.78 * up; qz *= ql; const qn = ah / Math.hypot(qx, qy, qz), lean = Math.atan2(qz, qy)
    const ax = A[0] + qx * qn, ay = A[1] + qy * qn * (1 - 0.2 * air) + lieF * 0.02, az = A[2] + qz * qn - Math.sin(tl) * ah * 0.35 + lieF * (L.front ? -0.5 : -0.3)
    let dx = ax - hx, dy = ay - hy, dz = az - hz; const d = Math.sqrt(dx * dx + dy * dy + dz * dz), m = (L.L1 + L.L2) * 0.9985; if (L.down) need(d - m - 0.035); const D = clamp(d, Math.abs(L.L1 - L.L2) + 0.02, m); if (d > D) { const k = D / d; dx *= k; dy *= k; dz *= k }
    // 膝蓋位置：前肘往後、後膝往前
    const a = (L.L1 * L.L1 - L.L2 * L.L2 + D * D) / (2 * D), hh = Math.sqrt(Math.max(0, L.L1 * L.L1 - a * a)), ux = dx / D, uy = dy / D, uz = dz / D, sg = L.front ? -1 : 1, bx = L.sx * 0.10; let nx = bx, ny = 0, nz = sg; const dt_ = nx * ux + ny * uy + nz * uz; nx -= ux * dt_; ny -= uy * dt_; nz -= uz * dt_; const nl = 1 / Math.hypot(nx, ny, nz)
    const kx = ux * a + nx * nl * hh, ky = uy * a + ny * nl * hh, kz = uz * a + nz * nl * hh
    arc(L.a[0], L.a[1], L.a[2], kx, ky, kz, qa); P.fix(L.u, qa[0], qa[1], qa[2], qa[3]); arc(L.b[0], L.b[1], L.b[2], dx - kx, dy - ky, dz - kz, qa); P.fix(L.l, qa[0], qa[1], qa[2], qa[3])
    const fa = (tl + lean) / 2; P.fix(L.f, Math.sin(fa), 0, 0, Math.cos(fa)); void t1
  }
  write(d: Float32Array, at: number) { this.pose.write(d, at, this.x, this.y, this.z, this.yaw, this.S) }
}
