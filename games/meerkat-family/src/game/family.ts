import { angle, avoid, bearing, clamp, distance, holes, log, meals, nearest, point, post, waypoint } from './world.ts'
import type { Game } from './game.ts'
import type { Look } from '../animal/fur'

const member=(id:string,size:number,look:Look,kink=0,born=0)=>({id,size,look,kink,born})
export const roster=[
  member('you',1,{notch:-1}),member('dad',1.12,{tail:1,scar:1,tint:[.91,.84,.77]}),
  member('mum',1.06,{pale:1}),member('aunt',1,{mask:1.45}),member('sister',.96,{tint:[1.16,.81,.67]}),
  member('brother',1,{notch:1,tint:[.78,.86,.94]}),member('little',.86,{},.7),
  member('pip',.42,{mask:1.2},0,2),member('dew',.46,{pale:.8},0,2),member('sun',.50,{tail:1},0,2),
  member('reed',.30,{pale:.6},0,4),member('ash',.30,{mask:1.4},0,4),
  member('clay',.30,{tint:[1.1,.9,.8]},0,4),member('seed',.30,{tail:1},.3,4),
  member('cousin1',.74,{mask:1.35},0,5),member('cousin2',.8,{notch:1},0,5),
  member('rover1',.92,{tail:1},0,5),member('rover2',.95,{pale:.6},0,5)]
