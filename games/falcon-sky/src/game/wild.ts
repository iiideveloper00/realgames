import * as THREE from 'three'
import { clamp, damp, lerp, rng, smooth, wrapPi } from '../core/math'
import { surfaceAt, world } from '../world/terrain'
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
    R.forEach((p, i) => { if (p[0] < -1000 || p[0] > 900) return; const d = Math.hypot(p[0] - from.x, p[1] - from.z); if (d < bd) { bd = d; k = i } })
    const dir = R[k][0] < -200 ? 1 : -1; this.path = []; let i = k, s = dir
    for (let n = 0; n < 46; n++) {
      const p = R[clamp(i, 1, R.length - 2)], q = R[clamp(i + 1, 1, R.length - 1)], o = R[clamp(i - 1, 0, R.length - 2)], tx = q[0] - o[0], tz = q[1] - o[1], l = Math.hypot(tx, tz) || 1, w = Math.sin(n * .85 + ph) * (78 + 46 * Math.sin(n * .31 + ph * 2))
      this.path.push([p[0] - tz / l * w, p[1] + tx / l * w]); i += s * 3
      if (p[0] < -1050 && s < 0 || p[0] > 1000 && s > 0 || Math.hypot(p[0] - world.nest[0], p[1] - world.nest[2]) > reach && s > 0 && p[0] > -600) s = -s
    }
    const q = this.q; q.p.set(this.path[0][0], surfaceAt(this.path[0][0], this.path[0][1]) + 22, this.path[0][1]); q.v.set(this.path[1][0] - this.path[0][0], 0, this.path[1][1] - this.path[0][1]).setLength(12); q.st = 'run'; q.hide = false; q.limp = q.jink = 0; q.cool = 1.5; q.t = 0; this.i = 1; this.on = true; this.run = false; this.wind = 1; this.lost = this.close = 0
  }
  off() { this.on = this.run = false; if (this.q.st === 'run') { this.q.hide = true; this.q.st = 'gone' } }
  get tired() { return this.wind <= 0 }
  step(dt: number, f: Falcon, emit: Emit) {
    const q = this.q; if (!this.on || q.st !== 'run') return
    q.t += dt; const d = q.p.distanceTo(f.pos)
    if (!this.run) {   // 停在河灣上空兜圈子，被靠近才驚起
      const w = q.t * .55, o = this.path[0]; c.set(o[0] + Math.cos(w) * 30, 0, o[1] + Math.sin(w) * 30); c.y = surfaceAt(c.x, c.z) + 24; q.bank = damp(q.bank, steer(q.p, q.v, c, 11, 1.2, 8, dt), 6, dt); q.phase += dt * 3.4
      if (d < 135) { this.run = true; q.t = 0; emit('flush') } return
    }
    const g = this.path[this.i]; if (Math.hypot(g[0] - q.p.x, g[1] - q.p.z) < 42) this.i = (this.i + 1) % this.path.length
    // 沿路徑左右穿梭；高度貼著前方樹冠
    const wv = Math.sin(q.t * 1.5) * 9 + Math.sin(q.t * .67 + 2) * 8; c.set(g[0] - q.p.x, 0, g[1] - q.p.z).normalize(); const px = -c.z, pz = c.x; c.multiplyScalar(34).add(q.p); c.x += px * wv; c.z += pz * wv
    const hv = Math.hypot(q.v.x, q.v.z) || 1, ax = q.v.x / hv, az = q.v.z / hv
    c.y = Math.max(roofAt(q.p.x + ax * 10, q.p.z + az * 10), roofAt(q.p.x + ax * 26, q.p.z + az * 26), roofAt(q.p.x + ax * 42, q.p.z + az * 42) - 3) + (this.tired ? 6.5 : 5.5)
    this.close = damp(this.close, smooth(46, 12, d), 4, dt)
    this.wind = clamp(this.wind + dt * (d < 46 ? -(.014 + .056 * smooth(46, 10, d)) : .010)); if (this.wind <= 0 && q.alert < 1) { q.alert = 1; emit('runnerTired') }
    const sp = this.tired ? 18.5 : 26.2 + clamp((30 - d) * .17, 0, 3.4) - clamp((d - 55) * .09, 0, 7)
    q.cool -= dt; q.jink = Math.max(0, q.jink - dt)
    if (!this.tired && d < 15 && q.cool <= 0) { q.jink = .5; q.jv = this.r() < .5 ? -1 : 1; q.cool = 2.7 + this.r(); emit('jink', q) }
    const bk = steer(q.p, q.v, c, sp, 1.35, 10, dt); if (q.jink > 0) { const s = q.v.length(); b.set(-q.v.z, 0, q.v.x).normalize().multiplyScalar(q.jv * 34 * dt); q.v.add(b).setLength(s) }
    q.bank = damp(q.bank, q.jink > 0 ? q.jv * 1.3 : bk, 8, dt); q.phase += dt * (this.tired ? 4.2 : 6.4)
    const s = surfaceAt(q.p.x, q.p.z) + 3; if (q.p.y < s) { q.p.y = s; q.v.y = Math.max(q.v.y, 2) }
    this.lost = d > 210 ? this.lost + dt : Math.max(0, this.lost - dt * 2)
  }
}

