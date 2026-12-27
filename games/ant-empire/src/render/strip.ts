// 合併過的分塊：每一種材質只算一次繪製，一次送出看得到的那幾段（遠近分級、照近到遠排，擋住的先不畫）
import * as THREE from 'three'

/** 只給載入預繪的圖層。 */
export const EYE = 31
const F = new THREE.Frustum(), PM = new THREE.Matrix4(); let seenCam: THREE.Camera | null = null, stamp = 0, seenAt = -1
/** 每畫一格之前叫一次：鏡頭動過了，視野要重算 */
export const newView = () => { stamp++ }
function view(cam: THREE.Camera) { if (cam === seenCam && stamp === seenAt) return; seenCam = cam; seenAt = stamp; F.setFromProjectionMatrix(PM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse), cam.coordinateSystem) }
type Multi = { multiDrawElementsWEBGL(mode: number, c: Int32Array, co: number, type: number, o: Int32Array, oo: number, n: number): void }
export class StripMesh {
  mesh: THREE.Mesh; private w: number; private n: number; /** 每一段現在用哪一級 */ private pick: Uint8Array; private cnt: Int32Array; private off: Int32Array; private key: Float32Array; private k = 0
  constructor(name: string, geo: THREE.BufferGeometry, mat: THREE.Material, private seg: Float32Array, private lv: number, cast: boolean, depth?: THREE.Material) {
    this.w = 4 + lv * 2; this.n = seg.length / this.w; this.pick = new Uint8Array(this.n).fill(lv - 1); this.cnt = new Int32Array(this.n); this.off = new Int32Array(this.n); this.key = new Float32Array(this.n)
    const m = (this.mesh = new THREE.Mesh(geo, mat)); m.name = name; m.frustumCulled = false; m.matrixAutoUpdate = false; m.castShadow = cast; m.receiveShadow = true; if (depth) m.customDepthMaterial = depth as THREE.MeshDepthMaterial
    m.onBeforeRender = (_r, _s, cam) => this.gather(cam, true); m.onAfterRender = (r) => this.rest(r)
    if (cast) { m.onBeforeShadow = (_r, _o, _c, sc) => this.gather(sc, false); m.onAfterShadow = (r) => this.rest(r as unknown as THREE.WebGLRenderer) }
  }
  /** 依離主角多遠決定每一段用細的還是粗的 */
  lod(f: (x: number, z: number, r: number) => number) { const s = this.seg, w = this.w; for (let i = 0; i < this.n; i++) this.pick[i] = Math.min(this.lv - 1, f(s[i * w], s[i * w + 2], s[i * w + 3])) }
  /** 挑出看得到的段；第一段交給 three.js 自己畫（順便把狀態設好） */
  private gather(cam: THREE.Camera, sort: boolean) {
    // 即使預繪鏡頭看不到這一種地形，也要實際送出三角形（含陰影）。
    if (this.mesh.layers.isEnabled(EYE)) {
      this.k = 0
      this.mesh.geometry.setDrawRange(0, 3)
      return
    }
    view(cam); const s = this.seg, w = this.w, P = F.planes, e = cam.matrixWorld.elements, K = this.key; let n = 0
    for (let i = 0; i < this.n; i++) {
      const o = i * w, x = s[o], y = s[o + 1], z = s[o + 2], r = s[o + 3]; let on = true; for (let p = 0; p < 6; p++) { const q = P[p], a = q.normal; if (a.x * x + a.y * y + a.z * z + q.constant < -r) { on = false; break } } if (!on) continue
      const l = o + 4 + this.pick[i] * 2, c = s[l + 1], b = s[l] * 4; if (!c) continue; if (!sort) { this.cnt[n] = c; this.off[n++] = b; continue }
      const dx = x - e[12], dy = y - e[13], dz = z - e[14], d = Math.max(0, Math.sqrt(dx * dx + dy * dy + dz * dz) - r); let j = n++; while (j > 0 && K[j - 1] > d) { K[j] = K[j - 1]; this.cnt[j] = this.cnt[j - 1]; this.off[j] = this.off[j - 1]; j-- } K[j] = d; this.cnt[j] = c; this.off[j] = b
    }
    this.k = n; if (n) this.mesh.geometry.setDrawRange(this.off[0] / 4, this.cnt[0]); else this.mesh.geometry.setDrawRange(0, 0)
  }
  /** 其餘的段：頂點、材質、位置都已經設好，直接接著送 */
  private rest(r: THREE.WebGLRenderer) {
    const n = this.k - 1; if (n < 1) return; const gl = r.getContext() as WebGL2RenderingContext, x = r.extensions.has('WEBGL_multi_draw') ? (r.extensions.get('WEBGL_multi_draw') as unknown as Multi) : null, R = r.info.render
    if (x) { x.multiDrawElementsWEBGL(gl.TRIANGLES, this.cnt, 1, gl.UNSIGNED_INT, this.off, 1, n); R.calls++ } else { for (let i = 1; i <= n; i++) gl.drawElements(gl.TRIANGLES, this.cnt[i], gl.UNSIGNED_INT, this.off[i]); R.calls += n } for (let i = 1; i <= n; i++) R.triangles += this.cnt[i] / 3
  }
}
