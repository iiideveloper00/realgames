import * as THREE from 'three'
import { patch } from '../render/shared'

/** 黃金眼鏡蛇（Naja nivea）。1 單位＝20 公分，全長約 7。身體順著走過的路滑行；抬頭、張頸、吐信、往後退都由參數控制。
 *  c.pos.x/z、c.yaw、c.speed 由遊戲推進（speed 可為負＝被逼退）；c.want.rear 抬頭 0–1、c.want.hood 張頸、c.want.strike 往前探；c.lookAt(目標)。c.head 是頭的世界座標。 */
const K = 40, LEN = 7, RISE = 1.75
export const COBRA_LIGHT = (gloss: string) => `vec3 gN = normalize((vec4(normal, 0.) * viewMatrix).xyz); float gSh = sunSh(), gNL = max(dot(gN, uSunDir), 0.); vec3 gDif = diffuseColor.rgb + .006, gV = normalize(cameraPosition - vWP), gH = normalize(gV + uSunDir); float gG = ${gloss}, gF = .03 + .30 * pow(1. - max(dot(gN, gV), 0.), 4.);
  reflectedLight.directDiffuse = gDif * RECIPROCAL_PI * SUN * (gNL * gSh) + SUN * (pow(max(dot(gN, gH), 0.), 46.) * .34 * gG * gSh * step(0., gNL)); reflectedLight.indirectDiffuse = gDif * skyAmb(gN) + skyAmb(reflect(-gV, gN)) * (gF * gG);`

// [離鼻尖多遠, 半寬, 半高, 中心高, 張頸權重]
const PROFILE: number[][] = [[0, .0012, .0012, -.006, 0], [.003, .018, .017, -.005, 0], [.012, .034, .030, -.003, 0], [.035, .052, .043, .002, 0], [.075, .068, .053, .006, 0], [.13, .083, .061, .008, 0], [.19, .094, .065, .006, 0], [.25, .092, .063, .002, 0], [.31, .078, .058, 0, .10], [.38, .070, .058, 0, .42], [.50, .071, .060, 0, .82], [.66, .073, .063, 0, 1], [.84, .076, .066, 0, .92], [1.04, .080, .070, 0, .62], [1.26, .085, .076, 0, .28], [1.5, .090, .082, 0, .06], [1.9, .097, .090, 0, 0], [2.8, .106, .099, 0, 0], [4, .104, .097, 0, 0], [5, .086, .081, 0, 0], [5.9, .056, .054, 0, 0], [6.6, .028, .027, 0, 0], [7, .004, .004, 0, 0]]
const at = (s: number, c: number) => { let i = 0; while (i < PROFILE.length - 2 && PROFILE[i + 1][0] < s) i++; const a = PROFILE[i], b = PROFILE[i + 1], t = Math.min(1, Math.max(0, (s - a[0]) / (b[0] - a[0]))), m = (j: number) => { const p = PROFILE[Math.max(0, j - 1)], q = PROFILE[Math.min(PROFILE.length - 1, j + 1)]; return (q[c] - p[c]) / (q[0] - p[0]) }, h = b[0] - a[0], t2 = t * t, t3 = t2 * t; return Math.max(c < 3 ? .001 : -1, (2 * t3 - 3 * t2 + 1) * a[c] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * b[c] + (t3 - t2) * h * m(i + 1)) }

