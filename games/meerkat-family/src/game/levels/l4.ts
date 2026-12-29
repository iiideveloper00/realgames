import type {Level,Step} from '../game.ts'
import {bearing,clamp,distance,holes,point} from '../world.ts'

export const cover=[point(-7,19),point(5,28),point(10,39)]
export const lost=[point(-3,9),point(-3,23),point(6,33),point(12,41)]
const home=holes[16],steps:Step[]=[]
for(let round=0;round<3;round++){
  const from=round?cover[round-1]:point(),to=cover[round],child=lost[round]
  steps.push({kind:'call',from,to:from,instant:true,round},
    {kind:'join',from,duration:2.3,round},{kind:'march',from,to,arrive:true,round})
  if(round<2)steps.push({kind:'stand',from:to,to,round,radius:2},
    {kind:'sky',from:to,round,duration:14,az:round?1.52:-1.42},
    {kind:'hide',from:to,duration:5,round})
  steps.push({kind:'carry',from:to,to:child,round},
    {kind:'return',from:child,to,round,arrive:true},
    {kind:'release',from:to,duration:3.5,round})
}
steps.push({kind:'cloud',from:cover[2],to:point(10,49),arrive:true,round:3},
  {kind:'fall',from:point(10,49),duration:2.2,round:3},
  {kind:'rescue',from:point(10,49),to:lost[3],round:3},
  {kind:'escape',from:lost[3],to:home,arrive:true,round:3},
  {kind:'sweep',from:home,duration:3.5,round:3},{kind:'den',from:point()})
const order=[8,9,7,7]
export const straggler=(j:number)=>order[j]
const escort:Level={
  sky:'noon',steps,
  onEnter(g){
    const k=g.kind
    g.carried=k==='return'||k==='escape'&&!g.rescue?straggler(g.round):-1
    if(k==='rescue'){g.foe.x=lost[3].x;g.foe.z=lost[3].z}
    if(k==='stand'||k==='fall'||k==='sweep')g.sound('wing')
    if(k==='hide')g.sound('soil')
    if(k==='escape'||k==='rescue')g.sound('sky')
    if(k==='escape'&&g.rescue){
      g.carried=-1
      const aunt=g.actors[3]
      aunt.x=home.x+1;aunt.z=home.z;g.hold=0
    }
    if(k==='carry'||k==='rescue'){
      const a=g.actors[straggler(g.round)],s=lost[g.round]
      a.x=s.x;a.z=s.z
    }
    g.speedLimit=k==='march'||k==='cloud'?3.6:k==='return'?4.4:8
  },
  guide(g){
    const k=g.kind
    g.steps[0]='call';g.steps[1]=k==='sky'?'sky':'stand';g.steps[2]='carry'
    g.slot=k==='call'||k==='march'||k==='cloud'?0:g.watch||k==='stand'?1:2
    if(k==='march'||k==='cloud')g.steps[0]='walk'
    if(k==='return')g.steps[2]='head'
    if(k==='escape')g.steps[2]='hole'
    if(k==='rescue'&&g.action)g.action='carry'
    g.mark=g.steps[g.slot]
  },
  onTick(g,dt){
    if((g.kind==='rescue'||g.kind==='escape')&&!g.rescue&&g.helping){
      const escaping=g.kind==='escape'
      g.rescue=true;g.penalty++;g.sound('kit')
      if(escaping){g.foe.x=g.hero.x;g.foe.z=g.hero.z}
      g.enter(steps.findIndex(s=>s.kind==='escape'))
      if(escaping)g.helping=g.assisted=true
    }
    return false
  },
  actors(g,dt){
    const k=g.kind,p=g.hero,j=g.round,t=g.time,dad=g.actors[1],aunt=g.actors[3],s=lost[j]
    for(let i=1;i<7;i++)g.actors[i].sink=2
    if(j===3){
      dad.sink=0;dad.x=home.x-1;dad.z=home.z;dad.pose='stand';dad.yaw=bearing(dad,p)
      if(g.rescue){
        aunt.sink=0
        if(g.carried!==7&&k==='escape'){
          aunt.move(g.foe.x,g.foe.z,dt,13)
          if(distance(aunt,g.foe)<.8){g.carried=7;g.sound('kit')}
        }else aunt.move(home.x+.84,home.z,dt,10)
      }
    }
    if(k==='fall')p.pose='stand'
    if(k==='escape'&&Math.floor(t/2.7)!==Math.floor((t-dt)/2.7))g.sound('kit')
    if(k==='hide'||k==='sweep'){p.pose='dive';p.sink=k==='hide'?clamp(Math.sin(Math.PI*t/5))*.54:clamp(t-.45)*1.52}
    for(let i=7;i<=9;i++){
      const a=g.actors[i],behind=i===straggler(j),gap=1.3+(i-7)*1.1
      a.wag=a.lift=a.sink=0;a.pose='';a.carrier=-1
      if(g.rescue&&i===7&&g.carried<0&&k==='escape'){
        a.x=g.foe.x;a.z=g.foe.z;a.pose='lie';a.speed=0
      }else if(g.carried===i){
        a.roll=0;a.carrier=g.rescue?3:0;a.pose='curl';a.speed=0
        const adult=g.actors[a.carrier];a.x=adult.x;a.z=adult.z;a.yaw=adult.yaw+1.57
      }else if(behind&&k!=='call'&&k!=='join'&&k!=='return'&&k!=='release'&&k!=='sweep'){
        a.move(s.x,s.z,dt,4)
        if(a.speed<.3)a.pose=j===3?'lie':'feed'
        if(k==='fall')a.roll=.82*clamp(t*3)
      }else{
        a.roll=0
        const hide=k==='hide'||k==='sweep',b=hide?g.def.from:p
        const u=p.yaw+(i-8)*.48
        a.move(b.x-(hide?(i-8)*.65:gap*Math.sin(u)),b.z-(hide?.28:gap*Math.cos(u)),dt,6.5,.16)
        if(hide){a.pose='dive';a.sink=k==='sweep'?clamp(t*2)*1.5:Math.max(0,Math.sin(t*.63))*.58}
        if(k==='release'){a.wag=1;a.pose='sit'}
      }
    }
  }
}
export default escort
