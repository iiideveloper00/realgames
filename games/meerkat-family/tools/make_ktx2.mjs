// python tools/surfaces.py && node tools/make_ktx2.mjs
import './fields.mjs'
import fs from 'node:fs'
import {encodeToKTX2} from '../../ant-empire/node_modules/ktx2-encoder/dist/node/index.js'
for(const path of fs.readdirSync('.tmp/bake').filter(n=>n.endsWith('.raw'))){
  const [tier,name]=path.slice(0,-4).split('-'),linear=name.endsWith('_n')||['noise','slope','strand'].includes(name)
  if(process.argv.length>2&&!process.argv.slice(2).includes(name))continue
  const raw=fs.readFileSync('.tmp/bake/'+path),width=raw.readUInt32LE(),height=raw.readUInt32LE(4)
  const bytes=await encodeToKTX2(new Uint8Array(raw.subarray(8)),{
    isKTX2File:true,isUASTC:true,generateMipmap:true,needSupercompression:true,
    uastcLDRQualityLevel:2,enableRDO:true,rdoQualityLevel:linear?.65:1,
    isSetKTX2SRGBTransferFunc:!linear,isPerceptual:!linear,
    imageDecoder:async data=>({width,height,data})
  })
  const dir='public/tex/'+(tier==='preview'?'preview/':'')
  fs.mkdirSync(dir,{recursive:true})
  fs.writeFileSync(dir+name+'.ktx2',bytes)
  console.log(path,bytes.length)
}
