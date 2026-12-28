import { defineConfig } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Head } from './src/core/baked'

// 相同的唯讀模型資料共用位移。只整理輸出副本，原始烘焙檔和讀取格式不變。
function compactMesh(path: string) {
  const src = readFileSync(path), n = src.readUInt32LE(), body = 4 + ((n + 3) & ~3)
  const head: Head = JSON.parse(src.toString('utf8', 4, n + 4))
  const refs = Object.values(head).flatMap(h => [...Object.values(h.g), h.a].flatMap(g => Object.values(g)))
  const seen = new Map<string, number>(), data = Buffer.alloc(src.length)
  let pos = 0
  for (const r of refs.sort((a, b) => a[3] - b[3])) {
    const bytes = r[4] * [1, 1, 2, 2, 4, 4, 2][r[0]], start = body + r[3]
    if (start + bytes > src.length || !Number.isInteger(bytes)) throw Error(path)
    const key = src.toString('base64', start, start + bytes)
    if (!seen.has(key)) {
      seen.set(key, pos)
      src.copy(data, pos, start, start + bytes)
      pos += (bytes + 3) & ~3
    }
    r[3] = seen.get(key)!
  }
  const json = Buffer.from(JSON.stringify(head)), header = Buffer.alloc(4 + ((json.length + 3) & ~3))
  header.writeUInt32LE(json.length); json.copy(header, 4)
  writeFileSync(path, Buffer.concat([header, data.subarray(0, pos)]))
}
// art/, android/, release/, shots/ 都不需要監看；base 用相對路徑讓 APK 內也能開。DEVB=1 時多打包鳥類檢視頁到 dist-dev
const dev = !!process.env.DEVB
export default defineConfig({
  plugins: [{ name: 'share-mesh-arrays', apply: (config, env) => env.command === 'build' && config.publicDir !== false && !config.build?.ssr && !config.build?.lib, writeBundle(options) {
    for (const file of ['mesh0.bin', 'mesh1.bin']) compactMesh(join(options.dir!, 'data', file))
  } }, {
    // 正式包不帶著色器裡的說明文字。保留換行，避免影響 GLSL 巨集。
    name: 'compact-world-shaders', apply: 'build', enforce: 'pre',
    transform(code, id) {
      if (!id.includes('/src/world/') || !id.endsWith('.ts')) return
      return code.replace(/`([^`]*)`/g, (literal, body: string) =>
        /gl_Position|gl_FragColor|uniform |varying /.test(body)
          ? '`' + body.replace(/\/\/[^\r\n]*|\/\*[^\r\n]*?\*\//g, ' ').replace(/^[ \t]+|[ \t]+$/gm, '')
            .replace(/[ \t]*([,;{}=*])[ \t]*/g, '$1') + '`'
          : literal)
    },
  }],
  base: './',
  server: { watch: { ignored: ['**/art/**', '**/android/**', '**/release/**', '**/shots/**', '**/tools/**', '**/dist*/**'] }, hmr: false },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200, assetsInlineLimit: 0, outDir: dev ? 'dist-dev' : 'dist', rollupOptions: dev ? { input: ['index.html', 'viewer.html'] } : {} },
})
