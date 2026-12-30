import type {Game,Level,Step} from '../game.ts'
import {bearing,clamp,distance,holes,point} from '../world.ts'

export const nursery=holes[16],summit=holes[17]
const start=point(10,66),flank=point(4,70),steps:Step[]=[
  {kind:'call',from:start,to:point(10,73),instant:true},
  {kind:'rally',from:start,duration:8}
]
for(let i=0;i<6;i++){
  const from=i<3?point(10,66+i):point(4,70+i-3)
  if(i===3)steps.push({kind:'hood',from:point(10,69),duration:5},
    {kind:'dodge',from:point(10,69),to:point(12,69),instant:true},
    {kind:'counter',from:point(10,69),duration:5},
    {kind:'circle',from:point(10,70),duration:6},
    {kind:'flank',from:point(10,70),to:flank})
  steps.push({kind:'rock',round:i,from,duration:2.6},{kind:'hop',round:i,from,to:point(from.x,from.z+3),instant:true},
    {kind:i===5?'highest':'leap',round:i,from,duration:i===5?3.2:2.4})
}
steps.push({kind:'retreat',from:point(4,73),duration:9},
  {kind:'gather',from:point(4,73),duration:7},
  {kind:'move',from:point(4,73),to:summit,arrive:true},
  {kind:'stand',from:summit,to:summit,instant:true},
  {kind:'line',from:summit,duration:12},{kind:'den',from:point()})
