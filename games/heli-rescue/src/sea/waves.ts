import { rng, smooth } from '../core/math'
export const NW = 10
export interface WaveSample { h: number; nx: number; ny: number; nz: number; vx: number; vy: number; vz: number; jac: number }
/** Gerstner 波組：同一組參數同時給著色器（畫面）和 CPU（浮力、碰浪判定），兩邊永遠一致。 */
export class Waves {
  A = new Array<number>(NW * 4).fill(0) // dx, dz, k, amp
  B = new Array<number>(NW * 4).fill(0) // omega, phase, q, lambda
  time = 0
  hs = 1
  windX = 0
  windZ = 1
  private base = new Array<number>(NW).fill(0)
  /** 河：水位、順流位移、流動強度；潰堤浪頭：最前緣的 z、高、寬、開 */ level = 0; fx = 0; fz = 0; flow = 0; sz = 0; sh = 0; sw = 1; sk = 0
  /** 吊運河段中心，其他關卡沿用原本的海面或潰壩。 */
  channel: number | null = null
  front(x: number) {
    if (this.channel !== null) return this.sz + 1.5 * Math.sin((x - this.channel) * .1)
    return this.sz + Math.sin(x * 0.11) * 3 + Math.sin(x * 0.047 + 1) * 5
  }
  /** 水位＋浪頭在這裡把水面抬高多少（和著色器同一條式子） */
  lift(x: number, z: number) {
    if (this.sk <= 0) return this.level
    const front = this.front(x), s = (front - z) / this.sw
    // 斷橋：峰谷相隔約 31 m，高差 12%。河岸外側才收低，浪後保留整片高水位。
    const gain = this.channel === null ? 1 : smooth(54, 36, Math.abs(x - this.channel)) * (1 + .04 * (front - this.sz))
    const a = s < 0 ? Math.exp(-s * s * 9) : 0.52 + 0.48 * Math.exp(-s * 0.55)
    return this.level + this.sh * this.sk * gain * a
  }
  /** 海：沒有河 */ still() { this.channel = null; this.level = this.fx = this.fz = this.flow = this.sk = 0 }
  set(hs: number, lp: number, dir: number, seed = 5) {
    const r = rng(seed), ratio = [1.55, 1.22, 1, 0.81, 0.63, 0.47, 0.35, 0.25, 0.175, 0.12], w = [0.35, 0.75, 1, 0.82, 0.6, 0.42, 0.3, 0.21, 0.15, 0.1]
    if(hs>=4)w.splice(6,4,.2,.1,.045,.02)
    this.windX = Math.sin(dir); this.windZ = Math.cos(dir)
    let e = 0; for (const a of w) e += a * a / 2
    const s = hs / (4 * Math.sqrt(e)); let steep = 0
    for (let i = 0; i < NW; i++) {
      const L = lp * ratio[i] * (0.94 + 0.12 * r()), k = 2 * Math.PI / L, spread = (0.25 + 0.75 * i / NW) * 1.15
      const a = dir + (r() * 2 - 1) * spread, amp = s * w[i]; steep += amp * k
      this.A.splice(i * 4, 4, Math.sin(a), Math.cos(a), k, amp); this.base[i] = amp
      this.B.splice(i * 4, 4, Math.sqrt(9.81 * k), r() * 6.2832, 0, L)
    }
    const q = Math.min(1, 0.92 / steep); for (let i = 0; i < NW; i++) this.B[i * 4 + 2] = q
    this.hs = hs
  }
  /** 平滑改變浪高（任務中風浪漸強） */
  scale(hs: number) { const f = hs / this.hs; for (let i = 0; i < NW; i++) this.A[i * 4 + 3] *= f; this.hs = hs }
  /** 在世界座標 (x,z) 的浪高與狀態 */
  sample(x: number, z: number, o: WaveSample = { h: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0, jac: 1 }) {
    const { A, B, time: t } = this; let x0 = x, z0 = z
    for (let it = 0; it < 3; it++) { let sx = 0, sz = 0; for (let i = 0; i < NW; i++) { const j = i * 4, th = A[j + 2] * (A[j] * x0 + A[j + 1] * z0) - B[j] * t + B[j + 1], s = Math.sin(th) * B[j + 2] * A[j + 3]; sx += A[j] * s; sz += A[j + 1] * s } x0 = x + sx; z0 = z + sz }
    let h = 0, xx = 1, zz = 1, xz = 0, yx = 0, yz = 0, vx = 0, vy = 0, vz = 0
    for (let i = 0; i < NW; i++) {
      const j = i * 4, dx = A[j], dz = A[j + 1], k = A[j + 2], a = A[j + 3], q = B[j + 2], om = B[j], th = k * (dx * x0 + dz * z0) - om * t + B[j + 1], c = Math.cos(th), s = Math.sin(th)
      h += a * c; const w = q * a * k * c; xx -= w * dx * dx; zz -= w * dz * dz; xz -= w * dx * dz
      yx -= a * k * dx * s; yz -= a * k * dz * s; vy += a * om * s; vx += dx * q * a * om * c; vz += dz * q * a * om * c
    }
    // n = Tz × Tx（代數外積）
    const nx = xz * yz - yx * zz, ny = zz * xx - xz * xz, nz = yx * xz - xx * yz, l = Math.hypot(nx, ny, nz) || 1
    o.h = h + this.lift(x, z); o.nx = nx / l; o.ny = ny / l; o.nz = nz / l; o.vx = vx; o.vy = vy; o.vz = vz; o.jac = xx * zz - xz * xz
    return o
  }
  /** 只要高度（船的起伏、水花）：不算法線和水流，省一半 */
  height(x: number, z: number) {
    const { A, B, time: t } = this; let x0 = x, z0 = z, h = 0
    for (let it = 0; it < 3; it++) { let sx = 0, sz = 0; for (let j = 0; j < NW * 4; j += 4) { const s = Math.sin(A[j + 2] * (A[j] * x0 + A[j + 1] * z0) - B[j] * t + B[j + 1]) * B[j + 2] * A[j + 3]; sx += A[j] * s; sz += A[j + 1] * s } x0 = x + sx; z0 = z + sz }
    for (let j = 0; j < NW * 4; j += 4) h += A[j + 3] * Math.cos(A[j + 2] * (A[j] * x0 + A[j + 1] * z0) - B[j] * t + B[j + 1]); return h + this.lift(x, z)
  }
}
