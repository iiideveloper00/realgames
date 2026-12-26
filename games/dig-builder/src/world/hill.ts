import { clamp, fbm, lerp, noise2, smooth } from '../core/util';
import type { Soil } from './soil';
import type { Design } from './layout';

/** 第二個工程：對岸山坡上的房子。y=0 是整好的平台，+z 上坡、−z 往河谷 */
export const VY = -18, RIVZ = -112, TOE = 6.2;
export const SLAB = { cx: 0, cz: 2.4, hx: 4, hz: 3, top: .22, bed: -.15 };
export const PILES: [number, number][] = [[-3.1, 4.5], [0, 4.5], [3.1, 4.5], [3.1, .3], [0, .3], [-3.1, .3]];
export const GX = -14;                           // 野溪出口
export const DESIGN_CUT: Design = { cx: 0, cz: 7.05, hx: 3.7, hz: 2.2, y0: 0, k: 0, tol: .2, zb: TOE, s: 1, z0: 5.9 };
export const DESIGN_DITCH: Design = { cx: GX, cz: -1.2, hx: 1.2, hz: 6, y0: -.62, k: .025, tol: .16, ax: 1 };
const ditchY = (z: number) => DESIGN_DITCH.y0 + (z - DESIGN_DITCH.cz) * DESIGN_DITCH.k;

/** 沒動過的山坡 */
export function natural(x: number, z: number) {
  const ax = Math.abs(x), q = z + (fbm(x * .017 + 9, 3.3, 2) - .5) * 14 * smooth(18, 60, ax); let h: number;
  if (q > -1) { const e = Math.max(0, q - 9), k = Math.min(e, 16); h = .3 * (q + 1) + .0105 * k * k + (e - k) * .336; h *= 1 + (fbm(x * .012 + 2, z * .012 + 5, 3) - .5) * 1.1 * smooth(30, 90, Math.hypot(x, z)); if (h > 50) h = 50 + (1 - Math.exp(-(h - 50) / 46)) * 46; }
  else { h = -.34 * (-1 - q); const t = h - VY; if (t < 4) h = VY + Math.max(0, t + 4) ** 2 / 16; }
  if (z < -70) { h -= 2.3 * (1 - smooth(11, 19, Math.abs(z - RIVZ + Math.sin(x * .011) * Math.max(0, ax - 60) * -.35))); h += smooth(190, 420, Math.hypot(x, z)) * (16 + 46 * fbm(x * .006 + 3, z * .006 + 7, 4)) * smooth(-150, -230, z); }
  return h;
}
const toe = (x: number) => (x > 0 ? lerp(TOE, 3.4, smooth(8.5, 12, x)) - 9 * smooth(30, 42, x) : TOE);
const westIn = (x: number) => 1 - smooth(18.6, 24, -x);

