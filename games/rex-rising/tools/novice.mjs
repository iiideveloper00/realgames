import assert from 'node:assert/strict'
import {DirectionalLight,Texture,Vector3} from 'three'
import {spawn} from 'node:child_process'
import {availableParallelism} from 'node:os'
import {install,layout,checkShell,get,hit,button,cardTap,markerBounds} from './offline-ui.mjs'
import {asset} from './clash-test.mjs'

// 每個批次有獨立的假 DOM、假存檔和隨機序列。預設全跑，也可指定 0,20 daily coast-fish。
const args=process.argv.slice(2), pick=args.filter(a=>!a.startsWith('--')).flatMap(a=>a.split(','))
if(!pick.length && !args.includes('--march') && !process.env.NOVICE_BATCH){
  const start=performance.now(),count=Math.min(4,availableParallelism())
  const batches=await Promise.all(Array.from({length:count},(_,i)=>new Promise((resolve,reject)=>{
    const child=spawn(process.execPath,process.argv.slice(1),{
      env:{...process.env,NOVICE_BATCH:(i+1)+'/'+count},stdio:['ignore','pipe','inherit'],windowsHide:true})
    let log=''
    child.stdout.setEncoding('utf8').on('data',s=>log+=s)
    child.on('error',reject).on('close',code=>resolve({code,log}))
  })))
  for(const b of batches)process.stdout.write(b.log)
  const seconds=(performance.now()-start)/1000
  console.log('novice',batches.length,'batches',seconds.toFixed(2),'s')
  process.exit(batches.some(b=>b.code!==0)?1:0)
}
const {src}=await import('./offline-game.mjs')
const noop=()=>{}, data=new Map()
Object.assign(localStorage,{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)})
try {
  const {Game,Missions,Plants,Props,Fx,K,loadSave,save,nextTrek,CP_NAMES,Hunts,huntModels,daily,free,AREAS,ICON,symbol}=await import('data:text/javascript,'+encodeURIComponent(src))
  const tex=()=>new Texture(), plants=new Plants(tex(),tex(),tex(),null), props=new Props(tex(),tex(),tex())
  await plants.build(1)
  plants.update=props.update=noop
  const assets={}
  for(const {asset:name} of Object.values(K))assets[name]=asset(name)
  const effects=new Proxy({bombs:[],rifts:[],light:new DirectionalLight()},{get:(o,k)=>o[k]??noop})
  const key='rex-rising-v1', ray=new Vector3()
  let samples=0, runs=0, edges=0, returns=0, stillSeconds=0, hidden=0, full=0
  const cases=CP_NAMES.map((name,cp)=>({cp,id:String(cp),name}))
  data.set(key,JSON.stringify({cp:14,done:true,far:true}));loadSave()
  const seen=new Set()
  for(let day=0;day<18;day++){
    const spec=daily(new Date(2026,11,30+day))
    if(seen.has(spec.area))continue
    seen.add(spec.area)
    cases.push({id:'daily-'+spec.area,cp:-1,name:spec.goal+'+'+spec.goal2,spec})
  }
  assert.equal(seen.size,Object.keys(AREAS).length)
  Math.random=()=>.32
  for(const [area,a] of Object.entries(AREAS))for(const goal of new Set(a.goals)){
    const spec={...free(area),goal}
    cases.push({id:area+'-'+goal,cp:-1,name:a.name+goal,spec})
  }
  const [batch,count]=(process.env.NOVICE_BATCH??'1/1').split('/').map(Number)
  const modes=args.find(a=>a.startsWith('--modes='))?.slice(8)??'abcdxyz'
  let errors=0
  for(const [index,{cp,id,name,spec}] of cases.entries()){
    if(index%count!==batch-1)continue
    if(args.includes('--march')&&cp!==20||pick.length&&!pick.some(k=>id===k||id.startsWith(k+'-')))continue
    for(const trial of modes){
    const mode='xyz'.includes(trial)?'e':trial
    const [w,h]=[[640,300],[915,412],[1200,540]][(index+'abcdxyz'.indexOf(trial))%3]
    let seed=(index+1)*101+trial.charCodeAt(0)
    const initial=seed
    try {
    Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
    data.clear()
    if(spec)data.set(key,JSON.stringify({cp:14,done:true,far:true,reunion:true}))
    else if(cp)data.set(key,JSON.stringify({cp,hatched:true,done:cp>=10,far:cp>=14,reunion:cp>=15,
      tut:cp>=16?{'echo:step':9,'crown:16':cp>=17?3:0,'crown:17':cp>=18?3:0,'bay:18':cp>=19?3:0,'bay:19':cp>=20?3:0,'march:20':cp>=21?3:0,'watch:21':cp>=22?3:0}:{}}))
    loadSave()
    install();layout(w,h)
    if(cp===0 && mode==='a')checkShell()
    for(const k of Object.values(plants.kinds))k.alive.fill(1)
    const g=new Game(get('c'),'mid'),m=new Missions(g)
    if(cp===0 && mode==='a'){
      const c=get('c')
      g.input.leftHand=true;g.hud.swap(true)
      assert.ok(g.hud.base[0]>w/2)
      c.emit('pointerdown',{clientX:w-180,clientY:91})
      assert.deepEqual([g.input.stick.x,g.input.stick.y],[w-180,91])
      c.emit('pointermove',{clientX:w-170,clientY:91});g.input.poll()
      assert.ok(g.input.mx>0 && g.input.mx<.3)
      c.emit('pointerup');g.input.poll();assert.equal(g.input.mx,0)
      g.input.leftHand=false;g.hud.swap(false)
    }
    g.cam.aspect=w/h
    Object.assign(g,{plants,props,assets,sky:effects,fx:effects,weather:effects,volcano:effects,flock:effects,audio:effects})
    g.terrain.update=noop
    let home=false,failures=0,first=Infinity,frame=0,last=0,gap=0,drag=false,next=0,expect='',previous='',best=Infinity
    const hz=30, canvas=get('c'),hud=g.hud,act=get('act'),mark=get('mark')
    let lastMark,stillFrames=0,walkBadge=false
    let missing=0,absent=0,jumps=0,wrong=0,leave=false,distract=0,errStep='',nextError=0
    const note=()=>{gap=Math.max(gap,(frame-last)/hz);last=frame}
    let rowHTML='',row=[],hatchedAt,walkAt,skipAt
    const faults=[0,0,0,0,0]
    const desc=()=>JSON.stringify([w,cp,mode,frame/hz,g.coach.op,g.ctx,g.target?.icon,g.player.x,g.player.z,g.target?.x,g.target?.z,g.stalled,g.bay?.phase,g.march?.phase,g.march?.step,g.watch?.phase,g.watch?.step])
    m.onEnd=()=>{home=true;m.title(true,true)}
    m.onFail=()=>assert.fail('scene '+desc())
    g.onDeath=()=>failures++
    if(cp===20 && mode==='a'){
      await (await import('./march-test.mjs')).marchTest({g,m,Fx,save,loadSave,nextTrek,data,key})
    }
    if(cp===21 && mode==='a')await (await import('./watch-test.mjs')).watchTest({g,m,save,loadSave,nextTrek,data,key})
    // 測試資產雖在記憶體裡，正式路徑仍須在生成前要求下載。
    const requested=new Set(['rex_adult','rex_baby',...(spec||cp>2?['rex_juv']:[])])
    const need=g.need.bind(g),spawnActor=g.spawn.bind(g)
    g.need=names=>{
      for(const n of names??Object.keys(assets))requested.add(n)
      return need(names)
    }
    g.spawn=(kind,...args)=>{
      assert.ok(requested.has(K[kind].asset),'missing model '+kind)
      return spawnActor(kind,...args)
    }
    const success=g.success.bind(g)
    g.success=op=>{note();success(op)}
    m.title()
    const hunts=new Hunts(m)
    hunts.onDone=reason=>{assert.ok(!reason,reason);m.onEnd()}
    if(!spec)assert.equal(nextTrek()??save.cp,cp)
    if(spec)await g.need(huntModels(spec))
    let task=spec?hunts.start(spec):m.run(nextTrek()??save.cp,true)
    let scene
    const tick=async()=>{
      g.update(1/hz)
      // 同一幀讀鏡頭與指引。任務的 await 續段會改變下一幀的場景。
      scene=hud.inCine||hud.carded||g.nook?.in||g.crown&&!g.crown.active||
        g.bay&&['strike','hit','won'].includes(g.bay.phase)||g.echo&&!g.echo.cue||
        !g.crown&&!g.bay&&!g.coach.ask&&(g.lock||g.cine)
      // 驗證畫面送出時的目標。await 之後可能已放下孩子、離開蕨叢或收起魚群。
      const o=g.target,visible=mark.style.opacity==='1'
      if(visible&&!scene&&o){
        const html=get('steps').innerHTML
        if(rowHTML!==html){rowHTML=html;row=html.match(/<svg.*?<\/svg>/g)??[]}
        const op=g.coach.action
        const expected=g.bay ? g.bay.phase==='surface'?'dive':cp===18?'fish':'croc':
          g.guideKey===g.bug?'bug':g.nook?'hid':o.icon==='eat'&&g.stage==='baby'?'egg':
          op?symbol(op):g.held?'nest':o.icon??(o.a?.onBite?'bite':g.eatLab?'fish':'foot')
        if(row.length!==3||row[hud.step]!==mark.querySelector('.mi').innerHTML||
          mark.dataset.mk!==expected||row[hud.step]!== (ICON[expected]??ICON.foot))wrong++
      }
      if(scene){
        assert.ok(mark.style.opacity!=='1'&&!g.trail.m.visible,'guide during scene '+desc())
        hidden++
      }
      for(let j=0;j<6;j++)await Promise.resolve()
    }
    function up(){if(drag)canvas.emit('pointerup');drag=false}
    function push(dx,dy){
      const [x,y]=hud.base
      if(!drag){assert.equal(hit(x,y)===canvas,true);canvas.emit('pointerdown',{clientX:x,clientY:y});drag=true}
      canvas.emit('pointermove',{clientX:x+dx,clientY:y+dy})
    }
    function tap(x,y){
      up()
      const e=hit(x,y);assert.ok(e===canvas||e===act,'occluded tap '+desc())
      e.emit('pointerdown',{clientX:x,clientY:y});e.emit('pointerup',{clientX:x,clientY:y})
    }
    for(;frame<480*hz && (spec||m.cp===cp) && !home;frame++){
      await tick()
      if(!spec&&m.cp!==cp)break
      if(hud.carded&&get('hdone')){up();cardTap('hdone');continue}
      if(hud.carded&&get('roam')){first=Math.min(first,frame/hz);up();cardTap('roam');note();continue}
      if(hud.carded&&get('fin')){
        up();cardTap('fin')
        for(let j=0;j<70&&!home;j++)await tick()
        break
      }
      const a=g.player,o=g.target,hand=g.coach.hand,stick=get('stick').querySelector('u')
      if(g.stage==='baby'&&!g.cine&&!g.lock&&!hud.carded){
        ray.set(a.x,a.rig.y+3*a.S,a.z).project(g.cam)
        assert.ok(ray.z<1&&Math.abs(ray.x)<1&&Math.abs(ray.y)<1,'baby off camera '+desc())
        if(g.coach.op==='move' && !mark.classList.contains('compact') && mark.style.opacity==='1')walkBadge=true
      }
      const angle=stick.style.opacity==='1'?parseFloat(stick.style.transform.slice(7)):null
      const hot=!act.hidden&&act.classList.contains('hot')
      const visible=mark.style.opacity==='1'
      if(!scene&&visible&&o||hud.carded&&(get('roam')||get('fin')||get('hdone')))first=Math.min(first,frame/hz)
      missing=!scene&&(!visible||!o||!Number.isFinite(o.x+o.z)||!mark.dataset.mk)?missing+1:0
      absent=Math.max(absent,missing/hz)
      if(cp===0){
        if(g.coach.known('hatch')&&hatchedAt===undefined)hatchedAt=frame
        if(save.hatched&&!g.lock&&walkAt===undefined)walkAt=frame
        if(mode==='c'&&hud.inCine&&skipAt===undefined){
          skipAt=frame
          tap(w*.7,h*.5)
          continue
        }
      }
      if(visible && lastMark && lastMark.key===g.guideKey && a.x===lastMark.x && a.z===lastMark.z){
        if(Math.hypot(hud.mx-lastMark.mx,hud.my-lastMark.my)>4/hz+1e-6)jumps++
        if(++stillFrames===hz){stillSeconds++;stillFrames=0}
      }else stillFrames=0
      lastMark=visible?{key:g.guideKey,x:a.x,z:a.z,mx:hud.mx,my:hud.my}:null
      if(!scene&&frame%15===0&&!hud.carded&&hud.root.classList.contains('play')){
        assert.ok(o && mark.style.opacity==='1' && mark.dataset.mk,'missing objective '+desc())
        const action=act.getBoundingClientRect()
        assert.ok(action.left>=0 && action.right<=w && action.top>=0 && action.bottom<=h,'button bounds '+desc())
        const box=markerBounds(hud),compact=mark.classList.contains('compact')
        if(!compact)full++
        if(compact)assert.ok(box.width<=32&&box.height<=30,'arrow footprint '+desc())
        const check=(name,v,r)=>{
          v.project(g.cam)
          if(v.z>1||Math.abs(v.x)>1||Math.abs(v.y)>1)return
          const x=(1+v.x)*w/2,y=(1-v.y)*h/2
          // 圓標本體不可蓋住角色，窄尾尖可以指進目標範圍。
          const area=Math.max(0,Math.min(box.right,x+r)-Math.max(box.left,x-r))*Math.max(0,Math.min(hud.my+30,y+r)-Math.max(box.top,y-r))
          if(!compact)assert.ok(area<=.3*Math.min(box.width*box.height,4*r*r),name+' overlap '+desc()+' '+JSON.stringify([x,y,box]))
        }
        if(!a.data.hideMe){
          check('body',ray.set(a.x,a.rig.y+a.S*3,a.z),32)
          check('head',a.rig.mouth(ray),24)
        }
        check('target',ray.copy(g.aimAt),28)
        const actor=g.bay?.rival??o.a??g.activeTarget
        if(actor && !actor.dead)check('target head',actor.rig.mouth(ray),20)
        const row=get('steps').innerHTML.match(/<svg.*?<\/svg>/g)
        assert.ok(row?.length===3 && new Set(row).size===3,'distinct steps '+desc())
        assert.equal(row[hud.step],mark.querySelector('.mi').innerHTML,'active step '+desc())
        assert.ok(box.left>=20&&box.right<=w-20&&box.top>=0&&box.bottom<=h-20,'marker bounds '+desc())
        assert.ok(!box.overlaps(get('pause').getBoundingClientRect()))
        if(hot)assert.ok(!box.overlaps(act.getBoundingClientRect()))
        ray.copy(g.aimAt).project(g.cam)
        assert.ok(Number.isFinite(ray.x+ray.y+ray.z))
        assert.equal(hud.edge,ray.z>1||Math.abs(ray.x)>1||Math.abs(ray.y)>1)
        const rx=ray.z>1?-ray.x:ray.x, ry=ray.z>1?-1:ray.y
        const scale=hud.edge?Math.max(Math.abs(rx),Math.abs(ry)):1
        const dx=(1+rx/scale)*w/2-hud.mx, dy=hud.my-(1-ry/scale)*h/2
        const arrow=parseFloat(mark.firstElementChild.style.transform.slice(7))
        if(hud.edge)assert.ok(Math.hypot(dx,dy)<2 || Math.cos(arrow-Math.atan2(dx,dy))>.999,'wrong edge arrow '+desc())
        else assert.equal(arrow,Math.PI,'down arrow '+desc())
        assert.equal(mark.querySelector('span').textContent,Math.ceil(a.dist(o))+'m')
        assert.ok(box.top>=56+12,'steps '+desc())
        if(hud.edge)edges++
        if(g.returning)returns++
        const path=g.route.points
        assert.ok(g.trail.m.visible && path.length && Math.hypot(path.at(-1).x-o.x,path.at(-1).z-o.z)<.01,'trail '+desc())
        let start=a
        for(const pt of path){
          assert.ok(!g.route.blocked(g,start,pt),'impassable '+desc()+' '+JSON.stringify([start.x,start.z,pt]))
          start=pt
        }
        samples++
      }
      if(process.env.TRACE && frame%15===0)console.log(id,frame/hz,g.coach.op,hand.on,hot,drag,a.sp.toFixed(1),g.arrived,g.focus?.state,g.focus?.hp,o&&a.dist(o).toFixed(1),g.stalled.toFixed(1),g.coach.reach,hunts.seg,g.ctx,g.held?.name,g.hud.pn,g.coach.known('drive'),g.stats.roars)
      if(!o){gap=Math.max(gap,(frame-last)/hz);continue}
      if(previous!==g.guideKey){previous=g.guideKey;best=a.dist(o);note()}
      if(a.dist(o)<best-.45){best=a.dist(o);if(a.sp>0||g.bay?.phase==='swim')note()}
      if(g.bay?.phase==='sink'&&!g.bay.skipped || g.crown?.phase==='impact'&&!g.crown.assisted)note()
      gap=Math.max(gap,(frame-last)/hz)
      if(mode==='d'&&frame<8*hz){
        push(-54*Math.sin(angle??0),54*Math.cos(angle??0));continue
      }
      if(mode==='d'&&frame===8*hz){
        assert.ok(!g.returning,'held stick taken over')
        up()
        // 回復正向移動以放手位置起算，仍須在第十秒前看到進展。
        best=a.dist(o)
        if(!g.arrived&&!g.lock)continue
      }
      const step=[hunts.seg,hud.step,g.coach.op,g.march?.step,g.watch?.step,g.bay?.run.step,g.crown?.run.step].join('/')
      if(mode==='e'&&!scene&&g.coach.op&&step!==errStep&&frame>=nextError){
        errStep=step;nextError=frame+hz
        const fault=Math.floor(Math.random()*5)
        faults[fault]++
        up()
        if(fault===0){
          const r=act.getBoundingClientRect()
          tap(r.left+r.width/2,r.top+r.height/2);continue
        }
        if(fault===1){
          const a=(angle??0)+Math.PI+(Math.random()-.5)
          push(54*Math.sin(a),-54*Math.cos(a));distract=frame+hz;continue
        }
        if(fault===4&&!leave&&frame>2*hz){
          leave=true
          const prev=spec?hunts.seg:save.cp
          hunts.stop();m.halt();m.title();loadSave()
          if(spec){assert.equal(save.h.cur.seg,prev);assert.ok(hunts.resume())}
          else {assert.equal(save.cp,prev);task=m.run(nextTrek()??save.cp,true)}
          continue
        }
        const stamp=g.time
        g.paused=true;g.input.reset()
        for(let i=0;i<(fault===3?10*hz:hz);i++)g.update(1/hz)
        assert.equal(stamp,g.time);g.paused=false;g.input.reset()
      }
      if(frame<distract)continue
      if(frame===distract&&distract)up()
      if(mode==='a'){
        const cue=hand.on?hand.how+(hot?act.dataset.k:''):''
        if(cue!==expect){expect=cue;next=frame+hz}
        if(cue&&frame>=next){
          if(hand.how==='drag')push(hand.dx,hand.dy)
          else tap(hand.x,hand.y)
          next=frame+hz
        }else if(drag && frame>=next-hz/3)up()
      }else if(mode==='c'){
        if(visible&&frame>=next){tap(hud.mx,hud.my);next=frame+15}
      }else if(hot&&frame>=next){
        up();assert.ok(hit(act.offsetLeft+50,act.offsetTop+50)===act,desc()+hud.root.className);button('act');next=frame+10
      }else if(angle!==null&&!hot)push(54*Math.sin(angle),-54*Math.cos(angle))
      else up()
      if(gap>15 || failures)assert.fail('stalled '+desc()+' gap '+gap)
    }
    assert.ok(spec?home&&hunts.last:cp>=13?home:m.cp===cp+1,'unfinished '+desc())
    if(cp===0 && mode!=='e')assert.ok((walkAt-hatchedAt)/hz<=1.3,'hatch duration '+desc())
    if(cp===0 && mode==='c')assert.ok(walkAt-skipAt<=2,'letterbox skip '+desc())
    if(cp===0)assert.ok(walkBadge,'no full marker after hatching '+desc())
    gap=Math.max(gap,(frame-last)/hz)
    assert.ok(first<=3 && gap<=15 && failures===0,desc()+' '+[first,gap,failures])
    if(spec||cp>=13)assert.ok(!g.playing && !g.watch && !g.march && !g.bay && !g.crown && !hud.carded,'return home')
    if(cp>=16)assert.ok(save.tut[(cp>=21?'watch:':cp===20?'march:':cp>=18?'bay:':'crown:')+cp],'missing stars')
    if(cp===20){
      assert.ok(save.tut.ram && !save.march && nextTrek()===21,'manual ram and finish')
      if(mode==='b'||mode==='c')assert.equal(save.tut['march:20'],3)
    }
    if(cp>=21){
      assert.ok(save.tut.whip && !save.watch?.[cp] && nextTrek()===(cp===21?22:null),'manual sweep and finish')
      if(mode==='b'||mode==='c')assert.equal(save.tut['watch:'+cp],3)
      if(mode==='b')assert.ok(frame/hz >= (cp===21?120:180) && frame/hz <= (cp===21?180:300),'duration '+desc())
    }
    assert.ok(absent<=2 && !jumps && !wrong,desc()+' '+[absent,jumps,wrong])
    up();hunts.stop();m.halt();await task
    console.log(id,name,trial,w,initial,first.toFixed(2),gap.toFixed(2),absent.toFixed(2),jumps,wrong,failures,(frame/hz).toFixed(1),faults.join(','),+leave)
    runs++
    }catch(e){errors++;console.error('FAIL',id,trial,e.message.slice(0,380),e.stack?.split('\n').find(l=>l.includes('novice.mjs')))}
    }
  }
  assert.ok(runs&&!errors,errors+' failed')
  console.log({runs,samples,edges,returns,stillSeconds,hidden,full})
}catch(e){
  const row=e.stack?.match(/data:.*?:(\d+):\d+\)?\n/)?.[1]
  if(row)console.error(src.split('\n')[row-1]?.slice(0,180))
  console.error(e.message.slice(0,450),e.stack?.split('\n').filter(l=>!l.includes('data:')).slice(-6))
  process.exitCode=1
}
