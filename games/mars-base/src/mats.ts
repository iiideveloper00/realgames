// 共用人造物材質：白漆艙板、鋁、深色金屬、橡膠、金箔、太陽能電池、玻璃、發光。
import type { Scene } from '@babylonjs/core/scene'
import { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { mat, tex, MarsMat } from './world/materials'
import { Geo, PAINT, V3 } from './geo'

export interface Mats { hull: MarsMat; white: MarsMat; alu: MarsMat; dark: MarsMat; rubber: MarsMat; foil: MarsMat; cell: MarsMat; orange: MarsMat; glass: MarsMat; lampW: MarsMat; lampG: MarsMat; lampR: MarsMat; fabric: MarsMat; soil: MarsMat; screen: MarsMat; paint: MarsMat; teal: MarsMat; suitG: MarsMat; decal: MarsMat }
export let M: Mats

function cellTex(scene: Scene) {
  const t = new DynamicTexture('cell', { width: 512, height: 512 }, scene, true), c = t.getContext() as CanvasRenderingContext2D, n = 8, s = 512 / n
  c.fillStyle = '#c9ccd2'; c.fillRect(0, 0, 512, 512)
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * s + 2, y = j * s + 2, w = s - 4, k = 13, v = Math.random() * 7
    const g = c.createLinearGradient(x, y, x + w, y + w); g.addColorStop(0, `rgb(${14 + v},${22 + v},${52 + v})`); g.addColorStop(1, `rgb(${9 + v},${14 + v},${36 + v})`); c.fillStyle = g
    c.beginPath(); c.moveTo(x + k, y); c.lineTo(x + w - k, y); c.lineTo(x + w, y + k); c.lineTo(x + w, y + w - k); c.lineTo(x + w - k, y + w); c.lineTo(x + k, y + w); c.lineTo(x, y + w - k); c.lineTo(x, y + k); c.fill()
    c.strokeStyle = 'rgba(190,200,215,.34)'; c.lineWidth = .7; for (let q = 5; q < w; q += 5) { c.beginPath(); c.moveTo(x, y + q); c.lineTo(x + w, y + q); c.stroke() }
    c.strokeStyle = 'rgba(215,220,228,.75)'; c.lineWidth = 1.6; for (const q of [.3, .7]) { c.beginPath(); c.moveTo(x + w * q, y); c.lineTo(x + w * q, y + w); c.stroke() }
  }
  t.update(false); t.anisotropicFilteringLevel = 8; t.wrapU = t.wrapV = Texture.WRAP_ADDRESSMODE; return t
}
/** 貼紙圖集 1024×512：徽章、編號、警示、銘牌、斜紋。每塊寫 [x, y, 寬, 高]（像素） */
const DEC = { badge: [2, 2, 252, 252], num: [268, 12, 232, 100], label: [268, 126, 232, 118], stripe: [0, 264, 512, 50], name: [6, 326, 500, 100], arrow: [6, 436, 250, 70], plate: [262, 436, 244, 70], warn: [520, 6, 240, 240], tech: [770, 6, 248, 240], car: [520, 262, 498, 118], hand: [520, 392, 498, 112] } as const
export type DecalId = keyof typeof DEC
/** 貼一張貼紙：面朝 -z（ry=π 時朝 +z）；高度依圖的比例自動算 */
export const stick = (g: Geo, id: DecalId, x: number, y: number, z: number, rx: number, ry: number, w: number, h = 0) => { const [a, b, c, d] = DEC[id]; g.at(x, y, z, 0, ry).at(0, 0, 0, rx).at(0, 0, 0, -Math.PI / 2).plane(w, h || w * d / c, a / 1024, 1 - (b + d) / 512, (a + c) / 1024, 1 - b / 512).end().end().end() }
export const decalUV = (id: DecalId) => { const [a, b, c, d] = DEC[id]; return [a / 1024, 1 - (b + d) / 512, (a + c) / 1024, 1 - b / 512] as const }
/** 貼在圓筒外側：a 是方位角（0 朝 +x、-π/2 朝 -z），tilt 是筒面往內斜的角度 */
export const wrapOn = (g: Geo, id: DecalId, a: number, y: number, R: number, w: number, h = 0, tilt = 0) => { const [u0, v0, u1, v1] = decalUV(id), [, , c, d] = DEC[id]; g.at(0, y - Math.sin(tilt) * R, 0, 0, -a).at(0, 0, 0, 0, 0, tilt).arcPatch(R, h || w * d / c, w / R, u0, v1, u1, v0).end().end() }
function decals(scene: Scene) {
  const t = new DynamicTexture('decal', { width: 1024, height: 512 }, scene, true), c = t.getContext() as CanvasRenderingContext2D, F = '"Noto Sans TC","Microsoft JhengHei",sans-serif'; c.fillStyle = '#dcd9d2'; c.fillRect(0, 0, 1024, 512); const T = (s: string, x: number, y: number, f: string, k: string, al: CanvasTextAlign = 'left') => { c.font = f; c.fillStyle = k; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y) }
  // 任務徽章：火星、軌道與居住艙
  c.save(); c.beginPath(); c.arc(128, 128, 118, 0, 7); c.clip(); const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#0d1626'); g.addColorStop(1, '#27344e'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 46; i++) { c.fillStyle = `rgba(255,255,255,${.3 + Math.random() * .6})`; c.fillRect(Math.random() * 256, Math.random() * 120, 1.8, 1.8) }
  const q = c.createRadialGradient(104, 178, 10, 128, 210, 120); q.addColorStop(0, '#e8854a'); q.addColorStop(1, '#8c3517'); c.fillStyle = q; c.beginPath(); c.arc(128, 222, 112, 0, 7); c.fill(); c.strokeStyle = 'rgba(80,25,10,.5)'; c.lineWidth = 5; c.beginPath(); c.moveTo(40, 170); c.quadraticCurveTo(120, 190, 210, 165); c.stroke(); c.fillStyle = '#f4efe4'; c.beginPath(); c.ellipse(128, 116, 30, 20, 0, Math.PI, 0); c.fill(); c.fillRect(98, 115, 60, 10); c.strokeStyle = '#f4efe4'; c.lineWidth = 3; c.beginPath(); c.ellipse(128, 110, 92, 30, -.42, 0, 7); c.stroke(); c.restore(); c.strokeStyle = '#d9763a'; c.lineWidth = 11; c.beginPath(); c.arc(128, 128, 116, 0, 7); c.stroke()
  c.fillStyle = '#d2601f'; c.fillRect(268, 12, 232, 100); T('01', 384, 66, '700 84px Arial', '#fff', 'center'); c.fillStyle = '#cfccc4'; c.fillRect(268, 126, 232, 118); ['氧氣　主／備', '冷卻水', '電源'].forEach((s, i) => T(s, 282, 150 + i * 34, `700 26px ${F}`, '#30353b')); c.fillStyle = '#c23b22'; c.fillRect(420, 172, 62, 22); c.fillStyle = '#3a7f4c'; c.fillRect(420, 206, 62, 22)
  // 斜紋、大字、箭頭、銘牌
  c.save(); c.beginPath(); c.rect(0, 258, 512, 62); c.clip(); c.fillStyle = '#d7741c'; c.fillRect(0, 258, 512, 62); c.fillStyle = '#17181a'; for (let x = -64; x < 580; x += 64) { c.beginPath(); c.moveTo(x, 322); c.lineTo(x + 32, 322); c.lineTo(x + 96, 256); c.lineTo(x + 64, 256); c.fill() } c.restore()
  T('火星基地', 14, 366, `900 74px ${F}`, '#2a2d31'); T('MARS BASE 01', 318, 350, '700 25px Arial', '#2a2d31'); T('探勘與居住模組', 318, 382, `500 22px ${F}`, '#5a5e63'); c.fillStyle = '#d2601f'; c.fillRect(14, 410, 484, 7)
  c.fillStyle = '#d2601f'; c.beginPath(); c.moveTo(14, 460); c.lineTo(70, 460); c.lineTo(70, 444); c.lineTo(104, 471); c.lineTo(70, 498); c.lineTo(70, 482); c.lineTo(14, 482); c.fill(); T('由此開啟', 114, 472, `700 32px ${F}`, '#2a2d31')
  c.fillStyle = '#a7a8a8'; c.fillRect(262, 436, 244, 70); c.strokeStyle = '#55585b'; c.lineWidth = 2; c.strokeRect(267, 441, 234, 60); T('型號 HX-7', 276, 456, `600 18px ${F}`, '#2b2e31'); T('序號 000426', 276, 478, `500 16px ${F}`, '#2b2e31'); for (let i = 0; i < 26; i++) { c.fillStyle = '#25282b'; c.fillRect(392 + i * 4, 448, Math.random() < .5 ? 1.5 : 3, 36) }
  // 高壓警告、技術說明、車號、握把
  c.fillStyle = '#e0a21c'; c.fillRect(520, 6, 240, 240); c.fillStyle = '#17181a'; c.beginPath(); c.moveTo(640, 24); c.lineTo(742, 184); c.lineTo(538, 184); c.fill(); c.fillStyle = '#e0a21c'; c.beginPath(); c.moveTo(652, 62); c.lineTo(612, 122); c.lineTo(637, 122); c.lineTo(622, 168); c.lineTo(668, 106); c.lineTo(642, 106); c.fill(); T('高壓 注意', 640, 218, `900 40px ${F}`, '#17181a', 'center')
  c.fillStyle = '#e7e5df'; c.fillRect(770, 6, 248, 240); T('操作步驟', 784, 30, `800 26px ${F}`, '#2a2d31'); c.fillStyle = '#d2601f'; c.fillRect(784, 48, 220, 4); ['1　確認壓力歸零', '2　拉開紅色插銷', '3　轉到底再放手'].forEach((s, i) => T(s, 784, 74 + i * 29, `500 21px ${F}`, '#3b3f44')); c.strokeStyle = '#3b3f44'; c.lineWidth = 3; c.strokeRect(786, 160, 96, 70); c.beginPath(); c.arc(834, 195, 22, 0, 7); c.moveTo(834, 195); c.lineTo(850, 180); c.stroke(); c.beginPath(); c.moveTo(900, 172); c.lineTo(996, 172); c.moveTo(900, 194); c.lineTo(980, 194); c.moveTo(900, 216); c.lineTo(990, 216); c.stroke()
  T('02', 528, 324, '900 122px Arial', '#d2601f'); T('探路者', 690, 306, `900 62px ${F}`, '#2a2d31'); T('六輪探測車　限乘 2 人', 692, 356, `500 25px ${F}`, '#55595e'); c.fillStyle = '#2a2d31'; c.fillRect(676, 274, 4, 94)
  c.fillStyle = '#b9371f'; c.fillRect(520, 392, 498, 112); T('緊急洩壓　拉這裡', 769, 450, `900 52px ${F}`, '#fff', 'center')
  // 舊化：邊緣磨掉一點、沾上沙塵
  for (let i = 0; i < 520; i++) { c.fillStyle = `rgba(${150 + Math.random() * 60},${105 + Math.random() * 40},${70 + Math.random() * 30},${Math.random() * .16})`; const r = 1 + Math.random() ** 3 * 16; c.beginPath(); c.ellipse(Math.random() * 1024, Math.random() * 512, r, r * (.2 + Math.random() * .5), Math.random() * 3, 0, 7); c.fill() }
  t.update(); t.anisotropicFilteringLevel = 8; return t
}
export function makeMats(s: Scene): Mats {
  const hn = tex(s, 'hull_n.webp', 1, true), fn = tex(s, 'foil_n.webp', 1, true); hn.level = .8; fn.level = 1.1; const wt = tex(s, 'wear.webp'), wn = (k: number) => { const t = tex(s, 'wear_n.webp', 1, true); t.level = k; return t }
  M = {
    hull: mat(s, 'hull', { tex: tex(s, 'hull.webp'), nrm: hn, rough: .5, metal: .05, dust: .34, low: .5, wear: .8 }),
    white: mat(s, 'white', { color: [.80, .79, .76], tex: wt, nrm: wn(.7), rough: .48, dust: .3, low: .35, wear: 1 }),
    alu: mat(s, 'alu', { color: [.68, .68, .69], tex: wt, nrm: wn(.45), rough: .36, metal: .92, dust: .3, low: .3 }),
    dark: mat(s, 'dark', { color: [.062, .064, .069], tex: wt, nrm: wn(.6), rough: .55, metal: .4, dust: .3, low: .3, wear: .55 }),
    rubber: mat(s, 'rubber', { color: [.032, .031, .031], rough: .9, dust: .25, low: .5 }),
    foil: mat(s, 'foil', { tex: tex(s, 'foil.webp'), nrm: fn, rough: .3, metal: .85, dust: .22, low: .3 }),
    cell: mat(s, 'cell', { tex: cellTex(s), rough: .13, metal: .25, dust: .12 }),
    orange: mat(s, 'orange', { color: [.80, .21, .04], tex: wt, nrm: wn(.7), rough: .5, dust: .25, low: .2, wear: 1 }),
    glass: mat(s, 'glass', { color: [.55, .62, .64], rough: .06, metal: 0, dust: .10, alpha: .16 }),
    lampW: mat(s, 'lampW', { color: [.9, .9, .9], rough: .3, emissive: [0, 0, 0], dust: .05 }),
    lampG: mat(s, 'lampG', { color: [.12, .2, .14], rough: .3, emissive: [.36, 1.0, .56], dust: 0 }),
    lampR: mat(s, 'lampR', { color: [.2, .03, .03], rough: .3, emissive: [1.7, .08, .04], dust: 0 }),
    fabric: mat(s, 'fabric', { tex: tex(s, 'suit.webp'), nrm: tex(s, 'suit_n.webp', 1, true), rough: .92, dust: .3, low: .3 }),
    soil: mat(s, 'soil', { color: [.115, .052, .028], rough: .97, dust: 0 }),
    screen: mat(s, 'screen', { color: [.02, .03, .04], rough: .2, emissive: [.10, .42, .55], dust: 0 }),
    paint: mat(s, 'paint', { color: [1, 1, 1], tex: wt, nrm: wn(.65), rough: .5, metal: .05, dust: .3, low: .32, wear: 2 }),
    teal: mat(s, 'teal'), suitG: mat(s, 'suitG'),
    decal: mat(s, 'decal', { tex: decals(s), rough: .62, dust: .24, low: .25 }),
  }
  const P = (m: MarsMat, c: V3, k: number, e = false) => PAINT.set(m, { to: M.paint, c, m: k, e }), rgb = (m: MarsMat, k = m.albedoColor): V3 => [k.r, k.g, k.b]
  for (const k of ['white', 'alu', 'dark', 'orange'] as const) P(M[k], rgb(M[k]), M[k].metallic!); P(M.teal, [.03, .42, .50], .05); for (const k of ['lampG', 'lampR'] as const) P(M[k], rgb(M[k], M[k].emissiveColor), 0, true); P(M.suitG, [.1, 1.4, .5], 0, true)
  M.glass.backFaceCulling = false; M.glass.separateCullingPass = false; M.glass.environmentIntensity = 1.6; M.glass.albedoColor = new Color3(.7, .78, .8); M.glass.useRadianceOverAlpha = true; M.glass.useSpecularOverAlpha = true
  return M
}
