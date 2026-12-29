import assert from 'node:assert/strict'

export async function checkLiving(g,api,ui,pass){
  const old={...g.save,mission:4,ch2:3,ch3:8,chap:2,snap:null,tips:[],stars:Array(16).fill(2),best:Array(16).fill(73)}
  g.save=api.migrate(old)
  assert.deepEqual(g.save.stars,[...old.stars,0,0,0,0,0])
  assert.deepEqual(g.save.best,[...old.best,0,0,0,0,0])
  ui.home(); ui.chap()
  pass('16 格舊檔首頁與地圖直接亮起活的橋',g.entry.i===8 && ui.p.title.innerHTML.includes('data-c="2" data-m="8"') && /lv now[^>]*data-m="8"/.test(ui.p.chap.innerHTML))
  const soon=ui.soon
  ui.soon=f=>f()
  let view,s
  const enter=async(action,b=api.element())=>{
    let start
    const fn=g.start
    g.start=function(...args){return start=fn.apply(this,args)}
    try{ui.act(action,b)
      if(action==='next'){
        assert.ok(ui.p.trip.classList.contains('route')&&!start)
        await new Promise(resolve=>setTimeout(resolve,950))
        assert.equal(ui.p.trip.onclick,null)
      }
      assert.ok(start); await start}finally{g.start=fn}
    view=g.living; assert.equal(g.mode,'play'); assert.ok(view)
    s=view.sim
  }
  const wait=sec=>{for(let i=0;i<Math.round(sec*20);i++)g.frame(.05,.05)}
  const pointer=(type,p=view.screen())=>api.pointer('pointer'+type,89,view.pad,...p)
  const press=sec=>{pointer('down');wait(sec);pointer('up')}
  const drag=(ok=true)=>{
    const a=view.screen(),b=view.screen(true)
    pointer('down',a)
    for(let i=1;i<=8;i++){
      pointer('move',a.map((v,k)=>v+(b[k]-v)*i/8*(ok?1:-1)))
      wait(.05)
    }
    pointer('up',ok?b:a)
  }
  const card=api.element(); Object.assign(card.dataset,{c:'2',m:'8'})
  await enter('play',card)
  const resize=(w,h,l,r)=>{
    globalThis.innerWidth=w; globalThis.innerHeight=h
    Object.assign(g.input,{left:l,right:r,top:12,bottom:16})
    g.engine.cam.aspect=w/h; g.engine.cam.updateProjectionMatrix()
    view.resize()
  }
  const verify=()=>{
    for(const [x,y] of [view.screen(),view.screen(true)]){
      assert.ok(x>=g.input.left+30 && x<=innerWidth-g.input.right-30 && y>=100 && y<=innerHeight-g.input.bottom-30,[x,y])
    }
    if(s.raft)assert.ok(Math.abs(view.screen()[0]-view.screen(true)[0])>100)
  }
  resize(522,320,48,18); verify()
  const scene=view.scene
  const ends=scene.group.children.slice(0,2).map((branch,i)=>{
    branch.geometry.computeBoundingBox()
    const box=branch.geometry.boundingBox
    return (i?box.min.x:box.max.x)+branch.position.x
  })
  pass('斷枝的兩端在河心兩側，接得到第一隻與最後一隻',Math.abs(ends[0]-scene.source.x)<3 && Math.abs(ends[1]-scene.destination.x)<3)

  pointer('down'); wait(.45)
  const portal=paused=>api.emit('message',{source:parent,origin:location.origin,data:{type:'portal-pause',paused}})
  portal(true); portal(false); wait(.4); pointer('up')
  pass('入口暫停取消未放開的手指',!s.links&&!g.save.tips.length)
  wait(9.4)
  pass('十秒不代接',!s.links&&!s.assisted)
  wait(15)
  pass('重播後只補一隻，不發學會',s.links===1&&s.assisted&&!g.save.tips.length)
  wait(21)
  pass('橋頭持續等待，不連補第二隻',s.links===1&&!g.save.tips.length)
  g.pause();ui.act('title',api.element());g.save=api.load();await enter('go')
  assert.ok(s.assisted&&s.links===1)
  g.pause();await enter('restart');press(.05);wait(12)
  pass('點一次接好整座橋，弱點停下等玩家',s.slipped&&!s.damage&&s.stage===0&&!s.solved&&g.save.tips.includes('k:chain')&&!g.save.tips.includes('k:brace'))
  const bodies=view.scene.bodies
  for(let i=1;i<11;i++) assert.ok(bodies[i].c.distanceTo(bodies[i-1].c)<6.5)
  press(.05); assert.ok(s.solved===1)
  g.pause(); await enter('restart')
  for(const i of [8,9]){
    if(i===9){
      await enter('next'); resize(522,320,18,48)
      for(let j=0;j<5;j++) drag(false)
      pass('反向拖動重播，不移動、不學會',s.replay && s.stage===0 && !s.solved && !g.save.tips.includes('k:balance'))
      pointer('down');pointer('move',view.screen(true));g.pause();ui.act('help',api.element());pointer('up');wait(.1)
      pass('問號只重播，取消未放手的拖動',!s.solved && !view.hand.hidden && g.mode==='play')
    }
    let resumed=false, double=false, bug=false
    for(let j=0;j<900 && g.mode==='play';j++){
      if(!s.finish)verify()
      if(s.ready){
        if(s.raft){ drag(); double||=s.double; bug||=s.strider }
        else press(.06)
      }
      if(!resumed && s.stage>=3){
        g.pause(); const snap=s.snapshot()
        wait(.3); assert.deepEqual(s.snapshot(),snap)
        ui.act('title',api.element());g.save=api.load()
        const bad=structuredClone(g.save); bad.snap.living.links=99; assert.ok(!api.migrate(bad).snap)
        await enter('go'); assert.deepEqual(s.snapshot(),snap)
        resize(915,412,18,18); resumed=true
      }
      wait(.3)
    }
    assert.equal(g.mode,'result')
    if(i===9){
      const queen=view.scene.bodies[1].c, cam=g.engine.cam
      const center=queen.clone().project(cam)
      assert.ok(Math.hypot(center.x,center.y)<.05,'結算蟻后置中')
      for(let j=1;j<50;j++){
        const p=cam.position.clone().lerp(queen,j/50)
        assert.ok(api.obst(p.x,p.y,p.z)>0,'鏡頭到蟻后之間有障礙物')
      }
    }
    assert.ok(s.complete && resumed && !api.load().snap && g.save.ch3===i+1 && !g.hurts)
    if(i===9) assert.ok(bug && double && g.save.tips.includes('k:balance'))
    const limits=i===8?[60,180]:[120,300]
    pass('新關 '+i+' 觸控、續玩、兩種安全區、三星結算 '+g.clock.toFixed(1)+' 秒',g.result.stars.every(Boolean) && g.clock>=limits[0] && g.clock<=limits[1])
  }
  ui.act('title',api.element())
  pass('回首頁保留橋等級、釋放場景',g.mode==='title' && !g.living && g.bridgeRank===3 && !view.scene.group.parent && g.next.kind==='story' && g.next.ch===2 && g.next.i===10)
  const key=Array.from({length:28},(_,i)=>'2027-01-'+String(i+1).padStart(2,'0')).find(k=>api.makeDay(k).goal==='chain')
  assert.ok(key && api.makeDay(key,false,'petal').goal==='petal')
  ui.day=key;await enter('sail')
  wait(5.1)
  assert.ok(!view.hand.hidden)
  for(let j=0;j<145 && g.mode==='play';j++){if(s.ready)press(.06);wait(.5)}
  pass('老玩家每日也示範、獨立存下題目',g.mode==='result' && api.load().days[key]?.goal==='chain' && api.load().stamps.chain===g.result.stars.filter(Boolean).length)
  ui.act('title',api.element())
  ui.soon=soon
}
