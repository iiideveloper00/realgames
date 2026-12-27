// 關卡資料 → 0.25 m 格子。純資料，不碰 three.js，可在 node 測試。
export const C = 0.25
export const FUEL = {
  none: 0, floor: 1, wood: 2, sofa: 3, bed: 4, paper: 5, plastic: 6, oil: 7, curtain: 8, chem: 9,
} as const
export type FuelName = keyof typeof FUEL
/** ign 點燃所需熱量、hrr 每格 kW、dur 燒完秒數、smoke 發煙倍率、fh 火焰高度 */
export const FUELS = [
  { ign: 1e9, hrr: 0, dur: 2, smoke: 0, fh: 0 },
  { ign: 26, hrr: 5, dur: 168, smoke: 0.8, fh: 0.45 },
  { ign: 15, hrr: 20, dur: 456, smoke: 0.8, fh: 1.1 },
  { ign: 8, hrr: 30, dur: 360, smoke: 1.7, fh: 1.4 },
  { ign: 9, hrr: 26, dur: 360, smoke: 1.4, fh: 1.2 },
  { ign: 5, hrr: 22, dur: 264, smoke: 0.7, fh: 1.3 },
  { ign: 13, hrr: 26, dur: 360, smoke: 2.2, fh: 1.2 },
  { ign: 5, hrr: 42, dur: 624, smoke: 1.4, fh: 1.3 },
  { ign: 4, hrr: 14, dur: 72, smoke: 0.8, fh: 1.9 },
  { ign: 9, hrr: 60, dur: 624, smoke: 2.2, fh: 2.2 },
]
export type FloorKind = 'tile' | 'wood' | 'concrete' | 'terrazzo' | 'asphalt' | 'soil'
export type WallKind = 'plaster' | 'tile' | 'concrete' | 'steel' | 'facade' | 'plank'
export interface Room { out?: boolean; /** 室外區正面那道牆只畫 x0–x1、多高；高 0＝不畫 */ skin?: [number, number, number]; id: string; x: number; z: number; w: number; d: number; h?: number; floor: FloorKind; wall: WallKind; name?: string; lamp?: 'tube' | 'round' | 'high' | 'none' }
export interface DoorDef { id: string; x: number; z: number; ax: 'x' | 'z'; w?: number; kind: 'wood' | 'steel' | 'glass' | 'gap' | 'roller'; h?: number; locked?: boolean; open?: boolean; swing?: 1 | -1; out?: boolean }
export interface WinDef { x: number; z: number; ax: 'x' | 'z'; w: number; sill?: number; top?: number }
export interface PropDef { t: string; x: number; z: number; r?: number; w?: number; d?: number; h?: number; v?: number }
export interface VictimDef { id: string; kind: 'adult' | 'elder' | 'child' | 'cat' | 'dog'; x: number; z: number; r?: number; state: 'down' | 'sit'; name: string; look?: number; life?: number; hidden?: boolean }
export interface LevelDef {
  id: string; w: number; d: number; h: number; rooms: Room[]; doors: DoorDef[]; wins: WinDef[]; props: PropDef[]
  victims: VictimDef[]; ignite: { x: number; z: number; r: number; burn?: number }[]; /** 進場那一刻才點著的小火：大小固定，不受預燃影響 */ late?: { x: number; z: number; r: number; burn?: number }[]; weak?: { x: number; z: number; w: number; d: number }[]
  spawn: { x: number; z: number; yaw: number; /** 開場低頭看門把 */ pitch?: number }; exits: { x: number; z: number; w: number; d: number }[]; power?: boolean
  pre?: Record<string, { T?: number; s?: number; o2?: number; gas?: number; dens?: number }>; growth?: number; prerun?: number; /** 預燃到這個火勢就停 */ maxBurn?: number
}
/** 家具佔位：[寬, 深, 高, 燃料, 燃料量] */
export const PROP_FOOT: Record<string, [number, number, number, FuelName, number]> = {
  sofa: [2, 0.9, 0.8, 'sofa', 1], sofa1: [0.95, 0.9, 0.8, 'sofa', 1], table: [1.1, 0.6, 0.42, 'wood', 0.6], dining: [1.4, 0.85, 0.75, 'wood', 0.7],
  chair: [0.45, 0.45, 0.9, 'wood', 0.35], tv: [1.6, 0.42, 1.15, 'plastic', 0.8], shelf: [1, 0.32, 1.95, 'paper', 1.3], bed: [1.6, 2, 0.55, 'bed', 1],
  bed1: [1, 1.95, 0.55, 'bed', 1], ward: [1.3, 0.6, 2.1, 'wood', 1.2], counter: [1, 0.6, 0.9, 'wood', 1], stove: [0.8, 0.6, 0.9, 'oil', 1.2],
  sink: [1, 0.6, 0.9, 'wood', 0.8], hood: [0, 0, 0, 'none', 0], cabinet: [0, 0, 0, 'none', 0], fridge: [0.7, 0.7, 1.75, 'plastic', 0.7], gas: [0.4, 0.4, 1.2, 'none', 0],
  washer: [0.65, 0.65, 0.95, 'plastic', 0.6], plant: [0.45, 0.45, 1.2, 'wood', 0.3], curtain: [1.6, 0.22, 2.2, 'curtain', 1], shoe: [1, 0.35, 1.05, 'wood', 0.9],
  desk: [1.2, 0.6, 0.75, 'wood', 0.9], toilet: [0.4, 0.65, 0.75, 'none', 0], basin: [0.6, 0.45, 0.85, 'none', 0], rug: [2, 1.4, 0, 'curtain', 0.6],
  bike: [1.7, 0.4, 1, 'plastic', 0.4], boxes: [1.1, 0.9, 1.3, 'paper', 1], boxes2: [0.6, 0.5, 0.75, 'paper', 0.8], pallet: [1.2, 1, 1.15, 'paper', 1.4], rack: [2.75, 1, 4.2, 'paper', 1.8],
  drum: [0.6, 0.6, 0.9, 'chem', 1.4], forklift: [1.2, 2.4, 2.1, 'plastic', 0.6], locker: [0.9, 0.5, 1.85, 'none', 0], hydrant: [0.7, 0.25, 1.4, 'none', 0], pic: [0, 0, 0, 'none', 0], photos: [0, 0, 0, 'none', 0], clock: [0, 0, 0, 'none', 0], slips: [0, 0, 0, 'none', 0],
  /* 城外篇：停著的車（會被引燃／不會）、電動車、油罐車（兩台會動的，由 ops 接手）、水槽、柴堆；block＝看不見的佔位 */ car: [4.4, 1.75, 1.4, 'plastic', 1.1], carx: [4.4, 1.75, 1.4, 'none', 0], ev: [4.5, 1.75, 1.45, 'plastic', 3], tanker: [8.5, 2.5, 2.6, 'plastic', 1.2], bath: [5.75, 2.75, 1.1, 'none', 0], logs: [1.8, 0.6, 1.15, 'wood', 1.5], block: [1, 1, 1, 'none', 0], bench: [2, 0.6, 0.45, 'wood', 0.7],
  scooter: [1.75, 0.6, 1.1, 'plastic', 0.8], pillar: [0.5, 0.5, 9, 'none', 0], lantern: [0, 0, 0, 'none', 0], altar: [1.2, 0.5, 1.1, 'wood', 1], exitsign: [0, 0, 0, 'none', 0], ext: [0.25, 0.25, 0.6, 'none', 0], ducts: [0, 0, 0, 'none', 0], toys: [0.8, 0.6, 0.1, 'plastic', 0.4],
}
export interface Door extends DoorDef { idx: number; w: number; h: number; open01: number; target: number; state: 'closed' | 'crack' | 'open' | 'broken'; a: number; b: number; cells: number[]; temp: number; hp: number; armed: number }
export interface Win extends WinDef { idx: number; sill: number; top: number; room: number; broken: boolean; hot: number; nx: number; nz: number }
export interface Link { a: number; b: number; w: number; sf: number; door: number; win: number; open: boolean }
export class Level {
  def: LevelDef; nx: number; nz: number; n: number
  solid: Uint8Array; room: Int16Array; door: Int16Array; obst: Float32Array; mat: Uint8Array; fuel: Float32Array; top: Float32Array; weak: Uint8Array; ceil: Float32Array
  rooms: Room[]; doors: Door[] = []; wins: Win[] = []; links: Link[] = []
  constructor(def: LevelDef) {
    this.def = def; this.rooms = def.rooms
    const nx = this.nx = Math.round(def.w / C), nz = this.nz = Math.round(def.d / C), n = this.n = nx * nz
    this.solid = new Uint8Array(n).fill(1); this.room = new Int16Array(n).fill(-1); this.door = new Int16Array(n).fill(-1)
    this.obst = new Float32Array(n); this.mat = new Uint8Array(n); this.fuel = new Float32Array(n); this.top = new Float32Array(n); this.weak = new Uint8Array(n)
    this.ceil = new Float32Array(n).fill(def.h)
    def.rooms.forEach((r, i) => this.each(r.x, r.z, r.w, r.d, (k) => {
      this.solid[k] = 0; this.room[k] = i; this.ceil[k] = r.h ?? def.h
      if (r.floor === 'wood') { this.mat[k] = FUEL.floor; this.fuel[k] = 0.5 }
    }))
    def.doors.forEach((d, idx) => {
      const w = d.w ?? 0.9, h = d.h ?? 2.1, wx = d.ax === 'x' ? w : C, wz = d.ax === 'x' ? C : w, cells: number[] = []
      this.each(d.x - wx / 2, d.z - wz / 2, wx, wz, (k) => { this.solid[k] = 0; this.door[k] = idx; cells.push(k) })
      const [ox, oz] = d.ax === 'x' ? [0, 1] : [1, 0]
      const open = d.kind === 'gap' || !!d.open
      const D: Door = { ...d, idx, w, h, open01: open ? 1 : 0, target: open ? 1 : 0, state: open ? 'open' : 'closed', cells, temp: 20, hp: 100, armed: 0,
        a: this.roomAt(d.x - ox * 0.4, d.z - oz * 0.4), b: this.roomAt(d.x + ox * 0.4, d.z + oz * 0.4) }
      this.doors.push(D)
      const H = Math.min(D.a >= 0 ? this.hOf(D.a) : 99, D.b >= 0 ? this.hOf(D.b) : 99)
      this.links.push({ a: D.a, b: D.b, w, sf: Math.max(0, (H === 99 ? def.h : H) - h), door: idx, win: -1, open: true })
      for (const k of cells) this.ceil[k] = h
    })
    // 相鄰而沒有牆的分區自動連通
    for (let a = 0; a < this.rooms.length; a++) for (let b = a + 1; b < this.rooms.length; b++) {
      let c = 0
      for (let z = 0; z < nz; z++) for (let x = 0; x < nx; x++) {
        const k = z * nx + x; if (this.room[k] !== a && this.room[k] !== b) continue
        const o = this.room[k] === a ? b : a
        if (x + 1 < nx && this.room[k + 1] === o) c++
        if (z + 1 < nz && this.room[k + nx] === o) c++
      }
      if (c) this.links.push({ a, b, w: c * C * 0.5, sf: 0, door: -1, win: -1, open: true })
    }
    def.wins.forEach((w, idx) => {
      const [ox, oz] = w.ax === 'x' ? [0, 1] : [1, 0]
      const p = this.roomAt(w.x + ox * 0.4, w.z + oz * 0.4), m = this.roomAt(w.x - ox * 0.4, w.z - oz * 0.4), plus = p >= 0 && !(this.rooms[p].out && m >= 0), room = plus ? p : m, s = plus ? 1 : -1 // 窗戶屬於室內那一側
      const top = w.top ?? 2.1, sill = w.sill ?? 0.9
      this.wins.push({ ...w, idx, sill, top, room, broken: false, hot: 0, nx: ox * s, nz: oz * s })
      this.links.push({ a: room, b: -1, w: w.w * Math.min(1, (top - sill) / 1.6), sf: Math.max(0, this.hOf(room) - top), door: -1, win: idx, open: false })
    })
    for (const p of def.props) {
      const f = PROP_FOOT[p.t]; if (!f) throw new Error('unknown prop ' + p.t)
      let w = p.w ?? f[0], d = p.d ?? f[1]; const h = p.h ?? f[2]
      if (!w || !d) continue
      if (Math.round((p.r ?? 0) / 90) % 2) [w, d] = [d, w]
      const rug = h < 0.2
      this.each(p.x - w / 2, p.z - d / 2, w, d, (k) => {
        if (this.solid[k]) return
        if (!rug) { this.obst[k] = Math.max(this.obst[k], h) }
        this.top[k] = Math.max(this.top[k], Math.min(h, 2.6))
        if (f[3] !== 'none') { this.mat[k] = FUEL[f[3]]; this.fuel[k] = f[4] }
      })
    }
    for (const w of def.weak ?? []) this.each(w.x, w.z, w.w, w.d, (k) => { if (!this.solid[k] && !this.obst[k]) this.weak[k] = 1 })
  }
  each(x: number, z: number, w: number, d: number, f: (k: number, ix: number, iz: number) => void) {
    const x0 = Math.max(0, Math.round(x / C)), x1 = Math.min(this.nx, Math.max(x0 + 1, Math.round((x + w) / C)))
    const z0 = Math.max(0, Math.round(z / C)), z1 = Math.min(this.nz, Math.max(z0 + 1, Math.round((z + d) / C)))
    for (let j = z0; j < z1; j++) for (let i = x0; i < x1; i++) f(j * this.nx + i, i, j)
  }
  idx(x: number, z: number) { const i = Math.floor(x / C), j = Math.floor(z / C); return i < 0 || j < 0 || i >= this.nx || j >= this.nz ? -1 : j * this.nx + i }
  private grp: number[] | null = null
  /** to＝改成走到這一點。逃生路線：從 (x,z) 走到出口要依序穿過哪些門。關著的門、鎖住的門、很燙的房間都算比較遠 */
  route(x: number, z: number, hot: (room: number) => number = () => 0, to?: { x: number; z: number }): Door[] {
    if (!this.grp) { const g = this.grp = this.rooms.map((_, i) => i), f = (i: number): number => (g[i] === i ? i : (g[i] = f(g[i]))); for (const k of this.links) if (k.door < 0 && k.win < 0) g[f(k.a)] = f(k.b); g.forEach((_, i) => (g[i] = f(i))) }
    const g = this.grp, G = (r: number) => (r < 0 ? -1 : g[r]), here = G(this.roomAt(x, z)), ends = new Set(to ? [G(this.roomAt(to.x, to.z))] : this.def.exits.map((e) => G(this.roomAt(e.x + e.w / 2, e.z + e.d / 2)))); if (here < 0 || ends.has(here)) return []
    const D = this.doors, n = D.length, dist = new Array<number>(n).fill(1e9), prev = new Array<number>(n).fill(-1), done = new Set<number>(), cost = (d: Door) => (d.locked && d.state !== 'broken' && d.open01 < 0.5 ? 400 : d.open01 < 0.5 ? 4 : 0) + [d.a, d.b].reduce((s, r) => s + (r < 0 ? 200 : hot(r)), 0)
    for (const d of D) if (G(d.a) === here || G(d.b) === here) dist[d.idx] = Math.hypot(d.x - x, d.z - z) + cost(d)
    for (;;) {
      let u = -1; for (let i = 0; i < n; i++) if (!done.has(i) && dist[i] < 1e9 && (u < 0 || dist[i] < dist[u])) u = i; if (u < 0) return []; done.add(u); const d = D[u]
      if (ends.has(G(d.a)) || ends.has(G(d.b))) { const out: Door[] = []; for (let i = u; i >= 0; i = prev[i]) out.unshift(D[i]); return out }
      for (const e of D) { if (done.has(e.idx)) continue; const s = [d.a, d.b].some((r) => r >= 0 && (G(e.a) === G(r) || G(e.b) === G(r))); if (!s) continue; const c = dist[u] + Math.hypot(e.x - d.x, e.z - d.z) + cost(e); if (c < dist[e.idx]) { dist[e.idx] = c; prev[e.idx] = u } }
    }
  }
  roomAt(x: number, z: number) { const k = this.idx(x, z); return k < 0 ? -1 : this.room[k] }
  hOf(r: number) { return r < 0 ? this.def.h : this.rooms[r].h ?? this.def.h }
  roomId(id: string) { return this.rooms.findIndex((r) => r.id === id) }
  doorOpenCell(k: number) { const d = this.door[k]; return d < 0 ? 1 : this.doors[d].open01 }
  /** 走路用：牆、關著的門、家具都擋 */
  blocked(k: number) { return k >= 0 && (this.solid[k] === 1 || this.obst[k] > 0.35 || (this.door[k] >= 0 && this.doors[this.door[k]].open01 < 0.7)) }
}
