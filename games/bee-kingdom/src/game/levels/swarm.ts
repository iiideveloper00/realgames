import { CatmullRomCurve3,Vector3 } from 'three'
import type { Sim } from '../sim'
import { bearing,BRANCH,HOME,NEWHOME } from '../field'
import { clamp,dt,mode,smooth } from '../state'
import { faceWall } from '../flight'
import { dance,startDance } from '../dance'
import { built,cx,cy,grow,landing,nearest,order } from '../colony'

const queen=new Vector3(1,3,0),door=new Vector3(-2,-5,0),p=new Vector3(),up=new Vector3(0,1,0)
const perch=BRANCH.hang.clone().add(new Vector3(0,-3,2))
// 與蜂團外輪廓一致，舞步沿前側弧面升降，腳下留一層工蜂的厚度。
function surface(v:Vector3) {
  const h=BRANCH.hang,t=clamp((h.y+.82-v.y)/16.48)
  const r=(2.34+3.55*Math.sin(Math.PI*t**.71))*Math.sqrt(1-t)
  const x=v.x-h.x-1.12*t*t
  v.z=h.z+.42*Math.sin(t*5)+Math.sqrt(Math.max(0,r*r-x*x))+.64
  return v
}
const stage=surface(BRANCH.hang.clone().add(new Vector3(-.8,-9.35,0)))
const destination=bearing(NEWHOME.hole.x-BRANCH.hang.x,NEWHOME.hole.z-BRANCH.hang.z)
export const groups=[new Vector3(53,136,-234),new Vector3(219,175,-142),new Vector3(184,177,-350)]
const firstTurn=new Vector3(130,162,-194)
function route(g:Sim,points:Vector3[]) {
  const w=g.state.swarm
  w.path=new CatmullRomCurve3(points).getSpacedPoints(96)
  w.origin.copy(points[0])
  w.head=g.queenHead=g.distance=0
  for(let j=1;j<=96;j++) g.distance+=w.path[j].distanceTo(w.path[j-1])
}
function follow(g:Sim) {
  const s=g.state,w=s.swarm,q=s.queen,b=s.bee
  // 沿曲線逐段投影，不讓蜂群抄近路越過轉彎。
  let best=Infinity,u=0
  const center=Math.floor(w.head/g.distance*96)
  for(let j=Math.max(0,center-3);j<Math.min(96,center+9);j++) {
    const a=w.path[j],v=g.axis.subVectors(w.path[j+1],a)
    const t=clamp(p.subVectors(b.p,a).dot(v)/v.lengthSq())
    const d=p.addScaledVector(v,-t).lengthSq()
    if(d<best) { u=j+t; best=d }
  }
  w.head=Math.max(w.head,u*g.distance/96)
  g.queenHead=Math.min(g.distance,w.head+16)
  const t=g.queenHead/g.distance*96,j=Math.min(95,Math.floor(t))
  q.p.copy(w.path[j]).lerp(w.path[j+1],t-j)
  const v=g.axis.subVectors(w.path[j+1],w.path[j])
  q.q.setFromAxisAngle(up,-bearing(v.x,v.z))
}
function gate(g:Sim) {
  const j=g.checkpointIndex+=6
  g.goal('migration',g.course[j],'tree',j===96?4:9,null,1)
  mode(g.state.bee,'fly')
  g.state.bee.wing=1
}
// 只給顯示端一段近身曲線。前方上空約佔四分之三，後段從身旁掠過。
export function river(g:Sim) {
  const s=g.state,w=s.swarm,b=s.bee.p
  const sn=Math.sin(g.rig.yaw),cs=Math.cos(g.rig.yaw)
  w.head=188
  w.length=134
  w.spread=17
  for(let j=0;j<=12;j++) {
    const d=j*16-48, side=6*Math.sin(d*.041+s.time*.6)
    const lift=4+.075*d+1.5*Math.cos(d*.062+s.time)
    const v=w.path[j]??=new Vector3()
    v.set(b.x+sn*d+cs*side,b.y+lift,b.z-cs*d+sn*side)
  }
}
function link(g:Sim) {
  const id=nearest(g.state.colony,(g.index-1)*3,6.5)
  g.goal('chain',p.set(cx(id),cy(id),0),'gather',.42,'gather',2)
}
export function swarm(g:Sim) {
  const s=g.state,w=s.swarm,q=s.queen,b=s.bee
  switch(g.stage) {
    case 'start':
      s.steps=['queen','home','team']
      g.inside()
      q.on=true
      q.p.copy(queen)
      s.crowd.n=90
      s.weather.sun=destination-.34
      s.weather.day=0
      g.goal('queen',queen,'queen',.65,'queen',0)
      s.phase='intro'
      break
    case 'queen':
      s.weather.day=clamp(s.weather.day+dt*.26,0,.38)
      if(g.act()) {
        g.emit('greet')
        g.goal('door',door,'home',.55,null,1)
      }
      break
    case 'door':
      q.p.lerp(p.copy(b.p).add(g.offset),.12)
      if(g.arrived) g.cross('meadow','pour')
      break
    case 'pour':
      if(!w.on) {
        w.on=true
        s.crowd.n=0
        route(g,[HOME.hole,HOME.out,firstTurn,BRANCH.hang])
        w.spread=5
        w.length=18
        g.emit('pour')
        s.step=2
      }
      w.pour=smooth(g.timer/3)
      w.head=25*w.pour
      b.p.copy(HOME.hole).lerp(HOME.out,w.pour*.43)
      q.p.copy(b.p).add(g.offset)
      if(g.timer>=3) {
        s.steps=['queen','team','branch']
        g.goal('follow',firstTurn,'queen',5,null,0)
      }
      break
    case 'follow':
      w.spread=Math.min(28,w.spread+dt*10)
      w.length=Math.min(155,w.length+dt*55)
      follow(g)
      if(g.arrived) {
        s.weather.wind=1
        w.spread=64
        w.count-=54
        s.crowd.n=54
        g.emit('thunder')
        g.goal('regroup',groups[0],'team',4,'team',1)
      }
      break
    case 'regroup':
      w.spread=Math.max(28,w.spread-dt*3)
      if(!g.act()) return
      g.emit('join',g.index)
      if(++g.index<3) g.goal('regroup',groups[g.index],'team',4,'team',1)
      else {
        s.weather.wind=.18
        s.crowd.n=0
        w.count+=54
        g.goal('branch',perch,'branch',5,null,2)
      }
      break
    case 'branch':
      follow(g)
      if(g.arrived) { g.show('gather'); g.emit('cluster') }
      break
    case 'gather':
      w.gather=smooth(g.timer/2.7)
      b.p.copy(perch).lerp(stage,w.gather)
      if(w.gather===1) {
        s.steps=['dance','tree','gather']
        s.step=0
        startDance(g,destination,5)
        faceWall(b.q,Math.sin(s.dance.angle),Math.cos(s.dance.angle))
        surface(g.target.p)
      }
      break
    case 'dance':
      dance(g)
      surface(b.p)
      s.crowd.n=0
      if(s.dance.phase==='done') {
        s.dance.on=false
        g.cross('meadow','dusk')
      }
      break
    case 'dusk':
      s.weather.day=1
      // 換到傍晚時直接剪接到蜂團外側，鏡頭不會埋在蜂團裡。
      b.p.set(70,0,-330).sub(BRANCH.hang).setY(0).setLength(46).add(BRANCH.hang)
      b.p.y-=14
      route(g,[b.p,new Vector3(70,112,-330),new Vector3(-330,133,-760),
        new Vector3(80,177,-1020),new Vector3(620,250,-1150),
        new Vector3(504,156,-1680),new Vector3(58,109,-2210),NEWHOME.out,NEWHOME.hole])
      g.course=w.path
      w.path=[]
      gate(g)
      s.crowd.n=12
      break
    case 'migration':
      w.gather=clamp(w.gather-dt*.52)
      // 女王領往下一個轉折，蜂河依當下視線和飛行位置生成。
      p.subVectors(g.target.p,b.p)
      q.q.setFromAxisAngle(up,-bearing(p.x,p.z))
      q.p.copy(b.p).add(p.setLength(Math.min(18,p.length())))
      q.p.y+=2
      if(g.arrived) {
        if(g.checkpointIndex<96) gate(g)
        else { g.emit('arrive'); g.cross('hive','chain') }
      }
      break
    case 'chain':
      if(w.on) {
        w.on=q.on=false
        s.crowd.n=3
        s.colony=g.newHome
        b.p.set(0,landing(s.colony),0)
        g.index=0
        link(g)
      } else if(g.act()) {
        g.emit('join',g.index)
        g.base=built(s.colony)
        g.show('weave')
      }
      break
    case 'weave': {
      const k=clamp(g.timer/.86)
      const n=g.base+Math.floor(k*50)
      s.crowd.n=3+9*g.index+3*Math.floor(k*3)
      grow(s.colony,n)
      const id=order[n-1]
      g.emit('build',id,p.set(cx(id),cy(id),0))
      if(k===1) {
        if(++g.index<3) link(g)
        else g.win(165,!g.assisted && s.dance.recruits>=18)
      }
    }
  }
}
