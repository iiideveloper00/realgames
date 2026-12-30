import * as T from 'three'
import { rng } from '../game/field'
import { Surface,tau } from './surface'

export const kinds=['daisy','poppy','sunflower','foxglove'] as const
export const core=[.327,.23,.62,.34]
const golden=2.39996323
function grain(g:Surface,c:T.Vector3,r:number){
  g.grid(3,2,8,(u,t,p)=>{
    const w=r*Math.sin(t*Math.PI)
    p.set(w*Math.cos(tau*u),-r*Math.cos(t*Math.PI),w*Math.sin(tau*u)).add(c)
  })
}

/** 以花心最高點為原點，局部 +Y 對著口外。花瓣以橢圓薄殼繞一圈，側邊自然封口。 */
export function corolla(kind:number,close:boolean) {
  const g=new Surface(), rnd=rng(501+kind)
  if(kind===3) return bell(g,close)
  const poppy=kind===1, big=kind===2, disk=core[kind]
  const count=poppy?6:big?38:24
  for(let i=0;i<count;i++) {
    const angle=i*golden, cs=Math.cos(angle), sn=Math.sin(angle)
    const len=.91+.14*rnd(), lift=rnd()-.5, curl=rnd(), phase=rnd()*tau
    const broad=(poppy?.54:big?.095:.119)*(.84+.28*rnd())
    const start=poppy?.045:disk*.65
    const width=close?(poppy?26:10):poppy?5:2
    const bead=new T.Vector3(),wet=close && i%4===1
    const bite=close && i%5===2
    g.grid(width,close?12:poppy?5:3,0,(u,t,p,uv)=>{
      const x=close?-Math.cos(u*tau):u*2-1
      const thick=close?Math.sin(u*tau)*.005*Math.sin(Math.PI*t):0
      const w=broad*(poppy?(.12+Math.pow(t,.65)*.85):(.19+.81*Math.pow(Math.sin(t*2.72),.76)))
      const notch=bite && x>.62 ? .44*Math.sqrt(Math.max(0,1-((t-.69)*10)**2)) : 0
      const roll=big?x**4*t*(.048+.042*curl):0
      const a=x*(w*(1-notch)-roll*.35)+t*t*lift*.105
      const nick=close && kind===0 ? .021*t**7*(.5+.5*Math.sin(15*x+phase)) : 0
      const r=start+(len-start)*t-nick-(poppy?.15:.071)*x*x*t**5+.016*Math.sin(x*9+phase)*t**8
      const fold=poppy?.058:.017
      const y=-.125+thick+roll+.5*roll*Math.sin(6*t+phase)+(poppy?.57:big?-.13:.03)*t*t+lift*t*.27+
        fold*(.4+t)*Math.sin(x*(poppy?13:5)+phase+2*t)+
        x*x*(.032+.036*curl)+x**6*(.025+.019*Math.sin(11*t+phase))+t**4*(.16*curl-.071)+.018*Math.sin(t*6+phase)
      p.set(r*cs-a*sn,y,r*sn+a*cs)
      uv.set(.5+.496*x,t)
      if(wet && Math.round(u*width)===Math.round(.29*width) && Math.round(t*12)===6+i%5)bead.copy(p)
    })
    if(wet){
      const size=(big?.0105:.014)*(.8+.72*curl)
      g.grid(8,5,7,(u,t,p)=>{
        const r=size*Math.sin(t*Math.PI)
        const drop=big?-1:1
        p.set(r*Math.cos(tau*u),drop*size*(.31-.88*Math.cos(t*Math.PI)),r*Math.sin(tau*u)*(big?1.29:1)).add(bead)
      })
    }
  }
  // 管花底下保留連續凸面，從遠處看仍有完整的螺旋花盤。
  g.grid(close?48:12,close?10:3,1,(u,t,p,uv)=>{
    const x=Math.cos(u*tau)*t,z=Math.sin(u*tau)*t
    p.set(disk*x,-.03-.096*t*t,disk*z)
    uv.set(.5+x*.498,.5+z*.498)
  })
  g.grid(14,3,6,(u,t,p)=>{
    const r=(disk*.99-.033)*Math.sin(t*1.57)+.033
    p.set(r*Math.cos(u*tau),-.26+.137*t,r*Math.sin(u*tau))
  })
  if(poppy) {
    const a=new T.Vector3(), b=new T.Vector3()
    for(let i=0;i<(close?96:8);i++) {
      const az=i*golden,r=.154+rnd()*.105
      a.set(.12*Math.cos(az),-.065,.12*Math.sin(az))
      b.set(r*Math.cos(az),.033+rnd()*.112,r*Math.sin(az))
      g.tube(a,b,.004,.006,3,close?4:3)
      a.copy(b); b.y+=.045
      g.tube(a,b,.017,.011,3,close?5:3)
      if(close && i%3===0)grain(g,b,.012)
    }
    g.grid(close?48:9,close?7:3,4,(u,t,p)=>{
      const r=.117*(.86+.18*Math.sin(t*Math.PI)+.061*Math.sin(u*tau*12))*(t===1?0:1)
      p.set(r*Math.cos(tau*u),-.044+t*.21,r*Math.sin(tau*u))
    })
  }
  const head=g.geometry()
  if(poppy)head.translate(0,-.166,0)
  return head
}
function bell(g:Surface,close:boolean) {
  const rnd=rng(422)
  function point(u:number,t:number,p:T.Vector3) {
    const a=(u-.5)*tau, lip=Math.max(0,Math.cos(a))**5
    const width=(.086+.914*Math.pow(t,.54))*(1+.078*Math.sin(t*7)+.065*t*Math.cos(5*a))
    return p.set(width*Math.sin(a),-3.42*(1-t)+t**5*(.32*lip+.115*Math.cos(a*5)-.08),
      width*Math.cos(a)*1.05-.26*Math.sin(Math.PI*t))
  }
  // 鐘口保持開放，僅在花梗端收束；下唇的連續 UV 讓斑點從喉部一路延伸。
  g.grid(close?52:7,close?22:3,0,point)
  if(!close)return g.geometry()
  g.grid(52,3,0,(u,t,p,uv)=>{
    point(u,1,p)
    const k=1-.025*(1-Math.cos(t*Math.PI))
    p.x*=k;p.z*=k;p.y+=.028*Math.sin(t*Math.PI)
    uv.set(u,.999)
  })
  g.grid(12,2,2,(u,t,p)=>p.set(.13*t*Math.sin(u*tau),-3.41,.13*t*Math.cos(u*tau)))
  if(close) {
    const a=new T.Vector3(), b=new T.Vector3()
    for(let i=0;i<390;i++) {
      const u=.29+rnd()*.42,t=.28+.72*rnd()
      point(u,t,a)
      b.copy(a); b.x*=.94;b.z-=.035+.074*rnd();b.y+=.035
      g.tube(a,b,.006,0,5,3)
    }
    for(let i=0;i<4;i++) {
      a.set((i-1.5)*.055,-3.31,-.04);b.set((i-1.5)*.123,-1.15-.27*(i%2),-.72)
      g.tube(a,b,.026,.013,5,7,8,.078)
      a.copy(b);b.y+=.142
      g.tube(a,b,.057,.026,2,7)
      for(let k=0;k<7;k++)grain(g,new T.Vector3(.041*Math.cos(k*golden),-.018*k,.041*Math.sin(k*golden)).add(b),.018)
    }
  }
  return g.geometry()
}

