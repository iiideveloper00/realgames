import * as THREE from 'three'
import { fx } from '../core/g'
/** 蜻蜓：閒著沒事時會飛來嘴邊，讓亂咬也有東西可以咬到。一個網格、一次繪製，翅膀在頂點著色器裡拍 */
export class Bug {
  mesh: THREE.Mesh; on = false; private t = 0; private life = 0; private v = new THREE.Vector3(); private a = new THREE.Vector3(); private seed = 0
  constructor() {
    const P: number[] = [], C: number[] = [], W: number[] = [], I: number[] = [], v = (x: number, y: number, z: number, c: number[], al = 1, w = 0) => { P.push(x, y, z); C.push(c[0], c[1], c[2], al); W.push(w); return P.length / 3 - 1 }
    const N = 8, ab = [0.03, 0.16, 0.20], bd = [0.015, 0.02, 0.02], th = [0.10, 0.13, 0.05], hd = [0.12, 0.05, 0.03], ey = [0.16, 0.035, 0.02]
    const R: [number, number, number[]][] = [[-0.66, 0.004, bd], [-0.62, 0.020, bd], [-0.55, 0.017, ab], [-0.46, 0.019, bd], [-0.44, 0.019, ab], [-0.34, 0.020, bd], [-0.32, 0.020, ab], [-0.22, 0.021, bd], [-0.20, 0.022, ab], [-0.10, 0.023, bd], [-0.08, 0.024, ab], [0.0, 0.034, bd], [0.05, 0.062, th], [0.13, 0.078, th], [0.22, 0.066, th], [0.28, 0.032, bd], [0.30, 0.036, hd], [0.34, 0.058, hd], [0.39, 0.050, hd], [0.42, 0.012, bd]]
    const rg = R.map(([z, r, c]) => Array.from({ length: N }, (_, i) => { const q = (i / N) * Math.PI * 2; return v(Math.cos(q) * r, Math.sin(q) * r * 1.08 + (z < 0 ? z * z * -0.09 : 0), z, c) })); for (let k = 1; k < rg.length; k++) for (let i = 0; i < N; i++) { const j = (i + 1) % N, a = rg[k - 1], b = rg[k]; I.push(a[i], b[i], b[j], a[i], b[j], a[j]) }
    for (const s of [1, -1]) { const e = new THREE.IcosahedronGeometry(0.043, 2), p = e.attributes.position, b = P.length / 3; for (let i = 0; i < p.count; i++) { v(p.getX(i) + s * 0.036, p.getY(i) + 0.022, p.getZ(i) + 0.355, ey); I.push(b + i) } }
    // 前翅、後翅：前緣深、膜半透明，末端有一塊翅痣
    for (const s of [1, -1]) for (const [z0, L, ch, sw, ph] of [[0.19, 0.66, 0.115, 0.10, 1], [0.08, 0.62, 0.155, -0.02, -1]] as const) { const K = 9, vein = [0.07, 0.055, 0.03], mem = [0.55, 0.50, 0.36]; let q: number[] | null = null; for (let i = 0; i <= K; i++) { const u = i / K, x = s * (0.03 + u * L), w = ch * Math.sqrt(Math.max(0.02, Math.sin(Math.PI * Math.min(1, 0.10 + u * 0.88)))) * (1 - u * 0.25), z = z0 + sw * u, st = u > 0.80 && u < 0.92; const f = ph * (0.05 + u), y = 0.07 + (ph > 0 ? 0.012 : 0), n = [v(x, y, z + w * 0.34, vein, 0.95, f), v(x, y, z + w * 0.26, st ? vein : mem, st ? 0.95 : 0.34, f), v(x, y - 0.004, z - w * 0.16, mem, 0.20, f), v(x, y, z - w * 0.62, vein, 0.42, f)]; if (q) for (let k = 0; k < 3; k++) I.push(q[k], n[k], n[k + 1], q[k], n[k + 1], q[k + 1]); q = n } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); g.setAttribute('fw', new THREE.Float32BufferAttribute(W, 1)); g.setIndex(I); g.computeVertexNormals()
    this.mesh = new THREE.Mesh(g, fx(new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, roughness: 0.28, metalness: 0.35 }), { key: 'bug', ibl: 1, vertPars: 'attribute float fw;', vert: 'transformed.y += abs(fw) * (0.10 + 0.34 * sin(uTime * 74.0 + step(0.0, fw) * 2.4));' })); this.mesh.visible = false; this.mesh.frustumCulled = false; this.mesh.castShadow = true
  }
  /** 從 from 的方向飛過來，停在嘴邊 life 秒 */
  come(from: THREE.Vector3, size: number, life = 7) { if (this.on) return; this.on = true; this.t = 0; this.life = life; this.seed = Math.random() * 9; this.mesh.position.copy(from); this.v.set(0, 0, 0); this.mesh.scale.setScalar(size); this.mesh.visible = true }
  off() { this.on = false; this.mesh.visible = false }
  /** at：嘴前方要停的點；回傳是否已經停在旁邊 */
  update(dt: number, at: THREE.Vector3, size: number) {
    if (!this.on) return; this.t += dt; const m = this.mesh.position, s = this.seed, t = this.t, gone = t > this.life, a = this.a.copy(at); a.x += Math.sin(t * 2.3 + s) * size * 0.9; a.z += Math.cos(t * 1.9 + s) * size * 0.9; a.y += Math.sin(t * 3.1 + s) * size * 0.35; if (gone) { a.y += (t - this.life) * 3 + 1; a.x += Math.sin(s) * 20; a.z += Math.cos(s) * 20 }
    a.sub(m); const L = a.length(); a.multiplyScalar(Math.min(9, L * 5) / Math.max(L, 1e-3)); this.v.lerp(a, Math.min(1, dt * 5)); m.addScaledVector(this.v, dt); const sp = Math.hypot(this.v.x, this.v.z); if (sp > 0.25) { const w = Math.atan2(this.v.x, this.v.z), d = Math.atan2(Math.sin(w - this.mesh.rotation.y), Math.cos(w - this.mesh.rotation.y)); this.mesh.rotation.y += d * Math.min(1, dt * 7) } this.mesh.rotation.x = Math.min(0.5, sp * 0.06); if (t > this.life + 3) this.off()
  }
}
