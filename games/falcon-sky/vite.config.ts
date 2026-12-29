import { gzipSync, gunzipSync } from 'node:zlib'
import { defineConfig } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { planes } from './src/core/planes.ts'
import type { Head } from './src/core/baked'

// 相同的唯讀模型資料共用位移。只整理輸出副本，原始烘焙檔和讀取格式不變。
function compactMesh(path: string, split: 'cliff' | 'nest', extra: boolean) {
  const src = readFileSync(path), n = src.readUInt32LE(), body = 4 + ((n + 3) & ~3)
  const head: Head = JSON.parse(src.toString('utf8', 4, n + 4))
  for (const key in head) {
    const later = split === 'cliff' ? /^rock_\d+_(5|8|10)_/.test(key) : ['bird_juvenile_0', 'chick', 'fluff', 'eggs'].includes(key)
    if (later !== extra) delete head[key]
  }
  const refs = Object.values(head).flatMap(h => [...Object.values(h.g), h.a].flatMap(g => Object.values(g)))
  // 同型別、長度相近的陣列相鄰，方便 APK 壓縮。小陣列若與大陣列開頭完全相同，沿用對齊的位址。
  const blocks: { start: number, end: number }[] = [], data = Buffer.alloc(src.length)
  let pos = 0
  for (const r of refs.sort((a, b) => a[0] - b[0] || b[4] - a[4])) {
    const bytes = r[4] * [1, 1, 2, 2, 4, 4, 2][r[0]], start = body + r[3]
    if (start + bytes > src.length || !Number.isInteger(bytes)) throw Error(path)
    const chunk = src.subarray(start, start + bytes)
    const match = blocks.find(b => b.end - b.start >= bytes && chunk.equals(data.subarray(b.start, b.start + bytes)))
    r[3] = match?.start ?? pos
    if (!match) {
      blocks.push({ start: pos, end: pos + bytes })
      chunk.copy(data, pos)
      pos += (bytes + 3) & ~3
    }
  }
  // 相鄰三角形大多共用頂點。索引改存差值，解開時按原位址還原一次。
  const seen = new Set<number>()
  for (const h of Object.values(head)) for (const g of Object.values(h.g)) {
    const r = g.index
    if (!r || r[0] !== 3 || seen.has(r[3])) continue
    seen.add(r[3])
    const a = new Uint16Array(data.buffer, r[3], r[4])
    for (let i = a.length - 1; i; i--) a[i] -= a[i - 1]
  }
  // 巢邊模型也用既有的無損分列格式，抵銷街景程式的打包大小。
  const planar = split === 'cliff' ? !extra : extra
  if (planar) planes(data.subarray(0, pos), true)
  const json = Buffer.from(JSON.stringify({delta:true,planar,head})), header = Buffer.alloc(4 + ((json.length + 3) & ~3))
  header.writeUInt32LE(json.length); json.copy(header, 4)
  writeFileSync(extra ? join(path,'..',split+'.bin') : path, gzipSync(Buffer.concat([header, data.subarray(0, pos)]), {level:9}))
}

