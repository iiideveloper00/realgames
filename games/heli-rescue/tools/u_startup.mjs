// node tools/u_startup.mjs；使用未經 HTTP 壓縮的正式檔案大小，連備用的著色器也算入。
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import assert from 'node:assert/strict'

const read = path => readFileSync('dist/' + path)
const assets = readdirSync('dist/assets').map(name => 'assets/' + name)
const files = new Set(['index.html', 'icon.png', 'boot/clear.webp', 'tex/s_clear.webp',
  'tex/foam.webp', 'audio/music.json', 'voice/manifest.json', ...assets])
const html = read('index.html').toString()
const entry = html.match(/src="(?:\.\/)?(assets\/index-[\w-]+\.js)"/)?.[1]
assert.ok(entry && files.has(entry), '缺少正式入口')
const js = read(entry).toString()
for (const token of ['__game', 'uncap', 'stream=', 'DecompressionStream', 'detail.worker-'])
  assert.ok(js.includes(token), '缺少 '+token)
// 新增直接引用的公開檔案也列入。山谷和 Basis 僅在換關或高解析升級後才讀取。
for (const m of (html+'\n'+js).matchAll(/["'\x60]((?:tex|boot|audio|voice|land|basis)\/[\w.-]+\.(?:webp|json|ktx2|m4a|bin|wasm|js))["'\x60]/g)){
  if(!['land/valley.bin','tex/sky_clear.ktx2'].includes(m[1]))files.add(m[1])
}
const wasm = assets.filter(f => /HavokPhysics.*\.wasm/.test(f))
assert.equal(wasm.length, 1)
assert.ok(html.includes('href="./'+wasm[0]+'"') && html.includes('rel="preload" as="fetch"'), '物理引擎沒有並行預載')
assert.ok(WebAssembly.validate(gunzipSync(read(wasm[0]))), '物理引擎解壓失敗')
let sum = 0
for(const path of [...files].sort()){
  const bytes = statSync('dist/'+path).size
  console.log(String(bytes).padStart(8),path)
  sum += bytes
}
console.log(files.size+' files, '+sum+' bytes, '+(sum/1e6).toFixed(3)+' MB / 4.000 MB')
assert.ok(sum <= 4_000_000,'第一關載入超出 4 MB')
