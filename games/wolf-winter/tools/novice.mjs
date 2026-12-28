// Node 24. 真正的選單、PointerEvent 處理、相機投影、雪地碰撞和關卡狀態機，不啟動 WebGL。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import postcss from 'postcss'
import {fieldGame, frame, valleyHome, S, VIEW, Forest, THREE, noop} from './round7.test.mjs?fixture'
const forest=new Forest(new THREE.Scene())
await forest.scatter()
forest.makeRocks()
forest.indexRocks()
const dt=.05, sizes=[[640,300],[915,412],[1200,540]]
const css=postcss.parse(readFileSync(new URL('../src/ui/style.css',import.meta.url),'utf8'))
function px(selector,prop){
  let value
  css.walkRules(r=>{if(r.selectors.includes(selector))r.walkDecls(prop,d=>value=+d.value.match(/(-?\d+)px/)[1])})
  assert.ok(Number.isFinite(value),selector+prop)
  return value
}
const bw=px('.simple .hud .b1','width'), bh=px('.simple .hud .b1','height')
function buttonBox(w,h,swap){
  const left=swap?px('.simple.swap .btns','left'):w-px('.simple .btns','right')-bw
  const top=h-px('.simple .btns','bottom')-bh
  return {x:left,y:top,width:bw,height:bh,left,top,right:left+bw,bottom:top+bh}
}
function click(g,key){
  const b=g.hud.root.querySelector('[data-k='+key+']')
  assert.ok(b,key)
  b.dispatchEvent(new Event('click'))
}
async function start(ch,w,h,titleOnly=false){
  innerWidth=VIEW.w=w;innerHeight=VIEW.h=h
  const g=fieldGame(),{root}=g.touch
  g.connect()
  g.stage.forest=forest;g.stage.frustum=new THREE.Frustum()
  g.stage.cam.aspect=w/h;g.stage.cam.updateProjectionMatrix()
  g.hud.fade=async()=>{}
  g.wild.road=g.wild.struck=g.wild.startle=noop
  g.stage.spring.floe={max:0,flush:noop}
  g.stage.spring.logs={lay:noop,clear:noop}
  g.stage.spring.bugs={flush:noop,put:noop}
  g.stage.spring.burst=noop
  g.stage.spring.hawk={flush:noop,put:noop}
  g.env.iceAt=(x,z)=>!g.holes.some(o=>Math.hypot(x-o.x,z-o.z)<o.r)
  S.m=ch-1;S.den=ch>3;S.done=ch>4
  if(ch===3)S.traits=['legs','nose']
  const rect=(x,y,width,height)=>({x,y,width,height,left:x,top:y,right:x+width,bottom:y+height})
  const stick=root.querySelector('.stick'),paw=root.querySelector('.b1')
  stick.getBoundingClientRect=()=>rect((parseFloat(stick.style.left)||102)-58,(parseFloat(stick.style.top)||h-92)-58,116,116)
  paw.getBoundingClientRect=()=>buttonBox(w,h,g.input.swapped)
  g.state='title';g.titlePanel()
  assert.ok(root.querySelector('.peakTitle'))
  if(titleOnly)return g
  let started
  const play=g.play.bind(g)
  g.play=()=>started=play()
  globalThis.requestAnimationFrame=f=>f()
  g.hud.later=f=>f()
  click(g,'go')
  globalThis.requestAnimationFrame=noop;g.hud.later=noop
  await started
  assert.equal(g.state,'play')
  assert.equal(g.mission.T?.story??S.m+1,ch)
  return g
}
function verify(g){
  const n=g.guide,{x,y,edge}=n.marker,{w,h}=VIEW,q=n.goal
  if(g.hud.root.classList.contains('finale')){
    assert.ok((g.mission.step==='over'||n.key==='night'&&g.mission.step==='won')&&!n.action)
    assert.ok(css.nodes.some(r=>r.selector?.startsWith('.simple.finale')&&r.selector.includes('.mk')&&r.nodes.some(d=>d.prop==='display'&&d.value==='none')))
    return
  }
  const badge=g.hud.root.querySelector('.mk')
  assert.ok(q&&Number.isFinite(q.x+q.z+n.distance)&&n.mark,'目標')
  const icons=n.plan[0]
  assert.equal(new Set(icons).size,3)
  if(n.action&&icons.includes(n.action))assert.equal(icons[n.lastCell],n.action,'亮起的是目前的動作')
  assert.ok(Number(badge.style.opacity)>=.6&&badge.dataset.icon===n.mark)
  assert.ok(x>=48&&x<=w-48&&y>=48&&y<=h-48,JSON.stringify({x,y,w,h}))
  assert.equal(badge.style.transform,'translate('+x+'px,'+y+'px)')
  const v=g.proj(q.x,g.env.ground(q.x,q.z)+.65,q.z)
  const station=!n.opening&&g.mission.station
  // 用頭頂、腳底的透視投影估算動物外框，與標記和距離牌分別求交集。
  const radius=station?25:23*Number(badge.style['--zoom'])
  const label=station?26:Number(badge.style['--label'].replace('px',''))
  assert.ok(label>=radius+1)
  function overlap(o,base,height,name){
    const top=g.proj(o.x,base+height,o.z),foot=g.proj(o.x,base,o.z)
    if(top.behind||foot.behind||foot.y<=top.y)return
    const r=Math.max(7,(foot.y-top.y)*.46), cx=(top.x+foot.x)*.5
    for(const [width,y0,y1] of [[radius,y-radius,y+radius],[27,y+label,y+label+19]]){
      const dx=Math.max(0,Math.min(x+width,cx+r)-Math.max(x-width,cx-r))
      const dy=Math.max(0,Math.min(y1,foot.y)-Math.max(y0,top.y))
      const area=Math.min(2*width*(y1-y0),2*r*(foot.y-top.y))
      assert.ok(dx*dy<=area*.30,JSON.stringify({name,x,y,top,foot,hero:n.hero,head:n.heroTop,body:n.body,r,ratio:dx*dy/area,step:g.mission.step,w,h}))
    }
  }
  const p=g.player
  overlap(p.pos,p.pos.y+p.rig.airY,1.3,'主角')
  if(v.on)overlap(q,g.env.ground(q.x,q.z),n.height,'目標')
  if(station)assert.ok(Math.hypot(x-station.x,y-station.y)<1)
  else {
    assert.equal(edge,!v.on)
    if(edge)assert.ok(x<=60||x>=w-60||y<=105||y>=h-65||Math.abs(x-w/2)>w/2-190,JSON.stringify({x,y,w,h,v}))
    else assert.ok(Math.hypot(x-v.x,y-v.y)<205,'投影偏移 '+JSON.stringify({x,y,v,top:n.top,hero:n.hero,step:g.mission.step,w,h}))
  }
  assert.ok(n.route.points.length&&n.route.points.at(-1)===q)
  assert.ok(n.trail.pathData?.match(/^M[-\d]+ [-\d]+L/) && !/NaN|Infinity/.test(n.trail.pathData),n.trail.pathData)
  if(g.mission.gates){
    const m=g.mission
    assert.ok(m.step==='over'||m.gates[m.index]!==undefined)
    if(m.missing>=0&&m.step!=='over')assert.ok(g.hud.root.querySelector('.stations .want'))
  }else if(g.floes){
    const s=g.mission.spot
    if(s && g.mission.onRiver)assert.ok(Math.abs(s.d-n.distance)<1.2 && s.d<=15,'浮冰落點')
  }else{
    let from=g.player.pos
    for(const to of n.route.points){
      const hit=n.route.blocked(from,to,g.player.spec.r*g.player.rig.scale)
      if(hit)console.log('受阻',g.mission.step,n.route.points.map(p=>[p.x,p.z]),g.player.pos.toArray())
      assert.equal(hit,0,JSON.stringify([g.mission.step,from.x,from.z,to.x,to.z,hit]))
      from=to
    }
  }
  assert.ok(n.route.points.every(p=>Number.isFinite(p.x+p.z)))
  if(n.action){
    assert.ok(!n.button.classList.contains('lock'))
    assert.equal(n.button.dataset.kind,n.action)
    assert.ok(Math.abs(x-(w-74))>=78||Math.abs(y-(h-74))>=78,'按鍵遮住目標')
  }
}
async function run(ch,mode,w,h){
  let seed=20261229+ch
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const g=await start(ch,w,h),n=g.guide,{root,canvas,send}=g.touch
  n.trail.setAttribute=(k,v)=>{if(k==='d')n.trail.pathData=v}
  const hand=root.querySelector('.hand'),button=root.querySelector('.b1')
  let down=false,first=Infinity,last=0,gap=0,checks=0,fail=0,t=0,next=0,key='',due=0,progress='',best=Infinity,manual=0,furthest=0
  const stop=()=>{if(down)send(canvas,'up',108,h-85,1);down=false}
  function steer(x,y){
    if(!down){send(canvas,'down',108,h-85,1);down=true}
    send(canvas,'move',108+x*58,h-85+y*58,1)
  }
  function tap(el,x,y){stop();send(el,'down',x,y,2);send(el,'up',x,y,2);next=t+.72;manual++}
  const failFn=g.fail.bind(g)
  g.fail=why=>{failFn(why);if(g.state==='fail')fail++}
  for(let i=0;i<7200&&g.state==='play';i++){
    t=i*dt
    const m=g.mission,mark=n.marker
    const hit=()=>tap(button,w-74,h-74)
    const prompt=hand.classList.contains('on')?hand.className:m.hand?.classList?.contains('show')?'post':''
    if(prompt!==key){key=prompt;due=t+1}
    if(mode==='d'&&t===8)stop()
    else if(mode==='d'&&t<8)steer(Math.sin(n.angle-g.camYaw),Math.cos(n.angle-g.camYaw))
    else if(g.inCine||n.opening)stop()
    else if(mode==='a'){
      if(!prompt || t<due)stop()
      else if(prompt==='post'&&t>=next){const el=root.querySelector('.stations .want');if(el)tap(el,parseFloat(m.hand.style.left),parseFloat(m.hand.style.top))}
      else if(prompt.includes('h-pounce')&&t>=next)tap(button,parseFloat(hand.style.left),parseFloat(hand.style.top))
      else if(prompt.includes('h-way'))steer(Number(hand.style['--ux']),Number(hand.style['--uy']))
    }else if(mode==='c'){
      if(t>=next){
        const el=m.station?root.querySelector('.stations .want'):canvas
        tap(el,mark.x,mark.y)
      }
    }else if(n.action){
      if(t>=next)hit();else stop()
    }else{
      const dx=mark.x-w/2,dy=mark.y-h*.74,len=Math.hypot(dx,dy)||1
      steer(dx/len,dy/len)
    }
    frame(g,dt)
    if(g.state!=='play')break
    if(i%10===0){verify(g);checks++}
    const sig=[m.step,m.feat,m.shieldingPup,!!g.carrying,m.missing,g.howled,g.pounced,!!g.scentT].join()
    if(sig!==progress){progress=sig;last=t;best=n.distance;if(process.env.TRACE)console.log(t.toFixed(1),sig,Math.round(n.distance),n.action)}
    if(n.distance<best-1){last=t;best=n.distance}
    if(m.at>furthest+1){furthest=m.at;last=t}
    if(!n.opening && (S.hands.move || S.hands.post || S.hands.echoHowl || S.hands.echoJump || g.howled>0 || S.hands.slopeSlide))first=Math.min(t,first)
    gap=Math.max(gap,t-last)
    if(process.env.TRACE&&i%100===0)console.log(' ',t,m.step,n.action,g.hud.asks,n.idle.toFixed(1),n.distance.toFixed(1),g.player.pos.toArray().map(Math.round),n.angle.toFixed(1),g.camYaw.toFixed(1),key)
    if(t-last>16)throw Error([mode,ch,t,m.step,n.distance,n.action,'沒有進展'].join(' '))
    if(i%20===0)await new Promise(resolve=>setImmediate(resolve))
  }
  stop()
  assert.ok(['choose','end'].includes(g.state),[ch,g.state,g.mission?.step,t])
  assert.ok(first<=10&&gap<=15&&fail===0,JSON.stringify({mode,ch,first,gap,fail}))
  if(ch>=15){
    assert.equal(S.m,ch);assert.ok(!S.run)
    await valleyHome(g)
    g.hud.root.querySelector('[data-go=title]').dispatchEvent(new Event('click'))
    await Promise.resolve()
    assert.equal(g.state,'title');assert.ok(g.hud.root.querySelector('[data-k=go]'))
  }
  console.log([w+'×'+h,ch,mode,first.toFixed(2),gap.toFixed(2),fail,t.toFixed(2),checks,manual].join('\t'))
}
// 讀取實際樣式的按區尺寸，以相同 DOM 走暫停、換手、拿回控制和確認頁。
function layout(w,h){
  for(const swap of [false,true]){
    const r=buttonBox(w,h,swap)
    // keyIn 最大 1.1 倍，包含亮起動畫。
    assert.ok(r.left>=bw*.05&&r.top>=bh*.05&&r.right+bw*.05<=w&&r.bottom+bh*.05<=h,JSON.stringify({w,h,r,swap}))
  }
  const size=px('.simple .hud .b1','width'), pause=px('.pz','width')
  const gap=px('.simple .btns','bottom'), right=px('.simple .btns','right'),left=px('.simple.swap .btns','left')
  assert.ok(size>=96&&pause>=56&&gap>=20&&right>=20&&left>28)
  assert.ok(h-size-gap>=20+pause+20 && w/2>size+left+20)
  assert.ok(px('.simple .po .btn','width')*4+30+38<w*.62)
  assert.ok(px('.simple .po .btn','height')*3+20+40<=h)
  assert.ok(px('.simple .title [data-k=go]','min-height')>=96)
}
async function checks(w,h){
  layout(w,h)
  const g=await start(1,w,h),n=g.guide
  assert.equal(g.hud.root.querySelectorAll('.btns button').length,1)
  for(let i=0;i<240&&!n.auto;i++){
    frame(g)
    const p=g.stage.cam.position
    if(n.opening)assert.ok(!forest.treeAt(p.x,p.z,.95),'開場鏡頭避開樹幹')
  }
  assert.ok(n.auto)
  assert.ok(!S.hands.move)
  for(let i=0;i<1300;i++)frame(g)
  assert.equal(g.mission.step,'howl')
  assert.ok(!g.howled&&!S.hands.move&&n.action==='howl','無操作只代做一步')
  g.pause();click(g,'swap');assert.ok(g.input.swapped)
  click(g,'assist');assert.ok(!n.easy&&!n.auto)
  click(g,'re');click(g,'no');click(g,'go')
  const {send,canvas}=g.touch
  send(canvas,'down',w-65,h-80,4);assert.ok(g.input.holding)
  send(canvas,'move',w-65,h-120,4);frame(g)
  send(canvas,'up',w-65,h-120,4);frame(g)
  assert.equal(g.input.mag,0)
  assert.equal(g.player.wantSpeed,0)
  g.pause();click(g,'swap');click(g,'assist');click(g,'go')
  send(canvas,'down',w-155,98,5)
  for(let i=0;i<460;i++)frame(g)
  assert.ok(!g.howled&&!n.auto,'右手按住不可接手')
  send(canvas,'cancel',w-155,98,5)
  for(let i=0;i<700&&g.howled===0;i++)frame(g)
  assert.ok(g.howled>0 && !S.hands.howl && !S.hands.move,'代做不能學會 '+JSON.stringify([w,g.howled,S.hands,g.mission.step,n.idle,n.actionTime,g.input.busy]))
  const replay=await start(1,w,h)
  S.hands.move=1
  for(let i=0;i<600&&replay.guide.idle<19.8;i++)frame(replay)
  assert.equal(replay.mission.step,'come','學過的操作要等二十秒')
  for(let i=0;i<650;i++)frame(replay)
  assert.equal(replay.mission.step,'howl')
  assert.equal(S.hands.move,1)
  replay.guide.press(false);frame(replay)
  assert.ok(S.hands.howl && replay.guide.success>0)
  const t=replay.env.t
  frame(replay);assert.equal(replay.env.t,t,'第一次自己做對有定格')
}
async function outings(){
  const {make}=await import('../src/game/daily.ts')
  for(const [key,type] of [['free','hare'],['2026-12-29','elk']]){
    const g=await start(1,915,412,true)
    S.done=S.den=true;S.m=16;S.best[type]=3
    await g.trip(make(key,type,7))
    const n=g.guide
    n.trail.setAttribute=(k,v)=>{if(k==='d')n.trail.pathData=v}
    for(let i=0;i<150;i++){
      frame(g)
      if(i%10===0)verify(g)
    }
    assert.ok(n.goal!==g.player.pos)
    assert.ok(g.hud.root.querySelector('.hand').classList.contains('on'))
  }
}
async function scenes(){
  const {w,h,do:ops}=JSON.parse(readFileSync(new URL('controls_steps.json',import.meta.url)))
  const g=await start(1,w,h,true),{canvas,send,root}=g.touch
  const G={g,S,key:()=>'wolf-winter.lab',fresh:noop,roundup:(...args)=>g.roundupScene(...args),
    sim:(s,d)=>{for(let t=0;t<s;t+=d)g.step(d)}}
  const win={__game:G}
  let started
  const play=g.play.bind(g)
  g.play=()=>started=play()
  const go=root.querySelector('[data-k=go]')
  go.click=()=>{
    globalThis.requestAnimationFrame=f=>f();g.hud.later=f=>f()
    click(g,'go')
    globalThis.requestAnimationFrame=noop;g.hud.later=noop
  }
  const shots=[]
  for(const [op,arg,x,y] of ops){
    if(op==='js'){
      await new Function('window','return '+arg)(win)
      if(started){await started;started=null}
      win.W=async f=>{
        for(let i=0;i<960;i++){if(f())return;frame(g)}
        throw Error([arg,g.mission.step,g.guide.action,g.guide.distance].join(' '))
      }
    }else if(op==='wait'){for(let t=0;t<arg;t+=50)frame(g)}
    else if(op==='shot'){
      shots.push(arg)
      if(arg==='畫面外的箭頭')assert.ok(g.guide.marker.edge)
      if(arg==='走錯帶回')assert.ok(g.guide.auto)
      if(arg==='山隘空位')assert.ok(g.mission.station)
      if(arg==='狼群補位')assert.equal(g.mission.missing,-1)
    }else send(canvas,op,(x||0)*w,(y||0)*h,arg)
  }
  console.log('截圖流程',shots.length,shots.join('、'))
}
if(!process.argv[2]){await scenes();await outings()}
if(!process.argv[2])for(const [w,h] of sizes)await checks(w,h)
console.log('螢幕 章 玩家 首次成功 最長停滯 失敗 完成秒數 檢查次數 點擊')
for(const [w,h] of sizes)for(const ch of (process.argv[2]||'1,2,3,8,15,16').split(',').map(Number))
  for(const mode of process.argv[3]||'abcd')await run(ch,mode,w,h)
