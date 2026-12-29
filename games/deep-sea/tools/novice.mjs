import { readFileSync } from 'node:fs'
// Node 24. Reuse the scene, terrain, storage and pointer fixtures from the unit suite.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
if(resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(process.argv[2])process.env.LEVELS=process.argv[2]
  const child=spawnSync(process.execPath,['--test','--test-name-pattern=novice mobile','tools/game.test.mjs'],{stdio:'inherit'})
  process.exitCode=child.status??1
}

export async function run(t,{polarTrip,storage,noop,VP,fresh,MISSIONS,U}){
  const {IC}=await import('../src/hud.ts')
  const {Helm}=await import('../src/helm.ts')
  const {SPECIES}=await import('../src/config.ts')
  const {Ocean}=await import('../src/ocean.ts')
  const {Flora,loadFlora}=await import('../src/world.ts')
  const {Life}=await import('../src/creatures.ts')
  const {Vector3:V,Texture,Object3D,Matrix4}=await import('three')
  let seed=2401
  t.mock.method(Math,'random',()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))
  const before={...VP}
  t.after(()=>Object.assign(VP,before))
  const results=[],errors=[]
  const sim=await polarTrip(t,storage(fresh()))
  const {g,d,screen,contact}=sim
  const {More}=await import('../src/more.ts')
  const {Ice,Lift,Rope,snowSub}=await import('../src/zones.ts')
  Object.assign(d,{more:new More(g.texs.t,.6),ice:new Ice(g.texs.t,0),lift:new Lift(),line:new Rope(8,5),rope:new Rope(12,7),
    dailyDots:[0,0],liveGoals:[],nearby:[],dailyHome:new V(),byRange:(a,b)=>a.p.distanceTo(g.sub.pos)-b.p.distanceTo(g.sub.pos),
    bag:{p:new V()},snow:snowSub(),tow:{p:new V(),v:new V(),cd:0},pg:new V(),pl:new V(),pk:{p:new V(),id:''},
    pull:new V(),hail:new V(),jet:{t:0},prep:()=>({complete:true,naturalWidth:0})})
  d.base.set=noop
  const {Scene,MeshStandardMaterial,ShaderLib}=await import('three')
  const ocean=new Ocean(new Scene(),{},400,2)
  Object.assign(g.ocean,{dome:ocean.dome,surf:ocean.surf})
  const floraFile=readFileSync(new URL('../public/bake/f1.bin',import.meta.url))
  loadFlora(floraFile.buffer.slice(floraFile.byteOffset,floraFile.byteOffset+floraFile.length))
  g.flora.sets=new Flora(g.texs.t,new MeshStandardMaterial(),.8).sets
  const life=new Life(g.texs.t,.6,new Texture())
  life.addPoints('tubeworm',g.flora.wormP,1)
  life.addPoints('squatlobster',g.flora.crabP,.8)
  life.targets.push(...g.life.targets.slice(1),...d.more.targets)
  Object.assign(g,{life,need:['fusilier','angelfish','turtle','manta'],spot:new V(),tmp:new V(),
    ventPick:new V(),swp:new V(),tzOn:false,zone:-1,prK:1,px:1,slK:-1,
    samples:{worm:new Object3D(),sulf:new Object3D()},ready:true})
  Object.assign(g.sub,{basket:new V(),tipWorld:()=>g.sub.pos.clone(),tip:new V()})
  Object.assign(g.fx,{sparks:noop,ink:noop,jet:noop})
  Object.assign(g.snd,{at:noop,pause:noop})
  Object.assign(g.hud,{freeze:noop,slots:noop,species:noop,drop:noop,
    title(go,chart,meet,eco,nova,next){screen.play=go;screen.chart=chart;screen.next=next},
    dock(state,cb){screen.dock=cb},paused(cb){screen.pause=cb},sliders:noop})
  g.helm=new Helm(g)
  d.pz.freeze=noop
  const nav=g.helm,z=g.hud.zone
  const old=globalThis.requestAnimationFrame
  globalThis.requestAnimationFrame=fn=>{fn();return 0}
  t.after(()=>{globalThis.requestAnimationFrame=old})
  const {daily,dayKey,addDay,ZONES}=await import('../src/daily.ts')
  const days=new Map()
  for(let i=0;i<366;i++){
    const day=daily(dayKey(addDay(i,new Date(2028,0,1))),2,()=>true)
    if(!days.has(day.zone))days.set(day.zone,day)
    if(day.goals[0].id==='relic'&&!days.has('artifact'))days.set('artifact',day)
  }
  assert.equal(days.size,Object.keys(ZONES).length+1)
  assert.deepEqual(new Set([...days.values()].flatMap(d=>d.goals.map(q=>q.id))),
    new Set('cross transfer pilot brood guide rescue melt trace breath sensor scan film relic shard hull air fast'.split(' ')))
  const css=readFileSync(new URL('../src/style.css',import.meta.url),'utf8')
  const rect=css.match(/\.guided \.context\{([^}]+)/)[1]
  const px=k=>Number(rect.match(new RegExp('(?:^|;)'+k+':(\\d+)px'))[1])
  for(const [w,height] of [[640,300],[1200,540],[915,412]]){
    VP.w=w;VP.h=height
    for(const left of [false,true]){
      g.s.leftHand=left
      const x=left?Number(css.match(/\.guided\.reverse \.context\{[^}]*left:(\d+)px/)[1]):w-px('right')-px('width'),y=height-px('bottom')-px('height')
      assert.ok(x>=0&&y>=0&&x+px('width')<=w&&y+px('height')<=height)
      assert.deepEqual([x+px('width')/2,y+px('height')/2],[nav.actionX,nav.actionY])
    }
    g.cam.aspect=w/VP.h;g.cam.updateProjectionMatrix()
    const cases=[...MISSIONS.keys(),...days.keys(),'free'].filter(k=>!process.env.LEVELS||process.env.LEVELS.split(',').includes(String(k)))
    assert.ok(cases.length,'unknown mission')
    // 915 跑完整矩陣。窄、寬螢幕重跑原有回歸與有障礙物、特殊手勢的航線。
    const batch=w===915||process.env.WIDTH||process.env.LEVELS?cases:
      cases.filter(k=>[0,1,2,5,6,7,8,9,10,14,15,16,17,18,'passage','vent','stream','relic','stern'].includes(k))
    for(const item of batch)for(const who of process.env.WHO||'abcde')for(const trial of who==='e'?[17,41,73]:[0]){
      if(process.env.WIDTH&&w!==+process.env.WIDTH)continue
      seed=trial||2401
      let random=trial
      const rand=()=>((random=Math.imul(random,1664525)+1013904223>>>0)/4294967296)
      const day=days.get(item),m=day?99:item==='free'?0:item
      if(day)d.today=()=>day
      const label=[w,item,who+(trial||'')].join('/')
      try {
      const save=fresh()
      for(let i=0;i<Math.min(MISSIONS.length,m);i++)save.fin[i]=1
      save.ups.hull=day?2:MISSIONS[m].hull
      if(day||[3,4,5,6,7,8,9,11,12,13].includes(m))save.rs={m,ck:''}
      if(item==='free'){
        // 所有任務及今日已完成，從首頁採用 dest() 建議的第一個未滿星關卡。
        const today=d.today()
        save.log[today.key]={z:today.zone,s:250,g:'A'}
        save.fin=Object.fromEntries(MISSIONS.map((_,i)=>[i,2]))
        save.ups.hull=2
      }
      const read=storage(save)
      g.t=0;g.s=save;g.raw=JSON.stringify(save);g.detached=false
      screen.result=null;screen.help=false;g.toTitle()
      if(item==='free')assert.equal(g.dest().m,m)
      assert.equal(screen.next,day?ZONES[day.zone].zh:MISSIONS[m].name,label)
      screen.play()
      assert.equal(g.mission,m,label);assert.equal(g.mode,'dive')
      let first=Infinity,last=0,gap=0,checks=0,best=Infinity,previous='',next=0,delayed=null
      let control=Infinity,missing=0,noGoal=0,jumps=0,icons=0,elapsed=0
      let prior=null,wrongUntil=0,wrongDir=0,chaosKey='',left=false
      const mistakes=new Set()
      let drawing=false,angle=0,manual=0,fail=0,progress=0,showAt=Infinity
      const tap=(x,y)=>{z.pointerdown(contact(1,x,y));z.pointerup(contact(1,x,y))}
      const press=()=>{nav.button.onpointerdown(contact(2,nav.actionX,nav.actionY));nav.button.onpointerup(contact(2));manual++}
      const good=sec=>{first=Math.min(first,sec);gap=Math.max(gap,sec-last);last=sec;progress++}
      for(let j=0;j<9000 && (g.mode==='dive'||g.mode==='end');j++){
        const sec=elapsed=j/30
        U.uTime.value=g.t;g.tick(1/30)
        if(g.mode==='fail')fail++
        if(g.mode!=='dive')continue
        const f=g.floe?.h, mark=nav.marker
        const show=nav.opening||g.descending||g.voyage?.busy||g.shooting||g.hud.fly||d.c2?.cine||f?.opening||g.salvage?.h.finale||
          g.cl==='charge'||g.cl==='escape'||(['grab','fight'].includes(g.cl)&&!nav.action)
        if(!show && g.inp.enabled)control=Math.min(control,sec)
        const valid=f?.cutting?!g.floe.pad.hidden:!nav.mark.hidden&&nav.route.length&&nav.at.toArray().every(Number.isFinite)
        missing=show||valid?0:missing+1/30
        noGoal=Math.max(noGoal,missing)
        if(!show && !nav.mark.hidden){
          const key=nav.key+nav.goal+(nav.fish?.id??'')
          if(prior && prior.key===key && prior.pos.distanceTo(g.sub.pos)<.01 && prior.cam.distanceTo(g.cam.position)<.01 &&
            prior.dir.angleTo(g.cam.getWorldDirection(new V()))<.001 && prior.at.distanceTo(nav.at)<.01 &&
            Math.hypot(mark.x-prior.x,mark.y-prior.y)>height*.32)jumps++
          prior={key,x:mark.x,y:mark.y,pos:g.sub.pos.clone(),cam:g.cam.position.clone(),dir:g.cam.getWorldDirection(new V()),at:nav.at.clone()}
          if(!nav.strip.innerHTML.includes('class="next">'+IC[nav.action||nav.goal]+'</i>'))icons++
        }else prior=null
        if(j%15===0){
          checks++
          assert.equal(new Set(nav.oldStep.slice(0,-1).split(',')).size,3,label+' distinct steps')
          assert.equal(nav.strip.innerHTML.match(/class="next"/g)?.length,1,label+' current step')
          assert.ok(nav.at.toArray().every(Number.isFinite) && nav.route.length && nav.route.at(-1).equals(nav.at),label+' goal')
          if(g.ride){
            const b=g.ride
            assert.ok(nav.at.equals(b.target) && nav.distance===b.distance)
            assert.equal(nav.button.hidden,!b.action&&!b.optional)
            assert.equal(nav.button.classList.contains('optional'),b.optional)
            assert.equal(g.hud.hud.classList.contains('moonShow'),b.busy)
            assert.equal(new Set(nav.strip.innerHTML.split('</i>').slice(0,3).map(x=>x.slice(x.indexOf('<svg')))).size,3)
            if(!b.busy){
              assert.ok(nav.range.textContent)
              assert.equal(mark.edge,null,label+' offscreen '+sec+' '+JSON.stringify(nav.raw))
              const center=g.sub.pos.clone().project(g.cam)
              assert.ok(Math.abs(center.y)<.81 && Math.abs(center.x)<.81,label+' sub '+sec+' '+center.toArray())
            }
          }
          if(g.moon){
            const moon=g.moon
            assert.equal(nav.at.distanceTo(moon.target),0)
            assert.equal(nav.distance,moon.distance)
            assert.ok(moon.young.slice(0,moon.count).every(p=>p.distanceTo(moon.light)<10||moon.finale))
            assert.equal(g.hud.hud.classList.contains('moonShow'),!!(moon.busy||moon.intro))
            if(!moon.busy&&!moon.intro){
              assert.ok(nav.range.textContent)
              assert.equal(nav.button.hidden,!moon.action)
            }
          }
          if(f && !f.cutting){
            assert.ok(f.target[0]>=878 && f.target[0]<=922 && f.dz>=0 && nav.at.x===f.target[0] && nav.at.z===f.target[1],label+' ice lane')
          }
          if(!nav.busy&&!g.descending&&!g.dv.c2?.tow&&!g.floe&&!g.voyage){
            let start=g.sub.pos
            const probe=new V()
            for(const end of nav.route){
              const len=start.distanceTo(end)
              // Only the approach is navigable. A grab or camera can reach beyond the bow.
              const reach=nav.fish?SPECIES[nav.fish.id].range*(nav.goal==='film'&&m===3 ? .82:1.3):
                (m===8&&g.step===1||day?.zone==='stern'&&d.shards<3)?5.4:m===7&&g.step===0?5.5:m===2&&g.step===1&&!g.cl?7.5:3
              for(let u=1;u<len-(end===nav.at?reach:0);u+=1){
                const gap=g.clearance(probe.lerpVectors(start,end,u/len))
                assert.ok(gap>=1.55,label+' blocked at '+sec+' '+JSON.stringify({pos:g.sub.pos,local:d.c2.cur?.loc?.(g.sub.pos),dest:d.c2.cur?.loc?.(nav.at),start,end,probe,gap,route:nav.route,waypoint:nav.waypoint,recal:nav.recal,mode:g.shot?.id,goal:nav.goal}))
              }
              start=end
            }
          }
          if(f?.cutting&&!f.opening){
            assert.ok(nav.mark.hidden && nav.trail.hidden && nav.halo.hidden,label+' tracing')
            assert.ok(!g.floe.pad.hidden && g.floe.r>20 && g.floe.spot.style.transform,label+' ice ring')
            assert.ok(VP.h/2-g.floe.r-16>=(nav.opening?20:54),label+' ice versus steps')
            assert.ok(f.index>=0 && f.index<f.points.length,label+' breathing hole')
          }else if(g.voyage?.busy||nav.opening||g.descending||g.shooting||g.hud.fly||d.c2?.cine||f?.opening||g.salvage?.h.finale||
            g.cl==='charge'||g.cl==='escape'||(['grab','fight'].includes(g.cl)&&!nav.action)){
            assert.ok(nav.mark.hidden && nav.trail.hidden && nav.halo.hidden,label+' cinematic '+sec)
          }else{
            assert.ok(!nav.mark.hidden && !nav.trail.hidden,label+' route '+sec)
            const segments=nav.segments.filter(s=>s.outer.style.opacity==='1')
            assert.ok(segments.length && segments.every(({outer,inner})=>
              /^translate.*rotate/.test(outer.style.transform) && /^translateX/.test(inner.style.transform) &&
              !/NaN|Infinity/.test(outer.style.transform+inner.style.transform)),label+' segments')
            assert.ok(mark.x>=48 && mark.x<=w-48 && mark.y>=43 && mark.y<=VP.h-45,label+' bounds '+JSON.stringify({mark,q:nav.raw,sec}))
            assert.ok(nav.mark.style.transform.includes(mark.x+'px,'+mark.y+'px'),label+' display')
            assert.equal(nav.arrow.hidden,mark.edge===null)
            const q=nav.raw
            const overlap=(x,y,halfW,halfH,what)=>{
              const r=mark.small?11:28,bottom=mark.small?8:35
              const dx=Math.max(0,Math.min(mark.x+r,x+halfW)-Math.max(mark.x-r,x-halfW))
              const dy=Math.max(0,Math.min(mark.y+bottom,y+halfH)-Math.max(mark.y-r,y-halfH))
              // 縮成三角箭頭後，驗證遮住的面積不超過物件的 10%。
              const area=mark.small?Math.min(11*14,dx*dy):dx*dy
              assert.ok(area<=(mark.small ? .10*4*halfW*halfH:.30*Math.min(4*halfW*halfH,2*r*(bottom+r))),label+' '+what+' '+JSON.stringify({mark,x,y,sec}))
            }
            const hull=g.sub.pos.clone().project(g.cam)
            if(Math.abs(hull.z)<=1)overlap((1+hull.x)*w/2,(1-hull.y)*height/2,.19*height,.15*height,'sub')
            if(mark.edge===null){
              overlap(q.x,q.y,nav.fish?50:39,nav.fish?38:31,'target')
              assert.ok(nav.mark.classList.contains('tail'),label+' tail')
              assert.ok(Math.abs(mark.x-q.x)<2 && mark.y<q.y,label+' straight '+JSON.stringify({mark,q,sec}))
            }
            else assert.ok(Math.cos(mark.edge)*(q.x-w/2)+Math.sin(mark.edge)*(q.y-VP.h/2)>=0,label+' arrow')
            assert.ok(Math.hypot(w-48-mark.x,48-mark.y)>60,label+' pause '+JSON.stringify({mark,sec}))
            assert.ok(mark.y-(mark.small?(mark.edge===null?6:12):28)>=64+12,label+' steps')
            assert.ok(Math.hypot(108-mark.x,VP.h-86-mark.y)>86,label+' stick '+JSON.stringify({mark,sec}))
            if(!nav.button.hidden)assert.ok(Math.hypot(nav.actionX-mark.x,nav.actionY-mark.y)>86,label+' button')
            assert.ok(nav.actionX-52>=20 && nav.actionX+52<=w-20 && nav.actionY+52<=VP.h-20)
          }
        }
        const state=[g.voyage?.index,g.voyage?.action,!!g.voyage?.finale,g.step,d.c2.cur?.cams?.filter(c=>c.on).length,Math.floor(d.c2.cur?.lap??0),g.got.size,g.cl,g.hud.yn,d.c2.cur?.ph,m===6&&g.step===0?Math.floor(d.c2.cur.A.s/12):0,d.c2.cine?Math.floor(d.c2.cur?.ct??0):0,Math.floor((d.c2.cur?.U?.s??0)/10),Math.floor((d.c2.cur?.Up?.s??0)/10),m===11?0:Math.floor((d.c2.cur?.settle??0)*3),Math.floor((d.c2.cur?.T?.s??0)/12),d.picked,d.shards,d.found.length,d.way.length,f?.index,!!f?.cutting,!!f?.opening,g.sonarShown].join(',')
        if(previous!==state){if(previous)good(sec);best=Infinity;previous=state}
        if(!g.descending && !f?.opening && sec-last>.2){
          const dist=g.voyage?g.voyage.distance:f?.cutting?-Math.abs(f.arc):f?f.distance:g.salvage?-g.salvage.h.y:m===5&&g.step===2&&d.way.length?g.sub.pos.distanceTo(d.way[0]):g.sub.pos.distanceTo(nav.at)
          if(dist<best-(f?.cutting ? .25:1)){
            if(Number.isFinite(best) && (g.voyage || f || g.sub.vel.lengthSq()>.2))good(sec)
            best=dist
          }
        }
        if(process.env.TRACE===label && j%30===0)console.log(sec,state,nav.goal,nav.action,nav.distance.toFixed(1),best.toFixed(1),nav.idle.toFixed(1),nav.auto,nav.directed,nav.clickPoint,mark.x,mark.y,nav.busy)
        if(sec-last>15.05)assert.fail(label+' stalled '+sec+' '+JSON.stringify({state,day,scan:d.scanNow,found:life.targets.filter(o=>o.pos.distanceTo(nav.at)<1).map(o=>[o.id,o.on]),objs:g.objs.map(o=>o.txt),goal:nav.goal,pos:g.sub.pos.toArray(),at:nav.at.toArray(),d:nav.distance,route:nav.route,auto:nav.auto,action:nav.action,idle:nav.idle,busy:nav.busy}))
        const errorStep=[g.step,g.cl,g.got.size,d.shards,d.picked,d.found.length,f?.index,f?.cutting,g.voyage?.index,g.voyage?.action,
          d.c2.cur?.ph,d.c2.cur?.cams?.filter(c=>c.on).length,g.salvage?.h.attached,nav.goal,nav.action].join('/')
        if(who==='e'&&!show&&errorStep!==chaosKey){
          chaosKey=errorStep
          const fault=left?Math.floor(rand()*4):Math.floor(rand()*5)
          mistakes.add(fault)
          z.pointerup(contact(1))
          if(fault===0){
            if(nav.button.hidden)tap(nav.actionX,nav.actionY)
            else press()
          }else if(fault===1){
            wrongDir=rand()*Math.PI*2
            wrongUntil=sec+1+rand()*2
          }else if(fault===2){
            g.pause(true);assert.ok(g.paused);screen.pause.go()
          }else if(fault===3){
            const time=d.time,pos=g.sub.pos.clone()
            g.portal(true)
            g.loop(performance.now()+10000)
            assert.equal(d.time,time);assert.ok(g.sub.pos.equals(pos))
            g.portal(false);await Promise.resolve()
          }else{
            left=true
            const earned=[g.got.size,d.shards,d.picked,d.found.length,g.voyage?.index,f?.index,g.salvage?.h.attached]
            g.pause(true);screen.pause.home()
            assert.equal(g.mode,'title')
            screen.play()
            assert.equal(g.mode,'dive')
            assert.deepEqual([g.got.size,d.shards,d.picked,d.found.length,g.voyage?.index,g.floe?.h.index,g.salvage?.h.attached],earned,label+' resume')
            prior=null
          }
          drawing=false;next=sec+.15
          continue
        }
        const wrong=who==='d'&&sec<8
        if(!f?.cutting || f.opening || g.floe.finger.hidden)showAt=Infinity
        else showAt=Math.min(showAt,sec)
        if(nav.opening && f?.cutting)continue
        if(f?.cutting && !f.opening && who!=='c' && !wrong){
          const v=g.floe
          const point=()=>contact(3,w/2+v.r*Math.sin(angle),VP.h/2-v.r*Math.cos(angle))
          if(!drawing && (who!=='a'||sec>=showAt+1)){
            angle=f.angle;v.pad.onpointerdown(point());drawing=true
          }else if(drawing){angle+=.065;v.pad.onpointermove(point())}
        }else if(f?.cutting){
          if(who==='c' && !f.opening && sec>=next){
            const v=g.floe
            const [dx,dy]=v.spot.style.transform.match(/-?[0-9.]+/g).map(Number)
            const point=contact(3,w/2+dx,VP.h/2+dy)
            v.pad.onpointerdown(point);v.pad.onpointerup(point)
            next=sec+.45
          }
          drawing=false
        }
        else if(sec>=next){
          drawing=false
          if(who==='e'&&sec<wrongUntil&&!nav.action){
            z.pointerup(contact(1))
            z.pointerdown(contact(1,108,VP.h-86))
            const a=wrongDir
            z.pointermove(contact(1,108+52*Math.sin(a),VP.h-86-52*Math.cos(a)))
            next=sec+.37
          }else if(wrong||who==='b'||who==='e'){
            if(!wrong)z.pointerup(contact(1))
            if(!wrong && !nav.button.hidden && !g.ride?.optional)press()
            else{
              const a=Math.atan2(mark.x-w/2,VP.h*.68-mark.y)+(wrong?Math.PI:0)
              if(!wrong||!g.inp.point)z.pointerdown(contact(1,108,VP.h-86))
              z.pointermove(contact(1,108+52*Math.sin(a),VP.h-86-52*Math.cos(a)))
            }
            next=sec+.2
          }else if(who==='a'){
            if(delayed && sec>=delayed.t){
              if(delayed.button)press();else tap(delayed.x,delayed.y)
              delayed=null
            }else if(!delayed && nav.demo)delayed={...nav.demo,button:!nav.button.hidden&&!g.ride?.optional,t:sec+1}
          }else{
            z.pointerup(contact(1));tap(mark.x,mark.y);next=sec+.45
          }
        }
      }
      assert.equal(g.mode,'done',label)
      assert.ok(nav.mark.hidden && nav.trail.hidden,label+' settlement route')
      await new Promise(r=>setImmediate(r))
      assert.ok(screen.result && (day?read().log[day.key]:read().fin[m]),label+' settlement')
      assert.ok(control<=3.05 && noGoal<=2 && !jumps && !icons,label+' '+JSON.stringify({control,noGoal,jumps,icons}))
      assert.ok(first<=10 && gap<=15 && !fail && checks && progress,label+' '+JSON.stringify({first,gap,fail}))
      if(g.ride){
        assert.ok(g.ride.finale>=11.8)
        assert.ok(g.s.lab.suction&&g.s.lab.release&&g.s.lab.pilot)
        if(m===18)assert.ok(g.s.lab.flare)
        if(who==='b'||who==='c'){
          assert.ok(g.ride.stars().every(Boolean),label+' stars')
          assert.ok(elapsed>=(m===18?180:120)&&elapsed<=(m===18?300:180),label+' '+elapsed)
        }
      }
      if(g.moon){
        assert.equal(g.moon.count,8);assert.ok(g.moon.finale>=12)
        if(who==='b'||who==='c'){assert.ok(g.s.lab.guide&&g.s.lab.snip&&g.s.lab.flare);assert.ok(g.moon.stars().every(Boolean),label)}
      }
      if(who==='c'&&m>=14)assert.ok(!g.s.lab.melt)
      if(m===17&&who==='b'){
        screen.actions.next()
        assert.equal(g.mission,18);assert.ok(g.ride?.deep)
        g.dock()
      }else screen.ok()
      assert.equal(g.mode,'dock')
      g.back();assert.equal(g.mode,'title')
      results.push({w,m:item,who:who+(trial||""),seconds:elapsed.toFixed(1),control:control.toFixed(2),noGoal:noGoal.toFixed(2),jumps,icons,errors:[...mistakes].join("")||"-",first:first.toFixed(1),gap:gap.toFixed(1),fail,checks,manual})
      }catch(e){errors.push(label+' '+e.message);console.log('FAIL',errors.at(-1),e.stack.split('\n')[1]);g.paused=false;g.dock()}
    }
  }
  assert.equal(errors.length,0,errors.join('\n'))
  for(const r of results)t.diagnostic(Object.values(r).join(' '))

  if(process.env.LEVELS||process.env.WIDTH||process.env.WHO)return
  // No input: assistance is visible but can't teach a photo, a gesture, or the controls.
  const matrix=new Matrix4(),pos=new V()
  for(const [w,h] of [[640,300],[1200,540],[915,412]]){
    VP.w=w;VP.h=h;g.cam.aspect=w/h;g.cam.updateProjectionMatrix()
    g.s=fresh();storage(g.s);g.raw=JSON.stringify(g.s);g.toTitle();screen.play()
    const widths={angelfish:Infinity,fusilier:Infinity}
    let peak=0
    const movement=[]
    for(let j=0;j<1800;j++){
      const prev=nav.marker, fish=nav.fish
      pos.copy(g.sub.pos)
      g.tick(1/30)
      if(j===1200){
        assert.ok(!nav.mark.hidden && nav.marker.edge===null && nav.fish?.id==='fusilier','40s guide')
        assert.ok(Math.abs(nav.marker.x-nav.raw.x)<2 && nav.marker.y<nav.raw.y,'40s projection')
      }
      if(nav.mark.hidden || !nav.fish || nav.fish!==fish || pos.distanceTo(g.sub.pos)>.001)movement.length=0
      else{
        movement.push(Math.hypot(nav.marker.x-prev.x,nav.marker.y-prev.y))
        if(movement.length>30)movement.shift()
        if(movement.length===30)peak=Math.max(peak,movement.reduce((a,b)=>a+b,0))
      }
      if(nav.mark.hidden || !nav.fish)continue
      const school=life.schools.find(s=>s.target===nav.fish)
      assert.ok(school.mesh.visible && school.mesh.count>0)
      school.mesh.getMatrixAt(0,matrix)
      assert.ok(new V().setFromMatrixPosition(matrix).distanceTo(nav.at)<.001,'fish at pin '+j)
      if(nav.fish.id==='angelfish'||nav.fish.id==='fusilier'){
        const geo=school.mesh.geometry
        if(!geo.boundingBox)geo.computeBoundingBox()
        const x=z=>new V(0,0,z).applyMatrix4(matrix).project(g.cam).x
        widths[nav.fish.id]=Math.min(widths[nav.fish.id],Math.abs(x(geo.boundingBox.max.z)-x(geo.boundingBox.min.z))*w/2)
      }
    }
    assert.ok(movement.length===30 && peak<=4.001,'stationary marker '+w+' '+peak)
    for(const [id,width] of Object.entries(widths)){
      assert.ok(width>=60 && Number.isFinite(width),id+' width '+width)
      t.diagnostic(w+' '+id+' min '+width.toFixed(1)+' px, stationary peak '+peak.toFixed(2)+' px/s')
    }
    assert.ok(nav.assisted && !g.s.lab.scan && !g.s.tut && g.got.size===1 && g.mode==='dive','one idle step')
  }
  g.dive(0,'restart')
  g.s.lab.scan=1
  for(let j=0;j<540;j++)g.tick(1/30)
  assert.equal(g.got.size,0,'learned scan waits twenty seconds')
  z.pointerdown(contact(8,108,VP.h-86))
  for(let j=0;j<180;j++)g.tick(1/30)
  assert.ok(!nav.auto && !g.got.size,'no takeover while held')
  z.pointerup(contact(8))
  for(let j=0;j<660;j++)g.tick(1/30)
  assert.equal(g.got.size,1)
  // Settle the camera at each shutter position, without a renderer or readPixels.
  g.dive(0,'restart')
  const depths=[]
  for(const id of ['angelfish','fusilier','turtle']){
    for(let i=0;i<480&&nav.action!=='scan';i++){
      g.tick(1/30)
      if(i%15===14&&!nav.busy){const p=contact(1,nav.marker.x,nav.marker.y);z.pointerdown(p);z.pointerup(p)}
    }
    for(let i=0;i<30;i++)g.tick(1/30)
    assert.equal(nav.fish?.id,id)
    const sub=g.sub.pos.clone().project(g.cam), fish=nav.at.clone().project(g.cam)
    assert.ok(Math.abs(fish.x)<.86 && Math.abs(fish.y)<.83 && (fish.x-sub.x)*VP.w/2>VP.h*.2,
      id+' framing '+JSON.stringify({sub,fish}))
    depths.push(Math.round(-g.sub.pos.y))
    nav.button.onpointerdown(contact(2,nav.actionX,nav.actionY));nav.button.onpointerup(contact(2))
    assert.ok(g.got.has(id))
  }
  assert.equal(new Set(depths).size,3,'different photo depths '+depths)
  t.diagnostic('survey depths '+depths)
  const resumed=g.s.runId
  g.s=(await import('../src/save.ts')).migrate(JSON.parse(g.raw))
  g.dive(0,g.s.ck)
  assert.equal(g.s.runId,resumed)
  assert.deepEqual([...g.got],['angelfish','fusilier','turtle'])
  g.dive(0,'restart')
  assert.equal(g.got.size,0)
  g.dive(5,'tow')
  d.tow.hits=2;g.o2=.01;g.save()
  g.s=(await import('../src/save.ts')).migrate(JSON.parse(g.raw))
  g.dive(5,g.s.ck)
  assert.deepEqual([g.step,d.tow.hits,g.o2],[2,2,20])
  for(const m of [6,7,8,9,10]){
    g.dive(m)
    const level=d.c2.cur
    if(m===6){d.sens.list[1].got=true;d.picked=1;d.c2.hits=2}
    if(m===7)level.set(2,true)
    if(m===8)level.collect('c2:3')
    if(m===9)level.woke=true
    if(m===10){level.accept(true);level.accept(false)}
    g.pw=37;g.save()
    const collected=level.collected(),pts=g.s.pts
    g.s=(await import('../src/save.ts')).migrate(JSON.parse(g.raw))
    g.dive(m,g.s.ck)
    assert.deepEqual(d.c2.cur.collected(),collected,'reload '+m)
    assert.equal(g.pw,37);assert.equal(g.s.pts,pts)
    if(m===6)assert.deepEqual([d.picked,d.c2.hits],[1,2])
    if(m===8)assert.equal(d.shards,1)
  }
  g.dive(15,'restart')
  g.s.precise=true
  for(let j=0;j<345;j++)g.tick(1/30)
  assert.ok(!g.floe.h.opening && !g.s.lab.melt)
  g.s.precise=false
  for(let j=0;j<240;j++)g.tick(1/30)
  assert.ok(!g.floe.h.opening && !g.s.lab.melt,'first melt still waits at 19.5s')
  for(let j=0;j<150;j++)g.tick(1/30)
  assert.ok(g.floe.h.opening && !g.s.lab.melt)
  // Two misses slow the scene. The first demonstration still gets 24 real seconds.
  g.dive(15,'restart')
  for(let j=0;j<93;j++)g.tick(1/30)
  const ice=g.floe.h
  for(let j=0;j<2;j++)assert.equal(ice.touch(ice.angle+Math.PI,1,true),false)
  g.tick(1/30);assert.ok(nav.slow)
  for(let j=0;j<212;j++)g.tick(1/30)
  assert.ok(!ice.opening && !g.s.lab.melt)
  for(let j=0;j<430;j++)g.tick(1/30)
  assert.ok(ice.opening && ice.assisted && !g.s.lab.melt)
  g.dive(10)
  g.s.leftHand=true;nav.layout()
  assert.equal(nav.actionX,76)
  z.pointerdown(contact(8,VP.w-100,VP.h-90))
  z.pointermove(contact(8,VP.w-145,VP.h-90))
  assert.ok(g.inp.sway<-.8)
  g.inp.clear()
  assert.ok(!g.inp.point && !g.inp.sway)
  g.dock();g.toTitle()
  // Use the actual title button and deferred launch, including a late sixgill texture.
  const {Hud}=await import('../src/hud.ts')
  const {migrate}=await import('../src/save.ts')
  const dom=globalThis.document,create=dom.createElement,nodes=[],title=g.hud.title
  // Production title button, double RAF, deferred texture and covered first draw.
  let covered=false,painted=0
  const body=dom.body,render=g.render
  dom.body={append:()=>{covered=true}}
  g.early=Promise.resolve();g.extras=true
  g.render=()=>{assert.ok(covered);painted++}
  g.ocean.sun=ocean.sun
  dom.createElement=k=>{
    const n={...create(k),insertAdjacentHTML:noop,remove(){if(this.className==='crossing')covered=false}}
    nodes.push(n);return n
  }
  g.s=migrate({v:1,done:3,tut:true,rs:null,ups:{hull:2},fin:Object.fromEntries(Array.from({length:16},(_,i)=>[i,2]))})
  let read=storage(g.s);const water=g.ocean.surf.material
  Object.assign(g,{raw:JSON.stringify(g.s),full:false,earlyOk:false,jobs:[],texOk:new Set()})
  g.texs.fallback=new Set()
  g.hud.title=(...a)=>Hud.prototype.title.call({portalHome:Hud.prototype.portalHome,screen:noop},...a)
  try{
    const latest=g.s
    g.s=fresh();storage(g.s);g.raw=JSON.stringify(g.s);g.earlyOk=g.full=true
    g.toTitle()
    nodes.find(n=>n.className==='go').onclick()
    assert.equal(g.mission,0);assert.equal(g.mode,'dive')
    g.tick(1/30)
    const start=g.sub.pos.clone()
    z.pointerdown(contact(1,108,VP.h-86));z.pointermove(contact(1,108,VP.h-138))
    for(let j=0;j<10;j++)g.tick(1/30)
    assert.ok(!nav.opening&&!g.descending && g.sub.pos.distanceTo(start)>1 && nav.moved)
    z.pointerup(contact(1))
    g.dock()
    g.s=latest;g.raw=JSON.stringify(latest);read=storage(latest)
    g.earlyOk=g.full=false;nodes.length=0
    g.toTitle()
    assert.ok(nodes.some(n=>n.innerHTML.includes('下一站　海龜回家')))
    nodes.find(n=>n.className==='go').onclick()
  }finally{dom.createElement=create;g.hud.title=title}
  assert.equal(g.pend,16)
  g.earlyOk=true;g.ring();await Promise.resolve()
  assert.equal(g.mode,'title')
  g.texOk.add('sixgill');g.ring();await Promise.resolve()
  assert.equal(g.mission,16);assert.equal(g.mode,'dive')
  assert.ok(!covered&&painted===1,'moon drawn before reveal')
  dom.body=body;g.render=render;g.early=undefined
  g.full=true
  const root=g.moon.root
  const shader=o=>{
    const s={...ShaderLib.standard,uniforms:{}}
    o.material.onBeforeCompile(s)
    return s
  }
  const sand=shader(root.children[0]),fish=shader(life.schools[0].mesh)
  assert.equal(sand.uniforms.uGuide.value,g.moon.light)
  assert.ok(sand.fragmentShader.includes('lumBump(normal')&&sand.fragmentShader.includes('shadowFish'))
  assert.ok(fish.vertexShader.includes('vGuideScale=')&&fish.fragmentShader.includes('vGuideScale>1.3'))
  assert.ok(g.ocean.surf.material.fragmentShader.includes('float wake='))
  assert.ok(g.ocean.dome.material.fragmentShader.includes('vec3 moon='))
  let triangles=0
  root.traverse(o=>{
    if(o.isMesh)triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1)
  })
  t.diagnostic('moon geometry including hidden hazards '+triangles+' triangles before sub, ocean and shadows')
  assert.ok(triangles<200000)
  const advance=n=>{for(let i=0;i<30*n;i++)g.tick(1/30)}
  advance(3)
  assert.ok(nav.demo&&!nav.mark.hidden&&nav.range.textContent)
  advance(40)
  assert.equal(g.moon.index,1)
  assert.ok(nav.assisted&&!g.s.lab.guide)
  g.dock()
  assert.equal(root.parent,null);assert.equal(g.ocean.surf.material,water)
  assert.match(read().rs.ck,/^moon:16:0:1:1:0:/)
  g.depart()
  assert.equal(g.moon.index,1)
  g.dive(16,'moon:16:0:3:0:0:900')
  advance(1)
  const tap=contact(1,nav.marker.x,nav.marker.y)
  z.pointerdown(tap);z.pointerup(tap)
  advance(13)
  assert.equal(nav.action,'flare')
  advance(35)
  assert.equal(g.moon.index,4)
  assert.ok(nav.assisted && !g.s.lab.flare && g.s.lab.guide)
  assert.match(g.moon.checkpoint(),/^moon:16:0:4:0:1:/)
  g.dock();g.toTitle()
  // 冷啟動，第二章甚至還沒建。真正按「玩」，等最後一張生物貼圖才撤罩。
  const chapter=d.c2,up=d.up2
  d.c2=null;d.up2=5;g.early=Promise.resolve();g.full=false
  const portrait=g.ocean.dome.material
  dom.body={append:()=>{covered=true}}
  g.render=()=>{assert.ok(covered);painted++}
  g.hud.title=(...a)=>Hud.prototype.title.call({portalHome:Hud.prototype.portalHome,screen:noop},...a)
  dom.createElement=k=>{
    const n={...create(k),insertAdjacentHTML:noop,remove(){if(this.className==='crossing')covered=false}}
    nodes.push(n);return n
  }
  try{
    for(const m of [17,18]){
      const old={v:1,done:3,tut:true,rs:null,pts:684,ups:{hull:2},fin:Object.fromEntries(Array.from({length:m},(_,i)=>[i,2]))}
      g.s=migrate(old);g.raw=JSON.stringify(g.s);read=storage(g.s)
      assert.equal(g.s.pts,684);assert.equal(g.s.fin[m-1],2);assert.equal(g.s.fin[m],undefined)
      nodes.length=0;g.texOk.clear();g.toTitle()
      assert.ok(nodes.some(n=>n.innerHTML.includes('下一站　'+MISSIONS[m].name)))
      if(m===18)assert.ok(nodes.some(n=>n.className==='homePod'&&n.innerHTML.includes(IC.ray)))
      nodes.find(n=>n.className==='go').onclick()
      assert.equal(g.pend,m)
      if(m===18)g.texOk.add('squid')
      g.ring();await Promise.resolve()
      assert.equal(g.mode,'title')
      g.texOk.add(m===17?'whaleshark':'spermwhale');g.ring();await Promise.resolve()
      assert.equal(g.mode,'dive');assert.equal(g.mission,m);assert.ok(!covered && g.ride)
      const b=g.ride,root=b.root
      let count=0
      root.traverse(o=>{if(o.isMesh)count+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1)})
      assert.ok(count>30000 && count<170000)
      t.diagnostic(m+' ride geometry '+count+' triangles before sub, ocean and shadows')
      assert.match(shader(b.scene.animals[0]).fragmentShader,/seatOcclusion/)
      assert.ok(b.scene.animals[0].material.bumpMap)
      assert.ok(nav.demo&&!nav.mark.hidden&&nav.trail.hidden===false)
      const hit=()=>{const e=contact(5,nav.marker.x,nav.marker.y);z.pointerdown(e);z.pointerup(e)}
      hit();advance(5)
      assert.equal(nav.action,'suction')
      assert.ok(g.s.lab.pilot&&!g.s.lab.suction)
      advance(21);assert.equal(nav.action,'suction');assert.ok(nav.demo)
      advance(18);assert.ok(nav.assisted&&!g.s.lab.suction)
      assert.equal(b.index,1);assert.equal(b.fraction,0)
      assert.equal(b.link,1);assert.ok(b.scene.cord.visible)
      const release=()=>{nav.button.onpointerdown(contact(2,nav.actionX,nav.actionY));nav.button.onpointerup(contact(2))}
      release();advance(1.5)
      assert.ok(b.loose&&!b.link&&nav.action==='suction'&&g.s.lab.release)
      release();advance(1.5)
      assert.ok(!b.loose&&b.link&&g.s.lab.suction&&b.index===1)
      g.dock();g.toTitle()
      assert.equal(root.parent,null);assert.equal(g.ocean.surf.material,water);assert.equal(g.ocean.dome.material,portrait)
      assert.equal(migrate(read()).rs.ck,b.checkpoint())
    }
  }finally{
    d.c2=chapter;d.up2=up;dom.body=body;dom.createElement=create;g.hud.title=title
    g.render=render;g.early=undefined;g.full=true
  }
  // Capture the pre-dive draw list with the underwater environment selected.
  const prime=g.prime,env=g.scene.environment
  g.ocean.envWater=new Texture()
  g.reefPrimed=false // 全關矩陣已進過礁緣，這裡從冷快取驗一次，再驗重入。
  let preflight=0
  g.prime=os=>{
    assert.equal(g.scene.environment,g.ocean.envWater)
    for(const o of [g.dv.arch.group,...life.first,d.more.beasts.whaleshark.o,d.more.beasts.mola.o])assert.ok(os.includes(o))
    preflight++
  }
  g.dive(3);g.dive(3)
  assert.equal(preflight,1)
  assert.equal(g.scene.environment,env)
  g.prime=prime
  g.dock();g.toTitle()
  const {measurement}=await import('../src/measure.ts')
  const api=measurement(g)
  const original=storage(g.s),snapshot=original()
  g.snd.unlock=noop
  const wait=(resolve,ms)=>{
    for(let j=0;j<Math.ceil(ms*.03)&&g.mode==='dive';j++)g.tick(1/30)
    resolve()
  }
  const document={querySelector(sel){assert.equal(sel,'.title .go');return {click:()=>screen.play()}}}
  let button=false
  for(const name of ['controls_steps','newlevel_steps','newlevel2_steps','newlevel3_steps','newlevel4_steps','newlevel5_steps','newlevel6_steps','phone_add','oldlevel_steps']){
    const script=JSON.parse(readFileSync(new URL(name+'.json',import.meta.url),'utf8'))
    let shots=0,op=0
    for (const [cmd,v,x,y] of script.do) {
      op++
      try {
        if(cmd==='js')await Function('window','document','setTimeout','return '+v)({__game:api},document,wait)
        else if(cmd==='wait')wait(noop,v)
        else if(['mark','fps','cpu','wander'].includes(cmd))continue
        else if(cmd==='down'){
          button=!nav.button.hidden && Math.hypot(x-nav.actionX,y-nav.actionY)<52
          if(button)nav.button.onpointerdown(contact(v,x,y))
          else z.pointerdown(contact(v,x,y))
        }else if(cmd==='move')z.pointermove(contact(v,x,y))
        else if(cmd==='up'){
          if(button)nav.button.onpointerup(contact(v))
          else z.pointerup(contact(v))
        }else if(cmd==='shot'){
          if(v==='19銅鐘結算'||v==='25斷艙結算')assert.equal(g.mode,'done')
          if(v==='37白鯨換氣'||v==='37白鯨結伴'){
            assert.ok(g.cam.position.y>0&&g.floe.h.opening>4)
            const visible=g.floe.scene.whales.filter(w=>{
              const p=w.position.clone().project(g.cam)
              return Math.abs(p.x)<.92&&Math.abs(p.y)<.92&&Math.abs(p.z)<1
            })
            assert.ok(visible.length>=4,v+' framing')
          }
          if(v==='夕陽躍浪'){
            const [mother,calf]=g.ride.scene.animals
            assert.ok(mother.position.y>0&&calf.position.y>0,'simultaneous breach')
            assert.ok(mother.position.distanceTo(g.cam.position)<30,'close view')
            assert.ok(Math.abs(mother.position.clone().project(g.cam).x-calf.position.clone().project(g.cam).x)>.2,'separate silhouettes')
            for(const o of [mother,calf]){
              const p=o.position.clone().project(g.cam)
              assert.ok(Math.abs(p.x)<.95&&Math.abs(p.y)<.95&&Math.abs(p.z)<1,'mother and calf in frame')
            }
            for(const o of [g.ocean.dome,g.ocean.surf,...g.ride.scene.animals]){
              const s=o.material.isShaderMaterial?o.material:shader(o)
              assert.doesNotMatch(s.fragmentShader,/\bmodelMatrix\b/)
            }
          }
          if(v==='吸附示範')assert.equal(nav.action,'suction')
          if(v==='吸盤貼合')assert.ok(g.ride.busy&&g.ride.link>.9&&nav.mark.hidden)
          if(v==='放開換乘')assert.equal(nav.action,'release')
          if(v==='小鯨求救')assert.ok(nav.action==='flare'&&g.ride.scene.squid.grip>.8)
          if(v==='夕陽躍浪')assert.ok(g.cam.position.y>0&&g.sub.pos.y>0&&nav.mark.hidden)
          if(v==='鯨群結算'||v==='海山結算'){
            assert.equal(g.mode,'done')
            const p=g.cam.position.clone()
            for(let j=0;j<30;j++)g.tick(1/30)
            assert.ok(p.distanceTo(g.cam.position)<1,v+' camera')
            assert.ok(g.ride.scene.animals.every(o=>!o.visible||o.position.distanceTo(g.cam.position)>14),v+' clearance')
            if(v==='海山結算')assert.equal(g.ride.link,0)
          }
          if(v==='魚影')assert.equal(nav.action,'flare')
          if(v==='廢棄漁網'||v==='等待剪網')assert.equal(nav.action,'snip')
          if(v==='強光'||v==='剪開漁網')assert.ok(g.moon.busy&&nav.mark.hidden)
          if(v==='跟光集合')assert.equal(g.moon.count,2)
          if(v==='磷光月海')assert.ok(g.moon.finale>6 && g.cam.position.y>0 && nav.mark.hidden)
          if(v==='一鍵充氣')assert.ok(g.salvage.h.held.includes(true))
          if(v==='目標在畫面外')assert.notEqual(nav.marker.edge,null)
          if(v==='逆向後帶回')assert.ok(nav.auto)
          if(v==='過關'||v==='結算'||v==='靜海結算')assert.equal(g.mode,'done')
          shots++
        }else assert.fail(cmd)
      } catch(e) {
        throw Error([name,op,g.mode,g.mission,g.step,g.got.size,nav.action,nav.distance,nav.auto,e.message].join(' '),{cause:e})
      }
    }
    assert.ok(shots>3)
    assert.deepEqual(original(),snapshot,name+' must isolate saves')
    t.diagnostic(name+' '+shots+' shots')
  }
}
