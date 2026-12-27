// Node only. Run game methods and mission generators with no Engine, WebGL or device storage.
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { rolldown } from 'rolldown'
mkdirSync('.tmp/u', { recursive: true })
const read = p => readFileSync(p, 'utf8')
writeFileSync('.tmp/u/rescue-entry.mjs', `
export { install, background } from '../../src/main'
export { Game } from '../../src/game/game'
export { Hud } from '../../src/ui/hud'
export { Reticle } from '../../src/ui/reticle'
export { Lesson } from '../../src/ui/lesson'
export { WallHover } from '../../src/game/wall'
export { MISSIONS } from '../../src/game/missions'
export { Input } from '../../src/ui/input'
export { Winch } from '../../src/heli/winch'
export { hospital } from '../../src/game/events'
export { camp } from '../../src/game/valley'
export { Matrix, Quaternion } from '@babylonjs/core/Maths/math.vector'
export { Env } from '../../src/sea/env'
export { Land } from '../../src/sea/land'
export { VALLEY } from '../../src/game/places'
export { OPS } from '../../src/game/events'
export { V, rng } from '../../src/core/math'
export { Pace } from '../../src/core/pace'
export * as daily from '../../src/game/daily'
export * as db from '../../src/core/save'
export { Tape } from '../../src/audio/tape'
`)
const bundle = await rolldown({
  input: './.tmp/u/rescue-entry.mjs', treeshake: { moduleSideEffects: false },
  plugins: [{
    name: 'cpu-only',
    resolveId(id) { if (id.endsWith('.wasm?url')) return '\0wasm' },
    load(id) { if (id === '\0wasm') return 'export default ""' },
    transform(code, id) {
      if (id.endsWith('/main.ts') || id.endsWith('\\main.ts')) {
        return code.slice(0,code.indexOf('const W =')) +
          'export function install(W, game) {\n' +
          code.slice(code.indexOf('  const entries'),code.indexOf('  await game.init')) +
          '}\nexport ' + code.slice(code.indexOf('function background'),code.indexOf('start().catch'))
      }
      // Keep class field initializers, flight dynamics, winch forces, terrain and all mission methods.
      if (/[/\\]game[/\\]game\.ts$/.test(id)) return code
        .replace(/this\.engine = new Engine.*units\(this\.engine\)/,'')
        .replaceAll('await prepHuman(o)', 'void o')
        .replace('  private setRatio(', '  bindWinchHit() { '+code.slice(code.indexOf('this.winch.onHit ='),code.indexOf('this.winch.onSplash ='))+' }\n  private setRatio(')
        .replace('new Human(this.scene, o)', 'this.scene.human(o)')
      if (/[/\\]game[/\\]victim\.ts$/.test(id)) return code.replace('new Human(scene, outfit)','scene.human(outfit)')
      if (/[/\\]heli[/\\]winch\.ts$/.test(id)) return code.replace(/this\.node = new TransformNode[\s\S]*?this\.setOut\(false, V\(\)\)/,
        'for(let i=0;i<N;i++){ this.P.push(V()); this.O.push(V()) }')
      if (/[/\\]ui[/\\]hud\.ts$/.test(id)) return code.replace('seaMap(this.map, this.g, this.near)', 'void 0').replace('whereText(this.g)', "''")
      // Replace mesh factories only. Leave the mission logic, vectors, controls and clocks intact.
      if (/[/\\]game[/\\]valley\.ts$/.test(id)) return code.replace('makeBus(g.scene)', 'g.bus()')
      if (/[/\\]game[/\\]events\.ts$/.test(id)) return code.replace('makeCapsized(g.scene)', 'g.boat()')
    }
  }]
})
await bundle.write({ file: '.tmp/u/rescue.mjs', format: 'esm', codeSplitting: false })
await bundle.close()
globalThis.MessageChannel = class { port1 = {}; port2 = {} }
globalThis.fetch = async () => ({ ok: true, json: async () => ({ flight: { a: 0, b: 70 } }) })
globalThis.location = { search: '?uncap=1', origin: 'https://game.example' }
const { Env, Input, Winch, Matrix, hospital, camp, install, background, Game, Hud, Lesson, Reticle, WallHover, MISSIONS, OPS, Land, VALLEY, Quaternion, V, rng, Pace, daily, db, Tape } = await import('../.tmp/u/rescue.mjs')
const noop = () => {}, data = new Map()
Object.defineProperty(globalThis, 'localStorage', {value: {
  get length(){return data.size},key:i=>[...data.keys()][i],getItem: k => data.get(k) ?? null, setItem: (k,v) => data.set(k,v), removeItem: k => data.delete(k)
}})
db.sandbox() // 一般案例共用記憶體測試鍵，分頁與入口測試各自載入新模組。
test('五個正式入口分別第一次讀取；排隊中的正式存檔、跳關、搬位置、清除均隔離',async()=>{
  assert.equal(new Pace().uncap,true)
  const phone=JSON.parse(read('../_shared/review/tools/phone_heli-rescue.json'))
  globalThis.window ??= {}
  for(const name of ['__game','__store','__daily','__ss','__save']){
    data.clear()
    const api=await import('../.tmp/u/rescue.mjs?first='+name),d=api.db
    d.load();d.save.money=271;assert.ok(await d.store());d.storeSky('clear')
    const original=[...data],W={__own:1},{g}=flightScene(api)
    api.install(W,g)
    d.save.money=272
    let pending
    await navigator.locks.request('heli-rescue-v1',()=>{pending=d.store();assert.ok(W[name])})
    assert.equal(await pending,false)
    const restored=(await import('../.tmp/u/rescue.mjs?restore='+name)).db
    restored.load();assert.equal(restored.save.money,272)
    const after=[...data]
    d.storeSky('night');assert.ok(await d.store())
    assert.equal(JSON.parse(data.get('heli-rescue-test')).money,272,name)
    if(name==='__game'){
      const calls=[]
      for(const [type,js] of phone.do)if(type==='js'){
        const [,i,cp]=js.match(/G\.play\(G\.missions\(\)\[(\d+)\](,true)?\)/)
        await W.__game.play(W.__game.missions()[+i],!!cp)
        calls.push([g.mission.id,g.stage])
        assert.equal(g.mode,'play')
      }
      assert.deepEqual(calls,[['m3',0],['m8',0],['m9',0],['m10',0],['m11',1]])
      W.__game.place(api.V(10,30,70),.2);assert.equal(g.fl.pos.z,70)
    }
    d.wipe();W.__store();assert.equal(W.__save.money,0)
    for(const [k,v] of [...original,...after])assert.equal(data.get(k),v)
    assert.equal(JSON.parse(data.get('heli-rescue-test')).money,0)
  }
  data.clear()
})
function setup() {
  db.save.tips = {}; db.save.assist = 0; db.save.done = {}; db.save.resume = null
  const input = { keys:new Set(), winch:0, auto:0, looked:0, park:noop }
  const les = new Lesson(new Proxy({}, {get:()=>({insertAdjacentHTML:noop})}),input)
  les.show = k => { les.k = k }
  const goal = V(), hand = { fwd:0, right:0, up:0, yaw:0 }
  const g = Object.assign(Object.create(Game.prototype), {
    mode:'play', input, hand, hud:{les,goal:noop,tick:noop, pop:noop, wall:noop, toggles:noop},
    fl:{pos:V(),vel:V(),bearingTo:()=>0,aid:V(),pull:V(),heading:0,om:V(),tilt:0},
    gnV:V(), goalAt:()=>goal, goalText:'救人', goalR:12, winch:{out:false,kind:'man',L:1.5,cap:48,riders:[],pos:V(),vel:V()},
    time:0,start:0, tBase:0, deadT:-1, view:'chase', victims:[], pads:[], ships:[], names:[], aboard:0, stage:0,
    cpN:0, fuel:400, fuelMax:400, slips:0, from:V(),score:0, total:0, ease:1, hitAt:V(), op:'', site:0,
    fx:{addHalo:()=>({p:V(),c:[]}), removeHalo:noop,splash:noop}, fire:{list:[],dump:noop,puff:noop},
    snd:{clip:noop, touch:noop, crash:noop, click:noop, good:noop, shock:noop, ecg:noop, steam:noop},
    radio:noop,hint:noop,shakeBy:noop, buzz:noop, setView:noop, push:noop,
    creep:noop,dock:()=>0,hoistW:V(),helpT:0,helpN:0,stuck:0,age:0,goalSince:0,restT:0,ak:'',ck:'',
    rideS:0, rideT:0, loT:0, aimT:0, env:{wind:V()}, climbT:0, drift:0, acc:0
  })
  const run = seconds => { for (let i=0;i<Math.round(seconds*60);i++) {g.time+=1/60;les.update(1/60,g)} }
  return {g,goal,les,hand,run,input}
}
test('M6 舀水過低、過快與正常高度', () => {
  const {g,hand} = setup()
  db.save.assist=1;g.goalText='去舀水'; g.winch.kind='bucket';g.pail=true
  for (const [y,v,op,cmd] of [[7,0,'lup',0],[13,9,'release',0],[13,0,'',1]]) {
    g.fl.pos.y=y;g.fl.vel.x=v;g.coach(1/60,{...hand})
    assert.equal(g.op,op); assert.equal(g.grabW,cmd)
  }
})
test('M9/M10 岩棚外 25、22 公尺、高低、速度與離壁不足 0.35 秒', () => {
  const {g,hand,les} = setup()
  db.save.assist=1
  const wall=g.wall=new WallHover(g,{at:()=>V()},{n:[1,0],p:[0,0,0]},[])
  g.goal('飛到岩壁旁',()=>wall.tgt,24)
  for(const [x,y,s,op] of [[25,0,0,'rdir'],[22,0,0,'rdir'],[-2,0,0,'rdir'],[20,24,0,'ldown'],[20,-22,0,'lup'],[20,0,11,'release']]){
    g.fl.pos.copyFrom(wall.tgt).addInPlaceFromFloats(x,y,0);g.fl.vel.x=s
    assert.equal(wall.tick(.016,{...hand}),false);g.coach(.016,{...hand});assert.equal(g.op,op)
  }
  wall.cap=wall.done=true;hand.right=-.8
  wall.tick(.3,{...hand});assert.ok(wall.cap&&!les.knows('rout'))
  wall.tick(.06,{...hand});assert.ok(wall.left&&les.knows('rout'))
})
test('M8 檢查點先救阿公，重試只生出阿嬤', () => {
  const {g}=setup(), names=[]
  g.names=[{r:'阿公'}];g.stage=1
  g.valley={school:{p:V()},roofs:[{p:V(0,8,190)}],land:{river:()=>0},toWorld:p=>p}
  g.victim=(_,name)=>names.push(name)
  const mission=MISSIONS[7].run(g,true)
  mission.next();mission.next()
  assert.deepEqual(names,['阿嬤'])
})
test('M11 CP2 浪頭使用世界座標，還沒拉高時不斷橋',()=>{
  const {g}=setup(), drops=[]
  g.stage=2;g.waves={height:()=>0};g.bus=()=>({pos:V(),update:noop});g.addShip=noop
  g.valley={pos:V(0,0,-2100),bridgeAt:V(0,6,-1800),meta:{bridge:[0,6,300]},drop:n=>drops.push(n),land:{river:()=>0},at:V}
  g.cam={globalPosition:V()};g.place=p=>g.fl.pos.copyFrom(p)
  const mission=MISSIONS[10].run(g,true);mission.next();const up=mission.next().value
  assert.equal(g.waves.sz,-1885)
  for(let i=0;i<200;i++){g.time+=.05;g.tick(.05)}
  assert.equal(up(),false);assert.equal(drops.length,0)
  g.hud.les.learn('lup');g.fl.pos.y=18;assert.ok(up());mission.next()
  for(let i=0;i<90;i++){g.time+=.05;g.tick(.05)}
  assert.equal(drops[0],1);assert.ok(g.waves.sz>-1806)
})
test('山谷每日保存日期、題組與打滑次數，解鎖日沿用海上舊題',()=>{
  const {g}=setup()
  db.save.done.m8={}
  const key=['2026-12-25','2026-12-26','2026-12-27'].find(k=>daily.planFor(k).valley)
  g.mission=daily.dailyMission(daily.planFor(key));g.slips=4;g.checkpoint(1)
  const r=JSON.parse(data.get('heli-rescue-test')).resume
  assert.equal(r.s.slips,4);assert.ok(r.valley);assert.equal(r.key,key)
  db.save.done={};assert.ok(daily.planFor(key).valley)
  g.play=(_,n)=>{assert.equal(g.snapS.slips,4);assert.equal(n,1)}
  g.resume(g.mission)
  db.save.done.m8={};delete db.save.resume.valley;assert.ok(!daily.planFor(key).valley)
})
test('瞄準儀隱藏時不接受零寬，重新顯示與旋轉依實際寬度更新',()=>{
  const root={offsetWidth:0,getBoundingClientRect:()=>({left:350,right:442,top:62,bottom:154})}, ret=Object.assign(Object.create(Reticle.prototype),{root})
  assert.equal(ret.size(),false)
  for(const width of [92,120,132]){root.offsetWidth=width;assert.ok(ret.size());assert.equal(ret.U,width/300)}
  assert.equal(ret.avoid(411,120,62,500,56,300,false),294);assert.equal(ret.avoid(411,230,62,500,56,300,false),411)
  ret.box={left:14,right:86,top:10,bottom:82}
  assert.equal(ret.avoid(178,120,44,222,10,150,true),178);assert.equal(ret.markY,120)
  for(const width of [288,320,358]){
    const x=ret.avoid(62,65,70,width-134,10,120,true)
    assert.ok(x-30>=86 && x+30<=width-134 && ret.markY+30<=70)
  }
})

