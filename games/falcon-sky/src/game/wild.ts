import * as THREE from 'three'
import { clamp, damp, lerp, rng, smooth, wrapPi, hyp } from '../core/math'
import { surfaceAt, topAt, world } from '../world/terrain'
import { BEAM, CITY, wallAt } from '../world/towers'
import type { Ring } from './ring'
import { roofAt } from '../world/trees'
import type { Falcon } from './flight'
import { Flock, Pigeon, steer } from './ai'

const V3 = THREE.Vector3, a = new V3(), b = new V3(), c = new V3()
type Emit = (e: string, d?: any) => void
export const bare = (id: number): Pigeon => ({ id, k: 'pigeon', p: new V3(), v: new V3(0, 0, 10), slot: new V3(), r: [0, 0, 0], st: 'gone', phase: 0, bank: 0, limp: 0, alert: 0, jink: 0, jv: 1, cool: 0, t: 0, hide: true, spin: 0 })

/** 貼樹冠追獵的對手：一隻林鴿沿河谷左右擺過林緣，被咬住就會累 */
export class Runner {
  q = bare(100); on = false; run = false; wind = 1; close = 0; lost = 0; i = 0; path: number[][] = []; private r = rng(7)
  /** 離 from 最近的河段開始，往上游飛；seed 決定左右擺動 */
  spawn(from: THREE.Vector3, seed: number, reach: number) {
    this.r = rng(seed + 1); const R = world.river, ph = this.r() * 6.28; let k = 0, bd = 1e9
    R.forEach((p, i) => { if (p[0] < -1000 || p[0] > 900) return; const d = hyp(p[0] - from.x, p[1] - from.z); if (d < bd) { bd = d; k = i } })
    const dir = R[k][0] < -200 ? 1 : -1; this.path = []; let i = k, s = dir
    for (let n = 0; n < 46; n++) {
      const p = R[clamp(i, 1, R.length - 2)], q = R[clamp(i + 1, 1, R.length - 1)], o = R[clamp(i - 1, 0, R.length - 2)], tx = q[0] - o[0], tz = q[1] - o[1], l = hyp(tx, tz) || 1, w = Math.sin(n * .85 + ph) * (78 + 46 * Math.sin(n * .31 + ph * 2))
      this.path.push([p[0] - tz / l * w, p[1] + tx / l * w]); i += s * 3
      if (p[0] < -1050 && s < 0 || p[0] > 1000 && s > 0 || hyp(p[0] - world.nest[0], p[1] - world.nest[2]) > reach && s > 0 && p[0] > -600) s = -s
    }
    this.city = false; const q = this.q; q.p.set(this.path[0][0], surfaceAt(this.path[0][0], this.path[0][1]) + 22, this.path[0][1]); q.v.set(this.path[1][0] - this.path[0][0], 0, this.path[1][1] - this.path[0][1]).setLength(12); q.st = 'run'; q.hide = false; q.limp = q.jink = 0; q.cool = 1.5; q.t = 0; this.i = 1; this.on = true; this.run = false; this.wind = 1; this.lost = this.close = 0
  }
  /** 城市裡：沿著街道飛，隔兩三個路口就急轉 */ city = false; private fi = 0
  /** 追的人該飛向哪個街角；已經在同一條街上就直接對著牠 */
  lead(p: THREE.Vector3): number[] {
    const P = this.path, last = Math.min(this.i, P.length - 1); let g = P[this.fi], d = hyp(g[0] - p.x, g[1] - p.z); while (this.fi < last && d < 24) { g = P[++this.fi]; d = hyp(g[0] - p.x, g[1] - p.z) }
    if (d > 130) { let b = d; for (let k = Math.max(0, last - 5); k <= last; k++) { const e = hyp(P[k][0] - p.x, P[k][1] - p.z); if (e < b) { b = e; this.fi = k } } g = P[this.fi] }
    if (this.fi >= last || this.seen(p)) { this.at2[0] = this.q.p.x; this.at2[1] = this.q.p.z; return this.at2 } return g
  }
  private at2 = [0, 0]
  /** 中間有沒有樓擋著 */
  seen(p: THREE.Vector3) { const q = this.q.p, n = Math.ceil(p.distanceTo(q) / 9); for (let k = 1; k < n; k++) { const t = k / n; if (wallAt(p.x + (q.x - p.x) * t, p.y + (q.y - p.y) * t, p.z + (q.z - p.z) * t, 1.2).deep > 0) return false } return true }
  spawnCity(seed: number) {
    this.r = rng(seed * 7 + 3); this.path = []; const X = (k: number) => CITY.ox + k * CITY.bx, Z = (m: number) => CITY.oz + m * CITY.bz; let k = 1, m = 3, dk = 0, dm = 1
    for (let n = 0; n < 60;) { const run = 2 + Math.floor(this.r() * 2); for (let j = 0; j < run && n < 60; j++, n++) { this.path.push([X(k), Z(m), 34 + 17 * Math.sin(n * .7 + seed)]); k += dk; m += dm; if (k < -4 || k > 6 || m < 1 || m > 12) { k = clamp(k, -4, 6); m = clamp(m, 1, 12); break } } const t = dk ? 0 : 1, sg = (t ? k < -2 ? 1 : k > 4 ? -1 : 0 : m < 3 ? 1 : m > 10 ? -1 : 0) || (this.r() < .5 ? -1 : 1); dk = t ? sg : 0; dm = t ? 0 : sg }
    const q = this.q, p = this.path; q.p.set(p[0][0], p[0][2], p[0][1]); q.v.set(0, 0, 12); q.st = 'run'; q.hide = false; q.limp = q.jink = 0; q.cool = 1.5; q.t = 0; this.i = 1; this.fi = 0; this.on = this.city = true; this.run = false; this.wind = 1; this.lost = this.close = 0
  }
  off() { this.on = this.run = false; if (this.q.st === 'run') { this.q.hide = true; this.q.st = 'gone' } }
  /** 追的人還沒衝刺過：不會累，也不讓人滑翔著就撞上 */ shy = false; /** 追了很久都追不到：牠慢慢累下來（0–1） */ give = 0
  get tired() { return this.wind <= 0 }
  step(dt: number, f: Falcon, emit: Emit) {
    const q = this.q; if (!this.on || q.st !== 'run') return
    q.t += dt; const d = q.p.distanceTo(f.pos)
    if (!this.run) {   // 停在河灣上空兜圈子，被靠近才驚起
      const w = q.t * .55, o = this.path[0]; c.set(o[0] + Math.cos(w) * 30, 0, o[1] + Math.sin(w) * 30); if (this.city) { c.set(o[0], 0, o[1] + Math.sin(w) * 26); c.y = o[2] } else c.y = surfaceAt(c.x, c.z) + 24; q.bank = damp(q.bank, steer(q.p, q.v, c, 11, 1.2, 8, dt), 6, dt); q.phase += dt * 3.4
      if (d < 135) { this.run = true; q.t = 0; emit('flush') } return
    }
    const g = this.path[this.i], T = this.city; if (hyp(g[0] - q.p.x, g[1] - q.p.z) < (T ? 17 : 42)) this.i = (this.i + 1) % this.path.length
    // 沿路徑左右穿梭；高度貼著前方樹冠
    const wv = (Math.sin(q.t * 1.5) * 9 + Math.sin(q.t * .67 + 2) * 8) * (T ? .16 : 1); c.set(g[0] - q.p.x, 0, g[1] - q.p.z).normalize(); const px = -c.z, pz = c.x; c.multiplyScalar(34).add(q.p); c.x += px * wv; c.z += pz * wv
    const hv = hyp(q.v.x, q.v.z) || 1, ax = q.v.x / hv, az = q.v.z / hv
    if (T) { c.set(g[0], g[2], g[1]); c.x += px * wv; c.z += pz * wv } else c.y = Math.max(roofAt(q.p.x + ax * 10, q.p.z + az * 10), roofAt(q.p.x + ax * 26, q.p.z + az * 26), roofAt(q.p.x + ax * 42, q.p.z + az * 42) - 3) + (this.tired ? 6.5 : 5.5)
    this.close = damp(this.close, smooth(46, 12, d), 4, dt)
    this.wind = clamp(this.wind + dt * (d < 46 ? -(.014 + .056 * smooth(46, 10, d)) : .010) - dt * .04 * this.give, this.shy ? .3 : 0); if (this.wind <= 0 && q.alert < 1) { q.alert = 1; emit('runnerTired') }
    const sp = this.tired ? 17.5 - 6 * this.give : (T ? 21.5 : 26.2) + clamp((30 - d) * .17, 0, 3.4) - clamp((d - 55) * .09, 0, this.city ? 11 : 7) + (this.shy ? clamp((24 - d) * 1.1, 0, 18) : 0)
    q.cool -= dt; q.jink = Math.max(0, q.jink - dt)
    if (!this.tired && d < 15 && q.cool <= 0) { q.jink = .5; q.jv = this.r() < .5 ? -1 : 1; q.cool = 2.7 + this.r(); emit('jink', q) }
    const bk = steer(q.p, q.v, c, sp, T ? 2.1 : 1.35, 10, dt); if (q.jink > 0 && !T) { const s = q.v.length(); b.set(-q.v.z, 0, q.v.x).normalize().multiplyScalar(q.jv * 34 * dt); q.v.add(b).setLength(s) }
    q.bank = damp(q.bank, q.jink > 0 ? q.jv * 1.3 : bk, 8, dt); q.phase += dt * (this.tired ? 4.2 : 6.4)
    const s = surfaceAt(q.p.x, q.p.z) + 3; if (q.p.y < s) { q.p.y = s; q.v.y = Math.max(q.v.y, 2) }
    this.lost = d > 210 ? this.lost + dt : Math.max(0, this.lost - dt * 2)
  }
}

