import { clamp, fbm, noise2, rng, smooth } from '../core/util';
import type { Soil } from './soil';
import type { Design } from './layout';

/** 溪口小鎮：一條街，兩排空地。施工中的那塊永遠在原點，其他建築照街上的相對位置擺 */
export const STREET = -19, PITCH = 22;
/** 第 i 塊地在「目前施工 cur」座標裡的位置與朝向 */
export function plotAt(i: number, cur: number): [number, number, number] { const a = Math.floor(i / 2) - Math.floor(cur / 2), s = cur & 1 ? -1 : 1, same = (i & 1) === (cur & 1); return [a * s * PITCH, same ? 0 : STREET * 2, same ? 0 : Math.PI]; }

export function townHeight(x: number, z: number) {
  const d = Math.hypot(x, z + 19), off = Math.abs(z + 19); let h = (fbm(x * .16 + 40, z * .16 + 9, 3) - .5) * .14 + (fbm(x * 1.3, z * 1.3, 2) - .5) * .05; if (off < 5.6) h = -.03; else if (off < 6.4) h = -.03 * (6.4 - off) / .8 + h * (off - 5.6) / .8;
  const k = smooth(38, 130, off); h += k * (3 + 9 * fbm(x * .013 + 2, z * .013 + 8, 3)) + smooth(110, 380, d) * smooth(60, 200, off) * (18 + 40 * fbm(x * .006 + 3, z * .006 + 7, 4)); return h;
}
export function fillTown(s: Soil) { s.l.fill(0); s.hard.fill(0); s.pipe.fill(NaN); for (let j = 0; j < s.S; j++) for (let i = 0; i < s.S; i++) { const k = j * s.S + i, x = s.ox + i * s.cell, z = s.oz + j * s.cell; s.h[k] = s.o[k] = townHeight(x, z); if (Math.abs(z - STREET) < 6) s.hard[k] = 1; } s.active.fill(0); s.touchAll(); }
export function townSurface(x: number, z: number): [number, number] {
  const n = fbm(x * .22 + 5, z * .22, 4), n2 = noise2(x * .9, z * .9), off = Math.abs(z - STREET); let g = smooth(.26, .42, n + .1 + (n2 - .5) * .12), r = 0; const w = Math.max(Math.abs(x) / 12.2, Math.abs(z - .6) / 10.4); g *= smooth(.86, 1.02, w + (n2 - .5) * .16);
  const dr = (1 - smooth(2.4, 3.2, Math.abs(x - 8) + (n2 - .5))) * (z < -5 && z > -14 ? 1 : 0); r = Math.max(r, dr); g *= 1 - dr; if (off < 6.2) { g = off > 5.7 ? g : 0; r = Math.max(r, off > 5.7 ? 0 : .8); } return [clamp(g), clamp(r)];
}