export const marching=(g:Game)=>g.level===5&&(g.kind==='gather'||g.kind==='move'||g.kind==='stand'||g.kind==='line')
export function inBeat(g:Game){return g.time%1.6>=.82}
export function slot(i:number){return (i%2?1:-1)*Math.ceil(i/2)}
/** 圍上去的隊形：肩並肩、前後交錯兩排，兩翼往後收 */
function flankOf(i:number){const u=slot(i>13?i-4:i),x=u*.8;return point(x,-.03*x*x-(Math.abs(u)%2?.95:.12))}
/** Signed progress also drives compression on contact. The player's beat stays fixed. */
export function flightTime(t:number,kind:string,i:number){
  const high=kind==='highest',counter=kind==='counter',second=counter&&t>=1.88
  const start=counter?(second?2.1:.62):.18,duration=counter?(second?.86:.83):high?1.65:.82
  if(!i)return (t-start)/duration
  const delay=((i*7)%13)/13*(high?.46:.23)-.06
  return (t-start-delay)/(duration*(.74+.29*((i*5)%11)/10))
}
function jump(g:Game,dt:number){
  const t=g.time,k=g.kind,p=g.hero,high=k==='highest',double=k==='counter'
  const s=double?(t<2?clamp((t-.62)/.83):1+clamp((t-2.1)/.86)):clamp((t-.18)/(high?1.65:.82))
  const d=double?s*.58:s
  p.z=g.origin.z+d;p.lift=Math.abs(Math.sin(s*Math.PI))*(high?1.48:.79)
  if(s>=1&&!g.hold||double&&s===2&&g.hold===1){
    g.hold++;g.pulse=.35;g.sound('soil');g.sound('kit')
  }
  g.foe.z=g.origin.z+2.8+d*1.45
  if(double&&g.missed&&t<1.4){p.roll=2*Math.PI*clamp(t/1.25);p.x=g.origin.x+1.15*Math.sin(t*2.25)}
}
const sunset:Level={
  sky:'dusk',steps,
  onEnter(g){
    const k=g.kind
    g.foe.x=k==='circle'?10:k==='flank'?4:g.hero.x
    g.foe.z=g.hero.z+2.85
    if(k==='call'){
      g.sound('kit');g.actors[7].pose='stand'
      for(let i=1;i<18;i++){
        const a=g.actors[i];a.x=start.x+Math.sin(i*2.4)*12;a.z=start.z+Math.cos(i*2.4)*10
      }
    }
    if(k==='hood'||k==='dodge'||k==='circle')g.sound('hiss')
    if(k==='move'){g.yaw=bearing(g.hero,summit);g.speedLimit=3}
    if(k==='flank'){g.yaw=0;g.speedLimit=3}
    if(k==='highest'||k==='leap'||k==='counter'){
      for(let i=1;i<18;i++){
        if(i>=10&&i<=13)continue
        const a=g.actors[i],o=flankOf(i)
        if(distance(a,g.hero)>11||g.intro===1){
          a.x=g.hero.x+o.x;a.z=g.hero.z+o.z
        }
      }
    }
    if(k==='hop'||k==='stand'||k==='call')g.yaw=0
  },
  guide(g){
    const k=g.kind
    g.steps[0]='call';g.steps[1]=k==='dodge'?'dodge':k==='flank'?'block':'hop'
    g.steps[2]=k==='stand'?'stand':k==='move'?'hill':'snake'
    g.slot=k==='call'?0:marching(g)?2:1;g.mark=g.steps[g.slot]
    if(k==='flank')g.action=''
  },
  press(g,auto){
    const k=g.kind
    if(k==='hop'){
      if(!inBeat(g)){
        if(!g.recoil){g.recoil=.4;g.origin.z+=.09;g.pulse=.15;g.sound('step');g.miss++}
        return true
      }
      g.sound('heart')
    }
    if(k==='dodge'){
      g.hero.z-=1;g.missed=false;g.sound('wing')
    }
    return false
  },
  onTick(g,dt){
    const k=g.kind,p=g.hero,t=g.time
    if(k==='hop'&&g.helping&&inBeat(g)){g.press(true);return true}
    if(k==='hop'||k==='rock')p.z=g.origin.z+.21*Math.sin(t*Math.PI*1.25)
    if(k==='move')g.speedLimit=2.8+.65*Math.sin(t*1.2)
    if((k==='hop'||k==='rock')&&t%1.6>=.82&&(t-dt)%1.6<.82){g.sound('heart');g.pulse=.26}
    if(k==='dodge'){
      if(Math.abs(g.mx)>.32){
        p.x-=Math.sign(g.mx)*dt*5
        if(Math.abs(p.x-g.origin.x)>.85){g.missed=false;g.learn('dodge');g.enter(g.step+1);return true}
      }
      if(t>3.4){
        g.penalty=Math.max(g.penalty,1)
        if(!g.knows('dodge')){
          // Replay the lunge without resetting the coach's idle/miss counters.
          g.time=0;g.show=true;g.miss++;g.sound('hiss')
          return true
        }
        g.missed=true;g.enter(g.step+1);return true
      }
    }
    if(k==='flank'){
      if(distance(p,flank)<1.15){
        g.hold+=dt;p.speed=0;p.yaw=0;g.guide();sunset.actors!(g,dt)
        if(g.hold>=2){if(!g.helping)g.learn('block');g.enter(g.step+1)}
        return true
      }
      g.hold=0
    }
    return false
  },
  actors(g,dt){
    const p=g.hero,k=g.kind,t=g.time,travel=marching(g),wave=Math.sin(t*Math.PI*1.25)
    if(k==='call')g.foe.z=69+6*Math.exp(-t*.39)
    if(k==='leap'||k==='highest'||k==='counter')jump(g,dt)
    if(k==='circle'){g.foe.x=10-clamp(t/6)*6;g.foe.z=72+Math.sin(t*.55)*2}
    if(k==='retreat'){g.foe.x=4-t*1.45;g.foe.z=76+t*1.75}
    if(k==='flank'){g.foe.x=4;g.foe.z=73}
    if(k==='hop'||k==='rock')p.lift=g.recoil?.23*Math.sin(g.recoil*7.85):0

    p.pose=travel?k==='line'?'stand':'':k==='call'?'stand':'puff'
    if(k==='line')p.yaw=-1.43
    for(let i=1;i<18;i++){
      const a=g.actors[i],u=slot(i),baby=i>=10&&i<=13
      a.pose='';a.lift=0;a.carrier=-1;a.wag=0;a.sink=0
      if(k==='line'){
        a.move(p.x+.16*Math.sin(i*3),p.z+u*1.06,dt,6)
        if(t>1.5+i*.34){a.pose='stand';a.yaw=-1.43}
      }else if(travel){
        if(baby){a.carrier=i-9;const adult=g.actors[a.carrier];a.x=adult.x;a.z=adult.z;a.pose='curl';a.speed=0;continue}
        const j=i>13?i-4:i,dir=bearing(g.def.from,summit),d=1.36*j+.17*Math.sin(j*2.37)
        const yaw=k==='gather'?bearing(p,summit):k==='stand'?bearing(steps[steps.length-4].from,summit):dir
        const lane=.52*Math.sin(j*2.1)+.23*Math.cos(t*.76+j)
        a.move(p.x-d*Math.sin(yaw)+lane*Math.cos(yaw),p.z-d*Math.cos(yaw)-lane*Math.sin(yaw),dt,5.8,.12)
      }else if(baby){a.x=nursery.x+(i-11.5)*.35;a.z=nursery.z;a.pose='curl';a.sink=1.5}
      else if(k==='call'){
        if(i===7){a.x=10.95;a.z=64;a.pose='stand'}
        else a.pose=i%2?'dig':'feed'
      }else{
        const o=flankOf(i)
        const z=p.z+o.z+(k==='hop'||k==='rock'?wave*.22:0)
        a.move(p.x+o.x,z,dt,k==='rally'?4:9,.035)
        a.pose='puff';a.lift=p.lift;a.yaw=bearing(a,g.foe)
        if(k==='leap'||k==='highest'||k==='counter'){
          const f=clamp(flightTime(t,k,i)),arc=4*f*(1-f)
          a.lift=arc*(k==='highest'?1.48:.79)*(.66+.41*((i*3)%13)/12)
          a.yaw+=arc*(.19+.28*Math.sin(i*2.3))*(i%2?1:-1)
        }
        if(k==='counter'&&g.missed&&i===6&&t<1.45)a.move(p.x-1,p.z,dt,8)
      }
    }
  }
}
export default sunset
