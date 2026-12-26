import * as THREE from 'three'
import { patch, U } from './shared'
import { height, normalAt, riverDist, fbm, vnoise, PLACES, DEEP, splat, SPLAT_N, HALF, STEX, bakeSplat, breathe, rnd, CROSS_Z, heightOld, dropOld, gorgeAt, GORGE_LEN, gorgePt, TUNDRA } from './field'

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
function rockGeo(sd: number) {
  const g = new THREE.IcosahedronGeometry(1, 3); const p = g.attributes.position; const o = sd * 7.3
  for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)); const f = .62 + .62 * fbm(v.x * 1.1 + o + v.y, v.z * 1.1 + o - v.y * .7, 3) + .10 * vnoise(v.x * 5 + o, v.z * 5 + v.y * 4); const fl = Math.min(1, Math.abs(v.x * .6 + v.z * .8) > .72 ? .86 : 1); v.multiplyScalar(f * fl); v.y *= .72; p.setXYZ(i, v.x, v.y, v.z) }
  const m = new Map<string, THREE.Vector3>(); g.computeVertexNormals(); const n = g.attributes.normal; const key = (i: number) => `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`
  for (let i = 0; i < p.count; i++) { const k = key(i); const v = m.get(k) || V(); v.x += n.getX(i); v.y += n.getY(i); v.z += n.getZ(i); m.set(k, v) } for (let i = 0; i < p.count; i++) { const v = m.get(key(i))!.clone().normalize(); n.setXYZ(i, v.x, v.y, v.z) }
  return g
}
/** 石頭貼地那一圈的真正半徑（48 個方向），碰撞和鏡頭都看它：外形比圓胖得多，用圓會把狼和鏡頭放進石頭裡 */
const RIM = 48; function rim(g: THREE.BufferGeometry) { const p = g.attributes.position, t = new Float32Array(RIM); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (y < -.3 || y > .34) continue; const a = Math.round((Math.atan2(x, z) / 6.28318 + 1) * RIM) % RIM, d = Math.hypot(x, z); for (const k of [a, (a + 1) % RIM, (a + RIM - 1) % RIM]) t[k] = Math.max(t[k], d * (k === a ? 1 : .97)) } return t }
export type Rock = { x: number; z: number; r: number; s?: number; yaw?: number; rim?: Float32Array }
/** 石頭朝 (dx,dz) 那一側有多寬 */
const wide = (k: Rock, dx: number, dz: number) => k.rim ? k.rim[Math.round(((Math.atan2(dx, dz) - k.yaw!) / 6.28318 + 3) * RIM) % RIM] * k.s! : k.r

const SWAY = `{ vec4 rt = instanceMatrix * vec4(0., 0., 0., 1.); float w = length(uWind.xz); vec2 wd = uWind.xz / max(w, .01); float ph = dot(rt.xz, wd) * .11; float g = sin(uTime * 1.15 - ph) * .5 + sin(uTime * 2.7 - ph * 2.3 + rt.x) * .25 + .55; float a = aS.x * (min(w, 16.) * .0011 * g + uShake.z * smoothstep(uShake.w, uShake.w * .4, length(rt.xz - uShake.xy)) * .19 * sin(uTime * 13.)); float fl = aS.x * sin(uTime * 7. + position.x * 40. + position.z * 31. + rt.z) * min(w, 16.) * .00028; mat3 im = mat3(instanceMatrix); vec3 lw = vec3(wd.x, 0., wd.y) * im / dot(im[1], im[1]) * length(im[1]); transformed += lw * a + vec3(fl, fl * .6, fl); }`

