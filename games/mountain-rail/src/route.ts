/** 路線：以曲率/坡度積分出來的真實鐵道線形。座標 x 東、z 南（北＝-z）。每 1 m 一個樣點。 */
import { clamp, lerp } from './util.ts'
export type Range = { a: number, b: number }
export type Structure = Range & { kind: 'trestle' | 'girder' | 'tunnel', depth?: number, name?: string }
export type Station = { id: string, name: string, path: number, a: number, b: number, stop: number, side: 1 | -1, kind: 'main' | 'halt', alt: number }
export class Path {
  n: number; x: Float64Array; y: Float64Array; z: Float64Array; th: Float64Array; k: Float64Array; g: Float64Array
  structs: Structure[] = []; /** 齒軌段 */ rack: Range[] = []
  constructor(n: number) { this.n = n; const f = () => new Float64Array(n); this.x = f(); this.y = f(); this.z = f(); this.th = f(); this.k = f(); this.g = f() }
  get len() { return this.n - 1 }
  at(a: Float64Array, s: number) { s = clamp(s, 0, this.n - 1.001); const i = s | 0; return lerp(a[i], a[i + 1], s - i) }
  /** 位置；超出端點沿切線延伸 */
  pos(s: number, o: { x: number, y: number, z: number }) {
    const u = clamp(s, 0, this.n - 1.001), i = u | 0, t = u - i
    o.x = lerp(this.x[i], this.x[i+1], t); o.y = lerp(this.y[i], this.y[i+1], t); o.z = lerp(this.z[i], this.z[i+1], t)
    const e = s < 0 ? s : s > this.n - 1 ? s - (this.n - 1) : 0
    if (e) { const t = this.at(this.th, s); o.x += Math.sin(t) * e; o.z -= Math.cos(t) * e }
    return o
  }
  inStruct(s: number, kind?: string) { return this.structs.find(q => s >= q.a && s <= q.b && (!kind || q.kind === kind)) }
}
const D = Math.PI / 180
type Seg = [len: number, R?: number, deg?: number]
const arc = (R: number, deg: number): Seg => [Math.abs(R * deg * D), R, deg]   // deg>0 右彎
const st = (l: number): Seg => [l]
/** 從起點狀態開始，把線段接在 prefix（例如折返線反向）後面 */
function build(x0: number, y0: number, z0: number, th0: number, segs: Seg[], grades: [number, number][], prefix?: Path): Path {
  const L = segs.reduce((a, s) => a + s[0], 0), m = Math.round(L), k0 = new Float64Array(m + 1), pn = prefix ? prefix.n - 1 : 0
  { let acc = 0; for (const [l, R, deg] of segs) { if (R) { const q = (deg! * D) / l; for (let i = Math.ceil(acc); i < acc + l && i <= m; i++) k0[i] = q } acc += l } }
  // 兩次方框濾波＝緩和曲線（總轉角不變）
  const box = (a: Float64Array, w: number) => { const o = new Float64Array(a.length); for (let i = 0; i < a.length; i++) { let s = 0; for (let j = -w; j <= w; j++) s += a[clamp(i + j, 0, a.length - 1)]; o[i] = s / (2 * w + 1) } return o }
  const k = box(box(k0, 7), 5), g0 = new Float64Array(m + 1)
  let gi = 0; for (let i = 0; i <= m; i++) { while (gi + 1 < grades.length && grades[gi + 1][0] <= i + pn) gi++; g0[i] = grades[gi][1] }
  const g = box(box(g0, 16), 10), p = new Path(pn + m + 1)
  if (prefix) for (let i = 0; i < pn; i++) { p.x[i] = prefix.x[i]; p.y[i] = prefix.y[i]; p.z[i] = prefix.z[i]; p.th[i] = prefix.th[i]; p.k[i] = prefix.k[i]; p.g[i] = prefix.g[i] }
  let x = x0, y = y0, z = z0, th = th0
  for (let i = 0; i <= m; i++) {
    const j = pn + i; p.x[j] = x; p.y[j] = y; p.z[j] = z; p.th[j] = th; p.k[j] = k[i]; p.g[j] = g[i]
    const t = th + k[i] * .5; x += Math.sin(t); z -= Math.cos(t); y += g[i]; th += k[i]
  }
  return p
}
export function reverse(p: Path, from = 0, to = p.n - 1): Path {
  const n = to - from + 1, q = new Path(n)
  for (let i = 0; i < n; i++) { const j = to - i; q.x[i] = p.x[j]; q.y[i] = p.y[j]; q.z[i] = p.z[j]; q.th[i] = p.th[j] + Math.PI; q.k[i] = -p.k[j]; q.g[i] = -p.g[j] }
  q.structs = p.structs.filter(s => s.b > from && s.a < to).map(s => ({ ...s, a: to - s.b, b: to - s.a })); q.rack = p.rack.map(s => ({ a: to - s.b, b: to - s.a })); return q
}
export const STUB = 120
// ───── A 平地 → 霧林 → 之字形第一折返
const segA: Seg[] = [st(200), arc(220, 35), st(120), arc(180, -60), st(250), arc(160, -45), st(80), arc(150, 80), st(60), arc(200, -30), st(260),
  arc(110, 50), st(60), arc(90, -100), st(50), arc(80, 120), st(130), arc(72, 275), st(190), arc(100, 75), st(50), arc(85, -55), st(70), arc(100, 50), st(110), arc(110, 40), st(330), st(STUB + 40)]
