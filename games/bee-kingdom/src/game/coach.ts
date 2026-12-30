import { perches } from './field'
import type { Sim } from './sim'
import { project } from './marker'
import { direction, fly, walk, petals } from './flight'
import { dt, horizontal, mode } from './state'

const mark={x:0,y:0,angle:0,on:false}
export function markerTap(g:Sim) {
  const s=g.state,t=s.target,i=g.input,tap=i.tap
  if(!t || !tap) return false
  project(t.p,s.cam,i.aspect,mark)
  const scale=mark.on ? 1 : 0.86
  return Math.hypot((tap.x-mark.x*scale)*i.aspect,tap.y-mark.y*scale)<0.35 ||
    Math.hypot((tap.x-mark.x)*i.aspect,tap.y-mark.y)<0.25
}
export function coach(g:Sim) {
  const s=g.state,c=s.coach,t=s.target!,b=s.bee
  const wall=s.place==='hive',d=s.dance,petal=g.stage==='forage'
  const button=s.actionReady
  const skill=d.on ? (button?'beat':'aim') : ['wave','fanning','ball'].includes(g.stage) ? (g.stage==='wave'?'wave':s.level==='fan'?'fanBeat':'shake')
    : button ? g.actionSkill() : petal?'petal':wall?'walk':'fly'
  if(g.skill!==skill) {
    g.resetCoach()
    g.skill=skill
  }
  const distance=t.dist
  if(distance<g.best-(wall?0.18:1)) { g.best=distance; g.idle=0 }
  else g.idle+=dt
  if(distance>g.previous+0.001 && !button) g.wrong+=dt
  else if(!g.returning) g.wrong=0
  g.previous=distance
  const known=g.learned[skill]===true
  const tap=g.input.tap
  const toward=g.stick && (g.input.mx*c.x+g.input.my*c.y)>0.77
  // 救援中只讓正確操作接手，連點空白或反覆推錯方向都不能中斷返航。
  if(g.returning ? toward || g.onMarker : (g.stick && !g.wasStick)||tap) {
    g.returning=false
    g.wrong=0
    g.auto=false
    g.tapTime=0
  }
  // 一旦開始救援就帶到這一步結束。移動本身會縮短距離，不能因此反覆停下來等。
  if(((known && g.wrong>=6) || g.idle>=(known?6:21)) && !toward && !g.onMarker) g.returning=true
  g.helpMove=g.returning || (g.idle>=22 && !button)
  g.helpPress=g.idle>=(known?10:21)
  const active=(!d.on||d.phase==='aim'||d.phase==='beat') && b.mode!=='collect' &&
    !(b.mode==='fan'&&!s.beat.on) && !((g.stage==='ball'||g.stage==='wave')&&!s.beat.on)
  c.nudge=active && (g.idle>=3||g.wrong>=3)
  c.show=active && (!known || c.nudge || button || (!g.stick && !g.auto))
  c.helping=active && (button ? g.helpPress : g.helpMove)
  c.kind=button?'button':'stick'
  if(d.on) {
    c.x=Math.sin(d.angle)
    c.y=Math.cos(d.angle)
  } else if(petal) {
    project(t.p,s.cam,g.input.aspect,mark)
    const length=Math.hypot(mark.x*g.input.aspect,mark.y)||1
    c.x=mark.x*g.input.aspect/length
    c.y=mark.y/length
  } else if(g.stage==='guard') {
    const dx=b.p.x-t.p.x,dy=t.p.y-b.p.y,len=Math.hypot(dx,dy)||1
    c.x=dx/len
    c.y=dy/len
  } else if(wall) {
    c.x=(t.p.x-b.p.x)/(distance||1)
    c.y=(t.p.y-b.p.y)/(distance||1)
  } else {
    const v=direction(g,t.p), len=Math.hypot(v.x,v.z)||1
    const a=g.rig.yaw
    c.x=(Math.cos(a)*v.x+Math.sin(a)*v.z)/len
    c.y=(Math.sin(a)*v.x-Math.cos(a)*v.z)/len
  }
}
export function move(g:Sim) {
  const s=g.state,b=s.bee,t=s.target!,i=g.input,petal=g.stage==='forage',wall=s.place==='hive'||petal||g.stage==='guard',c=s.coach
  let x=i.mx,y=i.my
  const a=g.rig.yaw
  if(g.stick) { g.auto=false; g.tapTime=0 }
  else if(i.tap && !g.helpMove) {
    if(g.onMarker) g.auto=true
    else {
      let nearest=0.22
      g.freeFlower=null
      if(!wall) for(let j=0;j<s.flowers.length;j++) {
        const f=s.flowers[j]
        project(f.p,s.cam,i.aspect,mark)
        const err=Math.hypot((mark.x-i.tap.x)*i.aspect,mark.y-i.tap.y)
        if(mark.on && err<nearest) { nearest=err; g.freeFlower=f }
      }
      if(!wall && !s.actionReady && (g.stage==='flower'||g.stage==='home'))for(const f of perches){
        const d=f.p.distanceTo(s.cam.p)
        if(d>160)continue
        project(f.p,s.cam,i.aspect,mark)
        const err=Math.hypot((mark.x-i.tap.x)*i.aspect,mark.y-i.tap.y)
        if(mark.on && err<Math.min(nearest,.038+2*f.r/d)){nearest=err;g.freeFlower=f}
      }
      g.auto=!!g.freeFlower
      g.tapTime=2
      g.tapYaw=a+Math.atan2(i.tap.x*i.aspect,i.tap.y+0.24)
    }
    if(g.onMarker) g.freeFlower=null
  }
  if(g.stick || g.helpMove) g.freeFlower=null
  const goal=g.freeFlower?.p??t.p
  const dist=wall?b.p.distanceTo(goal):horizontal(b.p,goal)
  const strength=Math.min(1,Math.hypot(x,y))
  const toward=x*c.x+y*c.y
  // 標記投影會受高度差影響。對準標記也接受，仍保留玩家輕推的速度。
  project(t.p,s.cam,i.aspect,mark)
  const aligned=(x*mark.x+y*mark.y)>0.987*strength*Math.hypot(mark.x,mark.y)
  const manual=g.stick && (toward>0.9*strength || (aligned && (toward> -0.985*strength || g.manualDistance>3)))
  const guide=g.helpMove || g.auto || manual
  g.guided=guide
  if(guide) {
    const power=g.helpMove ? 0.68 : manual ? strength : 1
    x=c.x*power
    y=c.y*power
    if(g.freeFlower) {
      const v=direction(g,goal),len=Math.hypot(v.x,v.z)||1
      x=(Math.cos(a)*v.x+Math.sin(a)*v.z)/len
      y=(Math.sin(a)*v.x-Math.cos(a)*v.z)/len
    }
  } else if(g.tapTime>0) {
    x=Math.sin(g.tapYaw-(wall?0:a))
    y=Math.cos(g.tapYaw-(wall?0:a))
    g.tapTime-=dt
  } else if(!g.stick) { x=y=0 }
  if(g.arrived) {
    if((!g.stick || g.wasStick || g.helpMove || i.press) && !(i.tap && !g.onMarker)) return
    g.arrived=false
    g.button(null)
    g.leave=0.45
  }
  if(g.leave>0) g.leave-=dt
  if(g.freeFlower && dist<(g.freeFlower.id<0?.85:4) && Math.abs(b.p.y-goal.y)<6) {
    b.p.copy(goal)
    if(g.freeFlower.kind==='sunflower') b.p.addScaledVector(g.freeFlower.n,.8)
    b.v.set(0,0,0)
    mode(b,'rest')
    b.wing=0
    return
  }
  if(!wall && b.mode==='rest' && !guide && !g.stick && g.tapTime<=0) return
  if(g.stage==='guard') {
    // 正對樹皮，畫面右方是世界 -x，沿樹皮飛到張開的守衛群。
    mode(b,'fly')
    b.wing=1
    b.p.x=Math.max(-11,Math.min(11,b.p.x-x*5.4*dt))
    b.p.y=Math.max(110,Math.min(130,b.p.y+y*5.4*dt))
    b.p.z=-40.5
    b.q.set(0,1,0,0)
  } else if(petal) petals(g,x,y,guide)
  else if(wall) walk(g,x,y)
  else fly(g,x*Math.cos(a)+y*Math.sin(a),x*Math.sin(a)-y*Math.cos(a),goal,guide)
  const after=wall?b.p.distanceTo(t.p):horizontal(b.p,t.p)
  // A marker tap is a valid shortcut, but the ensuing automatic flight cannot teach stick control.
  if(!g.helpMove && !g.auto && g.stick && (manual || toward>0.5) && after<dist && !g.freeFlower) {
    g.manualDistance+=dist-after
    if(g.manualDistance>=(wall?0.45:3)) g.learned[petal?'petal':wall?'walk':'fly']=true
  }
  if(!g.freeFlower && after<=t.r && g.leave<=0 && (wall||Math.abs(b.p.y-t.p.y)<7)) {
    // Only credit navigation by marker once it actually reached the marked destination.
    if(g.auto && !g.helpMove && !g.assistedStep)g.learned.marker=true
    g.arrived=true
    g.auto=false
    g.landingYaw=g.rig.yaw
    if(g.stage!=='bait' && g.stage!=='migration') b.p.copy(t.p)
    if(g.stage!=='migration') b.v.set(0,0,0)
    mode(b,wall?'walk':'rest')
    b.wing=0
    g.emit('land')
    // The navigation gesture cannot also activate a button that has not appeared yet.
    if(g.action){g.onMarker=false;i.press=false}
    g.button(g.action)
    g.resetCoach()
  }
}
