// node tools/novice.mjs 。遊戲、鏡頭、輸入及選單共用正式程式，只有繪製與音效使用 sim 的替身。
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
if(!globalThis.g){
  const p=spawnSync(process.execPath,['tools/sim.mjs','--novice=1'],{stdio:'inherit',windowsHide:true})
  process.exit(p.status??1)
}
const on=e=>e.classList.contains('on')&&!e.classList.contains('yay')
// Node 沒有排版引擎。用正式樣式的盒子尺寸保守估算首頁、暫停與結算佔位。
const css=readFileSync(new URL('../src/ui/style.css',import.meta.url),'utf8')
function panels(w,h){
  for(const s of ['.title .go{min-height:96px','.result .go{min-height:96px','.title .dock button{height:56px}','.holds{display:grid;grid-template-columns:repeat(5,60px);gap:6px}'])assert.ok(css.includes(s),s)
  const [,width,height]=css.match(/\.acts \.bite,\.burrow button\.simpleAct\{width:(\d+)px;height:(\d+)px/)
  assert.ok(css.includes('.burrow button.simpleAct{bottom:var(--b);right:var(--r)')&&css.includes('.acts{width:104px;height:104px;bottom:var(--b)}'))
  for(const left of [20,w-20-width]){
    const top=h-20-height
    assert.ok(left>=0&&left+Number(width)<=w&&top>=0&&top+Number(height)<=h,'大鈕四邊')
  }
  const title=h<=340?42:h*.17, gap=h<=340?7:14
  assert.ok(title*1.06+2*gap+96+56+40+h*.01<=h,'首頁高度')
  assert.ok(62+25+28+22+15*16<w-40-w*.05,'下一站')
  assert.ok(32+324+132+20<=w && 44+130+56<=h,'暫停')
  const star=Math.max(64,Math.min(92,h*.2))
  assert.ok(40+star+22+96<=h && w/2-(3*star+80)/2>=76,'結算')
}
// 同時檢查距離字框，用雙方較小的面積當分母。
function overlap(x,y,r,p,w,h,what,rx=38,ry=59){
  if(p.z>1)return
  const a=(1+p.x)*w/2,b=(1-p.y)*h/2
  const dx=Math.max(0,Math.min(a+r,x+rx)-Math.max(a-r,x-rx))
  const dy=Math.max(0,Math.min(b+r,y+ry)-Math.max(b-r,y-Math.min(ry,30)))
  // 空間不足時只剩三角形，按它遮住物件的面積檢查。
  if(rx===12){assert.ok(dx*dy*.5<=.12*4*r*r,what+' arrow');return}
  assert.ok(dx*dy<=.3*Math.min(2*rx*(ry+Math.min(ry,30)),4*r*r),what+' overlap '+[x,y,a,b,r])
}
function inspect(g,api,movingTarget){
  const v=g.living,w=innerWidth,h=innerHeight
  const project=p=>p.clone().project(g.engine.cam)
  const strip=(v?.strip??g.hud.b.steps).innerHTML
  const icons=[...strip.matchAll(/<b class="[^"]*">(.*?)<\/b>/g)].map(m=>m[1])
  assert.ok(icons.length===3&&new Set(icons).size===3&&strip.split('class="current"').length===2,'三格只亮一格且圖示不同')
  if(v){
    if(!v.sim.ready||v.chain||v.time<3){
      assert.equal(v.help.hidden,!v.sim.ready||v.chain)
      assert.ok(v.from.hidden&&v.to.hidden&&v.route.hidden&&v.arrow.hidden&&v.hand.hidden,'演出不留標記和光路')
      return
    }
    const a=v.screen(),b=v.screen(true)
    if(!v.help.hidden)for(const [x,y] of [a,b])assert.ok(Math.hypot(w-72-x,h-72-y)>82,'ring/action')
    for(const [end,point,el] of [[false,a,v.from],[true,b,v.to]]){
      const small=el.classList.contains('arrow'),[x,y]=point
      const [tx]=v.scene.project(end)
      assert.ok(Math.abs(x-tx)<12,'手勢對準目標 '+[x,tx])
      assert.ok(y-(small?10:32)>=g.input.top+58,'手勢與步驟間距')
      const rx=small?12:end?20:38,ry=small?10:end?20:59
      overlap(x,y,38,project(g.player.b.c),w,h,'raft hero',rx,ry)
      overlap(x,y,24,project(end?v.scene.destination:v.scene.source),w,h,'ring',rx,ry)
    }
    assert.ok(!v.from.hidden && v.from.dataset.distance && !v.route.hidden)
    for(const [x,y] of [a,b])assert.ok(x>=48&&x<=w-48&&y>=94&&y<=h-42,'ring '+[x,y])
    assert.equal(a[1],b[1])
    assert.ok(Math.abs(parseFloat(v.route.style.width)-Math.hypot(b[0]-a[0],b[1]-a[1]))<5)
    return
  }
  const {target,path}=g.coach,{mp,x,y,b}=g.hud
  if(g.march&&(g.march.sim.finish||g.march.sim.delay)){
    assert.ok(!g.input.faint&&!g.input.thumb&&!b.hud.classList.contains('on')&&!g.fx.way.visible&&!+b.mark.style.opacity,'搬家演出收起操作')
    return
  }
  if(g.shot>0||g.peek>0||g.turning||g.player.dead||g.pot.flight.st==='sink'||g.mission?.id==='b6'&&g.wave===g.mission.steps.length){
    assert.ok(+b.mark.style.opacity===0&&!g.fx.way.visible,'過場隱藏')
    return
  }
  assert.ok(target && mp===target && +b.mark.style.opacity>=.7 && b.distance.textContent,'marker')
  const small=b.mark.classList.contains('arrow')
  const rx=small?12:38,ry=small?10:59
  assert.ok(x>=rx&&x<=w-rx&&y<=h-ry,'bounds '+[x,y])
  assert.ok(y-(small?10:32)>=g.input.top+46+12,'steps '+[x,y])
  assert.ok(Math.hypot(x-g.input.hx,y-g.input.hy)>(small?72:101),'stick '+[x,y])
  if(!b.bite.hidden)assert.ok(Math.hypot(x-(w-72),y-(h-72))>(small?62:93),'action')
  assert.ok(Math.hypot(x-w+48,y-48)>=(small?40:69),'pause overlap')
  assert.ok(strip.includes('<b class="current">'+g.hud.markI+'</b>'),'亮格對準目標')
  const p=project(target)
  overlap(x,y,40,project(g.player.b.c),w,h,'hero',rx,ry)
  overlap(x,y,24,p,w,h,'target',rx,ry)
  if(p.z>1||Math.abs(p.x)>1.2||Math.abs(p.y)>1.2)assert.ok(g.hud.off&&b.mark.classList.contains('off'),'edge')
  if(!g.hud.off){
    const tx=(p.x+1)*w/2,ty=(1-p.y)*h/2
    // 敵蟻跑過靜止的主角身邊時仍適用每秒 4px 限速。
    if(!movingTarget)assert.ok(Math.abs(Math.max(g.input.left,Math.min(w-g.input.right,tx))-x)<12,'正上方 '+[x,y,tx,ty])
    assert.ok(small||y+69<=ty,'向下指 '+[x,y,ty])
  }
  assert.ok(g.fx.way.visible && g.fx.scent===target && path.points.at(-1)?.distanceTo(target)<1,'route '+[g.fx.way.visible,g.fx.scent===target,path.points.at(-1)?.distanceTo(target),g.step,g.clock])
  if(g.march){
    const s=g.march.sim
    assert.ok(p.z<1&&Math.abs(p.x)<1&&Math.abs(p.y)<1,'樹根目標必須在畫面內')
    assert.ok(target.y>1 && Math.abs(target.z-g.player.b.c.z)<=(s.waiting?34:29),'沿樹根前進')
    assert.equal(!b.bite.hidden,s.waiting)
    if(s.waiting)assert.equal(b.bite.dataset.i,s.index===0?'jaw':s.index===1?'file':s.index===17?'rally':s.index===25?'nest':'recall')
    return
  }
  // 花瓣從岸邊飛向橋位，路徑走空中，不要求工蟻下水。
  if(g.mission?.id==='b6'){assert.ok(target.y>=0&&target.z===34&&g.player.b.c.x<110);return}
  let a=g.player.b.c
  for(const t of path.points){
    const n=Math.ceil(a.distanceTo(t)/3)
    for(let j=1;j<n;j++){
      const {x,z}=a.clone().lerp(t,j/n)
      assert.ok(api.wet(x,z)>=0&&!api.PITS.some(p=>Math.hypot(p.x-x,p.z-z)<p.r),'water/pit '+[g.clock,x,z,api.wet(x,z),a.x,a.z,t.x,t.z,g.step,path.length,path.points.length])
      assert.ok(api.MAP.id==='pot'&&api.onPad(x,z,10)||api.obst(x,api.groundH(x,z)+2,z)>0,'wall '+[x,z,a.x,a.z,t.x,t.z,g.clock,g.step])
    }
    a=t
  }
}
export async function trial(g,api,ui,ch,i,kind,w,h){
  panels(w,h)
  Object.assign(globalThis,{innerWidth:w,innerHeight:h})
  g.engine.cam.aspect=w/h;g.engine.cam.updateProjectionMatrix();api.emit('resize')
  g.newGame()
  Object.assign(g.save,{mission:ch?4:i,ch2:ch===2?3:0,ch3:ch===2?i:0,chap:ch,tips:[]})
  ui.home()
  assert.match(ui.p.title.innerHTML,/data-a="go"/)
  assert.ok(ui.p.title.innerHTML.includes('下一站')&&ui.p.title.innerHTML.split('<button').length<=4)
  const start=g.start
  let task
  g.start=function(...args){return task=start.apply(this,args)}
  try{ui.act('go',api.element());assert.ok(task);await task}finally{g.start=start}
  assert.ok(g.run.ch===ch&&g.run.i===i,'entry '+JSON.stringify(g.run))
  const p=api.pointer,c=g.coach,H=g.hud,v=g.living,s=v?.sim
  const tap=(el,x,y)=>{for(const type of ['pointerdown','pointerup'])p(type,35,el,x,y)}
  let held=false
  const release=()=>{if(held)p('pointercancel',24);held=false}
  const push=(dx,dy)=>{
    const {hx,hy}=g.input
    if(!held)p('pointerdown',24,document.body,hx,hy)
    held=true;p('pointermove',24,document.body,hx+dx*53,hy+dy*53)
  }
  let first=Infinity,last=0,gap=0,key=(s?[s.links,s.stage,s.solved]:[g.step,g.wave,g.pot.wave,g.got,g.pot.ladies.out,g.player.carry?.id,g.player.grip?.id,g.herd.honey]).join('/'),best=Infinity,next=0,demo='',checks=0,falls=0,dead=false
  // 每幀累計同一秒內的軌跡，左右跳回原位也算移動。
  let previous,travel=[],movingTarget=false
  function stability(){
    const hero=g.player.b.c
    const shown=v?!v.from.hidden:+H.b.mark.style.opacity>0
    const id=v?(s.building?-1:s.stage):H.mp
    movingTarget=!v&&previous?.id===id&&previous.target.distanceTo(id)>.01
    const points=v?[v.screen(),v.screen(true)]:[shown?H.b.mark.style.transform.match(/-?[\d.]+(?=px)/g).map(Number):[0,0]]
    if(shown&&previous?.id===id&&hero.distanceToSquared(previous.hero)<.0001){
      travel.push(points.map(([x,y],j)=>Math.hypot(x-previous.points[j][0],y-previous.points[j][1])))
      if(travel.length>20)travel.shift()
      for(const j of points.keys()){
        const pixels=travel.reduce((sum,row)=>sum+row[j],0)
        assert.ok(pixels<=4.0001,'靜止一秒位移 '+[pixels,g.clock,j])
      }
    }else travel=[]
    previous=shown?{id,points,hero:hero.clone(),target:H.mp?.clone()}:null
  }
  for(let frame=1;frame<=13000&&g.mode==='play';frame++){
    const t=frame/20
    if(kind==='r'&&frame%80<27){
      if(frame%80===1){release();const a=frame*.53;push(Math.sin(a),Math.cos(a))}
      if(frame%80===26)release()
    }else if(kind==='d'&&t<=8){
      if(frame===1&&!v)push(-c.dx,-c.dy)
      if(frame===1&&v) p('pointerdown',24,v.pad,...v.screen())
      if(v)p('pointermove',24,v.pad,40,100)
      if(frame===160){assert.ok(!c.auto&&!s?.assisted,'按住不能接管');if(held){p('pointerup',24,document.body,g.input.hx,g.input.hy);held=false}if(v)p('pointerup',24,v.pad,40,100)}
    }else if((kind!=='d'||t>14)&&g.party<0){
      const cue=v?(!v.hand.hidden?'tap':''):on(H.gr)?'bite':on(H.gl)?'walk':''
      if(kind==='a'&&cue!==demo){demo=cue;next=t+1;release()}
      if(t>=next&&(kind!=='a'||cue)){
        if(v){
          if(kind==='b'&&!v.help.hidden)v.help.onclick()
          else if(!v.from.hidden)tap(v.pad,...v.screen())
          next=t+(kind==='a'?1:.45)
        }else if(kind==='c'){
          if(+H.b.mark.style.opacity>0){tap(document.body,H.x,H.y);next=t+.45}
        }else if(kind==='a'?cue==='bite':!H.b.bite.hidden){
          release();tap(H.b.bite,w-72,h-72);next=t+(kind==='a'?1:.35)
        }else{
          if(kind==='a')push(+H.gl.style['--x'],+H.gl.style['--y'])
          else {
            // 只讀看到的引導箭頭或手指，不讀尋路用的向量。
            const arrow=document.querySelector('.stick b')
            if(on(H.gl))push(+H.gl.style['--x'],+H.gl.style['--y'])
            else if(on(arrow)){
              const rad=parseFloat(arrow.style.transform.slice(7))*Math.PI/180
              push(Math.sin(rad),-Math.cos(rad))
            }else release()
          }
        }
      }
    }
    if(kind==='d'&&frame===280)assert.ok(!g.save.tips.some(t=>t.startsWith('k:')),'協助不算學會')
    g.frame(.05,.05)
    if(g.player.dead&&!dead)falls++
    dead=!!g.player.dead
    if(g.mode!=='play'||g.party>=0){
      assert.ok(!g.fx.way.visible&&+H.b.mark.style.opacity===0,'慶祝與結算隱藏')
      if(v)assert.ok(v.from.hidden&&v.to.hidden&&v.route.hidden&&v.arrow.hidden)
      continue
    }
    stability()
    if(frame%10===0){inspect(g,api,movingTarget);checks++}
    if(s?.finish||g.march?.sim.finish)continue
    const k=s?[s.links,s.stage,s.solved]:[g.step,g.wave,g.pot.wave,g.got,g.pot.ladies.out,g.player.carry?.id,g.player.grip?.id,g.herd.honey]
    if(k.join('/')!==key){
      if(key)first=Math.min(first,t)
      key=k.join('/');last=t;best=Infinity
    }
    if(!s&&c.path.length<best-5){best=c.path.length;last=t}
    gap=Math.max(gap,t-last)
    if(gap>15.001)throw Error('stall '+[t,key,c.action,c.distance,c.idle,c.rest,s?.idle])
  }
  release()
  assert.equal(g.mode,'result')
  assert.ok(on(ui.p.result))
  assert.match(ui.p.result.innerHTML,/data-a="title"/)
  assert.ok(g.result.stars[0]&&first<=(kind==='d'?10.3:10)&&falls===0,'first/falls '+[first,falls])
  if(g.result.next)assert.match(ui.p.result.innerHTML,/data-a="next"/)
  for(let j=0;j<100;j++)g.frame(.05,.05)
  assert.equal(g.mode,'result')
  ui.act('title',api.element())
  assert.equal(g.mode,'title');assert.ok(on(ui.p.title))
  console.log('PASS',w,g.run.ch+'-'+i,kind,first.toFixed(2),gap.toFixed(2),falls,checks)
}
export async function novice(g,api){
  const ui=new api.Panels(g,g.hud.root);ui.soon=f=>f()
  // 單獨模擬同一目標逐漸被主角擋住，確認只往上抬且 0.3 秒內到位。
  const pin=new g.hud.pos.constructor()
  pin.place(1,.05,false,320,240,240,20,100)
  for(let j=0;j<6;j++){
    const y=pin.y
    pin.place(1,.05,false,320,240,114,20,100)
    assert.ok(pin.x===320&&pin.y<=y&&!pin.arrow)
    if(!j)assert.ok(pin.y>114&&pin.y<240)
  }
  assert.equal(pin.y,114)
  pin.place(1,.05,false,320,240,95,20,100)
  assert.ok(pin.arrow&&pin.y>=88)
  const errors=[]
  // 先完整跑原有的固定亂數序列，再加新關。
  for(const levels of [[[0,0],[0,1],[0,2],[2,2],[2,8],[2,9]],[[2,10]]])for(const [w,h] of [[640,300],[915,412],[1200,540]])for(const [ch,i] of levels)for(const kind of i===10?'abcdr':'abcd'){
    try{await trial(g,api,ui,ch,i,kind,w,h)}
    catch(e){errors.push([w,ch,i,kind,e.message,e.stack.split('\n').find(x=>x.includes('novice.mjs'))]);console.error('FAIL',errors.at(-1).join(' '));g.input.interrupt();g.toTitle()}
  }
  assert.equal(errors.length,0)
}
