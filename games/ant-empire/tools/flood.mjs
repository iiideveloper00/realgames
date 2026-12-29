import assert from 'node:assert/strict'

// 全程走首頁、選關、真實指標事件、存檔和結果面板。只省略兩次輸入間的重繪。
export async function checkFlood(g,api,ui,pass) {
  const old={...g.save,mission:4,ch2:3,ch3:6,chap:2,snap:null,tips:[],stars:Array(14).fill(2),best:Array(14).fill(41)}
  g.save=api.migrate(old)
  const fresh=g.save
  pass('全破舊檔保留前十四格，新進度接雨夜',fresh.stars[13]===2 && fresh.best[13]===41 && fresh.best[14]===0 && g.entry.i===6)
  ui.home()
  pass('首頁發光卡直達雨夜',ui.p.title.innerHTML.includes('data-c="2" data-m="6"'))
  const soon=ui.soon
  ui.soon=fn=>fn()
  async function enter(action,b=api.element()) {
    let start
    const fn=g.start
    g.start=function(...args){return start=fn.apply(this,args)}
    try { ui.act(action,b)
      if(action==='next'){
        assert.ok(ui.p.trip.classList.contains('route')&&!start)
        ui.p.trip.onclick()
      }
      assert.ok(start); await start } finally { g.start=fn }
    const view=g.burrow
    assert.equal(g.mode,'play'); assert.ok(view)
    const draw=view.draw.bind(view)
    view.draw=()=>{}
    return {view,sim:view.sim,draw}
  }
  const wait=seconds=>{for(let i=0;i<seconds*20;i++)g.frame(.05,.05)}
  function drag(view,path) {
    const p=(type,v)=>api.pointer(type,123,view.canvas,...view.screen(v))
    p('pointerdown',path[0])
    for(let i=1;i<path.length;i++) {
      const [x,y]=path[i-1],[u,v]=path[i]
      for(let j=1;j<=12;j++) { p('pointermove',[x+(u-x)*j/12,y+(v-y)*j/12]); wait(.05) }
    }
    p('pointerup',path.at(-1))
  }
  const card=api.element(); card.dataset.c='2'; card.dataset.m='6'
  let {view,sim,draw}=await enter('play',card)
  drag(view,[sim.guide[0],[10,22]])
  wait(.4); draw()
  const spring=sim.springs[0]
  pass('未挖通已有水流，未拿到學會或排水',spring.front>3 && !spring.connected && sim.target===0 && !g.save.tips.length)
  const partial=new sim.constructor(false,false,sim.seed,sim.rank,sim.snapshot())
  assert.deepEqual(partial.snapshot(),sim.snapshot())
  for(const [w,h,l,r] of [[522,320,18,48],[522,320,48,18],[915,412,18,18]]) {
    globalThis.innerWidth=w; globalThis.innerHeight=h
    Object.assign(g.input,{left:l,right:r}); view.resize()
    const [x,y]=view.screen([0,0]), [right,bottom]=view.screen([80,36])
    assert.ok(x>=l && y>=g.input.top+56 && right<=w-r && bottom<=h-g.input.bottom)
    const space=w-r-l-126, mw=view.map.width
    assert.ok(mw>=150 && view.map.height>=54)
    const mapRight=l+Math.min(182,space-mw-48)+48+mw
    assert.ok(mapRight<=w-r-118)
  }
  pass('兩側安全區、地圖與 56px 按鍵分離',true)
  wait(3.2); draw()
  drag(view,[[40,30]])
  pass('點錯不通關，有手指示範',!sim.help && !view.hand.hidden && !g.save.tips.length && sim.march===0)
  g.pause()
  const portal=paused=>api.emit('message',{source:parent,origin:location.origin,data:{type:'portal-pause',paused}})
  const frozen=sim.snapshot()
  wait(.05)
  portal(true); portal(false)
  assert.equal(g.mode,'pause')
  let redraw=0
  view.draw=()=>redraw++
  g.engine.viewId=(g.engine.viewId??0)+1; wait(.1)
  assert.deepEqual(sim.snapshot(),frozen)
  pass('手動暫停後背景往返，視圖恢復只重畫一次',redraw===1 && g.mode==='pause')
  view.draw=()=>{}
  ui.act('help',api.element()); draw()
  pass('卡住後按問號重播，保持手指示範',g.mode==='play' && !view.hand.hidden && !sim.help)
  g.pause(); ui.act('title',api.element()); g.save=api.load()
  ;({view,sim,draw}=await enter('go'))
  pass('續玩保留同一段的求助進度，十秒前不代挖',!sim.help && sim.target===0 && !sim.assisted && !g.save.tips.length)
  wait(7);pass('十秒後仍等親手排水',!sim.assisted&&sim.target===0)
  wait(15)
  pass('協助僅挖一條排水道，不算學會',sim.assisted && sim.target===-1 && !g.save.tips.length)
  drag(view,[[28,3],[41,3]])
  wait(3)
  pass('頂板太薄會漏水塌陷',sim.damage>0 && sim.braced.size>0)
  ui.act('title',api.element())
  g.save=api.load()
  ;({view,sim,draw}=await enter('go'))
  pass('退出再進保留塌方及協助',sim.assisted && sim.damage>0 && sim.target===-1)
  ;({view,sim,draw}=await enter('restart'))
  const path=sim.guide
  api.pointer('pointerdown',54,view.canvas,...view.screen(path[0]))
  api.pointer('pointermove',54,view.canvas,...view.screen([10,22]))
  g.pause(); g.resume()
  pass('中斷半條水路不算失誤也不算成功',!sim.wrong && !g.save.tips.length && sim.target===0)
  for(let i=0;i<5;i++) drag(view,[[40,30]])
  draw()
  pass('重來後連錯重播，仍未學會也未代挖',sim.demo>0 && !view.hand.hidden && !g.save.tips.length && !sim.assisted && sim.target===0)
  api.pointer('pointerdown',55,view.canvas,...view.screen(path[0]))
  api.pointer('pointermove',55,view.canvas,...view.screen(path[1]))
  wait(.1)
  g.pause(); ui.act('title',api.element()); g.save=api.load()
  ;({view,sim,draw}=await enter('go'))
  pass('水道已挖通且手指還沒離開就暫停，續玩保留親手成功的紀錄',sim.target===-1 && g.save.tips.includes('k:sluice') && !g.save.tips.includes('k:tunnel'))
  api.pointer('pointerdown',56,view.canvas,...view.screen(sim.guide[0]))
  api.pointer('pointermove',56,view.canvas,...view.screen(sim.guide[1]))
  g.pause()
  pass('最後一筆和暫停在同一格，先核對通路再存檔',api.load().tips.includes('k:tunnel'))
  g.resume()
  for (const i of [6,7]) {
    if (i===7) {
      const initial=sim.tide
      wait(1)
      pass('地下水持續上漲',sim.tide<initial)
    }
    let resumed=false
    for(let j=0;j<610 && g.mode==='play';j++) {
      if (sim.guide.length) { draw(); drag(view,sim.guide) }
      if (!resumed && sim.march>.32 && sim.route.length) {
        resumed=true
        g.pause(); const at=sim.snapshot(); wait(2); assert.deepEqual(sim.snapshot(),at)
        ui.act('title',api.element()); g.save=api.load()
        ;({view,sim,draw}=await enter('go'))
        pass('搬運中途回首頁續玩 '+i,sim.stage===at.stage && sim.march===at.march && sim.pressure===at.pressure && sim.route.length>0)
      }
      wait(.5)
    }
    draw()
    assert.equal(g.mode,'result')
    assert.ok(view.pause.hidden)
    const ok=g.result.stars.every(Boolean)
    pass('拖曳過關 '+i+' '+g.clock.toFixed(1)+' 秒',resumed && ok && sim.flood>=8 && g.save.ch3===i+1 && g.save.stars[i+8]===3 && !api.load().snap)
    if (i===6) {
      pass('兩種手勢都親手完成',g.save.tips.includes('k:tunnel') && g.save.tips.includes('k:sluice'))
      ;({view,sim,draw}=await enter('next'))
    }
  }
  ui.act('title',api.element())
  pass('洪水後回首頁，成長保留、釋放剖面',g.mode==='title' && !g.burrow && g.floodRank===3 && view.canvas.width===0)
  const key='2027-01-06'
  let stars=0
  for(let round=0;round<2;round++) {
    ui.act('daily',api.element()); ui.day=key
    ;({view,sim,draw}=await enter('sail'))
    wait(2.6); draw()
    assert.ok(view.hand.hidden)
    if(round) wait(.7)
    else for(let i=0;i<2;i++) drag(view,[[40,30]])
    draw()
    pass('老玩家每日任務'+(round?'停三秒':'連錯兩次')+'重播手勢',!view.hand.hidden && sim.target===0 && !sim.help)
    if(!round) {
      const bad=api.load()
      bad.snap.run.day.seed='bad'; bad.dbest=null
      const fixed=api.migrate(bad)
      pass('每日排洪續玩會用原日期修復無效地圖種子及缺損的紀錄表',fixed.snap.run.day.seed===api.makeDay(key).seed && !!fixed.dbest)
    }
    for(let j=0;j<610 && g.mode==='play';j++) {
      if(sim.guide.length) drag(view,sim.guide)
      wait(.5)
    }
    assert.equal(g.mode,'result')
    const rec=api.load().days[key], gift=g.result.gift
    assert.ok(rec.goal==='flood' && rec.stars>0)
    if(!round) stars=rec.stars
    else pass('每日排洪再玩不重複發獎',stars===rec.stars && !gift.ants && !gift.food && gift.from===stars)
    ui.act('title',api.element())
  }
  ui.soon=soon
}
