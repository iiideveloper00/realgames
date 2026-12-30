import { Quaternion, Vector3 } from 'three'
import type { Sim } from './sim'
import { HOME } from './field'
import { clamp,dt,smooth } from './state'
import { under, nearest, cx, cy } from './colony'
import { guardPoint } from './levels/hornet'
import { cling, shelterPoint } from './levels/rain'
import { groups, river } from './levels/swarm'
import { CombSpace } from './spacing'
import { faceWall } from './flight'

const space=new CombSpace()
const p=new Vector3(),q=new Quaternion(),spin=new Quaternion(),up=new Vector3(0,1,0)
export function crowd(g:Sim,initial=false) {
  const s=g.state,c=s.crowd,b=s.bee,h=s.hornet
  const yaw=g.bodyYaw,cs=Math.cos(g.rig.yaw),sn=Math.sin(g.rig.yaw)
  if(g.stage==='migration') river(g)
  if(s.place==='hive'){
    space.clear()
    space.reserve(b.p.x,b.p.y,.905)
    if(s.queen.on)space.reserve(s.queen.p.x,s.queen.p.y,1.13)
  }
  const flight=s.place==='meadow' && (g.team || s.level==='rain' || g.stage==='migration')
  const camera=s.cam.p, view=s.cam.look
  const slope=(view.y-camera.y)/(Math.hypot(view.x-camera.x,view.z-camera.z)||1)
  for(let i=0;i<c.n;i++) {
    const j=i*3,seed=c.seed[i],a=i*2.3999632
    const col=i%5-2,row=Math.floor(i/5)
    let k=0.13,wing=1,waggle=0
    q.copy(b.q)
    if(h.mode==='balled'||h.mode==='dizzy') {
      // 黃金角球面避免同伴全塞在兩極。
      const layer=i%2,jj=Math.floor(i/2)
      const y=(jj+.5)/50-1,r=Math.sqrt(1-y*y)
      const loose=1-smooth((h.t-seed*.48)/1.12),escape=h.mode==='dizzy'
      const radius=escape ? 4.5+smooth(h.t/1.5)*(8+seed*8) : 3.52+layer*.91+loose*(12+14*seed)
      const angle=jj*2.3999632+layer*1.65
      p.set(Math.sin(angle)*r,y,Math.cos(angle)*r)
      q.setFromUnitVectors(up,p).multiply(spin.setFromAxisAngle(up,seed*6.28))
      p.multiplyScalar(radius).add(escape?b.p:h.p)
      wing=escape ? 1 : loose
      waggle=escape ? 0 : h.heat
      // 每拍由內層往外層亮一下，底色隨累計拍數升溫。
      const glow=clamp(1-Math.abs(s.time-g.waveTime-.1-layer*.12)*4)
      c.heat[i]=escape?0:clamp(h.heat+.22*glow)
      k=1
    } else if(s.level==='hornet') {
      guardPoint(i,p)
      const heading=Math.atan2(-p.x,p.y-120)+(seed-.5)*1.32
      faceWall(q,Math.sin(heading),Math.cos(heading))
      q.premultiply(spin.setFromAxisAngle(up,Math.PI-Math.atan2(p.x,-p.z)))
      wing=g.stage==='guard' && i>=g.index*55?0:.25
      const age=s.time-g.waveTime-p.distanceTo(b.p)/15
      if(age>=0 && age<.68) {
        waggle=Math.sin(age*Math.PI/.68)
        wing=.25+.75*waggle
        p.z-=.65*waggle
      }
      if(g.stage==='chase') {
        const radius=15+seed*12
        p.set(Math.cos(a)*radius,Math.sin(a)*radius,(seed-.5)*32).add(h.p)
        wing=1
      }
    } else if(s.dance.on || g.stage==='rally') {
      const d=s.dance,angle=2*Math.PI*((i%14)+.49*Math.floor(i/14))/14
      const r=3.46+1.31*Math.floor(i/14)
      p.set(Math.sin(angle)*r,Math.cos(angle)*r,0).add(d.center)
      faceWall(q,-Math.sin(angle),-Math.cos(angle))
      wing=0
      waggle=b.waggle*0.64
    } else if(g.stage==='chain'||g.stage==='weave') {
      const lane=i%3
      p.set((lane-1)*3+.12*Math.sin(s.time*2+row),6.5-Math.floor(i/3)*1.12,.35)
      faceWall(q,0,1)
      wing=0.1
    } else if(s.airflow.on) {
      const lane=(1+(i>>1))*(i%2?1:-1)
      const rank=Math.abs(lane)
      p.set(b.p.x+lane*1.74,b.p.y+(rank===2?1.47:.29)+.16*seed,0)
      faceWall(q,s.airflow.to.x-b.p.x-lane*.34,s.airflow.to.y-b.p.y)
      wing=.7+.3*s.airflow.k
      k=1
    } else if(s.level==='fan' && s.place==='hive') {
      p.set(b.p.x+(i%6-2.5)*1.62,b.p.y-1.8-Math.floor(i/6)*1.6,0)
      faceWall(q,0,1)
      wing=0
    } else if(s.place==='hive') {
      const r=1.15*Math.sqrt(i+1)
      p.set(Math.cos(a)*r,Math.sin(a)*r*0.8,s.phase==='intro'?seed*2:0)
      faceWall(q,-p.x,-p.y)
      wing=0
    } else if((g.stage==='rescue'||g.stage==='rim') && i>=14+g.index) {
      const f=s.flowers[g.strays[i-14]]
      shelterPoint(f,p)
      wing=0
    } else if(g.stage==='regroup' && Math.floor(i/18)>=g.index) {
      p.copy(groups[Math.floor(i/18)])
      p.x+=Math.sin(a+s.time)*5
      p.z+=Math.cos(a+s.time)*5
      p.y+=Math.sin(a)*4
    } else if(g.stage==='shelter') {
      cling(b.p,i+1,p,q)
      wing=0
      k=1
    } else if(g.stage==='parade') {
      const u=clamp((g.timer-i*1.22/c.n)/1.6)
      p.copy(HOME.hole)
      p.z-=u*66
      // Use a spiral queue inside the mouth, then fan out as the bees clear the lip.
      const r=1.14+1.04*seed+u*4.1
      p.x+=Math.sin(u*7)*5*u+r*Math.cos(a)
      p.y+=Math.sin(u*5)*4*u+r*Math.sin(a)
      q.setFromAxisAngle(up,-.36*Math.cos(a))
      k=1
    } else if(flight && (i<12 || g.stage==='migration' || !g.team || !(g.bloom[i]>0 && g.bloom[i]<1.35))) {
      // 在鏡頭兩翼保留近隊；不套用世界座標的追趕延遲，否則高速時全掉在背後。
      const rank=i>>1, lane=rank%6
      const depth=11.5+lane*2.45+Math.floor(rank/6)*4.5+seed
      const side=(i%2?1:-1)*depth*(.31+lane*.07+.1*Math.sin(a+s.time*.84))
      const lift=depth*(.13*Math.sin(a*1.8+s.time*1.2)+.08*seed)
      p.set(camera.x+sn*depth+cs*side,camera.y+depth*slope+lift,camera.z-cs*depth+sn*side)
      q.setFromAxisAngle(up,-yaw)
      k=1
    } else if(g.team && (g.stage==='flower'||g.stage==='home') && g.bloom[i]>0 && g.bloom[i]<1.35) {
      const f=s.flowers[g.assignments[i]]
      p.copy(f.p).addScaledVector(f.n,0.48)
      p.x+=Math.cos(a)*1.1
      p.z+=Math.sin(a)*1.1
      wing=clamp(1-g.bloom[i]+i*0.11)
      k=0.18
    } else {
      const cs=Math.cos(yaw),sn=Math.sin(yaw)
      const side=col*3.5+Math.sin(a+s.time),back=5+row*3.6+Math.abs(col)*1.4
      p.set(b.p.x+side*cs-back*sn,b.p.y+Math.sin(a+s.time*2)*1.9,b.p.z+side*sn+back*cs)
      q.setFromAxisAngle(up,-yaw)
    }
    if(s.place==='hive' && under(s.colony,p.x,p.y)<0) {
      const id=nearest(s.colony,p.x,p.y)
      p.x=cx(id); p.y=cy(id)
    }
    if(initial||i>=g.lastCount || (s.place==='hive' &&
      under(s.colony,c.pos[j]+(p.x-c.pos[j])*k,c.pos[j+1]+(p.y-c.pos[j+1])*k)<0)) k=1
    const dx=(p.x-c.pos[j])*k,dy=(p.y-c.pos[j+1])*k,dz=(p.z-c.pos[j+2])*k
    p.set(c.pos[j]+dx,c.pos[j+1]+dy,c.pos[j+2]+dz)
    // Wall projection can snap several companions to the same cell. Choose the
    // nearest free foothold before committing their display positions.
    if(s.place==='hive' && !s.airflow.on){
      const x=p.x,y=p.y
      if(space.room(x,y)<.65){
        // If the next step would collide, keep the previous planted feet when possible.
        let best=-Infinity
        for(let attempt=0;attempt<96;attempt++){
          const angle=a+attempt*2.4,r=.64*Math.sqrt(attempt)
          const xx=attempt?x+r*Math.sin(angle):c.pos[j],yy=attempt?y+r*Math.cos(angle):c.pos[j+1]
          if((!attempt && (initial||i>=g.lastCount||k===1)) || under(s.colony,xx,yy)<0)continue
          const gap=space.room(xx,yy)
          if(gap>best){p.x=xx;p.y=yy;best=gap}
          if(best>=.65)break
        }
      }
      space.reserve(p.x,p.y,.65)
    }
    p.toArray(c.pos,j)
    q.toArray(c.quat,i*4)
    c.wing[i]=wing
    c.waggle[i]=waggle
    if(!wing) c.stride[i]+=Math.sqrt(dx*dx+dy*dy+dz*dz)
    c.scale[i]=(h.mode==='balled'?1.18:.87)+.15*seed
  }
  g.lastCount=c.n
}
