// 高樓火警：一整面外牆的窗戶格子。火會往上竄、往旁邊爬；水柱壓得住、放著又燒回來。純邏輯，可在 node 測試。
import { rng } from '../daily.ts'
export const COLS = 7, ROWS = 8, CW = 3.3, FH = 3, Y0 = 3.6, SILL = 0.9, WH = 1.4, WW = 1.7
export interface TV { id: string; who: 'ama' | 'agong' | 'kid' | 'guard' | 'cat' | 'dog'; kind: 'elder' | 'child' | 'adult' | 'cat' | 'dog'; name: string; r: number; c: number; at: number; life: number; max: number; grille: boolean; state: 'hidden' | 'wait' | 'basket' | 'safe' | 'lost'; bonus: boolean }
export interface TEvent { t: 'ignite' | 'glass' | 'appear' | 'lost' | 'out'; r: number; c: number; v?: TV }
const SPREAD = [[1, 0, 0.05], [0, 1, 0.024], [0, -1, 0.024], [-1, 0, 0.007], [2, 0, 0.008]] as const
const EMPTY: TEvent[] = []
const NAME: [TV['who'], TV['kind'], string][] = [['ama', 'elder', '阿嬤'], ['kid', 'child', '妹妹'], ['agong', 'elder', '阿公'], ['guard', 'adult', '管理員'], ['cat', 'cat', '橘貓'], ['agong', 'elder', '王伯伯'], ['dog', 'dog', '黑狗'], ['kid', 'child', '弟弟']]
export const FLOOR = (r: number) => `${'二三四五六七八九'[r]}樓`
export class TowerSim {
  burn = new Float32Array(COLS * ROWS); wet = new Float32Array(COLS * ROWS); heat = new Float32Array(COLS * ROWS); fuel = new Float32Array(COLS * ROWS).fill(1); soot = new Float32Array(COLS * ROWS); broken = new Uint8Array(COLS * ROWS); /** 曾經燒大過：壓滅時才算一次戰果 */ big = new Uint8Array(COLS * ROWS); people: TV[] = []; t = 0; used = 0; ev: TEvent[] = []; G: number; /** 水的效力：第一次玩加強，按一秒就滅一扇窗 */ ease = 1; private r: () => number
  constructor(seed: number, o: { wind?: boolean; rain?: boolean; k?: number } = {}) {
    const r = (this.r = rng('tower-' + seed)); this.G = (o.wind ? 1.25 : o.rain ? 0.88 : 1) * (o.k ?? 1); const c0 = 1 + ((r() * (COLS - 2)) | 0); this.burn[c0] = 0.9; this.burn[COLS + c0] = 0.7; this.fuel[c0] = 0.8
    const hot = () => this.burn.reduce((a, b) => a + (b > 0.25 ? 1 : 0), 0), N = Math.round(7 * (o.k ?? 1)); for (let i = 0; i < 1500 && hot() < N; i++) this.step(0.1); this.t = 0; this.ev.length = 0; for (let i = 0; i < this.burn.length; i++) if (this.burn[i] > 0.3) this.broken[i] = 1
    // 人：在火的上方與兩側，愈高愈急；一開始看得到一半，其他人稍後才到窗邊
    const free: number[] = []; for (let i = 0; i < ROWS * COLS; i++) { const R = (i / COLS) | 0; if (R >= 2 && !this.burn[i]) free.push(i) } const pick = (f: (i: number) => number) => { free.sort((a, b) => f(b) - f(a)); const k = free.splice((r() * Math.min(4, free.length)) | 0, 1)[0]; for (let q = free.length - 1; q >= 0; q--) if (Math.abs((free[q] % COLS) - (k % COLS)) <= 1 && ((free[q] / COLS) | 0) === ((k / COLS) | 0)) free.splice(q, 1); return k }
    const near = (i: number) => { const R = (i / COLS) | 0, c = i % COLS; return -Math.abs(c - c0) * 1.1 + R * 0.55 + r() * 2.2 }, far = (i: number) => Math.abs((i % COLS) - c0) + ((i / COLS) | 0) * 0.5 + r() * 2.5
    NAME.forEach(([who, kind, name], n) => { const i = pick(n % 2 ? far : near), bonus = kind === 'cat' || kind === 'dog', L = 104 + r() * 20 + (bonus ? 40 : 0) + n * 4; this.people.push({ id: 't' + n, who, kind, name, r: (i / COLS) | 0, c: i % COLS, at: [0, 0, 0, 16, 26, 34, 52, 60][n], life: L, max: L, grille: !bonus && n !== 0 && r() < 0.45, state: 'hidden', bonus }) }) }
  idx(r: number, c: number) { return r < 0 || c < 0 || r >= ROWS || c >= COLS ? -1 : r * COLS + c }
  step(dt: number) {
    this.t += dt; const { burn: B, wet: W, heat: H, fuel: F, G } = this
    for (let i = 0; i < B.length; i++) {
      const b = B[i], r = (i / COLS) | 0, c = i % COLS; W[i] = Math.max(0, W[i] - dt * 0.022); H[i] *= Math.exp(-dt * 0.007)
      if (b > 0) { F[i] = Math.max(0, F[i] - (dt * b) / 300); const cap = Math.min(1, F[i] * 2.4); B[i] = Math.max(0, b + dt * (b < cap ? 0.13 * (0.12 + b) * G * (1 - Math.min(1, W[i] * 1.5)) : -0.05)); if (B[i] < 0.03 && W[i] > 0.3) B[i] = 0; this.soot[i] = Math.min(1, this.soot[i] + dt * b * 0.05); if (B[i] > 0.35) this.big[i] = 1; if (B[i] > 0.42 && !this.broken[i]) { this.broken[i] = 1; this.ev.push({ t: 'glass', r, c }) }
        if (b > 0.35) for (const [dr, dc, k] of SPREAD) { const j = this.idx(r + dr, c + dc); if (j >= 0 && B[j] === 0 && F[j] > 0.25) H[j] += dt * b * k * G * (1 - W[j]) } }
      else if (H[i] > 1 && W[i] < 0.45) { B[i] = 0.07; H[i] = 0; this.ev.push({ t: 'ignite', r, c }) } }
    for (const p of this.people) { if (p.state === 'hidden') { if (this.t >= p.at) { p.state = 'wait'; this.ev.push({ t: 'appear', r: p.r, c: p.c, v: p }) } continue } if (p.state !== 'wait') continue; const i = this.idx(p.r, p.c), dn = this.idx(p.r - 1, p.c); p.life -= dt * (0.4 + B[i] * 3.2 + (dn >= 0 ? B[dn] * 0.9 : 0) + H[i] * 0.3); if (p.life <= 0) { p.state = 'lost'; this.ev.push({ t: 'lost', r: p.r, c: p.c, v: p }) } } }
  /** 水打在外牆 (x 從大樓左緣起算, y 高度)：回傳澆熄量 */
  splash(x: number, y: number, l0: number, fog: boolean) { const l = l0 * this.ease, c = Math.floor(x / CW), r = Math.floor((y - Y0) / FH), i = this.idx(r, c); if (i < 0) return 0; const u = Math.abs(x - (c + 0.5) * CW), v = y - Y0 - r * FH, k = u < WW / 2 + 0.12 && v > SILL - 0.15 && v < SILL + WH + 0.15 ? 1 : 0.35, b = this.burn[i], d = Math.min(b, l * k * (fog ? 0.06 : 0.085)); this.burn[i] = b - d < 0.04 ? 0 : b - d; if (b > 0 && this.burn[i] === 0 && this.big[i]) { this.big[i] = 0; this.ev.push({ t: 'out', r, c }) } this.wet[i] = Math.min(1, this.wet[i] + l * k * 0.055); this.heat[i] = Math.max(0, this.heat[i] - l * k * 0.05); const up = this.idx(r + 1, c); if (up >= 0) this.heat[up] = Math.max(0, this.heat[up] - l * k * 0.012); return d }
  total() { let s = 0; for (const b of this.burn) s += b; return s }
  drain() { const e = this.ev; if (!e.length) return EMPTY; this.ev = []; return e }
}