/** 椋鳥群：每隻鳥跟著群心、慢半拍，再加上被獵隼推開的位移。幾百隻只要很少的運算 */
export class Murmur {
  /** 卡很久的人：不用那麼快、也不用那麼正中央 */ soft = 0; on = false; readonly n = 1900; c = new V3(); v = new V3(); base = new V3(); t = 0; cool = 0; splits = 0; dense = 0
  p = new Float32Array(this.n * 3); d = new Float32Array(this.n * 3); private s = new Float32Array(this.n * 4); private o = new Float32Array(this.n * 3); private ov = new Float32Array(this.n * 3); private q = new V3(); private B = new Float32Array(28 * 7)   // 28 組共用的中心與形狀，省掉大半三角函數
  constructor() { const r = rng(77); for (let i = 0; i < this.n; i++) { const u = r() * 2 - 1, w = r() * 6.283, R = Math.pow(r(), .62), h = Math.sqrt(1 - u * u); this.s.set([h * Math.cos(w) * R, u * R, h * Math.sin(w) * R, r()], i * 4) } }
  spawn(x: number, z: number) { this.base.set(x, surfaceAt(x, z) + 100, z); this.on = true; this.t = 0; this.cool = 2; this.splits = 0; this.o.fill(0); this.ov.fill(0); this.at(0, this.c); this.step(.001, null) }
  private at(t: number, out: THREE.Vector3) { return out.set(this.base.x + Math.sin(t * .15) * 105 + Math.sin(t * .23 + 1) * 30, this.base.y + Math.sin(t * .19) * 15, this.base.z + Math.cos(t * .13) * 92 + Math.sin(t * .29) * 24) }
  step(dt: number, f: Falcon | null, emit?: Emit) {
    if (!this.on) return
    this.t += dt; this.cool = Math.max(0, this.cool - dt); const T = this.t; this.at(T - .75, this.v).sub(this.at(T - .85, this.c)).multiplyScalar(10)
    let near = 0; const k = f ? smooth(9, 32, f.speed) : 0, fx = f ? f.pos.x : 1e6, fy = f ? f.pos.y : 1e6, fz = f ? f.pos.z : 1e6, vx = f ? f.vel.x : 0, vy = f ? f.vel.y : 0, vz = f ? f.vel.z : 0, e1 = Math.exp(-1.3 * dt)
    const B = this.B; for (let b = 0; b < 28; b++) { const tt = T - (b + .5) / 28 * 1.7, C = this.at(tt, this.q), o = b * 7; B[o] = C.x; B[o + 1] = C.y; B[o + 2] = C.z; B[o + 3] = 25 + 11 * Math.sin(tt * .43); B[o + 4] = 9 + 6 * Math.sin(tt * .57 + 1); B[o + 5] = 17 + 8 * Math.sin(tt * .39 + 2); B[o + 6] = tt }
    for (let i = 0; i < this.n; i++) {
      const j = i * 3, m = i * 4, o = Math.min(27, this.s[m + 3] * 28 | 0) * 7, tt = B[o + 6]
      // 群體的形狀一直在變：拉長、壓扁、捲起
      const sx = B[o + 3], sy = B[o + 4], sz = B[o + 5], w = tt * .33 + this.s[m] * .9, cw = Math.cos(w), sw = Math.sin(w), X = this.s[m] * sx, Y = this.s[m + 1] * sy + Math.sin(this.s[m] * 3 + tt * 1.7) * 6, Z = this.s[m + 2] * sz
      const px = B[o] + X * cw - Z * sw + this.o[j], py = B[o + 1] + Y + this.o[j + 1], pz = B[o + 2] + X * sw + Z * cw + this.o[j + 2], dx = px - fx, dy = py - fy, dz = pz - fz, dd = dx * dx + dy * dy + dz * dz
      if (dd < 1156) { const l = Math.sqrt(dd) + .1, g = (1 - l / 34) * (60 + 150 * k) * dt; this.ov[j] += (dx / l + vx * .012) * g; this.ov[j + 1] += (dy / l * .8 + vy * .006) * g; this.ov[j + 2] += (dz / l + vz * .012) * g }
      const ax = dx - this.o[j], ay = dy - this.o[j + 1], az = dz - this.o[j + 2]; if (ax * ax + ay * ay + az * az < 324) near++   // 用還沒讓開的位置算，衝進中央就一定算數
      for (let u = 0; u < 3; u++) { this.ov[j + u] = (this.ov[j + u] - this.o[j + u] * .75 * dt) * e1; this.o[j + u] += this.ov[j + u] * dt }
      const ix = 1 / Math.max(dt, .001), nx = (px - this.p[j]) * ix, ny = (py - this.p[j + 1]) * ix, nz = (pz - this.p[j + 2]) * ix, l = Math.hypot(nx, ny, nz); if (l > 1 && l < 120) { this.d[j] += (nx / l - this.d[j]) * .2; this.d[j + 1] += (ny / l - this.d[j + 1]) * .2; this.d[j + 2] += (nz / l - this.d[j + 2]) * .2 }
      this.p[j] = px; this.p[j + 1] = py; this.p[j + 2] = pz
    }
    this.dense = near
    if (f && emit && near > 110 - 75 * this.soft && f.speed > 25 - 12 * this.soft && this.cool <= 0) { this.cool = 7; this.splits++; emit('split', near) }
  }
}

