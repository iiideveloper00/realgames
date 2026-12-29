// 用正式成品核對量測入口。只讀 JS/CSS，不啟動瀏覽器或 WebGL。
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { runInNewContext } from 'node:vm'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const assets = readdirSync(new URL('../dist/assets/', import.meta.url))
const js = read('dist/assets/' + assets.find(f => /^main-.*\.js$/.test(f)))
const at = js.lastIndexOf('Object.defineProperty(window,"__game"')
assert.ok(at > 0 && js.includes('uncap=1') && js.includes('more(){') && js.includes('warmFlight(){'))
const game = js.slice(js.lastIndexOf('get sim()', at), at)
for (const k of ['sim', 'stage', 'start', 'set', 'toTitle', 'bot', 'step', 'manual', 'stats', 'ready', 'hud', 'save', 'turbo']) {
  assert.match(game, new RegExp('\\b' + k + '[:(,]'))
}
console.log('通過 正式版量測入口、stage.more、uncap')

// 只執行實際存檔函式和入口 getter，用記憶體模擬兩個分頁。
const source = read('src/main.ts')
const store = source.slice(source.indexOf('const store ='), source.indexOf("addEventListener('storage'"))
const getter = source.split('\n').find(s => s.startsWith("Object.defineProperty(window, '__game'"))
const run = (labMode = false) => {
  const mem = new Map()
  const ctx = { window: {}, GAME: {}, blocked:false, readFailed:false, warning:on=>ctx.warningOn=on, save: { mission: 1 }, SLOT: labMode ? 'lab' : 'player', LABS: labMode, lab: false, stale: false, last: null,
    document: { hasFocus: () => false }, read: k => mem.get(k) ?? null, localStorage: { setItem: (k, v) => mem.set(k, v) } }
  runInNewContext(store + '\n' + getter + '\nthis.put = store', ctx)
  ctx.put()
  assert.equal(JSON.parse(mem.get(ctx.SLOT)).mission, 1)
  return { ctx, mem }
}
for (const lab of [false, true]) {
  const { ctx, mem } = run(lab)
  assert.equal(ctx.window.__game, ctx.GAME)
  ctx.save.mission = 12
  ctx.put(); ctx.put()
  assert.equal(JSON.parse(mem.get(ctx.SLOT)).mission, lab ? 12 : 1)
  assert.equal(mem.has('player'), !lab)
}
const { ctx, mem } = run()
mem.set('player', '另一頁的進度')
ctx.put()
assert.ok(ctx.stale && mem.get('player') === '另一頁的進度')
{
  const {ctx,mem}=run()
  ctx.save.mission=2
  ctx.put()
  assert.equal(JSON.parse(mem.get('player-prev')).mission,1)
  ctx.blocked=true
  ctx.save.mission=3
  ctx.put()
  assert(ctx.warningOn && JSON.parse(mem.get('player')).mission===2)
  ctx.blocked=false
  const write=ctx.localStorage.setItem
  ctx.localStorage.setItem=()=>{throw Error('full')}
  ctx.put()
  assert(ctx.warningOn && JSON.parse(mem.get('player')).mission===2)
  ctx.localStorage.setItem=write
  ctx.put()
  assert(!ctx.warningOn && JSON.parse(mem.get('player')).mission===3)
}
console.log('通過 測試跳關隔離、lab 分槽、跨頁不覆蓋、備份與寫滿重試')

// 執行真正的訊息監聽器，錯誤來源不能暫停，背景喚醒也不能越過外層選單。
const lifecycle = source.slice(source.indexOf('function wake()'), source.indexOf('const veiled =')).replace('on: boolean', 'on')
let resets = 0, listener, holds = 0, frozen = false
const state = { window: {top:{}}, parent:{}, location:{origin:'https://local.test'}, nativePaused:false, contextLost:false, paused: true, stale: false, still: 0, traceFrame: 90,
  addEventListener(name,fn) { if (name === 'message') listener = fn },
  document: { hidden: false, documentElement: { classList: { toggle() {} } } },
  clock: { reset: () => resets++ }, tall: { matches: false }, pace: { reset() {} }, audio: { resume() {}, suspend() {} },
  map: { isOpen: false }, sim: { phase: 'fly' }, intro: 0, ctl: { enabled: false, release() {} }, hud: { dropHold() { holds++ }, freeze(v) { frozen = v } }, mapT() {}, mapWake:null, store() {} }
