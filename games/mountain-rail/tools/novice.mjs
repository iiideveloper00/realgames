// 不載入瀏覽器。實際 Game.tick、按鈕事件、Sim、軌道、雪、吊木及存檔。
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
if (!process.argv[2]) {
  for(const w of [640,915,1200]) execFileSync(process.execPath,[fileURLToPath(import.meta.url),String(w)],{stdio:'inherit'})
  process.exit(0)
}
const W=globalThis.innerWidth=+process.argv[2], H=globalThis.innerHeight=W===640?300:W===915?412:540
const {page,lumberTrip,noop,key}=await import('./sim-ui.mjs')
const {MISSIONS}=await import('../src/missions.ts')
const {upgrade}=await import('../src/save.ts')
const {frame}=await import('../src/track.ts')
const {FIGS}=await import('../src/snowline.ts')
const {Group,Vector3,Matrix4}=await import('three')
const {layout}=await import('../src/guide.ts')
const {World}=await import('../src/world.ts')
const {Person}=await import('../src/creatures.ts')
globalThis.requestAnimationFrame=noop
const css=readFileSync(new URL('../src/style.css',import.meta.url),'utf8')
const [,bw,bh]=css.match(/#ui #context\{width:(\d+)px;height:(\d+)px/)
const dt=1/30
function overlap([x,y,w,h],[a,b,c,d]){
  const span=(x,w,a,c)=>Math.max(0,Math.min(x+w/2,a+c/2)-Math.max(x-w/2,a-c/2))
  return span(x,w,a,c)*span(y,h,b,d)/Math.min(w*h,c*d)
}
const xy=(p,s,x=0,y=0)=>{
  const q=new Vector3()
  p.pos(s,q)
  const a=p.at(p.th,s)
  q.x+=x*Math.cos(a); q.z+=x*Math.sin(a); q.y+=y
  return q
}
async function start(ix,depart=false) {
  const tab=await page(), g=await lumberTrip(tab), {w,ui,sim:s,snow:S}=g
  const old=w.train.setup
  w.train.setup=k=>{
    old(k); w.train.steam=k[0]==='steam'
    Object.assign(w.train.loco,{cabin:new Group(),mats:{glass:{}}})
    w.train.off=k.map((_,i)=>8*i)
    if(w.train.steam) w.train.loco.mass=15.5
    if(k.includes('med')) w.train.cars[k.indexOf('med')].name='貨車'
  }
  Object.assign(g,{firstHerd:[],others:()=>g.m.id==='m1'?[]:['diesel'],otherS:[],flatRoll:[],siding:noop,
    flag:new Group(),crates:[new Group(),new Group(),new Group()],
    rockM:{setMatrixAt:noop,instanceMatrix:{}}, person:(i,p,d,x,y)=> {
      const a=new Person(i)
      a.g.position.copy(xy(p,d,x,y))
      g.folk.push({p:a,path:p,s:d,n:i})
      return a
    }})
  w.far=noop; w.opp.off=[]; w.at=xy; w.ground=()=>()=>0; w.env.season=noop
  w.cam.far=5000; w.cam.aspect=W/H
  // 使用正式跟車、過彎與切鏡邏輯，略過 WebGLRenderer。
  Object.assign(w,{town:{sites:[]},view:World.prototype.view,cut:World.prototype.cut,
    idle:9,side:1,lat:3,latT:-4,snap:true,zoom:1,fov:56,timberBack:0,
    pos:new Vector3(),tgt:new Vector3(),look:new Vector3(),poiW:0,
    shW:0,shL:.64,shS:0,shP:new Vector3()})
  w.poi.n=w.shoot.n=0
  w.cam.updateProjectionMatrix()
  g.place=()=>w.train.cars.forEach((car,i)=>frame(s.path,s.S()[i],0,car.m))
  S.h.au.rock=noop
  S.h.hurt=(a,b)=>{g.sc[0]-=a;g.sc[1]-=b;if(g.cruise)g.numb=1.7}
  Object.assign(S,{sample:noop,chunks:{setMatrixAt:noop,instanceMatrix:{}},
    cloud:{mesh:{},list:[],max:0,update:noop,add:noop}})
  w.puffs.u={uAmb:{},uSI:{}}
  w.beside=(p,d,x,out)=>out.copy(xy(p,d,x)); w.inTunnel=0
  S.lay=function*(events,p) {
    for(const e of events) {
      if (e.k==='snow') S.zones.push({z:e,m:{},c:xy(p,e.a)})
      if (e.k==='cornice') {
        const pos=xy(p,e.s,12,6)
        S.ledges.push({pos,s:e.s,hp:1,st:0,m:new Group(),pile:new Group(),sd:e.sd,y:pos.y,v:0})
      }
      if (e.k==='fig') {
        const f=FIGS.find(a=>a.id===e.id)
        S.figs.push({f,pos:xy(p,f.s,14),top:3,fill:0,by:0,hot:0,g:new Group(),body:new Group(),post:new Group(),hat:new Group()})
      }
    }
  }
  // 各關均從沒有教學記號的存檔開始，僅解鎖之前的關。
  // 建車與載入舊檔的共用測試資料用完了，換一個空的記憶體磁碟。
  const disk=new Map()
  globalThis.localStorage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)}
  tab.disk=disk
  g.save=upgrade({stars:Object.fromEntries(MISSIONS.slice(0,ix).map(m=>[m.id,1]))})
  await tab.store(g.save)
  assert.deepEqual(tab.load().stars,g.save.stars)
  assert.deepEqual(tab.load().seen,[])
  g.title()
  assert.ok(ui.page.includes(MISSIONS[ix].name))
  assert.ok((ui.page.match(/<button/g)??[]).length<=3)
  // 依首頁 CSS 的實際按鈕尺寸，另留入口網站按鈕與把手空間。
  const left=Math.max(42,W*.05), top=H*.92-96
  assert.ok(left>=34 && left+148+2*(72+20)<=W-20 && top>=H*.10+H*.155*1.05+33 && H-top-96>=20)
  if(depart) {
    // 正常按玩，跑完整的非快轉換場，實際組裝列車和輪軸。只替代瀏覽器、背景下載與 GPU。
    globalThis.Image=class { async decode(){} }
    const {Train}=await import('../src/train.ts')
    w.train=new Train();w.opp=new Train();w.sc.add(w.train.g,w.opp.g)
    g.carS=[];delete g.place;delete g.waving
    w.zoom=1.15;w.cam.setViewOffset(W,H,30,0,W*.85,H*.85)
    const log=[]
    Object.assign(w,{pace:noop,upload:()=>log.push('upload'),cold:()=>[w.opp.g],
      compile:()=>log.push('compile'),warm:()=>log.push('warm'),settle:()=>log.push('settle')})
    Object.assign(g,{trip:0,waitN:0,ready:async m=>{assert.ok(!g.first(m));log.push('ready')},
      onBroken:()=>assert.fail('換場失敗')})
    globalThis.requestAnimationFrame=f=>setImmediate(()=>{if(g.leave)g.leave.t+=.1;f()})
    const b=ui.actions.go
    b.send('pointerdown',9);b.send('pointerup',9)
    for(let i=0;i<200 && g.st!=='drive';i++)await new Promise(r=>setTimeout(r,10))
    globalThis.requestAnimationFrame=noop
    assert.equal(g.st,'drive')
    assert.deepEqual(log,['ready','upload','compile','warm','settle'])
    assert.equal(new Set([...w.train.cars,...w.opp.cars]).size,4)
    assert.ok(w.zoom===1 && !w.cam.view.enabled)
  } else g.press('go')
  assert.equal(g.m.id,MISSIONS[ix].id)
  if(!g.fog)g.guide.intro=3 // 同步換場略過了揭幕，補回玩家看到的三秒
  // 留下實際取樣那一格的投影矩陣，檢查時獨立把世界座標投影回螢幕。
  const m=Object.getPrototypeOf(g.guide)
  const project=m.originalProject??=m.project
  const matrix=new Matrix4()
  m.project=function(p,start,cam,...args){
    const before=this.due
    project.call(this,p,start,cam,...args)
    if(before!==this.due) {
      matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
      g.sample={matrix,p,point:this.point?.clone(),icon:this.icon,action:this.action}
    }
  }
  g.testTab=tab
  return g
}
function check(g) {
  const m=g.guide, u=g.ui, r=layout(W,H,g.save.set.leftHand)
  assert.ok(m.icon && Number.isFinite(m.distance) && m.target>=0 && m.target<=g.sim.path.len)
  assert.ok(!u.el.hud.matches('.hide,.staging,.paused') && u.el.sign.innerHTML && u.el.destination.style.transform.includes(Math.round(m.x)+'px'))
  assert.equal(u.el.metres.textContent,m.intro>0?'':Math.ceil(m.distance)+' m')
  assert.equal(u.el.context.matches('.hide'),!m.action || m.intro>0)
  assert.equal(new Set(m.steps).size,3)
  const pictures=u.el.itinerary.innerHTML.match(/<svg .*?<\/svg>/g)
  assert.equal(new Set(pictures).size,3)
  if(m.phase<3) {
    assert.equal(m.steps[m.phase],m.icon)
    assert.equal(pictures[m.phase],u.el.sign.innerHTML)
  }
  if(!u.el.context.matches('.hide')){
    const x=parseFloat(u.el.context.style.left),y=parseFloat(u.el.context.style.top)
    assert.ok(x-bw*.53>=0 && x+bw*.53<=W && y-bh*.53>=0 && y+bh*.53<=H)
  }
  const hidden=m.intro>0 || !!m.freeze || !!g.finale || !!g.fog?.seating || !!(g.dw && !['sell','saw'].includes(m.action)) ||
    !!(g.timber?.loading && u.el.hoist.hidden)
  assert.equal(u.el.destination.matches('.hide'),hidden)
  assert.equal(u.el.lamps.matches('.hide'),hidden)
  if(hidden) return
  assert.ok(m.path.startsWith('M') && m.path.includes('L') && !/NaN|Infinity/.test(m.path) && u.el.railLight.d===m.path)
  assert.ok(Math.abs(m.from-g.sim.s)<2 && Math.abs(m.to-m.target)<2)
  assert.equal(m.arrow,u.el.edge.matches('.outside'))
  assert.equal(m.small,u.el.destination.matches('.small'))
  if(!m.arrow) {
    assert.equal(m.angle,Math.PI/2)
    const x=Math.max(48,Math.min(W-48,m.rawX))
    assert.ok(Math.abs(m.x-x)<=4,JSON.stringify([g.m.id,m.icon,m.x,x,g.sim.s,g.T]))
  }
  const mark=[m.x,m.y,...(m.small?[20,20]:[64,74])]
  assert.ok(Math.round(m.y)-mark[3]/2>=74+12)
  // 物件頂端比「進度條 + 間距 + 箭頭」還高時，只允許貼齊上限的小箭頭。
  const testBox=b=>assert.ok(overlap(mark,b)<=.3 || (b[1]-b[3]/2<106 && m.small && m.y===96),
    JSON.stringify([g.m.id,m.icon,mark,b,m.rawX,m.rawY]))
  const {matrix,point,icon,action}=g.sample
  const p=g.sample.p
  function projectedBox(at,len,width,h,origin) {
    const pts=[]
    for(const end of [-len,len])for(const side of [-width,width])for(const up of [0,h]){
      const pt=xy(p,at+end,side,up)
      if(origin)pt.sub(xy(p,at)).add(origin)
      pt.applyMatrix4(matrix)
      if(Math.abs(pt.z)<1)pts.push([(1+pt.x)*W/2,(1-pt.y)*H/2])
    }
    if(!pts.length)return
    const [x,y]=[0,1].map(k=>pts.map(q=>q[k]))
    const l=Math.min(...x),r=Math.max(...x),t=Math.min(...y),b=Math.max(...y)
    if(r>0 && b>0 && l<W && t<H)testBox([(l+r)/2,(t+b)/2,r-l,b-t])
  }
  projectedBox(m.from,4.6,1.4,3.6)
  if(m.glow)assert.equal(overlap(mark,[m.ringX,m.ringY,96,30]),0)
  const fixed=g.timber?.loading?u.hoist:null
  if(fixed) {
    testBox([fixed.tx,fixed.ty,68,68])
    assert.equal(m.rawX,fixed.tx);assert.equal(m.rawY,fixed.ty)
    assert.equal(m.path,'M'+fixed.x+' '+fixed.y+'L'+fixed.tx+' '+fixed.ty)
  } else {
    const cow=icon==='cow',height=m.beacon?4.85:point?(icon==='man'?3:action==='sell'?2:.9):cow?2:3.6
    const at=m.to+(cow?2.7:0)
    projectedBox(at,cow?2.5:1,cow?2.6:1.3,height,point)
    assert.equal(m.arrow,m.rawX<0 || m.rawX>W || m.rawY<0 || m.rawY>H)
    const segments=[...m.path.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)]
    assert.ok(segments.length>=2 && segments.some(c=>c[0][0]==='L'))
    const p=g.sim.path
    if(g.sample){
      assert.equal(g.sample.p,p)
      const aim=point?.clone()??xy(p,at)
      aim.y+=height
      aim.applyMatrix4(matrix)
      const back=aim.z>1||aim.z< -1
      assert.ok(Math.abs(m.rawX-(1+(back?-aim.x:aim.x))*W/2)<1)
      assert.ok(Math.abs(m.rawY-(back?H+60:(1-aim.y)*H/2))<1)
      const start=xy(p,m.from,0,.26).applyMatrix4(matrix)
      if(Math.abs(start.x)<1 && Math.abs(start.y)<1 && Math.abs(start.z)<1) {
        assert.ok(Math.abs(+segments[0][1]-(1+start.x)*W/2)<1)
        assert.ok(Math.abs(+segments[0][2]-(1-start.y)*H/2)<1)
      }
    }
    for(let a=m.from,step=Math.sign(m.to-a);Math.abs(a-m.to)>.01;a+=step*Math.min(12,Math.abs(m.to-a))){
      const q=xy(p,a)
      assert.ok(Number.isFinite(q.x+q.y+q.z))
    }
  }
  const boxes=[[r.pauseX,r.pauseY,56,56],[W/2,46,148,52],mark]
  if(!u.el.master.matches('.hide')) boxes.push([r.x,r.y,96,r.rail])
  if(!u.el.context.matches('.hide')) boxes.push([r.ax,r.ay,106,106])
  if(fixed && g.timber.ready)boxes.push([fixed.x,fixed.y,60,60])
  for(const [i,[x,y,w,h]] of boxes.entries()){
    assert.ok(x-w/2>=20 && y-h/2>=20 && x+w/2<=W-20 && y+h/2<=H-20)
    for(const [a,b,c,d] of boxes.slice(i+1)) assert.ok(Math.abs(x-a)>=(w+c)/2 || Math.abs(y-b)>=(h+d)/2,JSON.stringify(boxes))
  }
}
async function run(ix,kind) {
  const g=await start(ix,ix===14 && kind==='a'),{ui:u,sim:s}=g
  const r=layout(W,H,kind==='c')
  g.save.set.leftHand=kind==='c';u.fit(kind==='c')
  const press=id=>{ u.el[id].send('pointerdown',7); u.el[id].send('pointerup',7) }
  let first=0,stall=0,worst=0,last=s.s,lastStep='',cue='',age=0,checks=0,assists=0
  const down=(y)=>u.swipe('pointerdown',W*.25,y)
  const move=(y)=>u.swipe('pointermove',W*.25,y)
  const up=()=>u.swipe('pointerup',W*.25,r.y)
  // 完全沒碰只幫一步。之後每次卡住才在空白處碰一下，仍不能記成學會。
  let wake=0
  const still=[]
  let seconds=0
  for(let i=1;i<=30*1100 && g.st==='drive';i++){
    const m=g.guide
    if(kind==='d' && i>1800 && m.awaitInput && stall>3 && (!wake || i>wake+1)) {
      down(90); wake=i
    }
    if(wake && i===wake+1) u.swipe('pointercancel',W*.25,90)
    if(kind==='d' && i===1800) {
      assert.ok(m.awaitInput && g.st==='drive')
      if(g.timber)assert.equal(g.timber.load.offsets.length,1)
      if(g.fog)assert.ok(!g.fog.signal && m.action==='horn')
      if(!ix)assert.equal(m.action,'horn')
    }
    if(kind==='e' && i<=182) {
      if(i===1) { down(70);move(70+r.travel);up() }
      if(i===180) assert.ok(u.inp.brake>.9 && m.hand==='up')
      if(i===182) assert.ok(!u.inp.brake && m.helped && !g.save.seen.includes('x:regUp'))
    } else if(kind==='f' && !m.action && u.free()) {
      // 固定亂數序列。亂推一根手指，偶爾煞停或推錯格，再按亮起的鈕。
      if(i%33===0) {
        const n=[-1,0,1,1,.32,.64,1,1,1,1,1,1,1][(i*17>>>0)%13]
        down(H/2);move(H/2-r.travel*n);up()
      }
    } else if(!m.intro && kind!=='d') {
      const next=kind==='a'?m.hand:kind==='c'?'point':m.action?'tap':'up'
      if(cue!==next){cue=next;age=0}
      if(next && (age+=dt)>=(kind==='a'?1:.4)) {
        age=0
        if(next==='tap')press('context')
        else if(next==='point') {
          if(!u.el.destination.matches('.hide')) press('destination')
          else if(!u.el.context.matches('.hide')) press('context')
        }
        else if(u.free()){
          if(kind==='a') {
            const y=r.y-m.notch*r.travel
            u.host.send('pointerdown',3,y,u.el.master,r.x);up()
          } else { down(H-44); move(H-44-r.travel); up() }
        }
      }
    }
    g.tick(dt)
    if(!ix && i===12) {
      const cam=g.w.cam
      cam.updateMatrixWorld()
      const pos=y=>xy(s.path,m.target+2.7,.3,y).project(cam)
      const feet=pos(0),head=pos(1.5)
      assert.ok(feet.z<1 && feet.y>-1 && head.y<1 && Math.abs(head.x)<.2 && head.y-feet.y>.55)
    }
    if(!ix && i===90)assert.ok(g.w.cam.position.distanceTo(xy(s.path,s.s+4))<9)
    if(g.failWhy) throw Error(g.failWhy+' '+JSON.stringify(g.info()))
    if(g.st!=='drive')break
    // 逐格量實際送到畫面的整數座標，檢查每一段連續停車的一秒。
    const prev=still.at(-1)
    if(!prev || prev.p!==s.path || prev.s!==s.s || prev.icon!==m.icon || prev.at!==m.target ||
      prev.point!==m.point || u.el.destination.matches('.hide')) still.length=0
    if(!u.el.destination.matches('.hide')) {
      const [x,y]=u.el.destination.style.transform.match(/-?\d+/g).map(Number)
      if(still.length===30) seconds++
      for(const a of still) assert.ok(Math.hypot(x-a.x,y-a.y)<=4,'停車標記漂移 '+[ix,i,m.icon,a.x,a.y,x,y])
      still.push({x,y,p:s.path,s:s.s,icon:m.icon,at:m.target,point:m.point})
      if(still.length>30) still.shift()
    }
    const step=[g.i,g.code,g.fog?.signal,g.fog?.pushed,g.timber?.load.offsets.length,g.bags[0],g.snow.made,g.dw?.quiet,m.honked].join()
    const progress=Math.abs(s.s-last)>=.5 || (lastStep && step!==lastStep)
    if(progress){ if(!first)first=i*dt;last=s.s;stall=0 }
    else stall+=dt
    lastStep=step; worst=Math.max(worst,stall)
    if(m.helped>0)assists++
    if(i%15===0) {check(g);checks++}
    if(stall>(kind==='d' && i<=2250?75:15)) throw Error('停滯 '+JSON.stringify(g.info())+' '+JSON.stringify([m.action,m.hand,m.stop,m.speed,m.idle,m.wait,g.front,g.rear,u.inp]))
  }
  assert.ok(first>0&&first<=(kind==='d'?14:10),'首次 '+first)
  assert.equal(g.st,'result')
  if(g.fog) {
    assert.ok(u.el.master.matches('.hide') && u.el.context.matches('.hide'))
    assert.ok(g.fog.pushed && g.fog.signal===2)
    assert.equal(g.save.seen.includes('x:push'),kind!=='d')
    if(kind==='a') {
      assert.ok(!assists && g.clk>=180 && g.clk<=300)
      assert.equal(g.starN,3)
    }
    if(kind==='d') assert.equal(g.starN,1)
  }
  assert.ok(u.el.destination.matches('.hide') && u.el.lamps.matches('.hide'))
  if(!ix && kind==='d') assert.ok(seconds>0)
  if(kind==='d') assert.ok(!g.save.seen.some(k=>k.startsWith('x:')),JSON.stringify(g.save.seen))
  assert.ok(g.save.stars[g.m.id]>0 && g.testTab.load().stars[g.m.id]>0 && !g.auto)
  assert.ok(u.page.includes('data-a="home"') && u.page.includes('class="tk"'))
  const ticket=Math.min(.82*W,1.4*H)
  assert.ok(ticket-2*.064*H >= 96+2*Math.max(56,.145*H)+.068*H+100)
  if(kind==='d') {
    for(let i=0;i<900;i++)g.tick(dt)
    assert.equal(g.st,'result')
  }
  g.press('home'); assert.equal(g.st,'title')
  console.log(W,MISSIONS[ix].id,kind,first.toFixed(1),worst.toFixed(1),'0',checks,assists?'協助':'')
}
async function scenes(){
  const g=await start(0),tab=g.testTab,before=tab.disk.get(key)
  window.__game=tab.measurementAPI(g)
  for(const name of ['controls','newlevel4','newlevel5'])
  for(const [type,arg] of JSON.parse(readFileSync(new URL('./'+name+'_steps.json',import.meta.url),'utf8')).do) {
    if(type==='js')await new Function('return '+arg)()
    if(type==='wait')for(let i=0;i<arg*.06;i++)g.tick(1/60)
    if(type==='shot'){
      if(g.st==='drive')check(g)
      if(arg==='開場目標')assert.ok(g.w.cam.position.distanceTo(xy(g.sim.path,g.guide.target))<10)
      if(arg==='按一下鳴笛')assert.equal(g.ui.el.green.style.opacity,'0')
      if(arg==='進站綠格')assert.equal(g.ui.el.green.style.opacity,'1')
      if(arg==='暴雨大彎'){
        const p=g.sim.path,at=g.sim.s-20
        const d=g.w.override.p.clone().sub(xy(p,at))
        assert.ok(p.at(p.k,at)<0 && d.dot(xy(p,at,1).sub(xy(p,at)))>3)
      }
      if(arg==='頂住示範') assert.equal(g.guide.action,'push')
      if(arg==='壓緊推板') assert.ok(g.fog.pushed && g.fog.seating && g.ui.el.master.matches('.hide'))
      if(arg==='晨光雲海') assert.ok(g.finale>5 && g.windows.every(q=>q.p.wantWave))
      if(arg==='救援車票') assert.equal(g.st,'result')
      console.log(arg,g.st,g.m.id,g.guide.icon,g.guide.action)
    }
  }
  assert.equal(tab.disk.get(key),before)
  delete window.__game
}
if(process.argv[3]==='shots')await scenes()
else for(const ix of process.argv[3]==='all'?MISSIONS.map((_,i)=>i):process.argv[3]?[Number(process.argv[3])]:[0,1,2,5,12,13,14])
  for(const k of process.argv[4]||(ix===14?'abcdef':'abcd')) await run(ix,k)
