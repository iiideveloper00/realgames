import test from 'node:test'
import assert from 'node:assert/strict'
import { MISSIONS } from '../src/missions.ts'
// 題目都在這裡；play-*.test.ts 各跑一份，才能同時跑（各自從同一個亂數種子開始）
// 整局自動遊玩（不開瀏覽器）：小心玩能完成；蹲低、水霧都不用的話，第二關會倒
const { play } = await import('../tools/sim.mjs' as string) as { play: (m: unknown) => Promise<{ ok?: boolean; why?: string; t: number; maxHeat: number; stars?: number }> }
const G = globalThis as Record<string, unknown>
/* 水滴散佈用亂數：固定種子，結果才會每次一樣 */
let rs = 7; Math.random = () => { rs = (rs + 0x6d2b79f5) >>> 0; let t = Math.imul(rs ^ (rs >>> 15), 1 | rs); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
/** half：0 前半、1 後半、不給＝全部 */
const pick = <T>(L: readonly T[], half?: number) => (half === undefined ? L : L.filter((_, i) => i % 2 === half))
export const auto = (half?: number) => { for (const m of pick(MISSIONS.filter((q) => !q.tower && !q.crash && !q.ridge && !q.harbor && !q.cushion), half)) test('自動遊玩完成：' + m.title, async () => { G.__max = 600; G.__slow = 0.5; G.__dumb = 0; console.log = () => {}; const r = await play(m); assert.equal(r.ok, true, JSON.stringify(r)) }) }
export const tap = (half?: number) => { for (const m of pick([...MISSIONS.slice(0, 3), ...MISSIONS.slice(5).filter(m=>!m.boom && !m.ridge && !m.harbor && !m.cushion)], half)) test('只點標記、不推搖桿也能完成：' + m.title, async () => { G.__max = 500; G.__slow = 0; G.__tap = 1; const r = await play(m); G.__tap = 0; G.__slow = 0.5; assert.equal(r.ok, true, JSON.stringify(r)) }) }
export const dumb = (half?: number) => { test('不蹲低、不降溫會撐不住：' + MISSIONS[1].title, async () => { G.__max = 300; G.__slow = 0.5; G.__dumb = 1; const r = await play(MISSIONS[1]); G.__dumb = 0; assert.equal(r.ok, false, JSON.stringify(r)); assert.equal(r.why, 'heat') }) }
export const knock = (half?: number) => { for (const i of pick([1, 2, 5, 6, 7], half)) test('倒下後從檢查點接著玩能完成：' + MISSIONS[i].title, async () => { G.__max = 600; G.__slow = 0.75; G.__knock = 1; const r = (await play(MISSIONS[i])) as { ok?: boolean; back?: { safe: number; heat: number; air: number } }; G.__knock = 0; assert.ok(r.back, '沒有觸發檢查點 ' + JSON.stringify(r)); assert.ok(r.back.safe >= 1 && r.back.heat < 0.3 && r.back.air > 0.5, JSON.stringify(r.back)); assert.equal(r.ok, true, JSON.stringify(r)) }) }
export const daily = (half?: number) => { for (const k of pick(['2027-01-01', '2027-01-09', '2027-01-21'], half)) test('城外每日題，手慢一點也過得了：' + k, async () => { const { daily } = await import('../src/daily.ts'); const d = daily(k); assert.ok(['park', 'inn', 'tunnel'].includes(d.kind), d.kind); G.__max = 600; G.__slow = 0.5; const r = await play(d); assert.equal(r.ok, true, JSON.stringify(r)) }) }
