// CPU-only CubeUV prefilter. Face layout matches Three's bilinearCubeUV.
import {mkdirSync,writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
mkdirSync('public/env',{recursive:true})
const palettes={
  nest:[[.14,.11,.09],[.046,.018,.009],[.61,.79,1],[.18,.93,-.31]],
  dawn:[[.73,.44,.28],[.24,.096,.04],[1,.71,.34],[-.3,.136,-1]],
  day:[[.54,.72,.91],[.34,.177,.065],[1,.92,.73],[.52,.76,.55]],
  dusk:[[.32,.25,.48],[.13,.045,.02],[1,.39,.09],[-.66,.31,-.64]],
  storm:[[.13,.16,.29],[.07,.041,.04],[.69,.75,.97],[-.39,.75,-.51]]
}
for(const [key,[sky,earth,sun,dir]] of Object.entries(palettes)){
  const pixels=Buffer.alloc(336*256*4)
  for(let mip=6;mip>=-2;mip--){
    const n=2**Math.max(4,mip),spread=[.007,.026,.065,.12,.2,.31,.46,.7,1][6-mip]
    for(let face=0;face<6;face++) for(let j=0;j<n;j++) for(let i=0;i<n;i++){
      const u=(i-.5)*2/(n-2)-1,v=(j-.5)*2/(n-2)-1
      let [x,y,z]=[[1,v,u],[-u,1,-v],[-u,v,1],[-1,v,-u],[-u,-1,v],[u,v,-1]][face]
      const len=Math.hypot(x,y,z)
      x/=len;y/=len;z/=len
      const dot=(x*dir[0]+y*dir[1]+z*dir[2])/Math.hypot(...dir)
      const horizon=.5+.5*Math.tanh((y-.027*(Math.sin(27*x)+Math.sin(23*z))*(1-spread))/(.052+spread))
      const light=.034+spread*spread,glow=Math.exp((dot-1)/light)*.078/light
      const off=4*((j+(face>=3?n:0)+4*(64-n))*336+i+(face%3)*n+48*Math.max(0,4-mip))
      for(let c=0;c<3;c++){
        const bounce=earth[c]*(.88+.12*Math.sin(x*9+z*4)*(1-spread))
        const hemi=sky[c]*(1-.33*y)+(.96-.28*c)*Math.exp(-Math.abs(y)*6)*.22
        const value=bounce*(1-horizon)+hemi*horizon+sun[c]*glow
        pixels[off+c]=Math.min(255,Math.round(value*122))
      }
      pixels[off+3]=255
    }
  }
  writeFileSync('public/env/'+key+'.bin.gz',gzipSync(pixels,{level:9}))
}
