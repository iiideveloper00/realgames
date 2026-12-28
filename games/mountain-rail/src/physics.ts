/** 列車動力學：鍋爐、汽缸、黏著、氣煞車、手煞車、車廂掛鉤間隙、過彎傾斜。純計算，可在 node 測試。 */
import { Path, curveLimit } from './route.ts'
import { clamp, damp, lerp } from './util.ts'
export type CarSpec = { len: number, mass: number, name: string }
export type Tune = { boiler: number, brake: number, sand: number, diesel: boolean }
const GR = 9.81; /** 齒軌上最快多快 */ export const RACK = 4.9
/** 算力用的暫存，每一步重複使用 */ const AA = new Float64Array(24), RR = new Float64Array(24)
export class Sim {
  path!: Path; facing: 1 | -1 = 1; q: number[] = []; u: number[] = []; n = 0; cars: CarSpec[] = []; cf: number[] = []; bc: number[] = []; roll: number[] = []; rv: number[] = []
  // 操作
  reg = 0; brake = 0; sand = false; whistle = 0; hand = 0; rev: 1 | -1 = 1; injector = false
  // 狀態
  P = 8; bed = .62; W = .72; fresh = 0; sandLeft = 1; slip = 0; drv = 0; drvU = 0; handHeat = 0; brakeHeat = 0; airFail = false; popping = false; blast = 0
  wet = 0; drag = 0; acc = 0; jerk = 0; impact = 0; over = 0; tune: Tune = { boiler: 0, brake: 0, sand: 0, diesel: false }; derail = false; lowWater = false; te = 0; dist = 0; burn = 1; /** 連續失敗時悄悄加一點手煞車力 */ mercy = 0; /** 起步多給的力，跑起來就慢慢收掉 */ kick = 0; /** 限速彎：太快會歪得很明顯，但不會翻 */ bend: { p: Path, a: number, b: number, v: number } | null = null
  /** 前轉向架的齒輪咬著齒軌：爬得動、滑不了、倒不回去，但是不能快 */ cog = 0; /** 開雪犁的阻力 */ snow = 0; /** 這裡最多能開多快（公尺／秒）；body＝只算車身會不會歪 */ lim(p: Path, s: number, body = false) { const l = curveLimit(p.at(p.k, s)), b = this.bend; if (!body) for (const r of p.rack) if (s > r.a - 2 && s < r.b) return Math.min(l, RACK); return b && b.p === p && s > b.a && s < b.b ? Math.min(l, b.v) : l }
  onClank: ((v: number, i: number) => void) | null = null
  private pa = 0; private slackSign: number[] = []
  setup(cars: CarSpec[], path: Path, s: number, facing: 1 | -1 = 1) {
    this.cars = cars; this.n = cars.length; this.path = path; this.facing = facing; this.q = []; let o = 0
    cars.forEach((c, i) => { if (i) o += (cars[i - 1].len + c.len) / 2 + .1; this.q.push(facing * s - o) }); const z = () => cars.map(() => 0); this.u = z(); this.cf = z(); this.bc = z(); this.roll = z(); this.rv = z(); this.slackSign = z()
    this.reg = this.brake = this.hand = this.whistle = 0; this.sand = this.injector = false; this.slip = this.drvU = this.handHeat = this.brakeHeat = 0; this.airFail = this.derail = this.lowWater = false; this.acc = this.jerk = this.over = this.drag = this.snow = this.cog = this.pa = 0; this.rev = 1; this.brake = 1; this.bc.fill(1); this.P = 8.4; this.bed = .66; this.W = .74; this.fresh = 0; this.sandLeft = 1
  }
  get s() { return this.facing * this.q[0] } get v() { return this.u[0] }
  S(out: number[] = []) { out.length = this.q.length; for (let i = 0; i < out.length; i++) out[i] = this.q[i] * this.facing; return out }
  get tail() { return this.facing * (this.q[this.n - 1] - this.cars[this.n - 1].len / 2) }
  /** 換到以相反方向定義的路徑（之字形折返） */
  flipPath(to: Path) { const L = this.path.len, f = this.facing; this.q = this.q.map(q => -f * (L - q * f)); this.facing = (-f) as 1 | -1; this.path = to }
  /** 換到共用前段的路徑 */
  swapPath(to: Path) { this.path = to }
  mu() { return (.345 - .108 * this.wet) + (this.sand && this.sandLeft > 0 ? .14 : 0) }
  coal(a = .2) { this.bed = Math.min(1.12, this.bed + a); this.fresh = Math.min(1, this.fresh + .5) }
  private airForce = new Float64Array(24)
  step(dt: number) {
    // 風缸壓力和熱衰退在 slow() 才更新，240 Hz 子步只需重算位置與相對速度。
    const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n
    const wetB = 1 - .3 * this.wet + (this.sand && this.sandLeft > 0 ? .22 : 0)
    const hand = this.hand * (1.3 + .16 * this.mercy) * (1 - this.handHeat * .82) * wetB
    for (let i = 0; i < this.n; i++) {
      this.airForce[i] = this.airFail ? 0 : this.bc[i] * 1.12 * (1 + this.tune.brake * .16) * (1 - this.brakeHeat * .45) * wetB
    }
    for (let i = 0; i < n; i++) this.sub(h, hand)
    this.slow(dt)
  }
  private sub(h: number, hand: number) {
    const { u, q, n, cars, path, facing } = this, D = this.tune.diesel, a = AA, Rs = RR
    // 牽引
    const pr = D ? 1 : clamp(this.P / 9.5, 0, 1.06), V = Math.abs(this.drvU), kk = 1 + this.kick * clamp(1 - V / 11) * clamp(1 - this.bc[0] * 2) /* 煞車踩著就不加力，煞車永遠壓得住 */, cg = this.cog ? 1.75 : 1, Fmax = (D ? 56000 : 43000) * kk * cg, pw = (D ? 7.6 : 7.4 + this.tune.boiler * .8) / cg
    const Fc = this.reg * pr * Fmax * Math.min(1, pw / Math.max(V, .1)) * (D ? 1 : clamp(1.08 - V * .018, .3, 1)), N = cars[0].mass * 1000 * GR * (D ? 1 : .88), lim = this.mu() * N * kk * (this.cog ? 5 : 1)
    let T = Fc
    if (this.slip > .02 || Fc > lim) { const grip = this.sand && this.sandLeft > 0 && Fc < lim * 1.04; /* 撒砂後車輪會重新咬住，不必先收汽門 */ T = Math.min(Fc, lim * (grip ? .85 : .7)); this.slip = Math.max(0, this.slip + (Fc - lim * .62 - (grip ? lim * .62 : Fc < lim * .76 ? lim * .4 : 0)) / 5200 * h); if (this.slip > 9) this.slip = 9; if (this.slip <= 0) this.slip = 0 }
    this.te = T
    for (let i = 0; i < n; i++) {
      const S = clamp(facing * q[i], 0, path.n - 1.001), j = S | 0, t = S - j
      const g = lerp(path.g[j], path.g[j+1], t) * facing, k = Math.abs(lerp(path.k[j], path.k[j+1], t))
      const m = cars[i].mass * 1000, sg = Math.sign(u[i]) || 0
      let F = -m * GR * g; if (i === 0) F += T * this.rev
      // 阻力與煞車：低速時不可把車往回推
      const hd = i < 2 ? hand : 0
      const R = m * (GR * (.0042 + .26 * k) + .0011 * u[i] * u[i] + this.airForce[i] + hd + (i < 3 ? this.drag : this.drag * .6) + this.snow + (this.cog && Math.abs(u[i]) > RACK + .15 ? 2.6 * (Math.abs(u[i]) - RACK) : 0))
      if (Math.abs(u[i]) >= .04) F -= sg * R
      a[i] = F; Rs[i] = R
    }
    for (let i = 0; i < n - 1; i++) {
      const L = (cars[i].len + cars[i + 1].len) / 2 + .1, d = q[i] - q[i + 1] - L, SL = .045; let f = 0, rel = u[i] - u[i + 1]
      if (d > SL) f = Math.max(0, (d - SL) * 2.4e6 + rel * 5.2e4); else if (d < -SL) f = Math.min(0, (d + SL) * 2.4e6 + rel * 5.2e4)
      const sgn = d > SL ? 1 : d < -SL ? -1 : 0; if (sgn && sgn !== this.slackSign[i]) { if (Math.abs(rel) > .05) { this.impact = Math.max(this.impact, Math.abs(rel)); this.onClank?.(Math.abs(rel), i) } this.slackSign[i] = sgn }
      this.cf[i] = f; a[i] -= f; a[i + 1] += f
    }
    // 幾乎停住時：靜摩擦要跟「含掛鉤的合力」比，否則掛鉤擠緊後會推不動
    for (let i = 0; i < n; i++) if (Math.abs(u[i]) < .04) { const R = Rs[i]; if (Math.abs(a[i]) <= R) { a[i] = 0; u[i] *= .9 } else a[i] -= Math.sign(a[i]) * R }
    for (let i = 0; i < n; i++) { const o = u[i]; u[i] += a[i] / (cars[i].mass * 1000) * h; if (o * u[i] < 0 && Math.abs(a[i]) < cars[i].mass * 400) u[i] = 0; q[i] += u[i] * h }
    if (this.cog && u[0] * facing < 0 && this.rev === facing) u.fill(0)
    const du = this.rev * this.slip + u[0]; this.drvU = du; this.drv += du / .42 * h; this.dist += u[0] * h
  }
  private slow(dt: number) {
    const { u } = this, v = Math.abs(u[0]); { const s = this.s + this.facing * this.cars[0].len * .3; this.cog = 0; for (const r of this.path.rack) if (s > r.a && s < r.b) { this.cog = 1; break } }
    for (let i = 0; i < this.n; i++) this.bc[i] = damp(this.bc[i], this.brake, (this.brake > this.bc[i] ? 2.2 : 1.7) / (1 + i * .16), dt)
    // 鍋爐
    const V = Math.abs(this.drvU); this.blast = this.reg * clamp(V / 6 + .12); const bed = Math.min(1, this.bed), heat = bed * (.32 + .75 * this.blast) * (1 - .45 * this.fresh) * (1 + this.tune.boiler * .16) * (this.bed > 1.02 ? .72 : 1)
    if (!this.tune.diesel) {
      this.bed = Math.max(.04, this.bed - dt * this.burn * (.0034 + .0088 * this.blast) * (1 - this.tune.boiler * .1)); this.fresh = Math.max(0, this.fresh - dt * .3)
      const use = this.reg * (V * .031 + .02) * (.45 + .55 * this.P / 10); this.P += dt * (heat * .42 * clamp((13 - this.P) / 4) - use - this.whistle * .05 - (this.injector ? .11 : 0) - .012); this.popping = this.popping ? this.P > 10.6 : this.P > 11.2; if (this.popping) this.P -= dt * .5; this.P = clamp(this.P, 0, 12)
      this.W = clamp(this.W - dt * (use * .016 + .0003) + (this.injector ? dt * .055 : 0), 0, 1); this.lowWater = this.W < .1; if (this.lowWater) this.P -= dt * .35
    }
    if (this.sand) this.sandLeft = Math.max(0, this.sandLeft - dt * .0165 / (1 + this.tune.sand * .8)); else this.sandLeft = Math.min(1, this.sandLeft + dt * .003)
    this.handHeat = clamp(this.handHeat + dt * (this.hand * clamp(v / 14) * .27 - (1 - this.hand) * .24 - .03)); this.brakeHeat = clamp(this.brakeHeat + dt * ((this.airFail ? 0 : this.brake * v / 14 * .035) - .02))
    // 加速度、急衝
    const A = (u[0] - this.pa) / Math.max(dt, 1e-3); this.pa = u[0]; const pj = this.acc; this.acc = damp(this.acc, A, 6, dt); this.jerk = Math.abs(this.acc - pj) / Math.max(dt, 1e-3); this.impact = Math.max(0, this.impact - dt * 2)
    // 傾斜
    this.over = 0
    for (let i = 0; i < this.n; i++) { const S = this.facing * this.q[i], k = this.path.at(this.path.k, S) * this.facing, curve = curveLimit(k), b = this.bend, l = b && b.p === this.path && S > b.a && S < b.b ? Math.min(curve, b.v) : curve, bd = l < curve - .01, r = bd ? Math.sign(k) * (u[i] / l) ** 2 : k * u[i] * u[i] / 1.75, m = Math.abs(r); this.over = Math.max(this.over, Math.abs(u[i]) / l); const t = Math.sign(r) * (.022 * Math.min(m, 1) + (m > 1.12 ? Math.min(bd ? .2 : 9, (m - 1.12) * .34) : 0)); this.rv[i] += ((t - this.roll[i]) * 14 - this.rv[i] * 4.2) * dt; this.roll[i] += this.rv[i] * dt; if (Math.abs(this.roll[i]) > .36) this.derail = true }
  }
}
