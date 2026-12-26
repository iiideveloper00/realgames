import { defineConfig } from 'vite'
// art/, android/, release/, shots/ 都不需要監看；base 用相對路徑讓 APK 內也能開。DEVB=1 時多打包鳥類檢視頁到 dist-dev
const dev = !!process.env.DEVB
export default defineConfig({
  base: './',
  server: { watch: { ignored: ['**/art/**', '**/android/**', '**/release/**', '**/shots/**', '**/tools/**', '**/dist*/**'] }, hmr: false },
  build: { target: 'es2022', chunkSizeWarningLimit: 1200, assetsInlineLimit: 0, outDir: dev ? 'dist-dev' : 'dist', rollupOptions: dev ? { input: ['index.html', 'viewer.html'] } : {} },
})
