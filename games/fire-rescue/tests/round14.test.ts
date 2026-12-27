import test from 'node:test'
import assert from 'node:assert/strict'
import * as S from '../src/game/save.ts'
import { MISSIONS as M } from '../src/missions.ts'
import { daily } from '../src/daily.ts'
const { play } = await import('../tools/hand.mjs' as string)
const { settle } = await import('../src/game/hub.ts')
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
for(const id of ['tower','crash']) test('6 '+id+' 勝利當幀結算，延遲畫面不重領',()=>{
  const g=play(M.find(m=>m.id===id),'idle',{max:1}).G
  for(const v of g.sim.people) v.state='safe'
  const save=g.h.save
  g.h.settle=(r:any)=>settle({save},r)
  const data=new Map(), env=globalThis as any
  env.localStorage={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v)}
  try {
    g.finish(true); assert.ok(S.load().best[id]); const xp=save.xp
    settle({save},g.res); assert.equal(S.load().xp,xp)
  } finally { delete env.localStorage }
})

const {App}=await import('../src/game/app.ts')
const {press,holdPress,controlBoxes}=await import('../src/game/hud.ts')
const {view}=await import('../src/game/screen.ts')
const noop=()=>{}
function button() {
  return Object.assign(new EventTarget(),{classList:{add:noop,remove:noop},isConnected:true})
}
function send(b:EventTarget,type:string,id=1,x=120,y=120) {
  b.dispatchEvent(Object.assign(new Event(type),{pointerId:id,pointerType:'touch',clientX:x,clientY:y}))
}
test('7–10 入口凍結不算鬆手、不合併兩次滑動、不累積喇叭、按鍵或長按',()=>{
  const g=play(M[6],'idle',{max:1}).G, {input,coach}=g.h
  const app=Object.assign(Object.create(App.prototype),{framed:true,portal:false,fg:true,input,coach,run:g,
    scr:{querySelectorAll:()=>[b,h]},audio:{pause:noop}})
  const b=button(), h=button(), calls:string[]=[]
  press(b as never,()=>calls.push('tap'),()=>!app.frozen)
  holdPress(h as never,()=>calls.push('hold'),()=>calls.push('down'),()=>!app.frozen)
  send(b,'pointerdown')
  g.op.acc=-35; g.op.accT=0.7; g.pulled1=true; input.dropped-=60; input.turned+=140
  app.portal=true; app.quiet(); input.fire('act')
  send(h,'pointerdown'); send(b,'pointerdown',2)
  app.portal=false; app.quiet(); send(b,'pointerup',2); send(b,'pointerup')
  assert.deepEqual(calls,[]); assert.equal(input.take('act'),false)
  assert.equal(g.pulled1,false); assert.equal(g.dropN,input.dropped)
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
  let buffers=0
  s.unlock({sampleRate:48000,createGain:()=>node,createDynamicsCompressor:()=>node,
    createBuffer:()=>{buffers++;return {getChannelData:()=>new Float32Array(144000)}}} as never)
  assert.equal(buffers,0)
  assert.ok(s.ac)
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
test('接通水線 10 局，反應 1.2 秒，每五下命中三下，含點空與指標取消',()=>{
  for(let seed=0;seed<10;seed++) {
    const g=play(M[9],'idle',{max:0.5,fresh:true}).G
    assert.equal(g.h.coach.cur?.id,'pipe'); assert.equal(g.pipes.next,0)
    const buttons=Array.from({length:9},(_,i)=>{
      const b=button(); press(b as never,()=>g.turnPipe(i)); return b
    })
    const wait=(n:number)=>{for(let i=0;i<n;i++)g.update(1/30)}
    const cells=buttons.map(b=>Object.assign(b,{className:'', firstElementChild:{setAttribute:noop}}))
    g.pipes.el={querySelector:(q:string)=>cells[Number(q.match(/p(\d+)\]/)?.[1])] ?? {}}
    g.pipes.paint()
    const blank=button()
    for(let n=0;n<25&&!g.done;n++){
      const target=cells.findIndex(b=>b.className==='target')
      assert.ok(target>=0)
      wait(36)
      const miss=(n*([1,2,3,4][seed%4])+seed)%5>=3
      const b=miss && seed%2 ? blank : buttons[target]
      send(b,'pointerdown'); send(b,miss && seed%2===0?'pointercancel':'pointerup')
      if (miss) assert.equal(g.pipes.next,target)
    }
    assert.ok(g.done && g.res.ok && g.h.save.seen.c_pipe)
    assert.equal(g.res.stars,3)
  }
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
