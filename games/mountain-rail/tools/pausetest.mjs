import assert from 'node:assert/strict'
import { registerHooks, stripTypeScriptTypes } from 'node:module'
import { readFileSync } from 'node:fs'
import { test, afterEach } from 'node:test'

// 執行真正的遊戲方法，略過背景下載，不建立 WebGL 或 Worker。
registerHooks({ resolve(id, ctx, next) { const tag = ctx.parentURL?.split('?page=')[1]
    if (tag && /^\.\/(game|save)\.ts$/.test(id)) id += '?page=' + tag
    return next(/^\.\/\w+$/.test(id) ? id + '.ts' : id, ctx) }, load(url, ctx, next) {
  if (!new URL(url).pathname.endsWith('.ts')) return next(url, ctx)
  const source = url.endsWith('/jobs.ts') ? 'export const early={}, ktx={}, rest=()=>{}, job=()=>{}'
    : stripTypeScriptTypes(readFileSync(new URL(url), 'utf8'), { mode: 'transform' })
  return { format: 'module', source, shortCircuit: true }
} })
globalThis.innerWidth = 869
globalThis.innerHeight = 412
const { UI } = await import('../src/ui.ts')
const { Game } = await import('../src/game.ts')
const { Stall } = await import('../src/stall.ts')

const noop = () => {}
const game = fields => Object.assign(Object.create(Game.prototype), fields)
const el = () => ({ dataset: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, style: {},
  querySelectorAll: () => [], appendChild: noop, remove: noop, addEventListener: noop,
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 10, height: 10 }) })
const documentStub = { createElement: el, hidden: false }
globalThis.document = documentStub
afterEach(() => {
  delete navigator.locks
  globalThis.document = documentStub
  for (const name of ['window', 'addEventListener', 'devicePixelRatio', 'localStorage', 'ResizeObserver', 'Path2D']) delete globalThis[name]
})
let frame
globalThis.requestAnimationFrame = f => { frame = f }
const drawMap = () => frame(performance.now())

test('擺攤交貨後暫停，恢復後才離場和收款一次', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const paid = [], root = el()
  let parcel
  root.appendChild = e => { if (e.className === 'fly') { parcel = e; e.remove = () => { parcel = null } } }
  const stall = new Stall(root, { head: () => null, hit: noop, leave: () => paid.push('leave'),
    sold: n => paid.push(n) }, ['tea'], 1, Math.random, true)
  stall.came = 1
  stall.g.push({ st: 1, want: 'tea', t: 0, max: 10, el: { ...el(), isConnected: true, firstElementChild: { lastElementChild: el() }, remove() { this.isConnected = false } }, slot: 0 })
  stall.give('tea', el())
  const g = game({ ui: { frozen: true }, st: 'drive', T: 0, slowK: 1, walkers: [], folk: [],
    talkT: 9, drive: dt => stall.update(dt, false), sim: { tune: {}, bc: [] }, au: { update: noop },
    snow: {}, w: { lights: noop, env: {}, cam: { position: {} } } })
  const start = parcel.style.transform
  t.mock.timers.tick(5000)
  g.tick(5)
  assert.equal(parcel.style.transform, start)
  assert.deepEqual(paid, [])
  g.ui.frozen = false
  g.tick(.25)
  assert.notEqual(parcel.style.transform, start)
  assert.deepEqual(paid, [])
  g.tick(.02)
  assert.equal(parcel, null)
  g.tick(.3)
  assert.deepEqual(paid, ['leave', 10])
})

test('郵袋重播第一格和中途暫停都不換步、不縮圈', () => {
  const steps = [], ui = { frozen: true, el: {}, screen: () => ({ ...el(), firstElementChild: el(), querySelector: () => true }),
    act: value => { ui.label = value }, ring: n => { ui.size = n }, ghost: k => steps.push(k), redo: noop }
  game({ ui, st: 'pause', m: { job: 'mail', kinds: [] }, bind: noop }).how()
  let n = performance.now()
  frame(n += 5000)
  assert.deepEqual(steps, [])
  ui.frozen = false
  frame(n += 16)
  frame(n += 50)
  const due = ui.due
  assert.equal(ui.size, due)
  ui.frozen = true
  for (let i = 0; i < 100; i++) frame(n += 50)
  assert.equal(ui.due, due)
  assert.deepEqual(steps, ['act', 'act'])
  ui.frozen = false
  frame(n += 50)
  assert.ok(ui.due < due)
  for (let i = 0; i < 70; i++) frame(n += 50)
  assert.equal(steps.at(-1), 'look')
  assert.equal(ui.label, null)
})

test('換場在兩段之間暫停，恢復才擺下一段及揭幕', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] })
  let covered
  const cover = new Promise(r => { covered = r })
  const log = [], ui = { fade: v => { log.push(v); return v ? cover : undefined }, big: noop }
  const g = game({ ui, trip: 0, layN: 0, kinds: () => [], hot: true,
    w: { upload: noop, cold: () => [], warm: noop, pace: async () => { ui.frozen = true }, settle: noop },
    *lay(m) { this.m = m; this.st = 'load'; log.push(1); yield; log.push(2) } })
  g.curtain({ kinds: [] }, 0, false)
  const advance = async ms => { t.mock.timers.tick(ms); await new Promise(setImmediate) }
  await advance(430)
  assert.deepEqual(log, [true])
  covered()
  await new Promise(setImmediate)
  await advance(5000)
  assert.deepEqual(log, [true, 1])
  ui.frozen = false
  await advance(100)
  assert.deepEqual(log, [true, 1, 2, false])
  assert.equal(g.st, 'drive')
})

test('玩家只拉一點，司爐收到底或煞停都不算學會', () => {
  const inp = { reg: .3, brake: .1 }, earned = []
  const g = game({ ui: { inp, aid: noop, regrip: noop, nudge: (k, v) => { inp[k] = v } },
    au: { ratchet: noop }, T: 10, mine: { regDown: 9, brkUp: 9 }, needB: .7, braked: true,
    gave: new Set(), rested: new Set(), got: k => earned.push(k), did: () => false })
  g.rescue('brkUp')
  g.prove(0, .05)
  assert.deepEqual(earned, [])
})

test('舊分頁覆蓋後空間已滿，仍保留救回的進度', async () => {
  const { load, upgrade } = await import('../src/save.ts')
  const backup = upgrade({ stars: { s1: 3 }, cash: 54 })
  globalThis.localStorage = { getItem: k => JSON.stringify(k.endsWith('-b') ? backup : { stars: { m1: 2 } }),
    setItem: () => { throw Error('quota') } }
  assert.deepEqual(load().stars, { s1: 3, m1: 2 })
})
test('汽笛放開再按，中間沒有畫格也要重新計時', () => {
  const earned = [], g = game({ st: 'drive', T: 1, mine: {}, sim: { whistle: 1 }, cordT: .4, ui: { cordDown: true,
    inp: { whistle: 1, reg: 0, brake: 0 } }, did: () => false, got: k => earned.push(k) })
  g.learn('cord')
  g.prove(0, .1)
  assert.deepEqual(earned, [])
  g.prove(0, .36)
  assert.deepEqual(earned, ['cord'])
})

test('雪山換場即使著色器已熱，也先畫新雪地再揭幕', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] })
  const log = [], snow = { g: {} }, ui = { fade: v => log.push(v), big: noop }
  const g = game({ ui, snow, trip: 0, layN: 0, kinds: () => [], hot: true,
    w: { upload: noop, pace: noop, cold: () => [], warm: objects => log.push(...objects), settle: noop },
    *lay(m) { this.m = m; this.st = 'load'; yield } })
  g.curtain({ kinds: ['plow'] }, 0, false)
  t.mock.timers.tick(430)
  await new Promise(setImmediate)
  assert.deepEqual(log, [true, snow.g, false])
})

test('載入順序：鋪完雪、橋站、全部車輛、貼圖與離屏繪製，最後才放行', async () => {
  const log = []
  let release
  const g = game({ hot: false, snowRun: (function* () { log.push('snow'); yield; log.push('snow-end') })(),
    w: { later: () => log.push('road'), upload: () => log.push('textures'), warm: () => log.push('draw'),
      settle: () => new Promise(r => { release = r }) },
    warm: async () => { await Promise.resolve(); log.push('cars') } })
  await g.prepareScene()
  const done = g.prepareRoad()
  await new Promise(setImmediate)
  assert.deepEqual(log, ['snow', 'snow-end', 'road', 'cars', 'textures', 'draw'])
  assert.equal(g.hot, false)
  release()
  await done
  assert.equal(g.hot, true)
})

