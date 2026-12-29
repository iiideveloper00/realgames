import test from 'node:test'
import assert from 'node:assert/strict'
import * as S from '../src/game/save.ts'
import { MISSIONS as M } from '../src/missions.ts'
import { daily } from '../src/daily.ts'
const { play } = await import('../tools/hand.mjs' as string)
const { settle } = await import('../src/game/hub.ts')
const {App}=await import('../src/game/app.ts')
const {press,holdPress,controlBoxes}=await import('../src/game/hud.ts')
const {view}=await import('../src/game/screen.ts')
const noop=()=>{}
const {Hand}=await import('../src/game/coach.ts')
function win(save:S.Save,m:any,stars=2,people=m.need,pets=0) {
  return settle({save}, {m,stars,people,pets,time:200,water:100,heat:1,air:0,bd:0,left:0,
    all:false,who:[],saved:Array(people+pets).fill('人')} as never)
}
// 7c1352b 的讀檔展開 ...s，結算只更新 awards、best 和總數，保留未知欄位。
function old(base:S.Save,m:any,stars:number,pets=0) {
  const s:S.Save = JSON.parse(JSON.stringify(base)), prior=s.best[m.id], saved=m.need+pets
  const xp=Math.round((10*m.need+5*pets+4*stars)*(prior?0.5:1))
  const pts=prior?Math.max(0,stars-prior.stars):m.reward+stars
  const a=(s.awards??={})[m.id]??={xp:0,pts:0}
  a.xp+=xp; a.pts+=pts; s.xp+=xp; s.pts+=pts; s.saved+=m.need; s.pets+=pets
  s.best[m.id]={stars:Math.max(stars,prior?.stars??0),time:200,saved:Math.max(saved,prior?.saved??0)}
  return s
}
function both(a:S.Save,b:S.Save,check:(s:S.Save)=>void) {
  for (const s of [S.merge(a,b),S.merge(b,a)]) for (const z of [s,S.merge(s,a),S.merge(b,s),S.merge(a,S.merge(b,s))]) check(z)
}
function local(f:(data:Map<string,string>)=>void) {
  const data=new Map<string,string>(), env=globalThis as any
  env.localStorage={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v)}
  try { f(data) } finally { delete env.localStorage }
}
function board() {
  const g=play(M[9],'idle',{max:0.1,save:S.load()}).G
  g.h.settle=(r:any)=>settle(g.h,r)
  return g
}
test('16-01 已同步的棋盤不能被另一頁的下一手蓋回去',()=>local(()=>{
  const a=board(), b=board()
  a.turnPipe(0); S.resync(b.h.save); b.turnPipe(1)
  assert.deepEqual(S.load().pipes?.left.slice(0,2),[0,0])
  assert.deepEqual(b.pipes.state.left,S.load().pipes?.left)
}))
test('16-02 同盤最後一下只領一次，過期點擊不轉新盤',()=>local(()=>{
  const a=board()
  for(let n=0;n<13 && a.pipes.next!==8;n++) a.turnPipe(a.pipes.next)
  const b=board()
  a.turnPipe(8); const paid=S.load()
  S.resync(b.h.save); b.turnPipe(8)
  assert.deepEqual(S.load(),paid)
  assert.ok(!b.done); assert.deepEqual(b.pipes.state,paid.pipes)
}))
test('16-02 最後一下剛轉好、發獎前別頁已結算，不再領第二份',()=>local(()=>{
  const a=board()
  for(let n=0;n<13 && a.pipes.next!==8;n++) a.turnPipe(a.pipes.next)
  const b=board()
  b.h.audio.ok=()=>a.turnPipe(8)
  b.turnPipe(8)
  assert.ok(a.done && !b.done)
  assert.equal(S.load().xp,12); assert.equal(b.pipes.state.round,1)
}))
test('16-10 三星邊界和畫面同一秒，45.001 秒就顯示 0:46',()=>local(()=>{
  for(const [time,stars,label] of [[45,3,'0:45'],[45.001,2,'0:46']] as const) {
    let late=false, calls=0
    const g=board(), clock={textContent:'',parentElement:{classList:{toggle:(k:string,on:boolean)=>{assert.equal(k,'late');late=on;calls++}}}}
    g.pipes.clock=clock;g.pipes.tick(45,45)
    assert.equal(calls,1);assert.equal(late,false)
    g.t=time; g.pipes.clock=clock; g.pipes.tick(g.t,g.m.par)
    assert.equal(clock.textContent,label);assert.equal(late,stars===2);assert.equal(calls,stars===2?2:1)
    for(let i=0;i<13;i++)g.turnPipe(g.pipes.next)
    assert.equal(g.res.stars,stars)
  }
}))
test('16-16 凍結保存第一步前的毫秒，重複暫停只恢復自己的動畫',()=>local(()=>{
  const g=board(), calls:string[]=[], p=g.pipes
  const anim={playState:'running',pause(){this.playState='paused';calls.push('stop')},play(){this.playState='running';calls.push('go')}}
  p.el={getAnimations:()=>[anim,{...anim,playState:'paused'}],querySelector:(q:string)=>q.includes('[data-a')?{firstElementChild:{setAttribute:noop}}:null}
  const app=Object.assign(Object.create(App.prototype),{framed:true,portal:true,fg:true,run:g,
    input:g.h.input,coach:g.h.coach,scr:{querySelectorAll:()=>[]},audio:{pause:noop}})
  let paid=0
  Object.assign(app,{mode:'play',upright:false,noRender:true,slow:1,frames:[],last:0,mt:0,t:0,
    q:{frame:noop},pl:g.w.pl,audio:{pause:noop,warmAudio:noop},soon:[{t:.06,f:()=>paid++}]})
  g.t=1.375; app.quiet()
  const over=g.over
  for(let n=1;n<=180;n++)app.frame(n*20)
  assert.equal(g.t,1.375);assert.equal(g.over,over);assert.equal(paid,0)
  assert.equal(S.load().pipes?.ms,1375)
  app.fg=false; app.portal=false; app.quiet(); app.fg=true; app.quiet()
  assert.equal(g.t,1.375); assert.deepEqual(calls,['stop','go'])
  for(let n=181;n<=186;n++)app.frame(n*20)
  assert.ok(g.t>1.375);assert.equal(paid,1)
}))
test('16-03 讀寫之間第 65 頁結清本頁，這一趟仍入帳一次',()=>local(data=>{
  const a=S.load(); win(a,M[8],3)
  const other=S.load()
  for(let i=0;i<64;i++) other.trips!['z:'+(Date.now()+1000+i)+':other']={n:0,xp:0,pts:0,saved:0,pets:0,calls:0}
  const compacted=S.migrate(other)
  const before=a.xp
  const env=globalThis as any, get=env.localStorage.getItem
  let reads=0
  env.localStorage.getItem=(k:string)=>{
    if(k===S.KEY && ++reads===2) for(const key of [S.KEY,S.KEEP])data.set(key,JSON.stringify(compacted))
    return get(k)
  }
  win(a,M[8],3)
  assert.equal(S.load().xp,before+16)
  S.sync(a,JSON.stringify(compacted)); assert.equal(S.load().xp,before+16)
}))
test('16-04 新舊版同時從二星升三星只加一點',()=>{
  const a=S.fresh(); win(a,M[8],2)
  const b=old(a,M[8],3), pts=a.pts
  win(a,M[8],3)
  both(a,b,s=>assert.equal(s.pts,pts+1))
})
test('16-05 每日舊檔只有 days，三星與二星同時首通共 44 經驗',()=>{
  const date='2026-12-27', m=daily(date,'park'), a=S.fresh(), b=S.fresh()
  assert.equal(m.need,2); win(a,m,2)
  b.days[date]={kind:m.kind,stars:3,saved:2,time:120}
  b.xp=32; b.awards={daily:{xp:32,pts:4}}; b.pts=4
  both(a,S.migrate(b),s=>assert.equal(s.xp,44))
})
test('16-06 首次操作前、轉完後等候都計入，暫停續玩不回到三星',()=>local(()=>{
  const pause=(g:any)=>Object.assign(Object.create(App.prototype),{mode:'play',run:g,...g.h,halt:noop,hud:{show:noop}}).pause(true)
  const a=board(); a.t=1.125; pause(a)
  assert.equal(S.load().pipes?.ms,1125)
  const b=board(); b.t=44.125; b.turnPipe(0); b.t+=1.675; pause(b)
  const c=board()
  assert.equal(c.t,45.8)
  for(let n=0;n<13 && !c.done;n++) c.turnPipe(c.pipes.next)
  assert.equal(c.res.stars,2)
}))
test('1 舊分頁保留新版 trips 和先前 awards，同關首通只補星',()=>{
  const a=old(S.fresh(),M[0],2)
  win(a,M[0],2); const b=old(a,M[8],2), {xp,pts,saved}=a
  win(a,M[8],3)
  both(a,b,s=>assert.deepEqual([s.xp-xp,s.pts-pts,s.saved-saved],[44,9,4]))
})
test('2 沒有舊帳，兩頁各玩不同關都入帳',()=>{
  const a=S.fresh(); a.best.kitchen={stars:2,saved:1,time:200}
  const b=old(a,M[0],2); win(a,M[8],3)
  both(a,b,s=>assert.deepEqual([s.xp,s.pts,s.saved],[41,9,3]))
})
test('3 兩頁首通救到不同動物，低星首通、高星半額',()=>{
  const a=S.fresh(), b=old(a,M[0],3,1); win(a,M[0])
  both(a,b,s=>assert.deepEqual([s.xp,s.pts,s.saved,s.pets],[32,6,2,1]))
})
test('4 只有 days 的每日舊檔，被另一題超過後重玩不再首通',()=>{
  const d='2026-12-27', a=S.fresh(), b=S.fresh()
  a.days[d]={stars:2,saved:3,time:200,bonus:true}; win(b,daily(d,'park'),3)
  both(S.migrate(a),b,s=>{
    const z=structuredClone(s)
    assert.equal(z.days[d].kind,'park'); assert.equal(z.pts,b.pts)
    assert.equal(win(z,daily(d,'floor')).gain,0)
  })
})
test('5 兩頁雲梯出勤、手動抱人、駕駛都累加且不重算',()=>{
  const a=S.fresh(); a.ladder.runs=10; a.seen.lift=1
  const b=structuredClone(a)
  for(const s of [a,b]){
    ;S.count(s,'runs'); S.count(s,'lift')
    for(const k of ['drive','clean','early'] as const) S.count(s,k)
    win(s,M.find(m=>m.tower),2,2)
  }
  both(a,b,s=>assert.deepEqual([s.ladder.runs,s.ladder.saved,s.runs,s.seen.lift,...Object.values(s.drive)],[12,4,2,3,2,2,2]))
})
const {mk}=await import('../tools/sim.mjs' as string)
const {World}=await import('../src/game/world.ts')
for(const id of ['tower','crash','pipes']) test('6 '+id+' 正式 Host 當幀結算，延遲畫面不重領',()=>local(()=>{
  const {pl,TIERS,vm,stub,input,save}=mk(), cur=M.find(m=>m.id===id)!
  const app=Object.assign(Object.create(App.prototype),{cur,pl,vm,input,save,hud:stub({el:button()}),audio:stub(),
    sync:true,q:{tier:0},grow:1,lost:new Map(),soon:[],mode:'play',screen:(cls:string,html:string)=>{app.page={cls,html}}})
  if (id==='pipes') {
    app.w=new World(cur,pl,TIERS[0],undefined)
    for(const _ of app.enter()) {}
    app.run.t=45.8
    for(let n=0;n<13 && !app.run.done;n++) app.run.turnPipe(app.run.pipes.next)
  } else {
    for(const _ of app.tower()) {}
    const g=app.tw
    g.intro=0
    for(const v of g.sim.people) v.state='safe'
    const last=g.sim.people[0]
    if(id==='tower') { last.state='basket'; g.carry=[last]; g.unload() }
    else { last.state='carried'; g.carry=last; g.deliver() }
  }
  const paid=S.load()
  assert.ok(paid.best[id] && paid.xp>0); assert.equal(app.mode,'play')
  for(let n=0;n<45 && app.mode==='play';n++) (app.run??app.tw).update(.05)
  assert.equal(app.mode,'result'); assert.equal(app.page.cls,'res')
  assert.deepEqual([...app.page.html.matchAll(/data-a="([a-z]+)"/g)].map(m=>m[1]),['re','out','next'])
  assert.match(app.page.html,/下一關/);assert.doesNotMatch(app.page.html,/0:46|class="rank|class="fact/)
  if(id==='pipes') assert.equal(paid.best[id].time,45.8)
  assert.deepEqual(S.load(),paid)
}))


