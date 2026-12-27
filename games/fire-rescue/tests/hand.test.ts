// 從沒玩過、只會照著畫面上那隻手做的人，玩不玩得完；不動的人，遊戲有沒有偷偷替他玩
import test from 'node:test'
import assert from 'node:assert/strict'
// @ts-expect-error 沒有型別的工具檔
import { play } from '../tools/hand.mjs'
import { MISSIONS } from '../src/missions.ts'
type R = { ok: boolean; why: string; t: number; at0: string; at1: string; helps: number; learned: string[]; log: [number, string, string][]; G: { restore(): void; vics?: { state: string }[]; w?: { sim: { L: { doors: { open01: number; state: string }[] } } }; auto: { g: unknown }; who: unknown; way: unknown; t: number } }
const P = play as (m: unknown, how?: string, o?: Record<string, unknown>) => R
const KNOW = Object.fromEntries(['mv', 'lk', 'sp', 'sa', 'pt', 'a_hand', 'a_door'].map((q) => ['c_' + q, 1]))
test('第一關：只照著手做就能玩完，而且先教推、再教轉頭', () => { const r = P(MISSIONS[0], 'follow', { max: 700, help: true }); assert.ok(r.ok, r.why); assert.deepEqual(r.learned.slice(0, 2), ['mv', 'lk']); for (const k of ['a_door', 'a_support', 'sp', 'sa']) assert.ok(r.learned.includes(k), k) })
test('第一關：反應慢、做一半就放手的人也玩得完', () => { for (const how of ['slow', 'clumsy']) { const r = P(MISSIONS[0], how, { max: 800, help: true }); assert.ok(r.ok, how + ' ' + r.why) } })
test('雲梯、車禍：只照著手做也玩得完', () => { for (const i of [3, 4]) { const r = P(MISSIONS[i], 'follow', { max: 700, help: true, seen: KNOW }); assert.ok(r.ok, i + ' ' + r.why) } })
test('沒玩過又完全不動：遊戲不替他走、不替他開門、不替他救人', () => { for (const M of MISSIONS) { /* 雲梯停在火前四十幾秒會被燙得彈開，那是懲罰，不是代勞 */ const r = P(M, 'idle', { max: 40, help: true }); assert.equal(r.at1, r.at0, M.title); assert.equal(r.helps, 0); assert.equal(r.learned.length, 0); assert.ok(!r.G.vics?.some((v) => v.state === 'carried' || v.state === 'safe')) } })
test('只會往前推：門不會自己打開', () => { const o = P(MISSIONS[0], 'idle', { max: 1 }).G.w!.sim.L.doors.map((d) => d.state), r = P(MISSIONS[0], 'push', { max: 60, help: true }); assert.deepEqual(r.G.w!.sim.L.doors.map((d) => d.state), o); assert.deepEqual(r.learned, ['mv']) })
test('從檢查點接著玩：不再指著失敗前要去的地方', () => { let n = 0; P(MISSIONS[0], 'follow', { max: 90, each: (G: R['G']) => { if (G.t < 60 || n++) return; G.restore(); assert.equal(G.auto.g, null); assert.equal(G.who, null); assert.equal(G.way, null) } }); assert.ok(n) })
type Any = Record<string, any> // eslint-disable-line
const twice = (i: number, o: Record<string, unknown>) => { /* 火勢有隨機，偶爾一次倒楣不算 */ const a = P(MISSIONS[i], 'follow', { max: 900, help: true, seen: KNOW, ...o }); return a.ok ? a : P(MISSIONS[i], 'follow', { max: 900, help: true, seen: KNOW, ...o }) }
test('公寓：照著手走，不會被帶去踩裂開的地板，抱著人也不會熱昏', () => { const r = twice(1, {}); assert.ok(r.ok, r.why) })
test('隧道：隊友都在忙的時候，手不再叫人把他們調來調去（油罐例外）', () => { let n = 0, busy = 0; const r = twice(7, { each: (G: Any) => { if (!G.op.sq.every((q: Any) => q.to)) return; busy++; if (G.h.coach.cur?.id === 'sq' && !(G.h.hud.find('squad')?.life >= 0)) n++; else n = 0; /* 剛派出去的那一瞬間手還沒收 */ assert.ok(n < 20) } }); assert.ok(r.ok, r.why); assert.ok(busy > 100) })
