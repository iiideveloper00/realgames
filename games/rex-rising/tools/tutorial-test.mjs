import { install, get, writes, checkLayout } from './offline-ui.mjs'
import { PerspectiveCamera,Vector3 } from 'three'
import { build } from 'vite'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

// Use the production classes with inert DOM/audio boundaries. Never construct a renderer.
const result=await build({configFile:false,logLevel:'error',
  plugins:[{name:'offline',enforce:'pre',transform(code,id){
    if(!id.replaceAll('\\','/').endsWith('/game/game.ts'))return
    const start=code.indexOf('this.r = new THREE.WebGLRenderer'),end=code.indexOf('this.input = new Input(canvas)',start)
    assert.ok(start>0&&end>start)
    return code.slice(0,start)+'this.r = {domElement:canvas,info:{}} as any; '+code.slice(end)
  },resolveId(id){if(id.endsWith('offline'))return 'offline'},load(id){
    if(id==='offline')return [
      'game/coach','game/game','game/save','game/brains','game/trek','game/hunt',
      'game/missions','game/input','game/actor','core/audio','ui/hud','ui/map','world/terrain','world/plants','world/props','world/south'
    ].map(name=>'export * from "/src/'+name+'.ts"').join('\n')
  }}],build:{write:false,minify:false,lib:{entry:'offline',formats:['es']},
    rolldownOptions:{output:{codeSplitting:false}}}})
