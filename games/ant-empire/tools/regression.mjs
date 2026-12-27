// 由 node tools/sim.mjs 呼叫，使用遊戲本身的規則和記憶體存檔。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// 讀實際樣式的尺寸及錨點。這只驗證矩形，不代替瀏覽器 hit-test。
function checkButtons(g, api) {
  const css = readFileSync(new URL('../src/ui/style.css', import.meta.url), 'utf8')
  const rule = name => {
    const body = css.split('.' + name + '{')[1].split('}')[0]
    return Object.fromEntries(body.split(';').map(p => {
      const [k, raw] = p.split(':')
      return [k, parseFloat(raw?.replace(/^calc[(]var[(]--.[)] [+] /, ''))]
    }))
  }
  assert.ok(css.includes('button,.menu input{min-width:56px;min-height:56px}'))
  assert.doesNotMatch(css, /[.]acts[{][^}]*transform:scale/)
  assert.match(css, /[.]gest[^{}]*[{][^}]*pointer-events:none/)
  const box = name => ({ ...rule('btn'), ...rule(name) })
  for (const [w, h, left, right, top, bottom] of [[915,412,18,18,12,16], [568,320,48,18,12,21], [522,320,18,48,12,21], [640,320,44,44,24,24]]) {
    const bounds = []
    const add = (key,x,y,b) => {
      assert.ok(b.width >= 56 && b.height >= 56 && x >= left && y >= top && x + b.width <= w-right && y + b.height <= h-bottom, key)
      for (const [name,X,Y,W,H] of bounds) assert.ok(x+b.width<=X || y+b.height<=Y || X+W<=x || Y+H<=y, key+' × '+name)
      bounds.push([key,x,y,b.width,b.height])
    }
    for (const key of ['bite','rally','phero','drop']) {
      const b = box(key), hand = rule('r-'+key)
      assert.equal(b.right + b.width/2, hand.right)
      assert.equal(b.bottom + b.height/2, hand.bottom)
      add(key, w-right-b.right-b.width, h-bottom-rule('acts').bottom-b.bottom-b.height,b)
    }
    const door = box('enter'), pause = box('btn.small'), help = box('assist')
    add('enter',w-right-door.right-door.width,h-bottom-door.bottom-door.height,door)
    add('pause',w-right-pause.width,top,pause)
    const pos = css.match(/\.assist\{[^}]*left:([^;]+)/)[1]
    const formula = pos.replaceAll('calc','').replaceAll('min','Math.min').replaceAll('var(--r)',right).replace(/([\d.]+)%/g,(_,v)=>v*w/100).replaceAll('px','')
    assert.match(formula, /^Math\.min\([\d ,.()+-]+\)$/)
    add('assist',Function('return '+formula)(),h-bottom-help.height,help)
    const combo = rule('combo'), bite = bounds.find(b=>b[0]==='bite'), drop = bounds.find(b=>b[0]==='drop')
    assert.ok(bite[2]+combo.top >= drop[2]+drop[4])
    globalThis.innerWidth = w; globalThis.innerHeight = h
    Object.assign(g.input, { left,right,top,bottom,enabled:true }); api.emit('resize')
    const hand = document.querySelector('.gk'), mid = parseFloat(hand.style.left), span = parseFloat(hand.style['--reach'])
    assert.ok(span > 0 && css.includes('translateX(calc(var(--x)*var(--reach)*-1))') && css.includes('translateX(calc(var(--x)*var(--reach)))'))
    for (const sign of [-1,1]) {
      const x = mid - sign*span, y = rule('gk').top*h/100
      for (const [key,X,Y,W,H] of bounds) assert.ok(y<Y || y>Y+H || mid+span<X || mid-span>X+W, 'look × '+key)
      api.pointer('pointerdown',8,document.body,x,y)
      api.pointer('pointermove',8,document.body,mid+sign*span,y)
      assert.ok(!g.input.thumb && g.input.lookDelta()[0]*sign > 0)
      api.pointer('pointercancel',8)
    }
    const hud = g.hud, project = hud.project
    hud.flag('enter','on',true); hud.flag('drop','on',true); hud.flag('mark','big',true)
    hud.marker(g.player.b.c, 50); hud.side = 1
    hud.project = () => ({ x:w, y:h, back:true }); hud.track(g.engine.cam); hud.project = project
    const [mx,my] = hud.b.mark.style.transform.match(/[\d.]+/g).map(Number)
    const radius = rule('mark span').width / 2 * rule('mark.big span').scale
    for (const [key,X,Y,W,H] of bounds) assert.ok(mx+radius<=X || mx-radius>=X+W || my+radius<=Y || my-radius>=Y+H, 'marker × '+key)
    hud.marker(null); hud.flag('enter','on',false); hud.flag('drop','on',false); hud.flag('mark','big',false)
  }
}

async function round9(g, G, P, api, check) {
  g.newGame()
  await G.play(2,3)
  const fl = g.pot.flight, c = g.player.b.c
  c.copy(api.board.b)
  g.coach.guide('hold', api.board.b, 21, 0)
  g.coach.guide('hold', api.board.b, 21, 0)
  P.press('assist'); P.wait(.3)
  check('起飛協助跨步', fl.st === 'fly' && g.step === 1 && g.coach.helping)
  const touchMote = () => { c.copy(fl.target(P.V())); P.frame() }
  touchMote()
  api.pointer('pointerdown',2,g.hud.b.bite); P.wait(.4)
  api.pointer('pointerup',2,g.hud.b.bite); P.wait(.9)
  assert.ok(!g.coach.helping)
  touchMote(); touchMote()
  check('協助光點不計入自主學習', !g.coach.knows('fly'))
  touchMote()
  check('接手升降再收三點可學會', g.coach.knows('fly'))
  g.save.tips = []
  fl.takeoff(); fl.next = 11; P.frame()
  check('末段接回仍有三顆練習光點', fl.next === 9)
  await G.play(2,4)
  const pot = g.pot, h = g.herd, l = pot.ladies
  P.wait(.7)
  api.pointer('pointerdown',2,g.hud.b.bite); P.wait(.05); api.pointer('pointerup',2,g.hud.b.bite)
  check('召集時誤按咬只算一次', g.coach.wrong === 1 && !g.coach.replayed)
  const [, , milk, , defend] = g.mission.steps
  c.copy(P.pads[2].c)
  for (const x of h.list) x.milk = 0
  check('蓄蜜中仍有目標和等待圖示', !!milk.at(g) && milk.show(g)[0].includes('<svg'))
  h.list[0].milk = 1
  check('在遠端葉片仍找到成熟蚜蟲', c.distanceTo(h.list[0].p) > 400 && milk.at(g) === h.list[0].p)
  g.step = 4
  h.put(1,2); pot.raid(1,[1])
  c.copy(h.list[0].p); l.come(1); l.list[0].t = 1.5
  check('站錯葉片繼續指向防守葉片', !defend.rest(g) && defend.at(g) === P.pads[1].c && defend.show(g)[1].includes('／8'))
  c.copy(h.list[10].p); h.list[10].milk = 1
  check('瓢蟲飛入中不提示合拍', !pot.dance && !l.jolt(1,1,1))
  l.list[0].st = 'walk'; l.list[0].food = h.list[11]; l.list[0].stun = 1; l.list[0].b.c.copy(c)
  assert.ok(pot.dance)
  g.input.hold = true; pot.update(.01,false)
  l.list[0].grip = .01; pot.stomp(1); pot.update(.01,false)
  check('合拍打飛後持續按住不採蜜', !h.cur && !!h.ripe())
  g.input.hold = false; l.clear(); pot.update(.01,false)
  pot.raid(0, [2,1], 3); pot.wave = 1
  l.come(0); l.come(0); l.come(0)
  const [fall, eat, incoming] = l.list
  fall.st = 'walk'; fall.grip = .01; l.jolt(0,1,0)
  eat.st = 'eat'; eat.ate = 3; eat.t = 2.2; eat.grip = .19; eat.food = h.list[4]; eat.b.c.copy(eat.food.p)
  incoming.t = .92
  h.give(h.list[0], 2); h.give(h.list[1], 1)
  g.persist()
  const s = api.load().snap
  await g.start(s.run, s)
  check('打飛途中續玩不復活', l.out === 1 && l.list.length === 2 && pot.wave === 1 && pot.snap().pending.join() === '2,1')
  const a = l.list.find(x => x.st === 'eat'), b = l.list.find(x => x.st === 'in')
  check('續玩保留受傷、進食與飛入狀態', a?.ate === 3 && a.grip === .19 && a.t === 2.2 && a.food?.pad === 0 && b?.t === .92)
  const drops = g.food.items.filter(x => x.kind === 'dew')
  check('續玩蜜露價值及大小', drops.length === 2 && drops[0].def.value === 7 && drops[1].def.value === 4 && drops[1].o.scale.x === .72 && g.food.add('dew',0,0).def.value === 5)

}
export async function run(g, G, P, api) {
  const { MAP, gen, take, migrate, Panels, delay, pointer, emit, Pace } = api
  let n = 0
  const pass = (label, ok) => { assert.ok(ok, label); n++; console.log('PASS', label) }
  const fresh = () => { g.newGame(); g.save.tips = [] }
  const known = k => g.coach.knows(k)
  checkButtons(g, api)
  globalThis.innerWidth = 915; globalThis.innerHeight = 412
  Object.assign(g.input, { left:18,right:18,top:12,bottom:16,enabled:false }); emit('resize')
  pass('橫向與瀏海、七鍵、連擊、轉鏡頭、右後標記', !g.input.thumb)
  await round9(g, G, P, api, pass)
  const pace = new Pace()
  for (const [i, chart] of api.CHARTS.entries()) {
    assert.equal(chart.at.length, api.CH[i].length)
    // CSS 最窄的欄和 260px 可用高度。較大的畫面只會拉開間距。
    const pts = [chart.free ?? chart.nest, ...chart.at]
    const width = i ? 360 : 380
    for (const [j, [x, y]] of pts.entries()) {
      assert.ok(Math.min(x, 100-x) * width / 100 >= 32 && Math.min(y, 100-y) * 2.6 >= 32)
      for (const [a, b] of pts.slice(j+1)) assert.ok(Math.abs(a-x) * width / 100 >= 64 || Math.abs(b-y) * 2.6 >= 64)
    }
  }
  pass('三張選關圖 64px 按鍵無交疊', api.CHARTS.length === 3)
  pass('關名、圖鑑短句不超過八字', api.ALBUM.every(x => x.fact.length <= 8) && api.CH.flat().every(x => x.name.length <= 8))
  pace.slow = true; pace.scale = .7
  const screen = { mode:'pause', frame() {} }, tick = api.mainLoop(screen, pace)
  for (let i=1;i<=2400;i++) { if (i === 1200) screen.mode = 'load'; tick(i*1000/60) }
  pass('暫停及載入不回升畫質或解鎖 60 格', pace.slow && pace.scale === .7 && pace.age === 0)
  screen.mode = 'play'; tick(40100)
  assert.ok(pace.age > 0)
  pace.slow = false; pace.scale = 1; pace.free = true
  for (let i = 1; i <= 600; i++) {
    assert.ok(pace.due(i * 1000 / 240))
    pace.note(45, 32, () => assert.fail('uncap 降畫質'))
  }
  pass('不限格數 240 Hz 全繪、不降解析度', pace.scale === 1 && !pace.slow)
  // 不變的目標、按鍵或數字不能再碰 DOM。
  const hud = g.hud, previous = hud.b, numbers = hud.num
  hud.goal('a','1',true); hud.stats(20,15,18,3,80); hud.icon('bite','jaw')
  const blocked = new Proxy({}, { get() { assert.fail('HUD 重讀 DOM') } })
  hud.b = { goal: blocked, bite: blocked }; hud.num = blocked
  for (let i=0;i<60;i++) { hud.goal('a','1',true); hud.stats(20,15,18,3,80); hud.icon('bite','jaw') }
  hud.b = previous; hud.num = numbers
  pass('HUD 連續 60 格相同資料不碰節點', hud.last === 'a' && hud.value === '1')
  const fired = []
  const sleep = t => new Promise(resolve => setTimeout(resolve, t))
  const ui = new Panels(g, g.hud.root)
  const portal = paused => emit('message',{ source:parent, origin:location.origin, data:{type:'portal-pause',paused} })
  api.portal(g,ui)
  await G.play(0,0); g.pause()
  const restart = api.element()
  restart.dataset.h = 'restart'
  assert.ok(ui.p.menu.innerHTML.includes('data-h="restart"'))
  pointer('pointerdown',7,restart,30,30,ui.p.menu)
  assert.ok(restart.classList.contains('holding'))
  delay(() => fired.push('星星'), 40)
  portal(true); delay(() => fired.push('教學'), 5)
  await sleep(70); assert.deepEqual(fired, [])
  assert.ok(!restart.classList.contains('holding'))
  portal(false); await sleep(680); pointer('pointerup',7)
  pass('入口網站凍結、取消重來、保留手動暫停', fired.join() === '教學,星星' && g.mode === 'pause')
  g.resume(); g.toTitle()
  ui.show('chap')
  const chap = ui.p.chap
  Object.assign(chap,{scrollWidth:1090,clientWidth:522,scrollLeft:568})
  chap.fire('scroll',{}); ui.nag()
  assert.ok(!g.save.tips.includes('u:swipe') && hud.uih.classList.contains('g-swipeRight'))
  pointer('pointerdown',5,chap); chap.scrollLeft -= 60; chap.fire('scroll',{}); pointer('pointerup',5,chap)
  pass('選關捲到底示範反向，自己滑才學會', g.save.tips.includes('u:swipe'))
  ui.hide()
  // 保留已註冊的事件，整關模擬不需建立結算與換場面板。
  g.onLoad = g.onTitle = g.onPause = g.onResult = undefined
  // 備援生成會在 setMap 之前就改 MAP.id。引擎替身仍應接到強制重建。
  const ahead = gen.ahead, setMap = g.engine.setMap, rebuilt = []
  gen.ahead = id => { MAP.id = id }
  g.engine.setMap = function(id, p, force) { if (force) rebuilt.push(id); return setMap.call(this, id, p, force) }
  for (const map of ['kitchen', 'pot', 'yard']) {
    await G.free(map)
    assert.equal(MAP.id, map); assert.equal(g.engine.id, map); assert.equal(g.mode, 'play')
  }
  gen.ahead = ahead; g.engine.setMap = setMap
  pass('備援換圖仍重建三次', rebuilt.join() === 'kitchen,pot,yard')
  fresh(); await G.play(0, 0); P.wait(60)
  pass('開場閒置 60 秒不代走、不學會', g.step === 0 && g.walked < 1 && !g.save.tips.length && g.coach.gest === 'stick')
  pass('重播後才提供協助', g.coach.offered)
  pointer('pointerdown',1,document.body,125,200)
  pointer('pointermove',1,document.body,161,200)
  pointer('pointerdown',2,hud.b.assist); pointer('pointerup',2,hud.b.assist); P.wait(.6)
  pass('協助推搖桿不記學會', g.walked > 2 && !known('stick') && g.coach.helping)
  pointer('pointermove',1,document.body,76,200); P.wait(.08)
  assert.ok(g.input.move()[0] < 0); pointer('pointercancel',1)
  assert.ok(!g.input.thumb)
  pass('觸碰接回控制', !g.coach.helping && !g.input.helpX && !g.input.helpY)
  fresh(); await G.play(0, 0); P.wait(1); g.coach.miss(2); P.wait(.2)
  assert.ok(!g.coach.offered && g.coach.gest === 'stick')
  g.coach.miss(2); P.wait(.2)
  pass('連錯兩次先重播、再錯才出協助', g.coach.offered)
  await g.nest.prepare(true)
  P.press('assist'); P.wait(.1); assert.ok(g.coach.helping)
  g.enterNest(); g.save.food = 24; g.nest.sel = 1; g.nest.act('build','nursery')
  g.leaveNest()
  pass('進巢取消協助，親手挖房算學會', !g.coach.helping && known('room') && g.save.rooms.some(r=>r.id==='nursery'))
  fresh()
  await G.play(0, 1)
  const snap = take(g); snap.items = []; snap.step = 0
  await g.start(snap.run, snap); P.wait(4)
  pass('舊檔缺腿仍結算', g.mode === 'result')
  fresh(); await G.play(1, 0)
  const sugar = g.food.byTag('sugar')
  G.tp(sugar.c.x - 5, sugar.c.z, 1, 0); P.press('bite'); P.wait(.4)
  assert.equal(g.player.grip?.tag, 'sugar')
  assert.equal(g.hud.flags.drop, true)
  P.press('drop'); P.wait(.2)
  pass('未破草地也能鬆開方糖', !g.player.grip && known('drop'))
  await G.play(2, 3)
  const T = g.trails, B = P.B, line = (a, b, swap) => {
    const nodes = Array.from({length: 12}, (_, i) => ({p: a.clone().lerp(b, i / 11), n: P.V(0, 1, 0), s: 1}))
    const t = { nodes: swap ? nodes.reverse() : nodes, rec: true, linked: false }
    T.list.push(t); T.finish(t)
  }
  for (let pair = 0; pair < 4; pair++) {
    T.clear(); g.save.tips = []
    line(B.nest2, B.far, pair & 1); line(B.far, B.dock, pair & 2)
    assert.ok(!g.pot.road && !known('phero'))
    line(B.dock, P.NEST, pair & 1)
    pass('婚飛中斷兩次，端點組合 ' + pair, g.pot.road && known('phero'))
  }
  T.clear(); g.save.tips = []; pointer('pointerdown',3,hud.b.phero); P.wait(.2)
  assert.ok(T.cur); portal(true); portal(false); pointer('pointerup',3,hud.b.phero)
  pass('暫停取消費洛蒙', !T.cur && !T.list.length && !known('phero'))
  const fl = g.pot.flight
  fl.takeoff(); g.input.hold = true; P.wait(21)
  pass('婚飛一直按住不算學會', fl.st === 'fly' && !known('fly') && !known('turn'))
  P.wait(21)
  assert.ok(g.coach.offered)
  P.wait(120, () => fl.st !== 'fly')
  pass('婚飛逾時可降落且不補學習紀錄', fl.st === 'shed' && !known('fly') && !known('turn'))
  await G.play(2, 2)
  const pot = g.pot
  pot.raid(1, [2, 3], 4); pot.ladies.come(1); pot.ladies.come(1)
  pot.ladies.list[0].st = 'out'
  const partial = pot.snap()
  pot.ladies.list[1].st = 'back'
  const all = pot.snap()
  assert.equal(partial.active.length, 1); assert.equal(all.active.length, 0); assert.deepEqual(all.pending, [2,3])
  pot.clear(); pot.restore(partial)
  pass('瓢蟲只補未離場及後續波次', pot.ladies.list.length === 1 && pot.snap().pending.join() === '2,3')
  await G.play(2, 1)
  const h = g.herd, aphid = h.list[0]
  assert.equal(h.thirst, .4)
  g.player.b.c.copy(aphid.p); aphid.milk = 1
  pointer('pointerdown',4,hud.b.bite); P.wait(1.15)
  assert.ok(h.cur && h.fill >= .66 && h.fill <= 1)
  portal(true); portal(false); pointer('pointerup',4,hud.b.bite); P.wait(.2)
  pass('暫停不採蜜', !h.cur && !h.honey && !known('milk'))
  g.coach.guide('hold', aphid.p, .1, 0)
  const beforeTap = g.coach.wrong
  for (let j=0; j<2; j++) {
    pointer('pointerdown',4,hud.b.bite); P.wait(.04)
    pointer('pointerup',4,hud.b.bite); P.wait(.06)
  }
  pass('極短點按各算一次，兩次後重播', g.coach.wrong === beforeTap+2 && g.coach.replayed && !h.honey)
  g.clock = 95; h.cur = aphid; h.fill = .3; g.player.b.c.copy(aphid.p); h.stroke(.01, false)
  pass('太早放手不算採蜜', !h.honey && !known('milk') && g.coach.wrong > 0)
  await G.day(G.pick('honey'))
  pass('每日採蜜不沿用上局枯萎值', h.thirst === 2.6 && Math.max(...h.wilt) < .35)
  await G.play(2, 0)
  const rain = pot.rain, over = rain.over, c = g.player.b.c
  rain.over = () => ({x: c.x - 1, z: c.z}); g.input.mx = 1
  g.coach.guide(null, B.dock, .1, 0); c.x += 10; rain.hits++; rain.over = () => null
  g.coach.guide(null, B.dock, .1, 0); rain.over = over
  pass('被雨打中不算閃避', !known('dodge'))
  await G.play(0, 3)
  const sp = g.spider
  sp.pw = -1; sp.st = 'grab'; sp.target = 'player'; g.player.held = 1; sp.prey = .001
  for (const a of g.colony.ants.slice(0, 4)) a.st = 'latch'
  sp.update(.04)
  pass('同伴救援不算掙脫', !g.player.held && !known('tap'))
  fresh()
  const key = '2026-12-28', day = G.makeDay(key, true)
  await g.start({kind: 'day', day, team: 'worker'})
  const old = JSON.parse(JSON.stringify(g.save)); delete old.ch3; delete old.snap.run.day.old
  g.save = migrate(old)
  const date = () => Panels.prototype.dateFor.call({ g }, key)
  assert.equal(date().goal, day.goal)
  await g.start(g.entry, g.save.snap); P.day()
  pass('舊每日續玩、結算、日曆同題', g.mode === 'result' && g.save.days[key]?.old && date().goal === day.goal && g.result.run.day.goal === day.goal)
  // 第一次要連著合拍。漏一拍或沿用協助的拍點，都要重新起算。
  const r = g.rhythm
  g.save.tips = []
  const hit = () => { r.on = true; r.hit = false; r.t = 0; r.press() }
  hit(); r.hit = false; r.t = .45
  const dance = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(g.pot), 'dance')
  Object.defineProperty(g.pot, 'dance', { configurable: true, value: true })
  r.update(.04); hit(); assert.ok(!known('beat'))
  assert.ok(dance); delete g.pot.dance
  g.coach.assistT = 1; hit(); g.coach.stopHelp()
  hit(); assert.ok(!known('beat')); hit()
  pass('漏拍與協助都不算玩家連續兩拍', known('beat'))
  const routes = [
    ['m1', () => { P.m1(); P.press('bite'); P.wait(1.5); P.press('bite'); P.wait(25, () => !g.player.carry); if (g.player.carry) P.to(P.nest, 7, 60) }],
    ['m2', () => { P.to(P.at('leg'), 18); P.paint(P.nest, 17); P.wait(.5); P.bring('leg') }],
    ['m3', () => { P.m3(); P.bring('cookie') }],
    ['m4', () => { P.m4(); P.bring('berry') }],
    ...['k1', 'k2', 'k3', 'b1', 'b2', 'b3', 'b4'].map(id => [id, () => P[id]()])
  ]
  for (const [id, play] of routes) {
    const ch = 'mkb'.indexOf(id[0])
    g.colony.reset(16, 2); P.log.length = 0
    await G.play(ch, +id[1] - 1); const result = play(); P.wait(5, () => g.mode === 'result')
    assert.equal(g.mode, 'result', id + ' ' + JSON.stringify(result) + ' ' + P.log.join(' | '))
    assert.ok(g.result.stars[0] && g.mission.id === id)
    console.log('PASS', id, Math.round(g.clock) + 's', g.mode)
    g.toTitle()
  }
  // 讀上一版全破的 12 格存檔，從首頁下一關開始，全程只用搖桿與按鍵。
  const legacy = { ...g.save, chap: 2, ch3: 4, snap: null, stars: g.save.stars.slice(0, 12), best: g.save.best.slice(0, 12) }
  g.save = migrate(legacy)
  assert.deepEqual(g.save.stars.slice(0, 12), legacy.stars)
  assert.deepEqual(g.save.best.slice(0, 12), legacy.best)
  assert.equal(g.save.stars[12], 0)
  assert.deepEqual(g.next, { kind: 'story', ch: 2, i: 4 })
  await g.start(g.next)
  P.press('rally'); P.wait(1)
  assert.ok(P.go(() => P.pads[0].c, 14, 40)); P.milk(24); P.wait(.3)
  assert.equal(g.step, 3)
  P.move(1, 6); P.wait(.5); assert.equal(g.step, 4)
  P.wait(20, () => g.pot.dance)
  assert.ok(g.pot.dance)
  P.wait(.1); P.press('bite'); P.wait(.1)
  g.persist()
  const saved = api.load().snap
  assert.equal(saved.pot.pending.length, 7)
  assert.ok(saved.pot.active[0].grip < 1)
  P.beat(240); P.wait(.5)
  assert.equal(g.step, 5)
  assert.ok(g.pot.ladies.out > 0)
  const reward = g.reward, gifts = []
  g.reward = function (...args) {
    const w = this.colony.workers, food = this.save.food
    const result = reward.apply(this, args)
    gifts.push([this.colony.workers - w, this.save.food - food])
    return result
  }
  P.milk(28); P.wait(6, () => g.mode === 'result')
  assert.equal(g.mode, 'result'); assert.ok(g.result.stars[0] && g.herd.honey >= 52)
  assert.ok(g.clock >= 180 && g.clock <= 300, 'b5 ' + g.clock)
  const disk = api.load()
  assert.equal(disk.ch3, 5)
  assert.equal(disk.stars[12], g.result.stars.filter(Boolean).length)
  assert.equal(disk.best[12], g.result.time)
  assert.equal(disk.snap, null)
  assert.equal(gifts[0][0]+gifts[0][1]/3, disk.stars[12])
  console.log('PASS b5', Math.round(g.clock) + 's', g.mode, '蜜', g.herd.honey, '擊退', g.pot.ladies.out)
  const firstStars = disk.stars[12]
  g.save = disk
  await g.start(saved.run, saved)
  assert.equal(g.step, 4)
  assert.equal(g.herd.honey, saved.pot.honey)
  assert.deepEqual(g.pot.snap().pending, saved.pot.pending)
  assert.equal(g.pot.ladies.list[0].grip, saved.pot.active[0].grip)
  P.beat(240); P.wait(.5); P.milk(28); P.wait(6, () => g.mode === 'result')
  assert.equal(g.mode, 'result')
  assert.equal(g.result.stars.filter(Boolean).length, firstStars)
  assert.deepEqual(gifts[1], [0,0])
  assert.equal(api.load().snap, null)
  g.reward = reward
  console.log('PASS b5 舊檔解鎖、星等、續玩受傷瓢蟲、同星重玩無額外獎勵')
  await G.day('2027-01-07')
  assert.equal(g.daily.day.goal, 'honey')
  G.tp(0, -70, 0, 1) // 面朝巢口，排除新手須先學會轉鏡頭的情況
  const drop = g.food.add('dew', 0, -68, 'honey')
  g.player.carry = drop; drop.holder = g.player.b
  g.teach('bite', g.herd.list[0].p, '', .1, 0)
  pass('採蜜嘴裡有蜜露時，手指與路標一起回巢', g.mark === P.NEST && g.coach.op === 'home')
  const raw = api.load()
  api.isolateMeasurement(); fresh(); await G.play(0, 1); G.tp(70, 33); P.wait(6); g.pause(); g.toTitle()
  pass('量測後重開、跳關、自動存、暫停及回首頁均不落盤', raw.snap?.run.kind === 'day' && JSON.stringify(raw) === JSON.stringify(api.load()))
  console.log(n + '/' + n + ' 回歸通過')
  console.log(routes.length + 1 + '/' + (routes.length + 1) + ' 故事通過')
}
