import { rmSync } from 'node:fs'
import { defineConfig } from 'vite'
// three 的 KTX2Loader 會讓 vite 再打包一份轉碼器；固定用 public/basis 那份，把那兩個網址換成空的
const oneBasis = { name: 'one-basis', enforce: 'pre' as const, transform: (c: string, id: string) => (id.includes('KTX2Loader') ? c.replace(/new URL\( '\.\.\/libs\/basis\/[^']+', import\.meta\.url \)(\.toString\(\))?/g, "''") : null) }
export default defineConfig({
  base: './',
  plugins: [oneBasis, {
    name: 'packed-scans-only',
    apply: 'build',
    writeBundle() {
      // Keep the old empty planning manifest in the workspace only.
      rmSync(new URL('./dist/scan/scan.json',import.meta.url),{force:true})
    },
  }],
  worker: { format: 'es' },
  build: { target: 'es2022', chunkSizeWarningLimit: 2000, assetsInlineLimit: 0 },
  server: { watch: { ignored: ['**/android/**', '**/assets_src/**', '**/artifacts/**', '**/release/**', '**/dist*/**', '**/tools/**'] } },
})
