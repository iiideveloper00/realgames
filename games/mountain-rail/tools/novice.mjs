// 不載入瀏覽器。實際 Game.tick、按鈕事件、Sim、軌道、雪、吊木及存檔。
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
if (!process.argv[2]) {
  // 同一關七趟輪換螢幕，跨年另跑待機求助，三個尺寸各自一批。
  const begun=performance.now()
  console.log('寬度 任務 玩法 可操作秒 停滯秒 無目標秒 過關秒 檢查數 亂跳 步驟錯誤 失敗')
  await Promise.all([640,915,1200].map((w,i)=>new Promise((resolve,reject)=>{
    const sub=spawn(process.execPath,[fileURLToPath(import.meta.url),String(w),'all','batch'+i],{stdio:'inherit',windowsHide:true})
    sub.on('error',reject)
    sub.on('exit',code=>{ if(code) process.exitCode=1;resolve() })
  })))
  console.log('novice',((performance.now()-begun)/1000).toFixed(1),'s')
  process.exit(process.exitCode??0)
}
const W=globalThis.innerWidth=+process.argv[2], H=globalThis.innerHeight=W===640?300:W===915?412:540
const {page,lumberTrip,noop,key}=await import('./sim-ui.mjs')
const {MISSIONS}=await import('../src/missions.ts')
const {upgrade}=await import('../src/save.ts')
const {frame}=await import('../src/track.ts')
const {FIGS}=await import('../src/snowline.ts')
const {Group,Vector3,Matrix4}=await import('three')
const {layout}=await import('../src/guide.ts')
const {GICON}=await import('../src/stall.ts')
const {ICON:awaitIcons}=await import('../src/ui.ts')
const {World}=await import('../src/world.ts')
const {Person}=await import('../src/creatures.ts')
globalThis.requestAnimationFrame=noop
const css=readFileSync(new URL('../src/style.css',import.meta.url),'utf8')
const [,bw,bh]=css.match(/#ui #context\{width:(\d+)px;height:(\d+)px/)
const dt=1/30
const {timetable,addDay}=await import('../src/daily.ts')
const routes=[...MISSIONS],jobs=new Map()
for(let day='2026-01-01',i=0;i<60;i++,day=addDay(day,1))
  for(let lv=1;lv<=10;lv++) for(const m of timetable(day,lv)) if(!jobs.has(m.intro))jobs.set(m.intro,m)
assert.ok(jobs.has('d_lake') && jobs.size>=19,'每日車種不完整')
routes.push(...jobs.values())
const tag=m=>m.id.startsWith('d-')?m.intro:m.id
const {Train}=await import('../src/train.ts')
globalThis.Image=class {async decode(){}}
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
  const trip=routes[ix],daily=ix>=MISSIONS.length
  w.train=new Train(); w.opp=new Train(); w.sc.add(w.train.g,w.opp.g)
  w.veg.fallen=()=>new Group()
  g.carS=[];g.wares={};delete g.ware
  Object.assign(g,{otherS:[],flatRoll:[],siding:()=>0,
    flag:new Group(),crates:[new Group(),new Group(),new Group()],
    rockM:{setMatrixAt:noop,instanceMatrix:{}}, person:(i,p,d,x,y)=> {
      const a=new Person(i)
      a.g.position.copy(xy(p,d,x,y))
      g.folk.push({p:a,path:p,s:d,n:i})
      return a
    }})
  ui.onAny=()=>g.skip()
  const bind=g.bind.bind(g)
  g.bind=(el,actions)=>{
    if(actions.yes)g.accept=actions.yes
    bind(el,actions)
  }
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
  if(trip.eve) {
    delete g.place;delete g.person
  }
  S.h.au.rock=noop
  S.h.hurt=(a,b)=>{g.sc[0]-=a;g.sc[1]-=b;if(g.cruise)g.numb=1.7}
  Object.assign(S,{sample:noop,chunks:{setMatrixAt:noop,instanceMatrix:{}},
    cloud:{mesh:{},list:[],max:0,update:noop,add:noop}})
  w.puffs.u={uAmb:{},uSI:{}}
  w.beside=(p,d,x,out)=>out.copy(xy(p,d,x)); w.inTunnel=0
  S.clear=()=>Object.assign(S,{zones:[],figs:[],ledges:[],rimes:[],balls:[],did:[],crew:0,crewTarget:null,made:0,total:0,ava:-1,flow:0,lock:null})
  S.lay=function*(events,p,start,power,was=[]) {
    for(const e of events) {
      if (e.k==='snow') S.zones.push({z:e,m:{},c:xy(p,e.a)})
      if (e.k==='cornice') {
        const pos=xy(p,e.s,12,6)
        S.ledges.push({pos,s:e.s,hp:1,st:0,m:new Group(),pile:new Group(),sd:e.sd,y:pos.y,v:0})
      }
      if (e.k==='fig') {
        const f=FIGS.find(a=>a.id===e.id)
        S.total++
        if(was.includes(f.id)){S.made++;S.did.push(f.id);continue}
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
  if(!daily)assert.ok(ui.page.includes(trip.name))
  assert.ok((ui.page.match(/<button/g)??[]).length<=3)
  // 依首頁 CSS 的實際按鈕尺寸，另留入口網站按鈕與把手空間。
  const left=Math.max(42,W*.05), top=H*.92-96
  assert.ok(left>=34 && left+148+2*(72+20)<=W-20 && top>=H*.10+H*.155*1.05+33 && H-top-96>=20)
  if(daily) {
    const [,date,index]=trip.id.match(/^d-(.+)-(\d)-\d+$/)
    g.today=()=>({k:date,T:timetable(date,+trip.id.split('-').at(-1)),got:[]})
    g.press('day')
    ui.actions.run.dataset.i=index
    g.press('run')
  } else if(depart) {
    // 正常按玩，跑完整的非快轉換場，實際組裝列車和輪軸。只替代瀏覽器、背景下載與 GPU。
    delete g.place;delete g.waving
    w.zoom=1.15;w.cam.setViewOffset(W,H,30,0,W*.85,H*.85)
    const log=[]
    Object.assign(w,{veil:()=>[],unveil:noop,pace:noop,upload:()=>log.push('upload'),cold:()=>[w.opp.g],
      compile:()=>log.push('compile'),warm:()=>log.push('warm'),settle:()=>log.push('settle')})
    const ready=g.ready.bind(g)
    w.later=async()=>{assert.ok(ix>0)}
    Object.assign(g,{trip:0,waitN:0,ready:async m=>{assert.equal(g.first(m),ix===0);await ready(m);log.push('ready')},
      onBroken:()=>assert.fail('換場失敗')})
    globalThis.requestAnimationFrame=f=>setImmediate(()=>{if(g.leave)g.leave.t+=.1;f()})
    const b=ui.actions.go
    b.send('pointerdown',9);b.send('pointerup',9)
    for(let i=0;i<200 && g.st!=='drive';i++)await new Promise(r=>setTimeout(r,10))
    globalThis.requestAnimationFrame=noop
    assert.equal(g.st,'drive')
    if(!ix)assert.deepEqual(log,['ready','upload'])
    else assert.deepEqual(log,['ready','upload','compile','warm','settle'])
    assert.equal(new Set([...w.train.cars,...w.opp.cars]).size,trip.eve==='lake'?7:trip.eve?5:ix?4:5)
    if(ix)assert.ok(w.zoom===1 && !w.cam.view.enabled)
  } else g.press('go')
  assert.equal(g.m.id,trip.id)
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
  assert.equal(u.el.metres.textContent,m.intro>0?'':Math.ceil(m.distance)+(g.eve?'':' m'))
  assert.equal(u.el.context.matches('.hide'),!m.action || m.intro>0)
  assert.equal(new Set(m.steps).size,3)
  const pictures=u.el.itinerary.innerHTML.match(/<svg .*?<\/svg>/g)
  assert.equal(new Set(pictures).size,3)
  assert.deepEqual(pictures,m.steps.map(k=>awaitIcons[k]))
  assert.ok(m.icon in awaitIcons)
  assert.equal((u.el.itinerary.innerHTML.match(/class="checked"/g)??[]).length,m.phase)
  if(m.phase<3)assert.equal(u.el.itinerary.innerHTML.split('class="current"')[1]?.split('</span>')[0], '>'+awaitIcons[m.steps[m.phase]])
  if(!u.el.context.matches('.hide')){
    const x=parseFloat(u.el.context.style.left),y=parseFloat(u.el.context.style.top)
    assert.ok(x-bw*.53>=0 && x+bw*.53<=W && y-bh*.53>=0 && y+bh*.53<=H)
  }
  const hidden=m.intro>0 || !!m.freeze || !!g.finale || !!g.eve?.scene || !!g.fog?.seating || !!(g.dw && !['sell','saw'].includes(m.action)) ||
    !!(g.timber?.loading && u.el.hoist.hidden)
  assert.equal(u.el.destination.matches('.hide'),hidden)
  assert.equal(u.el.lamps.matches('.hide'),hidden)
  if(g.eve && (g.finale || g.eve.scene)) {
    assert.ok(hidden && u.el.master.matches('.hide') && u.el.context.matches('.hide'))
    assert.equal(m.hand,'')
  }
  if(hidden) return
  const guest=g.stall?.g.find(q=>q.st===1)
  assert.equal(u.el.sign.innerHTML,guest?GICON[guest.want]:awaitIcons[m.icon],JSON.stringify([m.icon,m.action,m.key,g.T]))
  if(g.eve && m.action==='turn') {
    assert.ok(m.brakeLine.includes('L') && m.haltLine.includes('L') && m.brakeLine!==m.haltLine)
    assert.equal(m.target,g.eve.fork.at)
    assert.equal(m.hand,'tap')
  }
  assert.ok(m.path.startsWith('M') && m.path.includes('L') && !/NaN|Infinity/.test(m.path) && u.el.railLight.d===m.path)
  assert.ok(Math.abs(m.from-g.sim.s)<2 && Math.abs(m.to-m.target)<2)
  for(const [id,path] of [['limits',m.rails],['braking',m.brakeLine],['haltLine',m.haltLine]]){
    assert.equal(u.el[id].d??'',path)
    assert.ok(!/NaN|Infinity/.test(path))
  }
  assert.equal(m.arrow,u.el.edge.matches('.outside'))
  assert.equal(m.small,u.el.destination.matches('.small'))
  if(!m.arrow) {
    assert.equal(m.angle,Math.PI/2)
    const x=Math.max(48,Math.min(W-48,m.rawX))
    assert.ok(Math.abs(m.x-x)<=4,JSON.stringify([g.m.id,m.icon,m.x,x,g.sim.s,g.T,g.sim.v,m.from,m.to,g.sim.path.len,g.w.shake]))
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
  const seed=Number(kind)||0
  let scenario=ix*17+seed+1
  Math.random=()=>((scenario=Math.imul(1664525,scenario)+1013904223>>>0)/4294967296)
  const g=await start(ix,(ix===0||routes[ix].fog||routes[ix].eve) && ix<MISSIONS.length && kind==='a'),{ui:u,sim:s}=g
  let state=seed,missing=0,gap=0,control=0,reloaded=false,elapsed=0
  const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
  const mistakes=new Set()
  const r=layout(W,H,kind==='c')
  g.save.set.leftHand=kind==='c';u.fit(kind==='c')
  const press=id=>{ u.el[id].send('pointerdown',7); u.el[id].send('pointerup',7) }
  let first=0,stall=0,worst=0,last=s.s,lastStep='',cue='',age=0,checks=0,assists=0
  const down=(y)=>u.swipe('pointerdown',W*.25,y)
  const move=(y)=>u.swipe('pointermove',W*.25,y)
  const up=()=>u.swipe('pointerup',W*.25,r.y)
  // 完全沒碰不代做；額外的待機案例只點司爐，不得取得學習記號。
  let wake=0,background=false
  const still=[]
  let seconds=0,cutaway=0,overshot=false,jumps=0,mismatches=0
  const itinerary=g.guide.steps.join()
  for(let i=1;i<=30*1100 && g.st==='drive';i++){
    const m=g.guide
    if(kind==='d' && i>1800 && m.awaitInput && stall>3 && (!wake || i>wake+1)) {
      down(90); wake=i
    }
    if(wake && i===wake+1) u.swipe('pointercancel',W*.25,90)
    if(kind==='d' && i===1800)assert.ok(!m.awaitInput && !g.did('regUp') && !g.did('hoist') && !g.did('turn')) // 不能靠閒置學會
    if(kind==='d' && i>1800 && m.helped && !m.awaitInput)press('helper')
    if(!ix && m.intro){
      assert.ok(s.s>=148 && m.intro<=1.8)
      assert.ok((cutaway+=dt)<=2)
      if(cutaway===dt) {
        const cam=g.w.cam
        cam.updateMatrixWorld()
        const pos=y=>xy(s.path,m.target+2.7,.3,y).project(cam)
        const feet=pos(0),head=pos(1.5)
        assert.ok(feet.z<1 && feet.y>-1 && head.y<1 && Math.abs(head.x)<.2 && head.y-feet.y>.55,JSON.stringify({feet,head,cam:cam.position,at:m.target,s:s.s,zoom:g.w.zoom,fov:cam.fov}))
      }
      if(kind==='c'){down(90);up();assert.equal(m.intro,0)}
    }
    if(seed && i>2 && !m.intro && !g.finale) {
      // 第三個種子在第一個普通停站故意關掉限速輔助衝過月台，再由原本的大鈕倒回。
      if(seed===3 && !overshot && !g.dw && !g.eve && !g.fog && !g.chase && g.step.k==='stop' &&
        g.step.p===s.path && m.stop>12 && m.stop<22 && Math.abs(g.step.s-s.s-m.stop)<1){
        g.pause();g.press('assist');g.press('go')
        assert.ok(g.save.set.precise);overshot=true
      }
      if(overshot && g.save.set.precise && m.action==='back'){
        g.pause();g.press('assist');g.press('go')
        assert.equal(m.icon,'rev');assert.ok(!u.el.context.matches('.hide'))
      }
      const key=[g.i,m.key,Math.floor(s.s/90)].join()
      if(!mistakes.has(key)) {
        mistakes.add(key)
        const error=Math.floor(random()*5)
        if(error===0) press('context')
        const canLeave=!reloaded && i>300 && !g.dw && !g.routing && !g.timber?.loading && !g.cruise
        if(error===1 || error===4 && !canLeave) {down(H/2);move(H/2+r.travel);up()}
        if(error===2) {g.pause();assert.equal(g.st,'pause');g.press('go')}
        if(error===3 || g.eve && !background && i>60){
          background=true
          const frozen=()=>[g.T,g.clk,s.s,g.i,m.key,g.eve?.wait,g.eve?.scene]
          const before=frozen()
          u.letGo();u.frozen=true; for(let k=0;k<300;k++)g.tick(dt);u.frozen=false
          assert.deepEqual(frozen(),before)
        }
        if(canLeave && (error===4 || i>1500)){
          g.pause()
          const saved=g.testTab.load(), step=g.i
          assert.equal(saved.ck?.m,g.m.id,'缺少續玩點 '+g.m.id)
          g.press('home');assert.equal(g.st,'pause');g.accept();assert.equal(g.st,'title')
          g.save=saved;g.press('go')
          if(saved.ck?.pos!==undefined)assert.ok(Math.abs(s.s-saved.ck.pos)<.01,'續玩位置偏移 '+[s.s,saved.ck.pos])
          assert.equal(g.m.id,routes[ix].id);assert.equal(g.i,step)
          reloaded=true;still.length=0;continue
        }
      }
    }
    if(kind==='e' && i<=240) {
      if(i===1) { down(70);move(70+r.travel) }
      if(i===240) {if(u.free())assert.ok((g.eve?u.inp.brake===0:u.inp.brake>.9) && !g.did('regUp'));up()}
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
    elapsed=i*dt
    if(!control && (u.free() || !u.el.context.matches('.hide')))control=elapsed
    const scene=m.intro || g.finale || g.eve?.scene || g.fog?.seating || g.dw && !m.action && (!g.stall || !g.stall.g.some(q=>q.st===1))
    const target=!u.el.destination.matches('.hide') && m.path && m.icon && Number.isFinite(m.x+m.y+m.distance)
    gap=scene || target || (m.action && !u.el.context.matches('.hide'))?0:gap+dt
    missing=Math.max(missing,gap)
    assert.ok(gap<=2,'沒有目標 '+m.key)
    if(!ix && !m.intro && !g.did('regUp') && kind==='a' && i<25)assert.ok(u.free() && m.hand==='up')
    if(g.failWhy) throw Error(g.failWhy+' '+JSON.stringify(g.info()))
    if(g.st!=='drive')break
    if(m.steps.join()!==itinerary)mismatches++
    // 逐格量實際送到畫面的整數座標，檢查每一段連續停車的一秒。
    const prev=still.at(-1)
    if(!prev || prev.p!==s.path || prev.s!==s.s || prev.icon!==m.icon || prev.at!==m.target ||
      prev.point!==m.point || u.el.destination.matches('.hide')) still.length=0
    if(!u.el.destination.matches('.hide')) {
      const [x,y]=u.el.destination.style.transform.match(/-?\d+/g).map(Number)
      if(still.length===30) seconds++
      if(still.some(a=>Math.hypot(x-a.x,y-a.y)>4))jumps++
      assert.equal(jumps,0,'停車標記漂移 '+[ix,i,m.icon,x,y])
      still.push({x,y,p:s.path,s:s.s,icon:m.icon,at:m.target,point:m.point})
      if(still.length>30) still.shift()
    }
    const step=[g.i,g.code,g.eve?.done,g.eve?.thrown,g.fog?.signal,g.fog?.pushed,g.timber?.load.offsets.length,g.bags[0],g.snow.made,g.stall?.ok,g.saw?.n,g.dw?.quiet,m.honked].join()
    const progress=Math.abs(s.s-last)>=.5 || (lastStep && step!==lastStep)
    if(progress){ if(!first)first=i*dt;last=s.s;stall=0 }
    else stall+=dt
    lastStep=step; worst=Math.max(worst,stall)
    if(m.helped>0)assists++
    if(i%15===0) {check(g);checks++}
    if(stall>(kind==='d' && i<=2250?75:15)) throw Error('停滯 '+JSON.stringify(g.info())+' '+JSON.stringify([m.action,m.hand,m.stop,m.speed,m.idle,m.wait,g.front,g.rear,u.inp]))
  }
  if(!ix && kind==='a')assert.ok(cutaway>1.6)
  if(overshot)assert.ok(!g.save.set.precise,'未出現倒車出口')
  assert.ok(control>0 && control<=6,'首次操作 '+control);assert.ok(first>0);if(seed)assert.ok(reloaded)
  assert.equal(g.st,'result')
  if(g.eve) {
    assert.ok(control<=3)
    if(seed)assert.ok(background)
    if(g.eve.lake && kind==='a')assert.ok(g.eve.family.every(p=>p.done),'乘客走完月台')
    assert.equal(g.eve.done,g.eve.lake?5:3)
    assert.equal(g.did('turn'),kind!=='d')
    if(kind==='a') {
      assert.ok(!assists && (g.eve.lake?g.clk>=180 && g.clk<=300:g.clk>=120 && g.clk<=180),String(g.clk))
      assert.equal(g.starN,3,JSON.stringify([g.clk,g.sc]))
    }
    if(kind==='d')assert.equal(g.starN,1)
    assert.ok(u.el.master.matches('.hide') && u.el.context.matches('.hide'))
  }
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
  if(ix>=MISSIONS.length){
    const [,date,index]=g.m.id.match(/^d-(.+)-(\d)-\d+$/)
    assert.ok(g.testTab.load().days[date]?.[index]>0 && !g.auto)
  } else assert.ok(g.save.stars[g.m.id]>0 && g.testTab.load().stars[g.m.id]>0 && !g.auto)
  assert.ok(u.page.includes('data-a="home"') && u.page.includes('class="tk"'))
  assert.ok(u.page.includes('data-summit') && !u.page.includes('class="rows"'))
  for(const k of ['home','re',ix>=MISSIONS.length?'day':ix===MISSIONS.length-1?'map':'nx'])assert.ok(u.page.includes('data-a="'+k+'"'))
  if(kind==='d') {
    for(let i=0;i<900;i++)g.tick(dt)
    assert.equal(g.st,'result')
  }
  if(kind==='a' && ['m1','y1','y2'].includes(g.m.id)) {
    const retry=g.m.id==='y2'
    g.press(retry?'re':'nx')
    assert.equal(g.st,'drive');assert.equal(g.m.id,MISSIONS[ix+Number(!retry)].id)
    g.pause();g.press('go');assert.equal(g.st,'drive');g.pause()
  }
  g.press('home'); if(g.st==='pause')g.accept(); assert.equal(g.st,'title')
  if(routes[ix].eve && ix<MISSIONS.length) {
    assert.ok(u.page.includes('souvenir'))
    if(routes[ix].id==='y1')assert.equal(g.next().id,'y2')
  }
  const failures=g.log.filter(s=>s.startsWith('FAIL ')).length
  assert.deepEqual([jumps,mismatches,failures],[0,0,0])
  console.log(W,tag(routes[ix]),kind,control.toFixed(2),worst.toFixed(1),missing.toFixed(2),elapsed.toFixed(1),checks,jumps,mismatches,failures,assists?'提示':'',overshot?'倒車':'')
}
async function scenes(){
  const g=await start(0),tab=g.testTab,before=tab.disk.get(key)
  window.__game=tab.measurementAPI(g)
  for(const name of ['controls','newlevel4','newlevel5','newlevel6','oldlevel'])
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
      if(arg==='扳道示範')assert.equal(g.guide.action,'turn')
      if(arg==='尖軌切換')assert.ok(g.eve.thrown && g.did('turn'))
      if(arg==='第一節接掛')assert.ok(g.eve.scene && g.eve.done===1)
      if(arg==='側線會車')assert.ok(g.w.opp.g.visible && g.eve.thrown && g.sim.s>g.eve.fork.at+20)
      if(arg==='家人上車')assert.ok(g.eve.scene && g.eve.done===3 && !g.eve.aboard)
      if(arg==='全車倒數')assert.equal(g.ui.el.midnight.textContent,'2')
      if(arg==='煙火倒影')assert.ok(g.finale>5 && g.windows.every(q=>q.p.wantWave))
      if(arg==='跨年車票'||arg==='調車車票')assert.equal(g.st,'result')
      if(arg==='救援車票'||arg==='39雲頂結算'){
        assert.equal(g.st,'result')
        assert.ok(g.ui.page.includes('data-summit') && !g.ui.page.includes('class="rows"'))
        assert.equal(g.ui.page.match(/<button/g)?.length,3)
      }
      if(arg==='09穿雲雲海')assert.ok(g.w.env.seaOn && g.w.env.cy.value<g.sim.path.y[2400]-15)
      if(arg==='37雙車推坡')assert.ok(g.fog.pushed && g.w.env.extraFogT<.014)
      console.log(arg,g.st,g.m.id,g.guide.icon,g.guide.action)
    }
  }
  assert.equal(tab.disk.get(key),before)
  delete window.__game
}
if(process.argv[3]==='shots')await scenes()
else {
  const ids=process.argv[3]??'all',mode=process.argv[4]??'abce123'
  let count=0
  for(const [ix,m] of routes.entries()) {
    if(ids!=='all' && !ids.split(',').some(a=>a===String(ix)||a===tag(m)))continue
    const kinds=mode.startsWith('batch')?[...'abce123'].filter((_,k)=>(k+ix)%3===+mode.at(-1)):mode
    if(m.eve && mode.startsWith('batch') && (ix+7)%3===+mode.at(-1))kinds.push('d')
    for(const k of kinds) {
      try { await run(ix,k);count++ }
      catch(e){process.exitCode=1;console.error('FAIL',tag(m),k,e.stack.slice(0,650))}
    }
  }
  if(!count)process.exitCode=1
}