test('原先的分頁不能覆蓋已更新或已清除的存檔', async () => {
  for (const value of ['{"money":900}', null]) {
    const {db:old}=await import('../.tmp/u/rescue.mjs?tab='+value)
    const k='heli-rescue-v1', original=data.get(k)
    data.set(k,JSON.stringify({v:3,money:100}));old.load()
    if (value) data.set(k,value);else data.delete(k)
    assert.equal(await old.store(),false);assert.equal(data.get(k)??null,value)
    if(original==null)data.delete(k);else data.set(k,original)
  }
})
test('入口網站只接受同源上層，取消長按、靜音、保留手動暫停與過場剩餘時間', async () => {
  const {g}=setup(), events={}, frames=[], calls=[]
  globalThis.parent={}
  globalThis.window={top:parent, addEventListener:(k,f)=>events[k]=f}
  globalThis.document={hidden:false,addEventListener:window.addEventListener,documentElement:{classList:{toggle:noop}}}
  globalThis.requestAnimationFrame=f=>frames.push(f)
  g.held=false;g.pauses=0;g.mode='pause';g.pace={settle:noop};g.snd.suspend=v=>calls.push(v)
  g.hud.turned=false;g.hud.cancelHolds=()=>calls.push('cancel')
  g.input.park=()=>calls.push('park')
  background(g)
  const send=(paused,source=parent,origin=location.origin)=>events.message({source,origin,data:{type:'portal-pause',paused}})
  send(true,{});send(true,parent,'foreign');assert.deepEqual(calls,[])
  let done=false
  const p=g.active(200).then(()=>done=true), t=performance.now()
  send(true);g.frame();assert.deepEqual(calls,['park','cancel',true])
  frames.shift()(t+500);await Promise.resolve()
  send(false);frames.shift()(t+550);await Promise.resolve()
  assert.equal(done,false);assert.equal(g.mode,'pause');assert.equal(calls.at(-1),true)
  frames.shift()(t+800);await p;assert.ok(done)
  g.mode='play';send(true);send(false);assert.equal(calls.at(-1),false)
})
test('查圖、照明、熱像、轉頭先等本人，20 秒重示範，帶過後不寫學會',()=>{
  for (const op of ['map','light','ir','look']) {
    const {g,les,run,input}=setup()
    g.op=op;run(20.3);assert.ok(les.retry>0);assert.equal(les.k,op)
    run(20);assert.ok(!g.can(op));run(26);assert.ok(les.skipped(op)&&!les.knows(op))
    les.reset();assert.ok(!g.can(op))
    if (op==='look') {run(.4);input.looked=.31;run(.2);assert.ok(!g.can(op));input.looked=.32;run(.1);assert.ok(les.knows(op))}
  }
})
test('手推要連續，放手要先有操作，空按收放索或代拉不計',()=>{
  const {g,hand,les,run,input}=setup()
  g.op='rfwd';hand.fwd=.35;run(2);hand.fwd=.8;run(.4);hand.fwd=0;run(.2);hand.fwd=.8;run(.4)
  assert.ok(!les.knows('rfwd'));run(.25);assert.ok(les.knows('rfwd'))
  hand.fwd=0;run(5);g.op='release';run(2);assert.ok(!les.knows('release'))
  hand.up=.5;run(.2);hand.up=0;run(.6);assert.ok(les.knows('release'))
  for(const dir of [1,-1]){
    const op=g.op=dir===1?'lower':'raise'
    g.winch.out=true;g.winch.speed=0;g.reel=input.winch=dir;run(1);assert.ok(!les.knows(op))
    g.winch.speed=dir*2;input.winch=0;input.auto=dir;input.mine=false;run(1);assert.ok(!les.knows(op))
    input.mine=true;run(.4);assert.ok(les.knows(op))
  }
})
test('上一步幫忙不會帶到下一步',()=>{
  const {g,hand}=setup()
  g.ck='lower';g.helpT=4;g.helpW=g.input.auto=1;g.goalText='起飛'
  g.coach(.016,{...hand})
  assert.equal(g.op,'lup');assert.equal(g.helpT+g.helpW+g.input.auto,0)
})
test('放水只認本人命中，三次落空不寫學會，獨立於投筏',()=>{
  const {g,les}=setup(), w=g.winch
  w.out=true;w.kind='bucket';w.pos.y=10;g.fire.list.push({p:V(),k:1,size:5,smoke:true})
  const drop=(mine,x)=>{g.mineAct=mine;g.wetT=0;w.pos.x=x;w.dumping=true;g.dumpTick(.016);w.dumping=false;g.dumpTick(.016)}
  drop(false,0);assert.ok(!les.knows('act'))
  for(let i=0;i<3;i++)drop(true,10)
  assert.ok(les.skipped('act'));assert.ok(!les.knows('act'))
  drop(true,0);assert.ok(les.knows('act'));les.kind='raft';assert.ok(!les.may('act'))
})
test('自由巡邏翻船事件，投筏落空與自動命中均不寫學會',()=>{
  for (const mine of [false,true]) {
    const {g,les}=setup()
    g.hud.action=noop;les.kind='raft';g.boat=()=>({pos:V()});g.addShip=noop
    g.victim=(_o,name,_s,pos)=>({name,pos,state:'wait',drift:V(),light:noop})
    const step=OPS.capsize.run(g,rng(123))
    const approach=step.next().value;g.fl.pos.copyFrom(g.goalNow);assert.ok(approach())
    const success=step.next().value
    g.onRaft({pos:V(4000,0,4000)},true);assert.ok(!success());assert.ok(!les.knows('act'))
    g.onRaft({pos:g.goalNow.clone()},mine);assert.ok(success());assert.equal(les.knows('act'),mine)
  }
})
test('模擬安全區內的十五顆圖釘及返回鍵，縮放後不互壓',()=>{
  for(const [width,height,count=15] of [[870,350],[580,300],[480,260],[360,230],[330,230,14]]) {
    let compact=false
    const pins=Array.from({length:count},(_,i)=>({dataset:{u:(i%4+1)/6,v:(i%5+1)/7},style:{},offsetWidth:i===1?72:56}))
    const menu={querySelectorAll:()=>pins,querySelector:()=>({getBoundingClientRect:()=>({width,height})}),classList:{add:()=>compact=true,remove:noop}}
    Hud.prototype.spread.call({menu})
    const boxes=[{x:28,y:28,r:28}]
    for (const p of pins) {
      const x=parseFloat(p.style.left),y=parseFloat(p.style.top),r=compact?28:p.offsetWidth/2
      assert.ok(r>=28&&x>=r&&y>=r&&x+r<=width&&y+r<=height)
      for (const b of boxes) assert.ok(Math.abs(x-b.x)>=r+b.r || Math.abs(y-b.y)>=r+b.r)
      boxes.push({x,y,r})
    }
  }
})
test('配樂只預備一次雙軌，不自動播放，地圖和單格目標重用',async()=>{
  let audio=0,draws=0,calls=0
  globalThis.Audio=class { constructor(){audio++} play(){assert.fail('預載不播放')} }
  const node=()=>({gain:{},connect:x=>x})
  const tape=new Tape({createGain:node,createMediaElementSource:node},node())
  tape.prime('flight');await new Promise(r=>setImmediate(r));tape.prime('flight');assert.equal(audio,2)
  const {g}=setup();Hud.prototype.primeMap.call({mm:{draw:()=>draws++}},g);assert.equal(draws,1)
  g.goalAt=()=>V(++calls,0,0);for(let i=0;i<10;i++)assert.equal(g.goalNow.x,1)
  g.time++;assert.equal(g.goalNow.x,2);g.goalAt=()=>V(3,0,0);assert.equal(g.goalNow.x,3)
})

