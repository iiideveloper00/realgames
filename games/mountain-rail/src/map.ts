/** 路線地圖：開車時的小地圖，與點開後的整條鐵路地形圖。北方朝右，和上方坡度線同樣由左往右上山。 */
import type { HF } from './heightfield.ts'
import { A, B, C, DN, SPUR, SPUR_AT, S1, STATIONS, PATHS, Path, altitude } from './route.ts'
import { clamp, drain, lerp } from './util.ts'
import { relief, MU0 as U0, MV0 as V0, UW, VW, BW, BH } from './land.ts'
type P2 = [number, number]
export type Leg = { p: Path, a: number, b: number }
export type Here = { p: Path, s: number, legs: Leg[], leg: number, next: string, haz: { p: Path, s: number }[] }
/** 任一路線上的位置 → 共用的上山里程 [路, 里程] */
const base = (p: Path, s: number): [Path, number] => p === DN || (p === SPUR && s < SPUR_AT) ? [C, C.len - s] : p === PATHS[5] ? [A, A.len - s] : p === PATHS[6] ? [B, B.len - s] : [p, s]
/** 地圖上的點：六個車站，加上下山那關的避難側線 */
const PTS = [...STATIONS.map(q => ({ name: q.name, p: PATHS[q.path], s: (q.a + q.b) / 2, alt: altitude(PATHS[q.path].at(PATHS[q.path].y, q.stop)) })), { name: '避難側線', p: SPUR, s: SPUR_AT + 70, alt: 0 }]
const MARKS: [Path, number, number, string, number][] = [[A, 2010, 2800, '螺旋線', 1], [A, 3352, 3444, '霧杉隧道', -1], [B, 0, 477, '之字形折返', 1], [C, 1435, 1655, '巨檜隧道', 1], [C, 1735, 1895, '雲門棧橋', -1]]
/** 現在在哪裡：車站、地標，或哪兩站之間 */
export function whereAt(p0: Path, s0: number): string {
  if (p0 === SPUR && s0 > SPUR_AT) return '避難側線'; const [p, s] = base(p0, s0), st = STATIONS.find(q => PATHS[q.path] === p && s > q.a - 25 && s < q.b + 25); if (st) return st.name + '站'
  if ((p === A && s > S1 - 20) || p === B || (p === C && s < 130)) return '之字形折返'; const m = MARKS.find(q => q[0] === p && s > q[1] && s < q[2]); if (m) return m[3]
  const up = STATIONS.find(q => (PATHS[q.path] === p && q.a > s) || (p === A && PATHS[q.path] === C)), dn = [...STATIONS].reverse().find(q => (PATHS[q.path] === p && q.b < s) || (p === C && PATHS[q.path] === A)); return up && dn ? `${dn.name}—${up.name}` : (up ?? dn)!.name
}
export class RouteMap {
  private img: HTMLCanvasElement | null = null; private pre = new Map<string, Path2D>()
  constructor(private hf: () => HF) { }
  private uv(p: Path, s: number): P2 { const o = p.pos(clamp(s, 0, p.len), { x: 0, y: 0, z: 0 }); return [-o.z - U0, o.x - V0] }
  /** 地形底圖：高度上色、山影、等高線 */
  relief() { return this.img ?? this.set(drain(relief(this.hf()))) }
  /** 背景算好的底圖裝進來 */
  set(d: Uint8ClampedArray<ArrayBuffer>) { const c = document.createElement('canvas'); c.width = BW; c.height = BH; c.getContext('2d')!.putImageData(new ImageData(d, BW, BH), 0, 0); return this.img = c }
  /** 沿路線描線 */
  private line(x: CanvasRenderingContext2D, p: Path, a: number, b: number, k: number, ox: number, oy: number, step = 5) { x.beginPath(); for (let s = a; ; s = Math.min(b, s + step)) { const q = this.uv(p, s); x.lineTo(q[0] * k + ox, q[1] * k + oy); if (s >= b) break } }
  /** 小地圖每秒重畫十次：整條線的路徑先存起來 */
  private cached(p: Path, a: number, b: number) { const id = PATHS.indexOf(p) + '_' + a + '_' + b; let q = this.pre.get(id); if (!q) { q = new Path2D(); for (let s = a; ; s = Math.min(b, s + 6)) { const o = this.uv(p, s); q.lineTo(o[0], o[1]); if (s >= b) break } this.pre.set(id, q) } return q }
  private rails(x: CanvasRenderingContext2D, k: number, ox: number, oy: number, w: number, r: number) { x.lineJoin = x.lineCap = 'round'; const P: Leg[] = [{ p: A, a: 0, b: A.len }, { p: B, a: 0, b: B.len }, { p: C, a: 0, b: C.len }, { p: SPUR, a: SPUR_AT, b: SPUR.len }]; for (const [c, z, dash] of [['#2b2118', w, []], ['#efe3c4', w * .5, [5 * r, 5 * r]]] as [string, number, number[]][]) { x.strokeStyle = c; x.lineWidth = z; x.setLineDash(dash); x.lineCap = dash.length ? 'butt' : 'round'; for (const q of P) { this.line(x, q.p, q.a, q.b, k, ox, oy); x.stroke() } } x.setLineDash([]); x.lineCap = 'round' }
  /** 這趟車：走過的亮橘色，還沒走的金色 */
  private trip(x: CanvasRenderingContext2D, H: Here, k: number, ox: number, oy: number, w: number) { H.legs.forEach((l, i) => { const m = i < H.leg ? l.b : i > H.leg ? l.a : clamp(H.p === l.p ? H.s : l.a, l.a, l.b); if (m < l.b) { this.line(x, l.p, m, l.b, k, ox, oy); x.strokeStyle = '#5a3208'; x.lineWidth = w * 1.55; x.stroke(); x.strokeStyle = '#ffd467'; x.lineWidth = w; x.stroke() } if (m > l.a) { this.line(x, l.p, l.a, m, k, ox, oy); x.strokeStyle = '#4c1206'; x.lineWidth = w * 1.55; x.stroke(); x.strokeStyle = '#ee6327'; x.lineWidth = w; x.stroke() } }) }
  /** 火車圖示：車頭朝行進方向 */
  private train(x: CanvasRenderingContext2D, u: number, v: number, a: number, r: number) {
    x.save(); x.translate(u, v); x.fillStyle = 'rgba(200,40,20,.24)'; x.beginPath(); x.arc(0, 0, r * 1.9, 0, 7); x.fill(); x.rotate(a); x.lineWidth = r * .24; x.strokeStyle = '#fff6df'; x.lineJoin = 'round'
    x.fillStyle = '#c62f1c'; x.beginPath(); x.moveTo(r * 1.35, 0); x.lineTo(r * .7, r * .62); x.lineTo(-r * 1.15, r * .62); x.lineTo(-r * 1.15, -r * .62); x.lineTo(r * .7, -r * .62); x.closePath(); x.stroke(); x.fill(); x.fillStyle = '#1c1a18'; x.beginPath(); x.arc(r * .48, 0, r * .27, 0, 7); x.fill(); x.fillStyle = '#ffd98a'; x.fillRect(-r * .92, -r * .4, r * .55, r * .8); x.restore()
  }
  private head(H: Here): number { const a = this.uv(H.p, H.s - 6), b = this.uv(H.p, H.s + 6); return Math.atan2(b[1] - a[1], b[0] - a[0]) }
  private tag(x: CanvasRenderingContext2D, t: string, u: number, v: number, f: number, o: { bg?: string, fg?: string, b?: number } = {}) { x.font = `${o.b ?? 700} ${f}px "Noto Serif TC","PMingLiU",serif`; const w = x.measureText(t).width; if (o.bg) { x.fillStyle = o.bg; x.beginPath(); x.roundRect(u - w / 2 - f * .4, v - f * .72, w + f * .8, f * 1.44, f * .3); x.fill() } else { x.lineWidth = f * .26; x.strokeStyle = 'rgba(247,240,218,.86)'; x.lineJoin = 'round'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.strokeText(t, u, v) } x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = o.fg ?? '#2b2118'; x.fillText(t, u, v + f * .04) }
  /** 小地圖：以火車為中心 */
  mini(c: HTMLCanvasElement, H: Here, t: number) {
    const x = c.getContext('2d')!, W = c.width, G = c.height, r = Math.min(2, devicePixelRatio || 1), k = W / 720, q = this.uv(H.p, H.s), cy = G * .42, ox = W / 2 - q[0] * k, oy = cy - q[1] * k; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#b7bd96'; x.fillRect(0, 0, W, G); x.imageSmoothingEnabled = true; x.drawImage(this.relief(), ox, oy, UW * k, VW * k); x.lineJoin = x.lineCap = 'round'; x.setTransform(k, 0, 0, k, ox, oy)
    const pen = (p: Path2D, c: string, w: number) => { x.strokeStyle = c; x.lineWidth = w * r / k; x.stroke(p) }; for (const [p, a] of [[A, 0], [B, 0], [C, 0], [SPUR, SPUR_AT]] as const) { const q2 = this.cached(p, a, p.len); pen(q2, '#2b2118', 4); pen(q2, '#e6d8b4', 1.7) }
    H.legs.forEach(l => { const q2 = this.cached(l.p, l.a, l.b); pen(q2, '#5a3208', 5.4); pen(q2, '#ffd467', 3.4) }); H.legs.forEach((l, i) => { if (i < H.leg) pen(this.cached(l.p, l.a, l.b), '#ee6327', 3.4) }); { const l = H.legs[H.leg]; if (l && l.p === H.p && H.s > l.a) { const q2 = new Path2D(); for (let s = Math.max(l.a, H.s - 1600); ; s = Math.min(H.s, s + 7)) { const o = this.uv(H.p, s); q2.lineTo(o[0], o[1]); if (s >= H.s) break } pen(q2, '#ee6327', 3.4) } } x.setTransform(1, 0, 0, 1, 0, 0)
    for (const e of H.haz) { const e0 = this.uv(e.p, e.s), u = e0[0] * k + ox, v = e0[1] * k + oy; if (u < 0 || v < 0 || u > W || v > G) continue; const z = 5 * r; x.fillStyle = '#f7cf3c'; x.strokeStyle = '#2b2118'; x.lineWidth = 1.2 * r; x.beginPath(); x.moveTo(u, v - z); x.lineTo(u + z, v + z * .75); x.lineTo(u - z, v + z * .75); x.closePath(); x.fill(); x.stroke() }
    let seen = false; for (const s of PTS) { if (!s.alt && s.name !== H.next) continue; const p = this.uv(s.p, s.s), u = p[0] * k + ox, v = p[1] * k + oy, nx = s.name === H.next; if (u < 8 * r || v < 8 * r || u > W - 8 * r || v > G * .82) continue; if (nx) seen = true; x.fillStyle = nx ? '#c62f1c' : '#fff6df'; x.strokeStyle = '#2b2118'; x.lineWidth = 1.6 * r; x.beginPath(); x.arc(u, v, 4.4 * r, 0, 7); x.fill(); x.stroke(); this.tag(x, s.name, clamp(u, 16 * r, W - 16 * r), v > G * .5 ? v - 11 * r : v + 11 * r, 11.5 * r) }
    if (!seen) { const s = PTS.find(q => q.name === H.next); if (s) { const p = this.uv(s.p, s.s), a = Math.atan2(p[1] - q[1], p[0] - q[0]), m = Math.min((W / 2 - 9 * r) / Math.max(.01, Math.abs(Math.cos(a))), (cy - 9 * r) / Math.max(.01, Math.abs(Math.sin(a)))); x.save(); x.translate(W / 2 + Math.cos(a) * m, cy + Math.sin(a) * m); x.rotate(a); x.fillStyle = '#c62f1c'; x.strokeStyle = '#fff6df'; x.lineWidth = 1.4 * r; x.globalAlpha = .75 + .25 * Math.sin(t * 5); x.beginPath(); x.moveTo(7 * r, 0); x.lineTo(-4 * r, 5.5 * r); x.lineTo(-4 * r, -5.5 * r); x.closePath(); x.fill(); x.stroke(); x.restore() } }
    this.train(x, W / 2, cy, this.head(H), 7 * r); x.fillStyle = 'rgba(20,28,22,.82)'; x.fillRect(0, G - 19 * r, W, 19 * r); x.font = `700 ${12 * r}px "Noto Serif TC","PMingLiU",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffe9c0'; x.fillText(whereAt(H.p, H.s), W / 2, G - 9 * r)
    { const u = W - 12 * r, v = G - 10.5 * r; x.strokeStyle = '#ffd98a'; x.lineWidth = 1.7 * r; x.beginPath(); x.arc(u, v, 4 * r, 0, 7); x.moveTo(u + 3 * r, v + 3 * r); x.lineTo(u + 6.4 * r, v + 6.4 * r); x.moveTo(u - 2 * r, v); x.lineTo(u + 2 * r, v); x.moveTo(u, v - 2 * r); x.lineTo(u, v + 2 * r); x.stroke() }
  }
  /** 大地圖；zoom 0 看全部、1 看火車附近；pan 是拖曳量（公尺） */
  big(c: HTMLCanvasElement, H: Here, zoom: number, pan: P2, t: number, block: number[][] = []) {
    const x = c.getContext('2d')!, W = c.width, G = c.height, r = Math.min(2, devicePixelRatio || 1), k0 = Math.max(W / UW, G / VW), q = this.uv(H.p, H.s), k = lerp(k0, W / 1500, zoom); const mid: P2 = [UW / 2, 1200], cu = clamp(lerp(mid[0], q[0], zoom) - pan[0], W / 2 / k, UW - W / 2 / k), cv = clamp(lerp(mid[1], q[1], zoom) - pan[1], G / 2 / k, VW - G / 2 / k), ox = W / 2 - cu * k, oy = G / 2 - cv * k
    x.setTransform(1, 0, 0, 1, 0, 0); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(this.relief(), ox, oy, UW * k, VW * k); const w = lerp(5, 8, zoom) * r; this.rails(x, k, ox, oy, w, r); this.trip(x, H, k, ox, oy, w * .8); const F = lerp(12.5, 15, zoom) * r, put: number[][] = block.map(b => b.map(q => q * r))
    const free = (u: number, v: number, w: number, h: number) => !put.some(p => Math.abs(p[0] - u) < (p[2] + w) / 2 && Math.abs(p[1] - v) < (p[3] + h) / 2)
    const place = (t2: string, u: number, v: number, f: number, o: { bg?: string, fg?: string, b?: number }, first: number) => { x.font = `700 ${f}px "Noto Serif TC",serif`; const lw = x.measureText(t2).width + f * .9, lh = f * 1.5; for (const [a, b] of [[0, first], [0, -first], [lw / 2 + f, 0], [-lw / 2 - f, 0], [lw / 2, first], [-lw / 2, first], [lw / 2, -first], [-lw / 2, -first], [0, first * 1.9], [0, -first * 1.9]]) { const U = u + a, V = v + b; if (U - lw / 2 < 4 * r || U + lw / 2 > W - 4 * r || V < lh || V > G - lh * .6 || !free(U, V, lw, lh)) continue; put.push([U, V, lw, lh]); if (Math.hypot(a, b) > first * 1.2) { x.strokeStyle = 'rgba(43,33,24,.7)'; x.lineWidth = 1.2 * r; x.beginPath(); x.moveTo(u, v); x.lineTo(U, V); x.stroke() } this.tag(x, t2, U, V, f, o); return } }
    const T: P2 = [q[0] * k + ox, q[1] * k + oy]; put.push([T[0], T[1], 34 * r, 30 * r]); const S = PTS.filter(s => s.alt || s.name === H.next).map(s => { const p = this.uv(s.p, s.s); return { s, u: p[0] * k + ox, v: p[1] * k + oy } }); for (const e of S) { put.push([e.u, e.v, 16 * r, 16 * r]) }
    for (const e of H.haz) { const e0 = this.uv(e.p, e.s), u = e0[0] * k + ox, v = e0[1] * k + oy, z = 7 * r; x.fillStyle = '#f7cf3c'; x.strokeStyle = '#2b2118'; x.lineWidth = 1.5 * r; x.beginPath(); x.moveTo(u, v - z); x.lineTo(u + z, v + z * .75); x.lineTo(u - z, v + z * .75); x.closePath(); x.fill(); x.stroke() }
    place('你在這裡', T[0], T[1], F * 1.12, { bg: '#c62f1c', fg: '#fff6df' }, -27 * r)
    for (const e of S) { const nx = e.s.name === H.next; if (nx) { x.strokeStyle = '#c62f1c'; x.lineWidth = 2.4 * r; x.globalAlpha = 1 - (t % 1.4) / 1.4; x.beginPath(); x.arc(e.u, e.v, (8 + 13 * ((t % 1.4) / 1.4)) * r, 0, 7); x.stroke(); x.globalAlpha = 1 } x.fillStyle = nx ? '#c62f1c' : '#fff6df'; x.strokeStyle = '#2b2118'; x.lineWidth = 2.2 * r; x.beginPath(); x.arc(e.u, e.v, 6.5 * r, 0, 7); x.fill(); x.stroke(); if (e.u > 0 && e.u < W && e.v > 0 && e.v < G) { place(`${e.s.name}`, e.u, e.v, F, nx ? { bg: '#fff1cf', fg: '#a3210f' } : { bg: 'rgba(255,248,228,.9)' }, 20 * r) } }
    if (zoom > .5) for (const [p, a, b, n, d] of MARKS) { const m = this.uv(p, (a + b) / 2), u = m[0] * k + ox, v = m[1] * k + oy; if (u > 0 && u < W && v > 0 && v < G) place(n, u, v, F * .92, { fg: '#4a3a22' }, 17 * r * d) }
    this.train(x, T[0], T[1], this.head(H), lerp(10, 13, zoom) * r)
    // 指北
    const nx = W - 34 * r, ny = 96 * r; x.save(); x.translate(nx, ny); x.fillStyle = '#2b2118'; x.beginPath(); x.moveTo(17 * r, 0); x.lineTo(-9 * r, 9 * r); x.lineTo(-3 * r, 0); x.lineTo(-9 * r, -9 * r); x.closePath(); x.fill(); x.restore(); this.tag(x, '北', nx - 20 * r, ny, 14 * r)
    return 1 / k
  }
}
