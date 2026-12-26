// 路樹：樹幹加一圈圈帶葉片鏤空的葉叢，每叢朝外，路燈照得出樹冠的體積。
import * as THREE from 'three'
import type { Builder } from './geo.ts'
let T: THREE.CanvasTexture | null = null
/** 一叢葉子：啟動時畫一次，256×256 帶透明 */
export function leafTex() {
  if (T) return T; const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d')!; let s = 7; const R = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  x.strokeStyle = '#3a3420'; x.lineWidth = 3; for (let i = 0; i < 7; i++) { const a = i * 0.9 + R(); x.beginPath(); x.moveTo(S / 2, S / 2); x.quadraticCurveTo(S / 2 + Math.cos(a) * 50, S / 2 + Math.sin(a) * 50, S / 2 + Math.cos(a + 0.4) * 100, S / 2 + Math.sin(a + 0.4) * 100); x.stroke() }
  for (let i = 0; i < 150; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * 108, l = 15 + R() * 10, w = l * (0.36 + R() * 0.12), v = 0.55 + (i / 150) * 0.5 + R() * 0.15; x.save(); x.translate(S / 2 + Math.cos(a) * r, S / 2 + Math.sin(a) * r); x.rotate(a + (R() - 0.5) * 2.2); const g = x.createLinearGradient(0, -w, 0, w), q = (m: number) => `rgb(${(98 * v * m) | 0},${(132 * v * m) | 0},${(58 * v * m) | 0})`; g.addColorStop(0, q(1.12)); g.addColorStop(0.5, q(0.92)); g.addColorStop(1, q(0.7)); x.fillStyle = g; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(-l * 0.1, -w * 1.5, l, 0); x.quadraticCurveTo(-l * 0.1, w * 1.5, -l, 0); x.fill(); x.strokeStyle = q(0.6); x.lineWidth = 1; x.beginPath(); x.moveTo(-l, 0); x.lineTo(l * 0.8, 0); x.stroke(); x.restore() }
  T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 4; return T
}
const P = new THREE.PlaneGeometry(1, 1)
/** h＝樹冠中心高度，r＝樹冠半徑，n＝幾叢 */
export function tree(b: Builder, x: number, z: number, h: number, r: number, n: number) {
  const k = x * 1.7 + z * 0.9, top = h + 0.1; b.tube('bark', [[x, 0, z], [x + 0.06, h * 0.33, z], [x - 0.05, h * 0.66, z + 0.05], [x + 0.08, top, z]], 0.12, 8, 7)
  for (let i = 0; i < 4; i++) { const a = k + i * 1.6; b.tube('bark', [[x, h * 0.6, z], [x + Math.cos(a) * r * 0.35, h * 0.85, z + Math.sin(a) * r * 0.35], [x + Math.cos(a) * r * 0.7, h + 0.25, z + Math.sin(a) * r * 0.7]], 0.045, 4, 5) }
  for (let i = 0; i < n; i++) { const y = 1 - ((i + 0.5) / n) * 1.72, a = k + i * 2.399, q = Math.sqrt(Math.max(0, 1 - y * y)), dx = Math.cos(a) * q, dz = Math.sin(a) * q, j = 0.72 + ((i * 7) % 10) * 0.032, s = r * (0.78 + ((i * 3) % 7) * 0.05); b.geo('leafc', P, x + dx * r * j, h + y * r * 0.72 * j, z + dz * r * j, Math.atan2(dx, dz) + Math.sin(i * 5.1) * 0.5, -Math.asin(Math.max(-1, Math.min(1, y * 0.8))) + Math.cos(i * 3.3) * 0.35, i * 1.9, s, true) }
}
