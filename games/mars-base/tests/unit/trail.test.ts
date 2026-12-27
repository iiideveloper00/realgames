// 峽谷導引路線：從營地到老探測器、再到出口，每一段都要避開陡坡，算一次不能太久。
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { trail } from '../../src/world/trail'
const m = JSON.parse(readFileSync('public/data/canyon.json', 'utf8')), u = readFileSync('public/data/height2.bin'), n = m.n, N = n * n, q = new Uint16Array(N), h = new Float32Array(N)
for (let j = 0; j < n; j++) { let c = 0; for (let i = 0; i < n; i++) { const p = j * n + i; c = (c + u[p] + u[N + p] * 256) & 65535; q[p] = j ? (q[p - n] + c) & 65535 : c; h[p] = m.lo + q[p] * (m.hi - m.lo) / 65535 } }
const surface = (x: number, z: number) => h[Math.max(0, Math.min(n - 1, Math.round(z + 512))) * n + Math.max(0, Math.min(n - 1, Math.round(x + 512)))], T = { surface } as any
describe('星光導引', () => {
  for (const [name, a, b, max] of [['營地到老探測器', [13.2, -30], [13.2, 250], 420], ['老探測器到出口', [13.2, 250], [46.2, 380], 170]] as const) it(name, () => {
    const t0 = performance.now(), P = trail(T, a[0], a[1], b[0], b[1]), ms = performance.now() - t0; let L = 0, worst = 0
    for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L += d; worst = Math.max(worst, Math.abs(surface(P[i][0], P[i][1]) - surface(P[i - 1][0], P[i - 1][1])) / d) }
    console.log(name, P.length, '點', L.toFixed(0), '公尺 最陡', worst.toFixed(2), ms.toFixed(0), 'ms'); expect(P.length).toBeGreaterThan(5); expect(L).toBeLessThan(max); expect(worst).toBeLessThan(.3)
  })
})
