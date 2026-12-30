import * as T from 'three'
import { branchSpine as spine,branchRadius,branchForks } from '../game/obstacles'
import { groundY,HOME,NEWHOME,rng } from '../game/field'
import { flush,mat,put,rot,scale,Surface,tau,up,v } from './surface'

function bough(g:Surface,a:T.Vector3,b:T.Vector3,r:number,end:number,lift:number,rows=9) {
  const axis=b.clone().sub(a).normalize(), length=b.distanceTo(a)
  const right=new T.Vector3().crossVectors(axis,up).normalize()
  const across=right.clone().cross(axis)
  g.grid(r>10?9:6,rows,4,(u,t,p,uv)=>{
    const w=(r+(end-r)*t)*(1+.082*Math.sin(t*13+u*tau*4)+.047*Math.cos(5*tau*u+t*7))
    p.lerpVectors(a,b,t).addScaledVector(right,Math.cos(u*tau)*w).addScaledVector(across,Math.sin(u*tau)*w)
    p.y+=lift*Math.sin(t*Math.PI)
    p.addScaledVector(right,Math.sin(t*Math.PI)*Math.sin(t*5.1+b.x)*Math.min(length*.037,r*.39))
    uv.set(u*Math.max(1,Math.round(r/6)),t*length/55)
  })
}

