// 在 Node 只執行 dist 中公開的入口，連同正式版隔離、寫入函式一起測試，不建立頁面或 WebGL。
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const dir = new URL('../dist/assets/', import.meta.url)
const chunks = readdirSync(dir).filter(n => n.endsWith('.js')).map(n => readFileSync(new URL(n, dir), 'utf8'))
const src = chunks.find(s => s.includes('__game:'))
assert.ok(src, '正式版缺少 __game')
assert.ok(!chunks.some(s => s.includes('__pilot') || s.includes('__bake')))
const uncap = src.match(/\.free=(new URLSearchParams\(location\.search\)\.has\(.[u]ncap.\))/)?.[1]
assert.ok(uncap)
for (const search of ['', '?uncap=1', '?x=1&uncap=1', '?x=uncap']) {
  assert.equal(runInNewContext(uncap, { URLSearchParams, location: { search } }), search.includes('uncap=1'))
}
const expr = src.match(/__game:(\{get g\(\).*?\}\})\}\)/s)?.[1]
assert.ok(expr, '找不到入口物件')
const [, guard, game] = expr.match(/get g\(\)\{return ([$\w]+)\(\),([$\w]+)\}/)
const binding = re => { const m = expr.match(re); assert.ok(m, String(re)); return m[1] }
// 取同一份 dist 的隔離旗標、跨頁保護和 store，入口各自從全新頁面開始。
const start = src.lastIndexOf('var ', src.indexOf('function ' + guard + '()'))
const body = src.slice(start).match(/^.*?function ([$\w]+)\(\w+\)\{[^{}]*try\{.*?localStorage\.getItem\(([$\w]+)\).*?localStorage\.getItem\(([$\w]+)\).*?localStorage\.setItem\(\2,.*?catch\{[^{}]+\}\}/s)
assert.ok(body, '找不到正式版 store')
const [, write, storageKey, legacyKey] = body
for (const action of ['g', 'ui', 'go', 'play', 'day', 'free', 'tp', 'manual', 'run']) {
  let writes = 0, calls = 0, save, store, raw = null
  const localStorage = { getItem: () => raw, setItem: (_, value) => { writes++; raw = value; save = JSON.parse(raw) } }
  const change = () => { calls++; assert.ok(store({ bad: true })); assert.equal(writes, 1, action) }
  const g = { run: { kind: 'day', day: { key: '2026-12-28' } }, save: {}, colony: { ants: [] }, player: { spawn: change }, start: change, startMission: change, engine: { stats: () => ({}), render() {} }, frame: change }
  const ctx = {
    structuredClone, localStorage, [storageKey]: 'save', [legacyKey]: 'old', [game]: g,
    [binding(/marks:([$\w]+)/)]: [],
    [binding(/cap:([$\w]+)\.free/)]: { free: true, period: 4, log: ['ok'] },
    [binding(/later:([$\w]+)\.left/)]: {},
    [binding(/get ui\(\)\{return [$\w]+\(\),([$\w]+)/)]: { hide() {} },
    [binding(/makeDay:([$\w]+)/)]: key => ({ key }),
    [binding(/migrate:([$\w]+)/)]: x => x
  }
  const result = runInNewContext(body[0] + ';({ G: (' + expr + '), store: ' + write + ' })', ctx)
  const { G } = result
  store = result.store
  const stats = G.stats()
  assert.equal(stats.cap, 0)
  stats.run.day.key = 'bad'
  assert.equal(g.run.day.key, '2026-12-28')
  stats.pace.push('bad')
  assert.equal(G.stats().pace.length, 1)
  g.run = { kind: 'story', ch: 2, i: 4 }
  G.stats().run.i = 99
  store({ run: g.run })
  assert.equal(save.run.i, 4)
  if (action === 'g' || action === 'ui') assert.ok(G[action])
  else G[action](0, 1)
  assert.equal(calls, ['g','ui','manual'].includes(action) ? 0 : 1, action)
  assert.ok(store({ bad: true }))
  assert.equal(writes, 1, action)
}
console.log('PASS dist 量測入口、uncap、隔離順序、排除自駕與烘焙程式')
