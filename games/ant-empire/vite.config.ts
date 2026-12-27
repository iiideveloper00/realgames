import { defineConfig } from 'vite'
// three 的 KTX2Loader 會讓 vite 再打包一份轉碼器（585 KB）；我們固定用 public/basis 的那份，這裡把那兩個網址換成空的
const oneBasis = { name: 'one-basis', enforce: 'pre' as const, transform: (c: string, id: string) => (id.includes('KTX2Loader') ? c.replace(/new URL\( '\.\.\/libs\/basis\/[^']+', import\.meta\.url \)(\.toString\(\))?/g, "''") : null) }
// 開發伺服器不要盯著 dist-test：Windows 會因此刪不掉它，建置就失敗
export default defineConfig({ base: './', plugins: [oneBasis], worker: { format: 'es' }, build: { target: 'es2022', chunkSizeWarningLimit: 2000, assetsInlineLimit: 0 }, server: { watch: { ignored: ['**/android/**', '**/assets_src/**', '**/artifacts/**', '**/release/**', '**/dist*/**', '**/tools/**'] } } })
