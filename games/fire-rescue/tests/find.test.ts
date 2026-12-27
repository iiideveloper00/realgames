import test from 'node:test'
import assert from 'node:assert/strict'
import { find } from '../src/game/auto.ts'
import { TIERS } from '../src/quality.ts'
const { mk } = await import('../tools/sim.mjs' as string) as { mk: (o?: object) => any }, { MISSIONS } = await import('../src/missions.ts'), { World } = await import('../src/game/world.ts'), { Run } = await import('../src/game/run.ts')
test('貼著家具站，一樣找得到回出口的路（每一關、每個站得住的位置）', () => {
  let n = 0, was = 0; const bad: string[] = []
  for (const m of MISSIONS.filter((q) => !q.tower && !q.crash)) { const { save, vm, input, stub, pl } = mk(), w = new World(m, pl, TIERS[0], undefined), R = new Run(m, w, { hud: stub(), audio: stub(), input, save, vm, end() {} } as never) as any, g = R.map(), S = m.level.spawn, N4 = [1, -1, g.nx, -g.nx], at = (k: number): [number, number] => [((k % g.nx) + 0.5) * g.cs, (((k / g.nx) | 0) + 0.5) * g.cs]
    /* 先找出走得到的地面，再往旁邊的凹處擠三格：人站得進去的，都要找得到路回來 */ const seen = new Map<number, number>(), q = [Math.floor(S.z / g.cs) * g.nx + Math.floor(S.x / g.cs)]; seen.set(q[0], 0); for (const k of q) for (const d of N4) if (!seen.has(k + d) && g.cost(k + d) > 0) { seen.set(k + d, 0); q.push(k + d) }
    const Q = [...seen.keys()], back = (G: object, k: number) => { const e = find(G as never, ...at(k), S.x, S.z).at(-1)!; return Math.hypot(e[0] - S.x, e[1] - S.z) < 0.6 }
    for (const k of Q) { const dd = seen.get(k)!; if (dd >= 3) continue; for (const d of N4) if (!seen.has(k + d) && k + d >= 0 && k + d < g.nx * g.nz && !g.wall(k + d)) { seen.set(k + d, dd + 1); Q.push(k + d); const [X, Z] = at(k + d); if (![-0.11, 0, 0.11].some((u) => [-0.11, 0, 0.11].some((v) => R.p.free(X + u, Z + v)))) continue; n++; if (!back({ ...g, wall: undefined }, k + d)) was++; if (!back(g, k + d)) bad.push(m.id + ' ' + at(k + d)) } } }
  console.log(`貼牆站得住 ${n} 處；不放行會找不到路 ${was} 處，現在 ${bad.length} 處`); assert.ok(was > 20, '這個測試要真的測得到'); assert.deepEqual(bad, []) })
test('廚房那個真的卡過人的位置：回得到門口', () => { const m = MISSIONS[0], { save, vm, input, stub, pl } = mk(), w = new World(m, pl, TIERS[0], undefined), R = new Run(m, w, { hud: stub(), audio: stub(), input, save, vm, end() {} } as never) as any, p = find(R.map(), 5.79, 15.46, m.level.spawn.x, m.level.spawn.z); assert.ok(p.length > 20, String(p.length)) })
