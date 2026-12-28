// 由 node tools/sim.mjs 呼叫，使用遊戲本身的規則和記憶體存檔。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// 讀實際樣式的尺寸及錨點。這只驗證矩形，不代替瀏覽器 hit-test。
function buttonStyles() {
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
  const layout = (key,tight) => ({...box(key), ...tight && css.includes('.tight .'+key+'{') ? rule('tight .'+key) : {}})
  return { css, rule, box:layout }
}

// 慢反應模擬使用 CSS 錨點算出觸控中心，逐顆檢查圓形命中範圍。
export function touchPad(g, api) {
  const { rule, box } = buttonStyles()
  const { right, top, bottom } = g.input
  const buttons = ['bite','rally','drop','phero','enter','assist','pause'].map(key => {
    const b = box(key === 'pause' ? 'btn.small' : key,g.input.tight), r = b.width/2, node = g.hud.b[key]
    const x = key === 'assist' ? parseFloat(node.style.left)+r : innerWidth-right-(b.right || 0)-r
    const y = key === 'pause' ? top+r : innerHeight-bottom-(key==='enter'||key==='assist'?0:rule('acts').bottom)-(b.bottom || 0)-r
    return { key, node, r, x, y }
  })
  const visible = b => !b.node.classList.contains('gone') && (!['enter','assist','drop'].includes(b.key) || b.node.classList.contains('on'))
  let owner
  return (type,key) => {
    if (type === 'pointerdown') {
      assert.ok(g.hud.b.hud.classList.contains('on') && !g.hud.b.hud.classList.contains('fin'))
      const { x,y,r } = buttons.find(b => b.key===key)
      assert.ok(x-r>=innerWidth*.45 && x+r<=innerWidth-right && y-r>=top && y+r<=innerHeight-bottom)
      const hit = buttons.filter(b => visible(b) && Math.hypot(x-b.x,y-b.y)<=b.r)
      assert.deepEqual(hit.map(b=>b.key),[key])
      owner = hit[0]
    }
    assert.equal(owner.key,key)
    if (type==='pointerdown') api.touchAt(type,2,owner.x,owner.y,buttons.filter(visible))
    else api.pointer(type,2,owner.node,owner.x,owner.y)
    if (type === 'pointerup') owner = null
  }
}

