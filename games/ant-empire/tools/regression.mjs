// 由 node tools/sim.mjs 呼叫，使用遊戲本身的規則和記憶體存檔。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

function checkButtons(g,api){
  const css=readFileSync(new URL('../src/ui/style.css',import.meta.url),'utf8')
  assert.match(css,/.acts .bite,.burrow button.simpleAct{width:104px;height:104px/)
  const i=g.input
  i.enabled=true
  for(const swap of [true,false]){
    i.handed(swap)
    const x=swap?700:280
    api.pointer('pointerdown',1,document.body,x,121)
    assert.equal(i.thumb.x,x)
    api.pointer('pointermove',1,document.body,x+10,121)
    const slow=i.move()[0]
    api.pointer('pointermove',1,document.body,x+60,121)
    assert.ok(slow>0 && slow<i.move()[0])
    api.pointer('pointerup',1,document.body,x+60,121)
    assert.ok(!i.thumb && !i.move()[0])
  }
  api.pointer('pointerdown',4,document.body,15,innerHeight/2)
  assert.ok(!i.thumb)
  api.pointer('pointerup',4)
  i.reset()
}

async function round9(g, G, P, api, check) {
  g.newGame()
  const c=g.player.b.c
  await G.play(2,3)
  c.copy(api.board.b); P.wait(.2)
  g.coach.idle=25; P.wait(.3)
  check('自動起飛不算親手完成',g.pot.flight.st==='fly'&&!g.coach.knows('fly'))
  P.wait(90,()=>g.pot.flight.st==='shed')
  check('自動飛行通過光點',g.pot.flight.st==='shed' && !g.coach.knows('fly'))
  await G.play(2,4)
  const pot = g.pot, h = g.herd, l = pot.ladies
  P.wait(.7)
  api.pointer('pointerdown',2,g.hud.b.bite); P.wait(.05); api.pointer('pointerup',2,g.hud.b.bite)
  check('單鍵召集',g.colony.followers>0)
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
  api.pointer('pointerdown',11,g.hud.b.bite); pot.update(.01,false)
  l.list[0].grip = .01; pot.stomp(1); pot.update(.01,false)
  check('合拍打飛後持續按住不採蜜', !h.cur && !!h.ripe())
  api.pointer('pointerup',11,g.hud.b.bite)
  g.coach.guide('hold',h.list[10].p,'',0);api.pointer('pointerdown',12,g.hud.b.bite); P.frame()
  check('合拍後兩格間重按能立即採蜜', !!h.cur)
  api.pointer('pointercancel',12,g.hud.b.bite); l.clear(); pot.update(.01,false)
  pot.raid(0, [2,1], 3); pot.wave = 1
  l.come(0); l.come(0); l.come(0)
  const [fall, eat, incoming] = l.list
  fall.st = 'walk'; fall.grip = .01; l.jolt(0,1,0)
  eat.st = 'eat'; eat.meal = 3.4; eat.ate = 3; eat.t = 3.39; eat.grip = .19; eat.food = h.list[4]; eat.b.c.copy(eat.food.p)
  incoming.t = .92
  h.eat(h.list[2])
  // 先搬到另一葉，再回原葉填空，陣列次序與葉片格號不再相同。
  h.hopTo(h.list[8],1); h.hopTo(h.list[8],0)
  const spot = eat.food.p.clone(), slot = eat.food.slot
  h.give(h.list[0], 2); h.give(h.list[1], 1)
  g.persist()
  const s = api.load().snap
  await g.start(s.run, s)
  check('打飛途中續玩保留離場時間', l.out === 0 && l.list.length === 3 && l.list.some(x=>x.st==='fall') && pot.wave === 1 && pot.snap().pending.join() === '2,1')
  const a = l.list.find(x => x.st === 'eat'), b = l.list.find(x => x.st === 'in')
  check('續玩保留受傷、進食與飛入狀態', a?.ate === 3 && a.grip === .19 && a.t === 3.39 && a.food?.pad === 0 && b?.t === .92)
  check('牧場有空位仍鎖定原位置', a.food.slot === slot && a.food.p.distanceTo(spot)<.01 && a.b.c.distanceTo(a.food.p)<9)
  g.save.tips.push('k:beat')
  l.update(.05)
  check('巢口續玩不立即損失零傷星', !l.eaten && a.t === 3.39 && a.grip === .19)
  c.copy(spot); l.update(.05)
  assert.ok(!l.eaten && a.stun > 0)
  for (let i=0;i<48;i++) l.update(.05)
  assert.ok(l.eaten)
  const drops = g.food.items.filter(x => x.kind === 'dew')
  check('續玩蜜露價值及大小', drops.length === 2 && drops[0].def.value === 7 && drops[1].def.value === 4 && drops[1].o.scale.x === .72 && g.food.add('dew',0,0).def.value === 5)
  for (const it of s.items) { delete it.value; delete it.scale }
  s.items.push({...s.items.find(i=>i.k==='dew'),t:'dew'})
  await g.start(s.run,s)
  check('舊採蜜掉落按高值補償，地圖蜜露不加價', g.food.items.filter(i=>i.kind==='dew').map(i=>i.def.value).join()==='7,7,5')
  l.clear(); pot.raid(1,[]); pot.wave = 8
  check('全失守的補波換成單隻目標', !defend.done(g) && pot.retryWave && !defend.show(g)[1].includes('／8') && defend.show(g)[0].includes('×1'))
  l.come(1); const landed = l.list[0]
  c.copy(h.list.find(x=>x.pad===1).p)
  g.biteT = .27; landed.t = 1.89; g.rhythm.on = false
  P.frame()
  assert.ok(pot.dance && g.rhythm.on)
  api.pointer('pointerdown',13,g.hud.b.bite); P.frame(); api.pointer('pointerup',13,g.hud.b.bite)
  check('瓢蟲剛落地就能合拍', landed.grip<1 && g.rhythm.combo===1)
  l.clear(); g.step = 5; h.wilt[0] = .78
  for (const x of h.list) x.milk = .1
  c.copy(h.list[0].p); h.press()
  const final = g.mission.steps[5], to = final.at(g)
  assert.ok(h.carrying && to!==P.pads[0].c && pot.icon()!=='put')
  c.copy(P.pads[1].c); c.x += P.pads[1].r + 3
  g.coach.guide(final.hint(g),final.at(g),'',.1)
  check('葉緣按鈕、手指和目的地一致',g.coach.op==='move' && final.at(g)===P.pads[1].c)
  check('叼蚜蟲時改指能放下的新葉', final.hint(g)==='bite' && pot.icon()==='put' && h.press() && !h.carrying)
}
export async function run(g, G, P, api) {
  const { MAP, gen, take, migrate, Panels, delay, pointer, emit, Pace } = api
  let n = 0
  const pass = (label, ok) => { assert.ok(ok, label); n++; console.log('PASS', label) }
  const fresh = () => { g.newGame(); g.save.tips = [] }
  const known = k => g.coach.knows(k)
  // 不建立 WebGL，直接呼叫實際繪製前的篩選及陰影回呼。
  const { BufferGeometry, PerspectiveCamera, MeshBasicMaterial } = api
  const tri = new BufferGeometry()
  tri.setAttribute('position',new api.Float32BufferAttribute([0,0,100,1,0,100,0,1,100],3))
  tri.setIndex([0,1,2])
  const strip = new api.StripMesh('test',tri,new MeshBasicMaterial(),new Float32Array([0,0,100,1,0,3]),1,true)
  const camera = new PerspectiveCamera(), mesh = strip.mesh
  mesh.onBeforeRender(null,null,camera)
  assert.equal(mesh.geometry.drawRange.count,0)
  mesh.layers.set(api.EYE); mesh.onBeforeRender(null,null,camera)
  assert.equal(mesh.geometry.drawRange.count,3)
  tri.setDrawRange(0,0); mesh.onBeforeShadow(null,null,null,camera)
  assert.equal(tri.drawRange.count,tri.index.count)
  {
    const S=g.ants.sets[0], b=g.player.b, a=b.c.clone().set(7,-4,2), end=a.clone()
    S.row(0,b.tint,.5)
    for(let i=0;i<100;i++) {
      end.copy(a)
      if(i===1) end.add(b.n)
      if(i>1) end.set(Math.sin(i),Math.cos(i*2),i*.13)
      S.bone(0,a,end,b.n,.84)
      S.part(1,api.bone(a,end,b.n,.84))
      for(let j=0;j<16;j++) assert.ok(Math.abs(S.data[j]-S.data[j+16])<1e-6)
    }
    pass('骨架直接填列與原三軸矩陣逐值相符（含平行與零長度）',true)
  }
  const batch = g.spider.bt.mesh
  g.spider.bt.shadowN = 0
  batch.layers.set(api.EYE); batch.geometry.instanceCount = 1
  assert.equal(batch.geometry.instanceCount,1)
  batch.onBeforeShadow(); assert.equal(batch.geometry.instanceCount,1); batch.onAfterShadow()
  pass('預繪鏡頭外地形及無角色批次都有實際繪製數量', batch.geometry.instanceCount === 1)
  batch.layers.set(0); batch.onBeforeShadow(); assert.equal(batch.geometry.instanceCount,0); batch.onAfterShadow()
  assert.equal(batch.geometry.instanceCount,1)
  g.spider.bt.shadowN = -1; batch.geometry.instanceCount = 0
  {
    const r=g.ants, b=g.player.b, leg=b.leg, x=b.c.x, far=r.sets[3]
    const stagger=(r.frame+1)%2
    let legs=0, copies=0
    b.leg=function(...args){ legs++; return leg.apply(this,args) }
    for (let i=0;i<60;i++) {
      r.begin(); b.c.x=x+i*.1
      r.push(b,2,stagger)
      r.end(i%2===0); copies+=far.shadowN
      const row=r.sets[2].data
      assert.ok(Math.abs(row[3]-b.c.x)<.0001)
    }
    delete b.leg; b.c.x=x
    pass('60 格中景骨架交錯、逐格平移，陰影只拷貝 30 格',legs===6*30 && copies===30)
    const t=g.trails
    const nodes=[0,1,2].map(i=>({p:b.c.clone().setX(i),n:b.n.clone(),s:1,mode:0}))
    t.list.push({id:1,nodes,rec:false,linked:true,used:0})
    t.update(0)
    const pv=t.aP.version,nv=t.aN.version
    for (let i=0;i<60;i++) t.update(1/60)
    pass('已畫好的費洛蒙 60 格送 10 次濃度、0 次法線', t.aP.version===pv+10 && t.aN.version===nv && nodes[0].s<1)
    t.clear(); t.update(0)
  }
  checkButtons(g, api)
  globalThis.innerWidth = 915; globalThis.innerHeight = 412
  Object.assign(g.input, { left:18,right:18,top:12,bottom:16,enabled:false }); emit('resize')
  pass('單鍵、浮動搖桿、輕推、互換、避開入口把手',!g.input.thumb)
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
  {
    const memory=localStorage, disk=new Map(), queue=[]
    globalThis.localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v),removeItem:k=>disk.delete(k),get length(){return disk.size},key:i=>[...disk.keys()][i]}
    navigator.locks={request:(k,fn)=>new Promise(resolve=>queue.push(()=>resolve(fn())))}
    g.save=api.load()
    g.save.food=77
    const commit=g.persist(); queue.shift()(); await commit
    const key=[...disk.keys()].find(k=>!k.includes(':pending:'))
    disk.set(key+':pending:lost',JSON.stringify({base:null,at:100,save:{...g.save,food:88}}))
    g.newGame(); queue.shift()()
    pass('清除後不能接回空白起點的舊暫存',api.load().food===4)
    delete navigator.locks; globalThis.localStorage=memory; g.save=api.load()
  }
  const ui = new Panels(g, g.hud.root)
  {
    await G.play(2,5)
    const write=localStorage.setItem
    localStorage.setItem=()=>{throw Error('容量不足')}
    g.tally(); g.cheer(); P.wait(3)
    const gift=[g.save.food,g.colony.workers]
    localStorage.setItem=write
    pass('結算寫入失敗會顯示重試',g.mode==='result' && g.saveFailed && ui.p.result.innerHTML.includes('retrySave') && !ui.p.result.innerHTML.includes('data-a="next"'))
    navigator.locks={request:async()=>{throw Error('無法取得鎖')}}
    const retryButton={disabled:false}
    ui.act('retrySave',retryButton)
    assert.ok(g.saving && !await g.saving)
    await new Promise(resolve=>setTimeout(resolve,10))
    pass('非同步失敗仍停在重試',!retryButton.disabled && g.saveFailed && ui.p.result.innerHTML.includes('retrySave'))
    delete navigator.locks
    ui.act('retrySave',retryButton)
    await new Promise(resolve=>setTimeout(resolve,10))
    assert.ok(ui.p.result.innerHTML.includes('data-a="next"'))
    pass('重試只存同一份成績',!g.saveFailed && api.load().ch3===6 && gift[0]===g.save.food && gift[1]===g.colony.workers)
    localStorage.setItem=()=>{throw Error('容量不足')}
    g.persist(); await new Promise(resolve=>setTimeout(resolve,10))
    assert.ok(ui.p.result.innerHTML.includes('retrySave'))
    localStorage.setItem=write; g.persist(); await new Promise(resolve=>setTimeout(resolve,10))
    pass('結算背景補存成功會恢復下一關',ui.p.result.innerHTML.includes('data-a="next"'))
    g.toTitle(); g.newGame(); await G.play(0,0)
    const restored=take(g)
    delete restored.foes
    await g.start(restored.run,migrate({...g.save,snap:restored}).snap)
    pass('舊檔沒有敵軍仍能在同圖續玩',g.mode==='play' && g.input.enabled)
    const food=g.save.food, log=console.error, errors=[]
    console.error=e=>errors.push(e)
    try { await g.start(restored.run,{...restored,foes:[null]}) } finally { console.error=log }
    pass('同圖套用例外回首頁、保留永久進度',errors.length===1 && g.mode==='title' && !api.load().snap && api.load().food===food)
    let writes=0
    localStorage.setItem=(k,v)=>{writes++;write(k,v)}
    const target={dataset:{v:'music'},value:'.25'}
    for(let i=0;i<10;i++) ui.p.menu.fire('input',{target})
    assert.equal(writes,0)
    ui.p.menu.fire('change',{target})
    localStorage.setItem=write
    pass('音量即時調整，放開只存一次',writes===1 && g.save.music===.25 && api.load().music===.25)
    target.value='.43'; ui.p.menu.fire('input',{target}); ui.menu()
    pass('切換設定前保留還沒放手的音量',api.load().music===.43)
  }
  const fired = []
  const sleep = t => new Promise(resolve => setTimeout(resolve, t))
  // 真正的首頁處理函式。先攔下 rAF，確認同步階段不讀檔、不擺關、不預繪。
  {
    g.toTitle()
    const frames = [], heavy = [], originals = []
    globalThis.requestAnimationFrame = fn => frames.push(fn)
    for (const [obj,key] of [[g,'start'],[g,'setup'],[g,'persist'],[g.engine,'warm'],[g.engine,'render'],[g.coach,'reset'],[g.food,'add'],[localStorage,'getItem'],[localStorage,'setItem']]) {
      const orig = obj[key]
      originals.push(()=>obj[key]=orig)
      obj[key] = () => { heavy.push(key) }
    }
    ui.home()
    const button = api.element()
    ui.act('go',button)
    pass('開始同步只排一格，零讀寫、擺關、重設或繪製', button.classList.contains('starting') && frames.length===1 && !heavy.length)
    for (const restore of originals) restore()
    const sleepFrame = () => new Promise(resolve => setTimeout(resolve,4))
    let count=0
    while (frames.length && count<8) { frames.shift()(); count++; await sleepFrame() }
    pass('首頁分格準備後可操作', count>=4 && count<=6 && g.mode==='play' && g.input.enabled)
    delete globalThis.requestAnimationFrame
  }
  const portal = paused => emit('message',{ source:parent, origin:location.origin, data:{type:'portal-pause',paused} })
  const messages=[]
  parent.postMessage=(...msg)=>messages.push(msg)
  g.toTitle()
  assert.ok(ui.p.title.innerHTML.includes('data-a="portal"'))
  ui.act('portal',api.element())
  await G.play(0,0);g.pause()
  assert.ok(ui.p.menu.innerHTML.includes('data-a="portal"'))
  ui.act('portal',api.element())
  delete parent.postMessage
  assert.deepEqual(messages,Array.from({length:2},()=>[{type:'portal-home'},location.origin]))
  pass('首頁和暫停都只送主頁訊息到本網域',g.mode==='pause')
  ui.act('assist',api.element());g.resume();P.wait(11)
  pass('關掉幫忙後停住十一秒不代走',!g.save.assist&&!g.coach.auto&&g.step===0)
  g.pause();ui.act('assist',api.element());g.resume()
  g.coach.tap(hud.x,hud.y);P.wait(5)
  pass('點一次食物標記走到即咬起',g.player.carry?.tag==='seed' && g.coach.idle<6)
  const timing = new Pace(), playTick = api.mainLoop(g,timing,ui)
  g.toTitle()
  await G.play(2,2)
  const moved = g.herd.list[2]
  moved.milk=.24; g.herd.goal=0; g.player.b.c.copy(moved.p)
  assert.ok(g.herd.press() && moved.hero)
  const carried = g.pot.snap()
  g.save.tips=g.save.tips.filter(t=>t!=='k:move')
  g.herd.goal=-1; g.herd.wilt=[.59,.65,.68]
  assert.equal(g.herd.fresh(),0)
  g.herd.wilt=[.8,.76,.7]; g.herd.update(.02,false)
  pass('三葉皆枯也有合法目的地，仍須親手放下',g.herd.fits(g.herd.fresh()) && g.herd.carrying && !known('move'))
  g.pot.clear(); g.pot.restore(carried)
  pass('搬運離開保留原葉、格位及成熟度', g.herd.list.some(a=>a.pad===1 && a.slot===moved.slot && a.milk===.24))
  await G.play(2,4)
  g.step=4; g.pot.raid(1,[]); g.pot.ladies.out=1; g.save.tips=[]
  g.coach.resumeHelp('move'); g.coach.resumeHelp('milk')
  const savedHelp=g.pot.snap(); g.coach.reset(); g.pot.clear(); g.pot.restore(savedHelp)
  pass('重開本局保留採蜜、搬家協助，不記成學會',g.coach.passed('milk') && g.coach.passed('move') && !known('milk') && !known('move'))
  const defense=g.mission.steps[4]
  pass('單獨命中未連拍仍須補波', !defense.done(g) && g.pot.retryWave)
  const retry=take(g)
  delete retry.pot.retryWave; retry.pot.out=0
  await g.start(retry.run,retry)
  pass('舊補波與正式第八波分開',g.pot.retryWave)
  retry.pot.pending=[]
  await g.start(retry.run,retry)
  assert.ok(!g.pot.retryWave)
  g.herd.put(1,3); g.pot.raid(1,[1],60)
  g.player.b.c.copy(g.herd.list.find(a=>a.pad===1).p)
  g.pot.ladies.come(1); P.wait(2.2)
  assert.ok(g.pot.dance && g.rhythm.on)
  g.coach.idle=25; P.wait(6,()=>g.pot.ladies.out>0)
  pass('協助合拍踩翻、不永久學會',g.rhythm.best>=2 && g.pot.ladies.out===1 && g.coach.passed('beat') && !known('beat'))
  const helped=take(g)
  await g.start(helped.run,helped)
  g.pot.raid(1,[])
  pass('續玩保留本局合拍，清完不用補波',defense.done(g) && !known('beat'))
  await G.play(2,2)
  g.step = 1; g.pot.raid(1,[1],4); g.pot.ladies.come(1)
  const enemy = g.pot.ladies.list[0]
  enemy.st = 'eat'; enemy.food = g.herd.list[0]; enemy.b.c.copy(enemy.food.p)
  g.player.b.c.copy(enemy.food.p)
  enemy.t=7; enemy.stun=0; g.save.tips.push('k:beat')
  g.pot.ladies.update(.04)
  pass('進食中學會不縮短期限',!g.pot.ladies.eaten && g.pot.snap().active[0].meal===8)
  enemy.t=8.2; enemy.stun=.5; g.pot.ladies.update(.04)
  pass('超過期限但暈眩不吃',enemy.t>enemy.meal && enemy.st==='eat' && !g.pot.ladies.eaten)
  enemy.stun=0; enemy.t=0; g.save.tips=[]
  playTick(17)
  const state = () => [g.clock,enemy.t,g.pot.wave,g.pot.waveT,...g.player.b.c.toArray(),g.rhythm.t,timing.age,timing.mute]
  const frozen = state()
  portal(true)
  for (let i=2;i<400;i++) playTick(i*17)
  assert.deepEqual(state(),frozen)
  portal(false); playTick(20000)
  assert.deepEqual(state(),frozen)
  playTick(20017)
  pass('外層暫停期間及恢復首格不推進，下一格正常', g.clock > frozen[0] && g.clock-frozen[0] < .02 && enemy.t > frozen[1])
  await G.play(0,0); g.pause()
  hud.banner('x','x',1);hud.toast('x','x');hud.beat(1,true)
  const times = [hud.toastT,hud.comboT,hud.noteT,hud.bt]
  playTick(20100); playTick(20300)
  assert.deepEqual([hud.toastT,hud.comboT,hud.noteT,hud.bt],times)
  pass('手動暫停凍結橫幅', hud.bt>0 && hud.b.banner.classList.contains('on'))
  ui.act('ask-restart',api.element())
  assert.match(ui.p.menu.innerHTML,/aria-label="否"/)
  ui.act('cancel',api.element())
  assert.match(ui.p.menu.innerHTML,/data-a="ask-restart"/)
  delay(() => fired.push('星星'), 40)
  portal(true); delay(() => fired.push('教學'), 5)
  await sleep(70); assert.deepEqual(fired, [])
  assert.equal(g.mode,'pause')
  portal(false); await sleep(680); pointer('pointerup',7)
  pass('入口網站凍結、取消重來、保留手動暫停', fired.join() === '教學,星星' && g.mode === 'pause')
  g.resume(); P.wait(.1)
  assert.ok(hud.bt<times[3] && hud.bt>0)
  g.toTitle()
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
  fresh();await G.play(1,0)
  {
    const sugar=g.food.byTag('sugar')
    // 舊存檔可能在沒有橋的遠岸咬著方糖，或游過去直接點食物。
    g.player.b.c.copy(sugar.c);g.player.grip=sugar;sugar.player=0
    g.coach.guide('bite',sugar.c,'',.05)
    assert.ok(!g.player.grip&&sugar.player===-1)
    g.coach.guide('bite',sugar.c,'',.05)
    pass('對岸無橋先鬆口，不能馬上再咬住方糖',g.coach.target!==sugar.c&&g.coach.action!=='grip'&&!known('grip'))
  }
  fresh(); await G.play(0,0); P.wait(60)
  pass('無操作六十秒只幫一次，停在回巢提示',g.step===2&&g.player.carry?.tag==='seed'&&!g.coach.auto&&!g.save.tips.length)
  fresh(); await G.play(0,0); g.save.tips.push('k:stick','k:bite')
  P.wait(19.8)
  pass('咬過種子，二十秒前仍等待',g.coach.ready&&!g.player.carry)
  P.wait(.6)
  pass('二十秒補咬，下一步重新等待',g.player.carry?.tag==='seed'&&!g.coach.auto)
  fresh(); await G.play(0,0); P.wait(3.3)
  pass('三秒示範，不記學會', g.coach.replayed && !g.coach.helping && !g.save.tips.length)
  P.wait(3.2)
  pass('第一次推桿六秒不代走',!g.coach.helping&&!known('stick'))
  P.wait(14);pass('二十秒再示範，不代走',g.step===0&&!g.coach.helping&&g.coach.replayed)
  P.wait(4.8)
  pass('示範後單步救援不學會',g.coach.helping && g.walked>0 && !known('stick'))
  pointer('pointerdown',1,document.body,125,200)
  pointer('pointermove',1,document.body,76,200);P.wait(.08)
  assert.ok(g.input.move()[0]<0);pointer('pointercancel',1)
  pass('觸碰接回控制', !g.coach.helping && !g.input.thumb && !g.input.helpX && !g.input.helpY)
  fresh();await G.play(0,0);g.coach.miss(2);P.wait(.2)
  pass('連錯兩次重播',g.coach.replayed&&g.coach.gest==='stick')
  await g.nest.prepare(true)
  P.wait(25);assert.ok(g.coach.helping)
  g.enterNest(); g.save.food = 24; g.nest.sel = 1; g.nest.act('build','nursery')
  g.leaveNest()
  pass('進巢取消協助，親手挖房算學會', !g.coach.helping && known('room') && g.save.rooms.some(r=>r.id==='nursery'))
  fresh()
  await G.play(0, 1)
  const snap = take(g); snap.items = []; snap.step = 0
  await g.start(snap.run, snap); P.wait(4)
  pass('舊檔缺腿仍結算', g.mode === 'result')
  fresh();await G.play(0,1)
  P.follow(()=>!!g.player.grip,15);P.wait(.8)
  pass('負重時自動召伴與留路',!!g.player.grip&&g.coach.tracing&&known('grip'))
  g.pause();const savedClock=g.clock;P.wait(1);assert.equal(g.clock,savedClock)
  g.resume();P.follow()
  pass('恢復後單鍵扛回家',g.mode==='result'&&g.result.stars[0])
  await G.play(2, 2)
  const pot = g.pot
  pot.raid(1, [2, 3], 4); pot.ladies.come(1); pot.ladies.come(1)
  pot.ladies.list[0].st = 'out'
  const partial = pot.snap()
  pot.ladies.list[1].st = 'back'
  const all = pot.snap()
  assert.equal(partial.active.length, 2); assert.equal(all.active.length, 2); assert.deepEqual(all.pending, [2,3])
  pot.clear(); pot.restore(partial)
  pass('瓢蟲保留離場及後續波次', pot.ladies.list.length === 2 && pot.ladies.list[0].st === 'out' && pot.snap().pending.join() === '2,3')
  pot.clear(); pot.restore(all)
  g.step = 1
  for (let i=0;i<100;i++) pot.update(.05,false)
  pass('翻倒和飛走未播完不提前倒數', pot.ladies.active && pot.snap().wait===4 && pot.snap().pending.length===2)
  for (let i=0;i<20;i++) pot.update(.05,false)
  assert.ok(!pot.ladies.active && pot.snap().wait<4)
  await G.play(2,1)
  const h=g.herd,B=P.B
  h.list[0].milk=1;g.player.b.c.copy(h.list[0].p);P.wait(.2)
  P.press('bite');P.wait(.2)
  pass('點一次開始採蜜',!!h.cur)
  h.cur.fear=.15;P.wait(.35)
  assert.ok(!h.cur && !g.input.helpHold)
  P.press('bite');P.wait(.2)
  pass('採蜜被嚇斷後可再次點按，不會鎖住',!!h.cur)
  g.pause();P.wait(.5);assert.ok(!h.cur)
  g.resume();P.wait(.3);P.press('bite');P.wait(2)
  pass('恢復再點一次完成採蜜',h.honey>0 && known('milk'))
  await G.day(G.pick('honey'))
  pass('每日採蜜不沿用上局枯萎值', h.thirst === 2.6 && Math.max(...h.wilt) < .35)
  await G.play(2, 0)
  const rain = pot.rain, over = rain.over, c = g.player.b.c
  rain.over = () => ({x: c.x - 1, z: c.z}); g.input.mx = 1
  g.coach.guide(null,B.dock,'',.1);c.x+=10;rain.hits++;rain.over=()=>null;g.coach.guide(null,B.dock,'',.1);rain.over=over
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
  g.coach.auto=true;hit();g.coach.stopHelp()
  hit(); assert.ok(!known('beat')); hit()
  pass('漏拍與協助都不算玩家連續兩拍', known('beat'))
  const routes=['m1','m2','m3','m4','k1','k2','k3','b1','b2','b3','b4']
  for(const id of routes){
    const ch = 'mkb'.indexOf(id[0])
    g.colony.reset(16, 2); P.log.length = 0
    await G.play(ch,+id[1]-1); const result=P.follow()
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
  P.follow(()=>g.step===4&&g.pot.dance);P.wait(.1);P.press('bite');P.wait(.1)
  g.persist()
  const saved = api.load().snap
  assert.equal(saved.pot.pending.length, 7)
  assert.ok(saved.pot.active[0].grip < 1)
  P.follow(()=>g.step===5)
  assert.equal(g.step, 5)
  assert.ok(g.pot.ladies.out > 0)
  const reward = g.reward, gifts = []
  g.reward = function (...args) {
    const w = this.colony.workers, food = this.save.food
    const result = reward.apply(this, args)
    gifts.push([this.colony.workers - w, this.save.food - food])
    return result
  }
  P.follow()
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
  P.follow()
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
  g.coach.guide('bite',g.herd.list[0].p,'',.1)
  pass('帶蜜露時引導回巢',g.coach.target===P.NEST && g.coach.op==='stick')
  await G.play(2,5);g.save.tips=[];P.wait(1)
  pass('拼橋第一格有光路與單鍵',g.fx.scent===g.coach.target&&!hud.b.bite.hidden)
  P.wait(9.1)
  pass('初次拼橋十秒仍等玩家親手按',g.step===0&&!known('weave'))
  P.wait(15.3)
  pass('卡住只補一拍，不記親手完成',g.step===1&&!known('weave'))
  pointer('pointerdown',5,hud.b.bite);pointer('pointerup',5,hud.b.bite);P.wait(.3)
  pass('拼橋單指按一下只前進一格',g.step===2&&!g.hurts)
  g.pause()
  const row=api.load().snap,raft=g.pot.raft
  g.toTitle();await g.start(row.run,row)
  pass('拼橋讀檔恢復原本格數和目標',g.step===2 && g.pot.raft===raft && !!g.coach.target && g.coach.ready)
  P.follow()
  pass('拼橋結算的下一關通往雨夜',g.mode==='result' && g.result.next.ch===2 && g.result.next.i===6)
  for(const time of [60.001,60]){
    await G.play(2,5)
    for(let n=0;n<15;n++){
      P.wait(.25)
      if(n===14)g.clock=time-.05
      pointer('pointerdown',5,hud.b.bite);pointer('pointerup',5,hud.b.bite)
      g.frame(.05,.05)
      assert.equal(g.wave,n+1)
    }
    P.wait(6)
    assert.deepEqual(g.result.stars,[true,time<=60,true])
    pass('拼橋時間鎖定與星等 '+time,g.mode==='result'&&g.result.time===time)
  }
  await G.day('2027-01-07')
  g.save.ch3=5; g.save.stars[13]=0
  ui.home(); ui.chap()
  pass('有每日續玩仍標出花盆第六關',g.entry.kind==='day' && ui.p.title.innerHTML.includes('data-a="chap" class="new"') && /class="lv now"[^>]*data-c="2" data-m="5"/.test(ui.p.chap.innerHTML))
  await (await import('./flood.mjs')).checkFlood(g,api,ui,pass)
  await (await import('./living.mjs')).checkLiving(g,api,ui,pass)
  await G.day('2027-01-07')
  // 中斷時仍由同一隻工蟻持有物品，不能留下一個再也拿不起來的空殼。
  await G.play(0,0)
  const seed=g.food.byTag('seed')
  g.player.carry=seed; seed.holder=g.player.b
  g.enterNest();g.leaveNest()
  pass('持物進出蟻巢保留雙向連結',g.mode==='play'&&g.player.carry===seed&&seed.holder===g.player.b)
  await G.play(1,2)
  g.step=1;g.beetle.st='dying';g.beetle.hp=0
  const defeated=api.take(g)
  await g.start(defeated.run,defeated)
  pass('首領死亡演出中續玩直接搬獵物',!g.beetle.active&&g.beetle.item&&g.beetle.item===g.food.byTag('beetle'))
  await G.play(2,3)
  g.onFounded();g.step=3;g.trails.update(.05)
  const stroke=g.trails.cur
  g.pause();g.resume()
  pass('婚飛暫停保留新巢起點',!!stroke && stroke===g.trails.cur && stroke.nodes.length>0)
  G.tp(251,-71);g.trails.update(.05)
  const homeward=api.take(g)
  await g.start(homeward.run,homeward)
  pass('婚飛續玩從最後的留香位置出發',g.trails.cur?.nodes.length===2&&Math.abs(g.player.b.c.x-251)<4)
  g.trails.cancelStroke();g.guide(0)
  pass('婚飛斷路先指回新巢',g.coach.target.x>250)
  await G.day('2027-01-07')
  pass('每日與婚飛各保留一局',api.load().parked?.pot?.nest2&&api.load().snap.run.kind==='day')
  const raw = api.load()
  api.isolateMeasurement(); fresh(); await G.play(0, 1); G.tp(70, 33); P.wait(6); g.pause(); g.toTitle()
  pass('量測後重開、跳關、自動存、暫停及回首頁均不落盤', raw.snap?.run.kind === 'day' && JSON.stringify(raw) === JSON.stringify(api.load()))
  // 另一個模組代表另一頁，建立 Game 後不重讀，從首頁真正進關再比對磁碟。
  const page=await api.newPage(), oldKey='ant-empire-save'
  const oldDisk=new Map([[oldKey,JSON.stringify({...g.save,snap:null,mission:0,ch2:0,ch3:0,food:41})]])
  const memory=globalThis.localStorage
  globalThis.localStorage={getItem:k=>oldDisk.get(k)??null,setItem:(k,v)=>oldDisk.set(k,v)}
  const tab=new page.Game(), menu=new page.Panels(tab,tab.hud.root)
  await tab.init(()=>{}); menu.home()
  page.mainLoop(tab,new page.Pace(),menu)
  portal(true); portal(false)
  assert.equal(oldDisk.size,1)
  oldDisk.set(oldKey,JSON.stringify({...tab.save,food:49}))
  menu.soon=fn=>fn(); menu.act('go',api.element())
  pass('同一首頁跨頁更新後進關拒絕覆寫',tab.mode==='play' && tab.save.food===41 && tab.saveFailed && document.body.classList.contains('conflicted') && oldDisk.size===1 && JSON.parse(oldDisk.get(oldKey)).food===49)
  globalThis.localStorage=memory
  await (await import('./march.mjs')).checkMarch(g,api,pass)
  await (await import('./garden.mjs')).checkGarden(g,api,pass)
  console.log(n + '/' + n + ' 回歸通過')
  console.log(routes.length + 9 + '/' + (routes.length + 9) + ' 故事通過')
}