// DOM 僅提供事件與繪圖表面。UI 自己綁定按鈕、更新可見狀態和示範。
function controls() {
  const button = id => {
    const handlers = {}, classes = new Set(), style = { setProperty(k, v) { style[k] = v } }
    const b = { ...el(), id, isConnected: true, clientWidth: 100, clientHeight: 100, getContext: () => ({}), querySelector: el,
      classList: { add: (...ks) => ks.forEach(k => classes.add(k)), remove: (...ks) => ks.forEach(k => classes.delete(k)),
        contains: k => classes.has(k), toggle(k, on = !classes.has(k)) { if (on) classes.add(k); else classes.delete(k) } },
      matches: sel => sel.split(',').some(q => classes.has(q.slice(1))), closest: () => null,
      getBoundingClientRect: () => ({ left: 0, top: 0, bottom: 100, right: 100, width: 100, height: 100 }),
      firstElementChild: el(), lastElementChild: el(), children: [], insertAdjacentHTML: noop, style,
      addEventListener: (k, f) => (handlers[k] ??= []).push(f),
      send(type, pointerId, clientY = 90, target = b, clientX = 50) {
        for (const f of handlers[type] ?? []) f({ type, pointerId, clientX, clientY, target, preventDefault: noop })
      } }
    return b
  }
  const root = button('ui'), host = button('window'), canvas = button('c')
  root.querySelectorAll = sel => sel === '[id]' ? [...root.innerHTML.matchAll(/<[^>]* id="([^"]+)"[^>]*>/g)].map(m => {
    const b = button(m[1])
    b.classList.add(...(m[0].match(/class="([^"]*)"/)?.[1] ?? '').split(' '))
    return b
  }) : []
  const old = globalThis.document
  globalThis.document = { ...old, getElementById: k => k === 'c' ? canvas : root }
  globalThis.window = globalThis
  globalThis.devicePixelRatio = 1
  globalThis.addEventListener = host.addEventListener
  return { button, host, canvas }
}

test('同時拉汽門、汽笛、加煤與按住重來，外層暫停後舊手指均失效', async t => {
  const { UI, onHold } = await import('../src/ui.ts')
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] })
  const { button } = controls()
  const ui = new UI(), { reg, cord, coal } = ui.el, retry = button('retry')
  ui.free = () => true
  let shovels = 0, restarted = 0
  ui.onCoal = () => shovels++
  onHold(retry, () => restarted++)
  for (const [i, e] of [reg, cord, coal, retry].entries()) e.send('pointerdown', i)
  reg.send('pointermove', 0, 55)
  const at = ui.inp.reg
  assert.ok(at > 0 && ui.cordDown)
  ui.letGo()
  t.mock.timers.tick(5000)
  reg.send('pointermove', 0, 0)
  cord.send('pointermove', 1, 200)
  retry.send('pointerup', 3)
  assert.deepEqual([ui.inp.reg, ui.inp.whistle, ui.cordDown, shovels, restarted], [at, 0, false, 1, 0])
})

test('繼續開車取消舊選單長按，空白區和推桿不能同時取得控制', async t => {
  const { onHold } = await import('../src/ui.ts')
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const { button, host, canvas } = controls(), ui = new UI(), retry = button('retry')
  let count = 0
  onHold(retry, () => count++)
  retry.send('pointerdown', 1)
  game({ st: 'pause', ui, au: { resume: noop } }).resume()
  t.mock.timers.tick(700)
  assert.equal(count, 0)
  retry.send('pointerdown', 2)
  t.mock.timers.tick(700)
  assert.equal(count, 1)
  ui.free = () => true
  host.send('pointerdown', 3, 190, canvas)
  host.send('pointermove', 3, 155, canvas)
  const at = ui.inp.reg
  assert.ok(at > 0 && at < 1)
  ui.el.reg.send('pointerdown', 4)
  ui.el.reg.send('pointermove', 4, 15)
  assert.equal(ui.inp.reg, at)
  host.send('pointerup', 3, 155, canvas)
  ui.el.reg.send('pointerdown', 5)
  ui.el.reg.send('pointermove', 5, 15)
  assert.ok(ui.inp.reg > at)
  ui.say('倒滑，煞車', 2)
  ui.advance(1)
  ui.frozen = true
  ui.advance(10)
  t.mock.timers.tick(5000)
  assert.ok(ui.el.cap.classList.contains('on'))
  ui.frozen = false
  ui.advance(1)
  assert.ok(!ui.el.cap.classList.contains('on'))
})

test('等二十秒重播、四十秒救援，跨關仍會補教沒做完的操作', () => {
  const save = { seen: ['x:regUp'], stars: { m1: 3 } }, calls = []
  const ui = { inp: { whistle: 0 }, root: el(), again: () => calls.push('again'), buzz: noop, aid: k => calls.push(k) }
  const g = game({ save, ui, T: 9, au: { bell: noop }, ghostK: 'cord', lagK: 'cord', lag: 8, slowK: 0, stuck: 0,
    gave: new Set(), rested: new Set(), mine: { cord: 8.9 }, snow: {}, must: '' })
  for (let i = 0; i < 399; i++) g.wait(.05, 3)
  assert.deepEqual(calls, [])
  for (let i = 0; i < 402; i++) g.wait(.05, 3)
  assert.deepEqual(calls, ['again', 'cord'])
  assert.equal(g.did('cord'), false)
  const next = game({ save, m: { id: 'm2' }, sim: { facing: 1, rev: 1, s: 5, cars: [{ len: 8 }] }, snow: {}, rested: new Set(), ev: [] })
  assert.equal(next.lesson(2, 500), 'cord')
})

test('水牛、平交道、停車號誌、側線、冰柱分開判定，點一下或司爐拉都不算', () => {
  const save = { seen: ['x:cord'] }, hints = []
  const g = game({ ui: { cordDown: false, inp: { whistle: .8 } }, save, mine: {}, sim: { whistle: .8 }, hint: k => hints.push(k), cordT: 0,
    got: k => save.seen.push('x:' + k) })
  for (const k of ['cow', 'cross', 'signal', 'spur', 'ice', 'animal']) {
    g.ui.cordDown = false
    g.held = null
    assert.equal(g.hornCleared(k, true), false)
    assert.equal(g.must, 'cord')
    g.held = { k: 'whistle' }
    assert.equal(g.hornCleared(k, true), true)
    assert.equal(g.did(k), false)
    g.held = null
    g.ui.cordDown = true
    g.prove(0, .44)
    assert.equal(g.hornCleared(k, true), false)
    g.prove(0, k === 'spur' ? .07 : .02)
    assert.equal(g.hornCleared(k, true), true)
    assert.equal(g.did(k), true)
  }
  assert.ok(hints.length && hints.every(k => k === 'cord'))
})

test('市集第一位客人不催，二十秒提醒、四十秒才代售', () => {
  const log = [], stall = new Stall(el(), { head: () => null, miss: () => log.push('again') }, ['tea'], 1, Math.random, true)
  stall.came = 1
  stall.g.push({ st: 1, want: 'tea', t: 0, max: 10, slot: 1, el: { ...el(), firstElementChild: { lastElementChild: el() } } })
  stall.give = (g, b, crew) => log.push([g, crew])
  for (let i = 0; i < 39; i++) stall.update(1, false)
  assert.deepEqual(log, ['again'])
  assert.equal(stall.t, 0)
  stall.update(1, false)
  assert.deepEqual(log, ['again', ['tea', true]])
})

test('搶先載入或改畫質後，三維暖機每批只畫該批，離開還原可見性和圖層', async () => {
  const { World } = await import('../src/world.ts')
  const { Mesh, Group, DirectionalLight, PerspectiveCamera, Scene, BoxGeometry, MeshBasicMaterial } = await import('three')
  const sc = new Scene(), loaded = new Mesh(new BoxGeometry(), new MeshBasicMaterial()), group = new Group()
  const light = new DirectionalLight()
  sc.add(loaded, light)
  Object.freeze(loaded.layers) // 已暖好的物件連暫時寫入都不應發生
  const items = Array.from({ length: 8 }, () => new Mesh(loaded.geometry, loaded.material))
  group.add(...items)
  group.visible = false
  const seen = []
  const w = Object.assign(Object.create(World.prototype), { sc, cam: new PerspectiveCamera(), drawn: new WeakSet([loaded]), step: 2,
    pace: () => { assert.equal(w.gl.shadowMap.needsUpdate, true); return 0 }, scrap: noop, gl: { shadowMap: {}, getRenderTarget: noop, setRenderTarget: noop,
      render(_, cam) { this.shadowMap.needsUpdate = false; assert.ok(!loaded.layers.test(cam.layers) && light.layers.test(cam.layers)); assert.ok(group.visible); for (const m of items) if (m.layers.test(cam.layers)) seen.push(m.id) } } })
  await w.warm([group])
  assert.deepEqual(seen, items.map(o => o.id))
  assert.equal(w.cam.layers.mask, 1)
  assert.equal(light.layers.mask, 1)
  assert.equal(group.parent, null)
  assert.equal(group.visible, false)
  assert.ok([loaded, ...items].every(o => o.layers.mask === 1 && o.frustumCulled))
})

