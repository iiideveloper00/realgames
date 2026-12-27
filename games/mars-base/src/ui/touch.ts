/** 方形按鈕的半邊長，單位都是 CSS px。 */
export function clearPin(x: number, y: number, r: number, kept: number[][], v: { w: number; h: number; l: number; r: number; t: number; b: number }) {
  if (x - r < v.l || x + r > v.w - v.r || y - r < v.t || y + r > v.h - v.b) return false
  if (x + r > v.w - v.r - 72 && y - r < v.t + 70) return false
  for (const q of kept) if (Math.abs(q[0] - x) < q[2] + r + 4 && Math.abs(q[1] - y) < q[2] + r + 4) return false
  return true
}
