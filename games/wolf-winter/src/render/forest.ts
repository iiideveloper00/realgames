import * as THREE from 'three'
import { patch, U, casters } from './shared'
import { height, normalAt, riverDist, fbm, vnoise, PLACES, DEEP, splat, SPLAT_N, HALF, STEX, bakeSplat, breathe, rnd, CROSS_Z, heightOld, dropOld, gorgeAt, GORGE_LEN, gorgePt, TUNDRA } from './field'
import { hyp } from '../core/num'

export type Tree = { x: number; z: number; y: number; h: number; s: number; yaw: number; kind: number; r: number }
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
class GB { // 幾何累加器
  p: number[] = []; n: number[] = []; u: number[] = []; c: number[] = []; i: number[] = []
  v(p: THREE.Vector3, n: THREE.Vector3, u: number, v: number, sway = 0, kind = 0) { this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.u.push(u, v); this.c.push(sway, kind); return this.p.length / 3 - 1 }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('aS', new THREE.Float32BufferAttribute(this.c, 2)); g.setIndex(this.i); return g }
  tube(a: THREE.Vector3, b: THREE.Vector3, ra: number, rb: number, ns: number, vs = 1, sa = 0, sb = 0) {
    const d = b.clone().sub(a).normalize(), s = d.clone().cross(Math.abs(d.y) > .9 ? V(1, 0, 0) : V(0, 1, 0)).normalize(), t = d.clone().cross(s); const o = this.p.length / 3; const L = a.distanceTo(b)
    for (const [q, r, w, sw] of [[a, ra, 0, sa], [b, rb, 1, sb]] as [THREE.Vector3, number, number, number][]) for (let k = 0; k <= ns; k++) { const an = k / ns * Math.PI * 2, n = s.clone().multiplyScalar(Math.cos(an)).addScaledVector(t, Math.sin(an)); this.v(q.clone().addScaledVector(n, r), n, k / ns * 2, w * L * vs, sw, 1) }
    for (let k = 0; k < ns; k++) { const p = o + k, q = o + k + ns + 1; this.i.push(p, p + 1, q, p + 1, q + 1, q) }
  }
}
/** 雲杉：窄錐形，枝條下垂；每片枝卡折成屋脊形，側看也有厚度 */
function spruceGeo(lod: number, sd: number) {
  let s = sd; const R = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); const g = new GB(); const wh = lod ? 11 : 21, per = lod ? 4 : 5
  g.tube(V(0, -.05, 0), V(0, .97, 0), .0155, .002, lod ? 4 : 7, 6, 0, .5)
  for (let w = 0; w < wh; w++) {
    const t = Math.pow(w / (wh - 1), .92), y = .085 + t * .875; const L0 = (.215 * Math.pow(1 - t, .72) + .018) * (w === 0 ? .8 : 1) * (lod ? 1.12 : 1)
    for (let k = 0; k < per; k++) {
      const a = (k + R() * .55 + w * .618) / per * Math.PI * 2, L = L0 * (.78 + R() * .40), dr = .10 + (1 - t) * .52 + R() * .14 - (t > .85 ? .7 : 0); const ca = Math.cos(a), sa = Math.sin(a), wd = L * (lod ? .52 : .46)
      const pt = (u: number, side: number, drop: number) => { const r = u * L; return V(ca * r - sa * side * wd, y + .02 - r * dr * (.65 + .5 * u) - Math.abs(side) * wd * .42 - drop, sa * r + ca * side * wd) }
      const nr = (u: number, side: number) => V(ca * (.55 + u * .4) - sa * side * .7, .62, sa * (.55 + u * .4) + ca * side * .7).normalize()
      const seg = lod ? 1 : 2; const ids: number[][] = []
      for (let q = 0; q <= seg; q++) { const u = q / seg; ids.push([-1, 0, 1].map((e) => g.v(pt(u, e, 0), nr(u, e), Math.max(.02, u), .5 + e * .5, .35 * u * (1 - t * .3) + t * .6, 0))) }
      for (let q = 0; q < seg; q++) for (let e = 0; e < 2; e++) { const A = ids[q][e], B = ids[q][e + 1], C = ids[q + 1][e], D = ids[q + 1][e + 1]; g.i.push(A, C, B, B, C, D) }
    }
  }
  return g.geo()
}
function birchGeo(lod: number, sd: number) {
  let s = sd; const R = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); const g = new GB(); const pts: THREE.Vector3[] = []; let x = 0, z = 0
  for (let i = 0; i <= 6; i++) { pts.push(V(x, i / 6 * .95 - (i ? 0 : .03), z)); x += (R() - .5) * .035; z += (R() - .5) * .035 }
  for (let i = 0; i < 6; i++) g.tube(pts[i], pts[i + 1], .012 * (1 - i / 7), .012 * (1 - (i + 1) / 7), lod ? 4 : 6, 5, i / 6 * .4, (i + 1) / 6 * .4)
  const nb = lod ? 9 : 17
  for (let b = 0; b < nb; b++) {
    const t = .30 + .66 * b / nb + R() * .03, i = Math.min(5, Math.floor(t * 6)), p = pts[i].clone().lerp(pts[i + 1], t * 6 - i); const a = b * 2.4 + R(), up = .55 + R() * .5, L = (.30 - .16 * t) * (.8 + R() * .5); const d = V(Math.cos(a), up, Math.sin(a)).normalize()
    if (!lod) g.tube(p, p.clone().addScaledVector(d, L * .45), .0045 * (1.2 - t * .7), .0018, 3, 5, .3, .5)
    for (let k = 0; k < (lod ? 1 : 2); k++) { const sdv = d.clone().cross(V(Math.cos(a + 1 + k * 1.5), .3, Math.sin(a + 1 + k * 1.5))).normalize().multiplyScalar(L * .5); const n = sdv.clone().cross(d).normalize(); if (n.y < 0) n.negate(); n.y += .5; n.normalize(); const e = p.clone().addScaledVector(d, L * 1.05)
      const A = g.v(p.clone().sub(sdv), n, .02, 0, .3, 0), B = g.v(p.clone().add(sdv), n, .02, 1, .3, 0), C = g.v(e.clone().sub(sdv), n, 1, 0, .8, 0), D = g.v(e.clone().add(sdv), n, 1, 1, .8, 0); g.i.push(A, C, B, B, C, D) }
  }
  return g.geo()
}
function rockGeo(sd: number, detail = 3) {
  const g = new THREE.IcosahedronGeometry(1, detail); const p = g.attributes.position; const o = sd * 7.3
  for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)); const f = .62 + .62 * fbm(v.x * 1.1 + o + v.y, v.z * 1.1 + o - v.y * .7, 3) + .10 * vnoise(v.x * 5 + o, v.z * 5 + v.y * 4); const fl = Math.min(1, Math.abs(v.x * .6 + v.z * .8) > .72 ? .86 : 1); v.multiplyScalar(f * fl); v.y *= .72; p.setXYZ(i, v.x, v.y, v.z) }
  const m = new Map<string, THREE.Vector3>(); g.computeVertexNormals(); const n = g.attributes.normal; const key = (i: number) => `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`
  for (let i = 0; i < p.count; i++) { const k = key(i); const v = m.get(k) || V(); v.x += n.getX(i); v.y += n.getY(i); v.z += n.getZ(i); m.set(k, v) } for (let i = 0; i < p.count; i++) { const v = m.get(key(i))!.clone().normalize(); n.setXYZ(i, v.x, v.y, v.z) }
  return g
}
/** 石頭貼地那一圈的真正半徑（48 個方向），碰撞和鏡頭都看它：外形比圓胖得多，用圓會把狼和鏡頭放進石頭裡 */
const RIM = 48; function rim(g: THREE.BufferGeometry) { const p = g.attributes.position, t = new Float32Array(RIM); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y < -.3 || y > .34) continue; const a = Math.round((Math.atan2(x, z) / 6.28318 + 1) * RIM) % RIM, d = hyp(x, z); for (const k of [a, (a + 1) % RIM, (a + RIM - 1) % RIM]) t[k] = Math.max(t[k], d * (k === a ? 1 : .97)) } return t }
export type Rock = { x: number; z: number; r: number; s?: number; yaw?: number; rim?: Float32Array }
/** 石頭朝 (dx,dz) 那一側有多寬 */
const wide = (k: Rock, dx: number, dz: number) => k.rim ? k.rim[Math.round(((Math.atan2(dx, dz) - k.yaw!) / 6.28318 + 3) * RIM) % RIM] * k.s! : k.r

