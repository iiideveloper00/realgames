import assert from 'node:assert/strict'
import { registerHooks, stripTypeScriptTypes } from 'node:module'
import { readFileSync } from 'node:fs'
// 執行真正的遊戲方法，略過背景下載，不建立 WebGL 或 Worker。
registerHooks({ resolve(id, ctx, next) { const tag = ctx.parentURL?.split('?page=')[1]
    if (tag && /^\.\/(game|save)\.ts$/.test(id)) id += '?page=' + tag
    return next(/^\.\/\w+$/.test(id) ? id + '.ts' : id, ctx) }, load(url, ctx, next) {
  if (!new URL(url).pathname.endsWith('.ts')) return next(url, ctx)
  const source = url.endsWith('/jobs.ts') ? 'export const early={farm:Promise.resolve([])}, ktx={}, detail=()=>null, rest=()=>{}, job=async()=>{}'
    : stripTypeScriptTypes(readFileSync(new URL(url), 'utf8'), { mode: 'transform' })
  return { format: 'module', source, shortCircuit: true }
} })
globalThis.innerWidth ??= 869
globalThis.innerHeight ??= 412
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
function controls() {
  const button = id => {
    const x = /^lamp/.test(id) ? 328+76*Number(id.at(-1)) : id==='brk' ? 730 : 0
    const y = /^lamp/.test(id) ? 208 : 0, size = y ? 62 : 100
    const handlers = {}, classes = new Set(), style = { setProperty(k, v) { style[k] = v } }
    const b = { ...el(), id, isConnected: true, setAttribute(k,v){this[k]=v}, clientWidth: 100, clientHeight: 100, getContext: () => ({}), querySelector: el,
      classList: { add: (...ks) => ks.forEach(k => classes.add(k)), remove: (...ks) => ks.forEach(k => classes.delete(k)),
        contains: k => classes.has(k), toggle(k, on = !classes.has(k)) { if (on) classes.add(k); else classes.delete(k) } },
      matches: sel => sel.split(',').some(q => classes.has(q.slice(1))),
      closest: sel => b.matches(sel) || (sel.includes('button') && /^lamp/.test(id)) ? b : null,
      getBoundingClientRect: () => ({ left:x, top:y, bottom:y+size, right:x+size, width:size, height:size }),
      firstElementChild: el(), lastElementChild: el(), children: [], insertAdjacentHTML: noop, style,
      addEventListener: (k, f) => (handlers[k] ??= []).push(f),
      send(type, pointerId, clientY = y+size*.9, target = b, clientX = x+size/2) {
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
const key = 'mountain-rail-v1'
let pageId = 0
async function page(init = {}, shared) {
  Object.defineProperty(navigator,'locks',{ configurable:true, value:{ request: (_, work) => work() } })
  const id = ++pageId
  const { load, store, upgrade } = await import('../src/save.ts?page=' + id)
  const { Game } = await import('../src/game.ts?page=' + id)
  const { measuredGame, measurementAPI } = await import('../src/app.ts?page=' + id)
  const disk = shared ?? new Map(), writes = []
  globalThis.localStorage = { getItem: k => disk.get(k) ?? null, setItem(k, v) { writes.push(k); disk.set(k, v) } }
  const save = upgrade({ cash: 500, stars: { m1: 2 }, seen: ['reg'], ...init })
  if (shared) Object.assign(save, load())
  else {
    await store(save)
    assert.deepEqual(writes, [key+'-progress', key, key+'-b'])
  }
  const original = disk.get(key)
  writes.length = 0
  const make = fields => Object.assign(Object.create(Game.prototype), { save }, fields)
  return { make, load, store, save, disk, measuredGame, measurementAPI, isolated() {
    store(save)
    assert.deepEqual(writes, [key+'-test'])
    for (const k of [key, key+'-b', key+'-progress']) assert.equal(disk.get(k), original)
    assert.deepEqual(JSON.parse(disk.get(key+'-test')), JSON.parse(JSON.stringify(save)))
  } }
}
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
    assert.ok(snowAt(save)===m)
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
    shoot:{p:new Vector3()},poi:{p:new Vector3()},beside: () => ({ y: 0, project: noop, x: 0, z: 0 }), env: { cy: {}, set: noop, update: noop, cur: { stars: 1 } }, sc: new Scene(), hf: { height: () => 0 }, ground: () => noop, gorge: 0, ptc: 0,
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
  ui.el.scr.querySelector = sel => sel === 'canvas' ? surface : sel === '.cards' ? {children:[]} : el()
  ui.el.scr.querySelectorAll = sel => sel === '[data-a]' ?
    [...ui.el.scr.innerHTML.matchAll(/<button\b[^>]*data-a="([^"]+)"[^>]*>/g)].map(([tag,a]) => {
      const b=button(a); b.dataset.a=a
      if (tag.includes('data-h="1"')) b.dataset.h='1'
      if (a==='go') ui.mapGo=b
      return b
    }) : []
  globalThis.ResizeObserver = class { observe() {} }
  const draw = new Proxy({ createRadialGradient: () => ({addColorStop:noop}) },{get:(o,k)=>o[k]??noop})
  document.createElement = () => ({ ...el(), getContext:()=>draw, firstElementChild: { lastElementChild: el() } })
  ui.host=host; ui.canvas=canvas

  ui.swipe = (type, x, y) => host.send(type, 3, y, canvas, x)



  ui.buzz = noop
  const g = tab.make({ save, sim, w, ui, rm, snow, auto, fast: auto, au: new Proxy({}, { get: () => noop }),
    side: { set: noop, update: noop, clear: noop }, windows: [], falls: [], rockM: {}, sig: { set: noop }, said: new Map(), layN: 0, walkers: [], folk: [], spawned: new Set(), log: [], ev: [], bags: [0, 0],
    hudN: 0, hk: 0, hud0: {}, lim: 99, plate: 0, wp: new Vector3(), wy: .29, talkT: 0, talkQ: [],
    gave: new Set(), rested: new Set(), easeT: 0, backS: 0, back0: 0, herd: -1, aimT: 0, launch: 0, still: 0, crawl: 0, calm: 0, cruise: 0, armT: 0, numb: 0, falls2: 0, sw: 0, coalT: 0,
    tv: new Vector3(), town: noop, style: noop, season: noop, paint: noop, place: noop, talk: noop,
    waving: noop, crowd: noop, board: noop, platform: noop, mapHere: { haz: [] }, signFor: () => new Group(),
    person: () => ({ g: new Group(), path: [], go: noop, hold: noop }), ware: noop })
  g.bindActions()
  ui.stopped = () => Math.abs(sim.v) < .3
  for (const _ of g.lay(m, resume ? save.ck.i : 0, !!resume, true)) {}
  g.beginCode()
  return g
}
// 真正的首頁按鈕、換關、車鉤觸控、存檔與結算。替代的是三維車模與 GPU。
async function rescueTrip(tab) {
  const g = await journey(tab), { w, ui } = g
  const { Group, Matrix4, Vector3 } = await import('three')
  const { MISSIONS } = await import('../src/missions.ts')
  const { upgrade } = await import('../src/save.ts')
  const old = { v: 2, cash: 719, stars: Object.fromEntries(MISSIONS.slice(0,10).map(m => [m.id,3])), seen: ['reg','snow'], up: { diesel: 1 }, useDiesel: true }
  Object.assign(g.save, upgrade(old))
  assert.deepEqual(g.save.stars,old.stars)
  assert.equal(g.save.cash,719)
  assert.equal(g.next().id,'r1')
  await tab.store(g.save)
  for (const train of [w.train,w.opp]) {
    train.setup = kinds => {
      train.cars = kinds.map(k => ({ name:k, len:8, mass:12, m:new Matrix4(), g:new Group() }))
      train.loco = train.cars[0]
      train.off = kinds.map((_,i)=>8.1*i)
    }
    train.place = noop
  }
  w.tr.M.ballast = w.tr.M.rock = w.tr.M.rail = w.tr.M.timber = w.tr.M.stone = w.tr.M.lampion = w.tr.M.lamp = w.tr.M.paint
  w.tr.chunks = []; w.tr.resetSleepers = noop; w.veg = {clearBank:()=>noop}
  w.beside = (p,s,x,q) => q.set(x,0,-s)
  w.at = () => new Vector3()
  ui.big = noop
  g.riders = noop
  const buttons = ui.el.scr.querySelectorAll
  ui.el.scr.querySelectorAll = sel => {
    const B = buttons(sel)
    if (sel === '[data-a]') ui.actions = Object.fromEntries(B.map(b => [b.dataset.a,b]))
    return B
  }
  g.press = key => {
    const b = ui.actions[key]
    assert.ok(b,key + ' 按鈕')
    g.fast = true
    b.send('pointerdown',9); b.send('pointerup',9)
    g.fast = false
  }
  g.title()
  assert.match(ui.page,/追車接掛/)
  g.press('go')
  return g
}
async function lumberTrip(tab) {
  const g=await rescueTrip(tab), {w,ui}=g
  const {upgrade}=await import('../src/save.ts')
  const {MISSIONS}=await import('../src/missions.ts')
  const {frame}=await import('../src/track.ts')
  const {Group,Matrix4}=await import('three')
  const {LogCar}=await import('../src/cars.ts')
  const {button}=controls()
  const create=document.createElement
  document.createElement=k=>k==='button'?Object.assign(button(k),{setAttribute:noop}):create(k)
  const old={v:2,cash:812,stars:Object.fromEntries(MISSIONS.slice(0,12).map(m=>[m.id,3])),
    seen:['reg','snow','x:regUp','x:brkDown','x:brkUp','x:regDown','x:cord','x:look','x:cam','x:mini','x:sand']}
  Object.assign(g.save,upgrade(old)); await tab.store(g.save)
  assert.deepEqual(tab.load().stars,old.stars)
  assert.equal(tab.load().cash,812)
  g.title()
  assert.match(ui.page,/吊掛裝車/)
  assert.equal(g.next().id,'t1')
  const setup=w.train.setup
  w.train.setup=kinds=>{
    if(!kinds.includes('log1')) return setup(kinds)
    w.train.cars=kinds.map((k,i)=>Object.assign(i?Object.create(LogCar.prototype):{},
      {name:k,len:7.4,mass:i?13.5:21,g:new Group(),logs:{},m:new Matrix4()}))
    w.train.loco=w.train.cars[0]
  }
  w.tr.M.wood=w.tr.M.bark=w.tr.M.roof=w.tr.M.paint
  w.cam.aspect=innerWidth/innerHeight; w.mode=2
  w.view=()=>{if(w.override) {
    w.cam.position.copy(w.override.p); w.cam.lookAt(w.override.t)
    w.cam.fov=w.override.fov; w.cam.updateProjectionMatrix()
  }}
  g.place=()=>{if(g.m?.timber && w.train.cars[1]?.logs)
    w.train.cars.forEach((c,i)=>frame(g.sim.path,g.sim.S()[i],0,c.m))}


  g.press('go')
  return g
}
function lift(g,dx=0,cancel=false) {
  const {hoist:h,el}=g.ui
  assert.ok(g.timber.loading)
  assert.ok(h.tx-h.x>=70 && h.ty>h.y && h.y>=80,JSON.stringify(h))
  el.hoist.send('pointerdown',8,h.y,el.hoist,h.x)
  el.hoist.send('pointermove',8,h.ty,el.hoist,h.tx+dx)
  if(cancel) g.ui.letGo()
  el.hoist.send('pointerup',8,h.ty,el.hoist,h.tx+dx)
}
export { UI, Game, Stall, noop, game, el, documentStub, controls, key, page, journey, rescueTrip, lumberTrip, lift }
