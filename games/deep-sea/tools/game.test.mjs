// Node 24. Load the actual TS classes without constructing Game or a renderer.
import { registerHooks } from 'node:module'
import { readFileSync } from 'node:fs'
import { transformSync } from 'rolldown/experimental'
import { test } from 'node:test'
import assert from 'node:assert/strict'

registerHooks({
  resolve(id, ctx, next) { return next(ctx.parentURL?.endsWith('.ts') && /^\.\/\w+$/.test(id) ? id + '.ts' : id, ctx) },
  load(url, ctx, next) {
    if (url.endsWith('.css')) return { format: 'module', source: '', shortCircuit: true }
    if (!url.endsWith('.ts')) return next(url, ctx)
    const source = transformSync(url, readFileSync(new URL(url), 'utf8')).code
    return { format: 'module', source, shortCircuit: true }
  }
})
// Node 24 exposes native process locks. Use deterministic lock queues in the race tests.
const localLocks={request(_key,run){return Promise.resolve(run())}}
Object.defineProperty(globalThis,'navigator',{configurable:true,value:Object.create({locks:localLocks})})
const noop = () => {}
function element() {
  const child = { style: {} }, classes = new Set()
  return { append: noop, remove: noop, insertBefore: noop, setAttribute: noop, setPointerCapture: noop,
    addEventListener(k, fn) { this[k] = fn }, dataset: {}, style: { setProperty: noop },
    firstChild: child, firstElementChild: child, lastElementChild: {}, classList: {
      add: k=>classes.add(k), remove: k=>classes.delete(k), contains: k=>classes.has(k),
      toggle(k,on=!classes.has(k)){ if(on) classes.add(k); else classes.delete(k); return on }
    } }
}
Object.assign(globalThis, { window: globalThis, innerWidth: 915, innerHeight: 412, addEventListener: noop,
  document: { createElement: element, getElementById: element, documentElement: element() } })
const {merge:legacyMerge}=await import('./legacy-merge.ts')
const { Game } = await import('../src/game.ts')
const { Hud } = await import('../src/hud.ts')
const { Dives } = await import('../src/dives.ts')
const { DAILY, RELICS: relics } = await import('../src/config.ts')
const { fresh, migrate } = await import('../src/save.ts')
const { CLOCK, VP } = await import('../src/util.ts')
function game(props = {}) {
  return Object.assign(Object.create(Game.prototype), { s: fresh(), mode: 'title', view: 0, pend: -1,
    hud: { busy: noop, chartHint: noop, redo: noop, hint: noop, toast: noop }, snd: { play: noop, unlock: noop, warm: noop, frame: noop, music: noop } }, props)
}
function storage(s) {
  const data = new Map([['deep-sea-1',JSON.stringify(s)]])
  globalThis.localStorage = { getItem: k => data.get(k) ?? null, setItem(k,v) { data.set(k,v) },
    removeItem(k) { assert.notEqual(k,'deep-sea-1'); data.delete(k) },
    key: i => [...data.keys()][i], get length() { return data.size } }
  return () => JSON.parse(data.get('deep-sea-1'))
}

test('latest launch wins as a pair, opening book cancels queued launch and preserves resume', async () => {
  const s = migrate({ v: 1, ck: 'climax', done: 2 })
  const read = storage(s), g = game({ s, raw: JSON.stringify(s) })
  g.depart()
  assert.deepEqual([g.pend, g.pendCk], [2, 'climax'])
  g.okGo = () => true
  g.ring()
  g.okGo = () => false
  g.nova().go()
  g.okGo = () => true
  const calls = []
  g.dive = (...a) => calls.push(a)
  g.ring()
  await Promise.resolve()
  assert.deepEqual(calls, [[6, '']])
  g.ring()
  Object.assign(g, { dv: { hush: noop, dress: noop }, inp: { setLever: noop }, sel: 0,
    resetClimax: noop, toShip: noop, dockState: noop, music: noop })
  Object.assign(g.hud, { show: noop, finder: noop, dock: noop })
  g.book()
  assert.equal(g.tab, 'book')
  assert.equal(g.pend, -1)
  await Promise.resolve()
  assert.equal(calls.length, 1)
  assert.deepEqual(read().rs, { m: 2, ck: 'climax' })
  g.mode = 'fail'
  g.save()
  assert.deepEqual(read().rs, s.rs)
})

test('first marker can show an edge arrow immediately, then a diamond and hide', () => {
  const h = new Hud(), m = h.mks[0]
  assert.equal(m.hidden, true)
  const d = { x: 100, y: 100, k: 'o', edge: 1, a: 1, txt: '30' }
  h.markers([d], 1)
  assert.equal(m.hidden, false)
  assert.match(m.firstElementChild.style.transform, /rotate/)
  d.edge = null
  h.markers([d], 1)
  assert.equal(m.firstElementChild.style.transform, '')
  h.markers([], 0)
  assert.equal(m.hidden, true)
})

for (const bits of [3, 6]) test('daily dish commits once, including old missing dish at ' + bits + ' pieces', () => {
  const s = { ...fresh(), bits }
  const read = storage(s), g = game({ s, raw: JSON.stringify(s), mode: 'dive', mission: DAILY,
    inp: { clear: noop }, finish() { this.save() } })
  g.hud.show = noop
  let finish
  const d = Object.assign(Object.create(Dives.prototype), { g, film: {}, day: { zone: 'stern' }, shards: 3,
    hush: noop, prep: () => ({ complete: true, naturalWidth: 1 }), pz: { open(...a) { finish = a[5] } } })
  d.done()
  g.save()
  assert.equal(read().bits, bits)
  assert.deepEqual(read().dish, [])
  d.done()
  finish()
  assert.equal(read().bits, bits + 3)
  assert.equal(read().dish.length, 1)
})

function pauseFixture(t,h,cb) {
  const make=()=>({...element(),children:[],append(...xs){this.children.push(...xs)}})
  t.mock.method(document,'createElement',make)
  Hud.prototype.paused.call(h,{...cb,swap:noop,aid:noop,camera:noop},make(),1)
  return h.scr
}

test('portal freezes animation and game timer, cancels pending restart', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const h = new Hud(), a = { playState: 'running', pause() { this.playState = 'paused' }, play() { this.playState = 'running' } }
  h.root.getAnimations = () => [a]
  let held = 0, timed = 0
  const e=pauseFixture(t,h,{again:()=>held++})
  const b=e.children[0].children[1]
  b.onclick()
  const stale=e.children.at(-1).children[0]
  CLOCK.set(() => timed++, 1000)
  const g = game({ hud: h, inp: { clear: noop }, snd: { pause: noop }, trial: true })
  t.mock.timers.tick(300)
  g.portal(true)
  t.mock.timers.tick(3000)
  assert.deepEqual([held, timed, a.playState], [0, 0, 'paused'])
  g.portal(false)
  t.mock.timers.tick(1100)
  assert.deepEqual([held, timed, a.playState], [0, 1, 'running'])
  stale.onclick()
  assert.equal(held,0)
  b.onclick()
  e.children.at(-1).children[0].onclick()
  assert.equal(held, 1)
})

const { Vector3: V, Object3D } = await import('three')
const { Drift, Ch2 } = await import('../src/ch2.ts')
const { Echo } = await import('../src/ch2.ts')
const { Sub } = await import('../src/sub.ts')
const { Sensors } = await import('../src/zones.ts')
const { MISSIONS, toMeters, clamp } = await import('../src/config.ts')
const { U } = await import('../src/ocean.ts')

const { Input } = await import('../src/input.ts')
test('two docks see a stale purchase before charging and keep the new balance', () => {
  const s = { ...fresh(), pts: 500, rev: 1 }
  const read = storage(s)
  function dock() {
    const g = game({ s: structuredClone(s), raw: JSON.stringify(s), dv: { hush: noop, dress: noop },
      inp: { setLever: noop }, hud: { show: noop, finder: noop, hint: noop, dock(_, actions) { g.actions = actions } },
      resetClimax: noop, toShip: noop, dockState: noop, nextGoal: () => ({}), music: noop })
    g.dock(1, 'gear')
    return g
  }
  const a = dock(), b = dock()
  a.actions.buy('hull')
  b.actions.buy('hull')
  assert.equal(read().ups.hull, 1)
  assert.equal(read().pts, 260)
  b.s.pts += 50
  b.save()
  a.save()
  assert.equal(read().pts, 310)
})

test('production go (even queued) and tp isolate all later saves', async () => {
  // Run the public binding against a Game prototype without starting WebGL or Capacitor.
  const { measurement } = await import('../src/measure.ts')
  for (const op of ['go', 'tp', 'dive', 'reset', 'pos', 'model', 'chapter', 'auto']) {
    const o = new Object3D()
    const g = game({ camera: noop, sub: { reset: noop, o, pos:o.position }, dive: noop })
    const read = storage(g.s)
    g.dv = { g, c2: { g } }
    const __game = measurement(g)
    if (op === 'auto') { __game.auto = true; __game.auto = false }
    else if (op === 'chapter') __game.dv.c2.g.dive(9)
    else if (op === 'model') __game.sub.o.position.y = -80
    else if (op === 'pos') __game.sub.pos.set(1,2,3)
    else if (op === 'reset') __game.sub.reset(1,2,3,4)
    else __game[op](9, 'tow')
    assert.equal(g.trial,true,op)
    g.save()
    __game.trial = false
    g.s.pts = 90
    g.save()
    g.ready = true
    g.later?.()
    g.save()
    assert.deepEqual(read(), fresh())
  }
})

test('lever replay requires player motion, not automatic return or opposite drift', () => {
  const inp = Object.assign(Object.create(Input.prototype), { onMove: noop, hud: { setLever: noop }, used: { lever: .1 } })
  const g = game({ inp, rep: ['lever'], repK: 'lever', tries: {}, sub: { vel: { y: 1 }, pos: { y: -6 } } })
  g.hud.btn = {}
  for (const [value, mine] of [[0, false], [1, false], [-1, true]]) {
    inp.setLever(value, mine)
    g.repTick(.1)
    assert.equal(g.rep.length, 1)
  }
  inp.setLever(1, true)
  g.repTick(.1)
  assert.equal(g.rep.length, 0)
})

test('unfolded wings alone do not open the buoy gate', () => {
  const g = game({ step: 0, mission: 6, mode: 'dive', sub: { vel: new V(), pos: new V(0,-10,0) } })
  const c = Object.assign(Object.create(Ch2.prototype), { g, d: { film: {}, bag: {} }, hold: 0,
    wings: { on: true, k: 1, update: noop }, lv: [], tk: 0, was: 0 })
  const drift = Object.assign(Object.create(Drift.prototype), { c, free: false })
  c.tick(.016, {})
  assert.ok(drift.shut)
  c.tk = .5
  c.tick(.016, {})
  assert.equal(g.s.wing, 1)
  assert.equal(drift.shut, false)
})

test('interrupted and assisted scans never teach scan', () => {
  const t = { on: true, pos: new V(0,0,-5), r: 1, id: 'turtle' }
  const g = game({ life: { targets: [t] }, mission: 0, dv: { film: {} }, got: new Set(),
    aim: new V(), sub: { pos: new V(), fwd: new V(0,0,-1) }, tries: {}, record() { this.scanning = false }, trial: true })
  g.scanTick(.1)
  g.scanning = true
  t.on = false
  g.scanTick(.1)
  assert.equal(g.scanning, false)
  t.on = true
  g.scanTick(.1)
  g.autoS = g.scanning = true
  g.scanTick(5)
  assert.equal(g.s.lab.scan, undefined)
  g.scanning = true
  g.scanTick(5)
  assert.equal(g.s.lab.scan, 1)
})

test('wrong input and idle both replay before assisted centering, without tutorial credit', () => {
  for (const moving of [false, true]) {
    const { g } = survey()
    Object.assign(g, { mission: 0, tut: 1, tk: 1, tutT: 1, seeT: 1, met: true, hiT: 0 })
    Object.assign(g.inp, { mine: true, lever: 1, setLever: Input.prototype.setLever, hud: { setLever: noop } })
    let count = 0
    g.hud.redo = () => count++
    for (let i = 0; i < 1220 && g.tut === 1; i++) {
      g.inp.tap = moving
      g.tutorial(.05)
      if (i === 410) assert.ok(count && g.tut === 1 && g.inp.lever === 1)
    }
    assert.equal(g.tut, 3)
    assert.equal(g.inp.lever, 0)
    g.inp.used.look = 100
    for (let i = 0; i < 20; i++) g.tutorial(.05)
    assert.equal(g.tut, 0)
    assert.equal(g.s.tut, false)
    assert.deepEqual(g.s.lab, {})
  }
})

const { loadGrid } = await import('../src/height.ts')
const grid = readFileSync(new URL('../public/bake/h.bin', import.meta.url))
loadGrid(grid.buffer.slice(grid.byteOffset, grid.byteOffset + grid.byteLength))

test('scanning whale shark and filming another fish leaves silhouette until real footage', () => {
  const {g,d} = survey()
  const target = { id: 'turtle', pos: new V(0,0,-6), r: 2, on: true }
  Object.assign(g, { step: 1, mission: 3, cam: { position: new V(), fov: 62 }, ocean: { env: { k: 1, vis: 1 } } })
  g.sub.reset(0,0,0)
  g.life.targets = [target]
  Object.assign(d, { shots: {}, say: noop, more: { beasts: { whaleshark: { o: new Object3D() } } } })
  let slots
  Object.assign(g.hud, { slots(s) { slots = s }, species: noop })
  g.record('whaleshark')
  d.goals(.016)
  assert.equal(slots.at(-1).on, false)
  assert.equal(g.step, 1)
  d.film.q = 0
  g.press('film')
  for (const id of ['turtle','whaleshark']) {
    target.id = id
    d.film.T = null
    for (let i = 0; i < 90 && !d.shots[id]; ++i) d.filmTick(.05)
    assert.ok(d.shots[id] && g.s.lab.film)
    d.goals(.016)
    assert.equal(g.step, id === 'turtle' ? 1 : 2)
    assert.equal(slots.at(-1).on, id === 'whaleshark')
  }
})

test('lift bag requires sustained venting, assistance adds no skill', () => {
  for (const manual of [false, true]) {
    const g = game({ trial: true, t: 1, tries: {}, inp: { held: new Set(['use']) }, fx: { bubbles: noop },
      sub: { pos: new V(82,-45,-105), vel: new V(), yaw: 0, hull: new Object3D() } })
    const d = Object.assign(Object.create(Dives.prototype), { g, pull: new V(), ventHold: 0, ventLesson: true,
      bag: { gas: 1.12, on: true, vy: 0, hot: 0, p: g.sub.pos.clone() }, lift: { group: new Object3D(), set: noop }, line: { update: noop } })
    for (let i = 0; i < 3; i++) d.bagTick(.05)
    g.inp.held.clear()
    d.bagTick(.05)
    assert.equal(d.ventLesson, true)
    if (manual) g.inp.held.add('use')
    else g.tries.vent = 39.99
    for (let i = 0; i < 10; i++) d.bagTick(.05)
    assert.equal(d.ventLesson, false)
    assert.equal(g.s.lab.vent, manual ? 1 : undefined)
  }
})

test('R30 a required relic can be uncovered on reserve power in both routes',()=>{
  for(const mission of [4,DAILY]){
    const mound={dig:.98,p:new V(0,0,-6),item:relics[0].id,taken:false}
    const g=game({mission,trial:true,pw:0,o2:0,t:1,tries:{},inp:{held:new Set(['use'])},
      sub:{pos:new V(),vel:new V(),hull:new Object3D()},fx:{silt:noop,jet:noop}})
    const d=Object.assign(Object.create(Dives.prototype),{g,day:{zone:'relic'},jet:{t:1},assistedDig:new WeakSet(),
      bag:{},relic:{mounds:[mound],dig:noop}})
    d.digTick(.1)
    assert.deepEqual([mound.dig,g.pw,g.s.lab.jet],[1,0,1])
  }
})

test('R30 failed commit retains revision and merges income with the next page',async()=>{
  const s=fresh(),read=storage(s),g=game({s,raw:JSON.stringify(s)})
  const write=localStorage.setItem
  localStorage.setItem=()=>{throw Error('quota')}
  s.pts=50
  assert.equal(await g.save(),false)
  assert.deepEqual([s.rev,read().pts],[0,0])
  localStorage.setItem=write
  write('deep-sea-1',JSON.stringify({...fresh(),rev:1,pts:120}))
  assert.equal(await g.save(),true)
  assert.deepEqual([read().pts,read().rev],[170,2])
  write('deep-sea-1',JSON.stringify({v:2,rev:3}))
  assert.equal(await g.save(),false)
  assert.equal(read().v,2)
})

test('a last manual burst after an assisted jet does not teach it', () => {
  const { id } = relics[0]
  const m = { dig: .98, p: new V(0,0,-6), item: id, taken: false }
  const g = game({ mission: 4, trial: true, pw: 80, t: 1, tries: { jet: 41 }, inp: { held: new Set() },
    sub: { pos: new V(), vel: new V(), hull: new Object3D() }, fx: { silt: noop, jet: noop } })
  const d = Object.assign(Object.create(Dives.prototype), { g, jet: { t: 1 }, assistedDig: new WeakSet(),
    bag: {}, relic: { mounds: [m], dig: noop } })
  d.digTick(.04)
  assert.ok(m.dig > .98 && m.dig < 1)
  g.inp.held.add('use')
  d.digTick(.05)
  assert.equal(m.dig, 1)
  assert.equal(g.s.lab.jet, undefined)
})

test('stone needle needs one consistent direction followed by a clean pass', async () => {
  const { Giant } = await import('../src/giant.ts')
  const g = game({ trial: true, tries: {}, sub: { pos: new V(), vel: new V() }, life: { squid: { ph: { value: 0 } } },
    fx: { sparks: noop } })
  const c = { g, need: 3, right: true, hits: 0 }, p = { on: true, s: 20 }, v = () => new V()
  const ride = Object.assign(Object.create(Giant.prototype), { c, T: { s: 1, L: 100, at: (_, o) => o, i: 0, T: [v()] },
    lit: { p: [v(),v(),v()], c: [v(),v(),v()], k: {} }, bi: [v()], nd: [p], dg: 0, spd: 0, ct: 0,
    squidAt: noop, fv: v(), gem: { geometry: { attributes: {} } }, gemS: [] })
  for (let i = 0; i < 40; i++) { c.right = i % 2 === 0; ride.ride(.05,{}) }
  assert.ok(!ride.mark)
  c.right = true
  for (let i = 0; i < 6; i++) ride.ride(.05,{})
  assert.equal(ride.mark, p)
  assert.equal(g.s.lab.dodge, undefined)
  ride.T.s = 30
  ride.ride(.05,{})
  assert.equal(g.s.lab.dodge, 1)
})

