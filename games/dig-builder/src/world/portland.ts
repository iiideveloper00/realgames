import { clamp, fbm, lerp, noise2, rng, smooth } from '../core/util';
import type { Soil } from './soil';
import type { Design } from './layout';

/** 第三個工程「港口區」的地形。z 往北是海，海面 y=0；南岸碼頭、西邊岬角、東邊小島，橋沿 x 跨過去 */
export const PORT = 21, SEALINE = 0;
export const QUAY = { x0: -25, x1: 17, z: -12, y: 1.7 };
/** 橋：中線 z、兩端橋台 x、橋面高 */
export const BR = { z: 20, x0: -32, x1: 32, y: 6.6 };
/** 要挖深的泊位 */
export const DESIGN_DREDGE: Design = { cx: -2, cz: -5.6, hx: 5, hz: 4.6, y0: -4.3, k: 0, tol: .42 };
/** 沉在泊位裡的漁船 */
export const WRECK = { x: -2.6, z: -5.2, yaw: 1.15 };
/** 岸壁頂的長條模板（澆混凝土） */
export const CAPB = { cx: -4, cz: -13.1, hx: 9, hz: .8, top: 1.72, bed: 1.1 };
/** 碼頭鋪面（壓路機） */
export const PAVE = { cx: -4, cz: -19.6, hx: 9, hz: 4.6, y: 1.6 };
export const LIGHT = { x: 41, z: 11.8, y: 5.2 };
/** 船進港的路：外海 → 橋下 → 泊位 */
export const BERTH = { x: -2, z: -8.1, yaw: -Math.PI / 2 };

/** 海峽：橋線上的海底 [x, 深度]、航道、一跨最長幾公尺、三顆星的墩數 */
export interface Strait { bed: [number, number][]; ch: [number, number]; lim: number; best: number }
/** 墩能站的最深海底 */
export const DEEP = 4.4;
export const FIRST: Strait = { bed: [[-32, 1], [-28, 3], [-26, 2.7], [-20.5, 2.6], [-18, 5.4], [-12, 5.8], [-9.6, 3], [-6.4, 3], [-4.6, 6.4], [6.4, 6.8], [8.6, 3.2], [12, 3], [14.4, 6], [18, 5.8], [20, 2.8], [25.5, 2.9], [28.4, 3], [32, 1]], ch: [-5.2, 7.2], lim: 17, best: 4 };
let cur: Strait = FIRST; export const strait = () => cur; export const setStrait = (s: Strait) => { cur = s; };
export function bedAt(s: Strait, x: number) { const B = s.bed; if (x <= B[0][0]) return B[0][1]; for (let i = 1; i < B.length; i++) if (x <= B[i][0]) { const [a, p] = B[i - 1], [b, q] = B[i]; return lerp(p, q, smooth(0, 1, (x - a) / (b - a))); } return B[B.length - 1][1]; }
/** 每天一道新的海峽：先想好一組會成功的墩位，再在那些地方留淺灘，其他地方挖深 */
export function makeStrait(seed: number): Strait {
  const r = rng(seed * 6151 + 11), lim = 13 + ((r() * 6) | 0), P: number[] = []; let x = BR.x0; const need = Math.ceil((BR.x1 - BR.x0) / (lim - .6)), avg = (BR.x1 - BR.x0) / need;
  for (let i = 1; i < need; i++) { x = BR.x0 + avg * i + (r() - .5) * Math.min(3, (lim - avg) * 1.1); P.push(Math.round(x * 2) / 2); }
  for (let k = 0; k < 40; k++) for (let i = 0; i < P.length; i++) { const a = i ? P[i - 1] : BR.x0, b = i < P.length - 1 ? P[i + 1] : BR.x1; if (P[i] - a > lim - .5) P[i] -= .5; if (b - P[i] > lim - .5) P[i] += .5; }
  // 航道放在中間最寬的那一跨
  let ci = 1, w = 0; for (let i = 1; i < P.length; i++) if (P[i] - P[i - 1] > w) { w = P[i] - P[i - 1]; ci = i; } const ch: [number, number] = [P[ci - 1] + 1.4, P[ci] - 1.4], sh = [...P]; for (let i = 0; i < 2 + r() * 2; i++) { const q = BR.x0 + 5 + r() * 54; if (sh.every(p => Math.abs(p - q) > 5) && (q < ch[0] - 1.5 || q > ch[1] + 1.5)) sh.push(q); }
  sh.sort((a, b) => a - b); const bed: [number, number][] = [[BR.x0, 1], [BR.x0 + 2.6, 3 + r() * 1.6]]; for (const p of sh) { const h = 1.1 + r() * 1.3, l = Math.max(bed[bed.length - 1][0] + .6, p - h - 1.8), d = 2.2 + r() * 1.7; bed.push([l, 5.4 + r() * 1.6], [Math.max(l + .4, p - h), d], [p + h, d + (r() - .5) * .4], [p + h + 1.8, 5.4 + r() * 1.6]); }
  const e = BR.x1 - 2.4; while (bed[bed.length - 1][0] > e) bed.pop(); bed.push([e, 3.2], [BR.x1, 1]); return { bed, ch, lim, best: P.length };
}