test('顯示字幕與失敗標題最多八字', async () => {
  const { CAP } = await import('../src/lines.ts')
  const read = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8')
  const fail = read('game.ts').split('const FAIL:')[1].split('\n')[0]
  const words = [...Object.values(CAP), ...Array.from(fail.matchAll(/\['([^']+)', \[/g), m => m[1])]
  assert.ok(words.length >= 30)
  for (const s of words) assert.ok([...s].length <= 8, s)
})

test('列車位置緩衝重用，折返與車廂數改變後正確', async () => {
  const { Sim } = await import('../src/physics.ts')
  const { A, B } = await import('../src/route.ts')
  const sim = new Sim(), car = { name: 'test', len: 7, mass: 12 }, out = []
  sim.setup([car, car, car], A, 100)
  for (const leg of [0, 1]) {
    if (leg) sim.flipPath(B)
    assert.equal(sim.S(out), out)
    assert.deepEqual(out, sim.q.map(q => q * sim.facing))
  }
  sim.setup([car], B, 50)
  assert.deepEqual(sim.S(out), [50])
})

test('同日不同班表不混星、舊分頁不能把新進度蓋回去', async () => {
  const { upgrade, merge } = await import('../src/save.ts')
  const k = '2026-12-27', base = upgrade({ cash: 300 })
  const newer = { ...structuredClone(base), stars: { s3: 3 }, cash: 100, today: { k, lv: 5 }, days: { [k]: [3,0,0] } }
  const older = { ...structuredClone(base), cash: 310, today: { k, lv: 1 }, days: { [k]: [0,3,0] } }
  merge(older, newer, base)
  assert.equal(older.cash, 110)
  assert.equal(older.stars.s3, 3)
  assert.deepEqual(older.days[k], [3,0,0])
  assert.equal(older.today.lv, 5)
})

const key = 'mountain-rail-v1'
let pageId = 0
async function page(init = {}, shared) {
  Object.defineProperty(navigator,'locks',{ configurable:true, value:{ request: (_, work) => work() } })
  const id = ++pageId
  const { load, store, upgrade } = await import('../src/save.ts?page=' + id)
  const { Game } = await import('../src/game.ts?page=' + id)
  const { measuredGame } = await import('../src/app.ts?page=' + id)
  const disk = shared ?? new Map(), writes = []
  globalThis.localStorage = { getItem: k => disk.get(k) ?? null, setItem(k, v) { writes.push(k); disk.set(k, v) } }
  const save = upgrade({ cash: 500, stars: { m1: 2 }, seen: ['reg'], ...init })
  if (shared) Object.assign(save, load())
  else {
    await store(save)
    assert.deepEqual(writes, [key, key+'-b'])
  }
  const original = disk.get(key)
  writes.length = 0
  const make = fields => Object.assign(Object.create(Game.prototype), { save }, fields)
  return { make, load, store, save, disk, measuredGame, isolated() {
    store(save)
    assert.deepEqual(writes, [key+'-test'])
    for (const k of [key, key+'-b']) assert.equal(disk.get(k), original)
    assert.deepEqual(JSON.parse(disk.get(key+'-test')), JSON.parse(JSON.stringify(save)))
  } }
}
for (const action of ['checkpoint','earn','paid','sc','bags']) test('量測改結算資料隔離 ' + action, async () => {
  const { make, measuredGame, save, isolated } = await page()
  const g = make({ sim: {}, checkpoint: save.ck = { cash: 30, sc: [90] }, earn: 30, paid: 5, sc: [90], bags: [1,3] })
  const view = measuredGame(g)
  if (action === 'checkpoint') view.checkpoint.sc[0] = 1
  else if (Array.isArray(view[action])) view[action][0]++
  else view[action]++
  isolated()
})

test('等寫鎖時被量測搬位置，排隊中的存檔也只能寫測試格', async t => {
  const { save, disk, make, measuredGame, store } = await page()
  const original = disk.get(key)
  let run
  Object.defineProperty(navigator,'locks',{ configurable:true, value:{ request: (_, fn) => new Promise(resolve => { run = () => resolve(fn()) }) } })
  t.after(() => { delete navigator.locks })
  save.cash += 7
  const waiting = store(save)
  measuredGame(make({sim:{q:[0]}})).sim.q[0] = 33
  run()
  await waiting
  assert.equal(disk.get(key),original)
  assert.equal(disk.get(key+'-b'),original)
  assert.equal(JSON.parse(disk.get(key+'-test')).cash,507)
})
test('沒有 Web Locks，等 IndexedDB 讀寫交易取得權限才寫正式檔', async t => {
  const a = await page(), b = await page({},a.disk)
  const requests = []
  const db = { transaction(name, mode) {
    assert.equal(name,'writes')
    assert.equal(mode,'readwrite')
    return { objectStore: () => ({ get: () => { const q = {}; requests.push(q); return q } }) }
  } }
  Object.defineProperty(navigator,'locks',{ configurable:true, value:undefined })
  const descriptor = Object.getOwnPropertyDescriptor(globalThis,'indexedDB')
  Object.defineProperty(globalThis,'indexedDB',{ configurable:true, value:{ open() {
    const q = { result:db }
    queueMicrotask(() => q.onsuccess())
    return q
  } } })
  t.after(() => {
    delete navigator.locks
    if (descriptor) Object.defineProperty(globalThis,'indexedDB',descriptor)
    else delete globalThis.indexedDB
  })
  a.save.cash -= 180
  a.save.up.loco = 1
  b.save.cash += 20
  const one = a.store(a.save), two = b.store(b.save)
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(requests.length,2)
  const balance = () => JSON.parse(a.disk.get(key)).cash
  assert.equal(balance(),500)
  requests[0].onsuccess()
  await one
  assert.equal(balance(),320)
  requests[1].onsuccess()
  await two
  assert.equal(balance(),340)
  assert.equal(a.load().up.loco,1)
})
test('雙頁由損毀主檔恢復，存兩次不會翻倍', async () => {
  const { disk } = await page({ runs: 3, km: 4 })
  disk.set(key, '{')
  const a = await page({},disk), b = await page({},disk)
  a.save.cash += 20
  await a.store(a.save)
  b.save.set.cam = 1
  await b.store(b.save)
  const s = b.load()
  assert.deepEqual([s.cash,s.runs,s.km], [520,3,4])
})

const savedTrip = { m: 's4', pos: 1150, i: 0, t: 150, cash: 80, paid: 80, sc: [90,95,0,0,0,0] }
test('舊分頁才存雪崩入口，不能蓋過另一頁的過洞點', async () => {
  const a = await page(), b = await page({},a.disk)
  a.save.ck = { ...savedTrip, tripId: 'a' }
  b.save.ck = { ...savedTrip, tripId: 'b', pos: 380 }
  await a.store(a.save)
  await b.store(b.save)
  assert.equal(a.load().ck.pos, 1150)
})

test('舊頁先存設定才到雪崩入口，仍要保留新頁的過洞點', async () => {
  const a = await page(), b = await page({},a.disk)
  const g = b.make({ m: {id:'s4'}, i:0, sim:{v:5}, sc:[], snow:{did:[]}, clr:[], guests:[0,0] })
  a.save.ck = { ...savedTrip, tripId: 'a' }
  await a.store(a.save)
  b.save.set.cam = 1
  await b.store(b.save)
  g.point(false,380)
  assert.equal(a.load().ck.pos,1150)
})
test('兩頁從同一個舊版過洞點結算，錢、趟數、里程只增加一次', async () => {
  const { MISSIONS } = await import('../src/missions.ts')
  const m = MISSIONS.find(q => q.id === 's4')
  const a = await page({ ck: savedTrip }), b = await page({},a.disk)
  const ga = await journey(a,false,m), gb = await journey(b,false,m)
  ga.fast = gb.fast = true
  await ga.finish()
  const first = a.load()
  assert.equal(first.runs, 1)
  assert.equal(first.ck, null)
  gb.save.set.cam = 1
  await b.store(gb.save)
  gb.gain(30)
  gb.point(false,1250)
  assert.equal(a.load().ck,null)
  await gb.finish()
  const second = b.load()
  assert.deepEqual([second.cash,second.runs,second.km], [first.cash,first.runs,first.km])
})

for (const action of ['q', 'u', 'auto', 'automatic', 'stars', 'seen', 'delete', 'push']) {
  test('量測隔離 ' + action + '，每個案例由可寫正式檔開始', async () => {
    const { make, measuredGame, save, isolated } = await page()
    const g = make({ sim: { q: [128], u: [0], get s() { return this.q[0] } } }), view = measuredGame(g)
    assert.equal(view.sim.s, 128)
    if (action === 'q' || action === 'u') {
      view.sim[action][0] = 552
      assert.equal(g.sim[action][0], 552)
    }
    else if (action === 'auto' || action === 'automatic') {
      view[action] = true
      assert.equal(g.auto, action === 'auto')
      view[action] = false
    }
    else if (action === 'stars') view.save.stars = {}
    else if (action === 'seen') {
      view.save.seen = [...view.save.seen, 'aim']
      assert.deepEqual(save.seen, ['reg','aim'])
    }
    else if (action === 'delete') delete view.save.stars.m1
    else view.save.seen.push('aim')
    save.cash++
    isolated()
  })
}
test('唯讀量測仍能正常存檔，主檔 JSON 損毀回到備份，兩份損毀回預設', async () => {
  const { make, measuredGame, disk, store, load, save } = await page()
  const view = measuredGame(make({ sim: { q: [50] } }))
  assert.equal(view.save.stars.m1, 2)
  assert.equal(view.sim.q[0], 50)
  save.cash = 88
  store(save)
  assert.equal(JSON.parse(disk.get(key)).cash, 88)
  disk.set(key, '{')
  assert.equal(load().cash, 88)
  disk.set(key+'-b', '[')
  assert.deepEqual(load().stars, {})
  assert.equal(load().cash, 0)
})

test('雙頁購買和一般存檔排同一把鎖，只扣一次 180，另賺 20', async t => {
  const a = await page({ up: { brake: 1 } }), b = await page({}, a.disk)
  const open = tab => {
    let actions
    const g = tab.make({ sel: 'loco', ui: { screen: () => ({ querySelector: () => null }), buzz: noop },
      bind: (_, f) => { actions = f }, yard: noop, paint: noop, au: { clank: noop, coin: noop } })
    g.shop()
    return () => actions.buy({ isConnected: true })
  }
  const buyA = open(a), buyB = open(b)
  const queue = []
  const locks = { request: (name, fn) => new Promise(resolve => queue.push({ name, run: () => resolve(fn()) })) }
  Object.defineProperty(navigator, 'locks', { configurable: true, value: locks })
  t.after(() => { delete navigator.locks })
  const one = buyA()
  b.save.cash += 20
  const income = b.store(b.save), two = buyB()
  assert.equal(queue.length, 3)
  assert.equal(new Set(queue.map(q => q.name)).size, 1)
  const balance = () => JSON.parse(a.disk.get(key)).cash
  assert.equal(balance(), 500)
  queue.shift().run()
  await one
  assert.equal(balance(), 320)
  queue.shift().run()
  await income
  assert.equal(balance(), 340)
  queue.shift().run()
  await two
  const saved = b.load()
  assert.deepEqual([saved.cash, saved.up.loco], [340, 1])
  assert.equal(a.disk.get(key), a.disk.get(key+'-b'))
})

async function journey(tab, auto = false, resume = null, dispatch = false) {
  const { MISSIONS } = await import('../src/missions.ts')
  const { snowAt, poster } = await import('../src/title.ts')
  const { upgrade } = await import('../src/save.ts')
  const { Sim } = await import('../src/physics.ts')
  const { MailCar, MarketCar } = await import('../src/cars.ts')
  const { Snow } = await import('../src/snow.ts')
  const { Scene, Matrix4, MeshBasicMaterial, Vector3, Group, PerspectiveCamera } = await import('three')
  const save = resume ? tab.load() : Object.assign(tab.save, upgrade({ v: 2, stars: { m1: 2, m2: 3, m3: 1, m4: 2, s1: 1, s2: 2, s3: 2 }, runs: 8 }))
  if (!resume) {
    assert.equal(game({ save }).next().id, 's4')
    save.stars.s4 = 2
    if (dispatch) { save.stars.s5 = 3; save.seen = ['x:cord','x:look','x:cam','x:mini'] }
  }
  const m = resume ? game({ save }).half() : game({ save }).next()
  if (resume) assert.equal(m.intro, resume.intro)
  if (dispatch) {
    assert.equal(m.id,'s6')
    assert.equal(snowAt(save),m)
    assert.match(poster(save),/^s1-(day|night)$/)
  } else if (!resume) {
    assert.equal(m.id, 's5')
    assert.equal(MISSIONS[MISSIONS.indexOf(m) - 1].id, 's4')
    assert.equal(snowAt(save), m)
    assert.match(poster(save), /^s2-(day|night)$/)
    assert.deepEqual(m.kinds, ['plow', 'mail', 'coach'])
  }
  const sim = new Sim(), loco = { name: '雪犁號', len: 9.4, mass: 25, m: new Matrix4() }
  const mail = Object.assign(Object.create(MailCar.prototype), { name: '郵便車', len: 6.7, mass: 8.5,
    arm: { rotation: {} }, out: 0, bag: {} })
  const specs = { plow: loco, mail, coach: { name: '檜木客車', len: 8.7, mass: 7.5 },
    steam: { name: '老樟號', len: 7.2, mass: 15.5, m: new Matrix4() }, tender: { name: '煤水車', len: 4.5, mass: 8 },
    market: Object.assign(Object.create(MarketCar.prototype), { name: '市集車', len: 7.6, mass: 8, m: new Matrix4() }) }
  const cars = m.kinds.map(k => specs[k])
  const w = { train: { cars, loco: cars[0], steam: m.kinds[0] === 'steam', setup: kinds => assert.deepEqual(kinds, m.kinds), g: {} }, lights: noop, cam: new PerspectiveCamera(), now: noop, opp: { g: {} },
    beside: () => ({ y: 0, project: noop, x: 0, z: 0 }), env: { cy: {}, set: noop, cur: { stars: 1 } }, sc: new Scene(), hf: { height: () => 0 }, ground: () => noop, gorge: 0, ptc: 0,
    at: () => new Vector3(), tr: { open: noop, crossing: { arms: [], lights: [], s: 396 }, M: { paint: new MeshBasicMaterial(), iron: new MeshBasicMaterial() } },
    view: noop, steam: noop, cut: noop, shake: 0, puffs: { add: noop, list: [] } }
  // 只替代畫面、音效和雪的粒子。目前這一段沒有積雪阻力。
  if (!resume) assert.ok(!m.ev.some(e => e.k === 'snow'))
  const snow = Object.assign(Object.create(Snow.prototype), { w, T: 0, mat: { u: { uCut: { value: 0 } } },
    tipW: new Vector3(), want: new Vector3(), land: new Vector3(), jet: { aim: noop, draw: noop },
    zones: [], figs: [], ledges: [], balls: [], ava: -1, free: 0, touched: 0, crew: 0, flow: 0, power: 0, choke: 0, hits: 0, did: [], rimes: [], freeze: noop, clear() { this.rimes = []; this.hits = 0 },
    h: { bonus: n => g.bonus(n), buzz: noop, made: noop, hurt: () => assert.fail('撞到冰柱'), au: { tone: noop, burst: noop, coin: noop, thunder: noop, bell: noop } },
    *lay(events) { for (const e of events) if (e.k === 'ice') this.rimes.push({ s: e.s, st: 0, t: 0, n: 0, i0: 0 }) },
    made: 0, strain: 0 })
  const { host, canvas, button } = controls()
  const ui = new UI()
  const { RouteMap } = await import('../src/map.ts')
  const rm = new RouteMap(() => assert.fail('不應重算地形'))
  globalThis.Path2D = class { lineTo() {} }
  rm.prepareRails()
  rm.relief = () => ({})
  const surface = button('canvas')
  surface.clientWidth = 869; surface.clientHeight = 412
  ui.mapLabels = []
  const context = new Proxy({ measureText: t => ({width:t.length*12}), fillText: t => ui.mapLabels.push(t) },
    {get: (o,k) => o[k] ?? noop})
  surface.getContext = () => context
  ui.el.scr.querySelector = sel => sel === 'canvas' ? surface : el()
  ui.el.scr.querySelectorAll = sel => sel === '[data-a]' ?
    [...ui.el.scr.innerHTML.matchAll(/<button\b[^>]*data-a="([^"]+)"[^>]*>/g)].map(([,a]) => {
      const b=button(a); b.dataset.a=a
      if (a==='go') ui.mapGo=b
      return b
    }) : []
  globalThis.ResizeObserver = class { observe() {} }
  document.createElement = () => ({ ...el(), firstElementChild: { lastElementChild: el() } })
  ui.swipe = (type, x, y) => host.send(type, 3, y, canvas, x)
  ui.gauges = noop
  ui.el.mini.clientWidth = 0
  ui.rule = () => { ui.ruled = 230 }
  ui.goal = html => { ui.el.goal.innerHTML = html }
  ui.buzz = noop
  const g = tab.make({ save, sim, w, ui, rm, snow, auto, fast: auto, au: new Proxy({}, { get: () => noop }),
    side: { set: noop, update: noop, clear: noop }, windows: [], falls: [], rockM: {}, sig: { set: noop }, said: new Map(), layN: 0, walkers: [], folk: [], spawned: new Set(), log: [], ev: [], bags: [0, 0],
    hudN: 0, hk: 0, hud0: {}, lim: 99, plate: 0, wp: new Vector3(), wy: .29, talkT: 0, talkQ: [],
    gave: new Set(), rested: new Set(), easeT: 0, backS: 0, back0: 0, herd: -1, aimT: 0, launch: 0, still: 0, crawl: 0, calm: 0, cruise: 0, armT: 0, numb: 0, falls2: 0, sw: 0, coalT: 0,
    tv: new Vector3(), town: noop, style: noop, season: noop, paint: noop, place: noop, talk: noop,
    waving: noop, crowd: noop, board: noop, platform: noop, mapHere: { haz: [] }, signFor: () => new Group(),
    person: () => ({ g: new Group(), path: [], go: noop, hold: noop }), ware: noop })
  g.bindActions()
  ui.free = () => g.st === 'drive'
  ui.stopped = () => Math.abs(sim.v) < .3
  for (const _ of g.lay(m, resume ? save.ck.i : 0, !!resume, true)) {}
  g.beginCode()
  return g
}

