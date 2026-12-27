// 消防車（原創設計，實際比例 7.7 m）與路上車輛。車頭朝 +x，原點在地面中心。
import * as THREE from 'three'
import { Builder } from './geo.ts'
import { bodyIn } from './carbody.ts'
import { mat } from './mats.ts'
const ex = (pts: [number, number][], d: number, bev: number, arcs: [number, number, number][] = []) => { // 側面輪廓擠出；輪拱用圓弧挖掉
  const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); let i = 1; for (; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]); for (const [cx, cy, r] of arcs) { const a = Math.asin(Math.max(-1, Math.min(1, (pts[0][1] - cy) / r))); s.lineTo(cx + Math.cos(a) * r, pts[0][1]); s.absarc(cx, cy, r, a, Math.PI - a, false) } s.closePath()
  return new THREE.ExtrudeGeometry(s, { depth: d - bev * 2, bevelSize: bev, bevelThickness: bev, bevelOffset: -bev, bevelSegments: 3, curveSegments: 12 }).translate(0, 0, -d / 2 + bev) }
export function wheel(b: Builder, r: number, w: number, side: number) { // 輪胎＋鋼圈，中心在原點
  b.geo('rubber', new THREE.LatheGeometry([[r * 0.6, -w / 2], [r * 0.93, -w / 2], [r, -w * 0.36], [r, w * 0.36], [r * 0.93, w / 2], [r * 0.6, w / 2]].map((p) => new THREE.Vector2(p[0], p[1])), 30), 0, 0, 0, 0, Math.PI / 2)
  b.geo('alu', new THREE.LatheGeometry([[0, 0.02], [r * 0.2, 0.03], [r * 0.24, -0.02], [r * 0.45, -0.05], [r * 0.56, 0.0], [r * 0.62, 0.05]].map((p) => new THREE.Vector2(p[0], p[1])), 26), 0, 0, side * w * 0.36, 0, side * Math.PI / 2); for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; b.cyl('alu', Math.cos(a) * r * 0.33, Math.sin(a) * r * 0.33, side * (w * 0.36 - 0.02), 0.018, 0.018, 0.04, 6, side * 1.571) } }
/** 鋁捲門 */
function shutter(b: Builder, s: number, z: number, x: number, w: number, y0: number, y1: number) { b.box('black', x, y0 - 0.03, z - s * 0.01, w + 0.07, y1 - y0 + 0.06, 0.02, 0.006); for (let y = y0; y < y1 - 0.02; y += 0.062) b.box('alu', x, y, z + s * 0.004, w, 0.056, 0.022, 0.012); b.box('chrome', x, y0 + 0.02, z + s * 0.03, w - 0.12, 0.03, 0.03, 0.01) }
/** 車尾的紅黃斜紋板（警示用），x＝車尾平面，朝 -x */
function chevron(b: Builder, x: number, y0: number, y1: number, W: number) {
  const h = y1 - y0, w = 0.19, sk = h * 0.8, cut = (P: [number, number][]) => { const o: [number, number][] = []; for (let i = 0; i < P.length; i++) { const [a, b2] = P[i], [c, d] = P[(i + 1) % P.length], q = W / 2; if (a <= q) o.push([a, b2]); if (a <= q !== c <= q) { const t = (q - a) / (c - a); o.push([q, b2 + (d - b2) * t]) } } return o }
  b.box('red', x, y0, 0, 0.02, h, W, 0.004); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = i * w * 2 - sk * 0.4, P = cut([[Math.max(0, a), a < 0 ? Math.min(h, (-a / sk) * h) : 0], [a + w, 0], [a + w + sk, h], [Math.max(0, a + sk), h]].map((q) => q as [number, number])); if (P.length < 3) continue; const S = new THREE.Shape(P.map(([z, y]) => new THREE.Vector2(-s * z, y))); b.geo('yellow', new THREE.ShapeGeometry(S), x - 0.013, y0, 0, -Math.PI / 2) } }
