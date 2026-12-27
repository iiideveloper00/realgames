// node --test tools/u_lesson.mjs，直接跑遊戲邏輯，不建立畫面或使用玩家存檔。
import test from 'node:test'
import assert from 'node:assert/strict'
import { rolldown } from 'rolldown'
import { mkdirSync, writeFileSync } from 'node:fs'
mkdirSync('.tmp/u', { recursive: true })
writeFileSync('.tmp/u/lesson-entry.mjs', `
  export { Lesson } from '../../src/ui/lesson'
  export { boarding } from '../../src/game/events'
  export { save } from '../../src/core/save'
`)
const bundle = await rolldown({ treeshake: { moduleSideEffects: false }, input: './.tmp/u/lesson-entry.mjs' })
await bundle.write({ file: '.tmp/u/lesson.mjs', format: 'esm', codeSplitting: false })
await bundle.close()
// core/math 的跨幀佇列不在本測試範圍，避免 MessagePort 留住 Node。
globalThis.MessageChannel = class { port1 = {}; port2 = {} }
const { Lesson, boarding, save } = await import('../.tmp/u/lesson.mjs')
function setup() {
  const input = { winch: 0, keys: new Set() }
  const lesson = new Lesson(new Proxy({}, { get: () => ({ insertAdjacentHTML() {} }) }), input)
  lesson.show = () => {}
  const g = { mode: 'play', op: 'rfwd', hand: { up: 0, yaw: 0, right: 0, fwd: 0 } }
  const push = (fwd, frames) => {
    g.hand.fwd = fwd
    for (let i = 0; i < frames; i++) lesson.update(1 / 60, g)
  }
  return { lesson, g, push }
}
test('前進要連續推住，短暫放開也要重新計時', () => {
  const { push } = setup()
  push(0.26, 120)
  push(0.6, 24)
  push(0, 1)
  push(0.6, 24)
  assert.ok(!save.tips.op_rfwd)
  push(0.6, 16)
  assert.equal(save.tips.op_rfwd, 1)
})
test('卡住時允許本趟幫忙，代開熱像不算學會', () => {
  const { lesson, g, push } = setup()
  g.op = 'ir'
  push(0.5, 46 * 60)
  assert.ok(lesson.may('ir'))
  g.ir = true
  push(0, 15)
  assert.ok(!save.tips.op_ir)
  lesson.reset()
  assert.ok(!lesson.may('ir'))
})
test('橋上乘客離地立即停步，降回同一機坪才繼續', () => {
  const pad = { p: { x: 1, y: 2, z: 3 } }, n = { h: {}, idle: 'stand' }
  const g = { time: 0, landed: true, padAt: pad, door: () => pad.p,
    goal(label, at) { this.at = at }, hint() {} }
  const step = boarding(g, pad, '降落紅橋', [{ n, at: 0, hop() {} }])
  const ready = step.next().value
  g.time = 1
  g.tick(0.1)
  assert.equal(n.to(), pad.p)
  g.landed = false
  assert.equal(n.to(), null)
  g.tick(0.1)
  assert.equal(n.to, null)
  g.landed = true
  g.padAt = {}
  g.tick(0.6)
  assert.equal(g.at().y, 3)
  assert.equal(n.to, null)
  g.padAt = pad
  g.tick(0.1)
  assert.equal(n.to(), pad.p)
  n.done()
  assert.ok(ready())
})