for (let trial = 0; trial < 10; trial++) test('星夜郵車慢一秒，跟著畫面的手勢和縮圈操作 #' + (trial+1), async t => {
  // 讓放開汽笛後的餘音、按鈕動畫和物理用同一個模擬時鐘。
  let ms = 0
  t.mock.timers.enable({ apis: ['setTimeout','setInterval'] })
  t.mock.method(performance, 'now', () => ms)
  const tab = await page(), g = await journey(tab), { ui } = g
  const E = ui.el, log = [], help = []
  g.save.runs += trial
  ui.aid = k => help.push(k)
  assert.ok(E.act.matches('.hide') && E.goal.innerHTML.includes('0/3'))
  assert.equal(g.auto, false)
  const tap = id => { E[id].send('pointerdown', 7); E[id].send('pointerup', 7) }
  let beforePay, maps = 0
  let cue = '', wait = 0, release = 0, wrong = false, mistakes = 0, taps = 0, way = false
  const rate = [60, 30, 40, 50, 24][trial % 5]
  for (let frame = 0; frame < rate * 650 && g.st === 'drive'; frame++) {
    const next = Math.round((frame+1)*1000/rate), elapsed = next-ms
    ms = next
    t.mock.timers.tick(elapsed)
    if (g.dw && !beforePay) beforePay = tab.load().cash
    g.tick(1/rate)
    if (release && --release === 0) E.cord.send('pointerup', 1)
    const hand = E.ghost.classList.contains('on') ? ui.ghostK : ''
    const ring = E.act.classList.contains('timing') && +E.act.style['--ring'] === 1
    const k = ring ? 'act' : hand === 'act' && ui.due > .02 ? '' : hand
    if (!k || k !== cue) { cue = k; wait = 0 }
    if (!k || k.startsWith('keep') || ++wait < rate) continue
    wait = 0
    log.push([Math.round(frame/rate), k, Math.round(g.sim.s), g.sim.v.toFixed(1)])
    if (k === 'cord') {
      E.cord.send('pointerdown', 1)
      release = wrong ? Math.ceil(.75 * rate) : Math.ceil(.1 * rate)
      if (!wrong) mistakes++
      wrong = true
    } else if (k === 'act') {
      assert.ok(!E.act.matches('.hide,.wait'))
      assert.equal(ui.wk, 'bag')
      way = true
      tap('act')
      taps++
    } else if (/^(reg|brk)(Up|Down)$/.test(k)) {
      const id = k.slice(0,3)
      assert.ok(!E[id].matches('.hide,.wait,.dead'))
      if (trial >= 5 && !mistakes && k === 'brkDown') {
        E.brk.send('pointerdown', 7, 70); E.brk.send('pointermove', 7, 30); E.brk.send('pointerup', 7, 30)
        mistakes++
      } else tap(id)
    } else if (k === 'look') {
      ui.swipe('pointerdown', 350, 225)
      ui.swipe('pointermove', 390, 225)
      ui.swipe('pointermove', 530, 225)
      ui.swipe('pointerup', 530, 225)
    } else if (k === 'mini') {
      tap(k)
      assert.equal(g.st, 'pause')
      assert.match(E.scr.innerHTML, /id="route"/)
      assert.ok(ui.mapGo)
      drawMap()
      assert.ok(ui.mapLabels.includes('你在這裡') && g.rm.ring)
      ui.mapGo.send('pointerdown', 8)
      ui.mapGo.send('pointerup', 8)
      assert.equal(g.st, 'drive')
      maps++
    } else if (k === 'rev') tap(k)
  }
  console.log('slow', trial+1, rate, g.st, g.failWhy, g.T.toFixed(1), g.bags, mistakes, help, g.log.at(-1))
  if (g.st !== 'result') console.log(log.slice(-10))
  assert.equal(g.st, 'result')
  assert.ok(maps && mistakes && way && taps === 3)
  assert.deepEqual(help, [])
  assert.ok(g.did('bag') && g.did('ice') && g.did('look') && g.did('brkUp'))
  assert.ok(E.scr.innerHTML.includes('郵袋 3/3'))
  const saved = tab.load(), pay = E.scr.pay
  assert.ok(Math.abs(g.sim.s - g.m.steps.at(-1).s) < 12 && Math.abs(g.sim.v) < .06)
  assert.ok(g.paid >= 20 + 3*16 && pay > g.paid)
  assert.equal(beforePay, g.paid)
  assert.equal(saved.cash - beforePay, pay - g.paid)
  assert.equal(saved.cash, pay)
  assert.equal(saved.runs, 9 + trial)
  assert.ok(saved.stars.s5 && saved.best.s5 && saved.stars.s4 === 2)
  g.finish()
  assert.deepEqual(tab.load(), saved)
  assert.equal(g.save.cash, pay)
  assert.deepEqual(g.bags, [3,3])
})

