// Conservative wire-size estimate for a Vite production build served with gzip.
// Compressed image containers count at full size. No HTTP cache is assumed.
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const root='dist/', files=['index.html','basis/basis_transcoder.js','basis/basis_transcoder.wasm']
for(const f of readdirSync(root+'assets'))if(/^index-.*\.(js|css)$/.test(f))files.push('assets/'+f)
for(const k of ['calf','adult','juv']){
  files.push('ele/'+k+'.bin')
  for(const t of ['c','n'])files.push('ele/lo/'+k+'_'+t+'.ktx2')
}
for(const k of ['soil_c','turf_c','mudcrack_c','soil_nr','turf_nr','mudcrack_nr','bole_c','bole_n','stone_c','stone_n','hide','acacia'])
  files.push('tex/lo/'+k+'.ktx2')
// Home chooses one seasonal sky. Count the larger.
const sky=['sky_day','sky_after'].sort((a,b)=>readFileSync(root+'tex/'+b+'.ktx2').length-readFileSync(root+'tex/'+a+'.ktx2').length)[0]
for(const k of [sky,'puff','water_n'])files.push('tex/'+k+'.ktx2')
const bundle=readFileSync(root+files.find(f=>/^assets\/index-.*\.js$/.test(f)),'utf8')
for(const symbol of ['__game:','uncap','play(','step(','big(','tp(','auto(','stats(','prepared:','quality:'])
  assert(bundle.includes(symbol),'missing production hook: '+symbol)
assert.deepEqual(readdirSync(root+'scan'),['elephant-herd.pak'])
const pak=readFileSync(root+'scan/elephant-herd.pak')
assert(pak.length<=10_000_000&&pak.equals(readFileSync('public/scan/elephant-herd.pak')))
assert(bundle.includes('elephant-herd.pak')&&bundle.includes('__gpuProbe'))
let total=0,raw=0
for(const f of files){
  assert(existsSync(root+f),'missing '+f)
  const data=readFileSync(root+f),size=/\.(js|css|html|bin|wasm)$/.test(f)?gzipSync(data).length:data.length
  if(f.endsWith('.bin')){
    const decoded=data.readUInt16LE()===0x8b1f?gunzipSync(data):data
    assert(decoded.equals(readFileSync('public/'+f)),'mesh differs after unpacking: '+f)
  }
  total+=Math.min(size,data.length);raw+=data.length
  console.log(f,size)
}
console.log('Initial bytes before transfer encoding:',raw)
console.log('Estimated initial bytes with gzip:',total)
assert(total<=4_000_000 && raw<=4_000_000,'initial transfer exceeds 4 MB')
