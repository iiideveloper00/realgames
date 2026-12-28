import { clamp, hash2, noise2 } from '../core/util';

export interface CutResult { vol: number; solid: number; depth: number; pipe: boolean }

/**
 * 可變形的土：高度場 h＋表面鬆土厚度 l。
 * 原狀土幾乎能直立，鬆土只能堆到安息角；太陡就往下滑，體積守恆。
 * 只模擬「醒著」的 8x8 小塊，靜止就睡著，手機上才撐得住。
 */
export class Soil {
  readonly S: number;
  h: Float32Array; l: Float32Array; o: Float32Array;
  hard: Uint8Array;
  /** 地下管線頂部高度（NaN＝沒有） */
  pipe: Float32Array;
  rand: Float32Array;
  readonly T: number; active: Uint8Array;
  /** 需要更新網格／貼圖的區塊 */
  chunkDirty: Uint8Array; readonly C: number;   // 0 沒動 1 整塊 2 只有 chunkRect 那一小塊
  chunkRect: Int16Array;
  stateRects: number[][] = [];
  wet = 0;                 // 0 乾 … 1 泥濘
  collapsed = 0;           // 這一格崩落的原狀土體積（給音效與粒子）
  collapseAt = { x: 0, y: 0, z: 0 };
  moved = 0; activeTiles = 0; lastMs = 0;
  /** 附近有重機壓著邊坡：x,z,半徑 */
  surcharge: { x: number; z: number; r: number }[] = [];
  private flip = false;
  constructor(readonly n: number, readonly cell: number, readonly ox: number, readonly oz: number, readonly chunk = 64) {
    this.S = n + 1; const N = this.S * this.S;
    this.h = new Float32Array(N); this.l = new Float32Array(N); this.o = new Float32Array(N); this.hard = new Uint8Array(N); this.pipe = new Float32Array(N).fill(NaN); this.rand = new Float32Array(N);
    for (let j = 0; j < this.S; j++) for (let i = 0; i < this.S; i++) this.rand[j * this.S + i] = hash2(i * 3 + 11, j * 5 + 3) * .6 + noise2(i * .23, j * .23) * .4;
    this.T = Math.ceil(this.S / 8); this.active = new Uint8Array(this.T * this.T);
    this.C = Math.ceil(n / chunk); this.chunkDirty = new Uint8Array(this.C * this.C).fill(1); this.chunkRect = new Int16Array(this.C * this.C * 4);
  }
  get area() { return this.cell * this.cell; }
  height(x: number, z: number, a = this.h) {
    const S = this.S, fx = clamp((x - this.ox) / this.cell, 0, S - 1.001), fz = clamp((z - this.oz) / this.cell, 0, S - 1.001);
    const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * S + i;
    return (a[k] * (1 - u) + a[k + 1] * u) * (1 - v) + (a[k + S] * (1 - u) + a[k + S + 1] * u) * v;
  }
  inside(x: number, z: number, m = 0) { return x > this.ox + m && z > this.oz + m && x < this.ox + this.n * this.cell - m && z < this.oz + this.n * this.cell - m; }
  normal(x: number, z: number) { const e = this.cell; const dx = this.height(x - e, z) - this.height(x + e, z), dz = this.height(x, z - e) - this.height(x, z + e), l = Math.hypot(dx, dz, 2 * e); return { x: dx / l, y: 2 * e / l, z: dz / l }; }

  touch(i0: number, j0: number, i1: number, j1: number, wake = true) {
    const S = this.S; i0 = Math.max(0, i0 - 1); j0 = Math.max(0, j0 - 1); i1 = Math.min(S - 1, i1 + 1); j1 = Math.min(S - 1, j1 + 1); if (i1 < i0 || j1 < j0) return;
    if (wake) this.asleep = false;
    if (wake) for (let b = j0 >> 3; b <= j1 >> 3; b++) for (let a = i0 >> 3; a <= i1 >> 3; a++) this.active[b * this.T + a] = 6;
    this.mark(i0, j0, i1, j1);
    // 合併重疊的髒區
    for (const r of this.stateRects) if (i0 <= r[2] + 2 && i1 >= r[0] - 2 && j0 <= r[3] + 2 && j1 >= r[1] - 2) { r[0] = Math.min(r[0], i0); r[1] = Math.min(r[1], j0); r[2] = Math.max(r[2], i1); r[3] = Math.max(r[3], j1); return; }
    this.stateRects.push([i0, j0, i1, j1]);
  }
  /** 只標網格要重送的範圍 */
  mark(i0: number, j0: number, i1: number, j1: number) {
    const S = this.S, c = this.chunk, C = this.C, u0 = Math.max(0, i0 - 1), v0 = Math.max(0, j0 - 1), u1 = Math.min(S - 1, i1 + 1), v1 = Math.min(S - 1, j1 + 1);   // 再多一圈：旁邊的法線也要重算
    for (let b = Math.max(0, ((j0 - 1) / c) | 0); b <= Math.min(C - 1, (j1 / c) | 0); b++) for (let a = Math.max(0, ((i0 - 1) / c) | 0); a <= Math.min(C - 1, (i1 / c) | 0); a++) { const k = b * C + a, q = k * 4, R = this.chunkRect; if (!this.chunkDirty[k]) { this.chunkDirty[k] = 2; R[q] = u0; R[q + 1] = v0; R[q + 2] = u1; R[q + 3] = v1; } else { R[q] = Math.min(R[q], u0); R[q + 1] = Math.min(R[q + 1], v0); R[q + 2] = Math.max(R[q + 2], u1); R[q + 3] = Math.max(R[q + 3], v1); } }
  }
  touchAll() { this.chunkDirty.fill(1); this.stateRects = [[0, 0, this.S - 1, this.S - 1]]; }

