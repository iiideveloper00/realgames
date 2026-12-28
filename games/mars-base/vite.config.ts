import { defineConfig } from 'vite'
import { existsSync, readdirSync } from 'node:fs'
const list = (d: string) => existsSync('public/' + d) ? readdirSync('public/' + d).map(f => d + '/' + f) : []
export default defineConfig({
  // 只建立 WebGL Engine。排除 Babylon 動態載入但此平台永遠不走的 WebGPU 著色器。
  plugins: [{
    name: 'webgl-only', apply: 'build', enforce: 'pre',
    resolveId(id, from) {
      if (from?.replaceAll('\\', '/').includes('@babylonjs/core/') && id.includes('/ShadersWGSL/')) return '\0unused-wgsl'
    },
    transform(code, id) {
      // 正式包只移除著色器字串裡的註解和縮排，保留換行及預處理指令。
      if (/\/src\/(game\/iceScene|world\/(atmo|materials))\.ts$/.test(id))
        return code.replace(/`[^`]*`/g, s => /\bvec[234]\b/.test(s) ? s.replace(/\/\/[^\r\n]*/g, '').replace(/\n[ \t]+/g, '\n') : s)
      // 場景建立前 useKtx 已註冊 .ktx2。包內沒有 .ktx，略過重複的解碼器和未使用格式。
      if (id.endsWith('/@babylonjs/core/Materials/Textures/Loaders/textureLoaderManager.js'))
        return code.replace(/if \(extension\.endsWith\("\.(ies|dds|basis|env|hdr|tga|exr)"\)\) \{[^{}]+\}/g, '')
          .replace(/if \(extension\.endsWith\("\.ktx"\) \|\| extension\.endsWith\("\.ktx2"\)\) \{[^{}]+\}/g, '')
    },
    load(id) { if (id === '\0unused-wgsl') return 'export {}' },
  }],
  base: './', define: { __HAVE__: JSON.stringify([...list('data'), ...list('voice').filter(f => f.endsWith('.json'))]) },
  // Havok 的 wasm 要用原檔載入，不能被預先打包
  optimizeDeps: { exclude: ['@babylonjs/havok'] },
  build: { target: 'es2022', chunkSizeWarningLimit: 4000, assetsInlineLimit: 0 },
  preview: { port: 5310 },
  server: { watch: { ignored: ['**/android/**', '**/art/**', '**/shots/**', '**/release/**'] } },
})
