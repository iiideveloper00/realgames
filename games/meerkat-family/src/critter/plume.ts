/** 羽毛圖集（抄自 falcon-sky/src/birds/plumage.ts 與 core/math.ts，同一套自製程式）。paint 只在 tools/make_eagle.mjs 烘貼圖時用 */
export const clamp = (x: number, a = 0, b = 1) => x < a ? a : x > b ? b : x
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }

export function rng(seed: number) {
  let s = seed >>> 0
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
const P = new Uint8Array(512)
{ const r = rng(5); const a = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } for (let i = 0; i < 512; i++) P[i] = a[i & 255] }
/** 2D 值雜訊 -1..1 */
export function noise2(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy)
  const h = (a: number, b: number) => P[P[(i + a) & 255] + ((j + b) & 255)] / 127.5 - 1
  return (h(0, 0) * (1 - u) + h(1, 0) * u) * (1 - v) + (h(0, 1) * (1 - u) + h(1, 1) * u) * v
}

/** 羽毛圖集：左邊六條直欄＝初級/次級/尾羽的正反面；右邊四格＝覆羽與體羽（灰階，乘上頂點色） */
export const CELL = { priT: 0, priU: 1, secT: 2, secU: 3, tailT: 4, tailU: 5 }
export const flightUV = (cell: number, u: number, t: number): [number, number] => [(cell + .02 + clamp(u) * .96) * .125, .01 + t * .98]
/** 0 素面 1 橫斑 2 滴斑 3 淡色羽緣 */
export const contourUV = (cell: number, u: number, t: number): [number, number] => [.75 + (.02 + u * .96) * .25, 1 - (cell + 1) * .25 + (.02 + t * .96) * .25]

type RGB = [number, number, number]
export interface PlumeSpec {
  size: number
  pri: (t: number, u: number, under: boolean) => RGB
  sec: (t: number, u: number, under: boolean) => RGB
  tail: (t: number, u: number, under: boolean) => RGB
  pointed: number     // 初級飛羽尖銳度
}
const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
export const bars = (t: number, u: number, f: number, duty: number, wob = 0) => { const s = Math.sin((t + Math.abs(u) * .035 + wob * noise2(t * 9, u * 2) * .02) * f * Math.PI * 2) * .5 + .5; return smooth(duty - .16, duty + .16, s) }

/** 畫出整張羽毛圖集的像素。不碰畫面，可以在背景執行緒跑 */
export function paint(sp: PlumeSpec): Uint8Array<ArrayBuffer> {
  const S = sp.size, d = new Uint8ClampedArray(S * S * 4), cw = S / 8
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    const k = (py * S + px) * 4; let r = 0, g = 0, b = 0, a = 0
    if (px < cw * 6) {
      const cell = Math.floor(px / cw), t = clamp((1 - py / S - .01) / .98), U = (px / cw - cell - .02) / .96
      const kind = cell >> 1, under = (cell & 1) === 1
      // 羽軸偏前緣（外側飛羽更明顯），u 以羽軸為 0，前緣負、後緣正
      const sh = kind === 0 ? .24 + t * .05 : kind === 1 ? .36 : .46, v = U < sh ? (U - sh) / sh : (U - sh) / (1 - sh)
      const t0 = kind === 0 ? .62 - sp.pointed * .22 : kind === 1 ? .82 : .86
      let w = smooth(-.02, kind === 0 ? .2 : .1, t) * .97
      if (t > t0) { const q = (t - t0) / (1 - t0); w *= Math.pow(Math.max(0, 1 - Math.pow(q, kind === 0 ? 1.75 : 2.4)), kind === 0 ? .72 : .55) }
      const barb = noise2(U * 3 + cell * 9, (t * 1.0 - Math.abs(v) * .055) * 210), split = noise2(cell * 13.7 + (v > 0 ? 5 : 0), (t - Math.abs(v) * .055) * 34)
      w *= 1 - .035 * Math.max(0, barb) - (split > .72 ? (split - .72) * .75 * smooth(.35, 1, Math.abs(v)) : 0)
      a = smooth(w + .02, w - .03, Math.abs(v))
      let col = (kind === 0 ? sp.pri : kind === 1 ? sp.sec : sp.tail)(t, v, under)
      let l = .93 + .13 * barb + .05 * noise2(U * 40, t * 400)
      l *= 1 - .16 * smooth(.75, 1, Math.abs(v)) * (v > 0 ? 1 : .4)
      const sf = Math.exp(-(((U - sh) * cw * (1024 / S)) ** 2) / (3.2 + 7 * (1 - t)))
      col = mix([col[0] * l, col[1] * l, col[2] * l], under ? [.80, .76, .68] : [.20, .18, .17], sf * (under ? .75 : .85))
      ;[r, g, b] = col
    } else {
      const u = ((px - cw * 6) / (cw * 2) - .02) / .96, cy = Math.floor(py / (S / 4)), t = (1 - (py / (S / 4) - cy) - .02) / .96, v = u * 2 - 1
      let w = .97 * Math.pow(smooth(-.25, .35, t), .6); if (t > .5) w *= Math.sqrt(Math.max(0, 1 - ((t - .5) / .5) ** 2.3))
      const barb = noise2(v * 2.5 + cy * 7, (t - Math.abs(v) * .22) * 60); w *= 1 - .10 * Math.max(0, barb) * smooth(.3, 1, t)
      a = smooth(w + .05, w - .08, Math.abs(v))
      let l = cy === 3 ? (.86 + .17 * barb) * (.60 + .42 * smooth(.05, .7, t)) : (.95 + .055 * barb) * (.76 + .26 * smooth(.02, .75, t))   // 軟羽：對比要低，才不像鱗片
      l *= 1 + .10 * Math.exp(-((v * 14) ** 2))
      if (cy === 1) l *= 1 - .70 * bars(t + .12, v * 1.3, 2.2, .66)
      if (cy === 2) l *= 1 - .74 * smooth(.25, .11, Math.hypot(v * .95, (t - .70) * 1.15))
      if (cy === 3) l *= 1 + .62 * smooth(w - .34, w - .10, Math.abs(v) + (t > .6 ? (t - .6) * .5 : 0)) * smooth(.4, .8, t)
      r = g = b = l * .92
    }
    d[k] = clamp(r) * 255; d[k + 1] = clamp(g) * 255; d[k + 2] = clamp(b) * 255; d[k + 3] = a * 255
  }
  // 透明處仍保留顏色，避免 mipmap 出現黑邊。貼圖第一列在下方，翻成和 UV 一致
  const row = S * 4, arr = new Uint8Array(d.buffer), tmp = new Uint8Array(row)
  for (let y = 0; y < S / 2; y++) { const p = y * row, q = (S - 1 - y) * row; tmp.set(arr.subarray(p, p + row)); arr.copyWithin(p, q, q + row); arr.set(tmp, q) }
  return arr
}

export type { RGB }

export { mix as mixRGB }
