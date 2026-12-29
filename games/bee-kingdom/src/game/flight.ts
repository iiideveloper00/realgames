import { Euler, Quaternion, Vector3 } from 'three'
import { separate } from './obstacles'
import { under } from './colony'
import type { Sim } from './sim'
import { HOME, NEWHOME, bearing, groundY } from './field'
import { clamp, dt, horizontal, mode, smooth, wrap } from './state'

const previous=new Vector3(),waypoint=new Vector3(), point=new Vector3(), ahead=new Vector3()
const rotation=new Euler(0,0,0,'YXZ'), q=new Quaternion()
const trunks=[HOME.hole,NEWHOME.hole]
const centers=[new Vector3(),NEWHOME.p]
const gates=[HOME.out,NEWHOME.out]
const radii=[48,54]

// 洞口正前方留狹窄進出通道，其餘方向沿樹幹切線繞過去。
function route(a:Vector3,b:Vector3,out:Vector3) {
  out.copy(b)
  for(let i=0;i<2;i++) {
    const c=centers[i],r=radii[i], sign=i===0 ? -1 : 1
    const x=a.x-c.x,z=a.z-c.z,d=Math.hypot(x,z)
    if(d<r+1 && sign*z>0 && Math.abs(x)<13) {
      if(horizontal(b,trunks[i])<1) return out
      return out.copy(gates[i])
    }
    if(horizontal(b,trunks[i])<1 && (sign*z<r || Math.abs(x)>12)) out.copy(gates[i])
    const u=out.x-a.x,v=out.z-a.z,t=clamp(-(x*u+z*v)/(u*u+v*v||1))
    if(t>0 && Math.hypot(x+t*u,z+t*v)<r && horizontal(out,trunks[i])>1) {
      const side=x*v-z*u>=0 ? 1 : -1
      const angle=Math.atan2(z,x)+side*(Math.acos(clamp(r/d))+0.24)
      return out.set(c.x+(r+6)*Math.cos(angle),a.y,c.z+(r+6)*Math.sin(angle))
    }
  }
  return out
}

