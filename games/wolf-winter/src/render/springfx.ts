import * as THREE from 'three'
import { patch, send } from './shared'
import { HALF, HTEX, STEX } from './field'
import { HB } from './terrain'

/** 春天才有的東西：浮冰、草地、花、蝴蝶、田鼠。冬天整個不畫，也不佔時間。 */
const dyn = (n: number, k: number) => { const b = new THREE.InstancedBufferAttribute(new Float32Array(n * k), k); b.setUsage(THREE.DynamicDrawUsage); return b }
const roll = (s: number) => () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296)

/** 浮冰：一塊不規則的厚冰，上面蓋著雪，側面透著藍；邊上一圈水沫。半徑和厚度由每一塊的縮放決定 */
export class FloeMesh {
  mesh: THREE.InstancedMesh
  constructor(scene: THREE.Scene, public max = 48) {
    const r = roll(5), S = 13, P: number[] = [], K: number[] = [], I: number[] = [], jag = Array.from({ length: S }, () => .84 + r() * .20); const RING: [number, number, number][] = [[.55, .06, 0], [.90, .04, .55], [1, -.05, 1], [1.01, -.34, 1.4], [.90, -1, 1.8], [.97, -.30, 2], [1.17, -.30, 3]]   // 半徑、高、部位：0 雪面 1 邊 1.4 側面 2–3 水沫
    P.push(0, .08, 0); K.push(0); for (const [R, y, k] of RING) for (let i = 0; i < S; i++) { const a = (i + (r() - .5) * .15) / S * 6.2832, q = jag[i] * R; P.push(Math.cos(a) * q, y, Math.sin(a) * q); K.push(k) } const at = (g: number, i: number) => 1 + g * S + i % S
    for (let i = 0; i < S; i++) { I.push(0, at(0, i + 1), at(0, i)); for (const g of [0, 1, 2, 3, 5]) I.push(at(g, i), at(g, i + 1), at(g + 1, i), at(g, i + 1), at(g + 1, i + 1), at(g + 1, i)) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(K, 1)); g.setIndex(I); g.computeVertexNormals()
    const m = patch(new THREE.MeshLambertMaterial(), { key: 'floe', vertHead: 'attribute float k; varying float vK; varying vec2 vL;', vert: { begin_vertex: `#C\n vK = k; vL = position.xz * length(instanceMatrix[0].xyz) + instanceMatrix[0].xz * 3.; if (k > 1.9) transformed.y = (.016 - instanceMatrix[3].y) / instanceMatrix[1].y;` }, fragHead: 'varying float vK; varying vec2 vL;', frag: {
      map_fragment: `float n = texture2D(uNoise, vL * .23).r, n2 = texture2D(uNoise, vL * 1.1 + .3).g; vec3 wn = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz);
        if (vK > 1.9) { float t = vK - 2.; if (n2 * .8 + texture2D(uNoise, vL * .9 + uTime * .05).r * .5 < .42 + t * .55) discard; diffuseColor.rgb = vec3(.62, .72, .76); }
        else { vec3 ice = mix(vec3(.10, .32, .40), vec3(.46, .70, .78), clamp(n2 * .7 + (vWP.y + .1) * 1.6, 0., 1.)), snow = mix(vec3(.80, .85, .91), vec3(.60, .71, .80), smoothstep(.52, .70, n) * .8); float s = smoothstep(.45, .80, wn.y + (n - .5) * .5) * smoothstep(1.15, .72, vK + (n2 - .5) * .7); diffuseColor.rgb = mix(ice, snow, s); }`,
      normal_fragment_maps: `if (vK < 1.5) { vec2 g = texture2D(uND, vL * .37).rg - .5; normal = normalize(normal + (viewMatrix * vec4(-g.x, 0., -g.y, 0.)).xyz * .55); } else normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);` } })
    this.mesh = new THREE.InstancedMesh(g, m, max); this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; this.mesh.visible = false; this.mesh.count = 0; this.mesh.renderOrder = -5; scene.add(this.mesh)
  }
  flush(n: number) { this.mesh.count = n; this.mesh.visible = n > 0; if (n) send(this.mesh.instanceMatrix, n * 16) }
}