export function hillHeight(x: number, z: number, m: number) {
  const N = natural(x, z), ax = Math.abs(x), w = westIn(x); let h = N;
  if (w > 0) { const c = Math.max(0, z - toe(x)), f = z > -13 ? 0 : (z + 13) * .65; h = lerp(N, N > 0 ? Math.min(N, c) : Math.max(N, f), w); }
  const on = w * (z > -13 && h < .02 ? 1 : 0);
  if (m === 6 && ax < 4) h = lerp(h, Math.min(N, Math.max(0, (z - 5.2) * 1.2)), 1 - smooth(3.0, 3.9, ax));      // 還沒挖的那一塊
  if (z > 5 && z < 110) { const g = GX + .9 * Math.sin(z * .16 + 1) * smooth(8, 16, z), d = Math.abs(x - g); if (d < 5) { h -= 1.5 * smooth(5.4, 9, z) * (1 - smooth(60, 110, z)) * Math.exp(-((d / 1.5) ** 2)); if (z < 13) h = Math.max(h, Math.max(0, z - TOE) * .25); } }
  const gd = Math.abs(x - GX);
  if (z < -7.2 && z > -60 && gd < 2.4) { const bed = z > -13 ? ditchY(-7.2) - .06 + (z + 7.2) * .02 : h - .95; h = Math.min(h, bed + Math.max(0, gd - 1.05) * 1.4); }        // 排水道
  if (m === 10 && z <= 5.6 && z >= -7.3 && gd < 2.4) h = Math.min(h, ditchY(Math.min(z, 4.8)) + Math.max(0, z - 4.8) * .5 + Math.max(0, gd - 1.05) * 1.4);
  if (m === 9 && on) {                          // 下雨時的庭院：四邊略高，水會往房子積
    h += .035 * clamp(-6 - x, 0, 9) + .3 * smooth(6, 10, x) - .1 * (1 - smooth(.7, 1.2, Math.hypot(x / 9, (z + 1) / 8)));
    if (gd > 1.6) h += .42 * Math.exp(-(((z + 11.4) / .8) ** 2)); h += .5 * Math.exp(-(((x + 17.7) / .7) ** 2));
  }
  const site = ax < 30 && z > -13 && z < 9.5 ? .35 : 1; h += (fbm(x * .16 + 40, z * .16 + 9, 3) - .5) * .3 * site * (z < -40 ? 1.6 : 1) + (fbm(x * 1.3, z * 1.3, 2) - .5) * .05;
  if (m >= 8 && ax < 4.3 && z > -.9 && z < 5.7) h = Math.min(h, SLAB.bed);
  return h;
}
export function fillHill(s: Soil, m: number) {
  s.l.fill(0); s.hard.fill(0); s.pipe.fill(NaN);
  for (let j = 0; j < s.S; j++) for (let i = 0; i < s.S; i++) {
    const k = j * s.S + i, x = s.ox + i * s.cell, z = s.oz + j * s.cell, h = s.h[k] = hillHeight(x, z, m); s.o[k] = m >= 10 ? h : Math.max(h, Math.min(h + 2.5, natural(x, z)));
    if (z < -7.1 && Math.abs(x - GX) < 2) s.hard[k] = 1; if (m >= 8 && Math.abs(x) < 4.4 && z > -1 && z < 5.8) s.hard[k] = 1; if (m === 10 && Math.abs(x - GX) < 1.7 && z < 5) s.hard[k] = 1;
  }
  s.active.fill(0); s.touchAll();
}
export function hillSurface(x: number, z: number, m: number): [number, number] {
  const n = fbm(x * .22 + 5, z * .22, 4), n2 = noise2(x * .9, z * .9), ax = Math.abs(x), w = westIn(x); let g = smooth(.28, .44, n + .08 + (n2 - .5) * .12), r = 0; const T = toe(x);
  const bench = w * smooth(-14.6, -13.2, z + (n2 - .5)) * (1 - smooth(T + 2.4, T + 3.7, z + (n2 - .5) * .8));
  if (m < 10) { g *= 1 - bench; const road = (1 - smooth(2.6, 3.4, Math.abs(z + 9.4) + (n2 - .5) * .8)) * smooth(-11, -8, x); r = Math.max(r, road); if (x > 8 && x < 30) r = Math.max(r, (1 - smooth(1.4, 2.6, Math.abs(z + 2) - 3 + (n2 - .5))) * smooth(9, 11, x) * .9); }
  else {                                         // 完工：草皮、車道
    if (z < T + 3 && z > -13) g = Math.max(g, bench * .95); const drive = Math.max((1 - smooth(2.5, 3.1, Math.abs(z + 9.6) + (n2 - .5) * .5)) * smooth(2, 5, x), (1 - smooth(1.9, 2.4, Math.abs(x - 7.2) + (n2 - .5) * .4)) * smooth(1.6, .6, z) * smooth(-13, -12, z)); r = Math.max(r, drive); g *= 1 - drive; if (x < 9 && ax < 30 && z > T && z < T + 3.4 && ax < 9) g = Math.max(g, .9);
  }
  const gd = Math.abs(x - GX - .9 * Math.sin(z * .16 + 1) * smooth(8, 16, z)); if (z > 4.5 && z < 110) { const k = 1 - smooth(1.1, 2, gd + (n2 - .5)); r = Math.max(r, k); g *= 1 - k; } if (z < -7 && z > -60) g *= smooth(1, 1.8, gd);
  if (z < -70) { const k = 1 - smooth(13, 18, Math.abs(z - RIVZ)); r = Math.max(r, k); g = Math.max(g, .55 + .45 * smooth(.4, .6, noise2(x * .04, z * .05))) * (1 - k); }
  return [clamp(g), clamp(r)];
}