test('all on-screen radio captions fit eight characters', async () => {
  const { CAP, LINES } = await import('../src/lines.ts')
  const {voice} = JSON.parse(readFileSync(new URL('../public/audio/index.json', import.meta.url)))
  for (const id of Object.keys(LINES)) assert.ok(voice[id] || CAP[id]?.trim(), id)
  for (const [id,caption] of Object.entries(CAP)) assert.ok(LINES[id] && caption.length && [...caption].length <= 8, id)
  const seen = []
  const d = Object.assign(Object.create(Dives.prototype), { rt: 0, rq: ['m0a','m9c'],
    g: { snd: { voice: () => 0 }, hud: { radio: (_,txt) => seen.push(txt) } } })
  d.radio(.05)
  assert.deepEqual(seen, [CAP.m9c])
})

test('finder avoids writes for unchanged frames, hidden dock still wakes loaders', () => {
  const h = new Hud()
  let writes = 0
  const count = () => new Proxy({}, { set(a,k,v) { writes++; a[k] = v; return true } })
  h.vf.children = [{}, { lastElementChild: count() }, count(), { firstChild: { style: count() } }, { firstChild: { style: count() } }]
  h.finder(true, 1, .5, .2, '置中')
  assert.equal(writes, 4)
  h.finder(true, 1.1, .5, .2, '置中')
  assert.equal(writes, 4)
  let wakes = 0
  const g = game({ mode: 'dock', tab: 'go', stats: { ms: 16 }, pace: { due: () => true, raw: 16 }, wake: () => wakes++ })
  g.loop(16)
  assert.equal(wakes, 1)
})

test('warm and playback share one decode, rejected requests can retry', async t => {
  const { Sound } = await import('../src/audio.ts')
  let calls = 0
  t.mock.method(globalThis, 'fetch', async () => ({ arrayBuffer: async () => ++calls }))
  const s = Object.assign(Object.create(Sound.prototype), { buf: {}, pending: new Map(), c: { decodeAudioData: async n => {
    if (n === 1) throw Error('offline')
    return n
  } } })
  await assert.rejects(s.decode('a'))
  s.warm('a')
  assert.equal(await s.decode('a'), 2)
  assert.equal(await s.decode('a'), 2)
  assert.equal(calls, 2)
})

