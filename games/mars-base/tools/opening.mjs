// 用正式包計算。只壓 HTTP 伺服器會壓的文字與 wasm，二進位圖檔照原長度算。
import { readFileSync, readdirSync } from 'node:fs'
import { gzipSync, gunzipSync } from 'node:zlib'
import { strict as assert } from 'node:assert'
import { runInNewContext } from 'node:vm'

const read=file=>readFileSync('dist/'+file)
const list=dir=>readdirSync('dist/'+dir).map(file=>dir+'/'+file)
const maps=list('tex').filter(f=>f.endsWith('.ktx2')&&!f.includes('canyon'))
const data=list('data').filter(f=>!/(canyon|2[.]bin)/.test(f))
const files=['index.html','boot.webp',...list('assets'),...list('basis'),...data,...maps,...list('ui'),'voice/index.json']
let total=0,raw=0
for(const file of files.sort()){
  const b=read(file),size=/[.](js|html|css|wasm|json)$/.test(file)?gzipSync(b).length:b.length
  total+=size;raw+=b.length
  console.log(size.toString().padStart(8),file)
}
console.log('opening bytes',total,'raw',raw)
assert.ok(total<=4_000_000,'開始前超過 4 MB')
const columns=gunzipSync(read('data/rocks.bin')), rocks=readFileSync('public/data/rocks.bin')
assert.equal(columns.length,rocks.length)
for(let k=0;k<24;k++)for(let i=0;i<rocks.length/24;i++)
  assert.equal(columns[k*(rocks.length/24)+i],rocks[24*i+k])
const view=b=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)
// 執行正式包的 Worker，不需要 DOM 或顯示裝置。
let result
const self={postMessage:v=>{result=v}}
const worker=list('assets').find(f=>f.includes('height.worker'))
runInNewContext(read(worker).toString(),{self,Blob,Response,DecompressionStream})
const meta=JSON.parse(read('data/terrain.json'))
await Promise.all([
  self.onmessage({data:{...meta,base:view(read('data/height1.bin')),indices:[1,2],slots:2}}),
  self.onmessage({data:{detail:view(read('data/height1.part'))}})
])
assert.ok(result.h,result.error)
assert.equal(result.big[2],33*37+1)
const original=readFileSync('public/data/height1.bin'),n=meta.n,N=n*n,prev=new Uint16Array(n)
for(let z=0;z<n;z++){
  let dx=0
  for(let x=0;x<n;x++){
    const i=z*n+x
    dx=(dx+original[i]+original[N+i]*256)&65535
    prev[x]+=dx
    assert.equal(result.h[i],Math.fround(meta.lo+prev[x]*((meta.hi-meta.lo)/65535)))
  }
}
const factory=new Function('module','require','__dirname',read('basis/basis_transcoder.js').toString()+';return BASIS')
const {createRequire}=await import('node:module')
const basis=factory({},createRequire(import.meta.url),process.cwd())
const scope={importScripts(){},BASIS:()=>basis({wasmBinary:read('basis/basis_transcoder.wasm')}),postMessage:v=>{result=v}}
runInNewContext(read('basis/worker.js').toString(),scope)
for(const file of maps){
  const low=read(file),full=Buffer.concat([low,read(file+'.part')])
  assert.ok(full.equals(readFileSync('public/'+file)),file)
  for(const buf of [low,full]){
    const formats=[[0,37492],[1,37496]]
    await scope.onmessage({data:{buf:view(buf),u:formats,e:formats}})
    assert.ok(result.L,file+' '+result.err)
    assert.equal(result.L[0].w,buf===low?128:full.readUInt32LE(20))
    assert.equal(result.L.at(-1).w,1)
    assert.equal(result.size,full.length)
  }
}
console.log('height samples',N,'maps verified',maps.length)
