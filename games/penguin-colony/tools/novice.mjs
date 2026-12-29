import sim from './bundle.mjs'
import assert from 'node:assert/strict'
const {Game,project,Layout,steps,upgrade,edgeZ,crackZ,BERGS}=sim
const screens=[[640,300],[915,412],[1280,720]]
const begin=performance.now()
function session(level,kind,seed,screen) {
  const [w,h]=screen,ui=new Layout(),p={x:0,y:0,z:0}
  let g=new Game(),state=seed
  if(level<7)g.start(level)
  else g.daily(20261227+level-7)
  const random=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296)
  g.view(w,h);ui.size(w,h,seed===2)
  const tap={x:0,z:0,marker:true},v={mx:0,my:0,btn:false,tapWorld:null}
  let first=Infinity,wait=0,longest=0,missing=0,gap=0,prev=-1,age=0,shots=0
  let wrong=false,paused=false,background=false,loaded=false,progress=-1,jumps=0,lastX=0,lastY=0
  let oldSlot=-1,oldStage=-1
  for(let i=0;i<60*360&&g.mode==='play';i++){
    const a=g.goal,s=g.s,f=g.frame,t=i/60
    const tag=10000*s.ally+100*s.round+10*s.stage+(g.film?1000:0)
    if(tag!==prev){age=0;prev=tag;wrong=random()<.83}
    if(!g.film){
      if(i%30===0){
        shots++
        assert.equal(a.icon,steps[g.level][a.slot])
        assert.equal(a.slot,[0, s.stage===0?0:s.stage===5?2:1, [0,1,1,2][s.stage], s.stage, Math.min(2,s.stage), Math.max(0,s.stage-1), s.stage][g.level])
        assert((a.locked||f.ring.r>0&&f.path.n>0)&&Number.isFinite(a.dist),JSON.stringify([level,kind,g.level,s.stage,t,a.dist,f.ring.r,f.path.n]))
        project(f.cam,w,h,a.x,a.y+.74,a.z,p)
        ui.locate(w,h,p.x,p.y,p.z>1)
        const {x,y}=ui
        assert(x>=32&&x<=w-32&&y>=32&&y<=h-32)
        assert(Math.abs(x-w/2)>=112||y>=94,'步驟重疊')
        assert(x<=w-110||y>=105,'暫停重疊')
        assert(Math.hypot(x-ui.bx,y-ui.by)>=94&&Math.hypot(x-ui.cx,y-ui.cy)>=95,'搖桿或動作重疊')
        if(oldSlot===a.slot&&oldStage===s.stage&&Math.hypot(lastX-x,lastY-y)>w*.55)jumps++
        lastX=x;lastY=y;oldSlot=a.slot;oldStage=s.stage
        for(let j=0;j<f.path.n*3;j+=3){
          const x=f.path.data[j],z=f.path.data[j+2]
          if(f.under)continue
          if(g.level===1)assert(Math.abs(z-crackZ(x))>1.28)
          if(f.place==='edge')assert(z>=edgeZ(x)+.28)
          for(const rock of BERGS(f.place))assert(Math.hypot(x-rock.x,z-rock.z)>=rock.r-.001,'冰山')
        }
      }
      gap=a.icon&&(a.locked||f.ring.r&&f.path.n)?0:gap+1/60;missing=Math.max(gap,missing)
      if(a.progress!==progress){progress=a.progress;wait=0}else wait+=1/60
      longest=Math.max(wait,longest)
    }else {wait=0;oldSlot=-1}
    v.mx=v.my=0;v.tapWorld=null;v.btn=false
    const act=a.near||a.locked
    const slow=kind===0&&age<1
    if(kind===3&&t<8||kind===4&&wrong&&age<1.4){
      v.mx=-a.ux;v.my=-a.uy;v.btn=kind===4&&random()<.09
    }else if(kind===2){
      if(i%35===0){tap.x=a.x;tap.z=a.z;v.tapWorld=tap}
    }else if(!slow){
      if(!act){v.mx=a.ux;v.my=a.uy}
      v.btn=!!a.act&&i%(kind===0?64:23)===0
    }
    if(kind===4){
      if(!paused&&t>3||!background&&t>6){
        g.pause();const at=f.t;g.step(paused?10:2,v);assert.equal(f.t,at);g.resume()
        if(paused)background=true
        paused=true
      }
      if(!loaded&&t>11){
        g.checkpoint();const next=new Game(upgrade(JSON.stringify(g.save)))
        next.view(w,h);next.start(g.level,{resume:true})
        assert.equal(next.s.stage,s.stage);assert.equal(next.frame.t,f.t);assert.equal(next.x,g.x)
        g=next;loaded=true;continue
      }
    }
    const prevX=g.x,prevZ=g.z,dist=a.dist
    g.step(1/60,v)
    if(first===Infinity&&((dist-g.goal.dist>.002&&(g.x!==prevX||g.z!==prevZ)&&!a.help)||g.s.stage>0))first=t+1/60
    g.evs.length=0;age+=1/60
  }
  const row={level,kind,seed,w,first,longest,missing,seconds:g.frame.t,shots,jumps}
  if(first>10||longest>15||missing>2||jumps||g.mode!=='win'){
    console.error('FAIL',row,g.level,g.s.stage,g.s.round,g.goal.dist,g.x,g.y,g.z,g.goal.act)
    process.exitCode=1
  }
  return row
}
let count=0
const levels=(process.env.LV||'1,2,3,4,5,6,7,8,9').split(',').map(Number)
for(const l of levels){
  const results=[]
  for(let k=0;k<5;k++)for(let seed=1;seed<=(k===4?3:1);seed++)
    for(const screen of screens)results.push(session(l,k,seed,screen))
  count+=results.length
  const max=k=>Math.max(...results.map(r=>r[k])).toFixed(2)
  console.log(l,'first',max('first'),'stall',max('longest'),'missing',max('missing'),'jumps',max('jumps'),'times',results.filter((_,i)=>i%3===0).map(r=>r.seconds.toFixed(1)).join('/'))
}
console.log(count,'runs',process.exitCode?'FAILED':'PASS',((performance.now()-begin)/1000).toFixed(2)+'s')