function mountain() {
  const state=setup(), {g}=state
  // Read the shipping terrain header. Keep positions in the same coordinate system as Valley.build.
  const bin=readFileSync('public/land/valley.bin'), meta=JSON.parse(bin.subarray(4,4+bin.readUInt32LE(0)))
  const land=Object.assign(Object.create(Land.prototype),{meta}), at=(x,y,z)=>V(x,y,z).addInPlace(VALLEY)
  g.valley={meta,land,at,pos:VALLEY,river:(z,y=0)=>at(land.river(z),y,z),ledges:meta.ledge,
    school:{p:V(land.river(262)-65.2,7.85,269)},camp:at(...meta.camp),bridgeAt:at(...meta.bridge)}
  g.npcs=[];g.rafts=[];g.snd.gust=noop
  g.npc=(_,p,yaw,idle)=>{
    const h={root:{isEnabled:()=>true,position:V(),rotationQuaternion:Quaternion.Identity()},update:noop}
    const n={p,yaw,idle,h,speed:3.1};g.npcs.push(n);return n
  }
  g.victim=(_,name,ship,local)=>{
    const pos=local.add(ship.pos),v={state:'wait',found:true,pos,name,center:()=>pos.add(V(0,.95,0))}
    g.victims.push(v);return v
  }
  g.door=()=>g.fl.pos
  g.hop=(n,name)=>{g.npcs.splice(g.npcs.indexOf(n),1);g.take(name)}
  g.body={setLinearVelocity:noop};g.lv=V();g.lastV=V();g.sideW=1
  g.place=(p,h)=>{g.fl.pos.copyFrom(p);g.fl.heading=h}
  g.hp=g.winch.hp=100;g.lostN=g.smooth=g.hoists=g.rough=0
  return state
}
test('M12 舊檔完成 M11 後解鎖，保留原來的每日優先順序',()=>{
  setup()
  const old={v:3,done:Object.fromEntries(MISSIONS.slice(0,10).map(m=>[m.id,{stars:2,best:221}])),money:776}
  Object.assign(db.save,db.upgrade(old))
  const today=daily.planFor().key
  assert.equal(daily.nextFlight(MISSIONS).kind,'daily')
  db.save.daily[today]={s:125,g:2}
  assert.equal(daily.nextFlight(MISSIONS).id,'m11')
  db.save.done.m11={stars:2,best:233}
  assert.equal(daily.nextFlight(MISSIONS).id,'m12')
  assert.equal(db.save.money,776);assert.equal(db.save.done.m8.stars,2)
  db.save.done.m12={stars:2,best:244};delete db.save.daily[today]
  assert.equal(daily.nextFlight(MISSIONS).id,'m13')
  db.save.done.m13={stars:2,best:18}
  assert.equal(daily.nextFlight(MISSIONS).kind,'daily')
})
test('M12 兩次實際 retry / load_ 保留檢查點，完整結算重載後只領一次',async()=>{
  const api=await import('../.tmp/u/rescue.mjs?reward')
  const before=new Map(data)
  try{
    data.clear();api.db.load()
    const {g,screen}=flightScene(api)
    await g.play(g.missions()[11])
    let pilot=slowPlayer(g,screen,42),retried=0
    for(let i=0;i<30*1000&&!screen.result;i++){
      pilot.frame();if(!g.hud.mapOn)g.sim(1/30)
      if(g.cpN>retried){
        const cp=g.snapS;retried++
        assert.equal(cp.aboard,retried===1?3:5)
        const ready=new Promise(resolve=>g.hud.fade=on=>{if(!on)resolve()})
        g.retry(true);await ready
        assert.equal(g.stage,retried);assert.equal(g.aboard,cp.aboard)
        assert.deepEqual(g.names,cp.names);assert.equal(g.score,cp.score)
        assert.equal(g.tBase,cp.t);assert.equal(g.victims.length,0)
        pilot=slowPlayer(g,screen,42+retried)
      }
    }
    assert.equal(retried,2);assert.equal(screen.result?.saved,7)
    const reward=screen.result.money
    for(let i=0;i<60;i++)g.sim(1/30)
    await navigator.locks.request('heli-rescue-v1',noop)
    const fresh=await import('../.tmp/u/rescue.mjs?readback')
    fresh.db.load();const s=fresh.db.save
    assert.equal(s.done.m12.stars,3);assert.equal(s.money,reward)
    assert.equal(s.stat.flights,1);assert.equal(s.saved,7)
    assert.equal(new Set(s.log.map(n=>n.r)).size,7)
  }finally{data.clear();for(const [k,v] of before)data.set(k,v)}
})

