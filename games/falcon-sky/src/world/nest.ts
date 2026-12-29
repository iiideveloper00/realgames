import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { inject } from './atmos'
import { fbm2, noise2, rng } from '../core/math'
import { LAYERS } from './terrain'
import { boulders } from './trees'
import { baked, loose } from '../core/baked'
import type { Job } from '../core/slice'
import { featherImage } from '../birds/coat'
import type { BirdKind } from '../birds/species'

/** 岩石：雜訊擾動球體，三向投影同一套岩壁貼圖 */
export function* rockGeo(seed: number, detail = 3, flat = .7, sc = [1, 1, 1]): Job<THREE.BufferGeometry> {
  return (yield* baked(`rock_${seed}_${detail}_${flat}`, function* () { return { geo: { g: rough(seed, detail, flat, sc) }, arr: {}, num: [] } })).geo.g
}
function rough(seed: number, detail: number, flat: number, sc: number[]) {
  let g: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); const p = g.attributes.position, v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = noise2(v.x * 1.4 + seed * 7, v.y * 1.4 + v.z) * .30 + noise2(v.z * 2.7 + seed, v.x * 2.7 - v.y * 2) * .16 + fbm2(v.x * 5 + seed, v.y * 5 + v.z * 4, 3) * .16; const q = Math.round((v.y + n * .3) * 4) / 4; v.y = v.y * .6 + q * .4; v.multiplyScalar(1 + n); v.y *= flat; p.setXYZ(i, v.x * sc[0], v.y * sc[1], v.z * sc[2]) }
  g.computeVertexNormals(); return g
}
export function rockMaterial(alb: THREE.Texture | null, det: THREE.Texture | null, strata = '') {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff })
  if (strata) m.customProgramCacheKey = () => strata
  const maps = m.userData.rockMaps = { tAlb:{value:alb}, tDet:{value:det} }
  m.onBeforeCompile = s => {
    inject(s); Object.assign(s.uniforms, maps)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW, vN2;').replace('#include <project_vertex>', `#include <project_vertex>
vec4 wp4 = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wp4 = instanceMatrix * wp4;
#endif
vW = (modelMatrix * wp4).xyz; vN2 = normalize(transformedNormal * mat3(viewMatrix));`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW, vN2;' + LAYERS)
      .replace('#include <map_fragment>', `gx = dFdx(vW); gy = dFdy(vW); vec3 gN = normalize(vN2), bw = pow(abs(gN), vec3(6.0)); bw /= bw.x + bw.y + bw.z; bw = max(bw - .06, 0.0); bw /= bw.x + bw.y + bw.z;
float dist = distance(vW, cameraPosition), nr = smoothstep(12.0, 2.0, dist), mid = smoothstep(90.0, 60.0, dist); vec3 A = vec3(0.0), D = A, A2 = A, A3 = A, D3 = A;
#define AX(S, W) if (W > 0.0) { A += ALB(S, .16, 0.0) * W; D += DET(S, .16, 0.0) * W; if (mid > 0.0) A2 += ALB(S, .05, 5.0) * W; if (nr > 0.0) { A3 += ALB(S, .83, 0.0) * W; D3 += DET(S, .83, 0.0) * W; } }
AX(zy, bw.x) AX(xz, bw.y) AX(xy, bw.z)
vec3 c = sq(A) * mix(vec3(1.0), A2 * 1.9, .6 * mid) * mix(vec3(1.0), A3 * 1.75, nr * .75) * vec3(1.30, 1.24, 1.13); D = mix(D, D3, nr * .6);
float gr = smoothstep(.62, .9, gN.y + (D.b - .5) * .5); if (gr > 0.0) { vec3 gA = ALB(xz, .22, 1.0); if (nr > 0.0) gA = mix(gA, gA * ALB(zx, 1.1, 1.0) * 2.6, nr * .8); c = mix(c, gA * gA * mix(vec3(.70, .72, .6), vec3(.95, .78, .42), max(uSeason.y * .8, uSeason.z)), gr * .5); }
${strata}
c = mix(c, vec3(.74, .79, .86), uSeason.x * smoothstep(.55, .85, gN.y + (D.b - .5) * .9) * smoothstep(3.0, 20.0, vW.y));
c *= mix(1.0, .6, uWet * .8); diffuseColor.rgb = c;`)
      .replace('#include <normal_fragment_maps>', `{ vec2 d2 = D.rg * 2.0 - 1.0; vec3 T = normalize(cross(vec3(0.0, 1.0, .01), gN)), B = cross(gN, T); normal = normalize((viewMatrix * vec4(normalize(gN + (T * d2.x + B * d2.y) * 1.1), 0.0)).xyz); }`)
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
reflectedLight.directDiffuse *= auxAt(vW.xz).r * cloudShade(vW.xz); reflectedLight.indirectDiffuse += diffuseColor.rgb * mix(uAmbGround, uAmbSky, gN.y * .5 + .5) * (.35 + .75 * D.b);`)
  }
  return m
}
export type Rocks = THREE.InstancedMesh & { pick: (cam: THREE.PerspectiveCamera, far: number) => void }
/** 崖面碎岩：沿著海岸陡坡散布，打破高度場的平滑輪廓 */
export function* scatterRocks(mat: THREE.Material): Job<Rocks[]> {
  const out: Rocks[] = [], r = rng(92), pts: Float32Array[] = []; for (let i = 0; i < boulders.length; i += 6) pts.push(boulders.subarray(i, i + 6))
  const o = new THREE.Object3D(), FL = [.7, .95, .55]
  // 畫面上半徑不到 6 個點的石頭，三種共用一份 80 個三角形的外形（近的是 320），一次畫完
  const lo = Object.assign(new THREE.InstancedMesh(yield* rockGeo(3, 1, FL[0]), mat, pts.length), { pick() { } }) as Rocks, la = lo.instanceMatrix.array as Float32Array; let ln = 0; lo.instanceMatrix.setUsage(THREE.DynamicDrawUsage); lo.frustumCulled = false
  for (let k = 0; k < 3; k++) {
    yield; const L = pts.filter((_, i) => i % 3 === k), m = new THREE.InstancedMesh(yield* rockGeo(k + 3, 2, FL[k]), mat, L.length)
    L.forEach((p, i) => { o.position.set(p[0], p[1] - p[3] * .32, p[2]); o.rotation.set((r() - .5) * .5, p[4], (r() - .5) * .5); o.scale.set(p[3] * (.8 + r() * .6), p[3], p[3] * (.8 + r() * .6)); o.updateMatrix(); m.setMatrixAt(i, o.matrix) })
    const all = (m.instanceMatrix.array as Float32Array).slice(), last = new THREE.Vector3(1e9, 0, 0), dir = new THREE.Vector3(), d0 = new THREE.Vector3(); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    m.frustumCulled = false; out.push(Object.assign(m, { pick(cam: THREE.PerspectiveCamera, far: number) {
      cam.getWorldDirection(dir); if (last.distanceToSquared(cam.position) < 100 && d0.dot(dir) > .985) return; last.copy(cam.position); d0.copy(dir); let n = 0; const a = m.instanceMatrix.array as Float32Array, c = cam.position, px = 206 / Math.tan(cam.fov * .00873); if (!k) ln = 0   // px：一公尺外一公尺大的東西佔幾個點；三種石頭總是同一格一起重挑
      for (let i = 0; i < L.length; i++) { const p = L[i], x = p[0] - c.x, y = p[1] - c.y, z = p[2] - c.z, d = Math.hypot(x, y, z); if (d > Math.min(far * (.35 + p[3] * .13), px * p[3]) || d > 30 && (x * dir.x + y * dir.y + z * dir.z) / d < .30) continue; if (d * 6 < p[3] * px) a.set(all.subarray(i * 16, i * 16 + 16), n++ * 16); else { const q = ln++ * 16; la.set(all.subarray(i * 16, i * 16 + 16), q); if (k) for (let j = 4; j < 7; j++) la[q + j] *= FL[k] / FL[0] } }
      m.count = n; m.visible = n > 0; m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, n * 16); m.instanceMatrix.needsUpdate = true
      if (k === 2) { lo.count = ln; lo.visible = ln > 0; lo.instanceMatrix.clearUpdateRanges(); lo.instanceMatrix.addUpdateRange(0, ln * 16); lo.instanceMatrix.needsUpdate = true }
    } }))
  }
  out.push(lo)
  return out
}

