// Node 24，先執行 npm run build。計未經 HTTP 壓縮的檔案大小，包含動態載入的原生橋接程式。
import assert from 'node:assert/strict'
import {readFileSync, readdirSync, statSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const root=new URL('../',import.meta.url)
const read=path=>readFileSync(new URL(path,root),'utf8')
const page=read('dist/index.html'), game=read('src/game/game.ts'), stage=read('src/render/stage.ts')
const files=new Set(['index.html','title0.webp'])
const add=path=>{if(!path.startsWith('data:')&&!path.startsWith('#'))files.add(path.replace(/^\.?\//,''))}
for(const m of page.matchAll(/<(?:script|link)\b[^>]*?\b(?:href|src)="([^"]+)"/g))add(m[1])
for(const file of readdirSync(new URL('dist/assets/',root))){
  if(/^(?:basis_transcoder|bot)-/.test(file))continue
  add('assets/'+file)
  if(file.endsWith('.css'))for(const m of read('dist/assets/'+file).matchAll(/url\((?:"([^"]+)"|'([^']+)'|([^)]*))\)/g))add(m[1]||m[2]||m[3])
}
const boot=game.slice(game.indexOf('async boot('),game.indexOf('private streaming'))
const opening=stage.slice(stage.indexOf('async load('),stage.indexOf('async upgrade('))
assert.match(boot,/modelsReady\(\['wolf'\]\)/)
assert.doesNotMatch(boot,/loadSpecies\(|sound\.decode|prepaint\(|\.upgrade\(|fetch\(/)
assert.match(opening,/name\+'\.webp'/)
assert.doesNotMatch(opening,/KTX2|\.ktx2|fetch\(/)
assert.ok(files.has('models/wolf.bin'))
const names=stage.match(/private names = \[([^\]]+)\]/)[1].match(/\w+/g)
for(const name of names)add('tex/'+name+'.webp')
let total=0
for(const file of [...files].sort()){
  const bytes=statSync(new URL('dist/'+file,root)).size
  console.log(String(bytes).padStart(9),file)
  total+=bytes
}
console.log(files.size,'files,',total,'bytes / 4000000')
assert.ok(total<=4_000_000,'冷啟動超出 4 MB')

// 用實際產出的 HTML 測提早按、重複按、失敗後自動重試一次及手動重試。
const events={}, attrs={}, added=[], store=new Map()
let reloads=0
const button={classList:{add:k=>added.push(k)},setAttribute:(k,v)=>attrs[k]=v,closest:()=>button}
const context={window:{},document:{querySelector:()=>button},addEventListener:(k,f)=>events[k]=f,
  location:{reload(){reloads++}},setTimeout:()=>1,
  sessionStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}}
const script=page.match(/<script>([\s\S]*?)<\/script>/)[1]
runInNewContext(script,context)
events.pointerdown({target:button});events.click({target:button})
assert.equal(context.window.__go,1)
assert.deepEqual(added,['on'])
events.error({target:{tagName:'SCRIPT'}})
assert.equal(reloads,1)
context.window={}
runInNewContext(script,context)
events.error({target:{tagName:'SCRIPT'}})
assert.equal(attrs['aria-label'],'再試一次')
events.click({target:button})
assert.equal(reloads,2)
console.log('ok  首頁提早按玩、去重、自動與手動重試')

// CSS 在 assets/，首頁圖相對於文件。用不同安裝目錄驗證兩邊取到同一個檔。
const preload=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('--tp'))[1]
for (const n of [0,1,2,3]) {
  const base='https://example.test/games/winter/', link={
    set href(v){this.resolved=new URL(v,base).href},get href(){return this.resolved}
  }
  let css=''
  runInNewContext(preload,{localStorage:{getItem:()=>JSON.stringify({cp:n,m:n===3?1:0})},
    document:{createElement:()=>link,head:{appendChild(){}},documentElement:{style:{setProperty(k,v){css=v}}}}})
  assert.equal(link.href,base+'title'+n+'.webp')
  assert.equal(new URL(css.slice(5,-2),base+'assets/index.css').href,link.href)
  assert.ok(statSync(new URL('dist/title'+n+'.webp',root)).size>0)
}
for(const path of readdirSync(new URL('public/',root),{recursive:true}))
  if(/\.(webp|ktx2|bin|ogg|mp3|m4a|wav)$/i.test(path)){
    const asset=path.replaceAll('\\','/')
    // 模型在建置時壓縮，由 round7 的七種模型解碼測試逐級比對。
    if(asset.endsWith('.bin'))assert.ok(statSync(new URL('dist/'+asset,root)).size>0)
    else assert.ok(readFileSync(new URL('dist/'+asset,root)).equals(readFileSync(new URL('public/'+asset,root))),asset)
  }
console.log('ok  四張首頁圖與正式版模型、貼圖和音效')
