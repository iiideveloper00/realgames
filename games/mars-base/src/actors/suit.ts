// 太空衣模型：軟的部分是一整片連續蒙皮（關節會彎、會皺），硬的部分是面罩、背包、胸前控制盒、靴子與管線。
import type { Scene } from '@babylonjs/core/scene'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Kit, type Geo } from '../geo'
import { decalUV, M, stick } from '../mats'
import { mat, type MarsMat } from '../world/materials'
const TAU = Math.PI * 2, clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }, V = (x: number, y: number, z: number) => new Vector3(x, y, z)
type K = 'fabric' | 'white' | 'dark' | 'orange' | 'alu' | 'visor' | 'decal' | 'glow'
type Tab = [number, ...number[]][]
/** 表格內插（平滑） */
const tab = (T: Tab, x: number, c: number) => { let i = 0; while (i < T.length - 2 && x > T[i + 1][0]) i++; const a = T[i], b = T[i + 1], t = sm(0, 1, clamp((x - a[0]) / (b[0] - a[0]))); return (a[c] as number) + ((b[c] as number) - (a[c] as number)) * t }
/** 布料皺褶：集中在關節，內側比較深；回傳半徑增量與凹處變暗 */
const folds = (s: number, a: number, at: number, w: number, amp: number, inner: number, freq: number) => { const d = (s - at) / w, g = Math.exp(-d * d); if (g < .01) return 0; const side = .55 + .45 * Math.cos(a - inner), wob = Math.sin(a * 2 + s * 31) * .55 + Math.sin(a * 3 - s * 17) * .35; return amp * g * side * Math.sin(s * freq + wob * 1.6) }
const soft = (s: number, a: number) => (Math.sin(a * 2 + s * 13) * .5 + Math.sin(a * 3 - s * 21 + 1.3) * .35 + Math.sin(a + s * 37 + .6) * .25) * .0034

