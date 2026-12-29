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
const tex=files.filter(x=>x.file.startsWith('tex/'))
// 所有未知貼圖也算進開場，只有進入蜂巢預載後才用的蠟除外。
const opening=tex.filter(x=>!/^tex\/wax(_n)?\.webp$/.test(x.file))
const required=['soil','moss','leaf','bark','daisy','poppy','sunflower','foxglove','disc']
  .flatMap(n=>[n,n+'_n']).concat('back_day','back_dusk','wing','wax','wax_n')
const missing=required.filter(n=>!tex.some(x=>x.file==='tex/'+n+'.webp'))
function list(name,items){
  console.log(name)
  for(const x of items)console.log(String(x.bytes).padStart(10),x.file)
  const bytes=items.reduce((n,x)=>n+x.bytes,0)
  console.log(name,items.length,'files,',bytes,'bytes')
  return bytes
}
list(dir,files)
const total=tex.reduce((n,x)=>n+x.bytes,0)
console.log('tex',total,'/ 8000000 bytes')
const start=list('Opening textures',opening)
const unique=new Set(tex.map(x=>x.file.replace(/\.(webp|ktx2)$/i,'')))
if(total>8000000||start>1600000||unique.size!==tex.length||missing.length){
  console.error('Texture budget, duplicate or missing file error',{total,start,duplicates:tex.length-unique.size,missing})
  process.exitCode=1
}
