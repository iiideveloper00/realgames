import { defineConfig } from 'vite'
import { existsSync, readdirSync } from 'node:fs'
const list = (d: string) => existsSync('public/' + d) ? readdirSync('public/' + d).map(f => d + '/' + f) : []
export default defineConfig({
  base: './', define: { __HAVE__: JSON.stringify([...list('data'), ...list('voice').filter(f => f.endsWith('.json'))]) },
  // Havok 的 wasm 要用原檔載入，不能被預先打包
  optimizeDeps: { exclude: ['@babylonjs/havok'] },
  build: { target: 'es2022', chunkSizeWarningLimit: 4000, assetsInlineLimit: 0 },
  preview: { port: 5310 },
  server: { watch: { ignored: ['**/android/**', '**/art/**', '**/shots/**', '**/release/**'] } },
})
