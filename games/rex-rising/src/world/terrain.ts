import { grab, watch } from '../core/net'
import { buildTiles, type TileInput } from './tiles'
import { ktxArray } from '../core/ktx'
import * as THREE from 'three'
import { G, fx, clamp, lerp, smooth, rng, TAU } from '../core/g'
import { southH } from './south'
/** 640×640 公尺河谷。高度格 2 公尺，查詢與網格用同一種三角切法，腳踩得準 */
export const SIZE = 640, CELL = 2, N = SIZE / CELL + 1, HALF = SIZE / 2, WATER = 0
const P = (() => { const r = rng(20261225), p = new Uint8Array(512); for (let i = 0; i < 256; i++) p[i] = i; for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0;[p[i], p[j]] = [p[j], p[i]] } for (let i = 0; i < 256; i++) p[i + 256] = p[i]; return p })()
const GX = [1, 1, -1, -1, 1.4, -1.4, 0, 0], GY = [1, -1, 1, -1, 0, 0, 1.4, -1.4]
export function noise2(x: number, y: number) { const X = Math.floor(x), Y = Math.floor(y), fx_ = x - X, fy = y - Y, a = X & 255, b = Y & 255, u = fx_ * fx_ * fx_ * (fx_ * (fx_ * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10)
  const pa = P[a], pb = P[a + 1], i = P[pa + b] & 7, j = P[pb + b] & 7, k = P[pa + b + 1] & 7, l = P[pb + b + 1] & 7, X1 = fx_ - 1, Y1 = fy - 1, p = GX[i] * fx_ + GY[i] * fy, q = GX[j] * X1 + GY[j] * fy, r = GX[k] * fx_ + GY[k] * Y1, s = GX[l] * X1 + GY[l] * Y1, m = p + (q - p) * u
  return m + (r + (s - r) * u - m) * v }
export const fbm2 = (x: number, y: number, o = 4) => { let a = 1, s = 0, t = 0; for (let i = 0; i < o; i++) { s += a * noise2(x, y); t += a; a *= 0.5; x = x * 2.03 + 11.3; y = y * 2.03 + 7.7 } return s / t }
/** 地標（遊戲與地形共用） */
export const LM = { nest: [-60, 60], eggs: [-14, 44], mother: [62, 36], lake: [105, -55], meadow: [70, 120], fernDeep: [22, 42], ridge: [-120, -120], arena: [-150, -40], ankyFlat: [10, -150], volcano: [-900, -760], coast: [196, 22] } as const
export const riverZ = (x: number) => -34 + Math.sin(x * 0.017 + 0.6) * 34 + Math.sin(x * 0.043) * 9
const flat = (x: number, z: number, c: readonly number[], r: number) => 1 - smooth(r * 0.45, r, Math.hypot(x - c[0], z - c[1]))
/** 海岸：東側緩降入海，兩端是丘陵伸出去的岬角 */
export const shoreX = (x: number, z: number) => x + fbm2(z * 0.014 + 4, 9.3, 3) * 20
function coast(x: number, z: number, h: number, hill: number) {
  if (x < 120) return h + hill
  const c = shoreX(x, z), hd = smooth(175, 250, Math.abs(z)) * 38, k = smooth(150, 186, c - hd), q = c - hd * 0.7
  const b = q < 208 ? lerp(2.3, 0, smooth(160, 208, q) * 0.5 + clamp((q - 160) / 48) * 0.5) : q < 246 ? lerp(0, -1.35, (q - 208) / 38) : lerp(-1.35, -7, clamp((q - 246) / 74))
  return lerp(h + hill * (1 - smooth(168, 226, q)), b + fbm2(x * 0.06, z * 0.06, 2) * 0.22 * (1 - smooth(196, 214, q)), k)
}
/** 火山灰原：競技場這一帶一直延伸到火山腳下。回傳 0..1；這裡沒有綠色植物，只有焦木、玄武岩和裂縫 */
export const ASH = { x: -146, z: -16, r: 78 } as const, VOLC = { x: -468, z: -298, r: 240, h: 172 } as const
const VDX = -0.7518, VDZ = -0.6594
export function ashy(x: number, z: number) { if (x > -40 || z > 90) return 0; const dx = x - ASH.x, dz = z - ASH.z, t = dx * VDX + dz * VDZ, s = Math.abs(dx * VDZ - dz * VDX), w = fbm2(x * 0.03 + 7, z * 0.03, 2) * 16; return Math.max(1 - smooth(60, 92, Math.hypot(dx, dz) + w), t > 0 ? 1 - smooth(74, 112, s + w) : 0) }
/** 火山山體的高度（公尺）；山腳和地形接在一起 */
export function volcH(x: number, z: number) { const dx = x - VOLC.x, dz = z - VOLC.z, r = Math.hypot(dx, dz); if (r > VOLC.r) return 0; const a = Math.atan2(dx, dz), q = Math.max(0, r - 17), k = clamp(1 - q / (VOLC.r - 17)); const rid = (fbm2(Math.sin(a) * 4.2 + 20, Math.cos(a) * 4.2 + r * 0.004, 4) * 0.9 + fbm2(Math.sin(a) * 11, Math.cos(a) * 11 + r * 0.012, 3) * 0.35) * smooth(0, 60, q) * smooth(0, 0.5, k); return VOLC.h * Math.pow(k, 1.32) * (1 + rid * 0.62) - (r < 17 ? (1 - r / 17) * 15 : 0) }
function rawH(x: number, z: number, sea = true, volc = true, south = true): number {
  if (south && z > 156) return southH(x, z, rawH(x, z, sea, volc, false), fbm2(x * 0.03 + 60, z * 0.03, 3))
  let h = 2.6 + fbm2(x * 0.0085 + 3, z * 0.0085, 4) * 6.5 + fbm2(x * 0.045, z * 0.045 + 9, 3) * 0.75
  h = Math.max(h, 0.5 + h * 0.25)
  h = lerp(h, 2.7, flat(x, z, LM.nest, 34) * 0.85); h = lerp(h, 2.6, flat(x, z, LM.meadow, 95) * 0.6); h = lerp(h, 4.0, flat(x, z, LM.arena, 80) * 0.8); h = lerp(h, 3.2, flat(x, z, LM.ankyFlat, 60) * 0.75); h = lerp(h, 2.4, flat(x, z, LM.eggs, 22) * 0.7); h = lerp(h, 2.2, flat(x, z, LM.mother, 30) * 0.8)
  const nx = Math.hypot(x - LM.nest[0], z - LM.nest[1]); h += 0.55 * Math.exp(-(nx * nx) / 9) - 0.42 * Math.exp(-(nx * nx) / 1.6)          // 巢丘
  // 河與湖：淺灘可涉水
  const rd = Math.abs(z - riverZ(x)), rw = rd < 36 ? 9 + 3 * noise2(x * 0.02, 5) : 9, bed = rd < 36 ? lerp(-1.1, -0.35, smooth(-0.1, 0.35, noise2(x * 0.031, 1.7))) : 0
  if (rd < 36) h = lerp(bed, h, smooth(rw * 0.45, rw * 2.4, rd + fbm2(x * 0.05, z * 0.05, 2) * 4))
  const l0 = Math.hypot((x - LM.lake[0]) / 1.35, z - LM.lake[1]); if (l0 < 72) h = lerp(-2.6, h, smooth(26, 52, l0 + fbm2(x * 0.03, z * 0.03, 3) * 14))
  // 外圍山坡，自然圍住可玩區
  const e0 = Math.max(Math.abs(x), Math.abs(z)) * 0.55 + Math.hypot(x, z) * 0.45, hill = e0 < 177 ? 0 : Math.pow(smooth(225, 330, e0 + fbm2(x * 0.012, z * 0.012, 3) * 34), 1.4) * 78
  // 往火山的方向山丘讓開，站在灰原上才看得到整座火山
  if (volc && x < -100 && z < 120) { const dx = x - ASH.x, dz = z - ASH.z, g = smooth(20, 80, dx * VDX + dz * VDZ) * (1 - smooth(70, 150, Math.abs(dx * VDZ - dz * VDX))); return Math.max(h + hill * (1 - g * 0.97), volcH(x, z) * g) }
  return sea ? coast(x, z, h, hill) : h + hill
}
export const H = new Float32Array(N * N)
/** 沒有海岸時的舊高度：植物與岩石的亂數判斷沿用它，內陸的佈置才會和第一階段一模一樣 */
let H0: Float32Array | null = new Float32Array(N * N)
/** 同一片地形每次算出來都一樣：正式版直接讀 tools/bake.mjs 算好的檔（順序：高度、舊高度、四層權重、沙、灰、裂縫）；開發版或檔案不對時才現算 */
const NN = N * N, CS = 256, SIZES = [NN * 4, NN * 4, NN * 4, NN, NN, CS * CS * 2], BYTES = SIZES.reduce((a, b) => a + b)
type Surf = { spl: Uint8Array; snd: Uint8Array; ah: Uint8Array }; let baked: (Surf & { crk: Uint8Array }) | null = null
/** 讀事先算好的檔；開發版要驗證時網址加 ?baked */
export async function readBaked(url: string) { if ((import.meta as any).env?.DEV && !(globalThis.location?.search ?? '').includes('baked')) return null; try { return await grab(url, 1) } catch { return null } }
{ const b = await readBaked('world/ground.bin'); if (b?.byteLength === BYTES) { let o = 0; const cut = (k: number) => { const u = new Uint8Array(b, o, SIZES[k]); o += SIZES[k]; return u }, f = (u: Uint8Array) => new Float32Array(b, u.byteOffset, u.byteLength / 4); H.set(f(cut(0))); H0.set(f(cut(1))); baked = { spl: cut(2), snd: cut(3), ah: cut(4), crk: cut(5) } } else solve() }
function solve() {
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = rawH(i * CELL - HALF, j * CELL - HALF)
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i * CELL - HALF; const z = j * CELL - HALF; H0![j * N + i] = x < 118 ? x < -100 && z < 120 ? rawH(x, z, true, false) : z > 156 ? rawH(x, z, true, true, false) : H[j * N + i] : rawH(x, z, false, true, false) }
}
/** 每個格點的地面權重、沙、火山灰 */
function surface(): Surf { const spl = new Uint8Array(NN * 4), snd = new Uint8Array(NN), ah = new Uint8Array(NN); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, nx = (H[j * N + Math.max(0, i - 1)] - H[j * N + Math.min(N - 1, i + 1)]) / (2 * CELL), nz = (H[Math.max(0, j - 1) * N + i] - H[Math.min(N - 1, j + 1) * N + i]) / (2 * CELL), x = i * CELL - HALF, z = j * CELL - HALF, s = splat(x, z, H[k], Math.hypot(nx, nz)); for (let t = 0; t < 4; t++) spl[k * 4 + t] = Math.round(clamp(s[t]) * 255); snd[k] = Math.round(beach(x, z) * (1 - s[3]) * 255); ah[k] = Math.round(ashy(x, z) * 255) } return { spl, snd, ah } }
/** 給 tools/bake.mjs：把上面那些排成一個檔 */
export function bakeGround() { solve(); const s = surface(), c = cracks().image.data as Uint8Array, crk = new Uint8Array(CS * CS * 2), o = new Uint8Array(BYTES); for (let i = 0; i < CS * CS; i++) { crk[i * 2] = c[i * 4]; crk[i * 2 + 1] = c[i * 4 + 1] } let at = 0; for (const p of [new Uint8Array(H.buffer), new Uint8Array(H0!.buffer), s.spl, s.snd, s.ah, crk]) { o.set(p, at); at += p.byteLength } return o }
export const dropOld = () => { H0 = null }
export function ground0(x: number, z: number) { const u = clamp((x + HALF) / CELL, 0, N - 1.001), v = clamp((z + HALF) / CELL, 0, N - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i, h = H0 ?? H, h00 = h[k], h11 = h[k + N + 1]; return a > b ? h00 + (h[k + 1] - h00) * a + (h11 - h[k + 1]) * b : h00 + (h11 - h[k + N]) * a + (h[k + N] - h00) * b }
export function slope0(x: number, z: number) { const e = 2; return Math.hypot(ground0(x + e, z) - ground0(x - e, z), ground0(x, z + e) - ground0(x, z - e)) / (2 * e) }
/** 沙灘與海：這裡不長森林植物 */
export const beach = (x: number, z: number) => x < 130 ? 0 : smooth(176, 192, shoreX(x, z) - smooth(175, 250, Math.abs(z)) * 38)
export function ground(x: number, z: number) {
  const u = clamp((x + HALF) / CELL, 0, N - 1.001), v = clamp((z + HALF) / CELL, 0, N - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i
  const h00 = H[k], h11 = H[k + N + 1]
  return a > b ? h00 + (H[k + 1] - h00) * a + (h11 - H[k + 1]) * b : h00 + (h11 - H[k + N]) * a + (H[k + N] - h00) * b
}
export function slopeAt(x: number, z: number) { const e = 2; return Math.hypot(ground(x + e, z) - ground(x - e, z), ground(x, z + e) - ground(x, z - e)) / (2 * e) }
/** 苔蘚／枯葉／泥／岩 權重 */
export function splat(x: number, z: number, h: number, sl: number): [number, number, number, number] {
  const wet = 1 - smooth(0.25, 1.7, h + fbm2(x * 0.09, z * 0.09, 2) * 0.9), rock = smooth(0.55, 0.95, sl + noise2(x * 0.06, z * 0.06) * 0.22), ash = smooth(120, 230, Math.hypot(x + 230, z + 210) * -1 + 330) * 0.75, nest = Math.exp(-(((x - LM.nest[0]) ** 2 + (z - LM.nest[1]) ** 2) / 40))
  const m = smooth(-0.22, 0.28, fbm2(x * 0.035 + 40, z * 0.035, 4) + noise2(x * 0.31, z * 0.31) * 0.12)
  let mud = clamp(wet + ash * smooth(-0.3, 0.3, fbm2(x * 0.05, z * 0.05 + 70, 3)) + nest * 0.5), a = m * (1 - mud) * (1 - rock), l = (1 - m) * (1 - mud) * (1 - rock); mud *= 1 - rock
  return [l, a, mud, rock]
}
/** 裂縫圖：到最近一條裂縫的距離（r）與每塊岩板的明暗（g），可無縫拼接 */
let CRK: THREE.DataTexture | null = null
export function cracks() {
  if (CRK) return CRK; const S = CS, M = 7, r = rng(9091), px: number[] = [], py: number[] = [], pv: number[] = []; for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { px.push(i + 0.12 + r() * 0.76); py.push(j + 0.12 + r() * 0.76); pv.push(r()) }
  const d = new Uint8Array(S * S * 4); if (baked) for (let i = 0; i < S * S; i++) { d[i * 4] = baked.crk[i * 2]; d[i * 4 + 1] = baked.crk[i * 2 + 1]; d[i * 4 + 3] = 255 } else for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const wx = Math.sin((y / S) * TAU * 3) * 0.10 + Math.sin((x + y * 2) / S * TAU * 5) * 0.035, wy = Math.cos((x / S) * TAU * 3) * 0.10 + Math.sin((x * 2 - y) / S * TAU * 6) * 0.03, u = (x / S) * M + wx, v = (y / S) * M + wy, ci = Math.floor(u), cj = Math.floor(v); let a = 9, b = 9, ax = 0, ay = 0, bx = 0, by = 0, id = 0; for (let j = cj - 1; j <= cj + 1; j++) for (let i = ci - 1; i <= ci + 1; i++) { const m = ((i % M) + M) % M, n = ((j % M) + M) % M, k = n * M + m, X = px[k] - m + i - u, Y = py[k] - n + j - v, q = X * X + Y * Y; if (q < a) { b = a; bx = ax; by = ay; a = q; ax = X; ay = Y; id = k } else if (q < b) { b = q; bx = X; by = Y } }
    const ex = bx - ax, ey = by - ay, L = Math.hypot(ex, ey) || 1, e = ((ax + bx) * 0.5 * ex + (ay + by) * 0.5 * ey) / L, o = (y * S + x) * 4; d[o] = clamp(e * 2) * 255; d[o + 1] = pv[id] * 255; d[o + 3] = 255 }
  const t = CRK = new THREE.DataTexture(d, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t
}
/** 四層地面貼圖：同時解碼，解好直接送進顯示卡，不經過畫布讀回（慢手機省下一大段主執行緒時間） */
/** 值雜訊的格點：著色器一次雙線性取樣就等於算四個角 */
function lattice() { const d = new Uint8Array(4096); for (let i = 0; i < 4096; i++) { const v = Math.sin((i % 64) * 12.9898 + Math.floor(i / 64) * 78.233) * 43758.5453; d[i] = Math.floor((v - Math.floor(v)) * 255.99) } const t = new THREE.DataTexture(d, 64, 64, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t }
const layers = (names: string[], suf: string, size: number, srgb: boolean) => ktxArray(names.map((n) => `tex/${n}_${suf}.ktx2`), srgb, size)
/** 岩漿熱區：著色器和程式用同一個算得準的雜訊，踩到的地方才會和畫面一致 */
const gk = (x: number, y: number) => { const a = ((x % 61) + 61) % 61, b = ((y % 61) + 61) % 61, v = a * a * 0.1731 + b * b * 0.2713 + a * b * 0.0937 + a * 0.377 + b * 0.613; return v - Math.floor(v) }
const gq = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return lerp(lerp(gk(i, j), gk(i + 1, j), u), lerp(gk(i, j + 1), gk(i + 1, j + 1), u), v) }
/** 腳下是不是發光的岩漿裂縫（0..1） */
export function molten(x: number, z: number) {
  if (x > -40 || ashy(x, z) < 0.35 || ground(x, z) < 0.5) return 0; const ht = smooth(0.44, 0.68, gq(x * 0.034 + 21, z * 0.034 + 21) * 0.66 + gq(x * 0.12 + 4, z * 0.12 + 4) * 0.34); if (ht < 0.2) return 0
  const S = 256, d = cracks().image.data as Uint8Array, u = Math.floor((x / 38 - Math.floor(x / 38)) * S) % S, v = Math.floor((z / 38 - Math.floor(z / 38)) * S) % S, r = d[(v * S + u) * 4] / 255, w = lerp(0.014, 0.085, ht); return ht * (1 - smooth(w * 0.5, w * 1.15, r))
}
// 遷徙的熱氣沿主裂縫冒出。和地形頂點共用走向，間距以公尺計。
export function fissureX(x:number, z:number) {
  const axis = -214 + (z+108)*.33 + 3.1*Math.sin(z*.13) + .76*Math.sin(z*.54)
  const line = axis + 31*Math.round((x-axis)/31)
  let px = line
  for (let i=0;i<3;i++) px = line - 4.4*Math.sin((px+z)*.087)
  return px
}
export class Terrain {
  group = new THREE.Group(); mat!: THREE.MeshStandardMaterial; heightTex: THREE.DataTexture
  /** 遠處 2×2 併成一塊的地面 */ private blocks: { m: THREE.Mesh; q: { c: THREE.Vector3; r: number; m: THREE.Mesh; g: THREE.BufferGeometry[] }[] }[] = []
  private chunks: { c: THREE.Vector3; r: number; m: THREE.Mesh; g: THREE.BufferGeometry[] }[] = []
  uTile = { value: 1.7 }
  constructor() { const d = new Float32Array(N * N); d.set(H); this.heightTex = new THREE.DataTexture(d, N, N, THREE.RedFormat, THREE.FloatType); this.heightTex.needsUpdate = true }
  async load(size: number, normals: boolean) {
    const tiles=this.tiles()
    const names = ['litter', 'moss', 'mud', 'rock'], [alb, nr] = await Promise.all([layers(names, 'c', size, true), layers(names, 'n', normals ? size : 256, false)])
    this.mat = fx(new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 }), {
      key: 'terrain' + normals, ibl: 0.6, uniforms: { uAlb: { value: alb }, uNr: { value: nr }, uTile: this.uTile, uWet: G.uWet, uAsh: G.uAsh, uGrove: G.uGrove, uMarch: G.uMarch, uLava: G.uLava, uCrk: { value: cracks() }, uNoi: { value: lattice() } },
      vertPars: 'attribute vec4 splat; attribute vec2 sand; varying vec4 vSp; varying vec3 vNw; varying vec3 vSa; uniform float uMarch;', vert: `
        vSp = splat; vNw = normal; vSa = vec3(sand,0.);
        if (uMarch > .5) {
          float z = position.z;
          vSa.z = position.x + 214. - (z+108.)*.33 - 3.1*sin(z*.13) - .76*sin(z*.54) + 4.4*sin((position.x+z)*.087);
          float r = abs(mod(vSa.z+15.5,31.)-15.5);
          transformed.y += sand.y * (.14*smoothstep(.2,1.4,r)-.09) * (1.-smoothstep(1.4,3.8,r));
        }`,
      fragPars: `varying vec4 vSp; varying vec3 vNw; varying vec3 vSa; uniform float uMarch, uGrove, uWet, uAsh, uLava; uniform sampler2D uCrk; vec3 gE = vec3(0.0); uniform mediump sampler2DArray uAlb; uniform mediump sampler2DArray uNr; uniform float uTile; vec3 gN; float gR;
        uniform sampler2D uNoi; vec3 un(vec4 t){ return vec3(t.r, t.a, clamp(0.5 + (t.b - t.r) * 2.0, 0.0, 1.0)); } float gn(vec2 p){ vec2 i = floor(p), f = p - i; return textureLod(uNoi, (i + f*f*(3.0-2.0*f) + 0.5) / 64.0, 0.0).r; }
        float gk(vec2 p){ p = mod(p, 61.0); return fract(p.x * p.x * 0.1731 + p.y * p.y * 0.2713 + p.x * p.y * 0.0937 + p.x * 0.377 + p.y * 0.613); }
        float gq(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(gk(i), gk(i+vec2(1,0)), f.x), mix(gk(i+vec2(0,1)), gk(i+vec2(1,1)), f.x), f.y); }`,
      frag: [['#include <map_fragment>', /* glsl */`
        { vec2 p = vFogW.xz; float dist = distance(vFogW, cameraPosition); vec2 u1 = p / uTile, u2 = mat2(0.8, 0.6, -0.6, 0.8) * p / (uTile * 6.3); vec2 dx1 = dFdx(u1), dy1 = dFdy(u1), dx2 = dFdx(u2), dy2 = dFdy(u2);
          float far = smoothstep(uTile * 5.0, uTile * 22.0, dist); vec4 w = vSp; w += vec4(0.0, 0.0, 0.0, 0.0);
          vec4 hgt = vec4(0.0); vec3 A[4]; vec3 Nn[4];
          for (int i = 0; i < 4; i++) { A[i] = vec3(0.0); Nn[i] = vec3(0.5, 0.5, 0.5); if (w[i] > 0.02) { float l = float(i);
            vec3 a1 = far < 0.98 ? textureGrad(uAlb, vec3(u1, l), dx1, dy1).rgb : vec3(0.0), a2 = textureGrad(uAlb, vec3(u2, l), dx2, dy2).rgb; A[i] = mix(a1 * mix(0.8, 1.35, a2.g / max(0.02, 0.6 * (a1.g + a2.g))), a2, clamp(far, 0.0, 1.0));
            A[i] = far < 0.98 ? mix(a1 * (0.65 + 0.7 * smoothstep(0.02, 0.22, a2.g)), a2, far) : a2;
            ${normals ? 'vec3 n1 = far < 0.98 ? un(textureGrad(uNr, vec3(u1, l), dx1, dy1)) : vec3(0.5), n2 = un(textureGrad(uNr, vec3(u2, l), dx2, dy2)); Nn[i] = mix(n1, n2, far * 0.8);' : ''}
            hgt[i] = w[i] + Nn[i].z * 0.55 * step(0.02, w[i]); } }
          float mx = max(max(hgt.x, hgt.y), max(hgt.z, hgt.w)) - 0.22; vec4 b = max(hgt - mx, 0.0); b /= (b.x + b.y + b.z + b.w);
          vec3 c = A[0]*b.x + A[1]*b.y + A[2]*b.z + A[3]*b.w; float sand = smoothstep(0.30, 0.75, vSa.x); vec3 nn = Nn[0]*b.x + Nn[1]*b.y + Nn[2]*b.z + Nn[3]*b.w;
          float mac = gn(p * 0.045) * 0.6 + gn(p * 0.21 + 7.0) * 0.4; c *= 0.72 + 0.56 * mac;
          if (uGrove > .5) {
            float sun = smoothstep(.37,.67,mac + .18*(nn.z-.5));
            c *= mix(vec3(.55,.63,.68),vec3(1.26,1.12,.87),sun);
          }
          if (sand > 0.0) { float gl = dot(c, vec3(0.4, 0.4, 0.2)), rp = sin(p.x * 5.0 + gn(p * 0.5) * 7.0) * 0.5 + 0.5; vec3 sc = vec3(0.50, 0.405, 0.275) * (0.70 + gl * 1.6) * (0.90 + 0.10 * rp * (1.0 - far)); sc = mix(sc, vec3(0.62, 0.55, 0.42), smoothstep(0.72, 0.80, gn(p * 2.7)) * 0.35 * (1.0 - far)); c = mix(c, sc, sand); }
          // 河灘的深淺泥帶和礫粒沿著原法線分布。只取已讀回的材質，不追加貼圖採樣。
          if (p.y > 172.0 && p.y < 242.0 && vFogW.y < 1.4) {
            float bar = smoothstep(.0, .18, vFogW.y) * (1.0 - smoothstep(.55, 1.4, vFogW.y));
            float gravel = smoothstep(.38, .69, mac + (nn.z - .5) * .7);
            c *= mix(vec3(1.), mix(vec3(.48,.56,.59), vec3(1.28,1.17,.97), gravel), bar);
            nn.xy = (nn.xy - .5) * (1. + bar * .45) + .5;
          }
          float wet = 1.0 - smoothstep(0.02, 0.55 - sand * 0.2, vFogW.y + sin(uTime * 0.55 + p.y * 0.05) * 0.10 * sand); float pud = 0.0; if (uWet > 0.0) { vec2 pw = p + vec2(gn(p * 0.23 + 3.0), gn(p * 0.23 + 9.0)) * 5.0; float pn = gn(pw * 0.11) * 0.5 + gn(pw * 0.27 + 7.0) * 0.32 + gn(pw * 0.8 + 2.0) * 0.18; pud = uWet * smoothstep(0.60, 0.68, pn + b.z * 0.10) * smoothstep(0.82, 0.97, normalize(vNw).y); } c *= mix(1.0, 0.45, max(wet, uWet * 0.55)); gR = mix(0.95 - 0.12 * b.z, 0.32, max(wet, uWet * 0.6)); gR = mix(gR, 0.10, pud);
          if (uAsh > 0.0) { float a = uAsh * smoothstep(0.62, 0.92, normalize(vNw).y) * (0.30 + 0.70 * smoothstep(0.30, 0.62, gn(p * 0.21 + 4.0) * 0.6 + gn(p * 0.83) * 0.4)) * (1.0 - wet); c = mix(c, vec3(0.215, 0.232, 0.262) * (0.76 + 0.48 * gn(p * 3.1)), a * 0.86); }
          if (vSa.y > 0.01) { float al = smoothstep(0.08, 0.62, vSa.y + (gn(p * 0.45) - 0.5) * 0.35) * (1.0 - wet), n1 = gn(p * 0.35 + 2.0), n2 = gn(p * 1.9 + 5.0), gl = dot(c, vec3(0.33)); vec4 k = texture2D(uCrk, p / 38.0), k2 = texture2D(uCrk, p.yx / 13.0 + 0.37);
            vec3 bas = vec3(0.060, 0.054, 0.053) * (0.55 + 0.7 * n2 + gl * 2.2); bas *= mix(0.42, 1.0, smoothstep(0.0, 0.16, k2.r)); bas = mix(bas, vec3(0.235, 0.225, 0.222) * (0.72 + 0.5 * n2), smoothstep(0.50, 0.74, gn(p * 0.09 + 9.0) * 0.62 + n1 * 0.26 + k2.g * 0.12) * 0.8 * smoothstep(0.03, 0.14, k.r)); c = mix(c, bas, al); gR = mix(gR, 0.93, al);
            if (uMarch > .5) {
              // 大尺度的灰堆覆住原本的多邊形紋。黑色岩唇兩側的斜面向光方向相反。
              float seam = mod(vSa.z+15.5,31.)-15.5 + (n1-.5)*.86 + (n2-.5)*.25;
              float w = .09 + .52*smoothstep(.25,.8,mac*.55+n1*.45);
              float edge = abs(seam)-w, lip = 1.-smoothstep(0.,1.25,edge);
              float ash = smoothstep(.29,.72,mac+.21*(n2-.5));
              vec3 rock = mix(vec3(.033,.029,.031),vec3(.25,.24,.23),ash) * (.46+.57*n2+gl*1.8);
              c = mix(c,rock*(1.-.86*lip),al);
              nn.xy += al*lip*sign(seam)*vec2(-.33,.12)*(1.-smoothstep(.05,.8,abs(edge)));
              float flow = gn(p*.72+vec2(.0,uTime*.49));
              float hot = (1.-smoothstep(-.12,.08,edge)) * smoothstep(.14,.58,n2*.4+flow*.6);
              gE = al*uLava*(vec3(.65,.052,.004)*lip*lip*(.22+flow)
                + mix(vec3(1.1,.09,.008),vec3(5.,1.52,.19),flow)*hot);
            } else if (uLava > 0.0) { float ht = smoothstep(0.44, 0.68, gq(p * 0.034 + 21.0) * 0.66 + gq(p * 0.12 + 4.0) * 0.34), pu = 0.72 + 0.28 * sin(uTime * 1.1 + gn(p * 0.06) * 16.0), w = mix(0.014, 0.085, ht) * (0.45 + 1.1 * n1), co = smoothstep(w, w * 0.35, k.r), fi = smoothstep(0.045, 0.0, k2.r) * ht; float fl = gn(p * 0.8 + vec2(uTime * 0.22, -uTime * 0.13));
              gE = (mix(vec3(0.9, 0.07, 0.005), vec3(4.4, 1.15, 0.13), co * (0.45 + 0.75 * fl)) * co * (0.07 + 0.93 * ht) + vec3(0.62, 0.085, 0.012) * (exp(-k.r * 15.0) * ht * 0.75 + fi * 0.6)) * uLava * pu * al; c *= 1.0 - co * al * 0.8; } }
          diffuseColor.rgb = c; gN = vec3((nn.x * 2.0 - 1.0), 0.0, (nn.y * 2.0 - 1.0)) * mix(1.0, 0.5, far); }`],
        ['#include <roughnessmap_fragment>', 'float roughnessFactor = gR;'], ['#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += gE;'],
        ['#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize((viewMatrix * vec4(normalize(vNw + gN * 0.9), 0.0)).xyz);']],
    })
    this.build(await tiles); baked = null
  }
  private async tiles() {
    const {spl,snd,ah}=baked ?? surface(), input:TileInput={H,spl,snd,ah,N,CELL,HALF}
    if (typeof Worker!=='undefined') {
      let worker:Worker|undefined
      try {
        worker=new Worker(new URL('./tiles.worker.ts',import.meta.url),{type:'module'})
        return await watch(new Promise<ReturnType<typeof buildTiles>>((ok,no)=>{
          worker!.onmessage=e=>ok(e.data)
          worker!.onerror=e=>{e.preventDefault();no(e)}
          worker!.postMessage(input)
        }))
      } catch { /* 離線缺 Worker 仍可現算 */ } finally { worker?.terminate() }
    }
    return buildTiles(input)
  }
  private build(tiles:ReturnType<typeof buildTiles>) {
    const K=8
    for (const tile of tiles) {
      const ball=new THREE.Sphere(new THREE.Vector3().fromArray(tile.center),tile.radius)
      const g=tile.g.map(({P_,Q,W,Sd,I})=>{
        const B = new THREE.BufferGeometry(); B.setAttribute('position', new THREE.BufferAttribute(P_, 3)); B.setAttribute('normal', new THREE.BufferAttribute(Q, 3)); B.setAttribute('splat', new THREE.BufferAttribute(W, 4, true)); B.setAttribute('sand', new THREE.BufferAttribute(Sd, 2, true)); B.setIndex(new THREE.BufferAttribute(I, 1)); B.boundingSphere = ball; return B })
      const m = new THREE.Mesh(g[2], this.mat); m.receiveShadow = true; m.matrixAutoUpdate = false; this.group.add(m); this.chunks.push({ c: ball.center, r: ball.radius, m, g })
    }
    /* 遠處的地面 2×2 塊併成一塊畫：遠景關卡少一半以上的繪製次數，畫出來一模一樣 */
    for (let bj = 0; bj < K; bj += 2) for (let bi = 0; bi < K; bi += 2) {
      const q = [0, 1, K, K + 1].map((k) => this.chunks[bj * K + bi + k]), src = q.map((c) => c.g[2]), B = new THREE.BufferGeometry(), nv = src[0].attributes.position.count, ni = src[0].index!.count
      for (const k of ['position', 'normal', 'splat', 'sand']) { const a = src[0].attributes[k] as THREE.BufferAttribute, L = a.array.length, out = new (a.array.constructor as Float32ArrayConstructor)(L * 4); src.forEach((s, i) => out.set(s.attributes[k].array as Float32Array, L * i)); B.setAttribute(k, new THREE.BufferAttribute(out, a.itemSize, a.normalized)) }
      const I = new Uint16Array(ni * 4); src.forEach((s, i) => { const a = s.index!.array; for (let e = 0; e < ni; e++) I[ni * i + e] = a[e] + nv * i }); B.setIndex(new THREE.BufferAttribute(I, 1))
      const ball = q.reduce((b, c) => b.union(new THREE.Sphere(c.c, c.r)), new THREE.Sphere(q[0].c.clone(), q[0].r)); B.boundingSphere = ball; const m = new THREE.Mesh(B, this.mat); m.receiveShadow = true; m.matrixAutoUpdate = false; m.visible = false; this.group.add(m); this.blocks.push({ m, q })
    }
  }
  private lodX = 0; private lodZ = 0; private lodQ = -1; private margin = 0
  update(cam: THREE.Vector3, q: number) {
    // 鏡頭走的距離小於最近的切換邊界，沒有任何區塊可能換級。
    if (q === this.lodQ && Math.hypot(cam.x - this.lodX, cam.z - this.lodZ) < this.margin) return
    this.lodX = cam.x; this.lodZ = cam.z; this.lodQ = q
    const near = 57 + 30 * q, far = 57 + 150 * q
    let gap = Infinity
    for (const c of this.chunks) {
      const x = cam.x - c.c.x, z = cam.z - c.c.z, d = Math.sqrt(x * x + z * z)
      gap = Math.min(gap, Math.abs(d - near), Math.abs(d - far))
      const geometry = c.g[d < near ? 0 : d < far ? 1 : 2]
      if (c.m.geometry !== geometry) c.m.geometry = geometry
    }
    this.margin = gap
    for (const b of this.blocks) { let far = true; for (const c of b.q) if (c.m.geometry !== c.g[2]) far = false; if (b.m.visible !== far) { b.m.visible = far; for (const c of b.q) c.m.visible = !far } } }
}
/** 水面：深度漸層、菲涅耳、雙層波紋 */
// 閃電落點 xz 和瞬時亮度，沿用水面法線。
export const lightning = { value: new THREE.Vector3() }
// xy 是水面擾動中心，z 是強度，w 是波前半徑。共用既有水材質。
export const wake = { value: new THREE.Vector4() }
export function makeWater(height: THREE.Texture, env: { value: THREE.Texture | null }, nrm: THREE.Texture) {
  nrm.wrapS = nrm.wrapT = THREE.RepeatWrapping
  const m = new THREE.MeshStandardMaterial({ color: 0x1b2a24, roughness: 0.06, metalness: 0, transparent: true, depthWrite: false })
  fx(m, { key: 'water', ibl: 1, uniforms: { uBolt: lightning, uWake: wake, uHt: { value: height }, uWn: { value: nrm }, uRain: G.uRain }, fragPars: 'uniform vec3 uBolt; uniform vec4 uWake; uniform highp sampler2D uHt; uniform sampler2D uWn; uniform float uRain; vec3 wN; float rh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } vec2 rip(vec2 p, float t){ vec2 i = floor(p), f = fract(p) - 0.5; float k = rh(i), u = fract(t + k); vec2 o = f - (vec2(rh(i + 3.1), rh(i + 7.7)) - 0.5) * 0.5; float r = length(o); return o / max(r, 1e-3) * sin((r - u * 0.42) * 46.0) * smoothstep(0.09, 0.0, abs(r - u * 0.42)) * (1.0 - u); }',
    frag: [['#include <map_fragment>', /* glsl */`{ vec2 p = vFogW.xz; vec2 uv = (p + ${HALF.toFixed(1)}) / ${CELL.toFixed(1)}; uv = clamp(uv, vec2(0.0), vec2(319.99)); ivec2 i0 = ivec2(floor(uv)); vec2 f = fract(uv); float sea = smoothstep(176.0, 214.0, p.x);
        float h = mix(mix(texelFetch(uHt, i0, 0).r, texelFetch(uHt, i0 + ivec2(1,0), 0).r, f.x), mix(texelFetch(uHt, i0 + ivec2(0,1), 0).r, texelFetch(uHt, i0 + ivec2(1,1), 0).r, f.x), f.y);
        float dep = ${WATER.toFixed(1)} - h; vec2 fl = vec2(1.0, 0.25); vec3 n = texture2D(uWn, p * 0.11 + fl * uTime * 0.035).xyz + texture2D(uWn, p * 0.31 - fl.yx * uTime * 0.05).xyz + texture2D(uWn, p * 0.9 + uTime * 0.07).xyz * 0.6 - 1.3; n += (texture2D(uWn, p * vec2(0.035, 0.018) - vec2(uTime * 0.022, 0.0)).xyz * 2.0 - 1.0) * sea * 1.1; float riv = smoothstep(164.0, 186.0, p.y) * (1.0 - sea); if (riv > 0.0) n += (texture2D(uWn, vec2(p.x * 0.045 - uTime * 0.13, p.y * 0.13)).xyz * 2.0 - 1.0 + texture2D(uWn, vec2(p.x * 0.11 - uTime * 0.27, p.y * 0.24)).xyz - 0.5) * riv * 0.9; float nk = mix(0.42, 0.62, sea) / (1.0 + distance(vFogW, cameraPosition) * 0.004); wN = normalize(vec3(n.x * nk, 1.0, n.y * nk)); if (uRain > 0.0) { float rf = uRain * smoothstep(60.0, 8.0, distance(vFogW, cameraPosition)); if (rf > 0.0) { vec2 q = rip(p * 1.3, uTime * 1.3) + rip(p * 2.1 + 5.0, uTime * 1.7); wN = normalize(wN + vec3(q.x, 0.0, q.y) * 0.55 * rf); } }
        diffuseColor.rgb = mix(mix(vec3(0.10, 0.105, 0.07), vec3(0.012, 0.03, 0.028), smoothstep(0.0, 1.6, dep)), mix(vec3(0.085, 0.135, 0.115), vec3(0.008, 0.034, 0.045), smoothstep(0.0, 3.2, dep)), sea); diffuseColor.a = smoothstep(0.0, 0.10, dep) * mix(0.42, 0.95, smoothstep(0.0, 0.9, dep));
        if (uWake.z > 0.0) {
          vec2 delta = p - uWake.xy;
          float r = length(delta), wave = r - uWake.w + n.x * .14;
          float lift = uWake.z * (1.0 - smoothstep(.05, .9, abs(wave))) * smoothstep(.04, .38, r);
          wN = normalize(wN + vec3(delta.x, 0., delta.y) * (sin(wave * 10.) * lift / max(r, .01)));
          diffuseColor.rgb += (.10 + n.y * .08) * lift;
        }
        float foam = smoothstep(0.16, 0.02, dep + (n.x + n.y) * 0.09) * step(0.0, dep); diffuseColor.rgb += foam * 0.05; if (riv > 0.0) { /* 水流拉出的泡沫線 */ float st = texture2D(uWn, vec2(p.x * 0.030 - uTime * 0.085, p.y * 0.34)).r * texture2D(uWn, vec2(p.x * 0.012 - uTime * 0.03, p.y * 0.09 + 0.4)).g, f2 = smoothstep(0.36, 0.52, st + smoothstep(1.3, 0.2, dep) * 0.10) * riv * step(0.02, dep); diffuseColor.rgb = mix(diffuseColor.rgb, uFogCol * 0.85 + 0.03, f2 * (0.32 + 0.24 * (1.0 - smoothstep(0.18, 1.2, dep)))); }
        if (sea > 0.0) { float w = dep * 3.4 + uTime * 0.62 + (n.x * 1.6 + texture2D(uWn, p * 0.021).g * 5.0), cr = pow(0.5 + 0.5 * sin(w), 9.0) * smoothstep(1.5, 0.15, dep) * step(0.0, dep), lace = smoothstep(0.42, 0.62, texture2D(uWn, p * 0.42 + uTime * 0.02).g + texture2D(uWn, p * 0.13).r * 0.35 - 0.1), fm = clamp((cr * (0.45 + 0.75 * lace) + smoothstep(0.20, 0.0, dep + n.x * 0.05) * step(0.0, dep) * lace) * sea, 0.0, 1.0); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.82, 0.80), fm * 0.85); diffuseColor.a = max(diffuseColor.a, fm * 0.9); } }`],
      ['#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(wN, 0.0)).xyz);'],
      ['#include <opaque_fragment>', `{
        if (uBolt.z > 0.0) {
          vec3 ray = reflect(normalize(vFogW-cameraPosition),wN);
          vec2 delta = uBolt.xy-vFogW.xz;
          float glint = max(0.0,dot(normalize(delta),normalize(ray.xz)));
          outgoingLight += vec3(.54,.74,1.) * uBolt.z * (.08 + 1.6*pow(glint,96.)*smoothstep(0.,.1,ray.y)) / (1.+.00065*dot(delta,delta));
        }
        float fr = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 4.0); diffuseColor.a = clamp(diffuseColor.a + fr * 0.6 * step(0.01, diffuseColor.a), 0.0, 1.0); }
#include <opaque_fragment>`]] })
  void env; const q = [[-HALF, HALF, -HALF, HALF], [HALF, HALF + 1500, -1500, 1500], [HALF - 78, HALF, HALF, 1500], [HALF - 78, HALF, -1500, -HALF]], g = new THREE.BufferGeometry(), P_: number[] = [], I: number[] = []; for (const [a, b, c, d] of q) { const o = P_.length / 3; P_.push(a, 0, c, a, 0, d, b, 0, d, b, 0, c); I.push(o, o + 1, o + 2, o, o + 2, o + 3) }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P_, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P_.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P_.length / 3 * 2), 2)); g.setIndex(I); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); const w = new THREE.Mesh(g, m); w.position.y = WATER; w.receiveShadow = true; w.renderOrder = 2; return w
}
void G
