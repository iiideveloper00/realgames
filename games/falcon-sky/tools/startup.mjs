// 正式成品，檔案原始位元組（不假設 HTTP gzip 或快取）。未知新檔一律先算入開場。
import assert from 'node:assert/strict'
import { asset } from '../src/core/asset.ts'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { gunzipSync, deflateRawSync } from 'node:zlib'
const read = f=>readFileSync('dist/'+f)
const deferred = /^(?:assets\/(?:basis_transcoder|city|falls|storm|seaGate)-|audio\/|data\/(?:south\.|mesh1\.|nest\.|cliff\.)|tex\/(?:core|ground|more|nest)\.bin$|tex\/(?:cards|map|map_south|stops|feathers)\.webp$|splash\/(?:spring|summer|autumn|winter)\.webp$)/
const files=readdirSync('dist',{recursive:true}).map(f=>f.replaceAll('\\','/')).filter(f=>statSync('dist/'+f).isFile())
const cold=files.filter(f=>!deferred.test(f))
let total=0
for(const file of cold.sort()) {
  const n=read(file).length
  console.log(String(n).padStart(9),file)
  total+=n
}
console.log('Cold start:',total,'bytes / 4,000,000')
assert(total<=4_000_000)
for(const f of ['index.html','splash/home.webp','data/world.json','data/height.bin','data/mesh0.bin','tex/flight.bin']) assert(cold.includes(f),f)
const html=read('index.html').toString()
for(const [tag] of html.matchAll(/<link[^>]+preload[^>]*>/g)) {
  const path=tag.match(/href="(?:\.\/)?([^"]+)"/)?.[1]
  assert(cold.includes(path),'未列入預算的預載 '+tag)
}
const stage=readFileSync('src/world/stage.ts','utf8')
const opening=stage.slice(stage.indexOf('async load('),stage.indexOf('private cliff'))
assert(!/loadPack\(|\.kin\(|\.more\(|initKtx\(|makeNest\(/.test(opening))
const boot=readFileSync('src/main.ts','utf8').split('async function boot()')[1].split('sim = new Sim')[0]
assert(!/\.kin\(|\.more\(|\.sharpen\(|map\.ready\(|audio\.prime\(/.test(boot))
const main=read(cold.find(f=>/^assets\/main-.*js$/.test(f))).toString()
assert(main.includes('tex/flight.bin') && !main.includes('src="./tex/map.webp"'))
const data=gunzipSync(read('tex/flight.bin'))
let off=0
for(let i=0;i<19;i++) {
  const size=data[off++]
  assert.equal(size,i===4?128:i<7?64:32)
  const pixels=data.subarray(off,off+4*size*size)
  assert(pixels.some(x=>x>0))
  off+=pixels.length
}
assert.equal(off,data.length)
const bytes=files.reduce((sum,f)=>sum+read(f).length,0)
const packed=files.reduce((sum,f)=>sum+deflateRawSync(read(f),{level:9}).length,0)
console.log('dist:',bytes,'bytes, deflate estimate:',packed)
assert(bytes<=30874205 && packed<=23914443)

// 不連網，模擬回應本文中斷、恢復和持續失敗。
const originalFetch=globalThis.fetch
try {
  let calls=0
  globalThis.fetch=async()=> ++calls===1 ? {ok:true,arrayBuffer:async()=>{throw Error('interrupted')}} : new Response(read('tex/flight.bin'))
  assert.deepEqual(Buffer.from(await asset('flight.bin',true)),data)
  assert.equal(calls,2)
  calls=0
  globalThis.fetch=async()=>{calls++; return new Response(null,{status:503})}
  await assert.rejects(asset('height.bin'),/503/)
  assert.equal(calls,2)
  console.log('PASS interrupted download, gzip, bounded retry')
} finally {globalThis.fetch=originalFetch}