/** 椋鳥群：每隻鳥跟著群心、慢半拍，再加上被獵隼推開的位移。幾百隻只要很少的運算 */
export class Murmur {
  /** 卡很久的人：不用那麼快、也不用那麼正中央 */ soft = 0; on = false; readonly n = 1900; c = new V3(); v = new V3(); base = new V3(); t = 0; cool = 0; splits = 0; dense = 0
  p = new Float32Array(this.n * 3); d = new Float32Array(this.n * 3); private s = new Float32Array(this.n * 4); private o = new Float32Array(this.n * 3); private ov = new Float32Array(this.n * 3); private q = new V3(); private B = new Float32Array(28 * 7)   // 28 組共用的中心與形狀，省掉大半三角函數
  private readonly offsets = new Float64Array(this.n * 4)
  private readonly angles = new Float64Array(28 * 4)
  private readonly groups = new Uint8Array(this.n)
  constructor() { const r = rng(77); for (let i = 0; i < this.n; i++) { const u = r() * 2 - 1, w = r() * 6.283, R = Math.pow(r(), .62), h = Math.sqrt(1 - u * u); this.s.set([h * Math.cos(w) * R, u * R, h * Math.sin(w) * R, r()], i * 4) }
    // 每隻鳥在群內的相位不變。旋轉、起伏只更新 28 個群心，再用和角公式合成。
    for (let i = 0; i < this.n; i++) {
      const m = i * 4, x = this.s[m]
      this.groups[i] = Math.min(27, this.s[m + 3] * 28 | 0)
      this.offsets[m] = Math.cos(x * .9); this.offsets[m + 1] = Math.sin(x * .9)
      this.offsets[m + 2] = Math.cos(x * 3); this.offsets[m + 3] = Math.sin(x * 3)
    }
  }
  /** 平常自己飛；herd：被你趕著走的水鳥；beam：困在光柱裡、會跟著你走的候鳥；away：自己往南飛 */ mode: 'free' | 'herd' | 'beam' | 'away' = 'free'; amp = 1; /** 希望牠們去的地方（幫忙時會自己偏過去） */ goal: THREE.Vector3 | null = null; private bv = new V3()
  /** 每格只仔細算一半的鳥，另一半照上一次的速度直直往前；差不到一公分，省一半三角函數 */ private half = -1; private pd = 0; private w = new Float32Array(this.n * 3)
  spawn(x: number, z: number) { this.half = -1; this.w.fill(0); this.mode = 'free'; this.amp = 1; this.goal = null; this.base.set(x, surfaceAt(x, z) + 100, z); this.on = true; this.t = 0; this.cool = 2; this.splits = 0; this.o.fill(0); this.ov.fill(0); this.at(0, this.c); this.step(.001, null) }
  private at(t: number, out: THREE.Vector3) { const A = this.amp; return out.set(this.base.x + (Math.sin(t * .15) * 105 + Math.sin(t * .23 + 1) * 30) * A, this.base.y + Math.sin(t * .19) * 15 * A, this.base.z + (Math.cos(t * .13) * 92 + Math.sin(t * .29) * 24) * A) }
  /** 水鳥：貼著水面聚成一大片，你從哪邊飛近，牠們就往另一邊移 */
  herd(x: number, z: number) { this.spawn(x, z); this.mode = 'herd'; this.amp = .2; this.base.y = 30; this.cool = 1e9; this.bv.set(0, 0, 0) }
  private push(dt: number, f: Falcon) {
    const c = this.c, dx = c.x - f.pos.x, dz = c.z - f.pos.z, d = hyp(dx, dz) || 1, k = smooth(125, 48, d) * smooth(120, 55, f.pos.y - c.y); let ax = dx / d, az = dz / d; const g = this.goal
    if (g) { const gx = g.x - c.x, gz = g.z - c.z, l = hyp(gx, gz) || 1, o = smooth(-.1, .5, (ax * gx + az * gz) / l) * (.8 + this.soft); ax += gx / l * o; az += gz / l * o; const m = hyp(ax, az) || 1; ax /= m; az /= m }   // 你在大致對的那一側，牠們就順著往孩子那邊去
    let vx = ax * k * 21, vz = az * k * 21
    if (g) { const gx = g.x - c.x, gz = g.z - c.z, l = hyp(gx, gz) || 1, h = (.12 + this.soft + .75 * smooth(230, 110, l)) * 11 * (k + .15); /* 孩子從另一邊包過來，越近越收得攏 */ vx += gx / l * h; vz += gz / l * h }
    { const ox = -330 - c.x, oz = 430 - c.z, o = hyp(ox, oz), w = smooth(560, 760, o) * 24; vx += ox / (o || 1) * w; vz += oz / (o || 1) * w }
    const e = 1 - Math.exp(-1.5 * dt); this.bv.x += (vx - this.bv.x) * e; this.bv.z += (vz - this.bv.z) * e; this.base.x += this.bv.x * dt; this.base.z += this.bv.z * dt; this.base.y = damp(this.base.y, 27 + 9 * k, 1, dt)
  }
  step(dt: number, f: Falcon | null, emit?: Emit, canSplit = true) {
    if (!this.on) return
    if (this.mode === 'herd' && f) this.push(dt, f)
    this.t += dt; this.cool = Math.max(0, this.cool - dt); const T = this.t; this.at(T - .75, this.v).sub(this.at(T - .85, this.c)).multiplyScalar(10)
    let near = 0; const k = f ? smooth(9, 32, f.speed) : 0, fx = f ? f.pos.x : 1e6, fy = f ? f.pos.y : 1e6, fz = f ? f.pos.z : 1e6, vx = f ? f.vel.x : 0, vy = f ? f.vel.y : 0, vz = f ? f.vel.z : 0, all = this.half < 0, side = this.half = all ? 0 : 1 - this.half, W = this.w, pd = all ? 0 : this.pd, dT = dt + pd, ix = 1 / Math.max(dT, .001), e1 = Math.exp(-1.3 * dT); this.pd = dt
    const angles = this.angles, offsets = this.offsets
    const B = this.B; for (let b = 0; b < 28; b++) { const tt = T - (b + .5) / 28 * 1.7, C = this.at(tt, this.q), o = b * 7; B[o] = C.x; B[o + 1] = C.y; B[o + 2] = C.z; B[o + 3] = 25 + 11 * Math.sin(tt * .43); B[o + 4] = 9 + 6 * Math.sin(tt * .57 + 1); B[o + 5] = 17 + 8 * Math.sin(tt * .39 + 2); B[o + 6] = tt
      const a = b * 4, phase = B[o + 6]
      angles[a] = Math.cos(phase * .33); angles[a + 1] = Math.sin(phase * .33)
      angles[a + 2] = Math.cos(phase * 1.7); angles[a + 3] = Math.sin(phase * 1.7)
    }
    for (let i = 0; i < this.n; i++) {
      const j = i * 3; if (!all && (i & 1) !== side) { this.p[j] += W[j] * dt; this.p[j + 1] += W[j + 1] * dt; this.p[j + 2] += W[j + 2] * dt; continue }
      const m = i * 4, group = this.groups[i], o = group * 7, a = group * 4
      const cw = angles[a] * offsets[m] - angles[a + 1] * offsets[m + 1]
      const sw = angles[a + 1] * offsets[m] + angles[a] * offsets[m + 1]
      const X = this.s[m] * B[o + 3], Z = this.s[m + 2] * B[o + 5]
      const Y = this.s[m + 1] * B[o + 4] + (angles[a + 2] * offsets[m + 3] + angles[a + 3] * offsets[m + 2]) * 6
      const px = B[o] + X * cw - Z * sw + this.o[j], py = B[o + 1] + Y + this.o[j + 1], pz = B[o + 2] + X * sw + Z * cw + this.o[j + 2], dx = px - fx, dy = py - fy, dz = pz - fz, dd = dx * dx + dy * dy + dz * dz
      if (dd < 1156) { const l = Math.sqrt(dd) + .1, g = (1 - l / 34) * (60 + 150 * k) * dT; this.ov[j] += (dx / l + vx * .012) * g; this.ov[j + 1] += (dy / l * .8 + vy * .006) * g; this.ov[j + 2] += (dz / l + vz * .012) * g }
      const ax = dx - this.o[j], ay = dy - this.o[j + 1], az = dz - this.o[j + 2]; if (ax * ax + ay * ay + az * az < 324) near++   // 用還沒讓開的位置算，衝進中央就一定算數
      for (let u = 0; u < 3; u++) { this.ov[j + u] = (this.ov[j + u] - this.o[j + u] * .75 * dT) * e1; this.o[j + u] += this.ov[j + u] * dT }
      const nx = (px - this.p[j] + W[j] * pd) * ix, ny = (py - this.p[j + 1] + W[j + 1] * pd) * ix, nz = (pz - this.p[j + 2] + W[j + 2] * pd) * ix, l = Math.sqrt(nx * nx + ny * ny + nz * nz), ok = l < 160 ? 1 : 0; if (l > 1 && l < 120) { this.d[j] += (nx / l - this.d[j]) * .36; this.d[j + 1] += (ny / l - this.d[j + 1]) * .36; this.d[j + 2] += (nz / l - this.d[j + 2]) * .36 } W[j] = nx * ok; W[j + 1] = ny * ok; W[j + 2] = nz * ok
      this.p[j] = px; this.p[j + 1] = py; this.p[j + 2] = pz
    }
    if (!all) near *= 2; this.dense = near
    if (canSplit && f && emit && this.mode === 'free' && near > 110 - 75 * this.soft && f.speed > 25 - 12 * this.soft && this.cool <= 0) { this.cool = 7; this.splits++; emit('split', near) }
  }
  // ---------- 光柱裡的候鳥 ----------
  /** 每隻鳥跟上你的程度；你飛過的路，牠們一隻接一隻照著飛 */ private j = new Float32Array(this.n); private H = new Float32Array(3 * 200); private hi = 0; private ht = 0; private rk = 0; private go = new V3(); private fv = new V3(); /** 已經跟著你的比例 */ joined = 0
  trap(f: Falcon, all = false) { this.spawn(BEAM.x, BEAM.z); this.mode = 'beam'; this.half = -1; this.w.fill(0); this.j.fill(all ? 1 : 0); this.joined = this.rk = this.hi = this.ht = 0; for (let i = 0; i < 200; i++) f.pos.toArray(this.H, i * 3); this.go.set(0, 0, 0); this.fv.copy(f.vel) }
  swirl(dt: number, f: Falcon, ring: Ring, gather: number) {
    if (!this.on) return   // 換到沒有鳥群的章節後，不要替看不到的上千隻繼續算
    this.t += dt; const T = this.t, H = this.H, n = this.n; if ((this.ht += dt) > .04) { this.ht = 0; this.hi = (this.hi + 1) % 200; f.pos.toArray(H, this.hi * 3) } this.rk = damp(this.rk, ring.on ? 1 : 0, 1.6, dt); if (this.mode === 'away') this.go.addScaledVector(b.set(-.25, .05, 1), 24 * dt)
    const all = this.half < 0, side = this.half = all ? 0 : 1 - this.half, W = this.w, pd = all ? 0 : this.pd, dT = dt + pd, ix = 1 / Math.max(dT, .001), R = this.rk, cx = ring.on ? ring.c.x : f.pos.x, cz = ring.on ? ring.c.z : f.pos.z, G = this.go, F = this.fv.lerp(f.vel, 1 - Math.exp(-1.6 * dt)), fl = hyp(F.x, F.z) || 1, rx = -F.z / fl, rz = F.x / fl; let sum = 0; this.pd = dt
    for (let i = 0; i < n; i++) {
      const k3 = i * 3; if (!all && (i & 1) !== side) { this.p[k3] += W[k3] * dt; this.p[k3 + 1] += W[k3 + 1] * dt; this.p[k3 + 2] += W[k3 + 2] * dt; sum += this.j[i]; continue }
      const m = i * 4, r = this.s[m + 3], x = this.s[m], y = this.s[m + 1], z = this.s[m + 2], J = this.j[i] = clamp(this.j[i] + (r < gather ? dT * .45 : -dT * .2)), k = J * J * (3 - 2 * J); sum += J
      const w = x * 3.2 + T * (.34 + .4 * r), Rb = 15 + 44 * Math.abs(z), bx = BEAM.x + Math.cos(w) * Rb, by = 292 + (y * .5 + .5) * 350 + Math.sin(T * .4 + r * 40) * 8, bz = BEAM.z + Math.sin(w) * Rb
      let px = bx, py = by, pz = bz
      if (k > 0) {   // 跟上來的：盤旋時圍著你轉，離開後排成一條長長的河
        const q = r * 1.75 - .95, back = Math.max(q, 0), fwd = Math.max(-q, 0) * 2.5, h = (this.hi - (4 + back * 170 | 0) + 400) % 200 * 3, sw = 9 + 11 * back + 9 * fwd, la = z * sw + (z < 0 ? -5.5 : 5.5) + Math.sin(T * 1.3 + r * 30) * 1.5, tx = H[h] + F.x * fwd + rx * la + x * 6 + G.x, ty = H[h + 1] + F.y * fwd + y * sw * .5 + 2.5 * fwd + 1 + G.y, tz = H[h + 2] + F.z * fwd + rz * la + x * 6 + G.z, w2 = ring.a * .6 * ring.side + r * 6.283 + i, R2 = 13 + 22 * Math.abs(x), ox = cx + Math.sin(w2) * R2, oy = f.pos.y - 3 + y * 15, oz = cz + Math.cos(w2) * R2, qx = tx + (ox - tx) * R, qy = ty + (oy - ty) * R, qz = tz + (oz - tz) * R
        px += (qx - px) * k; py += (qy - py) * k; pz += (qz - pz) * k
      }
      const nx = (px - this.p[k3] + W[k3] * pd) * ix, ny = (py - this.p[k3 + 1] + W[k3 + 1] * pd) * ix, nz = (pz - this.p[k3 + 2] + W[k3 + 2] * pd) * ix, l = Math.sqrt(nx * nx + ny * ny + nz * nz), ok = l < 160 ? 1 : 0; if (l > 1 && ok) { this.d[k3] += (nx / l - this.d[k3]) * .3; this.d[k3 + 1] += (ny / l - this.d[k3 + 1]) * .3; this.d[k3 + 2] += (nz / l - this.d[k3 + 2]) * .3 } W[k3] = nx * ok; W[k3 + 1] = ny * ok; W[k3 + 2] = nz * ok
      this.p[k3] = px; this.p[k3 + 1] = py; this.p[k3 + 2] = pz
    }
    this.joined = sum / n; this.c.set(BEAM.x, clamp(f.pos.y, 300, 600), BEAM.z)
  }
}

