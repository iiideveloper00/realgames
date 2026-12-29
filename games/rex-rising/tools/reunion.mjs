import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DirectionalLight,Texture} from 'three'
import {get,install,layout,button,hit,cardTap} from './offline-ui.mjs'

const noop=()=>{}
// Only the visible HUD feeds the player. Keep a one-second delay between seeing
// a cue and reacting. Steer by the orange stick arrow, including when offscreen.
function player(run) {
  const canvas=get('c'), stick=get('stick'), arrow=stick.querySelector('u')
  const seen=new Set()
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
      const dx=parseFloat(hand.style['--dx']),dy=parseFloat(hand.style['--dy'])
      if(aim!==null)assert.ok(Math.cos(aim-Math.atan2(dx,-dy))>.96,'hand points away from arrow')
      seen.add('move')
    }
    const action=get('act').dataset.k
    if(shown('act'))seen.add(action==='duo'?'rally':action)
    const call=action==='duo' && hot('act')
    const act=hot('act') && ['lift','dodge','dash'].includes(action)
    const turn=second===5+run || second===85+run*2
    const angle=(aim??0)+(turn?1.9:0)
    const [x,y]=stick.style.transform.match(/-?\d+(?:\.\d+)?/g).map(Number)
    return ()=>{
      if(finish){
        if(run!==10)for(const op of ['move','rally','lift'])assert.ok(seen.has(op),'no hand for '+op)
        cardTap('fin');return
      }
      if((call||act)&&hot('act'))button('act')
      const move=mark && aim!==null && !call && !act
      if(move){
        if(!drag){assert.ok(hit(x,y)===canvas);hit(x,y).emit('pointerdown',{clientX:x,clientY:y})}
        canvas.emit('pointermove',{clientX:x+54*Math.sin(angle),clientY:y-54*Math.cos(angle)})
      } else if(drag)canvas.emit('pointerup')
      drag=move
    }
  }
}

