import { done } from './load.mjs'
import { assets, Game, Input, saves, land, aim } from './fixtures.mjs'
import assert from 'node:assert/strict'
const args=process.argv.slice(2).map(a=>a.replace(/^--\w+=/,''))
const chosen=args.find(a=>/^[1-7]$/.test(a)),who=args.find(a=>/^[abcde]$/.test(a))
const start=performance.now()
let fails=0,passed=0
function check(g){
  const {target:t,n,path,steps,step}=g.guide,p=g.p
  assert(t&&Number.isFinite(t.x+t.y+t.z)&&t.r>0,'target')
  assert.equal(t.icon,steps[step]);assert.equal(t.icon,g.cue.icon)
  assert(n>=2 && n*2<=path.length,'route missing')
  assert(Math.hypot(path[0]-p.x,path[1]-p.z)<.02,'route start')
  assert(Math.hypot(path[2*n-2]-t.x,path[2*n-1]-t.z)<.02,'route end')
  assert(Math.abs(p.x)<240 && Math.abs(p.z)<240,'edge')
  const max=p.S*2.4+.01
  for(let i=0;i<n;i++){
    const x=path[i*2],z=path[i*2+1]
    assert(Number.isFinite(x+z)&&land.depthAt(x,z)<max,'deep water '+x+','+z)
    if(i)assert(Math.hypot(x-path[2*i-2],z-path[2*i-1])<Math.max(3.5,g.distance/(n-1)*2),'route gap')
  }
  for(const a of g.actors){
    if(!a.on||!a.id||a.S<.8)continue
    const e=a.el,dx=p.x-e.x,dz=p.z-e.z
    if(g.under&&a.id===2){
      for(const l of e.legs)assert(Math.hypot(l.x-p.x,l.z-p.z)>.22,'leg')
    }else{
      const X=dx*Math.cos(e.yaw)-dz*Math.sin(e.yaw),Z=dx*Math.sin(e.yaw)+dz*Math.cos(e.yaw)
      assert((X/(.73*a.S))**2+(Z/(1.46*a.S))**2>=1,'body '+a.id)
    }
  }
}
function simulate(level,player,seed){
  const save=saves.fresh(),g=new Game(assets,save),input=new Input()
  let rng=seed
  const random=()=>((rng=(1664525*rng+1013904223)>>>0)/4294967296)
  save.progress=level;g.home();g.play()
  let key='',since=0,first=Infinity,gap=0,worst=0,missing=0,prev=g.progress,leave=false,pauses=0,follow=false
  let seconds=0,previousX=g.p.x,previousZ=g.p.z,steep=0,frames=0,maxPitch=0
  try{
    for(let f=0;f<60*(level===7?900:220);f++){
      seconds=f/60
      if(g.mode==='result'||(level===7&&g.index===3&&g.acting))break
      if(g.mode==='play'){
        if(f%30===0)check(g)
        if(!g.guide.target)missing+=1/60
        const t=g.guide.target,k=g.index+'-'+g.op
        if(k!==key){key=k;since=f;follow=false}
        const wait=(f-since)/60
        input.stick.x=input.stick.y=0
        if(!g.acting){
          if(player==='d'&&seconds<8)aim(g,input,-1)
          else if(player==='d'&&seconds<8.35){ /* release */ }
          else if(player==='e'&&wait<1.45){
            aim(g,input,random()<.8?-1:1)
            if(random()<.06)input.press()
            if(f%47===0){
              g.pause=true;const time=g.time
              g.tick(10,input);assert.equal(g.time,time);g.pause=false;pauses++
            }
          }else if(player==='c'){
            if(f%33===0)input.tap(t.x,t.z)
          }else{
            if(g.hint&&wait>=1)follow=true
            if(player!=='a'||follow){
              if(g.button?.ready && (player!=='a'||g.mainReady))input.press()
              if(!g.mainReady)aim(g,input)
            }
          }
        }
        if(player==='e'&&!leave&&g.index>0&&!g.acting&&g.age>.25){
          const index=g.index;g.home();g.play();assert.equal(g.index,index);leave=true;input.reset()
        }
      }
      g.tick(1/60,input)
      const {x,y,z,tx,ty,tz}=g.cam
      const pitch=Math.atan2(y-ty,Math.hypot(tx-x,tz-z))*180/Math.PI
      assert(Number.isFinite(pitch),'camera pitch')
      frames++;if(pitch>22)steep++
      maxPitch=Math.max(maxPitch,pitch)
      const moved=Math.hypot(g.p.x-previousX,g.p.z-previousZ)
      assert(moved<.25,'teleport '+moved)
      previousX=g.p.x;previousZ=g.p.z
      if(g.progress!==prev){prev=g.progress;first=Math.min(first,seconds);gap=0}
      else if(g.mode==='play'){gap+=1/60;worst=Math.max(worst,gap)}
    }
    assert(g.mode==='result'||level===7&&g.index===3&&g.acting,'timeout')
    assert(steep/frames<.03,'pitch >22° for '+steep+'/'+frames)
    assert(first<=10&&worst<=15&&missing<=2,'timing')
    if(player==='e')assert(leave&&pauses>0)
    if(['a','b','c'].includes(player))assert.equal(g.assists,0,'needed rescue')
    passed++
  }catch(e){
    fails++;console.error('FAIL',level,player,seed,'t',seconds.toFixed(1),'cue',g.index,'d',g.distance.toFixed(2),e.message)
  }
  return [first,worst,missing,seconds,maxPitch,100*steep/frames]
}
try{
  console.log('level player first maxIdle noTarget finish (seconds) maxPitch° >22°% failures')
  for(const level of chosen?[+chosen]:[1,2,3,4,5,6,7]){
    for(const player of who?[who]:['a','b','c','d','e']){
      const before=fails
      const results=(player==='e'?[42,1337,5315]:[1]).map(seed=>simulate(level,player,seed))
      console.log(level,player,...results[0].map((_,i)=>Math.max(...results.map(r=>r[i])).toFixed(1)),fails-before)
    }
  }
}finally{await done()}
console.log('passed',passed,'failed',fails,'wall',((performance.now()-start)/1000).toFixed(1),'s')
process.exitCode=fails?1:0