export function oak(scene:T.Scene,m:T.Material,canopy:T.InstancedMesh,second:boolean){
  const rnd=rng(second?887:552), g=new Surface(), home=second?NEWHOME:HOME
  const hole=home.hole, base=second?NEWHOME.p:new T.Vector3()
  const dir=second?1:-1,R=Math.abs(hole.z-base.z),H=hole.y
  const arc=10/R
  function bark(p:T.Vector3,uv:T.Vector2,a:number,y:number) {
    const k=T.MathUtils.smoothstep(Math.hypot((y-H)/19,2*Math.sin(.5*a)*R/14),.47,1.35)
    const root=Math.max(0,1-Math.max(0,y)/85)**2
    const bend=Math.max(0,y-H-15)
    const knot=Math.exp(-((y-H-29)**2)/87-12*(1-Math.cos(a-.53)))+
      .82*Math.exp(-((y-H+36)**2)/122-16*(1-Math.cos(a+.76)))
    const r=R+k*(Math.max(-17,(H-y)*(home.trunk-R)/H)+
      (2.1*Math.sin(a*11+y*.029)+1.38*Math.sin(a*21-y*.071)+.86*Math.sin(a*47+y*.04))+
      root*(16+10*Math.cos(6*a)) + 8*knot)
    p.set(base.x+r*Math.sin(a)+.047*bend+7*Math.sin(.017*bend),y,
      base.z+dir*(r*Math.cos(a)+9*Math.sin(.013*bend)))
    uv.set(a/tau*7+.068*knot*Math.sin(a*6),y*.021+.11*knot)
  }
  // 將洞口周圍的四塊樹皮直接接到裂縫，攝影機可以穿過中空的幹。
  for(let k=0;k<3;k++){
    const lo=[-38,H-12,H+12][k],hi=[H-12,H+12,545][k]
    const height=(t:number)=>lo+(k===2?t*(.22+.78*t):t)*(hi-lo)
    g.grid(70,k===1?12:k===0?10:17,4,(u,t,p,uv)=>bark(p,uv,arc+(tau-arc*2)*u,height(t)))
    if(k!==1)g.grid(12,k===0?10:17,4,(u,t,p,uv)=>bark(p,uv,(2*u-1)*arc,height(t)))
  }
  // 開裂、捲起的形成層與下方瘤節都從同一圈頂點長出，底下沒有獨立平台。
  function lip(a:number,p:T.Vector3) {
    const c=Math.cos(a),s=Math.sin(a)
    const w=1+.1*Math.sin(5*a)+.055*Math.sin(9*a+.73)+.032*Math.cos(17*a)
    p.set(hole.x+3.48*c*w+.38*Math.sin(3*a),H+6.54*s*(.94+.06*w)+.21*Math.sin(6*a),
      hole.z+dir*(.28*Math.cos(3*a)+.18*Math.sin(7*a)))
  }
  const dest=new T.Vector3()
  // Only the fallback needs the transition to the rectangular topology of the shell.
  // The scan intersects the oval below its rolled shoulder, before that transition.
  function collar(u:number,t:number,p:T.Vector3,uv:T.Vector2){
    // 均勻走過外框的邊，四個角與相鄰樹皮共用座標。
    const a=u*tau,c=Math.cos(a),s=Math.sin(a)
    const side=Math.round(u*4),edge=2*(u*4-side),axis=side*Math.PI*.5
    lip(a,p)
    bark(dest,uv,arc*(Math.cos(axis)-edge*Math.sin(axis)),H+12*(Math.sin(axis)+edge*Math.cos(axis)))
    const blend=T.MathUtils.smoothstep(t,.68,1)
    const w=1+.054*Math.sin(7*a+.8)+.029*Math.cos(11*a)
    const reach=Math.min(1,t/.73)
    p.x+=reach*(hole.x+7.85*c*w-p.x)
    p.y+=reach*(H+10.48*s*w-p.y)
    const roll=Math.sin(Math.PI*Math.min(1,t/.64))**1.42
    const ridge=(1.48+.34*Math.sin(5*a)+.18*Math.sin(13*a+3*t))*roll
    const knot=Math.max(0,-s)**4*roll
    p.z+=dir*(ridge+5.82*knot-.5*(p.x-hole.x)**2/R-2.65*reach**3)
    p.y+=knot*(1.06+.17*Math.sin(19*a)+.08*Math.sin(a*43+4*t))
    p.x+=knot*2.3*c
    p.lerp(dest,blend)
    uv.set(T.MathUtils.lerp((p.x-hole.x)/R/tau*7,uv.x-(uv.x>3.5?7:0),blend),
      T.MathUtils.lerp((p.y+knot*2.9)*.021,uv.y,blend))
  }
  const sides=second?48:96
  // 外框仍接原本每邊 12 段的樹幹。新頂點落在相鄰舊頂點的連線上。
  const nextEdge=new T.Vector3(),edgeUV=new T.Vector2()
  g.grid(sides,6,4,(u,t,p,uv)=>{
    if(t===1 && sides===96 && Math.round(u*sides)%2){
      collar(u-1/sides,1,p,uv)
      collar(u+1/sides,1,nextEdge,edgeUV)
      p.lerp(nextEdge,.5);uv.lerp(edgeUV,.5)
    }else collar(u,(2+t)/3,p,uv)
  })
  const shellEnd=g.indexCount
  g.grid(sides,12,4,(u,t,p,uv)=>collar(u,2*t/3,p,uv))
  // 樹脂只覆在裂縫內側。
  function throat(a:number,d:number,p:T.Vector3) {
    lip(a,p)
    const ridge=Math.sin(Math.min(1,d/2.1)*Math.PI)*(.31+.11*Math.cos(7*a))
    p.x+=(p.x-hole.x)*(.037*d-ridge*.26)
    p.y+=(p.y-H)*(.036*d-ridge*.16)
    const furrow=d*.018*Math.sin(15*a+.26*d)+.064*Math.sin(27*a+.31*d)*Math.min(1,d)
    p.x+=furrow*Math.cos(a)
    p.y+=furrow*Math.sin(a)
    p.z-=dir*d
  }
  function resin(a:number){return .93+.52*Math.sin(3*a)+.22*Math.cos(9*a)+.14*Math.cos(17*a)}
  // 洞內最靠近鏡頭。沿深度加密，兩段共用同一圈，保留洞口與外圈接縫。
  for(let i=0;i<2;i++)g.grid(sides,i?13:6,i?4:5,(u,t,p,uv)=>{
    const a=u*tau,r=resin(a),d=i?r+(19-r)*t:r*t
    throat(a,d,p)
    uv.set(u,d*.034)
  })
  g.grid(sides,4,6,(u,t,p)=>{
    throat(u*tau,19,p)
    p.sub(hole).multiplyScalar(t).add(hole);p.z-=dir*(1-t)*21
  })
  // Propolis beads are recessed into the inner lip.
  const anchor=new T.Vector3()
  for(let j=0;j<34;j++){
    const a=j*2.39996,size=.035+.143*rnd()
    throat(a,resin(a)*.36,anchor)
    g.grid(6,3,5,(u,t,p)=>{
      const rad=size*Math.sin(t*Math.PI)
      p.set(rad*Math.sin(u*tau),size*(2.7*t-1.9),rad*Math.cos(u*tau)).add(anchor)
    })
  }
  // Keep the original seed sequence for the branches after removing loose plates.
  for(let j=0;j<84*4;j++)rnd()
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
  for(let j=0;j<10;j++){
    const angle=tau*(j+rnd()*.52)/10,d=85+rnd()*74,x=Math.sin(angle),z=Math.cos(angle)
    a.set(base.x+x*28,32+rnd()*42,base.z+z*28)
    b.set(base.x+x*d,0,base.z+z*d)
    b.y=groundY(b.x,b.z)-4
    bough(g,a,b,13+rnd()*9,2,-11)
  }
  const e=new T.Euler(),fork=new T.Vector3()
  function cluster(center:T.Vector3,size:number){
    // 內層交叉葉幕較暗，外層往受光面拱起；保留斜躺的葉片給仰視鏡頭。
    for(let i=0;i<10;i++){
      const angle=i*2.4,d=size*Math.sqrt(rnd())*(i<7?.34:.5)
      v.set(center.x+Math.cos(angle)*d,center.y+(rnd()-.45)*size*.46,center.z+Math.sin(angle)*d)
      const w=size*(.68+.32*rnd())*(i<7?1:.54)
      rot.setFromEuler(e.set(i%3===0?1.37:(rnd()-.5)*1.42,angle,rnd()-.5,'YXZ'))
      mat.compose(v,rot,scale.set(w,w*(.69+rnd()*.28),1))
      put(canopy,mat,1,rnd(),T.MathUtils.clamp(.47+(v.y-center.y)/size*1.7,0,1))
    }
  }
  if(!second){
    // 以掛點上方為曲線的節點，沿切線放截面。枝領從樹幹內部展開。
    const side=new T.Vector3(),normal=new T.Vector3(),tangent=new T.Vector3()
    g.grid(12,56,4,(u,t,p,uv)=>{
      spine.getPoint(t,p);spine.getTangent(t,tangent)
      side.crossVectors(tangent,up).normalize()
      normal.crossVectors(side,tangent)
      const radius=branchRadius(t)
      const a=tau*u,w=radius*(1+.058*Math.cos(5*a+7*t)+.032*Math.sin(3*a-17*t))
      p.addScaledVector(side,w*Math.cos(a)).addScaledVector(normal,w*Math.sin(a))
      uv.set(2*u,11*t)
    })
    cluster(spine.getPoint(1),76)
    for(const [t,x,y,z,r] of branchForks){
      spine.getPoint(t,a)
      b.set(x,y,z)
      bough(g,a,b,r,.68,-8,10)
      cluster(b,54+r*6)
      fork.lerpVectors(a,b,.5);fork.y-=8
      c.copy(fork);c.x+=t<.6?-31:36;c.y+=37;c.z-=34
      bough(g,fork,c,r*.48,.46,3,6)
      cluster(c,42+r*3)
    }
  }
  for(let j=0;j<14;j++){
    const az=j*2.4,d=174+rnd()*191,top=664-d*.53+rnd()*127+53*Math.sin(az*2+.4)
    a.set(base.x+9,227+j*14,base.z)
    b.set(base.x+d*Math.cos(az),top,base.z+d*Math.sin(az))
    bough(g,a,b,22,4,23)
    cluster(b,159+rnd()*94)
    for(let i=0;i<2;i++){
      const angle=az+(i?1:-1)*(.61+rnd()*.52)
      fork.lerpVectors(a,b,.54+i*.21)
      fork.y+=23*Math.sin(Math.PI*(.54+i*.21))
      c.set(fork.x+Math.cos(angle)*155,fork.y+49+rnd()*117,fork.z+Math.sin(angle)*155)
      bough(g,fork,c,9,1.6,9,5)
      cluster(c,117+rnd()*71)
    }
  }
  cluster(b.set(base.x,652,base.z),284)
  flush(canopy)
  const mesh=new T.Mesh(g.geometry(),m)
  mesh.userData.shellEnd=shellEnd
  const geo=mesh.geometry
  for(let i=0;i<shellEnd;i++)geo.attributes.part.setX(geo.index!.getX(i),14)
  mesh.receiveShadow=true
  scene.add(mesh)
}
