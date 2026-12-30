// Run from project root. Keep colour and packed XY/roughness in identical linear UASTC blocks.
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { encodeToKTX2 } from '../node_modules/ktx2-encoder/dist/node/index.js'
const dir='.cache/relief'
const only=process.argv.slice(2)
if(!only.length)execFileSync('python',['tools/relief.py'],{stdio:'inherit'})
for(const f of fs.readdirSync(dir)){
  const n=f.replace(/\.rgba$/,'')
  if(only.length&&!only.includes(n))continue
  const raw=fs.readFileSync(dir+'/'+f),width=raw.readUInt32LE(),height=raw.readUInt32LE(4)
  const out=await encodeToKTX2(new Uint8Array(raw.subarray(8)),{
    isUASTC:true,generateMipmap:true,needSupercompression:true,uastcLDRQualityLevel:1,
    enableRDO:true,rdoQualityLevel:n.endsWith('_n')?1.6:1.25,isKTX2File:true,
    isSetKTX2SRGBTransferFunc:false,isPerceptual:false,imageDecoder:async data=>({width,height,data})
  })
  fs.writeFileSync('public/tex/'+n+'.ktx2',out)
  console.log(n,width,height,out.length)
}