// Rolled lip, recessed throat and a dusted anther. One shared mesh for the outer spiral.
export function floret(){
  const g=new Surface()
  const rings=[[.52,0],[.65,.71],[.94,.96],[.62,.91],[.31,.53],[0,.43]]
  g.grid(8,5,2,(u,t,p,uv)=>{
    const [r,y]=rings[Math.round(t*5)]
    const lip=Math.sin(4*Math.PI*u+1)**2
    p.set(r*Math.cos(u*tau),y+(t===.4?.14*lip:0),r*Math.sin(u*tau))
    uv.set(u,Math.min(1,y)*(t>.6?.31:1))
  })
  g.tube(new T.Vector3(0,.48,0),new T.Vector3(.18,1.12,.09),.085,.067,2,4)
  grain(g,new T.Vector3(.09,1.12,.04),.174)
  grain(g,new T.Vector3(.31,1.18,.18),.143)
  return g.geometry()
}

// 每朵 30 面以內。管口的六瓣各自往外翻，中心凹下，未開的苞則封成圓頂。
export function diskFlower(bud:boolean){
  const pos:number[]=[],uv:number[]=[],parts:number[]=[],ix:number[]=[]
  function vertex(a:number,r:number,y:number,light:number){
    pos.push(Math.cos(a)*r,y,Math.sin(a)*r)
    uv.push(a/tau,light)
    return parts.push(bud?4:2)-1
  }
  const rings=bud?[[.56,0,0],[.87,.47,.45],[.53,.81,.8]]:[[.57,0,0],[.71,.74,.82]]
  for(const [r,y,light] of rings){
    const start=parts.length
    for(let i=0;i<6;i++){
      const j=vertex(i*tau/6,r,y,light),next=start+(i+1)%6
      if(start)ix.push(j-6,j,next,next,next-6,j-6)
    }
  }
  const lip=parts.length-6,center=vertex(0,0,bud?1:.43,bud?1:.04)
  for(let i=0;i<6;i++){
    const next=lip+(i+1)%6
    ix.push(lip+i,center,next)
    if(!bud)ix.push(lip+i,vertex((i+.5)*tau/6,1.04,1+.07*Math.sin(4*i),1),next)
  }
  const geom=new T.BufferGeometry().setIndex(ix)
  geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geom.setAttribute('part',new T.Float32BufferAttribute(parts,1))
  geom.computeVertexNormals()
  return geom
}