export type MateMode = 'off' | 'circle' | 'drive' | 'fetch' | 'bring' | 'escort'
/** 伴侶：驅趕鴿群、接走獵物、在巢上空把食物拋給你 */
export class Mate {
  p = new V3(); v = new V3(0, 0, 13); bank = 0; phase = 0; flap = 0; tuck = 0; talons = 0; mode: MateMode = 'off'; t = 0; has: Pigeon | null = null; hold = 0; soft = 0; private at = new V3(); private ang = 0
  spawn(p: THREE.Vector3, mode: MateMode = 'circle') { this.p.copy(p); this.v.set(0, 0, 13); this.at.copy(p); this.mode = mode; this.t = 0; this.has = null; this.hold = 0 }
  set(m: MateMode) { this.mode = m; this.t = 0; this.hold = 0 }
  step(dt: number, f: Falcon, flock: Flock, fallen: Pigeon | null, home: THREE.Vector3, emit: Emit) {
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
        if (d < 2.6 || d < 6 && fallen.st === 'down') { fallen.st = 'held'; fallen.limp = 1; this.has = fallen; this.set('bring'); emit('mateHas') } break
      }
      case 'bring': {   // 帶到巢外的空中慢慢兜，等你飛到下方
        const A = home; this.ang += dt * .23; to.set(A.x - 120 + Math.cos(this.ang) * 95, A.y + 62, A.z + 40 + Math.sin(this.ang) * 95); const far = this.p.distanceTo(to); sp = far > 160 ? 21 : 13.5; flap = .5
        const d = this.p.distanceTo(f.pos), dy = this.p.y - f.pos.y, ok = this.has && d < 24 + 16 * this.soft && dy > .5 && dy < 18 + 12 * this.soft && !f.perched
        this.hold = ok ? this.hold + dt : Math.max(0, this.hold - dt * .7)
        if (this.hold > .8 && this.has) { const h = this.has; h.st = 'fall'; h.t = 0; h.v.copy(this.v).multiplyScalar(.9); h.v.y = 1; this.has = null; emit('passDrop', h); this.at.copy(this.p); this.set('circle') } break
      }
    }
    const g = surfaceAt(to.x, to.z) + 7; if (to.y < g) to.y = g
    this.bank = damp(this.bank, steer(this.p, this.v, to, sp, turn, this.mode === 'escort' ? 22 : 14, dt), 6, dt); const s = surfaceAt(this.p.x, this.p.z) + 3; if (this.p.y < s) { this.p.y = s; this.v.y = Math.max(this.v.y, 3) }
    this.flap = damp(this.flap, Math.max(flap, this.v.y > 1.5 ? .8 : 0), 4, dt); this.phase += dt * lerp(8, 29, this.flap); this.tuck = damp(this.tuck, this.v.y < -11 ? .8 : 0, 4, dt); this.talons = damp(this.talons, this.mode === 'fetch' && fallen && this.p.distanceTo(fallen.p) < 14 ? 1 : this.has ? .2 : 0, 6, dt)
    if (this.has) { this.has.p.copy(this.p); this.has.p.y -= .25; this.has.v.copy(this.v) }
  }
}