export const population=[7,7,10,10,14,18]
export function sizeAt(i:number,completed:number){
  const m=roster[i]
  if(m.born===2)return completed>=4?.78:m.size+.16*Math.max(0,completed-2)
  return m.size+(m.born===4&&completed>=5?.13:0)
}
export function grow(members:(typeof roster[number]&{skills:string[]})[],completed:number){
  for(let i=0;i<population[completed];i++){
    const m=members[i]??(members[i]={...roster[i],skills:[]})
    Object.assign(m,roster[i]);m.size=sizeAt(i,completed)
    if(i>=7&&i<=9&&completed>=3&&!m.skills.includes('scorpion'))m.skills.push('scorpion')
  }
}
export class Actor {
  x=0;z=0;yaw=0;room=0;speed=0;rate=0;sink=0;pose='';goal=point();via=point();hole=holes[0]
  lift=0;roll=0;wag=0;carrier=-1;floor=0;onFloor=()=>this.floor
  carriedAt(mouth:{x:number,y:number,z:number},size:number){
    this.x=mouth.x;this.z=mouth.z;this.floor=mouth.y-.62*size
  }
  move(x:number,z:number,dt:number,v=5,stop=.08){
    const ox=this.x,oz=this.z
    this.goal.x=x;this.goal.z=z;this.walk(dt,v,stop)
    this.speed=Math.hypot(this.x-ox,this.z-oz)/dt
    this.rate=this.speed>.05?clamp(angle(Math.atan2(this.x-ox,this.z-oz)-this.yaw)/dt,-8,8):0
    this.yaw+=this.rate*dt
  }
  walk(dt:number,v:number,stop=.1){
    const b=waypoint(this,this.goal,this.via),d=distance(this,b)
    if(d<=stop){this.speed=0;return}
    const a=bearing(this,b),step=Math.min(d-stop,v*dt)
    this.x+=Math.sin(a)*step;this.z+=Math.cos(a)*step
    avoid(this)
  }
}
export function arrange(g:Game){
  for(let i=0;i<g.actors.length;i++){
    const a=g.actors[i],side=(i%2?1:-1)*Math.ceil(i/2)
    a.room=a.lift=a.wag=a.roll=0;a.carrier=-1
    a.x=side*.12;a.z=side*1.08;a.yaw=1.43;a.rate=a.speed=a.sink=0;a.pose='sun'
    if(g.mode==='title'){
      const row=i>=7?1:0
      a.z=row?((i-7)%6-2.5)*.9:side*.96
      a.x=row?(i>=13?-1.15:.96):-.05*a.z*a.z
      if(g.data.stars[4]){a.x=-61-a.x;a.z+=40;a.yaw=-1.43}   // 早上朝東、傍晚朝西，肚皮都對著太陽
      continue
    }
    a.pose=''
    if(!i){a.x=g.spawn.x;a.z=g.spawn.z;a.yaw=g.yaw;continue}
    if(g.level>=3&&!g.den){
      a.x=g.spawn.x+side*(i<7?1.85:.48);a.z=g.spawn.z+(i<7?4+i%3:-1-(i-7)*.65)
    }else if(i===1&&!g.den&&!g.reunion){a.x=g.level===1?log.x:post.x;a.z=g.level===1?log.z:post.z}
    else if(g.den)continue
    else if(i>=7){a.x=(i-8)*.56;a.z=0;a.sink=.78}
    else if(g.reunion){a.x=side*.73;a.z=.42}
    else {a.x=g.hero.x+side*1.8;a.z=g.hero.z+2+(i%3)*1.8}
  }
}
export function family(g:Game,dt:number){
  if(g.mode==='title'||g.den)return
  const alarm=g.alarm,t=g.time,p=g.hero,n=g.count
  for(let i=1;i<n;i++){
    const a=g.actors[i],x=a.x,z=a.z,yaw=a.yaw,b=a.goal,phase=g.clock*.75+i*2.71
    let v=3.2,stop=.12
    a.pose='';b.x=x;b.z=z
    if(g.reunion){
      const u=i>=7?(i-8)*.65:i*.88-2.9
      b.x=i>=7?u:Math.sin(u)*2.3;b.z=i>=7?0:Math.cos(u)*2.3
      a.sink=i>=7?clamp(.78-(t-(i-7)*.38)*.48,0,.78):Math.max(0,a.sink-dt*2)
      a.pose=i>=7?'stand':'feed';v=6
    }else if(alarm){
      if(t<.30+i*.042){a.pose='stand';a.hole=g.snake?holes[7]:nearest(a)}
      else{
        b.x=a.hole.x;b.z=a.hole.z;v=g.late&&i===6?8.8:14+i*.42;stop=0
        if(a.sink>.2||distance(a,b)<.56){a.sink=Math.min(1.65,a.sink+dt*3.4);a.pose='dive'}
      }
    }else if(a.sink>0){
      a.sink=Math.max(0,a.sink-dt*(a.sink<.9&&a.sink>.58?.31:1.2));a.pose='stand'
    }else if(g.level===1&&i===2&&g.step===0){
      b.x=2;b.z=Math.min(12,p.z+3.2);v=distance(a,p)>4?0:3.5
      a.pose=distance(a,p)>4?'stand':''
    }else if(g.kind==='sniff'&&i===(g.step===3?2:6)){
      b.x=p.x+1.25;b.z=p.z+.3;v=5;a.pose=t<2?'feed':'stand'
    }else if(g.level===1&&(g.kind==='flock'||g.kind==='stand')){
      a.pose='stand'
    }else if(g.kind==='brother'&&i===6||g.kind==='gift'&&i===1){
      b.x=p.x+(i===1?-1.35:1.32);b.z=p.z+.3;v=4
      a.pose=distance(a,b)<.45?i===1?'feed':'stand':''
    }else if(i===1&&g.level===1){
      b.x=log.x;b.z=log.z;a.pose='stand'
    }else if(i===1&&g.level===2&&g.step<=1){
      b.x=.9;b.z=0;v=3.8;if(distance(a,b)<.4)a.pose='lie'
    }else if(g.startle>0){a.pose='stand'}
    else{
      const near=g.level===1&&(g.step>=15||g.kind==='empty')&&i===6
      const c=g.level===2?post:near?g.kind==='empty'?p:meals[2]:g.step<2&&i===2?meals[0]:p
      const s=near?1.42:3.7+i*.37,u=i*2.39+.34*Math.sin(phase*.6)
      b.x=c.x+s*Math.sin(u);b.z=c.z+s*Math.cos(u)
      if(near){b.x=c.x+1.35;b.z=c.z+.32}
      if(g.snake&&i===6){b.x=-3;b.z=12}
      const d=distance(a,b)
      v=d>6?10:2.5;stop=.65
      if(d<1)a.pose=near?'sit':Math.floor(g.clock/3)%6===i-1?'stand':Math.sin(phase)>.25?'dig':'feed'
    }
    if(!alarm&&!g.reunion&&a.sink===0){
      const dx=x-p.x,dz=z-p.z,back=-dx*Math.sin(g.yaw)-dz*Math.cos(g.yaw)
      const side=dx*Math.cos(g.yaw)-dz*Math.sin(g.yaw)
      if(back>0&&back<3.8&&Math.abs(side)<1||back<0&&back>-4&&Math.abs(side)<-back*.58){
        const k=side<0?-2:2;b.x=x+Math.cos(g.yaw)*k;b.z=z-Math.sin(g.yaw)*k;v=6
      }
    }
    a.walk(dt,v,stop)
    if(a.sink<.25&&!alarm||alarm&&distance(a,a.hole)>1.15){
      for(let j=0;j<n;j++){
        const o=g.actors[j];if(i===j||o.sink>.35)continue
        const d=distance(a,o),min=.47*(roster[i].size+roster[j].size)
        if(d<min){const k=(min-d)/(d||1);a.x+=d?(a.x-o.x)*k:min;a.z+=(a.z-o.z)*k}
      }
      avoid(a)
    }
    a.speed=Math.min(18,Math.hypot(a.x-x,a.z-z)/dt)
    const aim=a.speed>.1?Math.atan2(a.x-x,a.z-z):g.reunion?bearing(a,holes[0]):bearing(a,p)
    a.rate=clamp(angle(aim-yaw)/dt,-9,9);a.yaw+=a.rate*dt
  }
}