test('實際選單的清除、重來與離開鍵長按中斷後，放開不觸發',()=>{
  const prev=globalThis.clearTimeout, old=globalThis.window, doc=globalThis.document
  const timers=new Map();let fires=0
  try {
    globalThis.document={hidden:false}
    globalThis.window={setTimeout:(f,ms)=>{timers.set(ms,f);return ms}}
    globalThis.clearTimeout=id=>timers.delete(id)
    for (const a of ['wipe','s','t']) {
      const b={classList:{add:noop,remove:noop,contains:()=>true},dataset:{a,ms:a==='wipe'?2000:600},isConnected:true,setPointerCapture:noop}
      const hud=Object.assign(Object.create(Hud.prototype),{root:{},g:{held:false,resetLookLesson:noop},menu:{querySelectorAll:()=>[b]},offs:new Map(),snd:{start:noop,click:noop},acts:{[a]:()=>fires++}})
      hud.bind();b.onpointerdown({pointerType:'touch',pointerId:1});assert.equal(timers.size,1)
      hud.g.held=true;hud.cancelHolds();assert.equal(timers.size,0)
      hud.g.held=false;b.onpointerup();b.onclick();assert.equal(fires,0)
    }
  } finally {globalThis.clearTimeout=prev;globalThis.window=old;globalThis.document=doc}
})
test('M11 從壩頂進場，浪在橋前等人，上機五人並起飛才斷橋',()=>{
  const {g,les}=mountain(),v=g.valley,B=v.bridgeAt,drops=[]
  v.damTop=v.river(-432,64);v.land.h=()=>0;v.burst={front:noop};v.drop=i=>drops.push(i)
  g.waves={height:()=>0};g.bus=()=>({pos:V(),update:noop});g.addShip=noop;g.cam={globalPosition:V()}
  g.mission=MISSIONS[10];g.step=g.mission.run(g,false);while(g.open()){};g.advance()
  for(const victim of g.victims){victim.state='aboard';g.take(victim.name)}
  g.advance();assert.equal(g.waves.sz,VALLEY.z-420);g.cineAt=null;g.advance()
  const advance=n=>{for(let i=0;i<n*30;i++){g.time+=1/30;g.crew(1/30,g.time);g.tick?.(1/30);g.advance()}}
  advance(45);assert.ok(g.waves.sz<B.z-90&&g.waves.sz>B.z-110);assert.equal(drops.length,0)
  g.fl.pos.copyFrom(B);g.padAt=g.pads.at(-1);g.landed=true
  advance(1);assert.equal(g.aboard,2)
  les.learn('ldown');advance(10);assert.equal(g.aboard,7);assert.equal(g.cpN,2)
  g.fl.pos.y+=15;g.landed=false;advance(6);assert.equal(drops.length,0)
  les.learn('lup');advance(6);assert.equal(drops[0],1);assert.ok(g.waves.sz>B.z-6)
})
test('M7 已經放手可以電擊，只有真的推過再鬆開才學會',()=>{
  for (const level of [0,1,2]) {
    const {g,les,run}=setup();db.save.assist=level
    const p=g.patient={hp:90,vf:true,steady:0,need:3.2,shocks:0,t:0,beat:1}
    g.op='release';g.hand.yaw=.4
    for(let i=0;i<700;i++)g.vitals(1/60)
    assert.equal(p.steady,0);assert.equal(p.shocks,0);g.hand.yaw=0
    for(let i=0;i<210;i++){run(1/60);g.vitals(1/60)}
    assert.equal(p.shocks,1);assert.equal(p.vf,false);assert.ok(!les.knows('release'))
  }
})
test('每日與自由巡邏即使已到高度，未完成上推仍會示範',()=>{
  for(const patrol of [true,false]){
    const {g,les,hand,run}=setup();g.env.w={sunI:1,gust:0};g.place=p=>g.fl.pos.copyFrom(p)
    const m=patrol?daily.patrolMission('clear'):daily.dailyMission({...daily.planFor(),valley:false})
    const up=m.run(g,false).next().value;g.fl.pos.y+=15;assert.equal(up(),false)
    g.coach(.016,{...hand});assert.equal(g.op,'lup');hand.up=.7;run(.8);assert.ok(les.knows('lup'));assert.ok(up())
  }
})