export class Forest {
  trees: Tree[] = []; grid = new Map<number, Tree[]>(); rocks: Rock[] = []
  private near: THREE.InstancedMesh[] = []; private mid: THREE.InstancedMesh[] = []; private far: THREE.InstancedMesh[] = []; private rockM: THREE.InstancedMesh[] = []; private grass!: THREE.InstancedMesh; private timer = 0; private sorted: Tree[] = []
  dist = { near: 34, mid: 95, far: 420, shadow: 40 }; density = 1; private last = V(1e9, 0, 0); private casters: THREE.InstancedMesh[] = []
  constructor(private scene: THREE.Scene, private r: THREE.WebGLRenderer) {}
  /** 分段種樹，段與段之間讓出畫面 */
  async plant(tex: Record<string, THREE.Texture>) {
    const r = this.r, scene = this.scene; await this.scatter(); await bakeSplat(); await this.bakeShade()
    const aa = !!r.getContextAttributes()?.antialias; const leaf = (map: THREE.Texture, bark: THREE.Texture, key: string, snowTrunk: number) => patch(new THREE.MeshStandardMaterial({ map, roughness: .86, side: THREE.DoubleSide, alphaTest: key === 'birch' ? 0 : .42 }), {
      key, uniforms: { uBark: { value: bark } }, vertHead: 'attribute vec2 aS; varying float vK, vCut, vBare; uniform vec4 uBare[3];', vert: { begin_vertex: `#C\n vK = aS.y; ${SWAY} vBare = 0.; for (int i = 0; i < 3; i++) vBare = max(vBare, uBare[i].z * step(length(instanceMatrix[3].xz - uBare[i].xy), .5));
        { vec2 q = instanceMatrix[3].xz - cameraPosition.xz; vCut = smoothstep(1.3, 2.3, length(q)); for (int i = 0; i < 2; i++) { vec2 ax = (i == 0 ? uFocus.xz : uFocus2.xz) - cameraPosition.xz; float L = max(length(ax), .01), al = dot(q, ax / L); if (al > -.6 && al < L - .3) vCut = min(vCut, smoothstep(.75, 1.35, length(q - ax / L * al))); } }   // 樹幹擋在視線上：整棵退掉，不留浮在空中的枝葉` }, fragHead: 'uniform sampler2D uBark; varying float vK, vCut, vBare;',
      frag: { map_fragment: `{ vec3 q = vWP - cameraPosition; float cut = 1.; for (int i = 0; i < 2; i++) { vec3 ax = (i == 0 ? uFocus : uFocus2) + vec3(0., .7, 0.) - cameraPosition; float L = length(ax), al = dot(q, ax / L), pr = length(q - ax / L * al); if (al < L - .4 && al > -1.) cut = min(cut, smoothstep(1.2, 1.4, pr - al * .10)); } cut = min(min(cut, smoothstep(3.0, 3.35, length(q))), vCut); if (cut < .98 && (vK > .5 ? clamp((texture2D(uNoise, vWP.xy * .7 + vWP.z).r - .5) * 2. + .5, .02, .98) : max(.02, vMapUv.x * .7 + (texture2D(uNoise, vMapUv * vec2(3.1, 1.3)).r - .5) * .7 + .15)) > cut * cut) discard; }   // 鏡頭到頭狼之間保持視線
        if (vK > .5) { vec4 b = texture2D(uBark, vMapUv); vec3 wn0 = normalize((vec4(vNormal, 0.) * viewMatrix).xyz); float side = smoothstep(.35, .85, dot(wn0, normalize(vec3(-uWind.x, .35, -uWind.z))) + (texture2D(uNoise, vMapUv * vec2(.3, .12)).r - .5) * 1.1); diffuseColor = vec4(mix(b.rgb * b.rgb * 1.3, vec3(.82, .87, .94), side * ${snowTrunk.toFixed(2)}), 1.); }
        else { vec2 nj = (texture2D(uNoise, vMapUv * vec2(26., 7.)).rg - .5) * .016 * (1. - clamp(log2(max(length(dFdx(vMapUv)), length(dFdy(vMapUv))) * 700.) + 1., 0., 1.)); vec4 t = texture2D(map, vMapUv + nj); diffuseColor.a = ${key === 'birch' ? `t.a; float lm = clamp(log2(max(length(dFdx(vMapUv)), length(dFdy(vMapUv))) * 512.) * .5, 0., 1.); ${aa ? 'if (t.a < .06) discard; diffuseColor.a = mix(smoothstep(.2, .6, t.a), t.a * 1.15, lm);' : 'if (t.a < mix(.42, .06 + .5 * clamp((texture2D(uNoise, vMapUv * vec2(3., 19.) + vWP.xz * .05).r - .5) * 2.2 + .5, 0., 1.), lm)) discard; diffuseColor.a = 1.;'}` : 't.a * 1.25;'} diffuseColor.rgb = max(t.rgb, vec3(.030, .048, .040)) * (.62 + .38 * smoothstep(.0, .45, vMapUv.x)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.022, .055, .038) * (.35 + dot(diffuseColor.rgb, vec3(1.1))), vBare * .9); }`,
        normal_fragment_begin: `vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`,
        lights_fragment_end: `#C\n { vec3 Ld = normalize((viewMatrix * vec4(uSunDir, 0.)).xyz), Vd = normalize(vViewPosition); reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * pow(max(dot(-Vd, Ld), 0.), 3.) * .30 * (1. - vK); }` } })
    const ms = leaf(tex.spruce, tex.bark, 'spruce', .85), mb = leaf(tex.twigs, tex.birch, 'birch', .55); mb.alphaToCoverage = aa; const ks = [ms, ms, mb], cnt = (k: number) => this.trees.filter((t) => t.kind === k).length
    const depth = (map: THREE.Texture) => { const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: .4, side: THREE.DoubleSide }); d.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aS; varying float vK;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK = aS.y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK;').replace('#include <map_fragment>', 'if (vK < .5) diffuseColor.a = texture2D(map, vMapUv).a * 1.25;') }; return d }
    const ds = depth(tex.spruce), db = depth(tex.twigs)
    for (let k = 0; k < 3; k++) {
      const G0 = k < 2 ? spruceGeo(0, 11 + k * 37) : birchGeo(0, 5), G1 = k < 2 ? spruceGeo(1, 11 + k * 37) : birchGeo(1, 5), n = cnt(k)
      const a = new THREE.InstancedMesh(G0, ks[k], Math.min(n, 160)), b = new THREE.InstancedMesh(G1, ks[k], Math.min(n, 700)); a.castShadow = b.castShadow = true; a.customDepthMaterial = b.customDepthMaterial = k < 2 ? ds : db; a.receiveShadow = true; b.receiveShadow = true
      for (const m of [a, b]) { m.frustumCulled = false; m.count = 0; scene.add(m); m.onBeforeShadow = () => { m.userData.n = m.count; m.count = m.userData.cast || 0 }; m.onAfterShadow = () => { m.count = m.userData.n } } this.near.push(a); this.mid.push(b)
      const imp = (await breathe(0), await this.impostor(G0, ks[k], k)), c = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).translate(0, .5, 0), imp, n); c.frustumCulled = false; c.count = 0; scene.add(c); this.far.push(c); await breathe()
    }
    await breathe(0); this.makeRocks(); await breathe(0); this.makeGrass(tex.grass); return this
  }
  /** 把整棵樹拍成遠景看板（顏色＋法線），光照仍即時計算 */
  private async impostor(g: THREE.BufferGeometry, m: THREE.MeshStandardMaterial, k: number) {
    const W = 256, H = 512, hw = k < 2 ? .27 : .32; const mk = (mode: number) => {
      const rt = new THREE.WebGLRenderTarget(W, H, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); const s = new THREE.Scene(), c = new THREE.OrthographicCamera(-hw, hw, 1.0, -.0, -2, 2)
      const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { map: { value: m.map }, bk: { value: k < 2 ? null : null } }, vertexShader: 'attribute vec2 aS; varying vec2 u; varying vec3 n; varying float k; void main(){ u = uv; n = normal; k = aS.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: `uniform sampler2D map; varying vec2 u; varying vec3 n; varying float k; void main(){ vec4 t = k > .5 ? vec4(${k < 2 ? '.10,.075,.06' : '.60,.58,.56'}, 1.) : texture2D(map, u); if (t.a < .35) discard; vec3 N = normalize(n); ${mode ? 'gl_FragColor = vec4(N * .5 + .5, 1.);' : 'gl_FragColor = vec4(t.rgb * (k > .5 ? 1. : .62 + .38 * smoothstep(0., .45, u.x)), 1.);'} }` })
      s.add(new THREE.Mesh(g, mat)); const o = this.r.getRenderTarget(); this.r.setRenderTarget(rt); this.r.setClearColor(mode ? 0x8080ff : (k < 2 ? 0x8a99a8 : 0x4c4440), 0); this.r.clear(); this.r.render(s, c); this.r.setRenderTarget(o); return rt.texture
    }
    const col = mk(0); await breathe(8); const nor = mk(1), aa = !!this.r.getContextAttributes()?.antialias
    return patch(new THREE.MeshStandardMaterial({ roughness: .9, side: THREE.DoubleSide, alphaToCoverage: k === 2 && aa }), { key: 'imp', uniforms: { uC: { value: col }, uN: { value: nor } },
      vertHead: 'varying vec2 vQ; varying mat3 vB;', fragHead: 'uniform sampler2D uC, uN; varying vec2 vQ; varying mat3 vB;',
      vert: { begin_vertex: `vec3 c0 = instanceMatrix[3].xyz; float S = length(instanceMatrix[1].xyz); vec3 vd = cameraPosition - c0; vd.y = 0.; vd = normalize(vd); vec3 rt = vec3(vd.z, 0., -vd.x); float fl = instanceMatrix[0].x < 0. ? -1. : 1.; vQ = uv; if (fl < 0.) vQ.x = 1. - vQ.x; vB = mat3(rt * fl, vec3(0., 1., 0.), vd); vec3 transformed = vec3(0.);`,
        project_vertex: `vec4 mvPosition = viewMatrix * vec4(c0 + rt * position.x * S * ${(hw * 2).toFixed(3)} + vec3(0., position.y * S, 0.), 1.); gl_Position = projectionMatrix * mvPosition; vec4 worldPosition = vec4(c0 + vec3(0., position.y * S * .6, 0.), 1.); transformed = vec3(0.);`, worldpos_vertex: '' },
      frag: { map_fragment: `vec4 t = texture2D(uC, vQ); float mip = clamp(length(fwidth(vQ)) * 90., 0., 1.); ${k < 2 ? 'if (t.a < mix(.42, .30, mip)) discard;' : aa ? 'if (t.a < .06) discard; diffuseColor.a = t.a;' : 'if (t.a < .08 + .5 * clamp((texture2D(uNoise, vQ * vec2(9., 7.) + vB[2].xz).r - .5) * 2.2 + .5, 0., 1.)) discard;'} diffuseColor.rgb = ${k < 2 ? 't.rgb' : 't.rgb / max(t.a, .4) * 2.1'};`,
        normal_fragment_begin: `vec3 tn = texture2D(uN, vQ).rgb * 2. - 1.; vec3 normal = normalize((viewMatrix * vec4(vB * normalize(tn + vec3(0., 0., .35)), 0.)).xyz); vec3 nonPerturbedNormal = normal;` } })
  }
  private async scatter() {
    const clear = (x: number, z: number) => { // 空地、路徑與河邊不長樹
      const c: [number, number, number][] = [[-208, -150, 15], [-150, -66, 9], [-262, 22, 12], [-128, 104, 17], [-108, 236, 66], [-66, 338, 13], [168, 318, 16], [186, 176, 25], [-150, 275, 48], [-50, 205, 44]]
      for (const [a, b, r] of c) if (Math.hypot(x - a, z - b) < r * (.8 + .4 * vnoise(x / 7, z / 7))) return false
      for (const [a, b, r] of DEEP) if (Math.hypot(x - a, z - b) < r * .7) return false
      return !(Math.abs(z - CROSS_Z) < 26 && riverDist(x, z) < 34)
    }
    const step = 5.4
    for (let z = -HALF + 20; z < HALF - 20; z += step, await breathe(12)) for (let x = -HALF + 20; x < HALF - 20; x += step) {
      const px = x + (rnd() - .5) * step * 1.7, pz = z + (rnd() - .5) * step * 1.7, rd = riverDist(px, pz); if (rd < 5) continue
      const d = fbm(px / 62 + 11, pz / 62 + 4, 3), e = Math.hypot(px * .95, pz); let p = THREE.MathUtils.smoothstep(d, .47, .64) * .74 + .025; if (e > 330) p = Math.max(p, .5) * (1 - THREE.MathUtils.smoothstep(heightOld(px, pz), 55, 95)); if (!clear(px, pz) || rnd() > p) continue
      const birch = fbm(px / 40 + 50, pz / 40, 2) > .60 && rd < 90; const young = rnd() < .22; const h = birch ? 6 + rnd() * 5 : young ? 2 + rnd() * 3.2 : 8.5 + rnd() * 8.5
      const T = { x: px, z: pz, y: height(px, pz) - .12, h, s: h, yaw: rnd() * 6.28, kind: birch ? 2 : rnd() < .5 ? 0 : 1, r: Math.max(.12, h * .017) }
      { const g = gorgeAt(px, pz); if (g.D < g.w + 13 && g.s < GORGE_LEN - 6 || g.D < 17) continue; const q = Math.hypot(px - TUNDRA.x, pz - TUNDRA.z) / TUNDRA.r; if (q < 1.22 && (q < .86 || h > 5)) continue; if (Math.hypot(px + 150, pz + 282) < 34 * (.7 + .6 * vnoise(px / 9, pz / 9)) || Math.hypot(px + 92, pz - 22) < 30 * (.7 + .6 * vnoise(px / 9, pz / 9))) continue }   // 新區域：亂數照抽，只是不種
      this.trees.push(T)
    }
    dropOld(); await breathe(0); for (const t of this.trees) { const k = this.key(t.x, t.z); (this.grid.get(k) || this.grid.set(k, []).get(k)!).push(t) }
  }
  private key(x: number, z: number) { return Math.floor((x + HALF) / 8) * 1000 + Math.floor((z + HALF) / 8) }
  /** 圓形碰撞：把點推離樹幹與岩石 */
  collide(p: THREE.Vector3, r: number) {
    let hit = false; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const t of this.grid.get(this.key(p.x + a * 8, p.z + b * 8)) || []) { const dx = p.x - t.x, dz = p.z - t.z, m = r + t.r, d = Math.hypot(dx, dz); if (d < m && d > 1e-4) { p.x = t.x + dx / d * m; p.z = t.z + dz / d * m; hit = true } }
    for (const k of this.rocks) { const dx = p.x - k.x, dz = p.z - k.z; if (Math.abs(dx) > r + k.r * 1.7 || Math.abs(dz) > r + k.r * 1.7) continue; const m = r + (k.rim ? wide(k, dx, dz) * .95 : k.r * .82), d = Math.hypot(dx, dz); if (d < m && d > 1e-4) { p.x = k.x + dx / d * m; p.z = k.z + dz / d * m; hit = true } } return hit
  }
  /** 從 (x,y,z) 往鏡頭方向看出去，碰到石頭前能走多遠（0–1） */
  sight(x: number, y: number, z: number, dx: number, dy: number, dz: number, min: number) {
    const D = Math.hypot(dx, dz); let k = 1; for (const q of this.rocks) { const ox = q.x - x, oz = q.z - z, R = q.r * 1.7; if (Math.hypot(ox, oz) > D + R || ox * dx + oz * dz < 0) continue; const s = q.s || q.r, cy = height(q.x, q.z) + s * .12
      for (let i = 1; i <= 12; i++) { const t = i / 12; if (t >= k) break; const px = x + dx * t - q.x, pz = z + dz * t - q.z, v = (y + dy * t - cy) / (s * .95); if (v < 1 && Math.hypot(px, pz) < wide(q, px, pz) * Math.sqrt(1 - Math.max(0, v) ** 2) + .22) { k = Math.max(min, t - .09); break } } }
    return k
  }
  /** 前方有樹就偏一點（給 AI 用） */
  avoid(x: number, z: number, dx: number, dz: number, look: number) {
    let s = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const t of this.grid.get(this.key(x + dx * look * .6 + a * 8, z + dz * look * .6 + b * 8)) || []) { const ex = t.x - x, ez = t.z - z, f = ex * dx + ez * dz; if (f < .3 || f > look) continue; const l = ex * dz - ez * dx; if (Math.abs(l) < .75 + t.r) s += (l > 0 ? -1 : 1) * (1 - f / look) * (1 - Math.abs(l) / (.76 + t.r) * .5) }
    for (const t of this.rocks) { const ex = t.x - x, ez = t.z - z, f = ex * dx + ez * dz; if (f < .3 || f > look + t.r) continue; const l = ex * dz - ez * dx; if (Math.abs(l) < .6 + t.r) s += (l > 0 ? -1 : 1) * 1.1 * (1 - f / (look + t.r)) } return s
  }
  /** 兩點之間擋住視線的樹有幾棵（大樹樹裙寬，算得寬一點） */
  between(x0: number, z0: number, x1: number, z1: number) { const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L; let n = 0; for (const t of this.trees) { const ex = t.x - x0, ez = t.z - z0, f = ex * ux + ez * uz; if (f < -5 || f > L + 1) continue; if (Math.abs(ex * uz - ez * ux) < (t.kind < 2 ? .5 + t.h * .16 : .6)) n++ } for (const r of this.rocks) { const ex = r.x - x0, ez = r.z - z0, f = ex * ux + ez * uz; if (f > 0 && f < L + 1 && Math.abs(ex * uz - ez * ux) < r.r) n++ } return n }
  /** 避風程度 0–1：上風側有樹或岩石 */
  shelter(x: number, z: number) { const w = U.uWind.value, L = Math.hypot(w.x, w.z) || 1; let s = 0; for (let k = 1; k <= 3; k++) for (const t of this.grid.get(this.key(x - w.x / L * k * 5, z - w.z / L * k * 5)) || []) if (t.kind < 2) s += t.h / 45; for (const k of this.rocks) { const ex = k.x - x, ez = k.z - z, f = -(ex * w.x + ez * w.z) / L, l = Math.abs(ex * w.z - ez * w.x) / L; if (f > 0 && f < k.r * 4 + 2 && l < k.r + .6) s += Math.min(1, k.r * .55) } return Math.min(1, s) }
  private async bakeShade() {
    const c = SPLAT_N / (HALF * 2); const add = (x: number, z: number, R: number, a: number) => { const i0 = (x + HALF) * c, j0 = (z + HALF) * c, r = R * c; for (let j = Math.floor(j0 - r); j <= j0 + r; j++) for (let i = Math.floor(i0 - r); i <= i0 + r; i++) { if (i < 0 || j < 0 || i >= SPLAT_N || j >= SPLAT_N) continue; const d = Math.hypot(i + .5 - i0, j + .5 - j0) / r; if (d < 1) { const k = (j * SPLAT_N + i) * 4; splat[k] = Math.min(255, splat[k] + (1 - d * d) * a * 255) } } }
    let n = 0; for (const t of this.trees) { if (!(++n & 15)) await breathe(12); add(t.x, t.z, t.kind < 2 ? t.h * .20 + .8 : 1.3, t.kind < 2 ? .62 : .25) } STEX.needsUpdate = true
  }
  private makeRocks() {
    const list: { x: number; z: number; s: number; v: number }[] = []; const put = (x: number, z: number, s: number) => list.push({ x, z, s, v: Math.floor(rnd() * 3) })
    // 目標地點的避風岩與岩台，其餘隨機散在坡上與河岸
    put(190, 190, 4.6); put(182.5, 192.5, 3.4); put(197.5, 187, 3.0); put(-268, 30, 4.2); put(-258, 34, 2.4); put(-72, 346, 3.6); put(-62, 347, 2.9); put(162, 326, 3.8); put(172, 328, 3.0); put(-136, 116, 2.6)
    for (let i = 0; i < 520; i++) { const x = (rnd() - .5) * 860, z = (rnd() - .5) * 860, rd = riverDist(x, z); if (rd < 1.5 || fbm(x / 30 + 70, z / 30, 2) < .55) continue; if (list.some((q) => Math.hypot(q.x - x, q.z - z) < 7) || Math.hypot(x + 108, z - 236) < 62) continue; put(x, z, .35 + Math.pow(rnd(), 3) * 2.2) }
    { // 新區域的石頭用自己的亂數：谷口避風岩、谷裡的落石、高地露岩
      let s = 77; const R = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296), add = (x: number, z: number, k: number) => list.push({ x, z, s: k, v: Math.floor(R() * 3) }); for (let i = list.length - 1; i >= 0; i--) { const g = gorgeAt(list[i].x, list[i].z); if (g.D < g.w + 3) list.splice(i, 1) }
      { const e = gorgePt(GORGE_LEN - 26, -15), f = gorgePt(GORGE_LEN - 22, -18.5); add(e.x, e.z, 5.2); add(f.x, f.z, 3.8) } for (let q = 58; q < GORGE_LEN - 50; q += 15 + R() * 13) { const p = gorgePt(q, (R() - .5) * 13); add(p.x, p.z, .7 + R() * 1.1) }
      for (let i = 0; i < 46; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * TUNDRA.r * 1.05; if (d > 22) add(TUNDRA.x + Math.cos(a) * d, TUNDRA.z + Math.sin(a) * d, .3 + Math.pow(R(), 3) * 2) } }
    // 岩石：每一層雜訊都轉個角度再疊，才不會露出格子；高低同時拿來算起伏、裂縫與積雪
    const mat = patch(new THREE.MeshStandardMaterial({ roughness: .92 }), { key: 'rock', fragHead: `const mat2 RT = mat2(.80, .60, -.60, .80); vec2 rkUV(vec3 p, vec3 n){ float w = smoothstep(.42, .58, abs(n.x) / max(abs(n.x) + abs(n.z), 1e-3)); return mix(vec2(p.x + p.z * .3, p.y * 1.15), vec2(p.z - p.x * .3 + 7.3, p.y * 1.15), step(.5, w)); }
        float rkH(vec2 u){ vec2 a = RT * u, b = RT * a, c = RT * b; float s1 = texture2D(uNoise, a * vec2(.13, .19)).r, s2 = texture2D(uNoise, b * .31 + s1 * .22).g, s3 = texture2D(uNoise, c * .83 + s2 * .12).b, s4 = texture2D(uNoise, a.yx * 2.1).r; float cr = 1. - abs(2. * texture2D(uNoise, b * vec2(.11, .21) + s2 * .10).b - 1.); return s1 * .42 + s2 * .30 + s3 * .19 + s4 * .09 - pow(cr, 22.) * .34; }`,
      frag: { map_fragment: `vec3 wn0 = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz); vec2 ru = rkUV(vWP, wn0); float r1 = rkH(ru), r2 = texture2D(uNoise, RT * ru * 5.7).g, h1 = clamp((r1 - .5) * 2.6 + .5, 0., 1.); vec3 rc = mix(vec3(.085, .085, .095), vec3(.33, .315, .30), h1) * (.80 + .40 * r2); rc = mix(rc, vec3(.36, .36, .27), smoothstep(.60, .74, texture2D(uNoise, ru * .43 + 3.1).r) * smoothstep(.42, .62, r2) * .55); float sn = smoothstep(.50, .66, wn0.y + (h1 - .5) * .42 + (r2 - .5) * .16); diffuseColor.rgb = mix(rc, vec3(.85, .885, .94), sn);`,
      normal_fragment_maps: `{ float e = .035; vec2 g = vec2(rkH(ru + vec2(e, 0.)) - r1, rkH(ru + vec2(0., e)) - r1) / e; vec3 tx = normalize(cross(vec3(0., 1., .01), wn0)); normal = normalize(normal - (viewMatrix * vec4(tx * g.x + cross(wn0, tx) * g.y, 0.)).xyz * .42 * (1. - sn)); }` } })
    for (let v = 0; v < 3; v++) { const L = list.filter((q) => q.v === v), G = rockGeo(v + 1), T = rim(G), m = new THREE.InstancedMesh(G, mat, L.length); const M = new THREE.Matrix4(), q = new THREE.Quaternion(); L.forEach((k, i) => { const ex = (rnd() - .5) * .3, yaw = rnd() * 6.28; q.setFromEuler(new THREE.Euler(ex, yaw, (rnd() - .5) * .3)); M.compose(V(k.x, height(k.x, k.z) + k.s * .12, k.z), q, V(k.s, k.s, k.s)); m.setMatrixAt(i, M); if (k.s > .5) this.rocks.push({ x: k.x, z: k.z, r: k.s * .86, s: k.s, yaw, rim: T }) }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.scene.add(m); this.rockM.push(m) }
  }
  private makeGrass(tex: THREE.Texture) {
    const g = new GB(); for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI, c = Math.cos(a) * .5, s = Math.sin(a) * .5; const n = V(0, 1, 0); const A = g.v(V(-c, -.05, -s), n, 0, 0, 0), B = g.v(V(c, -.05, s), n, 1, 0, 0), C = g.v(V(-c, .95, -s), n, 0, 1, 1), D = g.v(V(c, .95, s), n, 1, 1, 1); g.i.push(A, B, C, B, D, C) }
    const m = patch(new THREE.MeshStandardMaterial({ map: tex, roughness: .9, side: THREE.DoubleSide, alphaTest: .35 }), { key: 'grass', vertHead: 'attribute vec2 aS;', vert: { begin_vertex: `#C\n { vec4 rt = instanceMatrix * vec4(0., 0., 0., 1.); float w = length(uWind.xz); transformed.xz += (uWind.xz / max(w, .1)) * aS.x * min(w, 14.) * .022 * (.7 + .5 * sin(uTime * 3.4 + rt.x * .8 + rt.z) + .25 * sin(uTime * 9. + rt.x * 3.)); }` }, frag: { normal_fragment_begin: 'vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); vec3 nonPerturbedNormal = normal;', map_fragment: '#C\n diffuseColor.a *= 1.3; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .86, .93), smoothstep(.35, .0, vMapUv.y) * .7);' } })
    this.grass = new THREE.InstancedMesh(g.geo(), m, 420); this.grass.frustumCulled = false; this.grass.count = 0; this.scene.add(this.grass)
  }
  private fillGrass(cx: number, cz: number) { // 以格點雜湊決定位置，走回來還在原地
    const S = 1.9, R = Math.round(17 * this.density), M = new THREE.Matrix4(), q = new THREE.Quaternion(); let n = 0; const gi = Math.floor(cx / S), gj = Math.floor(cz / S)
    for (let j = -R; j <= R && n < 420; j++) for (let i = -R; i <= R && n < 420; i++) { const a = gi + i, b = gj + j; const h1 = vnoise(a * .73 + .5, b * .73 + .5), h2 = vnoise(a * 1.7 + 90.5, b * 1.7 + 33.5); const x = (a + h1) * S, z = (b + h2) * S; const c = fbm(x / 17 + 200, z / 17, 2); if (c < .62 || h2 < .46 || Math.hypot(x - cx, z - cz) > R * S) continue; const rd = riverDist(x, z); if (rd < 1.2) continue; const s = .20 + h1 * .34; q.setFromAxisAngle(V(0, 1, 0), h1 * 40); M.compose(V(x, height(x, z) - .04, z), q, V(s, s * (.8 + h2 * .5), s)); this.grass.setMatrixAt(n++, M) }
    this.grass.count = n; this.grass.instanceMatrix.needsUpdate = true
  }
  update(dt: number, cam: THREE.PerspectiveCamera, fr: THREE.Frustum) {
    this.timer -= dt; const c = cam.position; if (this.timer > 0 && c.distanceToSquared(this.last) < 4) return; this.timer = .22; if (Math.hypot(c.x - this.last.x, c.z - this.last.z) > 1.5 || this.last.x > 1e8) this.fillGrass(c.x, c.z); this.last.copy(c)
    const N = [0, 0, 0], M = [0, 0, 0], F = [0, 0, 0], m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = V(0, 1, 0), p = V(), s = V(), sph = new THREE.Sphere(); const { near, mid, far } = this.dist
    const push = (I: THREE.InstancedMesh, n: number[], k: number, t: Tree, flip = false) => { if (n[k] >= I.instanceMatrix.count) return; if (flip) { m.makeScale(t.yaw > 3.14 ? -t.s : t.s, t.s, t.s); m.setPosition(t.x, t.y, t.z) } else { q.setFromAxisAngle(up, t.yaw); m.compose(p.set(t.x, t.y, t.z), q, s.set(t.s, t.s, t.s)) } I.setMatrixAt(n[k]++, m) }
    const sh = this.dist.shadow; for (let pass = 0; pass < 2; pass++) { if (pass) for (let k = 0; k < 3; k++) { this.near[k].userData.cast = N[k]; this.mid[k].userData.cast = M[k] }
    for (const t of this.trees) {
      const d = Math.hypot(t.x - c.x, t.z - c.z); if (d > far || (d < sh) !== (pass === 0)) continue; sph.center.set(t.x, t.y + t.h * .5, t.z); sph.radius = t.h * .62; const vis = fr.intersectsSphere(sph); if (!vis && d > 42) continue       // 近處留著投影
      if (d < near) push(this.near[t.kind], N, t.kind, t); else if (d < mid) push(this.mid[t.kind], M, t.kind, t); else push(this.far[t.kind], F, t.kind, t, true)
    } }
    for (let k = 0; k < 3; k++) for (const [I, n] of [[this.near[k], N[k]], [this.mid[k], M[k]], [this.far[k], F[k]]] as [THREE.InstancedMesh, number][]) { I.count = n; I.visible = n > 0; I.instanceMatrix.needsUpdate = true }
  }
}
