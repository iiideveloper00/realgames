// CPU-only spherical integration of the same seven skies used by the game.
import {buildSync} from 'esbuild'
import {mkdirSync,writeFileSync} from 'node:fs'
buildSync({entryPoints:['src/render/moods.ts'],bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist-test/moods.mjs'})
const {MOODS}=await import('../dist-test/moods.mjs')
mkdirSync('public/env',{recursive:true})
const dirs=[]
for(let y=0;y<32;y++)for(let x=0;x<64;x++){
  const a=((x+.5)/64-.5)*Math.PI*2,e=((y+.5)/32-.5)*Math.PI
  dirs.push([Math.cos(e)*Math.sin(a),Math.sin(e),Math.cos(e)*Math.cos(a),Math.cos(e)])
}
for(const [id,m] of Object.entries(MOODS)){
  const data=Buffer.alloc(dirs.length*12)
  const light=dirs.map(([x,y,z])=>{
    const d=Math.max(0,(x*m.sun[0]+y*m.sun[1]+z*m.sun[2])/Math.hypot(...m.sun))
    const ridge=.045+.028*Math.sin(13*x+5*z)+.012*Math.sin(36*z)
    return m.zen.map((c,k)=>y<0?m.gnd[k]*(1-y*.45)+m.sky[k]*.19:
      y<ridge?m.sky[k]*.7+m.hor[k]*.2:
      c+(m.hor[k]-c)*Math.exp(-4.2*y)+m.glow[k]*(.35*d**6+.6*d**40)+
      m.sunC[k]*d**320*1.8+m.aurora*[.04,.32,.2][k]*Math.exp(-Math.abs(y-.32-.14*Math.sin(x*5+z))*12))
  })
  let o=0
  for(const power of [0,16,2])for(const [i,[x,y,z]] of dirs.entries()){
    let rgb=light[i],sum=1
    if(power){
      rgb=[0,0,0];sum=0
      for(let j=0;j<dirs.length;j++){
        const p=dirs[j],d=x*p[0]+y*p[1]+z*p[2]
        if(d<=0)continue
        const w=d**power*p[3]
        sum+=w
        for(let k=0;k<3;k++)rgb[k]+=light[j][k]*w
      }
    }
    for(const c of rgb)data[o++]=Math.round(Math.min(1,Math.sqrt(c/sum/9))*255)
    data[o++]=255
  }
  writeFileSync('public/env/'+id+'.bin',data)
  console.log(id,data.length)
}
