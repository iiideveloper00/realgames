import * as THREE from 'three'
import { G, fx } from '../core/g'
/** 遠空盤旋的神龍翼龍類：低面數、頂點著色器拍翼 */
export class Flock {
  mesh: THREE.InstancedMesh; private n = 7
  constructor() {
    const P: number[] = [], C: number[] = [], W: number[] = [], I: number[] = [], v = (x: number, y: number, z: number, c: number[], w: number) => { P.push(x, y, z); C.push(...c); W.push(w); return P.length / 3 - 1 }, body = [0.20, 0.17, 0.145], mem = [0.34, 0.255, 0.18], bk = [0.42, 0.34, 0.22]
    const ring = (z: number, y: number, r: number, c: number[]) => [v(0, y + r, z, c, 0), v(r, y, z, c, 0), v(0, y - r, z, c, 0), v(-r, y, z, c, 0)]; const R = [ring(-0.75, 0, 0.02, body), ring(-0.35, 0, 0.17, body), ring(0.25, 0.02, 0.22, body), ring(0.6, 0.06, 0.12, body), ring(1.6, 0.18, 0.08, body), ring(2.0, 0.25, 0.13, body), ring(2.25, 0.22, 0.10, bk), ring(3.3, 0.08, 0.01, bk)]; for (let k = 1; k < R.length; k++) for (let i = 0; i < 4; i++) { const a = R[k - 1], b = R[k], j = (i + 1) % 4; I.push(a[i], b[i], b[j], a[i], b[j], a[j]) }
    v(0, 0.3, 1.9, bk, 0); const cr = v(0, 0.62, 1.55, [0.45, 0.13, 0.06], 0), c0 = v(0, 0.32, 2.3, bk, 0), c1 = v(0, 0.3, 1.8, body, 0); I.push(cr, c0, c1)
    for (const s of [1, -1]) { const L = [[0.15, 0.05, 0.42, 0], [1.1, 0.10, 0.62, 0.25], [2.1, 0.12, 0.50, 0.55], [3.6, 0.10, 0.05, 1.0], [5.0, 0.04, -0.75, 1.5]].map((q) => v(q[0] * s, q[1], q[2], q[0] > 2 ? mem : body, q[3])), T = [[0.12, 0, -0.55, 0], [1.0, 0.03, -0.62, 0.25], [2.0, 0.05, -0.55, 0.55], [3.5, 0.05, -0.50, 1.0], [5.0, 0.04, -0.80, 1.5]].map((q) => v(q[0] * s, q[1], q[2], mem, q[3])); for (let i = 0; i < 4; i++) I.push(L[i], T[i], T[i + 1], L[i], T[i + 1], L[i + 1]) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('fw', new THREE.Float32BufferAttribute(W, 1)); g.setIndex(I); g.computeVertexNormals()
    this.mesh = new THREE.InstancedMesh(g, fx(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }), { key: 'flock', vertPars: 'attribute float fw;', vert: 'float pp = instanceMatrix[3].x * 0.02 + float(gl_InstanceID) * 1.7; float fl = sin(uTime * 2.1 + pp - fw * 0.9) * smoothstep(-0.2, 0.7, sin(uTime * 0.27 + pp * 3.0)); transformed.y += fw * fl * 0.85 + fw * 0.12;' }), this.n); this.mesh.frustumCulled = false
  }
  private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(); private V = new THREE.Vector3(); private O = new THREE.Vector3(0.95, 0.95, 0.95)
  update(_dt: number, c: THREE.Vector3) { const t = G.uTime.value, m = this.M, q = this.Q, e = this.E; for (let i = 0; i < this.n; i++) { const R = 46 + i * 13, w = (4.6 + i * 0.3) / R, a = t * w + i * 2.1, cx = c.x * 0.25 + (i < 3 ? -20 : 70), cz = c.z * 0.25 + (i < 3 ? 50 : -40); e.set(0, a + (Math.PI / 2) * 1, -0.28, 'YXZ'); q.setFromEuler(e); m.compose(this.V.set(cx + Math.sin(a) * R, 44 + i * 5 + Math.sin(t * 0.13 + i) * 4, cz + Math.cos(a) * R), q, this.O); this.mesh.setMatrixAt(i, m) } this.mesh.instanceMatrix.needsUpdate = true }
}
