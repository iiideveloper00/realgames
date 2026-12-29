// 先 npm run build。用正式資源的原始位元組計價，不假設網站有額外壓縮。
import assert from 'node:assert/strict'
import {readdirSync,statSync,readFileSync} from 'node:fs'
import {phone} from './novice.mjs'
import {ViewModel} from '../src/render/viewmodel.ts'
import {texes,tex} from '../src/render/mats.ts'
import * as T from 'three'
import {previews,upload} from '../src/render/stream.ts'
import {decode} from '../src/render/meshData.ts'

const files=new Set(['index.html','poster.webp','alley.bin','tex/noise.png','thumb/kitchen.webp'])
// 整包程式、解碼器及 Worker 都算進去，包含延後 import 的檢視器。
for(const name of readdirSync('dist/assets'))files.add('assets/'+name)
const load=globalThis.fetch
globalThis.fetch=async (url,...args)=>{
  files.add(String(url).replace(/^\.\//,''))
  return load(url,...args)
}
const low=await previews()
for(const name of ['flame','puff','char','turnout','p_ama','p_cat'])assert.ok(low.has(name+'.webp'),name)
const a=phone(0)
a.vm=new ViewModel()
a.first({off(){}})
assert.equal(a.mode,'title')
assert.match(a.html,/data-a="go"/)
a.actions.go()
assert.equal(a.run.m.id,'kitchen')
await Promise.all([a.vm.ready,...a.run.vics.map(v=>v.p.ready),...a.run.npc.map(p=>p.ready),...a.w.street.folk.map(p=>p.ready)])
tex('char.webp')
for(const t of texes())if(!low.has(t.name))files.add('tex/'+t.name.replace('.webp','.ktx2'))
a.run.update(1/30)
assert.equal(a.run.h.guide.action,'straight')
assert.equal(a.run.hose.used,0)
a.input.fire('primary')
for(let j=0;j<15;j++)a.run.update(1/30)
assert.ok(a.run.hose.used>0)
a.free()
let total=0
for(const file of [...files].sort()){
  const path='dist/'+file,n=statSync(path).size
  if(file.startsWith('mesh/')){
    const bytes=readFileSync(path)
    const unpack=buf=>decode(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length))
    const mesh=await unpack(bytes),{p,I}=mesh
    assert.deepEqual(mesh,await unpack(readFileSync('public/'+file)),file+' 位置、法線、顏色、UV 與索引須完全一致')
    assert.ok(I.length && I.every(j=>3*j<p.length))
  }
  console.log(String(n).padStart(8),file)
  total+=n
}
console.log(files.size,'files,',total,'bytes / 4000000')
assert.ok(total<=4_000_000,'開場超過 4 MB')

// 大於一格的貼圖不得一次送完。只記錄函式參數，不建立圖形環境。
const small=new T.Texture(),start=small.source
const large=new T.CompressedTexture([{width:256,height:256,data:new Uint8Array(262144)}],256,256,T.RGBAFormat)
let sent=0,frames=0
const renderer={
  getContext:()=>({RGBA:6408,texSubImage2D(...args){sent+=args.at(-1).byteLength}}),
  state:{bindTexture(){},unbindTexture(){}},properties:{get:()=>({__webglTexture:{}})},
  initTexture(t){assert.equal(t.source.dataReady,false)}
}
const steps=upload(renderer,small,large)
for(;;){
  const before=sent
  const {done}=steps.next()
  assert.ok(sent-before<=32768)
  frames++
  if(done)break
  assert.equal(small.source,start)
}
assert.equal(frames,8)
assert.equal(sent,262144)
assert.equal(small.source,large.source)
console.log('upload',sent,'bytes in',frames,'frames')