/** 離岸多遠：正的是陸地。南岸、西岬、東島各一塊，取最大的 */
const south = (x: number, z: number) => { const k = smooth(17, 34, x) + smooth(26, 38, -x); return QUAY.z - z + (fbm(x * .06 + 3, 1.7, 2) - .5) * 9 * k - 3 * smooth(17, 30, x); };
const west = (x: number, z: number) => (z < QUAY.z - 8 ? -99 : -29.6 - x + (fbm(z * .07 + 8, 4.1, 2) - .5) * 5 * smooth(4, 12, Math.abs(z - BR.z)) - .012 * Math.max(0, z - 40) ** 2);
const isle = (x: number, z: number) => { const a = Math.atan2(z - 17, x - 53), w = Math.abs(z - BR.z) < 5 ? 0 : (fbm(Math.cos(a) * 1.6 + 5, Math.sin(a) * 1.6 + 2, 2) - .5) * 9; return 22.6 - Math.hypot(x - 53, (z - 17) * 1.12) + w; };

/** m：21 還沒挖 … 22 泊位挖深了 … */
export function portHeight(x: number, z: number, m: number) {
  const s = south(x, z), w = west(x, z), e = isle(x, z), n = fbm(x * .16 + 40, z * .16 + 9, 3) - .5, inQ = x > QUAY.x0 && x < QUAY.x1; let h = -99;
  { const top = 1.6 + smooth(48, 130, s) * (2 + 7 * fbm(x * .013 + 2, z * .013 + 8, 3)) + smooth(130, 400, Math.hypot(x, z)) * smooth(80, 210, s) * (20 + 44 * fbm(x * .006 + 3, z * .006 + 7, 4)); h = s > 0 ? (inQ ? 1.6 : Math.min(top, .1 + s * .3)) : -99; if (s > 6) h = top; }
  { const up = smooth(3, 40, w), rise = 5.9 + up * (6 + 16 * fbm(x * .02 + 7, z * .02 + 1, 3)) * smooth(9, 26, Math.abs(z - BR.z)); if (w > 0) h = Math.max(h, Math.min(rise, .1 + w * 1.15)); }
  { if (e > 0) h = Math.max(h, Math.min(LIGHT.y + smooth(8, 22, e) * 2.4 * smooth(15, 24, Math.hypot(x - 48, z - 9)), .1 + e * 1.05)); }
  // 橋頭引道整平
  if ((x < BR.x0 + 1 || x > BR.x1 - 1) && Math.abs(z - BR.z) < 9 && h > 0) h = lerp(h, BR.y - .1, (1 - smooth(x > 0 ? 2.9 : 4, x > 0 ? 5.2 : 9, Math.abs(z - BR.z))) * smooth(BR.x1 - 1, BR.x1 + 2, Math.abs(x)));
  if (h > -90) { if (h > .5) h += n * .22 * (inQ && s < 24 ? .25 : 1) + (fbm(x * 1.3, z * 1.3, 2) - .5) * .04; return h; }
  // 海底
  const c = -Math.max(s, w, e), N = z - QUAY.z, base = 1.75 + smooth(4, 26, N) * 2.2 + smooth(38, 90, z) * 5 + smooth(90, 300, Math.hypot(x, z)) * 14, ln = 1 - smooth(4.5, 11, Math.abs(z - BR.z)); let d = lerp(base, bedAt(cur, x), ln);
  // 天然航道：外海一路到泊位前
  { const cx = (cur.ch[0] + cur.ch[1]) / 2, px = z > BR.z ? cx : lerp(-2, cx, smooth(0, BR.z - 4, z)), k = (1 - smooth(3.4, 7, Math.abs(x - px))) * smooth(-1.5, 2.5, z); d = lerp(d, Math.max(d, 5.2), k); }
  if (m > PORT) { const D = DESIGN_DREDGE, o = Math.max(Math.abs(x - D.cx) - D.hx, Math.abs(z - D.cz) - D.hz); d = lerp(d, Math.max(d, 4.5), 1 - smooth(-.4, 1.4, o)); }
  d += n * .5 + (noise2(x * .7, z * .7) - .5) * .16; return -Math.min(d, inQ && s > -8 ? 1.5 + d : .1 + c * .42);
}
export function fillPort(s: Soil, m: number, row = 0, end = s.S) {
  if (!row) { s.l.fill(0); s.hard.fill(0); s.pipe.fill(NaN); }
  for (let j = row; j < end; j++) for (let i = 0; i < s.S; i++) { const k = j * s.S + i, x = s.ox + i * s.cell, z = s.oz + j * s.cell; let h = portHeight(x, z, m); const c = CAPB, inC = Math.abs(x - c.cx) < c.hx && Math.abs(z - c.cz) < c.hz; if (m === PORT + 1 && inC) h = c.bed; s.h[k] = s.o[k] = h; if (z < QUAY.z + .3 || Math.abs(x) > 29 || h > .4) s.hard[k] = 1; }
  if (end === s.S) { s.active.fill(0); s.touchAll(); }
}
export function portSurface(x: number, z: number, m: number): [number, number] {
  const h = portHeight(x, z, m), n = fbm(x * .22 + 5, z * .22, 4), n2 = noise2(x * .9, z * .9), s = south(x, z); let g = smooth(.3, .46, n + .08 + (n2 - .5) * .12) * smooth(.9, 1.7, h + (n2 - .5) * .6), r = 0; if (h < .9) return [0, clamp((noise2(x * .3, z * .3) - .55) * 3) * .6];
  if (s > 0 && x > QUAY.x0 - 2 && x < QUAY.x1 + 3) { const k = 1 - smooth(20, 27, s + (n2 - .5) * 2); g *= 1 - k; r = Math.max(r, k * (.55 + .45 * smooth(.35, .6, n))); }
  { const a = Math.abs(z - BR.z), k = (1 - smooth(3.4, 5, a + (n2 - .5))) * smooth(BR.x1 - 2, BR.x1, Math.abs(x)) * (Math.abs(x) < 62 ? 1 : 0); g *= 1 - k; r = Math.max(r, k); } const q = Math.hypot(x - LIGHT.x, z - LIGHT.z); { const k = 1 - smooth(4.2, 5.6, q + (n2 - .5)); g *= 1 - k; r = Math.max(r, k); } { const a = Math.abs(s - 40); const k = 1 - smooth(3.4, 4.4, a); g *= 1 - k; r = Math.max(r, k * .9); } return [clamp(g), clamp(r)];
}