const gA: [number, number][] = [[0, 0], [260, .006], [560, 0], [860, .012], [1330, 0], [1600, .036], [1900, .046], [2280, .05], [2800, .044], [3180, .05], [3520, .002], [3690, .03], [3800, 0]]
export const A = build(0, 6, 0, 18 * D, segA, gA)
export const S1 = A.len - STUB
// ───── B 倒退上坡
export const B = (() => { const r = reverse(A, S1, A.len), i = r.n - 1; return build(r.x[i], r.y[i], r.z[i], r.th[i], [arc(85, 15), st(66), arc(85, -15), st(118), st(STUB + 8)], [[0, 0], [STUB + 12, .05], [STUB + 210, 0]], r) })()
export const S2 = B.len - STUB
// ───── C 檜木巨木 → 隧道 → 棧橋 → 草原 → 雲頂
export const C = (() => {
  const r = reverse(B, S2, B.len), i = r.n - 1
  return build(r.x[i], r.y[i], r.z[i], r.th[i], [arc(85, -15), st(66), arc(85, 15), st(215), arc(95, -95), st(50), arc(80, 95), st(45), arc(75, -150), st(60), st(150), arc(85, 85), st(50), arc(320, 38), st(70), arc(105, -110), st(80), arc(82, 115), st(60), arc(95, -95), st(60), arc(100, 80), st(70), arc(88, -105), st(50), arc(130, 60), st(330)],
    [[0, 0], [STUB + 12, .05], [1035, .004], [1225, .05], [1800, .046], [2300, .054], [2960, .04], [3120, 0]], r)
})()
// ───── D 雪山線：從雲頂站接著往北、往西，過橋、齒軌、長隧道，到銀頂。前 400 公尺和 C 的尾巴是同一段
export const D_PRE = 400
export const DS = (() => {
  const n = C.len, i = D_PRE, pre = new Path(i + 1); for (const key of ['x', 'y', 'z', 'th', 'k', 'g'] as const) pre[key].set(C[key].subarray(n - i, n + 1))
  return build(pre.x[i], pre.y[i], pre.z[i], pre.th[i], [st(16), arc(100, -128), st(80), arc(110, 52), st(100), arc(95, -92), st(150), arc(100, 60), st(90), arc(140, -58), st(200), arc(170, -22), st(90), arc(260, 24), st(400), arc(95, 88), st(60), arc(88, 92), st(90), arc(120, -40), st(130), arc(140, 40), st(300)],
    [[0, 0], [430, .03], [1050, 0], [1235, .12], [1560, 0], [1780, .02], [2380, .055], [3060, 0]], pre)
})()
/** 結構物（里程依曲線算出後微調） */
A.structs = [{ kind: 'girder', a: 650, b: 682, depth: 6 }, { kind: 'trestle', a: 2752, b: 2846, name: '迴環棧橋' }, { kind: 'tunnel', a: 3352, b: 3444, name: '霧杉隧道' }]
C.structs = [{ kind: 'tunnel', a: 1435, b: 1655, name: '巨檜隧道' }, { kind: 'trestle', a: 1735, b: 1895, depth: 30, name: '雲門棧橋' }]
DS.structs = [{ kind: 'girder', a: 642, b: 716, depth: 30, name: '白嶺橋' }, { kind: 'tunnel', a: 1800, b: 2372, name: '穿雲隧道' }]; DS.rack = [{ a: 1238, b: 1572 }]
// ───── 下山路線：雲頂站調頭後沿 C 反向；避難側線在之字形前分岔
export const DN = reverse(C)
/** 避難側線分岔點（DN 里程）與長度 */
export const SPUR_AT = DN.len - 640, SPUR_LEN = 230
export const SAND_FROM = SPUR_AT + 70
export const SPUR = (() => {
  const pre = new Path(SPUR_AT + 1); for (const key of ['x', 'y', 'z', 'th', 'k', 'g'] as const) pre[key].set(DN[key].subarray(0, SPUR_AT + 1)); pre.structs = DN.structs
  const i = SPUR_AT, p = build(DN.x[i], DN.y[i], DN.z[i], DN.th[i], [arc(120, -14), st(60), arc(150, -8), st(SPUR_LEN)], [[0, -.05], [SPUR_AT + 14, .02], [SPUR_AT + 45, .11]], pre)
  p.structs = DN.structs.filter(s => s.b < SPUR_AT); return p
})()
/** 下山方向：里程一律遞增，所以把上山路線反過來 */
export const DA = reverse(A), DB = reverse(B)
export const DD = reverse(DS)
export const PATHS = [A, B, C, DN, SPUR, DA, DB, DS, DD]
export const STATIONS: Station[] = [
  { id: 'qz', name: '青竹', path: 0, a: 58, b: 138, stop: 128, side: 1, kind: 'main', alt: 0 },
  { id: 'xq', name: '溪橋', path: 0, a: 735, b: 815, stop: 803, side: -1, kind: 'halt', alt: 0 },
  { id: 'sk', name: '石坎', path: 0, a: 1490, b: 1575, stop: 1563, side: 1, kind: 'main', alt: 0 },
  { id: 'ws', name: '霧杉', path: 0, a: 3565, b: 3650, stop: 3638, side: 1, kind: 'main', alt: 0 },
  { id: 'jk', name: '巨檜', path: 2, a: 1085, b: 1165, stop: 1155, side: -1, kind: 'halt', alt: 0 },
  { id: 'yd', name: '雲頂', path: 2, a: 3150, b: 3250, stop: 3235, side: 1, kind: 'main', alt: 0 },
  { id: 'bl', name: '白嶺', path: 7, a: 1095, b: 1180, stop: 1168, side: -1, kind: 'main', alt: 0 },
  { id: 'cy', name: '穿雲', path: 7, a: 1636, b: 1726, stop: 1714, side: -1, kind: 'main', alt: 0 },
  { id: 'yt', name: '銀頂', path: 7, a: 3205, b: 3295, stop: 3283, side: 1, kind: 'main', alt: 0 },
]
/** 每條路反過來走是哪一條 */
const BACK: Record<number, number> = { 0: 5, 2: 3, 7: 8 }, YD = STATIONS[5], YO = D_PRE - C.len
/** 雲頂站在雪山線上的里程 */
export const YD_D: Station = { ...YD, path: 7, a: YD.a + YO, b: YD.b + YO, stop: YD.stop + YO }
/** 兩個方向的停車點；下山時停在月台另一端 */
export const STOPS: Station[] = [...STATIONS, YD_D, ...[...STATIONS, YD_D].map(s => { const L = PATHS[s.path].len; return { ...s, path: BACK[s.path], a: L - s.b, b: L - s.a, stop: L - s.a - 10, side: -s.side as 1 | -1 } })]
export const stopAt = (id: string, p: Path) => STOPS.find(q => q.id === id && PATHS[q.path] === p)!
/** 遊戲世界把垂直距離壓縮過；顯示用海拔 */
export const altitude = (y: number) => Math.round(68 + Math.max(0, y - 6) * 8.4)
export const CLOUD_Y = 226
/** 曲線安全速限 m/s（含超高） */
export const curveLimit = (k: number) => Math.sqrt(1.75 / Math.max(Math.abs(k), .0012))