export function buildSuit(scene: Scene, B: Record<string, [number, number, number]>, J: readonly string[], mate = false) {
  const visor: MarsMat = mat(scene, 'visor', { color: [.62, .40, .16], rough: .045, metal: 1, dust: .05, world: 0, cut: false })
  const kit = new Kit<K>({ fabric: M.fabric, white: M.white, dark: M.dark, orange: mate ? M.teal : M.orange, alu: M.alu, visor, decal: M.decal, glow: M.suitG }, { fabric: 1 }), g = kit.g, ix = (n: string) => J.indexOf(n)
  /** 之後的硬零件都掛在 j 骨頭上，座標以該關節為原點 */
  const on = (j: string, f: () => void) => { const b: [number, number, number] = [ix(j), ix(j), 0]; for (const k in g) g[k as K].bone = b; kit.at(...B[j]); f(); kit.end() }
  const bd = decalUV('badge')
  // ── 軀幹 ──
  const pel = ix('pelvis'), che = ix('chest'), T: Tab = [[.80, .085, .075, .0], [.835, .165, .125, .0], [.90, .205, .158, -.004], [.98, .212, .166, -.006], [1.06, .203, .158, -.004], [1.13, .198, .152, 0], [1.21, .212, .163, .002], [1.31, .236, .180, .004], [1.40, .246, .186, .004], [1.47, .226, .176, 0], [1.525, .182, .160, -.004], [1.565, .150, .148, -.004]]
  g.fabric.loft(66, 40, (t, a) => { const y = .80 + t * .765, rx = tab(T, y, 1), rz = tab(T, y, 2), cz = tab(T, y, 3), f = folds(y, a, 1.12, .09, .0075, -Math.PI / 2, 150) + folds(y, a, 1.44, .07, .005, 0, 120) + folds(y, a, .92, .07, .006, Math.PI / 2, 130) + soft(y, a) * 1.3, c = Math.cos(a), s = Math.sin(a), q = Math.pow(Math.pow(Math.abs(c), 2.5) + Math.pow(Math.abs(s), 2.5), -1 / 2.5); return { p: V(c * q * (rx + f), y, cz + s * q * (rz + f)), b: [pel, che, sm(1.04, 1.24, y)], k: clamp(.93 + f * 26, .62, 1.06) } }, 3, 1.9)
  // ── 四肢 ──
  const limb = (pts: Vector3[], R: Tab, len: number, bones: (s: number) => [number, number, number], fold: (s: number, a: number) => number, rows: number, seg: number, flat = 1) => {
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Vector3.Distance(pts[i - 1], pts[i])); const tot = L[L.length - 1], at = (s: number) => { let i = 0; while (i < pts.length - 2 && s > L[i + 1]) i++; return Vector3.Lerp(pts[i], pts[i + 1], (s - L[i]) / (L[i + 1] - L[i])) }
    g.fabric.loft(rows, seg, (t, a) => { const s = t * tot, c = Vector3.Lerp(at(Math.max(0, s - .03)), at(Math.min(tot, s + .03)), .5), d = at(Math.min(tot, s + .04)).subtract(at(Math.max(0, s - .04))).normalize(), z = V(0, 0, 1).subtract(d.scale(d.z)).normalize(), x = Vector3.Cross(z, d).normalize(), f = fold(s, a) + soft(s * 1.4 + pts[0].x * 9, a), r = tab(R, s, 1) + f; return { p: c.add(x.scale(Math.cos(a) * r * flat)).add(z.scale(Math.sin(a) * r)), b: bones(s), k: clamp(.93 + f * 26, .60, 1.06) } }, len, len * 1.6, true); return tot
  }
  for (const [S, sg] of [['L', -1], ['R', 1]] as const) {
    const b = (n: string) => V(...B[n + S]), th = ix('thigh' + S), sh = ix('shin' + S), ar = ix('arm' + S), fo = ix('fore' + S), hd = ix('hand' + S), H = b('thigh'), Kn = b('shin'), F = b('foot'), A = b('arm'), E = b('fore'), W = b('hand')
    const p0 = H.add(V(-sg * .012, .055, 0)), dk = Vector3.Distance(p0, Kn)
    limb([p0, Kn, F.add(V(0, .035, .004))], [[0, .112], [.07, .138], [.20, .127], [dk - .08, .108], [dk, .107], [dk + .10, .110], [dk + .22, .100], [dk + .34, .094], [dk + .42, .092]], 1.5, s => s < dk - .10 ? [pel, th, sm(-.01, .13, s)] : [th, sh, sm(dk - .085, dk + .085, s)], (s, a) => folds(s, a, .07, .07, .007, Math.PI / 2, 125) + folds(s, a, dk, .085, .0115, -Math.PI / 2, 135) + folds(s, a, dk + .31, .055, .0065, 0, 150), 78, 26, .96)
    const s0 = V(sg * .185, 1.475, -.012), s1 = A.add(V(sg * .012, -.035, 0)), de = Vector3.Distance(s0, s1) + Vector3.Distance(s1, E)
    const al = limb([s0, s1, E, W.add(V(0, .015, 0))], [[0, .118], [.07, .122], [.15, .104], [de - .07, .087], [de, .086], [de + .09, .083], [de + .19, .073], [de + .27, .066]], 1.1, s => s < .20 ? [che, ar, sm(.015, .155, s)] : [ar, fo, sm(de - .075, de + .075, s)], (s, a) => folds(s, a, .10, .06, .0075, -sg * 0 + Math.PI, 140) + folds(s, a, de, .075, .0105, Math.PI / 2, 145) + folds(s, a, de + .20, .05, .005, 0, 160), 72, 22); void al
    // 肩環、袖口環、橘色識別帶、徽章
    on('arm' + S, () => { g.alu.at(sg * .020, -.105, 0, 0, 0, sg * .10).torus(.103, .0085, 34, 7).end(); g.orange.at(sg * .032, -.165, 0, 0, 0, sg * .19).lathe([[.0985, -.024], [.1015, -.02], [.1015, .02], [.0995, .024]], 32, TAU, 2).end(); g.decal.at(sg * .010, -.052, 0, 0, sg > 0 ? 0 : Math.PI, 0).at(0, 0, 0, 0, 0, .10).arcPatch(.1235, .088, .72, bd[0], bd[3], bd[2], bd[1], .004).end().end() })
    on('fore' + S, () => { g.alu.at(sg * .028, -.236, .035, .15, 0, sg * .09).torus(.068, .0095, 28, 7).end(); g.dark.at(sg * .029, -.258, .038, .15, 0, sg * .09).cyl(.062, .035, 24, .004).end(); if (sg < 0) { g.dark.at(-.02, -.15, .082, .12).box(.092, .072, .022, .008).end(); g.glow.at(-.02, -.146, .0945, .12).box(.066, .026, .003, .001).end() } else { g.alu.at(.02, -.165, .083, .12).box(.066, .052, .012, .005).end(); g.visor.at(.02, -.165, .090, .12).box(.054, .040, .004, .001).end() } })
    // 手套：掌、四指微彎、拇指
    on('hand' + S, () => {
      g.dark.at(0, -.045, .004).loft(9, 18, (t, a) => { const y = .03 - t * .115, w = .030 + .018 * Math.sin(Math.min(1, t * 1.25) * Math.PI * .62), h = .027 + .006 * Math.sin(t * 3), e = t > .93 ? .8 : 1, c = Math.cos(a), s = Math.sin(a); return { p: V(c * w * e, y, s * h * e), k: 1 } }, 1, 1).end(); g.white.at(0, -.05, -.026).box(.07, .072, .012, .005).end()
      for (let i = 0; i < 4; i++) { const x = (-.036 + i * .0235) * 1.0, l = [.86, 1, .98, .82][sg > 0 ? i : 3 - i]; g.dark.tube([[x, -.118, .004], [x * 1.05, -.118 - .034 * l, .010], [x * 1.04, -.118 - .056 * l, .028], [x * 1.0, -.118 - .066 * l, .050]], .0118, 8, 2); g.dark.at(x, -.118 - .067 * l, .053).sphere(.0121, 10).end() }
      g.dark.tube([[-sg * .036, -.052, .012], [-sg * .056, -.080, .026], [-sg * .056, -.108, .042]], .0138, 8, 2); g.dark.at(-sg * .056, -.112, .0435).sphere(.0141, 10).end()
    })
    // 大腿：口袋、扣帶、檢查表；膝上收束帶
    on('thigh' + S, () => { g.dark.at(sg * .004, -.115, 0).torus(.131, .0095, 30, 6).end(); g.dark.at(sg * .004, -.255, .002).torus(.119, .0085, 30, 6).end(); g.white.at(sg * .118, -.185, .018, 0, sg * .12).box(.034, .125, .112, .012).end(); g.dark.at(sg * .137, -.145, .018, 0, sg * .12).box(.006, .035, .10, .002).end(); g.alu.at(sg * .141, -.146, .018, 0, sg * .12).slab(.004, .016, .03).end(); if (sg < 0) stick(g.decal, 'tech', .012, -.185, .1385, .04, Math.PI, .082, .10); else stick(g.decal, 'plate', -.008, -.17, .1375, .04, Math.PI, .085) })
    // 護膝
    on('shin' + S, () => { g.white.at(0, .012, .082, -.05).loft(8, 22, (t, a) => { const r = Math.sin(t * Math.PI * .5), c = Math.cos(a), s = Math.sin(a); return { p: V(c * r * .066, s * r * .082, .040 * Math.sqrt(Math.max(0, 1 - r * r)) - Math.abs(c * r) * .024), k: 1 } }, .4, .2).end(); g.dark.at(0, .055, 0).torus(.108, .008, 28, 6).end(); g.dark.at(0, -.05, 0).torus(.110, .008, 28, 6).end() })
    // 靴子：鞋面、鞋筒扣帶、鞋底與抓地紋
    on('foot' + S, () => {
      const Z: Tab = [[-.108, .010, .045], [-.098, .046, .062], [-.06, .066, .085], [0, .070, .100], [.055, .069, .078], [.11, .074, .050], [.165, .068, .032], [.205, .046, .012], [.222, .010, -.010]]
      g.white.loft(26, 24, (t, a) => { const z = -.108 + t * .33, w = tab(Z, z, 1), h = tab(Z, z, 2), c = Math.cos(a), s = Math.sin(a), q = Math.pow(Math.pow(Math.abs(c), 2.6) + Math.pow(Math.abs(s), 2.6), -1 / 2.6), y = s > 0 ? -.045 + s * q * (h + .045) : -.045 + s * q * .055; return { p: V(c * q * w, y, z), k: s > 0 ? 1 : .8 } }, 1, 1)
      g.dark.at(0, .045, -.004).lathe([[.090, -.07], [.099, -.05], [.101, .06], [.096, .072]], 28, TAU, 2).end(); g.orange.at(0, .098, -.004).lathe([[.0975, -.010], [.1005, -.006], [.1005, .008], [.096, .012]], 28, TAU, 2).end(); g.alu.at(sg * .100, .045, .012).box(.012, .035, .04, .004).end(); g.dark.at(0, .005, .062, -.62).box(.148, .012, .036, .005).end()
      for (const [y, k] of [[-.103, 1.0], [-.120, 1.04]] as const) g.dark.loft(3, 30, (t, a) => { const c = Math.cos(a), s = Math.sin(a), z = .055 + s * .172, w = tab(Z, clamp(z, -.1, .2), 1) + .010, e = t === 0 || t === 1 ? .97 : 1; return { p: V(c * w * k * e / Math.max(.55, Math.sqrt(1 - Math.min(.7, s * s * .55))) * .92, y - .0095 + (1 - t) * .018, .055 + s * .176 * k * e), k: 1 } }, 1, .1)
      for (let i = 0; i < 7; i++) g.dark.at(0, -.128, -.085 + i * .044).box(.12 - Math.abs(i - 3.4) * .008, .010, .018, .003).end()
    })
  }
  // ── 腰：硬環、腰帶、工具包、岩石鎚 ──
  on('pelvis', () => {
    g.alu.at(0, .155, 0).loft(4, 40, (t, a) => { const c = Math.cos(a), s = Math.sin(a), q = Math.pow(Math.pow(Math.abs(c), 2.5) + Math.pow(Math.abs(s), 2.5), -1 / 2.5), e = 1 + Math.sin(t * Math.PI) * .045; return { p: V(c * q * .204 * e, -.014 + t * .028, s * q * .158 * e), k: 1 } }, 1, .1).end()
    g.dark.at(0, .06, -.004).loft(4, 40, (t, a) => { const c = Math.cos(a), s = Math.sin(a), q = Math.pow(Math.pow(Math.abs(c), 2.5) + Math.pow(Math.abs(s), 2.5), -1 / 2.5), e = 1 + Math.sin(t * Math.PI) * .028; return { p: V(c * q * .209 * e, -.022 + t * .044, s * q * .165 * e), k: 1 } }, 1, .1).end(); g.alu.at(0, .06, .170).box(.055, .038, .012, .005).end()
    g.white.at(.205, .012, .075, 0, .9).box(.10, .12, .055, .018).end(); g.dark.at(.226, .055, .094, 0, .9).box(.102, .022, .058, .006).end(); g.alu.at(-.232, -.05, .03, .1).cyl(.011, .24, 10).end(); g.orange.at(-.232, -.12, .037, .1).cyl(.0135, .10, 12).end(); g.dark.at(-.232, .066, .02, .1).box(.024, .028, .11, .006).end()
  })
  // ── 胸：控制盒、背帶、背包 ──
  on('chest', () => {
    g.white.at(0, .118, .212, -.08).box(.27, .19, .095, .022).end(); g.white.at(0, .035, .195, .30).box(.22, .05, .08, .015).end(); g.dark.at(-.045, .160, .2605, -.08).box(.135, .062, .008, .003).end(); g.glow.at(-.045, .160, .2655, -.08).box(.105, .006, .002, .001).end(); g.glow.at(-.066, .175, .2668, -.08).box(.058, .005, .002, .001).end()
    stick(g.decal, 'label', .077, .158, .2635, -.08, Math.PI, .076, .036); for (let i = 0; i < 3; i++) { g.alu.at(-.088 + i * .043, .088, .262, -.08).cylZ(.0125, .02, 16).end(); g.dark.at(-.088 + i * .043, .094, .2735, -.08).box(.004, .016, .006, .001).end() } g.orange.at(.075, .088, .258, -.08).cylZ(.023, .014, 20).end(); g.white.at(.075, .088, .270, -.08).box(.034, .009, .012, .003).end()
    for (const s of [-1, 1]) {
      // 背帶貼著胸口繞到背包
      g.dark.tube([[s * .100, .185, .235], [s * .112, .225, .208], [s * .124, .275, .192], [s * .136, .335, .165], [s * .142, .378, .09], [s * .142, .385, -.01], [s * .140, .35, -.13], [s * .138, .25, -.22]], .0125, 7, 2); g.dark.tube([[s * .125, .06, .205], [s * .21, .035, .105], [s * .232, .03, -.02], [s * .205, .035, -.15]], .0125, 7, 2); g.alu.at(s * .122, .262, .206, -.25).box(.040, .034, .012, .004).end()
      // 供氧管與冷卻管
      g[s < 0 ? 'white' : 'orange'].tube([[s * .16, -.03, -.24], [s * .275, -.06, -.13], [s * .285, -.02, .07], [s * .215, .045, .205], [s * .137, .085, .222]], .0135, 9, 3); g.alu.at(s * .143, .083, .221, 0, s * 1.2).cylZ(.019, .03, 14).end()
    }
    // 背包：上段、下段、側蓋、散熱片、提把、天線、燈條
    g.white.at(0, .205, -.300).box(.46, .50, .20, .045).end(); g.white.at(0, .215, -.408).box(.36, .42, .035, .015).end(); g.white.at(0, -.09, -.285).box(.42, .13, .185, .035).end(); g.dark.at(0, -.030, -.29).box(.425, .016, .192, .005).end(); g.dark.at(0, -.17, -.28).box(.33, .045, .14, .012).end(); g.dark.at(0, .465, -.285).box(.30, .02, .13, .008).end()
    for (const s of [-1, 1]) { g.white.at(s * .236, .22, -.30).box(.022, .34, .13, .008).end(); for (let i = 0; i < 6; i++) g.dark.at(s * .249, .11 + i * .045, -.30).box(.004, .012, .10, .001).end(); g.alu.at(s * .155, .055, -.428).cylZ(.012, .008, 12).end(); g.alu.at(s * .155, .375, -.428).cylZ(.012, .008, 12).end(); g.orange.at(s * .205, .205, -.404).box(.014, .36, .012, .004).end(); g.dark.at(s * .13, -.175, -.33).cyl(.026, .05, 16).end() }
    stick(g.decal, 'label', 0, .315, -.4268, 0, 0, .19, .082); stick(g.decal, 'num', 0, .18, -.4268, 0, 0, .22, .112); g.glow.at(0, .388, -.4265).box(.15, .008, .004, .002).end(); g.alu.tube([[-.085, .463, -.33], [-.08, .512, -.33], [.08, .512, -.33], [.085, .463, -.33]], .010, 8, 2); g.alu.tube([[.185, .43, -.34], [.187, .62, -.345]], .0045, 6); g.dark.at(.187, .625, -.345).sphere(.009, 10).end()
    // 背包細節：螺絲、扣鎖、側把手、散熱格、快拆接頭、管線
    g.dark.at(0, .425, -.4268, -Math.PI / 2).bolts([[-.165, 0, 0], [.165, 0, 0], [-.165, 0, .41], [.165, 0, .41], [-.165, 0, .2], [.165, 0, .2]].map(([x, y, z]) => [x, y, -z] as [number, number, number]), .0075, .005).end()
    for (const s of [-1, 1]) { g.alu.at(s * .13, -.035, -.386).box(.036, .05, .012, .003).end(); g.dark.at(s * .13, -.020, -.394).slab(.026, .012, .006).end(); g.dark.tube([[s * .252, .33, -.25], [s * .272, .30, -.25], [s * .272, .17, -.25], [s * .252, .14, -.25]], .0075, 6, 1); g.dark.tube([[s * .06, -.155, -.375], [s * .05, -.115, -.40], [s * .075, .02, -.415], [s * .055, .10, -.428]], .0085, 6, 2); g.alu.at(s * .06, -.150, -.372).cylZ(.014, .03, 12).end() }
    for (let i = 0; i < 9; i++) g.dark.at(-.12 + i * .03, -.09, -.381).slab(.012, .075, .006).end(); g.alu.at(0, .045, -.430).cylZ(.021, .012, 18).end(); g.orange.at(0, .045, -.438).slab(.034, .008, .006).end()
    // 胸前：控制盒收邊、掛繩勾、導線
    g.dark.at(0, .213, .208, -.08).box(.24, .008, .075, .002).end(); for (const s of [-1, 1]) { g.alu.at(s * .122, .195, .2585, -.08).cylZ(.0055, .006, 8).end(); g.alu.at(s * .122, .045, .2555, -.08).cylZ(.0055, .006, 8).end(); g.alu.at(s * .168, .02, .205).torus(.017, .0035, 16, 5).end() } g.dark.tube([[-.11, .20, .245], [-.13, .24, .235], [-.10, .29, .200], [-.06, .335, .165]], .0055, 5, 2)
    // 頸環
    g.alu.at(0, .345, -.004).torus(.158, .0135, 40, 9).end(); g.dark.at(0, .365, -.004).torus(.153, .012, 40, 8).end(); g.alu.at(0, .382, -.004).torus(.160, .0125, 40, 9).end(); for (const s of [-1, 1]) g.orange.at(s * .167, .364, .02, 0, s * .1).box(.016, .036, .04, .005).end()
  })
  // ── 頭盔：後殼、金面罩、面罩框、兩側頭燈、攝影機 ──
  on('head', () => {
    const cy = .158; g.white.at(0, cy, -.016).loft(30, 44, (t, a) => { const u = -Math.PI * .5 + t * Math.PI, y = Math.sin(u) * .205, r = Math.cos(u), c = Math.cos(a), s = Math.sin(a); return { p: V(c * r * .196, y, s * r * (s < 0 ? .215 : .195)), k: 1 } }, 1, 1).end()
    g.visor.at(0, cy + .002, .012).loft(30, 44, (t, a) => { const u = -Math.PI * .5 + t * Math.PI, r = Math.cos(u), c = Math.cos(a), s = Math.sin(a); return { p: V(c * r * .1895, Math.sin(u) * .186, s * r * .203), k: 1 } }, 1, 1).end()
    // 面罩框：沿著面罩和後殼的交界
    const rim: [number, number, number][] = []; for (let i = 0; i <= 44; i++) { const a = i / 44 * TAU, c = Math.cos(a), s = Math.sin(a); rim.push([c * .1905, cy + .004 + s * .186, .048 + (s > 0 ? s * .030 : -s * .012)]) } g.white.tube(rim, .0145, 9); g.dark.tube(rim.map(([x, y, z]) => [x * .965, cy + .004 + (y - cy - .004) * .965, z + .0125] as [number, number, number]), .0065, 7)
    // 上緣遮陽簷與橘色中線
    g.white.at(0, cy + .004, .05).loft(4, 20, (t, a) => { const w = -1 + 2 * (a / TAU), k = w * .95, r = .192 + Math.sin(t * Math.PI) * .006, z = .022 + t * .052; return { p: V(Math.sin(k) * r, Math.cos(k) * r * .985, z), k: 1 } }, 1, .1).end(); g.orange.at(0, cy, -.016, 0, 0, 0).tube(Array.from({ length: 16 }, (_, i) => { const a = .35 + i / 15 * 1.9; return [0, Math.cos(a - .35) * .206, -Math.sin(a - .35) * .217] as [number, number, number] }), .0065, 6).end()
    g.dark.at(0, cy - .186, -.05).torus(.105, .006, 28, 5).end(); for (const s of [-1, 1]) { g.dark.at(s * .150, cy - .075, -.135, 0, s * -.85).box(.05, .032, .012, .004).end(); for (let i = 0; i < 3; i++) g.alu.at(s * (.150 + .004), cy - .083 + i * .008, -.142, 0, s * -.85).slab(.04, .003, .004).end(); g.orange.at(s * .118, cy + .135, -.115, .5, s * -.4, s * -.75).slab(.012, .004, .10).end() }
    for (const s of [-1, 1]) { g.dark.at(s * .192, cy + .012, .03).cylX(.040, .026, 24).end(); g.alu.at(s * .206, cy + .012, .03).cylX(.024, .008, 18).end(); g.white.at(s * .162, cy + .140, .035, 0, s * .16, -s * .75).box(.062, .042, .085, .013).end(); g.dark.at(s * .167, cy + .1405, .079, 0, s * .16, -s * .75).box(.050, .032, .006, .002).end(); lampFace(kit, s, cy) }
    g.dark.at(.205, cy + .075, .055, 0, .1).box(.030, .034, .062, .008).end(); g.visor.at(.207, cy + .075, .088, 0, .1).cylZ(.0105, .006, 14).end()
  })
  const out: Mesh[] = kit.build('astro', scene, null); return { meshes: out, visor, mats: [visor], tris: Object.values(g).reduce((a, q) => a + q.tris, 0) }
}
const lampFace = (kit: Kit<K>, s: number, cy: number) => { kit.g.alu.at(s * .167, cy + .1405, .083, 0, s * .16, -s * .75).box(.040, .023, .003, .001).end() }
