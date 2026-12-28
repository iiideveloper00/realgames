import * as THREE from 'three'
import { U, patch, send } from './shared'
import { height, riverW, riverX } from './field'
import { Critters, FloeMesh, Meadow } from './springfx'
import type { Puffs } from './particles'

const dyn = (n: number, k: number) => { const b = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); b.setUsage(THREE.DynamicDrawUsage); return b }
/** 金鵰：翼展兩公尺多，翼尖張開像手指。收翅、拍動都在頂點著色器裡算 */
export class EagleMesh {
  mesh: THREE.InstancedMesh; private st: THREE.InstancedBufferAttribute; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(0, 0, 0, 'YXZ'); private S = new THREE.Vector3()
  constructor(scene: THREE.Scene, max = 1) {
    const P: number[] = [], W: number[] = [], C: number[] = [], I: number[] = [], N = 8, dark = [.085, .050, .026], gold = [.40, .235, .085], RING: [number, number, number, number, number[]][] = [[.47, .006, .010, -.015, [.09, .08, .07]], [.43, .024, .030, .012, [.55, .40, .10]], [.37, .048, .052, .030, gold], [.27, .058, .062, .022, gold], [.12, .105, .105, 0, dark], [-.05, .110, .100, -.008, dark], [-.22, .060, .055, 0, dark], [-.33, .058, .022, .004, [.42, .37, .30]], [-.46, .130, .008, .004, [.40, .36, .30]], [-.52, .150, .005, .002, [.05, .035, .022]]]
    for (const [z, rx, ry, y, c] of RING) for (let i = 0; i < N; i++) { const a = i / N * 6.2832; P.push(Math.cos(a) * rx, y + Math.sin(a) * ry, z); W.push(0); C.push(...c) } for (let r = 0; r < RING.length - 1; r++) for (let i = 0; i < N; i++) { const a = r * N + i, b = r * N + (i + 1) % N; I.push(a, b, a + N, b, b + N, a + N) }
    for (const d of [-1, 1]) {
      const o = P.length / 3, S = 7; for (let i = 0; i <= S; i++) { const s = i / S * .80, lead = .15 + .06 * Math.sin(s * 3.4), back = lead - .43 + s * s * .10 + (i % 2 ? .012 : 0); for (const [z, c] of [[lead, [.13, .078, .038]], [lead - .16, [.105, .062, .032]], [back, [.045, .030, .020]]] as [number, number[]][]) { P.push(0, .045, z); W.push(d * Math.max(s, .001)); C.push(...c) } }
      for (let i = 0; i < S; i++) for (let j = 0; j < 2; j++) { const a = o + i * 3 + j; I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3) }
      for (let f = 0; f < 6; f++) { const q = P.length / 3, z = .19 - f * .066, len = .24 - Math.abs(f - 1.6) * .030, a = .16 - f * .15; for (const [u, v] of [[0, .036], [0, -.036], [.62, .022], [.62, -.026], [1, 0]]) { P.push(0, .045 + u * .035, z + v + Math.sin(a) * u * len); W.push(d * (.795 + Math.cos(a) * u * len)); C.push(.040, .028, .020) } I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2, q + 2, q + 3, q + 4) }   // 翼尖一根一根的長羽
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setAttribute('w', new THREE.Float32BufferAttribute(W, 1)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); this.st = dyn(max, 3); g.setAttribute('st', this.st)
    const m = patch(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, vertexColors: true }), { key: 'eagle', vertHead: 'attribute float w; attribute vec3 st;', vert: { begin_vertex: `vec3 transformed = position; { float s = abs(w), d = sign(w), op = st.x; if (s > 0.) { float f = sin(st.y) * st.z + .10, f2 = sin(st.y - .8) * st.z * 1.2 + .06, u = min(s, .42), v = max(s - .42, 0.), sweep = (1. - op); transformed.x = d * (.07 + u * cos(f) * (.45 + .55 * op) + v * cos(f2) * (.25 + .75 * op)); transformed.y += u * sin(f) + v * sin(f2) - v * sweep * .1; transformed.z += u * sweep * .25 - v * (.10 + sweep * .85); } }` },
      frag: { normal_fragment_begin: 'vec3 normal = normalize(cross(dFdx(vWP), dFdy(vWP))); normal *= sign(dot(normal, cameraPosition - vWP) + 1e-5); normal = normalize((viewMatrix * vec4(normal, 0.)).xyz);' } })
    this.mesh = new THREE.InstancedMesh(g, m, max); this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.visible = false; this.mesh.count = 0; scene.add(this.mesh)
  }
  put(i: number, p: THREE.Vector3, yaw: number, pitch: number, bank: number, s: number, open: number, ph: number, flap: number) { this.E.set(pitch, yaw, bank); this.Q.setFromEuler(this.E); this.mesh.setMatrixAt(i, this.M.compose(p, this.Q, this.S.setScalar(s))); this.st.setXYZ(i, open, ph, flap) }
  flush(n: number) { const m = this.mesh; m.count = n; m.visible = n > 0; if (n) { send(m.instanceMatrix, n * 16); send(this.st, n * 3) } }
}