test('actual CSS button rectangles, HUD slots, markers and steering paths clear each other', async t => {
  const { parse } = await import('postcss')
  const css = readFileSync(new URL('../src/style.css', import.meta.url), 'utf8')
  assert.match(css, /button,input\[type=range\]\{min-width:56px;min-height:56px/)
  assert.match(css, /\.hint \*,\.mk \*,\.ret \*[^{}]*\{pointer-events:none!important/)
  assert.match(css, /\.sea\.grid \.pin\{[^}]*width:56px;height:56px/)
  const root = parse(css)
  const rect = (left,top,width,height) => ({left,top,width,height,right:left+width,bottom:top+height})
  const overlaps = (a,b) => a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top
  const original = [innerWidth,innerHeight]
  t.after(() => { [globalThis.innerWidth,globalThis.innerHeight] = original; VP.now() })
  for (const [w,h,l,r,top,bottom] of [[414,260,44,44,10,12],[434,260,44,44,10,12],[461,260,44,44,10,12],[450,250,14,14,10,12],[434,260,14,44,10,12],[434,260,44,14,10,12],[480,260,14,44,10,12],[434,260,14,14,10,12],[480,260,14,14,10,12],[522,320,14,14,10,12],[522,320,44,44,10,21],[568,290,40,16,8,20],
      [667,375,14,14,10,12],[844,390,44,44,10,21],[915,412,14,14,10,12],[915,412,44,44,10,21]]) {
    globalThis.innerWidth=w; globalThis.innerHeight=h; VP.now()
    // Resolve the actual cascade for the absolute controls, including media rules and min-size.
    const rules = {}
    root.walkRules(rule => {
      if (rule.parent.type === 'atrule') {
        const m = rule.parent.params.match(/max-(width|height):\s*(\d+)px/)
        if (!m || (m[1] === 'width' ? w : h) > +m[2]) return
      }
      for (const sel of rule.selectors) rule.walkDecls(d => (rules[sel] ??= {})[d.prop]=d.value)
    })
    const px = value => Number.parseFloat(value)
    const inset = (v,s) => v.startsWith('min(') ? Math.min(s+px(v.split('+')[1]),w-l-Number(v.match(/- (\d+)px/)[1])) : s + (v.startsWith('calc') ? px(v.split('+')[1]) : 0)
    const boxes = {}, hud = new Hud()
    for (const [key,cls] of Object.entries({scan:'.scan',film:'.filmb',use:'.armb',lamp:'.lampb',sonar:'.sonar',map:'.mini'})) {
      const style=rules[cls], scale=style.transform ? px(style.transform.slice(6)) : 1
      const bw=Math.max(px(rules.button['min-width']),px(style.width))*scale
      const bh=Math.max(px(rules.button['min-height']),px(style.height))*scale
      boxes[key]=rect(w-inset(style.right,r)-bw,style.bottom ? h-inset(style.bottom,bottom)-bh : top,bw,bh)
    }
    const btn=Math.max(px(rules.button['min-width']),px(rules['.ib'].width))
    boxes.pause=rect(w-inset(rules['.tr'].right,r)-btn,top,btn,btn)
    boxes.cam=rect(boxes.pause.left-px(rules['.tr'].gap)-btn,top,btn,btn)
    const controls=Object.entries(boxes)
    for (const [k,b] of controls) {
      hud.btn[k].hidden=false
      hud.btn[k].getBoundingClientRect=()=>b
      assert.ok(b.width>=56 && b.height>=56 && b.left>=l && b.right<=w-r,k)
      for (const [j,a] of controls) if (k!==j) assert.ok(!overlaps(a,b),[w,k,j].join('/'))
    }
    const lever=rules['.lever'], stick=rules['.stick'], drop=rules['.drop']
    const mid=Math.max(top+96,Math.min(.56*h,h-bottom-96))
    const rail=rect(inset(lever.left,l),mid+px(lever['margin-top']),px(lever.width),px(lever.height))
    hud.lever.getBoundingClientRect=()=>rail
    const radius=px(stick.width)/2, sx=inset(stick.left,l), sy=h-bottom-Number(stick.top.match(/- (\d+)px/)[1])
    const base=rect(sx-radius,sy-radius,2*radius,2*radius)
    hud.stick.getBoundingClientRect=()=>base
    const dw=px(drop.width), cx=w/2+(drop.left==='50%' ? 0 : (l-r)/2+Number(drop.left.match(/([+-])\s*(\d+)px\)$/).slice(1).join('')))
    const special=rect(cx+px(drop['margin-left']),h-inset(drop.bottom,bottom)-dw,dw,dw)
    const ext=rules['.lever::before']
    const activeRail=rect(rail.left+px(ext.left),rail.top,rail.width-px(ext.left)-px(ext.right),rail.height)
    assert.ok(!overlaps(activeRail,base),w+' lever hit area')
    assert.ok(!overlaps(base,special) && Math.hypot(cx-sx,special.top+dw/2-sy)>radius+dw/2)
    for (const [k,b] of controls) {
      assert.ok(!overlaps(base,b),w+' stick '+k)
      if (!['film','use'].includes(k)) assert.ok(!overlaps(special,b),w+' drop '+k)
    }

    const gauge=rect(l,top,px(rules['.lim'].width)+px(rules['.gauge'].gap)+3*px(rules['.ring'].width)+2*px(rules['.bars'].gap),62)
    hud.gaugeBox.getBoundingClientRect=()=>gauge
    hud.placeSlots(4)
    const slotsW=4*px(rules['.slots i'].width)+3*px(rules['.slots'].gap)
    const scale=px(hud.obj.style.transform.split('scale(')[1])||1
    const slots=rect(px(hud.obj.style.left)-slotsW*scale/2,px(hud.obj.style.top)||top,slotsW*scale,46)
    assert.ok(slots.left>=l && slots.right<=w-r && scale >= (w-l-r <= 422 ? .35 : .65))
    assert.ok(!overlaps(slots,gauge) && !overlaps(slots,hud.lever.getBoundingClientRect()),w+' slots')
    for (const [k,b] of controls) assert.ok(!overlaps(slots,b),[w,'slots',k].join('/'))
    let rebuilds=0
    Object.defineProperty(hud.hintE,'innerHTML',{set(){rebuilds++}})
    for (const dir of [1.571,-1.571,0,Math.PI,Math.PI/4]) {
      const style = {}
      hud.hintE.style.setProperty=(k,v)=>style[k]=v
      hud.hint('steer','',dir)
      const x=px(hud.hintE.style.left), y=px(hud.hintE.style.top)
      assert.ok(x>w*.46)
      const dx=px(style['--dx']),dy=px(style['--dy']),n=px(style['--len'])
      assert.ok(Math.abs(Math.hypot(dx,dy)-n)<1,[w,dir,n].join('/'))
      const side=hud.hintE.dataset.side==='1'
      const a=px(style['--r'])*Math.PI/180
      for (let i=0; i<=10; i++) {
        const X=x+dx*i/10,Y=y+dy*i/10
        const hand=side ? rect(X-68,Y-26,74,62) : rect(X-26,Y-6,62,74)
        const ax=22*Math.abs(Math.cos(a)),ay=22*Math.abs(Math.sin(a))
        for (const p of [hand,rect(X-ax,Y-ay,2*ax,2*ay),rect(X-15,Y-15,30,30)]) {
          assert.ok(p.left>=0 && p.top>=0 && p.right<=w && p.bottom<=h)
          for (const [k,b] of [...controls.filter(([k])=>!hud.guiding||['cam','pause','map'].includes(k)),['lever',activeRail],['stick',base]]) assert.ok(!overlaps(p,b),[w,dir,k,x,y,dx,dy].join('/'))
        }
      }
    }
    assert.equal(rebuilds,1)
    const oldY=px(hud.hintE.style.top)
    hud.so=[sx,sy]
    hud.setStick(w*.46-1,oldY,0,0)
    hud.hint('steer','',Math.PI/4)
    assert.equal(hud.steerStick.right,w*.46-1+radius)
    assert.ok(Math.hypot(px(hud.hintE.style.left)-(w*.46-1),px(hud.hintE.style.top)-oldY)>radius)
    const moving={x:w*.46-1,y:oldY,edge:null}
    hud.placeMarker(moving)
    assert.ok(!overlaps(rect(moving.x-46,moving.y-46,92,92),hud.steerStick),w+' floating stick')
    hud.setStick(sx,sy,0,0);hud.stickBounds()
    hud.setStick(sx,sy,52,0)
    assert.equal(hud.stickBounds().right,sx+79)
    hud.restStick();hud.hint('steer','',Math.PI/4)
    assert.equal(hud.steerStick.left,base.left)
    hud.hint('')
    const resting={x:sx,y:sy,edge:null}
    hud.placeMarker(resting)
    assert.ok(!overlaps(rect(resting.x-46,resting.y-46,92,92),base),w+' resting')
    const center={x:w/2,y:h/2,edge:null}
    hud.placeMarker(center)
    if(w>=667) assert.deepEqual(center,{x:w/2,y:h/2,edge:null})
    const q={x:boxes.lamp.left+28,y:boxes.lamp.top+28,edge:null}
    hud.placeMarker(q)
    assert.equal(q.tx,boxes.lamp.left+28)
    for (const [k,b] of controls) assert.ok(!overlaps(rect(q.x-46,q.y-46,92,92),b),w+' ring '+k)
    for (const y of [h/2,h-196,h-80]) {
      const q = {x:w-74,y}
      hud.placeMarker(q)
      for (const [k,b] of controls) assert.ok(!overlaps(rect(q.x-36,q.y-42,72,84),b),w+' marker '+k)
    }
  }
})


function survey() {
  const m = MISSIONS[10], o = new Object3D()
  const sub = Object.assign(Object.create(Sub.prototype), { o, pos: o.position, vel: new V(), fwd: new V(),
    thrust: 0, lamp: true, anim: noop, boxes: [], posts: [], balls: [], solids: [] })
  sub.reset(...m.in)
  const inp = { keys: new Set(), held: new Set(), lever: 0, lt: false, surge: 0, sway: 0, mv: 0, used: {} }
  const hints = new Set()
  const g = game({ mode: 'dive', mission: 10, trial: true, failN: {}, sub, inp, step: 0, t: 0, o2: 100, pw: 100, hp: 100,
    objs: [], got: new Set(), tries: {}, rep: [], tutT: 0, offT: 0, force: 0, farP: new V(), life: { targets: [] },
    aim: new V(), sonarT: 10, sonarAt: new V(), contacts: new Map(), creakT: 5, earned: 0, sinceProg: 0,
    fx: { bubbles: noop }, ship: { position: new V(m.ship.x,0,m.ship.z) }, flora: { chimneys: [{ p: new V(0,-560,-520) }] },
    tease: noop, dockState: () => ({ big: {} }) })
  Object.assign(g.hud, { objective: noop, doing: noop, danger: noop, armMode: noop, btn: { drop: { hidden: true } },
    hint(k) { hints.add(k) }, result: noop, finder: noop, show: noop, ready: noop })
  g.s.ups.hull = 2
  const d = g.dv = Object.assign(Object.create(Dives.prototype), { g, time: 0, sens: new Sensors(), film: {}, bag: {},
    tow: {}, jet: {}, pz: {}, found: [], hush: noop, flow: noop })
  const c = d.c2 = { g, d, wings: { k: 0 } }
  const echo = c.cur = new Echo(c)
  echo.start()
  return { g, d, echo, hints }
}

test('the reef asks for sonar before sending the player home', () => {
  const {g,d} = survey()
  const need = ['a','b','c','d']
  Object.assign(g, {mission:0, need, got:new Set(need), home:new V(), gN:3, tzOn:true, armCd:0})
  g.s.seen.sixgill=1
  g.life.schools=[{}]
  d.say=noop
  let objective
  g.hud.objective = k => { objective=k }
  g.goals(.05)
  assert.equal(objective,'發出聲納')
  assert.equal(g.objs.length,0)
  g.ping()
  g.gN=3
  g.goals(.05)
  assert.equal(objective,'回船上')
  assert.equal(g.objs[0].k,'s')
})
test('dock music wins over previous towing and fight states', () => {
  const g=game({mode:'dock',cl:'fight',dv:{c2:{tow:true}}})
  g.music(0,true)
  assert.equal(g.track,'m_home')
})

test('old saves unlock the survey only after Giant, including cold launch', () => {
  const s = migrate({ v: 1, done: 3, fin: { 6: 3, 7: 2, 8: 2 }, rs: null, ups: { hull: 2 }, pts: 179 })
  const g = game({ s, dv: {today:()=>({key:'today',zone:'reef'})} })
  assert.equal(g.open(10), false)
  s.fin[9] = 1
  g.s = migrate(JSON.parse(JSON.stringify(s)))
  assert.equal(g.open(10), true)
  assert.equal(g.nova().name, MISSIONS[10].name)
  assert.equal(g.dest().m, 10)
  assert.equal(g.s.pts, 179)
  assert.ok(g.needs([1], 10) && g.needs([10], 10))
  assert.deepEqual(migrate({ ...g.s, rs: { m: 10, ck: '' } }).rs, { m: 10, ck: '' })
})

test('survey rejects flybys, early sonar and interrupted listening, assist cannot earn manual star', () => {
  const { g, echo } = survey()
  g.sub.pos.copy(echo.at)
  g.sub.lamp = false
  g.sub.vel.set(12,0,0)
  for (let i = 0; i < 40; i++) {
    g.sub.pos.addScaledVector(g.sub.vel,.05); echo.tick(.05)
    if (i === 12) assert.deepEqual([echo.quiet,echo.settle,echo.signal()],[0,0,false])
  }
  assert.equal(echo.settle,-1)
  g.sub.vel.setScalar(0)
  g.sub.pos.copy(echo.at)
  echo.tick(2.95)
  g.sub.pos.x += 15.01
  echo.tick(.1)
  assert.equal(echo.settle,-1)
  g.sub.pos.copy(echo.at)
  echo.tick(.1)
  assert.ok(echo.settle < .05)
  g.sub.lamp = true
  echo.tick(1)
  g.ping()
  assert.equal(g.step, 0)
  g.press('lamp')
  echo.tick(2)
  g.inp.lt = true
  echo.tick(1)
  assert.equal(echo.settle, 0)
  g.inp.lt = false
  g.sonarT = 3
  echo.tick(1)
  g.ping()
  assert.equal(g.step, 0)
  g.s.lab = {}
  for (let i = 0; i < 5; i++) {
    g.sub.pos.copy(echo.at)
    for (let frame = 0; frame < 900 && g.step === i; frame++) { g.sonarT += .05; echo.tick(.05) }
    assert.equal(g.step, i + 1)
  }
  assert.deepEqual(g.s.lab, {})
  assert.equal(echo.stars()[0], false)
})

test('a pending map tap and camera motion cannot leak across pause', () => {
  const map = element(), input = new Input({ btn: { map }, zone: element(), lever: element(), restStick: noop })
  input.enabled = true
  const e = { pointerId: 1, clientX: 123, clientY: 88, preventDefault: noop }
  let opened = 0
  input.onPress = () => opened++
  map.pointerdown(e)
  input.tap = input.skip = true
  input.dx = 40
  input.clear()
  map.pointerup(e)
  assert.deepEqual([opened, input.tap, input.skip, input.read(.05).dx], [0, false, false, 0])
  map.pointerdown(e)
  map.pointerup(e)
  assert.equal(opened, 1)
})

test('puzzle requires a real first drop, respects pointer ownership and replays before skip', async t => {
  const { Puzzle } = await import('../src/puzzle.ts')
  const skip = element(), hand = element()
  const shapes = new Map()
  const inside = (path,x,y) => {
    const c=shapes.get(path)
    return !!c && Math.hypot(x-c[0],y-c[1])<12
  }
  const ctx = new Proxy({}, { get: (_,k) => k === 'isPointInPath' ? inside : noop })
  let board, frame
  const globals = { Path2D: class { moveTo() {} lineTo() {} closePath() {} }, devicePixelRatio: 1,
    innerWidth: 568, innerHeight: 290, requestAnimationFrame(fn) { frame = fn; return 1 },
    getComputedStyle: () => ({ paddingLeft: '40px', paddingRight: '16px', paddingTop: '8px', paddingBottom: '20px' }) }
  for (const k in globals) {
    const before = Object.getOwnPropertyDescriptor(globalThis, k)
    t.after(() => { if (before) Object.defineProperty(globalThis, k, before); else delete globalThis[k] })
  }
  Object.assign(globalThis, globals)
  const canvas = () => ({ ...element(), getContext: () => ctx })
  t.mock.method(document, 'createElement', k => k === 'canvas' ? canvas() : ({ ...element(), remove: noop,
    querySelector: s => s === '.sk' ? skip : hand, querySelectorAll: () => [canvas(), canvas()] }))
  const pz = new Puzzle()
  const open = () => { pz.open(element(), {}, 7, noop, '', noop); board=pz.el }
  open()
  const p = pz.ps[0]
  const point = (id, x, y) => ({ pointerId: id, target: { closest: noop }, clientX: x + p.ox + p.c[0], clientY: y + p.oy + p.c[1] })
  skip.onclick()
  assert.ok(skip.disabled && !p.done)
  board.onpointerdown(point(1, p.x + 27, p.y + 27))
  board.onpointerup(point(2, p.tx + 27, p.ty + 27))
  assert.equal(p.done, false)
  board.onpointerup(point(1, p.tx + 27, p.ty + 27))
  assert.ok(p.done && !skip.disabled)
  open()
  const q = pz.ps[0]
  let now = performance.now()
  const advance = seconds => { for (let i = 0; i < seconds * 20; i++) frame(now += 50) }
  const top = pz.ps.at(-1)
  shapes.set(top.path,top.c); shapes.set(q.path,q.c)
  const center = { pointerId: 4, target: { closest: noop }, clientX: q.x + q.ox + q.c[0], clientY: q.y + q.oy + q.c[1] }
  top.x = center.clientX - top.ox - top.c[0]
  top.y = center.clientY - top.oy - top.c[1]
  board.onpointerdown(center)
  top.tx = top.x - 100
  const original = top.x
  for (let i = 1; i <= 420; i++) {
    board.onpointermove({ ...center, clientX: center.clientX + i * .1 })
    advance(.05)
  }
  assert.ok(Math.abs(top.x - original - 42) < .01)
  board.onpointercancel(center)
  top.x=original
  q.cv.style.zIndex='99'
  const x0=q.x
  board.onpointerdown(center)
  board.onpointermove({...center,clientX:center.clientX+17})
  assert.ok(Math.abs(q.x-x0-17)<.01)
  assert.equal(top.x,original)
  board.onpointercancel(center)
  shapes.clear()
  open()
  const idlePiece = pz.ps[0]
  pz.freeze(true)
  advance(45)
  pz.freeze(false)
  assert.ok(skip.disabled)
  board.onpointerdown({ pointerId: 7, target: { closest: noop }, clientX: idlePiece.x + idlePiece.ox + idlePiece.c[0], clientY: idlePiece.y + idlePiece.oy + idlePiece.c[1] })
  advance(5)
  assert.ok(hand.style.transform && skip.disabled && !idlePiece.done)
  advance(6)
  assert.ok(skip.disabled && !idlePiece.done)
  board.onpointercancel({pointerId:7})
  advance(30)
  assert.ok(!skip.disabled && idlePiece.done)
  assert.equal(pz.ps.filter(s=>s.done).length,1)
})

test('unchanged HUD buttons do not toggle classes, recording and arm release restore scan', () => {
  const h = new Hud()
  let writes = 0
  for (const b of Object.values(h.btn)) b.classList.toggle = () => writes++
  const tick = () => {
    h.controls(false, true, true, false, true, true, true, false, false)
    h.actions(false, true, false)
  }
  tick()
  const initial = writes
  assert.ok(initial > 0)
  tick()
  assert.equal(writes, initial)
  h.actions(false, true, true)
  assert.ok(h.btn.scan.hidden)
  h.actions(true, false, false)
  h.controls(false, false, false, true, false, true, false, false, false)
  assert.deepEqual([h.btn.scan.hidden, h.btn.scan.dataset.k, h.btn.arm.hidden, h.btn.film.hidden], [false, '收回', false, true])
  tick()
  assert.equal(h.btn.scan.dataset.k, '掃描')
})

test('all daily zones retain distinct action goals, scoring snapshots and bonus thresholds', async () => {
  const { daily, dayKey, ZONES } = await import('../src/daily.ts')
  const g = game({ mission: DAILY, got: new Set(), o2: 100 })
  const d = g.dv = Object.assign(Object.create(Dives.prototype), { g, bag: { on: false } })
  const zones = new Set(), kinds = new Set(), live = []
  for (let i = 0; i < 366; i++) {
    const day = d.day = daily(dayKey(new Date(2026, 0, 1 + i)), 2, () => true)
    zones.add(day.zone)
    const [a, b, bonus] = day.goals
    day.goals.forEach(q => kinds.add(q.id))
    assert.equal(g.btnFilm, b.id === 'film')
    g.got = new Set(['worm', 'sulf'])
    g.o2 = 44
    Object.assign(d, { minHp: 84, time: 301, shots: {}, picked: 0, shards: 0, found: [] })
    g.floe=g.moon=g.ride=null
    const before = d.goalState()
    assert.ok(before.every(q => !q.ok))
    g.got = new Set(ZONES[day.zone].species)
    Object.assign(d, { shots: { [b.sp]: 2 }, picked: a.n, shards: 3, found: ['one'], time: 300, minHp: 85 })
    g.o2 = 45
    if(day.zone==='passage')g.ride={finale:1,stars:()=>[true,true]}
    if(day.zone==='moon')g.moon={count:8,finale:1,stars:()=>[true,true]}
    if(day.zone==='floe')g.floe={h:{index:a.n-1,opening:1,minimum:10,stars:()=>[true,true]}}
    assert.equal(d.goalState(live), live)
    assert.ok(live.every(q => q.ok), day.zone + '/' + bonus.id)
    assert.ok(before.every(q => !q.ok))
  }
  assert.deepEqual(zones, new Set(Object.keys(ZONES)))
  assert.equal(kinds.size, 17)
  d.day = { goals: [{id:'film'}, {id:'sensor'}, {id:'air'}] }
  assert.equal(g.btnFilm,true)
})

test('first reef sonar replays before a free assist, only a manual ping teaches', () => {
  for (const manual of [false, true]) {
    const { g, hints } = survey()
    Object.assign(g, { mission: 0, askS: true, tut: 0, tries: {}, offT: 0, force: 0, pw: 80 })
    g.dv.c2 = null
    let replays = 0
    g.hud.redo = () => replays++
    for (let i = 0; i < 421; i++) g.tutorial(.05)
    assert.ok(hints.has('sonar') && replays > 0)
    assert.equal(g.s.lab.sonar, undefined)
    assert.equal(g.sonarT, 10)
    if (manual) g.press('sonar')
    else for (let i = 0; i < 810; i++) g.tutorial(.05)
    assert.equal(g.sonarT, 0)
    assert.equal(g.s.lab.sonar, manual ? 1 : undefined)
    assert.equal(g.pw < 80, manual)
  }
})

test('survey at station teaches closing camera and replays before uncredited help', () => {
  const { g, d, echo, hints } = survey()
  g.s.fin[0] = 1
  g.sub.pos.copy(echo.at)
  g.press('film')
  let replays = 0
  g.hud.redo = () => replays++
  for (let i = 0; i < 421; i++) { echo.tick(.05); g.tutorial(.05) }
  assert.ok(hints.has('film') && replays > 0 && d.film.on)
  for (let i = 0; i < 810; i++) { echo.tick(.05); g.tutorial(.05) }
  assert.ok(!d.film.on)
  assert.deepEqual(g.s.lab, {})
  assert.equal(g.step, 0)
  g.press('lamp')
  echo.tick(3)
  g.press('sonar')
  assert.equal(g.step, 1)
  assert.equal(echo.manual, 0)
})

test('survey replay with unlocked visible wings skips impossible stream ride', t => {
  const {g,d} = survey()
  g.s.fin[6] = 3
  d.use = 'wing'
  g.hud.lever = element()
  g.hud.btn = new Hud().btn
  g.hud.btn.use.hidden = false
  globalThis.getComputedStyle = () => ({})
  t.after(() => delete globalThis.getComputedStyle)
  g.replay()
  assert.ok(g.rep.includes('stick') && !g.rep.includes('use'))
})

function activeTabs() {
  const s = { ...fresh(), rev: 2, rs: { m: 10, ck: '' } }
  const read = storage(s)
  const tab = () => {
    const {g,d,echo} = survey()
    Object.assign(g,{ trial: false, raw: JSON.stringify(s), s: structuredClone(s) })
    echo.manual = 5
    d.time = 240
    return g
  }
  return {a: tab(), b: tab(), read}
}
test('two active survey tabs pay first clear and upgrade only once', async () => {
  const {a,b,read} = activeTabs()
  await a.finish()
  assert.equal(read().pts, 700)
  await b.finish()
  assert.equal(read().pts, 903)
})
test('leaving while queued for a settlement lock pays only once', async t => {
  const queued = []
  Object.defineProperty(navigator, 'locks', { configurable:true, value:{
    request(key, run) { assert.equal(key,'deep-sea-1'); queued.push(run); return Promise.resolve() }
  } })
  t.after(() => delete navigator.locks)
  const {a,b,read} = activeTabs()
  const both = [a.finish(), b.finish()]
  assert.equal(queued.length,2)
  // A has calculated first-clear points. B disappears before A's write.
  const save = a.writeSave.bind(a)
  a.writeSave = () => {
    assert.equal(a.s.pts,700)
    b.leave()
    assert.equal(read().pts,0)
    return save()
  }
  queued.forEach(run => run())
  await Promise.all(both)
  assert.equal(read().pts,903)
  assert.equal(b.s.pts,903)
  const next = activeTabs()
  await next.a.finish()
  next.a.held = true
  queued.at(-1)()
  assert.equal(next.read().pts,0)
  next.a.held = false
  next.a.then()
  queued.at(-1)()
  assert.equal(next.read().pts,700)
})
test('stale active tab cannot resurrect completed resume or overwrite next launch', async () => {
  const {a,b,read} = activeTabs()
  await a.finish()
  b.save()
  assert.equal(read().rs, null)
  b.bank(10)
  b.save()
  assert.equal(read().rs, null)
  Object.assign(a, { mode: 'dive', mission: 9 })
  a.s.ck = 'tow'
  a.save()
  b.save()
  assert.deepEqual(b.s.rs, { m:10, ck:'' }) // Keep this tab’s local retry separate.
  await b.finish()
  assert.deepEqual(read().rs, { m: 9, ck: 'tow' })
})

// CPU only. Use the game's mission setup, collisions, controls, camera, tick order, HUD
// and saves. Substitute artwork, sound and the WebGL display, not navigation or scoring.
async function voyage(t) {
  const { Mesh, MeshStandardMaterial, PerspectiveCamera, Quaternion, Texture } = await import('three')
  const { SeaMap } = await import('../src/map.ts')
  const { Flora, Wreck } = await import('../src/world.ts')
  const { Arch, RelicSite } = await import('../src/zones.ts')
  const canvas = new Proxy({}, { get: (_,k) => k==='createRadialGradient' ? ()=>({addColorStop:noop}) : noop })
  t.mock.method(document, 'createElement', () => ({ ...element(), getContext: () => canvas }))
  const tex = new Proxy({}, { get: () => new Texture() }), rock = new MeshStandardMaterial()
  const group = () => ({ group: new Object3D() })
  const {g,d} = survey(), sub = g.sub
  const screen = {}
  const map = Object.assign(Object.create(SeaMap.prototype), { was: new Map(), dt: [], cr: [element()], cn: 0,
    ro: element(), gl: [element(),element()], le: [], img: element(), ring: element(), lbl: element(),
    R: [{ x0: -165, x1: 165, z0: 50, z1: -650 }] })
  const flora = Object.assign(Object.create(Flora.prototype), { ...group(), smoke:{}, chimneys: [], crabP: [], wormP: [], ventU: {uPow:{value:1}}, update:noop })
  flora.vents(tex, () => .5)
  const ui = g.hud = new Hud()
  const rect=(left,top,width,height=width)=>({left,top,width,height,right:left+width,bottom:top+height})
  // 915 x 412, standard insets. The CSS cascade is checked separately above.
  const boxes={scan:rect(815,298,80),lamp:rect(751,246,56),sonar:rect(739,324,58),
    film:rect(669,324,56),use:rect(825,210,62),arm:rect(825,210,62),cam:rect(673,10,56),
    pause:rect(737,10,56),map:rect(805,10,96,114),drop:rect(405.5,270,104)}
  for (const [k,b] of Object.entries(ui.btn)) {
    b.getBoundingClientRect=()=>boxes[k]; b.offsetWidth=boxes[k].width
  }
  ui.stick.getBoundingClientRect=()=>rect(126,260,124)
  ui.lever.getBoundingClientRect=()=>rect(44,135.72,58,190)
  const knob=element()
  knob.getBoundingClientRect=()=>rect(44,208.72-g.inp.lever*74,58,44)
  ui.lever.querySelector=()=>knob
  ui.hud.querySelectorAll=()=>[]
  ui.hintE.replaceChildren=noop
  const style=b=>({visibility:b.hidden?'hidden':b.style.visibility||'visible',pointerEvents:b.disabled?'none':b.style.pointerEvents||'auto'})
  if (!globalThis.getComputedStyle) { globalThis.getComputedStyle=style; t.after(()=>delete globalThis.getComputedStyle) }
  Object.assign(ui, { screen: noop, clearToast: noop, pulse: noop, gauges: noop, pauseDive: noop,
    putStick: noop, cine: noop, tow: noop, finder:noop, ready:noop,
    reticle(x,y,size,name,p,show) {
      screen.caption = show ? name : null
      screen.ring = show && size === 92
      if (screen.ring) assert.ok(Math.hypot(x-ui.mx[0].x,y-ui.mx[0].y)<3)
    },
    radio: noop, hint(k, txt, dir) {
      Hud.prototype.hint.call(this,k,txt,dir)
      screen.hand=this.hintK; screen.txt=this.hintT; screen.dir=this.hintD
      if (this.btn[k]) {
        const x=parseFloat(this.hintE.style.left),y=parseFloat(this.hintE.style.top)
        assert.equal(this.hintE.dataset.k,k)
        assert.equal(hit(x,y),k,'hand must land on '+k)
      }
    },
    aim(a,v) {
      const station = d.c2.cur
      if (station && (station.dark || station.settle >= 0 || station.readyPing)) {
        assert.equal(a,null)
        assert.equal(v,0)
      }
      screen.arrow = a; screen.vertical = v
    }, objective(k) { screen.objective = k },
    result(r) { screen.result = r }, toast(k) { if (k === '協助中') screen.help = true } })
  function hit(x,y) {
    return ['map','pause','cam','drop','use','arm','film','lamp','sonar','scan'].find(k=>{
      const b=ui.btn[k],r=b.getBoundingClientRect()
      if(!['cam','pause','map'].includes(k) && Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2)>r.width/2) return false
      return !b.hidden && !b.disabled && getComputedStyle(b).pointerEvents!=='none' &&
        getComputedStyle(b).visibility!=='hidden' && b.style.display!=='none' &&
        x>=r.left && x<r.right && y>=r.top && y<r.bottom
    })
  }
  Object.assign(sub,{ armGoal:new V(), hull:sub.o, posts:flora.chimneys, setView:noop, crack:{value:0}, now:0 })
  Object.assign(g, { trial:false, mode:'title', earlyOk:true, full:true, wall:0, shake:0, hbT:0, noise:0, expo:1,
    inp:new Input(ui), map, ship:new Object3D(), scene:new Object3D(), cam:new PerspectiveCamera(62,915/412,.08,320),
    camQ:new Quaternion(), sideS:1, sideT:0, altW:0, alt:0, armK:1, nrI:0, t:0, tz:-1, wet:0, fill:0,
    stN:0, sfN:0, one:[], mkp:[], rq:{}, ct:{}, sk:{}, pace:{ fresh:noop, skip:noop }, upright:noop,
    texs:{t:tex}, wreck:new Wreck(tex), flora, ocean:{update:()=>1}, halo:{pts:{},put:noop,px:{},glow:{}}, line:{update:noop},
    terrain:{...group(),update:noop}, fx:{update:noop,bubbles:noop,silt:noop}, hitF:(v,p)=>g.hit(v,p),
    addDot:noop, blip:noop, fade:(v,T)=>g.contacts.set(T,v-g.fdt), life:{whaleDist:{},sharkAt:new V(),shark0:new V(),schools:[{shift:new V()}], targets:[{on:true,id:'lanternfish',pos:new V(-92,-104,-246),r:1}], update:noop,
      squid:{o:new Object3D(),dist:{},show:noop,size:noop,lit:{u:{},k:{},p:[new V(),new V(),new V()],c:[new V(),new V(),new V()]}}, whale:{o:new Mesh(),dist:{}} } })
  for (const key of 'k1 k2 k3 k4 k5 k6 k7 cd fl nq fq sv sq gq home pv camP cineH altO lit'.split(' ')) g[key] = new V()
  Object.assign(g.snd,{stopVoice:noop,voice:()=>0})
  Object.assign(d,{ T:tex, R:rock, c2:null, flow:Dives.prototype.flow, run:0, said:new Set(), way:[],
    film:{on:false,q:0}, ice:{...group(),close:noop}, arch:new Arch(rock), relic:new RelicSite(tex,rock),
    more:{peng:{mesh:{}},update:noop,show:noop}, lift:group(), snow:{o:{}}, rope:{mesh:{}}, line:{mesh:{}},
    cage:group(), base:group(), rt:0, rq:[], hush:Dives.prototype.hush })
  for (const _ of d.build2(noop)) { /* build all collision data without compiling shaders */ }
  assert.ok(g.wreck.boxes.length && sub.posts.length && sub.balls.length && sub.solids.length >= 4)
  function visible() {
    const pin = map.gl.find(e => e.style.opacity === '1' && e.dataset.k === 'o') ?? map.gl[0]
    const [x,y] = pin.style.transform.match(/-?[0-9.]+/g).map(Number)
    return { ...screen, x, y, height:pin.dataset.a, home:pin.dataset.k === 's', range:parseInt(ui.mks[0].lastElementChild.textContent) }
  }
  g.inp.onClear = k => g.cancelHold(k)
  g.inp.onMove = () => { if(!g.helm?.action)d.c2?.cur?.interrupt?.('move') }
  g.inp.onPress = key => g.press(key)
  const contact = (pointerId,clientX,clientY) => ({pointerId,clientX,clientY,pointerType:'touch',preventDefault:noop})
  function act({dx,surge,lever,press,error},memory) {
    const z = ui.zone, l = ui.lever
    z.pointerup(contact(1))
    if (surge) {
      assert.equal(hit(210,300),undefined)
      z.pointerdown(contact(1,210,300))
      z.pointermove(contact(1,210,300-surge*52))
    }
    assert.equal(hit(540,170),undefined)
    z.pointerdown(contact(2,540,170))
    z.pointermove(contact(2,540+dx,170))
    z.pointerup(contact(2))
    assert.equal(hit(70,230.72-lever*74),undefined)
    l.pointerdown(contact(3,70,230.72-lever*74))
    l.pointerup(contact(3))
    if (press) {
      const b=ui.btn[press],r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
      assert.equal(hit(x,y),press)
      b.pointerdown(contact(4,x,y)); b.pointerup(contact(4,x,y))
      if (error) {
        assert.ok(press==='film' ? d.film.on : g.sonarT===0 && !d.c2.cur.readyPing)
        memory.received=true
      }
    }
  }
  return {g,d,screen,visible,act,hit,contact}
}

