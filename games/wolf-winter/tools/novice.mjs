// Node 24. 真正的選單、PointerEvent 處理、相機投影、雪地碰撞和關卡狀態機，不啟動 WebGL。
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import postcss from 'postcss'
import {fieldGame, frame, valleyHome, S, VIEW, Forest, THREE, noop} from './round7.test.mjs?fixture'
const {daily,dayNo,keyOf,wild,harder,rng}=await import('../src/game/daily.ts')
const {open}=await import('../src/game/clan.ts')
const types=['hare','elk','patrol','musk','gorge','cub','floe','ski','herding','pass','raven']
const choices=[...types,'rush','relay','chorus']
const newPlaces=['ford','haven']
const levels=[...Array.from({length:17},(_,i)=>i+1),...types.map(t=>'day-'+t),...choices.flatMap(t=>['free-'+t,'hard-'+t]),'side-elk',18,19,...newPlaces.flatMap(t=>['day-'+t,'free-'+t,'hard-'+t])]
function outing(g,id,seed){
  const [kind,type]=id.split('-')
  if(kind==='side')return wild(type,20) // 岔路在出發後 55 公尺，靠近原來的獵鹿路線。
  if(kind==='day'){
    for(let i=0;i<90;i++){
      const t=daily(keyOf(dayNo('2026-12-27')+i),open())
      if(t.type===type)return t
    }
    throw Error(id)
  }
  const t=type==='relay'||type==='chorus'?g.den.tale(type==='relay'?true:'chorus'):wild(type,seed)
  return kind==='hard'?harder(t):t
}
Math.random=rng(28)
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
const stepBottom=px('.simple .steps','top')+px('.simple .steps','height')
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
async function start(ch,w,h,titleOnly=false,resume=false,seed=7){
  innerWidth=VIEW.w=w;innerHeight=VIEW.h=h
  const g=fieldGame(resume),{root}=g.touch
  g.connect()
  const available=new Set(['wolf'])
  g.need=async(kinds=['pup'])=>{for(const kind of kinds)available.add(kind)}
  g.available=available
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
  if(!resume){
    S.m=typeof ch==='number'?ch-1:19;S.den=S.m>=3;S.done=S.m>=4
    if(typeof ch==='string')S.best[ch.split('-')[1]]=3
  }
  if(ch===3)S.traits=['legs','nose']
  const rect=(x,y,width,height)=>({x,y,width,height,left:x,top:y,right:x+width,bottom:y+height})
  const stick=root.querySelector('.stick'),paw=root.querySelector('.b1')
  stick.getBoundingClientRect=()=>rect((parseFloat(stick.style.left)||102)-58,(parseFloat(stick.style.top)||h-92)-58,116,116)
  paw.getBoundingClientRect=()=>buttonBox(w,h,g.input.swapped)
  g.state='title';g.titlePanel()
  assert.ok(root.querySelector('.peakTitle'))
  if(titleOnly)return g
  if(!resume&&typeof ch==='string'){
    await g.trip(outing(g,ch,seed))
    assert.equal(g.state,'play')
    return g
  }
  let started
  const play=g.play.bind(g)
  g.play=()=>started=play()
  globalThis.requestAnimationFrame=f=>f()
  g.hud.later=f=>f()
  click(g,'go')
  globalThis.requestAnimationFrame=noop;g.hud.later=noop
  await started
  assert.equal(g.state,'play')
  if(typeof ch==='number')assert.equal(g.mission.T?.story??S.m+1,ch)
  return g
}
function verify(g){
  for(const c of g.all())assert.ok(g.available.has(c.kind==='bison'?'musk':c.kind),'尚未載入 '+c.kind)
  const n=g.guide,{x,y,edge}=n.marker,{w,h}=VIEW,q=n.goal
  if(n.opening||g.inCine||n.finished){
    const cls=n.opening?'preview':g.inCine?'cinema':'finale'
    assert.ok(g.hud.root.classList.contains(cls)&&!n.action,cls)
    assert.ok(css.nodes.some(r=>r.selector?.includes('.'+cls)&&['.mk','.arrival','.snowline','.otherPrey'].every(s=>r.selector.includes(s))&&r.nodes.some(d=>d.prop==='display'&&d.value==='none')))
    return
  }
  const badge=g.hud.root.querySelector('.mk')
  assert.ok(q&&Number.isFinite(q.x+q.z+n.distance)&&n.mark,'目標')
  assert.ok(Math.abs(n.distance-Math.hypot(q.x-g.player.pos.x,q.z-g.player.pos.z))<.001,'距離要算到真正目標')
  const icons=n.plan[0]
  assert.equal(new Set(icons).size,3)
  if(n.action&&icons.includes(n.action))assert.equal(icons[n.lastCell],n.action,'亮起的是目前的動作')
  assert.ok(Number(badge.style.opacity)>=.6&&badge.dataset.icon===n.mark)
  const margin=badge.classList.contains('tiny')?14:28
  assert.ok(x>=margin&&x<=w-margin&&y>=48&&y<=h-48,JSON.stringify({x,y,w,h}))
  assert.equal(badge.style.transform,'translate('+x+'px,'+y+'px)')
  const base=g.mission.step==='seekBird'?q.y-.65:g.env.ground(q.x,q.z)
  const v=g.proj(q.x,base+.65,q.z)
  const station=!n.opening&&g.mission.station
  // 用頭頂、腳底的透視投影估算動物外框，與標記和距離牌分別求交集。
  const tiny=badge.classList.contains('tiny')
  const radius=tiny||edge?12:h<=330?17:23
  const label=(h<=330?18:24)-(edge?9:0)
  const ceiling=g.hud.st+stepBottom+12
  assert.ok(y-(tiny&&!edge?7:radius)>=ceiling)
  assert.equal(badge.querySelector('small').textContent,Math.round(n.distance)+' m')
  const half=tiny&&!edge?7:radius
  const boxes=[[radius,y-half,y+half]]
  if(!tiny)boxes.push([27,y+label,y+label+(h<=330?17:19)])
  function overlap(o,base,height,name){
    const top=g.proj(o.x,base+height,o.z),foot=g.proj(o.x,base,o.z)
    if(top.behind||foot.behind||foot.y<=top.y)return
    const r=Math.max(7,(foot.y-top.y)*.46), cx=(top.x+foot.x)*.5
    for(const [width,y0,y1] of boxes){
      const dx=Math.max(0,Math.min(x+width,cx+r)-Math.max(x-width,cx-r))
      const dy=Math.max(0,Math.min(y1,foot.y)-Math.max(y0,top.y))
      const area=Math.min(2*width*(y1-y0),2*r*(foot.y-top.y))
      // 頭頂已經進入步驟列保留區，只容許留在上限的小箭頭。
      const minY=(x<191||x>w-112?88:ceiling)+half
      assert.ok(dx*dy<=area*.30 || tiny && y<=minY+.01,JSON.stringify({name,x,y,top,foot,head:n.heroTop,body:n.body,r,ratio:dx*dy/area,step:g.mission.step,w,h}))
    }
  }
  const p=g.player
  overlap(p.pos,p.pos.y+p.rig.airY,1.3,'主角')
  if(v.on&&!station)overlap(q,base,n.height,'目標')
  if(station)assert.ok(x===station.x && y<station.y-25)
  else {
    assert.equal(edge,!v.on)
    if(edge)assert.ok(x<=60||x>=w-60||y<=105||y>=h-65||Math.abs(x-w/2)>w/2-190||y<n.heroTop.y&&Math.abs(x-n.heroTop.x)<w*.3,JSON.stringify({x,y,w,h,v}))
    else {
      assert.ok(Math.abs(x-v.x)<=12,'目標垂線 '+JSON.stringify({x,y,v,step:g.mission.step,w,h}))
      assert.ok(!badge.querySelector('i').style.transform,'箭頭朝下')
    }
  }
  assert.ok(n.route.points.length&&(n.route.direct?n.route.points.at(-1)===q:n.route.destination===q&&n.route.points.at(-1)!==q))
  const dots=n.dots.filter(d=>d.style.opacity==='1')
  assert.equal(dots.length,n.dotCount)
  for(const dot of dots)assert.match(dot.style.transform,/^translate\(\d+px,\d+px\)$/)
  if(!edge && n.distance>2 && n.heroTop.on && n.body.on && Math.abs(n.body.y-n.heroTop.y)>35)assert.ok(dots.length,'雪地光路 '+JSON.stringify({x,y,station,step:g.mission.step,w,h,body:n.body,hero:n.heroTop}))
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
async function run(ch,mode,w,h,chaos=0){
  let seed=20261229+levels.indexOf(ch)+1+chaos
  const random=rng(seed), tried=new Set()
  let backAt=0,corner,loaded=false,interrupts=0
  const reloadAt=(chaos===89?11:5)+random()*4
  Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  let g=await start(ch,w,h,false,false,chaos||7),n,root,canvas,send,hand,button
  let missing=0,empty=0,jumps=0,mismatch=0,prev,still=0
  function bind(){
    n=g.guide
    ;({root,canvas,send}=g.touch)
    hand=root.querySelector('.hand');button=root.querySelector('.b1')
    const failFn=g.fail.bind(g)
    g.fail=why=>{failFn(why);if(g.state==='fail')fail++}
    prev=null
  }
  bind()
  let corrected=false,down=false,first=Infinity,last=0,gap=0,checks=0,fail=0,t=0,next=0,key='',due=0,progress='',best=Infinity,manual=0,furthest=0
  const stop=()=>{if(down)send(canvas,'up',108,h-85,1);down=false}
  function steer(x,y){
    if(!down){send(canvas,'down',108,h-85,1);down=true}
    send(canvas,'move',108+x*58,h-85+y*58,1)
  }
  function tap(el,x,y){stop();send(el,'down',x,y,2);send(el,'up',x,y,2);next=t+.72;manual++}
  for(let i=0;i<7200&&g.state==='play';i++){
    t=i*dt
    const m=g.mission,mark=n.marker
    const hit=()=>tap(button,w-74,h-74)
    const prompt=hand.classList.contains('on')?hand.className:m.hand?.classList?.contains('show')?'post':''
    if(prompt!==key){key=prompt;due=t+1}
    const active=!g.inCine&&!n.opening&&!n.finished
    const task=[m.step,m.index,m.n,m.missing,m.wave,m.round,!!g.carrying,n.mark==='dig'].join()
    // 合唱只有六拍，最後一拍就已經存成勝利，最晚在中間離開。
    const leave=ch==='side-elk'&&chaos===89 ? m.stat.extra===2 : t>=reloadAt || m.step==='chorus' && m.n>=3
    if(chaos && active && !loaded && leave && (S.run?.cp??S.cp)!==99){
      stop();g.pause();click(g,'out');click(g,'yes');await Promise.resolve()
      assert.equal(g.state,'title')
      const saved=[S.m,S.cp,S.run?.cp,S.run?.T.key,S.run?.T.seed,S.run?.stat.extra]
      g=await start(ch,w,h,false,true)
      assert.deepEqual([S.m,S.cp,S.run?.cp,S.run?.T.key,S.run?.T.seed,S.run?.stat.extra],saved,'續玩檢查點')
      loaded=true;bind();interrupts++
      continue
    }
    if(chaos && active && !tried.has(task)){
      tried.add(task);interrupts++;stop()
      switch(Math.floor(random()*4)){
        case 0:hit();break
        case 1:{
          // 朝路旁最近的樹幹或岩石推，空曠處就往反方向走。
          const p=g.player.pos
          corner=undefined
          let nearest=10
          for(const list of [forest.trees,forest.rocks])for(const c of list){
            const dx=c.x-p.x,dz=c.z-p.z
            if(Math.abs(dx)>12||Math.abs(dz)>12)continue
            const d=Math.hypot(dx,dz)
            if(d<nearest && Math.cos(Math.atan2(dx,dz)-n.angle)<.3){nearest=d;corner=c}
          }
          backAt=t+1+random()*1.5
          break
        }
        case 2:g.pause();click(g,'go');break
        case 3:{
          const time=g.env.t
          g.background(true)
          for(let j=0;j<200;j++)g.step(.05)
          assert.equal(g.env.t,time)
          g.background(false)
          if(g.state==='pause')click(g,'go')
          break
        }
      }
      assert.equal(g.state,'play')
    }else if(t<backAt){
      const p=g.player.pos,a=(corner?Math.atan2(corner.x-p.x,corner.z-p.z):n.angle+Math.PI)-g.camYaw
      steer(-Math.sin(a),-Math.cos(a))
    }
    else if(mode==='d'&&t===8)stop()
    else if(mode==='d'&&t<8)steer(Math.sin(n.angle-g.camYaw),Math.cos(n.angle-g.camYaw))
    else if(g.inCine||n.opening)stop()
    else if(mode==='e'&&(m.step==='followBird'&&m.index===0 || newPlaces.includes(n.key)&&m.step==='fetch'&&!g.carrying&&!corrected)&&m.st<7.5){
      // 看完第一次盤旋才反推，模擬持續按錯方向，不放手也要轉回來。
      steer(Math.sin(n.angle-g.camYaw),Math.cos(n.angle-g.camYaw))
      if(n.away>6.1){assert.ok(n.auto);corrected=true}
    }else if(mode==='e'&&m.step==='followBird'&&Math.floor(t*2)%7===1){
      const a=Math.floor(t*2)*2.39996
      steer(Math.sin(a),Math.cos(a))
    }else if(mode==='a'){
      if(!prompt || t<due)stop()
      else if(prompt==='post'&&t>=next){const el=root.querySelector('.stations .want');if(el)tap(el,parseFloat(m.hand.style.left),parseFloat(m.hand.style.top))}
      else if(prompt.includes('h-pounce')&&t>=next)tap(button,parseFloat(hand.style.left),parseFloat(hand.style.top))
      else if(prompt.includes('h-way'))steer(Number(hand.style['--ux']),Number(hand.style['--uy']))
    }else if(mode==='c'){
      if(t>=next){
        const el=m.station?root.querySelector('.stations'):canvas
        tap(el,mark.x,mark.y)
      }
    }else if(n.action){
      if(t>=next)hit();else stop()
    }else{
      const dx=mark.x-w/2,dy=mark.y-h*.74,len=Math.hypot(dx,dy)||1
      steer(dx/len,dy/len)
    }
    // CPU 模擬略過 Animal.update，補回渡鴉鏡頭需要的貼地高度。
    if(n.key==='raven'||newPlaces.includes(n.key))g.player.pos.y=g.env.ground(g.player.pos.x,g.player.pos.z)
    frame(g,dt)
    if(g.state!=='play')break
    if(ch===17&&mode==='a'){
      for(const p of [g.player.pos,m.bird])assert.ok(g.proj(p.x,p.y,p.z).on,JSON.stringify({w,h,t,step:m.step,p}))
    }
    if(i%10===0){verify(g);checks++}
    if(!g.inCine&&!n.opening&&!n.finished){
      const q=n.goal,p=g.player.pos,b=n.badge
      const valid=q&&q!==p&&Number.isFinite(q.x+q.z+mark.x+mark.y+n.distance)&&b.style.opacity==='1'&&(n.route.direct?n.route.points.at(-1)===q:n.route.destination===q&&n.route.points.at(-1)!==q)
      empty=valid?0:empty+dt
      missing=Math.max(missing,empty)
      if(n.steps.querySelector('.current')?.dataset.icon!==(n.action||n.mark))mismatch++
      // 相同目標、角色、視角都靜止時，來回跳動也要計入。
      if(prev&&prev.x===q.x&&prev.z===q.z&&p.x===prev.px&&p.z===prev.pz&&prev.yaw===g.camYaw&&prev.edge===mark.edge&&!n.peek){
        still+=dt
        if(still>1&&Math.hypot(prev.u-mark.x,prev.v-mark.y)>12)jumps++
      }else still=0
      prev={x:q.x,z:q.z,px:p.x,pz:p.z,yaw:g.camYaw,u:mark.x,v:mark.y,edge:mark.edge}
    }else {empty=still=0;prev=null}
    const sig=[m.step,m.feat,m.shieldingPup,!!g.carrying,m.missing,m.got,m.round,m.stat.extra,m.hop,Math.floor(g.bear?.resolve*10),Math.floor(m.will*10),m.solid,m.old?.hits].join()
    if(sig!==progress){progress=sig;last=t;best=n.distance;if(process.env.TRACE)console.log(t.toFixed(1),sig,Math.round(n.distance),n.action)}
    if(n.distance<best-1){last=t;best=n.distance}
    if(m.at>furthest+1){furthest=m.at;last=t}
    if(g.input.enabled&&!g.hidden&&!g.inCine&&!n.opening)first=Math.min(t,first)
    gap=Math.max(gap,t-last)
    if(process.env.TRACE&&i%100===0)console.log(' ',t,m.step,n.action,g.hud.asks,n.idle.toFixed(1),n.distance.toFixed(1),g.player.pos.toArray().map(Math.round),n.angle.toFixed(1),g.camYaw.toFixed(1),key)
    if(t-last>16)throw Error([mode,ch,t,m.step,n.distance,n.action,'沒有進展'].join(' '))
    if(i%20===0)await new Promise(resolve=>setImmediate(resolve))
  }
  stop()
  assert.ok(['choose','end'].includes(g.state),[ch,g.state,g.mission?.step,t])
  assert.ok(first<=3.05&&gap<=15&&fail===0&&missing<=2&&!jumps&&!mismatch,JSON.stringify({mode,ch,first,gap,fail,missing,jumps,mismatch}))
  if(chaos)assert.ok(loaded&&interrupts>1)
  if(ch==='side-elk'){
    assert.equal(g.mission.stat.extra,2,'埋鹿岔路沒挖到')
    assert.ok(S.hands.dig,'親手挖出才算學會')
  }
  if(newPlaces.includes(n.key)){
    const day=n.key==='ford',count=day?3:2
    assert.equal(S.hands.bridge,1)
    assert.ok(S.hands.carry>=count)
    assert.equal(S.hands.drop,count)
    if(mode==='e')assert.ok(corrected,'反推六秒後帶回河岸')
    if(ch===18||ch===19)assert.ok(day?t>=120&&t<=180:t>=180&&t<=300)
  }
  if(ch===17){
    assert.equal(S.hands.raven,7);assert.equal(S.hands.dig,1)
    assert.ok(t>=180&&t<=300)
    if(mode==='b')assert.equal(g.mission.stat.miss,0)
    if(mode==='e')assert.ok(corrected,'持續反推六秒帶回')
  }
  if(ch>=15){
    assert.equal(S.m,ch);assert.ok(!S.run)
    await valleyHome(g)
    g.hud.root.querySelector('[data-go=title]').dispatchEvent(new Event('click'))
    await Promise.resolve()
    assert.equal(g.state,'title');assert.ok(g.hud.root.querySelector('[data-k=go]'))
  }
  console.log([w+'×'+h,ch,mode+(chaos||''),first.toFixed(2),gap.toFixed(2),missing.toFixed(2),jumps,mismatch,fail,t.toFixed(2),checks,manual,interrupts].join('\t'))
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
  assert.ok(css.nodes.some(r=>r.selector==='.simple.preview .bars'&&r.nodes.some(d=>d.prop==='display'&&d.value==='none')))
  // 同一秒每格累加實際標記的位移，來回跳回原位也會超標。
  const still=await start(1,w,h)
  for(const p of [still.player.pos,still.mission.lead()])assert.ok(still.proj(p.x,p.y+.6,p.z).on,'首幀要看得到頭狼和細雪')
  assert.ok(!still.guide.opening&&!still.inCine)
  let travel=0
  const p0=still.player.pos.clone(),q0=still.guide.goal.clone()
  still.shake=.65
  for(let i=0;i<60;i++){
    const {x,y}=still.guide.marker
    frame(still,1/60)
    assert.ok(still.player.pos.equals(p0)&&still.guide.goal.equals(q0))
    travel+=Math.hypot(still.guide.marker.x-x,still.guide.marker.y-y)
  }
  assert.ok(travel<=4,'靜止一秒移動 '+travel+' px')
  assert.ok(!css.nodes.some(r=>r.selector?.includes('.mk.bounce')&&r.nodes.some(d=>d.prop==='animation')))
  console.log(w+'×'+h,'靜止一秒',travel.toFixed(2),'px')
  const {send:push,canvas:surface}=still.touch
  push(surface,'down',100,h-76);push(surface,'move',100,h-132)
  for(let i=0;i<180&&!still.inCine;i++)frame(still)
  assert.ok(still.inCine&&still.mission.step==='meet'&&still.player.pos.distanceTo(p0)>1)
  assert.ok(still.cineDur<=1.65)
  push(surface,'up',100,h-132)
  push(surface,'down',w/2,h/2);push(surface,'up',w/2,h/2)
  frame(still)
  assert.ok(!still.inCine&&still.mission.step==='howl'&&!S.hands.howl,'點掉會合後還要自己嚎叫')
  const g=await start(1,w,h),n=g.guide
  assert.equal(g.hud.root.querySelectorAll('.btns button').length,1)
  for(let i=0;i<480&&!n.auto;i++){
    frame(g)
    assert.ok(!n.opening)
    assert.equal(forest.masked.size,0)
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
const begin=performance.now()
if(!process.argv[2]){
  await scenes();await outings()
  for(const [w,h] of sizes)await checks(w,h)
  console.log('螢幕 章 玩家 可操作 最長停滯 無目標 亂跳 錯圖 失敗 完成秒數 檢查次數 點擊 干擾')
  const status=await Promise.all([0,1,2,3].map(k=>new Promise(resolve=>{
    const group=levels.filter((_,i)=>i%4===k)
    spawn(process.execPath,[process.argv[1],group.join(',')],{stdio:'inherit',windowsHide:true}).on('exit',resolve)
  })))
  const elapsed=(performance.now()-begin)/1000
  console.log(levels.length,'個情境，耗時',elapsed.toFixed(1),'秒')
  if(status.some(code=>code!==0)||elapsed>180)process.exitCode=1
}else{
  const select=process.argv[2].split(',').map(k=>Number(k)||k)
  let failed=0
  for(const ch of select)for(const mode of process.argv[3]||(ch>=17||newPlaces.includes(ch.toString().split('-')[1])?'abcdef':'abcdf')){
    assert.ok(levels.includes(ch)&&'abcdef'.includes(mode))
    for(const seed of mode==='f'?[17,43,89]:[0]){
      const screens=!seed&&[1,2,3,8,15,16,17,18,19].includes(ch)?sizes:[sizes[seed===43?1:seed===89?2:0]]
      for(const size of screens){
        try{await run(ch,mode,...size,seed)}
        catch(e){failed++;console.error('FAIL',ch,mode+seed,e.stack.slice(0,600))}
      }
    }
  }
  if(failed)process.exitCode=1
}