export type MateMode = 'off' | 'circle' | 'drive' | 'fetch' | 'bring' | 'escort'
/** 伴侶：驅趕鴿群、接走獵物、在巢上空把食物拋給你 */
export class Mate {
  p = new V3(); v = new V3(0, 0, 13); bank = 0; phase = 0; flap = 0; tuck = 0; talons = 0; mode: MateMode = 'off'; t = 0; has: Pigeon | null = null; hold = 0; soft = 0; private at = new V3(); private ang = 0
  spawn(p: THREE.Vector3, mode: MateMode = 'circle') { this.p.copy(p); this.v.set(0, 0, 13); this.at.copy(p); this.mode = mode; this.t = 0; this.has = null; this.hold = 0 }
  inRange = false
  set(m: MateMode) { this.inRange = false; this.mode = m; this.t = 0; this.hold = 0 }
  step(dt: number, f: Falcon, flock: Flock, fallen: Pigeon | null, home: THREE.Vector3, emit: Emit, canPass = true, learning = false) {
    if (this.mode === 'off') return
    this.t += dt; let sp = 14, turn = 1.1, flap = 0; const to = c
    switch (this.mode) {
      case 'circle': this.ang += dt * .32; to.set(this.at.x + Math.cos(this.ang) * 44, this.at.y + Math.sin(this.t * .4) * 4, this.at.z + Math.sin(this.ang) * 44); break
      case 'escort': { const h = Math.atan2(f.air.x, f.air.z); to.set(f.pos.x + Math.cos(h) * 9 + Math.sin(h) * 5, f.pos.y + 2.5, f.pos.z - Math.sin(h) * 9 + Math.cos(h) * 5); const d = to.distanceTo(this.p); sp = clamp(f.speed + (d - 6) * .5, 11, 62); turn = 1.8; flap = d > 20 ? 1 : .3; break }
      case 'drive': {   // 從鴿群下方衝上來，把牠們趕散
        const d = this.p.distanceTo(flock.c); to.copy(flock.c).addScaledVector(flock.cv, clamp(d / 30, 0, 3)).setY(flock.c.y - (d > 60 ? 16 : 0)); sp = d > 60 ? 50 : 32; turn = 1.9; flap = 1
        if (d < 24 || this.t > 16) { const L = flock.drive(this.p); emit('driven', L); this.at.copy(this.p).setY(Math.max(this.p.y, surfaceAt(this.p.x, this.p.z) + 50)); this.set('circle') } break
      }
      case 'fetch': {   // 半空中接住掉落的獵物
        if (!fallen || fallen.st === 'held' || fallen.st === 'gone') { this.at.copy(this.p); this.set('circle'); break }
        const d = this.p.distanceTo(fallen.p); to.copy(fallen.p).addScaledVector(fallen.v, clamp(d / 40, 0, 1.6)); if (fallen.st === 'down') to.y += .4; sp = lerp(16, 46, smooth(8, 120, d)); turn = 2.6; flap = 1
        if (d < 2.6 || d < 10 && fallen.st === 'down' /* 伴侶避地高度 7 公尺，仍要夠得著地面 */) { fallen.st = 'held'; fallen.limp = 1; this.has = fallen; this.set('bring'); emit('mateHas') } break
      }
      case 'bring': {   // 帶到巢外的空中慢慢兜，等你飛到下方
        const A = home; this.ang += dt * .23; to.set(A.x - 120 + Math.cos(this.ang) * 95, A.y + 62, A.z + 40 + Math.sin(this.ang) * 95); const far = this.p.distanceTo(to); sp = far > 160 ? 21 : 13.5; flap = .5
        const d = this.p.distanceTo(f.pos), dy = this.p.y - f.pos.y, ok = this.has && d < 24 + 16 * this.soft && dy > .5 && dy < 18 + 12 * this.soft && !f.perched
        this.inRange = !!ok; this.hold = ok && canPass ? Math.min(.82, this.hold + dt) : learning ? 0 : Math.max(0, this.hold - dt * .7)
        if (ok && canPass && this.hold >= .8 && this.has) { const h = this.has; h.st = 'fall'; h.t = 0; h.v.copy(this.v).multiplyScalar(.9); h.v.y = 1; this.has = null; emit('passDrop', h); this.at.copy(this.p); this.set('circle') } break
      }
    }
    const g = surfaceAt(to.x, to.z) + 7; if (to.y < g) to.y = g
    this.bank = damp(this.bank, steer(this.p, this.v, to, sp, turn, this.mode === 'escort' ? 22 : 14, dt), 6, dt); const s = surfaceAt(this.p.x, this.p.z) + 3; if (this.p.y < s) { this.p.y = s; this.v.y = Math.max(this.v.y, 3) }
    this.flap = damp(this.flap, Math.max(flap, this.v.y > 1.5 ? .8 : 0), 4, dt); this.phase += dt * lerp(8, 29, this.flap); this.tuck = damp(this.tuck, this.v.y < -11 ? .8 : 0, 4, dt); this.talons = damp(this.talons, this.mode === 'fetch' && fallen && this.p.distanceTo(fallen.p) < 14 ? 1 : this.has ? .2 : 0, 6, dt)
    if (this.has) { this.has.p.copy(this.p); this.has.p.y -= .25; this.has.v.copy(this.v) }
  }
}

