import type { Sim } from './sim'
import { clamp, dt, mode, rad, wrap } from './state'
import { faceWall } from './flight'

export function startDance(g:Sim,bearing:number,laps:number) {
  const s=g.state,d=s.dance,b=s.bee
  d.on=true
  d.center.copy(b.p)
  d.angle=wrap(bearing-s.weather.sun)
  d.laps=laps
  d.phase='aim'
  d.length=s.level==='swarm' ? 4.8 : 3.6
  d.center.x+=Math.sin(d.angle)*d.length/2
  d.center.y+=Math.cos(d.angle)*d.length/2
  mode(b,'dance')
  b.wing=0
  g.goal('dance',d.center,'dance',0.5,null,s.step)
  s.target!.p.x+=Math.sin(d.angle)*d.length/2
  s.target!.p.y+=Math.cos(d.angle)*d.length/2
}
export function dance(g:Sim) {
  const s=g.state,d=s.dance,b=s.bee,i=g.input
  const x=Math.sin(d.angle),y=Math.cos(d.angle)
  g.timer+=dt
  if(d.phase==='aim') {
    const tap=g.onMarker
    const diff=tap ? 0 : Math.abs(wrap(Math.atan2(i.mx,i.my)-d.angle))
    const good=tap || (g.stick && diff<=40*rad+1e-8)
    if(!good && !g.helpMove) return
    if(good) g.learned.aim=true
    else g.assisted=true
    d.grade=!good ? 0 : diff<=12*rad+1e-8 ? 2 : 1
    d.phase='run'
    g.timer=0
    g.emit('waggle')
    faceWall(b.q,x,y)
  } else if(d.phase==='run') {
    d.run=clamp(g.timer/(s.level==='swarm' ? 1.28 : 1.04))
    b.waggle=1
    if(d.run>=1) {
      d.phase='beat'
      d.ring=1
      g.timer=0
      g.button('dance')
    }
  } else if(d.phase==='beat') {
    const beat=d.lap<2?1.02:.8
    d.ring=clamp(1-g.timer/beat)
    const hit=(i.press||g.onMarker) && Math.abs(g.timer-beat)<=.35+1e-8
    if(!hit && g.timer>beat+.35 && !g.helpPress) {
      g.emit('miss')
      g.timer=0
      d.grade=Math.min(1,d.grade)
      return
    }
    if(hit || g.helpPress) {
      if(hit) g.learned.beat=true
      else { d.grade=0; g.assisted=true }
      g.emit(hit ? d.grade===2?'perfect':'beat' : 'miss')
      d.phase='turn'
      g.button(null)
      b.waggle=0
      g.timer=0
    }
  } else if(d.phase==='turn') {
    const t=clamp(g.timer/1.1)*Math.PI,side=d.lap%2 ? -1 : 1
    const u=d.length*0.5*Math.cos(t),v=side*2.35*Math.sin(t)
    b.p.set(d.center.x+x*u+y*v,d.center.y+y*u-x*v,d.center.z)
    faceWall(b.q,-x*Math.sin(t)+side*y*Math.cos(t),-y*Math.sin(t)-side*x*Math.cos(t))
    b.stride+=dt*6
    if(t>=Math.PI) {
      d.lap++
      d.recruits=Math.min(32,d.recruits+3+d.grade+(d.grade===2 && d.lap%3===0?1:0))
      d.phase=d.lap===d.laps?'done':'aim'
      if(d.phase==='done') d.recruits=Math.max(18,d.recruits)
      s.crowd.n=d.recruits
      g.emit('recruit',d.recruits)
      d.run=0
      g.timer=0
      g.resetCoach()
    }
    return
  }
  b.p.set(d.center.x+x*(d.run-0.5)*d.length,d.center.y+y*(d.run-0.5)*d.length,d.center.z)
  if(d.phase==='run') b.stride+=dt*4
}

// 同一拍可以重試，錯拍不消耗進度，卡關出口獨立於拍窗。
export function pulse(g:Sim,total:number,period:number) {
  const s=g.state,b=s.beat,fan=g.stage==='fanning',wave=g.stage==='wave'
  b.total=total
  const t=g.timer-g.beatStart
  b.on=b.count<total && t>=0
  b.ring=clamp(1-t/.85)
  g.button(b.on ? fan?'fan':'shake' : null)
  if(!b.on) return false
  const hit=(g.input.press||g.onMarker) && Math.abs(t-.85)<=.35+1e-8
  if(!hit && !g.helpPress) {
    if(t>1.2) { g.emit('miss'); g.beatStart=g.timer }
    return false
  }
  if(hit) {
    g.learned[fan?'fanBeat':wave?'wave':'shake']=true
    g.hits++
  } else g.assisted=true
  g.emit(fan||wave?'beat':'ballbeat',b.count)
  b.on=false
  b.count++
  g.beatStart+=period
  g.button(null)
  g.resetCoach()
  return true
}
