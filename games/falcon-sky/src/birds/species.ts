import { clamp, noise2, smooth } from '../core/math'
import type { BirdSpec } from './bird'
import { bars, mixRGB, type RGB } from './plumage'

const L = (r: number, g: number, b: number): RGB => [r ** 2.2, g ** 2.2, b ** 2.2]   // sRGB 感知值 → 線性
const body = (k: { w: number; h: number; head: number; neck?: number; long?: number }): number[][] => {
  const n = k.neck ?? 1, D = k.long ?? 0, S = (z: number) => z + D * smooth(.04, .115, z)   // long：把脖子拉長
  return [[-.168, .008, .008, .008, .004], [-.140, .019, .015, .016, .004], [-.105, .034 * k.w, .025, .032 * k.h, .003], [-.065, .046 * k.w, .036, .048 * k.h, .001], [-.02, .0535 * k.w, .043, .057 * k.h, 0], [.025, .0545 * k.w, .044, .056 * k.h, .001], [.062, .047 * k.w, .040, .047 * k.h, .004], [.092, .0365 * n, .0335, .036 * n, .009],
    [.112, .0285 * k.head, .0275 * k.head, .0275 * k.head, .0135], [.130, .0252 * k.head, .0252 * k.head, .0235 * k.head, .0165], [.148, .0244 * k.head, .0242 * k.head, .0215 * k.head, .0175], [.165, .0212 * k.head, .0200 * k.head, .0178 * k.head, .0165], [.177, .0150 * k.head, .0130 * k.head, .0125 * k.head, .0150], [.184, .0075 * k.head, .0070, .0070, .0135]].map(r => [S(r[0]), ...r.slice(1)])
}
let cache: Record<string, BirdSpec> = {}
export type BirdKind = 'falcon' | 'juvenile' | 'eagle' | 'pigeon' | 'crow' | 'gull' | 'duck' | 'snipe' | 'starling'
export function spec(kind: BirdKind): BirdSpec {
  if (cache[kind]) return cache[kind]
  let s: BirdSpec
  if (kind === 'falcon' || kind === 'juvenile') {
    const J = kind === 'juvenile'
    const slate: RGB = J ? [.33, .27, .22] : [.265, .305, .365], pale: RGB = J ? [.72, .60, .46] : [.80, .78, .75], dark: RGB = J ? [.20, .165, .14] : [.13, .145, .17]
    const back = J ? L(.36, .295, .24) : L(.315, .345, .39), hood = J ? L(.30, .24, .20) : L(.125, .135, .16), breast = J ? L(.86, .74, .58) : L(.93, .885, .82), rump = J ? L(.40, .33, .27) : L(.42, .455, .505)
    s = {
      scale: 1, headZ: [.088, .126], featherStep: .0098,
      profile: body({ w: 1, h: 1, head: 1 }),
      tint: (z, a, y) => {
        const aa = Math.abs(a > Math.PI ? 2 * Math.PI - a : a), w = noise2(z * 90, a * 5) * .07
        // 頭罩、頰下黑鬚、白頰與白喉
        if (z > .100) {
          const cap = 1.42 + smooth(.150, .110, z) * -.05, m = smooth(.0135, .009, Math.abs(z - .150 + (aa - 1.5) * .006)) * smooth(2.36, 2.16, aa + w)
          const k = Math.max(smooth(cap + .10, cap - .06, aa + w), m, smooth(.118, .104, z) * smooth(1.75, 1.45, aa + w), smooth(.168, .176, z) * smooth(2.1, 1.8, aa))
          return { c: mixRGB(breast, hood, k), cell: 0 }
        }
        const side = smooth(1.42, 1.62, aa + w + smooth(.05, .1, z) * .12)
        const bk = mixRGB(mixRGB(back, rump, smooth(-.05, -.13, z)), hood, smooth(.07, .1, z) * .75)
        if (side < .5) return { c: bk, cell: J ? 3 : z < .06 && noise2(z * 300, a * 9) > -.2 ? 3 : 0 }
        return { c: mixRGB(breast, J ? breast : L(.80, .79, .78), smooth(.03, -.09, z) * .75), cell: J ? 2 : z > .062 ? 0 : z > .030 || aa > 2.9 && z > .01 ? 2 : 1 }
        void y
      },
      eye: { z: .1530, x: .0218, y: .0225, r: .0058, ring: J ? L(.62, .68, .66) : L(.94, .76, .16), iris: [.018, .010, .006] },
      beak: { z: .1775, y: .0155, len: .0190, w: .0078, h: .0082, hook: .62, base: J ? L(.60, .66, .66) : L(.90, .74, .20), tip: L(.13, .15, .18) },
      foot: { c: J ? L(.60, .66, .58) : L(.90, .70, .14), size: 1, tarsus: .034 },
      wing: { S: [.040, .020, .056], hum: .070, fore: .092, hand: .068, nPri: 10, nSec: 14, pri: [.128, .262, .252], sec: [.128, .116], width: .036, finger: .06, chord: .036 },
      wingTint: { top: back, edge: mixRGB(back, hood, .55), under: J ? L(.72, .60, .47) : L(.78, .76, .74), topCell: J ? 3 : 3, underCell: 1 },
      tail: { len: .168, w: .030, n: 12, z: -.135, wedge: .10 },
      plume: ({
        size: 1024, pointed: .55,
        pri: (t, u, un) => un ? mixRGB(mixRGB(pale, dark, bars(t, u, 8.5, .54) * smooth(1.0, .2, t * .9) * (u > -.25 ? .72 : .15)), dark, smooth(.62, 1, t) * .82) : mixRGB(mixRGB(dark, slate, .35), pale, (1 - bars(t, u, 8.5, .42)) * (u > .15 ? .30 : 0) * smooth(.75, .3, t)),
        sec: (t, u, un) => un ? mixRGB(pale, dark, bars(t, u, 5.5, .52) * .62) : mixRGB(mixRGB(slate, dark, .25 + .32 * bars(t, u, 5.5, .5)), pale, smooth(.955, .985, t) * .7),
        tail: (t, u, un) => { const b = bars(t, u, 7, .5) * (J ? .7 : .8), e = smooth(.80, .83, t) * smooth(.965, .95, t), q = smooth(.962, .975, t); return un ? mixRGB(mixRGB(pale, dark, b * .7), dark, e * .8) : mixRGB(mixRGB(mixRGB(slate, [.50, .54, .60], J ? 0 : .5), dark, Math.max(b * .85, e)), pale, q) },
      }),
    }
  } else if (kind === 'eagle') {
    const br: RGB = [.235, .165, .115], dk: RGB = [.125, .09, .068], gy: RGB = [.47, .42, .36], top = L(.265, .205, .155), gold = L(.55, .415, .255), bel = L(.215, .165, .128)
    s = {
      scale: 1.95, headZ: [.08, .12], featherStep: .0112, profile: body({ w: 1.04, h: 1.0, head: 1.02, neck: 1.08 }),
      tint: (z, a) => { const aa = Math.abs(a > Math.PI ? 2 * Math.PI - a : a); const g = smooth(.07, .115, z) * smooth(2.5, 1.2, aa); return { c: mixRGB(mixRGB(top, bel, smooth(1.3, 1.9, aa)), gold, g * .9), cell: noise2(z * 260, a * 8) > .25 ? 3 : 0 } },
      eye: { z: .1555, x: .0224, y: .0232, r: .0040, ring: L(.42, .33, .14), iris: L(.62, .40, .10) },
      beak: { z: .1760, y: .0145, len: .030, w: .0085, h: .0108, hook: .60, base: L(.88, .72, .22), tip: L(.12, .12, .14) },
      foot: { c: L(.88, .70, .20), size: 1.18, tarsus: .026 },
      wing: { S: [.040, .020, .052], hum: .088, fore: .112, hand: .070, nPri: 10, nSec: 16, pri: [.150, .245, .205], sec: [.148, .152], width: .042, finger: 1, chord: .046 },
      wingTint: { top, edge: mixRGB(top, gold, .5), under: L(.265, .205, .16), topCell: 3, underCell: 3 },
      tail: { len: .165, w: .036, n: 12, z: -.135, wedge: .06 },
      plume: ({
        size: 1024, pointed: .1,
        pri: (t, u, un) => mixRGB(un ? mixRGB(gy, dk, bars(t, u, 6, .6) * .5) : br, dk, smooth(.35, .62, t) * .85 + (un ? 0 : .3)),
        sec: (t, u, un) => mixRGB(un ? mixRGB(gy, br, .35) : br, dk, bars(t, u, 5, .5) * .5 + smooth(.8, .92, t) * .5),
        tail: (t, u, un) => mixRGB(un ? gy : mixRGB(br, gy, .3), dk, clamp(bars(t, u, 5, .5) * .45 + smooth(.7, .78, t) * .8)),
      }),
    }
  } else if (kind === 'pigeon') {
    const g1: RGB = [.60, .63, .68], d1: RGB = [.24, .25, .28], w1: RGB = [.82, .83, .85], top = L(.62, .65, .70)
    s = {
      scale: .80, headZ: [.085, .122], featherStep: .0135, profile: body({ w: 1.02, h: 1.06, head: .80, neck: .82 }),
      tint: (z, a) => { const aa = Math.abs(a > Math.PI ? 2 * Math.PI - a : a), n = noise2(z * 120, a * 6); const c = mixRGB(top, L(.55, .58, .64), smooth(1.2, 2, aa)); const nk = smooth(.045, .075, z) * smooth(.128, .108, z); return { c: mixRGB(mixRGB(c, n > 0 ? L(.24, .44, .36) : L(.42, .28, .46), nk * .85), L(.40, .44, .51), smooth(.112, .13, z)), cell: 0 } },
      eye: { z: .149, x: .0172, y: .0215, r: .0036, ring: L(.70, .66, .62), iris: L(.85, .36, .10) },
      beak: { z: .1775, y: .0140, len: .020, w: .0042, h: .0036, hook: .10, base: L(.84, .82, .80), tip: L(.20, .20, .22) },
      foot: { c: L(.72, .30, .28), size: .72, tarsus: .024 },
      wing: { S: [.040, .020, .050], hum: .062, fore: .082, hand: .066, nPri: 10, nSec: 12, pri: [.120, .212, .206], sec: [.118, .112], width: .040, finger: .1, chord: .040 },
      wingTint: { top, edge: L(.58, .61, .67), under: L(.86, .87, .89), topCell: 0, underCell: 0 },
      tail: { len: .125, w: .034, n: 10, z: -.125, wedge: .06 },
      plume: ({ size: 512, pointed: .3, pri: (t, u, un) => mixRGB(un ? w1 : g1, d1, smooth(.35, .9, t) * .8), sec: (t, u, un) => mixRGB(un ? w1 : g1, d1, Math.max(smooth(.80, .84, t), smooth(.46, .5, t) * smooth(.64, .6, t)) * (un ? .4 : .92)), tail: (t, u, un) => mixRGB(un ? w1 : g1, d1, smooth(.74, .80, t) * smooth(1, .96, t)) }),
    }
  } else if (kind === 'gull') {
    const w1: RGB = [.93, .93, .92], g1: RGB = [.66, .70, .74], d1: RGB = [.12, .12, .13], top = L(.66, .70, .75), wh = L(.95, .95, .94)
    s = {
      scale: 1.15, headZ: [.085, .122], featherStep: .014, profile: body({ w: .92, h: .92, head: .92, neck: .95 }),
      tint: (z, a) => { const aa = Math.abs(a > Math.PI ? 2 * Math.PI - a : a); return { c: mixRGB(wh, top, smooth(1.3, 1.0, aa) * smooth(-.09, -.06, z) * smooth(.08, .05, z)), cell: 0 } },
      eye: { z: .152, x: .0205, y: .022, r: .0034, ring: L(.8, .3, .1), iris: L(.8, .75, .4) }, beak: { z: .1765, y: .0135, len: .034, w: .0052, h: .0062, hook: .22, base: L(.92, .74, .20), tip: L(.85, .55, .15) }, foot: { c: L(.8, .6, .5), size: .8, tarsus: .03 },
      wing: { S: [.036, .020, .050], hum: .080, fore: .120, hand: .070, nPri: 10, nSec: 14, pri: [.120, .250, .240], sec: [.118, .112], width: .034, finger: .05, chord: .036 },
      wingTint: { top, edge: L(.72, .75, .79), under: wh, topCell: 0, underCell: 0 }, tail: { len: .12, w: .034, n: 10, z: -.13, wedge: 0 },
      plume: ({ size: 512, pointed: .45, pri: (t, u, un) => mixRGB(un ? w1 : g1, d1, smooth(.55, .7, t) * smooth(1.0, .97, t) * (un ? .7 : 1)), sec: (t, u, un) => mixRGB(un ? w1 : g1, w1, smooth(.85, .9, t)), tail: () => w1 }),
    }
  } else if (kind === 'duck') {
    const D = .036, brn: RGB = [.47, .42, .37], dk: RGB = [.24, .21, .19], blue: RGB = [.10, .17, .40], wh: RGB = [.93, .93, .92]
    const back = L(.44, .40, .36), side = L(.74, .74, .73), chest = L(.36, .215, .155), green = L(.05, .285, .19), blk = L(.09, .09, .10)
    s = {
      scale: 1.30, headZ: [.105, .150], featherStep: .014, profile: body({ w: 1.12, h: 1.10, head: .96, neck: .72, long: D }),
      tint: (z, a) => {
        const aa = Math.abs(a > Math.PI ? 2 * Math.PI - a : a), n = noise2(z * 110, a * 6) * .006, q = z + n
        if (q > .128) return { c: mixRGB(green, L(.10, .16, .34), smooth(1.6, .4, aa) * .35), cell: 0 }
        if (q > .118) return { c: L(.93, .93, .91), cell: 0 }          // 頸上的白環
        const ch = smooth(.040, .058, q) * smooth(.55, .95, aa); const c = mixRGB(mixRGB(back, side, smooth(1.0, 1.35, aa)), chest, ch); return { c: mixRGB(c, blk, smooth(-.098, -.112, q)), cell: 0 }
      },
      eye: { z: .152 + D, x: .0208, y: .0225, r: .0036, ring: L(.08, .16, .12), iris: [.02, .012, .008] },
      beak: { z: .174 + D, y: .0125, len: .050, w: .0105, h: .0058, hook: .06, base: L(.80, .76, .24), tip: L(.74, .72, .26) },
      foot: { c: L(.92, .48, .12), size: .9, tarsus: .022 },
      wing: { S: [.044, .020, .050], hum: .070, fore: .092, hand: .068, nPri: 10, nSec: 12, pri: [.112, .205, .200], sec: [.112, .106], width: .036, finger: .05, chord: .040 },
      wingTint: { top: L(.50, .47, .44), edge: L(.44, .41, .39), under: L(.90, .89, .87), topCell: 0, underCell: 0 },
      tail: { len: .092, w: .032, n: 10, z: -.130, wedge: .22 },
      plume: ({ size: 512, pointed: .45, pri: (t, u, un) => mixRGB(un ? wh : brn, dk, smooth(.4, .95, t) * .65), sec: (t, u, un) => { if (un) return mixRGB(wh, brn, .15); const w = Math.max(smooth(.40, .43, t) * smooth(.52, .49, t), smooth(.90, .92, t)), b = smooth(.50, .53, t) * smooth(.90, .87, t); return mixRGB(mixRGB(brn, blue, b), wh, w) }, tail: (t, u, un) => mixRGB(wh, un ? brn : [.66, .63, .60], .35 + .3 * smooth(.2, .8, t)) }),
    }
  } else if (kind === 'snipe') {
    const b1: RGB = [.44, .33, .235], d1: RGB = [.17, .125, .095], bf: RGB = [.86, .72, .50], wh: RGB = [.93, .91, .87], bk = L(.30, .215, .155), buff = L(.84, .69, .47), wt = L(.94, .92, .88)
    s = {
      scale: .64, headZ: [.085, .122], featherStep: .0155, profile: body({ w: 1.02, h: 1.02, head: .92, neck: .86 }),
      tint: (z, a) => {
        const aa = Math.abs(a > Math.PI ? 2 * Math.PI - a : a), n = noise2(z * 150, a * 7) * .08
        if (z > .108) { const st = Math.max(smooth(.16, .06, aa + n), smooth(.16, .06, Math.abs(aa - 1.05 + n)), smooth(.30, .10, Math.abs(aa - 1.85 + n)), smooth(2.3, 2.6, aa)); return { c: mixRGB(bk, buff, st), cell: 0 } }
        const str = Math.max(smooth(.11, .04, Math.abs(aa - .42 + n)), smooth(.12, .04, Math.abs(aa - 1.10 + n)))   // 背上奶油色的縱紋
        const top = mixRGB(bk, buff, str * .95), side = smooth(1.35, 1.7, aa + n); return side < .5 ? { c: top, cell: str > .5 ? 0 : 3 } : { c: mixRGB(buff, wt, smooth(.05, -.01, z)), cell: z > .02 ? 2 : aa < 2.5 ? 1 : 0 }
      },
      eye: { z: .150, x: .0205, y: .0240, r: .0044, ring: L(.80, .70, .52), iris: [.014, .009, .006] },
      beak: { z: .1760, y: .0130, len: .108, w: .0046, h: .0042, hook: .05, base: L(.62, .50, .36), tip: L(.20, .16, .13) },
      foot: { c: L(.46, .50, .34), size: .72, tarsus: .030 },
      wing: { S: [.040, .020, .050], hum: .060, fore: .080, hand: .062, nPri: 10, nSec: 12, pri: [.105, .215, .205], sec: [.108, .100], width: .034, finger: .05, chord: .036 },
      wingTint: { top: L(.36, .27, .195), edge: L(.30, .22, .165), under: L(.62, .55, .46), topCell: 3, underCell: 1 },
      tail: { len: .090, w: .028, n: 10, z: -.132, wedge: .10 },
      plume: ({ size: 512, pointed: .5, pri: (t, u, un) => mixRGB(un ? [.60, .53, .45] : d1, u < -.4 ? wh : d1, .4), sec: (t, u, un) => mixRGB(mixRGB(un ? [.62, .55, .46] : b1, d1, bars(t, u, 6, .5) * .6), wh, smooth(.93, .96, t)), tail: (t, u) => mixRGB(mixRGB(d1, [.74, .38, .16], smooth(.48, .56, t) * smooth(.86, .82, t)), bf, smooth(.90, .94, t)) }),
    }
  } else if (kind === 'starling') {
    const k1: RGB = [.16, .15, .165], ed: RGB = [.62, .50, .36], top = L(.13, .19, .17), pur = L(.23, .14, .27)
    s = {
      scale: .60, headZ: [.085, .122], featherStep: .017, profile: body({ w: .98, h: .98, head: .94, neck: .90 }),
      tint: (z, a) => ({ c: mixRGB(top, pur, smooth(-.3, .5, noise2(z * 60, a * 4) + smooth(.02, .1, z) * .5)), cell: z > .10 ? 0 : 3 }),
      eye: { z: .153, x: .0205, y: .0225, r: .0036, ring: L(.1, .1, .1), iris: [.012, .009, .007] },
      beak: { z: .176, y: .0140, len: .040, w: .0056, h: .0056, hook: .10, base: L(.82, .70, .30), tip: L(.70, .58, .24) }, foot: { c: L(.60, .36, .26), size: .8, tarsus: .032 },
      wing: { S: [.036, .020, .050], hum: .058, fore: .074, hand: .058, nPri: 10, nSec: 10, pri: [.100, .192, .180], sec: [.104, .096], width: .036, finger: .05, chord: .036 },
      wingTint: { top, edge: L(.30, .23, .17), under: L(.30, .27, .26), topCell: 3, underCell: 0 }, tail: { len: .085, w: .030, n: 10, z: -.130, wedge: 0 },
      plume: ({ size: 512, pointed: .5, pri: (t, u) => mixRGB(k1, ed, smooth(.72, .95, Math.abs(u)) * .45), sec: (t, u) => mixRGB(k1, ed, Math.max(smooth(.74, .95, Math.abs(u)), smooth(.92, .97, t)) * .6), tail: (t, u) => mixRGB(k1, ed, smooth(.75, .95, Math.abs(u)) * .5) }),
    }
  } else {
    const k1: RGB = [.115, .115, .135], top = L(.115, .12, .15)
    s = {
      scale: 1.0, headZ: [.085, .122], featherStep: .014, profile: body({ w: .92, h: .92, head: .98, neck: .94 }),
      tint: () => ({ c: top, cell: 0 }), eye: { z: .153, x: .0215, y: .0225, r: .0036, ring: L(.1, .1, .11), iris: [.01, .008, .006] },
      beak: { z: .176, y: .0140, len: .046, w: .0070, h: .0085, hook: .16, base: L(.13, .13, .14), tip: L(.10, .10, .11) }, foot: { c: L(.12, .12, .13), size: .9, tarsus: .036 },
      wing: { S: [.036, .020, .050], hum: .066, fore: .088, hand: .060, nPri: 10, nSec: 12, pri: [.135, .220, .185], sec: [.140, .138], width: .042, finger: .7, chord: .038 },
      wingTint: { top, edge: top, under: L(.15, .15, .17), topCell: 0, underCell: 0 }, tail: { len: .165, w: .036, n: 10, z: -.13, wedge: .12 },
      plume: ({ size: 512, pointed: .1, pri: () => k1, sec: () => k1, tail: () => k1 }),
    }
  }
  s.kind = kind; return cache[kind] = s
}