/** 草和花：格子跟著主角走，位置、高低、彎多少都在顯示卡上算，主程式每格不用送資料 */
const GRID = `uniform sampler2D uH, uSplat; attribute vec2 off; ${HB}
  vec4 spot(float S, out vec2 h){ vec2 c = floor(uFocus.xz / S + .5) + off; h = vec2(hash12(c + 17.3), hash12(c * 1.37 + 91.1)); vec2 p = (c + (h - .5) * .95) * S; vec4 sp = textureLod(uSplat, p / ${HALF * 2}. + .5, 0.); float rd = (sp.a - .5) * 24.; return vec4(p.x, hB(p).x, p.y, smoothstep(1.2, 3.2, rd) * (1. - snowLeft(p, sp.r, 0.) * .85)); }`
const uni = { uH: { value: HTEX }, uSplat: { value: STEX } }
function grid(g: THREE.BufferGeometry, R: number, max: number, mat: THREE.Material) {
  const o: [number, number][] = []; for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) if (i * i + j * j <= R * R) o.push([i, j]); o.sort((a, b) => a[0] * a[0] + a[1] * a[1] - b[0] * b[0] - b[1] * b[1]); const n = Math.min(max, o.length), q = new THREE.InstancedBufferGeometry(); q.index = g.index; for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setAttribute('off', new THREE.InstancedBufferAttribute(new Float32Array(o.slice(0, n).flat()), 2)); q.instanceCount = n
  const m = new THREE.Mesh(q, mat); m.frustumCulled = false; m.receiveShadow = true; m.visible = false; return m
}
export class Meadow {
  private grass: THREE.Mesh; private bloom: THREE.Mesh
  constructor(scene: THREE.Scene, tex: THREE.Texture) {
    const P: number[] = [], T: number[] = [], I: number[] = []; for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI + .3, c = Math.cos(a) * .5, s = Math.sin(a) * .5, o = P.length / 3; P.push(-c, -.05, -s, c, -.05, s, -c * 1.1, .95, -s * 1.1, c * 1.1, .95, s * 1.1); T.push(0, 0, 1, 0, 0, 1, 1, 1); I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); const S = .82, R = 24
    this.grass = grid(g, R, 1800, patch(new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide, alphaTest: .36 }), { key: 'meadow', uniforms: uni, vertHead: `${GRID} varying vec2 vG;`, vert: {
      begin_vertex: `vec2 h; vec4 p = spot(${S}, h); float far = 1. - smoothstep(${(R * S * .72).toFixed(1)}, ${(R * S * .98).toFixed(1)}, length(p.xz - uFocus.xz)), lush = textureLod(uNoise, p.xz * .021 + .4, 0.).g, z = far * p.w * smoothstep(.30, .55, lush + h.x * .35) * uThaw.z * (.34 + h.y * .34), a = h.x * 6.2832; vG = vec2(lush, h.y);
        vec3 transformed = vec3(p.x, p.y - .02, p.z); { vec3 q = position; q.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xz; float w = length(uWind.xz), b = uv.y * uv.y; z *= smoothstep(1.1, 2.6, distance(cameraPosition, p.xyz)); transformed += q * vec3(z, z * (.8 + h.y * .5), z); transformed.xz += (uWind.xz / max(w, .1)) * b * z * (min(w, 12.) * .035 * (.7 + .5 * sin(uTime * 2.1 + p.x * .5 + p.z * .6)) + .06); vec2 d = transformed.xz - uFocus.xz; float l = length(d); transformed.xz += d / max(l, .05) * b * z * .8 * smoothstep(.85, .2, l); if (z < .02) transformed = vec3(p.x, p.y - 2., p.z); }` },
      fragHead: 'varying vec2 vG;', frag: { normal_fragment_begin: 'vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);', map_fragment: `#C\n { float l = dot(sampledDiffuseColor.rgb, vec3(.4, .45, .15)); vec3 dry = vec3(.62, .46, .22), green = mix(vec3(.20, .34, .07), vec3(.34, .46, .12), vG.y); diffuseColor.a = min(1., diffuseColor.a * 1.3); diffuseColor.rgb = mix(dry, green, smoothstep(.22, .75, uThaw.z * .8 + vG.x * .4 - vMapUv.y * .22)) * (.42 + l * 1.5) * (.50 + .62 * vMapUv.y); }`,
        lights_fragment_end: `{ vec3 Vw = normalize(vWP - cameraPosition); float bk = max(dot(Vw, uSunDir), 0.); reflectedLight.directDiffuse += SUN * diffuseColor.rgb * (bk * bk * .30 * vMapUv.y * gSh); }` } }))
    // 花：朝上的小圓片，花瓣在像素上切出來。一片一片聚在一起，不是平均撒
    const F = new THREE.BufferGeometry(); F.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, 1], 3)); F.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); F.setIndex([0, 2, 1, 1, 2, 3])
    this.bloom = grid(F, 27, 2200, patch(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), { key: 'bloom', uniforms: uni, vertHead: `${GRID} varying vec2 vQ; varying vec3 vC;`, vert: {
      begin_vertex: `vec2 h; vec4 p = spot(.46, h); float kind = textureLod(uNoise, p.xz * .013 + .7, 0.).r, patchy = textureLod(uNoise, p.xz * .047, 0.).g, far = 1. - smoothstep(9.5, 12.4, length(p.xz - uFocus.xz)), z = far * p.w * smoothstep(.50, .58, patchy + h.x * .16) * step(.35, h.y) * smoothstep(.35, .95, uThaw.z) * (.026 + h.x * .020) * smoothstep(.6, 1.6, distance(cameraPosition, p.xyz));
        vQ = position.xz; vC = kind < .44 ? vec3(.42, .26, .72) : kind < .56 ? vec3(.92, .90, .86) : vec3(.93, .70, .12); float a = h.y * 40.; vec3 transformed = vec3(p.x, p.y + .10 + h.y * .13, p.z); { vec3 q = position; q.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xz; q.y = q.x * (h.x - .5) * 1.5 + q.z * (h.y - .6) + .25 * dot(position.xz, position.xz) * .5; transformed += q * z; transformed.xz += uWind.xz * .008 * sin(uTime * 2.3 + p.x); if (z < .01) transformed = vec3(p.x, p.y - 2., p.z); }` },
      fragHead: 'varying vec2 vQ; varying vec3 vC;', frag: { normal_fragment_begin: 'vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);', map_fragment: `{ float r = length(vQ), a = atan(vQ.y, vQ.x), pt = .62 + .34 * abs(cos(a * 3.)); if (r > pt) discard; diffuseColor.rgb = r < .24 ? vec3(.95, .66, .08) : vC * (.62 + .5 * r); }`, lights_fragment_end: `reflectedLight.indirectDiffuse += diffuseColor.rgb * .05;` } }))
    scene.add(this.grass, this.bloom)
  }
  /** k＝0 冬天，整個關掉 */
  show(k: number) { this.grass.visible = k > .05; this.bloom.visible = k > .4 }
  prime(on: boolean) { this.grass.visible = this.bloom.visible = on }
}

