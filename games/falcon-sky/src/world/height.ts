import { clamp, fbm2, rng, smooth } from '../core/math'

/** 高度圖與森林密度的純計算：背景執行緒、主執行緒、測試共用，不碰畫面 */
export const N = 2048, SIZE = 8192, CELL = 4, M = 1024
export interface World { /** 0 北方的家、1 南方 */ place?: number; nest: [number, number, number]; river: [number, number, number][] }

/** 目前這個世界：高度 = H*0.1-60、1024 格森林密度 */ export let H: Uint16Array, forest: Uint8Array
export const setField = (h: Uint16Array, f: Uint8Array) => { H = h; forest = f }
const mirror = (i: number) => { i = ((i % (2 * N)) + 2 * N) % (2 * N); return i < N ? i : 2 * N - 1 - i }
/** 地面高度（公尺）；世界外以鏡射延伸 */
export function heightAt(x: number, z: number) {
  const u = (x + SIZE / 2) / CELL - .5, v = (z + SIZE / 2) / CELL - .5
  const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j
  const i0 = mirror(i), i1 = mirror(i + 1), j0 = mirror(j) * N, j1 = mirror(j + 1) * N
  return ((H[j0 + i0] * (1 - a) + H[j0 + i1] * a) * (1 - b) + (H[j1 + i0] * (1 - a) + H[j1 + i1] * a) * b) * .1 - 60
}
/** 地面或海面，取較高者 */
export const surfaceAt = (x: number, z: number) => Math.max(heightAt(x, z), 0)
export function forestAt(x: number, z: number) {
  const i = clamp(Math.floor((x + SIZE / 2) / 8), 0, 1023), j = clamp(Math.floor((z + SIZE / 2) / 8), 0, 1023)
  return forest[j * 1024 + i] / 255
}

/** 解開高度圖；檔尾如果跟著一份 1024 格森林密度就一起帶回來 */
export async function unpack(buf: ArrayBuffer): Promise<[Uint16Array<ArrayBuffer>, Uint8Array<ArrayBuffer> | null]> {
  let raw = new Uint8Array(buf)
  // 有些伺服器會自作主張解壓縮，先看檔頭
  if (raw[0] === 0x1f && raw[1] === 0x8b) raw = new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  const n2 = N * N, H = new Uint16Array(n2); if (raw.length < n2 * 2) throw new Error('地形資料不完整')
  for (let y = 0, k = 0; y < N; y++) for (let x = 0; x < N; x++, k++) {
    const zz = raw[k] | (raw[k + n2] << 8), p = zz & 1 ? -((zz + 1) >> 1) : zz >> 1
    H[k] = p + (y === 0 ? (x ? H[k - 1] : 0) : x === 0 ? H[k - N] : H[k - 1] + H[k - N] - H[k - N - 1])
  }
  return [H, raw.length >= n2 * 2 + M * M ? raw.slice(n2 * 2, n2 * 2 + M * M) : null]
}
/** 1024 格森林密度：便宜的條件先算，長不了樹的地方就不必算雜訊 */
export function plant(H: Uint16Array, world: World): Uint8Array<ArrayBuffer> {
  const forest = new Uint8Array(M * M), nestX = world.nest[0], nestZ = world.nest[2]
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const k = (j * 2) * N + i * 2, h = H[k] * .1 - 60; if (h < 5 || h > 840) continue
    const x = (i + .5) * 8 - SIZE / 2; if (x < -1600) continue
    const z = (j + .5) * 8 - SIZE / 2, i1 = Math.min(i * 2 + 2, N - 1), j1 = Math.min(j * 2 + 2, N - 1)
    const sx = (H[j * 2 * N + i1] - H[k]) * .1 / 8, sz = (H[j1 * N + i * 2] - H[k]) * .1 / 8, s = Math.hypot(sx, sz); if (s >= .95) continue
    const open = smooth(90, 260, Math.hypot(x - nestX, z - nestZ)); if (open <= 0) continue
    // 海風大的崖頂沒有樹；山高處、陡坡稀疏；林緣用雜訊
    const n = fbm2(x / 420, z / 420, 5) * 1.6 + fbm2(x / 90, z / 90, 3) * .5
    let d = smooth(-.12, .2, n + smooth(-900, 900, x) * .5 - .12)
    d *= smooth(.95, .55, s) * smooth(640, 430, h + n * 90)
    d *= smooth(-1250, -760, x + n * 160)
    d *= open
    forest[j * M + i] = d * 255
  }
  // 河道兩側留白
  for (const [rx, rz] of world.river) for (let b = -7; b <= 7; b++) for (let a = -7; a <= 7; a++) {
    const i = Math.floor((rx + SIZE / 2) / 8) + a, j = Math.floor((rz + SIZE / 2) / 8) + b
    if (i >= 0 && j >= 0 && i < M && j < M) forest[j * M + i] *= smooth(3.6, 7, Math.hypot(a, b))
  }
  return forest
}
/** 每 32 格一塊的最低、最高高度，地形剔除用 */
export function ranges(H: Uint16Array): [Float32Array<ArrayBuffer>, Float32Array<ArrayBuffer>] {
  const n = N >> 5, lo = new Float32Array(n * n), hi = new Float32Array(n * n)
  for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) { let x = 65535, y = 0; for (let j = b << 5; j < b + 1 << 5; j++) for (let k = j * N + (a << 5), e = k + 32; k < e; k++) { const h = H[k]; if (h < x) x = h; if (h > y) y = h } lo[b * n + a] = x * .1 - 60; hi[b * n + a] = y * .1 - 60 }
  return [lo, hi]
}
/** 可拼接的多尺度雜訊貼圖（R 大尺度、G 中、B 細） */
export function noiseBytes(): Uint8Array<ArrayBuffer> {
  const S = 256, d = new Uint8Array(S * S * 4), chans: Float32Array[] = []
  for (let c = 0; c < 3; c++) {
    const out = new Float32Array(S * S); let amp = 1
    for (let o = 0; o < 5; o++) {
      const f = (c === 0 ? 4 : c === 1 ? 7 : 12) << o; if (f > 128) break
      const r = rng(c * 31 + o * 7 + 1), g = Float32Array.from({ length: f * f }, r)
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const u = x / S * f, v = y / S * f, i = Math.floor(u), j = Math.floor(v); let a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b)
        const q = (p: number, w: number) => g[((j + w) % f) * f + (i + p) % f]
        out[y * S + x] += amp * ((q(0, 0) * (1 - a) + q(1, 0) * a) * (1 - b) + (q(0, 1) * (1 - a) + q(1, 1) * a) * b)
      }
      amp *= .55
    }
    let mn = 9, mx = -9; for (const v of out) { mn = Math.min(mn, v); mx = Math.max(mx, v) } for (let i = 0; i < out.length; i++) out[i] = (out[i] - mn) / (mx - mn); chans.push(out)
  }
  for (let i = 0; i < S * S; i++) { d[i * 4] = chans[0][i] * 255; d[i * 4 + 1] = chans[1][i] * 255; d[i * 4 + 2] = chans[2][i] * 255; d[i * 4 + 3] = 255 }
  return d
}
