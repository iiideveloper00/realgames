import { fillPort, portHeight, portSurface } from './portland';
import { clamp, fbm, lerp, noise2, smooth } from '../core/util';
import type { Soil } from './soil';
import { fillHill, hillHeight, hillSurface } from './hill';
import { fillTown, townHeight, townSurface } from './town';

/** 世界座標：x 沿著河，z 正向＝往北過河。單位公尺。可挖範圍是 ±32。 */
export const HALF = 32, N = 256, CELL = 0.25;
export const CREST = 2.4;                 // 堤頂高
export const ROAD_W = 3.4;                // 路半寬
export const PIT = { cx: 0, cz: 1.8, hx: 2.5, hz: 1.5, depth: -1.3 };
export const PIPE = { x: 4.35, y: -.85 };   // 地下水管，沿 z 走
export const BREACH = { x0: -20.5, x1: -13.5 };
export const LOAD = { x: 15, z: -25 };       // 裝土斗
export const roadY = (z: number) => lerp(.06, CREST, clamp((z + 21) / 20));

/** zb,s：從 z=zb 起往上斜 s 的坡面；z0：輔助模式最近可下斗的 z；ax=1：機具在東側、沿 x 往回刮 */
export interface Design { cx: number; cz: number; hx: number; hz: number; y0: number; k: number; tol: number; zb?: number; s?: number; z0?: number; ax?: 1; /** 格子藍圖：每格的目標高度，NaN＝不動 */ map?: { n: number; m: number; c: number; h: Float32Array } }
export const DESIGN_PIT: Design = { ...PIT, y0: PIT.depth, k: 0, tol: .16 };
export const DESIGN_ROAD: Design = { cx: 0, cz: -10.5, hx: 3, hz: 8.5, y0: roadY(-10.5), k: CREST / 20, tol: .15 };
export const DESIGN_DIKE: Design = { cx: (BREACH.x0 + BREACH.x1) / 2, cz: 2.4, hx: 3.4, hz: 1.1, y0: CREST - .15, k: 0, tol: .14 };
export const designY = (d: Design, z: number) => { const y = d.y0 + (z - d.cz) * d.k; return d.s ? Math.max(y, d.y0 + (z - d.zb!) * d.s) : y; };

/** 某一點的設計高度；格子藍圖外回傳 null */
export function designAt(d: Design, x: number, z: number): number | null { if (!d.map) return designY(d, z); const { n, m, c, h } = d.map, i = Math.floor((x - d.cx + d.hx) / c), j = Math.floor((z - d.cz + d.hz) / c); if (i < 0 || j < 0 || i >= n || j >= m) return null; const v = h[j * n + i]; return Number.isNaN(v) ? null : v; }

const riverShift = (x: number) => { const a = Math.max(0, Math.abs(x) - 60); return Math.sin(x * .011) * a * .35; };
function leveeProfile(z: number) {
  if (z < 4) return z < 1 ? CREST * smooth(-3.4, 1.1, z) : CREST;
  if (z < 11) return lerp(CREST, -2.6, clamp((z - 4) / 6.6));
  if (z < 15.4) return -2.75;
  if (z < 21.6) return lerp(-2.6, CREST, clamp((z - 15.4) / 6));
  if (z < 24.5) return CREST;
  return lerp(CREST, .7, smooth(24.5, 29, z));
}
const gapProfile = (z: number) => (z < 5 ? lerp(.02, .12, clamp((z + 4) / 6)) : lerp(.12, -2.6, clamp((z - 5) / 5.6)));