export async function exercise({ICON,Game,Fx,Actor,K,Missions,Plants,Props,save,nextTrek,ground,loadSave,bigZ,daily}) {
  const data=new Map(), key='rex-rising-v1'
  localStorage.getItem=k=>data.get(k)??null
  localStorage.setItem=(k,v)=>data.set(k,v)
  localStorage.removeItem=k=>data.delete(k)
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
  for(const kind of ['rex','juv','baby','croc','trike']){
    const b=readFileSync('public/dino/'+K[kind].asset+'.bin')
    hip[kind]=JSON.parse(b.subarray(4,4+b.readUInt32LE())).meta.hip
  }
  const originalRandom=Math.random
  for(let run=-1;run<=24;run++){
    const replay=run===10
    if(!replay){data.clear();data.set(key,start)}
    loadSave()
    assert.equal(nextTrek(),replay?15:14)
    assert.equal(save.cp,replay?14:13)
    assert.equal(!!save.tut.rally,replay)
    let seed=73+run*313
    Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
    install()
    if(run%3===1)layout(620,268,0,20,0,8)
    if(run%3===2)layout(568,320)
    for(const k of Object.values(plants.kinds))k.alive.fill(1)
    if(run>=23)layout(...(run===23?[522,320]:[915,412,12,12]))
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
        rig:{braceRoll:0,update(){this.y=obj.floor(obj.x,obj.z)},place:noop,roll:{v:0},pose:new Proxy({},{get:(o,k)=>o[k]??0}),
          mouth:v=>v.set(obj.x+Math.sin(obj.yaw)*obj.front,obj.rig.y+3,obj.z+Math.cos(obj.yaw)*obj.front)},
        swim:kind==='croc'?{y:0,roll:0,update:noop}:null})
      obj.place(x,z,yaw);g.actors.push(obj);return obj
    }
    const m=new Missions(g)
    const advance=async frames=>{
      for(let i=0;i<frames;i++){
        g.update(1/30)
        await Promise.resolve();await Promise.resolve();await Promise.resolve()
      }
    }
    if(run>=23){
      const check = (await import('./clash-test.mjs')).clashTest(g,K,Fx,ground)
      data.clear()
      data.set(key,JSON.stringify({...JSON.parse(start),cp:15,reunion:true,tut:{'echo:step':9}}))
      loadSave()
      assert.equal(nextTrek(),16)
      assert.ok(Array.from({length:120},(_,i)=>daily(new Date(2026,11,29+i))).some(s=>s.area==='caldera'))
      const {ribs=0,horn=0}=save.h.relic
      let home=false,task=m.run(nextTrek())
      m.onEnd=()=>{home=true;m.title(true,true)}
      m.onFail=()=>assert.fail('crown setup')
      await advance(3)
      const canvas=get('c'),[x,y]=g.hud.base
      const down=()=>canvas.emit('pointerdown',{clientX:x,clientY:y})
      const push=(dx,dy)=>canvas.emit('pointermove',{clientX:x+dx,clientY:y+dy})
      assert.ok(g.coach.hand.on&&hit(g.coach.hand.x,g.coach.hand.y)===get('act'))
      down();push(0,50);await advance(80)
      assert.equal(g.crown.run.step,0);assert.ok(!save.tut.brace)
      if(run===24){
        await advance(290)
        assert.equal(g.crown.run.step,0,'no takeover during continuous touch')
        canvas.emit('pointerup');await advance(340)
        assert.equal(g.crown.run.step,0,'replay before rescue')
        await advance(360)
        assert.equal(save.crown[16].skips,1);assert.ok(!save.tut.brace)
      }
      canvas.emit('pointerup')
      let resume=0
      for(const cp of [16,17]){
        let last='',reactions=0,frames=0
        const seen=new Set()
        down()
        while(!g.hud.carded && frames++<12000){
          const c=g.crown
          if(c){
            check(c,frames)
            if(!seen.has(c.scene)){canvas.emit('pointerup');down()}
            if(!seen.has(c.scene))console.log('stage',c.scene,g.player.x,g.player.z,ground(g.player.x,g.player.z).toFixed(2),ground(c.rival.x,c.rival.z).toFixed(2))
            seen.add(c.scene)
            const state=c.scene+c.phase+c.side
            if(last!==state){reactions=run===23?12:25;last=state}
            if(--reactions===0){
              const a=get('stick').querySelector('u')
              if(c.active){
                const angle=-parseFloat(a.style.transform.slice(7))
                assert.ok(Math.abs(angle-(c.phase==='dodge'?-c.side*Math.PI/2:0))<.03)
                if (run===24 || c.phase==='dodge') push(-52*Math.sin(angle),-52*Math.cos(angle))
                else button('act')
              }else push(0,0)
            }
            if(c.active&&resume===cp-16&&c.run.step===(cp===16?4:16)){
              g.paused=true;const hold=c.held;await advance(90);assert.equal(c.held,hold);g.paused=false
              canvas.emit('pointerup');m.halt();await task;loadSave()
              assert.equal(save.crown[cp].step,c.run.step);assert.equal(nextTrek(),cp)
              assert.equal(save.h.amber,17);assert.equal(save.best,810)
              resume++;task=m.run(cp);await advance(3);last='';down()
            }
          }
          await advance(1)
        }
        canvas.emit('pointerup')
        assert.ok(g.hud.carded&&get('fin'),'crown timeout '+[cp,g.crown?.phase,g.crown?.run.step])
        if(cp===17){
          const loser=g.crown.rival, winner=g.player
          assert.ok(winner.z-loser.z>15)
          await advance(30)
          const height=a=>a.d.bones.head.getWorldPosition(a.d.position.clone()).y
          console.log('ridge head/ground',height(winner),winner.rig.y,height(loser),loser.rig.y)
          assert.ok(height(winner)>height(loser)+1.5,'winner holds head higher after roar')
        }
        assert.deepEqual([...seen],cp===16?['prey']:['herd','leader','ridge'])
        assert.ok(save.tut.brace && (cp===16||save.tut.sidestep))
        assert.equal(save.tut['crown:'+cp],run===24&&cp===16?1:3)
        assert.equal(nextTrek(),cp+1)
        console.log('crown',innerWidth,cp,Math.round(frames/30),'s',save.tut['crown:'+cp],'stars')
        cardTap(cp===16?'nextCrown':'fin');await advance(6)
      }
      check(null)
      assert.ok(home&&!g.crown&&!g.playing&&!get('hud').querySelector('#passClash'))
      loadSave();assert.equal(nextTrek(),18);assert.equal(resume,2)
      assert.equal(save.h.relic.ribs,ribs+1);assert.equal(save.h.relic.horn,horn+1)
      save.crown={17:{step:24,clean:0,skips:1}}
      task=m.run(17);await advance(4);down()
      const write=localStorage.setItem
      if(run===24)localStorage.setItem=()=>{throw Error('quota')}
      for(let i=0;i<260&&!g.hud.carded;i++){
        const c=g.crown
        push(0,-52)
        await advance(1)
      }
      if(run===24){
        localStorage.setItem=write
        assert.equal(save.crown[17].step,24)
        g.paused=true;g.coach.demo('push')
        assert.ok(g.coach.hand.on&&g.coach.hand.how==='tap')
        g.paused=false;cardTap('retrySave');await advance(180)
      }
      assert.ok(g.hud.carded);canvas.emit('pointerup');cardTap('fin');await advance(3)
      loadSave()
      assert.equal(save.h.relic.horn,horn+1);assert.equal(save.tut['crown:17'],3)
      if(run===23){
        // Follow the large dodge button.
        delete save.tut.sidestep
        task=m.run(17);await advance(28)
        button('act');await advance(14)
        await advance(16)
        assert.equal(g.crown.phase,'impact','first dodge must accept a single tap')
        m.halt();await task
        // Leave during the success animation, before the next drag is available.
        task=m.run(16);await advance(3);down();push(g.crown.side*48,0);await advance(52)
        push(0,-48);await advance(18);canvas.emit('pointerup')
        assert.equal(g.crown.phase,'impact')
        m.title(true,true);await task;loadSave()
        assert.equal(save.crown?.[16]?.step,1,'return during impact must preserve the successful push')
        // A partial checkpoint must not kick the player home on the first correct push.
        save.crown[16]={step:1}
        task=m.run(16);await advance(3);assert.equal(g.crown.run.step,1)
        down();push(g.crown.side*48,0);await advance(61);push(0,-48);await advance(18)
        canvas.emit('pointerup');m.title(true,true);await task;loadSave()
        assert.equal(save.crown[16].step,2)
        console.log('first dodge follows hand, mid-impact return resumes at next push OK')
        const resources=()=>{
          let objects=0
          const textures=new Set()
          for(const root of [g.scene,g.fx.group])root.traverse(o=>{
            objects++
            for(const v of Object.values(o.material??{}))if(v?.isTexture)textures.add(v)
          })
          return {objects,textures:textures.size,actors:g.actors.length}
        }
        await advance(3)
        const homeCount=resources()
        for(let i=0;i<5;i++)for(const [cp,step] of [[16,2],[17,0],[17,5],[17,13]]){
          save.crown[cp]={step,clean:0,skips:0}
          task=m.run(cp);await advance(8)
          assert.ok(g.crown)
          m.title(true,true);await task;await advance(3)
          assert.deepEqual(resources(),homeCount)
          assert.ok(!g.crown&&!g.fx.bombs.length&&!g.fx.rifts.length&&!get('hud').querySelector('#passClash'))
        }
        console.log('5 returns from each crown scene OK',homeCount)
      }
      await (await import('./bay-test.mjs')).bayTest({g,m,advance,save,nextTrek,loadSave,run,daily})
      continue
    }
    if(run===-1){ // Real hatch mission with CPU-only actor doubles.
      data.clear();loadSave()
      const crack=props.crackEgg.bind(props),taps=[]
      props.crackEgg=(egg,n,v)=>{taps.push(n);crack(egg,n,v)}
      m.title()
      const mom=g.actors.find(a=>a.name==='mom')
      const first=m.run(0,true)
      assert.equal(g.actors.find(a=>a.name==='mom')===mom,true)
      await advance(45)
      const tap=async()=>{
        const hand=g.coach.hand
        assert.ok(hand.on && hand.how==='tap')
        const canvas=hit(hand.x,hand.y)
        assert.ok(canvas===get('c'))
        canvas.emit('pointerdown',{clientX:hand.x,clientY:hand.y})
        canvas.emit('pointerup');await advance(15)
      }
      await tap();assert.deepEqual(taps,[0,3]);assert.ok(!save.hatched&&g.coach.known('hatch'))
      m.halt();await first
      const again=m.run(0);await advance(40)
      await advance(60);await tap();await advance(330)
      assert.deepEqual(taps,[0,3,0,3])
      assert.ok(save.hatched&&g.coach.known('hatch')&&!g.lock&&!g.cine&&g.objective)
      m.halt();await again;loadSave();assert.ok(save.hatched)
      data.clear();loadSave();m.title()
      const idle=m.run(0,true)
      await advance(1800)
      assert.ok(save.hatched && !g.coach.known('hatch') && !g.coach.done('move') && g.coach.op==='move' && !g.returning,'idle 60s stops after hatching')
      m.halt();await idle
      props.crackEgg=crack
      console.log('real hatch: reuse title, one tap, restart, cinematic + save OK')
      continue
    }
    if(run>=13){
      data.clear();data.set(key,JSON.stringify({...JSON.parse(start),cp:14,reunion:true}))
      loadSave();assert.equal(nextTrek(),15)
      const rows=['BR','RBB','BRRB'], demos=[],answers=[]
      const spawn=g.spawn
      g.spawn=function(...args){
        const a=spawn.apply(this,args)
        for(const [method,key] of [['strike','B'],['roar','R']]){
          const perform=a[method]
          a[method]=function(...args){
            if(a.kind==='juv')demos.push(key)
            else answers.push(key)
            return perform.apply(this,args)
          }
        }
        return a
      }
      let needDemo=true,task=m.run(15), right=0, attempted=0, finished=0, resumed=false
      m.onEnd=()=>finished++
      m.onFail=()=>{throw Error('echo mission error')}
      const waitFor=async(test,limit=300)=>{
        for(let i=0;i<limit;i++){if(test())return;await advance(1)}
        assert.fail('echo timeout '+[run,right,attempted,g.echo?.cue,g.coach.op])
      }
      const hot=()=>get('act').classList.contains('hot')?'act':null
      await waitFor(()=>g.coach.hand.on && hot(),300)
      assert.ok(g.time<10)
      g.input.camX=100;await advance(1);assert.ok(!save.tut.look)
      if(run===13){
        g.input.skill=true;await advance(1)
        assert.equal(g.echo.cue,'echoBite');assert.equal(demos.pop(),'B')
        assert.ok(!save.tut.echoBite&&!save.tut.echoRoar&&!answers.length)
        assert.ok(get('pop').innerHTML===ICON.again)
      }
      const original=localStorage.setItem
      let quota=0
      if(run===13)localStorage.setItem=(k,v)=>{
        if(k===key&&JSON.parse(v).tut?.['echo:step']===9&&quota<2){quota++;throw Error('quota')}
        original(k,v)
      }
      while(right<9){
        await waitFor(hot)
        const group=right<2?0:right<5?1:2,row=rows[group],i=right-[0,2,5][group]
        const expected=row[i],id='act',before=save.tut['echo:step']??0
        assert.equal(demos.splice(0).join(''),needDemo?row.slice(i):'')
        needDemo=false
        assert.equal(g.objective.icon,expected==='B'?'bite':'roar');assert.equal(get('act').dataset.k,g.objective.icon)
        assert.equal(get('pips').innerHTML,[...row].map((k,j)=>'<i class="'+(j<i?'on':j===i?'now':'')+'">'+ICON[k==='B'?'bite':'roar']+'</i>').join(''))
        await advance(36) // 1.2s after seeing the highlighted button
        assert.equal(hot(),id);assert.equal(before,right)
        if(run===13&&!g.coach.hand.on)await waitFor(()=>g.coach.hand.on,165)
        if(run===13||right<2||g.coach.hand.on){
          const hand=g.coach.hand
          assert.ok(hand.on&&hand.how==='tap'&&hit(hand.x,hand.y)===get(id))
        }
        // Each five attempts contain exactly three correct and two incorrect taps.
        const good=attempted%5===4 || (attempted+run+Math.floor(attempted/5))%4<2
        attempted++
        if(good)button(id);else g.input[expected==='B'?'skill':'act']=true
        await advance(good?9:3) // include the 150 ms first-success freeze
        if(good){
          assert.equal(answers.splice(0).join(''),expected)
          assert.equal(g.objective,null);assert.equal(g.echo.cue,null)
          assert.ok(!get('pips').innerHTML.includes('class="now"'))
        }else{
          assert.equal(demos.splice(0).join(''),expected)
          assert.equal(answers.length,0)
        }
        if(run===13 && good && right===8){
          await waitFor(()=>get('card').classList.contains('on') && get('retrySave'))
          assert.equal(quota,2);assert.equal(save.tut['echo:step'],8);assert.equal(nextTrek(),15)
          assert.equal(JSON.parse(data.get(key)).tut['echo:step'],8)
          cardTap('retrySave');await advance(4)
          localStorage.setItem=original
        }
        if(good){right++;needDemo=right===2||right===5}
        assert.equal(save.tut['echo:step']??0,right)
        assert.ok(!g.coach.helped.size)
        if(!resumed && right===4){
          m.halt();await task;loadSave()
          assert.equal(save.tut['echo:step'],4);assert.equal(save.cp,15)
          task=m.run(15);resumed=needDemo=true
        }
      }
      await waitFor(()=>get('card').classList.contains('on') && !!get('fin'))
      cardTap('fin');await advance(55)
      assert.equal(finished,1)
      m.halt();await task;loadSave()
      assert.equal(nextTrek(),16);assert.equal(save.tut['echo:step'],9);assert.equal(right/attempted,.6)
      assert.ok(save.reunion&&save.tut.echoBite&&save.tut.echoRoar&&save.best===810)
      console.log('echo',run-12,'OK',right+'/'+attempted,'resume 4 → 9')
      continue
    }
    const observe=player(run),counts=[],crossed=new Set()
    let finished=0,click=noop,bank=1,wet=0,baby,checked=false
    m.onEnd=()=>{finished++}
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
        else m.halt()
        release();release=null
        await new Promise(resolve=>setImmediate(resolve))
        assert.ok(!get('card').classList.contains('on'))
        assert.ok(!JSON.parse(data.get(key)).reunion && !save.h.relic.shell)
        assert.equal((get('pips').innerHTML.match(/class="on"/g)??[]).length,run===11?3:0)
        assert.equal(finished,run===11?1:0)
        break
      }
      if(g.held)baby=g.held
      if(g.coach.skillAs==='rally'&&g.objective?.a)assert.equal(!!p.data.skillGlow,g.objective.a.dist(p)<=14)
      if(get('card').classList.contains('on')&&get('card').innerHTML.includes('id="retrySave"')){
        assert.ok(blocked&&!save.reunion&&counts.at(-1)===3&&!save.h.relic.shell)
        if(!retried){retried=true;cardTap('retrySave')}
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
    assert.ok(finished=== (run===12?0:1),'stalled '+JSON.stringify([run,counts,p.x,p.z,g.coach.op,get('stick').querySelector('u').style]))
    if(run>=11){
      assert.ok(frame<420*hz && !checked,'must reach the pending reward lock');await done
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
    assert.ok(save.cp===14 && save.reunion && nextTrek()===15 && save.best===810 && save.h.amber===17)
    assert.equal(save.h.relic.shell,1)
    console.log(replay?'replay':'first '+(run+1),'OK',(frame/hz).toFixed(1),'s',counts.join('→'),'4 crossings, shell=1')
  }
  Math.random=originalRandom
}
