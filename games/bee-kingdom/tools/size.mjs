// node tools/size.mjs 讀正式產物，--public 可在多人共編、尚未建置時核對來源。
import {readdirSync,statSync} from 'node:fs'
import {join,relative} from 'node:path'
import {fileURLToPath} from 'node:url'
const dir=process.argv.includes('--public')?'public':'dist'
const root=fileURLToPath(new URL('../'+dir+'/',import.meta.url))
function walk(folder){
  return readdirSync(folder,{withFileTypes:true}).flatMap(e=>{
    const path=join(folder,e.name)
    return e.isDirectory()?walk(path):[{file:relative(root,path).replaceAll('\\','/'),bytes:statSync(path).size}]
  })
}
const files=walk(root).sort((a,b)=>b.bytes-a.bytes)
const scans=files.filter(x=>x.file.startsWith('scan/'))
if(scans.length!==1 || scans[0].file!=='scan/bee-kingdom.pak' || scans[0].bytes>10000000){
  console.error('Expected one bee-kingdom.pak within 10 MB')
  process.exitCode=1
}
const tex=files.filter(x=>x.file.startsWith('tex/'))
// Conservative startup budget, including lazy JS chunks, before compression.
const opening=files.filter(x=>!x.file.startsWith('tex/')&&!x.file.startsWith('basis/')&&!x.file.startsWith('audio/')&&!x.file.startsWith('scan/')&&!x.file.startsWith('env/'))
const required=['soil','moss','leaf','bark','stone','lichen','litter','grass','daisy','poppy','sunflower','foxglove','disc','wax','wing','cells']
  .flatMap(n=>[n,n+'_n']).concat('back_day','back_dusk','foliage')
const missing=required.filter(n=>!tex.some(x=>x.file==='tex/'+n+'.ktx2'))
function list(name,items){
  console.log(name)
  for(const x of items)console.log(String(x.bytes).padStart(10),x.file)
  const bytes=items.reduce((n,x)=>n+x.bytes,0)
  console.log(name,items.length,'files,',bytes,'bytes')
  return bytes
}
list(dir,files)
const total=tex.reduce((n,x)=>n+x.bytes,0)
console.log('tex',total,'bytes after Play')
const start=list('Startup upper bound',opening)
const unique=new Set(tex.map(x=>x.file.replace(/\.(webp|ktx2)$/i,'')))
if(total>40*1024*1024||start>4000000||tex.some(x=>!x.file.endsWith(".ktx2"))||unique.size!==tex.length||missing.length){
  console.error('Texture budget, duplicate or missing file error',{total,start,duplicates:tex.length-unique.size,missing})
  process.exitCode=1
}
