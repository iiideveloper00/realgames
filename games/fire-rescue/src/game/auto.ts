// 點一下標記或地面就自己走過去：單手、小小孩也能玩。一推搖桿就把控制權還給玩家。
import type { Input } from './input.ts'
/** 走到 (x,z) 附近 near 公尺；see＝要看得到才算到；face＝到了以後面向哪裡 */
export interface Goal { x: number; z: number; near: number; see?: boolean; fx?: number; fz?: number; fy?: number }
export interface Grid { nx: number; nz: number; cs: number; x0: number; z0: number; /** 走過這格的代價；0 = 不能走 */ cost(k: number): number; /** 這格是關著的門（ax＝門板沿著哪一軸）：站到正前方一步外等它開 */ gate?(k: number): { x: number; z: number; ax: string } | null }
const B = 33; let D = new Int32Array(0), P = new Int32Array(0)
/** 桶排序找路：代價 1–32。到不了就走到最近的地方 */
export function find(g: Grid, x: number, z: number, tx: number, tz: number): [number, number][] {
  const { nx, nz } = g, n = nx * nz, at = (X: number, Z: number) => Math.max(0, Math.min(nz - 1, Math.floor((Z - g.z0) / g.cs))) * nx + Math.max(0, Math.min(nx - 1, Math.floor((X - g.x0) / g.cs))), s = at(x, z), e = at(tx, tz), ex = e % nx, ez = (e / nx) | 0; if (D.length < n) { D = new Int32Array(n); P = new Int32Array(n) } D.fill(1 << 29, 0, n); const Q: number[][] = Array.from({ length: B }, () => []); D[s] = 0; P[s] = -1; Q[0].push(s); let left = 1, best = s, bd = 1e9
  for (let d = 0; left > 0; d++) { const q = Q[d % B]; for (let h = 0; h < q.length; h++) { const k = q[h]; left--; if (D[k] !== d) continue; const i = k % nx, j = (k / nx) | 0, r = Math.hypot(i - ex, j - ez); if (r < bd - 1e-6) { bd = r; best = k } if (k === e) { left = 0; break } for (let o = 0; o < 4; o++) { const X = i + (o === 0 ? 1 : o === 1 ? -1 : 0), Z = j + (o === 2 ? 1 : o === 3 ? -1 : 0); if (X < 0 || Z < 0 || X >= nx || Z >= nz) continue; const m = Z * nx + X, c = g.cost(m); if (c <= 0) continue; const v = d + Math.min(B - 1, c | 0); if (v < D[m]) { D[m] = v; P[m] = k; Q[v % B].push(m); left++ } } } q.length = 0 }
  const out: [number, number][] = []; for (let k = best; k >= 0; k = P[k]) out.push([g.x0 + ((k % nx) + 0.5) * g.cs, g.z0 + (((k / nx) | 0) + 0.5) * g.cs]); return out.reverse() }