function checkButtons(g, api) {
  const { css, rule, box } = buttonStyles()
  for (const [w, h, left, right, top, bottom] of [[915,412,18,18,12,16], [568,320,48,18,12,21], [522,320,18,48,12,21], [480,320,18,48,12,21], [420,280,18,48,12,21], [400,280,18,48,12,21], [380,280,18,48,12,21], [640,320,44,44,24,24]]) {
    globalThis.innerWidth = w; globalThis.innerHeight = h
    Object.assign(g.input, { left,right,top,bottom,enabled:true }); api.emit('resize')
    const bounds = []
    const add = (key,x,y,b) => {
      assert.ok(b.width >= 56 && b.height >= 56 && x >= left && y >= top && x + b.width <= w-right && y + b.height <= h-bottom, key)
      for (const [name,X,Y,W,H] of bounds) assert.ok(x+b.width<=X || y+b.height<=Y || X+W<=x || Y+H<=y, key+' × '+name)
      assert.ok(x >= g.input.boundary, key+' × stick')
      bounds.push([key,x,y,b.width,b.height])
    }
    for (const key of ['bite','rally','phero','drop']) {
      const b = box(key,g.input.tight), hand = box('r-'+key,g.input.tight)
      assert.equal(b.right + b.width/2, hand.right)
      assert.equal(b.bottom + b.height/2, hand.bottom)
      add(key, w-right-b.right-b.width, h-bottom-rule('acts').bottom-b.bottom-b.height,b)
    }
    const door = box('enter',g.input.tight), pause = box('btn.small'), help = box('assist',g.input.tight)
    if (h<=300) {
      const small = css.match(/@media\(max-height:300px\)\{\.enter\{width:(\d+)px;height:(\d+)px/)
      door.width=+small[1]; door.height=+small[2]
    }
    add('enter',w-right-door.right-door.width,h-bottom-door.bottom-door.height,door)
    add('pause',w-right-pause.width,top,pause)
    const hud = g.hud
    hud.flag('assist','on',true)
    add('assist',parseFloat(hud.b.assist.style.left),h-bottom-help.height-(help.bottom||0),help)
    if (g.input.tight) {
      const statsBottom=top+Math.ceil(14*1.45)
      for (const [name,,y] of bounds) if (name==='assist' || name==='enter') assert.ok(y>=statsBottom,name+' × stats')
      assert.equal(g.input.assistY,bounds.at(-1)[2]+help.height/2)
    }
    const combo = rule('combo'), bite = bounds.find(b=>b[0]==='bite'), drop = bounds.find(b=>b[0]==='drop')
    assert.ok(bite[2]+combo.top >= drop[2]+drop[4])
    for (const on of [false,true]) {
      hud.flag('drop','on',on); hud.beatAt(0)
      const scale = +hud.beatEl.style.transform.match(/[\d.]+/)[0]
      for (const [k,X,Y,W,H] of bounds) if (['rally','phero'].includes(k) || on && k==='drop') {
        const gap = Math.hypot(bite[1]+bite[3]/2-X-W/2,bite[2]+bite[4]/2-Y-H/2)
        assert.ok((bite[3]/2-rule('beat').inset)*scale + W/2 < gap)
      }
    }
    const buttons = bounds.map(([key,x,y,w,h])=>({node:hud.b[key],x:x+w/2,y:y+h/2,r:w/2}))
    const assist = buttons.find(b=>b.node===hud.b.assist)
    api.touchAt('pointerdown',7,assist.x,assist.y,buttons)
    api.pointer('pointerup',7,assist.node)
    assert.ok(g.input.take('assist') && !g.input.thumb)
    const hand = document.querySelector('.gk'), mid = parseFloat(hand.style.left), span = parseFloat(hand.style['--reach'])
    assert.ok(span > 0 && css.includes('translateX(calc(var(--x)*var(--reach)*-1))') && css.includes('translateX(calc(var(--x)*var(--reach)))'))
    for (const sign of [-1,1]) {
      const x = mid - sign*span, y = parseFloat(hand.style.top) || rule('gk').top*h/100
      const rotated = g.input.tight && css.includes('transform-origin:26px 9px;transform:rotate(90deg)')
      const palm=rule('gh'), pad=9
      const L=mid-span+(rotated ? -palm.height-palm.top : palm.left)-pad
      const R=mid+span+Math.max(16,rotated ? -palm.top : palm.width+palm.left)+pad
      const T=y+Math.min(-13,rotated ? palm.left : palm.top)-pad
      const B=y+(rotated ? palm.width+palm.left : palm.height+palm.top)+pad
      for (const [key,X,Y,W,H] of bounds) assert.ok(B<=Y || T>=Y+H || R<=X || L>=X+W, 'look × '+key+' '+w)
      g.coach.reset(); g.save.tips = ['k:stick']
      g.player.spawn(0,-70,0,1)
      const target = g.player.b.c.clone().add(g.player.camF.clone().applyAxisAngle(g.player.b.n,-sign*1.3).multiplyScalar(48))
      g.coach.guide(null,target,.4,0)
      assert.equal(g.coach.op,'look')
      for (let i=0; i<8 && !g.coach.knows('look'); i++) {
        assert.equal(g.coach.op,'look', JSON.stringify([w,sign,i,g.coach.err,g.coach.turned,g.player.b.fly]))
        api.touchAt('pointerdown',8,x,y,buttons)
        api.pointer('pointermove',8,document.body,mid+sign*span,y)
        assert.ok(!g.input.thumb && g.input.dx*sign > 0)
        g.coach.tick(.03); g.player.update(.03); api.pointer('pointerup',8)
        g.coach.guide(null,target,.1,0)
      }
      assert.ok(g.coach.knows('look'))
    }
    if (w===480) {
      g.coach.reset(); g.save.tips=['k:stick']; g.player.spawn(0,-70,0,1)
      const rear = g.player.b.c.clone().add(g.player.camF.clone().applyAxisAngle(g.player.b.n,-2.9).multiplyScalar(48))
      g.coach.guide(null,rear,.4,0)
      for (let i=0;i<6;i++) {
        g.input.dx = i%2 ? -.372 : .372
        g.coach.tick(.03); g.player.update(.03); g.coach.guide(null,rear,.1,0)
      }
      assert.ok(!g.coach.knows('look') && g.coach.replayed && Math.abs(g.coach.err)>2)
    }
    const project = hud.project
    hud.flag('assist','on',true)
    bounds.push(['goal',left,top,146,46],['colony',w-right-62-150,top,150,25])
    hud.flag('enter','on',true); hud.flag('drop','on',true); hud.flag('mark','big',true)
    const tx = Math.min(225,g.input.boundary-2)
    api.pointer('pointerdown',9,document.body,tx,110)
    hud.marker(g.player.b.c, 50); hud.side = 1
    hud.project = () => ({ x:w, y:h, back:true }); hud.track(g.engine.cam); hud.project = project
    const [mx,my] = hud.b.mark.style.transform.match(/[\d.]+/g).map(Number)
    const radius = rule('mark span').width / 2 * rule('mark.big span').scale
    for (const [key,X,Y,W,H] of bounds) assert.ok(mx+radius<=X || mx-radius>=X+W || my+radius<=Y || my-radius>=Y+H, 'marker × '+key)
    assert.ok(Math.hypot(mx-tx,my-110) >= 62+radius)
    api.pointer('pointerup',9)
    if (w===480) for (const ty of [160,181]) {
      api.pointer('pointerdown',9,document.body,139,ty)
      hud.project = () => ({ x:w, y:h, back:true }); hud.track(g.engine.cam); hud.project = project
      const [x,y] = hud.b.mark.style.transform.match(/[\d.]+/g).map(Number)
      assert.ok(Math.hypot(x-139,y-ty) >= 62+radius)
      for (const [key,X,Y,W,H] of bounds) assert.ok(x+radius<=X || x-radius>=X+W || y+radius<=Y || y-radius>=Y+H,'marker × '+key)
      api.pointer('pointerup',9)
    }
    if (w===420) {
      api.pointer('pointerdown',10,document.body,108,158)
      hud.project=()=>({x:w,y:h,back:true}); hud.track(g.engine.cam); hud.project=project
      const [x,y]=hud.b.mark.style.transform.match(/[\d.]+/g).map(Number)
      const r=hud.b.mark.classList.contains('compact') ? Math.max(rule('mark span').width/2*rule('mark.compact span').scale,36*rule('mark.compact i').scale) : radius
      assert.ok(Math.hypot(x-108,y-158)>=62+r)
      for (const [key,X,Y,W,H] of bounds) assert.ok(x+r<=X || x-r>=X+W || y+r<=Y || y-r>=Y+H,'compact × '+key)
      api.pointer('pointerup',10)
    }
    if (w===915) {
      hud.flag('mark','big',false); hud.mv.fill(0)
      const arrow={style:{}}
      hud.b.mark.firstElementChild=arrow
      hud.project=()=>({x:457,y:110,back:false}); hud.track(g.engine.cam); hud.project=project
      assert.equal(arrow.style.transform,'rotate(90deg)')
    }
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
  const before = fl.got
  touchMote()
  const once = fl.got
  fl.next = 9; touchMote()
  check('重碰練習光點只加一次分', once === before+1 && fl.got === once && fl.next === 10)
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
  api.pointer('pointerdown',11,g.hud.b.bite); pot.update(.01,false)
  l.list[0].grip = .01; pot.stomp(1); pot.update(.01,false)
  check('合拍打飛後持續按住不採蜜', !h.cur && !!h.ripe())
  api.pointer('pointerup',11,g.hud.b.bite)
  api.pointer('pointerdown',12,g.hud.b.bite); pot.update(.01,false)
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
  g.coach.guide(final.hint(g),final.at(g),.1,0)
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
  for(let attempt=0;attempt<2 && !g.pot.ladies.out;attempt++) {
    for(let n=0;n<2;n++) g.coach.guide(null,defense.at(g),21,0)
    assert.ok(g.coach.offered && hud.b.assist.classList.contains('on'))
    pointer('pointerdown',14,hud.b.assist); pointer('pointerup',14,hud.b.assist)
    P.wait(5.2,()=>g.pot.ladies.out>0)
  }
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
  hud.toast('x','x'); hud.beat(1,true)
  const times = [hud.toastT,hud.comboT,hud.noteT,hud.bt]
  playTick(20100); playTick(20300)
  assert.deepEqual([hud.toastT,hud.comboT,hud.noteT,hud.bt],times)
  pass('手動暫停凍結橫幅', hud.bt>0 && hud.b.banner.classList.contains('on'))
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
  await G.play(2, 3); P.wait(.3)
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
  T.clear(); g.save.tips = []
  assert.ok(hud.b.phero.classList.contains('gone'))
  g.onFounded(); P.wait(.4)
  assert.ok(!hud.b.phero.classList.contains('gone') && g.pot.founded)
  pointer('pointerdown',3,hud.b.phero); P.wait(.2)
  assert.ok(T.cur)
  pointer('pointerdown',8,hud.b.phero); pointer('pointercancel',8,hud.b.phero); P.frame()
  assert.ok(T.cur && g.input.phero)
  pointer('pointercancel',3,hud.b.phero)
  pass('費洛蒙只跟第一指，取消不完成路線', !T.cur && !T.list.length)
  pointer('pointerdown',3,hud.b.phero); P.wait(.2)
  assert.ok(T.cur); portal(true); portal(false); pointer('pointerup',3,hud.b.phero)
  pass('暫停取消費洛蒙', !T.cur && !T.list.length && !known('phero'))
  await G.play(2,3)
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
  assert.equal(partial.active.length, 2); assert.equal(all.active.length, 2); assert.deepEqual(all.pending, [2,3])
  pot.clear(); pot.restore(partial)
  pass('瓢蟲保留離場及後續波次', pot.ladies.list.length === 2 && pot.ladies.list[0].st === 'out' && pot.snap().pending.join() === '2,3')
  pot.clear(); pot.restore(all)
  g.step = 1
  for (let i=0;i<100;i++) pot.update(.05,false)
  pass('翻倒和飛走未播完不提前倒數', pot.ladies.active && pot.snap().wait===4 && pot.snap().pending.length===2)
  for (let i=0;i<20;i++) pot.update(.05,false)
  assert.ok(!pot.ladies.active && pot.snap().wait<4)
  await G.play(2, 1)
  const h = g.herd, aphid = h.list[0]
  assert.equal(h.thirst, .4)
  g.player.b.c.copy(aphid.p); aphid.milk = 1
  pointer('pointerdown',4,hud.b.bite); P.wait(1.15)
  assert.ok(h.cur && h.fill >= .66 && h.fill <= 1)
  pointer('pointerdown',5,hud.b.bite); pointer('pointerup',5,hud.b.bite); P.frame()
  pass('第二指放開不結束金圈長按', !!h.cur && g.input.hold && !h.honey)
  pointer('lostpointercapture',4,hud.b.bite); P.frame()
  pass('失去指標不算成功放手', !h.cur && !h.honey && !known('milk'))
  pointer('pointerdown',4,hud.b.bite); P.wait(1.15)
  assert.ok(h.cur && h.fill >= .66 && h.fill <= 1)
  pointer('pointerdown',5,hud.b.pause); pointer('pointerup',4,hud.b.bite); P.frame()
  pass('第二指先暫停，第一指同格放開不採蜜',g.mode==='pause' && !h.honey && !known('milk'))
  pointer('pointerup',5,hud.b.pause); g.resume()
  g.save.tips.push('k:milk')
  pointer('pointerdown',4,hud.b.bite); P.wait(1.15)
  pass('已學會的金圈內立即示範放手',h.fill>=.66 && h.fill<=1 && g.coach.gest==='release')
  g.save.tips=g.save.tips.filter(t=>t!=='k:milk')
  portal(true); portal(false); pointer('pointerup',4,hud.b.bite); P.wait(.2)
  pass('暫停不採蜜', !h.cur && !h.honey && !known('milk'))
  g.coach.guide('hold', aphid.p, .1, 0)
  const beforeTap = g.coach.wrong
  for (let j=0; j<2; j++) {
    pointer('pointerdown',4,hud.b.bite); P.wait(.04)
    pointer('pointerup',4,hud.b.bite); P.wait(.06)
  }
  pass('極短點按各算一次，兩次後重播', g.coach.wrong === beforeTap+2 && g.coach.replayed && !h.honey)
  const short = g.coach.wrong
  for (let j=0;j<2;j++) { pointer('pointerdown',4,hud.b.bite); pointer('pointerup',4,hud.b.bite) }
  P.frame()
  pass('同一格按錯兩下都記錄', g.coach.wrong === short+2 && !h.honey)
  g.clock = 95; h.cur = aphid; h.fill = .3; g.player.b.c.copy(aphid.p); h.stroke(.01, false)
  pass('太早放手不算採蜜', !h.honey && !known('milk') && g.coach.wrong > 0)
  pointer('pointerdown',4,hud.b.bite); P.wait(2.1)
  pass('採蜜過頭持續提示放手', h.needsRelease && g.coach.gest === 'release')
  pointer('pointerup',4,hud.b.bite)
  const late = take(g); await g.start(late.run,late)
  pass('過晚放手續玩保留慢速輔助', h.slowRelease && !h.needsRelease)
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
  g.fx.scent=g.player.b.c; hud.side=-1; g.engine.post.aperture=.45
  await G.play(2,5)
  P.wait(1)
  pass('拼橋清除上一關光點與側向、恢復光圈',!g.fx.scent && !hud.side && g.engine.post.aperture>.85)
  const pressKey=(key,id=5)=>{pointer('pointerdown',id,hud.b[key]);pointer('pointerup',id,hud.b[key])}
  pressKey('rally'); P.frame()
  const cards=g.coach.list()
  pass('拼橋重看只示範剩餘順序',cards.length===14 && cards.every(o=>o.op==='weave') && cards.slice(0,2).every(o=>o.gest==='bite'))
  pressKey('bite');pressKey('bite');pressKey('bite');pressKey('rally');P.frame()
  pass('同格先放開再連按每下都算',g.step===5 && !g.hurts)
  pointer('pointerdown',5,hud.b.bite);pointer('pointerdown',6,hud.b.rally);P.frame()
  pointer('pointerup',5,hud.b.bite);pointer('pointerup',6,hud.b.rally);P.frame()
  pass('重疊雙按只判錯一次',g.step===5 && g.hurts===1)
  for(const cancel of [5,6,0]) {
    pointer('pointerdown',5,hud.b.bite); P.frame(); pointer('pointerdown',6,hud.b.rally); P.frame()
    for(const id of [5,6]) pointer(id===cancel?'pointercancel':'pointerup',id,hud.b[id===5?'bite':'rally'])
    P.frame(); assert.equal(g.step,5); assert.equal(g.hurts,cancel?1:2)
  }
  pass('跨格雙按和任一指取消判定一致',true)
  await G.play(2,5)
  g.save.tips = []
  P.wait(41)
  assert.ok(g.coach.offered && g.step===0 && !known('weave'))
  pressKey('assist',7); pressKey('rally'); P.frame()
  pass('同格手動召集優先，協助不多判一拍',g.step===1 && !g.hurts && !g.coach.helping)
  await G.play(2,5); P.wait(41)
  P.press('assist'); P.wait(.4)
  assert.equal(g.step,1)
  P.press('bite'); P.wait(.3); P.press('bite'); P.wait(.4)
  pass('拼橋不代按，協助一拍不記整組學會', g.step===3 && g.pot.raft===1 && !known('weave'))
  for(let i=3;i<15;i++){ pressKey(g.coach.lit); P.frame() }
  P.wait(6,()=>g.mode==='result')
  pass('拼橋結算的下一關通往雨夜',g.mode==='result' && g.result.next.ch===2 && g.result.next.i===6)
  await G.day('2027-01-07')
  g.save.ch3=5; g.save.stars[13]=0
  ui.home(); ui.chap()
  pass('有每日續玩仍標出花盆第六關',g.entry.kind==='day' && ui.p.title.innerHTML.includes('data-a="chap" class="new"') && /class="lv now"[^>]*data-c="2" data-m="5"/.test(ui.p.chap.innerHTML))
  await (await import('./flood.mjs')).checkFlood(g,api,ui,pass)
  await G.day('2027-01-07')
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
  console.log(n + '/' + n + ' 回歸通過')
  console.log(routes.length + 4 + '/' + (routes.length + 4) + ' 故事通過')
}
