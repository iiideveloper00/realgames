import { defineConfig } from 'vite'
export default defineConfig({ base: './',
  // 遊戲只建立 WebGL Engine。排除 Babylon 按需載入的 WebGPU 版本，保留全部 GLSL。
  plugins: [{
    name: 'webgl-only', apply: 'build',
    resolveDynamicImport(id, importer) {
      if (typeof id!=='string' || !importer.includes('@babylonjs/core/')) return
      // 天空與材質使用 KTX2。若以後加入 .exr 素材，須一併恢復其載入器。
      if (id.includes('/ShadersWGSL/') || id==='./exrTextureLoader.js') return '\0unused-babylon'
    },
    load(id) { if (id==='\0unused-babylon') return 'export {}' }
  }],
  build: { target: 'es2022', chunkSizeWarningLimit: 6000, assetsInlineLimit: 0 }, optimizeDeps: { exclude: ['@babylonjs/havok'] }, server: { port: 5308, strictPort: true, watch: { ignored: ['**/android/**', '**/release/**', '**/shots/**'] } } })
