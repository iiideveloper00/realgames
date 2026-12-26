import test from 'node:test'
import assert from 'node:assert/strict'
import { GIFTS, gifts, rescued } from '../src/game/gifts.ts'
import { fresh, migrate } from '../src/game/save.ts'
test('謝禮：救得愈多愈多樣，只會增加；全送完以後每八個換一張新畫', () => {
  let n = -1; for (let c = 0; c < 200; c++) { const g = gifts(c); assert.ok(g.n >= n, 'c' + c); n = g.n; assert.equal(g.draw.length, 6); assert.equal(g.last === 'draw', g.at >= 0) }
  assert.equal(gifts(1).n, 0); assert.equal(gifts(2).n, 1); assert.deepEqual(gifts(2).draw, [0, -1, -1, -1, -1, -1]); assert.equal(gifts(42).n, GIFTS.length); assert.deepEqual([...gifts(42).has].sort(), ['balloon', 'draw', 'flower', 'light', 'toy']); assert.deepEqual(gifts(49).draw, gifts(42).draw); assert.deepEqual(gifts(50).draw, [6, 1, 2, 3, 4, 5]) })
test('救了幾個：有總數看總數，舊存檔照每關紀錄補', () => {
  const s = fresh(); assert.equal(rescued(s), 0); s.saved = 7; s.pets = 2; assert.equal(rescued(s), 9)
  const o = migrate({ best: { kitchen: { stars: 1, time: 60 }, apartment: { stars: 3, time: 90, saved: 4 } }, days: { '2026-12-25': { stars: 2, time: 80, saved: 3 } } }); assert.equal(rescued(o), 8); assert.equal(o.seen.gift, undefined) })
