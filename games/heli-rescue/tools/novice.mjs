// node tools/novice.mjs — 真實任務、操控、投影與選單。只有繪圖、音訊、儲存裝置及船模是替身。
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import {db,MISSIONS,daily,V,PAD,PADH,setup,mockWind,cargoFlight,noop,Quaternion} from './u_rescue.mjs'
// 讀正式樣式的單桿尺寸、瀏海最小邊距及進場最大縮放，左右手各驗一次。
const css=readFileSync('src/ui/style.css','utf8')
function buttonBounds(W,H){
  const rule=selector=>css.split(selector+'{')[1].split('}')[0]
  const size=rule('#app.single .hud #b-act'), safe=rule('\n.single')
  const px=(s,p)=>Number(s.match(new RegExp(p+':(?:max[(])?([0-9]+)px'))[1])
  const w=px(size,'width'),h=px(size,'height'),scale=Math.max(...[...rule('@keyframes arrive').matchAll(/scale\(([\d.]+)/g)].map(m=>+m[1]),1)
  const peak=Math.max(scale,+css.match(/@keyframes arrive[^\n]*68%\{scale:([\d.]+)/)[1])
  const bottom=px(safe,'--sb')
  for(const swap of [false,true]){
    const ab=rule('#app.single'+(swap?'.swapped':'')+' .hud .ab')
    assert.match(ab,swap?/left:max\(36px,var\(--sl\)\)/:/right:var\(--sr\);bottom:var\(--sb\)/)
    const x=swap?Math.max(36,px(safe,'--sl'))+w/2:W-px(safe,'--sr')-w/2,y=H-bottom-h/2
    assert.ok(x-w*peak/2>=0&&x+w*peak/2<=W&&y-h*peak/2>=0&&y+h*peak/2<=H,'大鈕超出畫面 '+W)
  }
}
function overlap(b,x,y,w,h){
  const s=b.scale, l=b.x-40*s,t=b.y-25*s,r=b.x+40*s,d=b.y+64*s
  const area=Math.max(0,Math.min(r,x+w)-Math.max(l,x-w))*Math.max(0,Math.min(d,y+h)-Math.max(t,y-h))
  assert.ok(area<=.3*Math.min((r-l)*(d-t),4*w*h),JSON.stringify({x,y,w,h,l,t,r,d,area}))
}
function session(n,W,H){
  setup()
  const done=Object.fromEntries(MISSIONS.slice(0,n-1).map(m=>[m.id,{stars:2,best:60}]))
  Object.assign(db.save,db.upgrade({v:3,done,daily:n>2?{[db.dayKey()]:{s:500,g:1,n:1,t:80}}:{}}))
  for(const k of ['cargo','wash','cargoLast','washLast','signals'])delete db.save[k]
  const ctx=cargoFlight(true),{g,h}=ctx
  mockWind(g)
  globalThis.innerWidth=h.W=W;globalThis.innerHeight=h.H=H
  g.pads[0].p=V(PAD.x,PAD.y+PADH,PAD.z)
  g.cutter=()=>({pos:V(),root:{rotationQuaternion:Quaternion.Identity()},deckY:()=>4,
    toWorld(p,o=V()){return p.addToRef(this.pos,o)},dispose:noop})
  const farm=Object.assign(g.cutter(),{spin:[],at:Array(12).fill(V(1000,0,280)),yaw:0,deck:(_,x=0,z=0)=>V(1000+x,86,280+z),snap_:noop})
  g.zone=id=>id==='farm'?farm:{toWorld:p=>p.add(V(-900,0,-500))}
  g.fire.add=(p,size,k,smoke)=>{const f={p,size,k,smoke};g.fire.list.push(f);return f}
  g.fire.dump=g.fire.remove=g.env.bang=g.slide=noop
  g.valley.drop=g.valley.breakBridge=g.valley.crack=noop
  g.env.w.sunI=n===3?.25:1.5
  return ctx
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const dt=.05
async function steadyMarker(W,H){
  const {g,h,q}=session(1,W,H)
  await g.play(MISSIONS[0])
  const a=g.pilot,b=h.beacon,cam=g.cam
  a.intro=a.glance=0
  cam.rotationQuaternion.copyFrom(Quaternion.Identity())
  const lens=H*.5/Math.tan(cam.fov*.5)
  g.fl.pos.set(-12,0,20)
  for(const y of [H*.74,128]){
    a.target.set(0,(H/2-y)*50/lens,50)
    cam.position.setAll(0)
    h.drawIn=-1
    h.guide(dt,g)
    assert.equal(b.compact,y===128)
    assert.equal(q.guidance.classList.contains('cut'),false)
    // 機身和目標不動，鏡頭輕晃。逐格累計路程，來回跳也算。
    let travel=0
    for(let i=1;i<=20;i++){
      const x0=b.x,y0=b.y
      cam.position.x=Math.sin(i*.8)*2*50/lens
      cam.position.y=Math.sin(i*.5)*50/lens
      h.guide(dt,g)
      travel+=Math.hypot(b.x-x0,b.y-y0)
    }
    assert.ok(travel<=4+1e-8,'懸停時標記移動 '+travel+' px/s')
  }
  // 機身移入目標正下方，標記應分幀上抬，0.3 秒時已在最終位置。
  cam.position.setAll(0)
  a.target.y=-.24*H*50/lens
  h.drawIn=-1
  h.guide(dt,g)
  const start=b.y
  for(let i=0;i<6;i++){
    g.fl.pos.x=i*.1
    h.guide(dt,g)
    assert.equal(b.x,W/2)
    if(i===0)assert.ok(b.y<start && b.y>90,'標記應平滑上抬')
  }
  const end=b.y
  h.drawIn=-1
  h.guide(dt,g)
  assert.ok(Math.abs(end-b.y)<.01 && end<start,'抬升逾時')
}
function sample(g,h,q,W,H){
  const a=g.pilot,b=h.beacon
  const cut=!!(a.intro || a.glance || a.work || g.sit || g.cine_)
  assert.equal(q.guidance.classList.contains('cut'),cut,'過場光路')
  assert.equal(h.root.classList.contains('cine'),g.cine_,'大場面搖桿')
  if(cut)return
  const t=a.marker
  if(a.task==='snow'){
    const {n,sites}=g.wash,d=t.subtract(sites[n])
    assert.ok(Math.abs(d.x)<=6+n*.5 && Math.abs(d.z)<=6 && Math.abs(d.y-(7.7-3*Math.abs(d.x)/(6+n*.5)))<.2,'光圈不在屋頂')
  }
  assert.ok(Number.isFinite(t.x+t.y+t.z) && a.task && q.badge.innerHTML,'無目標')
  const half=b.compact?12:40*b.scale,top=b.y-(b.compact?10:25*b.scale),bottom=b.y+(b.compact?10:64*b.scale)
  assert.ok(b.x>=half && b.x<=W-half && bottom<=H,'超出畫面')
  assert.ok(b.x<W-110 || top>=88,'暫停鍵重疊')
  assert.ok(bottom<=H-148 || (b.x>=195 && b.x<=W-195),'拇指區重疊')
  assert.ok(top>=20+48+12,'步驟列間隔不足')
  const rel=t.subtract(g.cam.position)
  rel.rotateByQuaternionToRef(g.cam.rotationQuaternion.conjugate(),rel)
  const k=H*.5/Math.tan(g.cam.fov*.5)/Math.max(.1,rel.z)
  const x=W/2+k*rel.x,y=H/2-k*rel.y
  assert.ok(Math.hypot(x-b.tx,y-b.ty)<1,'標記投影與鏡頭不符')
  assert.equal(b.edge,rel.z<=0 || x<0 || x>W || y<0 || y>H)
  assert.ok(/^M-?\d+ -?\d+(L-?\d+ -?\d+)+$/.test(b.path) && b.path.endsWith('L'+Math.round(b.edge?b.x:x)+' '+Math.round(b.edge?b.y:y)),'光路中斷 '+b.path)
  if(!b.edge){
    if(!b.compact)overlap(b,x,y,Math.max(16,k),Math.max(15,1.35*k))
    assert.ok(Math.abs(b.x-Math.max(12,Math.min(W-12,x)))<=4,'標記偏離目標 '+[b.x,x])
    assert.ok(q.arrow.style.transform.startsWith('rotate('+Math.PI/2+'rad)'),'箭頭未朝下')
  }
  const steps=[...q.steps.innerHTML.matchAll(/<i class="([^"]*)">(.*?)<\/i>/g)]
  assert.equal(new Set(steps.map(m=>m[2])).size,3)
  assert.equal(steps.filter(m=>m[1]==='current').length,1)
  const body=g.fl.pos.subtract(g.cam.position)
  body.rotateByQuaternionToRef(g.cam.rotationQuaternion.conjugate(),body)
  if(body.z>.1 && !b.compact){
    const s=H*.5/Math.tan(g.cam.fov*.5)/body.z
    overlap(b,W/2+s*body.x,H/2-s*body.y,4*s,2.7*s)
  }
  const p=g.fl.pos.subtract(g.cam.position);p.y-=2
  p.rotateByQuaternionToRef(g.cam.rotationQuaternion.conjugate(),p)
  if(p.z>.1){
    const lens=H*.5/Math.tan(g.cam.fov*.5)/p.z,u=W/2+lens*p.x,v=H/2-lens*p.y
    if(u>=0&&u<=W&&v>=0&&v<=H)assert.ok(b.path.startsWith('M'+Math.round(u)+' '+Math.round(v)+'L'),'光路沒有接到玩家')
  }
  assert.equal(q['b-act'].style.display==='grid',a.ready)
}
async function fly(n,who,W,H){
  const {g,h,tap,input,q}=session(n,W,H)
  g.title()
  assert.match(h.menu.innerHTML,/data-a="go"/)
  assert.equal(g.next().id,'m'+n)
  await tap('go')
  assert.equal(g.mission?.id,'m'+n)
  if(n===1 && who==='c'){
    g.pause(true)
    await tap('swap');assert.equal(input.swapped,true)
    await tap('swap');assert.equal(input.swapped,false)
    await tap('help');assert.equal(db.save.precise,true)
    await tap('help');assert.equal(db.save.precise,false)
    for(const action of ['s','t']){
      await tap(action);await tap('back')
      assert.equal(g.mode,'pause')
    }
    await tap('r');assert.equal(g.mode,'play')
  }
  let first=Infinity,max=0,last=0,done=0,delay=0,dir=null,prev='',lastTap=-1,checks=0,back=false,fail=0
  let best=Infinity,forward=0,returned=false
  const result=h.result.bind(h)
  h.result=(g,r)=>{if(!r.ok)fail++;result(g,r)}
  for(let i=1;i<=6000 && g.mode==='play';i++){
    const time=i*dt,a=g.pilot,b=h.beacon
    const key=[a.task,g.aboard,g.wash?.phase,g.goalText,a.ready,!!a.work].join('/')
    if(key!==prev){dir=null;prev=key;delay=0;best=a.distance}
    input.R=null
    if(who==='a'){
      // 讀實際示範的 CSS 位移，一秒後才照做，直到按鍵切換。
      if(q.guidance.classList.contains('showHand')){
        delay+=dt
        if(delay>=1){
          if(q.guidance.classList.contains('press'))q['b-act'].emit('pointerdown')
          else dir=Math.atan2(parseFloat(q.gesture.style['--gx']),-parseFloat(q.gesture.style['--gy']))
        }
      }
    }else if(who==='b'){
      if(q['b-act'].style.display==='grid')q['b-act'].emit('pointerdown')
      else if(!a.hideRoute)dir=Math.atan2(b.x-W/2,H*.66-b.y)
    }else if(who==='c'){
      if(!a.hideRoute && time-lastTap>.7){input.onTap(b.x,b.y);lastTap=time}
    }else {
      dir=time<8?a.bearing+Math.PI:null
      if(time<8)assert.ok(!a.returning,'握桿中被接管')
      // 每一段卡住後重試，不能靠一次輸入自動過完整關。
      if(time>=8 && a.demo && time-lastTap>3){input.onTap(10,10);lastTap=time}
    }
    if(dir!=null)input.R={x0:100,y0:H-90,x:100+56*Math.sin(dir),y:H-90-56*Math.cos(dir),el:{remove:noop}}
    const x0=g.fl.pos.x,z0=g.fl.pos.z,tx=a.target.x-x0,tz=a.target.z-z0
    if(!a.pauseFrame(dt))g.sim(dt)
    if(!a.intro){
      forward=Math.max(0,forward+((g.fl.pos.x-x0)*tx+(g.fl.pos.z-z0)*tz)/(Math.hypot(tx,tz)||1))
      if(forward>=2 || a.progress>0)first=Math.min(first,time)
    }
    if(g.mode==='play' && i%10===0){sample(g,h,q,W,H);checks++}
    if(g.deadT>=0)throw Error('失敗 '+g.failWhy)
    if(a.returning)back=true
    const d=dist(a.target,g.fl.pos)
    // 第一次成功操作 = 實際朝正確方向飛近 2 m，或完成進圈。單純碰觸不計。
    if(d<best-2 || a.progress!==done || g.mode==='result'){
      best=d;done=a.progress;last=time
    }
    if(a.returning && !returned){best=d;returned=true}
    max=Math.max(max,time-last)
    if(time-last>15)throw Error([n,who,'停滯',time,key,d,a.bearing,g.fl.pos,g.aboard,a.idle,b.x,b.y,a.work].join(' '))
  }
  assert.equal(g.mode,'result',JSON.stringify([n,who,g.aboard,g.wash?.phase,g.elapsed,g.pilot.idle,g.pilot.readyTime]))
  assert.equal(h.root.dataset.mode,'result')
  assert.equal(fail,0)
  assert.ok(first<=10,[who,n,first])
  if(who==='d'){
    assert.ok(back)
    for(const key of ['navigate','rescue','snow','wash','man'])assert.ok(!db.save.tips['op_'+key],key+' 不可代學')
  }
  if(who==='c')assert.ok(!g.pilot.used,'點按玩家不應靠逾時援助')
  assert.ok(db.save.done['m'+n])
  // 只省略回首頁的黑幕等待，保留實際按鍵、換場與選單判定。
  const active=g.active.bind(g)
  g.active=()=>active()
  await tap('t')
  assert.equal(g.mode,'title')
  console.log([W,n,who,first.toFixed(2),max.toFixed(2),fail,checks].join(' '))
}
async function openFlight(patrol){
  const {g,h,tap,q}=session(patrol?18:3,640,300)
  // 固定出勤日期及自由巡邏的第一件事件，讓每次測試都能重現。
  if(patrol){g.title();await tap('go')}
  else await g.play(daily.dailyMission(daily.planFor('2026-12-29')))
  assert.equal(g.mission?.kind,patrol?'patrol':'daily')
  for(let i=1;i<=100;i++){
    g.sim(dt)
    if(i%10===0)sample(g,h,q,640,300)
  }
  assert.ok(g.goalAt && g.pilot.distance>0)
  console.log(g.mission.kind,'10 checks OK')
}
async function assistance(learned){
  const {g,tap,input,q}=session(1,640,300)
  if(learned)Object.assign(db.save.tips,{op_navigate:1,op_rescue:1})
  g.title();await tap('go')
  const a=g.pilot
  const run=seconds=>{for(let i=0;i<seconds/dt;i++)if(!a.pauseFrame(dt))g.sim(dt)}
  run(learned?19:9)
  assert.ok(a.returning && !a.ready && !a.work)
  run(5)
  assert.ok(a.ready && !a.work)
  run(60)
  assert.ok(a.ready && !a.work && a.demo && !g.aboard)
  if(!learned)assert.ok(!db.save.tips.op_navigate && !db.save.tips.op_rescue)
  input.ptr.set(5,{btn:true});run(22)
  assert.ok(a.ready && !a.work)
  input.ptr.clear()
  q['b-act'].emit('pointerdown');run(5)
  assert.equal(g.aboard,1)
  assert.equal(db.save.tips.op_rescue,1)
  a.tap()
  for(let i=0;i<600&&!a.ready;i++)run(dt)
  assert.ok(a.ready)
  run(19);assert.ok(!a.work && a.ready)
  run(2);assert.ok(a.work && !a.manual)
}
if(process.argv.includes('--open')){
  await openFlight(false)
  const random=Math.random
  try{Math.random=()=>.025;await openFlight(true)}finally{Math.random=random}
}else if(process.argv.includes("--extra")){for(const n of [6,11,8,4,5,12,13,14,15,10,7])await fly(n,"c",640,300)}else{
await assistance(false);await assistance(true)
for(const [W,H] of [[640,300],[915,412],[1200,540]]){
  buttonBounds(W,H)
  await steadyMarker(W,H)
  for(const n of [1,2,3,9,16,17])
    for(const who of 'abcd')await fly(n,who,W,H)
}
console.log('72/72 OK')
}
