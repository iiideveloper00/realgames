import test from 'node:test'
import assert from 'node:assert/strict'
import { daily, shiftDay } from '../src/daily.ts'
// 雲梯救援（不開瀏覽器）：先壓火再接人能過關；不噴水硬闖或呆站會失敗；每日雲梯題都過得了
const { run } = await import('../tools/simtower.mjs' as string) as { run: (seed: number, how: string, o?: object) => { ok: boolean; why: string; t: number; stars: number; people: number; heat: number } }
test('雲梯：先壓火再接人可以全部救到', () => { for (const s of [7, 21, 33]) { const r = run(s, 'good'); assert.equal(r.ok, true, JSON.stringify(r)); assert.ok(r.people >= 5); assert.ok(r.t > 50) } })
test('雲梯：呆站會失敗；不噴水硬闖明顯吃虧', () => { assert.equal(run(7, 'idle').ok, false); const S = Array.from({ length: 16 }, (_, i) => 100 + i * 7), sum = (h: string) => S.reduce((a, q) => a + run(q, h).stars, 0), g = sum('good'), n = sum('nospray'); assert.ok(g >= 40 && n <= g * 0.6, `噴水 ${g} 星、不噴水 ${n} 星`) })
test('每日雲梯題：手慢一點也過得了', () => { let k = '2026-12-25', n = 0; for (let i = 0; i < 60 && n < 6; i++, k = shiftDay(k, 1)) { const d = daily(k); if (!d.tower || d.boom) continue; n++; const r = run(d.tower.seed, 'good', { slow: 0.55, m: d }); assert.equal(r.ok, true, k + JSON.stringify(r)) } assert.equal(n, 6) })
