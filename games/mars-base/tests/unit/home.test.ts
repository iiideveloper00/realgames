// 首頁擺人和車的位置：不管蓋了什麼，太空人和車都不能站進建築裡
import { describe, expect, it, vi } from 'vitest'
vi.mock('../../src/world/materials', () => ({ mat: () => ({}) }))
import { homeView } from '../../src/game/home'
import { INFO, type ModKind } from '../../src/base/modules'
const flat = { height: () => 0, surface: () => 0 }, view = (mods: { kind: ModKind; x: number; z: number }[], w = 844, h = 390) => { Object.assign(globalThis, { innerWidth: w, innerHeight: h }); return homeView({ S: { sim: { mods } }, w: { terrain: flat, atmo: { sun: { x: .5, y: .6, z: .3 } } } } as any)! }
const gap = (p: number[], mods: { kind: ModKind; x: number; z: number }[]) => Math.min(...mods.map(m => Math.hypot(m.x - p[0], m.z - p[1]) - INFO[m.kind].r))
describe('首頁的人和車', () => {
  it('隨機蓋 200 種基地，人都站在空地上，車也沒停進建築', () => {
    let q = 7, car = 0; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647, K: ModKind[] = ['solar', 'oxy', 'battery', 'greenhouse', 'shop', 'dome', 'tower', 'solar']
    for (let n = 0; n < 200; n++) {
      const M: { kind: ModKind; x: number; z: number }[] = [{ kind: 'hab', x: 0, z: 0 }]; for (let i = 0, want = 2 + n % 7; i < want; i++) for (let t = 0; t < 60; t++) { const a = rnd() * 6.283, d = 6 + rnd() * 14, m = { kind: K[i], x: Math.cos(a) * d, z: Math.sin(a) * d }; if (gap([m.x, m.z], M) > INFO[m.kind].r + .6) { M.push(m); break } }
      const v = view(M, n % 2 ? 844 : 640, n % 2 ? 390 : 360); expect(gap(v.hero, M), `第 ${n} 種`).toBeGreaterThan(.69); if (gap(v.rover, M) < 2.3) car++; expect(Math.hypot(v.hero[0] - v.rover[0], v.hero[1] - v.rover[1])).toBeGreaterThan(2)
    }
    expect(car).toBe(0)
  })
})
