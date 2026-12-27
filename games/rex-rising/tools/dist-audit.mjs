// Read-only size and format inventory. No encoder or network.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
const hashes=new Map()
const files=[]
let total=0
for (const name of readdirSync('dist',{recursive:true})) {
  const f='dist/'+name
  if(!statSync(f).isFile()) continue
  const b=readFileSync(f), hash=createHash('sha256').update(b).digest('hex')
  total+=b.length
  if(hashes.has(hash)) console.log('duplicate',name,hashes.get(hash))
  hashes.set(hash,name)
  files.push({f,size:b.length})
}
for(const {f,size} of files.sort((a,b)=>b.size-a.size).slice(0,15)){
  let info=''
  if(f.endsWith('.ktx2')){
    const b=readFileSync(f)
    info=b.readUInt32LE(20)+'x'+b.readUInt32LE(24)+' mips='+b.readUInt32LE(40)
  } else if(f.endsWith('.m4a')){
    info=execFileSync('ffprobe',['-v','error','-select_streams','a:0','-show_entries','stream=codec_name,sample_rate,channels,bit_rate,duration','-of','csv=p=0',f],{encoding:'utf8'}).trim()
  }
  console.log(f,size,info)
}
console.log(files.length,'files',total,'bytes',hashes.size,'unique')
assert.equal(hashes.size,files.length)
const html=readFileSync('dist/index.html','utf8')
const main=files.find(({f})=>/index-.*\.js$/.test(f)&&html.includes(f.split(/[\\/]/).at(-1)))
const js=readFileSync(main.f,'utf8')
await (await import('./entry-test.mjs')).checkEntry(js)
assert.ok(!js.includes('navigator.webdriver'))
assert.doesNotMatch(html,/tools\/|bot\.js/)
console.log('production measurement hooks OK')
