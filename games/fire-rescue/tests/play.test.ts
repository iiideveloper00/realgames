import test from 'node:test'
import assert from 'node:assert/strict'
import { MISSIONS } from '../src/missions.ts'
// 整局自動遊玩（不開瀏覽器）：小心玩能完成；蹲低、水霧都不用的話，第二關會倒
const { play } = await import('../tools/sim.mjs' as string) as { play: (m: unknown) => Promise<{ ok?: boolean; why?: string; t: number; maxHeat: number; stars?: number }> }
const G = globalThis as Record<string, unknown>
for (const m of MISSIONS.filter((q) => !q.tower && !q.crash)) test('自動遊玩完成：' + m.title, async () => { G.__max = 600; G.__slow = 0.5; G.__dumb = 0; console.log = () => {}; const r = await play(m); assert.equal(r.ok, true, JSON.stringify(r)) })
for (const m of MISSIONS.slice(0, 3)) test('只點標記、不推搖桿也能完成：' + m.title, async () => { G.__max = 500; G.__slow = 0; G.__tap = 1; const r = await play(m); G.__tap = 0; G.__slow = 0.5; assert.equal(r.ok, true, JSON.stringify(r)) })
test('不蹲低、不降溫會撐不住：' + MISSIONS[1].title, async () => { G.__max = 300; G.__dumb = 1; const r = await play(MISSIONS[1]); G.__dumb = 0; assert.equal(r.ok, false, JSON.stringify(r)); assert.equal(r.why, 'heat') })
for (const i of [1, 2]) test('倒下後從檢查點接著玩能完成：' + MISSIONS[i].title, async () => { G.__max = 600; G.__slow = 0.75; G.__knock = 1; const r = (await play(MISSIONS[i])) as { ok?: boolean; back?: { safe: number; heat: number; air: number } }; G.__knock = 0; assert.ok(r.back, '沒有觸發檢查點 ' + JSON.stringify(r)); assert.ok(r.back.safe >= 1 && r.back.heat < 0.3 && r.back.air > 0.5, JSON.stringify(r.back)); assert.equal(r.ok, true, JSON.stringify(r)) })
