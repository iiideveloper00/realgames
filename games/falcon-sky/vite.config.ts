import { gzipSync, gunzipSync } from 'node:zlib'
import { defineConfig } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Head } from './src/core/baked'

// 相同的唯讀模型資料共用位移。只整理輸出副本，原始烘焙檔和讀取格式不變。
function compactMesh(path: string) {
  const src = readFileSync(path), n = src.readUInt32LE(), body = 4 + ((n + 3) & ~3)
  const head: Head = JSON.parse(src.toString('utf8', 4, n + 4))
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
  const json = Buffer.from(JSON.stringify(head)), header = Buffer.alloc(4 + ((json.length + 3) & ~3))
  header.writeUInt32LE(json.length); json.copy(header, 4)
  writeFileSync(path, Buffer.concat([header, data.subarray(0, pos)]))
}
// art/, android/, release/, shots/ 都不需要監看；base 用相對路徑讓 APK 內也能開。DEVB=1 時多打包鳥類檢視頁到 dist-dev
const dev = !!process.env.DEVB
export default defineConfig({
  plugins: [{ name: 'share-mesh-arrays', apply: (config, env) => env.command === 'build' && config.publicDir !== false && !config.build?.ssr && !config.build?.lib, writeBundle(options) {
    // 沿用高度圖的 gzip 格式，只有解壓後逐位元組相同且更小才換入成品。
    for (const file of ['south.bin', 'height.bin']) {
      const path = join(options.dir!, 'data', file), original = readFileSync(path)
      const field = gunzipSync(original), packed = gzipSync(field, { level: 9 })
      if (packed.length < original.length && gunzipSync(packed).equals(field)) writeFileSync(path, packed)
    }
    for (const file of ['mesh0.bin', 'mesh1.bin']) compactMesh(join(options.dir!, 'data', file))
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
