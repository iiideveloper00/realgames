// node tools/startup.mjs — 使用正式建置的未壓縮位元組，包含可選檔、Worker 及其備援。
import assert from 'node:assert/strict'
import {readdirSync,readFileSync,statSync} from 'node:fs'
const read=f=>readFileSync(f,'utf8')
const files=new Set(['index.html'])
for(const file of readdirSync('dist/assets')){
  if(!/^(garden|march|livingView|burrow)-/.test(file))files.add('assets/'+file)
}
for(const [,url] of read('dist/index.html').matchAll(/(?:src|href)="(?:\.\/)?((?:pic|assets)\/[^"]+)"/g))files.add(url)
function names(path,re){
  const group=read(path).match(re)
  assert.ok(group,'找不到啟動清單 '+path)
  return [...group[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
}
for(const k of names('src/world/materials.ts',/yard: \[([^\]]+)\]/))files.add('tex/s/'+k+'.webp')
for(const k of names('src/audio.ts',/Promise\.all\(\[([^\]]+)\]\.map/))files.add('audio/'+k+'.mp3')
for(const k of ['seed','crumb','dew'])files.add('pic/'+k+'.webp')
for(const f of ['env/clear.webp','audio/amb.mp3','audio/explore.mp3'])files.add(f)
// 防止將背景工作移回首頁，繞過清單。
const game=read('src/game/game.ts'),init=game.slice(game.indexOf('async init('),game.indexOf('private fare('))
assert.doesNotMatch(init,/sharpen\(|nest\.prepare\(/)
assert.doesNotMatch(read('src/main.ts'),/ALBUM\.map|\.sharpen\(|new Image\(/)
assert.doesNotMatch(read('src/audio.ts').split('private async loopWhenReady')[0],/\.\.\.ONE|\.\.\.LOOP|\.\.\.MUSIC/)
let total=0
for(const file of [...files].sort()){
  const bytes=statSync('dist/'+file).size
  console.log(String(bytes).padStart(8),file)
  total+=bytes
}
console.log(files.size,'files',total,'bytes', (total/1e6).toFixed(3),'MB')
assert.ok(files.size<=43,'開場檔案數超過第 28 輪清單')
assert.ok(total<=2_592_850,'開場超過第 28 輪清單')
console.log('PASS startup')