/** 巢：崖壁岩架上的舊枝巢 */
export function* makeNest(mat: THREE.Material): Job<THREE.Group> {
  const g = new THREE.Group(), r = rng(12), o = new THREE.Object3D(), n = 620, n2 = 420
  const sg = new THREE.CylinderGeometry(.45, 1, 1, 4, 3, true), sp = sg.attributes.position; for (let i = 0; i < sp.count; i++) { const y = sp.getY(i); sp.setX(i, sp.getX(i) + Math.sin(y * 5.5 + 1) * 2.6); sp.setZ(i, sp.getZ(i) + Math.cos(y * 4.2) * 2.2 + (y > .1 ? (y - .1) * 5 : 0)) } sg.computeVertexNormals()   // 有彎有節的枯枝
  const st = new THREE.InstancedMesh(sg, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .95 }), n + n2), c = new THREE.Color()
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, lay = r(), R = .40 + lay * .26 + (r() - .5) * .10, L = .28 + r() * .55, t = .0026 + r() ** 2 * .0062
    o.position.set(Math.cos(a) * R, .03 + (1 - Math.abs(lay - .55) * 1.4) * .20 * r() + .02, Math.sin(a) * R); o.rotation.set(0, 0, 0); o.rotateY(-a + (r() - .5) * 1.0); o.rotateX(Math.PI / 2 + (r() - .5) * .5); o.scale.set(t, L, t); o.updateMatrix(); st.setMatrixAt(i, o.matrix)
    const k = .35 + r() * .95, w = r(); st.setColorAt(i, c.setRGB(.19 * k, (.135 + w * .025) * k, (.085 + w * .05) * k))
  }
  for (let i = 0; i < n2; i++) {   // 巢底的乾草、細枝與掉落的絨羽
    const a = r() * 6.283, R = Math.sqrt(r()) * .47, L = .05 + r() * .13, q = R / .58, t = .0010 + r() * .0016, w = r()
    o.position.set(Math.cos(a) * R, .034 + .055 * Math.sqrt(Math.max(0, 1 - q * q)) + r() * .008, Math.sin(a) * R); o.rotation.set(Math.PI / 2 + (r() - .5) * .35, 0, r() * 6.283); o.scale.set(t, L, t); o.updateMatrix(); st.setMatrixAt(n + i, o.matrix)
    if (w > .90) c.setRGB(.62, .60, .55); else { const k = .5 + r() * .9; c.setRGB(.30 * k, .23 * k, .125 * k) } st.setColorAt(n + i, c)
  }
  st.castShadow = st.receiveShadow = true; st.frustumCulled = false
  const bed = new THREE.Mesh(new THREE.SphereGeometry(.58, 24, 10, 0, 6.283, 0, 1.2), new THREE.MeshStandardMaterial({ color: 0x4a3d2b, roughness: 1 })); bed.scale.set(1, .10, 1); bed.position.y = .03; bed.receiveShadow = true
  st.userData.twig = 2; bed.userData.twig = 1; g.add(st, bed)
  yield
  // 巢底的岩台、岩架周圍的石塊與背後的崖壁：同一種材質，合成兩件（投影子／只接影子），不要一塊一次地送去畫
  const flat: THREE.BufferGeometry[] = [], cast: THREE.BufferGeometry[] = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0)
  for (const [x, y, z, sx, sy, sz, k] of [[.1, -.50, 0, 3.3, .60, 3.2, 14], [-1.9, -.66, 1.7, 2.0, .62, 1.9, 15], [-1.7, -.64, -2.0, 2.1, .60, 1.8, 16], [-3.0, -.80, -.2, 1.9, .66, 2.0, 17]]) { yield; flat.push(loose(yield* rockGeo(k, 10, .8, [sx, sy, sz])).translate(x, y, z)) }
  const R = [[1.9, -.2, 1.5, 1.0, 1], [2.3, -.1, -1.3, 1.25, 2], [-.6, -.55, 2.2, .85, 3], [.4, -.45, -2.3, .8, 4], [3.6, .7, .2, 2.4, 5], [3.4, 1.0, 3.0, 2.3, 6], [3.6, 1.1, -3.2, 2.5, 7], [-1.5, -.62, -1.2, .55, 8], [-1.45, -.6, 1.0, .5, 9], [1.0, -.42, 1.55, .4, 2]]
  for (const [x, y, z, s, k] of R) { yield; cast.push(loose(yield* rockGeo(k, s > 2 ? 8 : 5, .8)).applyMatrix4(M.compose(new THREE.Vector3(x, y, z), Q.setFromAxisAngle(up, k * 1.7), new THREE.Vector3(s, s, s)))) }
  for (const [L, c] of [[flat, false], [cast, true]] as const) { yield; const m = new THREE.Mesh(mergeGeometries(L, false), mat); for (const q of L) q.dispose(); m.userData.rock = 1; m.castShadow = c; m.receiveShadow = true; g.add(m) }
  return g
}

