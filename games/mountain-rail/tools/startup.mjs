// 正式包的保守上限：同時計入 fallback 模組、favicon 和最大的首頁圖，不假設有 gzip。
import {createRequire,registerHooks,stripTypeScriptTypes} from 'node:module'
import {read as parse} from 'three/addons/libs/ktx-parse.module.js'
import {mesh,N,LV,SEC} from '../src/grid.ts'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync,statSync} from 'node:fs'
import {preview} from '../src/mips.ts'
const root=new URL('../dist/',import.meta.url)
const files=readdirSync(root,{recursive:true}).map(s=>s.replaceAll('\\','/')).filter(s=>statSync(new URL(s,root)).isFile())
const size=s=>statSync(new URL(s,root)).size
const poster=files.filter(f=>f.startsWith('poster/')).sort((a,b)=>size(b)-size(a))[0]
const required=files.filter(f=>f===poster || f==='poster/morning.webp' || !/^(audio|cards|poster)\//.test(f) && !f.endsWith('.hi'))
assert.ok(poster && required.includes('index.html') && required.some(f=>f.startsWith('assets/app-')))
let bytes=0
for(const f of required.sort()){
  console.log(size(f),f)
  bytes+=size(f)
}
console.log(required.length,'files',bytes,'bytes', (bytes/1e6).toFixed(3),'MB')
assert.ok(bytes<=4_000_000)
const basis=readFileSync(new URL('basis/basis_transcoder.js',root),'utf8')
const init=new Function('require','__dirname',basis+';return BASIS')(createRequire(import.meta.url),'.')
const mod=await init({wasmBinary:readFileSync(new URL('basis/basis_transcoder.wasm',root))})
mod.initializeBasis()
const textures=required.filter(f=>f.endsWith('.ktx2'))
assert.ok(textures.length>=21)
for(const f of textures){
  const head=readFileSync(new URL(f,root)),full=Buffer.concat([head,readFileSync(new URL(f+'.hi',root))])
  assert.deepEqual(full,readFileSync(new URL('../public/'+f,import.meta.url)))
  const small=preview(head.buffer.slice(head.byteOffset,head.byteOffset+head.length))
  const info=parse(new Uint8Array(small))
  assert.equal(info.levels.length,full.readUInt32LE(40)-2)
  const t=new mod.KTX2File(new Uint8Array(small))
  assert.equal(t.getWidth(),full.readUInt32LE(20)/4,f)
  assert.ok(t.startTranscoding(),f)
  for(let l=0;l<t.getLevels();l++){
    const fmt=t.getHasAlpha()?1:0
    const buf=new Uint8Array(t.getImageTranscodedSizeInBytes(l,0,0,fmt))
    assert.ok(t.transcodeImage(buf,l,0,0,fmt,0,-1,-1),f+' mip '+l)
  }
  t.close();t.delete()
}
console.log(textures.length,'KTX2 previews decoded, originals byte-identical')

const g=mesh()
assert.equal(g.pos.length,(N+1)**2*LV*3)
assert.equal(g.at.length,SEC*2+1)
assert.equal(g.at.at(-1),g.index.length)
assert.ok(g.index.every(k=>k<g.pos.length/3) && g.core.every(k=>k<g.pos.length/3))
// 跑實際載入排程，不連網。第一個請求模擬 503，另一張大圖持續失敗。
registerHooks({load(url,ctx,next){
  if(!url.endsWith('/jobs.ts'))return next(url,ctx)
  const source=stripTypeScriptTypes(readFileSync(new URL(url),'utf8')).replaceAll('import.meta.env.PROD','true')
  return {format:'module',source,shortCircuit:true}
}})
globalThis.document={baseURI:root.href}
globalThis.location={search:''}
const hits=new Map(),ops=[]
globalThis.Worker=class {postMessage(q){ops.push(q.op+':'+q.a[0])}}
globalThis.fetch=async url=>{
  const f=url.href.slice(root.href.length)
  hits.set(f,(hits.get(f)??0)+1)
  if(f===textures[0] && hits.get(f)===1 || f===textures[1]+'.hi')return {ok:false,status:503}
  return {ok:true,arrayBuffer:async()=>Uint8Array.from(readFileSync(url)).buffer}
}
const {ktx,detail}=await import('../src/jobs.ts')
const all=t=>[...t.col,...t.nrm,t.leaves]
await Promise.all(all(ktx))
assert.deepEqual([...hits.keys()].sort(),textures)
assert.equal(hits.get(textures[0]),2)
assert.ok(!ops.some(k=>/buffalo|deer|goat|egret/.test(k)))
const high=await Promise.allSettled(all(detail()))
assert.equal(high.filter(x=>x.status==='rejected').length,1)
assert.equal(hits.get(textures[1]+'.hi'),2)
assert.equal(hits.get(textures[0]),2)
const bundle=readFileSync(new URL(required.find(f=>f.startsWith('assets/app-')),root),'utf8')
for(const k of ['__game','uncap','rail-ready','rail-roll'])assert.ok(bundle.includes(k),k)
console.log('worker mesh, cold requests, retries, optional failure and production hooks OK')
