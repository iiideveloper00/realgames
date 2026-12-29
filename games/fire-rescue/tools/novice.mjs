// node tools/novice.mjs [all|1,15,daily-house,call-park,joy-pump] [abcde] [915,640]
import { Worker,isMainThread,workerData } from 'node:worker_threads'
import { daily, call, rng, shiftDay } from '../src/daily.ts'
import { today } from '../src/game/hub.ts'
import { Vector3 } from 'three'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import { mk } from './sim.mjs'
import { boomPanel } from './boom.mjs'
import { App } from '../src/game/app.ts'
import { Coach } from '../src/game/coach.ts'
import { Input } from '../src/game/input.ts'
import { view } from '../src/game/screen.ts'
import { actionAt, markerBox } from '../src/game/guidance.ts'
import { I } from '../src/game/icons.ts'
import { MISSIONS } from '../src/missions.ts'
const noop=()=>{}, dt=1/30
globalThis.matchMedia=()=>({matches:true})
export function phone(index){
  const {save,pl,stub,vm}=mk()
  save.seen={}
  for(const m of MISSIONS.slice(0,index))save.best[m.id]={time:90,stars:2,saved:m.need}
  const surface=Object.assign(new EventTarget(),{append:noop}),input=new Input(surface)
  input.simple=true
  const controls={}
  input.button=(_,k,o)=>{
    const b=controls[k]=Object.assign(new EventTarget(),{classList:{add:noop,remove:noop}})
    Input.prototype.button.call(input,b,k,o)
  }
  const panel=()=>{
    const root=Object.assign(boomPanel(),{append:noop,classList:{add:noop,remove:noop,toggle:noop}})
    for(let j=0;j<9;j++)root.querySelector('[data-a=p'+j+']').firstElementChild={setAttribute:noop}
    root.querySelector('.pipeTime b').parentElement=root
    return root
  }
  return Object.assign(Object.create(App.prototype),{
    save,pl,input,vm,controls,coach:new Coach(save.seen),fg:true,framed:true,sync:true,mode:'title',noRender:true,
    active:true,scr:panel(),ui:panel(),hud:stub({el:panel()}),audio:stub(),lost:new Map(),q:{tier:0},soon:[],pinup:noop,
    screen(cls,html,on={}){this.actions=on;this.html=html;return this.panel=panel()}
  })
}
function checkOverlap(p,box,what){
  const [l,t,r,b]=markerBox(p.x,p.y,p.k)
  const width=Math.max(0,Math.min(r,box[2])-Math.max(l,box[0]))
  const height=Math.max(0,Math.min(b,box[3])-Math.max(t,box[1]))
  assert.ok(width*height <= .3*(r-l)*(b-t),what+' '+[l,t,r,b]+' vs '+box)
}
// 逐格累計實際顯示的像素路程，不能只比較一秒前後（跳回原位也算）。
function stationary(w){
  const h=w===640?300:w===915?412:w*9/20
  Object.assign(view,{w,h});globalThis.innerWidth=w;globalThis.innerHeight=h
  const app=phone(0)
  app.menu();app.actions.go()
  const r=app.run,g=r.h.guide,{x,z}=r.p
  let last,id,total=0
  const history=[]
  for(let n=0;n<180;n++){
    app.input.poll(dt);r.update(dt)
    assert.equal(r.p.x,x);assert.equal(r.p.z,z)
    assert.ok(!g.hidden && r.trail.m.visible && g.pin,'開場就要看得到目的地和光路')
    if(n<93)continue
    assert.ok(!g.hidden && r.trail.m.visible && g.pin.icon==='straight')
    id??=g.goal.id;assert.equal(g.goal.id,id)
    const p=g.pin,at=[Math.round(p.x),Math.round(p.y)]
    assert.ok(Math.abs(at[0]-g.raw[0])<=1 && at[1]<g.raw[1])
    if(last){
      const d=Math.hypot(at[0]-last[0],at[1]-last[1])
      history.push(d);total+=d
      if(history.length>30)total-=history.shift()
      assert.ok(total<=4,'idle marker '+[w,n,total,at])
    }
    last=at
  }
  app.free()
}
function play(job,kind,w,seed){
  const {index,m,label}=job,random=rng(label+'/'+seed),h=w===640?300:w===915?412:w*9/20
  Object.assign(view,{w,h});globalThis.innerWidth=w;globalThis.innerHeight=h
  const app=phone(index),i=app.input
  app.menu();assert.match(app.html,/data-a="go"/)
  if(m.joy){
    app.save.veh=index;app.actions.more();app.actions.sq();app.actions.joy()
  }else if(m.id==='daily'){
    app.start(m)
  }else{
    if(m.id==='call'){app.save.days[today()]={stars:1};app.save.call.no=job.no}
    assert.equal(app.nextJob(),m);app.actions.go()
  }
  assert.ok(['play','drive'].includes(app.mode))
  let operable=Infinity,blank=0,blind=0,jumps=0,previous,prev2,wrongStep='',wander=0,angle=0,interruptions=0
  const interrupt=mode=>{
    const r=app.d??app.run??app.tw,clock=()=>[r.t,r.x,r.p?.x,r.p?.z,r.sim?.s?.n,r.sim?.t,r.sim?.n,app.t]
    const before=clock()
    if(mode===2)app.pause(true)
    else{
      if(mode===3)document.hidden=true
      else app.away=true
      app.life();assert.ok(app.frozen)
      app.frame(performance.now()+10000)
      document.hidden=false;app.away=false;app.life()
    }
    assert.ok(app.paused);app.actions.r()
    assert.ok(!app.frozen&&!app.paused)
    assert.deepEqual(clock(),before)
    interruptions++
  }
  let ticks=0,first=Infinity,last=0,gap=0,samples=0,progress=0,prev='',due=0,manual=0
  const emit=(b,type,[x,y])=>b.dispatchEvent(Object.assign(new Event(type),{pointerType:'touch',pointerId:2,clientX:x,clientY:y}))
  const tap=(b,at)=>{emit(b,'pointerdown',at);emit(b,'pointerup',at)}
  let debug='',lastGuide
  for(;ticks<30*650 && app.mode!=='result' && app.mode!=='title';ticks++){
    const t=ticks*dt,drive=app.mode==='drive',r=app.run??app.tw,g=drive?app.roadGuide:r.h.guide
    assert.ok(g)
    if(g!==lastGuide){lastGuide=g;progress=g.progress;previous=prev2=undefined;wrongStep='';wander=0}
    if(i.enabled || app.actions.p0 || app.panel.querySelector('.basketDrag') && (m.boom||m.ridge))operable=Math.min(operable,t)
    i.poll(dt)
    if(kind==='d' && ticks===0){emit(i.el,'pointerdown',[100,130]);emit(i.el,'pointermove',[100,210]);i.poll(0)}
    if(kind==='d' && ticks===240){emit(i.el,'pointerup',[100,210]);i.poll(0)}
    const d=app.coach.cur,q=g.pin
    const key=d?.id??''
    if(key!==prev){prev=key;due=t+1}
    const step=r?.pipes?'pipe'+r.pipes.next+'/'+g.successes:g.goal?.id+'@'+g.action+'#'+g.successes
    if(kind==='e' && (g.pin || r?.pipes) && g.freeze<=0 && step!==wrongStep && !r?.done && !r?.res){
      wrongStep=step
      const op=Math.floor(random()*5)
      if(op===0 && app.controls.primary)tap(app.controls.primary,actionAt(g.left))
      else if(op<=1){wander=18+Math.floor(random()*40);angle=random()*Math.PI*2}
      else interrupt(op)
    }
    const follow=kind==='a',back=kind==='d' && t<8 || kind==='e' && wander-->0
    if(kind==='e' && back){i.mx=Math.cos(angle);i.my=Math.sin(angle)}
    if(!back && (!q || !g.hidden || g.action && (follow || kind==='b')) && (!follow || d && t>=due)){
      const at=follow?d.at:q&&[q.x,q.y]
      if(m.boom && g.pin){
        if(g.action && (follow || kind==='b'))tap(app.controls.primary,actionAt(g.left))
        else if(follow && d.v){
          const b=app.panel.querySelector('.basketDrag')
          emit(b,'pointerdown',at);emit(b,'pointerup',[at[0]+d.v[0],at[1]+d.v[1]])
        }else tap(app.panel.querySelector('.basketDrag'),at)
      }else if(m.tower && follow && d.v){
        const end=[at[0]+d.v[0],at[1]+d.v[1]]
        emit(i.el,'pointerdown',at);emit(i.el,'pointermove',end);emit(i.el,'pointerup',end)
      }else if(m.ridge && g.pin && (r.sim.task==='water'||r.sim.task==='line')){
        const b=app.panel.querySelector('.slope')
        if(follow && d.v){
          emit(b,'pointerdown',at)
          for(let j=1;j<=10;j++)emit(b,j===10?'pointerup':'pointermove',[at[0]+d.v[0]*j/10,at[1]+d.v[1]*j/10])
        }else if(kind==='b' && g.action)tap(app.controls.primary,actionAt(g.left))
        else tap(b,at)
      }else if(m.id==='pipes' && r.pipes.next!==undefined){app.actions['p'+r.pipes.next]()}
      else if(q && (follow || ticks%9===0 || kind==='b')){
        if(g.action && (kind==='b' || follow && at[0]===actionAt(g.left)[0]))tap(app.controls.primary,actionAt(g.left))
        else if(kind==='b'){
          const x=q.x-w/2,y=q.y-h/2,l=Math.hypot(x,y)||1
          i.mx=x/l;i.my=y/l
        }else tap(i.el,at)
      }
      if(follow)due=t+1
    }
    if(drive)app.drive(dt);else r.update(dt)
    // 模擬同步換場，抵達當格已釋放行車相機。下一格改查新場景的投影。
    if(drive && app.mode!=='drive')continue
    if(g.progress!==progress){
      first=Math.min(first,t+dt);gap=Math.max(gap,t-last);last=t;progress=g.progress
    }
    if(process.env.TRACE && (debug!==g.goal?.id || ticks%120===0)){
      debug=g.goal?.id;console.log(t.toFixed(1),debug,g.action,g.idle.toFixed(1),g.distance.toFixed(1),r?.p?.x.toFixed(2),r?.p?.z.toFixed(2),g.path.at(-1),g.helping,r?.work)
    }
    if(!r?.done && !r?.res && app.mode!=='result'){
      const valid=r?.pipes?r.pipes.next!==undefined:g.goal && g.pin && !g.hidden
      if(valid || g.age<3 || r?.sim?.task==='dawn')blank=0
      else blind=Math.max(blind,blank+=dt)
      if(valid && !r?.pipes){
        const p=g.pin,icons=g.memo.steps.slice(0,-1).split(',')
        assert.ok(icons.every(k=>I[k]) && new Set(icons).size===3 && icons[g.step]===p.icon && p.icon===g.goal.icon,'steps '+[label,t,icons,p.icon])
        if(previous && prev2 && prev2.id===g.goal.id && previous.id===g.goal.id &&
           Math.hypot(p.x-prev2.x,p.y-prev2.y)<8 && Math.hypot(p.x-previous.x,p.y-previous.y)>w*.22){jumps++;console.error('JUMP',label,t,prev2,previous,p.x,p.y,p.off)}
        prev2=previous;previous={x:p.x,y:p.y,id:g.goal.id}
      }else previous=prev2=undefined
    }
    if(ticks%15===0 && !r?.done && !r?.res && app.mode!=='result'){
      samples++
      if(m.id==='pipes'){
        const expected=[2,3,5,6].includes(r.pipes.next)?'elbow':'pipe'
        assert.equal(g.memo.steps,'straight,'+expected+',heat1')
        const tiles=r.pipes.cells,j=r.pipes.next,path=[0,1,2,5,4,3,6,7,8]
        assert.ok(j!==undefined && r.pipes.state.left[j]>0 && tiles[j].className==='target')
        assert.ok(path.slice(0,path.indexOf(j)).every(k=>tiles[k].className==='wet'))
        continue
      }
      const p=g.pin
      assert.ok(p && I[p.icon] && (!g.action || I[g.action]) && Number.isFinite(p.x+p.y+p.a) && p.x>=28 && p.x<=w-28 && p.y>=28 && p.y<=h-28,'marker '+t)
      const target=g.goal
      assert.deepEqual([p.wx,p.wy,p.wz,p.icon],[target.x,target.y,target.z,target.icon])
      const cam=drive?app.d.cam:r.w?.cam??r.cam
      const uv=new Vector3(p.wx,p.wy,p.wz).project(cam)
      assert.equal(g.memo.hidden,String(g.hidden))
      assert.ok(markerBox(p.x,p.y,p.k)[1]>=Math.max(20,view.top)+55,'steps '+[w,m.id,t])
      if(!p.off){
        assert.ok(Math.hypot((1+uv.x)*w/2-g.raw[0],(1-uv.y)*h/2-g.raw[1])<2,'projection '+[m.id,t])
        assert.ok(Math.abs(p.x-g.raw[0])<1 && p.a===Math.PI,'vertical '+[w,m.id,t])
        if(p.k)checkOverlap(p,g.targetBox,'target '+[w,m.id,t])
        else assert.ok(p.y<=Math.max(86,g.raw[1]-34),'arrow '+[w,m.id,t,p.x,p.y,g.raw])
      }else assert.ok(p.x<=w*.32||p.x>=w*.68||p.y<=120||p.y>=h-76,'edge '+t)
      // 連 22px 箭頭都放不下時，必須停在步驟列下緣，只能顯示小箭頭。
      if(g.playerBox[1]<97 && Math.abs(p.x-(g.playerBox[0]+g.playerBox[2])/2)<64){
        assert.equal(p.k,0);assert.equal(p.y,86)
      }else checkOverlap(p,g.playerBox,'player '+[w,m.id,t])
      const icons=g.memo.steps.slice(0,-1).split(',')
      assert.equal(new Set(icons).size,3)
      assert.equal(icons[g.step],p.icon)
      if(g.trail){
        const dots=g.trail.dots
        assert.equal(g.trail.m.visible,!g.hidden)
        assert.ok(!g.memo.path && dots.material.depthTest)
        if(!g.hidden && g.trail.len>1){
          assert.ok(dots.count>0,'floor lights '+t)
          const matrix=dots.instanceMatrix.array
          const map=r.map()
          for(let j=0;j<dots.count;j++){
            const x=matrix[16*j+12],y=matrix[16*j+13],z=matrix[16*j+14]
            const k=Math.floor((z-map.z0)/map.cs)*map.nx+Math.floor((x-map.x0)/map.cs)
            assert.ok(y>0 && y<.03 && !map.wall(k),'floor '+[m.id,t,x,y,z])
          }
        }
      }else assert.ok(g.memo.path?.startsWith('translate(') && !/NaN|Infinity/.test(g.memo.path),'beam '+t)
      if(r?.p && !r.pipes){
        const map=r.map()
        assert.ok(g.path.length && Math.hypot(g.path[0][0]-r.p.x,g.path[0][1]-r.p.z)<1.1,'route start '+t)
        const [endX,endZ]=g.path.at(-1)
        assert.ok(Math.hypot(endX-p.wx,endZ-p.wz)<(p.icon==='straight'?6.95:2.6),'route end '+[t,target.id,endX,endZ,p.wx,p.wz])
        for(let j=1;j<g.path.length;j++){
          const [x,z]=g.path[j],k=m.harbor||m.cushion?map.idx(x,z):r.w.sim.L.idx(x,z)
          assert.ok(!map.wall(k) && Math.hypot(x-g.path[j-1][0],z-g.path[j-1][1])<=map.cs+.001,'route gap '+t)
        }
      }
      if(g.action){
        const [x,y]=actionAt(g.left)
        const b=g.ui.primary
        assert.equal(b.style.transform,'translate('+x+'px,'+y+'px)')
        assert.ok(x-52>=0 && y-52>=0 && x+52<=w && y+52<=h,'clipped button '+[w,h,x,y])
        assert.ok(Math.abs(x-p.x)>=86 || Math.abs(y-p.y)>=89,'button overlap '+[m.id,t,x,y,p.x,p.y,p.k])
      }
    }
    if((m.harbor || m.cushion) && r.done){
      assert.ok(g.hidden && !r.trail.m.visible && !i.enabled && !app.coach.cur)
    }
    if(g.idle>16)throw Error('stuck '+[m.id,kind,t,g.goal?.id,g.distance,r?.p?.x,r?.p?.z])
    manual=g.successes
  }
  const t=ticks*dt
  gap=Math.max(gap,t-last)
  const fail=+(m.joy?!app.save.joy[m.joy]:!app.shownResult?.ok)
  console.log([w,label,kind+(seed||''),operable.toFixed(2),first.toFixed(2),gap.toFixed(2),blind.toFixed(2),jumps,fail,t.toFixed(1),samples,manual,interruptions].join(' '))
  assert.equal(app.mode,m.joy?'title':'result');assert.equal(fail,0)
  assert.ok(operable<=6 && first<=10 && gap<=15 && blind<=2 && !jumps,'guidance '+[label,kind,seed,first,gap,blind,jumps])
  if(!m.joy)app.actions.out()
  assert.equal(app.mode,'title');app.free()
}
function cases(){
  const jobs=MISSIONS.map((m,index)=>({index,m,label:m.id}))
  const days=new Map()
  for(let n=0;n<64 && days.size<13;n++){
    const m=daily(shiftDay('2026-12-27',n))
    if(!days.has(m.kind))days.set(m.kind,m)
  }
  assert.equal(days.size,13)
  for(const m of days.values())jobs.push({index:MISSIONS.length,m,label:'daily-'+m.kind})
  for(let no=0;no<8;no++){
    const m=call(no,true)
    jobs.push({index:MISSIONS.length,m,no,label:'call-'+m.kind})
  }
  for(const [index,joy] of ['pump','ladder','rescue'].entries())jobs.push({m:{joy},index,label:'joy-'+joy})
  return jobs
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const start=performance.now(),filter=(process.argv[2]??'all').split(',')
  const jobs=cases().filter((j,n)=>filter.includes('all')||filter.includes(String(n+1))||filter.includes(j.label))
  assert.ok(jobs.length)
  console.log('width level kind control progress gap blind jumps fail seconds samples actions resumes')
  if(isMainThread && jobs.length>6){
    const batches=Array.from({length:4},(_,i)=>jobs.filter((_,n)=>n%4===i).map(j=>j.label))
    const results=await Promise.all(batches.map(labels=>new Promise((resolve,reject)=>{
      const worker=new Worker(new URL(import.meta.url),{workerData:labels,argv:process.argv.slice(2)})
      worker.on('error',reject);worker.on('exit',resolve)
    })))
    console.log('batches',results,'total seconds',((performance.now()-start)/1000).toFixed(1))
    if(results.some(Boolean))process.exitCode=1
  }else{
  let count=0,errors=0
  for(const w of (process.argv[4]??'915').split(',').map(Number)){
    stationary(w)
    for(const job of jobs.filter(j=>!workerData || workerData.includes(j.label)))for(const kind of process.argv[3]??'abcde')for(const seed of kind==='e'?[28,119,911]:[0]){
      const prior=Math.random
      Math.random=rng('world/'+job.label+'/'+seed)
      try{play(job,kind,w,seed);count++}
      catch(e){console.error('FAIL',w,job.label,kind,seed,e.stack);errors++}
      finally{Math.random=prior;document.hidden=false}
    }
  }
  console.log('passed',count,'failed',errors,'seconds',((performance.now()-start)/1000).toFixed(1))
  if(errors)process.exitCode=1
  }
}
