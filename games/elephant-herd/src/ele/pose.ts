import type { Skel } from './asset'
/** 輕量骨架：四元數與位置都放在平的陣列裡，不用 three 的物件（一群十幾隻、每隻四十幾根骨頭，每格都要算）。
 *  l＝相對父骨的旋轉；g／p＝模型空間（單位＝雕塑公尺）的旋轉與位置。wq 有設的骨頭（腿）直接指定模型空間旋轉。 */
export class Pose {
  l: Float32Array; g: Float32Array; p: Float32Array; private fixed: Uint8Array
  constructor(public s: Skel) { this.l = new Float32Array(s.n * 4); this.g = new Float32Array(s.n * 4); this.p = new Float32Array(s.n * 3); this.fixed = new Uint8Array(s.n); this.clear() }
  clear() { this.l.fill(0); for (let i = 3; i < this.l.length; i += 4) this.l[i] = 1; this.fixed.fill(0) }
  /** 以 YXZ 順序設定（rx 俯仰、ry 左右、rz 側傾） */
  e(i: number, rx: number, ry: number, rz: number) {
    const a = Math.sin(rx / 2), A = Math.cos(rx / 2), b = Math.sin(ry / 2), B = Math.cos(ry / 2), c = Math.sin(rz / 2), C = Math.cos(rz / 2), o = i * 4, l = this.l
    l[o] = a * B * C + A * b * c; l[o + 1] = A * b * C - a * B * c; l[o + 2] = A * B * c - a * b * C; l[o + 3] = A * B * C + a * b * c
  }
  axis(i: number, x: number, y: number, z: number, a: number) { const s = Math.sin(a / 2), o = i * 4; this.l[o] = x * s; this.l[o + 1] = y * s; this.l[o + 2] = z * s; this.l[o + 3] = Math.cos(a / 2) }
  /** 直接指定一根骨頭在模型空間的旋轉 */
  fix(i: number, x: number, y: number, z: number, w: number) { const o = i * 4; this.g[o] = x; this.g[o + 1] = y; this.g[o + 2] = z; this.g[o + 3] = w; this.fixed[i] = 1 }
  /** 從第 a 根算到第 b 根（父骨一定排在前面）。根骨的平移由 rx ry rz 給 */
  solve(a = 0, b = this.s.n, ox = 0, oy = 0, oz = 0) {
    const { parent, rest } = this.s, l = this.l, g = this.g, p = this.p
    for (let i = a; i < b; i++) {
      const q = parent[i], o = i * 4, t = i * 3
      if (q < 0) { if (!this.fixed[i]) { g[o] = l[o]; g[o + 1] = l[o + 1]; g[o + 2] = l[o + 2]; g[o + 3] = l[o + 3] } p[t] = rest[t] + ox; p[t + 1] = rest[t + 1] + oy; p[t + 2] = rest[t + 2] + oz; continue }
      const k = q * 4, X = g[k], Y = g[k + 1], Z = g[k + 2], W = g[k + 3]
      if (!this.fixed[i]) { const x = l[o], y = l[o + 1], z = l[o + 2], w = l[o + 3]; g[o] = W * x + X * w + Y * z - Z * y; g[o + 1] = W * y - X * z + Y * w + Z * x; g[o + 2] = W * z + X * y - Y * x + Z * w; g[o + 3] = W * w - X * x - Y * y - Z * z }
      const u = q * 3, vx = rest[t] - rest[u], vy = rest[t + 1] - rest[u + 1], vz = rest[t + 2] - rest[u + 2], cx = Y * vz - Z * vy + W * vx, cy = Z * vx - X * vz + W * vy, cz = X * vy - Y * vx + W * vz
      p[t] = p[u] + vx + 2 * (Y * cz - Z * cy); p[t + 1] = p[u + 1] + vy + 2 * (Z * cx - X * cz); p[t + 2] = p[u + 2] + vz + 2 * (X * cy - Y * cx)
    }
  }
  /** 模型空間的點：綁定姿勢座標 v 跟著第 i 根骨頭走到哪 */
  point(i: number, vx: number, vy: number, vz: number, out: Float32Array | number[]) {
    const g = this.g, o = i * 4, t = i * 3, X = g[o], Y = g[o + 1], Z = g[o + 2], W = g[o + 3], r = this.s.rest; vx -= r[t]; vy -= r[t + 1]; vz -= r[t + 2]
    const cx = Y * vz - Z * vy + W * vx, cy = Z * vx - X * vz + W * vy, cz = X * vy - Y * vx + W * vz
    out[0] = this.p[t] + vx + 2 * (Y * cz - Z * cy); out[1] = this.p[t + 1] + vy + 2 * (Z * cx - X * cz); out[2] = this.p[t + 2] + vz + 2 * (X * cy - Y * cx); return out
  }
  /** 寫成世界座標的 3×4 列主蒙皮矩陣。pitch/roll 先套在模型上（繞髖高的中心），再轉 yaw、縮放、平移 */
  write(d: Float32Array, at: number, x: number, y: number, z: number, yaw: number, S: number) {
    const s = Math.sin(yaw), c = Math.cos(yaw), { rest, n } = this.s, g = this.g, p = this.p
    for (let i = 0; i < n; i++) {
      const o = i * 4, t = i * 3, X = g[o], Y = g[o + 1], Z = g[o + 2], W = g[o + 3]
      const m0 = 1 - 2 * (Y * Y + Z * Z), m1 = 2 * (X * Y - Z * W), m2 = 2 * (X * Z + Y * W), m3 = 2 * (X * Y + Z * W), m4 = 1 - 2 * (X * X + Z * Z), m5 = 2 * (Y * Z - X * W), m6 = 2 * (X * Z - Y * W), m7 = 2 * (Y * Z + X * W), m8 = 1 - 2 * (X * X + Y * Y)
      const rx = rest[t], ry = rest[t + 1], rz = rest[t + 2], tx = p[t] - (m0 * rx + m1 * ry + m2 * rz), ty = p[t + 1] - (m3 * rx + m4 * ry + m5 * rz), tz = p[t + 2] - (m6 * rx + m7 * ry + m8 * rz)
      d[at++] = S * (c * m0 + s * m6); d[at++] = S * (c * m1 + s * m7); d[at++] = S * (c * m2 + s * m8); d[at++] = S * (c * tx + s * tz) + x
      d[at++] = S * m3; d[at++] = S * m4; d[at++] = S * m5; d[at++] = S * ty + y
      d[at++] = S * (c * m6 - s * m0); d[at++] = S * (c * m7 - s * m1); d[at++] = S * (c * m8 - s * m2); d[at++] = S * (c * tz - s * tx) + z
    }
  }
}
/** 把方向 a 轉到方向 b 的最短旋轉 */
export function arc(ax: number, ay: number, az: number, bx: number, by: number, bz: number, o: number[]) {
  const l = 1 / (Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz)) || 1), w = 1 + (ax * bx + ay * by + az * bz) * l; let x = (ay * bz - az * by) * l, y = (az * bx - ax * bz) * l, z = (ax * by - ay * bx) * l
  const n = 1 / (Math.sqrt(x * x + y * y + z * z + w * w) || 1); o[0] = x * n; o[1] = y * n; o[2] = z * n; o[3] = w * n; return o
}
