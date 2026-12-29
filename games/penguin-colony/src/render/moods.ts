// 七種天光。顏色都是線性值；守則：亮處偏暖、暗處偏藍，低太陽、長影子。
import type { MoodId } from '../contract'
import { U } from './glsl'
type C3 = [number, number, number]
export interface Mood { sun: C3; sunC: C3; sky: C3; gnd: C3; hor: C3; zen: C3; glow: C3; fogC: C3; fog: [number, number, number, number]; expo: number; aurora: number; stars: number; cloud: number; water: C3 }
export const MOODS: Record<MoodId, Mood> = {
  dusk: { sun: [-.62, .17, .77], sunC: [4.3, 2.35, 1.10], sky: [.17, .26, .52], gnd: [.17, .19, .30], hor: [.86, .47, .30], zen: [.10, .20, .46], glow: [1.0, .42, .12], fogC: [.52, .42, .46], fog: [.0050, .035, 0, 10], expo: .92, aurora: 0, stars: 0, cloud: .50, water: [.02, .15, .24] },
  twilight: { sun: [.75, .10, .65], sunC: [2.7, 1.10, .85], sky: [.18, .23, .52], gnd: [.17, .16, .32], hor: [.62, .34, .44], zen: [.07, .10, .32], glow: [.95, .36, .28], fogC: [.34, .28, .44], fog: [.0060, .035, 0, 8], expo: 1.05, aurora: 0, stars: .25, cloud: .55, water: [.02, .10, .2] },
  storm: { sun: [-.45, .50, -.74], sunC: [.62, .78, 1.10], sky: [.125, .190, .33], gnd: [.055, .080, .145], hor: [.10, .15, .25], zen: [.02, .04, .09], glow: [.02, .04, .08], fogC: [.085, .130, .225], fog: [.060, .01, .85, 1.0], expo: 1.12, aurora: 0, stars: 0, cloud: .9, water: [.01, .06, .12] },
  aurora: { sun: [-.45, .52, -.72], sunC: [.52, .80, 1.35], sky: [.030, .098, .135], gnd: [.018, .036, .075], hor: [.045, .095, .175], zen: [.008, .016, .055], glow: [.02, .05, .06], fogC: [.045, .090, .155], fog: [.0038, .03, 0, 14], expo: 1.2, aurora: 1.5, stars: 1, cloud: .12, water: [.01, .08, .14] },
  dawn: { sun: [.50, .13, .86], sunC: [4.1, 1.95, 1.10], sky: [.20, .29, .56], gnd: [.20, .20, .32], hor: [.95, .52, .42], zen: [.13, .23, .52], glow: [1.1, .42, .20], fogC: [.58, .44, .50], fog: [.0055, .04, 0, 8], expo: .90, aurora: 0, stars: .05, cloud: .45, water: [.02, .14, .24] },
  spring: { sun: [.55, .34, -.76], sunC: [4.2, 3.10, 2.10], sky: [.20, .34, .62], gnd: [.20, .25, .36], hor: [.66, .66, .72], zen: [.10, .25, .58], glow: [.80, .50, .25], fogC: [.52, .58, .68], fog: [.0040, .04, 0, 14], expo: .86, aurora: 0, stars: 0, cloud: .45, water: [.010, .15, .25] },
  summer: { sun: [-.52, .27, -.81], sunC: [4.5, 3.00, 1.75], sky: [.20, .34, .62], gnd: [.21, .25, .35], hor: [.86, .66, .52], zen: [.12, .29, .60], glow: [1.0, .55, .22], fogC: [.60, .57, .62], fog: [.0038, .04, 0, 14], expo: .74, aurora: 0, stars: 0, cloud: .50, water: [.012, .18, .28] },
}
const L = (a: number, b: number, k: number) => a + (b - a) * k
/** 把兩種天光混合後寫進共用參數；wind 0–1 會加霧 */
export function applyMood(a: Mood, b: Mood, k: number, wind: number, windX: number, windZ: number) {
  const c = (u: { value: { setRGB(r: number, g: number, b: number): unknown } }, p: C3, q: C3) => u.value.setRGB(L(p[0], q[0], k), L(p[1], q[1], k), L(p[2], q[2], k))
  U.uSun.value.set(L(a.sun[0], b.sun[0], k), L(a.sun[1], b.sun[1], k), L(a.sun[2], b.sun[2], k)).normalize(); c(U.uSunC, a.sunC, b.sunC); c(U.uSky, a.sky, b.sky); c(U.uGnd, a.gnd, b.gnd); c(U.uHor, a.hor, b.hor); c(U.uZen, a.zen, b.zen); c(U.uGlow, a.glow, b.glow); c(U.uFogC, a.fogC, b.fogC); c(U.uWaterC, a.water, b.water)
  const f = U.uFog.value, white = L(a.fog[2], b.fog[2], k); f.set(L(a.fog[0], b.fog[0], k) * (.55 + wind * .9 * (white > .2 ? 1 : .8)), L(a.fog[1], b.fog[1], k), Math.min(1, white * (.45 + .65 * wind)), L(a.fog[3], b.fog[3], k)); U.uExpo.value = L(a.expo, b.expo, k); U.uAurora.value = L(a.aurora, b.aurora, k); U.uStars.value = L(a.stars, b.stars, k); U.uCloud.value = L(a.cloud, b.cloud, k); U.uWind.value.set(windX, windZ, wind, 0)
}