// Commands are sampled from the last displayed map pin, distance label and gesture.
// Every command (including a release) waits one full second before taking effect.
function pilot(view, run, memory) {
  const {x,y,height,home,range,hand,txt,ring} = view
  const turn = Math.atan2(x,-y), near = Math.hypot(x,y)
  let dx = clamp(turn * 190,-200,200)
  let surge = Math.abs(turn) > .65 ? 0 : near > 23 ? .85 + .03 * (run%4) : near > 9 ? .28 : 0
  let lever = home ? .85 : height === 'd' ? -.6 : height === 'u' ? .65 : 0
  let press = ''
  if (hand === 'lamp' || hand === 'film' || hand === 'sonar') press = hand
  if (ring || hand === 'lamp' || hand === 'sonar' || (hand && (txt === 'mid' || txt === 'rel'))) {
    dx = surge = lever = 0
  }
  const error = !home && range < 25 && !memory.error
  if (error) {
    memory.error = true
    press = run%2 ? 'film' : 'sonar'
  }
  if (memory.seconds === 10 + run) { dx = run%2 ? -160 : 160; lever = -lever }
  // A tap has already been sent against the previous frame of the same gesture.
  if (memory.last === press) press = ''
  memory.last = press
  return {dx, surge, lever, press, error}
}

test('survey slow first-time pilots use only HUD, save, reload and replay', async t => {
  const initial = migrate({ v:1, rs:null, done:3, fin:{6:2,7:2,8:2,9:2}, ups:{hull:2}, tut:true })
  let read
  for (let run=0; run<=10; run++) {
    const {g,d,screen,visible,act} = await voyage(t)
    if (run < 10) read = storage(initial)
    g.s = migrate(read()); g.raw = JSON.stringify(read())
    g.dive(10)
    assert.equal(read().rs.m,10)
    let next, waiting
    const memory = {seconds:0}
    for (; memory.seconds < 520 && g.mode === 'dive'; memory.seconds++) {
      if (next) act(next,memory)
      for (let i = 0; i < 30 && g.mode === 'dive'; i++) { U.uTime.value = g.t; g.tick(1/30) }
      const view = visible()
      next = waiting; waiting = pilot(view,run,memory)
    }
    t.diagnostic('survey ' + (run === 10 ? 'reload' : run+1) + ' seconds=' + d.time.toFixed(1) + ' stations=' + g.step + ' pts=' + read().pts + ' assisted=' + !!screen.help)
    assert.equal(g.mode,'done')
    const saved = migrate(read())
    assert.ok(memory.received && !screen.help)
    assert.equal(saved.fin[10],3)
    assert.equal(saved.rs,null)
    assert.equal(saved.pts,run === 10 ? 903 : 700)
    assert.equal(screen.result.pts,run === 10 ? 203 : 700)
    assert.ok(saved.ch[20] && saved.ch[21] && saved.best[10] <= d.time)
  }
})

test('survey gives each action time, validates the live ping and allows only a station reply on empty power', () => {
  const {g,d,echo,hints} = survey()
  g.s.fin[0] = 1
  g.sub.pos.copy(echo.at)
  g.sub.pos.x += 10
  for (let i=0; i<790; i++) echo.tick(.05)
  g.press('lamp')
  g.inp.lt = true
  echo.tick(1)
  assert.equal(g.step,0)
  g.inp.lt = false
  echo.tick(1)
  assert.equal(g.tries['echo:stop'],1)
  g.sonarT = 2.19
  echo.tick(2)
  g.sonarT += .02
  g.press('film')
  g.press('sonar')
  assert.equal(g.step,0)
  g.press('film')
  g.sonarT = 2.19
  echo.tick(.01)
  g.sonarT += .02
  g.press('sonar')
  assert.equal(g.step,0)
  echo.tick(3); g.sonarT = 3; g.press('sonar')
  assert.equal(g.step,1)
  g.pw = 0; g.sonarT = 3
  g.press('sonar')
  assert.equal(g.sonarT,3)
  g.sub.pos.copy(echo.at)
  echo.tick(3)
  g.tutorial(.05)
  assert.ok(hints.has('sonar'))
  g.press('sonar')
  assert.equal(g.step,2)
  assert.equal(g.pw,0)
  assert.equal(g.soft,true) // station feedback, no general sonar sweep
  assert.equal(d.c2.cur.manual,2)
  g.step = 5
  g.sub.pos.copy(g.ship.position); g.sub.pos.y = -6
  g.tutorial(.05)
  assert.ok(hints.has('lever'))
})

test('home requires confirmation and manual pause survives portal pause', t => {
  t.mock.timers.enable({apis:['setTimeout']})
  const h = new Hud()
  const a = { playState:'running', pause(){this.playState='paused'}, play(){this.playState='running'} }
  h.hud.getAnimations = h.root.getAnimations = () => [a]
  const g = game({ mode:'dive', hud:h, dv:{pz:{on:false,freeze:noop}}, rep:[], trial:true,
    inp:{clear:noop}, snd:{pause:noop}, dockState:()=>({big:{}}) })
  Object.assign(h,{ready:noop, paused:noop, sliders:noop, eco:noop})
  g.pause(true)
  assert.ok(!h.root.inert && a.playState==='paused')
  g.portal(true); g.portal(false)
  assert.equal(a.playState,'paused')
  let done = 0
  const panel=pauseFixture(t,h,{home:()=>done++})
  const b=panel.children[0].children[0]
  b.onclick()
  t.mock.timers.tick(1500)
  assert.equal(done,0)
  panel.children.at(-1).children[1].onclick()
  assert.equal(done,0)
  b.onclick()
  panel.children.at(-1).children[0].onclick()
  assert.equal(done,1)
  g.pause(false)
  assert.equal(a.playState,'running')
})

test('last finger release, lost capture and input clear interrupt vent immediately', () => {
  const h = new Hud(), i = new Input(h), b = h.btn.use
  const d = Object.create(Dives.prototype)
  i.enabled = true
  i.onUseEnd = () => d.releaseVent()
  for (const end of ['pointerup','pointercancel','lostpointercapture','clear']) {
    for (const pointerId of [1,2]) b.pointerdown({pointerId,preventDefault:noop})
    d.ventHold = .25
    b.pointerup({pointerId:1})
    assert.equal(d.ventHold,.25)
    if (end === 'clear') i.clear()
    else b[end]({pointerId:2})
    assert.equal(d.ventHold,0)
  }
})

test('silent voices are not fetched and preloads keep only eight voices', async t => {
  const { Sound } = await import('../src/audio.ts')
  let requests = 0
  t.mock.method(globalThis,'fetch',async () => { requests++; return {arrayBuffer:async()=>1} })
  const s = Object.assign(Object.create(Sound.prototype), { buf:{ping:1}, pending:new Map(), vol:{voice:0},
    lines:{m1a:2}, c:{decodeAudioData:async a=>a} })
  s.warm('v/m1a')
  assert.equal(requests,0)
  s.vol.voice=1
  for (let i=0; i<12; i++) await s.decode('v/'+i)
  assert.equal(Object.keys(s.buf).length,9)
  assert.ok(s.buf.ping && !s.buf['v/0'] && s.buf['v/11'])
})

test('ebaf144 active merge cannot replace a newer checkpoint or its tombstone on reload', async () => {
  const {a,read}=activeTabs()
  const old = read()
  await a.finish()
  for (const next of [null,{m:9,ck:'tow'}]) {
    if (next) {
      Object.assign(a,{mode:'dive',mission:9})
      Object.assign(a.s,{runId:'next',ck:next.ck})
      a.save()
    }
    // ebaf144 merges unknown fields from the latest save, forces its own active
    // rs/ck/got/giantEye, then increments the merged revision.
    const latest=read()
    const stale=legacyMerge(old,structuredClone(old),latest,true)
    assert.equal(stale.rs.m,10)
    localStorage.setItem('deep-sea-1', JSON.stringify({...stale,rev:latest.rev+1}))
    assert.deepEqual(migrate(read()).rs,next)
    a.refreshSave()
    assert.deepEqual(a.s.rs,next)
  }
})
for (const path of ['points','win','chapter','model']) test('production measurement isolation via '+path, async () => {
  const {a,read} = activeTabs(), before = read()
  const { measurement } = await import('../src/measure.ts')
  a.dv.c2.lv=[a.dv.c2.cur]
  a.sub.hull=new Object3D()
  a.sub.o.add(a.sub.hull)
  a.dive = m => { a.mission=m; a.save() }
  const g=measurement(a)
  assert.equal(g.s.pts,0)
  assert.ok(!a.trial)
  if (path==='points') g.s.pts=5000
  if (path==='win') g.win()
  if (path==='chapter') g.dv.c2.lv[0].g.dive(9)
  if (path==='model') g.sub.hull.parent.position.x+=3
  assert.equal(a.trial,true,path)
  a.bank(10); a.save()
  g.trial=false
  assert.equal(a.trial,true)
  assert.deepEqual(read(),before)
})

test('high refresh callbacks stay at 60 Hz and first stick cannot accidentally open the chart', async t => {
  const { Pace } = await import('../src/pace.ts')
  globalThis.location={ search:'' }
  t.after(()=>delete globalThis.location)
  for (const hz of [60,90,120,144,4735]) {
    const pace=new Pace(.62)
    let frames=0
    for(let i=0;i<hz*8;i++) if (pace.due(1000+i*1000/hz)) { frames++; pace.tune() }
    assert.ok(Math.abs(frames-480)<=1)
    assert.equal(pace.scale,1)
  }
  location.search='?uncap=1'
  const uncap=new Pace(.62)
  assert.ok(uncap.due(1) && uncap.due(1.1))
  const hud=new Hud(),g=game({hud,mode:'dive',tut:2,inp:{used:{}},dv:{pz:{}}})
  g.stage()
  assert.equal(hud.btn.map.hidden,true)
  g.press('map')
  assert.ok(!g.mapOn)
  g.tutNext(4)
  assert.equal(hud.btn.map.hidden,false)
})
test('survey repeated interruptions replay and assist only the current action', () => {
  const {g,echo}=survey()
  const i=g.inp=new Input(new Hud())
  i.hud.lever.querySelector=element
  i.enabled=true; i.onMove=()=>echo.interrupt('move')
  g.sub.pos.copy(echo.at)
  let replays=0
  g.hud.redo=()=>replays++
  for(let n=0;n<41;n++) echo.tick(1)
  assert.equal(g.sub.lamp,false)
  assert.equal(g.step,0)
  replays=0
  const tap={pointerId:1,clientX:150,clientY:220,pointerType:'touch'}
  for(let n=0;n<40;n++){
    echo.tick(1)
    i.hud.zone.pointerdown(tap)
    echo.tick(.1)
    i.hud.zone.pointerup(tap)
  }
  assert.ok(replays && echo.helped)
  assert.equal(g.step,0)
  echo.tick(3)
  assert.ok(echo.readyPing)
  g.press('lamp'); g.press('lamp'); g.press('sonar')
  assert.equal(g.step,0)
  echo.tick(3); g.sonarT=3
  i.hud.zone.pointerdown(tap); i.hud.zone.pointerup(tap)
  assert.ok(!echo.signal())
  echo.tick(3); g.press('sonar')
  assert.deepEqual([g.step,echo.manual],[1,0])
})
test('recovery and delayed settlement cannot both award the same run', async t => {
  const {a,read}=activeTabs()
  a.s.runId='run-a'; a.save()
  a.s.bits+=3; a.bank(11)
  const queue=[]
  Object.defineProperty(navigator,'locks',{configurable:true,value:{request(k,f){queue.push(f);return Promise.resolve()}}})
  t.after(()=>delete navigator.locks)
  document.hidden=true
  t.after(()=>delete document.hidden)
  let displayed
  a.hud.result=r=>displayed=r
  await a.finish(); a.leave()
  assert.equal(read().pts,0)
  const b=game({s:read(),raw:JSON.stringify(read()),mode:'load'})
  await b.recover()
  queue[1]()
  assert.deepEqual([read().pts,read().bits],[711,3])
  assert.equal(read().rs,null)
  queue[0]()
  assert.deepEqual([read().pts,read().bits],[711,3])
  assert.equal(read().payouts['run-a'].unseen,undefined)
  assert.equal(displayed.pts,711)
  assert.equal(localStorage.length,1)
})
test('daily score and repeat reward follow day and zone, day count remains unique',async () => {
  const {dayBest}=await import('../src/save.ts')
  const {a:g,read}=activeTabs()
  const key='20261227',d=g.dv
  g.mission=DAILY
  d.base={set:noop}
  delete g.dockState
  d.today=()=>({...d.day,goals:[],mul:1}); d.condTxt=()=>[]
  for(const [zone,tot,expected] of [['reef',500,500],['fall',300,800],['fall',250,850],['reef',400,930]]) {
    d.day={key,zone}; d.score=()=>({tot,g:'A',st:[]})
    g.mode='dive'; g.s.runId=zone+tot
    await g.finish()
    assert.equal(read().pts,expected)
    assert.equal(read().days,1)
    assert.equal(dayBest(migrate(read()),key,zone).s,zone==='fall'?300:500)
    assert.equal(g.dockState(0).day.best.s,zone==='fall'?300:500)
  }
})

test('survey emergency propulsion responds to the indicated forward gesture', async t => {
  const {g}=await voyage(t)
  storage(g.s)
  g.s.tut=true; g.s.fin[0]=1
  g.dive(10)
  g.fall=null; g.pw=0; g.inp.surge=1
  g.tick(1/30)
  assert.equal(g.ct.surge,1)
  assert.ok(g.sub.thrust>0)
  assert.equal(g.sub.motorK,.34)
  assert.equal(g.sub.powerK,0)
})
test('production phone scene commands keep all launches and isolate saves',async()=>{
  const {measurement}=await import('../src/measure.ts')
  const launches=[], g=game({ready:true,dive:(m,ck)=>launches.push([m,ck])})
  const read=storage(g.s), api=measurement(g)
  for(const m of [3,6,7,8,9]) api.go(m)
  api.s.lab.dodge=1; api.go(9,'tow')
  assert.deepEqual(launches,[[3,''],[6,''],[7,''],[8,''],[9,''],[9,'tow']])
  g.save()
  assert.deepEqual(read(),fresh())
})

test('sub-frame stick taps can trigger stop assistance but never submit a station', () => {
  const {g,echo}=survey()
  const i=g.inp=new Input(new Hud())
  i.hud.lever.querySelector=element
  i.enabled=true; i.onMove=()=>echo.interrupt('move')
  g.sub.pos.copy(echo.at); g.sub.lamp=false
  const tap={pointerId:2,clientX:120,clientY:210,pointerType:'touch'}
  for(let n=0;n<41;n++){
    echo.tick(1)
    i.hud.zone.pointerdown(tap); i.hud.zone.pointerup(tap)
  }
  for(let n=0;n<3;n++){
    i.hud.zone.pointerdown(tap); i.hud.zone.pointerup(tap)
    echo.tick(1)
  }
  assert.ok(echo.helped && echo.readyPing)
  assert.equal(g.step,0)
  assert.ok(echo.signal())
  assert.equal(echo.manual,0)
})
test('daily whale fall never inherits a previous lamp prompt',()=>{
  const {g,d}=survey()
  g.mission=DAILY; d.day={zone:'fall'}
  const l={dark:true,night:true,readyPing:true,exitFilm:true,settle:1}
  const c=Object.assign(Object.create(Ch2.prototype),{g,d,lv:[{idle:noop},l],wings:{size:noop,update:noop}})
  c.start('')
  assert.deepEqual([l.on,l.dark,l.night,l.readyPing,l.exitFilm,l.settle],[true,false,false,false,false,-1])
})
test('clear cancels both long holds, restart removes old photo animations',async()=>{
  const {School}=await import('../src/creatures.ts')
  const hud=new Hud(), inp=new Input(hud)
  const g=game({hud,inp,dropP:.8,armStk:1,arm:{prog:.9},sub:{grab:.6}})
  hud.drop=noop; inp.onClear=()=>g.cancelHold()
  inp.clear()
  assert.deepEqual([g.dropP,g.armStk,g.arm.prog,g.sub.grab],[0,0,0,0])
  let cancelled=0,removed=0
  const anim={onfinish:noop,oncancel:noop,cancel(){cancelled++}}
  hud.hud.querySelectorAll=sel=>sel==='.pho,.fl,.bk'?[{getAnimations:()=>[anim],remove(){removed++}}]:[]
  hud.pauseDive=noop; hud.fly='turtle'; g.shot=School.photo={}
  g.resetClimax()
  assert.deepEqual([cancelled,removed,anim.onfinish,anim.oncancel,hud.fly,g.shot,School.photo],[1,1,null,null,'',null,null])
})

test('first whale shark scan still needs a photo and points to the camera',()=>{
  const {g,d,hints}=survey()
  g.mission=3; g.step=1; g.scanT={id:'whaleshark'}
  g.got.add('whaleshark'); g.s.lab.film=2
  d.shots={}
  assert.equal(g.has('whaleshark'),false)
  g.tutorial(.05)
  assert.ok(hints.has('film'))
  d.shots.whaleshark=1
  assert.equal(g.has('whaleshark'),true)
})