/** 各任務的初始地形。1 挖地基 2 整路 3 吊梁 4 颱風 5 通車；6 開挖山坡 7 打樁 8 吊房子 9 豪雨 10 交屋 */
export function baseHeight(x: number, z: number, m: number) {
  if (m >= 21) return portHeight(x, z, m);
  if (m >= 11) return townHeight(x, z);
  if (m >= 6) return hillHeight(x, z, m);
  const zz = z - riverShift(x), ax = Math.abs(x);
  let h = leveeProfile(zz);
  const gap = 1 - smooth(m === 1 ? 7.5 : 5, m === 1 ? 11.5 : 7, ax);
  if (gap > 0 && zz < 13) h = lerp(h, gapProfile(zz), gap);
  if (m >= 2 && zz < 6 && ax < 12) {
    const r = zz < 3.2 ? roadY(z) : lerp(CREST, -1.2, clamp((zz - 3.2) / 5)); const side = r - Math.max(0, ax - ROAD_W - .5) / 1.6;
    if (z > -21.5) h = Math.max(h, side);
  }
  const flat = clamp((Math.abs(z) > 32 || ax > 32) ? 1 : 0), rough = zz > 5 && zz < 21 ? .35 : 1;
  h += (fbm(x * .16 + 40, z * .16 + 9, 3) - .5) * .22 * rough + (fbm(x * 1.3, z * 1.3, 2) - .5) * .05;
  if (zz > 9 && zz < 17) h += (fbm(x * .3, z * .3, 3) - .5) * .7;
  if (m >= 2 && ax < ROAD_W && z < 3.4) { const r = z < -21 ? .06 : roadY(z); h = lerp(h, r, 1 - smooth(ROAD_W - .6, ROAD_W, ax)); }
  if (m === 1 && ax < ROAD_W && z < -16) h = lerp(h, .05, .8);
  if (m === 2 && ax < 3.6) {              // 待整平的路基：坑洞＋土堆
    const holes = [[-.6, -6.4, 2.3, .85], [.7, -13.6, 2.5, .8]]; for (const [hx, hz, r, d] of holes) h -= d * (1 - smooth(.35, 1, Math.hypot((x - hx) / 1.15, z - hz) / r));
    const bumps = [[1.4, -3, 1.5, .34], [-1.5, -10, 1.5, .4], [1.3, -17.2, 1.7, .32], [-1.6, -17, 1.2, .25]]; for (const [hx, hz, r, d] of bumps) h += d * (1 - smooth(.2, 1, Math.hypot(x - hx, z - hz) / r));
    h += (noise2(x * 1.1, z * 1.1) - .5) * .16;
  }
  if (ax < 5 && z > 21.9 && z < 60) h = lerp(h, z < 24.5 ? CREST - .03 : lerp(CREST - .03, .67, smooth(24.5, 46, z)), (1 - smooth(ROAD_W, ROAD_W + 2, ax)) * (1 - smooth(50, 60, z)));
  // 橋台座前要露出來：把座墊前的土降下去
  if (ax < 6 && zz < 26) { const t = .42 + Math.max(0, ax - 3.72) * 1.5; if (m >= 2 && z > 1.6 && z < 10) h = Math.min(h, t - Math.max(0, z - 3.5) * .62); if (z > 14 && z < 21.95) h = Math.min(h, t - Math.max(0, 20.2 - z) * .62); }
  if (m === 4) {
    const bx = smooth(BREACH.x0 - 1.8, BREACH.x0 + .6, x) * (1 - smooth(BREACH.x1 - .6, BREACH.x1 + 1.8, x));
    if (bx > 0 && zz > -5 && zz < 9) { const lo = 1.5 + (noise2(x * .8, 3) - .5) * .35; h = Math.min(h, lerp(h, Math.min(h, lo), bx)); }
  }
  if (flat || ax > 26 || z < -26) {
    // 外圍：緩坡，遠處丘陵
    const d = Math.hypot(x, z * 1.0), hill = smooth(110, 380, d) * (18 + 34 * fbm(x * .006 + 3, z * .006 + 7, 4)); if (zz < 4) h += hill * smooth(0, -90, zz + 40); else h += hill * smooth(40, 130, zz);
  }
  return h;
}

