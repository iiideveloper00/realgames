// Node only. Run game methods and mission generators with no Engine, WebGL or device storage.
import unit from 'node:test'
// novice.mjs 共用以下場景替身，單元測試仍由 node --test 執行。
const test = process.argv[1]?.endsWith('novice.mjs') ? () => {} : unit
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { rolldown } from 'rolldown'
mkdirSync('.tmp/u', { recursive: true })
const read = p => readFileSync(p, 'utf8')
writeFileSync('.tmp/u/rescue-entry.mjs', `
export { install, background } from '../../src/main'
export { Game } from '../../src/game/game'
export { upload } from '../../src/core/ktx2'
export { PAD, PADH, isleH } from '../../src/ships/island'
export { EyeView } from '../../src/ships/eye'
export { Hud, IC } from '../../src/ui/hud'
export { Reticle } from '../../src/ui/reticle'
export { seaMap } from '../../src/ui/map'
export { Lesson } from '../../src/ui/lesson'
export { WallHover } from '../../src/game/wall'
export { MISSIONS } from '../../src/game/missions'
export { Input } from '../../src/ui/input'
export { Winch } from '../../src/heli/winch'
export { hospital } from '../../src/game/events'
export { camp } from '../../src/game/valley'
export { TransformNode } from '@babylonjs/core/Meshes/transformNode'
export { Matrix, Quaternion, Vector4 } from '@babylonjs/core/Maths/math.vector'
export { Fx } from '../../src/sea/fx'
export { Env } from '../../src/sea/env'
export { Land } from '../../src/sea/land'
export { NullEngine } from '@babylonjs/core/Engines/nullEngine'
export { Scene } from '@babylonjs/core/scene'
export { Texture } from '@babylonjs/core/Materials/Textures/texture'
export { PhysicsEngine } from '@babylonjs/core/Physics/v2/physicsEngine'
export { HavokPlugin } from '@babylonjs/core/Physics/v2/Plugins/havokPlugin'
export { Valley } from '../../src/ships/valley'
export { Mats } from '../../src/core/mats'
export { RegisterThinInstanceMesh } from '@babylonjs/core/Meshes/thinInstanceMesh.pure'
export { topLayout } from '../../src/game/offshore'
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
      if (id.endsWith('ktx2.ts')) return code.replace('async function upload(', 'export async function upload(')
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
        .replace('const s = makeRaftShip(this.scene)', 'const s = this.cutter()')
        .replace('  private setRatio(', '  bindWinchHit() { '+code.slice(code.indexOf('this.winch.onHit ='),code.indexOf('this.winch.onSplash ='))+' }\n  private setRatio(')
        .replace('new Human(this.scene, o)', 'this.scene.human(o)')
      if (/[/\\]game[/\\]victim\.ts$/.test(id)) return code.replace('new Human(scene, outfit)','scene.human(outfit)')
      if (/[/\\]heli[/\\]winch\.ts$/.test(id)) return code.replace(/this\.node = new TransformNode[\s\S]*?this\.setOut\(false, V\(\)\)/,
        'for(let i=0;i<N;i++){ this.P.push(V()); this.O.push(V()) }')
      if (/[/\\]ui[/\\]hud\.ts$/.test(id)) return code.replace('const IC =', 'export const IC =').replace('seaMap(this.map, this.g, this.near)', 'void 0').replace('whereText(this.g)', "''")
      if (process.argv[1]?.endsWith('novice.mjs') && id.endsWith('daily.ts')) return code.replace(/const pier = new TransformNode[^\n]*\n[^\n]*powerPier[^\n]*/, 'void g')
      if (/[/\\]game[/\\]eye\.ts$/.test(id)) return code
        .replace('new EyeView(g,storm)','g.cutter ? {draw(){},dispose(){}} : new EyeView(g,storm)')
        .replace('storm?makeCargo(g.scene):makeTrawler(g.scene)','g.cutter ? g.cutter() : storm?makeCargo(g.scene):makeTrawler(g.scene)')
        .replace('g.extra.push(makeReef','if(!g.cutter)g.extra.push(makeReef')
      if (id.endsWith('offshore.ts')) return code.replace('yield* bits(cutterS(g.scene))','g.cutter ? g.cutter() : yield* bits(cutterS(g.scene))')
      if (id.endsWith('missions.ts')) return code
        .replace('yield* bits(cutterS(g.scene))','g.cutter()')
        .replace('makeTrawler(g.scene)','g.cutter()')
        .replace('makeCargo(g.scene)','g.cutter()')
        .replace('makeReef(g.scene, g.ocean, at, 0.6, 2)','({dispose(){}})')
      // Replace mesh factories only. Leave the mission logic, vectors, controls and clocks intact.
      if (/[/\\]game[/\\]valley\.ts$/.test(id)) return code.replace('makeBus(g.scene)', 'g.bus()').replace('makeHut(g.scene)', 'g.cutter()')
      if (/[/\\]game[/\\]events\.ts$/.test(id)) return code.replace('makeCapsized(g.scene)', 'g.boat()')
        .replaceAll('makeTrawler(g.scene)','g.cutter()')
        .replace(/make(Yacht|Cargo)\(g.scene\)/g,'g.cutter()')
    }
  }]
})
await bundle.write({ file: '.tmp/u/rescue.mjs', format: 'esm', codeSplitting: false })
await bundle.close()
globalThis.MessageChannel = class { port1 = {}; port2 = {} }
globalThis.fetch = async () => ({ ok: true, json: async () => ({ flight: { a: 0, b: 70 } }) })
globalThis.location = { search: '?uncap=1', origin: 'https://game.example' }
const { IC,PAD,PADH,isleH,Env, Input, Winch, Matrix, hospital, camp, install, background, Game, Hud, Lesson, Reticle, WallHover, MISSIONS, OPS, Land, topLayout, VALLEY, Quaternion, V, rng, Pace, daily, db, Tape } = await import('../.tmp/u/rescue.mjs')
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
      g.buildSling=()=>({draw:noop,light:noop,dispose:noop})
      const jumps=new Set()
      for(const file of ['tools/phone_add_prev.json','tools/newlevel3_steps.json']){
        for(const [kind,js] of JSON.parse(read(file)).do)if(kind==='js'){
          const match=js.match(/jumpSling\((14|15),'(start|slot|finale)'\)/)
          if(match)jumps.add(match[1]+' '+match[2])
        }
      }
      assert.equal(jumps.size,6)
      for(const jump of jumps){
        const [no,phase]=jump.split(' ')
        await W.__game.jumpSling(+no,phase)
        assert.equal(g.mission.id,'m'+no)
        if(phase==='finale'){
          for(let i=0;i<210;i++)g.sim(.05)
          assert.equal(g.mode,'result')
        }else if(phase==='slot'){
          for(let i=0;i<16;i++)g.sim(.05)
          g.input.keys.add('arrowleft')
          for(let i=0;i<120&&Math.abs(g.fl.pos.x-g.sling.target.x)>=1;i++)g.sim(.05)
          g.input.keys.delete('arrowleft')
          for(let i=0;i<300&&!g.sling.ready;i++)g.sim(.05)
          assert.ok(g.sling.ready && !g.aid)
        }else{g.pause(true);assert.ok(d.save.cargo[g.mission.id])}
      }
      mockWind(g)
      const wind=new Set()
      for(const file of ['tools/phone_add_prev.json','tools/newlevel4_steps.json']){
        for(const [kind,js] of JSON.parse(read(file)).do)if(kind==='js'){
          const m=js.match(/jumpWash\((16|17),'(start|work|pickup|finale)'\)/)
          if(m)wind.add(m[1]+' '+m[2])
        }
      }
      assert.equal(wind.size,7)
      for(const entry of wind){
        const [level,phase]=entry.split(' ')
        await W.__game.jumpWash(+level,phase)
        assert.equal(g.mission.id,'m'+level)
        g.sim(.05)
        if(phase==='finale'){
          for(let i=0;i<230;i++)g.sim(.05)
          assert.equal(g.mode,'result')
        }
      }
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
test('模擬安全區內的最多二十二顆圖釘及返回鍵，縮放後不互壓',()=>{
  for(const [width,height,count=15] of [[870,350,MISSIONS.length+2],[480,288,MISSIONS.length+2],[580,300],[480,260],[360,230],[330,230,14]]) {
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
  assert.equal(daily.nextFlight(MISSIONS).id,'m14')
  db.save.done.m14={stars:3,best:67}
  assert.equal(daily.nextFlight(MISSIONS).id,'m15')
  db.save.done.m15={stars:2,best:200}
  assert.equal(daily.nextFlight(MISSIONS).id,'m16')
  db.save.done.m16={stars:3,best:100}
  assert.equal(daily.nextFlight(MISSIONS).id,'m17')
  db.save.done.m17={stars:3,best:155}
  assert.equal(daily.nextFlight(MISSIONS).id,'m18')
  db.save.done.m18={stars:2,best:210}
  const upgraded=db.upgrade(JSON.parse(JSON.stringify(db.save)))
  assert.equal(upgraded.money,776)
  assert.deepEqual(upgraded.done,db.save.done)
  Object.assign(db.save,upgraded)
  assert.equal(daily.nextFlight(MISSIONS).id,'m19')
  db.save.done.m19={stars:3,best:145}
  assert.equal(daily.nextFlight(MISSIONS).id,'m20')
  db.save.done.m20={stars:3,best:225}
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
test('兩分頁同時結算，第二頁必須在落盤前檢查並拒寫', async()=>{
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
      assert.equal([...data.keys()].filter(k=>k.startsWith('heli-rescue-pending')).length,1)
      assert.ok(!tabs[0].clash && tabs[1].clash)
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
    classList:{add:(...ks)=>ks.forEach(k=>classes.add(k)),remove:(...ks)=>ks.forEach(k=>classes.delete(k)),contains:k=>classes.has(k),toggle:(k,on)=>on?classes.add(k):classes.delete(k)}}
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
  const pins=Array.from({length:MISSIONS.length+2},()=>({offsetWidth:56,dataset:{u:.5,v:.5},style:{}}))
  const menu=element();menu.querySelectorAll=()=>pins
  menu.querySelector=()=>({getBoundingClientRect:()=>({width:288,height:200})})
  Hud.prototype.spread.call({menu})
  assert.ok(menu.classList.contains('scroll'));assert.ok(parseFloat(pins.at(-1).style.top)>200)
  for(const pin of pins)assert.ok(parseFloat(pin.style.left)+28<=288-64)
})

function realButtons(g,attach=false){
  const root=element(),previous=globalThis.window,style=globalThis.getComputedStyle,clash=db.onSave.clash,lost=db.onSave.lost
  let nodes=[]
  root.insertAdjacentHTML=(_,s)=>nodes=[...s.matchAll(/ id="([^"]+)"/g)].map(m=>element(m[1]))
  root.querySelectorAll=()=>nodes
  globalThis.getComputedStyle=()=>({});globalThis.window={addEventListener:noop}
  try{
    const hud=new Hud(root,g.input,g.snd);hud.g=g
    if(attach){
      hud.mm.draw=noop;hud.ret.draw=noop;hud.menu.querySelectorAll=()=>[]
      hud.fade=noop;hud.result=g.hud.result;g.hud=hud
      const m=Matrix.Identity()
      g.cam.getViewMatrix=g.cam.getProjectionMatrix=()=>m
    }
    return hud.q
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
  const fresh=async(full=false)=>{const api=await import('../.tmp/u/rescue.mjs?save='+tag+'-'+id++);api.db.load();return full?api:api.db}
  try{await fn(await fresh(),fresh)}finally{await navigator.locks.request(key,noop);data.clear();for(const [k,v] of prior)data.set(k,v)}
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
test('等鎖頁已中止，舊頁改音量不能取代待復原的通關紀錄',()=>isolatedSave(async(d,fresh)=>{
  const old=await fresh()
  let write
  await navigator.locks.request(key,async()=>{
    d.save.done.m13={stars:3,best:20};write=d.store();d.sandbox()
  })
  assert.equal(await write,false)
  old.save.music=.2;assert.equal(await old.store(),false);assert.ok(old.clash)
  assert.equal((await fresh()).save.done.m13.stars,3)
}))
test('排隊後才出現未知候選，即使時間較早，鎖內也停止提交且不刪候選',()=>isolatedSave(async d=>{
  const k='heli-rescue-pending-other',other=JSON.stringify({rev:1,base:'initial',id:'other',at:1,save:{v:3,money:451}})
  let write
  await navigator.locks.request(key,async()=>{
    d.save.music=.1;write=d.store();data.set(k,other)
  })
  assert.equal(await write,false);assert.ok(d.clash);assert.equal(data.get(k),other);assert.ok(!data.has(key))
}))
async function withoutLocks(run){
  const locks=Object.getOwnPropertyDescriptor(navigator,'locks')
  Object.defineProperty(navigator,'locks',{value:undefined,configurable:true})
  try{await run()}
  finally{if(locks)Object.defineProperty(navigator,'locks',locks);else delete navigator.locks}
}
test('沒有 Web Locks 且 IndexedDB 開啟失敗仍可重開',()=>isolatedSave((d,fresh)=>withoutLocks(async()=>{
  d.save.money=789;assert.ok(await d.store());assert.equal((await fresh()).save.money,789)
})))
test('無鎖舊頁不能以較晚的時間覆蓋另一頁的進度',()=>isolatedSave((d,fresh)=>withoutLocks(async()=>{
  const old=await fresh()
  d.save.money=123;assert.ok(await d.store())
  old.save.vib=false;assert.equal(await old.store(),false);assert.ok(old.clash)
  assert.equal((await fresh()).save.money,123)
})))
test('無鎖多次重開，未改不重寫，修改後只留最新候選',()=>isolatedSave((d,fresh)=>withoutLocks(async()=>{
  assert.ok(await d.store())
  for(let i=1;i<=6;i++){
    const page=await fresh(), before=[...data]
    assert.equal(page.save.money,i-1);assert.ok(await page.store());assert.deepEqual([...data],before)
    page.save.money=i;assert.ok(await page.store());assert.equal(data.size,1)
  }
  assert.equal((await fresh()).save.money,6)
})))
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

test('第二頁先拒寫，第一頁等鎖期間遇到另一版復原紀錄也不能覆寫',()=>isolatedSave(async(d,fresh)=>{
  const b=await fresh(),winner=JSON.stringify({rev:1,id:'winner',save:{v:3,money:803}})
  let writes
  await navigator.locks.request(key,async()=>{
    d.save.money=101;b.save.money=202;writes=Promise.all([d.store(),b.store()])
    assert.equal([...data.keys()].filter(k=>k.startsWith('heli-rescue-pending-')).length,1)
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
function nextLight(g){
  for(let i=0;i<100&&!g.action?.ready();i++)g.sim(.05)
  assert.ok(g.action?.ready())
}
test('暫停重握不把轉頭手勢當成右搖桿，紅橋重播保留左轉方向',()=>{
  setup();const {g,input}=flightScene()
  globalThis.innerWidth=320;globalThis.innerHeight=200
  const q=realButtons(g,true)
  input.host={querySelector:()=>true};input.regrip=Input.prototype.regrip
  input.lookId=-1;input.ptr.set(7,{x0:90,y0:80,x:90,y:80,side:''})
  input.down({pointerId:7,clientX:90,clientY:80,pointerType:'touch'})
  assert.ok(input.look.active);input.ptr.get(7).x=230
  input.move({pointerId:7,clientX:230,clientY:80});input.park()
  assert.equal(input.read().right,0);assert.equal(input.at('R'),null)
  g.op='lyaw';g.bridgeTurn=-.45;g.hud.replay(g,noop)
  assert.equal(q.tm.style['--tx'],'-46px');g.hud.backMenu()
})
test('M13 示範只教燈號，退出還原暗鍵，亮燈與信號彈首格即在現場',async()=>{
  setup();delete db.save.signals
  const {g}=flightScene(),q=realButtons(g,true)
  await g.play(MISSIONS[12]);g.pause(true);g.hud.replay(g,noop)
  assert.ok(g.hud.root.classList.contains('lampDemo'));assert.equal(g.hud.les.k,null);assert.ok(q['b-act'].classList.contains('off'))
  g.hud.acts.n();assert.ok(q.mark.classList.contains('signal'));assert.equal(g.hud.les.k,'act')
  g.hud.acts.n();assert.ok(!g.hud.root.classList.contains('lampDemo'));assert.ok(!q.mark.classList.contains('signal'));assert.ok(q['b-act'].classList.contains('off'))
  assert.ok(!db.save.tips.op_lamp);assert.equal(g.aboard,0);g.pause(false);nextLight(g)
  const v=g.victims[0];assert.equal(v.lamp.p.x,v.pos.x);assert.equal(v.lamp.p.y,v.pos.y+1.75)
  g.act(true);assert.deepEqual(g.flares[0].h.p,g.flares[0].p)
})
test('M13 墜機等待及結算後停止燈號、提示音和操作示範',async()=>{
  setup();delete db.save.signals;db.save.assist=1
  const {g,screen}=flightScene();await g.play(MISSIONS[12]);nextLight(g)
  let clips=0;g.snd.clip=()=>clips++
  g.fail('墜機')
  for(let i=0;i<260;i++){g.sim(.05);assert.notEqual(screen.hand,'act')}
  assert.equal(screen.result.ok,false);assert.equal(clips,0);assert.ok(!g.victims[0].lamp)
})
test('預載首頁只走鏡頭時間，波浪和任務維持同一刻',()=>{
  setup();const {g}=flightScene();g.mode='title';g.waves.time=40
  g.preview(.1);assert.equal(g.waves.time,40);assert.equal(g.previewTime,.1);assert.equal(g.time,0)
})
test('矮框燈號保留投影高度，吊掛儀旁標記避開探照燈且有箭頭',()=>{
  setup()
  for(const width of [480,288]){
    const {g}=flightScene();globalThis.innerWidth=width;globalThis.innerHeight=200
    const q=realButtons(g,true),hud=g.hud
    g.mode='play';g.place(V(350,24,-320),0)
    let x=width===480?120:60,y=60
    g.goal('定位',()=>V(2*x/width-1,1-2*y/200,0))
    if(width===480)g.setAction({icon:'lamp',ready:()=>true,fn:noop})
    else{
      g.winch.out=true;hud.ret.box={left:14,top:10,right:86,bottom:82}
      q['b-ir'].classList.add('off');q['b-light'].classList.remove('off')
    }
    hud.update(.01,g,20)
    if(width===480){
      assert.match(q.mark.style.transform,/120px,60px/)
      y=110;g.time+=.01;hud.update(.01,g,20);assert.ok(Math.hypot(hud.markerX-90,hud.markerY-120)>80)
      x=196;y=158;g.time+=.01;hud.update(.01,g,20)
      assert.ok(hud.markerY<90);assert.ok(q.mark.classList.contains('downArrow'))
    }else assert.match(q.mark.style.transform,/204px,96px/)
    assert.ok(q.mark.classList.contains('off'));assert.ok(q.marka.style.transform)
  }
})
test('M13 按對當下就能關頁，前三人有續飛點，第四人只有結算',async()=>{
  setup();delete db.save.signals
  const {g}=flightScene();await g.play(MISSIONS[12])
  for(let n=1;n<=4;n++){
    nextLight(g);assert.ok(g.act(true))
    const s=JSON.parse(data.get('heli-rescue-test'))
    assert.equal(s.tips.op_lamp,1);assert.equal(s.signals?.n,n===4?undefined:n)
    assert.equal(!!s.done.m13,n===4);assert.equal(g.aboard,n)
  }
})
test('M13 燈號續飛保留機損、剩油比例及星等條件',async()=>{
  setup();db.save.assist=1;db.save.signals={n:2,t:8}
  const {g,screen}=flightScene();await g.play(MISSIONS[12])
  nextLight(g);g.hp=52;g.fuel=g.fuelMax*.38;assert.ok(g.act(true));g.sim(.02)
  const ready=new Promise(resolve=>g.hud.fade=on=>{if(!on)resolve()})
  g.retry(true);await ready
  assert.equal(g.aboard,3);assert.equal(g.hp,52);assert.ok(Math.abs(g.fuel/g.fuelMax-.38)<.001)
  nextLight(g);g.act(true);assert.equal(screen.result.stars,2)
})
test('M13 已學會仍可錯過整輪，第四人重亮後延長，最後有援助',async()=>{
  setup();db.save.tips.op_lamp=1;db.save.signals={n:3,t:10}
  const {g,screen}=flightScene();await g.play(MISSIONS[12])
  nextLight(g)
  for(let i=0;i<64;i++)g.sim(.05)
  assert.ok(!g.action.ready());assert.equal(g.aboard,3)
  for(let i=0;i<38;i++)g.sim(.05)
  assert.ok(!g.action.ready());g.sim(.05);g.sim(.05);assert.ok(g.action.ready())
  for(let i=0;i<66;i++)g.sim(.05)
  assert.ok(g.action.ready());assert.equal(g.aboard,3)
  for(let i=0;i<1500&&!screen.result;i++)g.sim(.05)
  assert.ok(screen.result?.ok);assert.equal(screen.result.stars,2)
})
// 450×200 的 56px 燈號鍵。Node 只模擬圓形命中，遮擋交由瀏覽器驗收。
function lampTouch(g,dx){
  const e={pointerType:'touch',pointerId:5,clientX:225+dx,clientY:158},i=g.input
  if(Math.abs(dx)<=28)g.hud.q['b-act'].emit('pointerdown',e)
  else{
    i.pads=[{firstChild:element(),style:{},classList:element().classList,remove:noop}]
    i.host={appendChild:noop};i.ptr.set(5,{x:e.clientX,y:e.clientY,side:''})
    i.down(e);assert.equal(i.at('R')?.id,5);i.up(e);i.ptr.delete(5)
  }
}
test('M13 同一套 HUD，慢 1.2 秒，五次有兩次點偏，十種排列',async t=>{
  const times=[],patterns=Array.from({length:32},(_,i)=>i.toString(2).padStart(5,'0')).filter(s=>s.split('1').length===4)
  assert.equal(patterns.length,10)
  for(const pattern of patterns){
    setup();delete db.save.signals
    const {g,screen}=flightScene();globalThis.innerWidth=450;globalThis.innerHeight=200
    const q=realButtons(g,true),button=q['b-act']
    await g.play(MISSIONS[12]);assert.ok(button.classList.contains('off'))
    lampTouch(g,0);assert.ok(!db.save.tips.op_lamp)
    let wait=0,attempts=0
    for(let i=0;i<30*100&&!screen.result;i++){
      g.sim(1/30)
      const hand=button.classList.contains('tch')
      if(i===30)assert.ok(hand)
      if(!hand){wait=0;continue}
      if(++wait<36)continue
      assert.ok(q.mark.classList.contains('signal'));assert.ok(button.classList.contains('pulse'))
      const hit=pattern[attempts++%5]==='1',n=g.aboard
      wait=0;lampTouch(g,hit?0:50);assert.equal(g.aboard,n+Number(hit))
    }
    assert.ok(screen.result?.ok);assert.equal(g.aboard,4);assert.ok(db.save.tips.op_lamp)
    times.push(Math.round(screen.result.t))
  }
  t.diagnostic('燈號定位 10/10，遊戲秒數 '+times.join(', '))
})
test('M13 正式存檔重開續飛，第四人等鎖中重讀，獎金、名冊及出勤只入帳一次',()=>isolatedSave(async(d,fresh)=>{
  const dailyPoint={key:'2026-12-26',n:1,s:{},valley:true}
  d.save.resume=dailyPoint;d.save.done.m12={stars:2,best:200};d.save.money=130
  assert.ok(await d.store())
  const first=await fresh(true),a=flightScene(first).g
  await a.play(first.MISSIONS[12])
  for(let i=0;i<2;i++){nextLight(a);a.act(true)}
  await navigator.locks.request(key,noop)
  const api=await fresh(true),{g,screen}=flightScene(api)
  assert.equal(api.db.save.signals.n,2);assert.equal(g.next().id,'m13')
  await g.play(g.next());assert.equal(g.aboard,2);assert.ok(g.elapsed>=api.db.save.signals.t)
  nextLight(g);g.act(true);nextLight(g)
  const check=s=>{
    assert.deepEqual(s.resume,dailyPoint);assert.equal(s.signals,undefined)
    assert.equal(s.done.m13.stars,3);assert.equal(s.tips.op_lamp,1)
    assert.equal(s.money-130,Math.round(1080+Math.max(0,28-screen.result.t)*.6))
    assert.equal(s.saved,4);assert.equal(s.stat.flights,1)
    assert.deepEqual(s.log.map(x=>x.r),['船員甲','船員乙','船員丙','船員丁'])
  }
  await navigator.locks.request(key,async()=>{
    assert.ok(g.act(true));assert.ok(screen.result.ok);check((await fresh()).save)
  })
  await navigator.locks.request(key,noop);check((await fresh()).save)
  for(let i=0;i<60;i++)g.sim(1/30)
  check((await fresh()).save)
}))
test('M13 逾時可放行，無人按燈不記成學會',async()=>{
  setup();delete db.save.signals
  const {g}=flightScene();await g.play(MISSIONS[12])
  for(let i=0;i<600;i++)g.sim(.05)
  assert.equal(g.aboard,0)
  for(let i=0;i<1700&&!g.aboard;i++)g.sim(.05)
  assert.equal(g.aboard,1);assert.ok(!db.save.tips.op_lamp);assert.ok(g.hud.les.assisted>0)
  for(let i=0;i<6000;i++)g.sim(.05)
  assert.equal(g.aboard,1);assert.ok(!db.save.tips.op_lamp)
  for(let i=0;i<3;i++){nextLight(g);g.act(true)}
  assert.ok(db.save.tips.op_lamp);assert.equal(db.save.done.m13.stars,2)
})

// Simulate the title and result buttons, Game.fly, live input, HUD and mission generator.
// Replace only the meshes, audio device and WebGL, as in flightScene above.
export {IC,rng,OPS,db,MISSIONS,daily,V,PAD,PADH,setup,mockWind,cargoFlight,noop,Quaternion}
function cargoFlight(single=false) {
  const {g,input}=flightScene()
  input.single=single
  const q=realButtons(g,true), h=g.hud
  const effects={lights:0,disposed:0}
  g.buildSling=()=>({draw:noop,light:()=>effects.lights++,dispose:()=>effects.disposed++})
  h.full=noop;h.sky=noop;h.fade=on=>{h.root.inert=on}
  h.result=Hud.prototype.result
  h.menu.querySelectorAll=()=>[]
  g.scene.whenReadyAsync=async()=>{}
  let loading
  g.fly=m=>{loading=Game.prototype.fly.call(g,m)}
  g.toTitle=()=>{loading=Game.prototype.toTitle.call(g)}
  const tap=async a=>{
    assert.ok(h.menu.innerHTML.includes('data-a="'+a+'"'))
    h.acts[a]();await loading
  }
  return {g,h,input,q,effects,tap}
}
test('斷橋：v3 舊檔 → 首頁起飛 → 送電 → 架三節 → 校車過橋 → 回首頁',async t=>{
  setup()
  const old={v:3,money:878,done:Object.fromEntries(MISSIONS.slice(0,13).map(m=>[m.id,{stars:2,best:78}])),tips:{flown:1}}
  Object.assign(db.save,db.upgrade(old));delete db.save.cargo;delete db.save.cargoLast;delete db.save.signals
  assert.equal(db.save.money,878);assert.equal(db.save.done.m13.stars,2)
  const {g,h,input,q,effects,tap}=cargoFlight()
  g.title();assert.match(h.menu.innerHTML,/freightNext.*14/);await tap('go')
  for(const id of ['m14','m15']){
    assert.equal(g.mission.id,id);assert.equal(g.mode,'play');assert.equal(h.les.k,'rdir')
    assert.equal(g.act(true),false)
    let hits=0,paused=false,bus=false
    for(let i=0;i<60*330 && g.mode==='play';i++){
      input.keys.clear()
      const s=g.sling
      if(g.op==='rdir'){
        const a=s.bearing
        if(Math.abs(Math.cos(a))>.34)input.keys.add(Math.cos(a)>0?'arrowup':'arrowdown')
        if(Math.abs(Math.sin(a))>.34)input.keys.add(Math.sin(a)>0?'arrowright':'arrowleft')
      }
      if(i===180){
        g.pause(true);assert.equal(db.save.cargo[id].z,g.fl.pos.z)
        g.pause(false)
      }
      if(s.ready && Math.abs(s.offset)<.6 && Math.abs(s.angle)<.10){
        assert.ok(q['b-act'].classList.contains('tch'))
        q['b-act'].emit('pointerdown');hits++
        assert.equal(db.save.cargo[id].n,hits);assert.equal(g.act(true),false)
        if(id==='m15' && hits===1 && !paused){
          const copy=db.upgrade(JSON.parse(data.get('heli-rescue-test')))
          assert.equal(copy.cargo.m15.n,1); assert.equal(copy.cargo.m15.back,true)
          Object.assign(db.save,copy);g.title();await tap('go')
          assert.ok(g.sling.returning);assert.equal(g.aboard,1);paused=true
        }
      }
      g.sim(1/30)
      if(s.bridge && s.finale>7.3 && s.finale<7.5){assert.ok(s.busX>=42&&g.waves.sz<s.base.z);bus=true}
    }
    assert.equal(g.mode,'result',JSON.stringify([g.fl.pos,g.sling.target,g.op,g.sling.offset,hits]))
    assert.equal(hits,id==='m14'?1:3);assert.equal(db.save.tips.op_sling,1)
    assert.equal(db.save.cargo[id],undefined);assert.equal(db.save.done[id].stars,3)
    t.diagnostic(id+' '+g.elapsed.toFixed(1)+'s '+hits+' deliveries')
    if(id==='m14'){assert.equal(effects.lights,10);await tap('n')}else assert.ok(bus)
  }
  await tap('t');assert.equal(g.mode,'title');assert.equal(g.sling,null);assert.equal(effects.disposed,3)
  assert.equal(db.save.stat.flights,2);assert.ok(db.save.money>878);assert.equal(db.save.saved,0)
})
test('斷橋：閒置只牽引、按錯不解鎖、援助放下只有一星；晴天每日保留原題',async()=>{
  setup();delete db.save.cargo;delete db.save.cargoLast
  const {g}=cargoFlight();await g.play(MISSIONS[13])
  for(let i=0;i<2600;i++)g.sim(.05)
  assert.equal(g.aboard,0);assert.equal(g.mode,'play');assert.ok(g.aid)
  for(let i=0;i<200&&!g.sling.ready;i++)g.sim(.05)
  assert.ok(g.act(true));for(let i=0;i<195;i++)g.sim(.05)
  assert.equal(db.save.tips.op_sling,undefined);assert.equal(db.save.done.m14.stars,1)
  db.save.done.m8={stars:1,best:32}
  let k='2027-01-01';while(daily.planFor(k).weather!=='ridge')k=daily.addDays(k,1)
  assert.equal(daily.dailyMission(daily.planFor(k)).power,true)
  db.save.resume={key:k,n:1,s:{},valley:true};assert.equal(daily.planFor(k).power,false)
  db.save.resume=null;db.save.daily[k]={s:1,g:1,n:1,t:50,valley:true};assert.equal(daily.planFor(k).power,false)
})

test('單頁回歸：舊檔前三次代按不能在第四人洗成三星',async()=>{
  setup()
  Object.assign(db.save,db.upgrade({v:3,signals:{n:3,t:198},tips:{}}))
  const {g,screen}=flightScene();await g.play(MISSIONS[12])
  nextLight(g);g.act(true)
  assert.equal(screen.result.stars,2);assert.ok(screen.result.assisted)
  assert.equal(db.save.tips.op_lamp,1)
})
test('單頁回歸：選離開後淡出不再吞掉續飛或自動發獎',async()=>{
  setup();db.save.signals={n:3,t:15,assisted:false,lastAuto:false}
  const {g}=flightScene();realButtons(g,true);await g.play(MISSIONS[12])
  for(let i=0;i<1298;i++)g.sim(.05)
  g.pause(true);const before=db.save.money
  g.toTitle=()=>{}
  g.hud.acts.t();assert.equal(g.mode,'pause');g.hud.acts.yes()
  for(let i=0;i<6;i++)if(g.mode==='play')g.sim(.05)
  assert.equal(db.save.signals?.n,3);assert.equal(db.save.money,before);assert.equal(g.act(true),false)
})
test('單頁回歸：代按後新目標連續點偏或按早，均可再次求援，不算學會',async()=>{
  for(const early of [false,true]){
    setup();delete db.save.signals
    const {g}=flightScene();globalThis.innerWidth=450;globalThis.innerHeight=200;realButtons(g,true)
    await g.play(MISSIONS[12])
    for(let i=0;i<1600&&!g.aboard;i++)g.sim(.05)
    assert.equal(g.aboard,1)
    if(early)lampTouch(g,0)
    else{nextLight(g);for(let j=0;j<3;j++)lampTouch(g,50)}
    for(let i=0;i<1100;i++)g.sim(.05)
    assert.equal(g.aboard,2);assert.equal(db.save.tips.op_lamp,undefined)
  }
})
test('單頁回歸：第二根轉頭手指和上方安全區，不被重握成搖桿',()=>{
  setup();const {g,input}=flightScene();globalThis.innerWidth=480;globalThis.innerHeight=200
  input.host={querySelector:()=>true,appendChild:noop};input.regrip=Input.prototype.regrip
  input.pads=[{firstChild:element(),style:{},classList:element().classList,remove:noop}]
  input.lookId=1;input.topInset=20
  input.ptr.set(7,{x0:160,y0:90,x:310,y:90,side:''})
  input.down({pointerId:7,clientX:160,clientY:90});input.park()
  assert.equal(input.read().right,0);assert.equal(input.at('R'),null)
})

test('單頁回歸：夜搜標記避開探照燈，放索前後各測一種矮框',()=>{
  for(const width of [450,480]){
    setup()
    const {g}=flightScene();globalThis.innerWidth=width;globalThis.innerHeight=200
    const q=realButtons(g,true),h=g.hud
    g.mode='play';g.place(V(350,24,-320),0);g.goal('定位',()=>V(0,0,0))
    q['b-light'].classList.remove('off');q['b-ir'].classList.remove('off')
    if(width===480){g.winch.out=true;h.ret.box={left:190,right:290,top:60,bottom:160}}
    h.update(.01,g,20)
    assert.ok(Math.hypot(h.markerX-(width===480?156:228),h.markerY-38)>=56)
    assert.ok(q.mark.classList.contains('off'))
  }
})
test('單頁回歸：失敗重試保留燈號，明確重來才清本次援助，不動最佳星等',async()=>{
  setup();db.save.done.m13={best:55,stars:3};db.save.signals={n:2,t:48,assisted:true}
  const {g}=flightScene();realButtons(g,true)
  await g.play(MISSIONS[12])
  let load
  g.play=(...args)=>load=Game.prototype.play.apply(g,args)
  g.retry(true);await load
  assert.equal(g.aboard,2);assert.ok(db.save.signals.assisted)
  g.pause(true);g.hud.acts.s();assert.equal(g.aboard,2);g.hud.acts.yes();await load
  assert.equal(g.aboard,0);assert.equal(db.save.signals,undefined);assert.equal(db.save.done.m13.stars,3)
})
test('斷橋：最終交貨即鎖定時間，校車過橋時關頁重開不扣星也不重複發獎',async()=>{
  setup();delete db.save.cargo;delete db.save.cargoLast
  const {g}=cargoFlight()
  await g.play(MISSIONS[14]);g.sling.preview(false)
  const s=g.sling
  s.precise=2;s.corrected=true;s.angle=0;s.omega=0;s.approach=true
  g.fl.pos.x=s.target.x;g.tBase=214.8
  g.sim(.01);assert.ok(g.act(true))
  const t=g.elapsed,money=db.save.money,flights=db.save.stat.flights
  for(let i=0;i<115;i++)g.sim(.05)
  assert.ok(s.finale>4);g.pause(true)
  const copy=db.upgrade(JSON.parse(data.get('heli-rescue-test')))
  assert.equal(copy.cargo.m15.t,t);assert.equal(copy.money,money)
  Object.assign(db.save,copy);await g.play(MISSIONS[14])
  for(let i=0;i<225;i++)g.sim(.05)
  assert.equal(g.mode,'result');assert.equal(db.save.done.m15.best,t)
  assert.equal(db.save.done.m15.stars,3);assert.equal(db.save.stat.flights,flights+1)
})

test('斷橋：遠景、橋下和結算的浪脊橫跨河道，緩起伏，陡面後水位整片抬高',async()=>{
  setup();delete db.save.cargo
  const {g}=cargoFlight()
  await g.play(MISSIONS[14])
  const s=g.sling,b=s.base,w=g.waves
  s.preview(true)
  for(const at of [4.2,8.8,10]){
    for(let i=0;i<210 && s.finale<at && g.mode==='play';i++)g.sim(.05)
    assert.ok(Math.abs(s.finale-at)<.06)
    const crest=[],turns=[]
    for(let dx=-36;dx<=36;dx++){
      const x=b.x+dx,z=w.front(x),h=w.lift(x,z)-w.level
      assert.ok(h>.85*w.sh && h<1.15*w.sh)
      assert.ok(w.lift(x,z+9)-w.level<.08*h)
      assert.ok(w.lift(x,z-3*w.sw)-w.level>.5*h)
      crest.push(h)
      const [a,c,d]=crest.slice(-3)
      if((c-a)*(d-c)<0)turns.push(dx-1)
    }
    assert.ok(Math.max(...crest)-Math.min(...crest)<=.3*w.sh)
    assert.ok(turns.length>=2 && turns.every((x,i)=>!i || x-turns[i-1]>=2.5*w.sh))
    assert.equal(w.lift(b.x+55,w.front(b.x+55)),w.level)
  }
  g.clear()
})

test('斷橋：水霧貼著浪前，快慢兩趟都在車尾離橋後才撞八根橋墩',async()=>{
  for(const elapsed of [0,215]){
    setup();delete db.save.cargo
    const {g}=cargoFlight()
    await g.play(MISSIONS[14]);g.tBase=elapsed
    const s=g.sling,b=s.base,w=g.waves,hits=new Set(),spray=new Set()
    s.preview(true)
    g.fx.splash=(p,count,power,up,dx,dz)=>{
      assert.ok(dz>20)
      if(count===4){
        assert.ok(p.z>w.front(p.x) && Math.abs(p.y-w.lift(p.x,p.z))<.5 && up*power<4)
        spray.add(s.finale<7.8?'approach':'arrival')
        return
      }
      assert.ok(s.busX-5.7>36 && s.finale>8 && s.finale<9.5)
      assert.ok([12,36].includes(Math.abs(p.x-b.x)) && Math.abs(Math.abs(p.z-b.z)-2.8)<1e-5)
      assert.ok(Math.abs(w.front(p.x)-p.z)<4 && p.y>w.level+4)
      hits.add(p.x+','+p.z)
    }
    for(let i=0;i<180 && s.finale<8.8;i++)g.sim(.05)
    assert.ok(Math.abs(w.sz-b.z)<1)
    assert.ok(w.lift(b.x,w.front(b.x))>w.level+9)
    for(let i=0;i<18;i++)g.sim(.05)
    assert.equal(hits.size,8);assert.equal(spray.size,2)
    g.clear();assert.equal(w.channel,null)
  }
})

test('送電：山壁旁鏡頭留在地表上，亮燈截圖同時看得到屋頂與平台',async()=>{
  setup();delete db.save.cargo
  const {g}=cargoFlight()
  await g.play(MISSIONS[13])
  const s=g.sling,P=V(),T=V(),v=g.valley
  for(let z=-4;z<50;z+=2)for(let x=-39;x<22;x+=2){
    g.fl.pos.set(s.base.x+x,30.7,s.depot.z+z);s.camera(P,T)
    assert.ok(P.y>v.land.h(P.x,P.z)+2)
  }
  s.finale=4.2;s.camera(P,T)
  const f=T.subtract(P).normalize(),r=V(0,1,0).cross(f).normalize(),up=f.cross(r)
  for(const p of [s.base,v.toWorld(v.school.p)]){
    const d=p.subtract(P),h=d.dot(f)*Math.tan(.95/2)
    assert.ok(Math.abs(d.dot(up))<h*.9 && Math.abs(d.dot(r))<h*16/9*.9)
  }
})

test('吊貨已在槽內但還沒修正，按錯後仍能跟手指消擺並親自放下',async()=>{
  setup();delete db.save.cargo
  const {g,h,q,input}=cargoFlight()
  await g.play(MISSIONS[13])
  const s=g.sling
  s.approach=true;s.angle=.04;s.omega=.03
  g.fl.pos.x=s.target.x;g.fl.pos.z=s.target.z
  g.sim(.05);q['b-act'].emit('pointerdown')
  assert.equal(h.les.k,'rdir')
  assert.equal(db.save.tips.op_sling,undefined)
  input.keys.add('arrowleft');g.sim(.05)
  assert.equal(s.ready,false)
  input.keys.clear()
  for(let i=0;i<100&&!s.ready;i++){
    input.keys.clear();input.keys.add(Math.sin(s.bearing)>0?'arrowright':'arrowleft');g.sim(.05)
  }
  assert.equal(h.les.k,'act');assert.equal(g.aid,false)
  q['b-act'].emit('pointerdown');assert.equal(db.save.tips.op_sling,1)
})

test('送電對位、暫停切背景、回首頁續飛，不再平白多甩一次貨',async()=>{
  setup();delete db.save.cargo;db.save.done.m13={stars:2,best:50}
  const {g,input,tap}=cargoFlight()
  await g.play(MISSIONS[13]);g.sling.preview(false)
  input.keys.add('arrowleft')
  for(let i=0;i<120&&g.fl.pos.x-g.sling.target.x>1;i++)g.sim(.05)
  input.keys.clear()
  for(let i=0;i<300&&!g.sling.ready;i++)g.sim(.05)
  assert.ok(g.sling.ready)
  const omega=g.sling.omega
  g.pause(true);g.halt(true);g.halt(false);assert.equal(g.mode,'pause')
  await tap('t');await tap('yes');await tap('go')
  assert.ok(Math.abs(g.sling.omega-omega)<.01)
  assert.ok(g.sling.ready);assert.equal(g.act(true),true)
})

test('全破後交錯重飛兩關，重來、結算都能接回另一關未完成的橋段',async()=>{
  setup();delete db.save.cargo;delete db.save.signals
  for(const m of MISSIONS)db.save.done[m.id]={stars:3,best:50}
  const {g,h,tap}=cargoFlight()
  await g.play(MISSIONS[14]);g.sling.preview(false);g.pause(true);await tap('t');await tap('yes')
  await g.play(MISSIONS[13]);g.pause(true);g.halt(true);g.halt(false)
  let load
  g.play=(...args)=>load=Game.prototype.play.apply(g,args)
  h.acts.s();h.acts.yes();await load
  assert.equal(g.next().id,'m15')
  g.sling.preview(true);g.pause(true);g.pause(false)
  for(let i=0;i<165;i++)g.sim(.05)
  assert.equal(g.mode,'result');assert.equal(db.save.done.m14.stars,3)
  await tap('t');await tap('go')
  assert.equal(g.mission.id,'m15');assert.equal(g.aboard,2)
})
test('新關各進出五次還原樹木與資源，電站每日的操作面可落索',async t=>{
  setup();delete db.save.cargo
  const {NullEngine,Scene,Texture,Mats,Valley,HavokPlugin,PhysicsEngine}=await import('../.tmp/u/rescue.mjs')
  const hk=await (await import('@babylonjs/havok')).default({wasmBinary:readFileSync('node_modules/@babylonjs/havok/lib/esm/HavokPhysics.wasm')})
  const {g}=flightScene()
  document.removeEventListener??=noop
  if(globalThis.window)window.removeEventListener??=noop
  const engine=new NullEngine(),scene=new Scene(engine)
  const pe=new PhysicsEngine(V(0,-9.81,0),new HavokPlugin(true,hk))
  t.after(()=>{scene.dispose();pe.dispose();engine.dispose()})
  scene.getPhysicsEngine=()=>pe;scene.human=g.scene.human;g.scene=scene
  // 不畫圖、不解碼貼圖。保留 Babylon 節點、實際網格、材質快取及 Havok 碰撞。
  const mats=new Mats(scene,1), textures=new Map()
  mats.canvas=()=>new Texture(null,scene)
  mats.t=name=>{if(!textures.has(name))textures.set(name,mats.canvas());return textures.get(name)}
  const v=g.valley=new Valley(scene),bin=readFileSync('public/land/valley.bin')
  for(const _ of v.build(bin.buffer.slice(bin.byteOffset,bin.byteOffset+bin.byteLength),mats.t('foam'))){}
  // 不在鏡頭內的瀑布也共用最新的時間，換天候才重綁環境貼圖。
  const land=v.land,cam=V(),env={...g.env,cube:mats.t('night')},sea={nl:0}
  const bindings=[land.mat,land.tree,...land.falls.map(f=>f.s)]
  land.update(cam,env,sea,1,2)
  sea.nl=2;land.update(cam,env,sea,3,4)
  for(const mat of bindings)assert.deepEqual(mat._vectors4.uWet.asArray(),[4,env.w.rain,3,2])
  env.cube=mats.t('dusk');land.update(cam,env,sea,5,6)
  for(const mat of bindings)assert.equal(mat._textures.uEnv,env.cube)
  v.land.update=noop
  const trees=()=>v.land.trees.getVerticesData('position'), original=trees().slice()
  const counts=()=>[scene.meshes.length,scene.transformNodes.length,scene.materials.length,scene.textures.length,pe.getBodies().length,g.npcs.length,g.extra.length]
  for(const id of [13,14]){
    let baseline
    for(let i=0;i<=5;i++){
      await g.play(MISSIONS[id])
      const p=trees()
      let moved=0
      for(let j=0;j<p.length;j+=24){
        if(p[j]===original[j])continue
        moved++
        for(let k=j;k<j+24;k+=12){
          const h=p[k+7]-p[k+1]
          assert.ok(h*.625>Math.hypot(p[k]-p[k+3],p[k+2]-p[k+5]))
          assert.equal(p[k],p[k+6]);assert.equal(p[k+2],p[k+8])
        }
      }
      assert.ok(moved>0)
      const view=g.sling.view
      assert.ok(scene.getMeshByName('banks').isWorldMatrixFrozen)
      assert.ok(!view.cable.isWorldMatrixFrozen && !v.lake.isWorldMatrixFrozen)
      if(id===14 && !i){
        const m=view.pieces[1], parked=m.computeWorldMatrix(true).updateFlag
        g.sim(.05);scene.incrementRenderId()
        assert.equal(m.computeWorldMatrix().updateFlag,parked)
        g.sling.preview(false);g.sim(.05)
        assert.equal(m.position.x,g.sling.base.x)
        assert.equal(view.slot.position.x,g.sling.target.x)
      }
      g.sling.preview(true)
      for(let j=0;j<179;j++)g.sim(.05)
      assert.ok(!view.slot.isEnabled() && !view.cable.isEnabled())
      if(id===13)assert.ok(view.windows.isEnabled() && view.windows.isWorldMatrixFrozen)
      else assert.equal(view.bus.root.position.x,g.sling.base.x+g.sling.busX)
      if(id===14){
        // 浪後的木頭要翻轉，且不能在旋轉時改變長寬、或被留在浪前。
        const before=v.lm.slice()
        g.sim(.05)
        for(let o=0;o<13*16;o+=16){
          const x=v.lm[o+12]+VALLEY.x,z=v.lm[o+14]+VALLEY.z
          assert.ok(z<g.waves.front(x) && v.lm[o+13]>g.waves.level+4)
          assert.notEqual(v.lm[o+1],before[o+1])
          const size=j=>Math.hypot(...v.lm.subarray(o+j,o+j+3))
          assert.ok(Math.abs(size(0)-size(8))<1e-6 && Math.abs(size(4)-size(8))<1e-6)
        }
      }
      g.clear();assert.deepEqual(trees(),original)
      baseline??=counts();assert.deepEqual(counts(),baseline)
    }
    t.diagnostic(MISSIONS[id].id+' meshes/nodes/materials/textures/bodies/NPC/extra '+baseline)
  }
  db.save.done.m8=db.save.done.m14={stars:2,best:79}
  let key='2027-01-01'
  while(daily.planFor(key).weather!=='ridge')key=daily.addDays(key,1)
  const plan=daily.planFor(key),m=daily.dailyMission(plan),before=pe.getBodies().length
  assert.ok(m.power);g.mission=m;g.stage=1;g.checkpoint(1)
  assert.ok(db.save.resume.power && daily.planFor(key).power)
  m.run(g,true).next()
  assert.equal(g.victims.length,2)
  const p=g.victims[0].pos
  assert.ok(Math.abs(p.x+1909)<2 && Math.abs(p.z+1772)<2)
  const hit=()=>pe.raycast(p.add(V(0,2,0)),p.add(V(0,-2,0)))
  assert.ok(hit().hasHit);assert.ok(Math.abs(hit().hitPointWorld.y-9)<.01)
  g.clear();assert.equal(pe.getBodies().length,before);assert.ok(!hit().hasHit)
  g.addShip=Game.prototype.addShip
  g.ocean.setObj=noop
  g.fx.splashPS={reset:noop};g.fx.washPS={reset:noop,particleTexture:mats.t('foam')}
  g.env.light={direction:V(),diffuse:V()};g.env.sunCol=V()
  g.fire.add=()=>({});g.fire.remove=noop
  for (const id of [15,16]){
    let baseline
    for(let turn=0;turn<3;turn++){
      await g.play(MISSIONS[id])
      assert.ok(g.wash)
      g.sim(.033)
      if(id===16){
        assert.equal(g.wash.view.drifts.length,6)
        assert.ok(scene.getMeshByName('snowpack').getTotalVertices()>10000)
        assert.equal(scene.particleSystems.length,1)
      } else assert.equal(g.ships.filter(b=>!b.keep).length,2)
      g.wash.preview('finale');g.sim(.033)
      if(id===16 && !turn){
        const w=g.wash
        w.finale=8.7;g.sim(.033)
        // 重拍的大場面裡，屋脊、門口和三名獲救者都要留在鏡頭內。
        for(const n of w.view.people)assert.ok(n.h.root.isEnabled())
        for(const p of [w.sites[2],w.sites[2].add(V(0,7.7,0)),...w.view.people.map(n=>n.h.root.position)]){
          const q=p.subtract(g.cam.position)
          q.rotateByQuaternionToRef(g.cam.rotationQuaternion.conjugate(),q)
          const half=q.z*Math.tan(g.cam.fov*.5)
          assert.ok(Math.abs(q.x)<2*half && Math.abs(q.y)<half,JSON.stringify(q))
        }
        const {seaMap}=await import('../.tmp/u/rescue.mjs')
        let lines=0
        const ctx=new Proxy({canvas:{width:1800,height:800},createLinearGradient:()=>({addColorStop:noop}),
          lineTo(x,y){assert.ok(Number.isFinite(x+y));lines++}},{get:(o,k)=>o[k]??noop})
        for(const near of [false,true]){
          lines=0;seaMap(ctx,g,near)
          assert.ok(lines>200,'山谷等高線未畫出')
        }
      }
      g.clear()
      assert.equal(scene.particleSystems.length,0)
      assert.equal(pe.getBodies().length,before)
      baseline??=counts();assert.deepEqual(counts(),baseline)
    }
    t.diagnostic(MISSIONS[id].id+' meshes/nodes/materials/textures/bodies/NPC/extra '+baseline)
  }
  // 使用真實的風機實例、巡護船和碰撞體，驗證主線進出不累積資源。
  g.input.single=true
  const {RegisterThinInstanceMesh}=await import('../.tmp/u/rescue.mjs')
  RegisterThinInstanceMesh()
  engine.getCaps().instancedArrays=true
  g.zone=Game.prototype.zone
  scene.render=noop // 保留實際網格及碰撞，略過開場陰影預畫。
  Object.assign(g.env,{sea:{},strike:noop})
  let baseline
  for(let turn=0;turn<3;turn++){
    await g.play(MISSIONS[17])
    assert.equal(g.farm.blades.thinInstanceCount,12)
    assert.equal(g.ships.filter(s=>!s.keep).length,1)
    const tris=g.ships.reduce((sum,s)=>sum+s.meshes.reduce((n,m)=>n+m.getTotalIndices()/3*Math.max(1,m.thinInstanceCount||1),0),0)
    if(!turn)t.diagnostic('M18 farm + cutter triangles '+tris)
    assert.ok(tris>0 && tris<280000)
    g.clear()
    assert.equal(g.farm,null);assert.equal(g.zones.farm,undefined)
    assert.equal(pe.getBodies().length,before)
    baseline??=counts();assert.deepEqual(counts(),baseline)
  }
  const {Vector4,TransformNode}=await import('../.tmp/u/rescue.mjs')
  g.heli.root=new TransformNode('testHeli',scene)
  g.heli.root.rotationQuaternion=Quaternion.Identity()
  g.ocean.foam=Promise.resolve(mats.t('foam'))
  g.env.tone=new Vector4(1,1,0,0);g.env.flash=new Vector4()
  for(const level of [19,20]){
    let cleared
    for(let i=0;i<3;i++){
      await g.jumpEye(level,'dock')
      const plane=scene.getMeshByName('tanker')
      assert.ok(plane && scene.getMeshByName('hose') && scene.getMeshByName('probe'))
      assert.equal(!!scene.getMeshByName('spiral'),level===20)
      const tris=scene.meshes.filter(m=>m.isEnabled()).reduce((n,m)=>n+m.getTotalIndices()/3*Math.max(1,m.thinInstanceCount||1),0)
      if(!i)t.diagnostic('M'+level+' active scene triangles (without hero/ocean) '+tris)
      assert.ok(tris>0 && tris<280000)
      g.eye.finale=1;g.eye.full=true;g.eye.step(.05)
      assert.ok(!scene.getMeshByName('hose').isEnabled())
      g.clear()
      assert.equal(pe.getBodies().length,before)
      assert.equal(scene.getMeshByName('probe'),null)
      assert.ok(plane.isDisposed())
      cleared??=counts();assert.deepEqual(counts(),cleared)
    }
  }
})

test('光暈只傳變動前綴，停住不傳，燈熄滅再亮仍保留整份頂點',async t=>{
  const {NullEngine,Scene,Texture,Mats,Vector4,Fx}=await import('../.tmp/u/rescue.mjs')
  const engine=new NullEngine(),scene=new Scene(engine)
  t.after(()=>{scene.dispose();engine.dispose()})
  const mats=new Mats(scene,1)
  mats.canvas=()=>new Texture(null,scene)
  const env={w:{sunI:2,rain:0,exposure:1},time:0,amb:V(),sunCol:V(),flash:new Vector4(),tone:new Vector4()}
  const sea={wash:new Vector4(),spotP:new Vector4(),spotD:new Vector4(),spotC:V()}
  const fx=new Fx(scene,env,sea,0),cam={globalPosition:V()}
  const frame=()=>fx.update(1/60,cam,{heli:V(),up:V(),agl:42,rpm:1,heliVel:V(),spotAng:.4,spotPos:V(),spotPow:1,lens:0})
  const a=fx.addHalo([1,1,1],1,1),b=fx.addHalo([1,.5,0],1,2)
  a.p.set(1,2,3);b.p.set(4,5,6)
  const sent=[]
  engine.updateDynamicVertexBuffer=(_,data)=>sent.push(data.byteLength)
  frame();assert.deepEqual(sent.splice(0),[96,128,64])
  a.p.x=7;frame();frame();assert.deepEqual(sent.splice(0),[48])
  a.on=false;frame();assert.equal(fx.halo.subMeshes[0].indexCount,6)
  a.on=true;frame();assert.equal(fx.halo.subMeshes[0].indexCount,12)
  const p=fx.halo.getVerticesData('position')
  assert.equal(p.length,96*12);assert.equal(p[0],7);assert.equal(p[12],4)
})

export function mockTop(g){
  g.cutter=()=>({pos:V(),root:{rotationQuaternion:Quaternion.Identity()},deckY:()=>4,
    toWorld(p,o=V()){return p.addToRef(this.pos,o)},dispose:noop})
  const yaw=Math.PI+.6, farm=Object.assign(g.cutter(),{
    spin:[],ang:[],at:topLayout(),yaw,slots:[],root:{isEnabled:()=>true,rotationQuaternion:Quaternion.Identity()},
    reset(){this.spin=this.at.map((_,i)=>.55+i*7%5*.05);this.ang=this.at.map((_,i)=>i*1.3)},
    turn(dt){this.spin.forEach((s,i)=>this.ang[i]+=dt*s)},
    deck(i,x=0,z=-6.6){const a=this.at[i];return V(a.x+x*Math.cos(yaw)+z*Math.sin(yaw),84.52,a.z-x*Math.sin(yaw)+z*Math.cos(yaw))}
  })
  g.zone=()=>g.farm=farm
  g.fire.add=(p,size,k,smoke)=>{const f={p,size,k,smoke};g.fire.list.push(f);return f}
  g.fire.remove=f=>{g.fire.list=g.fire.list.filter(x=>x!==f)}
  Object.assign(g.env,{sea:{},sunCol:V(),strike:noop})
  return farm
}
function mockWind(g) {
  g.buildWash=()=>({draw:noop,dispose:noop,approach:noop,board:(_,name)=>g.take(name)})
}
function windFlight(){
  setup()
  const old={v:3,money:1234,done:Object.fromEntries(MISSIONS.slice(0,15).map(m=>[m.id,{stars:2,best:123}])),tips:{flown:1}}
  Object.assign(db.save,db.upgrade(old))
  delete db.save.cargoLast;delete db.save.cargo;delete db.save.wash;delete db.save.washLast
  const ctx=cargoFlight();mockWind(ctx.g);return ctx
}
function steerWind(g,op=g.hud.les.k,a=g.wash.bearing) {
  const k=g.input.keys;k.clear()
  if(op==='rdir'){
    if(Math.abs(Math.cos(a))>.36)k.add(Math.cos(a)>0?'arrowup':'arrowdown')
    if(Math.abs(Math.sin(a))>.36)k.add(Math.sin(a)>0?'arrowright':'arrowleft')
  } else if(op==='lup'||op==='ldown') k.add(op==='lup'?'w':'s')
}
test('旋翼：15關舊存檔 → 首頁 → 逐筏推送 → 雪地清門接人 → 日出 → 首頁',async t=>{
  const {g,h,tap}=windFlight()
  g.title();assert.match(h.menu.innerHTML,/freightNext.*16/)
  assert.equal(db.save.money,1234);assert.equal(db.save.done.m15.best,123)
  await tap('go')
  for(const id of ['m16','m17']){
    assert.equal(g.mission.id,id);assert.equal(g.mode,'play')
    let resumed=false, sunset=false
    for(let i=0;i<30*315&&g.mode==='play';i++){
      if(!g.cine_)assert.ok(g.goalNow)
      if(!resumed&&g.wash.n===1&&g.wash.cleared>.25){
        g.pause(true)
        const old=db.upgrade(JSON.parse(data.get('heli-rescue-test')))
        assert.equal(old.wash[id].x,g.fl.pos.x)
        const t=g.elapsed;Object.assign(db.save,old);g.title();await tap('go')
        assert.equal(g.aboard,1);assert.ok(Math.abs(g.elapsed-t)<.1)
        resumed=true
      }
      steerWind(g)
      g.sim(1/30)
      if(g.wash.finale>6)sunset=true
      if(g.aid)assert.fail(JSON.stringify([id,g.elapsed,g.op,g.wash.n,g.wash.phase,g.fl.pos,g.wash.target,g.wash.raft,g.wash.cleared]))
    }
    assert.equal(g.mode,'result');assert.ok(resumed&&sunset)
    assert.equal(db.save.tips.op_wash,1);assert.equal(db.save.wash[id],undefined)
    assert.equal(db.save.done[id].stars,3)
    t.diagnostic(id+' '+g.elapsed.toFixed(1)+'s')
    assert.ok(g.elapsed>=(id==='m16'?60:120)&&g.elapsed<=(id==='m16'?180:300))
    if(id==='m16')await tap('n')
  }
  assert.equal(db.save.saved,6);await tap('t');assert.equal(g.mode,'title');assert.equal(g.wash,null)
})
test('旋翼：空等、反向、低飛掀翻與教練援助都不授予學會',async()=>{
  const {g,h,tap,input}=windFlight()
  g.title();await tap('go')
  for(let i=0;i<430;i++)g.sim(.05)
  assert.equal(h.les.k,'ldown');assert.equal(g.aboard,0)
  input.keys.add('w');for(let i=0;i<25;i++)g.sim(.05)
  input.keys.clear();input.keys.add('s')
  for(let i=0;i<180&&!g.wash.roll;i++)g.sim(.05)
  assert.ok(g.wash.roll);assert.ok(!db.save.tips.op_wash)
  input.keys.clear()
  for(let i=0;i<1400;i++)g.sim(.05)
  assert.equal(g.aboard,0);assert.equal(h.les.k,'lup')
  input.keys.add('w');g.sim(.05);input.keys.clear()
  for(let i=0;i<1100&&!g.aboard;i++)g.sim(.05)
  assert.equal(g.aboard,1);assert.ok(!db.save.tips.op_wash);assert.equal(g.wash.stars,1)
})

test('旋翼：正式跳關入口的翻筏、接人和兩段結尾',async()=>{
  const {g,input}=windFlight()
  g.title()
  await g.jumpWash(16,'work')
  for(let i=0;i<38;i++)g.sim(1/30)
  input.keys.add('s')
  for(let i=0;i<150&&!g.wash.roll;i++)g.sim(1/30)
  input.keys.clear()
  assert.ok(g.wash.roll)
  await g.jumpWash(17,'pickup');g.sim(.033)
  assert.equal(g.wash.boarding,true)
  for(const id of [16,17]){
    await g.jumpWash(id,'finale')
    for(let i=0;i<370&&g.mode==='play';i++)g.sim(1/30)
    assert.equal(g.mode,'result')
  }
})

test('旋翼：看示範晚半秒推桿、放手，仍能完成兩關',async t=>{
  const {g,h,tap,input}=windFlight()
  g.title();await tap('go')
  for(const id of ['m16','m17']){
    const queue=[]
    for(let i=0;i<30*320 && g.mode==='play';i++){
      const tm=h.q.tm.style
      queue.push([h.les.k,Math.atan2(parseFloat(tm['--tx']),-parseFloat(tm['--ty']))])
      if(queue.length>15)steerWind(g,...queue.shift())
      g.sim(1/30)
      assert.ok(!g.aid,JSON.stringify([id,g.elapsed,g.op,g.wash.n,g.wash.phase,g.fl.pos,g.wash.target,g.wash.raft,g.wash.cleared]))
    }
    assert.equal(g.mode,'result',JSON.stringify([g.op,g.wash.n,g.fl.pos,g.wash.target,g.wash.raft]))
    t.diagnostic(id+' delayed '+g.elapsed.toFixed(1)+'s')
    input.keys.clear()
    if(id==='m16')await tap('n')
  }
})

test('每日：舊檔補章，七個出勤日不必連續，同日重飛只升金色，下組保留翼章',()=>{
  const {g,h}=windFlight()
  const old={v:3,done:db.save.done,daily:{legacy:{s:500,g:2,n:3,t:310}}}
  for(let i=0;i<6;i++)old.daily[daily.addDays('2026-12-03',i*3)]={s:500,g:1,n:3,t:330}
  Object.assign(db.save,db.upgrade(old))
  assert.equal(daily.flightBadges().stamps.length,6)
  const play=(key,n)=>{
    const p=daily.planFor(key)
    p.goals.forEach((q,i)=>q.ok=()=>i<n)
    h.dayResult=noop
    daily.dailyMission(p).finish(g,303)
  }
  play('2027-01-02',2);play('2027-01-02',3);play('2027-01-02',1)
  const b=daily.flightBadges()
  assert.equal(b.wings,1);assert.equal(b.stamps.length,7);assert.ok(b.stamps[6].gold)
  assert.match(h.badges(),/earned/);assert.doesNotMatch(h.badges(),/undefined/)
  play('2027-03-08',2)
  assert.equal(daily.flightBadges().wings,1);assert.equal(daily.flightBadges().stamps.length,1)
})
test('每日：貨輪失火加入東南錨地，舊題與當日續飛位置固定',()=>{
  const {g}=windFlight()
  const key=Array.from({length:90},(_,i)=>daily.addDays('2027-01-01',i)).find(k=>daily.planFor(k).ops.some(o=>o.id==='shipfire'))
  const first=daily.planFor(key)
  db.save.done.m16={stars:2,best:122}
  const p=daily.planFor(key),n=p.ops.findIndex(o=>o.id==='shipfire')+1
  assert.ok(p.anchorage);assert.deepEqual(daily.fromOf(p,n).asArray(),[395,0,-360])
  g.mission=daily.dailyMission(p);g.checkpoint(n);delete db.save.done.m16
  assert.ok(daily.planFor(key).anchorage)
  db.save.resume=null;db.save.done.m16={stars:3,best:90}
  db.save.daily[key]={s:500,g:2,n:4,t:330}
  assert.ok(!daily.planFor(key).anchorage)
  assert.deepEqual(daily.fromOf(first,n),daily.fromOf(daily.planFor(key),n))
})

test('風機頂端：17 關舊檔由首頁直飛，停機暫停、援助不代學、重啟後結算',async()=>{
  setup()
  const done=Object.fromEntries(MISSIONS.slice(0,17).map(m=>[m.id,{stars:3,best:99}]))
  Object.assign(db.save,db.upgrade({v:3,money:783,done,tips:{flown:1},daily:{},resume:{key:'2026-12-28',n:1,s:{}}}))
  const {g,h,tap,q}=cargoFlight(true),farm=mockTop(g)
  assert.equal(await g.rehearse(),false)
  assert.equal(g.farm,null)
  g.title();assert.match(h.menu.innerHTML,/18　風機頂端/)
  await tap('go')
  assert.equal(g.mission.id,'m18');assert.equal(db.save.money,783)
  assert.equal(db.save.done.m17.best,99);assert.equal(db.save.resume.key,'2026-12-28')
  const run=n=>{for(let i=0;i<n;i++)if(!g.pilot.pauseFrame(.05))g.sim(.05)}
  assert.equal(g.act(true),false)
  run(750)
  assert.ok(g.pilot.ready && !g.offshore.locked && !g.offshore.braking)
  assert.ok(!db.save.tips.op_navigate)
  q['b-act'].emit('pointerdown')
  run(40);assert.ok(g.cine_ && !g.winch.out && !db.save.tips.op_brake)
  const a=farm.ang.slice()
  g.pause(true);assert.equal(g.act(true),false);g.pause(false)
  assert.deepEqual(farm.ang,a)
  run(140);assert.ok(g.offshore.locked && db.save.tips.op_brake)
  assert.ok(farm.ang.every(x=>Math.abs(Math.cos(3*x)+1)<1e-6))
  assert.ok(farm.spin.every(x=>x===0))
  await g.jumpTop('start')
  g.input.keys.add('arrowdown')
  run(520);g.input.keys.clear()
  assert.ok(g.pilot.ready && g.pilot.used && !db.save.tips.op_navigate)
  delete db.save.tips.op_brake
  await g.jumpTop('brake')
  run(215);assert.ok(g.offshore.braking)
  run(660);assert.ok(g.offshore.locked && !g.aboard && !g.winch.out)
  assert.ok(!db.save.tips.op_brake)
  assert.ok(g.pilot.distance>80,'援助停機後應等待下一次輸入')
  await g.jumpTop('pickup');assert.ok(g.offshore.locked && !g.cine_)
  await g.jumpTop('return');assert.ok(g.offshore.returning && !g.cine_)
  run(75);assert.ok(g.env.w.rain>0 && g.fl.pos.y<14)
  await g.jumpTop('finale');assert.ok(g.cine_ && g.offshore.finale>0)
  run(160);assert.ok(farm.spin.every(x=>x>0))
  const visible=p=>{
    const v=p.subtract(g.cam.position)
    v.rotateByQuaternionToRef(g.cam.rotationQuaternion.conjugate(),v)
    const h=v.z*Math.tan(g.cam.fov/2)
    return Math.abs(v.x)<2*h && Math.abs(v.y)<h
  }
  assert.ok(visible(g.fl.pos) && visible(g.offshore.home))
  assert.ok(farm.at.filter(p=>visible(p.add(V(0,82,0)))).length>=6)
  run(45);assert.equal(g.mode,'result');assert.equal(g.aboard,2)
  await tap('t');assert.equal(g.offshore,null);assert.equal(g.fire.list.length,0)
})
test('每日：風機頂端沿用當天版本與位置，舊成績和續飛都不換題',async()=>{
  setup()
  db.save.daily={}
  let key='2027-01-01'
  while(daily.planFor(key).ops[0].id!=='turbine')key=daily.addDays(key,1)
  db.save.done.m18={stars:2,best:204}
  const plan=daily.planFor(key),n=plan.ops.findIndex(o=>o.id==='turbine')+1
  assert.ok(plan.offshore && daily.dailyMission(plan).offshore)
  assert.deepEqual(daily.fromOf(plan,n),topLayout()[11])
  const {g}=cargoFlight(true)
  mockTop(g)
  await g.play(daily.dailyMission(plan))
  let lock=false
  for(let i=0;i<2400 && !db.save.resume;i++){
    const a=g.pilot
    if(!a.hideRoute && (a.ready || !a.flying))a.tap()
    if(!a.pauseFrame(.05))g.sim(.05)
    if(g.offshore?.locked)lock=true
  }
  assert.ok(lock && g.aboard===2 && !g.offshore)
  assert.ok(db.save.resume.offshore && db.save.resume.key===key && db.save.resume.n===n)
  db.save.resume=null
  db.save.daily[key]={s:700,g:2,n:2,t:300}
  assert.ok(!daily.planFor(key).offshore)
  db.save.resume={key,n,s:{},offshore:true}
  assert.ok(daily.planFor(key).offshore)
  delete db.save.resume.offshore
  assert.ok(!daily.planFor(key).offshore)
})

test('空中加油：舊檔首頁、接管後停住、背景凍結、本人跟飛、援助不代學與返航',async()=>{
  setup()
  const done=Object.fromEntries(MISSIONS.slice(0,18).map(m=>[m.id,{stars:2,best:123}]))
  Object.assign(db.save,db.upgrade({v:3,money:702,done,tips:{flown:1},resume:{key:'2026-12-27',n:1,s:{}}}))
  const {g,h,tap,q}=cargoFlight(true)
  mockTop(g)
  const run=n=>{for(let i=0;i<n;i++)if(!g.pilot.pauseFrame(.05))g.sim(.05)}
  assert.equal(await g.rehearse(),false)
  assert.equal(g.eye,null)
  g.title();await tap('go')
  assert.equal(g.mission.id,'m19')
  assert.equal(db.save.money,702)
  assert.equal(g.act(true),false)
  g.pilot.tap();run(180)
  assert.ok(g.pilot.ready)
  q['b-act'].emit('pointerdown')
  run(95)
  assert.ok(g.eye.linked && !g.eye.full && !db.save.tips.op_refuel)
  assert.ok(g.fuel<g.fuelMax*.3)
  g.halt(true)
  const before=[g.time,g.fuel,g.eye.lead.z]
  for(let i=0;i<240;i++)g.frame()
  assert.deepEqual([g.time,g.fuel,g.eye.lead.z],before)
  g.halt(false);g.pilot.tap();run(330)
  assert.ok(g.eye.full && db.save.tips.op_refuel && g.fuel>.9*g.fuelMax)
  await g.jumpEye(19,'finale');run(235);assert.equal(g.mode,'result')
  await tap('t')
  assert.match(h.menu.innerHTML,/遠洋救援翼章/)
  assert.equal(g.eye,null);assert.equal(g.next().id,'m20')
  await tap('go')
  assert.equal(g.mission.id,'m20');assert.equal(db.save.resume.key,'2026-12-27')
  delete db.save.tips.op_refuel
  await g.jumpEye(20,'dock');run(230)
  assert.ok(g.eye.linked && g.pilot.used)
  run(500);assert.ok(!g.eye.full)
  g.pilot.tap();run(500)
  assert.ok(g.eye.full && !db.save.tips.op_refuel)
  await g.jumpEye(20,'eye');run(2);assert.equal(g.env.w.rain,0)
  assert.ok(g.cine_ && g.eye.reveal && g.pilot.hideRoute && !g.pilot.active)
  run(120);assert.ok(!g.cine_ && g.pilot.active && !g.pilot.hideRoute)
  await g.jumpEye(20,'wall');run(2);assert.ok(g.env.w.rain>.9)
  await g.jumpEye(20,'return');assert.equal(g.aboard,3)
  g.pads[0].p.copyFrom(PAD).y+=PADH // 測試場景原點的假機坪換成實際島嶼座標
  await g.jumpEye(20,'finale');run(160)
  assert.ok(g.cine_ && g.eye.finale>7 && g.pilot.hideRoute)
  assert.equal(g.eye.wallOpacity,0)
  const body=g.fl.pos.subtract(g.cam.position)
  body.rotateByQuaternionToRef(g.cam.rotationQuaternion.conjugate(),body)
  const span=2*body.z*Math.tan(g.cam.fov/2)
  assert.ok(span>0 && span<30 && Math.abs(body.x)<span*.65 && Math.abs(body.y)<span*.35)
  run(80);assert.equal(g.mode,'result')
  assert.equal(g.eye.wallOpacity,0);assert.equal(g.env.w.rain,0)
  for(let i=0;i<=40;i++){
    g.eye.finale=.01+i*.25
    const p=V()
    g.eye.camera(p,V())
    assert.ok(p.y-isleH(p.x,p.z)>3,'結尾鏡頭太靠近地形 '+p)
  }
  await tap('t');assert.equal(g.eye,null)
})

test('空中加油：沒學過導航也有出口，教練只帶到傘套，跟飛可暫停重看示範',async()=>{
  setup()
  const {g,tap}=cargoFlight(true);mockTop(g)
  await g.jumpEye(19)
  const run=n=>{for(let i=0;i<n;i++)if(!g.pilot.pauseFrame(.05))g.sim(.05)}
  run(110);assert.ok(g.pilot.demo && !g.pilot.used)
  run(150);assert.ok(g.pilot.used && g.pilot.ready)
  run(400);assert.ok(!g.eye.linked && !db.save.tips.op_navigate)
  g.pilot.tap();run(8);g.pilot.tap();run(25)
  assert.ok(g.eye.linked && g.pilot.flying)
  g.pause(true);await tap('q');run(2)
  assert.ok(g.pilot.demo && !g.pilot.flying && !db.save.tips.op_refuel)
  run(650)
  assert.ok(g.eye.full && !db.save.tips.op_refuel && !g.aboard)
})

test('風眼出勤：舊日不換題，跟飛加滿後重開保留地點、油量及救援進度',async()=>{
  setup()
  db.save.done.m20={stars:3,best:214}
  let key='2026-05-01'
  for(let i=0;i<30 && !daily.planFor(key).eye;i++)key=daily.addDays(key,1)
  assert.ok(daily.planFor(key).eye)
  db.save.daily[key]={s:110,g:1,n:2,t:50}
  assert.ok(!daily.planFor(key).eye)
  delete db.save.daily[key]
  const {g}=cargoFlight(true);mockTop(g)
  const m=daily.dailyMission(daily.planFor(key))
  await g.play(m)
  g.eye.misses=1;g.pilot.used=true
  for(let i=0;i<1800 && !g.eye.full;i++){
    if(i%10===0)g.pilot.tap()
    if(!g.pilot.pauseFrame(.05))g.sim(.05)
  }
  assert.equal(db.save.resume.key,key)
  assert.ok(db.save.resume.eye && db.save.resume.s.fuel>.99)
  delete db.save.done.m20
  assert.ok(daily.planFor(key).eye)
  const fresh=daily.dailyMission(daily.planFor(key))
  let load
  g.play=(...args)=>load=Game.prototype.play.apply(g,args)
  g.resume(fresh);await load
  assert.ok(g.eye.full && !g.eye.linked && g.fuel>.99*g.fuelMax)
  assert.equal(g.pilot.task,'lower');assert.equal(g.aboard,0)
  assert.ok(g.pilot.used && g.eye.misses===1)
  assert.equal(daily.planFor(key).goals[2].ok(g),false)
  for(let i=0;i<1800 && db.save.resume.n<2;i++){
    if(i%10===0)g.pilot.tap()
    if(!g.pilot.pauseFrame(.05))g.sim(.05)
  }
  assert.equal(db.save.resume.n,2)
  g.resume(fresh);await load
  assert.equal(g.aboard,1)
  assert.equal(g.victims.filter(v=>v.state==='wait').length,2)
  assert.equal(g.eye.misses,1)
})

test('單桿急救要放手，持續推錯獲援助也不寫學會',async()=>{
  setup()
  const {g,input}=cargoFlight(true)
  g.zone=()=>({toWorld:p=>p.add(V(-900,0,-500))})
  await g.play(MISSIONS[6],1)
  const p=g.patient, run=n=>{for(let i=0;i<n;i++)g.sim(.05)}
  const read=input.read.bind(input)
  let fwd=1
  input.read=()=>({...read(),fwd})
  p.vf=true
  run(100)
  assert.ok(g.pilot.demo && p.vf && !p.steady && !g.pilot.used)
  fwd=0;run(80)
  assert.equal(p.shocks,1);assert.ok(!g.pilot.used)
  fwd=1;p.vf=true;run(285)
  assert.equal(p.shocks,2);assert.ok(g.pilot.used && !db.save.tips.op_release)
})

test('單桿燈號在兩次閃光之間不可作答，下一輪會再開放',async()=>{
  setup()
  const {g}=cargoFlight(true)
  await g.play(MISSIONS[12])
  const run=n=>{for(let i=0;i<n;i++)g.sim(.05)}
  run(20);assert.ok(g.action.ready())
  run(90);assert.ok(!g.action.ready() && !g.act(true))
  run(40);assert.ok(g.action.ready())
  g.pilot.tap()
  run(320)
  assert.ok(g.pilot.approach && !g.pilot.used && !g.aboard,'導航操作不可縮短首次回燈的等待')
})

test('結尾只留三個操作，下一關接續主線，不跳去每日出勤',async()=>{
  setup()
  const {g,h,tap}=cargoFlight(true);mockTop(g)
  await g.jumpEye(19,'finale')
  for(let i=0;i<250 && g.mode!=='result';i++)g.sim(.05)
  assert.equal(g.mode,'result')
  assert.deepEqual(Object.keys(h.acts).sort(),['a','n','t'])
  await tap('n')
  assert.equal(g.mission.id,'m20')
})

test('高解析貼圖每格最多 512 KiB，壓縮與一般格式都上傳到最小一層',async()=>{
  const {upload}=await import('../.tmp/u/rescue.mjs')
  const old=globalThis.requestAnimationFrame
  try{
    for(const format of [37496,0]){
      const levels=[2048,1024,512,256,128,64,32,16,8,4,2,1].map(w=>[w,w,new Uint8Array(format?Math.ceil(w/4)**2*16:w*w*4)])
      const rows=levels.map(()=>0)
      let frame=0,allocated=0
      globalThis.requestAnimationFrame=fn=>{frame=0;fn()}
      const put=(_,i,x,y,w,h,...args)=>{
        const part=args.at(-1)
        assert.equal(y,rows[i])
        assert.equal(w,levels[i][0])
        assert.equal(part.buffer,levels[i][2].buffer)
        assert.equal(part.byteOffset,y/w*levels[i][2].length)
        assert.equal(part.length,h/w*levels[i][2].length)
        rows[i]+=h
        frame+=part.length
        assert.ok(frame<=524288)
      }
      const gl={texStorage2D:(_,n)=>{allocated++;assert.equal(n,levels.length)},[format?'compressedTexSubImage2D':'texSubImage2D']:put}
      await upload({_hardwareTexture:{},getEngine:()=>({_gl:gl,_bindTextureDirectly:noop,_unpackFlipY:noop})},format,levels)
      assert.equal(allocated,1)
      assert.deepEqual(rows,levels.map(l=>l[1]))
    }
  }finally{globalThis.requestAnimationFrame=old}
})

test('風機頂端：關頁後從已停機、已救一人繼續，保留每日出勤與援助記號',async()=>{
  setup()
  const resume={key:'2026-12-27',n:1,s:{}}
  Object.assign(db.save,db.upgrade({v:3,resume}))
  const {g}=cargoFlight(true)
  mockTop(g)
  await g.jumpTop('pickup')
  g.pilot.used=true
  for(let i=0;i<980 && !g.aboard;i++){
    if(i%12===0)g.pilot.tap()
    if(!g.pilot.pauseFrame(.05))g.sim(.05)
  }
  assert.equal(db.save.flights.m18.n,2)
  const copy=JSON.parse(JSON.stringify(db.save))
  Object.assign(db.save,db.upgrade(copy))
  const next=cargoFlight(true)
  mockTop(next.g)
  next.g.title();await next.tap('go')
  const b=next.g
  assert.ok(b.offshore.locked && b.pilot.used)
  assert.equal(b.aboard,1)
  assert.equal(b.victims.filter(v=>v.state==='wait').length,1)
  assert.equal(b.pilot.task,'lower')
  assert.deepEqual(db.save.resume,resume)
  Object.assign(db.save,db.upgrade({v:3}))
})

test('提交後只回收過期候選，未來版與主檔保留',()=>isolatedSave(async d=>{
  const old='heli-rescue-pending-expired',future='heli-rescue-pending-future'
  data.set(old,JSON.stringify({rev:0,id:'expired',save:{money:2}}))
  data.set(future,JSON.stringify({rev:7,id:'future',save:{money:3}}))
  d.save.money=455
  assert.equal(await d.store(),true)
  assert.equal(data.has(old),false)
  assert.equal(data.has(future),true)
  assert.equal(JSON.parse(data.get(key)).money,455)
}))

test('風暴進場保留三層雲牆，同一路段返航漸淡，到基地全部停畫',async t=>{
  setup()
  const {g}=cargoFlight(true);mockTop(g)
  await g.jumpEye(20,'start')
  const {EyeView,NullEngine,Scene,Mats,Texture,TransformNode}=await import('../.tmp/u/rescue.mjs')
  const engine=new NullEngine(),scene=new Scene(engine)
  t.after(()=>{scene.dispose();engine.dispose()})
  new Mats(scene,1).t=()=>new Texture(null,scene)
  g.eye.view=new EyeView({...g,scene,heli:{root:new TransformNode('heli',scene)},
    fx:{addHalo:()=>({p:V(),c:[]}),removeHalo:noop}},true)
  const banks=scene.meshes.filter(m=>m.name==='spiral')
  assert.equal(banks.length,3)
  g.eye.step(.01)
  const mat=banks[0].material
  assert.equal(mat._floats.wallOpacity,1)
  g.eye.returning=g.eye.full=true
  g.eye.step(.01)
  assert.ok(mat._floats.wallOpacity>0 && mat._floats.wallOpacity<1)
  assert.ok(banks.every(m=>m.isEnabled() && m.material===mat))
  g.fl.pos.copyFrom(PAD);g.eye.step(.01)
  assert.equal(mat._floats.wallOpacity,0)
  assert.ok(banks.every(m=>!m.isEnabled()))
  g.eye.dispose()
})

test('風眼雲牆頂點與片段介面對應，泡沫與天空檔存在',()=>{
  const src=read('src/ships/eye.ts')
  const [v,f]=['wallVertex','wallFragment'].map(name=>src.split('const '+name+'=\x60')[1].split('\x60')[0])
  assert.doesNotMatch(f,/\b(modelMatrix|viewProjection|position|uv)\b/)
  for(const [decl] of f.matchAll(/varying vec[234] \w+;/g))assert.ok(v.includes(decl))
  for(const f of ['foam.webp','sky_clear.ktx2','sky_gold.ktx2'])assert.ok(readFileSync('public/tex/'+f).length)
  const steps=JSON.parse(read('tools/oldlevel_steps.json')).do
  const shots=steps.filter(([op])=>op==='shot')
  assert.ok(shots.length>=10 && shots.length<=16)
  for(const [op,code] of steps)if(op==='js')new Function(code)
})