// 用 Three 隨附的 CPU 轉碼器取出既有 mip。第一幀不用下載 WASM 或轉碼整張大圖。
async function flightTextures(dir: string) {
  const base = 'node_modules/three/examples/jsm/libs/basis/basis_transcoder.'
  const basis = await new Function('require', '__dirname', readFileSync(base+'js','utf8') + '\nreturn BASIS')(
    (await import('node:module')).createRequire(import.meta.url), process.cwd())({wasmBinary:readFileSync(base+'wasm')})
  basis.initializeBasis()
  // 幼鳥、絨羽與蛋殼獨立成包。
  const more = readFileSync(join(dir,'tex/more.bin')), entries: Buffer[] = []
  for (let i=0, off=4+4*more.readUInt32LE(); i<more.readUInt32LE(); i++) {
    const len = more.readUInt32LE(4+4*i)
    entries.push(more.subarray(off,off+len))
    off += (len+3)&~3
  }
  for (const [name,ids] of [['nest',[3,6,7]], ['more',[0,1,2,4,5]]] as const) {
    const header = Buffer.alloc(4+4*ids.length)
    header.writeUInt32LE(ids.length)
    const content = ids.flatMap((i,j) => {
      header.writeUInt32LE(entries[i].length,4+4*j)
      return [entries[i],Buffer.alloc(-entries[i].length & 3)]
    })
    writeFileSync(join(dir,'tex',name+'.bin'),Buffer.concat([header,...content]))
  }
  const small: Buffer[] = []
  for (const pack of ['core','ground']) {
    const b = readFileSync(join(dir,'tex',pack+'.bin')), n = b.readUInt32LE()
    for (let i=0, off=4+4*n; i<n; i++) {
      const len = b.readUInt32LE(4+4*i), file = new basis.KTX2File(new Uint8Array(b.buffer,b.byteOffset+off,len))
      const size = pack === 'ground' ? 32 : i === 4 ? 128 : 64
      const mip = Math.log2(file.getWidth()/size), pixels = Buffer.alloc(size*size*4)
      if (!file.startTranscoding() || !file.transcodeImage(pixels,mip,0,0,13,0,-1,-1)) throw Error(pack+i)
      file.close(); file.delete()
      small.push(Buffer.from([size]),pixels)
      off += (len+3)&~3
    }
  }
  writeFileSync(join(dir,'tex/flight.bin'),gzipSync(Buffer.concat(small),{level:9}))
}
// art/, android/, release/, shots/ 都不需要監看；base 用相對路徑讓 APK 內也能開。DEVB=1 時多打包鳥類檢視頁到 dist-dev
const dev = !!process.env.DEVB
export default defineConfig({
  plugins: [{ name: 'share-mesh-arrays', apply: (config, env) => env.command === 'build' && config.publicDir !== false && !config.build?.ssr && !config.build?.lib, transformIndexHtml() {
    // HTML 先交給網路層，和遊戲主程式平行；南北共用的檔案才預取。
    return ['data/mesh0.bin','tex/flight.bin'].map(file => ({
      tag:'link', attrs:{rel:'preload',as:'fetch',href:'./'+file,crossorigin:'anonymous'}
    }))
  }, async writeBundle(options) {
    // 沿用高度圖的 gzip 格式，只有解壓後逐位元組相同且更小才換入成品。
    for (const file of ['south.bin', 'height.bin']) {
      const path = join(options.dir!, 'data', file), original = readFileSync(path)
      const field = gunzipSync(original), packed = gzipSync(field, { level: 9 })
      if (packed.length < original.length && gunzipSync(packed).equals(field)) writeFileSync(path, packed)
    }
    for (const extra of [true,false]) {
      compactMesh(join(options.dir!, 'data/mesh0.bin'),'cliff',extra)
      compactMesh(join(options.dir!, 'data/mesh1.bin'),'nest',extra)
    }
    await flightTextures(options.dir!)
  } }, {
    // 正式包不帶著色器裡的說明文字。保留換行，避免影響 GLSL 巨集。
    name: 'compact-world-shaders', apply: 'build', enforce: 'pre',
    transform(code, id) {
      if (!/\/src\/(world|birds)\/[^/]+\.ts$/.test(id)) return
      return code.replace(/`([^`]*)`/g, (literal, body: string) =>
        /gl_Position|gl_FragColor|uniform |varying |#include </.test(body)
          ? '`' + body.replace(/\/\/[^\r\n]*|\/\*[^\r\n]*?\*\//g, ' ').replace(/^[ \t]+|[ \t]+$/gm, '')
            .replace(/[ \t]*([,;{}=*?:)])[ \t]*/g, '$1')
            .replace(/ (\+|-|\/) (?=[\w.(])/g, '$1')
            .replace(/\b(\d+)\.0\b/g, '$1.') + '`'
          : literal)
    },
  }],
  base: './',
  server: { watch: { ignored: ['**/art/**', '**/android/**', '**/release/**', '**/shots/**', '**/tools/**', '**/dist*/**'] }, hmr: false },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200, assetsInlineLimit: 0, outDir: dev ? 'dist-dev' : 'dist', rollupOptions: dev ? { input: ['index.html', 'viewer.html'] } : {} },
})