  /**
   * 沿著一條刀線（世界座標 a→b，半寬 hw）把高於刀線的土刮走。
   * maxVol：最多能帶走多少（鬆方），maxBite：單次最深。
   */
  cut(ax: number, ay: number, az: number, bx: number, by: number, bz: number, nx: number, nz: number, hw: number, maxVol: number, maxBite: number, pad = .16): CutResult {
    const S = this.S, c = this.cell, res: CutResult = { vol: 0, solid: 0, depth: 0, pipe: false };
    const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1e-4, ux = dx / L, uz = dz / L;
    const ex = Math.abs(nx) * hw + pad, ez = Math.abs(nz) * hw + pad;
    const i0 = Math.max(4, Math.ceil((Math.min(ax, bx) - ex - this.ox) / c)), i1 = Math.min(S - 5, Math.floor((Math.max(ax, bx) + ex - this.ox) / c));
    const j0 = Math.max(4, Math.ceil((Math.min(az, bz) - ez - this.oz) / c)), j1 = Math.min(S - 5, Math.floor((Math.max(az, bz) + ez - this.oz) / c));
    let hit = false;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const px = this.ox + i * c - ax, pz = this.oz + j * c - az;
      if (Math.abs(px * nx + pz * nz) > hw) continue;
      const t = (px * ux + pz * uz) / L; if (t < -pad / L || t > 1 + pad / L) continue;
      const y = ay + (by - ay) * clamp(t), k = j * S + i; let d = this.h[k] - y; if (d <= 0) continue;
      res.depth = Math.max(res.depth, d); d = Math.min(d, maxBite);
      if (this.hard[k]) d = Math.min(d, this.l[k]);
      if (d <= .0005) continue;
      const loose = Math.min(this.l[k], d), sol = d - loose; let v = (loose + sol * 1.22) * this.area;
      if (res.vol + v > maxVol) { const f = Math.max(0, (maxVol - res.vol) / v); if (f < .02) continue; d *= f; v *= f; }
      this.h[k] -= d; this.l[k] = Math.max(0, this.l[k] - d); res.vol += v; res.solid += Math.max(0, d - loose) * this.area; hit = true;
      if (this.h[k] < this.pipe[k]) res.pipe = true;
    }
    if (hit) this.touch(i0, j0, i1, j1);
    return res;
  }
  /** 放下鬆土；回傳實際放下的量 */
  deposit(x: number, z: number, vol: number, r = .35) {
    if (vol <= 0 || !this.inside(x, z, 1.2)) return 0;
    const S = this.S, c = this.cell, fx = (x - this.ox) / c, fz = (z - this.oz) / c, R = Math.max(1, Math.ceil(r / c)); let w = 0; const ci = Math.round(fx), cj = Math.round(fz);
    const ww: number[] = [];
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const d = Math.hypot(ci + i - fx, cj + j - fz) * c, q = Math.max(0, 1 - d / (r + c * .6)) * (.55 + .9 * this.rand[(cj + j) * S + ci + i]); ww.push(q); w += q; }
    let k = 0; const q = vol / this.area / (w || 1);
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const id = (cj + j) * S + ci + i, a = ww[k++] * q; this.h[id] += a; this.l[id] += a; }
    this.touch(ci - R, cj - R, ci + R, cj + R); return vol;
  }
  press(x: number, z: number, r: number, d: number) {
    const S = this.S, c = this.cell, i0 = Math.max(1, Math.ceil((x - r - this.ox) / c)), i1 = Math.min(S - 2, Math.floor((x + r - this.ox) / c)), j0 = Math.max(1, Math.ceil((z - r - this.oz) / c)), j1 = Math.min(S - 2, Math.floor((z + r - this.oz) / c));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j * S + i; if (!this.hard[k]) { const q = Math.min(d, this.l[k] * .25 + d * .2); this.h[k] -= q; this.l[k] = Math.max(0, this.l[k] - q * 1.6); } }
  }

  /** 邊坡滑動：滑動面以上的土整塊鬆掉，再由 relax 往下流 */
  slide(x0: number, x1: number, z0: number, z1: number, tan: number, max = 1.7) {
    const c = this.cell, S = this.S, i0 = Math.round((x0 - this.ox) / c), i1 = Math.round((x1 - this.ox) / c), j0 = Math.round((z0 - this.oz) / c), j1 = Math.round((z1 - this.oz) / c); let v = 0;
    for (let i = i0; i <= i1; i++) { const y0 = this.h[j0 * S + i], e = clamp(Math.min(i - i0, i1 - i) * c / 1.2); for (let j = j0; j <= j1; j++) { const k = j * S + i, d = Math.min(max, (this.h[k] - y0 - (j - j0) * c * tan) * e); if (d > .05 && !this.hard[k]) { this.l[k] = Math.max(this.l[k], d); v += d * this.area; } } }
    this.touch(i0, j0, i1, j1); return v;
  }
  /** 崩落與滑動。budget 限制每格最多處理幾個小塊 */
  private asleep = false;
  relax(dt: number, budget = 90) {
    if (this.asleep) return;
    const t0 = performance.now(), S = this.S, T = this.T, h = this.h, l = this.l, c = this.cell;
    this.collapsed = 0; this.moved = 0; this.flip = !this.flip;
    const loose = Math.tan((35 - 13 * this.wet) * Math.PI / 180) * c, solidT = (2.9 - 1.75 * this.wet) * c, k0 = clamp(dt * 60, .4, 2) * .24;
    let done = 0, cx = 0, cy = 0, cz = 0;
    for (let q = 0; q < T * T; q++) {
      const t = this.flip ? q : T * T - 1 - q; if (!this.active[t]) continue; if (done++ > budget) break;
      const ti = t % T, tj = (t / T) | 0, i0 = Math.max(1, ti * 8), i1 = Math.min(S - 2, ti * 8 + 7), j0 = Math.max(1, tj * 8), j1 = Math.min(S - 2, tj * 8 + 7);
      let mv = 0, load = 0;
      if (this.surcharge.length) { const wx = this.ox + (ti * 8 + 4) * c, wz = this.oz + (tj * 8 + 4) * c; for (const s of this.surcharge) load = Math.max(load, 1 - Math.hypot(s.x - wx, s.z - wz) / s.r); }
      const sol = solidT * (1 - .42 * clamp(load));
      for (let jj = j0; jj <= j1; jj++) for (let ii = i0; ii <= i1; ii++) {
        const i = this.flip ? ii : i0 + i1 - ii, j = this.flip ? jj : j0 + j1 - jj, a = j * S + i;
        for (let e = 0; e < 4; e++) {
          const b = e === 0 ? a + 1 : e === 1 ? a + S : e === 2 ? a + S + 1 : a + S - 1, f = e < 2 ? 1 : 1.414;
          let d = h[a] - h[b], s = a, g = b; if (d < 0) { d = -d; s = b; g = a; }
          const lim = loose * f * (.78 + .44 * this.rand[s]); if (d <= lim) continue;
          let m = Math.min((d - lim) * k0, l[s]);
          if (m > 2e-4) { h[s] -= m; l[s] -= m; h[g] += m; l[g] += m; mv += m; }
          if (!this.hard[s]) { const dd = h[s] - h[g], sl = sol * f * (.7 + .6 * this.rand[s]); if (dd > sl) { m = (dd - sl) * .3; h[s] -= m; l[s] = Math.max(0, l[s] - m); h[g] += m * 1.1; l[g] += m * 1.1; mv += m; this.collapsed += m * this.area; cx += (this.ox + i * c) * m; cy += h[s] * m; cz += (this.oz + j * c) * m; } }
        }
      }
      if (mv > .0016) { this.moved += mv * this.area; this.touch(i0, j0, i1, j1, false); this.active[t] = 6; if (ti) this.wakeTile(t - 1); if (ti < T - 1) this.wakeTile(t + 1); if (tj) this.wakeTile(t - T); if (tj < T - 1) this.wakeTile(t + T); }
      else this.active[t]--;
    }
    if (this.collapsed > 0) { const m = this.collapsed / this.area; this.collapseAt = { x: cx / m, y: cy / m, z: cz / m }; }
    this.asleep = !done; this.activeTiles = done; this.lastMs = performance.now() - t0;
  }
  private wakeTile(t: number) { if (this.active[t] < 2) this.active[t] = 2; }
  wakeAll() { this.asleep = false; this.active.fill(6); }
}