/** 倒木：小狼要學著跳過去的那幾根。上面長了苔 */
export class Logs {
  mesh: THREE.InstancedMesh; list: { x: number; z: number; yaw: number }[] = []
  constructor(scene: THREE.Object3D, bark: THREE.Texture, private max = 8, fallen = false) {
    const P: number[] = [], T: number[] = [], K: number[] = [], I: number[] = [], N = fallen ? 16 : 10, L = fallen ? 24 : 8; let s = 9; const r = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296)
    for (let j = 0; j <= L; j++) for (let i = 0; i <= N; i++) { const u = j / L, a = i / N * 6.2832, R = (.31 - u * .07) * (1 + Math.sin(a * 3 + u * 5) * .05), e = j === 0 || j === L ? (Math.sin(a * 5) * .5 + Math.sin(a * 3 + 1)) * .07 : 0; P.push((u - .5) * 5.4 + e, Math.sin(a) * R + Math.sin(u * 3.1) * .04, Math.cos(a) * R); T.push(i / N * 1, u * 2.6); K.push(0) }
    for (let j = 0; j < L; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; I.push(a, c, b, b, c, d) }
    for (const [j, w] of [[0, -1], [L, 1]]) { const o = P.length / 3; P.push((j / L - .5) * 5.4 - w * .02, Math.sin(j / L * 3.1) * .04, 0); T.push(.5, .5); K.push(1); for (let i = 0; i <= N; i++) { const q = j * (N + 1) + i; P.push(P[q * 3], P[q * 3 + 1], P[q * 3 + 2]); T.push(0, 0); K.push(1.01) } for (let i = 0; i < N; i++) if (w < 0) I.push(o, o + 1 + i, o + 2 + i); else I.push(o, o + 2 + i, o + 1 + i) }   // 斷面
    for (let k = 0; k < 4; k++) {
      const x = fallen ? [-2.16,-.87,.03,1.91][k] : -1.7 + k * 1.1 + r() * .4
      const a = fallen ? [.37,2.94,.65,.12][k] : .5 + r() * 2.1 + (k % 2 ? 2.6 : 0)
      const l = fallen ? [.52,.34,.41,.27][k] : .22 + r() * .30
      const R = fallen ? [.057,.039,.048,.03][k] : .055
      const rings = fallen ? 2 : 1
      for (let j = 0; j <= rings; j++) {
        const q = j/rings, o = P.length/3, radius = j === 0 ? R : !fallen ? .028 : R*(1-.66*q)
        const reach = (fallen ? .18 : .26) + q*l
        for (let i = 0; i < 5; i++) {
          const b = i/5*6.2832, side = Math.sin(b)*radius
          P.push(x + Math.cos(b)*radius + q*l*(fallen && k%2 ? -.53 : .35),
            Math.sin(a)*reach + side*Math.cos(a) - (fallen ? l*q*q*.86 : 0),
            Math.cos(a)*reach - side*Math.sin(a))
          T.push(i/5*.3,q*.4); K.push(0)
          const next = (i+1)%5
          if (j < rings) I.push(o+i,o+next,o+5+i,o+next,o+5+next,o+5+i)
        }
        if (fallen && j === rings) I.push(o,o+1,o+2,o,o+2,o+3,o,o+3,o+4)
      }
    }
    if (fallen) {
      const trunk = (L + 1) * (N + 1)
      // 保留原木每公尺的紋理密度，斷面的邊緣與積雪一起抬高。
      for (let i = 0; i < K.length; i++) {
        const x = P[3*i] *= 3.35, y = P[3*i+1] *= 1.85
        P[3*i+2] *= 1.85
        if (i < trunk) { T[2*i] *= 1.85; T[2*i+1] *= 3.35 }
        if (i < trunk || K[i]) P[3*i+1] += Math.max(0, y - .22) * (.43 + .13*Math.sin(x*2.3) + .07*Math.sin(x*4.1))
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setAttribute('k', new THREE.Float32BufferAttribute(K, 1)); g.setIndex(I); g.computeVertexNormals()
    const m = patch(new THREE.MeshLambertMaterial({ map: bark, side: THREE.DoubleSide }), { key: fallen ? 'fallen-spruce' : 'log', vertHead: 'attribute float k; varying float vK;', vert: { begin_vertex: '#C\n vK = k;' }, fragHead: 'varying float vK;', frag: { map_fragment: `vec4 b = texture2D(map, vMapUv); vec3 wn0 = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); float n = texture2D(uNoise, vWP.xz * .9).r, n2 = texture2D(uNoise, vWP.xz * 3.1 + vWP.y).g; diffuseColor.rgb = b.rgb * b.rgb * 1.5; if (vK > .5) diffuseColor.rgb = mix(vec3(.34, .22, .11), vec3(.20, .12, .06), step(.5, fract((vK - 1.) * 520. + n * .6)));
        float up = smoothstep(.15, .75, wn0.y + (n - .5) * .9) * step(vK, .5); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.055, .080, .018), vec3(.16, .20, .045), n2), up * .85 * uThaw.x); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.84, .88, .94), up * up * smoothstep(.38, .52, n * .9 + n2 * .2 + up * .15 - uThaw.x * .75 + .16));`,
        normal_fragment_maps: fallen ? `vec2 grain = texture2D(uND,vMapUv).rg - .5;
          vec3 slope = vec3(grain.y,grain.x*wn0.z,-grain.x*wn0.y);
          diffuseColor.rgb += b.rgb*.84*(1.-up)*step(vK,.5);
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.86,.9,.96),smoothstep(.36,.68,wn0.y+.27*(n-.5))*step(vK,.5));
          normal = normalize(normal - mat3(viewMatrix)*slope*(.44-.3*up)*step(vK,.5));` : '#C' } })
    this.mesh = new THREE.InstancedMesh(g, m, max); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.visible = false; this.mesh.count = 0; scene.add(this.mesh)
  }
  lay(q: { x: number; z: number; yaw: number }[]) {
    this.list = q.slice(0, this.max); const E = new THREE.Euler(0, 0, 0, 'YXZ'), Q = new THREE.Quaternion(), M = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1); this.list.forEach((l, i) => { const c = Math.cos(l.yaw), s = Math.sin(l.yaw), a = height(l.x - c * 2.3, l.z + s * 2.3), b = height(l.x + c * 2.3, l.z - s * 2.3); E.set(0, l.yaw, Math.atan2(b - a, 4.6)); this.mesh.setMatrixAt(i, M.compose(new THREE.Vector3(l.x, (a + b) / 2 + .20, l.z), Q.setFromEuler(E), one)) }); this.mesh.count = this.list.length; this.mesh.visible = this.list.length > 0; this.mesh.instanceMatrix.needsUpdate = true
  }
}