function geometry(rings: number, seg: number) {
  const P: number[] = [], N: number[] = [], A: number[] = [], I: number[] = []
  const S: number[] = []; for (let i = 0; i <= rings; i++) { const t = i / rings; S.push(t < .42 ? 1.5 * Math.pow(t / .42, 1.5) : 1.5 + (LEN - 1.5) * (t - .42) / .58) }
  for (const s of S) for (let j = 0; j <= seg; j++) {
    const a = j / seg * Math.PI * 2, w = at(s, 1), h = at(s, 2), cx = Math.sin(a), cy = Math.cos(a), hd = s < .3 ? 1 : 0   // a=0 是背
    const flat = hd && cy > 0 ? 1 - .10 * cy * cy : 1, brow = s > .06 && s < .16 && cy > .25 && cy < .9 ? .006 : 0, y = cy < 0 ? cy * .86 : cy * flat
    P.push(cx * (w + brow), y * h + at(s, 3), s); const e = .004, ds = (at(s + e, 1) - at(Math.max(0, s - e), 1)) / (2 * e), n = new THREE.Vector3(cx / w, cy / h, 0).normalize(); n.z = -ds; n.normalize(); N.push(n.x, n.y, n.z); A.push(at(s, 4), j / seg, 0, 0)
  }
  for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; I.push(a, a + 1, b, b, a + 1, b + 1) }
  // 眼睛：圓瞳、深色，埋在眉脊下
  for (const sg of [1, -1]) { const b = P.length / 3, C = [sg * .0650, .023, .100], R = .0190, n = 8; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const u = i / n * Math.PI, v = j / n * 6.2832, x = Math.sin(u) * Math.cos(v), y = Math.cos(u), z = Math.sin(u) * Math.sin(v); P.push(C[0] + x * R * .8, C[1] + y * R, C[2] + z * R); N.push(x, y, z); A.push(0, 0, 1, x * sg) } for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = b + i * (n + 1) + j, c = a + n + 1; I.push(a, c, a + 1, c, c + 1, a + 1) } }
  // 舌頭：分叉，s 為負＝在嘴前面
  { const b = P.length / 3, T = [[0, .10, 0], [0, -.075, 0], [.018, -.125, .008], [-.018, -.125, .008]], w = .0045; for (const [x, s, y] of T) for (const k of [-1, 1]) { P.push(x + k * w * (x ? .5 : 1), -.021 + y, s); N.push(0, 1, 0); A.push(0, 0, 2, 0) } for (const [p, q] of [[0, 1], [1, 2], [1, 3]]) { const a = b + p * 2, c = b + q * 2; I.push(a, a + 1, c, c, a + 1, c + 1, a, c, a + 1, c, c + 1, a + 1) } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(A, 4)); g.setIndex(I); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 9); return g
}

const BEND = `attribute vec4 aK; uniform vec4 uP[${K}]; uniform vec3 uN[${K}]; uniform vec3 uMood;   // uMood：張頸、吐信、呼吸
  vec3 cbN; vec3 bend(vec3 q, vec3 nn){ float hd = uMood.x * aK.x, wx = 1. + hd * 1.95, hy = 1. - hd * .42; if (aK.z > 1.5) q.z = q.z < .05 ? .05 - (.05 - q.z) * uMood.y : q.z; float x0 = q.x; q.x *= wx; q.y = q.y * hy + hd * (.030 - q.x * q.x * 1.05); q.xy *= 1. + uMood.z * smoothstep(1.2, 2., q.z) * smoothstep(5., 3., q.z);
    vec3 n2 = normalize(vec3(nn.x / wx + hd * nn.y * q.x * 2.1, nn.y / hy, nn.z));
    float t = clamp(q.z / ${(LEN / (K - 1)).toFixed(6)}, 0., ${(K - 1).toFixed(1)} - .001), f = fract(t); int i = int(t); vec3 a = uP[max(i - 1, 0)].xyz, b = uP[i].xyz, c = uP[i + 1].xyz, d = uP[min(i + 2, ${K - 1})].xyz;
    vec3 p = .5 * (2. * b + (c - a) * f + (2. * a - 5. * b + 4. * c - d) * f * f + (3. * b - a - 3. * c + d) * f * f * f), T = normalize(.5 * ((c - a) + 2. * (2. * a - 5. * b + 4. * c - d) * f + 3. * (3. * b - a - 3. * c + d) * f * f)), U0 = mix(uN[i], uN[i + 1], f), X = normalize(cross(T, U0)), Y = cross(X, T);
    if (q.z < 0.) p += T * q.z; cbN = normalize(X * n2.x + Y * n2.y + T * n2.z); return p + X * q.x + Y * q.y; }`

