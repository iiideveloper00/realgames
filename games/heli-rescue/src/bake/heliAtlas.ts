// 逐像素算出機身圖集：塗裝、鉚釘、鈑線、窗框、油污。輸出 顏色(+透空)、法線、ORM
import { bodyP, cowlP, finP, glassD, doorD, DOOR, type P3 } from '../heli/loft'
import { clamp, fbm3, smooth } from '../core/math'
export const AW = 2048, AH = 1536
type Part = { f: (u: number, v: number) => P3; x: number; y: number; w: number; h: number; id: number }
export const PARTS: Part[] = [{ f: bodyP, x: 0, y: 0, w: 2048, h: 1024, id: 0 }, { f: cowlP, x: 0, y: 1024, w: 1024, h: 512, id: 1 }, { f: finP, x: 1024, y: 1024, w: 1024, h: 512, id: 2 }]
function textMask(txt: string, font: string) { const c = document.createElement('canvas'); c.width = 1024; c.height = 192; const x = c.getContext('2d')!; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(txt, 512, 100); const d = x.getImageData(0, 0, 1024, 192).data; return (u: number, v: number) => (u < 0 || v < 0 || u >= 1 || v >= 1 ? 0 : d[(((v * 192) | 0) * 1024 + ((u * 1024) | 0)) * 4 + 3] / 255) }
export function bakeHeli() {
  const T1 = textMask('海上搜救', '900 150px "Microsoft JhengHei",sans-serif'), T2 = textMask('RESCUE', '900 170px "Arial Black",Arial'), T3 = textMask('H-307', '700 150px Arial')
  const mk = () => { const c = document.createElement('canvas'); c.width = AW; c.height = AH; const x = c.getContext('2d')!; return { c, x, d: x.createImageData(AW, AH) } }
  const C = mk(), N = mk(), R = mk(), H = new Float32Array(AW * AH)
  const line = (d: number, w: number) => clamp(1 - Math.abs(d) / w)
  const near = (x: number, arr: number[]) => { let b = 9; for (const a of arr) if (Math.abs(x - a) < Math.abs(b)) b = x - a; return b }
  const FR = [-8.4, -7.3, -6.2, -5.1, -4.1, -3.1, -2.35, -1.3, 1.72, 2.4, 3.86, 5.05, 5.7], ST = [-0.78, 0.98]
  for (const P of PARTS) for (let j = 0; j < P.h; j++) for (let i = 0; i < P.w; i++) {
    const u = (i + 0.5) / P.w, v = 1 - (j + 0.5) / P.h, o = (P.y + j) * AW + P.x + i, p = P.f(u, v), e = 0.002
    const a = P.f(Math.max(0, u - e), v), b = P.f(Math.min(1, u + e), v), c = P.f(u, (v - e + 1) % 1), d = P.f(u, (v + e) % 1)
    const A = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], B = [d[0] - c[0], d[1] - c[1], d[2] - c[2]]; let n: P3 = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]]; const l = Math.hypot(...n) || 1; n = [n[0] / l, n[1] / l, n[2] / l]; if (P.id < 2 ? n[0] * p[0] + n[1] * (p[1] - (P.id ? 1.4 : 0)) < 0 : n[0] * p[0] < 0) n = [-n[0], -n[1], -n[2]]
    const nf = fbm3(p[0] * 2.1 + 5, p[1] * 2.1, p[2] * 2.1, 5), fine = fbm3(p[0] * 26, p[1] * 26, p[2] * 26, 3)
    let col = [0.80, 0.81, 0.80], ro = 0.30, me = 0, h = 0, al = 1
    const [x, y, z] = p, yy = P.id === 0 ? y : P.id === 1 ? 9 : -9
    // 塗裝：上白下橘，尾段全橘，中間深藍細帶
    const edge = P.id === 2 ? 9 : -0.46 + 2.9 * smooth(-1.2, -5.6, z) - 0.55 * smooth(3.2, 6.2, z), s = yy - edge
    const org = [0.80, 0.155, 0.030], navy = [0.020, 0.045, 0.11]
    if (P.id === 1) { const k = smooth(-1.9, -2.5, z); col = col.map((q, t) => q + (org[t] - q) * k) }
    else if (s < 0) col = org.slice(); if (P.id === 0 && Math.abs(s - 0.075) < 0.055) col = navy.slice()
    if (P.id === 2) { if (Math.abs(p[1] - 2.55) < 0.16) col = [0.8, 0.81, 0.8]; if (Math.abs(p[1] - 2.55) > 0.2 && Math.abs(p[1] - 2.55) < 0.25) col = navy.slice() }
    if (P.id === 0 && z > 4.7 && Math.abs(x) < 0.62 - (z - 4.7) * 0.18 && n[1] > 0.35 && y > -0.62) { col = [0.028, 0.030, 0.032]; ro = 0.75 }
    // 文字
    if (P.id === 0 && Math.abs(n[0]) > 0.3) {
      const sd = x > 0 ? 1 : -1, put = (T: (u: number, v: number) => number, cz: number, cy: number, w: number, c3: number[]) => { const k = T(((z - cz) * sd) / w + 0.5, (cy - y) / (w * 0.1875) + 0.5); if (k > 0) col = col.map((q, t) => q + (c3[t] - q) * k) }
      put(T1, -5.6 + 0.35, 0.70, 2.9, [0.86, 0.87, 0.86]); put(T3, -7.95, 0.92, 0.95, [0.86, 0.87, 0.86]); if (x < 0) put(T2, -0.55, -0.63 - 0.03, 2.9, [0.86, 0.87, 0.86]); else put(T2, -1.95, -0.66, 1.5, [0.86, 0.87, 0.86])
    }
    // 鈑線與鉚釘
    if (P.id < 2) {
      const fz = near(z, P.id === 0 ? FR : [-3, -1.9, -0.7, 0.55, 1.75]), sy = P.id === 0 ? near(y, ST) : Math.abs(near(x, [0.62, -0.62])), L = Math.max(line(fz, 0.009), n[0] ** 2 > 0.12 || P.id === 1 ? line(sy, 0.009) : 0), door = Math.max(line(doorD([Math.abs(x), y, z]) - 0.0, 0.012), line(P.id === 0 && Math.abs(n[0]) > 0.4 ? Math.max(Math.abs(z - 3.12) - 0.70, Math.abs(y + 0.04) - 1.06) : 1, 0.010))
      const g = Math.max(L, P.id === 0 ? door : 0); h -= g * 0.9; col = col.map((q) => q * (1 - 0.55 * g)); const arc = Math.atan2(x, y - 0.1) * 1.1
      for (const off of [-0.032, 0.032]) { if (Math.abs(fz - off) < 0.012) { const t = ((arc / 0.05) % 1 + 1) % 1 - 0.5, q = Math.hypot(t * 0.05, fz - off); if (q < 0.0085) { h += 0.55 * (1 - q / 0.0085); col = col.map((w) => w * 0.93) } } if (Math.abs(sy - off) < 0.012 && Math.abs(n[0]) > 0.35) { const t = ((z / 0.05) % 1 + 1) % 1 - 0.5, q = Math.hypot(t * 0.05, sy - off); if (q < 0.0085) { h += 0.55 * (1 - q / 0.0085); col = col.map((w) => w * 0.93) } } }
    } else { const L = Math.max(line(near(p[1], [1.5, 2.2, 2.95]), 0.009), line(z + 8.0 + 1.55 * u + (2.05 - 0.95 * u) * 0.42, 0.014)); h -= L; col = col.map((q) => q * (1 - 0.55 * L)) }
    // 使用痕跡
    const wear = clamp(nf * 1.4); col = col.map((q) => q * (0.94 + 0.12 * nf + 0.05 * fine)); ro += 0.16 * nf + 0.10 * fine + 0.10 * wear
    if (P.id === 0) { const belly = smooth(-0.5, -1.1, y) * (0.35 + 0.65 * smooth(4, -4, z)); const streak = clamp(fbm3(x * 9, y * 9, z * 0.6, 4) * 1.6 + 0.2); const k = belly * streak * 0.55; col = col.map((q, t) => q * (1 - k) + [0.05, 0.045, 0.04][t] * k); ro += k * 0.3 }
    const soot = P.id === 1 ? smooth(-1.9, -2.9, z) * smooth(0.35, 0.6, Math.abs(x)) : P.id === 0 ? smooth(-2.6, -3.6, z) * smooth(-7.6, -4.2, z) * smooth(0.75, 1.0, y) : 0
    if (soot > 0) { const k = soot * clamp(0.55 + nf * 1.2) * 0.75; col = col.map((q) => q * (1 - k) + 0.022 * k); ro += 0.35 * k }
    // 玻璃與膠條
    if (P.id === 0) {
      const g = glassD(p, n), dr = doorD(p)
      if (dr < 0) { al = 0; const w = Math.max(Math.abs(z - DOOR.z) - 0.42, Math.abs(y - 0.44) - 0.36); if (w < 0) { col = [0.012, 0.016, 0.018]; ro = 0.08 } else if (w < 0.05) { col = [0.02, 0.02, 0.02]; ro = 0.7; h += 0.4 } if (dr > -0.02) { col = [0.03, 0.03, 0.03]; h -= 0.5 } if (Math.abs(z - DOOR.z + 0.86) < 0.09 && Math.abs(y + 0.12) < 0.03) { col = [0.05, 0.05, 0.05]; h += 0.8 } }
      else if (g < 0) { al = 0; col = [0.02, 0.02, 0.02] } else if (g < 0.055) { col = [0.022, 0.022, 0.024]; ro = 0.62; h += 0.7 * Math.sin(clamp(g / 0.055) * Math.PI) }
    }
    H[o] = h; const q = o * 4, sr = (t: number) => Math.round(255 * Math.pow(clamp(t), 1 / 2.2)); C.d.data[q] = sr(col[0]); C.d.data[q + 1] = sr(col[1]); C.d.data[q + 2] = sr(col[2]); C.d.data[q + 3] = 255
    N.d.data[q + 3] = R.d.data[q + 3] = 255; const occ = P.id === 0 ? 1 - 0.35 * smooth(1.05, 1.35, y) * smooth(-3.8, -3, z) * smooth(3, 2.6, z) : 1; R.d.data[q] = 255 * occ; R.d.data[q + 1] = 255 * clamp(ro, 0.06, 1); R.d.data[q + 2] = 255 * me; H[o] = h; (H as any)
    if (!al) R.d.data[q + 2] = 0; AL[o] = al
  }
  for (const P of PARTS) for (let j = 0; j < P.h; j++) for (let i = 0; i < P.w; i++) { const g = (a: number, b: number) => H[(P.y + clamp(b, 0, P.h - 1)) * AW + P.x + clamp(a, 0, P.w - 1)], dx = (g(i + 1, j) - g(i - 1, j)) * 0.9, dy = (g(i, j - 1) - g(i, j + 1)) * 0.9, l = Math.hypot(dx, dy, 1), q = ((P.y + j) * AW + P.x + i) * 4; N.d.data[q] = 127.5 - 127.5 * dx / l; N.d.data[q + 1] = 127.5 - 127.5 * dy / l; N.d.data[q + 2] = 127.5 + 127.5 / l }
  const M = mk(); for (let i = 0; i < AW * AH; i++) { M.d.data[i * 4] = M.d.data[i * 4 + 1] = M.d.data[i * 4 + 2] = AL[i] * 255; M.d.data[i * 4 + 3] = 255 }
  const half = (m: { c: HTMLCanvasElement }) => { const c = document.createElement('canvas'); c.width = AW / 2; c.height = AH / 2; const x = c.getContext('2d')!; x.imageSmoothingQuality = 'high'; x.drawImage(m.c, 0, 0, AW / 2, AH / 2); return c }
  for (const m of [C, N, R, M]) m.x.putImageData(m.d, 0, 0)
  return { heli_c: C.c, heli_n: N.c, heli_r: half(R), heli_m: half(M) }
}
const AL = new Float32Array(AW * AH).fill(1)
