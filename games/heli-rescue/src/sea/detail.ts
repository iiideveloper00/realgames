import { RawTexture2DArray } from '@babylonjs/core/Materials/Textures/rawTexture2DArray'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { Constants } from '@babylonjs/core/Engines/constants'
import type { Scene } from '@babylonjs/core/scene'
import { rng } from '../core/math'
/** 小浪細節：載入時用逆 FFT 算出一段會無縫循環、可無縫拼接的真實海面斜率動畫（N×N×F 張）。 */
export const DETAIL_F = 32, DETAIL_T = 6.4, DETAIL_L = 24
function fft(re: Float64Array, im: Float64Array, n: number, off: number, st: number, cs: Float64Array, sn: Float64Array) {
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const a = off + i * st, c = off + j * st; let t = re[a]; re[a] = re[c]; re[c] = t; t = im[a]; im[a] = im[c]; im[c] = t } }
  for (let len = 2; len <= n; len <<= 1) { const h = len >> 1, step = n / len; for (let i = 0; i < n; i += len) for (let k = 0; k < h; k++) { const a = off + (i + k) * st, b = a + h * st, c = cs[k * step], s = sn[k * step], r = re[b] * c - im[b] * s, m = re[b] * s + im[b] * c; re[b] = re[a] - r; im[b] = im[a] - m; re[a] += r; im[a] += m } }
}
function fft2(re: Float64Array, im: Float64Array, n: number, cs: Float64Array, sn: Float64Array) { for (let y = 0; y < n; y++) fft(re, im, n, y * n, 1, cs, sn); for (let x = 0; x < n; x++) fft(re, im, n, x, n, cs, sn) }
export function* bakeDetail(n: number): Generator<undefined, Uint8Array> {
  const N2 = n * n, F = DETAIL_F, data = new Uint8Array(N2 * 4 * F), r = rng(77), dk = 2 * Math.PI / DETAIL_L, w0 = 2 * Math.PI / DETAIL_T
  const cs = new Float64Array(n / 2), sn = new Float64Array(n / 2); for (let i = 0; i < n / 2; i++) { cs[i] = Math.cos(2 * Math.PI * i / n); sn[i] = Math.sin(2 * Math.PI * i / n) }
  const gs = () => Math.sqrt(-2 * Math.log(1 - r() * 0.999999)) * Math.cos(2 * Math.PI * r())
  const hr = new Float64Array(N2), hi = new Float64Array(N2), om = new Float64Array(N2), KX = new Float64Array(N2), KZ = new Float64Array(N2)
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const kx = (i < n / 2 ? i : i - n) * dk, kz = (j < n / 2 ? j : j - n) * dk, k = Math.hypot(kx, kz), q = j * n + i; KX[q] = kx; KZ[q] = kz; if (k < 1e-6) continue
    const c = kz / k, spread = c > 0 ? 0.12 + 0.88 * c * c : 0.06, lam = 2 * Math.PI / k
    // Phillips 譜，去掉已由大浪負責的長波與快到取樣極限的短波
    const P = Math.pow(k, -4.5) * spread * Math.exp(-Math.pow(lam / 11, 4)) * Math.exp(-k * k * 0.006), a = Math.sqrt(P / 2)
    hr[q] = gs() * a; hi[q] = gs() * a; om[q] = Math.max(1, Math.round(Math.sqrt(9.81 * k) / w0)) * w0
  }
  const a = new Float64Array(N2), b = new Float64Array(N2), c = new Float64Array(N2), d = new Float64Array(N2); let sc = 0, hsC = 0
  for (let f = 0; f < F; f++) {
    yield; const t = f / F * DETAIL_T
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const q = j * n + i, m = ((n - j) % n) * n + (n - i) % n, C = Math.cos(om[q] * t), S = Math.sin(om[q] * t), C2 = Math.cos(om[m] * t), S2 = Math.sin(om[m] * t)
      // h(k,t) = h0(k)e^{-iwt} + conj(h0(-k))e^{iwt}
      const R = hr[q] * C + hi[q] * S + hr[m] * C2 + hi[m] * S2, I = hi[q] * C - hr[q] * S - hi[m] * C2 + hr[m] * S2, kx = KX[q], kz = KZ[q], k = Math.hypot(kx, kz) || 1
      // 斜率 sx = i kx h，sz = i kz h；一次複數 FFT 同時算兩個實數場：X = sx + i sz
      a[q] = -kx * I - kz * R; b[q] = kx * R - kz * I
      // 高度 + i * 收縮量(∝ k h)
      c[q] = R - k * I; d[q] = I + k * R
    }
    fft2(a, b, n, cs, sn); fft2(c, d, n, cs, sn)
    if (!f) { let s = 0, e = 0; for (let q = 0; q < N2; q++) { s += a[q] * a[q] + b[q] * b[q]; e += d[q] * d[q] } sc = 1 / (Math.sqrt(s / N2 / 2) * 3.6); hsC = 1 / (Math.sqrt(e / N2) * 3.2) }
    let o = f * N2 * 4; for (let q = 0; q < N2; q++) { data[o++] = Math.max(0, Math.min(255, 127.5 + 127.5 * a[q] * sc)); data[o++] = Math.max(0, Math.min(255, 127.5 + 127.5 * b[q] * sc)); data[o++] = Math.max(0, Math.min(255, 127.5 + 127.5 * d[q] * hsC)); data[o++] = 255 }
  }
  return data
}
export function makeDetail(scene: Scene, data: Uint8Array) {
  const F = DETAIL_F, n = Math.round(Math.sqrt(data.length / 4 / F)), tex = new RawTexture2DArray(data, n, n, F, Constants.TEXTUREFORMAT_RGBA, scene, true, false, Texture.TRILINEAR_SAMPLINGMODE)
  tex.wrapU = tex.wrapV = Texture.WRAP_ADDRESSMODE; tex.anisotropicFilteringLevel = 4
  return tex
}
