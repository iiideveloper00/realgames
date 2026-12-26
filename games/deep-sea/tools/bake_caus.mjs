// 水紋貼圖先烤好，載入時不用現算。node tools/bake_caus.mjs > .tmp/caus.raw，再用 PIL 存成無損 webp（R、G 兩層）
const n = 256, d = Buffer.alloc(n * n * 3), TAU = Math.PI * 2, clamp = (v) => Math.min(1, Math.max(0, v))
for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
  const f = (sx, it, inten, t0) => {
    const px = ((x / n) * TAU * sx) % TAU - 250, py = ((y / n) * TAU * sx) % TAU - 250; let ix = px, iy = py, c = 1
    for (let i = 0; i < it; i++) { const t = t0 * (1 - 3.5 / (i + 1)), jx = px + Math.cos(t - ix) + Math.sin(t + iy), jy = py + Math.sin(t - iy) + Math.cos(t + ix); ix = jx; iy = jy; c += 1 / Math.hypot(px / (Math.sin(ix + t) / inten), py / (Math.cos(iy + t) / inten)) }
    c = 1.17 - Math.pow(c / it, 1.4); return Math.pow(Math.abs(c), 8)
  }
  const i = (y * n + x) * 3; d[i] = clamp(f(1, 5, .005, 23)) * 255; d[i + 1] = clamp(f(1, 3, .006, 11) * .8) * 255
}
process.stdout.write(d)