test('01 sixgill cannot block the reef and a stalled response is abandoned',async t=>{
  const {Bank,EARLY}=await import('../src/tex.ts')
  assert.ok(!EARLY.includes('sixgill'))
  t.mock.timers.enable({apis:['setTimeout']})
  const bank=new Bank({},1)
  let calls=0,done=false
  t.mock.method(console,'error',noop)
  t.mock.method(globalThis,'fetch',(_,opts)=>new Promise((_,reject)=>{
    calls++
    if(calls===1) opts.signal.addEventListener('abort',()=>reject(new Error('timeout')))
    else reject(new TypeError('offline'))
  }))
  bank.load('sixgill').then(()=>done=true)
  for(let i=0;i<40&&!done;i++){t.mock.timers.tick(1000);await new Promise(r=>setImmediate(r))}
  assert.ok(done && calls>1 && calls<=4)
})
function queuedLocks(t){
  const q=[]
  Object.defineProperty(navigator,'locks',{configurable:true,value:{request(k,f){q.push(f);return Promise.resolve()}}})
  t.after(()=>delete navigator.locks)
  return q
}
test('02 ordinary writes wait for the settlement lock and merge inside it',async t=>{
  const {a,b,read}=activeTabs(),q=queuedLocks(t)
  a.bank(21);a.save()
  assert.equal(read().pts,0)
  await b.finish()
  q[1](); q[0]()
  assert.deepEqual([read().pts,read().fin[10],read().rev],[721,3,4])
})
test('03 missing Web Locks serializes recovery and payout in a readwrite transaction', async t=>{
  const {a,read}=activeTabs(), jobs=[]
  Object.defineProperty(navigator,'locks',{configurable:true,value:undefined})
  t.after(()=>delete navigator.locks)
  const db={transaction(name,mode){
    assert.equal(mode,'readwrite')
    const req={},tx={objectStore:()=>({get:()=>req})}
    jobs.push(()=>{req.onsuccess();tx.oncomplete?.()})
    return tx
  },close:noop}
  globalThis.indexedDB={open(){const req={result:db};queueMicrotask(()=>req.onsuccess());return req}}
  t.after(()=>delete globalThis.indexedDB)
  const paid=a.finish()
  const other=game({s:read(),raw:JSON.stringify(read()),mode:'load'}).recover()
  await new Promise(r=>setImmediate(r))
  assert.equal(read().pts,0)
  assert.equal(jobs.length,2)
  for(const run of jobs.reverse()) run()
  await Promise.all([paid,other])
  assert.equal(read().pts,700)
})
test('04 consumed pending receipt stays spent after 65 later payouts',async t=>{
  const {a,read}=activeTabs(),q=queuedLocks(t)
  let shown
  a.hud.result=r=>shown=r
  a.s.runId='old'
  await a.finish()
  const b=game({s:read(),raw:JSON.stringify(read()),mode:'load'})
  await b.recover();q[1]()
  const {award}=await import('../src/save.ts')
  for(let i=0;i<65;i++) award(b.s,{id:'later'+i,m:10,time:800,found:[],stars:[{ok:true}]})
  b.save();q[2]?.()
  const total=read().pts
  q[0]()
  assert.equal(read().pts,total)
  assert.equal(shown.pts,700)
})
test('07 measuring position, set membership and today leaves real saving enabled',async()=>{
  const {a,read}=activeTabs(),{measurement}=await import('../src/measure.ts')
  a.dv.today=()=>({zone:'reef'})
  const g=measurement(a)
  assert.deepEqual(g.sub.pos.toArray(),a.sub.pos.toArray())
  assert.equal(g.got.has('turtle'),false)
  assert.equal(g.dv.today().zone,'reef')
  assert.equal(a.trial,false)
  a.bank(20);await a.save()
  assert.equal(read().pts,20)
})
test('14 portal suspends pending recovery even after the lock arrives',async t=>{
  const {a,read}=activeTabs(),q=queuedLocks(t)
  await a.finish()
  const b=game({s:read(),raw:JSON.stringify(read()),mode:'load',inp:{clear:noop},snd:{pause:noop},hud:{freeze:noop}})
  await b.recover();b.portal(true);q[1]()
  assert.equal(read().pts,0)
  b.portal(false);await Promise.resolve();q[2]()
  assert.equal(read().pts,700)
})

test('start acknowledges immediately with no storage, scene or tutorial work before paint',t=>{
  const frames=[]
  globalThis.requestAnimationFrame=f=>frames.push(f)
  t.after(()=>delete globalThis.requestAnimationFrame)
  for(const rs of [null,{m:9,ck:'tow'}]){
    const calls=[],g=game({s:{...fresh(),rs},dive:(...args)=>calls.push(args)})
    g.hud.busy=v=>calls.push(v)
    g.snd.unlock=()=>calls.push('unlock')
    for (const k of ['save','stage','toShip','dock','refreshSave','render','prime']) g[k]=()=>assert.fail(k)
    g.begin();g.begin()
    assert.deepEqual(calls,[true,'unlock'])
    assert.equal(frames.length,1)
    frames.shift()()
    assert.equal(calls.length,2)
    frames.shift()()
    assert.deepEqual(calls[2],rs?[9,'tow']:[0])
  }
})

test('post uses only supported samples for the actual color format',async()=>{
  const {Post}=await import('../src/post.ts')
  const gl={R11F_G11F_B10F:1,RGBA8:2,getExtension:()=>true,
    getInternalformatParameter:(_,format)=>new Int32Array(format===1?[]:[4,2])}
  const p=new Post({getContext:()=>gl},4)
  assert.equal(p.rt.samples,0)
  gl.getExtension=()=>null
  p.aa(2)
  assert.equal(p.rt.samples,2)
})

test('play stays pending when the portal closes before the app returns',async t=>{
  const frames=[],raf=globalThis.requestAnimationFrame
  globalThis.requestAnimationFrame=f=>frames.push(f)
  t.after(()=>{globalThis.requestAnimationFrame=raf;CLOCK.freeze(false)})
  const calls=[],g=game({trial:true,inp:{clear:noop},dive:m=>calls.push(m)})
  g.hud.freeze=g.snd.pause=noop
  g.begin();frames.shift()()
  g.background(true);g.portal(true);frames.shift()()
  g.portal(false);await Promise.resolve()
  assert.deepEqual(calls,[])
  g.background(false);await Promise.resolve()
  assert.deepEqual(calls,[0])
})

test('cipher simulation 10/10 with 1.2 s reactions, six correct of ten inputs, reload at midpoint',async t=>{
  const old={v:1,done:3,fin:{6:2,7:2,8:2,9:2,10:1},ups:{hull:2},tut:true,pts:123,rs:null}
  for(let run=0;run<10;run++){
    const read=storage(old)
    let sim=await voyage(t)
    const start=()=>{
      const {g}=sim
      g.s=migrate(read()); g.raw=JSON.stringify(read())
      assert.ok(g.open(11));assert.equal(g.nova().name,'潮汐密碼')
      if(g.s.rs) g.depart()
      else g.nova().go()
      assert.equal(g.mission,11)
    }
    start()
    let attempts=0,elapsed=0,resumed=false
    for(;attempts<10;attempts++){
      const {g,screen,hit,contact}=sim
      const tick=n=>{for(let j=0;j<n;j++) {U.uTime.value=g.t;g.tick(1/30);elapsed++}}
      for(let i=0;i<180 && !screen.hand;i++)tick(1)
      const hand=screen.hand
      assert.ok(['lamp','sonar'].includes(hand) && screen.ring)
      if(!attempts) assert.ok(elapsed<300)
      tick(36)
      const correct=attempts===9 || (attempts*5+run)%9<5
      const k=correct ? hand : hand==='lamp'?'sonar':'lamp'
      const box=g.hud.btn[k].getBoundingClientRect(), x=box.left+box.width/2,y=box.top+box.height/2
      assert.equal(hit(x,y),k) // Node 只測狀態機，真實尺寸與命中由 touch6 驗證。
      const before=g.step
      g.hud.btn[k].pointerdown(contact(1,x,y));g.hud.btn[k].pointerup(contact(1,x,y))
      assert.equal(g.step,before+Number(correct))
      if(g.mode==='done')break
      tick(2)
      if(g.step===3 && !resumed){
        g.leave(); const stored=migrate(read())
        assert.equal(stored.rs.m,11);assert.match(stored.rs.ck,/^pulse:3:/)
        sim=await voyage(t);start();resumed=true
        assert.equal(sim.g.step,3);assert.ok(sim.d.time>0);assert.equal(sim.g.sub.lamp,true)
      }
    }
    const saved=migrate(read())
    assert.equal(attempts,9)
    assert.ok(resumed && !sim.screen.help)
    assert.equal(sim.g.mode,'done');assert.equal(saved.rs,null)
    assert.equal(saved.fin[11],2);assert.equal(saved.pts,803)
    assert.equal(saved.lab.pulse,1)
    t.diagnostic('cipher '+(run+1)+' 6/10 touches, '+(elapsed/30).toFixed(1)+'s, no assist')
  }
})
test('cipher rejects early input, replays, then assists without teaching or a manual star',async t=>{
  const {g,d}=await voyage(t)
  const read=storage(g.s)
  g.dive(11);g.press('lamp')
  assert.equal(g.step,0)
  assert.deepEqual(d.c2.cur.stars(),[true,true])
  let replays=0,timeouts=0,inStuck=false
  const stuck=g.stuck.bind(g)
  g.stuck=(...args)=>{inStuck=true;try{return stuck(...args)}finally{inStuck=false}}
  g.hud.redo=()=>{if(inStuck)replays++;else timeouts++}
  for(let i=0;i<19;i++)d.c2.cur.tick(1)
  assert.ok(timeouts>0);assert.equal(replays,0)
  d.c2.cur.tick(1)
  assert.equal(replays,1);assert.equal(g.step,0)
  for(let i=0;i<20;i++)d.c2.cur.tick(1)
  assert.equal(g.step,0);assert.equal(replays,2)
  d.c2.cur.tick(1)
  assert.equal(g.step,1);assert.equal(read().lab.pulse,undefined)
  assert.deepEqual(d.c2.cur.stars(),[false,false])
})
test('15 last cancelled pointer resets only its own hold',()=>{
  const {g}=survey(), h=new Hud(), i=new Input(h)
  g.inp=i;i.enabled=true;i.onClear=k=>g.cancelHold(k);g.hud.drop=noop
  g.arm={prog:.9};g.dropP=.9
  const press=(k,id)=>h.btn[k].pointerdown({pointerId:id,preventDefault:noop})
  press('arm',1);press('arm',2);press('drop',3)
  h.btn.arm.pointercancel({pointerId:1})
  assert.equal(g.arm.prog,.9)
  h.btn.arm.lostpointercapture({pointerId:2})
  assert.deepEqual([g.arm.prog,g.dropP],[0,.9])
  h.btn.drop.pointercancel({pointerId:3})
  assert.equal(g.dropP,0)
})
for(const key of ['lamp','film']) test('12 repeated sub-frame '+key+' interruptions teach the right button',()=>{
  const {g,echo,d}=survey()
  g.s.fin[0]=1;g.sub.pos.copy(echo.at);g.sub.lamp=false
  d.toggleFilm=()=>d.film.on=!d.film.on
  for(let i=0;i<42 && !echo.readyPing;i++){
    echo.tick(1)
    g.press(key);g.press(key)
  }
  echo.tick(3)
  assert.ok(g.tries['echo:'+key]>=40 && echo.helped && echo.readyPing)
  assert.equal(g.tries['echo:stop'],0)
  assert.ok(echo.signal());assert.equal(echo.manual,0)
})
test('21 failure really writes its checkpoint before a new game resumes the tow',async t=>{
  t.mock.timers.enable({apis:['setTimeout']})
  const {g}=await voyage(t)
  const read=storage(g.s)
  g.dive(9,'tow')
  const rev=read().rev
  g.o2=.001;g.systems(.05,200,{surge:0,sway:0})
  assert.equal(g.mode,'fail')
  g.s.music=.4;g.leave()
  assert.ok(read().rev>rev && read().music===.4)
  const {g:b,d}=await voyage(t)
  b.s=migrate(read());b.raw=JSON.stringify(read());b.depart()
  assert.deepEqual([b.mission,d.c2.tow,d.c2.cur.ph,b.step],[9,true,'tow',1])
  const origin=new V();d.c2.cur.T.at(2,origin)
  assert.ok(b.sub.pos.distanceTo(origin)<.01)
})
test('21 UI reticle stays unchecked after a whale shark scan',async t=>{
  const {g,d,screen}=await voyage(t)
  g.dive(10);g.fall=null;g.mission=3;g.step=1
  g.sub.reset(0,-22,0,0);g.cam.position.copy(g.sub.pos);g.cam.updateMatrixWorld()
  g.scanT={id:'whaleshark',pos:new V(0,-22,-7),r:2,on:true}
  g.hud.species=noop
  g.record('whaleshark');g.ui(.03,22)
  assert.match(screen.caption,/鯨鯊/);assert.doesNotMatch(screen.caption,/✓/)
  g.tutorial(.03);assert.equal(screen.hand,'film')
})

test('21 legacy merge feeds a higher same-zone score back to the new game',()=>{
  const base={...fresh(),rev:1,log:{day:{z:'reef',s:100,g:'C'}},byZone:{day:{reef:{z:'reef',s:100,g:'C'}}}}
  const mine={...base,log:{day:{z:'reef',s:300,g:'A'}}}
  const stale=legacyMerge(base,mine,{...base,rev:2},true)
  assert.equal(stale.byZone.day.reef.s,100)
  assert.equal(migrate(stale).byZone.day.reef.s,300)
})
test('21 real daily settlement after abandoning and reopening a dish',async()=>{
  const {a:g,read}=activeTabs()
  g.mission=DAILY;g.s.bits=3;g.save()
  const init=q=>{
    let finish
    q.mission=DAILY;q.inp.clear=noop
    Object.assign(q.dv,{day:{key:'20261227',zone:'stern'},base:{set:noop},shards:3,score:()=>({tot:50,g:'C',st:[]}),
      prep:()=>({complete:true,naturalWidth:1}),pz:{open(...args){finish = args[5]}}})
    q.dv.done()
    return finish
  }
  init(g);g.s.sfx=.35;g.leave()
  assert.deepEqual([read().bits,read().dish.length,read().sfx],[3,0,.35])
  const {g:b}=survey();Object.assign(b,{s:migrate(read()),raw:JSON.stringify(read()),trial:false})
  const complete=init(b);complete()
  const saved=migrate(read())
  assert.deepEqual([saved.bits,saved.dish.length,saved.pts,saved.rs],[6,1,50,null])
})

test('denied locking cannot hang results or pay outside a lock',async t=>{
  Object.defineProperty(navigator,'locks',{configurable:true,value:{request:()=>Promise.reject(Error('denied'))}})
  t.after(()=>delete navigator.locks)
  const {a,read}=activeTabs()
  let shown
  a.s.runId='denied'
  a.hud.result=r=>shown=r
  await a.finish()
  assert.equal(shown.pts,700)
  assert.equal(a.finishing,null)
  assert.equal(read().pts,0)
  assert.equal(localStorage.length,2)
})
test('short demonstrated steering is enough for the first dive and replay',()=>{
  const {g}=survey()
  g.hud.steerLength=36
  g.mission=0;g.tut=3;g.tutT=1;g.met=true;g.inp.used.look=35
  g.tutorial(.05);assert.equal(g.tut,3)
  g.inp.used.look=36;g.tutorial(.05);assert.equal(g.tut,5)
  g.rep=['steer'];g.repK='steer';g.inp.used.look=36
  g.repTick(.05);assert.deepEqual(g.rep,[])
})

test('newlevel2 screenshot steps reach all four states from a fresh isolated save',async t=>{
  const {measurement}=await import('../src/measure.ts')
  const {g}=await voyage(t)
  const script=JSON.parse(readFileSync(new URL('./newlevel2_steps.json',import.meta.url),'utf8'))
  g.s=fresh(); g.ready=true; g.snd.unlock=noop
  const read=storage(g.s),before=read(),api=measurement(g),shots=[]
  const wait=(resolve,ms)=>{
    for(let f=0;f<Math.ceil(ms*.03)&&g.mode==='dive';f++)g.tick(1/30)
    resolve()
  }
  for (const [op,arg] of script.do) {
    if(op==='js') await Function('window','setTimeout','return '+arg)({__game:api},wait)
    else if(op==='wait') wait(noop,arg)
    else if(op==='shot') shots.push([arg,g.step,g.mode])
    else assert.fail(op)
  }
  assert.deepEqual(shots,[['進關教學',0,'dive'],['遊玩中段',3,'dive'],['快完成',5,'dive'],['結算',6,'done']])
  assert.equal(g.trial,true); assert.deepEqual(read(),before)
})

test('storage denied without Web Locks still shows results and preserves the pending receipt',async t=>{
  const {a,read}=activeTabs()
  Object.defineProperty(navigator,'locks',{configurable:true,value:undefined})
  globalThis.indexedDB={open(){throw new Error('denied')}}
  t.after(()=>{delete navigator.locks;delete globalThis.indexedDB})
  let shown
  a.s.runId='denied'
  a.hud.result=r=>shown=r
  await a.finish()
  assert.equal(shown.pts,700)
  assert.equal(read().pts,0)
  assert.ok(localStorage.getItem('deep-sea-1:pending:'+a.s.runId))
})

function backToDock(g) {
  g.dv.dress=noop; g.hud.dock=noop; g.music=noop; g.dest=()=>({m:0})
  g.dock(0,'job')
}
test('R16 01 leaving an extended arm clears the button mask before cipher',async t=>{
  const {g}=await voyage(t)
  storage(g.s)
  g.dive(1,'wreck'); g.arm={prog:0}; g.hud.armMode(true)
  assert.ok(g.hud.hud.classList.contains('armon'))
  backToDock(g); g.dive(11); g.tick(.03)
  assert.equal(g.hud.hud.classList.contains('armon'),false)
})
test('R16 02 pre-cipher tab rebuilding the checkpoint cannot erase five answers',async t=>{
  const {g}=await voyage(t),read=storage(g.s)
  const ck='pulse:5:0:1:348:1'
  g.dive(11,ck)
  const old=read()
  // b9b55ff keeps unknown fields, clears unrecognized ck, then rebuilds checkpoint.
  const {resume}=await import('../src/save.ts')
  old.ck=old.rs.ck='';old.eco=true;old.rev++
  old.checkpoint=JSON.stringify(resume(old))
  assert.equal(migrate(structuredClone(old)).rs.ck,ck)
  old.runId='another';old.runRev++;old.checkpoint=JSON.stringify(resume(old))
  assert.equal(migrate(old).rs.ck,'')
})
test('R16 03 closing with a blocked save restores progress and settings on the next page',async t=>{
  const {g,d}=await voyage(t),read=storage(g.s)
  g.dive(11)
  Object.defineProperty(navigator,'locks',{configurable:true,value:{request:()=>new Promise(()=>{})}})
  t.after(()=>delete navigator.locks)
  d.c2.cipher.tick(1);g.press('lamp');g.s.music=.3;g.leave()
  assert.match(read().rs.ck,/^pulse:0:/)
  delete navigator.locks
  const b=game({mode:'load',raw:JSON.stringify(read()),s:migrate(read())})
  await b.recover()
  assert.match(read().rs.ck,/^pulse:1:0:0:/)
  assert.equal(b.s.music,.3);assert.equal(b.s.lab.pulse,1)
})
test('R16 04 both locks denied from launch still leave a redeemable receipt',async t=>{
  const {g}=await voyage(t),read=storage(g.s)
  Object.defineProperty(navigator,'locks',{configurable:true,value:undefined})
  t.after(()=>delete navigator.locks)
  g.dive(11,'pulse:5:0:0:100:1')
  assert.ok(g.storageBlocked)
  g.dv.c2.cipher.tick(1);g.press('sonar')
  assert.equal(read().pts,0)
  assert.ok(localStorage.getItem('deep-sea-1:pending:'+g.s.runId))
  delete navigator.locks
  const b=game({s:read(),raw:JSON.stringify(read())})
  await b.recover();await b.recover()
  assert.equal(read().pts,740)
})
for(const wrong of [true,false])test('R16 05 last code '+(wrong?'mistake':'timeout')+' survives docking',async t=>{
  const {g,d}=await voyage(t),read=storage(g.s)
  g.dive(11,'pulse:5:0:0:80:1')
  d.c2.cipher.tick(1)
  if(wrong)g.press('lamp');else d.c2.cipher.tick(4)
  assert.match(g.s.ck,/^pulse:5:0:1:/)
  d.time=15
  backToDock(g)
  assert.equal(read().rs.ck,'pulse:5:0:1:150:1')
  g.dive(11);d.c2.cipher.tick(1);g.press('sonar')
  assert.equal(read().fin[11],2)
})
test('R16 06 an undeletable receipt stays spent beyond the last 64 trips',async t=>{
  const {a,read}=activeTabs(),{award}=await import('../src/save.ts')
  a.s.runId='sticky'
  const remove=localStorage.removeItem
  localStorage.removeItem=k=>{if(k.endsWith(':sticky'))throw Error('busy');remove(k)}
  await a.finish()
  for(let i=0;i<66;i++)award(a.s,{id:'more'+i,m:10,time:800,found:[],stars:[{ok:true}]})
  await a.save()
  const pts=read().pts
  localStorage.removeItem=remove
  await game({s:read(),raw:JSON.stringify(read())}).recover()
  assert.equal(read().pts,pts)
  assert.equal(localStorage.getItem('deep-sea-1:pending:sticky'),null)
})
test('R16 07 unpausing defers departure until a real pending lock resolves',async t=>{
  const {g,d}=await voyage(t),read=storage(g.s)
  g.dive(11,'pulse:5:0:0:100:1')
  const jobs=[]
  Object.defineProperty(navigator,'locks',{configurable:true,value:{request:(_,f)=>new Promise(resolve=>jobs.push(()=>resolve(f())))}})
  t.after(()=>{delete navigator.locks;CLOCK.freeze(false)})
  d.c2.cipher.tick(1);g.press('sonar')
  const calls=[],b=game({mode:'load',s:read(),raw:JSON.stringify(read()),inp:{clear:noop},snd:{pause:noop},hud:{freeze:noop},
    dive:(m,ck)=>calls.push([m,ck]), dock:()=>calls.push('dock')})
  b.portal(true)
  const p=b.recover();jobs[1]();await p
  b.mode='title'; b.then=()=>b.depart();b.portal(false)
  await Promise.resolve()
  assert.deepEqual(calls,[])
  jobs[2]();await new Promise(r=>setImmediate(r))
  assert.deepEqual(calls,['dock']);assert.equal(read().rs,null)
})

