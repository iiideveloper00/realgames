import { gzipSync } from 'node:zlib'
import { defineConfig } from 'vite'
export default defineConfig({ base: './',
  // 遊戲只建立 WebGL Engine。排除 Babylon 按需載入的 WebGPU 版本，保留全部 GLSL。
  plugins: [{
    // 本機 WebView 和沒有啟用 HTTP 壓縮的靜態站都只存一份物理引擎。
    name: 'compact-havok', apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_, ctx) {
        const files = Object.keys(ctx.bundle ?? {})
        const wasm = files.find(f => /HavokPhysics.*\.wasm$/.test(f))
        // 第一格必用的 GLSL 與主程式一起下載，不等材質逐一發出請求。
        const shaders = files.filter(f => /^assets\/(pbr|default|shadowMap|hdrFiltering|particles)\.(fragment|vertex)-.*\.js$/.test(f))
        return [
          ...(wasm ? [{ tag: 'link', attrs: { rel: 'preload', as: 'fetch', href: './' + wasm, crossorigin: 'anonymous' }, injectTo: 'head-prepend' }] : []),
          ...shaders.map(f => ({tag:'link', attrs:{rel:'modulepreload', href:'./'+f, crossorigin:'anonymous'}}))
        ]
      }
    },
    generateBundle(_, bundle) {
      for (const asset of Object.values(bundle)) {
        if (asset.type === 'asset' && /HavokPhysics.*\.wasm$/.test(asset.fileName))
          asset.source = gzipSync(asset.source, { level: 9 })
      }
    }
  }, {
    name: 'webgl-only', apply: 'build',
    resolveDynamicImport(id, importer) {
      if (typeof id!=='string' || !importer.includes('@babylonjs/core/')) return
      // 場景只用 KTX2、WebP 和程式貼圖。保留 KTX2 解碼器及環境反射路徑。
      if (/\/(?:dds|basis|ies|tga|env|hdr)TextureLoader\.js$/.test(id)) return '\0unused-babylon'
      if (id.includes('/ShadersWGSL/') || id==='./exrTextureLoader.js') return '\0unused-babylon'
    },
    load(id) { if (id==='\0unused-babylon') return 'export {}' }
  }],
  build: { target: 'es2022',
    rollupOptions: { output: { assetFileNames: asset => asset.names.some(n => n.endsWith('HavokPhysics.wasm'))
      ? 'assets/[name]-packed-[hash][extname]' : 'assets/[name]-[hash][extname]' } }, chunkSizeWarningLimit: 6000, assetsInlineLimit: 0 }, optimizeDeps: { exclude: ['@babylonjs/havok'] }, server: { port: 5308, strictPort: true, watch: { ignored: ['**/android/**', '**/release/**', '**/shots/**'] } } })