const src=(result[0]??result).output.find(x=>x.type==='chunk').code
const noop=()=>{}
install()
const el=document.body
globalThis.fetch=async url=>new Response(readFileSync('public/'+url))
Object.defineProperty(globalThis,'localStorage',{value:{getItem:()=>null,setItem:noop}})
try {
  const lib=await import('data:text/javascript,'+encodeURIComponent(src))
  const {Coach,Game,save,Input,Hud,Audio_,GOALS}=lib
  const input=new Input(el), p={data:{},x:0,z:0,S:1,run:7,sp:0,strikeT:-1}
  const g={playing:true,stage:'adult',time:1,cy:0,input,player:p,bug:{},skillCd:0,
    hud:{skippable:noop,point:noop,keep:noop,hush:noop,soft:noop,pop:noop,base:[112,310]},
    perfectWindow:()=>true,unqueue:noop,slow:noop,weak:()=>null,liftable:[]}
  const c=g.coach=new Coach(g)
  function tick(n=1){for(let i=0;i<n;i++)c.update(0.05)}
  function reset(){c.reset();input.reset();save.tut={};g.ctx='bite';g.hot=false;p.data.skillGlow=false;g.focus=g.held=g.eatable=null;g.eatLab='';g.objective={x:0,z:50}}
  reset()
  tick(6)
  input.my=-1
  tick(24)
  assert.equal(c.hand.how,'drag')
  assert.equal(c.hand.dy,-50)
  assert.ok(!c.done('move'))
  input.my=0
  let replay=0
  const hide=c.hand.hide.bind(c.hand)
  c.hand.hide=(...args)=>{if(c.hand.on)replay++;hide(...args)}
  tick(440)
  assert.ok(replay>0 && c.hand.on && !c.done('move'))
  console.log('wrong direction + 20 second replay OK')
  for(const [op,ctx,skill] of [['pounce','pounce'],['dodge','dodge'],['dash','dash'],['fish','bite'],['roar','bite',true],['counter','bite',true],['drive','bite',true]]){
    reset();g.ctx=ctx;g.hot=true
    if(op==='dash')g.held={}
    if(op==='fish'){g.eatLab='咬';g.eatable={}}
    if(skill)p.data.skillGlow=true
    if(op==='counter')g.focus={state:'roaroff',dist:()=>12}
    if(op==='drive')c.skillAs='drive'
    tick(10)
    assert.equal(c.op,op)
    assert.ok(c.hand.on)
    input[skill?'act':'skill']=true
    assert.ok(c.waiting(0.05))
    assert.equal(c.known(op),false)
    input[skill?'skill':'act']=true
    assert.ok(!c.waiting(0.05))
    assert.ok(!c.known(op),'must resolve before learning')
    console.log(op,'first window OK')
  }
  for (const op of ['call','pile','taunt','sniff','rally']) {
    reset()
    g.stage=op==='sniff'?'baby':'adult'
    if(op!=='sniff')c.skillAs=op
    p.data.skillGlow=true
    tick(10)
    assert.equal(c.op,op)
    assert.ok(c.hand.on && get('skill').getBoundingClientRect().contains(c.hand.x,c.hand.y))
    c.touch({act:true});c.touch({act:true});tick(1)
    assert.ok(c.hand.on && !c.known(op))
    for(let i=0;i<850;i++){if(i%40===0)c.touch({act:true});tick()}
    assert.ok(c.carry(op)&&input.skill)
    c.learn(op)
    assert.ok(!c.known(op))
    console.log(op,'skill position + uncredited help OK')
  }
  reset()
  input.keys.add('KeyW');input.keys.add('ControlLeft');input.poll()
  assert.equal(input.my,0.35)
  input.keys.clear();input.poll()
  let biteCount=0
  Game.prototype.resolve.call(g,{data:{trick:true},zone:()=>0,onBite:()=>{biteCount++}})
  assert.equal(biteCount,0)
  assert.ok(!c.known('pounce'))
  console.log('keyboard sneak and first pounce gate OK')
  c.reach=24; tick(15)
  assert.equal(c.op,'sneak');assert.equal(c.hand.dy,-24)
  for(let i=0;i<30;i++)c.sneak(0.05,i%8!==0)
  assert.equal(c.known('sneak'),false)
  for(let i=0;i<12;i++)c.sneak(0.05,true)
  assert.equal(c.known('sneak'),true)
  console.log('short push + sustained sneak OK')
  reset(); g.focus={state:'roaroff',dist:()=>40,x:0,z:40}
  tick(12);assert.equal(c.op,'move')
  g.focus.dist=()=>12;tick(6);assert.equal(c.op,'counter')
  console.log('out-of-range counter OK')
  reset()
  const target={stun:0,rig:{roll:{v:0}},x:6,z:0,kx:0,kz:0,target:{},S:1,zone:()=> 'side',knock:noop}
  Object.assign(p,{target:{},stop:noop,to:()=>0,rig:{mouth:()=>({x:0,y:0,z:0})}})
  Object.assign(g,{releaseBite:Game.prototype.releaseBite,invuln:0,hud:{...g.hud,ctx:noop,push:noop},fx:{dust:noop,spark:noop},stats:{pushes:0},addShake:noop,
    latch:{t:target,n:0,left:1,side:1}})
  for(let i=0;i<450;i++)Game.prototype.thrashing.call(g,0.05,false)
  assert.ok(g.latch && !c.known('shake'))
  for(let i=0;i<3;i++)Game.prototype.thrashing.call(g,0.05,true)
  assert.ok(!g.latch && c.known('shake'))
  console.log('shake waits for three hits OK')
  g.grap={v:0.45,pull:0.15,tap:0,t:target,ax:1,az:0,left:4.5,gap:6,done:ok=>assert.ok(ok)}
  const contest={...g.grap}
  target.dead=true
  Game.prototype.pushing.call(g,0.05,false)
  assert.ok(!c.known('push'))
  target.dead=false;g.grap=contest
  for(let i=0;i<450;i++)Game.prototype.pushing.call(g,0.05,false)
  assert.ok(g.grap && !c.known('push'))
  for(let i=0;i<10 && g.grap;i++)Game.prototype.pushing.call(g,0.05,true)
  assert.ok(!g.grap && c.known('push'))
  console.log('grapple waits for winning taps OK')
  reset()
  g.nook={in:true}
  el.emit('pointerdown')
  input.reset();el.emit('pointerup');tick(20)
  assert.ok(c.known('stay'))
  reset()
  el.emit('pointerdown');el.emit('pointercancel')
  tick(50)
  assert.ok(!c.known('stay') && c.hand.how==='tap')
  el.emit('pointerdown');el.emit('pointerup');tick(20)
  assert.ok(c.known('stay'))
  console.log('cancelled stick cannot teach stay OK')
  g.nook=null
  reset()
  const hatch=new Game(get('c'),'mid')
  Object.assign(hatch,{playing:true,lock:true,cine:noop,player:p})
  hatch.coach.ask={op:'hatch',v:new Vector3(0,0,-3)}
  for(let i=0;i<850;i++){
    hatch.coach.update(.05)
    if(i%40===10){
      const {x,y}=hatch.coach.hand
      get('c').emit('pointerdown',{clientX:x,clientY:y})
      get('c').emit('pointermove',{clientX:x+38,clientY:y})
      get('c').emit('pointerup')
      assert.ok(!hatch.input.take().act)
    }
  }
  assert.ok(hatch.tapped && hatch.coach.carry('hatch') && !hatch.coach.known('hatch'))
  hatch.coach.reset()
  assert.ok(!hatch.coach.done('hatch'))
  console.log('interactive hatch rescue + retry OK')
  reset()
  c.skillAs='rally';p.data.skillGlow=true;tick(5)
  input.stick={x:120,y:220,dx:0,dy:-1}
  for(let i=0;i<1200;i++)assert.ok(c.waiting(.05))
  assert.ok(!c.done('rally')&&!input.skill)
  console.log('60s stick alone cannot trigger rally OK')
  reset()
  g.ctx='dash';g.held={};g.acting=true;tick(10)
  assert.notEqual(c.op,'dash')
  g.acting=false;tick(2);assert.ok(c.hand.on && c.op==='dash')
  console.log('dash waits for lift recovery OK')
  reset()
  const live=new Game(get('c'),'mid')
  const actor=(kind,S,x,z,yaw)=>Object.assign(Object.create(lib.Actor.prototype),{kind,k:lib.K[kind],S,x,z,yaw,
    g:live,sp:0,state:'idle',strikeT:-1,data:{},target:{},rig:{roll:{v:0}}})
  Object.assign(live,{stage:'adult',playing:true,fx:{bombs:[],dust:noop,p:noop},audio:{play:noop},
    props:{logs:[],egg:()=>({m:{position:new Vector3()}})},spawn(...args){const a=actor(...args);this.actors.push(a);return a}})
  const hero=live.player=actor('rex',1,0,0,0)
  live.objective={x:0,z:80};live.coach.op='move';live.coach.helped.add('move')
  live.input.stick={x:0,y:0,dx:1,dy:0}
  live.control(.03)
  assert.ok(hero.wantYaw< -1 && !live.coach.done('move'))
  console.log('player retakes steering OK')
  live.input.reset();live.coach.reset()
  const attack=new lib.Danger(live.scene,'circle',0,0,0,5,Math.PI,.9)
  live.hazards.add(attack)
  live.control(.03);live.coach.update(.03)
  assert.ok(!live.coach.waiting(.03))
  attack.update(.39);live.input.act=true;live.control(.03);attack.update(.03);live.coach.update(.03)
  assert.ok(hero.leap&&!live.coach.waiting(.03)&&!live.coach.known('dodge'))
  assert.ok(!live.coach.hand.on)
  hero.leap=null;live.coach.reset()
  console.log('early dodge at .51s never freezes in the air OK')
  attack.update(.02);live.control(.03);live.coach.update(.03)
  assert.ok(live.coach.waiting(.03))
  const now=live.time
  live.redraw=true
  live.projectMarker(live.objective)
  const oldX=live.hud.mx
  const width=innerWidth
  globalThis.innerWidth=568
  live.cam.aspect=innerWidth/innerHeight
  live.cam.updateProjectionMatrix()
  live.hud.inset()
  assert.equal(live.update(.03),false)
  assert.equal(live.time,now);assert.notEqual(live.hud.mx,oldX)
  globalThis.innerWidth=width
  live.cam.aspect=width/innerHeight;live.cam.updateProjectionMatrix();live.hud.inset()
  console.log('frozen frame reprojects marker without ticking OK')
  live.input.act=true;live.control(.03)
  assert.equal(live.stats.perfect,1);assert.ok(live.coach.known('dodge'))
  live.hazards.clear();attack.end();hero.leap=null
  console.log('real danger waits at perfect dodge timing OK')
  const anky=actor('anky',1,0,10,1)
  anky.stop=noop
  const club=lib.clubber({hp:5,dmg:.1})
  club(anky,.03);club(anky,.03)
  assert.notEqual(anky.wantYaw,anky.yaw)
  assert.ok(anky.data.onRoar())
  club(anky,.03);assert.equal(anky.wantYaw,anky.yaw)
  anky.state='wind';assert.equal(anky.data.onRoar(),false)
  console.log('roar visibly interrupts armored turn OK')
  live.stage='juv';hero.S=.5;hero.sp=4;hero.yaw=0
  const prey=live.spawn('raptor',.24,0,6,0)
  prey.data.trick=true;prey.onBite=()=>null
  live.input.stick={x:0,y:0,dx:0,dy:-1}
  live.control(.03);live.coach.update(.03)
  assert.ok(live.coach.waiting(.03))
  live.input.stick.dy=1;live.input.act=true
  assert.ok(!live.coach.waiting(.03));live.control(.03)
  assert.ok(hero.leap && hero.data.pt===prey && !live.coach.known('pounce'))
  console.log('reverse stick during first pounce retains target OK')
  live.actors=[];live.input.reset();live.coach.reset();live.stage='adult';hero.S=1;hero.leap=null
  const hunts=new lib.Hunts({g:live,clearEggs:noop,goal:noop,at:noop})
  void hunts.guard();live.tick(3)
  const raider=live.actors[0]
  raider.x=32;raider.z=0
  assert.equal(live.roarWave(hero,34),0)
  raider.x=29;assert.equal(live.roarWave(hero,34),1)
  assert.equal(live.roarWave(hero,34),0)
  console.log('guard roar counts only a new retreat OK')
  let finished=false
  const giant=live.spawn('titan',1,20,0,0)
  lib.titan({allies:[],onDown:()=>finished=true})(giant,.03)
  live.actors.find(a=>a.data.finish).data.finish()
  assert.ok(finished)
  console.log('phone giant finish callback OK')
  live.actors=[];hunts.spec=lib.free('meadow');void hunts.stalk()
  const limp=live.actors.at(-1)
  limp.x=0;limp.z=4;limp.yaw=0
  assert.equal(live.pick(9,1,0),null)
  assert.equal(live.worth(limp),0)
  assert.equal(limp.onBite(),null)
  const surface=get('c')
  surface.emit('pointerdown',{clientX:0,clientY:0})
  for(const px of [24,32,33,40]){
    surface.emit('pointermove',{clientX:px,clientY:0})
    live.input.poll();live.hud.joy(live.input.stick)
    const knob=parseFloat(get('stick').firstElementChild.style.transform.slice(10))
    assert.equal(knob<parseFloat(get('stick').style['--soft']),live.input.mx<lib.SNEAK)
  }
  live.coach.learn('sneak')
  assert.equal(live.pick(9,1,0),limp)
  assert.equal(live.worth(limp),1)
  console.log('stalk target gate and real touch-to-ring threshold OK')
  let fired=0
  const paused={paused:true,coach:c,timers:[{t:0.1,f:()=>fired++}],waits:[],scale:1,time:0,calm:0}
  for(let i=0;i<600;i++)Game.prototype.update.call(paused,0.05)
  assert.equal(fired,0)
  paused.paused=false
  for(let i=0;i<3;i++)Game.prototype.update.call(paused,0.05)
  assert.equal(fired,1)
  console.log('paused game timers OK')
  const hud=Object.assign(Object.create(Hud.prototype),{pn:-1})
  hud.pips(1,3);const n=writes
  for(let i=0;i<120;i++)hud.pips(1,3)
  assert.equal(writes,n)
  hud.pips(2,3);assert.equal(writes,n+1)
  console.log('unchanged pips skip DOM OK')
  const parent={add:noop}
  const ring=new lib.Danger(parent,'circle',0,0,0,4,Math.PI,2)
  ring.update(1);ring.end();ring.end()
  const next=new lib.Danger(parent,'circle',3,4,0,8,Math.PI,3,0xabcdef)
  const concurrent=new lib.Danger(parent,'circle',0,0,0,3,Math.PI,1)
  assert.equal(ring.m,next.m)
  assert.notEqual(next.m,concurrent.m)
  assert.equal(next.u.uC.value.getHex(),0xabcdef)
  assert.equal(next.u.uT.value,0)
  assert.equal(next.left,3)
  next.end(); concurrent.end()
  console.log('danger geometry reuse + independent timers OK')
  const audio=new Audio_()
  let decoded=0
  globalThis.OfflineAudioContext=class {async decodeAudioData(){decoded++;return {}}}
  globalThis.fetch=async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(1)})
  await audio.load(noop)
  assert.ok(decoded>0 && decoded===audio.names.length && !audio.ctx)
  console.log('short SFX predecode OK')
  assert.equal(Object.keys(GOALS).length,9)
  const css=readFileSync('src/ui/style.css','utf8')
  for(const rule of ['button{box-sizing:border-box;min-width:56px;min-height:56px','row input{height:56px','pointer-events:none','width:56px;height:56px;opacity:0','safe-area-inset-bottom'])assert.ok(css.includes(rule))
  checkLayout(lib,new PerspectiveCamera(60,2,.1,500),new Vector3())
  for(const file of ['missions','trek','hunt']){
    const ts=readFileSync('src/game/'+file+'.ts','utf8')
    for(const m of ts.matchAll(/\.say\(['`_]([^'`_]+)/g))assert.ok([...m[1].replace(/\$\{[^}]+\}/g,'小岩')].length<=8,m[1])
  }
  console.log('captions OK')
  // Two real module instances share only in-memory storage. Start both results
  // before either tab can see the other award.
  globalThis.fetch=async url=>new Response(readFileSync('public/'+url))
  const data=new Map()
  localStorage.getItem=k=>data.get(k)??null
  localStorage.setItem=(k,v)=>data.set(k,v)
  const saveBuild=await build({configFile:false,logLevel:'error',build:{write:false,lib:{entry:'src/game/save.ts',formats:['es']}}})
  const other=await import('data:text/javascript,'+encodeURIComponent((saveBuild[0]??saveBuild).output[0].code))
  lib.loadSave();save.h.relic.shell=5;save.h.fam.age=11
  const names=save.h.fam.names.slice()
  lib.putSave();other.loadSave()
  const fish=new lib.Hunts({g:{stats:live.stats,hud:live.hud,audio:{play:noop},wait:noop,until:noop}})
  fish.spec={...lib.free('coast'),goal:'fish'}
  fish.runId='fish-1';fish.keep(3);other.loadSave()
  const peer=await import('data:text/javascript,'+encodeURIComponent(src)+'#peer')
  peer.loadSave()
  const duplicate=new peer.Hunts({g:fish.g,halt:noop})
  duplicate.home=()=>new Promise(()=>{})
  assert.ok(duplicate.resume())
  const queue=[]
  Object.defineProperty(navigator,'locks',{configurable:true,value:{
    request(key,f){assert.equal(key,lib.SAVE);return new Promise(resolve=>queue.push(()=>resolve(f())))}
  }})
  const race=Promise.all([other.claimReunion(),fish.result()])
  assert.equal(queue.length,2)
  assert.equal(JSON.parse(data.get(lib.SAVE)).h.relic.shell,5)
  queue.shift()();queue.shift()();await race
  assert.equal(queue.length,0)
  delete navigator.locks
  lib.loadSave()
  assert.equal(save.h.relic.shell,7)
  assert.ok(save.reunion)
  assert.ok(get('card').innerHTML.includes('孩子離巢了') && names.every(n=>get('card').innerHTML.includes(n)))
  for(const line of get('card').innerHTML.split(/<[^>]+>/))assert.ok([...line].length<=8,line)
  const count=save.h.n, age=save.h.fam.age
  peer.save.vm=.6;peer.putSave()
  duplicate.keep(3)
  assert.equal(peer.save.h.cur,null)
  await duplicate.result()
  lib.loadSave()
  assert.equal(save.h.n,count);assert.equal(save.h.fam.age,age);assert.equal(save.h.relic.shell,7)
  console.log('same hunt checkpoint cannot claim twice OK')
  console.log('concurrent real hunt + reunion and visible departure card OK')
  await (await import('./reunion.mjs')).exercise(lib)
} catch(e) {
  const row=Number(e.stack?.match(/:(\d+):\d+\)?\n/)?.[1])
  console.error(src.split('\n')[row-1]?.slice(0,140))
  console.error(e.message.slice(0,350),e.stack?.split('\n').filter(s=>!s.includes('data:')).slice(-6))
  process.exitCode=1
}