export type TruckKind = 'pump' | 'ladder' | 'rescue'
/** 開起來的差別：極速、轉向、車頭車尾離原點多遠 */
export const HANDLE: Record<TruckKind, { v: number; turn: number; front: number; rear: number }> = { pump: { v: 22.5, turn: 1, front: 3.9, rear: 3.9 }, ladder: { v: 21.2, turn: 0.84, front: 4.75, rear: 5.9 }, rescue: { v: 24, turn: 1.14, front: 3.9, rear: 3.9 } }
/** 轉台中心離車輛原點多遠、梯子根部多高 */
export const TX = -4.3, TY = 2.04
const SEC: [number, number, number][] = [[8.3, 0.98, 0.42], [8.0, 0.8, 0.36], [7.7, 0.62, 0.3]]
const SAME = { chrome: 'alu', yellow: 'paintY' }
export class Truck {
  g = new THREE.Group(); wheels: THREE.Object3D[] = []; body = new THREE.Group(); ladder = new THREE.Group(); vx = 0; /** 雲梯車的轉台 */ turn = new THREE.Group(); private sec: THREE.Object3D[] = []; kind: TruckKind
  /** up＝已經在現場：救助車的照明燈塔升起來 */
  constructor(kind: TruckKind = 'pump', up = false, /** 停著不走：輪子直接併進車身，少畫六次 */ still = false, lazy = false) {
    this.kind = kind
    if (!lazy) for (const _ of this.work(up, still));
  }
  *work(up = false, still = false): Generator<void> {
    const kind = this.kind, b = new Builder(), Wd = 2.4, red = 'paintR'
    // 駕駛艙：雙排座，前擋略傾
    b.geo(red, ex([[0.52, 0.62], [0.52, 2.62], [0.62, 2.72], [3.1, 2.76], [3.42, 2.66], [3.74, 1.55], [3.78, 1.32], [3.78, 0.62]], Wd, 0.07, [[2.72, 0.5, 0.62]]))
    b.push(3.62, 2.1, 0, 0, 0, 0.29).box('glassB', 0, -0.52, 0, 0.05, 1.02, Wd - 0.24, 0.02).pop(); for (const s of [-1, 1]) { b.push(3.69, 1.60, s * 0.5, s * 0.02, 0, 0.29).box('black', 0, 0, 0, 0.02, 0.025, 0.8, 0.006).pop()
      const z = s * (Wd / 2 + 0.004); b.box('glassB', 2.72, 1.62, z, 0.98, 0.74, 0.03, 0.02); b.box('glassB', 1.42, 1.62, z, 0.72, 0.74, 0.03, 0.02); b.box('glassB', 0.8, 1.62, z, 0.34, 0.74, 0.03, 0.02)
      for (const x of [1.9, 2.02, 0.98]) b.box('black', x, 0.95, z, 0.012, 1.5, 0.012, 0.003); b.box('black', 2.3, 1.32, z + s * 0.01, 0.2, 0.05, 0.03, 0.01); b.box('black', 1.16, 1.32, z + s * 0.01, 0.2, 0.05, 0.03, 0.01); for (const x of [2.0, 0.92]) b.cyl('chrome', x, 1.0, s * (Wd / 2 + 0.06), 0.016, 0.016, 0.85, 8)
      b.box('alu', 1.45, 0.36, s * (Wd / 2 - 0.16), 0.9, 0.05, 0.36, 0.008); b.box('alu', 1.45, 0.62, s * (Wd / 2 - 0.12), 0.8, 0.04, 0.26, 0.008); b.push(3.45, 2.42, s * (Wd / 2 + 0.2)).box('black', 0.1, -0.5, 0, 0.09, 0.46, 0.2, 0.03).pop(); b.tube('black', [[3.3, 2.45, s * (Wd / 2 - 0.02)], [3.5, 2.48, s * (Wd / 2 + 0.16)], [3.55, 2.36, s * (Wd / 2 + 0.2)]], 0.016, 10, 6)
      // 車身白條＋反光條
      b.box('paintW', 2.12, 1.06, z - s * 0.004, 3.2, 0.13, 0.012, 0.003); b.box('reflect', 2.12, 1.02, z - s * 0.004, 3.2, 0.03, 0.012, 0.002) }
    b.box('black', 3.79, 0.86, 0, 0.04, 0.42, 1.9, 0.02); for (let i = 0; i < 5; i++) b.box('metalD', 3.815, 0.90 + i * 0.075, 0, 0.02, 0.022, 1.8, 0.006); b.box('paintW', 3.80, 1.36, 0, 0.012, 0.13, 2.1, 0.003)
    b.box('chrome', 3.92, 0.42, 0, 0.26, 0.36, Wd + 0.02, 0.07); b.box('black', 4.03, 0.5, 0, 0.06, 0.16, 1.1, 0.02); for (const s of [-1, 1]) { b.box('black', 3.84, 0.86, s * 0.94, 0.05, 0.26, 0.42, 0.03); b.box('headl', 3.872, 0.92, s * 0.88, 0.012, 0.13, 0.2, 0.02); b.box('headl', 3.872, 0.92, s * 1.06, 0.012, 0.1, 0.1, 0.02); b.box('amberl', 4.045, 0.56, s * 0.98, 0.02, 0.08, 0.16, 0.01) }
    b.box('black', 2.95, 2.75, 0, 0.3, 0.05, 1.7, 0.02); for (const [z, m] of [[-0.66, 'strobeA'], [-0.33, 'strobeB'], [0.33, 'strobeA'], [0.66, 'strobeB']] as const) b.box(m, 2.95, 2.8, z, 0.28, 0.13, 0.32, 0.04); b.box('paintW', 2.95, 2.8, 0, 0.26, 0.12, 0.3, 0.03)
    yield
    const ax = kind === 'ladder' ? [2.72, -2.6, -4.0] : kind === 'rescue' ? [2.72, -2.0] : [2.72, -2.25]; if (kind === 'ladder') this.reachBody(b, Wd); else if (kind === 'rescue') this.rescueBody(b, Wd, up); else yield* this.pumpBody(b, Wd)
    yield
    if (still) for (const x of ax) for (const s of [-1, 1]) { b.push(x, 0.5, s * (x > 0 ? 1.02 : 1)); wheel(b, 0.5, 0.3, s); b.pop() }
    this.body.add(yield* b.fold(SAME).parts()); if (kind !== 'ladder') this.body.add(this.ladder); this.g.add(this.body)
    /* 同一軸的左右輪合成一件，少一半畫面呼叫 */ if (!still) for (const x of ax) { const w = new Builder(); for (const s of [-1, 1]) { w.push(0, 0, s * (x > 0 ? 1.02 : 1)); wheel(w, 0.5, 0.3, s); w.pop() } const o = w.fold(SAME).build(); o.position.set(x, 0.5, 0); this.wheels.push(o); this.g.add(o); yield }
  }
  private *pumpBody(b: Builder, Wd: number) { const red = 'paintR'
    // 器材艙：鋁捲門、水泵面板、輪拱
    b.geo(red, ex([[-3.86, 0.62], [-3.86, 2.6], [-3.8, 2.66], [0.38, 2.66], [0.44, 2.6], [0.44, 0.62]], Wd, 0.04, [[-2.25, 0.5, 0.64]])); b.box('metalD', -0.1, 0.42, 0, 7.4, 0.24, 1.0, 0.02)
    for (const s of [-1, 1]) { const z = s * (Wd / 2 + 0.012), sh = (x: number, w: number, y0: number, y1: number) => shutter(b, s, z, x, w, y0, y1)
      sh(-0.92, 1.02, 0.74, 2.34); sh(-2.25, 1.36, 1.3, 2.34); sh(-3.38, 0.68, 0.74, 2.34); b.box('paintW', -1.7, 2.42, z, 4.2, 0.12, 0.012, 0.003); b.box('reflect', -1.7, 0.66, z, 1.5, 0.05, 0.012, 0.003)
      b.geo('black', new THREE.TorusGeometry(0.67, 0.045, 8, 24, Math.PI), -2.25, 0.5, s * (Wd / 2 - 0.02)); b.geo('black', new THREE.TorusGeometry(0.65, 0.05, 8, 24, Math.PI), 2.72, 0.5, s * (Wd / 2 - 0.02))
      // 水泵面板
      b.box('metalD', 0.12, 0.72, z, 0.6, 1.62, 0.02, 0.01); for (const [x, y, r] of [[-0.02, 2.12, 0.09], [0.24, 2.12, 0.09], [-0.04, 1.9, 0.055], [0.12, 1.9, 0.055], [0.28, 1.9, 0.055]]) { b.cyl('chrome', x, y, z, r, r, s * 0.03, 20, 1.571); b.cyl('white', x, y, z + s * 0.022, r * 0.84, r * 0.84, s * 0.012, 20, 1.571); b.push(x, y, z + s * 0.037, 0, 0, 0.7).box('red', 0, 0, 0, 0.006, r * 0.7, 0.003, 0.001).pop() }
      for (const [x, y] of [[-0.02, 1.5], [0.26, 1.5], [0.12, 1.15]]) { b.cyl('brass', x, y, z, 0.055, 0.05, s * 0.09, 16, 1.571); b.cyl('chrome', x, y, z + s * 0.08, 0.062, 0.062, s * 0.02, 16, 1.571); b.push(x, y + 0.11, z + s * 0.03).box('red', 0, 0, 0, 0.02, 0.09, 0.02, 0.006).pop() } b.box('strobeA', -3.6, 2.46, z + s * 0.01, 0.3, 0.1, 0.05, 0.02) }
    yield
    // 車尾
    b.box('alu', -3.95, 0.44, 0, 0.34, 0.08, Wd, 0.01); for (let y = 0.8; y < 2.3; y += 0.062) b.box('alu', -3.875, y, 0, 0.022, 0.056, 1.3, 0.012); for (const s of [-1, 1]) { b.box('taill', -3.88, 0.86, s * 1.0, 0.02, 0.3, 0.12, 0.01); b.box('amberl', -3.88, 1.2, s * 1.0, 0.02, 0.12, 0.12, 0.01); b.box('strobeB', -3.86, 2.42, s * 1.0, 0.05, 0.14, 0.24, 0.02) }
    // 車頂：警示燈、水帶捲盤、鋁梯
    b.box('alu', -1.7, 2.66, 0, 4.2, 0.025, 2.2, 0.005); for (const s of [-1, 1]) { b.box('alu', -1.7, 2.68, s * 1.1, 4.2, 0.14, 0.03, 0.008) }
    b.lathe('red', [[0.34, 0], [0.34, 0.03], [0.1, 0.04], [0.1, 0.5], [0.34, 0.51], [0.34, 0.54]], -3.2, 3.05, -0.75, 22, Math.PI / 2); b.lathe('yellow', [[0.1, 0.06], [0.27, 0.07], [0.28, 0.27], [0.27, 0.47], [0.1, 0.49]], -3.2, 3.05, -0.75, 22, Math.PI / 2)
    const l = new Builder(); for (const [y, L, w] of [[0, 4.4, 0.5], [0.12, 4.0, 0.42]] as const) { for (const s of [-1, 1]) l.box('alu', 0, y, s * w / 2, L, 0.075, 0.035, 0.008); for (let x = -L / 2 + 0.15; x < L / 2; x += 0.3) l.cyl('alu', x, y + 0.038, -w / 2, 0.016, 0.016, w, 8, 1.571) } this.ladder.add(l.fold(SAME).build()); this.ladder.position.set(-1.4, 2.95, 0.5)
  }
  /** 雲梯車：低平台、支撐腳、轉台、三節桁架梯與前端的救援籃 */
  private reachBody(b: Builder, Wd: number) {
    const red = 'paintR', H = 1.46; b.geo(red, ex([[-5.9, 0.62], [-5.9, H - 0.06], [-5.84, H], [0.38, H], [0.44, H - 0.06], [0.44, 0.62]], Wd, 0.04, [[-2.6, 0.5, 0.64], [-4, 0.5, 0.64]])); b.box('metalD', -1.1, 0.42, 0, 9.4, 0.22, 1, 0.02); b.box('alu', -2.7, H, 0, 6.2, 0.025, Wd - 0.12, 0.006); b.box(red, 0.2, H, 0, 0.5, 0.75, 2.1, 0.05)
    for (const s of [-1, 1]) { const z = s * (Wd / 2 + 0.012); shutter(b, s, z, -0.62, 1.5, 0.74, 1.3); shutter(b, s, z, -5.26, 0.9, 0.74, 1.3); b.box('paintW', -2.7, H - 0.1, z, 6.1, 0.07, 0.012, 0.003); b.box('reflect', -3.3, 0.66, z, 1.2, 0.05, 0.012, 0.003)
      for (const x of [-2.6, -4]) b.geo('black', new THREE.TorusGeometry(0.67, 0.045, 8, 22, Math.PI), x, 0.5, s * (Wd / 2 - 0.02)); b.geo('black', new THREE.TorusGeometry(0.65, 0.05, 8, 24, Math.PI), 2.72, 0.5, s * (Wd / 2 - 0.02))
      /* 支撐腳 */ for (const x of [-1.62, -4.92]) { b.box('yellow', x, 0.5, z + s * 0.02, 0.2, 0.86, 0.09, 0.012); for (let k = 0; k < 3; k++) b.box('black', x, 0.58 + k * 0.28, z + s * 0.026, 0.204, 0.11, 0.09, 0.012); b.box('metal', x, 0.34, z + s * 0.03, 0.34, 0.06, 0.2, 0.01) }
      /* 平台欄杆 */ for (const x of [-0.4, -1.5, -2.6]) b.cyl('alu', x, H, s * 1.1, 0.018, 0.018, 0.5, 8); b.tube('alu', [[-0.3, H + 0.5, s * 1.1], [-1.5, H + 0.5, s * 1.1], [-2.7, H + 0.5, s * 1.1]], 0.02, 6, 6); b.box('strobeA', -5.5, H + 0.02, s * 1.05, 0.26, 0.12, 0.14, 0.03); b.box('taill', -5.93, 0.8, s * 1.02, 0.02, 0.26, 0.14, 0.01); b.box('amberl', -5.93, 1.1, s * 1.02, 0.02, 0.1, 0.14, 0.01); b.box('strobeB', -5.92, H - 0.02, s * 0.95, 0.06, 0.12, 0.24, 0.02) }
    chevron(b, -5.92, 0.7, 1.36, 1.8); b.box('alu', -6, 0.42, 0, 0.3, 0.07, Wd, 0.01)
    const T = this.turn, t = new Builder(); T.position.set(TX, H, 0); t.cyl('metalD', 0, 0, 0, 0.98, 0.94, 0.14, 28); t.cyl(red, 0, 0.14, 0, 0.84, 0.8, 0.12, 28); for (const s of [-1, 1]) { t.box(red, -0.12, 0.24, s * 0.6, 1.05, 0.62, 0.1, 0.03); t.cyl('chrome', 0.45, 0.3, s * 0.42, 0.06, 0.06, 0.55, 10, 0, -1.0); t.cyl('metalD', -0.38, TY - H, s * 0.52, 0.1, 0.1, s * 0.16, 14, 1.571) } t.box('black', -0.1, 0.26, 1.02, 0.46, 0.12, 0.42, 0.04); t.box('black', -0.32, 0.36, 1.02, 0.09, 0.5, 0.42, 0.04); t.box('metalD', 0.3, 0.2, 1.02, 0.14, 0.62, 0.36, 0.03); T.add(t.fold(SAME).build())
    const A = this.ladder; A.position.set(-0.38, TY - H, 0); T.add(A); this.body.add(T)
    SEC.forEach(([L, w, h], k) => { const l = new Builder(), y = k * 0.05; for (const s of [-1, 1]) { const z = (s * w) / 2; l.box('alu', L / 2, y, z, L, 0.08, 0.05, 0.008); l.box('alu', L / 2, y + h, z, L, 0.05, 0.045, 0.008); for (let x = 0.1, i = 0; x < L - 0.3; x += 0.62, i++) { l.box('alu', x, y + 0.06, z, 0.03, h - 0.04, 0.03, 0.004); l.push(x + 0.31, y + h / 2 + 0.03, z, 0, 0, (i % 2 ? -1 : 1) * Math.atan2(h, 0.62)).box('alu', 0, -0.012, 0, Math.hypot(h, 0.62) - 0.04, 0.024, 0.024, 0.003).pop() } }
      if (k !== 1) for (let x = 0.2; x < L; x += 0.32) l.cyl('alu', x, y + 0.045, -w / 2, 0.018, 0.018, w, 6, 1.571)
      if (k === 2) { /* 籃子 */ const X = L + 0.5; l.box('alu', X, -0.5, 0, 0.92, 0.05, 1.7, 0.01); for (const [x, z, dx, dz] of [[X + 0.45, 0, 0.03, 1.7], [X - 0.45, 0, 0.03, 1.7], [X, 0.85, 0.92, 0.03], [X, -0.85, 0.92, 0.03]]) { l.box('paintW', x, -0.45, z, dx, 0.42, dz, 0.006); l.box('red', x, -0.2, z, dx + 0.006, 0.1, dz + 0.006, 0.003); l.box('chrome', x, 0.42, z, dx + 0.02, 0.04, dz + 0.02, 0.01) } for (const sx of [-1, 1]) for (const sz of [-1, 1]) l.cyl('chrome', X + sx * 0.45, -0.45, sz * 0.85, 0.02, 0.02, 0.88, 8) }
      const o = l.fold(SAME).build({ shadow: k === 0 }); this.sec.push(o); A.add(o) }); this.fold() }
  /** 收梯：平放在駕駛艙上方 */
  fold() { this.turn.rotation.y = 0; this.ladder.rotation.z = 0.085; this.sec.forEach((o, k) => o.position.set(k * 0.05, 0, 0)) }
  /** 救助車：高廂、照明燈塔、車尾折疊吊臂 */
  private rescueBody(b: Builder, Wd: number, up: boolean) {
    const red = 'paintR', T = 2.86; b.geo(red, ex([[-3.5, 0.62], [-3.5, T - 0.08], [-3.42, T], [0.38, T], [0.44, T - 0.08], [0.44, 0.62]], Wd, 0.05, [[-2, 0.5, 0.64]])); b.box('metalD', -0.1, 0.42, 0, 7.4, 0.24, 1, 0.02)
    for (const s of [-1, 1]) { const z = s * (Wd / 2 + 0.012); shutter(b, s, z, -0.52, 1.6, 0.74, 2.36); shutter(b, s, z, -2, 1.24, 1.32, 2.36); shutter(b, s, z, -3.06, 0.72, 0.74, 2.36); b.box('paintY', -1.53, 2.46, z, 3.9, 0.17, 0.012, 0.003); b.box('reflect', -1.53, 2.66, z, 3.9, 0.04, 0.012, 0.003); for (const x of [2.72, -2]) b.geo('black', new THREE.TorusGeometry(0.66, 0.048, 8, 24, Math.PI), x, 0.5, s * (Wd / 2 - 0.02)); b.box('strobeA', -3.2, 2.72, z, 0.3, 0.1, 0.05, 0.02)
      b.box('taill', -3.52, 0.8, s * 1.04, 0.02, 0.28, 0.13, 0.01); b.box('amberl', -3.52, 1.14, s * 1.04, 0.02, 0.12, 0.13, 0.01); b.box('strobeB', -3.5, 2.6, s * 1, 0.05, 0.14, 0.24, 0.02); b.box('alu', -1.5, T, s * 1.1, 3.8, 0.12, 0.03, 0.008); b.cyl('orange', -3.72, 0.52, s * 0.86, 0.13, 0.03, 0.46, 14); b.box('orange', -3.72, 0.5, s * 0.86, 0.32, 0.03, 0.32, 0.006) }
    chevron(b, -3.51, 0.7, 1.3, 1.9); for (let y = 1.38; y < 2.5; y += 0.062) b.box('alu', -3.515, y, 0, 0.022, 0.056, 1.9, 0.012); b.box('alu', -3.75, 0.42, 0, 0.55, 0.08, Wd, 0.01); b.box('alu', -1.5, T, 0, 3.7, 0.02, 2.2, 0.004)
    /* 吊臂 */ b.cyl('metalD', -3.02, T, 0.42, 0.3, 0.28, 0.12, 20); b.cyl('yellow', -3.02, T + 0.12, 0.42, 0.16, 0.14, 0.42, 16); b.box('yellow', -1.95, T + 0.42, 0.42, 2.5, 0.24, 0.24, 0.03); b.box('yellow', -1.7, T + 0.2, 0.42, 2.0, 0.18, 0.18, 0.02); b.cyl('chrome', -2.9, T + 0.34, 0.42, 0.045, 0.045, 1.2, 10, 0, -1.571); b.box('black', -0.72, T + 0.2, 0.42, 0.16, 0.44, 0.2, 0.03); b.cyl('chrome', -0.62, T + 0.06, 0.42, 0.03, 0.03, 0.16, 8)
    /* 燈塔 */ const h = up ? 1.7 : 0.16; b.cyl('metalD', -0.1, T, -0.45, 0.12, 0.12, 0.14, 16); b.cyl('chrome', -0.1, T, -0.45, 0.06, 0.05, h, 12); for (const y of up ? [0, 0.34] : [0]) for (const z of [-0.36, 0.36]) { b.box('black', -0.1, T + h + y, -0.45 + z, 0.14, 0.28, 0.62, 0.03); b.box(up ? 'headl' : 'lampOff', -0.02, T + h + y + 0.03, -0.45 + z, 0.012, 0.22, 0.54, 0.01); if (up) b.box('headl', -0.18, T + h + y + 0.03, -0.45 + z, 0.012, 0.22, 0.54, 0.01) } }
  update(dt: number, v: number) { for (const w of this.wheels) w.rotation.z -= (v * dt) / 0.5; const a = (v - this.vx) / Math.max(dt, 0.001); this.vx = v; this.body.rotation.z += (Math.max(-0.03, Math.min(0.03, a * 0.006)) - this.body.rotation.z) * Math.min(1, dt * 4) }
}
/** 警示燈：燈罩本身會閃；照到牆面與地面的光用慢而柔的明暗（一秒不到一次），整片牆不會一直換色。回傳紅、藍強度 */
export function strobe(t: number, on: number) { const p = (t * 1.1) % 1, q = (p + 0.5) % 1, f = (u: number) => on * (u < 0.1 || (u > 0.17 && u < 0.27) ? 1 : 0.02), g = (u: number) => on * Math.max(0, Math.sin((u + 0.05) * 6.283)) ** 1.5; mat('strobeA').emissiveIntensity = 0.4 + f(p) * 16; mat('strobeB').emissiveIntensity = 0.3 + f(q) * 13; return [g(q), g(p)] }
export function car(paint: string, kind = 0) { const b = new Builder(); carIn(b, paint, kind); return b.build({ shadow: false }) }
/** 轎車／小貨車。off＝熄火停著（燈不亮）；glass＝玻璃材質（會燒黑的那台用 glassE） */
export function carIn(b: Builder, paint: string, kind = 0, off = false, glass = 'glassB') {
  for (const _ of carParts(b,paint,kind,off,glass));
}
export function* carParts(b: Builder, paint: string, kind = 0, off = false, glass = 'glassB') { /* 0 轎車 1 廂型車 2 電動車 */
  const van = kind === 1; if (!van) yield* bodyIn(b, paint, glass, kind === 2, off)
  else { b.geo(paint, ex([[0.55, 0.42], [0.55, 1.98], [0.7, 2.04], [1.75, 2.0], [2.2, 1.2], [2.26, 0.42]], 1.8, 0.06, [[1.5, 0.36, 0.4]])); b.push(2.02, 1.66, 0, 0, 0, 0.5).box(glass, 0, -0.36, 0, 0.04, 0.72, 1.6, 0.02).pop(); for (const s of [-1, 1]) b.box(glass, 1.32, 1.24, s * 0.905, 0.75, 0.56, 0.02, 0.01); b.box('paintW', -0.98, 0.72, 0, 2.95, 1.6, 1.9, 0.02); b.box('metalD', -0.6, 0.45, 0, 3.4, 0.22, 0.9, 0.02); for (let x = -2.2; x < 0.4; x += 0.5) for (const s of [-1, 1]) b.box('alu', x, 0.74, s * 0.955, 0.04, 1.54, 0.012, 0.004) }
  if (van) { for (const s of [-1, 1]) { b.box(off ? 'alu' : 'headl', 2.25, 0.68, s * 0.64, 0.05, 0.1, 0.3, 0.03); b.box(off ? 'red' : 'taill', -2.46, 0.7, s * 0.66, 0.04, 0.12, 0.3, 0.02) } b.box('black', 2.27, 0.4, 0, 0.05, 0.18, 1.1, 0.02); b.box('white', 2.3, 0.44, 0, 0.012, 0.12, 0.34, 0.004); b.box('white', -2.48, 0.6, 0, 0.012, 0.12, 0.34, 0.004) }
  yield
  for (const x of van ? [1.5, -1.5] : [1.36, -1.34]) {
    for (const s of [-1, 1]) { b.push(x, 0.32, s * 0.8); wheel(b, 0.32, 0.2, s); b.pop() }
    yield
  }
}
/** 油罐車：車頭朝 +x，中心在原點；burn＝罐身會被燒黑、泛紅 */
export function tankerIn(b: Builder) {
  const R = 1.06, y = 1.78; b.geo('paintE', new THREE.CapsuleGeometry(R, 4.5, 6, 22), -1.15, y, 0, 0, 0, Math.PI / 2, [1, 1, 1.12]); for (const x of [-3.3, -1.9, -0.4, 1.0]) b.geo('alu', new THREE.TorusGeometry(R * 1.02, 0.028, 6, 26), x, y, 0, Math.PI / 2, 0, 0, [1.12, 1, 1]); b.box('alu', -1.15, y + R - 0.02, 0, 4.2, 0.05, 0.5, 0.02); for (const x of [-2.7, -1.15, 0.4]) b.cyl('alu', x, y + R, 0, 0.24, 0.22, 0.14, 16); b.box('metalD', -0.9, 0.6, 0, 6.8, 0.22, 0.95, 0.03)
  for (const s of [-1, 1]) { b.box('metalD', -1.1, 0.42, s * 1.08, 3.0, 0.42, 0.14, 0.03); b.quad('sign3', s > 0 ? [-2.0, 1.55, 1.2] : [-0.3, 1.55, -1.2], [s * 1.7, 0, 0], [0, 0.42, 0], 1, [0.5, 0, 1, 0.25]); b.push(-3.92, 1.55, s * 0.72, -Math.PI / 2, 0, 0.785).box('orange', 0, 0, 0, 0.4, 0.4, 0.02, 0.01).pop() }
  b.box('paintW', 3.15, 0.55, 0, 1.75, 1.95, 2.3, 0.14); b.push(4.0, 1.5, 0, 0, 0, 0.16).box('glassB', 0, 0, 0, 0.05, 0.86, 2.02, 0.03).pop(); for (const s of [-1, 1]) { b.box('glassB', 3.35, 1.5, s * 1.155, 0.95, 0.72, 0.02, 0.02); b.box('black', 3.2, 1.12, s * 1.16, 0.18, 0.04, 0.03, 0.01); b.box('amberl', 4.04, 0.86, s * 0.9, 0.03, 0.14, 0.26, 0.02); b.box('taill', -4.14, 0.7, s * 0.95, 0.05, 0.14, 0.3, 0.02) } b.box('black', 4.05, 0.5, 0, 0.1, 0.3, 2.2, 0.03); b.box('metalD', -4.12, 0.5, 0, 0.12, 0.16, 2.3, 0.02)
  for (const x of [3.05, -2.1, -3.2]) for (const s of [-1, 1]) { b.push(x, 0.48, s * 1.02); wheel(b, 0.48, 0.3, s); b.pop() } }