test('R16 08/09 LED, hint and buttons change on the exact cue frames',async t=>{
  const {g,d,screen}=await voyage(t)
  storage(g.s);g.dive(11)
  function check(hand,led) {
    assert.equal(screen.hand,hand)
    assert.equal(g.hud.btn.lamp.classList.contains('no'),!hand)
    assert.equal(g.hud.btn.sonar.classList.contains('no'),!hand)
    assert.equal(g.hud.btn.sonar.classList.contains('hot'),hand==='sonar')
    const a=d.sens.led.instanceMatrix.array
    for(let i=0;i<6;i++)assert.equal(Math.hypot(...a.slice(i*16,i*16+3))>.1,i===led)
  }
  g.tick(.01);check('',-1)
  d.c2.cipher.beat=-.01;g.tick(.02);check('lamp',0)
  d.c2.cipher.beat=4.99;g.tick(.02);check('',-1)
  g.press('lamp');assert.equal(g.step,0)
  d.c2.cipher.beat=-.01;g.tick(.02);g.press('lamp')
  g.tick(.01);check('',-1)
  d.c2.cipher.beat=-.01;g.tick(.02);check('sonar',1)
})
test('R16 10 cipher chart has neither a waypoint handler nor a waypoint hint',async t=>{
  const {g}=await voyage(t)
  storage(g.s);g.dive(11)
  let cb
  g.map.open=(_,opts)=>cb=opts
  g.chart(true)
  assert.equal(cb.way,undefined);assert.equal(cb.hand(),false)
})
test('R16 13 only the original pause screen can reload after a successful quality save',async t=>{
  const {a}=activeTabs()
  let reloads=0,release
  globalThis.location={reload:()=>reloads++}
  t.after(()=>delete globalThis.location)
  a.paused=true;a.tier=1;a.hud.scr={}
  a.save=()=>new Promise(resolve=>release=resolve)
  for(const reason of ['failed','continued','reopened','held','ok']){
    const changing=a.switchQuality()
    a.paused=reason!=='continued';a.held=reason==='held'
    if(reason==='reopened')a.hud.scr={}
    release(reason!=='failed');await changing
    assert.equal(reloads,Number(reason==='ok'))
  }
})
test('R16 17 transient KTX2 failure uses a pixel and restores the same texture after close',async t=>{
  const {Bank}=await import('../src/tex.ts')
  t.mock.timers.enable({apis:['setTimeout']});t.mock.method(console,'error',noop)
  const frames=[],raf=globalThis.requestAnimationFrame
  globalThis.requestAnimationFrame=fn=>frames.push(fn)
  t.after(()=>{globalThis.requestAnimationFrame=raf})
  const sent=[],bank=new Bank({initTexture:q=>sent.push([q,q.image.width])},1),tex=bank.t.ice
  let calls=0,restored
  bank.onRestore=k=>restored=k
  bank.download=async()=>{if(++calls<=4)throw TypeError('offline');return new ArrayBuffer(1)}
  bank.mk=()=>({init:async()=>{},parse:(_,ok)=>ok({image:{width:32},mipmaps:[],format:1,type:2}),dispose:noop})
  const job=bank.load('ice')
  const step=async ms=>{await new Promise(r=>setImmediate(r));t.mock.timers.tick(ms)}
  for(const ms of [1000,2000,4000])await step(ms)
  assert.equal(await job,false);assert.ok(bank.fallback.has('ice'));assert.equal(bank.jobs.ice,undefined)
  assert.equal(tex.mipmaps[0].data.length,4)
  bank.put('ice');bank.close();await step(5000);await step(0)
  assert.deepEqual(sent,[[tex,1]])
  assert.equal(frames.length,1)
  frames.shift()()
  await step(0)
  assert.deepEqual(sent,[[tex,1],[tex,32]]);assert.equal(restored,'ice')
  assert.ok(!bank.fallback.has('ice'));assert.equal(await bank.load('ice'),true);assert.equal(calls,5)
})
test('R16 18 concurrent failed initializations replace one shared decoder once',async t=>{
  const {Bank}=await import('../src/tex.ts')
  const bank=new Bank({},1)
  let made=0,disposed=0
  bank.mk=()=>{const n=++made;return {init:async()=>{if(n===1)throw Error('wasm')},parse:(_,ok)=>ok('done'),dispose:()=>disposed++}}
  const both=await Promise.allSettled([bank.decode(),bank.decode()])
  assert.ok(both.every(r=>r.status==='rejected'))
  assert.equal(await bank.decode(),'done')
  assert.deepEqual([made,disposed],[2,1])
})
test('R16 19 first visible flora frame fills all sets, subsequent frames are paced',async t=>{
  const {g}=await voyage(t)
  storage(g.s);g.dive(11)
  const flags=[];g.flora.update=(...args)=>flags.push(args.at(-1))
  g.tick(.03);g.tick(.03)
  assert.deepEqual(flags,[true,false])
})

test('R16 04 two unlocked results do not include a previous uncommitted reward',async t=>{
  const {g,d}=await voyage(t),read=storage(g.s)
  Object.defineProperty(navigator,'locks',{configurable:true,value:undefined})
  t.after(()=>delete navigator.locks)
  for(let i=0;i<2;i++){
    g.dive(11,'pulse:5:0:0:100:1')
    d.c2.cipher.tick(1);g.press('sonar')
  }
  delete navigator.locks
  await game({s:read(),raw:JSON.stringify(read())}).recover()
  assert.equal(read().pts,957)
  await g.save()
  assert.equal(read().pts,957)
})
test('R16 03 a page can advance again after another page has recovered its draft',async t=>{
  const {g,d}=await voyage(t),read=storage(g.s)
  g.dive(11)
  const q=queuedLocks(t)
  d.c2.cipher.tick(1);g.press('lamp');g.leave()
  delete navigator.locks
  await game({s:read(),raw:JSON.stringify(read())}).recover()
  q[0]()
  d.c2.cipher.tick(1);g.press('sonar')
  assert.match(read().rs.ck,/^pulse:2:/)
})

test('R16 03 unfinished dive income survives a stalled lock exactly once',async t=>{
  const {a,read}=activeTabs()
  a.s.runId='collect';await a.save()
  const q=queuedLocks(t)
  a.bank(35);a.leave()
  delete navigator.locks
  await game({s:read(),raw:JSON.stringify(read())}).recover()
  assert.equal(read().pts,35)
  q[0]();assert.equal(read().pts,35)
  await a.finish();assert.equal(read().pts,735)
})
test('R16 03 draft cannot replace a newer run or its changed settings',async t=>{
  const {a,b,read}=activeTabs()
  queuedLocks(t)
  a.s.runId='stale';a.s.music=.2;a.leave()
  delete navigator.locks
  b.s.runId='new';b.s.music=.8;await b.save()
  await game({s:read(),raw:JSON.stringify(read())}).recover()
  assert.deepEqual([read().runId,read().music],['new',.8])
})
test('R16 12 selected location follows the ship while recommendation stays daily',()=>{
  const {a:g}=activeTabs()
  delete g.dockState
  g.s.rs=null;g.tab='job';g.dest=()=>({m:DAILY,cost:0})
  g.nextGoal=()=>({tab:'day'});g.dv.today=()=>({zone:'reef',key:'today',goals:[]});g.dv.condTxt=noop
  const s=g.dockState(3)
  assert.equal(s.current,3);assert.equal(s.next.tab,'day')
})


// R18. 實際 Game / Dives / Sub / SeaMap 與觸控回呼，只有繪圖、音訊和瀏覽器版面用替身。
async function launchSalvage(t,read) {
  const sim=await voyage(t), {g,d,screen}=sim
  Object.assign(g,{s:migrate(read()),raw:JSON.stringify(read()),ready:true,prime:noop})
  g.snd.bell=()=>screen.rings=(screen.rings??0)+1
  Object.assign(g.hud,{eco:noop,title:(_go,_book,_meet,_eco,nova)=>screen.nova=nova,
    result:(r,cb)=>{screen.result=r;screen.ok=cb.ok;screen.actions=cb},dock:(_s,cb)=>screen.dock=cb})
  d.dress=noop
  g.toTitle()
  return sim
}

for (const reaction of [6,23]) test('salvage old save → title → both dives, touch, reload, results and home, input every '+reaction+' ticks',async t=>{
  const {height}=await import('../src/height.ts')
  const old={v:1,done:3,fin:{6:1,7:2,8:1,9:3,10:1,11:2},ups:{hull:2},tut:true,pts:160,rs:null}
  const read=storage(old)
  let sim=await launchSalvage(t,read)
  assert.equal(sim.g.open(13),false)
  for(const m of [12,13]){
    assert.equal(sim.screen.nova.name,MISSIONS[m].name)
    sim.screen.nova.go()
    let resume=false, rock=false, release=-1, burst=false
    const dt=1/30
    for(let j=0;j<9300 && sim.g.mode==='dive';j++){
      const {g,contact}=sim, v=g.salvage,h=v.h
      if(j%reaction===0 && !h.finale){
        if (!v.arm.hidden && !v.arm.disabled) v.arm.onpointerdown(contact(9))
        else if(release>=0){
          const b=v.valves[release]
          if(b.className.includes('vent') || !h.held[release]){b.onpointerup(contact(release));release=-1}
        }else{
          const i=v.valves.findIndex(b=>!b.hidden && b.className.includes('lit'))
          if(i>=0){v.valves[i].onpointerdown(contact(i));release=i}
        }
      }
      U.uTime.value=g.t;g.tick(dt)
      rock ||= !!h.warning;burst ||= h.y>0
      const cam=g.cam.position
      assert.ok(cam.y>height(cam.x,cam.z))
      if(j%10===0 && !h.finale) {
        const p=v.mark.p.clone().project(g.cam)
        assert.ok(Math.abs(p.x)<.85 && Math.abs(p.y)<.99 && p.z<1, [m,j,p.x,p.y].join('/'))
        assert.ok(h.y-1.45 > height(v.spot.x,v.spot.z))
      }
      if(!resume && h.y>-h.depth*.55){
        g.leave(); const saved=migrate(read())
        assert.equal(saved.rs.m,m);assert.match(saved.rs.ck,/^lift:/)
        sim=await launchSalvage(t,read);sim.g.depart()
        assert.ok(Math.abs(sim.g.salvage.h.y-h.y)<.06)
        assert.equal(sim.g.salvage.h.held.some(Boolean),false)
        resume=true;release=-1
      }
    }
    const {g,screen}=sim, {h,root}=g.salvage
    t.diagnostic('salvage '+m+' '+h.time.toFixed(1)+' s, collisions '+h.hits+', flips '+h.flips)
    assert.equal(g.mode,'done');assert.ok(resume && burst && !h.assisted)
    assert.equal(rock,m===13);assert.equal(screen.rings??0,m===12?1:0)
    assert.ok(h.time>=(m===12?60:120) && h.time<=(m===12?180:300))
    assert.equal(read().lab.inflate,1);assert.equal(read().lab.clasp,1)
    assert.equal(read().rs,null);assert.equal(read().fin[11],2);assert.ok(read().fin[m]>=2)
    if(reaction===6)assert.equal(read().fin[m],3)
    assert.equal(screen.result.title,MISSIONS[m].name)
    screen.ok();assert.equal(g.mode,'dock');assert.equal(root.parent,null);assert.equal(g.salvage,null)
    g.back();assert.equal(g.mode,'title')
  }
})

test('salvage help, interrupted hold and wrong valve never teach; overpressure flips',async t=>{
  const read=storage(fresh()),{g,contact}=await launchSalvage(t,read)
  g.dive(12)
  const v=g.salvage,h=v.h
  for(let i=0;i<1080;i++)g.tick(1/30)
  assert.ok(h.help);assert.equal(h.attached,0)
  for(let i=0;i<2;i++){v.arm.onpointerdown(contact(1));for(let j=0;j<30;j++)g.tick(1/30)}
  v.valves[0].onpointerdown(contact(2))
  for(let i=0;i<44;i++)g.tick(1/30)
  g.dv.pz.freeze=noop;g.snd.pause=noop;g.hud.root.getAnimations=()=>[]
  t.after(()=>CLOCK.freeze(false))
  g.portal(true);v.valves[0].onpointerup(contact(2));g.portal(false)
  assert.equal(h.held[0],false)
  assert.equal(h.tested,0)
  for(let i=0;i<5;i++)v.valves[1].onpointerdown(contact(2))
  v.help.onclick()
  for(let i=0;i<3500&&g.mode==='dive';i++)g.tick(1/30)
  assert.equal(read().fin[12],1);assert.equal(read().lab.inflate,undefined)
  const {Hoist}=await import('../src/salvage.ts')
  const rig=new Hoist(true,'lift:3:3:3:4000:0:0:0:0:60:60:60')
  rig.press(2)
  for(let i=0;i<60;i++)rig.advance(1/30)
  assert.equal(rig.flips,1)
})