const SWAY = `{ vec4 rt = instanceMatrix * vec4(0., 0., 0., 1.); float w = length(uWind.xz); vec2 wd = uWind.xz / max(w, .01); float ph = dot(rt.xz, wd) * .11; float g = sin(uTime * 1.15 - ph) * .5 + sin(uTime * 2.7 - ph * 2.3 + rt.x) * .25 + .55; float a = aS.x * (min(w, 16.) * .0011 * g + uShake.z * smoothstep(uShake.w, uShake.w * .4, length(rt.xz - uShake.xy)) * .19 * sin(uTime * 13.)); float fl = aS.x * sin(uTime * 7. + position.x * 40. + position.z * 31. + rt.z) * min(w, 16.) * .00028; mat3 im = mat3(instanceMatrix); vec3 lw = vec3(wd.x, 0., wd.y) * im / dot(im[1], im[1]) * length(im[1]); transformed += lw * a + vec3(fl, fl * .6, fl); }`

/** 執行個體的位置表：只送有用到的那一段，不整張重送 */
const send = (m: THREE.InstancedMesh, n: number) => { m.count = n; m.visible = n > 0; const a = m.instanceMatrix; a.clearUpdateRanges(); if (n) { a.addUpdateRange(0, n * 16); a.needsUpdate = true } }
const M4 = new THREE.Matrix4(), QT = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), P3 = new THREE.Vector3(), S3 = new THREE.Vector3(), SP = new THREE.Sphere(), NO = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })
type Seen = { t: Tree; d: number }