/** 蝴蝶和田鼠：小東西各一次繪製 */
export class Critters {
  fly: THREE.InstancedMesh; vole: THREE.InstancedMesh; private ph: THREE.InstancedBufferAttribute; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(0, 0, 0, 'YXZ'); private A = new THREE.Vector3(); private B = new THREE.Vector3()
  constructor(scene: THREE.Scene, n = 6) {
    const W = new THREE.BufferGeometry(); W.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .5, 1, 0, .9, .75, 0, -.1, .6, 0, -.8, 0, 0, -.35, -1, 0, .9, -.75, 0, -.1, -.6, 0, -.8], 3)); W.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: 24 }, (_, i) => (i % 3 === 1 ? 1 : 0)), 3)); W.setIndex([0, 1, 2, 0, 2, 4, 4, 2, 3, 0, 6, 5, 0, 4, 6, 4, 7, 6]); this.ph = dyn(n, 1); W.setAttribute('ph', this.ph)
    const m = patch(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), { key: 'butterfly', vertHead: 'attribute float ph; varying vec2 vQ; varying float vT;', vert: { begin_vertex: `vec3 transformed = position; vQ = position.xz; vT = fract(ph * .37); { float f = sin(ph) * 1.15 + .25, x = abs(position.x); transformed.x = sign(position.x) * x * cos(f); transformed.y = x * sin(f); }` }, fragHead: 'varying vec2 vQ; varying float vT;', frag: { normal_fragment_begin: 'vec3 normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);', map_fragment: `float e = max(abs(vQ.x), abs(vQ.y) * .9); diffuseColor.rgb = mix(vec3(.95, .55, .10), vec3(.05, .04, .04), smoothstep(.72, .80, e)); if (abs(vQ.x) < .07) diffuseColor.rgb = vec3(.05);`, lights_fragment_end: 'reflectedLight.indirectDiffuse += diffuseColor.rgb * .12;' } })
    this.fly = new THREE.InstancedMesh(W, m, n)
    const P: number[] = [], C: number[] = [], I: number[] = [], ball = (x: number, y: number, z: number, a: number, b: number, c: number, col: number[], s = 7, r = 5) => { const o = P.length / 3; for (let j = 0; j <= r; j++) for (let i = 0; i < s; i++) { const v = j / r * Math.PI, u = i / s * 6.2832; P.push(x + Math.sin(v) * Math.cos(u) * a, y + Math.sin(v) * Math.sin(u) * b, z + Math.cos(v) * c); C.push(...col) } for (let j = 0; j < r; j++) for (let i = 0; i < s; i++) { const q = o + j * s + i, w = o + j * s + (i + 1) % s; I.push(q, q + s, w, w, q + s, w + s) } }
    ball(0, .055, 0, .042, .046, .075, [.20, .125, .07]); ball(0, .062, .072, .028, .03, .038, [.24, .15, .085]); ball(.024, .092, .060, .012, .014, .006, [.30, .19, .13], 5, 3); ball(-.024, .092, .060, .012, .014, .006, [.30, .19, .13], 5, 3); ball(0, .035, -.105, .006, .006, .05, [.16, .10, .07], 4, 3); ball(.015, .068, .102, .006, .006, .005, [.01, .01, .01], 4, 3); ball(-.015, .068, .102, .006, .006, .005, [.01, .01, .01], 4, 3)
    const V = new THREE.BufferGeometry(); V.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); V.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); V.setIndex(I); V.computeVertexNormals(); this.vole = new THREE.InstancedMesh(V, patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { key: 'vole' }), n)
    for (const q of [this.fly, this.vole]) { q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); q.frustumCulled = false; q.visible = false; q.count = 0; scene.add(q) } this.vole.castShadow = false
  }
  put(k: 'fly' | 'vole', i: number, x: number, y: number, z: number, yaw: number, pitch: number, s: number, ph = 0) { this.E.set(pitch, yaw, 0); this.Q.setFromEuler(this.E); this[k].setMatrixAt(i, this.M.compose(this.A.set(x, y, z), this.Q, this.B.setScalar(s))); if (k === 'fly') this.ph.setX(i, ph) }
  flush(k: 'fly' | 'vole', n: number) { const m = this[k]; m.count = n; m.visible = n > 0; if (n) { send(m.instanceMatrix, n * 16); if (k === 'fly') send(this.ph, n) } }
}