runInNewContext(lifecycle + '\nwake()', state)
const send = (paused, origin = state.location.origin, source = state.parent) => listener({source,origin,data:{type:'portal-pause',paused}})
send(true, 'https://bad.test'); send(true, undefined, {})
assert.ok(state.clock.run() && !holds)
send(true); state.wake()
assert.ok(frozen && holds === 1 && !state.clock.run() && resets === 1 && state.traceFrame === 0)
send(false)
assert.ok(!frozen && resets === 2 && state.clock.run() && !state.clock.playing() && state.paused)
assert.equal(state.ctl.enabled, false)
state.paused = false; state.ctl.enabled = true
send(true); assert.equal(state.ctl.enabled, false)
send(false); assert.equal(state.ctl.enabled, true)
send(true); state.map.isOpen = true; send(false)
assert.equal(state.ctl.enabled, false)
state.contextLost=true
assert(!state.clock.run())
state.contextLost=false; state.nativePaused=true
assert(!state.clock.run())
console.log('通過 實際入口網站訊息、來源、長按取消、飛行接回與保留手動暫停')

// 只用主迴圈的時間戳重播長暫停，恢復後保留未用完的追蹤秒數。
const loop = source.slice(source.indexOf('function loop('), source.indexOf('/** 離開畫面'))
const marks = [], ctxLoop = {
  requestAnimationFrame() {}, clock:{run:()=>true}, ready:true, document:{hidden:false}, manual:false, halt:false, map:{isOpen:false}, tall:{matches:false},
  pace:{tick:()=>16}, turbo:0, paused:false, stage:{frame(){}}, ui(){}, reveal:false, sound(){}, traceEnd:10000, traceFrame:0,
  sim:{phase:'fly',falcon:{}}, busy:false, intro:2.7, hud:{cover:false}, first(k) { if (!marks.includes(k)) marks.push(k) }, traceGPU(){}, ctl:{enabled:false}, audio:{}, performance:{mark:k=>marks.push(k)}, shotT:0
}
runInNewContext(stripTypeScriptTypes(loop),ctxLoop)
ctxLoop.loop(10); ctxLoop.loop(2710); ctxLoop.intro = 0; ctxLoop.hud.cover = true; ctxLoop.loop(2800)
ctxLoop.hud.cover = false; ctxLoop.loop(2900)
assert.equal(ctxLoop.traceEnd,10000); assert.deepEqual(marks,[])
ctxLoop.ctl.enabled = true
ctxLoop.loop(3000); ctxLoop.loop(3016); ctxLoop.map.isOpen = true; ctxLoop.loop(12000)
ctxLoop.map.isOpen = false; ctxLoop.loop(12116); ctxLoop.loop(12190)
assert.equal(ctxLoop.traceEnd,9910)
assert.deepEqual(marks,['interactive','falcon:gap:74'])
console.log('通過 巢邊介紹、遮罩、未啟用操作和地圖暫停不算飛行時間，回來仍記錄 74ms')

// 把正式的 start、fade 放進沒有 Sim／磁碟／GPU 的環境，追到第一個等待點。
const start = source.slice(source.indexOf('function start('), source.indexOf('function options('))
const fade = source.slice(source.indexOf('let fq:'), source.indexOf('/** 回首頁'))
const daily = source.split('\n').find(s => s.startsWith('function goDaily()'))
for (const cover of [true, false]) for (const i of [0, 13, 101]) {
  const calls = [], runStart = { trace: null, DAILY:101, sim:{}, stage: {}, hud: { cover, bye() { calls.push('bye') } },
    wait(ms) { calls.push(ms); return new Promise(() => {}) } }
  runInNewContext(stripTypeScriptTypes(fade + '\n' + start + '\n' + daily), runStart)
  if (i === runStart.DAILY) runStart.goDaily(); else runStart.start(i,true)
  assert.equal(calls.length, 0)
  await new Promise(resolve => setImmediate(resolve))
  assert.deepEqual(calls, ['bye',cover ? 0 : 100])
  if (!cover) assert.equal(runStart.stage.dimTo,.38)
}
assert.match(read('src/core/audio.ts'), /this.assembling = frame\(\).then/)
console.log('通過 起飛到第一次等待的排程順序與音效分格宣告（未量測耗時）')