/** 春天：雪化多少、河開多少、草花長多少，還有春天才有的東西。冬天時全部不畫 */
export class Spring {
  floe: FloeMesh; meadow: Meadow; bugs: Critters; hawk: EagleMesh; logs: Logs; private a = new THREE.Vector3(); private b = new THREE.Vector3(); private t = 1; private dur = 1; private v = 0; private vt = 0; private front = 0; private life = 0; private P = new THREE.Vector3()
  constructor(scene: THREE.Scene, grass: THREE.Texture, bark: THREE.Texture, private puffs: Puffs) { const n0 = scene.children.length; this.floe = new FloeMesh(scene); this.meadow = new Meadow(scene, grass); this.bugs = new Critters(scene); this.hawk = new EagleMesh(scene); this.logs = new Logs(scene, bark); for (let i = n0; i < scene.children.length; i++) scene.children[i].userData.late = true /* 春天才用得到：著色器不在開機時編 */ }
  /** 三個都是 0–1；sec＝花幾秒慢慢變過去 */
  season(thaw: number, river: number, bloom: number, sec = 0) { this.a.copy(U.uThaw.value); this.b.set(thaw, river, bloom); this.dur = Math.max(sec, .001); this.t = sec ? 0 : 1; if (!sec) U.uThaw.value.copy(this.b); this.meadow.show(Math.max(U.uThaw.value.z, sec ? bloom : 0)) }
  /** 河水流多快（公尺／秒）；0＝結冰 */
  flow(v: number) { this.vt = v }
  /** 上游的冰壩垮了：一道浪從 z 往下游衝 */
  burst(z: number) { this.front = z; this.life = 7 }
  /** 載入時全部打開，一次把著色器和頂點送好 */
  prime(on: boolean) { const { floe, bugs, hawk, logs } = this; for (const m of [floe.mesh, bugs.fly, bugs.vole, hawk.mesh, logs.mesh]) { m.visible = on; m.count = on ? 1 : 0 } if (on) this.meadow.prime(true); else this.meadow.show(U.uThaw.value.z) }
  update(dt: number) {
    if (this.t < 1) { this.t = Math.min(1, this.t + dt / this.dur); U.uThaw.value.lerpVectors(this.a, this.b, this.t * this.t * (3 - 2 * this.t)); if (this.t === 1) this.meadow.show(this.b.z) }
    this.v += (this.vt - this.v) * (1 - Math.exp(-dt * 1.2)); const F = U.uFlow.value; F.x = (F.x + this.v * dt) % 4096; F.y = Math.min(1, this.v / 5.5)
    const W = U.uWave.value; if (this.life > 0) { this.life -= dt; this.front -= dt * 9.5; W.set(this.front, Math.min(1, this.life / 1.5) * 1.15); const w = riverW(this.front), x = riverX(this.front); for (let i = 0; i < 2; i++) this.puffs.splash(this.P.set(x + (Math.random() * 2 - 1) * w * .9, .7, this.front - 1), 7, 4.6, 1.6) } else W.y = 0
  }
}
