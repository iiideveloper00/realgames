import { Quaternion, Vector3 } from 'three'
import type { Flower } from '../contract'
import type { Sim } from '../sim'
import { groundY } from '../field'
import { clamp,dt,mode } from '../state'
import { collect,home,pick } from './first'

const p=new Vector3()
export function shelterPoint(f:Flower,out:Vector3) {
  // 花盤背風面，正上方仍在花瓣投影內。
  out.copy(f.p).addScaledVector(f.n,-4)
  out.y-=f.r*.73
  return out
}
// Local coordinates of the curved sunflower leaf. Resting feet and leaf vertices
// use the same height function. No change to shelterPoint or the arrival radius.
export function leafHeight(x:number,z:number) {
  return .66+.046*x*x+.11*z-.031*(z+2.2)**2
}
const down=new Vector3(),up=new Vector3(0,1,0),spin=new Quaternion()
export function cling(anchor:Vector3,i:number,out:Vector3,q:Quaternion){
  const a=i*2.399963,r=i?Math.sqrt((i+.93)/18.93):0
  const x=4.36*r*Math.cos(a),z=-2.61+3.01*r*Math.sin(a)
  out.set(x,leafHeight(x,z),z).add(anchor)
  down.set(.092*x,-1,.11-.062*(z+2.2)).normalize()
  q.setFromUnitVectors(up,down).multiply(spin.setFromAxisAngle(up,Math.PI+.65*Math.sin(a*3.1)))
}
function approach(g:Sim,f:Flower) {
  // 先繞到花瓣後緣，再往內鑽，不讓高度控制沿盤面穿下去。
  shelterPoint(f,p)
  p.x-=f.n.x*f.r*1.4
  p.z-=f.n.z*f.r*1.4
  const rain=g.index===4
  g.goal('rim',p,rain?'rain':'friend',3,null,rain?2:1)
  g.flower=f
}
function rescue(g:Sim) {
  const f=g.state.flowers[g.strays[g.index]]
  approach(g,f)
}
function drops(g:Sim) {
  const s=g.state,b=s.bee,a=s.drops.pos
  s.weather.rain=clamp(s.weather.rain+dt*0.36)
  const n=Math.floor(48*s.weather.rain)
  for(let i=0;i<n;i++) {
    const j=i*4
    p.fromArray(a,j)
    p.y-=g.fall[i]*dt
    if(g.stage==='shelter' && Math.hypot(p.x-b.p.x,p.z-b.p.z)<7 && p.y<b.p.y+7) {
      g.emit('splash',0,p)
      p.y-=100
    }
    if(i>=s.drops.n || p.distanceToSquared(b.p)>8100 || p.y<groundY(p.x,p.z)) {
      if(i<s.drops.n && p.y<=groundY(p.x,p.z)) g.emit('splash',0,p)
      const x=(g.random()-0.5)*76,z=(g.random()-0.5)*76
      p.set(b.p.x+x,b.p.y+28+40*g.random(),b.p.z+z)
      a[j+3]=0.7+g.random()*0.8
      g.fall[i]=130+40*g.random()
    } else if(g.stage!=='shelter' && b.mode!=='tumble' && p.distanceToSquared(b.p)<(a[j+3]+0.85)**2) {
      g.emit('drop',1,p)
      b.v.set(p.x-b.p.x,0,p.z-b.p.z).normalize().multiplyScalar(-18)
      mode(b,'tumble')
      p.copy(b.p)
      p.y-=89
    }
    p.toArray(a,j)
  }
  s.drops.n=n
}
export function rain(g:Sim) {
  const s=g.state,w=s.weather
  w.storm=clamp(w.storm+dt*0.055)
  switch(g.stage) {
    case 'start':
      s.steps=['sunflower','friend','rain']
      s.crowd.n=14
      w.sun=0.15
      w.day=0.51
      pick(g,3)
      break
    case 'flower': case 'forage':
      if(collect(g,1/3)) {
        if(g.collected<3) pick(g,3)
        else {
          let n=0
          for(let j=0;j<s.flowers.length && n<4;j++) {
            const f=s.flowers[j]
            if(f.patch===3 && f.nectar>0.5) g.strays[n++]=j
          }
          s.crowd.n=18
          g.emit('thunder')
          rescue(g)
        }
      }
      break
    case 'rim':
      if(g.index===4) drops(g)
      if(g.arrived) {
        shelterPoint(g.flower!,p)
        if(g.index===4) g.goal('cover',p,'rain',3,null,2)
        else g.goal('rescue',p,'friend',3,null,1)
      }
      break
    case 'rescue':
      if(g.arrived) {
        g.emit('join',g.index)
        if(!g.assistedStep) g.hits++
        if(++g.index<4) rescue(g)
        else {
          const f=s.flowers.find(f=>f.patch===3 && f.nectar>0 && !g.strays.includes(f.id))!
          approach(g,f)
          g.emit('thunder')
        }
      }
      break
    case 'cover':
      drops(g)
      if(g.arrived) { g.show('shelter'); g.emit('thunder') }
      break
    case 'shelter':
      drops(g)
      if(g.timer>=3) {
        s.steps=['friend','rain','home']
        home(g,2)
      }
      break
    case 'home':
      drops(g)
      w.rain=Math.min(.72,w.rain)
      if(g.arrived) g.cross('hive','safe')
      break
    case 'safe':
      if(g.timer>0.6) g.win(100,g.hits===4)
      break
  }
}