test('salvage production screenshot steps, trial never writes to player storage',async t=>{
  const {measurement}=await import('../src/measure.ts')
  const read=storage(fresh()),before=read(),{g}=await launchSalvage(t,read)
  const api=measurement(g),shots=[]
  const wait=(resolve,ms)=>{for(let i=0;i<Math.ceil(ms*.03)&&g.mode==='dive';i++)g.tick(1/30);resolve()}
  for(const [op,arg] of JSON.parse(readFileSync(new URL('./newlevel3_steps.json',import.meta.url),'utf8')).do){
    if(op==='js')await Function('window','setTimeout','return '+arg)({__game:api},wait)
    else if(op==='wait')wait(noop,arg)
    else if(op==='shot'){
      const v=g.salvage
      if(g.mode==='dive' && v.h.finale){
        assert.ok(v.spray.visible && v.spray.material.uniforms.age.value>1)
        assert.ok(Math.abs(v.load.rotation.x)>.02 && Math.abs(v.wake)>.004)
        assert.ok(g.expo<=.53 && g.cam.position.y>0)
      }
      shots.push([g.mission,g.mode,!!v.h.finale])
    }
  }
  assert.deepEqual(shots.map(x=>x[0]),[12,12,12,13,13,13,13])
  assert.ok(shots[2][2] && shots[5][2]);assert.equal(g.mode,'done')
  for(const [op,arg] of JSON.parse(readFileSync(new URL('./phone_add_prev.json',import.meta.url),'utf8')).do){
    if(op==='js' && /g\.go\(1[23],/.test(arg)) {
      assert.equal(await Function('window','setTimeout','return '+arg)({__game:api},wait),MISSIONS[g.mission].name)
      assert.equal(g.salvage.h.assisted,arg.includes("'haul'"))
    }
  }
  g.leave();assert.deepEqual(read(),before);assert.equal(localStorage.length,1)
})

test('salvage material bindings, bump projections, sealed ridges and camera clearance',async t=>{
  const {ShaderLib,Texture,Frustum,Matrix4,Raycaster}=await import('three')
  const {Bank}=await import('../src/tex.ts')
  const {measurement}=await import('../src/measure.ts')
  const {g}=await launchSalvage(t,storage(fresh())), api=measurement(g)
  g.texs=new Bank({},4)
  const tex=g.texs.t
  for(const key of ['sand','basalt','reef','coral','rust']){
    const bin=readFileSync(new URL('../public/tex/'+key+'.ktx2',import.meta.url))
    assert.equal(bin.toString('ascii',1,6),'KTX 2')
    assert.ok(bin.readUInt32LE(20)>=256)
  }
  const old=U.uCaus.value
  U.uCaus.value=new Texture()
  t.after(()=>{U.uCaus.value=old})
  for(const m of [12,13]){
    api.go(m,'rig')
    const v=g.salvage, {wall,foot,bands,stones}=v.reef, body=v.load.children[0], bag=v.bags[0]
    const shader={...ShaderLib.standard,uniforms:{}}
    wall.material.onBeforeCompile(shader)
    for(const [name,key,k] of [['tBas','basalt','.11'],['tSand','sand','.14'],['tReef','reef','.16']]){
      assert.equal(shader.uniforms[name].value,tex[key])
      assert.ok(shader.fragmentShader.includes(name+',vSeaP'+(key==='sand'?'.xz':'')+'*'+k))
    }
    assert.match(shader.fragmentShader,/normal=lumBump\(normal,-vViewPosition,gH,0.42\)/)
    assert.ok([foot,stones,...bands.map(b=>b.children[0])].every(o=>o.material===wall.material))
    const garden=bands[0].children[1]
    assert.equal(garden.material.map,tex.coral)
    assert.equal(v.spray.material.uniforms.uCaus.value,U.uCaus.value)
    if(m===13) {
      assert.equal(body.material.map,tex.rust)
      const {position:p,uv}=body.geometry.attributes
      assert.ok(Math.abs((uv.getY(0)-uv.getY(148))/(p.getX(0)-p.getX(148))-.12)<1e-6)
    } else {
      assert.ok(body.material.map.isDataTexture)
      const {position:p,normal:n}=body.geometry.attributes
      for(let i=0;i<49;i++) assert.ok(n.getZ(i*12+7)*p.getZ(i*12+7)+n.getX(i*12+7)*p.getX(i*12+7)>.8)
    }
    for(const o of [garden,body,bag]){
      assert.ok(o.material.map?.isTexture)
      const s={...ShaderLib.standard,uniforms:{}}
      o.material.onBeforeCompile(s)
      assert.ok(s.fragmentShader.includes('normal=lumBump(') && s.fragmentShader.includes('texture2D(map,vMapUv'))
    }
    const {index,attributes:{position,normal}}=wall.geometry, edges=new Map()
    for(let i=0;i<index.count;i++){
      const a=index.getX(i),b=index.getX(i%3===2?i-2:i+1),key=a*position.count+b
      assert.ok(!edges.has(key)); edges.set(key,true)
    }
    for(const key of edges.keys()) assert.ok(edges.has((key%position.count)*position.count+Math.floor(key/position.count)))
    for(let i=48;i<position.count-52;i++){
      const a=i%24*Math.PI/12
      assert.ok(normal.getX(i)*Math.cos(a)+normal.getZ(i)*Math.sin(a)>0)
    }
    const p=new V(), frustum=new Frustum(), matrix=new Matrix4(), ray=new Raycaster()
    let peak=0
    for(let y=-v.h.depth;y<=-6;y+=2){
      v.h.y=y; v.h.time+=.71; v.pose(0); g.camera(0,true); v.root.updateMatrixWorld()
      frustum.setFromProjectionMatrix(matrix.multiplyMatrices(g.cam.projectionMatrix,g.cam.matrixWorldInverse))
      const range=wall.geometry.drawRange
      for(const start of [range.start,range.start+range.count]){
        if(!start || start>=index.count) continue
        const first=index.getX(start)
        for(let j=0;j<48;j++) assert.ok(!frustum.containsPoint(p.fromBufferAttribute(position,first+j).applyMatrix4(wall.matrixWorld)),m+' cropped edge '+y)
      }
      assert.ok(frustum.containsPoint(v.spot))
      if(y===-v.h.depth || y%20===0){
        ray.set(g.cam.position,p.subVectors(v.spot,g.cam.position).normalize())
        ray.far=g.cam.position.distanceTo(v.spot)
        assert.equal(ray.intersectObjects([wall,foot,...bands.filter(b=>b.visible)]).length,0,'blocked load at '+y)
      }
      v.h.attached=v.h.tested=v.h.n
      let tris=0
      v.root.traverseVisible(o=>{if(o.isMesh) tris+=Math.min(o.geometry.drawRange.count,o.geometry.index.count)/3})
      peak=Math.max(peak,tris)
    }
    t.diagnostic('salvage '+m+' closed wall, peak visible mesh triangles before frustum culling '+peak)
  }
})

test('salvage fabric unfolds with normals, lights dim at surface and only local textures are freed',async t=>{
  const {measurement}=await import('../src/measure.ts')
  const {g}=await launchSalvage(t,storage(fresh()))
  measurement(g).go(13,'haul')
  const v=g.salvage, bag=v.bags[0], b=bag.geometry, s=new Sub(1)
  v.h.gas[0]=0; v.pose(0)
  assert.equal(bag.morphTargetInfluences[0],0)
  v.h.gas[0]=.78; v.pose(0)
  assert.equal(bag.morphTargetInfluences[0],1)
  const width=p=>Math.max(...Array.from({length:p.count},(_,i)=>p.getZ(i)))
  assert.ok(width(b.morphAttributes.position[0])>1.5*width(b.attributes.position))
  for(const n of [b.attributes.normal,b.morphAttributes.normal[0]]) for(let i=0;i<n.count;i++)
    assert.ok(Math.abs(new V().fromBufferAttribute(n,i).length()-1)<.001)
  s.lampK=1; s.lampRange=64; s.pos.y=-250; s.anim(.016,1.5)
  assert.ok(s.spot.intensity>0 && s.spot.intensity<3 && s.ledM.emissiveIntensity<1)
  s.pos.y=-.65; s.anim(.016,1.5)
  assert.equal(s.spot.intensity+s.ledM.emissiveIntensity+s.now,0)
  s.anim(.016); assert.equal(s.ledM.emissiveIntensity,9)
  let freed=0
  bag.material.map.addEventListener('dispose',()=>freed++)
  v.load.children[0].material.map.addEventListener('dispose',()=>assert.fail('shared rust disposed'))
  v.dispose(); assert.equal(freed,1)
})

test('R18 stalled IndexedDB after taking Web Lock still shows one settlement',async t=>{
  t.mock.timers.enable({apis:['setTimeout']})
  const {a,read}=activeTabs(),req={}
  a.s.runId='solo'
  let shown=0,closed=0
  a.hud.result=()=>shown++
  globalThis.indexedDB={open:()=>req}
  t.after(()=>delete globalThis.indexedDB)
  const done=a.finish()
  t.mock.timers.tick(5000)
  await new Promise(resolve=>setImmediate(resolve))
  assert.equal(shown,1)
  await done
  req.result={close:()=>closed++};req.onsuccess()
  assert.deepEqual([closed,shown,read().pts],[1,1,700])
})

test('R18 closing after resumed last answer before first write clears old progress on recovery',async t=>{
  const {g}=await voyage(t),read=storage(g.s)
  g.dive(11,'pulse:5:0:0:100:1')
  const b=await launchSalvage(t,read)
  Object.defineProperty(navigator,'locks',{configurable:true,value:{request:()=>new Promise(()=>{})}})
  t.after(()=>delete navigator.locks)
  b.g.depart();b.d.c2.cipher.tick(1);b.g.press('sonar')
  assert.ok(localStorage.getItem('deep-sea-1:pending:'+b.g.s.runId))
  delete navigator.locks
  const reopened=game({mode:'load',raw:JSON.stringify(read()),s:migrate(read())})
  await reopened.recover();await reopened.recover()
  assert.equal(read().pts,740)
  assert.equal(migrate(read()).rs,null)
})

test('R18 choosing the book while recovering cancels a deferred departure',async t=>{
  const {g}=await launchSalvage(t,storage({...fresh(),rs:{m:11,ck:'pulse:1:0:0:10:1'}}))
  g.sel=0;g.recovering=true;g.depart();g.book()
  g.recovering=false;await g.resumePortal()
  assert.deepEqual([g.mode,g.tab],['dock','book'])
})

test('R18 daily shelf requires the bell, places all objectives and keeps a separate score',async t=>{
  const {daily,dayKey}=await import('../src/daily.ts')
  const {dayBest}=await import('../src/save.ts')
  let day
  for(let i=1;i<=365;i++){
    const key=dayKey(new Date(2027,0,i))
    if(daily(key,2,()=>true).zone!=='bell')continue
    assert.notEqual(daily(key,2,m=>m!==12).zone,'bell')
    day=daily(key,2,()=>true);break
  }
  assert.ok(day)
  const {g,d}=await voyage(t)
  storage(g.s)
  d.today=()=>day
  d.more.beasts={oarfish:{}};d.more.put=noop
  g.dive(DAILY)
  assert.equal(d.sens.list.length,day.goals[0].n)
  assert.equal(g.dayLv(),1)
  assert.equal(g.sub.pos.x,-30)
  g.s.log[day.key]={z:'wreck',s:200,g:'B'}
  assert.equal(dayBest(g.s,day.key,'wreck').s,200)
  assert.equal(!!dayBest(g.s,day.key,'bell'),false)
})

test('R20 crowded bell shelf has all five sensors and the last one counts',async t=>{
  const {daily}=await import('../src/daily.ts')
  const {g,d}=await launchSalvage(t,storage(fresh()))
  d.today=()=>daily('20280627',2,()=>true)
  d.more.beasts={oarfish:{}};d.more.put=noop
  g.dive(DAILY)
  assert.equal(d.day.zone,'bell')
  assert.equal(d.sens.list.length,d.day.goals[0].n)
  for(const o of d.sens.list){
    g.sub.pos.copy(o.p)
    d.tick(1/30,g.cx)
  }
  assert.equal(d.picked,5)
  assert.ok(d.goalState()[0].ok)
})

test('R20 interrupted valve can pass on the first demonstrated release',async t=>{
  const {g,contact}=await launchSalvage(t,storage(fresh()))
  g.dive(12,'lift:2:2:0:1680:20:0:0:0:0:0')
  const v=g.salvage, b=v.valves[0]
  b.onpointerdown(contact(1))
  for(let i=0;i<39;i++)g.tick(1/30)
  g.inp.clear()
  assert.equal(v.h.tested,0)
  b.onpointerdown(contact(2))
  for(let i=0;i<60;i++){
    g.tick(1/30)
    if(b.className.includes('vent'))break
  }
  assert.match(b.className,/vent/)
  b.onpointerup(contact(2))
  assert.equal(v.h.tested,1)
  assert.equal(g.s.lab.inflate,undefined)
})

test('R20 reopening during breach keeps the time star and a single payout',async t=>{
  const read=storage(fresh()), {g}=await launchSalvage(t,read)
  g.dive(12,'lift:2:2:2:60:1000:0:0:0:65:65')
  for(let i=0;i<90;i++)g.tick(1/30)
  assert.ok(g.salvage.h.finale>2.9)
  g.leave()
  const {g:next}=await launchSalvage(t,read)
  next.depart()
  for(let i=0;i<150 && next.mode==='dive';i++)next.tick(1/30)
  assert.equal(next.mode,'done')
  await next.recover()
  assert.equal(read().fin[12],3)
  assert.equal(read().pts,MISSIONS[12].reward+120)
  assert.equal(read().rs,null)
})

test('R20 no Web Locks and stalled IDB still allow results and later recovery',async t=>{
  t.mock.timers.enable({apis:['setTimeout']})
  const {a,read}=activeTabs(), req={}
  a.s.runId='last'
  let shown=0
  a.hud.result=()=>shown++
  Object.defineProperty(navigator,'locks',{configurable:true,value:undefined})
  globalThis.indexedDB={open:()=>req}
  t.after(()=>{delete navigator.locks;delete globalThis.indexedDB})
  const done=a.finish()
  t.mock.timers.tick(5000)
  await new Promise(resolve=>setImmediate(resolve))
  assert.equal(shown,1)
  await done
  assert.equal(read().pts,0)
  delete navigator.locks; delete globalThis.indexedDB
  const next=game({mode:'load',raw:JSON.stringify(read()),s:migrate(read())})
  await next.recover(); await next.recover()
  assert.equal(read().pts,700)
})

test('R20 manual restart exits assistance after backgrounding; five trips free local resources',async t=>{
  const read=storage({...fresh(),done:3,fin:{6:3,7:3,8:3,9:3,10:3,11:3,12:3,13:3},tut:true})
  const {g,d,contact}=await launchSalvage(t,read)
  const initial=g.scene.children.length, live=new Set()
  function track(v){
    const resources=new Set(v.maps)
    v.root.traverse(o=>{if(o.isMesh){resources.add(o.geometry);resources.add(o.material)}})
    for(const r of resources){
      live.add(r)
      r.addEventListener('dispose',()=>assert.ok(live.delete(r)))
    }
  }
  let menu
  Object.assign(g.hud,{paused:cb=>menu=cb,sliders:noop})
  d.pz.freeze=g.snd.pause=noop;g.hud.root.getAnimations=()=>[]
  t.after(()=>CLOCK.freeze(false))
  for(const m of [12,13,12,13,12]){
    g.dive(m)
    track(g.salvage)
    if(m===12){
      g.salvage.h.advance(36)
      g.salvage.help.onclick()
      g.press('pause');g.portal(true);g.portal(false)
      assert.ok(g.paused)
      menu.again()
      assert.equal(g.salvage.h.assisted,false)
      assert.equal(live.size,0)
      track(g.salvage)
    }
    g.salvage.arm.onpointerdown(contact(1))
    for(let i=0;i<30;i++)g.tick(1/30)
    assert.equal(g.salvage.h.attached,1)
    g.press('pause');menu.home()
    assert.equal(g.scene.children.length,initial)
    assert.equal(live.size,0)
    assert.equal(g.objs.length,0)
    assert.ok(!g.hud.hud.classList.contains('salvaging'))
    g.back()
  }
  g.depart()
  assert.equal(g.salvage.h.attached,1)
  g.dock(); g.dive(11)
  assert.equal(g.salvage,null)
  assert.ok(d.c2.cipher)
  assert.equal(read().fin[13],3)
})

async function polarTrip(t,read){
  const sim=await launchSalvage(t,read)
  const {REGS}=await import('../src/map.ts')
  Object.assign(sim.g.map,{R:REGS,le:[element(),element()]})
  return sim
}
function polarTouch(sim,a,r=1){
  const v=sim.g.floe
  return sim.contact(17,VP.w/2+v.r*r*Math.sin(a),VP.h/2-v.r*r*Math.cos(a))
}
for(const width of [522,915])test('polar title → stick → trace → reload → both results and home '+width,async t=>{
  const prev={...VP}
  VP.w=width; VP.h=width===522?320:412
  t.after(()=>Object.assign(VP,prev))
  const read=storage({v:1,done:3,fin:{6:3,7:2,8:1,9:2,10:2,11:1,12:3,13:2},ups:{hull:2},pts:820,tut:true,rs:null})
  let sim=await polarTrip(t,read)
  assert.ok(!sim.g.open(15));assert.equal(sim.g.s.lab.melt,undefined)
  for(const m of [14,15]){
    assert.equal(sim.screen.nova.name,MISSIONS[m].name)
    sim.screen.nova.go()
    let reload=false,wet=false,loops=0,prev=-1,angle=0
    const dir=width===522?-1:1
    for(let j=0;j<9000&&sim.g.mode==='dive';j++){
      const {g,contact}=sim, v=g.floe,h=v.h, zone=g.hud.zone
      g.cam.aspect=VP.w/VP.h
      if(!h.cutting && j%9===0){
        const a=Math.atan2(h.dx*.7,h.dz)
        zone.pointerup(contact(1))
        zone.pointerdown(contact(1,112,239))
        zone.pointermove(contact(1,112+Math.sin(a)*48,239-Math.cos(a)*48))
      }
      if(h.cutting && !h.opening && !v.pad.hidden){
        if(prev!==h.index){
          prev=h.index; angle=h.angle
          v.pad.onpointerdown(polarTouch(sim,angle))
          assert.equal(v.owner,17)
        }else{
          angle+=dir*.043
          v.pad.onpointermove(polarTouch(sim,angle))
          if(h.opening)loops++
        }
        if(!reload && Math.abs(h.arc)>2.1 && !h.opening){
          g.leave();const before=migrate(read())
          assert.equal(before.rs.m,m);assert.match(before.rs.ck,/^ice:/)
          if(m===14)assert.equal(before.lab.melt,undefined)
          sim=await polarTrip(t,read);sim.g.depart()
          assert.ok(Math.abs(sim.g.floe.h.arc-h.arc)<.002)
          assert.equal(sim.g.floe.owner,-1)
          prev=-1;reload=true;continue
        }
      }
      g.tick(1/30)
      if(h.cutting&&!h.opening&&Math.abs(h.arc)>1.8) {
        const p=v.lamp.clone().project(g.cam)
        assert.ok(Math.hypot(p.x*VP.w/2-v.r*Math.sin(h.angle),p.y*VP.h/2-v.r*Math.cos(h.angle))<4)
      }
      if(h.final&&h.opening>5)wet ||= g.cam.position.y>0 && v.scene.sky.visible
    }
    const {g,screen}=sim,{h,scene}=g.floe
    t.diagnostic('polar '+m+' '+h.time.toFixed(1)+'s / '+loops+' holes / minimum '+h.minimum.toFixed(1))
    assert.equal(g.mode,'done',h.checkpoint());assert.ok(reload&&wet);assert.equal(loops,m===14?1:6)
    assert.ok(h.time>=(m===14?60:120)&&h.time<=(m===14?180:300))
    assert.equal(read().lab.melt,1);assert.equal(read().fin[m],3)
    assert.equal(read().rs,null);assert.equal(read().fin[13],2)
    assert.equal(screen.result.title,MISSIONS[m].name)
    screen.ok();assert.equal(g.floe,null);assert.equal(scene.root.parent,null)
    g.back();assert.equal(g.mode,'title')
  }
})
test('polar idle, fast swipe, portal cancellation and assistance never teach',async t=>{
  const read=storage(fresh()),sim=await polarTrip(t,read),{g,d}=sim
  d.pz.freeze=g.snd.pause=noop;g.hud.root.getAnimations=()=>[]
  t.after(()=>CLOCK.freeze(false))
  g.dive(15);g.tick(.033);const v=g.floe,h=v.h
  v.pad.onpointerdown(polarTouch(sim,0));v.pad.onpointermove(polarTouch(sim,1))
  assert.equal(h.arc,0);assert.equal(v.owner,-1)
  v.pad.onpointerdown(polarTouch(sim,0));g.portal(true)
  v.pad.onpointermove(polarTouch(sim,.12))
  assert.equal(h.arc,0);assert.equal(v.owner,-1)
  g.portal(false)
  for(let i=0;i<790;i++)g.tick(1/30)
  assert.ok(!v.finger.hidden&&h.help&&!h.opening)
  v.help.onclick();assert.ok(h.opening&&h.assisted)
  assert.deepEqual(h.stars(),[false,false]);assert.equal(read().lab.melt,undefined)
  for(let i=0;i<1350;i++)g.tick(1/30)
  assert.equal(h.index,1);assert.ok(h.retry);assert.equal(h.minimum,0)
})
test('polar production hooks run both JSON scripts, clean up every view and never save',async t=>{
  const {measurement}=await import('../src/measure.ts')
  const read=storage(fresh()),before=read(),{g}=await polarTrip(t,read),api=measurement(g)
  const wait=(r,ms)=>{for(let i=0;i<Math.ceil(ms*.03)&&g.mode==='dive';i++)g.tick(1/30);r()}
  for(const name of ['phone_add_prev','newlevel4_steps']){
    for(const [op,arg] of JSON.parse(readFileSync(new URL('./'+name+'.json',import.meta.url),'utf8')).do){
      if(op==='js'){
        if(name==='phone_add_prev'&&!/g\.go\(1[45],/.test(arg))continue
        const last=g.floe?.scene.root
        assert.equal(await Function('window','setTimeout','return '+arg)({__game:api},wait),MISSIONS[g.mission].name)
        if(last)assert.equal(last.parent,null)
        if(arg.includes("'light'"))assert.ok(g.floe.h.opening)
        if(arg.includes("'cut'"))assert.ok(g.floe.h.cutting&&!g.floe.h.opening)
      }else if(op==='wait')wait(noop,arg)
      else if(op==='shot'&&arg==='破冰換氣')assert.ok(g.floe.scene.plumes.visible && g.cam.position.y>0)
    }
  }
  assert.equal(g.mode,'done');g.leave();assert.deepEqual(read(),before)
})

test('polar daily runs actual route, restores raised ice and awards the permanent photo',async t=>{
  const {daily,dayKey}=await import('../src/daily.ts')
  let d0
  for(let i=1;i<=365;i++){
    const key=dayKey(new Date(2027,0,i))
    const q=daily(key,2,()=>true)
    if(q.zone!=='floe')continue
    assert.notEqual(daily(key,2,m=>m!==14).zone,'floe')
    d0=q;break
  }
  assert.ok(d0)
  const read=storage({...fresh(),ups:{...fresh().ups,hull:2},fin:{14:1}})
  const launch=async()=>{
    const sim=await polarTrip(t,read)
    sim.d.today=()=>d0
    sim.g.fx.sparks=noop
    sim.d.base.set=noop
    sim.g.dive(DAILY)
    return sim
  }
  let sim=await launch(),reloaded=false
  assert.equal(sim.g.floe.h.points.length,d0.goals[0].n)
  for(let j=0;j<5600&&sim.g.mode==='dive';j++){
    const {g,contact}=sim,v=g.floe,h=v.h
    if(!h.cutting&&j%10===0){
      const a=Math.atan2(h.dx*.7,h.dz),z=g.hud.zone
      z.pointerup(contact(1));z.pointerdown(contact(1,112,240))
      z.pointermove(contact(1,112+Math.sin(a)*48,240-Math.cos(a)*48))
    }
    if(h.cutting&&!h.opening){
      if(v.owner<0)v.pad.onpointerdown(polarTouch(sim,h.angle))
      else v.pad.onpointermove(polarTouch(sim,h.angle+.045))
    }
    if(!reloaded&&h.opening>2.5){
      g.leave();sim=await launch();reloaded=true
      assert.ok(Math.abs(sim.g.floe.h.opening-h.opening)<.01)
      continue
    }
    g.tick(1/30)
  }
  assert.ok(reloaded);assert.equal(sim.g.mode,'done')
  assert.equal(read().log[d0.key].z,'floe')
  assert.equal(read().atlas.floe,4);assert.equal(sim.screen.result.grade,'S')
  assert.equal(read().rs,null)
  sim.screen.ok();assert.equal(sim.g.floe,null)
})

test('polar cut and finale have a clear view, ice thickness, material bindings and an open channel',async t=>{
  const {ShaderLib,Raycaster}=await import('three')
  const {Bank}=await import('../src/tex.ts')
  const {measurement}=await import('../src/measure.ts')
  const {g}=await polarTrip(t,storage(fresh()))
  g.texs=new Bank({},4)
  const api=measurement(g)
  for(const m of [14,15]){
    api.go(m,'cut');g.tick(1/30)
    const {h,scene}=g.floe,[x,z]=h.target, shell=scene.plugs.at(-1).children[0]
    const shader={...ShaderLib.standard,uniforms:{}}
    shell.material.onBeforeCompile(shader)
    assert.equal(shell.material.map,g.texs.t.ice)
    assert.equal(shader.uniforms.drift.value,g.texs.t.glacier)
    assert.match(shader.fragmentShader,/normal=lumBump\(normal,-vViewPosition,gH,0.65\)/)
    scene.root.updateMatrixWorld()
    const ray=new Raycaster(),ice=[]
    scene.root.traverse(o=>{if(o.material===shell.material)ice.push(o)})
    const through=(offset)=>{
      ray.set(new V(x+.15,-18,z+offset),new V(0,1,0))
      return ray.intersectObjects(ice,false)
    }
    let hits=through(.1)
    assert.ok(hits.length>=2&&hits.at(-1).distance-hits[0].distance>1.45)
    assert.ok(through(-8).length>=2)
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16,p=new V(x+4.9*Math.sin(a),-1.55,z+4.9*Math.cos(a))
      ray.set(g.cam.position,p.sub(g.cam.position).normalize())
      assert.equal(ray.intersectObjects(scene.whales,false).length,0)
    }
    h.opening=9.8;g.tick(1/30);scene.root.updateMatrixWorld()
    assert.equal(through(.1).length,0)
    assert.equal(through(-8).length,0)
    assert.ok(scene.whales.every(w=>w.position.z<z-7))
    let disposed=0
    shell.material.addEventListener('dispose',()=>disposed++)
    shell.geometry.addEventListener('dispose',()=>disposed++)
    g.dock();assert.equal(disposed,2)
  }
})

test('school batches trigonometry and reappears on the first visible frame',async()=>{
  const {School}=await import('../src/creatures.ts')
  const {BufferGeometry,MeshBasicMaterial}=await import('three')
  const n=136,s=new School('fusilier',new BufferGeometry(),new MeshBasicMaterial(),n,
    (_t,v)=>v.set(0,-3,0),new V(1,1,1),2,.42,0,new BufferGeometry())
  const ctx={cam:new V(0,-3,105),sub:new V(0,-3,110),subV:new V(),dir:new V(0,0,-1),t:20}
  s.update(.033,ctx)
  assert.equal(s.mesh.count+s.low.count,0)
  ctx.cam.z=94
  s.update(.005,ctx)
  assert.ok(s.mesh.visible);assert.equal(s.low.count,n)
  for(let i=0;i<n;i++){
    const b=i*6,p=s.phases,t=ctx.t*.4
    assert.ok(Math.abs(Math.cos((t+i)*.9)-p[b+4]*Math.cos(t*.9)-p[b+5]*Math.sin(t*.9))<1e-12)
    assert.ok(Math.abs(Math.sin((t+i)*1.3)-p[b+2]*Math.cos(t*1.3)-p[b+3]*Math.sin(t*1.3))<1e-12)
  }
})

test('polar rubbing a short arc, a missing segment or repeated jumps never close the seam',async()=>{
  const {Passage}=await import('../src/floe.ts')
  const h=new Passage(15)
  assert.ok(h.touch(0,1,true))
  for(let i=0;i<500;i++){h.advance(1/60,0,0);h.touch(i%2?.025:0,1)}
  assert.ok(h.arc<.03&&!h.opening)
  for(let i=0;i<5;i++){
    h.advance(.04,0,0)
    assert.ok(h.touch(h.angle,1,true));h.touch(h.angle+.012,1)
    assert.equal(h.touch(h.angle+.93,1),false)
  }
  assert.ok(h.showing&&h.help&&!h.opening)
  h.assist()
  assert.ok(h.opening&&h.assisted)
  const q=new Passage(15,h.checkpoint())
  assert.ok(q.opening&&q.assisted);assert.deepEqual(q.stars(),[false,false])
})

test('ride migration keeps turtle stars and opens both new play destinations in order',()=>{
  const old={v:1,done:3,tut:true,pts:923,ups:{hull:2},rs:null,fin:Object.fromEntries(Array.from({length:17},(_,i)=>[i,3])),
    lab:{snip:2,flare:1},leftHand:true,log:{20261226:{z:'moon',g:'S',s:850}}}
  const g=game({s:migrate(old)})
  assert.equal(g.nextName(),MISSIONS[17].name)
  assert.equal(g.s.fin[16],3);assert.ok(!g.s.fin[17]&&!g.s.lab.suction&&!g.s.lab.release)
  assert.ok(g.open(17)&&!g.open(18))
  g.s.fin[17]=1
  assert.equal(g.nextName(),MISSIONS[18].name)
  assert.equal(g.s.pts,923);assert.equal(g.s.lab.snip,2);assert.ok(g.s.leftHand)
  assert.equal(g.s.byZone['20261226'].moon.s,850)
})

test('ride checkpoints cannot cross missions or masquerade as a daily rescue',()=>{
  const ck='ride:17:0:3:620:0:2:524:0:1'
  const resume=(m,ck)=>migrate({...fresh(),rs:{m,ck}}).rs.ck
  assert.equal(resume(17,ck),ck)
  for(const m of [16,18,99])assert.equal(resume(m,ck),'')
  assert.equal(resume(99,ck.replace('17:0','99:0')),'')
  const today=ck.replace('17:0','99:20261229')
  assert.equal(resume(99,today),today)
})

test('novice mobile navigation, visible targets and level completion',async t=>{
  const {run}=await import('./novice.mjs')
  await run(t,{polarTrip,storage,element,noop,VP,fresh,MISSIONS,U})
})

test('embedded menu buttons, return origin and compact landscape layout',t=>{
  const make=tag=>({...element(),tag,children:[],append(...a){this.children.push(...a)},
    insertAdjacentHTML:noop,setAttribute(k,v){this[k]=v}})
  t.mock.method(document,'createElement',make)
  const h=new Hud(),prev=window.parent,url=globalThis.location,posts=[]
  t.after(()=>{
    if(prev===undefined)delete window.parent;else window.parent=prev
    if(url===undefined)delete globalThis.location;else globalThis.location=url
  })
  globalThis.location={origin:'https://test.invalid'}
  window.parent=window
  let entered=0
  const title=()=>h.title(()=>entered++,noop,null,null,null,'冰層之下・白鯨')
  title()
  assert.equal(h.scr.children.length,3)
  h.scr.children[1].children[0].onclick()
  assert.equal(entered,1)
  window.parent={postMessage:(...q)=>posts.push(q)}
  const css=readFileSync(new URL('../src/style.css',import.meta.url),'utf8')
  assert.match(css,/\.guided \.context\{[^}]*width:104px;height:104px/)
  assert.match(css,/\.title \.go\{height:96px;min-width:192px/)
  for(const [w,H] of [[640,300],[915,412]]){
    const bounds=(...items)=>{
      items.forEach(([x,y,l,h],i)=>{
        assert.ok(x>=20 && y>=20 && x+l<=w-20 && y+h<=H-20 && Math.min(l,h)>=56)
        assert.ok(x>=28||y+h<=H/2-29||y>=H/2+29)
        for(const [u,v,a,b] of items.slice(i+1))
          assert.ok(x+l<=u||u+a<=x||y+h<=v||v+b<=y)
      })
    }
    title()
    assert.match(h.scr.children[0].innerHTML,/白鯨/)
    const home=h.scr.children.at(-1)
    assert.equal(home['aria-label'],'主頁');home.onclick()
    bounds([40,H-130,192,96],[w-76,20,56,56],[w-144,20,56,56])
    h.paused({camera:noop,aid:noop,swap:noop},make('div'),0,h.eco(false,noop))
    const row=h.scr.children[0].children,dx=56+w*.01
    assert.equal(row.length,9);row.at(-1).onclick()
    bounds(...row.map((_,i)=>[w/2-28+(i-4)*dx,20,56,56]),[w/2-110,100,220,96],[w/2+130,116,64,64],[w/2-245,H-76,490,56])
    h.result({title:'冰層之下・白鯨',sub:'2:10',stars:[],pts:120,next:'下一站'}, {ok:noop,again:noop,home:noop,next:noop})
    const controls=h.scr.children[0].children
    assert.equal(h.scr.className,'scr res')
    assert.deepEqual(controls.map(b=>b['aria-label']??b.innerHTML),['重玩','下一關','主頁'])
    assert.equal(h.scr.innerHTML.match(/<svg/g).length,3)
    bounds([w/2-156,H-90,56,56],[w/2-84,H-120,168,96],[w/2+100,H-90,56,56])
  }
  assert.deepEqual(posts,Array.from({length:4},()=>[{type:'portal-home'},location.origin]))
})

test('production opening files fit 4 MB and split KTX2 still transcodes',async t=>{
  const {readdirSync,statSync}=await import('node:fs')
  const {EARLY}=await import('../src/tex.ts')
  const {preview,smallMips}=await import('../src/mips.ts')
  const {START_SFX}=await import('../src/audio.ts')
  const {unpackGrid}=await import('../src/height.ts')
  const delta=Uint8Array.from(readFileSync('dist/bake/h.delta'))
  assert.deepEqual(Buffer.from(unpackGrid(delta.buffer)),grid)
  assert.throws(()=>unpackGrid(delta.buffer.slice(0,-1)))
  const files=['index.html','icon.png','img/z_title.webp','tex/caus.webp','bake/h.delta','audio/index.json',
    ...readdirSync('dist/assets').map(k=>'assets/'+k),
    ...EARLY.map(k=>'tex/'+k+(preview.includes(k)?'.low':'.ktx2')),
    ...START_SFX.map(k=>'audio/'+k+'.m4a'),
    ...['fusilier','angelfish','turtle','manta'].map(k=>'img/s_'+k+'.webp')]
  let total=0
  for(const k of files){
    const bytes=statSync('dist/'+k).size
    t.diagnostic(k+' '+bytes)
    total+=bytes
  }
  for(const q of [0,1,2]){
    const path='bake/f'+q+'.bin', bytes=statSync('dist/'+path).size
    t.diagnostic(path+' '+bytes+' total '+(total+bytes))
    assert.ok(total+bytes<=[3528959,3598015,3652147][q],'opening grew at q='+q)
    assert.ok(total+bytes<=4_000_000,'q='+q+' opening '+(total+bytes))
  }
  const js=readFileSync('dist/assets/'+readdirSync('dist/assets').find(k=>/^index-.*js$/.test(k)),'utf8')
  for(const token of ['__game','__daily','uncap','freshTrial','ds.control','.high','bake/h.delta','`low`'])assert.ok(js.includes(token),token)
  const basis='node_modules/three/examples/jsm/libs/basis/basis_transcoder.'
  const {createRequire}=await import('node:module')
  const init=Function('require','__dirname',readFileSync(basis+'js','utf8')+';return BASIS')(createRequire(import.meta.url),import.meta.dirname)
  const mod=await init({wasmBinary:readFileSync(basis+'wasm')})
  mod.initializeBasis()
  for(const k of preview){
    const lo=readFileSync('dist/tex/'+k+'.low'),hi=readFileSync('dist/tex/'+k+'.high')
    assert.deepEqual(Buffer.concat([lo,hi]),readFileSync('public/tex/'+k+'.ktx2'))
    const file=new mod.KTX2File(new Uint8Array(smallMips(Uint8Array.from(lo).buffer)))
    try{
      assert.equal(file.getWidth(),128,k)
      assert.equal(file.getLevels(),8,k)
      assert.ok(file.startTranscoding(),k)
      for(let i=0;i<8;i++){
        const out=new Uint8Array(file.getImageTranscodedSizeInBytes(i,0,0,1))
        assert.ok(file.transcodeImage(out,i,0,0,1,0,-1,-1),k+' mip '+i)
      }
    }finally{file.close();file.delete()}
  }
})

test('water preflight and actual dive use identical Three program keys',async t=>{
  const {WebGLPrograms}=await import('three/src/renderers/webgl/WebGLPrograms.js')
  const T=await import('three')
  for(const tier of [0,1,2]){
    const scene=new T.Scene(),cam=new T.PerspectiveCamera(),envWater=new T.Texture({height:1024})
    envWater.mapping=T.CubeUVReflectionMapping
    const sky=scene.environment=new T.Texture({height:512})
    sky.mapping=envWater.mapping
    const sun=new T.DirectionalLight(),spot=new T.SpotLight(),point=new T.PointLight()
    sun.castShadow=!!tier;spot.castShadow=tier===2
    const group=new T.Group(),geo=new T.BoxGeometry(),mat=new T.MeshStandardMaterial()
    const colored=new T.InstancedMesh(geo,mat,1),plain=new T.InstancedMesh(geo,mat,1)
    colored.setColorAt(0,new T.Color())
    group.add(new T.Mesh(geo,mat),plain,colored)
    scene.add(group,sun,spot,point)
    for(const l of [sun,spot,point])l.layers.enable(5)
    let target=null
    const r={getRenderTarget:()=>target,setRenderTarget:x=>target=x,outputColorSpace:T.SRGBColorSpace,
      toneMapping:T.ACESFilmicToneMapping,state:{buffers:{depth:{getReversed:()=>false}}},shadowMap:{enabled:!!tier,type:T.PCFShadowMap}}
    const P=WebGLPrograms(r,{get:t=>t},{has:()=>false},{precision:'highp'},null,{numPlanes:0,numIntersection:0})
    const keys=o=>{
      const lights=[]
      scene.traverseVisible(n=>{if(n.isLight&&n.layers.test(cam.layers))lights.push(n)})
      const state=new Proxy({directional:lights.filter(l=>l.isDirectionalLight),spot:lights.filter(l=>l.isSpotLight),
        point:lights.filter(l=>l.isPointLight),directionalShadowMap:sun.castShadow?[1]:[],spotShadowMap:spot.castShadow?[1]:[],
        numSpotLightShadowsWithMaps:0,numLightProbes:0},{get:(o,k)=>o[k]??[]})
      const p=P.getParameters(mat,state,lights.filter(l=>l.castShadow),scene,o,[])
      return P.getProgramCacheKey(p)
    }
    const g=game({r,scene,cam,ocean:{sun,envWater},post:tier?{rt:new T.WebGLRenderTarget(4,4)}:null})
    const warm=[],draw=[]
    r.compileAsync=async list=>list.traverse(o=>{if(o.isMesh)warm.push(keys(o))})
    r.render=()=>{
      const shadow=new Set()
      scene.traverseVisible(o=>{
        if(o.castShadow && o.isMesh && o.layers.test(cam.layers))
          shadow.add(o.isInstancedMesh ? o.instanceColor?'color':'plain' : 'mesh')
      })
      assert.deepEqual(shadow,new Set(['mesh','color','plain']))
      group.traverseVisible(o=>{if(o.isMesh&&o.layers.test(cam.layers))draw.push(keys(o))})
    }
    await g.compile1(group,async()=>{})
    g.prime([group],true)
    assert.equal(scene.environment,sky);assert.equal(target,null)
    scene.environment=envWater;target=g.post?.rt??null
    const live=group.children.map(keys)
    assert.equal(new Set(live).size,3)
    assert.deepEqual(warm,live);assert.deepEqual(draw,live)
    const differs=()=>assert.notEqual(keys(plain),live[1])
    scene.environment=sky;differs();sky.image.height=1024;assert.equal(keys(plain),live[1])
    spot.visible=false;differs();spot.visible=true
    scene.fog=new T.FogExp2();differs();scene.fog=null
    if(tier){target=null;differs()}
    t.diagnostic('q='+tier+' mesh, instance, instanceColor matched')
  }
})

test('rapid calls wait for the cover and keep only the latest dive and checkpoint',async t=>{
  const frames=[],calls=[]
  const g=game({mode:'dive',early:Promise.resolve(),earlyOk:true,full:true,inp:{clear:noop}})
  g.transition=()=>{g.curtain={};g.painting=true}
  const raf=globalThis.requestAnimationFrame
  globalThis.requestAnimationFrame=f=>frames.push(f)
  t.after(()=>{globalThis.requestAnimationFrame=raf})
  g.dive(3)
  frames.shift()()
  g.dive(6)
  g.dive(9,'tow')
  g.dive=(...args)=>calls.push(args)
  g.ring();await Promise.resolve()
  assert.deepEqual(calls,[])
  frames.shift()();await Promise.resolve()
  assert.deepEqual(calls,[[9,'tow']])
})

test('relic dives wait for the shared Drift reef to be built and primed',()=>{
  const g=game({dv:{up2:5,today:()=>({zone:'relic'})},jobs:[],texOk:{has:()=>true}})
  assert.ok(g.can(3))
  assert.ok(!g.can(4)&&!g.can(99))
  g.dv.up2=6
  g.jobs.push({at:[4,6,8]})
  assert.ok(!g.can(4)&&!g.can(99))
  g.jobs.pop()
  assert.ok(g.can(4)&&g.can(99))
})
