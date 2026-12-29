import type {Game,Level,Step} from '../game.ts'
import {bearing,clamp,distance,point} from '../world.ts'

export const nests=[point(-5,13),point(9,28),point(-6,43)]
const pupils=[point(2,9),point(3,22),point(-5,42)],loose=point(8,19)
const steps:Step[]=[]
for(let round=0;round<3;round++){
  const from=round===0?point():round===1?pupils[0]:loose,to=nests[round],child=pupils[round]
  if(round<2)steps.push({kind:'dig',from,to,round},{kind:'uncover',from:to,duration:4,round})
  else steps.push({kind:'discover',from,duration:6,round})
  steps.push({kind:'pin',from:point(to.x,to.z-2),to,round,radius:1.65},
    {kind:'pluck',from:point(to.x,to.z-1),duration:round===2?6:4.5,round})
  if(round<2)steps.push({kind:'give',from:to,to:child,round})
  if(!round)steps.push({kind:'snuggle',from:child,duration:4,round},{kind:'chew',from:child,duration:7,round})
  if(round===1)steps.push({kind:'chase',from:child,duration:5,round},
    {kind:'block',from:child,to:loose,arrive:true,round},{kind:'catch',from:loose,duration:5,round})
}
steps.push({kind:'lap',round:2,from:nests[2],duration:7},{kind:'imitate',round:2,from:nests[2],duration:7},{kind:'den',from:point()})

export function vulnerable(g:Game){const t=g.time%3.2;return t>=1.8&&t<3.2}
const lesson:Level={
  sky:'late',steps,
  onEnter(g){
    const q=nests[g.round]
    g.foe.x=q.x;g.foe.z=q.z
    if(g.kind==='give')g.sound('kit')
    if(g.kind==='discover')g.yaw=bearing(g.hero,g.foe)
    if(g.kind==='pin')g.sound('hiss')
    if(g.kind==='block'||g.kind==='catch'){g.foe.x=loose.x;g.foe.z=loose.z}
  },
  guide(g){
    const k=g.kind
    g.steps[0]='dig';g.steps[1]='pin';g.steps[2]='give'
    g.slot=k==='dig'?0:k==='pin'?1:2;g.mark=g.steps[g.slot]
    if(k==='pin'){
      g.action=g.dist<=1.65&&vulnerable(g)&&!g.recoil?(g.round===2?'brace':'pin'):''
      g.mark=g.steps[1]=g.round===2?'brace':'pin'
    }
    if(k==='block')g.mark=g.steps[2]='block'
  },
  press(g){
    if(g.kind!=='pin')return false
    if(g.dist<=1.85&&!vulnerable(g)){
      if(!g.recoil){g.recoil=.5;g.miss++;g.sound('peep')}
      return true
    }
    if(g.action)g.sound('bite')
    return false
  },
  onTick(g,dt){
    const k=g.kind,p=g.hero,t=g.time
    if(k==='pin'&&g.recoil>0){
      p.pose='shake';p.x-=Math.sin(p.yaw)*dt*.44;p.z-=Math.cos(p.yaw)*dt*.44
      g.guide();lesson.actors!(g,dt);return true
    }
    if(k==='pin'&&g.dist<1.4){g.speedLimit=0}
    else g.speedLimit=k==='give'?3.6:6
    return false
  },
  actors(g,dt){
    const p=g.hero,k=g.kind,t=g.time,j=g.round,child=pupils[j],q=g.foe
    if(k==='uncover')p.pose=t<2.6?'dig':''
    if(k==='pluck'){
      p.pose=t<1.1?'brace':j<2?'feed':'brace'
      p.lift=.38*Math.sin(Math.PI*clamp(t/.65))
      p.move(q.x,q.z,dt,2,.64)
      if(t>=2.2&&t-dt<2.2)g.sound('bite')
    }
    if(k==='chase'){const u=clamp(t/4.8);q.x=child.x+(loose.x-child.x)*u;q.z=child.z+(loose.z-child.z)*u}
    if(k==='imitate')p.pose='stand'
    for(let i=1;i<10;i++){
      const a=g.actors[i],phase=g.clock+i*2.7
      a.pose='';a.wag=a.lift=a.roll=0
      if(i<7){
        a.move(p.x+(i%2?1:-1)*(4+i*.5),p.z+3*Math.sin(i*2),dt,4,.5)
        if(a.speed<.2)a.pose=Math.sin(phase)>.4?'feed':'dig'
        if(k==='lap'||k==='imitate'){a.pose='stand';a.yaw=bearing(a,g.actors[9])}
      }else if(k==='imitate'){
        a.move(p.x+(i===7?-1.1:i===8?1:1.85),p.z,dt,5)
        a.yaw=p.yaw;a.pose=t<1.6+(i-7)*.4?'':i===7&&t>4?'sit':'stand'
        a.roll=t>2&&t<4.6?.28*Math.sin(6*t+i):0
      }else if(i===7+j&&k!=='dig'&&k!=='uncover'){
        let x=child.x,z=child.z
        if(k==='discover'||j===2){x=q.x+1;z=q.z+.25}
        if(k==='chase'||k==='block'||k==='catch'){
          x=q.x-(k==='catch'?0:1.55);z=q.z
          a.lift=.36*Math.sin(Math.PI*clamp((t-(k==='catch'?1:.6))/.72))
          if(k==='chase'&&t<1.8)x+=1.8
        }
        if(k==='lap'){x=p.x+3*Math.cos(t*.91);z=p.z+3*Math.sin(t*.91);a.wag=1}
        a.move(x,z,dt,k==='discover'?6:5)
        if(a.speed<.2)a.yaw=bearing(a,p)
        if(k==='snuggle'){a.pose=t<2?'sit':'feed';p.pose=t<2?'feed':'sit';a.wag=1}
        if(k==='chew'||k==='catch'&&t>1.6||k==='pluck'&&j===2&&t>1.4){a.pose='feed';a.wag=1}
      }else{
        const play=i>7&&Math.sin(phase*1.4)>.91
        const d=1+(i-7)*.91-(play?.72:0),u=p.yaw+.52*Math.sin(phase)
        a.move(p.x-d*Math.sin(u),p.z-d*Math.cos(u),dt,6.6,.26)
        if(play)a.lift=.27*Math.max(0,Math.sin(phase*1.4))**16
        else if(a.speed<.25)a.pose=Math.sin(phase)>.45?'dig':'sit'
        else a.lift=.22*Math.max(0,Math.sin(phase*3.2))**8
      }
    }
  }
}
export default lesson
