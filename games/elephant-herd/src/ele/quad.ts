import type { Skel } from './asset'
import { Pose, arc } from './pose'
import { clamp, damp, lerp, smooth, wrap, TAU } from '../core/g'
/** 獅子、斑馬、羚羊的動作：站立腳鎖在地上；慢走側序、快走對角、跑起來前後腳成對 */
type L4 = { u: number; l: number; f: number; front: boolean; sx: number; L1: number; L2: number; a: number[]; b: number[]; c: number[]; hx: number; hz: number; x: number; y: number; z: number; fx: number; fy: number; fz: number; s: number; down: boolean; done: boolean }
export type QAct = 'stand' | 'walk' | 'run' | 'drink' | 'crouch' | 'flee' | 'fly'
const A = [0, 0, 0], qa = [0, 0, 0, 1]
const OFF = [[0.0, 0.5, 0.25, 0.75], [0, 0.5, 0.5, 0], [0, 0.12, 0.5, 0.62]]   // 左後 右後 左前 右前
export class Quad {
  p: Pose; x = 0; y = 0; z = 0; yaw = 0; S = 1; act: QAct = 'stand'; /** 看向（世界） */ look: [number, number] | null = null
  private i: Record<string, number>; private L: L4[] = []; private ph = Math.random(); private px = 0; private pz = 0; private sp = 0; private vx = 0; private vz = 0; private fresh = true; private t = Math.random() * 50; private low = 0; private dr = 0; private hy = 0; private gy = 0; private gp = 0; private H: number; private cat: boolean; private pyaw = 0; private turn = 0; private am = 0
  constructor(public k: Skel, private ground: (x: number, z: number) => number, cat: boolean) {
    this.p = new Pose(k); this.cat = cat; this.H = k.meta.hip; const I = this.i = k.idx, r = k.rest, v = (n: string) => [r[I[n] * 3], r[I[n] * 3 + 1], r[I[n] * 3 + 2]]
    for (const q of ['h', 'f']) for (const s of ['.L', '.R']) { const a = v(q + 'a' + s), b = v(q + 'b' + s), c = v(q + 'c' + s), h = c[1]; this.L.push({ u: I[q + 'a' + s], l: I[q + 'b' + s], f: I[q + 'c' + s], front: q === 'f', sx: s === '.L' ? 1 : -1, L1: Math.hypot(b[1] - a[1], b[2] - a[2], b[0] - a[0]), L2: Math.hypot(c[1] - b[1], c[2] - b[2], c[0] - b[0]), a: [b[0] - a[0], b[1] - a[1], b[2] - a[2]], b: [c[0] - b[0], c[1] - b[1], c[2] - b[2]], c: [0, h, 0], hx: c[0], hz: c[2], x: 0, y: 0, z: 0, fx: 0, fy: 0, fz: 0, s: 0, down: true, done: false }) }
  }
  place(x: number, z: number, yaw: number) { this.x = this.px = x; this.z = this.pz = z; this.yaw = this.pyaw = yaw; this.fresh = true; this.sp = this.vx = this.vz = 0 }
  update(dt: number) {
    if (dt <= 0) return; dt = Math.min(dt, 0.06); this.t += dt; const { S, H, i: I, p: P } = this, h = H * S, t = this.t, sy = Math.sin(this.yaw), cy = Math.cos(this.yaw); if (this.fresh) { this.px = this.x; this.pz = this.z; this.pyaw = this.yaw }
    const k = 1 - Math.exp(-16 * dt); this.vx += ((this.x - this.px) / dt - this.vx) * k; this.vz += ((this.z - this.pz) / dt - this.vz) * k; this.px = this.x; this.pz = this.z; this.sp = Math.hypot(this.vx, this.vz); this.turn = damp(this.turn, wrap(this.yaw - this.pyaw) / dt, 9, dt); this.pyaw = this.yaw
    const v = this.sp + Math.abs(this.turn) * h * 0.35, mv = v > h * 0.08, fr = v / Math.sqrt(9.81 * h), g = fr < 0.75 ? 0 : fr < 1.35 ? 1 : 2, duty = lerp(0.66, 0.34, smooth(0.5, 2.2, fr)), lam = h * clamp(1.5 + fr * 1.25, 1.5, 4.6), fq = mv ? v / lam : 0; this.ph = (this.ph + fq * dt) % 1; this.am = damp(this.am, mv ? 1 : 0, 7, dt)
    this.low = damp(this.low, this.act === 'crouch' ? 1 : 0, 4, dt); this.dr = damp(this.dr, this.act === 'drink' ? 1 : 0, 2.2, dt); let gf = 0, gh = 0
    this.L.forEach((q, n) => {
      const X = this.x + (q.hx * cy + q.hz * sy) * S, Z = this.z + (q.hz * cy - q.hx * sy) * S; if (this.fresh) { q.x = X; q.z = Z; q.y = this.ground(X, Z); q.down = true; q.done = false }
      const f = (this.ph + 1 - OFF[g][n]) % 1, want = mv && f >= duty; if (q.down) { if (!want) q.done = false; const d2 = (q.x - X) ** 2 + (q.z - Z) ** 2; let fr_ = true; if (!mv) for (const o of this.L) if (!o.down) fr_ = false; if ((want && !q.done) || (!mv && fr_ && d2 > (0.12 * h) ** 2) || d2 > (1.1 * h) ** 2) { q.down = false; q.s = 0; q.fx = q.x; q.fy = q.y; q.fz = q.z } }
      if (!q.down) { const T = mv ? clamp((1 - duty) / Math.max(fq, 0.1), 0.09, 0.7) : 0.26; q.s = Math.min(1, q.s + dt / T); const s = q.s, ld = mv ? (1 - s) * T + duty / Math.max(fq, 0.1) * 0.5 : 0, tx = X + this.vx * ld, tz = Z + this.vz * ld, e = s * s * (3 - 2 * s); q.x = lerp(q.fx, tx, e); q.z = lerp(q.fz, tz, e); q.y = lerp(q.fy, this.ground(tx, tz), e) + Math.sin(Math.PI * s) * h * (0.10 + 0.14 * smooth(0.5, 1.8, fr)); if (s >= 1) { q.down = true; q.done = want } }
      const y = this.ground(X, Z); if (q.front) gf += y / 2; else gh += y / 2
    })
    const wide = (this.L[2].hz - this.L[0].hz) * S; this.gy = this.fresh ? (gf + gh) / 2 : damp(this.gy, (gf + gh) / 2, 12, dt); this.y = this.gy; this.gp = damp(this.gp, clamp(-Math.atan2(gf - gh, wide), -0.5, 0.5), 8, dt); this.fresh = false
    const w = this.ph * TAU, am = this.am, run = smooth(1.2, 2, fr), br = Math.sin(t * 2.2); P.clear()
    const bob = am * H * (0.012 * Math.cos(2 * w) * (1 - run) + 0.05 * Math.sin(w) * run), pit = run * am * 0.10 * Math.sin(w + 1.2), drop = this.low * H * 0.30 + this.dr * H * (this.cat ? 0.12 : 0.03)
    P.e(I.root, this.gp + pit + this.dr * (this.cat ? 0.16 : 0.10), 0, 0); P.e(I.pelvis, run * am * -0.22 * Math.sin(w), -am * 0.05 * Math.sin(w), 0); P.e(I.chest, run * am * 0.16 * Math.sin(w) + br * 0.006, clamp(this.turn * 0.15, -0.2, 0.2), 0)
    let ly = clamp(this.turn * 0.35, -0.6, 0.6); if (this.look) ly = clamp(wrap(Math.atan2(this.look[0] - this.x, this.look[1] - this.z) - this.yaw), -1.1, 1.1); else if (!mv) ly = Math.sin(t * 0.37) * Math.sin(t * 0.13) * 0.8 * (1 - this.dr); this.hy = damp(this.hy, ly, 4, dt)
    const nd = (this.cat ? 0.75 : 1.28) * this.dr + this.low * (this.cat ? 0.30 : 0) + am * Math.sin(2 * w + 0.6) * 0.03 - pit; P.e(I.neck, nd * 0.75, this.hy * 0.45, 0); P.e(I.neck2, nd * 0.55, this.hy * 0.3, 0); P.e(I.head, -this.low * 0.32 - this.dr * (this.cat ? -0.1 : 0.45) - this.gp * 0.6, this.hy * 0.4, 0); P.e(I.jaw, this.dr * 0.06 * (1 + Math.sin(t * 7)), 0, 0)
    const ef = Math.max(0, Math.sin(t * 1.9 + 2)) ** 12; P.e(I['ear.L'], this.low * -0.5, ef * 0.5, 0); P.e(I['ear.R'], this.low * -0.5, -ef * 0.3, 0); for (let j = 0; j < 3; j++) P.e(I['tail' + (j + 1)], -run * 0.35 - (this.cat ? 0.15 * j * (1 - this.low) : 0), 0, Math.sin(t * (this.cat ? 1.4 : 3.1) - j * 0.8) * (this.cat ? 0.22 : 0.16) * (0.4 + 0.6 * Math.max(0, Math.sin(t * 0.5))))
    P.solve(0, P.s.n, 0, bob - drop, 0); const p = P.p
    for (const q of this.L) { const o = q.u * 3, X = q.x - this.x, Z = q.z - this.z; A[0] = (X * cy - Z * sy) / S; A[1] = (q.y - this.y) / S; A[2] = (X * sy + Z * cy) / S; const air = q.down ? 0 : Math.sin(Math.PI * q.s) * (0.7 + 0.5 * run), lean = clamp((A[2] - p[o + 2]) * 0.5 / H, -0.45, 0.45), fa = air * (q.front ? 0.9 : 0.6) - lean * 0.7
      const ax = A[0], ay = A[1] + q.c[1] * Math.cos(fa), az = A[2] - q.c[1] * Math.sin(fa); let dx = ax - p[o], dy = ay - p[o + 1], dz = az - p[o + 2]; const d = Math.hypot(dx, dy, dz), D = clamp(d, Math.abs(q.L1 - q.L2) + 0.01, (q.L1 + q.L2) * 0.997), c = D / d; dx *= c; dy *= c; dz *= c
      const a = (q.L1 * q.L1 - q.L2 * q.L2 + D * D) / (2 * D), hh = Math.sqrt(Math.max(0, q.L1 * q.L1 - a * a)), ux = dx / D, uy = dy / D, uz = dz / D, sg = q.front ? -1 : 1; let nx = q.sx * 0.12, ny = 0, nz = sg; const e = nx * ux + nz * uz; nx -= ux * e; ny -= uy * e; nz -= uz * e; const nl = hh / Math.hypot(nx, ny, nz), kx = ux * a + nx * nl, ky = uy * a + ny * nl, kz = uz * a + nz * nl
      arc(q.a[0], q.a[1], q.a[2], kx, ky, kz, qa); P.fix(q.u, qa[0], qa[1], qa[2], qa[3]); arc(q.b[0], q.b[1], q.b[2], dx - kx, dy - ky, dz - kz, qa); P.fix(q.l, qa[0], qa[1], qa[2], qa[3]); P.fix(q.f, Math.sin(fa / 2), 0, 0, Math.cos(fa / 2)) }
    P.solve(0, P.s.n, 0, bob - drop, 0)
  }
  write(d: Float32Array, at: number) { this.p.write(d, at, this.x, this.y, this.z, this.yaw, this.S) }
}
