// CPU-only. Use exactly the Basis binary shipped with the release, no browser or GL context.
import assert from 'node:assert/strict'
import { readFileSync,readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
const factory=new Function('require','__dirname',readFileSync('public/basis/basis_transcoder.js','utf8')+'\nreturn BASIS')
const basis=await factory(createRequire(import.meta.url),process.cwd())({wasmBinary:readFileSync('public/basis/basis_transcoder.wasm')})
basis.initializeBasis()
const fmt=KTX2Loader.TranscoderFormat
const files=readdirSync('public/tex')
let levels=0
for(const name of files){
  assert.match(name,/\.ktx2$/)
  const k=new basis.KTX2File(readFileSync('public/tex/'+name))
  try{
    assert.ok(k.isValid() && k.isUASTC() && k.startTranscoding(),name)
    assert.equal(k.getWidth()%4+k.getHeight()%4,0,name)
    assert.equal(k.getLevels(),1+Math.floor(Math.log2(k.getWidth())),name)
    assert.equal(!!k.getHasAlpha(),['wing.ktx2','foliage.ktx2'].includes(name),name)
    if(!/^(cells|back_)/.test(name))assert.deepEqual([k.getWidth(),k.getHeight()],[1024,1024])
    for(const format of [fmt.ASTC_4x4,k.getHasAlpha()?fmt.ETC2:fmt.ETC1]){
      for(let i=0;i<k.getLevels();i++){
        const data=new Uint8Array(k.getImageTranscodedSizeInBytes(i,0,0,format))
        assert.ok(data.length && k.transcodeImage(data,i,0,0,format,0,-1,-1),name+' mip '+i)
        levels++
      }
    }
  }finally{k.close();k.delete()}
}
console.log('OK:',files.length,'UASTC files,',levels,'mip transcodes for ASTC and ETC2')