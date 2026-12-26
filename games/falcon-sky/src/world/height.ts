import { fbm2, smooth } from '../core/math'

/** 高度圖與森林密度的純計算：背景執行緒、主執行緒、測試共用，不碰畫面 */
export const N = 2048, SIZE = 8192, CELL = 4, M = 1024
export interface World { nest: [number, number, number]; river: [number, number, number][] }

export async function unpack(buf: ArrayBuffer): Promise<Uint16Array<ArrayBuffer>> {
  let raw = new Uint8Array(buf)
  // 有些伺服器會自作主張解壓縮，先看檔頭
  if (raw[0] === 0x1f && raw[1] === 0x8b) raw = new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  const n2 = N * N, H = new Uint16Array(n2)
  for (let y = 0, k = 0; y < N; y++) for (let x = 0; x < N; x++, k++) {
    const zz = raw[k] | (raw[k + n2] << 8), p = zz & 1 ? -((zz + 1) >> 1) : zz >> 1
    H[k] = p + (y === 0 ? (x ? H[k - 1] : 0) : x === 0 ? H[k - N] : H[k - 1] + H[k - N] - H[k - N - 1])
  }
  return H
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
