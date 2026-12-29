// 在 Node 只執行 dist 中公開的入口，連同正式版隔離、寫入函式一起測試，不建立頁面或 WebGL。
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const dir = new URL('../dist/assets/', import.meta.url)
const chunks = readdirSync(dir).filter(n => n.endsWith('.js')).map(n => readFileSync(new URL(n, dir), 'utf8'))
const src = chunks.find(s => s.includes('__game:'))
assert.ok(src, '正式版缺少 __game')
assert.ok(!chunks.some(s => s.includes('__pilot') || s.includes('__bake')))
const expr = src.match(/__game:(\{get g\(\).*?\}\})\}\)/s)?.[1]
assert.ok(expr, '找不到入口物件')
const [, guard, game] = expr.match(/get g\(\)\{return ([$\w]+)\(\),([$\w]+)\}/)
const binding = re => { const m = expr.match(re); assert.ok(m, String(re)); return m[1] }
// 取同一份 dist 的隔離旗標、跨頁保護和 store，入口各自從全新頁面開始。
const start = src.lastIndexOf('var ',src.indexOf(':pending:'))
const body = src.slice(start,src.indexOf('var ',src.indexOf('localStorage.setItem',start)))
const write = body.match(/function ([$\w]+)\(\w+,\w+\)\{[^{}]*?try\{[^{}]*?JSON.stringify/)?.[1]
assert.ok(write && body.includes('localStorage.setItem'), '找不到正式版 store')
const keys = src.match(/[$\w]+=.ant-empire-save.,[$\w]+=.ant-empire-save-v3.,[$\w]+=.ant-empire-save-v4.,[$\w]+=\(\)=>localStorage\.getItem\([\w$]+\)\?\?localStorage\.getItem\([\w$]+\)/)?.[0]
assert.ok(keys, '缺少新版存檔或搬移入口')
const pace = binding(/cap:([$\w]+)\.free/)
const boot = src.match(/[$\w]+\.free=new URLSearchParams\(location\.search\)[^;]+;/)?.[0]
assert.ok(boot && boot.includes(guard+'()'),'正式啟動必須執行隔離')
const urls = ['', '?uncap=0','?uncap=false','?uncap','?uncap=','?uncap=1','?x=1&uncap=1','?x=uncap']
for (const search of urls) for (const action of ['g', 'ui', 'go', 'play', 'day', 'free', 'tp', 'manual', 'run', 'rain', 'living', 'march', 'garden']) {
  const free = search.includes('uncap=1'), expected = free ? 0 : 1
  let writes = 0, calls = 0, save, store, raw = null
  const localStorage = { getItem: () => raw, setItem: (key, value) => { assert.equal(key,'ant-empire-save-v4'); writes++; raw = value; save = JSON.parse(raw) } }
  const change = () => { calls++; assert.equal(store({ bad: true }),false); assert.equal(writes, expected, action) }
  const g = { burrow:{sim:{}}, run: { kind: 'day', day: { key: '2026-12-28' } }, save: {}, colony: { ants: [] }, player: { spawn: change }, start: change, startMission: change, engine: { stats: () => ({}), render() {} }, frame: change }
  const ctx = {
    structuredClone, localStorage, URLSearchParams, location:{search}, [game]: g,
    [binding(/marks:([$\w]+)/)]: [],
    [pace]: { free:false, cap:60, period: 4, log: ['ok'] },
    [binding(/later:([$\w]+)\.left/)]: {},
    [binding(/get ui\(\)\{return [$\w]+\(\),([$\w]+)/)]: { hide() {} },
    [binding(/makeDay:([$\w]+)/)]: key => ({ key }),
    [binding(/migrate:([$\w]+)/)]: x => x
  }
  const result = runInNewContext('var ' + keys + ';' + body + ';' + boot + '({ G: (' + expr + '), store: ' + write + ' })', ctx)
  const { G } = result
  store = result.store
  const stats = G.stats()
  assert.equal(stats.cap, free ? 0 : 60)
  stats.run.day.key = 'bad'
  assert.equal(g.run.day.key, '2026-12-28')
  stats.pace.push('bad')
  assert.equal(G.stats().pace.length, 1)
  g.run = { kind: 'story', ch: 2, i: 4 }
  G.stats().run.i = 99
  store({ run: g.run })
  assert.equal(writes,expected,search)
  if (!free) assert.equal(save.run.i, 4)
  if (action === 'g' || action === 'ui') assert.ok(G[action])
  else if(action==='garden') {
    g.garden={preview:change}
    await G.garden();await G.garden(2,'finale')
  }
  else if(action==='march') {
    g.march={preview:change}
    await G.march(); await G.march(25)
  }
  else if(action==='living') {
    g.living={sim:{count:26,need:1}}
    await G.living(1); await G.living(2,true)
    assert.equal(g.living.sim.stage,25); assert.ok(g.living.sim.finish>0)
  }
  else if(action==='rain') {
    await G.rain(1)
    const sim=g.burrow.sim={stages:5,build(i){this.stage=i},end:1.78,guide:[],springs:[]}
    await G.rain(2,true)
    assert.equal(sim.stage,4); assert.ok(sim.flood>0 && sim.march===sim.end)
  }
  else G[action](0, 1)
  assert.equal(calls, ['g','ui','manual'].includes(action) ? 0 : action==='rain' || action==='living' || action==='march' || action==='garden' ? 3 : 1, action)
  assert.equal(store({ bad: true }),false)
  assert.equal(writes, expected, action)
}
console.log('PASS dist 量測入口、uncap、隔離順序、排除自駕與烘焙程式')