export interface Kid { p: THREE.Vector3; v: THREE.Vector3; bank: number; phase: number; flap: number; st: 'follow' | 'catch' | 'eat' | 'wait' | 'off'; t: number; /** 飛海的體力 0..1 */ e: number; has: Pigeon | null; fed: boolean; id: number }
/** 離巢後跟著飛的幼鳥：還飛不穩，會追著掉下來的獵物練習空中接食 */
export class Kids {
  birds: Kid[] = [0, 1, 2].map(id => ({ p: new V3(), v: new V3(0, 0, 13), bank: 0, phase: id * 2, flap: 0, st: 'off', t: 0, has: null, fed: false, id, e: 1 }))
  get n() { let n = 0; for (const k of this.birds) if (k.st !== 'off') n++; return n }
  off() { this.target = this.pick = null; for (const k of this.birds) { k.st = 'off'; k.has = null; k.fed = false } }
  /** 還有幾隻沒學會 */ get left() { let n = 0; for (const k of this.birds) if (k.st !== 'off' && !k.fed) n++; return n }
  spawn(n: number, p: THREE.Vector3) { this.off(); for (const k of this.birds) if (k.id < n) { k.st = 'follow'; k.t = 0; k.e = 1; k.p.copy(p).add(a.set(-8 - k.id * 7, 3 + k.id * 2, (k.id - 1) * 9)); k.v.set(-8, 0, -9) } }
  learner(p: THREE.Vector3) {
    let best: Kid | null = null, dist = Infinity
    for (const k of this.birds) if (k.st === 'follow' && !k.fed) {
      const d = k.p.distanceToSquared(p)
      if (d < dist) { best = k; dist = d }
    }
    return best
  }
  /** 在哪裡等你 */ post: THREE.Vector3 | null = null
  step(dt: number, t: number, f: Falcon, fallen: Pigeon | null, home: THREE.Vector3, emit: Emit, ring: Ring | null = null) {
    for (const k of this.birds) {
      if (k.st === 'off') continue
      k.t += dt; let sp = 14, turn = 1.4, flap = .3; const to = c
      if (ring?.on && k.st === 'follow') {   // 跟著你一起盤旋
        const w = ring.a + ring.side * (1.5 + k.id * 1.35), R = ring.r + 1.6 + k.id * 1.3, y = f.pos.y - 1.4 - k.id * 1.7 + Math.sin(t * .7 + k.id * 2); to.set(ring.c.x + Math.sin(w) * R, y, ring.c.z + Math.cos(w) * R); const d = to.distanceTo(k.p), e = 1 - Math.exp(-(d > 14 ? 1.3 : 3.4) * dt), ox = k.p.x, oy = k.p.y, oz = k.p.z; k.p.lerp(to, e)
        a.set(k.p.x - ox, k.p.y - oy, k.p.z - oz).divideScalar(Math.max(dt, 1e-4)); if (a.lengthSq() > 4) k.v.lerp(a, 1 - Math.exp(-7 * dt)); k.bank = damp(k.bank, ring.side * .6, 4, dt); k.flap = damp(k.flap, d > 16 ? .8 : 0, 4, dt); k.phase += dt * lerp(8, 28, k.flap); if (k.has) { k.has.p.copy(k.p); k.has.p.y -= .22 } continue
      }
      if (k.st === 'wait' && this.post) { const w = t * .5 + k.id * 2.1; to.set(this.post.x + Math.cos(w) * (13 + k.id * 3), this.post.y + k.id * 2.5, this.post.z + Math.sin(w) * (13 + k.id * 3)); sp = 12.5; turn = 1.6; flap = .3 }
      else if (k.st === 'follow') {
        const h = Math.atan2(f.air.x, f.air.z), sd = [-1, 1, -1.6][k.id] * (8 + 2.5 * Math.sin(t * .5 + k.id)), bk = 11 + k.id * 6; to.set(f.pos.x + Math.cos(h) * sd - Math.sin(h) * bk, f.pos.y + 1.5 + Math.sin(t * .8 + k.id * 2) * 2, f.pos.z - Math.sin(h) * sd - Math.cos(h) * bk)
        const d = to.distanceTo(k.p); sp = clamp((f.perched ? 12 : f.speed) + (d - 8) * .4, 10, 48); turn = 1.7; flap = d > 12 || f.vel.y > 1 ? 1 : .35
        if (fallen && fallen.st === 'fall' && !k.fed && fallen === this.target && k === this.pick) { k.st = 'catch'; k.t = 0; emit('kidGo', k) }
      } else if (k.st === 'catch') {
        const q = this.target; if (!q || q.st !== 'fall') { k.st = 'follow'; k.t = 0; this.target = null; emit('kidMiss', k); continue }
        const d = k.p.distanceTo(q.p); to.copy(q.p).addScaledVector(q.v, clamp(d / 26, 0, 1.4)); to.x += Math.sin(t * 3 + k.id) * clamp(d * .10, 0, 3); sp = k.t < 1 ? 13 : 24; turn = 2.1; flap = 1
        if (d < 2.2) { q.st = 'held'; q.limp = 1; k.has = q; k.st = 'eat'; k.t = 0; k.fed = true; this.target = null; emit('kidCatch', k) }
      } else { to.set(home.x - 30, home.y + 26, home.z + 24); sp = 15; flap = .8; if (k.p.distanceTo(to) < 45 || k.t > 45) { if (k.has) { k.has.st = 'gone'; k.has.hide = true; k.has.t = 0; k.has = null } k.st = 'follow'; k.t = 0 } }
      const g = topAt(to.x, to.z) + 9; if (to.y < g) to.y = g
      const wob = Math.sin(t * 1.9 + k.id * 2.1) * .16; k.bank = damp(k.bank, steer(k.p, k.v, to, sp, turn, 15, dt) + wob, 6, dt); const s = surfaceAt(k.p.x, k.p.z) + 3; if (k.p.y < s) { k.p.y = s; k.v.y = Math.max(k.v.y, 3) }
      k.flap = damp(k.flap, flap, 4, dt); k.phase += dt * lerp(9, 30, k.flap); if (k.has) { k.has.p.copy(k.p); k.has.p.y -= .22 }
    }
  }
  target: Pigeon | null = null; pick: Kid | null = null
  /** 你放手的那一刻：離最近、還沒學會的那隻去追 */
  drop(q: Pigeon, p = q.p) { this.target = q; this.pick = this.learner(p); return this.pick }
}
void wrapPi
