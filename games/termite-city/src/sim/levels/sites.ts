import {V,clamp,tau} from '../../core/math'
import {Field,smoothMin} from '../field'

export const polar=(a:number,r:number,y=0)=>new V(Math.cos(a)*r,y,Math.sin(a)*r)
export const vents=[.83,6.48,12.56]
export const pitch=90/vents[2]
export const ramp=(a:number,r=24)=>polar(a,r,a*pitch)
export const gap=polar(2.84,17)
export const up=new V(0,1,0)
const ripple=(x:number,y:number,z:number)=>.38*Math.sin(x*.33+z*.14)+.26*Math.cos(z*.47-y*.32)+.16*Math.sin(x*.93-z*.75+y)

function nursery(x:number,y:number,z:number) {
  const r=Math.hypot(x*.82,z)
  const ledge=4.6*clamp((31-r)/10)
  const floor=y-ledge-ripple(x,y,z)*.68
  const arch=45-r-.013*(y-16)**2
  const dome=smoothMin(arch,50-y-r*r*.009,9)
  const tunnels=Math.min(58-r,Math.max(
    Math.min(-x,6-Math.hypot(z-16,y-5)),
    Math.min(x,5.5-Math.hypot(z+5,y-6)),
    Math.min(-z,5-Math.hypot(x+12,y-5))))
  return smoothMin(floor,-smoothMin(-dome,-tunnels,3)+ripple(x,y,z),3)
}

// Unwrap the angle at the nearest turn. The 45 mm pitch leaves headroom
// beneath the next flight, including at the atan2 seam.
function shaft(x:number,y:number,z:number) {
  const r=Math.hypot(x,z),a=Math.atan2(z,x)
  const turn=Math.round((y/pitch-a)/tau)
  const u=a+turn*tau
  const grain=ripple(x,y,z)
  const rim=2.8*clamp((17-r)/2)
  const shelf=Math.max(13-r,Math.abs(y-u*pitch+2.7-rim*.5)-2.7-rim*.5,
    -u*20-4,(u-vents[2])*20-6)
  const inner=35-r+grain
  const outer=r-42-2*grain-8*clamp(1-y/90)
  let air=Math.max(Math.min(y,inner,shelf+grain*.46),outer,y-101-grain)
  for (const angle of vents) {
    const along=x*Math.cos(angle)+z*Math.sin(angle)
    const cross=z*Math.cos(angle)-x*Math.sin(angle)
    const block=Math.max(Math.abs(cross)-2.8,13-along,along-36,Math.abs(y-angle*pitch-6)-7.8)
    air=smoothMin(air,block+grain,1.1)
  }
  return air
}
export function siteField(level:number) {
  if (level===2) return new Field(nursery,2,new V(-68,-5,-60),new V(136,60,120))
  if (level===3) {
    const f=new Field(shaft,2.35,new V(-55,-6,-55),new V(110,114,110))
    for(let i=0;i<9;i++) f.addMud(polar(2+i*.25,10,2+Math.sin(i)),3.6,up,-25,2)
    return f
  }
  return new Field((x,y,z)=>{
    const r=Math.hypot(x,z),a=Math.atan2(z,x)
    const grain=ripple(x,y,z)
    const rim=30+1.1*Math.sin(5*a)+.65*Math.sin(9*a)-y*.16
    return Math.max(y+grain*.55,7-r+grain*.5,r-rim+grain)
  },1.6,new V(-38,-14,-38),new V(76,32,76))
}
export function arc(row:number,t:number) {
  return new V(-15+30*t,4.6,-11+row*11+4*Math.sin(Math.PI*t))
}
export function course(row:number,t:number) {
  return polar(-.78+t*tau,17-row*2)
}