function button() {
  return Object.assign(new EventTarget(),{classList:{add:noop,remove:noop},isConnected:true})
}
function send(b:EventTarget,type:string,id=1,x=120,y=120) {
  b.dispatchEvent(Object.assign(new Event(type),{pointerId:id,pointerType:'touch',clientX:x,clientY:y}))
}
test('16-09 兩鍵加觸控均放開才算鬆手，絞盤繃緊時入口暫停不算',()=>{
  const env=globalThis as any, prev=env.addEventListener, keys=new EventTarget()
  env.addEventListener=keys.addEventListener.bind(keys)
  let g
  try { g=play(M[5],'idle',{max:0.1}).G } finally { env.addEventListener=prev }
  const {input,coach}=g.h, b=button(), tow=g.op.tow
  Object.getPrototypeOf(input).button.call(input,b,'act',{hold:'act'})
  const key=(type:string,code:string)=>keys.dispatchEvent(Object.assign(new Event(type),{code}))
  key('keydown','Space'); key('keydown','KeyE'); send(b,'pointerdown')
  key('keyup','Space'); input.poll(.05); assert.ok(input.hold && !input.released)
  send(b,'pointerup'); input.poll(.05); assert.ok(input.hold && !input.released)
  key('keyup','KeyE'); input.poll(.05); assert.ok(!input.hold && input.released)
  for(const v of g.vics) v.state='safe'
  g.op.fanOn=1; tow.st='on'; tow.w.on=true
  ;[g.p.x,g.p.z]=tow.o.reel
  send(b,'pointerdown')
  for(let n=0;n<180 && !g.pulled1;n++) { input.poll(1/60); g.update(1/60) }
  assert.ok(g.pulled1 && coach.cur?.kind==='lift')
  const app=Object.assign(Object.create(App.prototype),{framed:true,portal:true,fg:true,input,coach,run:g,
    scr:{querySelectorAll:()=>[]},audio:{pause:noop}})
  app.quiet(); app.portal=false; app.quiet(); send(b,'pointerup'); input.poll(1/60); g.update(1/60)
  assert.ok(!input.released && !g.pulled1 && !g.winch && !coach.seen.c_a_winch)
})
test('7–10 入口凍結不算鬆手、不合併兩次滑動、不累積喇叭、按鍵或長按',t=>{
  t.mock.timers.enable({apis:['setTimeout']})
  const g=play(M[6],'idle',{max:1}).G, {input,coach}=g.h
  const app=Object.assign(Object.create(App.prototype),{framed:true,portal:false,fg:true,input,coach,run:g,
    scr:{querySelectorAll:()=>[b,h]},audio:{pause:noop}})
  const b=button(), h=button(), calls:string[]=[]
  press(b as never,()=>calls.push('tap'),()=>!app.frozen)
  holdPress(h as never,()=>calls.push('hold'),()=>calls.push('down'),()=>!app.frozen)
  send(b,'pointerdown'); send(h,'pointerdown'); t.mock.timers.tick(300)
  g.op.acc=-35; g.op.accT=0.7; input.dropped-=60; input.turned+=140
  app.portal=true; app.quiet(); input.fire('act')
  assert.deepEqual(calls,['down'])
  t.mock.timers.tick(400); send(h,'pointerdown',2); send(b,'pointerdown',2)
  app.portal=false; app.quiet(); send(b,'pointerup',2); send(b,'pointerup')
  t.mock.timers.tick(650); send(h,'pointerup'); assert.deepEqual(calls,['down']); assert.equal(input.take('act'),false)
  // 在原本的 600ms 到期前就恢復，不能只靠回呼當下檢查 frozen。
  send(h,'pointerdown'); t.mock.timers.tick(300); app.portal=true; app.quiet()
  t.mock.timers.tick(100); app.portal=false; app.quiet(); t.mock.timers.tick(300)
  send(h,'pointerup'); assert.deepEqual(calls,['down','down'])
  assert.equal(g.dropN,input.dropped)
  assert.equal(g.op.acc+g.op.accT,0)
  coach.watch(0.05,input); assert.ok(!coach.seen.c_lk)
})
test('11–13 同格兩指照順序派員，過期標記不能使人走進火場，左拖方向正確',()=>{
  const g=play(M[7],'idle',{max:1}).G, i=g.h.input, b=i.el
  const marked:number[]=[]
  i.pickPin=(x:number)=>({icon:'squad',wx:x})
  g.op.tap=(p:any)=>{if (marked.includes(p.wx)) return false; marked.push(p.wx); return true}
  for (const id of [1,2,3]) send(b,'pointerdown',id,id===2?320:200)
  send(b,'pointerup',1,200); send(b,'pointerup',2,320); g.walk(0.05)
  assert.deepEqual(marked,[200,320]); send(b,'pointerup',3,200); g.walk(0.05)
  assert.equal(g.auto.g,null); assert.ok(!g.h.save.seen.c_pt)
  send(b,'pointerdown',4,350); send(b,'pointermove',4,337); i.poll(0.05); assert.ok(i.mx<0)
})
test('15–18 重來清掉時限，窄螢幕倒數及搖桿避讓',()=>{
  const g=play(M[8],'idle',{max:1}).G, old={...view}
  g.jetT=g.undoT=g.coolT=170; g.restore(); assert.equal(g.jetT+g.undoT+g.coolT,0)
  try {
    Object.assign(view,{w:480,h:286,left:36,right:24,bottom:34})
    g.h.input.hold1(1,190,200)
    g.h.input.drag(242,200); g.h.input.poll(.05)
    assert.equal(g.h.input.mx,1)
    assert.equal(g.h.input.knob.style.transform,'translate(35px,0px)')
    const boxes=controlBoxes([140,93],g.h.input.homeAt(),false,true)
    for (const j of [5,boxes.length-1]) {
      const [l,t,r,b]=boxes[j]
      boxes.forEach(([x,y,z,w],k)=>{if (k!==j) assert.ok(r<=x || z<=l || b<=y || w<=t, j+' vs '+k)})
    }
  } finally { Object.assign(view,old) }
})
test('19 開始當格只換幕，終止先前預繪，不碰存檔、音效準備或場景',()=>{
  const a=Object.create(App.prototype), calls:string[]=[]
  function* oldJob(){try{yield}finally{calls.push('off')}}
  const gen=oldJob();gen.next()
  Object.assign(a,{framed:true,job:{gen},coach:{scene:noop,did:()=>calls.push('learn')},input:{ring:button(),reset:noop},
    q:{relax:()=>calls.push('resize')},hud:{show:noop,vics:noop},screen:(k:string)=>calls.push(k),audio:{prepare:()=>calls.push('audio')},
    build:()=>calls.push('build'),save:new Proxy(S.fresh(),{get(){throw Error('同步讀檔')}})})
  const start=performance.now()
  a.start(M[0])
  assert.deepEqual(calls,['off','black']); assert.equal(a.mode,'load'); assert.equal(a.job.gen,null)
  console.log('出動同步工作',calls.join('/'),(performance.now()-start).toFixed(2),'ms')
})
test('首次手勢只解鎖音效，下一格才開始準備環境聲', async()=>{
  const {Sound}=await import('../src/game/audio.ts')
  const s=new Sound(), node={gain:{},threshold:{},ratio:{},connect(){return this}}
  let buffers=0,started=0
  s.unlock({sampleRate:48000,createGain:()=>node,createDynamicsCompressor:()=>node,
    createBiquadFilter:()=>({...node,Q:{},frequency:{}}),
    createBufferSource:()=>({...node,playbackRate:{},loop:false,start(){assert.ok(this.loop);started++}}),
    createBuffer:()=>{buffers++;return {getChannelData:()=>new Float32Array(144000)}}} as never)
  assert.equal(buffers,0)
  assert.ok(s.ac)
  const {pl,input}=mk()
  const app=Object.assign(Object.create(App.prototype),{audio:s,fg:true,upright:false,mode:'load',pl,input,
    soon:[],frames:[],slow:1,last:0,t:0,mt:0,coach:{point:noop}})
  for(let n=1;n<=80;n++)app.frame(n*16)
  assert.equal(buffers,2); assert.equal(started,7)
})
test('21 重新開頁 90 次後流水與每日領獎紀錄有界，舊分頁重送不加錢',()=>{
  let s=S.fresh(), stale=S.fresh()
  for(let i=0;i<90;i++){
    s=S.migrate(structuredClone(s)); win(s,M[8])
    const day=new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10)
    s.days[day]={stars:1,saved:1,time:60,kind:'floor'}
    if(i===10) stale=structuredClone(s)
  }
  s=S.migrate(s)
  assert.equal(Object.keys(s.trips!).length,64)
  assert.equal(Object.keys(s.prizes!).length,61)
  both(s,stale,z=>assert.deepEqual([z.xp,z.pts,z.saved],[s.xp,s.pts,180]))
})
test('接通水線 10 局，等手勢再反應 1.2 秒，含鄰格、空白、鎖定格和雙指取消',()=>{
  const env=globalThis as any, previous=env.getComputedStyle
  env.getComputedStyle=()=>({visibility:'visible'})
  try { for(let seed=0;seed<10;seed++) {
    const g=play(M[9],'idle',{max:0.5,fresh:true}).G, p=g.pipes
    const tile=[56,70,104][seed%3], angles:number[]=[]
    const cells=Array.from({length:9},(_,i)=>{
      const b=button(); press(b as never,()=>g.turnPipe(i))
      return Object.assign(b,{className:'',getBoundingClientRect:()=>({
        left:90+i%3*(tile+4),top:12+Math.floor(i/3)*(tile+4),width:tile,height:tile}),
        firstElementChild:{setAttribute:(_:string,v:string)=>{angles[i]=Number(v.match(/rotate\((-?\d+)deg/)![1])}}})
    })
    const find=(q:string)=>cells[Number(q.match(/p(\d+)\]/)?.[1])]
    p.el={querySelector:(q:string)=>find(q)??(q.endsWith('last-child')?{}:null)}
    p.paint()
    const style:any={setProperty(k:string,v:string){this[k]=v},removeProperty:noop}
    const el={style,dataset:{} as any,classList:{remove:noop,toggle:noop}}
    const hand=Object.assign(Object.create(Hand.prototype),{el,p:{},v:[0,0],x:0,y:0,n:0,touch:true})
    const blank=button()
    const hit=(x:number,y:number)=>cells.find(b=>{
      const r=b.getBoundingClientRect()
      return x>=r.left&&x<r.left+tile&&y>=r.top&&y<r.top+tile
    })??blank
    const doc={elementFromPoint:(x:number,y:number)=>({closest:()=>hit(x,y)===blank?null:hit(x,y)})}
    for(const b of cells) Object.assign(b,{ownerDocument:doc})
    const before=[...p.state.left]
    const edge=90+tile-5
    send(cells[0],'pointerdown',1,edge,28);send(cells[0],'pointerup',1,edge+15,28)
    assert.deepEqual(p.state.left,before)
    for(const id of [1,2])send(cells[0],'pointerdown',id,115,28)
    for(const id of [1,2])send(cells[0],'pointercancel',id,115,28)
    for(const id of [1,2])send(cells[0],'pointerup',id,115,28)
    assert.deepEqual(p.state.left,before)
    for(let n=0;n<32&&!g.done;n++){
      for(let j=0;j<200 && !g.h.coach.cur;j++) g.update(1/30)
      const demo=g.h.coach.cur
      assert.equal(demo?.id,'pipe')
      hand.show({...demo,at:find(demo.at)})
      const x=+el.dataset.x,y=+el.dataset.y
      const target=cells.findIndex(b=>{
        const {left,top}=b.getBoundingClientRect()
        return x>=left && x<left+tile && y>=top && y<top+tile
      })
      assert.equal(cells[target].className,'target')
      // 共用 82×100 白手橫放，點按只沿 X 移動。指尖右側最寬 46 px，不能垂到下一列。
      assert.match((el as any).className,/pipeHand/)
      assert.ok(y+46<=cells[target].getBoundingClientRect().top+tile+4)
      for(let j=0;j<36;j++)g.update(1/30)
      const miss=(n+seed)%5>=3, neighbor=target%3===2?target-1:target+1
      const b=miss ? [blank,cells[neighbor],cells[0]][(n+seed)%3] : cells[target]
      const r=b===blank?null:(b as typeof cells[number]).getBoundingClientRect()
      const px=miss?(r?r.left+tile/2:5):x, py=miss?(r?r.top+tile/2:5):y
      const receiver=hit(px,py)
      assert.equal(receiver,b)
      send(receiver,'pointerdown',1,px,py); send(receiver,'pointerdown',2,px,py)
      send(receiver,'pointercancel',1+seed%2,px,py)
      const prior=[...p.state.left]
      send(receiver,'pointerup',1+seed%2,px,py)
      assert.deepEqual(p.state.left,prior)
      send(receiver,'pointerup',2-seed%2,px,py)
      hand.show(null)
    }
    assert.ok(g.done && g.res.ok && g.h.save.seen.c_pipe)
    assert.equal(g.res.stars,2) // 每次都等手再出現，超時仍能過關
    const paths=[...p.html().matchAll(/<button data-a="p(\d)"[^]*?<path d="([^"]+)"/g)]
    assert.equal(paths.length,9)
    // 從實際 SVG 的西側起點、東／南側終點和 CSS 旋轉算出每一格的兩個管口。
    const expected=['EW','EW','SW','ES','EW','NW','EN','EW','EW']
    for(const [,key,d] of paths) {
      assert.match(d,/^M0 32(H64|H18Q32 32 32 46V64)$/)
      const side=(n:number)=>'ESWN'[(n+4+angles[+key]/90)%4]
      assert.equal([side(2),side(d.endsWith('V64')?1:0)].sort().join(''),expected[+key])
    }
  } } finally { if(previous)env.getComputedStyle=previous; else delete env.getComputedStyle }
})
test('接通水線舊檔解鎖，未轉對不學會，關頁續接，通關當下存檔',async()=>{
  const {nextOf}=await import('../src/game/hub.ts')
  const data=new Map(), env=globalThis as any
  env.localStorage={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v)}
  try{
    const save=S.migrate({v:2,xp:390,best:Object.fromEntries(M.slice(0,9).map(m=>[m.id,{stars:2,saved:m.need,time:100}]))})
    assert.equal(nextOf(save),M[9])
    const open=()=>play(M[9],'idle',{max:1,save:S.load()}).G
    S.store(save)
    const g=open()
    g.turnPipe(3); assert.ok(!g.h.save.seen.c_pipe)
    g.turnPipe(0); g.turnPipe(1); g.turnPipe(2)
    const h=open()
    assert.deepEqual(h.pipes.state.left,g.pipes.state.left)
    h.h.settle=(r:any)=>settle(h.h,r)
    for(let n=0;n<20&&!h.done;n++) h.turnPipe(h.pipes.next)
    const z=S.load()
    assert.equal(z.best.pipes.stars,3); assert.equal(z.best.relay.stars,2); assert.equal(z.pipes?.round,1)
    assert.equal(open().pipes.next,0)
    assert.equal(S.merge(z,g.h.save).pipes?.round,1)
  } finally {delete env.localStorage}
})

test('水管過關後重開，最佳時間保留足以判星的毫秒',()=>local(()=>{
  const g=board();g.t=45.04
  for(let i=0;i<13;i++)g.turnPipe(g.pipes.next)
  assert.equal(g.res.stars,2)
  assert.equal(S.load().best.pipes.time,45.04)
  const h=board();h.t=44.52
  for(let i=0;i<13;i++)h.turnPipe(h.pipes.next)
  assert.ok(h.res.paid.fast)
}))