test('郵袋倒滑再過柱不能重領', async () => {
  const g = await journey(await page()), o = g.ev.find(e => e.e.k === 'bag')
  g.w.train.cars[1].out = 1
  const cross = d => { g.sim.q[1] = o.s - 1.5 - d; o.upd(.016) }
  cross(.1); cross(-.1)
  assert.equal(g.bags[0], 1)
  const balance = g.save.cash
  cross(1); cross(-.1)
  assert.deepEqual([g.bags[0], g.save.cash], [1, balance])
})

test('第九關途中合併其他分頁的續玩，結算保留該趟', async () => {
  const tab = await page(), g = await journey(tab)
  const ck = { m: 's4', i: 0, pos: 600, t: 9, cash: 0, sc: [100,100,0,0,0,0] }
  tab.disk.set(key, JSON.stringify({ ...tab.load(), ck }))
  g.gain(20)
  assert.deepEqual(g.save.ck, ck)
  g.finish()
  assert.deepEqual(tab.load().ck, ck)
})

test('星夜郵車：舊八關全過後解鎖，從靜止爬齒軌、鳴笛、接三袋、銀頂停車結算', async () => {
  const g = await journey(await page(), true), { sim, m, save, snow } = g
  assert.equal(sim.s, m.s)
  assert.equal(sim.v, 0)
  let rack = false, ice = false
  const icicle = g.ev.find(o => o.e.k === 'ice')
  while (g.st === 'drive' && !g.failWhy && g.T < 301) {
    g.T += 1 / 60
    g.drive(1 / 60)
    rack ||= !!sim.cog
    ice ||= !icicle.haz && !icicle.done && sim.whistle > .3
  }
  console.log('s5', g.st, g.failWhy, g.T.toFixed(1) + 's', sim.s.toFixed(1) + 'm', g.bags, g.log)
  assert.equal(g.st, 'result')
  assert.ok(rack && ice)
  assert.equal(snow.hits, 1)
  assert.deepEqual(g.bags, [3, 3])
  assert.ok(g.T >= 180 && g.T <= 300)
  assert.ok(Math.abs(sim.s - m.steps.at(-1).s) < 12 && Math.abs(sim.v) < .06)
  assert.equal(save.cash, 1308)
  assert.ok(save.stars.s5 && save.stars.s4 === 2)
  assert.ok(!g.did('bag') && !g.did('ice'))
})

test('彎道、落石、齒軌、原木：安全速度不攔，自己減速才記住，司爐接手不記', () => {
  for (const rule of ['bend', 'rock', 'rack', 'log']) {
    const inp = { reg: .6, brake: 0 }, save = { seen: ['x:regDown', 'x:brkUp'] }
    const g = game({ T: 10, crewT: -99, speedRule: '', must: '', mine: {}, gave: new Set(), rested: new Set(), save,
      ui: { inp, nudge: (k,v) => { inp[k] = v }, aid: noop, regrip: noop }, au: { ratchet: noop }, hint: k => { g.ghostK = k } })
    g.speedLesson(rule, 3, 4)
    assert.equal(g.must, '')
    g.speedLesson(rule, 6, 4)
    assert.equal(g.must, 'regDown')
    inp.reg = 0
    g.mine.regDown = ++g.T
    g.speedLesson(rule, 5, 4)
    assert.equal(g.must, 'brkUp')
    assert.equal(g.did(rule), false)
    g.rescue('brkUp')
    g.speedLesson(rule, 3, 4)
    assert.equal(g.did(rule), false)
    g.rested.clear()
    inp.brake = 0
    g.T += 10
    g.speedLesson(rule, 5, 4)
    g.mine.brkUp = ++g.T
    inp.brake = .6
    g.speedLesson(rule, 3, 4)
    assert.equal(g.did(rule), true)
  }
})

test('市集同一位置和耐心值不重寫樣式，移動時仍跟人走', () => {
  let writes = 0, x = 5
  const style = { set transform(v) { writes++ } }
  const stall = new Stall(el(), { head(_, xy) { xy[0] = x; xy[1] = 4; return xy } }, ['tea'], 1, Math.random, true)
  stall.came = 1
  stall.g.push({ st: 1, want: 'tea', t: 0, max: 10, slot: 1, el: { ...el(), style, firstElementChild: { lastElementChild: { style } } } })
  for (let i = 0; i < 90; i++) stall.update(1/60, false)
  assert.equal(writes, 2)
  x += 1
  stall.update(1/60, false)
  assert.equal(writes, 3)
})

test('音效的同一個參數物件隨鏡頭切換更新遠近', () => {
  const sounds = [], g = game({ st: 'drive', ui: {}, T: 0, talkT: 1, walkers: [], folk: [], snow: {},
    w: { mode: 0, lights: noop, env: {}, cam: { position: { y: 0 } } }, drive: noop, sim: { tune: {}, bc: [] },
    au: { update: (_, s) => sounds.push([s, s.near]) } })
  g.tick(.02)
  g.w.mode = 2
  g.tick(.02)
  assert.equal(sounds[0][0], sounds[1][0])
  assert.deepEqual(sounds.map(a => a[1]), [1, .55])
})