// 近、遠草叢最高約 23.3×1.57、20.1×1.57×1.22 cm。
export const grassTop=(x:number,z:number)=>groundY(x,z)+39
function top(g:Sim,x:number,z:number) {
  let h=grassTop(x,z)+5
  const flowers=g.state.flowers
  for(let i=0;i<flowers.length;i++) {
    const f=flowers[i], dx=f.p.x-x,dz=f.p.z-z
    if(Math.abs(dx)>115||Math.abs(dz)>115) continue
    const edge=Math.max(0,Math.sqrt(dx*dx+dz*dz)-f.r)
    h=Math.max(h,f.p.y+(f.kind==='foxglove' ? 6 : f.r*0.6)-edge*1.75)
  }
  return h+14
}
function height(g:Sim,x:number,z:number,to:Vector3) {
  const dist=Math.hypot(to.x-x,to.z-z)
  if(g.stage==='rescue'||g.stage==='cover') return to.y
  if(g.stage==='rim' && g.flower && dist<60) {
    const f=g.flower
    return to.y+(f.p.y+f.r+7-to.y)*smooth(dist/11)
  }
  const h=top(g,x,z)
  const arc=to.y+0.38*Math.min(60,dist)
  const altitude=Math.max(h,arc-Math.max(0,dist-60)*0.85)
  if(g.stage==='migration') {
    const a=g.course[g.checkpointIndex-6]
    const k=clamp(1-dist/(horizontal(a,to)||1))
    return Math.max(h,a.y+(to.y-a.y)*k)
  }
  if(g.stage==='branch'||g.stage==='follow'||g.stage==='regroup'||g.stage==='orient')
    return Math.max(h,to.y)
  return arc+(altitude-arc)*smooth(dist/60)
}
export function path(g:Sim) {
  const s=g.state,{pts}=s.path,t=s.target
  if(!t || s.phase==='won' || s.phase==='show') { s.path.n=0; return }
  const flat=s.place==='hive'||s.dance.on||g.stage==='guard'
  point.copy(s.bee.p)
  point.toArray(pts,0)
  let n=1
  // 長路只保留玩家前方一段，接近後再延伸，避免為了塞進 64 點而拉大間距。
  while(n<64) {
    const d=point.distanceTo(t.p)
    if(d<=24) {
      if(d>0.01) t.p.toArray(pts,3*n++)
      break
    }
    if(flat) ahead.copy(t.p)
    else {
      route(point,t.p,waypoint)
      ahead.copy(point).lerp(waypoint,Math.min(1,16/(horizontal(point,waypoint)||1)))
      ahead.y=height(g,ahead.x,ahead.z,t.p)
    }
    const span=point.distanceTo(ahead)
    if(span<0.01) break
    point.lerp(ahead,Math.min(1,22/span))
    point.toArray(pts,3*n++)
  }
  s.path.n=n
}
export function faceWall(q:Quaternion,x:number,y:number) {
  // 模型頭朝 -z、背朝 +y。先把背翻向巢外，再繞巢面法線轉向。
  rotation.set(Math.PI/2,0,-Math.atan2(x,y),'ZXY')
  q.setFromEuler(rotation)
}
export function walk(g:Sim,x:number,y:number) {
  const b=g.state.bee
  const prevX=b.p.x,prevY=b.p.y
  const stride=1.75*dt
  const nx=prevX+x*stride,ny=prevY+y*stride,c=g.state.colony
  if(under(c,nx,ny)>=0) b.p.set(nx,ny,0)
  else if(under(c,nx,prevY)>=0) b.p.x=nx
  else if(under(c,prevX,ny)>=0) b.p.y=ny
  b.v.set((b.p.x-prevX)/dt,(b.p.y-prevY)/dt,0)
  b.stride+=b.v.length()*dt/0.88
  if(x*x+y*y>0.001) {
    faceWall(q,x,y)
    b.q.slerp(q,0.32)
  }
  b.wing=0
  mode(b,'walk')
}
function avoid(p:Vector3) {
  for(let i=0;i<2;i++) {
    const c=centers[i],r=radii[i],x=p.x-c.x,z=p.z-c.z
    if(z*(i===0?-1:1)>0 && Math.abs(x)<12 && Math.abs(z)>=Math.abs(trunks[i].z-c.z)-2 && Math.abs(p.y-trunks[i].y)<13) continue
    const d=Math.hypot(x,z)
    if(d<r) {
      p.x=c.x+x*r/(d||1)
      p.z=c.z+z*r/(d||1)
    }
  }
}
export function fly(g:Sim,x:number,z:number,goal:Vector3,auto:boolean) {
  const s=g.state,b=s.bee,p=b.p,v=b.v
  previous.copy(p)
  const dist=horizontal(p,goal),dir=route(p,goal,waypoint)
  const dx=dir.x-p.x,dz=dir.z-p.z,d=Math.hypot(dx,dz)||1
  const strength=Math.min(1,Math.hypot(x,z)), dot=(x*dx+z*dz)/d
  if(auto || (dot>0.65*strength && (!dir.equals(goal) || dist<60))) {
    x=dx/d*strength
    z=dz/d*strength
  }
  // 近花減速，遠程讓玩家有時間追上光路與觀察兩翼。
  const boost=smooth((dist-150)/170)*smooth((dot-.42)/.45)
  let speed=(74+72*boost)*(.32+.68*smooth(dist/55))
  if(g.stage==='orient'||g.stage==='bait') speed*=1.1
  if(g.stage==='migration') speed=g.distance/42
  if(g.stage==='branch') speed=Math.min(speed,62)
  if(g.stage==='chase') speed=Math.max(speed,65)
  const edge=Math.hypot(p.x,p.z+1300),turn=smooth((edge-1670)/165)
  x=x*(1-turn)-p.x/(edge||1)*turn
  z=z*(1-turn)-(p.z+1300)/(edge||1)*turn
  if(b.mode==='tumble' && b.t<0.5) {
    v.multiplyScalar(0.94)
    b.q.multiply(q.setFromEuler(rotation.set(0,0,0.21,'YXZ')))
    p.addScaledVector(v,dt)
    avoid(p)
    separate(s,previous)
    p.y=Math.max(p.y,grassTop(p.x,p.z)+14)
    return
  }
  if(b.mode==='rest'||b.mode==='cling') g.emit('takeoff')
  mode(b,'fly')
  b.wing=1
  const oldX=v.x,oldZ=v.z
  const response=strength>0 ? 0.18 : 0.32
  v.x+=(x*speed-v.x)*response
  v.z+=(z*speed-v.z)*response
  const velocity=Math.hypot(v.x,v.z)
  const look=Math.min(60,velocity*0.32,dist)
  const vx=v.x/(velocity||1),vz=v.z/(velocity||1)
  const h=height(g,p.x,p.z,goal)
  const next=height(g,p.x+vx*look,p.z+vz*look,goal)
  const trim=!g.helpMove && g.stick ? 5*g.input.my*smooth(dist/60) : 0
  const altitude=Math.max(h,next-0.22*look)+trim
  v.y+=(clamp((altitude-p.y)*6,-135,160)-v.y)*0.22
  if(velocity<0.35 && !strength) {
    v.x=0.26*Math.cos(s.time*2)
    v.z=0
    v.y+=0.1*Math.sin(s.time*3)
  }
  p.addScaledVector(v,dt)
  avoid(p)
  separate(s,previous)
  // 只在最後 60 公分放低下限，取水與低花仍可降落。
  const floor=grassTop(p.x,p.z)+14
  p.y=Math.max(p.y,floor-Math.max(0,floor-goal.y)*(1-smooth(horizontal(p,goal)/60)))
  if(velocity>1) {
    const yaw=g.stage==='orient'?bearing(-p.x,-38-p.z):bearing(v.x,v.z)
    const bank=clamp(wrap(yaw-g.bodyYaw)*2,-0.62,0.62)
    g.bodyYaw=yaw
    const lean=clamp((velocity-Math.hypot(oldX,oldZ))*0.025+velocity*0.001,0,0.4)
    b.q.slerp(q.setFromEuler(rotation.set(-lean,-yaw,-bank,'YXZ')),0.23)
  }
}
export function direction(g:Sim,goal:Vector3) {
  route(g.state.bee.p,goal,waypoint)
  return waypoint.sub(g.state.bee.p)
}