// ───────── 格子藍圖：負的是挖、正的是堆 ─────────
export const GN = 12, GM = 7, GC = .9, GZ = 2.2;
export type Plan = number[];                      // GN×GM，單位：格深（−2,−1,0,1,2），0＝不動
export const LOT = { cx: 0, cz: 1.1, hx: 5.2, hz: 4.2 };
export const DESIGN_LOT: Design = { ...LOT, y0: 0, k: 0, tol: .13 };
const LV = [-.95, -.55, 0, .5, 1.05];
export const planOf = (s: string): Plan => [...s].map(c => 'dc.fh'.indexOf(c) - 2);
export const planStr = (p: Plan) => p.map(v => 'dc.fh'[v + 2]).join('');
/** 整地用的凹凸：平均為零，推一推剛好填滿 */
export function addBumps(s: Soil, seed: number) { const r = rng(seed + 3), B = Array.from({ length: 9 }, (_, i) => ({ x: -3.9 + (i % 3) * 3.9 + (r() - .5) * 1.6, z: LOT.cz - 3 + ((i / 3) | 0) * 3 + (r() - .5) * 1.4, r: 1.5 + r() * .7, h: (i & 1 ? -1 : 1) * (.26 + r() * .22) })); const L: number[] = []; let m = 0; for (let j = 0; j < s.S; j++) for (let i = 0; i < s.S; i++) { const x = s.ox + i * s.cell, z = s.oz + j * s.cell; if (Math.abs(x) > LOT.hx + .1 || Math.abs(z - LOT.cz) > LOT.hz + .1) continue; let v = (noise2(x * 1.1 + seed, z * 1.1) - .5) * .16; for (const b of B) v += b.h * (1 - smooth(.15, 1, Math.hypot(x - b.x, z - b.z) / b.r)); L.push(j * s.S + i, v); m += v; } m = m / (L.length / 2) - .015; for (let q = 0; q < L.length; q += 2) s.h[L[q]] += L[q + 1] - m; s.touchAll(); }
export function planDesign(p: Plan): Design { const h = new Float32Array(GN * GM); p.forEach((v, i) => { h[i] = v ? LV[v + 2] : NaN; }); return { cx: 0, cz: GZ, hx: GN * GC / 2, hz: GM * GC / 2, y0: 0, k: 0, tol: .17, map: { n: GN, m: GM, c: GC, h } }; }
export const planVol = (p: Plan) => p.reduce((a, v) => { if (v < 0) a.cut -= LV[v + 2] * GC * GC; else if (v > 0) a.fill += LV[v + 2] * GC * GC; return a; }, { cut: 0, fill: 0 });
export const canBuild = (v: ReturnType<typeof planVol>) => v.cut > 1.5 && v.fill <= v.cut * 1.15 + .2;
export const validPlan = (p?: string) => typeof p === 'string' && p.length === GN * GM && !/[^dc.fh]/.test(p) && canBuild(planVol(planOf(p)));
/** 依種子長出一份藍圖 */
export function makePlan(kind: string, seed: number): Plan {
  const r = rng(seed * 7919 + 13), p: Plan = new Array(GN * GM).fill(0), at = (i: number, j: number) => j * GN + i, flip = r() < .5; const set = (i: number, j: number, v: number) => { if (i >= 0 && j >= 0 && i < GN && j < GM) p[at(flip ? GN - 1 - i : i, j)] = v; };
  const blob = (cx: number, cz: number, rx: number, rz: number, lo: number, hi: number) => { const ph = r() * 9; for (let j = 0; j < GM; j++) for (let i = 0; i < GN; i++) { const a = Math.atan2(j - cz, i - cx), q = Math.hypot((i - cx) / rx, (j - cz) / rz) * (1 + .16 * Math.sin(a * 3 + ph)); if (q < 1) set(i, j, q < .58 ? hi : lo); } };
  if (kind === 'pond') { blob(3.4 + r(), 3, 3.1, 2.7, -1, -2); blob(9.6, 3 + (r() - .5), 1.9, 2.2, 1, 2); }
  else if (kind === 'pool') { for (let j = 1; j < 6; j++) for (let i = 1; i < 7; i++) if (j < 5) set(i, j, i > 3 ? -2 : -1); blob(9.9, 3, 1.7, 2.6, 1, 2); }
  else if (kind === 'hill') { blob(8.2, 3, 2.5, 2.6, 1, 2); blob(2.3, 3, 2.4, 3.1, -1, -2); }
  else if (kind === 'ditch') { const a = 1 + ((r() * 2) | 0); for (let i = 0; i < 9; i++) { const j = i < 4 ? a : i === 4 ? -1 : a + 3; if (j >= 0) set(i, j, -1); } for (let j = a; j <= a + 3; j++) set(4, j, -1); for (let j = 1; j < 6; j++) for (const i of [10, 11]) set(i, j, 1); }
  else { for (let j = 1; j < 6; j++) for (let i = 1; i < 8; i++) if (i === 1 || i === 7 || j === 1 || j === 5) set(i, j, -1); blob(10, 3, 1.6, 2.6, 1, 2); }          // 條形基礎
  return p;
}