export function fillSoil(s: Soil, m: number, row = 0, end = s.S) {
  if (m >= 21) return fillPort(s, m, row, end);
  if (m >= 11) return fillTown(s);
  if (m >= 6) return fillHill(s, m);
  if (!row) { s.l.fill(0); s.hard.fill(0); s.pipe.fill(NaN); }
  for (let j = row; j < end; j++) for (let i = 0; i < s.S; i++) {
    const k = j * s.S + i, x = s.ox + i * s.cell, z = s.oz + j * s.cell; s.h[k] = baseHeight(x, z, m); s.o[k] = s.h[k];
    if (m === 1 && Math.abs(x - PIPE.x) < .2 && z < 4.4) s.pipe[k] = PIPE.y;
    if (m >= 2 && Math.abs(x) < 3.8 && z > .1 && z < 3.7) s.hard[k] = 1;                       // 橋台
    if (m >= 3 && Math.abs(x) < 3.1 && z < 3.7) s.hard[k] = 1;                                  // 鋪好的路
    if (m === 2) { const ax = Math.abs(x); if (ax < 3.6 && z > -20 && z < 0) { const d = s.h[k] - roadY(z); if (d > 0) s.l[k] = d; s.o[k] = roadY(z) + (d > 0 ? d : 0); } }
    if (z > 20.4 && z < 24 && Math.abs(x) < 3.8) s.hard[k] = 1;
  }
  if (end === s.S) { s.active.fill(0); s.touchAll(); }
}
/** 表面種類：草 0..1、碎石 0..1 */
export function surface(x: number, z: number, m: number): [number, number] {
  if (m >= 21) return portSurface(x, z, m);
  if (m >= 11) return townSurface(x, z);
  if (m >= 6) return hillSurface(x, z, m);
  const zz = z - riverShift(x), n = fbm(x * .22 + 5, z * .22, 4), n2 = noise2(x * .9, z * .9); let grass = smooth(.36, .52, n + .06 + (n2 - .5) * .12), grav = 0;
  if (zz > 8.6 && zz < 17.4) { grass = 0; grav = smooth(8.2, 10, zz + n2) ; }
  else if (zz > -3.5 && zz < 8) grass = Math.max(grass, .75) * smooth(9.2, 7.2, zz + n2 * 1.4);
  const ax = Math.abs(x);
  if (z < -21 || m >= 3 && z < 4) { const r = 1 - smooth(ROAD_W - .8, ROAD_W + .4, ax + (n2 - .5) * .8); grav = Math.max(grav, r); grass *= 1 - r; }
  if (z > 20 && ax < ROAD_W + 1) { const r = 1 - smooth(ROAD_W - .8, ROAD_W + .4, ax + (n2 - .5) * .8); grav = Math.max(grav, r); grass *= 1 - r; }
  if (Math.abs(x) < 32 && z > -28 && z < 6) {
    // 工區：踩踏與碾壓過的裸土
    const w = Math.hypot((x - 1) / 13, (z + 9) / 13); grass *= smooth(.75, 1.25, w + (n - .5) * .9);
    if (m >= 2) grass *= smooth(4.2, 6.2, ax + (n2 - .5) * 1.5) || (z > -21 ? 0 : 1);
    const lp = Math.hypot((x - LOAD.x) / 6, (z - LOAD.z) / 5); const g = 1 - smooth(.7, 1.1, lp + (n2 - .5) * .3); grav = Math.max(grav, g); grass *= 1 - g;
    if (m === 3) { const p = 1 - smooth(.8, 1.1, Math.max(Math.abs(x - 12.5) / 5, Math.abs(z + 6) / 5) + (n2 - .5) * .15); grav = Math.max(grav, p); grass *= 1 - p; }
    if (m === 4 && x > BREACH.x0 - 2 && x < BREACH.x1 + 2 && z > -4 && z < 8) grass *= .1;
  }
  return [clamp(grass), clamp(grav)];
}
