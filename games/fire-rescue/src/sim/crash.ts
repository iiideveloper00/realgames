// 車禍救援：撞壞的車、漏油、引擎火、泡沫、要剪開的車門。純邏輯，可在 node 測試。
// 路面座標：x 沿路、z 橫向（+z 是右側人行道）。車頭朝 +x，車的左側是 -z。
import { rng } from '../daily.ts'
export const GX = 9, GZ = -9, CS = 0.5, NX = 54, NZ = 36, N = NX * NZ
export const START = { x: 12.4, z: 4.4 }, AMB = { x: 33.2, z: -2.4 }, BOUND = { x0: 9, x1: 35.6, z0: -9.6, z1: 9.6 }
export type CarKind = 'taxi' | 'sedan' | 'van'
export type Slot = 'FL' | 'FR' | 'RL' | 'RR'
export interface Cut { x: number; y: number; z: number; k: number }
export interface Opening { slot: Slot; /** 門中心、座位（車內座標） */ x: number; z: number; sx: number; sz: number; cuts: Cut[]; open: boolean; v: CV | null; w: number }
export interface Wreck { i: number; kind: CarKind; x: number; z: number; ry: number; /** 側傾角：沒墊穩會晃 */ tilt: number; chock: boolean; paint: string; hx: number; hz: number; /** 引擎火 0..1 */ e: number; wet: number; eAt: number; leak: number; doors: Opening[] }
export interface CV { id: string; who: 'ama' | 'agong' | 'kid' | 'guard' | 'dog' | 'cat'; kind: 'elder' | 'child' | 'adult' | 'dog' | 'cat'; name: string; life: number; max: number; state: 'in' | 'carried' | 'safe' | 'lost'; bonus: boolean }
export interface CEvent { t: 'ignite' | 'flash' | 'out' | 'lost' | 'open' | 'cut'; x: number; z: number; v?: CV; d?: Opening; c?: Wreck }
const SLOT: Record<Slot, [number, number, number, number]> = { FL: [0.295, -0.88, -0.02, -0.4], FR: [0.295, 0.88, -0.02, 0.4], RL: [-0.84, -0.88, -1.0, -0.4], RR: [-0.84, 0.88, -1.0, 0.4] }
const HALF: Record<CarKind, [number, number]> = { taxi: [2.12, 0.92], sedan: [2.12, 0.92], van: [2.45, 0.98] }
type P3 = [CV['who'], CV['kind'], string]
/** 開車的一定是大人 */
const DRV: P3[] = [['guard', 'adult', '爸爸'], ['agong', 'elder', '阿伯'], ['ama', 'elder', '阿姨']], PEOPLE: P3[] = [['ama', 'elder', '阿嬤'], ['kid', 'child', '妹妹'], ['agong', 'elder', '阿公'], ['kid', 'child', '弟弟']], PETS: [CV['who'], CV['kind'], string][] = [['dog', 'dog', '黑狗'], ['cat', 'cat', '橘貓']]
/** 車內座標 → 路面座標 */
export const out = (c: { x: number; z: number; ry: number }, x: number, z: number): [number, number] => { const a = Math.cos(c.ry), s = Math.sin(c.ry); return [c.x + x * a + z * s, c.z - x * s + z * a] }
export const into = (c: { x: number; z: number; ry: number }, x: number, z: number): [number, number] => { const a = Math.cos(c.ry), s = Math.sin(c.ry), dx = x - c.x, dz = z - c.z; return [dx * a - dz * s, dx * s + dz * a] }
export class CrashSim {
  fuel = new Float32Array(N); burn = new Float32Array(N); foam = new Float32Array(N); ign = new Float32Array(N); cars: Wreck[] = []; people: CV[] = []; t = 0; used = 0; ev: CEvent[] = []; G: number; hard: boolean; private r: () => number; private acc = 0; private sx = 0; private sz = 0
  constructor(seed: number, o: { wind?: boolean; rain?: boolean; k?: number; hard?: boolean } = {}) {
    this.G = (o.wind ? 1.25 : o.rain ? 0.9 : 1) * (o.k ?? 1); this.hard = !!o.hard; let r = (this.r = rng('crash-' + seed)); for (let q = 0; q < 200; q++) { r = this.r = rng(`crash-${seed}-${q}`); this.layout(r); if (this.valid()) break }
    this.sx = (r() - 0.5) * 0.5; this.sz = r() < 0.5 ? 0.35 : -0.35; for (let i = 0; i < 140; i++) this.tick(0.1); this.t = 0; for (const c of this.cars) if (c.e) c.e = 0.5; for (const p of this.people) p.life = p.max; this.ev.length = 0 }
  private layout(r: () => number) {
    this.cars = []; this.people = []; const add = (kind: CarKind, x: number, z: number, ry: number, tilt: number, slots: Slot[], e: number, eAt: number, leak: number, paint: string) => { const [hx, hz] = HALF[kind]; this.cars.push({ i: this.cars.length, kind, x, z, ry, tilt, chock: !tilt, paint, hx, hz, e, wet: 0, eAt, leak, doors: slots.map((s) => this.door(kind, s, r)) }) }
    const P = ['paintS', 'paintW', 'paintB', 'paintS'], swap = r() < 0.5, A: Slot[] = r() < 0.5 ? ['FL', 'RR'] : ['FL', 'RL'], B: Slot[] = r() < 0.5 ? ['FL', 'FR'] : ['FL', 'RR'], ta = (r() - 0.5) * 0.9 + (swap ? Math.PI : 0), burnA = r() < 0.6
    add('taxi', 18.6 + r() * 1.8, -1.7 + r() * 1.6, ta, 0, A, burnA ? 0.5 : 0, burnA ? 0 : 24 + r() * 12, 17, 'paintY'); add('sedan', 24.2 + r() * 2, 0.4 + r() * 2.2, (r() < 0.5 ? 1 : -1) * (1.15 + r() * 0.8), 0.2 + r() * 0.06, B, burnA ? 0 : 0.5, burnA ? 24 + r() * 12 : 0, 14, P[(r() * 4) | 0])
    if (this.hard) add('van', 17 + r() * 0.5, 6.2, -0.24 - r() * 0.1, 0, ['FL'], 0, 60 + r() * 20, 0, 'paintW')
    // 人：司機、乘客隨機坐；最後一個開口留給寵物
    const pool = [...PEOPLE], S = this.cars.flatMap((c) => c.doors.map((d) => ({ c, d }))), pet = 3; S.forEach((s, i) => { const bonus = i === pet, [who, kind, name] = bonus ? PETS[(r() * 2) | 0] : s.d.slot === 'FL' ? (s.c.kind === 'sedan' ? DRV[(r() * 3) | 0] : (['guard', 'adult', s.c.kind === 'van' ? '貨車司機' : '司機'] as P3)) : pool.splice((r() * pool.length) | 0, 1)[0], L = 128 + i * 16 + r() * 14 + (bonus ? 40 : 0) + (this.hard ? 16 : 0), v: CV = { id: 'c' + i, who, kind, name, life: L, max: L, state: 'in', bonus }; s.d.v = v; this.people.push(v) }) }
  private door(kind: CarKind, slot: Slot, r: () => number): Opening { const [x0, z0, sx0, sz0] = SLOT[slot], van = kind === 'van', x = van ? 1.3 : x0, z = van ? z0 * 1.07 : z0, w = van ? 0.95 : slot[0] === 'F' ? 1.17 : 0.94, f = x + w / 2 - 0.05, y = van ? 0.35 : 0; const cuts = [{ x: f, y: 0.86 + y, z, k: 0 }, { x: f, y: 0.5 + y, z, k: 0 }]; if (slot[0] === 'F' || r() < 0.4) cuts.push({ x: x - w / 2 + 0.06, y: 0.8 + y, z, k: 0 }); return { slot, x, z, sx: van ? 1.05 : sx0, sz: sz0, cuts, open: false, v: null, w } }
  /** 玩家不能站的地方：車身外擴 pad */
  hit(x: number, z: number, pad = 0.32) { for (const c of this.cars) { const [lx, lz] = into(c, x, z); if (Math.abs(lx) < c.hx + pad && Math.abs(lz) < c.hz + pad) return true } return x < BOUND.x0 || x > BOUND.x1 || z < BOUND.z0 || z > BOUND.z1 }
  /** 撞到就沿最淺的方向推出去 */
  slide(x: number, z: number, pad = 0.32): [number, number] { for (let q = 0; q < 2; q++) for (const c of this.cars) { const [lx, lz] = into(c, x, z), px = c.hx + pad - Math.abs(lx), pz = c.hz + pad - Math.abs(lz); if (px <= 0 || pz <= 0) continue; [x, z] = px < pz ? out(c, Math.sign(lx || 1) * (c.hx + pad), lz) : out(c, lx, Math.sign(lz || 1) * (c.hz + pad)) } return [Math.max(BOUND.x0, Math.min(BOUND.x1, x)), Math.max(BOUND.z0, Math.min(BOUND.z1, z))] }
  /** 門外站的位置 */
  stand(c: Wreck, d: Opening, k = 0.62): [number, number] { return out(c, d.x, Math.sign(d.z) * (c.hz + k)) }
  /** 從起點走得到的格子 */
  reach() { const seen = new Uint8Array(N), q = [this.idx(START.x, START.z)]; seen[q[0]] = 1; while (q.length) { const k = q.pop()!, i = k % NX, j = (k / NX) | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = i + a, Z = j + b; if (X < 0 || Z < 0 || X >= NX || Z >= NZ) continue; const n = Z * NX + X; if (!seen[n] && !this.hit(GX + (X + 0.5) * CS, GZ + (Z + 0.5) * CS, 0.36)) { seen[n] = 1; q.push(n) } } } return seen }
  valid() { for (const a of this.cars) for (const b of this.cars) { if (b.i <= a.i) continue; for (let i = -4; i <= 4; i++) for (const s of [-1, 0, 1]) { const [x, z] = out(a, (i / 4) * a.hx, s * a.hz), [lx, lz] = into(b, x, z); if (Math.abs(lx) < b.hx + 0.02 && Math.abs(lz) < b.hz + 0.02) return false } } const seen = this.reach(); if (!seen[this.idx(AMB.x, AMB.z)]) return false; for (const c of this.cars) for (const d of c.doors) { const [x, z] = this.stand(c, d); if (this.hit(x, z, 0.34)) return false; if (!seen[this.idx(x, z)]) return false } return true }
  idx(x: number, z: number) { const i = Math.floor((x - GX) / CS), j = Math.floor((z - GZ) / CS); return i < 0 || j < 0 || i >= NX || j >= NZ ? -1 : j * NX + i }
  at(k: number): [number, number] { return [GX + ((k % NX) + 0.5) * CS, GZ + (((k / NX) | 0) + 0.5) * CS] }
  engine(c: Wreck): [number, number] { return out(c, c.kind === 'van' ? 2.1 : 1.5, 0) }
  tank(c: Wreck): [number, number] { return out(c, -1.3, 0.75) }
  step(dt: number) { this.acc += dt; while (this.acc >= 0.1) { this.acc -= 0.1; this.tick(0.1) } }
  private tick(dt: number) {
    this.t += dt; const { fuel: F, burn: B, foam: M, ign: I } = this
    for (const c of this.cars) if (c.leak > 0) { const [x, z] = this.tank(c), k = this.idx(x, z), q = Math.min(c.leak, dt * 0.9); c.leak -= q; if (k >= 0) F[k] += q }
    // 油往低處慢慢漫開
    for (let k = 0; k < N; k++) { const f = F[k]; if (f > 0.34) { const e = (f - 0.34) * 0.24; for (const [o, i, j, w] of [[1, 1, 0, 0.25 + this.sx], [-1, -1, 0, 0.25 - this.sx], [NX, 0, 1, 0.25 + this.sz], [-NX, 0, -1, 0.25 - this.sz]]) { const X = (k % NX) + i, Z = ((k / NX) | 0) + j; if (w <= 0 || X < 0 || Z < 0 || X >= NX || Z >= NZ) continue; F[k + o] += e * w; F[k] -= e * w } } }
    // 泡沫會自己攤平，流進車底
    for (let k = 0; k < N; k++) { const f = M[k]; if (f > 0.5) for (const o of [1, -1, NX, -NX]) { const j = k + o; if (j < 0 || j >= N || (o === 1 && j % NX === 0) || (o === -1 && k % NX === 0) || M[j] >= f - 0.12) continue; const q = (f - M[j]) * dt * 0.55; M[j] += q; M[k] -= q } }
    for (let k = 0; k < N; k++) { M[k] = Math.max(0, M[k] - dt * 0.004); const b = B[k]; if (b > 0) { F[k] = Math.max(0, F[k] - dt * b * 0.006); B[k] = M[k] > 0.3 || F[k] < 0.05 ? Math.max(0, b - dt * 1.7) : Math.min(1, b + dt * 0.7 * this.G); if (b > 0.25) for (const o of [1, -1, NX, -NX]) { const j = k + o; if (j < 0 || j >= N || B[j] > 0 || F[j] < 0.12 || M[j] > 0.28) continue; if ((I[j] += dt * b * 0.85 * this.G) > 1) { I[j] = 0; B[j] = 0.06 } } } else if (I[k] > 0) I[k] = Math.max(0, I[k] - dt * 0.1) }
    for (const c of this.cars) { const g = this.under(c); c.wet = Math.max(0, c.wet - dt * 0.03); if (c.e > 0) c.e = Math.min(1, c.e + dt * 0.045 * (0.35 + c.e) * this.G * (1 - Math.min(1, c.wet * 1.4))); else if (((c.eAt > 0 && this.t > c.eAt) || g > 0.4) && c.wet < 0.45) { c.eAt = 0; c.e = 0.12; const [x, z] = this.engine(c); this.ev.push({ t: 'ignite', x, z, c }) }
      if (c.e > 0.3) { const [x, z] = this.engine(c); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const k = this.idx(x + i * CS, z + j * CS); if (k >= 0 && F[k] > 0.12 && B[k] === 0 && M[k] < 0.28 && (I[k] += dt * c.e * 0.16) > 1) { I[k] = 0; B[k] = 0.1; this.ev.push({ t: 'flash', x: x + i * CS, z: z + j * CS }) } } }
      for (const d of c.doors) { const v = d.v; if (!v || v.state !== 'in') continue; v.life -= dt * (0.42 + c.e * 1.9 + g * 1.5); if (v.life <= 0) { v.state = 'lost'; this.ev.push({ t: 'lost', x: c.x, z: c.z, v, d, c }) } } } }
  /** 車底與車邊的地面火（0..1） */
  under(c: Wreck) { let s = 0, n = 0; for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) { const [x, z] = out(c, (i / 3) * (c.hx + 0.3), (j / 2) * (c.hz + 0.45)), k = this.idx(x, z); if (k >= 0) { s += this.burn[k]; n++ } } return Math.min(1, (s / n) * 2.2) }
  /** 水或泡沫落在 (x,y,z)：回傳壓掉的火量。泡沫蓋住油就燒不起來 */
  splash(x: number, y: number, z: number, l: number, foam: boolean) {
    let d = 0; for (const c of this.cars) { const [ex, ez] = this.engine(c); if (y < 2 && Math.hypot(x - ex, z - ez) < 1.5) { c.wet = Math.min(1, c.wet + l * 0.04); if (c.e > 0) { const q = Math.min(c.e, l * (foam ? 0.036 : 0.05)); c.e -= q; d += q; if (c.e < 0.05) { c.e = 0; c.eAt = 0; this.ev.push({ t: 'out', x: ex, z: ez, c }) } } } }
    if (y < 0.6) { const i0 = (x - GX) / CS, j0 = (z - GZ) / CS; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const X = Math.floor(i0) + i, Z = Math.floor(j0) + j; if (X < 0 || Z < 0 || X >= NX || Z >= NZ) continue; const w = Math.max(0, 1 - Math.hypot(X + 0.5 - i0, Z + 0.5 - j0) / 2.3); if (!w) continue; const k = Z * NX + X, b = this.burn[k]; if (foam) this.foam[k] = Math.min(1, this.foam[k] + l * w * 0.21); const q = Math.min(b, l * w * (foam ? 0.11 : 0.016)); this.burn[k] = b - q; this.ign[k] = Math.max(0, this.ign[k] - l * w * 0.1); d += q } } return d }
  /** 附近沒蓋泡沫的油量；fire 只算正在燒的 */
  bare(x: number, z: number, r: number, fire = false) { let s = 0; const n = Math.ceil(r / CS); for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const k = this.idx(x + i * CS, z + j * CS); if (k < 0 || Math.hypot(i, j) * CS > r) continue; s += fire ? this.burn[k] : this.fuel[k] > 0.12 && this.foam[k] < 0.28 ? 1 : 0 } return s }
  /** 剪一刀：回傳這扇門是否整片鬆脫。旁邊有沒蓋住的油，火星可能點著它 */
  snip(c: Wreck, d: Opening, u: Cut) { u.k = 1; const [x, z] = out(c, u.x, u.z); this.ev.push({ t: 'cut', x, z, d, c }); if (this.bare(x, z, 1.1) > 2 && this.r() < 0.3) for (let q = 0; q < 12; q++) { const k = this.idx(x + (this.r() - 0.5) * 2, z + (this.r() - 0.5) * 2); if (k >= 0 && this.fuel[k] > 0.12 && this.foam[k] < 0.28 && !this.burn[k]) { this.burn[k] = 0.15; const [fx, fz] = this.at(k); this.ev.push({ t: 'flash', x: fx, z: fz }); break } } if (d.cuts.every((q) => q.k >= 1)) { d.open = true; this.ev.push({ t: 'open', x, z, d, c }); return true } return false }
  total() { let s = 0; for (const b of this.burn) s += b; for (const c of this.cars) s += c.e * 6; return s }
  drain() { const e = this.ev; this.ev = []; return e }
}
