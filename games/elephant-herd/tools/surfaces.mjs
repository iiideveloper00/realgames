// python tools/surfaces.py && node tools/surfaces.mjs && node tools/surfaces.mjs --full
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import basis from '../node_modules/ktx2-encoder/dist/basis/basis_encoder.js'
import { read,write } from 'ktx-parse'
const B=await basis()
B.initializeBasis()
const out='public/tex/'
fs.mkdirSync(out+'lo',{recursive:true})
for(const file of fs.readdirSync('.tmp/materials')){
  if(process.argv.includes('--sky')&&!file.startsWith('sky_'))continue
  if(process.argv.includes('--full')&&!file.endsWith('_nr.png'))continue
  const key=file.split('.')[0],srgb=key.startsWith('sky')||key.endsWith('_c')
  const raw=execFileSync('python',['-c',`from PIL import Image
import sys,struct
im=Image.open(sys.argv[1]).convert("RGBA")
if im.width%4 or im.height%4:
    im=im.resize(((im.width+3)//4*4,(im.height+3)//4*4),Image.Resampling.LANCZOS)
sys.stdout.buffer.write(struct.pack("<II",*im.size)+im.tobytes())`,'.tmp/materials/'+file],{maxBuffer:1<<26})
  const w=raw.readUInt32LE(),h=raw.readUInt32LE(4),e=new B.BasisEncoder()
  const full=process.argv.includes('--full')
  e.setUASTC(full)
  if(full){e.setKTX2UASTCSupercompression(true);e.setPackUASTCFlags(1);e.setRDOUASTC(true);e.setRDOUASTCQualityScalar(1.2)}
  ;e.setCreateKTX2File(true);e.setMipGen(true);e.setPerceptual(srgb)
  ;(e.setKTX2AndBasisSRGBTransferFunc??e.setKTX2SRGBTransferFunc).call(e,srgb)
  e.setMipSRGB(srgb);e.setTexType(0);e.setQualityLevel(srgb?190:225)
  ;(e.setETC1SCompressionLevel??e.setCompressionLevel).call(e,2)
  e.setSliceSourceImage(0,new Uint8Array(raw.subarray(8)),w,h,0)
  const buf=new Uint8Array(w*h*6+65536),size=e.encode(buf)
  e.delete()
  if(!size)throw Error(key)
  fs.writeFileSync(out+key+'.ktx2',buf.subarray(0,size))
  console.log(key,w,h,size)
}
if(!process.argv.includes('--full')&&!process.argv.includes('--sky'))for(const name of ['soil_c','turf_c','mudcrack_c','soil_nr','turf_nr','mudcrack_nr','acacia','bole_c','bole_n','stone_c','stone_n','hide']){
  const t=read(fs.readFileSync(out+name+'.ktx2'))
  while(t.pixelWidth>(name==='acacia'||name==='hide'?512:256)){
    t.levels.shift();t.globalData.imageDescs.shift();t.levelCount--;t.pixelWidth>>=1;t.pixelHeight>>=1
  }
  fs.writeFileSync(out+'lo/'+name+'.ktx2',write(t))
}