const css = read('src/ui/style.css')
assert.match(css, /\.ib \{ width: 56px; height: 56px/)
for (const sel of ['.mi', '.pg', '.sg button', '.st4 span', '.fam .fe', '.nx', '.gl li', 'input[type=range]']) {
  assert.ok(css.split('\n').some(s => s.includes(sel) && s.includes('min-width: 56px; min-height: 56px')), sel)
}
for (const side of ['top', 'right', 'bottom', 'left']) assert.ok(css.includes('safe-area-inset-' + side))
assert.match(css, /#teach, #teach \*, #mark, #lead,[^{]+\{ pointer-events: none/)
assert.doesNotMatch(css, /\.cp [^{]*(?:#mark|#lead)[^{]*\{[^}]*opacity:\s*0/)
assert.doesNotMatch(css, /#hud\.l[12] #(?:brake|mini)\b/)
console.log('通過 觸控尺寸、安全區、教學穿透的 CSS 宣告（未測排版）')

// 不建 DOM。實際首頁及結算產生的按鍵回呼，從舊版全破走到每日，再回到首頁。
const noop = () => {}
const flow = {
  sim: { life: { s: 'summer' }, nest: { copy: noop } },
  save: { mission: 14, at: { i: 14, s: 4, n: 11 }, today: {}, stars: [] },
  MISSIONS: Array.from({ length: 16 }, () => ({})), CH_ICON: [], TASK_ICON: {talon:'prey'}, TITLE_SKY: {},
  place: 0, lab: true, DAILY: 101, flown: () => true, today: () => ({ key: 'today', a:'talon' }),
  hud: { title: v => flow.menu = v, result: v => flow.result = v, clearFlight: noop, show: noop, clearCaption: noop },
  stage: { closeSea: noop, setHome: noop, feathers: noop, resetShow: noop, mood: noop },
  map: { land: noop }, ctl: { release: noop }, audio: { play: noop, win: noop },
  homeOf: noop, plumesOf: noop, nestPos: noop, openMap: noop, family: noop, card: noop, store: noop,
  start: (i, resume) => { flow.sim.mi = i; flow.sim.mission = flow.MISSIONS[i]; flow.resume = resume },
  goHome: () => flow.title()
}
const guide = read('src/ui/guidance.ts')
const buttons = guide.slice(guide.indexOf('export function playButton'),guide.indexOf('const point =')).replaceAll('export ', '')
runInNewContext(stripTypeScriptTypes(buttons + source.slice(source.indexOf('function title()'), source.indexOf('/** 今天這一局')) +
  daily + '\n' + source.slice(source.indexOf('function onComplete()'), source.indexOf('function outro('))), flow)
flow.title()
assert.equal(flow.menu.page, 3)
assert.ok(flow.menu.missions[14].open && flow.menu.missions[14].cur && !flow.menu.missions[15].open)
assert.equal(flow.menu.missions[14].at[0], 4)
flow.menu.main.go()
assert.ok(flow.sim.mi === 14 && flow.resume)
flow.save.mission++
flow.onComplete()
flow.result.btns.find(b=>b.t==='重玩').go()
assert.ok(flow.sim.mi===14 && !flow.resume)
flow.result.btns[0].go()
assert.ok(flow.sim.mi === 15 && flow.resume)
flow.save.mission++
flow.onComplete()
flow.result.btns[1].go()
assert.equal(flow.sim.phase, 'title')
flow.menu.main.go()
assert.equal(flow.sim.mi, flow.DAILY)
flow.result.btns[0].go()
assert.equal(flow.sim.mi, flow.DAILY)
assert.ok(js.includes('seaGate(') && js.includes('sunset()'))
for (const file of ['phone_add.json', 'phone_add_prev.json', 'controls_steps.json', 'newlevel_steps.json', 'newlevel2_steps.json', 'newlevel3_steps.json', 'newlevel4_steps.json', 'newlevel5_steps.json', 'newlevel6_steps.json']) {
  for (const [op, expr] of JSON.parse(read('tools/' + file)).do) if (op === 'js') new Function('return ' + expr)
}
console.log('通過 首頁續玩、兩關結算、回首頁、每日、正式海蝕門入口與場景腳本語法')

// 第五季從第四季全破接續，與海蝕門共用同一套首頁、結算回呼。
flow.MISSIONS.push({catchRun:1}, {catchRun:2})
flow.save.at = { i: 16, s: 0, n: 3 }
flow.title()
assert.equal(flow.menu.page, 4)
assert.ok(flow.menu.missions[16].cur && !flow.menu.missions[17].open)
flow.menu.missions[16].go()
assert.ok(flow.sim.mi === 16 && flow.resume)
flow.save.mission++
flow.onComplete()
flow.result.btns[0].go()
assert.ok(flow.sim.mi === 17 && flow.resume)
flow.save.mission++
flow.onComplete()
flow.result.btns[1].go()
assert.equal(flow.sim.phase, 'title')
assert.ok(flow.menu.missions[17].open && js.includes('airPass(') && js.includes('waterfall()'))
console.log('通過 第五季首頁、結算、下一章、回首頁與正式飛瀑入口')

// 再跑真正的 title → 玩 → fade → start，直到進場交還觸控。只替換載入和繪圖。
{
  const calls = [], note = n => async () => { calls.push(n) }
  flow.MISSIONS.push({stormRun:true,name:'風暴燈塔',place:1,home:{k:'light'},mood:'storm'})
  flow.save.at = undefined
  flow.save.cnt = {}
  Object.assign(flow, { pauseAfterLoad:false, trace:null, FREE:100, wait:noop, frame:noop, current:{}, pace:{reset:noop}, lost(){throw Error('進場失敗')} })
  Object.assign(flow.hud,{bye:noop,hidePanel:noop,flash:noop})
  Object.assign(flow.stage,{ more:note('birds'),kin:note('kin'),goto:note('south'),closeSea:note('dispose'),
    finishWarmup:note('warm'),openStorm:note('storm'),cut:noop })
  flow.audio.prime=note('audio')
  flow.map.clearDots=noop
  flow.sim.input={x:1,y:-1}
  flow.sim.continueFlight=i=>flow.save.at?.i===i ? flow.save.at : undefined
  flow.sim.missionOf=i=>flow.MISSIONS[i]
  flow.sim.begin=(i,instant,at)=>{ assert.equal(i,18);assert.equal(at,undefined);calls.push('begin') }
  runInNewContext(stripTypeScriptTypes(fade+'\n'+start+'\nthis.done=()=>fq'),flow)
  flow.title()
  assert.equal(flow.menu.main.t,'玩')
  assert(flow.menu.missions[18].cur && flow.menu.missions[18].open)
  flow.menu.main.go()
  await flow.done()
  assert.deepEqual(calls.slice(-5),['warm','dispose','storm','warm','begin'])
  assert(flow.ctl.enabled && !flow.busy && flow.stage.view==='chase')
  assert(js.includes('lighthouse(') && js.includes('sunbreak()') && assets.some(f=>/^storm-.*\.js$/.test(f)))
  console.log('通過 舊檔首頁玩 → 南方暖機 → 風暴燈塔 → 交還操作、正式入口')
  calls.length=0
  flow.MISSIONS.push({festival:1,name:'熱氣球節',mood:'dawn'},{festival:2,name:'雲上的孩子',mood:'dawn'})
  flow.stage.openFestival=note('balloons')
  flow.stage.goto=async k=>assert.equal(k,0)
  for(const i of [19,20]) {
    flow.save.mission=i
    flow.sim.begin=(id,instant,at)=>{assert.equal(id,i);assert.equal(at,undefined);calls.push('begin')}
    flow.title()
    assert(flow.menu.missions[i].open && flow.menu.missions[i].cur)
    assert.equal(flow.menu.main.t,'玩')
    flow.menu.main.go()
    await flow.done()
    assert.deepEqual(calls.filter(n=>n!=='audio'),['dispose','kin','warm','dispose','balloons','warm','begin'])
    assert(flow.ctl.enabled && !flow.busy && flow.stage.view==='chase')
    calls.length=0
  }
  assert(js.includes('festival(') && js.includes('balloonSunrise()') && assets.some(f=>/^balloons-.*\.js$/.test(f)))
  console.log('通過 19關舊檔首頁玩 → 巢鳥暖機 → 兩關熱氣球預熱 → 交還操作、正式入口')
  flow.save.mission=0
  flow.MISSIONS[0]={name:'乘風',place:0,mood:'warm'}
  flow.stage.warmFlight=note('flight')
  flow.stage.goto=async k=>assert.equal(k,0)
  flow.sim.begin=(i,instant,at)=>{assert.equal(i,0);assert.equal(at,undefined);calls.push('begin')}
  flow.title()
  assert.equal(flow.menu.main.t,'玩')
  flow.menu.main.go()
  await flow.done()
  assert.deepEqual(calls.filter(k=>k!=='dispose'),['flight','warm','begin'])
  assert(flow.ctl.enabled && !flow.busy && flow.stage.view==='chase' && !flow.intro)
  console.log('通過 新檔首頁玩 → 乘風空中接手，不等巢鳥、其他鳥和音樂')
}

// 海蝕門載入失敗時仍處於 paused。返回鍵不可把錯誤面板當作暫停選單關掉。
const offline = {
  ready: true, busy: false, halt: false, paused: true, sim: { phase: 'title' }, map: {}, ctl: {},
  document: { querySelector: s => s === '#panel.bad' && offline.error },
  hud: { show: noop, result: () => offline.error = true, hidePanel: () => offline.error = false },
  goHome: () => offline.home = true, resume: () => offline.resumed = true
}
runInNewContext(stripTypeScriptTypes(source.split('\n').filter(s => /^function (lost|back)\(/.test(s)).join('\n')), offline)
offline.lost(noop)
offline.back()
assert.ok(offline.home && !offline.resumed, '載入失敗返回首頁，不能關掉唯一的操作面板')
console.log('通過 海蝕門載入失敗按返回鍵仍有首頁')

// 用同一隻鳥依序穿縫、出海。兩種天氣出海後都要回到第十九輪的值。
const stage = read('src/world/stage.ts')
const lighting = stage.slice(stage.indexOf('if (d3 && s.sea) {'), stage.indexOf('this.parts.update(g, s.t,'))
const uni = { uLit: {}, uEdge: {}, uDim: {}, uFl: { value: {} } }
for (const storm of [0, 1]) for (const out of [false, true]) {
  runInNewContext(lighting, { falcon: { uni }, d3: true, s: { sea: { out } }, current: { storm } })
  assert.deepEqual([uni.uLit.value, uni.uEdge.value, uni.uDim.value, uni.uFl.value.w],
    out ? [.045 + .11 * storm, .08 + .18 * storm, 0, 0] : [0, 0, 0, 1])
}
console.log('通過 霧崖與落日穿縫時無整面補光，出海恢復原值')

// 讀正式包的掠射角門檻，估算圓截面在單側亮起的寬度。
const rim = js.match(/smoothstep\(([.\d]+),[.\d]+,e\)\*\(vMapUv\.x/)
assert.ok(rim)
const width = (1 - Math.sqrt(1 - (1 - Number(rim[1])) ** 2)) / 2
assert.ok(width >= .03 && width <= .05)
console.log('通過 輪廓光圓截面單側估算', (100 * width).toFixed(2) + '%')