const NONE: Tree[] = []
export class Forest {
  trees: Tree[] = []; grid = new Map<number, Tree[]>(); rocks: Rock[] = []
  private near: THREE.InstancedMesh[] = []; private mid: THREE.InstancedMesh[] = []; private far: THREE.InstancedMesh[] = []; private rockM: THREE.InstancedMesh[] = []; private rockL: { x: number; y: number; z: number; s: number; d: number; m: Float32Array }[][] = []; private grass!: THREE.InstancedMesh; private timer = 0; private sorted: Tree[] = []
  dist = { near: 34, mid: 95, far: 420, shadow: 40 }; density = 1; private last = V(1e9, 0, 0); private cast: THREE.InstancedMesh[] = []; private castR: THREE.InstancedMesh[] = []; private pool: Seen[] = []; private seen: Seen[] = []; /** 遠樹看板：位置只送一次，近的（畫立體的）和太遠的由顯示卡自己略過。xy 中心、z 近、w 遠 */ private uLod = { value: new THREE.Vector4() }
  constructor(private scene: THREE.Scene, private r: THREE.WebGLRenderer) {}
  private barkMaps: {value: THREE.Texture}[] = []
  private posters: {map: THREE.Texture, draw: (t: THREE.Texture) => void}[] = []
  async replaceTexture(old: THREE.Texture, next: THREE.Texture, frame: () => Promise<void>) {
    for(const u of this.barkMaps) if(u.value===old) u.value=next
    for(const poster of this.posters) if(poster.map===old) {
      await frame()
      poster.draw(next)
    }
    this.posters=this.posters.filter(p=>p.map!==old)
  }
  /** 分段種樹，段與段之間讓出畫面 */
  async plant(tex: Record<string, THREE.Texture>) {
    const r = this.r, scene = this.scene; await this.scatter(); await bakeSplat(); await this.bakeShade()
    const barkMap = (value: THREE.Texture) => { const u={value}; this.barkMaps.push(u); return u }
    const aa = !!r.getContextAttributes()?.antialias; const leaf = (map: THREE.Texture, bark: THREE.Texture, key: string, snowTrunk: number) => patch(new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide, alphaTest: key === 'birch' ? 0 : .42 }), {
      key, uniforms: { uBark: barkMap(bark) }, vertHead: 'attribute vec2 aS; varying float vK, vCut, vBare, vNr; uniform vec4 uBare[3];', vert: { begin_vertex: `#C\n vK = aS.y; ${SWAY} vBare = 0.; for (int i = 0; i < 3; i++) vBare = max(vBare, uBare[i].z * step(length(instanceMatrix[3].xz - uBare[i].xy), .5));
        { vec2 q = instanceMatrix[3].xz - cameraPosition.xz; vNr = length(q) < max(length(uFocus.xz - cameraPosition.xz), length(uFocus2.xz - cameraPosition.xz)) + length(instanceMatrix[1].xyz) * .4 ? 1. : 0.; vCut = smoothstep(1.3, 2.3, length(q)); for (int i = 0; i < 2; i++) { vec2 ax = (i == 0 ? uFocus.xz : uFocus2.xz) - cameraPosition.xz; float L = max(length(ax), .01), al = dot(q, ax / L); if (al > -.6 && al < L - .3) vCut = min(vCut, smoothstep(.75, 1.35, length(q - ax / L * al))); } }` }, fragHead: 'uniform sampler2D uBark; varying float vK, vCut, vBare, vNr;',
      // 鏡頭與頭狼間只裁近枝。樹幹整根隱退，避免樹皮局部挖空。
      frag: { map_fragment: `if(vCut<.5)discard; if (vNr > .5 && vK < .5) { vec3 q = vWP - cameraPosition; float cut = 1.; for (int i = 0; i < 2; i++) { vec3 ax = (i == 0 ? uFocus : uFocus2) + vec3(0., .7, 0.) - cameraPosition; float L = length(ax), al = dot(q, ax / L), pr = length(q - ax / L * al); if (al < L - .4 && al > -1.) cut = min(cut, smoothstep(1.2, 1.4, pr - al * .10)); } cut = min(min(cut, smoothstep(3.0, 3.35, length(q))), vCut); if (cut < .98 && max(.02, vMapUv.x * .7 + (textureLod(uNoise, vMapUv * vec2(3.1, 1.3), 1.).r - .5) * .7 + .15) > cut * cut) discard; }
        vec2 ux = dFdx(vMapUv), uy = dFdy(vMapUv); float px = log2(max(length(ux), length(uy)) * 512. + 1e-6);
        if (vK > .5) { vec4 b = textureGrad(uBark, vMapUv, ux, uy); vec3 wn0 = normalize((vec4(vNormal, 0.) * viewMatrix).xyz); float side = smoothstep(.35, .85, dot(wn0, normalize(vec3(-uWind.x, .35, -uWind.z))) + (textureLod(uNoise, vMapUv * vec2(.3, .12), 0.).r - .5) * 1.1); diffuseColor = vec4(mix(b.rgb*.9+.012, vec3(.82, .87, .94), side * ${snowTrunk.toFixed(2)} * max(0., 1. - uThaw.x * 2.1)), 1.); }
        else { vec2 nj = vec2(0.); if (px < -.6) nj = (textureLod(uNoise, vMapUv * vec2(26., 7.), 0.).rg - .5) * .016 * clamp(-.45 - px, 0., 1.); vec4 t = textureGrad(map, vMapUv + nj, ux, uy); diffuseColor.a = ${key === 'birch' ? `t.a; float lm = clamp(px * .5, 0., 1.); ${aa ? 'if (t.a < .06) discard; diffuseColor.a = mix(smoothstep(.2, .6, t.a), t.a * 1.15, lm);' : 'if (t.a < mix(.42, .06 + .5 * clamp((textureLod(uNoise, vMapUv * vec2(3., 19.) + vWP.xz * .05, 0.).r - .5) * 2.2 + .5, 0., 1.), lm)) discard; diffuseColor.a = 1.;'}` : 't.a * 1.25;'} diffuseColor.rgb = max(t.rgb, vec3(.030, .048, .040)) * (.62 + .38 * smoothstep(.0, .45, vMapUv.x)); diffuseColor.rgb = ${key === 'birch' ? 'mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 1.25, .45) + vec3(.02, .05, .0), uThaw.z * .75)' : 'thawed(diffuseColor.rgb, max(vBare * .9, min(1., uThaw.x * 2.1) * .94))'}; }`,
        normal_fragment_begin: `vec3 normal = normalize(vNormal);`,
        lights_fragment_end: `{ vec3 Vw = normalize(vWP - cameraPosition); float bk = max(dot(Vw, uSunDir), 0.); reflectedLight.directDiffuse += SUN * diffuseColor.rgb * (bk * bk * bk * .30 * (1. - vK)); }` } })
    const ms = leaf(tex.spruce, tex.bark, 'spruce', .85), mb = leaf(tex.twigs, tex.birch, 'birch', .55); mb.alphaToCoverage = aa; const ks = [ms, ms, mb], cnt = (k: number) => this.trees.filter((t) => t.kind === k).length
    const depth = (map: THREE.Texture) => { const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: .4, side: THREE.DoubleSide }); d.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aS; varying float vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = aS.y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK;').replace('#include <map_fragment>', 'if (vK < .5) diffuseColor.a = texture2D(map, vMapUv).a * 1.25;') }; return d }
    const ds = depth(tex.spruce), db = depth(tex.twigs), hollow = (map: THREE.Texture) => new THREE.MeshBasicMaterial({ map, alphaTest: .4, side: THREE.DoubleSide, colorWrite: false, depthWrite: false }), cs = hollow(tex.spruce), cb = hollow(tex.twigs)   // three 會拿本體的貼圖蓋掉陰影材質的，兩邊要一樣
    for (let k = 0; k < 3; k++) {
      const G0 = k < 2 ? spruceGeo(0, 11 + k * 37) : birchGeo(0, 5), G1 = k < 2 ? spruceGeo(1, 11 + k * 37) : birchGeo(1, 5), n = cnt(k)
      const a = new THREE.InstancedMesh(G0, ks[k], Math.min(n, 120)), b = new THREE.InstancedMesh(G1, ks[k], Math.min(n, 500)), sh = new THREE.InstancedMesh(G1, k < 2 ? cs : cb, Math.min(n, 160)); sh.castShadow = true; sh.customDepthMaterial = k < 2 ? ds : db; a.receiveShadow = true; b.receiveShadow = true; a.renderOrder = -8; b.renderOrder = -6
      for (const m of [a, b, sh]) { m.frustumCulled = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage) } scene.add(a, b); casters(scene).add(sh); this.near.push(a); this.mid.push(b); this.cast.push(sh)
      const imp = (await breathe(0), await this.impostor(G0, ks[k], k)), c = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).translate(0, .5, 0), imp, n); c.frustumCulled = false; c.renderOrder = -2; { let i = 0; for (const t of this.trees) if (t.kind === k) { M4.makeScale(t.yaw > 3.14 ? -t.s : t.s, t.s, t.s); M4.setPosition(t.x, t.y, t.z); c.setMatrixAt(i++, M4) } } scene.add(c); this.far.push(c); await breathe()
    }
    await breathe(0); this.makeRocks(); this.indexRocks(); await breathe(0); this.makeGrass(tex.grass); return this
  }
  /** 雪崩谷借用森林岩石與雲杉，離開只釋放實例。 */
  private distantRocks: THREE.BufferGeometry[] = []
  outcrops(count: number, variant: number, distant = false) {
    const k = variant % this.rockM.length, source = this.rockM[k]
    const geometry = distant ? (this.distantRocks[k] ??= rockGeo(k + 1, 1)) : source.geometry
    return new THREE.InstancedMesh(geometry, source.material, count)
  }
  spruces(count: number) {
    const source = this.mid[0]
    const trees = new THREE.InstancedMesh(source.geometry, source.material, count)
    trees.receiveShadow = true
    return trees
  }
  /** 把整棵樹拍成遠景看板（顏色＋法線），光照仍即時計算 */
  private async impostor(g: THREE.BufferGeometry, m: THREE.MeshLambertMaterial, k: number) {
    const W = 256, H = 512, hw = k < 2 ? .27 : .32; const mk = (mode: number) => {
      const rt = new THREE.WebGLRenderTarget(W, H, { type: mode ? THREE.UnsignedByteType : THREE.UnsignedShort4444Type, format: mode ? THREE.RGFormat : THREE.RGBAFormat, depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); const s = new THREE.Scene(), c = new THREE.OrthographicCamera(-hw, hw, 1.0, -.0, -2, 2)
      const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { map: { value: m.map }, bk: { value: k < 2 ? null : null } }, vertexShader: 'attribute vec2 aS; varying vec2 u; varying vec3 n; varying float k; void main(){ u = uv; n = normal; k = aS.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `uniform sampler2D map; varying vec2 u; varying vec3 n; varying float k; void main(){ vec4 t = k > .5 ? vec4(${k < 2 ? '.10,.075,.06' : '.60,.58,.56'}, 1.) : texture2D(map, u); if (t.a < .35) discard; vec3 N = normalize(n); ${mode ? 'gl_FragColor = vec4(N.xy * .5 + .5, 0., 1.);' : 'gl_FragColor = vec4(t.rgb * (k > .5 ? 1. : .62 + .38 * smoothstep(0., .45, u.x)), 1.);'} }` })
      s.add(new THREE.Mesh(g, mat))
      // 重畫遠樹時沿用首次的網格、材質、著色器與畫布。
      const draw = (t: THREE.Texture) => {
        mat.uniforms.map.value = t
        const o = this.r.getRenderTarget(), color = this.r.getClearColor(new THREE.Color()), alpha = this.r.getClearAlpha()
        this.r.setRenderTarget(rt); this.r.setClearColor(mode ? 0x8080ff : (k < 2 ? 0x8a99a8 : 0x4c4440), 0); this.r.clear(); this.r.render(s, c); this.r.setRenderTarget(o);
        this.r.setClearColor(color, alpha)
      }
      draw(m.map!)
      this.posters.push({map:m.map!,draw})
      return rt.texture
    }
    const col = mk(0); await breathe(8); const nor = mk(1), aa = !!this.r.getContextAttributes()?.antialias
    return patch(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, alphaToCoverage: k === 2 && aa }), { key: 'imp' + (k < 2 ? 0 : 1), uniforms: { uC: { value: col }, uN: { value: nor }, uLod: this.uLod },
      vertHead: 'varying vec2 vQ; varying mat3 vB; uniform vec4 uLod;', fragHead: 'uniform sampler2D uC, uN; varying vec2 vQ; varying mat3 vB;',
      vert: { begin_vertex: `vec3 c0 = instanceMatrix[3].xyz; float S = length(instanceMatrix[1].xyz); vec3 vd = cameraPosition - c0; vd.y = 0.; vd = normalize(vd); vec3 rt = vec3(vd.z, 0., -vd.x); float fl = instanceMatrix[0].x < 0. ? -1. : 1.; vQ = uv; if (fl < 0.) vQ.x = 1. - vQ.x; vB = mat3(rt * fl, vec3(0., 1., 0.), vd); vec3 transformed = vec3(0.);`,
        project_vertex: `vec4 mvPosition = viewMatrix * vec4(c0 + rt * position.x * S * ${(hw * 2).toFixed(3)} + vec3(0., position.y * S, 0.), 1.); gl_Position = projectionMatrix * mvPosition; { float ld = length(c0.xz - uLod.xy); if (ld < uLod.z || ld > uLod.w) gl_Position = vec4(0., 0., 2., 1.); } vec4 worldPosition = vec4(c0 + vec3(0., position.y * S * .6, 0.), 1.); transformed = vec3(0.);`, worldpos_vertex: '' },
      frag: { map_fragment: `vec4 t = texture2D(uC, vQ); float mip = clamp(length(fwidth(vQ)) * 90., 0., 1.); ${k < 2 ? 'if (t.a < mix(.42, .30, mip)) discard;' : aa ? 'if (t.a < .06) discard; diffuseColor.a = t.a;' : 'if (t.a < .08 + .5 * clamp((texture2D(uNoise, vQ * vec2(9., 7.) + vB[2].xz).r - .5) * 2.2 + .5, 0., 1.)) discard;'} diffuseColor.rgb = ${k < 2 ? 'thawed(t.rgb, min(1., uThaw.x * 2.1) * .94)' : 't.rgb / max(t.a, .4) * 2.1 * mix(vec3(1.), vec3(1.05, 1.3, .5), uThaw.z * .75)'};`,
        normal_fragment_begin: `vec3 tn = vec3(texture2D(uN, vQ).rg * 2. - 1., 0.); tn.z = sqrt(max(0., 1. - dot(tn.xy, tn.xy))); vec3 normal = normalize((viewMatrix * vec4(vB * normalize(tn + vec3(0., 0., .35)), 0.)).xyz); ` } })
  }
  private async scatter() {
    const clear = (x: number, z: number) => { // 空地、路徑與河邊不長樹
      const c: [number, number, number][] = [[-208, -150, 15], [-150, -66, 9], [-262, 22, 12], [-128, 104, 17], [-108, 236, 66], [-66, 338, 13], [168, 318, 16], [186, 176, 25], [-150, 275, 48], [-50, 205, 44]]
      for (const [a, b, r] of c) if (hyp(x - a, z - b) < r * (.8 + .4 * vnoise(x / 7, z / 7))) return false
      for (const [a, b, r] of DEEP) if (hyp(x - a, z - b) < r * .7) return false
      return !(Math.abs(z - CROSS_Z) < 26 && riverDist(x, z) < 34)
    }
    const step = 5.4
    for (let z = -HALF + 20; z < HALF - 20; z += step, await breathe(12)) for (let x = -HALF + 20; x < HALF - 20; x += step) {
      const px = x + (rnd() - .5) * step * 1.7, pz = z + (rnd() - .5) * step * 1.7, rd = riverDist(px, pz); if (rd < 5) continue
      const d = fbm(px / 62 + 11, pz / 62 + 4, 3), e = hyp(px * .95, pz); let p = THREE.MathUtils.smoothstep(d, .47, .64) * .74 + .025; if (e > 330) p = Math.max(p, .5) * (1 - THREE.MathUtils.smoothstep(heightOld(px, pz), 55, 95)); if (!clear(px, pz) || rnd() > p) continue
      const birch = fbm(px / 40 + 50, pz / 40, 2) > .60 && rd < 90; const young = rnd() < .22; const h = birch ? 6 + rnd() * 5 : young ? 2 + rnd() * 3.2 : 8.5 + rnd() * 8.5
      const T = { x: px, z: pz, y: height(px, pz) - .12, h, s: h, yaw: rnd() * 6.28, kind: birch ? 2 : rnd() < .5 ? 0 : 1, r: Math.max(.12, h * .017) }
      { const g = gorgeAt(px, pz); if (g.D < g.w + 13 && g.s < GORGE_LEN - 6 || g.D < 17) continue; const q = hyp(px - TUNDRA.x, pz - TUNDRA.z) / TUNDRA.r; if (q < 1.22 && (q < .86 || h > 5)) continue; if (hyp(px + 150, pz + 282) < 34 * (.7 + .6 * vnoise(px / 9, pz / 9)) || hyp(px + 92, pz - 22) < 30 * (.7 + .6 * vnoise(px / 9, pz / 9))) continue }   // 新區域：亂數照抽，只是不種
      this.trees.push(T)
    }
    dropOld(); await breathe(0); for (const t of this.trees) { const k = this.key(t.x, t.z); (this.grid.get(k) || this.grid.set(k, []).get(k)!).push(t) }
  }
  private key(x: number, z: number) { return Math.floor((x + HALF) / 8) * 1000 + Math.floor((z + HALF) / 8) }
  // 回拉期間累積鏡頭沿途四公尺內的樹。只排除繪製和投影，不動碰撞格網。
  private masked = new Set<Tree>()
  maskOpening(cam?: THREE.Vector3, start = cam) {
    const before = this.masked.size
    if (!cam || !start) this.masked.clear()
    else {
      // 先掃完整段，樹不會等到鏡頭逼近才突然消失。每 7 m 取周圍九格，再算樹幹到線段的距離。
      const dx = cam.x-start.x, dz = cam.z-start.z, len2 = dx*dx+dz*dz
      const steps = Math.max(1, Math.ceil(Math.sqrt(len2)/7))
      for (let k = 0; k <= steps; k++) {
        const x = start.x+dx*k/steps, z = start.z+dz*k/steps
        for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
          const trees = this.grid.get(this.key(x+8*i, z+8*j))
          if (trees) for (const t of trees) {
            const a = t.x-start.x, b = t.z-start.z
            const u = THREE.MathUtils.clamp((a*dx+b*dz)/(len2 || 1), 0, 1)
            if ((a-dx*u)**2 + (b-dz*u)**2 <= 16) this.masked.add(t)
          }
        }
      }
    }
    if (before !== this.masked.size) this.timer = 0
  }
  /** 路上事件的空地檢查，沿用碰撞格網與原本的樹冠間距。 */
  treeAt(x: number, z: number, radius: number) {
    const cells = Math.ceil((radius + .9) / 8)
    for (let a = -cells; a <= cells; a++) for (let b = -cells; b <= cells; b++) {
      const trees = this.grid.get(this.key(x + a * 8, z + b * 8))
      if (!trees) continue
      for (const t of trees) {
        const dx = t.x - x, dz = t.z - z, gap = radius + (t.kind < 2 ? .9 : .5)
        if (dx * dx + dz * dz < gap * gap) return true
      }
    }
    return false
  }
  // 保留岩石原始順序。雪崩有臨時石塊時退回完整名單。
  private stoneCells = new Map<number, Rock[]>()
  private indexed = -1
  private empty: Rock[] = []
  private indexRocks() {
    this.indexed = this.rocks.length
    for (const rock of this.rocks) {
      const d = 12 + 5 * rock.r
      for (let x = rock.x - d; x <= rock.x + d + 8; x += 8)
        for (let z = rock.z - d; z <= rock.z + d + 8; z += 8) {
          const k = this.key(x, z)
          let cell = this.stoneCells.get(k)
          if (!cell) this.stoneCells.set(k, cell = [])
          cell.push(rock)
        }
    }
  }
  private nearby(x: number, z: number, reach = 0) {
    return reach > 11 || this.indexed !== this.rocks.length ? this.rocks : this.stoneCells.get(this.key(x, z)) || this.empty
  }
  /** 圓形碰撞：把點推離樹幹與岩石 */
  collide(p: THREE.Vector3, r: number) {
    let hit = false; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const L = this.grid.get(this.key(p.x + a * 8, p.z + b * 8)) || NONE; for (let i = 0; i < L.length; i++) { const t = L[i], dx = p.x - t.x, dz = p.z - t.z, m = r + t.r, d = hyp(dx, dz); if (d < m && d > 1e-4) { p.x = t.x + dx / d * m; p.z = t.z + dz / d * m; hit = true } } }
    const K = this.nearby(p.x, p.z, r); for (let i = 0; i < K.length; i++) { const k = K[i], dx = p.x - k.x, dz = p.z - k.z; if (Math.abs(dx) > r + k.r * 1.7 || Math.abs(dz) > r + k.r * 1.7) continue; const m = r + (k.rim ? wide(k, dx, dz) * .95 : k.r * .82), d = hyp(dx, dz); if (d < m && d > 1e-4) { p.x = k.x + dx / d * m; p.z = k.z + dz / d * m; hit = true } } return hit
  }
  /** 從 (x,y,z) 往鏡頭方向看出去，碰到石頭前能走多遠（0–1） */
  sight(x: number, y: number, z: number, dx: number, dy: number, dz: number, min: number) {
    const D = hyp(dx, dz), K = this.nearby(x, z, D); let k = 1; for (let n = 0; n < K.length; n++) { const q = K[n], ox = q.x - x, oz = q.z - z, R = D + q.r * 1.7; if (ox * ox + oz * oz > R * R || ox * dx + oz * dz < 0) continue; const s = q.s || q.r, cy = height(q.x, q.z) + s * .12
      for (let i = 1; i <= 12; i++) { const t = i / 12; if (t >= k) break; const px = x + dx * t - q.x, pz = z + dz * t - q.z, v = (y + dy * t - cy) / (s * .95); if (v < 1 && hyp(px, pz) < wide(q, px, pz) * Math.sqrt(1 - Math.max(0, v) ** 2) + .22) { k = Math.max(min, t - .09); break } } }
    return k
  }
  /** 前方有樹就偏一點（給 AI 用） */
  avoid(x: number, z: number, dx: number, dz: number, look: number) {
    let s = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const L = this.grid.get(this.key(x + dx * look * .6 + a * 8, z + dz * look * .6 + b * 8)) || NONE; for (let i = 0; i < L.length; i++) { const t = L[i], ex = t.x - x, ez = t.z - z, f = ex * dx + ez * dz; if (f < .3 || f > look) continue; const l = ex * dz - ez * dx; if (Math.abs(l) < .75 + t.r) s += (l > 0 ? -1 : 1) * (1 - f / look) * (1 - Math.abs(l) / (.76 + t.r) * .5) } }
    const K = this.nearby(x, z, look); for (let i = 0; i < K.length; i++) { const t = K[i], ex = t.x - x, ez = t.z - z, f = ex * dx + ez * dz; if (f < .3 || f > look + t.r) continue; const l = ex * dz - ez * dx; if (Math.abs(l) < .6 + t.r) s += (l > 0 ? -1 : 1) * 1.1 * (1 - f / (look + t.r)) } return s
  }
  /** 兩點之間擋住視線的樹有幾棵（大樹樹裙寬，算得寬一點） */
  between(x0: number, z0: number, x1: number, z1: number) { const dx = x1 - x0, dz = z1 - z0, L = hyp(dx, dz) || 1, ux = dx / L, uz = dz / L; let n = 0; const T = this.trees, K = this.rocks; for (let i = 0; i < T.length; i++) { const t = T[i], ex = t.x - x0, ez = t.z - z0, f = ex * ux + ez * uz; if (f < -5 || f > L + 1) continue; if (Math.abs(ex * uz - ez * ux) < (t.kind < 2 ? .5 + t.h * .16 : .6)) n++ } for (let i = 0; i < K.length; i++) { const r = K[i], ex = r.x - x0, ez = r.z - z0, f = ex * ux + ez * uz; if (f > 0 && f < L + 1 && Math.abs(ex * uz - ez * ux) < r.r) n++ } return n }
  /** 避風程度 0–1：上風側有樹或岩石 */
  shelter(x: number, z: number, w = U.uWind.value) { const L = hyp(w.x, w.z) || 1; let s = 0; for (let k = 1; k <= 3; k++) for (const t of this.grid.get(this.key(x - w.x / L * k * 5, z - w.z / L * k * 5)) || NONE) if (t.kind < 2) s += t.h / 45; const K = this.nearby(x, z); for (let i = 0; i < K.length; i++) { const k = K[i], ex = k.x - x, ez = k.z - z, f = -(ex * w.x + ez * w.z) / L, l = Math.abs(ex * w.z - ez * w.x) / L; if (f > 0 && f < k.r * 4 + 2 && l < k.r + .6) s += Math.min(1, k.r * .55) } return Math.min(1, s) }
  private async bakeShade() {
    const c = SPLAT_N / (HALF * 2); const add = (x: number, z: number, R: number, a: number) => { const i0 = (x + HALF) * c, j0 = (z + HALF) * c, r = R * c; for (let j = Math.floor(j0 - r); j <= j0 + r; j++) for (let i = Math.floor(i0 - r); i <= i0 + r; i++) { if (i < 0 || j < 0 || i >= SPLAT_N || j >= SPLAT_N) continue; const d = hyp(i + .5 - i0, j + .5 - j0) / r; if (d < 1) { const k = (j * SPLAT_N + i) * 4; splat[k] = Math.min(255, splat[k] + (1 - d * d) * a * 255) } } }
    let n = 0; for (const t of this.trees) { if (!(++n & 15)) await breathe(12); add(t.x, t.z, t.kind < 2 ? t.h * .20 + .8 : 1.3, t.kind < 2 ? .62 : .25) } STEX.needsUpdate = true
  }
  private makeRocks() {
    const list: { x: number; z: number; s: number; v: number }[] = []; const put = (x: number, z: number, s: number) => list.push({ x, z, s, v: Math.floor(rnd() * 3) })
    // 目標地點的避風岩與岩台，其餘隨機散在坡上與河岸
    put(190, 190, 4.6); put(182.5, 192.5, 3.4); put(197.5, 187, 3.0); put(-268, 30, 4.2); put(-258, 34, 2.4); put(-72, 346, 3.6); put(-62, 347, 2.9); put(162, 326, 3.8); put(172, 328, 3.0); put(-136, 116, 2.6)
    for (let i = 0; i < 520; i++) { const x = (rnd() - .5) * 860, z = (rnd() - .5) * 860, rd = riverDist(x, z); if (rd < 1.5 || fbm(x / 30 + 70, z / 30, 2) < .55) continue; if (list.some((q) => hyp(q.x - x, q.z - z) < 7) || hyp(x + 108, z - 236) < 62) continue; put(x, z, .35 + Math.pow(rnd(), 3) * 2.2) }
    { // 新區域的石頭用自己的亂數：谷口避風岩、谷裡的落石、高地露岩
      let s = 77; const R = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296), add = (x: number, z: number, k: number) => list.push({ x, z, s: k, v: Math.floor(R() * 3) }); for (let i = list.length - 1; i >= 0; i--) { const g = gorgeAt(list[i].x, list[i].z); if (g.D < g.w + 3) list.splice(i, 1) }
      { const e = gorgePt(GORGE_LEN - 26, -15), f = gorgePt(GORGE_LEN - 22, -18.5); add(e.x, e.z, 5.2); add(f.x, f.z, 3.8) } for (let q = 58; q < GORGE_LEN - 50; q += 15 + R() * 13) { const p = gorgePt(q, (R() - .5) * 13); add(p.x, p.z, .7 + R() * 1.1) }
      for (let i = 0; i < 46; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * TUNDRA.r * 1.05; if (d > 22) add(TUNDRA.x + Math.cos(a) * d, TUNDRA.z + Math.sin(a) * d, .3 + Math.pow(R(), 3) * 2) } }
    // 岩石：每一層雜訊都轉個角度再疊，才不會露出格子；高低同時拿來算起伏、裂縫與積雪
    const mat = patch(new THREE.MeshLambertMaterial(), { key: 'rock', fragHead: `const mat2 RT = mat2(.80, .60, -.60, .80); vec2 rkUV(vec3 p, vec3 n){ float w = smoothstep(.42, .58, abs(n.x) / max(abs(n.x) + abs(n.z), 1e-3)); return mix(vec2(p.x + p.z * .3, p.y * 1.15), vec2(p.z - p.x * .3 + 7.3, p.y * 1.15), step(.5, w)); }
        float rkH(vec2 u, float l){ vec2 a = RT * u, b = RT * a, c = RT * b; float s1 = textureLod(uNoise, a * vec2(.13, .19), l - 2.6).r, s2 = textureLod(uNoise, b * .31 + s1 * .22, l - 1.7).g, s3 = textureLod(uNoise, c * .83 + s2 * .12, l - .3).b, s4 = textureLod(uNoise, a.yx * 2.1, l + 1.).r; float cr = 1. - abs(2. * textureLod(uNoise, b * vec2(.11, .21) + s2 * .10, l - 2.7).b - 1.); return s1 * .42 + s2 * .30 + s3 * .19 + s4 * .09 - pow(cr, 22.) * .34; }`,
      frag: { map_fragment: `float kd = length(vWP - cameraPosition), kl = log2(kd * .0022 + 1e-3) + 8.; vec3 wn0 = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); vec2 ru = rkUV(vWP, wn0); float r1 = rkH(ru, kl), r2 = textureLod(uNoise, RT * ru * 5.7, kl + 2.5).g, h1 = clamp((r1 - .5) * 2.6 + .5, 0., 1.); vec3 rc = mix(vec3(.085, .085, .095), vec3(.33, .315, .30), h1) * (.80 + .40 * r2); rc = mix(rc, vec3(.36, .36, .27), smoothstep(.60, .74, textureLod(uNoise, ru * .43 + 3.1, kl - 1.2).r) * smoothstep(.42, .62, r2) * .55); float sn = smoothstep(.50, .66, wn0.y + (h1 - .5) * .42 + (r2 - .5) * .16) * (1. - uThaw.x); rc = mix(rc, mix(vec3(.075, .095, .028), vec3(.17, .19, .06), r2), smoothstep(.45, .85, wn0.y + (h1 - .5) * .7) * uThaw.x * .7); if(uSite.x==1.){
          float depth=dot(vec2(168.,318.)-vWP.xz,uSite.yz);
          float fissure=1.-smoothstep(.14,.24,r1);
          rc=mix(rc,vec3(.105,.141,.038)*(.5+r2),smoothstep(.34,.72,r2+.29*wn0.y)*.83);
          rc*=1.-.84*fissure;
          sn=smoothstep(.26,.61,wn0.y+(h1-.5)*.63)*(1.-uThaw.x*.55);
          float cavity=smoothstep(4.5,6.65,depth)*(1.-smoothstep(13.,14.,vWP.y));
          rc*=1.-.97*cavity;sn*=1.-cavity;
        }
        diffuseColor.rgb = mix(rc, vec3(.85, .885, .94), sn);`,
      normal_fragment_maps: `if (kd < 40. && sn < .98) { float e = .035; vec2 g = vec2(rkH(ru + vec2(e, 0.), kl) - r1, rkH(ru + vec2(0., e), kl) - r1) / e; vec3 tx = normalize(cross(vec3(0., 1., .01), wn0)); normal = normalize(normal - (viewMatrix * vec4(tx * g.x + cross(wn0, tx) * g.y, 0.)).xyz * .42 * (1. - sn)); }` } })
    for (let v = 0; v < 3; v++) { const L = list.filter((q) => q.v === v), G = rockGeo(v + 1), T = rim(G), m = new THREE.InstancedMesh(G, mat, L.length); const M = new THREE.Matrix4(), q = new THREE.Quaternion(); L.forEach((k, i) => { const ex = (rnd() - .5) * .3, yaw = rnd() * 6.28; q.setFromEuler(new THREE.Euler(ex, yaw, (rnd() - .5) * .3)); M.compose(V(k.x, height(k.x, k.z) + k.s * .12, k.z), q, V(k.s, k.s, k.s)); m.setMatrixAt(i, M); if (k.s > .5) this.rocks.push({ x: k.x, z: k.z, r: k.s * .86, s: k.s, yaw, rim: T }) }); m.receiveShadow = true; m.frustumCulled = false; m.renderOrder = -7; this.scene.add(m); this.rockM.push(m); const sh = new THREE.InstancedMesh(G, NO, 40); sh.castShadow = true; sh.frustumCulled = false; sh.count = 0; casters(this.scene).add(sh); this.castR.push(sh); this.rockL.push(L.map((k, i) => ({ x: k.x, y: height(k.x, k.z), z: k.z, s: k.s, d: 0, m: (m.instanceMatrix.array as Float32Array).slice(i * 16, i * 16 + 16) }))); m.count = 0 }
  }
  private makeGrass(tex: THREE.Texture) {
    const g = new GB(); for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI, c = Math.cos(a) * .5, s = Math.sin(a) * .5; const n = V(0, 1, 0); const A = g.v(V(-c, -.05, -s), n, 0, 0, 0), B = g.v(V(c, -.05, s), n, 1, 0, 0), C = g.v(V(-c, .95, -s), n, 0, 1, 1), D = g.v(V(c, .95, s), n, 1, 1, 1); g.i.push(A, B, C, B, D, C) }
    const m = patch(new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide, alphaTest: .35 }), { key: 'grass', vertHead: 'attribute vec2 aS;', vert: { begin_vertex: `#C\n { vec4 rt = instanceMatrix * vec4(0., 0., 0., 1.); float w = length(uWind.xz); transformed.xz += (uWind.xz / max(w, .1)) * aS.x * min(w, 14.) * .022 * (.7 + .5 * sin(uTime * 3.4 + rt.x * .8 + rt.z) + .25 * sin(uTime * 9. + rt.x * 3.)); }` }, frag: { normal_fragment_begin: 'vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); ', map_fragment: '#C\n diffuseColor.a *= 1.3; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .86, .93), smoothstep(.35, .0, vMapUv.y) * .7 * (1. - uThaw.x));' } })
    this.grass = new THREE.InstancedMesh(g.geo(), m, 420); this.grass.frustumCulled = false; this.grass.count = 0; this.scene.add(this.grass)
  }
  // 只儲存鄰近格子的固定雜訊結果。鏡頭小幅移動時，仍按原順序測試圓形邊界。
  private grassCells = new Float64Array(64*64*5).fill(NaN)
  private fillGrass(cx: number, cz: number) { // 以格點雜湊決定位置，走回來還在原地
    const S = 1.9, R = Math.round(17 * this.density), M = GM, q = GQ; let n = 0; const gi = Math.floor(cx / S), gj = Math.floor(cz / S)
    const cache = this.grassCells
    for (let j = -R; j <= R && n < 420; j++) for (let i = -R; i <= R && n < 420; i++) {
      const a = gi+i, b = gj+j, k = ((a&63) + (b&63)*64)*5, id = a*65536+b
      if (cache[k] !== id) {
        cache[k] = id; cache[k+3] = -1
        const h2 = vnoise(a*1.7+90.5, b*1.7+33.5)
        if (h2 < .46) continue
        const h1 = vnoise(a*.73+.5, b*.73+.5), x = (a+h1)*S, z = (b+h2)*S
        if (fbm(x/17+200,z/17,2) < .62 || riverDist(x,z) < 1.2) continue
        cache[k+1] = x; cache[k+2] = z; cache[k+3] = h1; cache[k+4] = h2
      }
      const h1 = cache[k+3]
      if (h1 < 0) continue
      const x = cache[k+1], z = cache[k+2], s = .20+h1*.34
      if (hyp(x-cx,z-cz) > R*S) continue
      q.setFromAxisAngle(GY,h1*40)
      M.compose(GP.set(x,height(x,z)-.04,z),q,GS.set(s,s*(.8+cache[k+4]*.5),s))
      this.grass.setMatrixAt(n++,M)
    }
    send(this.grass, n)
  }
  update(dt: number, cam: THREE.PerspectiveCamera, fr: THREE.Frustum) {
    this.timer -= dt; const c = cam.position; if (this.timer > 0 && c.distanceToSquared(this.last) < 4) return; this.timer = .22; if (hyp(c.x - this.last.x, c.z - this.last.z) > 1.5 || this.last.x > 1e8) this.fillGrass(c.x, c.z); this.last.copy(c)
    const { near, mid, far, shadow } = this.dist, seen = this.seen, R = Math.max(mid, shadow), wide = 1.12; seen.length = 0; this.uLod.value.set(c.x, c.z, mid, far)
    const n = CNT.fill(0); for (const t of this.trees) {
      const x = t.x - c.x, z = t.z - c.z, d2 = x * x + z * z; if (d2 > R * R || this.masked.has(t)) continue; const d = Math.sqrt(d2)
      if (d < shadow) this.put(this.cast[t.kind], n, t.kind, t); if (d >= mid) continue; SP.center.set(t.x, t.y + t.h * .5, t.z); SP.radius = t.h * .62 * wide + d * .06; if (!fr.intersectsSphere(SP)) continue; const e = (this.pool[seen.length] ||= { t, d }); e.t = t; e.d = d; seen.push(e)   // 半徑多留一點：下一次更新前鏡頭還會轉
    }
    seen.sort((a, b) => a.d - b.d)   // 由近到遠畫：被前面擋住的樹不必著色
    for (const { t, d } of seen) if (d < near) this.put(this.near[t.kind], n, 3 + t.kind, t); else this.put(this.mid[t.kind], n, 6 + t.kind, t)
    for (let k = 0; k < 3; k++) { send(this.cast[k], n[k]); send(this.near[k], n[3 + k]); send(this.mid[k], n[6 + k])
      const m = this.rockM[k], q = this.castR[k], A = m.instanceMatrix.array as Float32Array, B = q.instanceMatrix.array as Float32Array; let i = 0, j = 0; for (const r of this.rockL[k]) { const d = (r.d = hyp(r.x - c.x, r.z - c.z)); if (d < shadow + r.s && j < 40) B.set(r.m, j++ * 16); if (d > r.s * 190 + 20) continue; SP.center.set(r.x, r.y, r.z); SP.radius = r.s * 1.5 + d * .06; if (fr.intersectsSphere(SP)) A.set(r.m, i++ * 16) } send(m, i); send(q, j) }
  }
  private put(I: THREE.InstancedMesh, n: Uint16Array, k: number, t: Tree) { if (n[k] >= I.instanceMatrix.count) return; QT.setFromAxisAngle(UP, t.yaw); I.setMatrixAt(n[k]++, M4.compose(P3.set(t.x, t.y, t.z), QT, S3.set(t.s, t.s, t.s))) }
}
const CNT = new Uint16Array(9)
const GM = new THREE.Matrix4(), GQ = new THREE.Quaternion(), GY = new THREE.Vector3(0, 1, 0), GP = new THREE.Vector3(), GS = new THREE.Vector3()   // 鋪草用的暫存