test('夜搜停格清掉誤拖；吊掛改回追尾，抖動無效，轉動鏡頭才通過',()=>{
  setup();const {g,input,les}=flightScene()
  g.mode='play';g.chart={};g.goalText='把人找出來'
  const env=g.env=Object.assign(Object.create(Env.prototype),g.env,{
    tone:{},curves:{},viewAz:0,horizon:Array(32).fill({r:.1,g:.2,b:.4}),flash:{w:0},
    scene:{fogColor:V(),imageProcessingConfiguration:{}},light:{},time:37,
    mat:{setVector4:noop,setVector3:noop,setFloat:noop}
  })
  delete env.setIR;Object.assign(env.w,{skyRot:0,contrast:1.1})
  g.victim('crew','甲',null,V(0,0,110)).found=false
  for(const op of ['light','ir','look']){
    g.coach(.016,{...g.hand});assert.equal(g.op,op)
    if(op==='look')g.setView('hoist')
    else input.look.dx=300
    for(let i=0;i<40;i++)g.sim(.05)
    assert.equal(input.look.dx,0);assert.equal(g.time,0);assert.equal(les.k,op);assert.ok(!g.can(op))
    if(op==='light')g.spotOn(true,true)
    else if(op==='ir'){g.toggleIR(true);assert.equal(env.tone.w,1);assert.equal(env.light.intensity,0);assert.equal(env.scene.fogColor.x,.33)}
    else {
      assert.equal(g.view,'chase')
      for(let j=0;j<50;j++){input.look.dx=j%2?8:-8;g.sim(.05)}
      assert.ok(!les.knows('look'));g.toggleIR(true);g.sim(.05);assert.equal(g.fx.lastIR,false)
      assert.equal(env.time,37);assert.equal(env.tone.w,0);assert.equal(env.light.intensity,1.5)
      assert.equal(env.scene.fogColor.x,Math.pow(.1,1/2.2))
      input.look.dx=45;g.sim(.05);g.resetLookLesson();input.look.dx=45;g.sim(.05)
      assert.ok(!les.knows('look'))
      input.look.dx=110;for(let j=0;j<12&&!g.can('look');j++)g.sim(.05)
    }
    assert.ok(les.knows(op))
  }
})
test('停格切座艙立即對位，靜止不重傳海面與光暈',()=>{
  setup();const {g}=flightScene();g.mode='play';g.op='map'
  let ocean=0,fx=0;g.ocean.update=()=>ocean++;g.fx.update=()=>fx++
  g.sim(.02);g.sim(.02);g.setView('cockpit');g.sim(.02);g.sim(.02)
  assert.equal(g.heli.panel.last.alt,g.fl.pos.y);assert.equal(g.heli.panel.last.fuel,g.fuel/g.fuelMax);assert.equal(g.cam.fov,1.12);assert.equal(g.time,0);assert.deepEqual([ocean,fx],[2,2])
})
function checkWords(lines){for(const s of lines)assert.ok([...s].length<=8,s)}
test('顯示的無線電短句、提示和結算來信每句最多八個字',()=>{
  const lines=[]
  for(const file of ['missions','valley','events','daily','game']){
    const s=read('src/game/'+file+'.ts')
    for(const m of s.matchAll(/\.radio\([^,()]+, [^()\n;]*?, '([^']+)'\)/g))lines.push(m[1])
    for(const m of s.matchAll(/\.(?:hint|fail|crash|pop)\('([^']+)'/g))lines.push(m[1])
  }
  for (const [,,body] of daily.LETTERS) lines.push(body)
  assert.ok(lines.length>40)
  checkWords(lines)
})

test('返航淡出中切到背景仍可操作暫停選單',()=>{
  const {g}=setup(),root={},fade={classList:{toggle:noop,remove:noop}}
  Object.assign(g.hud,{root,q:{fade},fade:Hud.prototype.fade,cancelHolds:noop,openMap:noop,pause:noop})
  g.snd.suspend=g.quiet=noop;g.goHome();assert.ok(root.inert)
  g.pause(true);assert.equal(g.mode,'pause');assert.equal(root.inert,false)
  g.pause(false);assert.equal(g.mode,'play');assert.ok(root.inert)
  g.homing=.4;g.hud.fade(false);g.pause(true);assert.equal(root.inert,false)
})
test('夜搜代開燈後重播不會失去發現資格',()=>{
  setup();const {g,les}=flightScene()
  g.mode='play';g.chart={};g.op='light';g.goalText='把人找出來';g.place(V(300,30,300),0)
  const v=g.victim('crew','甲',null,V(300,0,400));v.found=false
  for(let i=0;i<1320&&!g.light;i++)g.sim(.05)
  assert.ok(g.light&&!v.found)
  const hud=Object.assign(Object.create(Hud.prototype),{les,root:{classList:{add:noop,remove:noop}},snd:g.snd,hotOn:noop,cls:noop,open:noop})
  hud.replay(g,noop);hud.backMenu()
  g.toggleIR(true);les.learn('look')
  assert.ok(g.light && g.can('light') && g.can('look') && g.can('ir'))
  for(let i=0;i<30;i++)g.sim(.05)
  assert.ok(v.found)
  assert.ok(!les.knows('light'))
})
test('兩分頁同時結算，第二頁必須在鎖內再讀並拒寫', async()=>{
  const key='heli-rescue-v1', saved=new Map(data)
  try {
    const tabs=await Promise.all(['a','b'].map(async x=>(await import('../.tmp/u/rescue.mjs?lock='+x)).db))
    const initial=JSON.stringify({v:3,money:400});data.set(key,initial)
    for(const [i,d] of tabs.entries()){d.load();d.save.money=401+i}
    let writes
    await navigator.locks.request(key,async()=>{
      writes=tabs.map(d=>d.store())
      await new Promise(resolve=>setImmediate(resolve))
      assert.equal(data.get(key),initial,'持鎖期間兩頁都不能寫入')
      assert.equal([...data.keys()].filter(k=>k.startsWith('heli-rescue-pending')).length,2)
      assert.ok(tabs.every(t=>!t.clash))
    })
    assert.deepEqual(await Promise.all(writes),[true,false]);assert.ok(tabs[1].clash)
    tabs[0].save.money=403;assert.ok(await tabs[0].store());assert.equal(JSON.parse(data.get(key)).money,403);assert.equal(data.get(key+'b'),data.get(key))
  }finally{data.clear();for(const [k,v] of saved)data.set(k,v)}
})

// CPU scene. Replace rendering and Havok contacts only. Let Game.sim drive the same
// controls, Flight.step, Winch.step/post, collision checks and mission code as the app.
// 直接把模型的輪胎端點投到 92 × 8.6 的橋面，不讀 Game.padAt 或 overPad。
function bridgeContact(p,b,q){
  for(const [x,y,z,r,w] of [[1.36,-1.62,-1.4,.245,.095],[.13,-1.70,3.85,.17,.065]])
    for(const side of [-1,1])for(let j=0;j<64;j++){
      const a=j*Math.PI/32, edge=V(side*x,y+r*Math.sin(a),z+r*Math.cos(a))
      edge.rotateByQuaternionToRef(q,edge)
      if(Math.abs(p.z-b.z+edge.z)+w>4.3 || Math.abs(p.x-b.x+edge.x)+w>46)return false
    }
  return true
}
let terrain
function flightScene(api={Input,Winch,Game,Lesson,Matrix,Quaternion,V,db,Land,VALLEY}) {
  const {Input,Winch,Game,Lesson,Matrix,Quaternion,V,Land,VALLEY}=api
  globalThis.requestAnimationFrame=f=>setImmediate(()=>f(performance.now()))
  globalThis.document ??= {hidden:false};document.documentElement ??= element();globalThis.innerWidth=640;globalThis.innerHeight=360
  const node=()=>({position:V(),rotationQuaternion:Quaternion.Identity(),isEnabled:()=>true,setEnabled:noop,
    computeWorldMatrix(){return Matrix.Compose(V(1,1,1),this.rotationQuaternion,this.position)}, getWorldMatrix(){return this.computeWorldMatrix()}})
  const human=outfit=>({outfit,root:node(),heat:noop,update:noop,dispose:noop})
  const input=Object.assign(Object.create(Input.prototype),{stick:{},keys:new Set(),look:{dx:0,dy:0},ptr:new Map(),sens:1,
    winch:0,auto:0,enabled:true,parked:false,show:noop,mimic:noop,regrip:noop,looked:0})
  const elements={}
  globalThis.matchMedia=()=>({matches:false,addEventListener:noop})
  const les=new Lesson(new Proxy(elements,{get:(o,k)=>o[k]??=element(k)}),input)
  const screen={hand:null,b:0,words:[],result:null}
  // Read the final button hand or the stick animation's CSS offsets, including angle rounding.
  const show=les.show.bind(les)
  les.show=(...args)=>{
    show(...args)
    const tm=elements.tm,parts=tm.className?.split(' ')??[]
    screen.hand=parts.includes('show')&&!parts.includes('yes')?parts[2]:
      Object.keys(elements).find(k=>k.startsWith('b-')&&elements[k].classList.contains('tch'))?.slice(2)??null
    screen.b=Math.atan2(parseFloat(tm.style['--tx']),-parseFloat(tm.style['--ty']))
  }
  const hud={les,goal:noop,play:()=>les.reset(),primeMap:noop,sky:noop,tick:noop,wall:noop,action:a=>{if(a)les.kind=a.icon},fade:noop,leave:noop,
    toggles:noop,pause:noop,openMap:noop,cancelHolds:Hud.prototype.cancelHolds,offs:new Map(),
    update:(dt,g)=>les.update(dt,g),radio:(_,s)=>screen.words.push(s),hint:s=>screen.words.push(s),
    pop:(...s)=>screen.words.push(...s),result:(_,r)=>{screen.result=r;if(r.why)screen.words.push(r.why)}}
  Object.assign(hud,{openMap:Hud.prototype.openMap,input,q:{chart:{classList:{toggle:noop}}},map:{canvas:{setAttribute:noop}}})
  const snd=new Proxy({music:null,tape:null},{get:(o,k)=>k in o?o[k]:noop})
  const g=new Game({},hud,input,snd), root=node(), fl=g.fl
  hud.g=g;hud.snd=snd
  const force=V(),pe={
    raycastToRef(_a,_b,r){r.reset()},
    _step(dt){
      fl.integrate(dt);root.rotationQuaternion.copyFrom(fl.q)
      root.position.addInPlace(fl.vel.scale(dt))
      const pad=g.pads.find(q=>q.name==='紅橋'
        ? q.r>0 && Math.abs(root.position.x-q.p.x)<46 && Math.abs(root.position.z-q.p.z)<4.3
        : Math.hypot(root.position.x-q.p.x,root.position.z-q.p.z)<q.r && root.position.y>q.p.y-1)
      if(pad&&root.position.y<pad.p.y+1.96){
        root.position.y=pad.p.y+1.96;fl.vel.y=Math.max(0,fl.vel.y)
        fl.vel.x*=.75;fl.vel.z*=.75
      }
      if(!w.out)return
      w.vel.addInPlace(force.scale(dt/w.mass));w.vel.y-=9.81*dt
      const p=w.node.position;p.addInPlace(w.vel.scale(dt))
      const roof=g.valley.school.p
      if(Math.abs(p.x-VALLEY.x-roof.x)<6 && Math.abs(p.z-VALLEY.z-262)<23 && p.y<roof.y+.9){
        p.y=roof.y+.9;w.vel.y=Math.max(0,w.vel.y);w.vel.x*=.96;w.vel.z*=.96
      }
    }
  }
  g.scene={human,render:noop,materials:[],getPhysicsEngine:()=>pe}
  g.body={setLinearVelocity:v=>fl.vel.copyFrom(v),setAngularVelocity:v=>fl.om.copyFrom(v),
    getLinearVelocityToRef:v=>v.copyFrom(fl.vel),getAngularVelocityToRef:v=>v.copyFrom(fl.om)}
  g.heli={root,panel:{show(x){this.last=x}},setInside:noop,ghost:noop,near:noop,update:noop,rpm:1}
  g.cam=Object.assign(node(),{fov:.95,getDirectionToRef(v,r){return v.rotateByQuaternionToRef(this.rotationQuaternion,r)}})
  g.cam.globalPosition=g.cam.position
  const w=g.winch=new Winch(g.scene)
  Object.assign(w,{mesh:node(),bucket:node(),gear:node(),node:node(),man:human('swimmer'),render:noop,
    body:{setMotionType:noop,setMassProperties:noop,setLinearVelocity:v=>w.vel.copyFrom(v),getLinearVelocityToRef:v=>v.copyFrom(w.vel),applyForce:f=>force.copyFrom(f)}})
  g.bindWinchHit()
  g.fx={spot:{position:V()},spotDir:V(),pillarAt:V(),addHalo:()=>({p:V(),c:[]}),removeHalo:noop,prime:noop,splash:noop,
    update(){this.lastIR=g.env.ir}}
  g.ocean={wash:{x:0,y:0,z:0,w:1},heliShadow:{set:noop},lampAt:noop,update:noop,useMap:noop,clearObjs:noop}
  g.fire={heat:0,list:[],clear:noop,puff:noop,update:noop}
  g.env={load:noop,update:noop,setIR(v){this.ir=v},wind:V(1,0,1),gust:V(),sunDir:V(0,1,0),gustLevel:0,w:{sunI:1.5,rain:.2}}
  if(!terrain){
    const bin=readFileSync('public/land/valley.bin')
    terrain=Object.assign(Object.create(Land.prototype),{H:new Float32Array(750*750).fill(-99),at:VALLEY,mesh:name=>{if(name==='trees')throw 'done'}})
    try{for(const _ of terrain.build(bin.buffer.slice(bin.byteOffset,bin.byteOffset+bin.byteLength))){}}
    catch(e){if(e!=='done')throw e}
  }
  const land=terrain,meta=land.meta,at=(x,y,z)=>V(x,y,z).addInPlace(VALLEY)
  g.valley={meta,land,at,burst:{front:noop},root:node(),flow:noop,reset:noop,night:noop,pos:VALLEY,river:(z,y=0)=>at(land.river(z),y,z),ledges:meta.ledge,
    school:{p:V(land.river(262)-65.2,7.85,269)},camp:at(...meta.camp),bridgeAt:at(...meta.bridge),
    roofs:[{p:V(0,8,190)}]}
  g.pads=[{p:V(0,10,10),r:9.6,site:-1,name:'基地'}]
  g.valley.toWorld=(p,o=V())=>p.addToRef(VALLEY,o);g.valley.damTop=g.valley.river(-432,64)
  g.warmUp=g.openValley=g.zoneTick=g.trail=g.zone=noop
  g.bus=()=>({pos:V(),update:noop});g.addShip=noop
  g.toTitle=()=>assert.fail('載入失敗')
  return {g,input,les,screen}
}

function element(id){
  const classes=new Set(),handlers={}
  return {id,setAttribute:noop,style:{setProperty(k,v){this[k]=v}},dataset:{},insertAdjacentHTML:noop,insertBefore:noop,
    addEventListener:(n,f)=>handlers[n]=f,emit:(type,extra={})=>handlers[type]({pointerId:1,stopPropagation:noop,type,...extra}),
    setPointerCapture:noop,cloneNode:()=>element(),querySelector:()=>element(),getContext:()=>({canvas:{setAttribute:noop}}),
    classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),contains:k=>classes.has(k),toggle:(k,on)=>on?classes.add(k):classes.delete(k)}}
}
// Read only the shown hand, button and CSS direction. Delay release as well as presses.
function slowPlayer(g,screen,seed) {
  const r=rng(717+seed), i=g.input, delay=[], step=30
  let last=null,wrong=0, mistakes=0,mapFrames=0
  return {
    get mistakes(){return mistakes},
    frame(){
      if(mapFrames){if(--mapFrames===0)g.hud.openMap(false);return}
      const {hand:k,b}=screen
      if(k!==last){
        last=k
        if(k && k!=='map' && k!=='release' && (mistakes===0 || r()<.095)){wrong=12+Math.floor(r()*13);mistakes++}
      }
      const scale=(wrong-- > 0 ?-1:1)*(44+4*r())
      delay.push([k,b,scale])
      if(delay.length<=step)return
      const [key,angle,d]=delay.shift()
      const pad=(x,y)=>({x0:0,y0:0,x:x*d,y:y*d,el:{remove:noop}})
      i.L=key==='lup'?pad(0,-1):key==='ldown'?pad(0,1):key==='lyaw'?pad(Math.sign(angle),0):null
      i.R=key==='rdir'?pad(Math.sin(angle),-Math.cos(angle)):key==='rfwd'?pad(0,-1):key==='rwall'?pad(1,0):key==='rout'?pad(-1,0):null
      i.winch=(key==='lower'?1:key==='raise'?-1:0)*Math.sign(d)
      if(key==='map'){g.hud.openMap(true);mapFrames=step;delay.length=0}
    }
  }
}
test('M12 新手只照畫面手勢，反應慢一秒、偶爾推反，十次全程試飛',async t=>{
  t.mock.method(Math,'random',rng(90412)) // 固定陣風時機，手勢錯誤另用十個種子。
  const times=[];let assisted=0
  for(let seed=0;seed<10;seed++){
    Object.assign(db.save,db.upgrade({v:3,done:Object.fromEntries(MISSIONS.slice(0,11).map(m=>[m.id,{stars:1,best:300}]))}))
    const {g,screen}=flightScene(),pilot=slowPlayer(g,screen,seed)
    await g.play(g.missions()[11])
    let prev='',trace=[]
    for(let i=0;i<30*750&&!screen.result;i++){
      pilot.frame();if(!g.hud.mapOn)g.sim(1/30)
      const key=g.goalText+' '+screen.hand+' '+g.aboard
      if(key!==prev||i%600===0){
        const p=g.fl.pos,A=g.goalNow
        trace.push([Math.floor(i/30),key,...[p.x,p.y,p.z,A?Math.hypot(A.x-p.x,A.z-p.z):0,g.winch.L].map(Math.round)].join(' '))
        prev=key
      }
    }
    if(process.env.TRACE||!screen.result?.ok)console.log(trace.slice(-60).join('\n'),db.save.tips)
    assert.ok(screen.result?.ok,'seed '+seed+' '+g.goalText)
    assert.equal(screen.result.saved,7);assert.equal(g.padAt?.name,'營地')
    assert.ok(g.landed,'營地必須落地')
    for(const op of ['rfwd','lower','raise','rwall','rout','lup','ldown'])assert.ok(g.hud.les.knows(op),op)
    checkWords(screen.words)
    if(screen.words.includes('協助返航'))assisted++
    assert.ok(pilot.mistakes>0);times.push(Math.round(screen.result.t))
  }
  assert.equal(assisted,0,'跟著提示返航不應拖到逾時接手')
  t.diagnostic('10/10 七人到營地，出現協助返航提示 '+assisted+' 次，遊戲秒數 '+times.join(', '))
})

