import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DirectionalLight,Texture} from 'three'
import {get,install,layout} from './offline-ui.mjs'

const noop=()=>{}
// Only the visible HUD feeds the player. Keep a one-second delay between seeing
// a cue and reacting. Steer by the orange stick arrow, including when offscreen.
function player(run) {
  const canvas=get('c'), stick=get('stick'), arrow=stick.querySelector('u')
  const seen=new Set()
  const button=id=>{
    const b=get(id), r=b.getBoundingClientRect(), pos={pointerId:2,clientX:r.left+r.width/2,clientY:r.top+r.height/2}
    b.emit('pointerdown',pos);assert.ok(b.classList.contains('dn'))
    canvas.emit('pointerup',pos);assert.ok(!b.classList.contains('dn'))
  }
  let drag=false,wrong=false
  return function observe(second) {
    const hand=get('hand'),aim=arrow.style.opacity==='1'?parseFloat(arrow.style.transform.slice(7)):null
    const mark=get('mark').style.opacity==='1'
    const pos=hand.style.transform?.match(/-?\d+/g)?.map(Number)
    const tap=hand.classList.contains('on') && hand.classList.contains('tap')
    const hot=id=>get(id).classList.contains('hot')
    const shown=id=>tap && pos && get(id).getBoundingClientRect().contains(...pos)
    const finish=get('card').classList.contains('on') && get('card').innerHTML.includes('id="fin"')
    if(hand.classList.contains('on')&&hand.classList.contains('drag')){
      const [sx,sy]=stick.style.transform.match(/-?\d+(?:\.\d+)?/g).map(Number)
      assert.ok(Math.hypot(pos[0]-sx,pos[1]-sy)<8)
      seen.add('move')
    }
    if(shown('skill'))seen.add('rally')
    if(shown('act'))seen.add(get('act').dataset.k)
    const call=shown('skill') || (run===10 || seen.has('rally')) && hot('skill')
    if(shown('skill'))assert.ok(hot('skill'),'skill hand on unlit button')
    const action=get('act').dataset.k
    const act=shown('act') || (run===10 || seen.has(action)) && hot('act') && ['lift','dodge'].includes(action)
    const turn=second===5+run || second===85+run*2
    const angle=(aim??0)+(turn?1.9:0)
    const [x,y]=stick.style.transform.match(/-?\d+(?:\.\d+)?/g).map(Number)
    return ()=>{
      if(finish){
        if(run!==10)for(const op of ['move','rally','lift'])assert.ok(seen.has(op),'no hand for '+op)
        get('fin').onclick();return
      }
      if(second===1)button('skill') // too early
      else if(call && !wrong){button('act');wrong=true} // wrong button once
      else if(call || act)button(call?'skill':'act')
      const move=mark && aim!==null && !call && !act
      if(move){
        if(!drag)canvas.emit('pointerdown',{clientX:x,clientY:y})
        canvas.emit('pointermove',{clientX:x+54*Math.sin(angle),clientY:y-54*Math.cos(angle)})
      } else if(drag)canvas.emit('pointerup')
      drag=move
    }
  }
}