/** 帶回來的羽毛：插在巢緣和散在巢底。畫在同一張圖上，全部一次畫完 */
export class Plumes {
  mesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ alphaTest: .35, side: THREE.DoubleSide, roughness: .8 })); private key = ''; private cv = document.createElement('canvas'); private tex: THREE.CanvasTexture
  /** 貼圖和形狀先放好空的，載入時就能把著色器編譯完 */
  constructor() { this.cv.width = 1024; this.cv.height = 512; const t = this.tex = new THREE.CanvasTexture(this.cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; this.mesh.material.map = t; const G = this.mesh.geometry; for (const [n, k] of [['position', 3], ['normal', 3], ['uv', 2]] as const) G.setAttribute(n, new THREE.Float32BufferAttribute(new Float32Array(3 * k), k)); G.setIndex([0, 1, 2]); this.mesh.visible = false; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false }
  /** 每根羽毛是哪種鳥的哪一根；前面的插在巢緣，後面的躺在巢底 */
  set(L: { kind: BirdKind; cell: number }[]) {
    const key = L.map(f => f.kind + f.cell).join(); if (key === this.key) return; this.key = key; this.mesh.visible = L.length > 0; if (!L.length) return
    const ids = [...new Set(L.map(f => f.kind + ':' + f.cell))], W = 64, H = 512, g = this.cv.getContext('2d', { willReadFrequently: true })!; g.clearRect(0, 0, 1024, H)   /* 放在一般記憶體：放在顯示晶片上的話，送進貼圖前要先讀回來，那一格會停一百毫秒 */
    const columns = Math.max(16, ids.length)
    g.save(); g.scale(16 / columns, 1)
    ids.forEach((id, i) => {
      const [k, n] = id.split(':'), x = i * W, m = x + W / 2; g.save(); g.beginPath()   // 真羽毛的輪廓：下端是細羽軸，往上變寬，尖端收圓；羽軸偏一邊
      g.moveTo(m - 2, H); g.lineTo(m - 2.5, H * .86); g.bezierCurveTo(m - 24, H * .80, x + 3, H * .70, x + 3, H * .52); g.lineTo(x + 4, H * .20); g.bezierCurveTo(x + 6, H * .07, m - 8, 3, m + 3, 2); g.bezierCurveTo(m + 14, 4, x + W - 7, H * .10, x + W - 4, H * .24); g.lineTo(x + W - 3, H * .54); g.bezierCurveTo(x + W - 3, H * .72, m + 20, H * .81, m + 2.5, H * .87); g.lineTo(m + 2, H); g.closePath(); g.clip()
      g.drawImage(featherImage(k as BirdKind, +n), x, 0, W, H); const q = g.createLinearGradient(m - 3, 0, m + 3, 0); q.addColorStop(0, 'rgba(40,34,30,.55)'); q.addColorStop(.5, 'rgba(238,230,214,.95)'); q.addColorStop(1, 'rgba(40,34,30,.55)'); g.fillStyle = q; g.beginPath(); g.moveTo(m - 3, H); g.lineTo(m + 1, 14); g.lineTo(m + 3, H); g.fill(); g.restore()
    }); g.restore(); this.tex.needsUpdate = true
    const P: number[] = [], N: number[] = [], U: number[] = [], X: number[] = [], r = rng(31), o = new THREE.Object3D(), v = new THREE.Vector3(), q = new THREE.Vector3(), SEG = 4; o.rotation.order = 'YXZ'
    L.forEach((f, i) => {
      const u0 = ids.indexOf(f.kind + ':' + f.cell) / columns, rim = i < 9, big = ({ eagle: 1.18, gull: 1.05, duck: .95, crow: 1, falcon: 1, juvenile: 1, pigeon: .95 } as Record<string, number>)[f.kind] ?? .7, len = .215 * big * (.92 + r() * .16), wid = len * .165, b0 = P.length / 3
      // 鏡頭在西南側：巢緣的從左到右散開，稍微往外倒；巢底的平躺
      if (rim) { const a = -2.32 + [-1.02, .92, -.62, 1.28, -.30, .60, -1.42, .24, -.04][i] + (r() - .5) * .12, R = .535 + r() * .05; o.position.set(Math.sin(a) * R, .115 + r() * .03, Math.cos(a) * R); o.rotation.set(.50 + r() * .45, a + (r() - .5) * .9, (r() - .5) * .7) } else { const a = -2.32 + (r() - .5) * 1.9, R = .26 + r() * .16; o.position.set(Math.sin(a) * R, .098, Math.cos(a) * R); o.rotation.set(Math.PI / 2 - .10 - r() * .1, r() * 6.283, 0) }
      o.updateMatrix(); const curl = (r() - .3) * .16
      for (let k = 0; k <= SEG; k++) for (const s of [-1, 1]) { const y = k / SEG; v.set(s * wid / 2, y * len, y * y * curl * len * 2 + Math.abs(s) * .0).applyMatrix4(o.matrix); q.set(s * .35, 0, 1).normalize().transformDirection(o.matrix); P.push(v.x, v.y, v.z); N.push(q.x, q.y, q.z); U.push(u0 + (s > 0 ? .985 : .015) / columns, y) }
      for (let k = 0; k < SEG; k++) { const a = b0 + k * 2; X.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
    })
    const G = this.mesh.geometry; G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setIndex(X)
  }
}