test('雪崩過洞與市集換站，從磁碟另建一局並執行 lay 續玩', async () => {
  const { MISSIONS } = await import('../src/missions.ts')
  const { dailyById } = await import('../src/daily.ts')
  const m = MISSIONS.find(q => q.id === 's4'), pos = m.ev.find(e => e.k === 'ava').e + 40
  const tab = await page(), g = tab.make({ m, i: 0, sim: { v: 7 }, clk: 133, earn: 80, paid: 80, sc: [91,90,0,0,0,0],
    snow: { did: [] }, clr: [], guests: [0,0], vends: 0 })
  g.point(false, pos)
  const a = await journey(await page({}, tab.disk), false, m)
  assert.deepEqual([a.sim.s, a.sim.v, a.paid, a.clk, a.sc[0], a.night], [pos,7,80,133,91,.6])
  assert.ok(!a.ev.some(o => o.e.k === 'ava') && a.ev.some(o => o.e.k === 'fest'))
  for (let i = 0; i < 900 && a.i === 0; i++) { a.ui.inp.reg = .6; a.tick(1/30); assert.equal(a.cruise, 0) }
  assert.equal(a.i, 1)
  g.m = dailyById('d-2026-12-27-1-3', 'market')
  g.checkpoint = null
  g.save.seen.push('x:sell')
  g.i = 1
  g.guests = [5,6]
  g.vends = 1
  g.point(true)
  g.guests[0]++
  const b = await journey(await page({}, tab.disk), false, g.m)
  assert.deepEqual([b.m.intro,b.i,b.sim.s,b.guests,b.vends,b.paid,b.clk], ['d_market',1,g.m.steps[0].s,[5,6],1,80,0])
  assert.deepEqual(b.ev.map(o => o.e.k), [])
  b.fast = true
  b.save.seen.push('x:brkDown','x:brkUp','x:regUp','x:regDown','x:look','x:cam','x:mini')
  for (let i = 0; i < 12000 && !b.stall; i++) { b.pilot(1/30); b.tick(1/30) }
  assert.ok(b.stall, '第二站未開攤 ' + [b.sim.s,b.sim.v,b.ghostK,b.failWhy])
  assert.equal(b.stall.kinds.length, 5)
  assert.equal(b.stall.total, 8)
  for (let i = 0; i < 900 && b.st === 'drive'; i++) {
    b.tick(1/30)
    const guest = b.stall?.g.find(q => q.st === 1)
    if (guest) b.stall.give(guest.want, el())
  }
  assert.equal(b.st, 'result')
  assert.deepEqual(b.guests, [13,14])
  assert.ok(b.paid > 110)
  assert.equal(tab.load().ck, null)
})


test('提前長拉汽笛，號誌未停妥不能鳴笛放行，停妥後重新算足時間', async () => {
  const g = await journey(await page()), { MISSIONS } = await import('../src/missions.ts')
  const e = MISSIONS[1].ev.find(q => q.k === 'signal')
  g.sig = { set: noop }
  g.w.hf = { height: () => 0 }
  let go = 0
  g.person = () => ({ g: { position: {} }, go: () => go++ })
  const sign = g.event(e)
  g.sim.q[0] = e.s - 40
  g.sim.u[0] = .2
  g.ui.el.cord.send('pointerdown', 1)
  g.sim.whistle = g.ui.inp.whistle
  for (let i = 0; i < 210; i++) { g.T += .05; sign.upd(.05); g.prove(.2,.05) }
  assert.ok(g.did('cord') && !g.did('signal') && !go)
  g.sim.u[0] = 0
  g.ev = [sign]
  g.sim.path = e.p
  g.sim.q[0] += e.s - g.front + 2
  g.lead()
  assert.equal(g.ui.wk, 'horn')
  for (let i = 0; i < 8; i++) { sign.upd(.05); g.prove(0,.05) }
  assert.ok(!g.did('signal') && !go)
  for (let i = 0; i < 4; i++) { sign.upd(.05); g.prove(0,.05) }
  assert.ok(g.did('signal') && go === 1)
  g.lead()
  assert.equal(g.ui.wk, 'halt')
})

test('代收汽門後仍等煞車，代煞不記成學會落石', async () => {
  const g = await journey(await page())
  g.ui.inp.reg = .6
  g.ui.inp.brake = 0
  g.save.seen.push('x:brkUp')
  g.speedLesson('rock', 8, 2.7)
  g.rescue('regDown')
  g.must = ''
  g.speedLesson('rock', 7, 2.7)
  assert.equal(g.must, 'brkUp')
  g.rescue('brkUp')
  g.speedLesson('rock', 2, 2.7)
  assert.ok(!g.did('rock'))
})

async function rescueScene() {
  const g = await journey(await page()), S = g.snow
  const { Group, Vector3 } = await import('three')
  const fig = { pos: new Vector3(12,0,0), f: { id: 'near' }, top: 3, fill: 0, by: 0, hot: 0,
    g: new Group(), body: new Group(), post: new Group(), hat: new Group() }
  const ledge = { pos: new Vector3(39,0,0), s: g.front+39, hp: 1, st: 0, m: new Group(), sd: 1, y: 9, v: 0 }
  g.ui.aid = noop
  S.figs.push(fig)
  S.ledges.push(ledge)
  S.flow = 1
  S.zones.push({ z: { p: g.sim.path, a: g.front-30, b: g.front+100, d: 1 }, m: {}, c: new Vector3() })
  S.px = (p,o) => o.set(p.x === 12 ? 300 : 550, 150, 0)
  g.w.shoot = { p: new Vector3() }
  document.elementFromPoint = () => ({ id: 'c' })
  const aim = dt => { g.ghostK = g.must = ''; g.aimN = 5; g.plough(dt,4); g.wait(.05,4) }
  return { g, S, fig, ledge, aim }
}

test('近雪人、遠雪簷：瞄錯不放行，重播後司爐確實噴掉 39 公尺外的雪簷', async () => {
  const { g, S, fig, ledge, aim } = await rescueScene()
  const calls = []
  g.ui.again = () => calls.push('again')
  g.ui.aid = k => calls.push(k)
  g.aimTarget = fig.pos
  g.rescue('aim')
  S.aim(300,150,true)
  g.slowK = 0
  for (let i = 0; i < 399; i++) aim(0)
  assert.equal(S.lock,fig)
  assert.deepEqual(calls,['aim'])
  assert.ok(g.led && g.must === 'aim' && !S.crew && !g.slowK)
  for (let i = 0; i < 403; i++) aim(0)
  assert.deepEqual(calls,['aim','again','aim'])
  assert.equal(S.lock, ledge)
  assert.ok(g.slowK > 0)
  for (let i = 0; i < 40 && !ledge.st; i++) aim(.05)
  assert.ok(ledge.hp <= 0 && !g.did('ledge'))
  assert.equal(fig.fill,0)
})

test('司爐開始後接手，自己處理另一個目標才算學會', async () => {
  for (const helped of [false,true]) {
    const { g, S, fig, ledge, aim } = await rescueScene()
    g.led = helped
    g.aimTarget = helped ? ledge.pos : fig.pos
    g.rescue('aim')
    aim(.05)
    S.aim(550,150,true)
    assert.equal(S.crew, 0)
    for (let i = 0; i < 40 && !ledge.st; i++) aim(.05)
    assert.ok(ledge.hp <= 0)
    assert.equal(g.did('ledge'), !helped)
  }
})

test('沒有汽壓時拉住不算，汽笛響足時間才學會', async () => {
  const g = await journey(await page())
  g.sim.tune.diesel = false
  g.sim.P = .5
  g.ui.el.cord.send('pointerdown', 1)
  for (let i = 0; i < 15; i++) g.tick(.05)
  assert.ok(!g.did('cord') && g.cordT === 0)
  g.sim.P = 8
  for (let i = 0; i < 8; i++) g.tick(.05)
  assert.ok(!g.did('cord'))
  for (let i = 0; i < 3; i++) g.tick(.05)
  assert.ok(g.did('cord'))
})

test('外層暫停不移除推桿動畫，放開時一併清鍵盤', () => {
  controls()
  const ui = new UI()
  let held = true
  ui.releaseKeys = () => { held = false }
  ui.nudge('reg', .6)
  ui.advance(.2)
  ui.letGo()
  ui.frozen = true
  ui.advance(2)
  assert.ok(!held && ui.el.reg.matches('.auto'))
  ui.frozen = false
  ui.advance(.25)
  assert.ok(!ui.el.reg.matches('.auto'))
})