export interface Kid { p: THREE.Vector3; v: THREE.Vector3; bank: number; phase: number; flap: number; st: 'follow' | 'catch' | 'eat' | 'off'; t: number; has: Pigeon | null; fed: boolean; id: number }
/** 離巢後跟著飛的幼鳥：還飛不穩，會追著掉下來的獵物練習空中接食 */
export class Kids {
  birds: Kid[] = [0, 1, 2].map(id => ({ p: new V3(), v: new V3(0, 0, 13), bank: 0, phase: id * 2, flap: 0, st: 'off', t: 0, has: null, fed: false, id }))
  get n() { return this.birds.filter(k => k.st !== 'off').length }
  off() { for (const k of this.birds) { k.st = 'off'; k.has = null; k.fed = false } }
  spawn(n: number, p: THREE.Vector3) { this.off(); for (const k of this.birds) if (k.id < n) { k.st = 'follow'; k.t = 0; k.p.copy(p).add(a.set(-8 - k.id * 7, 3 + k.id * 2, (k.id - 1) * 9)); k.v.set(-8, 0, -9) } }
  get learner() { return this.birds.find(k => k.st === 'follow' && !k.fed) ?? null }
  step(dt: number, t: number, f: Falcon, fallen: Pigeon | null, home: THREE.Vector3, emit: Emit) {
    for (const k of this.birds) {
      if (k.st === 'off') continue
      k.t += dt; let sp = 14, turn = 1.4, flap = .3; const to = c
      if (k.st === 'follow') {
        const h = Math.atan2(f.air.x, f.air.z), sd = [-1, 1, -1.6][k.id] * (8 + 2.5 * Math.sin(t * .5 + k.id)), bk = 11 + k.id * 6; to.set(f.pos.x + Math.cos(h) * sd - Math.sin(h) * bk, f.pos.y + 1.5 + Math.sin(t * .8 + k.id * 2) * 2, f.pos.z - Math.sin(h) * sd - Math.cos(h) * bk)
        const d = to.distanceTo(k.p); sp = clamp((f.perched ? 12 : f.speed) + (d - 8) * .4, 10, 48); turn = 1.7; flap = d > 12 || f.vel.y > 1 ? 1 : .35
        if (fallen && fallen.st === 'fall' && !k.fed && fallen === this.target && k === this.pick) { k.st = 'catch'; k.t = 0; emit('kidGo', k) }
      } else if (k.st === 'catch') {
        const q = this.target; if (!q || q.st !== 'fall') { k.st = 'follow'; k.t = 0; this.target = null; emit('kidMiss', k); continue }
        const d = k.p.distanceTo(q.p); to.copy(q.p).addScaledVector(q.v, clamp(d / 26, 0, 1.4)); to.x += Math.sin(t * 3 + k.id) * clamp(d * .10, 0, 3); sp = k.t < 1 ? 13 : 24; turn = 2.1; flap = 1
        if (d < 2.2) { q.st = 'held'; q.limp = 1; k.has = q; k.st = 'eat'; k.t = 0; k.fed = true; this.target = null; emit('kidCatch', k) }
      } else { to.set(home.x - 30, home.y + 26, home.z + 24); sp = 15; flap = .8; if (k.p.distanceTo(to) < 45 || k.t > 45) { if (k.has) { k.has.st = 'gone'; k.has.hide = true; k.has.t = 0; k.has = null } k.st = 'follow'; k.t = 0 } }
      const g = surfaceAt(to.x, to.z) + 9; if (to.y < g) to.y = g
      const wob = Math.sin(t * 1.9 + k.id * 2.1) * .16; k.bank = damp(k.bank, steer(k.p, k.v, to, sp, turn, 15, dt) + wob, 6, dt); const s = surfaceAt(k.p.x, k.p.z) + 3; if (k.p.y < s) { k.p.y = s; k.v.y = Math.max(k.v.y, 3) }
      k.flap = damp(k.flap, flap, 4, dt); k.phase += dt * lerp(9, 30, k.flap); if (k.has) { k.has.p.copy(k.p); k.has.p.y -= .22 }
    }
  }
  target: Pigeon | null = null; pick: Kid | null = null
  /** 你放手的那一刻：離最近、還沒學會的那隻去追 */
  drop(q: Pigeon) { this.target = q; this.pick = this.birds.filter(k => k.st === 'follow' && !k.fed).sort((x, y) => x.p.distanceToSquared(q.p) - y.p.distanceToSquared(q.p))[0] ?? null; return this.pick }
}
void wrapPi
