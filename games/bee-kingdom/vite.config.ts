import { defineConfig } from 'vite'
import { existsSync } from 'node:fs'
// three 的 KTX2Loader 會讓 vite 再打包一份轉碼器（585 KB）；我們固定用 public/basis 的那份，這裡把那兩個網址換成空的
const oneBasis = { name: 'one-basis', enforce: 'pre' as const, transform: (c: string, id: string) => (id.includes('KTX2Loader') ? c.replace(/new URL\( '\.\.\/libs\/basis\/[^']+', import\.meta\.url \)(\.toString\(\))?/g, "''") : null) }
// 開發伺服器不要盯著 dist-test：Windows 會因此刪不掉它，建置就失敗
export default defineConfig(({ mode }) => {
  const look = mode === 'look'
  // 尚未交付的封面和配樂不發請求，避免 WebView 把 404 的首頁當成音訊解碼。
  const music = ['meadow','hive','storm','flight'].filter(k => existsSync('public/audio/'+k+'.mp3'))
  return {
    base: './',
    plugins: [oneBasis, {
      name: 'home-photo',
      transformIndexHtml(html) {
        return existsSync('public/pic/home.webp')
          ? html.replace('<div id="cover"', '<div style="background-image:url(./pic/home.webp)" id="cover"') : html
      }
    }],
    define: { __BEE_MUSIC__: JSON.stringify(music) },
    worker: { format: 'es' },
    build: {
      target: 'es2022', chunkSizeWarningLimit: 2000, assetsInlineLimit: 0,
      outDir: look ? 'dist-look' : 'dist',
      rollupOptions: { input: look ? ['index.html','look.html','bee.html'] : ['index.html'] }
    },
    server: { watch: { ignored: ['**/android/**', '**/assets_src/**', '**/artifacts/**', '**/release/**', '**/dist*/**', '**/tools/**'] } }
  }
})