test('接袋手指等圈縮到底才示範按下，重播和開車一致', () => {
  controls()
  const ui = new UI()
  for (const demo of [false,true]) {
    ui.demo = demo
    ui.due = .2
    ui.ring(ui.due)
    for (let i = 0; i < 24; i++) {
      ui.ghost('act', .05)
      assert.match(ui.el.ghost.style.transform, /scale\(1\.000\)$/)
    }
    ui.due = .02
    ui.ring(ui.due)
    ui.ghost('act', .016)
    assert.match(ui.el.ghost.style.transform, /scale\(0\.88\d\)$/)
  }
})
test('郵車低速等到有效窗口，漏接、倒滑失敗後按重試從白嶺出發', async () => {
  const tab = await page(), g = await journey(tab), { sim, ui } = g
  const [a,b] = g.ev.filter(o => o.e.k === 'bag')
  const at = (o, d, v) => {
    sim.q[1] = o.s - 1.5 - d
    sim.q[0] = sim.q[1] + 8.15
    sim.u[1] = v
    g.must = ''
    o.upd(1/60)
    g.lead()
  }
  g.snow.rimes = [] // 本例從冰柱之後起跑
  at(a, 2.55, 1)
  assert.ok(ui.due > .02 && g.must !== 'act' && ui.wk === 'bag')
  at(a, 1, .001)
  assert.ok(!ui.el.act.matches('.timing') && g.must !== 'act')
  at(a, .8, 0)
  assert.ok(!ui.el.act.matches('.timing') && g.must !== 'act')
  at(a, .09, .2)
  g.wait(.05,0)
  assert.ok(g.must === 'act' && ui.el.act.matches('.timing') && g.slowK < 1)
  at(a, .8, 1)
  assert.notEqual(g.must, 'act')
  at(a, .5, 1)
  assert.equal(g.must, 'act')
  ui.el.act.send('pointerdown', 1)
  ui.el.act.send('pointerup', 1)
  sim.u.fill(1)
  sim.q[2] = sim.q[1] - 7.8
  sim.bc.fill(0)
  ui.inp.brake = 0
  g.save.seen.push('x:regUp','x:cord','x:look','x:mini')
  for (let i = 0; i < 75 && !g.bags[0]; i++) g.tick(1/60)
  assert.ok(g.did('bag') && g.bags[0] === 1)
  const paid = tab.load().cash
  g.w.train.cars[1].out = 0
  at(b, .1, 4); at(b, -.1, 4)
  assert.ok(g.miss && ui.el.act.matches('.hide') && ui.wk !== 'bag')
  let retry
  g.bind = (_, f) => { retry = f.re }
  g.fail('back')
  g.tick(1.6)
  assert.equal(g.st, 'fail')
  const { ICON } = await import('../src/ui.ts')
  assert.ok(ui.el.scr.innerHTML.includes(ICON.brake) && !ui.el.scr.innerHTML.includes(ICON.coal))
  g.fast = true
  g.w.train.cars[1].out = .7
  retry()
  assert.equal(g.st, 'drive')
  assert.deepEqual([sim.s, sim.v, ...g.bags, g.armT, g.w.train.cars[1].out], [g.m.s,0,0,3,0,0])
  assert.equal(tab.load().cash, paid)
})

test('老玩家忙著調車速時仍看得到獨立縮圈，停車時不催按', async () => {
  const g = await journey(await page()), o = g.ev.find(q => q.e.k === 'bag')
  g.save.runs = 15
  g.save.seen.push('x:bag')
  g.calm = 0
  g.sim.u[1] = 6
  g.sim.q[1] = o.s - 16
  o.upd(.016)
  const e = g.ui.el.act, size = +e.style['--ring']
  assert.ok(size > 1 && e.matches('.timing') && !e.matches('.hide'))
  assert.notEqual(g.ghostK, 'act')
  g.sim.q[1] += 8
  o.upd(.016)
  assert.ok(+e.style['--ring'] < size)
  g.sim.u[1] = 0
  o.upd(.016)
  assert.ok(!e.matches('.timing') && !g.must)
})

async function sharedRun() {
  const m = (await import('../src/missions.ts')).MISSIONS[7]
  const a = await page({ ck: savedTrip }), b = await page({},a.disk)
  const x = await journey(a,false,m), y = await journey(b,false,m)
  x.fast = y.fast = true
  return { a,b,x,y,m }
}
test('R14-01 雪崩實際追逐等待四十秒，打碎雪球後恢復行駛', async () => {
  const m = (await import('../src/missions.ts')).MISSIONS[7]
  const tab = await page({ ck: { ...savedTrip, pos: 380, vel: 9 } })
  const g = await journey(tab,false,m), S = g.snow
  const { Vector3 } = await import('three')
  Object.assign(S,{ sample:noop, chunks:{ setMatrixAt:noop,instanceMatrix:{} }, cloud:{mesh:{},list:[],max:0,update:noop},
    px:(_,v)=>v.set(410,175,0), gap:90 })
  S.h.au.rock = noop
  g.w.inTunnel = 0
  g.w.puffs.u = { uAmb:{},uSI:{} }
  g.w.beside = () => new Vector3(0,0,12)
  document.elementFromPoint = () => ({id:'c'})
  g.ui.aid = noop
  for(let j=0;j<500 && g.slowK!==0;j++) g.tick(.05)
  assert.equal(g.must,'aim')
  assert.equal(g.slowK,0)
  const pos=g.sim.s, ball=S.balls.find(b=>b.on)
  for(let j=0;j<850 && !S.hits;j++) g.tick(.05)
  assert.ok(ball.hp<=0 && S.hits && g.sim.s>pos && !g.seen.includes('ava'))
})
test('R14-02 鎖停滯有重試出口，遲到的回呼無效，損毀紀錄可升級', async t => {
  const {a,x}=await sharedRun()
  t.mock.timers.enable({apis:['setTimeout']})
  let late, actions
  x.bind=(_,f)=>{actions=f}
  navigator.locks.request=(_,f)=>new Promise(r=>{late=()=>r(f())})
  const waiting=x.finish()
  t.mock.timers.tick(5000)
  await new Promise(setImmediate)
  assert.ok(actions?.re && actions.home)
  await waiting
  late()
  assert.equal(a.load().runs,0)
  navigator.locks.request=(_,f)=>f()
  await actions.re()
  assert.equal(a.load().runs,1)
  const {upgrade}=await import('../src/save.ts')
  assert.deepEqual(upgrade({settled:{}}).settled,[])
})
test('R14-03 兩頁同時領同一站獎金，結算前後都只領一次',async()=>{
  const {a,x,y}=await sharedRun()
  await x.gain(30); await y.gain(30)
  assert.equal(a.load().cash,530)
  await x.finish(); await y.finish()
  assert.equal(a.load().cash,500+x.ui.el.scr.pay-80)
})
test('R14-04 續玩身分失效不能從中途重新發車',async()=>{
  const {x,y,m,b}=await sharedRun()
  await x.finish(); await b.store(y.save)
  assert.equal(y.save.ck,null)
  for(const _ of y.lay(m,1,true,true)) {}
  assert.equal(y.i,0)
  assert.equal(y.sim.s,m.s)
})
test('R14-05 相鄰舊版覆寫主備檔後仍不能重領',async()=>{
  const {a,x,y}=await sharedRun()
  await x.finish()
  const first=a.load()
  const old={...first, v:2, set:{...first.set,cam:1}}
  for(const k of ['settled','receiptV','advances','expired'])delete old[k]
  for(const k of [key,key+'-b']) a.disk.set(k,JSON.stringify(old))
  await y.finish()
  assert.equal(a.load().runs,1)
  assert.equal(a.load().cash,first.cash)
})
test('R14-06 主檔拒寫不發星星、不扣購買金額',async()=>{
  const {x,a}=await sharedRun()
  const put=localStorage.setItem
  localStorage.setItem=(k,v)=>{if(k===key)throw Error('quota'); put(k,v)}
  await x.finish()
  assert.equal(x.save.runs,0)
  assert.equal(a.load().runs,0)
  let actions
  const g=a.make({sel:'loco',ui:{screen:()=>({querySelector:()=>null}),buzz:noop},bind:(_,f)=>{actions=f},
    yard:noop,paint:noop,au:{clank:noop,coin:noop}})
  g.save.up.coach=1
  g.shop(); await actions.buy({isConnected:true})
  assert.equal(g.save.cash,500)
  assert.equal(g.save.up.loco,0)
})
test('R14-07 寫鎖拒絕後恢復，先前未入帳的金幣在結算補齊',async()=>{
  const {x,a}=await sharedRun()
  navigator.locks.request=()=>Promise.reject(Error('busy'))
  await x.gain(30)
  assert.equal(x.paid,80)
  navigator.locks.request=(_,f)=>f()
  await x.finish()
  assert.equal(a.load().cash,500+x.ui.el.scr.pay-80)
})
for(const field of ['cheer','snow']) test('R14-08 量測呼叫獎勵隔離 '+field,async()=>{
  const tab=await page(),g=await journey(tab)
  g.cheer=()=>g.gain(5)
  const before=tab.disk.get(key),v=tab.measuredGame(g)
  if(field==='snow')v.snow.h.bonus(5)
  else v.cheer()
  assert.equal(tab.disk.get(key),before)
  assert.ok(tab.disk.has(key+'-test'))
})

