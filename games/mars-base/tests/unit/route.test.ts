// 地上箭頭的路線：中間有建築就繞開，沒有就走直線
import { describe, expect, it, vi } from 'vitest'
vi.mock('../../src/world/materials', () => ({ mat: () => ({}) }))
import { P2, route } from '../../src/world/guide'
const gap = (P: P2[], x: number, z: number) => { let m = 1e9; for (let i = 1; i < P.length; i++) for (let k = 0; k <= 60; k++) { const q = k / 60; m = Math.min(m, Math.hypot(P[i - 1][0] + (P[i][0] - P[i - 1][0]) * q - x, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * q - z)) } return m }
describe('地上箭頭的路線', () => {
  it('中間沒東西就是直線', () => expect(route([0, 0], [0, 30], [[10, 10, 3]])).toHaveLength(2))
  it('會繞開擋在中間的建築，左右都行', () => { for (const x of [-2.5, -.4, .4, 2.5]) { const P = route([0, -12], [0, 14], [[x, 0, 3.4]]); expect(P).toHaveLength(3); expect(gap(P, x, 0)).toBeGreaterThan(3.2) } })
  it('斜著走也一樣', () => { const P = route([-12, -9], [13, 11], [[1, 0, 3.4]]); expect(gap(P, 1, 0)).toBeGreaterThan(3.2) })
  it('人貼著建築、目標在另一邊：沿著外圍繞，不會穿過去', () => { for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, P = route([Math.cos(a) * 3.7, Math.sin(a) * 3.7], [8, 3], [[0, 0, 3.9]]); expect(gap(P.slice(0, 2), 0, 0)).toBeGreaterThan(3.2); let p: P2 = P[0], n = 0; while (Math.hypot(p[0] - 8, p[1] - 3) > 1 && n++ < 80) { const w = route(p, [8, 3], [[0, 0, 3.9]])[1], L = Math.hypot(w[0] - p[0], w[1] - p[1]) || 1; p = [p[0] + (w[0] - p[0]) / L * .4, p[1] + (w[1] - p[1]) / L * .4]; expect(Math.hypot(p[0], p[1])).toBeGreaterThan(3.2) } expect(n).toBeLessThan(80) } })
  it('目標本身就在建築旁邊時直接走過去', () => expect(route([0, -12], [0, -3], [[0, 0, 3.4]])).toHaveLength(2))
})