export class Auto {
  g: Goal | null = null; /** 在關著的門前站了多久 */ atGate = 0; mx = 0; my = 0; /** 這一幀要轉多少 */ turn = 0; tilt = 0; private path: [number, number][] = []; private pt = 0; private lx = 0; private lz = 0; private st = 0; private hand = 0; private seen = 0; private face = 0; private last: Goal | null = null
  /** 遊戲主動帶路：就算玩家一直按著噴水也照樣轉過去 */
  lead = false; /** 第一次玩、完全沒頭緒：直接帶到門口，不理亂推的搖桿 */ force = false; private age = 0
  go(g: Goal, lead = false, force = false) { this.force = force; this.lead = lead; this.age = 0; this.g = this.last = g; this.pt = 0; this.st = 0; this.face = 0; this.hand = 0 }
  stop() { this.g = null; this.force = false; this.mx = this.my = this.turn = this.tilt = 0 }
  /** wait：眼前有關著的門等玩家開，不算卡住 */
  step(dt: number, me: { x: number; z: number; yaw: number; pitch: number; eye: number }, inp: Input, grid: Grid, clear: (x: number, z: number) => boolean, wait: boolean) {
    this.mx = this.my = this.turn = this.tilt = 0; const push = !(this.force && (this.age += dt) < 9) && Math.hypot(inp.mx, inp.my) > 0.15; if (push && !(this.lead && this.g && (this.age += dt) < 12)) { this.g = null; this.face = 0; return } if (inp.looked !== this.seen) { this.seen = inp.looked; this.hand = 1.1; if (!this.g) this.face = 0 } this.hand = this.force ? 0 : this.hand - dt; const aim = inp.hold || (inp.spray && !this.lead)
    const turn = (x: number, z: number, y: number | undefined, v: number) => { if (this.hand > 0 || aim) return; let e = Math.atan2(-(x - me.x), -(z - me.z)) - me.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); this.turn = Math.max(-v * dt, Math.min(v * dt, e * Math.min(1, dt * 9))); const p = y === undefined ? -0.08 : Math.atan2(y - me.eye, Math.max(0.5, Math.hypot(x - me.x, z - me.z))); this.tilt = Math.max(-1.6 * dt, Math.min(1.6 * dt, (p - me.pitch) * Math.min(1, dt * 6))) }
    const g = this.g; if (!g) { if (this.face > 0 && this.last?.fx !== undefined) { this.face -= dt; turn(this.last.fx, this.last.fz!, this.last.fy, 3.4) } return }
    const d = Math.hypot(g.x - me.x, g.z - me.z); if (d < g.near && (!g.see || clear(g.x, g.z))) { this.g = null; this.face = 1.2; return }
    if ((this.pt -= dt) <= 0) { this.pt = 0.45; this.path = find(grid, me.x, me.z, g.x, g.z); const e = this.path[this.path.length - 1]; if (this.path.length < 2 && !wait && Math.hypot(e[0] - g.x, e[1] - g.z) > g.near) { this.g = null; return } }
    const p = this.path; let i = 1; for (let k = Math.min(p.length - 1, Math.round(1.8 / grid.cs)); k > 1; k--) if (this.wide(grid, me.x, me.z, p[k][0], p[k][1])) { i = k; break } const q = p[i] ?? [g.x, g.z], dx = q[0] - me.x, dz = q[1] - me.z, l = Math.hypot(dx, dz) || 1, sn = Math.sin(me.yaw), cs = Math.cos(me.yaw), v = Math.min(1, 0.45 + d * 0.5) * (inp.hold ? 0 : 1); this.mx = ((dx * cs - dz * sn) / l) * v; this.my = ((dx * sn + dz * cs) / l) * v; 
    // 前面有關著的門：走到門的正前方、離一步，面向它
    let D: { x: number; z: number; ax: string } | null = null; if (grid.gate) for (let k = 1; k <= Math.round(1.9 / grid.cs) && k < p.length && !D; k++) D = grid.gate(Math.floor((p[k][1] - grid.z0) / grid.cs) * grid.nx + Math.floor((p[k][0] - grid.x0) / grid.cs))
    if (D) { const ex = D.x + (D.ax === 'x' ? 0 : me.x < D.x ? -1 : 1) - me.x, ez = D.z + (D.ax === 'x' ? (me.z < D.z ? -1 : 1) : 0) - me.z, el = Math.hypot(ex, ez), w = el < 0.15 || (el < 0.6 && this.st > 0.5) ? 0 : Math.min(1, 0.25 + el * 1.3) / el; this.mx = (ex * cs - ez * sn) * w; this.my = (ex * sn + ez * cs) * w; if (!w || this.st > 0.8) this.atGate += dt } else this.atGate = 0
    if (push) { this.mx = inp.mx; this.my = inp.my; if (inp.my > -0.3) return } const f = p[Math.min(p.length - 1, Math.round(1.5 / grid.cs))] ?? q; if (D) turn(D.x, D.z, undefined, 3); else turn(f[0], f[1], undefined, 3)
    if (Math.hypot(me.x - this.lx, me.z - this.lz) > 0.25) { this.lx = me.x; this.lz = me.z; this.st = 0 } else if (!inp.hold && (this.st += dt) > (wait ? 15 : 2.2)) this.g = null }
  /** 直線走得過去，而且一路不比原本的路危險 */
  private wide(g: Grid, x0: number, z0: number, x1: number, z1: number) { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / (g.cs * 0.5)); for (let i = 1; i <= n; i++) { const X = Math.floor((x0 + ((x1 - x0) * i) / n - g.x0) / g.cs), Z = Math.floor((z0 + ((z1 - z0) * i) / n - g.z0) / g.cs), c = X < 0 || Z < 0 || X >= g.nx || Z >= g.nz ? 0 : g.cost(Z * g.nx + X); if (c < 1 || c > 3) return false } return true }
}
