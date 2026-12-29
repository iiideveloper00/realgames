// Conservative wire-size estimate for a Vite production build served with gzip.
// Compressed image containers count at full size. No HTTP cache is assumed.
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const root='dist/', files=['index.html','basis/basis_transcoder.js','basis/basis_transcoder.wasm']
for(const f of readdirSync(root+'assets'))if(/^index-.*\.(js|css)$/.test(f))files.push('assets/'+f)
for(const k of ['calf','adult','juv']){
  files.push('ele/'+k+'.bin')
  for(const t of ['c','n'])files.push('ele/lo/'+k+'_'+t+'.ktx2')
}
for(const k of ['soil','turf','mudcrack'])for(const t of ['c','n'])files.push('tex/'+k+'_'+t+'.ktx2')
for(const f of ['sky_dawn.webp','skin_d.webp','puff.webp','bark_c.ktx2','water_n.ktx2','acacia.ktx2'])files.push('tex/'+f)
let total=0
for(const f of files){
  assert(existsSync(root+f),'missing '+f)
  const data=readFileSync(root+f),size=/\.(js|css|html|bin|wasm)$/.test(f)?gzipSync(data).length:data.length
  total+=size
  console.log(f,size)
}
console.log('Estimated initial bytes with gzip:',total)
assert(total<=4*1024*1024,'initial transfer exceeds 4 MiB')
