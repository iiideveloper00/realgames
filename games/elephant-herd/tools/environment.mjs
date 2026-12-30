// Linear HDR hemispheres. Store sqrt(radiance/4) in RGB, with prefiltered mip levels.
import fs from 'node:fs'
import {MOODS,sunDir} from '../src/render/mood.ts'
fs.mkdirSync('public/env',{recursive:true})
const {cos,sin,sqrt,PI,max,min}=Math
for(const [key,m] of Object.entries(MOODS)){
  const sun=sunDir(m),out=[]
  for(let l=0;l<8;l++){
    const w=128>>l,h=max(1,64>>l),count=l?96:4
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const a=((i+.5)/w-.5)*2*PI,e=((j+.5)/h-.5)*PI
      const c=[0,0,0]
      for(let k=0;k<count;k++){
        const p=k*2.39996,r=sqrt((k+.5)/count)*(.025+.061*l*l)
        const u=cos(p)*sin(r),v=sin(p)*sin(r),q=cos(r)
        const y=sin(e)*q+cos(e)*v,b=cos(e)*q-sin(e)*v
        const x=sin(a)*b+cos(a)*u,z=cos(a)*b-sin(a)*u
        const s=max(0,x*sun.x+y*sun.y+z*sun.z)
        const cloud=.5+.22*sin(x*12+sin(z*19))+.17*cos(z*23-y*17)+.09*sin(z*55+x*37)
        const haze=Math.exp(-Math.abs(y)*6)
        for(let t=0;t<3;t++){
          const sky=m.up[t]*([.34,.62,1.09][t]+cloud**3*.86)
          const terrain=m.down[t]*(.59+.34*cloud+.09*cos(19*x+z))
          c[t]+=((y>0?sky:terrain)*(1-haze)+m.fog[t]*haze+
            m.glow[t]*s**10*.44+m.sun[t]*s**590*.47)/count
        }
      }
      for(const v of c)out.push(Math.round(255*sqrt(min(1,v*.25))))
      out.push(255)
    }
  }
  fs.writeFileSync('public/env/'+key+'.bin',Buffer.from(out))
  console.log(key,out.length)
}
