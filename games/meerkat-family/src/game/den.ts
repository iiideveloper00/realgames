import type {Game} from './game.ts'
import {ROOMS,WAYS,spot} from './home.ts'
import {clamp} from './world.ts'

const parent=[0,0,0,2,1,4],passage=[0,2,3,4,6,7]
export function settle(g:Game){
  const k=g.rooms=g.level
  g.digs=g.openTime=0
  const groups:number[][]=ROOMS.map(()=>[])
  for(let i=0;i<g.count;i++){
    let room=i%k
    if(k===2&&(i===2||i>=7))room=0
    if(k>=3&&(i===2||i>=7&&i<=13))room=2
    if(i===4||i===5)room=parent[k]
    groups[room].push(i)
  }
  groups.forEach((group,r)=>group.forEach((i,j)=>{
    const a=g.actors[i],s=spot(r,j,group.length),baby=i>=10&&i<=13
    a.room=r;a.x=s.x;a.z=s.z;a.yaw=s.yaw;a.floor=ROOMS[r].f+.075
    a.pose=r===1?'curl':r===4||r===2&&i===2?'lie':'sit'
    if(r===2){
      if(i===2)a.x=ROOMS[r].x
      if(baby){a.x=ROOMS[r].x+(i-11.5)*.31;a.z=-.5;a.yaw=Math.PI;a.pose='feed'}
    }
  }))
}
export function excavate(g:Game,skip=false){
  if(!g.den||g.pause.stopped||g.mode!=='play')return
  if(skip){g.digs=3;g.finish();return}
  if(g.digs===3)return
  g.digs++;g.sound('dig');g.flash=.38;g.progress++;g.idle=0
  if(g.digs===3)g.openTime=g.time
  g.guide()
}
export function inside(g:Game,dt:number){
  const k=g.rooms,t=g.time,opened=g.digs===3
  g.idle+=dt
  for(let i=7;i<Math.min(g.count,10);i++){
    const a=g.actors[i]
    a.x+=Math.sin(t*2+i)*dt*.32;a.yaw=.8*Math.sin(t*1.2+i);a.speed=.27
  }
  if(opened){
    if(k===2){
      for(const i of [2,7,8,9]){
        const a=g.actors[i],v=clamp((t-g.openTime-.15-(i===2?0:(i-7)*.19))/2.4)
        const target=ROOMS[2].x+(i===2?0:(i-8)*.5)
        a.x+=(target-a.x)*Math.min(1,dt/Math.max(dt,2.4*(1-v)))
        a.floor=ROOMS[0].f+.075+(ROOMS[2].f-ROOMS[0].f)*clamp((a.x-2.2)/2.4)
        a.room=2;a.speed=v<1?2:0;a.yaw=v<1?1.57:i===2?0:Math.PI
        a.pose=v<1?'':i===2?'lie':'feed'
      }
    }
    const w=WAYS[passage[k]],r=ROOMS[k],src=ROOMS[parent[k]]
    for(let i=4;i<=5;i++){
      const a=g.actors[i],u=t-g.openTime-(i-4)*.53,f=clamp((u-.52)/1.4)
      a.room=k;a.pose=u<.5?'stand':u>2.6?'lie':''
      a.speed=u<0||u>2.6?0:2.4
      const x=r.x+(i===4?-.4:.4),v=clamp((u-1.92)/.68)
      if(u>=0){
        const approach=clamp(u/.52)
        a.x=u<.52?a.x+(w[0]-a.x)*Math.min(1,dt/(.53-u)):w[0]+(w[2]-w[0])*f+(x-w[2])*v
        a.z=-.85;a.yaw=Math.sign(w[2]-w[0])*1.57*(1-v)
        a.floor=src.f+.075+(w[1]-.24-src.f)*approach+(w[3]-w[1])*f+(r.f-w[3]+.24)*v
      }
    }
  }
  if(opened&&t-g.openTime>3.9||t>=12&&g.knows('excavate')&&!opened)excavate(g,true)
}