let GEO: THREE.BufferGeometry | undefined, TEX: Promise<THREE.Texture> | undefined
export class Cobra {
  static load() { return TEX ||= new THREE.TextureLoader().loadAsync('tex/scale.webp').then((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t }) }
  mesh: THREE.Mesh; pos = new THREE.Vector3(); yaw = 0; speed = 0; want = { rear: 0, hood: 0, strike: 0 }; w = { rear: 0, hood: 0, strike: 0 }; head = new THREE.Vector3(); look: THREE.Vector3 | null = null
  private P = Array.from({ length: K }, () => new THREE.Vector4()); private N = Array.from({ length: K }, () => new THREE.Vector3(0, 1, 0)); private mood = new THREE.Vector3(); private hist: Float32Array = new Float32Array(400 * 2); private hn = 0; private ph = 0; private left = 0; private t = 0; private tongue = 0; private turn = 0
  constructor(scene: THREE.Scene, tex: THREE.Texture) {
    GEO ||= geometry(104, 20); const u = { uP: { value: this.P }, uN: { value: this.N }, uMood: { value: this.mood }, uScale: { value: tex } }
    const mat = patch(new THREE.MeshLambertMaterial(), { key: 'mk-cobra', uniforms: u, vertHead: BEND + 'varying vec4 vK; varying vec3 vQ;',
      vert: { beginnormal_vertex: 'vec3 cbP = bend(position, normal), objectNormal = cbN;', begin_vertex: 'vec3 transformed = cbP; vK = aK; vQ = position;' },
      fragHead: 'uniform sampler2D uScale; uniform vec3 uMood; varying vec4 vK; varying vec3 vQ; float cbG;',
      frag: { map_fragment: `{
        float s = vQ.z, a = vK.y * 6.28318, back = cos(a); vec3 c; cbG = 1.;
        if (vK.z > 1.5) { c = vec3(.020, .010, .012); cbG = .3; }
        else if (vK.z > .5) { c = mix(vec3(.10, .040, .010), vec3(.002), smoothstep(.80, .86, vK.w)); cbG = 1.6; }
        else {
          vec2 uv = vec2(s * 3.1, vK.y * 2.); vec3 t = texture2D(uScale, uv).rgb; float l = dot(t, vec3(.33)); float hd = smoothstep(.36, .24, s);
          c = t * mix(vec3(.80, .70, .66), vec3(1.10, .98, .84), smoothstep(.9, -.2, back)); float sp = textureLod(uNoise, vec2(s * .37, vK.y * .8), 1.).g; c *= mix(1., .62, smoothstep(.50, .74, sp) * (1. - hd));
          // 頭頂是大片的鱗板
          vec2 pl = abs(fract(vec2(s * 15., vQ.x * 13. + .5)) - .5); float seam = smoothstep(.46, .50, max(pl.x, pl.y)); c = mix(c, vec3(.30, .165, .062) * (.92 + .22 * sp) * (1. - .38 * seam * smoothstep(.1, .5, back)), hd * .86);
          // 腹面：一節一節寬寬的淺色鱗；喉部一道深色橫帶
          float bl = smoothstep(-.34, -.58, back), sc = fract(s * 21.), ed = smoothstep(.0, .10, sc) * smoothstep(1., .86, sc); vec3 cr = vec3(.60, .43, .20) * mix(.62, 1.04, ed); cr = mix(cr, vec3(.055, .036, .028), smoothstep(.60, .68, s + sp * .05) * smoothstep(.98, .90, s + sp * .05) * .92); c = mix(c, cr, bl * smoothstep(.05, .12, s));
          float mo = abs(vQ.y + .020 + s * .02); c *= 1. - .82 * smoothstep(.0052, .0018, mo) * step(s, .225) * step(-.1, -back + .5); c *= 1. - .85 * smoothstep(.0085, .0050, length(vec2(s - .022, vQ.y - .010)));   // 嘴線、鼻孔
          c *= 1. - .35 * smoothstep(.032, .020, length(vec2(s - .098, vQ.y - .024))) * step(.04, abs(vQ.x));
          cbG = mix(.55 + l * .9, .85, bl); }
        diffuseColor.rgb = c; }`, lights_fragment_begin: COBRA_LIGHT('cbG'),
        normal_fragment_maps: `if (vK.z < .5) { float hh = dot(texture2D(uScale, vec2(vQ.z * 3.1, vK.y * 2.)).rgb, vec3(.33)) * smoothstep(-.58, -.34, cos(vK.y * 6.28318)) * smoothstep(.22, .38, vQ.z); vec3 dx = dFdx(vWP), dy = dFdy(vWP), nW = normalize((vec4(normal, 0.) * viewMatrix).xyz), r1 = cross(dy, nW), r2 = cross(nW, dx); float dt = dot(dx, r1); vec3 gr = sign(dt) * (dFdx(hh) * r1 + dFdy(hh) * r2); normal = normalize((viewMatrix * vec4(normalize(abs(dt) * nW - gr * .020), 0.)).xyz); }` } })
    const m = this.mesh = new THREE.Mesh(GEO, mat); m.frustumCulled = false; m.castShadow = m.receiveShadow = true
    const d = new THREE.MeshDepthMaterial(); d.onBeforeCompile = (h) => { Object.assign(h.uniforms, u); h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\n' + BEND).replace('#include <begin_vertex>', 'vec3 transformed = bend(position, normal);') }; d.customProgramCacheKey = () => 'mk-cobra-d'; m.customDepthMaterial = d; scene.add(m)
  }
  /** 放到某處，身體先擺成放鬆的 S 形 */
  place(x: number, z: number, yaw: number) { this.pos.set(x, 0, z); this.yaw = yaw; this.hn = 0; const h = this.hist, sx = Math.cos(yaw), sz = -Math.sin(yaw), fx = Math.sin(yaw), fz = Math.cos(yaw); for (let i = 0; i < 160; i++) { const d = i * .08, k = Math.min(1, d / 1.2), w = Math.sin(d * 1.75) * .62 * k, b = d * .62; h[i * 2] = x - fx * b + sx * w; h[i * 2 + 1] = z - fz * b + sz * w; this.hn++ } this.left = 0 }
  lookAt(p: THREE.Vector3 | null) { this.look = p }
  update(dt: number, ground: (x: number, z: number) => number) {
    this.t += dt; const w = this.w, h = this.hist, e = (r: number) => 1 - Math.exp(-r * dt); w.rear += (this.want.rear - w.rear) * e(3.2); w.hood += (this.want.hood - w.hood) * e(5); w.strike += (this.want.strike - w.strike) * e(this.want.strike > w.strike ? 16 : 5)
    const d = this.speed * dt, fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
    if (d > 0) { this.pos.x += fx * d; this.pos.z += fz * d; this.ph += d * 2.7; this.left += d; const sw = Math.sin(this.ph) * .30 * (1 - w.rear * .8); if (this.left >= .08) { this.left = 0; h.copyWithin(2, 0, Math.min(this.hn, 398) * 2); h[0] = this.pos.x + Math.cos(this.yaw) * sw; h[1] = this.pos.z - Math.sin(this.yaw) * sw; this.hn = Math.min(399, this.hn + 1) } }
    else if (d < 0) { this.pos.x += fx * d; this.pos.z += fz * d; for (let i = 0; i < Math.min(this.hn, 70); i++) { const k = Math.exp(-i * .035); h[i * 2] += fx * d * k; h[i * 2 + 1] += fz * d * k } }
    // 頭頸：從地面往上立，頂端再彎回水平
    let dy = 0; if (this.look) { dy = Math.atan2(this.look.x - this.pos.x, this.look.z - this.pos.z) - this.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); dy = Math.max(-1.5, Math.min(1.5, dy)) } this.turn += (dy - this.turn) * e(5)
    const st = LEN / (K - 1), R = Math.round(RISE / st), up = w.rear * (1 - w.strike * .55), sway = Math.sin(this.t * 1.15) * .10 * w.rear; let x = h[0], z = h[1], y = ground(x, z) + .085; const tail = this.P, nn = this.N
    { let ax = h[0], az = h[1], j = 1, acc = 0, need = 0; for (let i = R; i < K; i++) { need = (i - R) * st; while (j < this.hn - 1) { const l = Math.sqrt((h[j * 2] - ax) ** 2 + (h[j * 2 + 1] - az) ** 2); if (acc + l >= need) break; acc += l; ax = h[j * 2]; az = h[j * 2 + 1]; j++ } const l = Math.sqrt((h[j * 2] - ax) ** 2 + (h[j * 2 + 1] - az) ** 2) || 1, k = Math.min(1, (need - acc) / l), px = ax + (h[j * 2] - ax) * k, pz = az + (h[j * 2 + 1] - az) * k; tail[i].set(px, ground(px, pz) + .085 * Math.min(1, (K - i) / 9 + .25), pz, 0); nn[i].set(0, 1, 0) } }
    for (let i = R - 1; i >= 0; i--) { const u = 1 - i / R, bow = Math.min(1, u * 3.2) * (1 - THREE.MathUtils.smoothstep(u, .74, .97)), th = up * (1.42 * bow - .06 * u) + (1 - up) * (u < .3 ? .10 : -.05) * Math.min(1, u * 4), a = this.yaw + this.turn * THREE.MathUtils.smoothstep(u, .1, 1) + sway * u, c = Math.cos(th) * st, s = Math.sin(th) * st; x += Math.sin(a) * c; z += Math.cos(a) * c; y += s; const g = ground(x, z) + .075; if (y < g) y = g; tail[i].set(x, y, z, 0); nn[i].set(-Math.sin(a) * Math.sin(th), Math.cos(th), -Math.cos(a) * Math.sin(th)) }
    this.head.set(tail[0].x, tail[0].y, tail[0].z); this.tongue -= dt; if (this.tongue < -.5) this.tongue = 1.1 + (Math.sin(this.t * 7.3) + 1) * .7; this.mood.set(w.hood, this.tongue < 0 ? Math.sin(-this.tongue / .5 * Math.PI) * (.8 + .2 * Math.sin(this.t * 50)) : 0, Math.sin(this.t * 1.6) * .022)
  }
  dispose() { this.mesh.removeFromParent(); (this.mesh.material as THREE.Material).dispose(); this.mesh.customDepthMaterial?.dispose() }
}
