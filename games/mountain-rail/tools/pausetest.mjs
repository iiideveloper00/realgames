import assert from 'node:assert/strict'
import { stripTypeScriptTypes } from 'node:module'
import { readFileSync } from 'node:fs'
import { test, afterEach } from 'node:test'
import { UI, Game, Stall, noop, game, el, documentStub, controls, key, page, journey, rescueTrip, lumberTrip, lift } from './sim-ui.mjs'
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

test('舊分頁覆蓋後空間已滿，仍保留救回的進度', async () => {
  const { load, upgrade } = await import('../src/save.ts')
  const backup = upgrade({ stars: { s1: 3 }, cash: 54 })
  globalThis.localStorage = { getItem: k => JSON.stringify(k.endsWith('-b') ? backup : { stars: { m1: 2 } }),
    setItem: () => { throw Error('quota') } }
  assert.deepEqual(load().stars, { s1: 3, m1: 2 })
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

test('首頁雪景完成就能出發，第一關不用等遠站，其他關卡重用同一次鋪路',async()=>{
  const {MISSIONS}=await import('../src/missions.ts')
  const log=[]
  let release
  const g=game({save:{},at0:MISSIONS[0],hot:false,snowRun:(function*(){log.push('snow');yield;log.push('snow-end')})(),
    w:{later:()=>{log.push('road');return new Promise(r=>{release=r})}}})
  await g.prepareScene()
  await g.ready(MISSIONS[0])
  assert.deepEqual(log,['snow','snow-end'])
  const done=g.prepareRoad()
  assert.equal(g.ready(MISSIONS[1]),done)
  assert.equal(g.hot,false)
  release();await done
  assert.deepEqual(log,['snow','snow-end','road'])
  assert.equal(g.hot,true)
})

// DOM 僅提供事件與繪圖表面。UI 自己綁定按鈕、更新可見狀態和示範。

test('單桿兩側都可推，放開保留格位，外層暫停清除手指',async()=>{
  const g=await journey(await page()),u=g.ui
  for(const x of [140,690]) {
    u.swipe('pointerdown',x,180);u.swipe('pointermove',x,100);u.swipe('pointerup',x,100)
    assert.deepEqual([u.inp.reg,u.inp.brake],[1,0])
    u.swipe('pointerdown',x,180);u.swipe('pointermove',x,260)
    assert.deepEqual([u.inp.reg,u.inp.brake],[0,1])
    u.letGo();u.frozen=true;u.swipe('pointermove',x,20);u.frozen=false;u.swipe('pointermove',x,20)
    assert.equal(u.inp.brake,1)
  }
  u.swipe('pointerdown',20,210);u.swipe('pointermove',20,90)
  assert.equal(u.inp.brake,1)
  u.setLever(0);assert.deepEqual([u.inp.reg,u.inp.brake],[0,0])
})
test('兩次拉錯慢動作，三秒提示、六秒協助，玩家可立即接回',async()=>{
  const g=await journey(await page()),u=g.ui
  u.setLever(-1);u.setLever(-1);g.tick(.05)
  assert.ok(g.slowK<1 && g.guide.hand==='up')
  for(let i=0;i<125;i++)g.tick(.05)
  assert.ok(g.guide.helped>0 && !g.did('regUp'))
  u.setLever(-1);assert.equal(g.guide.go,false)
  u.setLever(1)
  for(let i=0;i<60;i++)g.tick(.05)
  assert.ok(g.did('regUp'))
})
test('左右互換與關閉幫忙讀檔後保留，恢復時目標仍在',async()=>{
  const tab=await page(),g=await rescueTrip(tab)
  g.tick(.04);g.pause();g.press('hands');g.press('assist')
  assert.ok(tab.load().set.precise && tab.load().set.leftHand)
  g.press('go');g.tick(.04)
  assert.ok(g.guide.path && g.ui.el.sign.innerHTML && !g.ui.el.hud.matches('.paused'))
})
test('精準模式不代開，點標記才出發',async()=>{
  const g=await journey(await page())
  g.save.set.precise=true
  for(let i=0;i<230;i++)g.tick(.05)
  assert.equal(g.ui.inp.reg,0)
  g.ui.el.destination.send('pointerdown',5)
  assert.equal(g.ui.inp.reg,1)
  assert.ok(!g.did('regUp'))
})
test('只有框架顯示主頁，訊息指定同源',async()=>{
  const {portalButton,portalHome}=await import('../src/title.ts')
  const sent=[]
  globalThis.window=globalThis;globalThis.parent=window
  globalThis.location={origin:'https://test.invalid'}
  try {
    assert.equal(portalButton(),'')
    window.parent={postMessage:(...a)=>sent.push(a)}
    assert.match(portalButton(),/主頁/)
    portalHome()
    assert.deepEqual(sent,[[{type:'portal-home'},location.origin]])
  } finally {delete globalThis.parent;delete globalThis.location}
})
test('暫停回車站必須確認一次，否不離場',async()=>{
  const g=await rescueTrip(await page())
  g.pause()
  const old=g.bind.bind(g)
  let buttons
  g.bind=(el,F)=>{if(F.yes)buttons=F;else old(el,F)}
  g.press('home');assert.equal(g.st,'pause')
  buttons.no();assert.equal(g.st,'pause')
  g.press('home');buttons.yes();assert.equal(g.st,'title')
})
test('市集第一位客人不催，三秒提醒、十秒才代售', () => {
  const log = [], stall = new Stall(el(), { head: () => null, miss: () => log.push('again') }, ['tea'], 1, Math.random, true)
  stall.came = 1
  stall.g.push({ st: 1, want: 'tea', t: 0, max: 10, slot: 1, el: { ...el(), firstElementChild: { lastElementChild: el() } } })
  stall.give = (g, b, crew) => log.push([g, crew])
  for (let i = 0; i < 9; i++) stall.update(1, false)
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
  disk.delete(key+'-progress') // 舊格式尚無保護副本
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
  disk.set(key+'-progress', '{')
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


for (const id of ['s5','s6']) for(let trial=0;trial<10;trial++)test(id+' 慢一秒點亮鈕 #'+(trial+1),async()=>{
  const tab=await page(),g=await journey(tab,false,null,id==='s6')
  const hz=[24,30,45,60][trial%4],u=g.ui
  let wait=0,taps=0,paused=false
  for(let i=0;i<hz*500 && g.st==='drive';i++){
    g.tick(1/hz)
    if(g.st!=='drive') break
    assert.equal(g.failWhy,'')
    if(g.guide.action) {
      if(!paused) {
        const d=g.guide.wait
        g.pause();g.tick(70);g.resume();assert.equal(g.guide.wait,d)
        paused=true
      }
      if(++wait>hz*(1+trial*.05)){
        assert.ok(!u.el.context.matches('.hide'))
        u.el.context.send('pointerdown',3);u.el.context.send('pointerup',3);taps++;wait=0
      }
    } else if(u.free() && !u.inp.reg)u.setLever(1)
  }
  assert.equal(g.st,'result',JSON.stringify(g.info()))
  assert.ok(paused && tab.load().stars[id] && !tab.load().ck)
  if(id==='s5'){assert.deepEqual(g.bags,[3,3]);assert.ok(g.did('bag') && !g.did('ice') && taps>=3)}
  else assert.ok(g.did('dispatch') && taps>=9)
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
  const other = await page({},tab.disk)
  other.save.ck = ck
  await other.store(other.save)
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
  const aim=dt=>g.plough(dt,4)
  return { g, S, fig, ledge, aim }
}

for(const manual of [false,true])test('雪簷優先，一按噴完，只有手動才記學會 '+manual,async()=>{
  const {g,S,fig,ledge}=await rescueScene()
  g.plan(.05);assert.equal(g.guide.action,'ledge')
  if(manual)g.ui.onAct()
  else {
    for(let i=0;i<200;i++)g.plan(.05)
    assert.ok(!S.crewTarget)
    g.ui.onHelp()
  }
  assert.equal(S.crewTarget,ledge.pos)
  for(let i=0;i<50 && !ledge.st;i++)g.plough(.05,4)
  assert.ok(ledge.hp<=0)
  assert.equal(g.did('ledge'),manual)
  assert.equal(fig.fill,0)
})
test('同一目標的手指提示不逐格重建',async()=>{
  const g=await journey(await page()),u=g.ui
  let writes=0
  u.el.coach.style.setProperty=()=>writes++
  for(let i=0;i<100;i++)g.tick(.02)
  assert.equal(writes,1)
})
test('煤、水、濕軌不等手動操作',async()=>{
  const g=await journey(await page()),s=g.sim
  s.tune.diesel=false;s.bed=.25;s.W=.25;g.slick=true
  g.tick(.04)
  assert.ok(s.injector && s.sand && s.bed>.3)
  assert.ok(!['coal','sand','water'].some(k=>g.did(k)))
})
async function sharedRun() {
  const m = (await import('../src/missions.ts')).MISSIONS[7]
  const a = await page({ ck: savedTrip }), b = await page({},a.disk)
  const x = await journey(a,false,m), y = await journey(b,false,m)
  x.fast = y.fast = true
  return { a,b,x,y,m }
}
test('R14-01 雪崩實際追逐等待十秒，打碎雪球後恢復行駛', async () => {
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
  for(let j=0;j<500 && g.guide.action!=='ava';j++) g.tick(.05)
  assert.equal(g.guide.action,'ava')
  const pos=g.sim.s
  for(let j=0;j<200;j++)g.tick(.05)
  assert.ok(!S.hits)
  g.ui.onHelp()
  for(let j=0;j<30 && !S.hits;j++)g.tick(.05)
  assert.ok(S.hits && g.sim.s>pos && !g.did('ava'))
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
test('R16-04/22 舊分頁用結算前的主備檔覆寫，進度與收據一併保留',async()=>{
  const {a,x,y}=await sharedRun()
  const old=a.load()
  for(const k of ['settled','receiptV','advances','expired'])delete old[k]
  await x.finish()
  const first=a.load()
  old.set.cam=1
  for(const k of [key,key+'-b']) a.disk.set(k,JSON.stringify(old))
  const check=()=>{
    const saved=a.load()
    for(const k of ['cash','stars','best','runs','km','settled','ck'])assert.deepEqual(saved[k],first[k],k)
  }
  check()
  await y.finish()
  check()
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
for(const mode of ['pause','route','portal'])test('R16-24 推桿動畫暫停並從原時間恢復 '+mode,async()=>{
  const g=await journey(await page()),u=g.ui
  g.stay=noop
  const anim={transitionProperty:'transform',playState:'running',currentTime:120,
    pause(){this.playState='paused'},play(){this.playState='running'}}
  let portal
  if(mode==='portal'){
    // 只執行 main 的訊息監聽區段，不初始化 WebGL。
    const main=readFileSync(new URL('../src/main.ts',import.meta.url),'utf8')
    const source=main.slice(main.indexOf('const transitions ='),main.indexOf('/* 先讓首頁畫出來'))
    const doc={addEventListener:noop,documentElement:el(),getAnimations:()=>[anim]}
    const parent={},location={origin:'test'}
    new Function('framed','ui','g','au','document','parent','location','addEventListener','watch','dog',stripTypeScriptTypes(source,{mode:'transform'}))(
      true,u,g,g.au,doc,parent,location,(_,fn)=>{portal=paused=>fn({source:parent,origin:'test',data:{type:'portal-pause',paused}})},noop,0)
  }
  u.setLever(.67);const v=u.inp.reg
  if(portal)portal(true);else g[mode]()
  g.tick(3);assert.equal(u.inp.reg,v)
  if(portal){assert.equal(anim.playState,'paused');portal(false)}
  else {assert.ok(u.el.hud.matches('.paused'));g.resume()}
  assert.deepEqual([anim.playState,anim.currentTime],['running',120])
  assert.equal(u.inp.reg,v)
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
test('R14-20 每秒 0.2 公尺慢動作，延遲七秒仍能接袋且只領一次',async()=>{
  const tab=await page(), g=await journey(tab), {sim,ui}=g
  const bag=g.ev.find(e=>e.e.k==='bag')
  g.snow.rimes=[]
  g.save.seen.push('x:regUp','x:brkDown','x:cord','x:look','x:mini')
  const dx=bag.s-5-sim.q[1]
  sim.q=sim.q.map(q=>q+dx); sim.u.fill(.2); sim.bc.fill(0)
  ui.inp.brake=0; ui.inp.reg=.13
  for(let j=0;j<420;j++)g.tick(1/60)
  assert.deepEqual([g.slowK,g.guide.action],[.18,'bag'])
  const before=g.earn
  ui.el.context.send('pointerdown',2);ui.el.context.send('pointerup',2)
  g.tick(1/60)
  assert.ok(ui.el.context.matches('.hide'))
  for(let j=0;j<600 && !g.bags[0];j++)g.tick(1/60)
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
  for(let i=0;i<190;i++)g.tick(.05)
  assert.equal(g.code,0)
  for(let i=0;i<12;i++)g.tick(.05)
  assert.equal(g.code,0)
  g.ui.onHelp()
  assert.equal(g.code,1)
  g.signalTap(0)
  assert.ok(!g.routing && !g.did('dispatch'))
})
for (const [file, level] of [['newlevel_steps',8],['newlevel2_steps',9]]) test('逐步驗證截圖狀態 '+file,async()=>{
  const steps=JSON.parse(readFileSync(new URL('./'+file+'.json',import.meta.url),'utf8'))
  const tab=await page(), g=await journey(tab,false,null,level===9)
  const before=tab.disk.get(key)
  // 只推進正式 tick 與畫面等待的時鐘，不建立渲染器。
  window.__game=tab.measurementAPI(g)
  for(const [action,value] of steps.do){
    if(action==='js')await new Function('return '+value)()
    if(action==='wait')for(let i=0;i<value*.06;i++)g.tick(1/60)
    if(action==='shot'){
      if(value.includes('結算'))assert.equal(g.st,'result')
      else assert.equal(g.st,'drive')
      assert.equal(g.m.id,level===9?'s6':'s5')
      if(value.includes('結算'))assert.ok(g.save.stars[g.m.id] && !g.save.ck)
      if(value==='進關教學'||value==='遊玩中段'){
        const start=value==='進關教學'
        assert.deepEqual([g.routing,g.i,g.code],[true,start?0:1,0])
        assert.ok(Math.abs(g.sim.s-(start?329:630))<1)
      }
      if(value==='快完成')assert.ok(!g.routing && g.i===2 && g.code===4 && g.sim.s>=1125 && g.sim.s<1180)
      if(value==='白嶺起步')assert.ok(g.sim.s===1168 && g.bags[1]===3)
      if(value==='齒軌減速')assert.ok(g.guide.speed<12)
      if(value==='冰柱自動鳴笛')assert.ok(g.guide.action!=='horn' && g.front>=1835)
      if(value==='銀頂煞停')assert.ok(g.guide.stop<100 && g.bags[0]===3 && g.sim.s>3257)
      if(value.startsWith('接第')){
        const i='一二三'.indexOf(value[2])
        assert.ok(g.guide.action==='bag' && g.bags[0]===i && Math.abs(g.sim.s-[2470,2710,2960][i])<25)
      }
    }
  }
  assert.equal(tab.disk.get(key),before)
  delete window.__game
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

const dispatchPoint = { ...savedTrip, m:'s6', i:2, code:4, pos:910, vel:6, tripId:'rail-trip' }
async function lastLeg(ck=dispatchPoint) {
  const tab=await page({ck,stars:{m4:3,s1:3,s2:3,s3:3,s4:3,s5:3}})
  const g=await journey(tab,false,(await import('../src/missions.ts')).MISSIONS[9],true)
  return {g,tab}
}
test('R16-01 進站區保留安全點，過站可點箭頭倒回，過站那一格不存，舊死點能重試',async()=>{
  const {g,tab}=await lastLeg()
  const moveTo=at=>{const d=at-g.sim.s;g.sim.q=g.sim.q.map(q=>q+d)}
  moveTo(1263)
  g.point(false,g.sim.s)
  const point=tab.load().ck.pos
  moveTo(1339)
  g.tick(0)
  assert.equal(g.failWhy,'')
  assert.equal(g.guide.action,'back')
  assert.ok(!g.ui.el.context.matches('.hide'))
  g.ui.onAct()
  for(let n=0;n<900 && !g.dw;n++)g.tick(.05)
  assert.ok(g.dw && Math.abs(g.sim.s-1168)<.1 && !g.failWhy,JSON.stringify([g.sim.s,g.failWhy,g.guide.action,g.guide.backing,g.st]))
  assert.equal(tab.load().ck.pos,910)
  assert.equal(point,910)
  const {g:retry}=await lastLeg({...dispatchPoint,pos:1339,vel:12})
  assert.equal(retry.sim.s,910)
  assert.equal(retry.code,4)
  retry.tick(.02)
  assert.equal(retry.failWhy,'')
})
test('R16-02 持續拒寫可以選本次遊玩，首關解鎖且不回寫或重領',async()=>{
  const tab=await page(), g=await journey(tab)
  g.m=(await import('../src/missions.ts')).MISSIONS[0]
  g.save.stars={}; g.fast=true
  let actions
  g.bind=(_,f)=>{actions=f}
  const disk=new Map(tab.disk),put=localStorage.setItem
  localStorage.setItem=()=>{throw Error('quota')}
  await g.finish()
  const failure=actions
  assert.equal(typeof failure.session,'function')
  await failure.session()
  assert.equal(g.next().id,'m2')
  assert.equal(g.save.runs,9)
  localStorage.setItem=put
  await failure.re()
  await tab.store(g.save)
  assert.equal(g.save.runs,9)
  assert.deepEqual(tab.disk,disk)
})
test('R16-03 結算等鎖時返回鍵不換場，成功後可以返回',async()=>{
  const {a,x}=await sharedRun()
  document.getElementById=()=>null
  x.title=()=>{x.st='title'}
  let unlock
  navigator.locks.request=(_,f)=>new Promise(r=>{unlock=()=>r(f())})
  const done=x.finish()
  x.back(); unlock(); await done
  assert.equal(a.load().runs,1)
  assert.equal(x.st,'result')
  x.back()
  assert.equal(x.st,'title')
})
test('R16-05 舊版雪崩預支回寫不能多領八十元',async()=>{
  const {a,x}=await sharedRun()
  await x.gain(80)
  const old=JSON.parse(a.disk.get(key))
  old.cash+=80
  delete old.advances; delete old.receiptV
  for(const k of [key,key+'-b'])a.disk.set(k,JSON.stringify(old))
  await x.finish()
  assert.equal(a.load().cash,500+x.ui.el.scr.pay-80)
})
test('R16-06 另一頁從頭來之後，舊趟次不能再蓋回去',async()=>{
  const {g,tab}=await lastLeg({...dispatchPoint,i:1,code:0,pos:630})
  const b=await page({},tab.disk)
  const other=await journey(b,false,g.m,true)
  for(const _ of other.lay(g.m,0,false,true)){}
  other.beginCode()
  const fresh=b.load().ck
  assert.notEqual(fresh.tripId,dispatchPoint.tripId)
  g.signalTap(2);g.signalTap(0)
  assert.deepEqual(tab.load().ck,fresh)
})
test('R16-07 合併六十四筆預支，最新續玩點先插入也不會被淘汰',async()=>{
  const a=await page(), b=await page({},a.disk)
  b.save.advances=Object.fromEntries(Array.from({length:64},(_,i)=>[(100+i).toString(36)+'-trip',0]))
  await b.store(b.save)
  a.save.ck={...dispatchPoint,tripId:'zz-new'}
  a.save.advances={'zz-new':0}
  await a.store(a.save)
  const saved=a.load()
  assert.equal(saved.ck?.tripId,'zz-new')
  assert.equal(Object.keys(saved.advances).length,64)
  assert.ok(!('2s-trip' in saved.advances))
})
test('R16-08 頂層量測按調度燈後只能寫測試檔',async()=>{
  const tab=await page(),g=await journey(tab,false,null,true)
  const before=new Map(tab.disk)
  const api=tab.measurementAPI(g)
  api.ui.onSignal(1);api.ui.onSignal(0)
  assert.ok(g.did('dispatch'))
  for(const [k,v] of before)assert.equal(tab.disk.get(k),v)
  assert.ok(tab.disk.has(key+'-test'))
})
for(const field of ['ev','w','snow','info'])test('R16-09 唯讀後仍寫正式檔 '+field,async()=>{
  const tab=await page(),g=await journey(tab)
  const view=tab.measuredGame(g)
  if(field==='info')assert.equal(view.info().m,g.m.id)
  else assert.ok(view[field])
  g.save.cash=77
  await tab.store(g.save)
  assert.equal(tab.load().cash,77)
})
test('R16-10 過站倒車暫停續玩保留速度、換向和煞車，舊檔停妥',async()=>{
  const {g,tab}=await lastLeg()
  g.sim.q[0]=1195;g.sim.u.fill(-2);g.sim.rev=-1;g.ui.inp.brake=.4
  g.stay=noop;g.pause()
  const next=await journey(await page({},tab.disk),false,g.m,true)
  assert.deepEqual([next.sim.s,next.sim.v,next.sim.rev,next.ui.inp.brake],[1195,-2,-1,.4])
  const {g:old}=await lastLeg({...dispatchPoint,pos:1195,vel:2})
  assert.deepEqual([old.sim.v,old.ui.inp.brake],[0,1])
})
test('R16-11 暫停超過鎖逾時，恢復立即補入一次',async t=>{
  const {a,x}=await sharedRun()
  t.mock.timers.enable({apis:['setTimeout']})
  let late
  navigator.locks.request=(_,f)=>new Promise(r=>{late=()=>r(f())})
  const pending=x.gain(30)
  x.ui.frozen=true
  t.mock.timers.tick(3500);await pending
  assert.equal(a.load().cash,500)
  navigator.locks.request=(_,f)=>f()
  x.ui.frozen=false;x.tick(.01)
  late();await new Promise(setImmediate)
  assert.equal(a.load().cash,530)
})

test('R16-13 暫停重來從第一組發車',async()=>{
  const {g}=await lastLeg()
  let actions,request
  g.stay=noop;g.bind=(_,f)=>{actions=f};g.start=(...args)=>{request=args}
  g.pause();actions.re()
  assert.deepEqual(request.slice(1),[0,false])
})
test('R16-14 調度前指向下一組，第三組完成才顯示白嶺',async()=>{
  const g=await journey(await page(),false,null,true)
  for(const [i,seq] of [[1,0],[2,0,1],[0,2,1,2]].entries()){
    for(const n of seq)g.signalTap(n)
    g.plan(0)
    assert.equal(g.guide.icon,i===2?'stn':'lamp')
    assert.equal(g.guide.distance,g.step.s-g.sim.s)
    if(i<2){g.sim.q[0]=g.step.s;g.advance()}
  }
})
test('R16-15 每日續玩不會將主線地圖移到最後一關',async()=>{
  const {timetable}=await import('../src/daily.ts')
  const m=timetable('2026-12-27',1)[0],tab=await page({ck:{m:m.id,tp:m.intro.slice(2)}})
  let html
  const g=tab.make({bind:noop,ui:{screen:h=>{html=h;return {querySelector:()=>null}}}})
  assert.equal(g.opening().id,m.id)
  g.map()
  assert.ok(html.split('</button>').find(s=>s.includes('目前位置'))?.includes('data-i="1"'))
})
test('調度中只有一顆大鈕，完成後顯示互換後的桿子',async()=>{
  const g=await journey(await page(),false,null,true),u=g.ui
  g.save.set.leftHand=true;u.fit(true);g.tick(.02)
  assert.ok(u.el.master.matches('.hide'))
  assert.ok(parseFloat(u.el.master.style.left)>parseFloat(u.el.context.style.left))
  for(let n=0;n<2;n++){
    assert.equal(g.guide.action,'lamp')
    u.el.context.send('pointerdown',2);u.el.context.send('pointerup',2)
    for(let i=0;i<8;i++)g.tick(.03)
  }
  assert.ok(!g.routing && !u.el.master.matches('.hide'))
})
test('R16-17 調度中寫入失敗，開車才顯示警告，恢復寫入後可再警告',async()=>{
  const tab=await page(),put=localStorage.setItem
  localStorage.setItem=()=>{throw Error('quota')}
  const g=await journey(tab,false,null,true),u=g.ui
  u.advance(6)
  assert.ok(!u.el.cap.matches('.on'))
  g.signalTap(1);g.signalTap(0);u.advance(.05)
  assert.equal(u.el.cap.textContent,'進度存不進去')
  assert.ok(u.el.cap.matches('.on'))
  u.advance(5)
  localStorage.setItem=put;await tab.store(g.save)
  localStorage.setItem=()=>{throw Error('quota')};await tab.store(g.save)
  assert.ok(u.el.cap.matches('.on'))
})
test('R16-18 重領、部分補款和拒寫只顯示實際加錢數字',async()=>{
  const {x,y}=await sharedRun(),pops=[],coins=[]
  y.au={coin:n=>coins.push(n)}
  y.ui.pop=html=>pops.push(html.split('+').at(-1))
  await x.bonus(40)
  await y.bonus(30);await y.bonus(25)
  navigator.locks.request=()=>Promise.reject(Error('busy'))
  await y.bonus(50)
  assert.deepEqual(pops,['15'])
  assert.deepEqual(coins,[2])
})
test('R16-21 入口教學維持九張原圖，短教學不超過八字',()=>{
  const {steps}=JSON.parse(readFileSync(new URL('../tutorial/tutorial.json',import.meta.url),'utf8'))
  assert.deepEqual(steps.map(s=>s.img),[1,2,3,4,5,6,7,8,9].map(i=>'0'+i+'.jpg'))
  for(const step of steps)assert.ok([...step.t].length<=5 && [...step.d].length<=11)
  for(const step of steps.slice(-2))assert.ok([...step.d].length<=8)
})

test('R16-08 從屬性描述讀到的車位也只能寫測試檔',async()=>{
  const tab=await page(),g=await journey(tab)
  const api=tab.measurementAPI(g)
  Object.getOwnPropertyDescriptor(api.g,'sim').value.q[0]+=10
  g.save.cash=77
  await tab.store(g.save)
  assert.equal(tab.load().cash,500)
  assert.equal(JSON.parse(tab.disk.get(key+'-test')).cash,77)
})
test('R16 由第十四輪主備檔和獨立收據移轉，再遇舊分頁覆蓋仍保留進度',async()=>{
  const a=await page({ck:savedTrip})
  const disk=new Map([[key,a.disk.get(key)],[key+'-b',a.disk.get(key+'-b')]])
  const {tripOf}=await import('../src/save.ts')
  disk.set(key+'-receipts',JSON.stringify({receiptV:1,advances:{[tripOf(savedTrip)]:80}}))
  const b=await page({},disk)
  assert.deepEqual(b.save.ck,savedTrip)
  assert.equal(b.save.advances[tripOf(savedTrip)],80)
  b.save.set.vol=.4
  await b.store(b.save)
  for(const k of [key,key+'-b',key+'-receipts'])disk.set(k,'{}')
  const saved=b.load()
  assert.equal(saved.set.vol,.4)
  assert.equal(saved.advances[tripOf(savedTrip)],80)
  assert.deepEqual(saved.ck,savedTrip)
})

test('R16 舊版獲得的星星可合併，餘額和續玩以保護副本為準',async()=>{
  const tab=await page({ck:savedTrip})
  tab.disk.set(key,JSON.stringify({stars:{m2:3},cash:9999,ck:null,days:{'2026-12-26':[2,0,0]}}))
  await tab.store(tab.save)
  const s=tab.load()
  assert.deepEqual([s.cash,s.stars.m2,s.days['2026-12-26'][0],s.ck],[500,3,2,savedTrip])
})

for (const rate of [24,60]) test('失控車廂，首頁→空車→夜車→首頁，按手勢完成與續玩 ' + rate, async t => {
  t.mock.timers.enable({apis:['setTimeout','setInterval']})
  const tab = await page(), g = await rescueTrip(tab), {ui} = g
  for (const id of ['r1','r2']) {
    assert.equal(g.m.id,id)
    assert.equal(g.st,'drive')
    let prev = '', age = 0, reset = false, reload = false, horn = false, press = false
    const E = ui.el
    for (let i=0; i<rate*280 && g.st==='drive'; i++) {
      g.tick(1/rate)
      if (g.finale || g.st!=='drive') continue
      assert.ok(!g.failWhy, g.failWhy + ' ' + id + ' ' + i/rate)
      const k=g.guide.action
      if(k!==prev){age=0;prev=k}
      if (!reload && g.chase.linked) {
        assert.ok(tab.load().seen.includes('x:couple'))
        g.save=tab.load()
        assert.ok(g.save.ck.chase.linked)
        g.title(); g.press('go')
        assert.equal(g.m.id,id); assert.ok(g.chase.linked)
        reload=true
      }
      if (++age < rate*.85) continue
      if(k) {
        E.context.send('pointerdown',3);E.context.send('pointerup',3);age=0
        if(k==='couple'){ui.letGo();reset=true;assert.ok(g.latch)}
      } else if(ui.free())ui.setLever(1)
    }
    assert.equal(g.st,'result')
    assert.ok(reset && reload && !g.chase.aided)
    assert.ok(g.chase.left>0 && g.chase.left<=10)
    assert.ok(tab.load().stars[id] && !tab.load().ck)
    assert.ok(g.clk >= (id==='r1'?60:120))
    console.log(id,rate,g.clk.toFixed(1),'s',g.chase.left.toFixed(2),'m',g.starN,'stars')
    if (id==='r1') g.press('nx')
    else {
      assert.ok(g.chase.horn && g.bridgeAlarm)
      assert.equal(tab.load().paint,'amber')
      g.press('home')
      assert.equal(g.st,'title')
      assert.equal(wasCleared(g),true)
    }
  }
  function wasCleared(g) { return !g.chase && !g.w.tr.broken && !g.w.opp.cars.length && !g.windows.length }
})
test('追車太急撞開、太慢溜走、中斷長按與司爐救援不記學會', async () => {
  const {Chase}=await import('../src/chase.ts')
  const I={reg:1,brake:0}
  const c = new Chase(false,500,0,8)
  c.rear=.01
  assert.equal(c.step(.05,0,6,I,false,false,0),'hit')
  c.rear=146
  assert.equal(c.step(.05,0,0,I,false,false,0),'escaped')
  const tab=await page(), g=await rescueTrip(tab)
  g.rescueAt('match')
  for (let n=0;n<60*65 && !g.chase.linked;n++) { g.tick(1/60); if(g.guide.helped && g.guide.action)g.ui.onHelp() }
  assert.ok(g.chase.linked && g.chase.aided)
  assert.ok(!g.save.seen.includes('x:couple'))
})
test('R18-01 倒滑後再試不會沿用上一趟的倒滑距離',async()=>{
  const {g,tab}=await lastLeg()
  g.backS=71
  g.sim.u.fill(-4)
  g.point(false,1000)
  assert.equal(tab.load().ck.pos,910)
  for(const _ of g.lay(g.m,2,true,true)) {}
  assert.equal(g.backS,0)
  const {g:legacy}=await lastLeg({...dispatchPoint,pos:1000,rev:1,vel:-4})
  assert.equal(legacy.sim.v,0)
  assert.equal(legacy.ui.inp.brake,1)
})
test('R18-02 倒車過頭保留安全點，舊死點能煞停再開',async()=>{
  const {g,tab}=await lastLeg()
  g.sim.rev=-1;g.sim.u.fill(-5);g.sim.q[0]=979
  g.point(false,979)
  assert.equal(tab.load().ck.pos,910)
  const {g:old}=await lastLeg({...dispatchPoint,pos:979,vel:-5,rev:-1})
  for(let i=0;i<60;i++)old.tick(1/60)
  assert.equal(old.failWhy,'')
  assert.equal(old.sim.rev,1)
})
test('R18-07 保護副本或主檔壞一欄，仍能讀取、修復並繼續寫入',async()=>{
  const tab=await page({cash:1234,stars:{m1:3,s6:2},seen:['x:dispatch'],ck:dispatchPoint})
  const original=JSON.parse(tab.disk.get(key))
  tab.disk.set(key+'-progress',JSON.stringify({...original,seen:{}}))
  tab.disk.set(key,JSON.stringify({...original,ck:{...dispatchPoint,sc:null}}))
  const s=tab.load()
  assert.equal(s.cash,1234);assert.equal(s.ck.pos,910)
  s.cash+=10;assert.ok(await tab.store(s))
  assert.equal(tab.load().cash,1244)
  assert.deepEqual(tab.load().seen,['x:dispatch'])
})
test('R18-03 無存點的終點結算先完成，延遲補款不會再入帳',async()=>{
  const tab=await page(),g=await journey(tab)
  g.checkpoint=null;g.ui.frozen=true
  await g.gain(30)
  g.ui.frozen=false;g.fast=true
  await g.finish()
  const paid=tab.load().cash
  assert.ok(paid>500)
  for (const f of g.pending.splice(0)) await f()
  assert.equal(tab.load().cash,paid)
})

test('R18 正式入口跑四份場景腳本，跳關後不寫主檔、備份、保護檔',async t=>{
  t.mock.timers.enable({apis:['setTimeout','setInterval']})
  const tab=await page(),g=await lumberTrip(tab)
  const keys=[key,key+'-b',key+'-progress']
  const before=keys.map(k=>tab.disk.get(k))
  const G=tab.measurementAPI(g)
  for (const file of ['phone_add','newlevel4_steps','phone_add_prev','newlevel3_steps']) {
    const cfg=JSON.parse(readFileSync(new URL('./'+file+'.json', import.meta.url),'utf8'))
    for(const [action,arg] of cfg.do) {
      if(action==='js') await Function('window','return '+arg)({__game:G})
      if(action==='wait' || action==='wander') {
        const seconds=action==='wait'?arg/1000:arg
        for(let i=0;i<seconds*60;i++) g.tick(1/60)
      }
      if(action==='shot') {
        assert.ok(!g.failWhy,arg)
        if(arg==='最後一根') assert.equal(g.timber.load.offsets.length,2)
        if(arg==='暴雨大彎') assert.ok(g.sim.s>1290 && g.sim.s<1630 && g.w.override)
      }
      if(action==='shot' && arg==='斷橋前') {
        assert.ok(g.sim.v>0&&!g.finale)
      }
      if(action==='shot' && arg==='全員平安') {
        assert.ok(g.finale && g.chase.still>=.55)
        assert.equal(g.sim.v,0)
        assert.ok(g.guide.icon==='halt' && g.guide.distance<=10)
      }
    }
  }
  assert.equal(g.st,'result')
  assert.deepEqual(keys.map(k=>tab.disk.get(k)),before)
  assert.ok(tab.disk.has(key+'-test'))
})
test('R19 最後幾公分仍在移動不累計停穩時間，停滿半秒才成功',async()=>{
  const {Chase}=await import('../src/chase.ts')
  const c=new Chase(true,600,0,8.8), input={reg:0,brake:.11}
  c.linked=c.horn=true
  c.rear=586
  // 下坡抵消煞車，讓車以每秒三公分緩慢前進。
  const slope=-(.2+1.92*.11*.65)/5
  for(let i=0;i<60;i++) assert.equal(c.step(1/60,c.rear,.03,input,false,false,slope),'')
  assert.equal(c.still,0)
  for(let i=0;i<32;i++) assert.equal(c.step(1/60,c.rear,0,input,false,false,0),'')
  assert.equal(c.step(.02,c.rear,0,input,false,false,0),'safe')
})

test('R19 小地圖兩個救援目標都和溪橋站錯開',async()=>{
  const {RouteMap}=await import('../src/map.ts'), {DA}=await import('../src/route.ts')
  const rm=new RouteMap(noop)
  globalThis.Path2D=class { lineTo(){} }
  rm.relief=()=>({})
  const labels=new Map(), ctx=new Proxy({},{get:()=>noop})
  rm.tag=(_,t,x,y,f)=>labels.set(t,{x,y,f})
  for(const next of ['斷橋','救援線']) for(const w of [130,189,250]){
    labels.clear()
    rm.base({style:{},getContext:()=>ctx},{p:DA,s:DA.len-710,next,legs:[],leg:0,haz:[]},w)
    const a=labels.get(next), b=labels.get('溪橋')
    assert.ok(b.y-a.y>1.4*a.f)
  }
})

test('R18 已排班的舊日不變，開通救援班後可由班號恢復',async()=>{
  const {tableOf,timetable,dailyById,levelOf,addDay}=await import('../src/daily.ts')
  const s={stars:{r1:3,s3:2},today:{k:'2026-12-28',lv:5}}
  assert.deepEqual(tableOf(s,s.today.k),timetable(s.today.k,5))
  const trips=Array.from({length:6},(_,i)=>tableOf(s,addDay(s.today.k,i+1))).flat().filter(m=>m.chase)
  assert.equal(levelOf(s.stars),6);assert.equal(trips.length,4)
  for (const m of trips) assert.deepEqual(dailyById(m.id,'rescue'),m)
})
test('R18 調度距離、地圖和時鐘同步，關閉暫停不殘留標題',async()=>{
  const g=await journey(await page(),false,null,true)
  g.ui.el.big.classList.add('go','dispatch-title')
  g.ui.screen('<div></div>')
  assert.ok(!g.ui.el.big.matches('.dispatch-title'))
  g.signalTap(1);g.signalTap(0)
  g.plan(0);assert.equal(g.guide.distance,301)
  assert.equal(g.here().next,'調度二');assert.equal(g.left(),301)
  g.pause();g.resume();g.tick(.2);g.tick(.02);assert.ok(g.ui.el.sign.innerHTML)
})

test('R18 追車已超出剩餘路程能追回的距離，暫停保留上一個安全點',async t=>{
  t.mock.timers.enable({apis:['setTimeout','setInterval']})
  const g = await rescueTrip(await page()), c = g.chase, safe = g.checkpoint
  c.rear = c.edge - c.length - 120
  g.sim.q[0] = c.rear - 100 - g.sim.cars[0].len / 2
  g.sim.u[0] = 0
  g.pause()
  assert.ok(safe)
  assert.equal(g.checkpoint,safe)
})

test('R20 接掛後提早煞停，重播後才鬆煞車，暫停不計時也不代打勾',async t=>{
  t.mock.timers.enable({apis:['setTimeout','setInterval']})
  const tab=await page(), g=await rescueTrip(tab), {ui,chase:c}=g, aids=[]
  c.linked=true; c.rear=g.front
  ui.inp.reg=.55; ui.inp.brake=1
  ui.aid=k=>aids.push(k)
  const run=n=>{for(let i=0;i<n*30;i++) g.tick(1/30)}
  run(4);assert.equal(g.guide.hand,'up')
  g.pause();ui.frozen=true;run(45);ui.frozen=false;run(5);assert.equal(g.st,'pause')
  g.resume();run(3);assert.ok(g.guide.helped>0)
  assert.equal(ui.inp.brake,1)
  ui.onHelp();run(4)
  assert.ok(g.sim.v>0 && !tab.load().seen.includes('x:brkDown'))
})

test('R20 全員平安後在出票前離開，首頁續玩保留停車位置且只領一次',async t=>{
  t.mock.timers.enable({apis:['setTimeout','setInterval']})
  const tab=await page(), g=await rescueTrip(tab), {MISSIONS}=await import('../src/missions.ts')
  g.fast=true; g.start(MISSIONS.find(m=>m.id==='r2')); g.fast=false
  const c=g.chase, before=g.save.cash
  c.horn=c.linked=true
  c.rear=c.edge-c.length-6
  g.sim.q[0]=c.rear-g.sim.cars[0].len/2
  g.ui.inp.brake=.72
  for(let i=0;i<24;i++) g.tick(1/30)
  assert.ok(g.finale)
  g.pause(); g.title(); g.save=tab.load(); g.press('go')
  assert.ok(Math.abs(g.chase.left-6)<1e-8)
  assert.equal(g.save.cash,before)
  for(let i=0;i<120 && g.st==='drive';i++) g.tick(1/30)
  const s=tab.load()
  assert.equal(g.st,'result')
  assert.ok(s.stars.r2 && !s.ck && s.cash>before)
  assert.equal(s.cash,before+g.ui.el.scr.pay)
  assert.equal(s.runs,1)
})

test('R20 追車失敗後重試、暫停重來，音效恢復且不把手煞車加成帶回舊關',async t=>{
  t.mock.timers.enable({apis:['setTimeout','setInterval']})
  const g=await rescueTrip(await page())
  let silent=false
  g.au=new Proxy({suspend:()=>silent=true,resume:()=>silent=false},{get:(o,k)=>o[k]??noop})
  g.save.set.precise=true
  const start=g.sim.s, rear=g.chase.rear
  for(let i=0;i<32*30;i++)g.tick(1/30)
  assert.ok(g.st==='drive' && g.sim.s===start && g.chase.rear===rear && !g.failWhy)
  // 先由玩家起步，再故意煞住讓前車溜走，重試仍應恢復音效。
  g.ui.setLever(1);for(let i=0;i<30;i++)g.tick(1/30)
  g.ui.setLever(-1)
  for(let i=0;i<32*30 && g.st==='drive';i++) g.tick(1/30)
  assert.equal(g.st,'fail')
  g.press('re')
  assert.equal(g.st,'drive')
  g.pause()
  let confirm
  g.confirm=fn=>{confirm=fn}
  g.press('re');assert.ok(silent && g.st==='pause')
  g.fast=true;confirm();g.fast=false
  assert.equal(g.st,'drive')
  assert.equal(silent,false)
  assert.equal(g.falls2,0)
})

test('R20 每日救援班從首頁續玩，蓋在原班次，不跳到主線第一關',async t=>{
  t.mock.timers.enable({apis:['setTimeout','setInterval']})
  const {timetable,addDay}=await import('../src/daily.ts')
  const tab=await page(), g=await rescueTrip(tab)
  let k='2026-12-28'
  while (!timetable(k,6)[1].chase) k=addDay(k,1)
  const m=timetable(k,6)[1]
  // 這趟是六級班表，避免測試日期剛好撞到首頁自動建立的五級班表。
  g.save.today={k,lv:6}
  g.save.stars.r1=3
  g.fast=true; g.start(m); g.fast=false
  g.pause(); g.title(); g.save=tab.load(); g.press('go')
  assert.equal(g.m.id,m.id)
  assert.equal(g.m.intro,'d_rescue')
  const c=g.chase
  c.linked=true; c.rear=c.edge-c.length-5
  g.sim.q[0]=c.rear-g.sim.cars[0].len/2; g.ui.inp.brake=1
  for(let i=0;i<120 && g.st==='drive';i++) g.tick(1/30)
  const s=tab.load()
  assert.deepEqual(s.days[k],[0,3,0])
  assert.ok(!s.ck && !s.stars[m.id] && !s.stars.r2 && !g.vista)
  g.press('day')
  assert.equal(g.st,'day')
})

test('R20 新檔從第一關出發、救援仍鎖住，全破後首頁直接進每日班次',async t=>{
  t.mock.timers.enable({apis:['setTimeout','setInterval']})
  const {upgrade}=await import('../src/save.ts'), {MISSIONS}=await import('../src/missions.ts')
  const g=await rescueTrip(await page())
  g.save=upgrade(null); g.title()
  assert.equal(g.opening().id,'m1')
  assert.match(g.ui.page,/玩/)
  g.press('map')
  for(const m of MISSIONS.filter(m=>m.chase))
    assert.ok(g.ui.page.includes('data-a="no" data-i="'+MISSIONS.indexOf(m)+'"'))
  g.press('no')
  assert.equal(g.st,'map')
  g.save.stars=Object.fromEntries(MISSIONS.map(m=>[m.id,3]))
  g.title(); g.press('day')
  assert.equal(g.st,'day')
})

test('R20 斷橋進出五次，場景物件、共用橋面和水材質還原，釋放臨時網格及乘客骨骼貼圖',async t=>{
  t.mock.timers.enable({apis:['setTimeout','setInterval']})
  const g=await rescueTrip(await page()), {w}=g
  const {Track}=await import('../src/track.ts'), {A}=await import('../src/route.ts')
  const {MISSIONS}=await import('../src/missions.ts')
  g.title()
  const tr=w.tr=new Track(w.hf)
  tr.open=noop; tr.girder(A,650,682)
  for(const _ of tr.run({p:A,a:640,b:800})) {}
  w.sc.add(tr.group)
  const state=()=>{
    const objects=[]
    w.sc.traverse(o=>objects.push(o.id))
    const {geometry,material:m}=tr.stream
    return [objects,geometry.attributes.position.array.slice(),m.color.getHex(),m.opacity,m.roughness,
      ...tr.chunks.flatMap(q=>q.o.children.map(o=>o.geometry?.index.array.slice()))]
  }
  const base=state()
  for(let i=0;i<5;i++){
    g.fast=true; g.start(MISSIONS.find(m=>m.id==='r2')); g.fast=false
    let meshes=0,textures=0
    g.rescueScene.root.traverse(o=>{
      if(o.geometry){ meshes++; o.geometry.addEventListener('dispose',()=>meshes--) }
    })
    for(const {p} of g.windows){
      const sk=p.rig.mesh.skeleton
      sk.computeBoneTexture(); textures++
      sk.boneTexture.addEventListener('dispose',()=>textures--)
    }
    assert.ok(meshes>0 && textures===3 && tr.broken)
    assert.equal(tr.stream.material.emissive.getHex(),0)
    g.title()
    assert.deepEqual(state(),base)
    assert.ok(!meshes && !textures && !tr.broken && !w.opp.cars.length && !g.windows.length)
  }
})

test('骨架略過空節點仍更新動物姿態，保留人物手上的旗子和胸前貨物',async()=>{
  const {Person,Animal}=await import('../src/creatures.ts')
  const {Group}=await import('three')
  const p=new Person(0),flag=new Group(),box=new Group(),visible=new Set()
  p.hold(box);p.rig.b.a2R.add(flag)
  p.g.traverseVisible(o=>visible.add(o))
  assert.ok(visible.has(box) && visible.has(flag))
  const cow=new Animal('buffalo',()=>0),head=cow.rig.b.head
  cow.g.updateMatrixWorld(true)
  const before=head.matrixWorld.clone()
  head.rotation.x+=.2
  cow.g.updateMatrixWorld(true)
  cow.g.traverseVisible(o=>visible.add(o))
  assert.ok(!before.equals(head.matrixWorld) && visible.has(cow.rig.mesh) && !visible.has(head))
})

for(const hz of [24,60]) test('運木線舊版全破首頁 → 三根 → 鋸木場 → 兩次折返 → 棧橋大彎 → 回家 '+hz, async t=>{
  t.mock.timers.enable({apis:['setInterval','setTimeout']})
  const tab=await page(),g=await lumberTrip(tab),{ui,sim:s}=g
  for(const id of ['t1','t2']){
    assert.equal(g.m.id,id);assert.equal(g.st,'drive')
    g.tick(1/hz)
    if(id==='t1') {
      lift(g,0,true); g.tick(1/hz); lift(g,70)
      assert.equal(g.timber.load.offsets.length,0)
      assert.ok(!tab.load().seen.includes('x:hoist'))
      g.tick(1/hz)
    }
    for(let i=0;i<3;i++){
      lift(g,i===1?8:0)
      assert.equal(tab.load().ck.timber.offsets.length,i+1)
      assert.ok(tab.load().seen.includes('x:hoist'))
      if(i===0) { g.title(); g.save=tab.load(); g.press('go') }
      for(let j=0;j<hz;j++) g.tick(1/hz)
    }
    assert.ok(!g.timber.loading && !g.auto)
    let turns=0,bridge=false,bend=false,resumed=false
    for(let frame=0;frame<hz*350 && g.st==='drive';frame++){
      if(ui.free())ui.setLever(1)
      turns=Math.max(turns,g.i)
      if(!resumed && (id==='t1'?s.s>2000:g.i===1 && s.s>180)) {
        g.pause(); const {pos:at,timber}=tab.load().ck
        g.title();g.save=tab.load();g.press('go')
        assert.ok(Math.abs(s.s-at)<.001 && g.timber.load.loaded)
        assert.equal(s.sandLeft,timber.sand);assert.equal(g.timber.load.lean,timber.lean)
        resumed=true
      }
      if(g.i===2 && s.s>1180 && s.s<1273) bridge=true
      if(g.i===2 && s.s>1400 && s.s<1500) bend=!!g.w.override
      t.mock.timers.tick(1000/hz); g.tick(1/hz)
      assert.ok(!g.failWhy,JSON.stringify(g.info())+' '+g.failWhy)
    }
    console.log(id,hz,g.clk.toFixed(1),'s',g.starN,'stars',g.timber.load.damage.toFixed(2),'damage')
    assert.equal(g.st,'result',JSON.stringify(g.info()))
    assert.ok(g.clk>=(id==='t1'?60:120) && g.clk<=(id==='t1'?180:300))
    assert.ok(resumed && tab.load().stars[id] && !tab.load().ck)
    if(id==='t1') g.press('nx')
    else {
      assert.ok(bridge && bend && turns===2)
      assert.equal(tab.load().paint,'cedar')
      g.press('home'); assert.equal(g.st,'title'); assert.ok(!g.timber && !ui.el.hoist)
    }
  }
})
test('運木線外層暫停、逾時協助與正式測量入口隔離',async t=>{
  t.mock.timers.enable({apis:['setInterval','setTimeout']})
  const tab=await page(),g=await lumberTrip(tab)
  g.ui.frozen=true;g.tick(50);g.ui.frozen=false
  assert.equal(g.timber.load.offsets.length,0)
  for(let i=0;i<210;i++) g.tick(.05)
  assert.equal(g.timber.load.assists,0)
  g.ui.el.helper.send('pointerdown',9);g.ui.el.helper.send('pointerup',9)
  assert.equal(g.timber.load.assists,1)
  assert.ok(!tab.load().seen.includes('x:hoist'))
  const before=tab.disk.get(key),api=tab.measurementAPI(g)
  for(const stage of ['mill','storm','bridge','run','bend']){
    api.timber(stage);g.tick(.02)
    assert.equal(g.timber.loading,stage==='mill'||stage==='storm')
    assert.equal(tab.disk.get(key),before)
  }
})
test('吊木只代做一步，多指都放開才重新計時，自己做對後等二十秒',async()=>{
  const tab=await page(),g=await lumberTrip(tab),u=g.ui
  const run=n=>{for(let i=0;i<n*20;i++)g.tick(.05)}
  run(40)
  assert.equal(g.timber.load.offsets.length,0)
  u.onHelp();run(2)
  assert.equal(g.timber.load.offsets.length,1)
  assert.ok(!g.did('hoist'))
  u.onAct()
  assert.ok(g.did('hoist') && g.guide.freeze>=.15)
  u.host.send('pointerdown',3,100,u.canvas,200)
  u.host.send('pointerdown',4,100,u.canvas,300)
  u.host.send('pointerup',3,100,u.canvas,200)
  run(25)
  assert.equal(g.timber.load.offsets.length,2)
  u.host.send('pointercancel',4)
  run(19)
  assert.equal(g.timber.load.offsets.length,2)
  run(1.1)
  assert.equal(g.timber.load.assists,2)
})
test('運木線同一彎道的偏重與撒砂',async()=>{
  const {Cargo}=await import('../src/timber.ts'),{DA}=await import('../src/route.ts')
  function ride(bias,sand){
    const c=new Cargo(true);c.offsets=[bias,bias,bias]
    for(let i=0;i<300;i++) c.update({q:[1440,1432,1425],n:3,v:10,wet:1,facing:1,impact:0,path:DA,sand,sandLeft:1},1/60)
    return c.damage
  }
  assert.ok(ride(.8,false)>ride(0,false) && ride(0,false)>ride(0,true))
  assert.ok(ride(-.8,false)<ride(.8,false))
})
test('運木線舊存檔缺少舊教學記號仍能駕駛，不指向隱藏的汽笛',async t=>{
  t.mock.timers.enable({apis:['setInterval','setTimeout']})
  const tab=await page(),g=await lumberTrip(tab)
  g.save.seen=[]
  const G=tab.measurementAPI(g)
  G.timber('run')
  for(let j=0;j<60;j++){
    g.tick(1/60)
    assert.notEqual(g.guide.action,'horn')
  }
  for(const stage of ['mill','storm']){
    G.timber(stage)
    g.auto=true
    G.run(390,"g.st!=='drive' || g.failWhy")
    g.auto=false
    assert.equal(g.st,'result',JSON.stringify(g.info())+g.failWhy)
    assert.equal(g.starN,1)
    assert.ok(!g.save.seen.includes('x:hoist') && !g.save.seen.includes('x:steady'))
  }
})
test('運木線兩種橫向尺寸，三根吊點與落點都在安全區內', async t=>{
  t.mock.timers.enable({apis:['setInterval','setTimeout']})
  const tab=await page(),g=await lumberTrip(tab),G=tab.measurementAPI(g)
  const {Vector3}=await import('three')
  for(const stage of ['mill','storm']){
    G.timber(stage)
    for(let i=0;i<3;i++){
      g.tick(.02)
      const {rig,logs,half,radius}=g.timber
      const {cam}=g.w
      for(const [width,height] of [[522,320],[915,412]]){
        const c=cam.clone()
        c.aspect=width/height;c.updateProjectionMatrix();c.updateMatrixWorld()
        const project=(x,y)=>{
          const p=new Vector3(x,y,half).applyMatrix4(rig.matrix).project(c)
          return [width*(1+p.x)/2,height*(1-p.y)/2]
        }
        const [x,y]=project(logs[i].position.x,logs[i].position.y)
        const [tx,ty]=project([-.34,.34,0][i],[1.385,1.385,1.91][i])
        assert.ok(x-30>34 && y-30>height*.25 && tx+radius<width-48 && ty+radius<height*.88)
        assert.ok(Math.hypot(x-tx,y-ty)>radius+30 && radius>=24)
        assert.ok(Math.abs((g.ui.hoist.x-869/2)/412-(x-width/2)/height)<.003)
        assert.ok(Math.abs(g.ui.hoist.ty/412-ty/height)<.003)
      }
      lift(g); for(let j=0;j<17;j++)g.tick(.05)
    }
  }
})
test('運木線濕彎自動撒砂，不記學會',async()=>{
  const tab=await page(),g=await lumberTrip(tab),G=tab.measurementAPI(g)
  G.timber('bend')
  g.ui.setLever(.67)
  let sand=false
  for(let i=0;i<90;i++){g.tick(1/60);sand ||= g.sim.sand}
  assert.ok(sand && !g.did('steady'))
})

test('霧中推車只在接觸後生效，停住只幫一步，隔離量測存檔並釋放乘客',async()=>{
  const tab=await page(),g=await lumberTrip(tab),G=tab.measurementAPI(g),u=g.ui
  const before=[key,key+'-b',key+'-progress'].map(k=>tab.disk.get(k))
  G.fog('approach');u.onAct()
  assert.ok(!g.fog.pushed && !g.did('push'))
  G.fog('contact')
  for(let i=0;i<5*60;i++)g.tick(1/60)
  assert.equal(g.guide.hand,'tap')
  assert.ok(!g.fog.pushed && !u.el.context.matches('.hide'))
  u.frozen=true;u.onAct()
  for(let i=0;i<600;i++)g.tick(1/60)
  assert.ok(!g.fog.pushed)
  u.frozen=false
  for(let i=0;i<25*60;i++)g.tick(1/60)
  assert.ok(!g.fog.pushed && g.guide.helped)
  u.onHelp()
  assert.ok(g.fog.pushed && g.guide.awaitInput && !g.did('push') && !g.sim.v)
  const root=g.fog.root, old=g.windows.slice()
  G.fog('contact')
  assert.ok(!root.parent && old.every(q=>!q.g.parent))
  u.onAct();u.onAct()
  assert.ok(g.fog.pushed && g.did('push') && !g.fog.aided)
  G.fog('summit')
  for(let i=0;i<300;i++)g.tick(1/60)
  assert.ok(g.finale && g.windows.every(q=>q.p.wantWave))
  for(const id of ['destination','master','context','lamps'])assert.ok(u.el[id].matches('.hide'))
  for(let i=0;i<300;i++)g.tick(1/60)
  assert.equal(g.st,'result')
  assert.deepEqual([key,key+'-b',key+'-progress'].map(k=>tab.disk.get(k)),before)
})
test('霧線在同一里程接續頂車前後，舊分頁不可倒退推板',async()=>{
  const {MISSIONS}=await import('../src/missions.ts')
  const {behind}=await import('../src/save.ts')
  const tab=await page(),g=await lumberTrip(tab),m=MISSIONS.find(m=>m.fog)
  g.fast=true;g.start(m);g.fast=false
  g.ui.setLever(1)
  for(let i=0;i<6000 && !g.fog.touching;i++) {
    g.tick(1/60)
    if(g.guide.action==='horn')g.ui.onAct()
  }
  assert.ok(g.fog.touching && !g.did('push'))
  const prior=tab.load().ck
  g.title();g.press('go')
  assert.ok(g.fog.touching && g.guide.action==='push')
  g.ui.onAct()
  const now=tab.load().ck
  assert.ok(now.fog.pushed && behind(prior,now) && !behind(now,prior))
  g.title();g.press('go')
  assert.ok(g.fog.pushed && !g.fog.touching && g.guide.phase===2)
  assert.equal(g.guide.action,'')
})
test('雪崩移動目標的光路每秒至多更新十四次，換操作即重畫',async()=>{
  const {Guidance}=await import('../src/guide.ts')
  const {DD}=await import('../src/route.ts')
  const {PerspectiveCamera,Vector3}=await import('three')
  const a=new Guidance(),cam=new PerspectiveCamera(54,2,.1,2000)
  a.avalanche=true;a.key='ava';a.point=new Vector3()
  let draws=0
  for(let i=0;i<60;i++){
    const s=410+i*.2
    DD.pos(s-12,cam.position);cam.position.y+=5
    DD.pos(s+24+i*.04,a.point);cam.lookAt(a.point)
    a.target=s+24+i*.04
    const prev=a.due
    a.project(DD,s,cam,i/60)
    if(a.due!==prev)draws++
    assert.ok(Math.abs(a.from-s)<1.7)
  }
  assert.ok(draws>=11 && draws<=14)
  a.key='next';a.target=500;a.project(DD,422,cam,1)
  assert.equal(a.to,500)
})
test('跨年岔路初見不代按，學過才在十秒幫一步，切背景不計時',async()=>{
  const tab=await page(),g=await lumberTrip(tab),G=tab.measurementAPI(g),u=g.ui
  const tick=n=>{for(let i=0;i<n*60;i++)g.tick(1/60)}
  G.eve('yard','fork')
  tick(13)
  assert.ok(!g.eve.thrown && !g.did('turn') && g.guide.helped)
  g.assistStep();tick(1)
  assert.ok(g.eve.thrown && !g.did('turn') && g.guide.awaitInput)
  G.eve('yard','fork')
  u.onAct();tick(1)
  assert.ok(g.eve.thrown && g.did('turn'))
  G.eve('lake','fork')
  tick(8)
  const before=[g.eve.wait,g.clk,g.sim.s]
  u.letGo();u.frozen=true;tick(7);u.frozen=false
  assert.deepEqual([g.eve.wait,g.clk,g.sim.s],before)
  tick(1)
  assert.ok(!g.eve.thrown)
  tick(1.2)
  assert.ok(g.eve.thrown && g.eve.aided && g.guide.awaitInput)
  tick(92)
  assert.equal(g.eve.done,1)
  assert.ok(!g.eve.thrown && g.guide.awaitInput)
})
test('測量直達煙火，離開恢復原地形、原軌道與正式進度',async()=>{
  const {buildHeightfield}=await import('../src/heightfield.ts')
  const {DA}=await import('../src/route.ts')
  const tab=await page(),g=await lumberTrip(tab),G=tab.measurementAPI(g)
  const h=g.w.hf=buildHeightfield(false), original=h.f.slice(), rail=DA.x.slice()
  g.w.ter={heightTex:{},yard:{set:noop}}
  const stored=tab.disk.get(key)
  G.eve('lake','fireworks')
  g.tick(1/60)
  assert.ok(g.finale>5 && g.w.ter.heightTex.needsUpdate && h.f.some((x,i)=>x!==original[i]))
  assert.ok(g.ui.el.master.matches('.hide') && g.ui.el.destination.matches('.hide'))
  G.eve('yard','fork')
  assert.deepEqual(h.f,original)
  assert.deepEqual(DA.x,rail)
  g.ui.onAct();g.pause()
  assert.equal(tab.disk.get(key),stored)
})
test('跨年同一個岔路扳道後存檔，續玩保留選線，舊分頁不會倒退',async()=>{
  const {MISSIONS}=await import('../src/missions.ts')
  const {behind}=await import('../src/save.ts')
  const tab=await page(),g=await lumberTrip(tab)
  g.fast=true;g.start(MISSIONS.find(m=>m.id==='y1'));g.fast=false
  g.ui.setLever(1)
  for(let i=0;i<900 && !g.guide.action;i++)g.tick(1/60)
  assert.equal(g.guide.action,'turn')
  g.pause()
  const before=tab.load().ck
  g.press('go');g.ui.onAct()
  const after=tab.load().ck
  assert.equal(before.pos,after.pos)
  assert.ok(behind(before,after) && !behind(after,before))
  g.title();g.press('go')
  const e=g.eve,j=e.fork.at+36
  assert.ok(e.thrown && !e.aided && g.did('turn'))
  assert.equal(e.path.x[j],e.side.x[j])
  assert.notEqual(e.path.x[j],e.main.x[j])
})

test('郵車接兩袋後暫停續玩，第三袋不重領前兩袋',async()=>{
  const tab=await page(), g=await journey(tab)
  for(const post of g.ev.filter(q=>q.e.k==='bag').slice(0,2)){
    const d=post.s-g.sim.q[1]-1.4
    for(let i=0;i<g.sim.n;i++)g.sim.q[i]+=d
    g.w.train.cars[1].out=1
    post.upd(.02)
  }
  g.pause()
  assert.deepEqual(tab.load().ck.mail,[2470,2710])
  const b=await journey(tab,false,g.m)
  assert.deepEqual(b.bags,[2,3])
  const cash=b.save.cash
  for(const o of b.ev)if(o.e.k==='bag')o.upd(.02)
  assert.deepEqual(b.bags,[2,3])
  assert.equal(b.save.cash,cash)
  assert.equal(b.earn,g.earn)
  const post=b.ev.find(o=>o.s===2960)
  const d=post.s-b.sim.q[1]-1.4
  for(let i=0;i<b.sim.n;i++)b.sim.q[i]+=d
  b.w.train.cars[1].out=1;post.upd(.02);post.upd(.02)
  assert.deepEqual(tab.load().ck.mail,[2470,2710,2960])
  assert.deepEqual(b.bags,[3,3])
  assert.ok(b.earn>g.earn)
  assert.equal(b.save.cash-cash,b.earn-g.earn)
})
test('追車起步後按住煞車三十秒，求助保持可見且不會追丟',async()=>{
  const g=await rescueTrip(await page()), u=g.ui
  u.setLever(1)
  for(let i=0;i<60;i++)g.tick(1/60)
  u.swipe('pointerdown',170,125);u.swipe('pointermove',170,300)
  for(let i=0;i<1800;i++)g.tick(1/60)
  assert.equal(g.st,'drive')
  assert.ok(!g.failWhy && g.guide.helped && g.guide.hand==='up')
  assert.ok(!g.did('couple'))
  u.swipe('pointerup',170,300);u.setLever(1)
  for(let i=0;i<4200 && !g.chase.touching;i++)g.tick(1/60)
  assert.ok(g.chase.touching && !g.chase.linked)
  u.onAct();for(let i=0;i<60;i++)g.tick(1/60)
  assert.ok(g.chase.linked && g.did('couple'))
})