test('M12 校舍救兩人後，放索和移動均重計，閒置預警後才交接',async()=>{
  setup();const {g,les,screen}=flightScene()
  g.overT=260;await g.play(g.missions()[11]);assert.equal(g.overT,-99)
  for(const k of ['rfwd','lyaw','lower','raise'])les.learn(k)
  for(const v of g.victims.slice(0,2)){v.state='aboard';g.take(v.name)}
  const third=g.victims[2]
  delete db.save.tips.op_lyaw;g.time=91;g.advance();assert.equal(g.handoffSeconds,0);les.learn('lyaw')
  g.time+=91;g.winch.out=true;g.advance();assert.equal(third.state,'wait')
  g.time+=91;g.winch.out=false;g.hand.fwd=.7;g.advance();assert.equal(third.state,'wait')
  g.hand.fwd=0;g.time+=85;g.advance();assert.equal(third.state,'wait');assert.equal(g.handoffSeconds,5)
  assert.equal(g.groups[0].n(),1);g.input.look.dx=10;g.time+=5;g.advance()
  assert.equal(g.handoffSeconds,0);assert.equal(third.state,'wait');g.input.look.dx=0
  const hud=Object.assign(Object.create(Hud.prototype),{q:{handoff:element()},c:{}})
  const show=seconds=>{hud.handoff(seconds);assert.equal(hud.q.handoff.innerHTML,seconds?'巡護艇倒數'+seconds+'秒':'')}
  show(5);show(g.handoffSeconds)
  g.time+=84
  for(let i=5;i>0;i--){g.time++;g.advance();assert.equal(g.handoffSeconds,i);show(g.handoffSeconds)}
  g.time++;g.advance();assert.equal(third.state,'lost');assert.equal(g.snapS.aboard,2)
  assert.ok(screen.words.includes('巡護艇接手'));g.time+=3;g.advance()
  assert.ok(screen.words.includes('岩壁兩人'));checkWords(screen.words)
})
test('M12 橋外不下降、停妥才接人、提前離地恢復目標、再落地後立即教上升',async()=>{
  setup();const {g,les,input,screen}=flightScene()
  await g.play(g.missions()[11],2)
  const B=g.valley.bridgeAt
  const pad=g.pads.find(p=>p.name==='紅橋')
  for(const a of [0,Math.PI/4,Math.PI/2,Math.PI])for(const z of [-2,-1,0,1,2]){
    g.place(B.add(V(0,2,z)),a)
    assert.equal(g.overPad(pad),bridgeContact(g.fl.pos,B,g.fl.q),[a,z].join())
  }
  for(const [pitch,roll,z] of [[-.05,0,.18],[.04,.12,.3],[.12,-.18,-.8]]){
    g.place(B.add(V(0,2,z)),0)
    g.fl.q.copyFrom(Quaternion.RotationYawPitchRoll(0,pitch,roll));g.fl.axes()
    assert.equal(g.overPad(pad),bridgeContact(g.fl.pos,B,g.fl.q))
    if(pitch===-.05)assert.ok(!g.overPad(pad))
  }
  g.place(B.add(V(0,2,.3)),0);g.sim(1/30)
  assert.equal(g.op,'lyaw');assert.ok(!g.landed)
  les.learn('lup');les.learn('ldown');g.place(B.add(V(0,9,6)),Math.PI/2)
  for(let i=0;i<60;i++)g.sim(1/30)
  assert.equal(g.padAt,null);assert.equal(g.fl.sink,0);assert.equal(g.op,'rdir')
  db.save.assist=1
  g.place(B.add(V(0,1.98,0)),Math.PI/2);g.sim(1/30)
  assert.equal(g.goalText,'停穩別動')
  input.keys.add('w');for(let i=0;i<60;i++)g.sim(1/30)
  assert.equal(g.goalText,'降落紅橋');assert.equal(g.aboard,0)
  input.keys.clear();g.place(B.add(V(0,1.98,0)),Math.PI/2)
  for(let i=0;i<300&&g.aboard<2;i++)g.sim(1/30)
  assert.equal(g.aboard,2);assert.equal(g.goalText,'起飛')
  for(let i=0;i<10;i++)g.sim(1/30)
  assert.equal(screen.hand,'lup')
})
test('營地正常降落會直接結束，不觸發接手',()=>{
  setup();const {g,les}=flightScene();g.mode='play';les.learn('ldown')
  const mission=camp(g,'回來');const on=mission.next().value
  g.place(g.valley.camp.add(V(0,2.04,0)),0);g.sim(1/30)
  assert.ok(on());const wait=mission.next().value;g.time+=1.5;g.landed=false;assert.ok(wait());assert.equal(g.goalText,'回家')
  const retry=mission.next().value;g.time+=2;assert.ok(!retry());g.landed=true;assert.ok(retry())
  const stay=mission.next().value;g.time+=1;assert.ok(!stay());g.time+=.7;assert.ok(stay())
  assert.ok(mission.next().done);assert.equal(g.homing,0)
})
test('營地返航逾時先提示再接手，確實落在營地，不把協助記成學會',()=>{
  setup();const {g,les,screen}=flightScene();g.mode='play';g.place(g.valley.bridgeAt.add(V(0,35,0)),0)
  const flight=camp(g,'回來'),arrive=flight.next().value
  g.time=100;assert.ok(!arrive());g.op='ldown'
  for(let i=0;i<1320;i++)les.update(.05,g)
  assert.ok(arrive());const warning=flight.next().value
  assert.ok(screen.words.includes('協助返航'));assert.equal(g.homing,0);assert.ok(!warning())
  g.time+=1.6;assert.ok(warning());const landed=flight.next().value
  g.homing=15;g.landed=true;g.padAt=g.pads[0];g.homeTick(.02,{})
  assert.ok(!g.homeDone);assert.ok(!landed());assert.ok(g.homing<15)
  for(let i=0;i<480&&!landed();i++)g.sim(1/30)
  assert.ok(landed()&&g.landed);assert.equal(g.padAt?.name,'營地');assert.ok(flight.next().done)
  assert.ok(!les.knows('ldown'))
})
test('暫停、海圖與背景切斷放手認證，不能接續上一次推動',()=>{
  for(const kind of ['pause','map','halt']){
    setup();const {g,input,les}=flightScene();g.mode='play';g.op='release'
    const frames=()=>{for(let i=0;i<60;i++)les.update(1/60,g)}
    g.hand.fwd=.6;frames()
    if(kind==='map'){g.hud.openMap(true);g.hud.openMap(false)}
    else{g[kind](true);g[kind](false)}
    g.hand.fwd=0;frames();assert.ok(!les.knows('release'),kind)
    g.hand.fwd=.6;frames();g.hand.fwd=0;frames();assert.ok(les.knows('release'))
  }
})
test('進階、硬派逾時只幫當次，手動接回後不再覆寫',()=>{
  for(const level of [1,2]){
    const {g,hand,run,les}=setup();db.save.assist=level;g.goalText='起飛'
    g.coach(.02,{...hand});hand.up=-.7;run(66)
    g.coach(.02,{...hand});assert.equal(g.helpT,0);hand.up=0
    const st={...hand};g.coach(.02,st);assert.ok(st.up>0);assert.ok(!les.knows('lup'))
    hand.up=-.7;g.coach(.02,hand);assert.equal(hand.up,-.7)
    hand.up=0;g.coach(.02,hand);assert.equal(hand.up,0);assert.equal(g.helpT,0)
  }
})
test('投筏飛行中不教放索，落水後才轉吊掛；攔截動態上筏字幕',()=>{
  setup();const {g,screen}=flightScene()
  g.mode='play';g.boat=()=>({pos:V(),root:nodeForBoat(),toWorld:(p,o)=>o.copyFrom(p)})
  function nodeForBoat(){return {rotationQuaternion:Quaternion.Identity()}}
  const step=OPS.capsize.run(g,rng(123)),approach=step.next().value
  g.fl.pos.copyFrom(g.goalNow);assert.ok(approach());const dropped=step.next().value
  g.fl.pos.copyFrom(g.goalNow);g.fl.pos.y=30;g.rafts.push({})
  g.coach(.02,{...g.hand});assert.equal(g.op,'');assert.ok(!g.winchNeed)
  g.rafts=[];g.onRaft({pos:g.goalNow.clone()},true);assert.ok(dropped());step.next()
  assert.equal(g.action,null)
  const person=g.victims.find(v=>v.goTo);person.state='safe';g.tick(.02)
  assert.ok(screen.words.includes(person.name+'上筏'));checkWords(screen.words)
})
test('實際補油、受損提示、失敗結算和來信文字',()=>{
  for(const [fuel,label] of [[360,'⛽ +10%'],[240,'⛽ +25%']]){
    setup();const {g,les,screen}=flightScene();g.mode='play';les.learn('ldown')
    const step=hospital(g,'病人'),land=step.next().value
    g.place(g.pads.at(-1).p.add(V(0,1.96,0)),0);g.tick=null;g.sim(.02)
    assert.ok(land());const wait=step.next().value;g.fuel=fuel;g.time+=2;assert.ok(wait());step.next()
    assert.ok(screen.words.includes(label));checkWords(screen.words)
  }
  const {g,screen}=flightScene();db.save.assist=1;g.mode='play';g.mission=MISSIONS[6]
  g.winch.onHit(5,'被浪打中');assert.ok(screen.words.includes('救生員被浪打中'));g.hintT=0
  g.damage(120,'機身碰撞');g.deadT=2.4;g.sim(.02)
  assert.ok(screen.words.includes('機身碰撞！'));assert.equal(screen.result.why,'機身碰撞');checkWords(screen.words)
  db.save.mile=0
  for(const [n,who,body] of daily.LETTERS){
    db.save.saved=n;const html=Hud.prototype.letter.call({})
    assert.ok(html.includes(body)&&html.includes(who));checkWords([body,who])
  }
})