const tangent=new Vector3(),right=new Vector3(),basis=new Vector3(),normal=new Vector3(0,1,0)
// 花面本身就是步行平面。以鏡頭右向投影為橫軸，偏離時仍可在花上自由走。
export function petals(g:Sim,x:number,y:number,guide:boolean) {
  const b=g.state.bee,f=g.flower!,n=f.n
  right.set(Math.cos(g.rig.yaw),0,Math.sin(g.rig.yaw)).projectOnPlane(n).normalize()
  basis.crossVectors(n,right)
  if(guide) tangent.subVectors(g.target.p,b.p).setLength(Math.hypot(x,y))
  else tangent.copy(right).multiplyScalar(x).addScaledVector(basis,y)
  b.v.copy(tangent).multiplyScalar(f.kind==='sunflower'?2.6:1.82)
  point.copy(b.p).addScaledVector(b.v,dt)
  if(point.distanceTo(f.p)<f.r*.88) b.p.copy(point)
  if(tangent.lengthSq()>.001) {
    q.setFromUnitVectors(normal,n)
    basis.copy(tangent).applyQuaternion(spin.copy(q).invert())
    q.multiply(spin.setFromAxisAngle(normal,-bearing(basis.x,basis.z)))
    b.q.slerp(q,.32)
    b.stride+=b.v.length()*dt/.88
  }
  b.wing=0
  mode(b,'walk')
}
const spin=new Quaternion()