export async function exercise({Game,Actor,K,Missions,Plants,Props,save,nextTrek,ground,loadSave,bigZ}) {
  const data=new Map(), key='rex-rising-v1'
  localStorage.getItem=k=>data.get(k)??null
  localStorage.setItem=(k,v)=>data.set(k,v)
  data.set(key,JSON.stringify({done:true,cp:13,far:false,best:810}))
  loadSave();assert.equal(nextTrek(),13)
  const start=JSON.stringify({...save,far:true,h:{...save.h,amber:17}})
  console.log('old migration save unlock OK')
  const tex=()=>new Texture(),plants=new Plants(tex(),tex(),tex(),null)
  await plants.build(1)
  const props=new Props(tex(),tex(),tex())
  assert.ok(plants.trees.length && props.rocks.length)
  plants.update=props.update=noop // visibility/mesh uploads only
  const effects=new Proxy({bombs:[],rifts:[],light:new DirectionalLight()},{get:(o,k)=>o[k]??noop})
  const hip={}
  for(const kind of ['rex','juv','baby','croc']){
    const b=readFileSync('public/dino/'+K[kind].asset+'.bin')
    hip[kind]=JSON.parse(b.subarray(4,4+b.readUInt32LE())).meta.hip
  }
  const originalRandom=Math.random
  for(let run=0;run<=12;run++){
    const replay=run===10
    if(!replay){data.clear();data.set(key,start)}
    loadSave()
    assert.equal(nextTrek(),replay?null:14)
    assert.equal(save.cp,replay?14:13)
    assert.equal(!!save.tut.rally,replay)
    let seed=73+run*313
    Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
    install()
    if(run%3===1)layout(620,268,0,20,0,8)
    if(run%3===2)layout(568,320)
    for(const k of Object.values(plants.kinds))k.alive.fill(1)
    const g=new Game(get('c'),'mid')
    g.cam.aspect=innerWidth/innerHeight
    Object.assign(g,{plants,props,sky:effects,fx:effects,weather:effects,volcano:effects,flock:effects,audio:effects,
      trail:effects,hop3:effects,arrive:()=>null})
    g.terrain.update=noop
    // Rig and meshes are presentation-only. Use the shipping movement, AI, collision and water code.
    g.spawn=function(kind,S,x,z,yaw){
      const d={asset:{meta:{hip:hip[kind]}},mat:{userData:{uHit:{value:0},uHero:{value:0}}},
        mesh:{},fur:[],setLod:noop,retire:noop}
      const obj=Object.assign(Object.create(Actor.prototype),{g,kind,k:K[kind],S,x,z,yaw,wantYaw:yaw,
        solid:kind!=='croc',state:'idle',t:0,data:{},target:{},stun:0,kx:0,kz:0,yv:0,strikeT:-1,roarT:-1,hurtT:0,sw:0,d,
        rig:{update(){this.y=obj.floor(obj.x,obj.z)},place:noop,roll:{v:0},pose:new Proxy({},{get:(o,k)=>o[k]??0}),
          mouth:v=>v.set(obj.x+Math.sin(obj.yaw)*obj.front,obj.rig.y+3,obj.z+Math.cos(obj.yaw)*obj.front)},
        swim:kind==='croc'?{y:0,roll:0,update:noop}:null})
      obj.place(x,z,yaw);g.actors.push(obj);return obj
    }
    const m=new Missions(g),observe=player(run),counts=[],crossed=new Set()
    let finished=false,click=noop,bank=1,wet=0,baby,checked=false
    m.onEnd=()=>{finished=true}
    m.onFail=()=>{throw Error('mission failed')}
    const set=localStorage.setItem
    let blocked=false, retried=false
    if(run===0)localStorage.setItem=(k,v)=>{
      if(!retried && k===key && JSON.parse(v).reunion){blocked=true;throw Error('quota')}
      set(k,v)
    }
    // Replace the story or leave while the actual end-of-mission claim is waiting.
    let release
    if(run>=11){
      const down=g.putDown.bind(g)
      g.putDown=()=>{
        const baby=down()
        Object.defineProperty(navigator,'locks',{configurable:true,value:{
          request(name,fn){assert.equal(name,key);return new Promise(resolve=>release=()=>resolve(fn()))}
        }})
        return baby
      }
    }
    const done=m.run(14), p=g.player, hz=30, nest=[p.x,p.z]
    let frame=0
    for(;frame<420*hz&&!finished;frame++){
      if(frame%hz===0){click();click=observe(frame/hz)}
      g.update(1/hz)
      await Promise.resolve();await Promise.resolve();await Promise.resolve()
      if(release){
        delete navigator.locks
        if(run===11)data.set(key,JSON.stringify({cp:1,restart:Date.now()}))
        else {m.halt();finished=true}
        release();release=null
        await new Promise(resolve=>setImmediate(resolve))
        assert.ok(!get('card').classList.contains('on'))
        assert.ok(!JSON.parse(data.get(key)).reunion && !save.h.relic.shell)
        assert.equal(counts.at(-1),3)
        assert.ok(finished)
        break
      }
      if(g.held)baby=g.held
      if(g.coach.skillAs==='rally'&&g.objective?.a)assert.equal(!!p.data.skillGlow,g.objective.a.dist(p)<=14)
      if(get('card').classList.contains('on')&&get('card').innerHTML.includes('id="retrySave"')){
        assert.ok(blocked&&!save.reunion&&counts.at(-1)===3&&!save.h.relic.shell)
        if(!retried){retried=true;get('retrySave').onclick()}
      } else if(get('card').classList.contains('on')){
        assert.ok(baby&&!g.held&&!baby.ghost&&Math.hypot(baby.x-nest[0],baby.z-nest[1])<12.1)
        checked=true
      }
      const pips=get('pips').innerHTML
      if(pips){
        const n=(pips.match(/class="on"/g)??[]).length
        if(counts.at(-1)!==n)counts.push(n)
      }
      // Instrumentation only. Count a crossing once the opposite bank is reached.
      const dz=p.z-bigZ(p.x)
      if(p.afloat)wet|=dz<0?1:2
      if(wet===3 && !p.afloat && dz*bank < -20){bank=-bank;crossed.add(counts.at(-1));wet=0}
      if(frame===3*hz&&!replay)assert.ok(!save.tut.rally && counts.at(-1)===0)
      assert.ok(!p.dead && Number.isFinite(p.x) && !g.coach.helped.size)
    }
    assert.ok(finished,'stalled '+JSON.stringify([run,counts,p.x,p.z,g.coach.op,get('stick').querySelector('u').style]))
    if(run>=11){
      assert.ok(!checked);await done
      console.log(run===11?'replaced story':'cancelled reunion','no award or victory card OK')
      continue
    }
    if(run===0)assert.ok(blocked&&retried)
    localStorage.setItem=set
    assert.ok(checked);m.halt();await done
    assert.deepEqual(counts,[0,1,2,3,4])
    assert.deepEqual([...crossed],[0,1,2,3])
    assert.ok(ground(p.x,p.z)>0 && save.tut.rally && save.tut.lift)
    loadSave()
    assert.ok(save.cp===14 && save.reunion && nextTrek()===null && save.best===810 && save.h.amber===17)
    assert.equal(save.h.relic.shell,1)
    console.log(replay?'replay':'first '+(run+1),'OK',(frame/hz).toFixed(1),'s',counts.join('→'),'4 crossings, shell=1')
  }
  Math.random=originalRandom
}