test('雙人吊一人可放、滿載不能放，暫停或開圖中放手不變自動',()=>{
  setup();const {g,input}=flightScene(),root=element(),previous=globalThis.window
  let nodes=[]
  root.insertAdjacentHTML=(_,s)=>nodes=[...s.matchAll(/ id="([^"]+)"/g)].map(m=>element(m[1]))
  root.querySelectorAll=()=>nodes
  globalThis.getComputedStyle=()=>({});globalThis.window={addEventListener:noop}
  try{
    const hud=g.hud=new Hud(root,input,g.snd)
    g.mode='play';hud.g=g;hud.pause=noop;g.winch.out=true;g.winch.riders=[{}]
    const down=hud.q['b-lower']
    for(const kit of ['double','std']){
      g.kit=kit;db.save.up.winch=kit==='std'?2:0
      for(const action of ['pause','map']){
        down.emit('pointerdown');assert.equal(input.winch,1)
        const up=hud.q['b-raise'];up.emit('pointerdown',{pointerId:2})
        assert.equal(input.winch,1);up.emit('pointerup',{pointerId:2});assert.equal(input.winch,1)
        if(action==='pause')g.pause(true);else hud.openMap(true)
        down.emit('pointerup')
        if(action==='pause')g.pause(false);else hud.openMap(false)
        assert.equal(input.winch,0);assert.equal(input.auto,0)
      }
    }
    down.emit('pointerdown');assert.equal(input.winch,1)
    g.raftDrop(true);assert.equal(input.winch,0)
    const up=hud.q['b-raise'];up.emit('pointerdown',{pointerId:3})
    down.emit('pointerup');assert.equal(input.winch,-1);assert.equal(input.auto,0)
    up.emit('pointercancel',{pointerId:3});g.raftDrop(false)
    g.winch.riders.push({});down.emit('pointerdown');assert.equal(input.winch,0)
    db.save.up.winch=0
  }finally{globalThis.window=previous}
})
test('288×200 海圖安排捲動欄位，另由瀏覽器檢查命中',()=>{
  const pins=Array.from({length:15},()=>({offsetWidth:56,dataset:{u:.5,v:.5},style:{}}))
  const menu=element();menu.querySelectorAll=()=>pins
  menu.querySelector=()=>({getBoundingClientRect:()=>({width:288,height:200})})
  Hud.prototype.spread.call({menu})
  assert.ok(menu.classList.contains('scroll'));assert.ok(parseFloat(pins.at(-1).style.top)>200)
  for(const pin of pins)assert.ok(parseFloat(pin.style.left)+28<=288-64)
})

function realButtons(g){
  const root=element(),previous=globalThis.window,style=globalThis.getComputedStyle,clash=db.onSave.clash,lost=db.onSave.lost
  let nodes=[]
  root.insertAdjacentHTML=(_,s)=>nodes=[...s.matchAll(/ id="([^"]+)"/g)].map(m=>element(m[1]))
  root.querySelectorAll=()=>nodes
  globalThis.getComputedStyle=()=>({});globalThis.window={addEventListener:noop}
  try{
    const hud=new Hud(root,g.input,g.snd);hud.g=g;return hud.q
  }finally{globalThis.window=previous;globalThis.getComputedStyle=style;Object.assign(db.onSave,{clash,lost})}
}
test('翻船進場前已放索，全員失溫後不必投空筏',()=>{
  setup();db.save.assist=2
  const {g}=flightScene();g.mode='play'
  g.boat=()=>({pos:V(),root:{rotationQuaternion:Quaternion.Identity()},toWorld:(p,o)=>o.copyFrom(p)})
  const step=OPS.capsize.run(g,rng(123)), approach=step.next().value
  g.place(g.goalNow.add(V(0,26,0)),0);g.winch.setOut(true,g.fl.pos);g.winch.L=5;assert.ok(approach())
  const drop=step.next().value
  g.time+=600;g.tick(.02);assert.ok(drop())
  const finished=step.next().value
  assert.equal(g.action,null);assert.ok(g.winchNeed);assert.ok(!finished())
  const up=realButtons(g)['b-raise']
  up.emit('pointerdown');assert.equal(g.input.winch,-1);g.sim(1/30);assert.equal(g.reel,-1)
  for(let i=0;i<300&&g.winch.out;i++)g.sim(1/30)
  up.emit('pointerup');assert.ok(!g.winch.out);assert.ok(finished());assert.ok(step.next().done)
})

const key='heli-rescue-v1'
async function isolatedSave(fn){
  const prior=new Map(data);data.clear()
  let id=0, tag=Math.random()
  const fresh=async()=>{const {db:d}=await import('../.tmp/u/rescue.mjs?save='+tag+'-'+id++);d.load();return d}
  try{await fn(await fresh(),fresh)}finally{data.clear();for(const [k,v] of prior)data.set(k,v)}
}
test('等鎖時程序中止，重開可取回結算及當日續飛點',()=>isolatedSave(async(d,fresh)=>{
  let writing
  await navigator.locks.request(key,async()=>{
    d.save.money=90;writing=d.store()
    d.save.money=987;d.save.resume={key:'2026-12-27',n:2,s:{aboard:5},valley:true}
    const latest=d.store();writing=Promise.all([writing,latest])
    const next=await fresh()
    assert.equal(next.save.money,987);assert.deepEqual(next.save.resume,d.save.resume)
  })
  assert.deepEqual(await writing,[true,true]);assert.equal(JSON.parse(data.get(key)).money,987)
}))
test('舊 v3 同時蓋掉主檔及備份，保留新名冊、消費後餘額與星等',()=>isolatedSave(async(d,fresh)=>{
  d.save.money=120;d.save.done.m12={stars:3,best:200};d.save.log=[{n:'甲'}]
  assert.ok(await d.store())
  for(const k of [key,key+'b'])data.set(k,JSON.stringify({v:3,money:888}))
  const next=await fresh()
  assert.equal(next.save.money,120);assert.equal(next.save.done.m12.stars,3);assert.deepEqual(next.save.log,d.save.log)
  next.save.money++;assert.ok(await next.store());assert.equal((await fresh()).save.money,121)
}))
test('沒有 Web Locks 且 IndexedDB 開啟失敗仍可重開',()=>isolatedSave(async(d,fresh)=>{
  const locks=Object.getOwnPropertyDescriptor(navigator,'locks')
  Object.defineProperty(navigator,'locks',{value:undefined,configurable:true})
  try{d.save.money=789;assert.ok(await d.store());assert.equal((await fresh()).save.money,789)}
  finally{if(locks)Object.defineProperty(navigator,'locks',locks);else delete navigator.locks}
}))
test('空間不足時警告，先前進度仍在，恢復可寫後解除警告',()=>isolatedSave(async(d,fresh)=>{
  d.save.money=310;assert.ok(await d.store())
  const orig=localStorage.setItem, notice=[]
  d.onSave.lost=on=>notice.push(on)
  localStorage.setItem=()=>{throw new Error('quota')}
  try{d.save.money=420;assert.equal(await d.store(),false);assert.equal((await fresh()).save.money,310)}
  finally{localStorage.setItem=orig}
  assert.ok(await d.store());assert.deepEqual(notice,[true,false]);assert.equal((await fresh()).save.money,420)
}))

