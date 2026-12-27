// 水帶與水柱：帶長限制、拉直的帶身、水壓、彈道水珠、直線／水霧、蒸氣與潑濺
import * as THREE from 'three'
import type { FireSim } from '../sim/fire.ts'
import { patch, tex } from '../render/mats.ts'
import { K, type Particles } from '../render/fx.ts'
import type { Player } from './player.ts'
interface Drop { x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number; fog: boolean; lit: number; s: number }
interface Puff { x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number; life: number; s0: number; s1: number; r: number; g: number; b: number; a: number; seed: number; k: number }
export class FxPool { // 蒸氣、煙團、火星、水花：全部共用一次 draw
  list: Puff[] = []; max = 190
  add(p: Partial<Puff> & { x: number; y: number; z: number }) { if (this.list.length >= this.max) this.list.shift(); this.list.push({ vx: 0, vy: 0, vz: 0, t: 0, life: 1, s0: 0.2, s1: 0.6, r: 1, g: 1, b: 1, a: 0.5, seed: Math.random(), k: K.puff, ...p }) }
  steam(x: number, y: number, z: number, k: number) { this.add({ x, y, z, vx: (Math.random() - 0.5) * 0.9, vy: 0.9 + Math.random() * 1.2, vz: (Math.random() - 0.5) * 0.9, life: 0.7 + Math.random() * 0.6, s0: 0.2, s1: 0.8 + k * 0.5, r: 0.92, g: 0.95, b: 1, a: 0.19 * Math.min(1, 0.4 + k) }) }
  spark(x: number, y: number, z: number, v = 1) { const a = Math.random() * 6.28; this.add({ x, y, z, vx: Math.cos(a) * v * Math.random(), vy: 0.6 + Math.random() * 2.2 * v, vz: Math.sin(a) * v * Math.random(), life: 0.7 + Math.random() * 1.2, s0: 0.024, s1: 0.01, r: 6, g: 2.1, b: 0.4, a: 1, k: K.dot }) }
  update(dt: number) { for (const p of this.list) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const d = Math.exp(-dt * (p.k === K.puff ? 1.4 : 0.6)); p.vx *= d; p.vz *= d; p.vy = p.k === K.puff ? p.vy * d : p.k === K.dot && p.r < 2 ? p.vy - 9 * dt : p.vy * d + 0.3 * dt } let n = 0; const L = this.list; for (let i = 0; i < L.length; i++) if (L[i].t < L[i].life) L[n++] = L[i]; L.length = n }
  draw(pt: Particles) { for (const p of this.list) { const u = p.t / p.life, s = p.s0 + (p.s1 - p.s0) * Math.sqrt(u), a = p.a * Math.min(1, u * 8) * (1 - u); pt.put(p.k, p.x, p.y, p.z, s, p.seed * 6.28 + u, p.seed, 0, p.r, p.g, p.b, a) } }
}
let HM: THREE.MeshStandardMaterial | null = null
export const hoseMat = () => (HM ??= patch(new THREE.MeshStandardMaterial({ color: 0xc9b26a, map: tex('fabric.webp'), normalMap: tex('fabric_n.webp', false), roughness: 0.85 }), { burnable: 0, key: 'hose' }))
const UP = new THREE.Vector3(0, 1, 0), RC = Array.from({ length: 7 }, (_, j) => Math.cos((j / 6) * 6.283)), RS = Array.from({ length: 7 }, (_, j) => Math.sin((j / 6) * 6.283))
/** 拖在身後的一條線（水帶、鋼索、吸水管）：會繞過牆角和家具、往回走就收短、有長度限制 */
export class Drag {
  sim: FireSim; path: [number, number][] = []; max: number; held = true; dropAt: [number, number] | null = null; mesh: THREE.Mesh; len = 0; taut = 0; private pos: THREE.BufferAttribute; private nor: THREE.BufferAttribute; private dirty = true; private rt = 0; start: [number, number, number]
  /** 粗細（公尺）；水頭：沿著水帶跑的一股鼓起（0–1，負的＝沒有） */ rad: number; surge = -1
  constructor(sim: FireSim, start: [number, number, number], max: number, mat: THREE.Material, rad = 0.034) {
    this.sim = sim; this.max = max; this.rad = rad; this.start = start; this.path = [[start[0], start[2]]]
    const N = Drag.N, R = Drag.R, g = new THREE.BufferGeometry(); this.pos = new THREE.BufferAttribute(new Float32Array(N * R * 3), 3); this.nor = new THREE.BufferAttribute(new Int8Array(N * R * 4), 4, true); this.pos.setUsage(THREE.DynamicDrawUsage); this.nor.setUsage(THREE.DynamicDrawUsage); const uv = new Float32Array(N * R * 2), ix: number[] = []
    for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) { uv[(i * R + j) * 2] = j / (R - 1); uv[(i * R + j) * 2 + 1] = i * 0.8; if (i < N - 1 && j < R - 1) { const a = i * R + j; ix.push(a, a + 1, a + R, a + 1, a + R + 1, a + R) } }
    g.setAttribute('position', this.pos); g.setAttribute('normal', this.nor); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ix)
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.layers.enable(1)
  }
  static N = 220; static R = 7; /** 這一格還能重算幾條 */ static tok = 1; /** 人動了、線還沒跟上：停下來以後也要補到跟上為止 */ late = false
  end(): [number, number] { return this.path[this.path.length - 1] }
  /** 玩家能不能走到這裡（帶長限制） */
  allow = (x: number, z: number) => { if (!this.held) return true; const e = this.path[this.path.length - 1], d = Math.hypot(x - e[0], z - e[1]); if (this.len + d < this.max) return true; const p = this.path[Math.max(0, this.path.length - 4)]; return Math.hypot(x - p[0], z - p[1]) < Math.hypot(this.px - p[0], this.pz - p[1]) }
  private px = 0; private pz = 0
  drop(x: number, z: number) { this.held = false; this.dropAt = [x, z]; this.dirty = true }
  pick() { this.held = true; this.dropAt = null; this.dirty = true }
  trail(x: number, z: number, dt: number) {
    this.px = x; this.pz = z; if (this.held) {
      const p = this.path, e = p[p.length - 1], d = Math.hypot(x - e[0], z - e[1])
      if (d > 0.36) { p.push([x, z]); this.dirty = true }
      // 往回走就收帶
      for (let n = 0; n < 3 && p.length > 2; n++) { const a = p[p.length - 2]; if (Math.hypot(x - a[0], z - a[1]) < 0.42) { p.pop(); this.dirty = true } else break }
      for (let i = Math.max(1, p.length - 40); i < p.length - 1; i++) { const a = p[i - 1], b = p[i], c = p[i + 1], mx = (a[0] + c[0]) / 2, mz = (a[1] + c[1]) / 2, nx = b[0] + (mx - b[0]) * 0.25, nz = b[1] + (mz - b[1]) * 0.25; if (this.clear(nx, nz)) { if (Math.abs(nx - b[0]) + Math.abs(nz - b[1]) > 0.004) this.dirty = true; b[0] = nx; b[1] = nz } if (Math.hypot(a[0] - c[0], a[1] - c[1]) < 0.3) { p.splice(i, 1); this.dirty = true } }
      if (this.len > this.max * 0.5) this.pull()
      let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); this.len = l + Math.hypot(x - p[p.length - 1][0], z - p[p.length - 1][1]); this.taut = Math.max(0, this.len - this.max + 1.2)
    }
    this.late ||= this.dirty || this.held; if ((this.rt -= dt) < 0 && (this.dirty || this.held) && (dt >= 1 || Drag.tok > 0)) { if (dt < 1) Drag.tok--; this.rt = 0.05; this.dirty = this.late = false; this.rebuild(x, z) }
  }
  /** 帶子拉緊時抄近路：兩點之間沒東西擋就拉直，免得來回走幾趟就打結用光長度 */
  private pull() { const p = this.path, n = p.length; if (n < 8) return; for (let t = 0; t < 3; t++) { const i = (Math.random() * (n - 6)) | 0, j = Math.min(n - 2, i + 4 + ((Math.random() * 60) | 0)), a = p[i], b = p[j]; if (!a || !b || j <= i + 2) continue; const d = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.ceil(d / 0.12); let ok = true; for (let q = 1; q < m && ok; q++) ok = this.clear(a[0] + ((b[0] - a[0]) * q) / m, a[1] + ((b[1] - a[1]) * q) / m); if (!ok) continue; const c = Math.max(1, Math.round(d / 0.36)), mid: [number, number][] = []; for (let q = 1; q < c; q++) mid.push([a[0] + ((b[0] - a[0]) * q) / c, a[1] + ((b[1] - a[1]) * q) / c]); if (mid.length < j - i - 1) { p.splice(i + 1, j - i - 1, ...mid); this.dirty = true; return } } }
  private free(x: number, z: number) { const L = this.sim.L, k = L.idx(x, z); return k >= 0 && !L.solid[k] && L.obst[k] <= 0.35 }
  private clear(x: number, z: number) { return this.free(x + 0.1, z) && this.free(x - 0.1, z) && this.free(x, z + 0.1) && this.free(x, z - 0.1) }
  hand = new THREE.Vector3(); private P = new Float32Array(3 * 256)
  /** 曲線上的一點（Catmull-Rom），寫進 o */
  private at(t: number, n: number, o: Float32Array) { const P = this.P, i = Math.min(n - 2, Math.floor(t)), f = t - i, a = Math.max(0, i - 1) * 3, b = i * 3, c = b + 3, d = Math.min(n - 1, i + 2) * 3; for (let q = 0; q < 3; q++) { const p0 = P[a + q], p1 = P[b + q], p2 = P[c + q], p3 = P[d + q]; o[q] = 0.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f * f * f) } }
  private a0 = new Float32Array(3); private a1 = new Float32Array(3); private a2 = new Float32Array(3)
  private rebuild(x: number, z: number) {
    const N = Drag.N, R = Drag.R, L = this.path, need = (L.length + 4) * 3; if (this.P.length < need) this.P = new Float32Array(need * 2); const P = this.P; let n = 0; const put = (x: number, y: number, z: number) => { P[n * 3] = x; P[n * 3 + 1] = y; P[n * 3 + 2] = z; n++ }
    put(this.start[0], this.start[1], this.start[2]); for (let i = 1; i < L.length; i++) put(L[i][0], 0.045, L[i][1])
    if (this.held) { const h = this.hand; put((x + h.x) / 2 + Math.sin(this.sim.t) * 0.01, 0.06, (z + h.z) / 2); put(h.x, h.y * 0.55, h.z); put(h.x, h.y, h.z) }
    const a = this.pos.array as Float32Array, b = this.nor.array as Int8Array; if (n < 2) { this.mesh.visible = false; return } this.mesh.visible = true
    let q0 = this.a0, p = this.a1, q = this.a2; this.at(0, n, q0); this.at(0, n, p); for (let i = 0; i < N; i++) { if (i < N - 1) this.at(((i + 1) / (N - 1)) * (n - 1.0001), n, q); else q.set(p); let tx = q[0] - q0[0], ty = q[1] - q0[1], tz = q[2] - q0[2]; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l; let sx = tz, sz = -tx; const sl = Math.hypot(sx, sz) || 1; sx /= sl; sz /= sl; if (sl < 0.02) { sx = 1; sz = 0 } const ux = ty * sz, uy = tz * sx - tx * sz, uz = -ty * sx, sg = this.surge < 0 ? 9 : (i / (N - 1) - this.surge) * 14, r = this.rad * (1 + 0.75 * Math.exp(-sg * sg))
      for (let j = 0; j < R; j++) { const c = RC[j], s = RS[j], o = i * R + j, k = o * 3, e = o * 4; const X = sx * c + ux * s, Y = uy * s, Z = sz * c + uz * s; a[k] = p[0] + X * r; a[k + 1] = Math.max(0.006, p[1] + Y * r); a[k + 2] = p[2] + Z * r; b[e] = X * 127; b[e + 1] = Y * 127; b[e + 2] = Z * 127 } const o = q0; q0 = p; p = q; q = o }
    this.pos.needsUpdate = this.nor.needsUpdate = true
  }
  dispose() { this.mesh.geometry.dispose() }
}
export class Hose extends Drag {
  pool: FxPool; leak = 1; press = 1; /** 一直按著噴，水壓最低掉到多少 */ low = 0.3; flow = 0; fog = false; drops: Drop[] = []; pump: number; used = 0; hitFire = 0; hitWall = 0; oil = 0; private emit = 0; steamN = 0; private capDrops = 120
  private spareDrops: Drop[] = Array.from({ length: 128 }, () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 0, fog: false, lit: 0, s: 0 }))
  onSteam: (k: number) => void = () => {}
  constructor(sim: FireSim, pool: FxPool, start: [number, number, number], max: number, pump: number) { super(sim, start, max, hoseMat()); this.pool = pool; this.pump = pump }
  drop(x: number, z: number) { super.drop(x, z); this.flow = 0 }
  private ad = new THREE.Vector3(); private vr = new THREE.Vector3(); private vu = new THREE.Vector3()
  /** 彈道補償：先看準心指到多遠，再把噴嘴抬高一點，讓水落在準心上（水壓低也打得到眼前的火） */
  private aim(n: THREE.Vector3, d: THREE.Vector3) { const L = this.sim.L; let D = 0.5; for (; D < (this.fog ? 4.2 : 9); D += 0.2) { const x = n.x + d.x * D, y = n.y + d.y * D, z = n.z + d.z * D, k = L.idx(x, z); if (y < 0.05) break; if (k < 0) continue; if (L.solid[k] || y < L.top[k] || y > L.ceil[k] || (L.door[k] >= 0 && L.doors[L.door[k]].open01 < 0.14)) break } const v = (this.fog ? 9.5 : 19) * (0.55 + 0.45 * this.flow), q = this.fog ? 1.9 : 0.25, t = -Math.log(Math.max(0.12, 1 - (D * q) / v)) / q, g = 9.8 * (this.fog ? 0.55 : 1); return this.ad.copy(d).setY(d.y + Math.min(0.42, (0.5 * g * t * t * (this.fog ? 0.8 : 1)) / D)).normalize() }
  update(dt: number, want: boolean, pl: Player, nozzle: THREE.Vector3, dir: THREE.Vector3, quality: number) {
    const s = this.sim; this.capDrops = quality; const on = want && this.held && this.press > 0.02
    // 水壓：連續噴會掉壓，放開回升；幫浦升級讓掉得慢、噴得遠
    if (on) this.press = Math.max(this.low, this.press - dt * (this.fog ? 0.052 : 0.07) / this.pump / this.leak); else this.press = Math.min(1, this.press + dt * 0.2 * this.pump * this.leak)
    this.flow += ((on ? 0.35 + 0.65 * this.press : 0) - this.flow) * Math.min(1, dt * (on ? 5 : 9)); this.hitFire = Math.max(0, this.hitFire - dt * 3); this.oil = Math.max(0, this.oil - dt)
    if (this.flow > 0.05 && on) {
      const rate = (this.fog ? 95 : 70) * Math.min(1, quality / 110); this.emit += dt * rate; const flowL = (this.fog ? 5.2 : 6.4) * this.flow * (0.8 + 0.2 * this.pump); const lit = flowL / rate; this.used += flowL * dt; s.waterUsed += flowL * dt
      dir = this.aim(nozzle, dir); const r = this.vr.crossVectors(dir, UP).normalize(), u = this.vu.crossVectors(r, dir)
      while (this.emit > 1) { this.emit--; if (this.drops.length > this.capDrops) this.spareDrops.push(this.drops.shift()!); const sp = this.fog ? 0.34 : 0.018, a = Math.random() * 6.283, q = Math.sqrt(Math.random()) * sp, v = (this.fog ? 9.5 : 19) * (0.55 + 0.45 * this.flow) * (0.92 + Math.random() * 0.16); const ca = Math.cos(a), sa = Math.sin(a), dx = dir.x + r.x * ca * q + u.x * sa * q, dy = dir.y + u.y * sa * q, dz = dir.z + r.z * ca * q + u.z * sa * q, j = Math.random() * dt
        const drop = this.spareDrops.pop() ?? {} as Drop
        drop.x = nozzle.x + dx * v * j; drop.y = nozzle.y + dy * v * j; drop.z = nozzle.z + dz * v * j
        drop.vx = dx * v; drop.vy = dy * v; drop.vz = dz * v; drop.t = 0; drop.fog = this.fog; drop.lit = lit; drop.s = Math.random()
        this.drops.push(drop) }
      const rec = (this.fog ? 0.16 : 0.5) * this.flow * (pl.crouch ? 0.35 : 1); pl.push(-dir.x * rec * dt, -dir.z * rec * dt); pl.kick += dt * (this.fog ? 1.2 : 3.2) * this.flow * (Math.random() * 0.8 + 0.4); pl.shake = Math.max(pl.shake, (this.fog ? 0.1 : 0.2) * this.flow)
    }
    const L = s.L, D = this.drops; let kept = 0
    const mistDrag = Math.exp(-(dt / 2) * 1.9), jetDrag = Math.exp(-(dt / 3) * 0.25)
    for (let di = 0; di < D.length; di++) { const d = D[di]
      let dead = false; const n = d.fog ? 2 : 3, h = dt / n
      for (let i = 0; i < n && !dead; i++) { d.t += h; d.vy -= 9.8 * h * (d.fog ? 0.55 : 1); const dr = d.fog ? mistDrag : jetDrag; d.vx *= dr; d.vz *= dr; d.vy *= dr; const ox = d.x, oz = d.z; d.x += d.vx * h; d.y += d.vy * h; d.z += d.vz * h; const k = L.idx(d.x, d.z)
        if (k < 0) { dead = d.t > 1.4 || d.y < 0; continue }
        const dr0 = L.door[k], shut = dr0 >= 0 && L.doors[dr0].open01 < 0.14 && L.doors[dr0].state !== 'broken', H = L.ceil[k]
        if (L.solid[k] || shut || d.y <= Math.max(0.01, L.top[k]) || d.y >= H) { dead = true; const wall = L.solid[k] || shut; const hv = Math.hypot(d.vx, d.vz) || 1, in2 = !wall && L.obst[k] > 0.3 && d.y < L.top[k] - 0.05 ? 0.1 + Math.random() * 0.45 : 0; const st = s.splash(wall ? ox : d.x + (d.vx / hv) * in2, d.y, wall ? oz : d.z + (d.vz / hv) * in2, d.lit * (d.y >= H ? 0.5 : 1), d.fog); if (wall && L.solid[k]) s.wet[k] = Math.min(1, s.wet[k] + d.lit * 0.6)
          const bx = wall ? ox : d.x, bz = wall ? oz : d.z; if (st > 0.004) { this.hitFire = 1; this.steamN += st; if (Math.random() < 0.55) this.pool.steam(bx, Math.max(0.1, d.y), bz, Math.min(1, st * 9)) } else if (Math.random() < 0.34) this.pool.add({ x: bx, y: Math.max(0.03, d.y), z: bz, vx: -d.vx * 0.09 + (Math.random() - 0.5) * 1.6, vy: 0.5 + Math.random() * 1.8, vz: -d.vz * 0.09 + (Math.random() - 0.5) * 1.6, life: 0.4, s0: 0.03, s1: 0.012, r: 0.5, g: 0.58, b: 0.66, a: 0.5, k: K.dot }) }
        else { const e = s.cool(d.x, d.y, d.z, d.lit * h * (d.fog ? 2.4 : 0.5)); if (e > 0 && Math.random() < 0.02) this.pool.steam(d.x, d.y, d.z, 0.4) } }
      if (!dead && d.t < (d.fog ? 1.1 : 2)) D[kept++] = d; else this.spareDrops.push(d) }
    D.length = kept; if (this.steamN > 0.05) { this.onSteam(Math.min(1, this.steamN)); this.steamN = 0 }
  }
  draw(pt: Particles) { for (const d of this.drops) { const v = Math.hypot(d.vx, d.vy, d.vz), len = d.fog ? 0.32 : Math.min(1.5, 0.35 + d.t * 6); const w = d.fog ? 0.05 + d.t * 0.16 : 0.03 + d.t * 0.055, a = d.fog ? 0.32 * (1 - d.t / 1.1) : 0.62 * Math.max(0.25, 1 - d.t * 0.5); pt.put(K.streak, d.x, d.y, d.z, w, (d.vx / v) * len, (d.vy / v) * len, (d.vz / v) * len, 0.86, 0.93, 1, a) }
    for (let i = 0; i < this.drops.length; i += 4) { const d = this.drops[i]; if (d.t > 0.12) pt.put(K.puff, d.x, d.y, d.z, d.fog ? 0.35 + d.t * 0.9 : 0.12 + d.t * 0.5, d.s * 6, d.s, 0, 0.85, 0.92, 1, d.fog ? 0.13 : 0.1) } }
}
