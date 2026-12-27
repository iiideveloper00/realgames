import { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture'
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { VertexBuffer } from '@babylonjs/core/Buffers/buffer'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import type { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Scene } from '@babylonjs/core/scene'
import { clamp } from '../core/math'
/** 座艙儀表：字和姿態球畫在一張不動的貼圖上，數值變了只搬幾百個頂點（約 6 KB），不必每次重傳整張 1.5 MB 的畫布 */
const AW = 1024, AH = 512, BALL = 0.64, SW = ['#020405', '#1c282c', '#5fd08a', '#ff6a3c', '#ffc83c', '#2b3a40'], NARC = 22, CH = '0123456789°'
export interface Flight { pitch: number; roll: number; speed: number; alt: number; power: number; fuel: number; heading: number }
export class Panel {
  private P: Float32Array; private U: Float32Array; private n = 0; private I: number[] = []; private mesh: Mesh; private live = 0; private last = ''
  constructor(scene: Scene, root: TransformNode) {
    const t = new DynamicTexture('panel', { width: AW, height: AH }, scene, true), x = t.getContext() as unknown as CanvasRenderingContext2D; x.clearRect(0, 0, AW, AH)
    // 左邊一塊是姿態球（天、地、刻度），右邊是字和色塊
    x.save(); x.beginPath(); x.rect(0, 0, 504, 512); x.clip(); x.translate(252, 256); x.scale(BALL, BALL); x.fillStyle = '#123a5c'; x.fillRect(-420, -420, 840, 420); x.fillStyle = '#4a2f16'; x.fillRect(-420, 0, 840, 420); x.strokeStyle = '#dfe8ea'; x.lineWidth = 3.4; x.beginPath(); x.moveTo(-420, 0); x.lineTo(420, 0); for (const p of [-20, -10, 10, 20]) { x.moveTo(-34, p * 5.76); x.lineTo(34, p * 5.76) } x.stroke(); x.restore()
    x.textAlign = 'center'; x.textBaseline = 'middle'; for (const [r, c] of [[0, '#dfe8ea'], [1, '#5fd08a']] as const) { x.fillStyle = c; x.font = '600 46px monospace'; [...CH].forEach((k, i) => x.fillText(k, 530 + i * 40, 36 + r * 72)) }
    x.fillStyle = '#dfe8ea'; x.font = '600 32px "Microsoft JhengHei",sans-serif'; x.fillText('扭力', 570, 180); x.fillText('油量', 690, 180); SW.forEach((c, i) => { x.fillStyle = c; x.fillRect(520 + i * 48, 230, 40, 40) }); t.update(); t.anisotropicFilteringLevel = 4
    const N = 340 /* 不動的 144 個＋會動的 180 個 */; this.P = new Float32Array(N * 3); this.U = new Float32Array(N * 2)
    // 不動的部分
    this.box(0, 0, 1024, 384, 0); this.ball(0, 0, 0); this.ball(700, 0, 0); for (const s of [165, 865]) { this.box(s - 70, 177, 45, 6, 4); this.box(s + 25, 177, 45, 6, 4) } for (const [a, b, w, h] of [[332, 30, 350, 3], [332, 347, 350, 3], [332, 30, 3, 320], [679, 30, 3, 320]]) this.box(a, b, w, h, 5); this.arc(425, 1, 1); this.arc(590, 1, 1); this.quad([397, 194, 453, 226], [532, 158, 608, 202]); this.quad([562, 194, 618, 226], [652, 158, 728, 202])
    this.live = this.n; this.draw({ pitch: 0, roll: 0, speed: 0, alt: 0, power: 0, fuel: 1, heading: 0 })
    const v = new VertexData(); v.positions = this.P; v.uvs = this.U; v.indices = this.I; v.normals = Float32Array.from({ length: N * 3 }, (_, i) => (i % 3 === 2 ? -1 : 0)); this.mesh = new Mesh('hp', scene); v.applyToMesh(this.mesh, true); this.mesh.parent = root; this.mesh.position.set(0, -0.24, 4.62); this.mesh.rotation.x = -18 * Math.PI / 180; this.mesh.alphaIndex = 1; this.mesh.isPickable = false
    const m = new StandardMaterial('panel', scene); m.disableLighting = true; m.emissiveTexture = t; m.opacityTexture = t; m.diffuseColor = Color3.Black(); m.specularColor = Color3.Black(); m.backFaceCulling = false; this.mesh.material = m
  }
  /** 1024×384 的面板座標 → 模型座標與貼圖座標 */
  private v(x: number, y: number, u: number, w: number) { const i = this.n++; this.P[i * 3] = -0.82 + x / 1024 * 1.64; this.P[i * 3 + 1] = 0.29 - y / 384 * 0.57; this.P[i * 3 + 2] = -0.176; this.U[i * 2] = u / AW; this.U[i * 2 + 1] = 1 - w / AH; return i }
  private face(a: number, b: number, c: number, d: number) { if (!this.mesh) this.I.push(a, b, c, a, c, d) }
  private quad([x0, y0, x1, y1]: number[], [u0, w0, u1, w1]: number[]) { this.face(this.v(x0, y0, u0, w0), this.v(x1, y0, u1, w0), this.v(x1, y1, u1, w1), this.v(x0, y1, u0, w1)) }
  private sw(c: number) { return [540 + c * 48, 250] }
  private box(x: number, y: number, w: number, h: number, c: number) { const [u, k] = this.sw(c); this.quad([x, y, x + w, y + h], [u, k, u, k]) }
  private ball(s: number, pitch: number, roll: number) { const c = Math.cos(roll), n = Math.sin(roll), q = (x: number, y: number) => { const a = x - 165, b = y - 180; return this.v(x + s, y, 252 + (a * c + b * n) * BALL, 256 + (b * c - a * n - pitch * 330) * BALL) }; this.face(q(20, 30), q(310, 30), q(310, 350), q(20, 350)) }
  /** 圓弧：填到 k（0–1），剩下的頂點疊在終點 */
  private arc(cx: number, k: number, c: number) { const [u, w] = this.sw(c); let a = -1, b = -1; for (let i = 0; i <= NARC; i++) { const t = 2.4 + 4.6 * Math.min(k, i / NARC), x = Math.cos(t), y = Math.sin(t), p = this.v(cx + x * 49, 130 + y * 49, u, w), q = this.v(cx + x * 63, 130 + y * 63, u, w); if (i) this.face(a, b, q, p); a = p; b = q } }
  /** 固定 n 個字，高 h；at 是整串的中心 */
  private text(s: string, n: number, at: number, y: number, h: number, row: number) { const g = h * 0.62, k = h / 46; for (let i = 0; i < n; i++) { const c = CH.indexOf(s[i] ?? ' '), x = at + (i - (s.length - 1) / 2) * g; if (c < 0) this.quad([x, y, x, y], [0, 0, 0, 0]); else { const u = 530 + c * 40, w = 36 + row * 72; this.quad([x - 18 * k, y - 28 * k, x + 18 * k, y + 28 * k], [u - 18, w - 28, u + 18, w + 28]) } } }
  private draw(f: Flight) {
    this.n = this.live; const z3 = (v: number) => String(Math.max(0, Math.round(v))).padStart(3, '0').slice(-3), p = clamp(f.pitch, -0.42, 0.42)
    // 姿態球是最前面先畫的兩塊：直接改寫那八個頂點
    { const n = this.n; this.n = 4; this.ball(0, p, f.roll); this.ball(700, p, f.roll); this.n = n }
    for (const s of [0, 700]) { this.text(z3(f.speed), 3, 56 + s, 56, 30, 0); this.text(z3(f.alt), 3, 274 + s, 56, 30, 0) }
    this.arc(425, clamp(f.power), f.power > 0.9 ? 3 : 2); this.arc(590, clamp(f.fuel), f.fuel < 0.2 ? 3 : 2); this.text(String(Math.round(f.power * 100)), 3, 425, 132, 28, 0); this.text(String(Math.round(f.fuel * 100)), 3, 590, 132, 28, 0); this.text(z3(((f.heading * 57.29578) % 360 + 360) % 360) + '°', 4, 507, 286, 46, 1)
  }
  set on(v: boolean) { this.mesh.setEnabled(v) }
  show(f: Flight) { const k = `${(f.pitch * 200) | 0},${(f.roll * 200) | 0},${f.speed | 0},${f.alt | 0},${(f.power * 100) | 0},${(f.fuel * 100) | 0},${(f.heading * 57.3) | 0}`; if (k === this.last) return; this.last = k; this.draw(f); this.mesh.updateVerticesData(VertexBuffer.PositionKind, this.P); this.mesh.updateVerticesData(VertexBuffer.UVKind, this.U) }
}
