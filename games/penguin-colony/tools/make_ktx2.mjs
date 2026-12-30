// Run python tools/surfaces.py from penguin-colony. Uses the sibling's offline encoder.
import {encodeToKTX2} from '../../ant-empire/node_modules/ktx2-encoder/dist/node/index.js'
import {mkdirSync, writeFileSync} from 'node:fs'
const dest='public/tex/'
mkdirSync(dest+'preview',{recursive:true})
const bytes=16+1024*1024*4
let pos=0
const frame=Buffer.alloc(bytes)
for await(const chunk of process.stdin){
  for(let offset=0;offset<chunk.length;){
    const count=chunk.copy(frame,pos,offset,offset+bytes-pos)
    pos+=count;offset+=count
    if(pos!==bytes)continue
    pos=0
    const name=frame.toString('ascii',0,16).trim()
    const rgba=new Uint8Array(frame.subarray(16))
    const small=new Uint8Array(128*128*4)
    for(let y=0;y<128;y++)for(let x=0;x<128;x++)for(let c=0;c<4;c++){
      let sum=0
      for(let j=0;j<8;j++)for(let i=0;i<8;i++)sum+=rgba[((8*y+j)*1024+8*x+i)*4+c]
      small[(y*128+x)*4+c]=Math.round(sum/64)
    }
    for(const width of [128,1024]){
      const out=await encodeToKTX2(width===128?small:rgba,{isUASTC:true,generateMipmap:true,needSupercompression:true,
        uastcLDRQualityLevel:2,enableRDO:true,rdoQualityLevel:.8,isKTX2File:true,isNormalMap:false,
        isSetKTX2SRGBTransferFunc:false,isPerceptual:false,imageDecoder:async data=>({width,height:width,data})})
      writeFileSync(dest+(width===128?'preview/':'')+name+'.ktx2',out)
      console.log(name,width,out.length)
    }
  }
}
if(pos)throw Error('truncated layer')
