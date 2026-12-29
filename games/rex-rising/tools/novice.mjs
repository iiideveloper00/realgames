import assert from 'node:assert/strict'
import {DirectionalLight,Texture,Vector3} from 'three'
import {src} from './offline-game.mjs'
import {install,layout,checkShell,get,hit,button,cardTap,markerBounds} from './offline-ui.mjs'
import {asset} from './clash-test.mjs'

const noop=()=>{}, data=new Map()
Object.assign(localStorage,{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)})
try {
  const {Game,Missions,Plants,Props,Fx,K,loadSave,save,nextTrek,CP_NAMES}=await import('data:text/javascript,'+encodeURIComponent(src))
  const tex=()=>new Texture(), plants=new Plants(tex(),tex(),tex(),null), props=new Props(tex(),tex(),tex())
  await plants.build(1)
  plants.update=props.update=noop
  const assets={}
  for(const {asset:name} of Object.values(K))assets[name]=asset(name)
  const effects=new Proxy({bombs:[],rifts:[],light:new DirectionalLight()},{get:(o,k)=>o[k]??noop})
  const key='rex-rising-v1', ray=new Vector3()
  let samples=0, runs=0, edges=0, returns=0, stillSeconds=0, hidden=0, full=0
  const required=[0,1,2,10,18,19,20]
  const chapters=process.argv.includes('--march')?[20]:process.argv.includes('--all')?Array.from({length:21},(_,i)=>i):required
  for(const [w,h] of [[640,300],[915,412],[1200,540]])for(const cp of chapters)for(const mode of cp===20?'abcde':required.includes(cp)?'abcd':'c'){
    let seed=cp*101+w
    Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
    data.clear()
    if(cp)data.set(key,JSON.stringify({cp,hatched:true,done:cp>=10,far:cp>=14,reunion:cp>=15,
      tut:cp>=16?{'echo:step':9,'crown:16':cp>=17?3:0,'crown:17':cp>=18?3:0,'bay:18':cp>=19?3:0,'bay:19':cp===20?3:0}:{}}))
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
    const note=()=>{first=Math.min(first,frame/hz);last=frame}
    const desc=()=>JSON.stringify([w,cp,mode,frame/hz,g.coach.op,g.ctx,g.target?.icon,g.player.x,g.player.z,g.target?.x,g.target?.z,g.stalled,g.bay?.phase,g.march?.phase,g.march?.step])
    m.onEnd=()=>{home=true;m.title(true,true)}
    m.onFail=()=>assert.fail('scene '+desc())
    g.onDeath=()=>failures++
    if(cp===20 && w===640 && mode==='a'){
      await (await import('./march-test.mjs')).marchTest({g,m,Fx,save,loadSave,nextTrek,data,key})
    }
    const success=g.success.bind(g)
    g.success=op=>{note();success(op)}
    m.title()
    assert.equal(nextTrek()??save.cp,cp)
    const task=m.run(nextTrek()??save.cp,true)
    let scene
    const tick=async()=>{
      g.update(1/hz)
      // 同一幀讀鏡頭與指引。任務的 await 續段會改變下一幀的場景。
      scene=hud.inCine||hud.carded||g.nook?.in||g.crown&&!g.crown.active||
        g.bay&&['strike','hit','won'].includes(g.bay.phase)||g.echo&&!g.echo.cue||
        !g.crown&&!g.bay&&!g.coach.ask&&(g.lock||g.cine)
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
    for(;frame<(cp===20?340:240)*hz && m.cp===cp && !home;frame++){
      await tick()
      if(m.cp!==cp)break
      if(hud.carded&&get('roam')){up();cardTap('roam');note();continue}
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
      if(visible && lastMark && lastMark.key===g.guideKey && a.x===lastMark.x && a.z===lastMark.z){
        assert.ok(Math.hypot(hud.mx-lastMark.mx,hud.my-lastMark.my)<=4/hz+1e-6,'idle marker >4px/s '+desc())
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
      if(process.env.TRACE && frame%30===0)console.log(desc(),hand.on,hand.dx,hand.dy,drag,a.sp,g.returning,g.arrived,best)
      if(!o)continue
      if(previous!==g.guideKey){previous=g.guideKey;best=a.dist(o);last=frame}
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
      if(mode==='e' && frame%180<45 && !hot){
        const dir=frame%15===0?Math.random()*Math.PI*2:null
        if(dir!==null)push(54*Math.sin(dir),54*Math.cos(dir))
        continue
      }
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
    assert.ok(cp>=13?home:m.cp===cp+1,'unfinished '+desc())
    if(cp===0)assert.ok(walkBadge,'no full marker after hatching '+desc())
    gap=Math.max(gap,(frame-last)/hz)
    assert.ok(first<=10 && gap<=15 && failures===0,desc()+' '+[first,gap,failures])
    if(cp>=13)assert.ok(!g.playing && !g.march && !g.bay && !g.crown && !hud.carded,'return home')
    if(cp>=16)assert.ok(save.tut[(cp===20?'march:':cp>=18?'bay:':'crown:')+cp],'missing stars')
    if(cp===20){
      assert.ok(save.tut.ram && !save.march && nextTrek()===null,'manual ram and finish')
      if(mode==='b'||mode==='c')assert.equal(save.tut['march:20'],3)
    }
    up();m.halt();await task
    console.log(w,cp,CP_NAMES[cp],mode,first.toFixed(2),gap.toFixed(2),failures,(frame/hz).toFixed(1))
    runs++
  }
  assert.ok((edges && returns || process.argv.includes('--march')) && stillSeconds && hidden && full)
  console.log({runs,samples,edges,returns,stillSeconds,hidden,full})
}catch(e){
  const row=e.stack?.match(/data:.*?:(\d+):\d+\)?\n/)?.[1]
  if(row)console.error(src.split('\n')[row-1]?.slice(0,180))
  console.error(e.message.slice(0,450),e.stack?.split('\n').filter(l=>!l.includes('data:')).slice(-6))
  process.exitCode=1
}