test('復原新版已消費快照，不合併 v2 舊餘額與續飛',()=>isolatedSave(async(_,fresh)=>{
  data.set(key,JSON.stringify({v:2,money:1000,resume:{key:'old'}}))
  const d=await fresh();let write
  await navigator.locks.request(key,async()=>{
    d.save.money=700;d.save.up.fuel=1;d.save.resume=null;write=d.store()
    const r=await fresh();assert.equal(r.save.money,700);assert.equal(r.save.resume,null)
  })
  await write
}))
test('第一次遷移等鎖時 v3 蓋掉兩鍵，重開仍取回最新進度',()=>isolatedSave(async(_,fresh)=>{
  data.set(key,'{"v":3,"money":1}')
  const d=await fresh();let write
  await navigator.locks.request(key,async()=>{
    d.save.money=812;write=d.store()
    for(const k of [key,key+'b'])data.set(k,'{"v":3,"money":2}')
    assert.equal((await fresh()).save.money,812)
  })
  assert.equal(await write,false);assert.equal(JSON.parse(data.get(key)).money,2)
}))
test('首頁切到背景無變更，不產生新版本或阻擋另一頁',()=>isolatedSave(async(d,fresh)=>{
  assert.ok(await d.store());const t=await fresh(), before=[...data]
  assert.ok(await d.store());assert.deepEqual([...data],before)
  t.save.money=32;assert.ok(await t.store())
}))
test('較舊的成功寫入不能關掉新失敗提示',()=>isolatedSave(async(d,fresh)=>{
  const set=localStorage.setItem,notice=[];d.onSave.lost=x=>notice.push(x)
  let write
  await navigator.locks.request(key,async()=>{
    d.save.money=5;write=d.store()
    localStorage.setItem=()=>{throw Error('quota')}
    try{d.save.money=6;assert.equal(await d.store(),false)}finally{localStorage.setItem=set}
  })
  await write;assert.equal((await fresh()).save.money,5);assert.equal(notice.at(-1),true)
  assert.ok(await d.store());assert.equal(notice.at(-1),false)
}))

test('等鎖的兩頁遇到另一版復原紀錄，即使候選都還在也不能覆寫',()=>isolatedSave(async(d,fresh)=>{
  const b=await fresh(),winner=JSON.stringify({rev:1,id:'winner',save:{v:3,money:803}})
  let writes
  await navigator.locks.request(key,async()=>{
    d.save.money=101;b.save.money=202;writes=Promise.all([d.store(),b.store()])
    assert.equal([...data.keys()].filter(k=>k.startsWith('heli-rescue-pending-')).length,2)
    data.set('heli-rescue-recovery',winner)
  })
  assert.deepEqual(await writes,[false,false]);assert.ok(d.clash&&b.clash)
  assert.equal(data.get('heli-rescue-recovery'),winner);assert.equal((await fresh()).save.money,803)
}))
test('音量選單外層暫停 20 秒後，還有原來的 3 秒才繼續',t=>{
  const old=globalThis.window,timers=new Set()
  let now=100
  t.mock.method(performance,'now',()=>now)
  t.mock.method(globalThis,'clearTimeout',id=>timers.delete(id))
  globalThis.window={setTimeout:(fn,ms)=>{timers.add(ms);return ms}}
  try{
    const hud=Object.assign(Object.create(Hud.prototype),{idleLeft:5000,idleEnd:noop})
    hud.volumeHold(false);assert.deepEqual([...timers],[5000])
    now+=2000;hud.volumeHold(true);assert.equal(timers.size,0)
    now+=20000;hud.volumeHold(false);assert.deepEqual([...timers],[3000])
  }finally{globalThis.window=old}
})
test('首頁開始同步只回饋並排一格，保留試飛物件，不重建場景',async t=>{
  setup();const {g}=flightScene(),calls=[],m=MISSIONS[0]
  const b={classList:{contains:()=>false},dataset:{a:'go'}},root={dataset:{}}
  const hud=Object.assign(Object.create(Hud.prototype),{
    root,menu:{querySelectorAll:()=>[b],classList:{add:n=>calls.push(n)}},
    snd:{start:()=>calls.push('audio'),click:()=>calls.push('click')},launch:()=>calls.push('launch'),
    full:()=>calls.push('full'),leave:noop,fade:noop,sky:noop,today:()=>null,open(_,html,on){this.acts=on;this.bind()}
  })
  let paint,start
  Object.assign(g,{hud,mode:'title',mission:m,prepared:m,ride:true,next:()=>m,flown:()=>calls.push('store'),
    play:()=>assert.fail('重建場景'),fly:m=>{start=Game.prototype.fly.call(g,m)}})
  hud.title(g)
  t.mock.method(globalThis,'requestAnimationFrame',f=>{calls.push('frame');paint=f})
  const touch={pointerType:'touch',pointerId:1,clientX:100,clientY:90}
  b.onpointerdown(touch);b.onpointerup(touch)
  const sync=['audio','click','depart','frame','full']
  assert.equal(root.inert,true);assert.deepEqual(calls,sync)
  assert.equal(g.mode,'title');paint();await start
  assert.deepEqual(calls,[...sync,'launch','store']);assert.equal(g.mode,'play')
  t.diagnostic('同步回饋 1 次，排程 1 次，讀寫存檔、建場、初始化教學 0 次')
})
test('M13 燈號定位，慢 1.2 秒、命中率 60% 十趟，存檔重開及結算',async t=>{
  // 五次裡有兩次點偏，十種排列各跑一次。
  const times=[],patterns=Array.from({length:32},(_,i)=>i.toString(2).padStart(5,'0')).filter(s=>s.split('1').length===4)
  assert.equal(patterns.length,10)
  for(const pattern of patterns){
    setup();delete db.save.signals
    db.save.done.m12={stars:2,best:200}
    const dailyPoint={key:'2026-12-26',n:1,s:{},valley:true}
    db.save.resume=dailyPoint
    let {g,screen}=flightScene(),wait=0,attempts=0,reloaded=false
    await g.play(MISSIONS[12]);let button=realButtons(g)['b-act']
    button.emit('pointerdown');assert.ok(!db.save.tips.op_lamp)
    for(let i=0;i<30*100&&!screen.result;i++){
      g.sim(1/30)
      if(i===30)assert.equal(screen.hand,'act')
      if(screen.hand==='act' && ++wait>=36){
        wait=0
        if(pattern[attempts++%5]==='1')button.emit('pointerdown')
      }else if(screen.hand!=='act')wait=0
      if(g.aboard===2&&!reloaded){
        reloaded=true;const saved=db.upgrade(JSON.parse(data.get('heli-rescue-test')))
        assert.equal(saved.signals.n,2);assert.deepEqual(saved.resume,dailyPoint)
        Object.assign(db.save,saved);({g,screen}=flightScene())
        assert.equal(g.next().id,'m13');await g.play(g.next());button=realButtons(g)['b-act']
        assert.equal(g.aboard,2);assert.ok(g.elapsed>=saved.signals.t)
      }
    }
    assert.ok(screen.result?.ok);assert.equal(g.aboard,4);assert.ok(reloaded)
    const saved=JSON.parse(data.get('heli-rescue-test'))
    assert.ok(saved.done.m13.stars);assert.ok(saved.tips.op_lamp);assert.equal(saved.signals,undefined)
    assert.deepEqual(saved.resume,dailyPoint);times.push(Math.round(screen.result.t))
  }
  t.diagnostic('燈號定位 10/10，遊戲秒數 '+times.join(', '))
})
test('M13 逾時可放行，無人按燈不記成學會',async()=>{
  setup();delete db.save.signals
  const {g}=flightScene();await g.play(MISSIONS[12])
  for(let i=0;i<600;i++)g.sim(.05)
  assert.equal(g.aboard,0)
  for(let i=0;i<1700&&!g.aboard;i++)g.sim(.05)
  assert.equal(g.aboard,1);assert.ok(!db.save.tips.op_lamp);assert.ok(g.hud.les.assisted>0)
})
