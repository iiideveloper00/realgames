// 活的火：格子（燃料、熱、濕度、燒焦）＋ 每個空間的上下兩層煙氣模型（溫度、煙層厚度、氧氣、未燃氣）。
// 蔓延靠格子，煙層下降／開門轉強／閃燃／爆燃靠兩層模型。
import { C, FUEL, FUELS, Level } from './level.ts'
export interface Zone { A: number; H: number; s: number; T: number; dens: number; o2: number; gas: number; steam: number; Q: number; burning: number; flash: number; flashed: boolean; roll: number; vent: number; Tw: number; rolled: boolean; hold: boolean }
export type FireEvent = { t: 'flashover' | 'window' | 'backdraft' | 'rollover' | 'collapse' | 'oilflare' | 'charge'; room?: number; win?: number; door?: number; x?: number; z?: number }
const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const cl = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x)
let seed = 7
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }
const NO_EVENTS: readonly FireEvent[] = Object.freeze([])
export class FireSim {
  L: Level; z: Zone[]; burn: Float32Array; heat: Float32Array; wet: Float32Array; char: Float32Array; hole: Float32Array; integ: Float32Array; steamC: Float32Array
  light: Float32Array; sC: Float32Array; cf: Float32Array; private tmp: Float32Array; private o4: Int32Array; private o8: Int32Array
  t = 0; acc = 0; ev: FireEvent[] = []; wideStream = false; growth: number; waterUsed = 0; list: number[] = []
  ambient = 22; wind = 0; gasOn = true; peak = 1
  // 共用的火焰批次只保留識別與版本，不持有上一關的地圖。
  readonly fieldId = {}
  revision = 0
  private interior: Uint8Array
  constructor(L: Level) {
    this.L = L; const n = L.n, X = L.nx; this.o4 = new Int32Array([1, -1, X, -X]); this.o8 = new Int32Array([1, -1, X, -X, X + 1, X - 1, 1 - X, -X - 1]); this.growth = L.def.growth ?? 1; seed = 7
    this.burn = new Float32Array(n); this.heat = new Float32Array(n); this.wet = new Float32Array(n); this.char = new Float32Array(n); this.hole = new Float32Array(n)
    this.integ = new Float32Array(n).fill(1); this.light = new Float32Array(n); this.sC = new Float32Array(n); this.cf = new Float32Array(n); this.tmp = new Float32Array(n); this.steamC = new Float32Array(n)
    this.z = L.rooms.map((r) => ({ A: r.w * r.d, H: r.h ?? L.def.h, s: 0, T: this.ambient, dens: 0, o2: 1, gas: 0, steam: 0, Q: 0, burning: 0, flash: 0, flashed: false, roll: 0, vent: 0, Tw: this.ambient, rolled: false, hold: false }))
    // 牆和門洞的位置固定，只有門的開度會變。鄰接門洞的格子仍逐次讀取。
    this.interior = new Uint8Array(n)
    for (let i=X+1; i<n-X-1; i++) {
      if (!L.solid[i+1] && !L.solid[i-1] && !L.solid[i+X] && !L.solid[i-X] &&
          L.door[i+1]<0 && L.door[i-1]<0 && L.door[i+X]<0 && L.door[i-X]<0) this.interior[i]=1
    }
    this.kindle(L.def.ignite)
    for (const [id, p] of Object.entries(L.def.pre ?? {})) { const z = this.z[L.roomId(id)]; Object.assign(z, p); if (p.T) z.Tw = p.T * 0.8; if (p.gas) z.hold = true }
    for (let i = 0; i < n; i++) if (L.room[i] >= 0) this.sC[i] = this.z[L.room[i]].s
  }
  /** 點火 */
  kindle(l: { x: number; z: number; r: number; burn?: number }[], char = 0) { this.revision++; const { L } = this; for (const g of l) L.each(g.x - g.r, g.z - g.r, g.r * 2, g.r * 2, (k) => { if (!L.solid[k] && L.fuel[k] > 0) { this.burn[k] = g.burn ?? 0.6; this.heat[k] = FUELS[L.mat[k]].ign; this.char[k] = Math.max(this.char[k], char) } }) }
  /** 以固定 0.1 s 步進 */
  advance(dt: number) { this.acc += Math.min(dt, 0.3); while (this.acc >= 0.1) { this.acc -= 0.1; this.step(0.1) } }
  step(dt: number) {
    const { L, burn, heat, wet, char } = this, { nx, nz, n, solid, room, mat, fuel, door } = L
    this.t += dt; this.list.length = 0; this.revision++
    for (const z of this.z) { z.Q = 0; z.burning = 0 }
    const G = this.growth, off = this.o8
    for (let i = 0; i < n; i++) {
      if (wet[i] > 0) wet[i] = Math.max(0, wet[i] - dt * 0.004 - (heat[i] > 3 ? dt * 0.009 : 0))
      const r = room[i]; if (r < 0) { continue }
      const z = this.z[r], m = mat[i]
      if (burn[i] <= 0.001) {
        // 上層熱煙輻射：愈熱愈多可燃物同時被烤到燃點
        if (fuel[i] > 0 && z.T > 280) heat[i] += dt * G * (z.T - 280) / 260 * (0.6 + z.s / z.H) * (1 - wet[i])
        heat[i] = Math.max(0, heat[i] - dt * (0.25 + heat[i] * 0.012) - (wet[i] > 0.1 ? dt * 3 * wet[i] : 0))
        if (fuel[i] > 0 && heat[i] > FUELS[m].ign * (1 + 4 * wet[i]) && z.o2 > 0.4) { burn[i] = 0.08 }
        continue
      }
      const F = FUELS[m], o = sm(0.35, 0.72, z.o2)
      const tgt = (fuel[i] > 0 ? 1 : 0) * (0.12 + 0.88 * o) * (m === FUEL.oil && !this.gasOn ? 0.5 : 1)
      burn[i] += (tgt - burn[i]) * dt * (tgt > burn[i] ? 0.16 * G * Math.max(0, 1 - wet[i] * 4) : 0.6)
      if (wet[i] > 0.25) burn[i] -= dt * wet[i] * 0.5
      fuel[i] -= dt * burn[i] / F.dur
      char[i] = Math.min(1, char[i] + dt * burn[i] * 0.03)
      if (fuel[i] <= 0) { fuel[i] = 0; burn[i] -= dt * 0.25; char[i] = 1 }
      if (burn[i] <= 0.01) { burn[i] = 0; heat[i] *= 0.4; continue }
      heat[i] = Math.min(F.ign * 1.4, heat[i] + dt * 2)
      z.Q += burn[i] * F.hrr * (0.35 + 0.65 * o); z.burning++; z.dens += dt * burn[i] * F.smoke * 0.0016 / Math.max(6, z.A) * 12
      z.gas = Math.min(1, z.gas + dt * burn[i] * F.hrr * (1 - o) * 0.00016 * 20 / Math.max(10, z.A))
      this.list.push(i)
      const p = dt * burn[i] * G * (0.5 + F.hrr / 40)
      for (let q = 0; q < 8; q++) {
        const j = i + off[q]; if (j < 0 || j >= n || solid[j] || burn[j] > 0) continue
        if (door[j] >= 0 && L.doors[door[j]].open01 < 0.5) continue
        heat[j] += p * (q < 4 ? 1 : 0.6) * (1 - 0.85 * wet[j])
        char[j] = Math.min(0.75, char[j] + p * 0.012)
      }
      // 較遠的輻射與飛火，讓火能跳過走道
      if (rnd() < dt * 1.5 * burn[i]) {
        const a = rnd() * 6.283, d = 2 + rnd() * 4, j = i + Math.round(Math.cos(a) * d) + Math.round(Math.sin(a) * d) * nx
        if (j >= 0 && j < n && !solid[j] && burn[j] <= 0 && fuel[j] > 0 && room[j] === r) heat[j] += 2.2 * G * (1 - wet[j]) * F.hrr / 25
      }
    }
    this.zones(dt); this.fields(dt); this.doorsAndFloor(dt)
  }
  private zones(dt: number) {
    const amb = this.ambient
    for (let i = 0; i < this.z.length; i++) {
      const z = this.z[i], V = z.s * z.A
      if (this.L.rooms[i].out) { z.s = Math.max(0, z.s - dt * 0.6); z.T += (amb - z.T) * dt; z.o2 = 1; z.dens = Math.max(0, z.dens - dt * 0.2); z.gas = 0; z.roll = 0; continue }
      const gen = z.Q * 0.0019 * (1 - 0.65 * z.s / z.H)
      z.s = Math.min(z.H - 0.12, z.s + gen * dt / z.A)
      z.T += dt * (z.Q * 1.0 - 0.105 * (z.T - z.Tw) * z.A - 0.05 * (z.T - amb) * z.A) / (1.5 * (V + z.A * 0.7))
      z.T = cl(z.T, amb, 1050); z.Tw += ((z.T - z.Tw) * 0.02 - (z.Tw - amb) * 0.006) * dt
      if (z.hold) { z.T = Math.max(z.T, 420); z.o2 = Math.min(z.o2, 0.32); z.gas = Math.max(z.gas, 0.8); z.s = Math.max(z.s, z.H - 0.55); z.dens = Math.max(z.dens, 1.1) }
      z.o2 = cl(z.o2 - dt * z.Q * 1.5 / (3600 * z.A * z.H) + dt * 0.0005 * (1 - z.o2))
      z.dens = cl(z.dens, 0, 1.4); if (z.Q < 40 && z.T < 90) { z.dens = Math.max(0, z.dens - dt * 0.003) }
      if (z.Q < 25 && z.T < 90) z.s = Math.max(0, z.s - dt * 0.0035)
      z.steam = Math.max(0, z.steam - dt * 0.22); z.vent = 0
      if (z.T < 220) z.gas = Math.max(0, z.gas - dt * 0.05)
      const roll = sm(330, 540, z.T) * sm(0.35, 0.7, z.o2)
      if (z.roll > 0.4 && !z.rolled) { z.rolled = true; this.ev.push({ t: 'rollover', room: i }) } else if (z.roll < 0.12) z.rolled = false
      z.roll += (roll - z.roll) * dt * 0.8
      if (z.T > 545 && z.o2 > 0.45 && z.burning > 6) z.flash += dt; else z.flash = Math.max(0, z.flash - dt * 0.7)
      if (z.flash > 5 && !z.flashed) this.flashover(i)
      if (z.flashed && z.T < 260) { z.flashed = false; z.flash = 0 }
    }
    const L = this.L
    for (const k of L.links) {
      let phi = 1, h = 2.1
      if (k.door >= 0) { const d = L.doors[k.door]; phi = Math.max(0.012, d.open01); h = d.h; if (d.open01 > 0.15) for (const q of [k.a, k.b]) if (q >= 0) this.z[q].hold = false }
      else if (k.win >= 0) { if (!L.wins[k.win].broken) continue; h = 1.2 }
      this.exchange(k.a, k.b, k.w * phi, k.sf, h, dt, k.door < 0 && k.win < 0)
    }
  }
  private exchange(a: number, b: number, w: number, sf: number, h: number, dt: number, wide: boolean) {
    const A = a >= 0 ? this.z[a] : null, B = b >= 0 ? this.z[b] : null; if (!A && !B) return
    const oa = A ? Math.max(0, A.s - sf) : 0, ob = B ? Math.max(0, B.s - sf) : 0
    const from = oa > ob ? A : B, to = oa > ob ? B : A, d = Math.abs(oa - ob)
    if (from && d > 0.001) {
      let v = w * (wide ? 1.6 : to ? 1.1 : 0.5) * d * (0.55 + from.T / 380) * dt
      v = Math.min(v, d * from.A * 0.2, to ? d * to.A * 0.35 : 1e9)
      from.s -= v / from.A
      if (!to) { from.vent += v / dt }
      if (to) {
        const V = to.s * to.A, nv = V + v
        to.T += (from.T - 0.12 * (from.T - this.ambient) - to.T) * v / (nv + to.A * 0.25)
        to.dens += (from.dens - to.dens) * v / (nv + 0.01)
        to.gas = cl(to.gas + (from.gas - to.gas) * v / (nv + to.A) * 0.4)
        to.s = Math.min(to.H - 0.1, to.s + v / to.A)
      }
      // 對外排煙時，新鮮空氣補進來：煙變淡但火得到氧氣
      if (!to) from.dens = Math.max(0, from.dens - v / from.A * 0.12)
    }
    const Ta = A ? A.T : this.ambient, Tb = B ? B.T : this.ambient, qa = A ? A.o2 : 1, qb = B ? B.o2 : 1
    const f = w * h * 0.16 * (0.4 + Math.sqrt(Math.abs(Ta - Tb)) / 9 + (wide ? 1 : 0)) * dt
    if (A) A.o2 = cl(A.o2 + (qb - qa) * Math.min(0.4, f / (A.A * A.H)) * 1.6)
    if (B) B.o2 = cl(B.o2 + (qa - qb) * Math.min(0.4, f / (B.A * B.H)) * 1.6)
  }
  flashover(i: number) {
    this.revision++
    const z = this.z[i], { L } = this; z.flashed = true; z.roll = 1; z.T = Math.max(z.T, 760)
    for (let k = 0; k < L.n; k++) if (L.room[k] === i && L.fuel[k] > 0 && this.wet[k] < 0.5) this.burn[k] = Math.max(this.burn[k], 0.75)
    for (const w of L.wins) if (w.room === i) this.breakWin(w.idx)
    this.ev.push({ t: 'flashover', room: i })
  }
  breakWin(i: number) { const w = this.L.wins[i]; if (w.broken) return; w.broken = true; this.ev.push({ t: 'window', win: i, x: w.x, z: w.z }) }
  private fields(dt: number) {
    const O = this.o4 /* 四個鄰居的位移：不要在每一格裡新建陣列 */, { L, burn, light, tmp, sC, cf } = this, { nx, n, room, solid, door } = L
    // 火光場：在可通行的格子間擴散，牆吃掉光
    for (let it = 0; it < 2; it++) {
      for (let i = nx + 1; i < n - nx - 1; i++) {
        if (solid[i]) { tmp[i] = 0; continue }
        // 四周全空時，直接照原順序加總，不用逐一查牆和門的開度。
        if (this.interior[i]) {
          tmp[i] = burn[i] * 0.24 * (0.4 + FUELS[L.mat[i]].hrr / 26) + (light[i+1] + light[i-1] + light[i+nx] + light[i-nx]) / 4 * 0.965
          continue
        }
        let s = 0, c = 0
        for (let q = 0; q < 4; q++) { const o = O[q], j = i + o; if (solid[j]) continue; if (door[j] >= 0 && L.doors[door[j]].open01 < 0.3) continue; s += light[j]; c++ }
        tmp[i] = burn[i] * 0.24 * (0.4 + FUELS[L.mat[i]].hrr / 26) + (c ? s / Math.max(c, 3.4) * 0.965 : 0)
      }
      light.set(tmp)
    }
    for (let i = nx + 1; i < n - nx - 1; i++) {
      let r = room[i]
      if (r < 0) {
        if (solid[i]) { // 牆格取鄰居最大值，讓牆面貼圖取樣不會變暗
          let s = 0, c = 0, f = 0, l = 0; for (let q = 0; q < 4; q++) { const o = O[q]; if (!solid[i + o]) { s += sC[i + o]; f += cf[i + o]; l += light[i + o]; c++ } }
          if (c) { sC[i] = s / c; cf[i] = f / c } light[i] = c ? l / c : 0
          continue
        }
        const d = L.doors[door[i]]; const a = d.a >= 0 ? this.z[d.a].s : 0, b = d.b >= 0 ? this.z[d.b].s : 0
        sC[i] += ((d.open01 > 0.25 ? (a + b) / 2 : 0) - sC[i]) * dt * 2; cf[i] = d.open01 > 0.4 ? (cf[i + 1] + cf[i - 1] + cf[i + nx] + cf[i - nx]) / 4 : 0
        continue
      }
      const z = this.z[r]
      let s = 0, c = 0, f = 0
      if (this.interior[i]) {
        const a=sC[i]
        s=(sC[i+1]-a)+(sC[i-1]-a)+(sC[i+nx]-a)+(sC[i-nx]-a)
        f=cf[i+1]+cf[i-1]+cf[i+nx]+cf[i-nx]; c=4
      } else for (let q = 0; q < 4; q++) { const o = O[q], j = i + o; if (solid[j]) continue; s += sC[j] - sC[i]; f += cf[j]; c++ }
      sC[i] += s * 0.2 + (z.s - sC[i]) * dt * 0.9
      const src = burn[i] > 0.3 ? burn[i] * sm(120, 380, z.T) * 1.5 * FUELS[L.mat[i]].hrr / 30 : 0
      cf[i] = cl(Math.max(src, (c ? f / c : 0) * (1 - dt * (0.9 - 0.75 * z.roll))) , 0, 1)
      if (cf[i] < z.roll * 0.55) cf[i] += (z.roll * 0.75 - cf[i]) * dt * 0.6
      if (this.steamC[i] > 0) this.steamC[i] = Math.max(0, this.steamC[i] - dt * 0.8)
    }
    for (const w of L.wins) if (!w.broken) { const z = this.z[w.room]; if (z && z.T > 430 && z.s > z.H - w.top) { w.hot += dt; if (w.hot > 9) this.breakWin(w.idx) } }
  }
  private doorsAndFloor(dt: number) {
    const { L } = this
    for (const d of L.doors) {
      if (d.kind === 'gap') continue
      const prev = d.open01; d.open01 += cl(d.target - d.open01, -dt * 1.4, dt * 1.4)
      const Ta = d.a >= 0 ? this.z[d.a] : null, Tb = d.b >= 0 ? this.z[d.b] : null
      const hot = Math.max(Ta && Ta.s > 0.6 ? Ta.T : 20, Tb && Tb.s > 0.6 ? Tb.T : 20)
      d.temp += (hot * (d.open01 > 0.5 ? 0.35 : 0.55) - d.temp) * dt * 0.03
      // 爆燃：缺氧、高溫、充滿未燃氣的房間突然得到空氣
      if (d.open01 > 0.45 && prev <= 0.45 && d.armed <= 0) for (let side = 0; side < 2; side++) {
        const me = side ? d.b : d.a, ot = side ? d.a : d.b
        if (me < 0) continue; const oz = ot >= 0 ? this.z[ot].o2 : 1
        if (oz > 0.6 && this.backdraftRisk(me) > 0.5) { d.armed = 1.7; this.ev.push({ t: 'charge', door: d.idx, room: me }); break }
      }
      if (d.armed > 0) { d.armed -= dt; if (d.armed <= 0) this.backdraft(d.idx) }
      if (d.kind === 'wood' && d.state !== 'broken' && d.open01 < 0.3) {
        const k = d.cells[d.cells.length >> 1]; let b = 0
        for (const o of [1, -1, L.nx, -L.nx, 2, -2, 2 * L.nx, -2 * L.nx]) b += this.burn[k + o] || 0
        d.hp -= dt * (b * 0.5 + (hot > 500 ? 0.35 : 0)); for (const c of d.cells) this.char[c] = Math.max(this.char[c], 1 - d.hp / 100)
        if (d.hp <= 0) { d.state = 'broken'; d.target = 1 }
      }
    }
    if (L.def.weak) for (let i = 0; i < L.n; i++) if (L.weak[i] && !this.hole[i]) {
      const z = this.z[L.room[i]]; this.integ[i] -= dt * (this.burn[i] * 0.02 + (z ? sm(200, 600, z.T) * 0.004 : 0)) * (1 - this.wet[i] * 0.8)
      this.char[i] = Math.max(this.char[i], cl(1.15 - this.integ[i]) * 0.9); if (this.integ[i] <= 0) this.cave(i)
    }
  }
  /** 人踩在燒弱的樓板上：承重再往下掉。回傳剩餘強度 */
  tread(i: number, dt: number) { if (i < 0 || !this.L.weak[i] || this.hole[i]) return 1; if (this.integ[i] < 0.72) for (const o of [0, 1, -1, this.L.nx, -this.L.nx]) if (this.L.weak[i + o]) this.integ[i + o] -= dt * 0.17; if (this.integ[i] <= 0) this.cave(i); return this.integ[i] }
  private cave(i: number) { const { nx } = this.L; const cx = i % nx, cz = (i / nx) | 0; for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) { const q = (cz + j) * nx + cx + k; if (this.L.weak[q] && j * j + k * k < 6) { this.hole[q] = 1; this.burn[q] = 0; this.L.fuel[q] = 0 } } this.ev.push({ t: 'collapse', x: (cx + 0.5) * C, z: (cz + 0.5) * C }) }
  /** 蓋上鍋蓋：隔絕空氣，油火直接熄滅 */
  lid() { this.revision++; for (let i = 0; i < this.L.n; i++) if (this.L.mat[i] === FUEL.oil) { this.burn[i] = 0; this.heat[i] = 0; this.L.fuel[i] = 0; this.wet[i] = Math.max(this.wet[i], 0.5) } }
  oilBurning() { for (const i of this.list) if (this.L.mat[i] === FUEL.oil && this.burn[i] > 0.05) return true; return false }
  snapshot() { const L = this.L, A = [this.burn, this.heat, this.wet, this.char, this.hole, this.integ, this.light, this.sC, this.cf, L.fuel].map((a) => a.slice()); return { A, z: structuredClone(this.z), t: this.t, gasOn: this.gasOn, peak: this.peak, growth: this.growth, water: this.waterUsed, d: L.doors.map((d) => [d.open01, d.target, d.state, d.temp, d.hp, d.locked ?? false] as const), w: L.wins.map((w) => [w.broken, w.hot] as const) } }
  restore(s: ReturnType<FireSim['snapshot']>) { this.revision++; const L = this.L; [this.burn, this.heat, this.wet, this.char, this.hole, this.integ, this.light, this.sC, this.cf, L.fuel].forEach((a, i) => a.set(s.A[i])); this.z = structuredClone(s.z); this.t = s.t; this.gasOn = s.gasOn; this.peak = s.peak; this.growth = s.growth; this.waterUsed = s.water; this.steamC.fill(0); this.ev = []; L.doors.forEach((d, i) => { const q = s.d[i]; d.open01 = q[0]; d.target = q[1]; d.state = q[2]; d.temp = q[3]; d.hp = q[4]; d.locked = q[5]; d.armed = 0 }); L.wins.forEach((w, i) => { w.broken = s.w[i][0]; w.hot = s.w[i][1] }) }
  /** 0–1：>0.5 開門就會爆燃 */
  backdraftRisk(r: number) { const z = this.z[r]; return sm(0.2, 0.6, z.gas) * sm(240, 380, z.T) * sm(0.62, 0.42, z.o2) }
  backdraft(di: number) {
    this.revision++
    const d = this.L.doors[di]; const hot = d.a >= 0 && (d.b < 0 || this.z[d.a].gas >= this.z[d.b].gas) ? d.a : d.b, z = this.z[hot]
    if (z.T < 230) return
    z.gas = 0; z.o2 = 0.75; z.T = Math.max(z.T, 720); z.roll = 1
    const o = hot === d.a ? d.b : d.a; if (o >= 0) { const y = this.z[o]; y.T = Math.min(620, y.T + 260); y.roll = 1; y.s = Math.max(y.s, 1.2); y.dens = Math.max(y.dens, 0.7) }
    for (let k = 0; k < this.L.n; k++) if (this.L.room[k] === hot && this.L.fuel[k] > 0 && this.wet[k] < 0.4 && rnd() < 0.5) this.burn[k] = Math.max(this.burn[k], 0.6)
    this.ev.push({ t: 'backdraft', door: di, room: hot, x: d.x, z: d.z })
  }
  /** 水打到表面 */
  splash(x: number, y: number, zz: number, lit: number, fog: boolean) {
    this.revision++ // 水打在未起火的牆上也會改變濕度貼圖。
    const { L } = this, rad = fog ? 2 : this.wideStream ? 3 : 1, c = L.idx(x, zz); if (c < 0) return 0
    let steam = 0; const cx = c % L.nx, cz = (c / L.nx) | 0, w0 = lit / (fog ? 9 : 4)
    for (let j = -rad; j <= rad; j++) for (let i = -rad; i <= rad; i++) {
      if (cx + i < 0 || cx + i >= L.nx || cz + j < 0 || cz + j >= L.nz) continue
      const k = (cz + j) * L.nx + cx + i, f = 1 / (1 + (i * i + j * j) * (fog ? 0.6 : 1)), w = w0 * f
      if (L.solid[k]) { this.wet[k] = Math.min(1, this.wet[k] + w * 0.8); continue }
      if (this.burn[k] > 0) {
        if (L.mat[k] === FUEL.oil && !fog && w > 0.01) { if (rnd() < 0.05) { this.ev.push({ t: 'oilflare', x, z: zz }); const z = this.z[L.room[k]]; if (z) { z.T += 45; } for (const o of [2, -2, 2 * L.nx, -2 * L.nx, 3]) if (L.fuel[k + o] > 0) this.heat[k + o] += 8 } this.burn[k] = Math.max(0.3, this.burn[k] - w * 0.4); continue }
        this.burn[k] = Math.max(0, this.burn[k] - w * (fog ? 2.8 : 4.2) * (L.mat[k] === FUEL.floor ? 2.2 : 1)); steam += w; this.steamC[k] = 1
      }
      const h = this.heat[k]; if (h > 0) { this.heat[k] = Math.max(0, h - w * 22); if (h > 5) steam += w * 0.4 }
      this.wet[k] = Math.min(1, this.wet[k] + w * 1.4)
    }
    const r = L.roomAt(x, zz); if (r >= 0 && steam) { const z = this.z[r]; z.T -= Math.min(z.T - this.ambient, steam * 260 / (z.A * 0.8 + 6)); z.steam = cl(z.steam + steam * 0.6 / z.A) }
    return steam
  }
  /** 水霧穿過上層熱煙：吸熱降溫，是避免閃燃的正確做法 */
  cool(x: number, y: number, zz: number, lit: number) {
    const r = this.L.roomAt(x, zz); if (r < 0) return 0; const z = this.z[r]; if (y < z.H - z.s || z.T < 90) return 0
    const e = lit * 900 / (z.A * 0.7 + z.s * z.A * 0.5 + 6) * Math.min(1, z.T / 400); z.T = Math.max(80, z.T - e); z.steam = cl(z.steam + lit * 0.5 / z.A); z.gas = Math.max(0, z.gas - lit * 0.5 / z.A)
    z.flash = Math.max(0, z.flash - lit * 0.6); return lit
  }
  /** 某高度的空氣溫度 */
  tempAt(x: number, y: number, zz: number) {
    const r = this.L.roomAt(x, zz); if (r < 0) return this.ambient
    const z = this.z[r], b = z.H - z.s, up = sm(b - 0.35, b + 0.35, y)
    let rad = 0; const c = this.L.idx(x, zz), cx = c % this.L.nx, cz = (c / this.L.nx) | 0
    const { nx, nz, room } = this.L
    const x0=Math.max(0,cx-8), x1=Math.min(nx-1,cx+8), z1=Math.min(nz-1,cz+8)
    for (let Z=Math.max(0,cz-8);Z<=z1;Z++) {
      const row=Z*nx, j=Z-cz
      for (let X=x0;X<=x1;X++) {
        const b2=this.burn[row+X]
        if (b2>0.05 && room[row+X]===r) { const i=X-cx; rad+=b2/(1+(i*i+j*j)*0.3) }
      }
    }
    return this.ambient + (z.T - this.ambient) * (up * 0.85 + (1 - up) * 0.17) + Math.min(420, rad * 52)
  }
  /** 煙的遮蔽程度 0–1（某高度） */
  smokeAt(x: number, y: number, zz: number) { const r = this.L.roomAt(x, zz); if (r < 0) return 0; const z = this.z[r]; return sm(z.H - z.s - 0.3, z.H - z.s + 0.3, y) * cl(z.dens) }
  totalBurn() { let s = 0; for (const i of this.list) if (this.burn[i] > 0.06) s += this.burn[i]; return s }
  roomBurn(r: number) { return this.z[r].burning }
  drain() { const e = this.ev; if (!e.length) return NO_EVENTS; this.ev = []; return e }
}