test('R14-09 外層暫停時不收款或結算，恢復才重試',async()=>{
  const {a,x}=await sharedRun()
  const queue=[]
  navigator.locks.request=(_,fn)=>new Promise(resolve=>queue.push(()=>resolve(fn())))
  const first=x.gain(30), last=x.finish()
  x.ui.frozen=true
  queue.forEach(run=>run())
  await Promise.all([first,last])
  assert.equal(a.load().cash,500)
  assert.equal(a.load().runs,0)
  assert.equal(x.resultT,-1)
  navigator.locks.request=(_,f)=>f()
  x.ui.frozen=false
  x.tick(.01)
  assert.equal(a.load().runs,1)
  assert.equal(a.load().cash,500+x.ui.el.scr.pay-80)
})
test('R14-14 內部暫停及大地圖保留推桿過場',async()=>{
  const g=await journey(await page()), u=g.ui
  u.nudge('reg',.6)
  g.route(); u.advance(3)
  assert.ok(u.el.reg.matches('.auto'))
  g.resume(); u.advance(.5)
  assert.ok(!u.el.reg.matches('.auto'))
})
test('R14-19 沒有任何鎖時不先扣款，IndexedDB 重新開啟能恢復',async t=>{
  const tab=await page()
  controls()
  Object.defineProperty(navigator,'locks',{configurable:true,value:undefined})
  const descriptor=Object.getOwnPropertyDescriptor(globalThis,'indexedDB')
  Object.defineProperty(globalThis,'indexedDB',{configurable:true,value:undefined})
  t.after(()=>{if(descriptor)Object.defineProperty(globalThis,'indexedDB',descriptor);else delete globalThis.indexedDB})
  const buy=()=>tab.store(tab.save,s=>{s.cash-=20;return true})
  assert.equal(await buy(),false)
  let calls=0
  const db={transaction:()=>({objectStore:()=>({get(){const r={};queueMicrotask(()=>r.onsuccess());return r}})})}
  Object.defineProperty(globalThis,'indexedDB',{configurable:true,value:{open(){
    const r={result:db};queueMicrotask(()=>++calls===1?r.onerror():r.onsuccess());return r
  }}})
  assert.equal(await buy(),false)
  assert.equal(await buy(),true)
  assert.equal(tab.load().cash,480)
})
test('R14-20 每秒 0.2 公尺完全等停，延遲七秒仍能接袋且只領一次',async()=>{
  const tab=await page(), g=await journey(tab), {sim,ui}=g
  const bag=g.ev.find(e=>e.e.k==='bag')
  g.snow.rimes=[]
  g.save.seen.push('x:regUp','x:brkDown','x:cord','x:look','x:mini')
  const dx=bag.s-1.5-.09-sim.q[1]
  sim.q=sim.q.map(q=>q+dx); sim.u.fill(.2); sim.bc.fill(0)
  ui.inp.brake=0; ui.inp.reg=.13
  for(let j=0;j<420;j++)g.tick(1/60)
  assert.deepEqual([g.slowK,g.must,ui.inp.reg,ui.inp.brake],[0,'act',.13,0])
  const before=g.earn
  ui.el.act.send('pointerdown',2);ui.el.act.send('pointerup',2)
  g.tick(1/60)
  assert.ok(ui.el.act.matches('.hide'))
  for(let j=0;j<120;j++)g.tick(1/60)
  assert.ok(g.did('bag') && g.bags[0]===1 && g.earn-before>=16 && g.earn-before<=19,JSON.stringify([g.earn,before,sim.v,bag.bagDistance]))
  assert.equal(tab.load().cash,g.earn)
})
test('開始同步只做回饋，不呼叫存檔、暖機、建立車輛或教學',async t=>{
  t.mock.timers.enable({apis:['setInterval']})
  const calls=[]
  const g=game({st:'title',trip:0,waitN:0,save:{stars:{m1:1},ck:null},
    today:()=>calls.push('today'),opening:()=>({id:'m1'}),
    ui:{el:{scr:{querySelector:noop}},root:{classList:{add:k=>calls.push(k),remove:noop}}},sim:{},
    ready:()=>calls.push('ready'),lay:()=>calls.push('lay'),rig:()=>calls.push('rig'),veil:()=>calls.push('veil')})
  g.menu('go')
  assert.deepEqual(calls,['departing'])
  assert.equal(g.leave.t,0)
  g.leave=null
  frame();await Promise.resolve();frame();await Promise.resolve()
  assert.deepEqual(calls,['departing'])
})
test('雪線調度救援不記學會，暫停及錯按不通關',async()=>{
  const g=await journey(await page(),false,null,true)
  g.ui.aid=noop
  g.signalTap(2)
  g.ui.frozen=true;g.tick(50);g.signalTap(1)
  assert.equal(g.code,0)
  g.ui.frozen=false
  g.tick(20);assert.equal(g.code,0)
  g.tick(20);assert.equal(g.code,1)
  g.signalTap(0)
  assert.ok(!g.routing && !g.did('dispatch'))
})
for(let trial=0;trial<10;trial++)test('雪線調度 1.2 秒、每五次準三次 #'+(trial+1),async t=>{
  t.mock.timers.enable({apis:['setTimeout','setInterval']})
  let tab=await page(), g=await journey(tab,false,null,true)
  const hz=[25,30,40,50,60][trial%5], delay=Math.ceil(hz*1.2)
  const { ICON }=await import('../src/ui.ts')
  let attempts=0, misses=0, next=delay, resumed=false, cue='', taps=0
  const pattern=['sun','man','star']
  const help=[]
  g.ui.aid=k=>help.push(k)
  assert.ok(g.routing && g.ui.el.lamp1.matches('.guide'))
  for(let j=0;j<hz*410 && g.st==='drive';j++){
    g.tick(1/hz)
    const E=g.ui.el
    const tap=id=>{E[id].send('pointerdown',3);E[id].send('pointerup',3)}
    const hand=E.ghost.matches('.on')?g.ui.ghostK:''
    const k=g.routing?'lamp':hand
    if(k!==cue){cue=k;next=delay}
    if(!k || k.startsWith('keep') || --next>0)continue
    next=delay
    const miss=((attempts++*(trial<5?2:3)+trial)%5)<2
    if(miss)misses++
    if(g.routing){
      const icon=E.pattern.innerHTML.split('class="target">')[1]?.split('</span>')[0]
      const key=pattern.findIndex(n=>ICON[n]===icon)
      assert.ok(key>=0)
      tap('lamp'+(miss?(key+1)%3:key))
      if(!miss)taps++
      if(!resumed && g.i===1 && g.code===1){
        const pos=g.sim.s
        tab=await page({},tab.disk)
        g=await journey(tab,false,g.m,true)
        g.ui.aid=k=>help.push(k)
        assert.equal(g.code,1);assert.equal(g.sim.s,pos)
        resumed=true
      }
    } else if(!miss && /^(reg|brk)(Up|Down)$/.test(k))tap(k.slice(0,3))
    else if(!miss && k==='rev')tap(k)
  }
  assert.equal(g.st,'result',JSON.stringify([g.failWhy,g.sim.s,g.sim.v,g.ghostK,g.i,g.code,attempts,misses,help]))
  assert.ok(resumed && g.did('dispatch') && taps===9 && misses>0 && !g.auto)
  assert.ok(!help.some(k=>k.startsWith('lamp')))
  const saved=tab.load()
  assert.ok(saved.stars.s6 && saved.stars.s5 && saved.runs===9 && !saved.ck)
})

for (const [file, level] of [['newlevel_steps',8],['newlevel2_steps',9]]) test('逐步驗證截圖狀態 '+file,async()=>{
  const steps=JSON.parse(readFileSync(new URL('./'+file+'.json',import.meta.url),'utf8'))
  const tab=await page(), g=await journey(tab,false,null,level===9)
  const before=tab.disk.get(key)
  // 只推進正式 tick 與畫面等待的時鐘，不建立渲染器。
  window.__game={ready:true,g:tab.measuredGame(g),info:()=>g.info(),
    go(i){assert.equal(i,level);g.fast=true;g.start(g.m);g.fast=false},
    run(sec,until){
      const stop=until && new Function('g','return '+until)
      g.fast=true
      for(let i=0;i<sec*60;i++){g.tick(1/60);if(stop && stop(g))break}
      g.fast=false
    }}
  for(const [action,value] of steps.do){
    if(action==='js')await new Function('return '+value)()
    if(action==='wait')for(let i=0;i<value*.06;i++)g.tick(1/60)
    if(action==='shot'){
      if(value.includes('結算'))assert.equal(g.st,'result')
      else assert.equal(g.st,'drive')
      if(value.startsWith('接第'))assert.equal(g.must,'act')
    }
  }
  assert.equal(tab.disk.get(key),before)
  delete window.__game
})

test('固定手勢兩秒只啟動一次動畫，隱藏時取消',()=>{
  controls()
  const u=new UI(),hand=u.el.ghost
  let writes=0, starts=0, stops=0
  hand.style=new Proxy(hand.style,{set(o,k,v){writes++;o[k]=v;return true}})
  hand.animate=()=>{starts++;return {cancel(){stops++}}}
  for(let i=0;i<120;i++)u.ghost('regUp',1/60)
  u.ghost('',0)
  assert.deepEqual([starts,stops,writes],[1,1,0])
})
test('途中獎金排隊時已經有第一個續玩點，重讀後仍只領一次',async()=>{
  const tab=await page(), g=await journey(tab)
  navigator.locks.request=async(_,work)=>{await Promise.resolve();return work()}
  const paid=g.gain(30)
  g.point(false, g.sim.s)
  await paid
  const saved=tab.load()
  assert.equal(saved.ck.paid,30)
  assert.equal(saved.advances[saved.ck.tripId],30)
  const other=await journey(await page({},tab.disk),false,g.m)
  await other.finish()
  assert.equal(tab.load().cash,other.ui.el.scr.pay)
})
test('收據淘汰後舊頁不能用預支紀錄重開，舊檔有效續玩仍保留',async()=>{
  const {upgrade,closed}=await import('../src/save.ts')
  const settled=Array.from({length:68},(_,i)=>(1000+i).toString(36)+'-trip')
  const legacy=upgrade({v:2,settled,ck:savedTrip})
  assert.ok(legacy.ck)
  assert.equal(legacy.settled.length,64)
  const a=await page(), b=await page({},a.disk)
  b.save.advances={[settled[0]]:30}
  a.save.settled=settled
  await a.store(a.save)
  await b.store(b.save)
  const final=b.load()
  assert.ok(closed(final,settled[0]))
  assert.equal(final.settled.length,64)
})
