import { defineConfig } from 'vite'
export default defineConfig({
  base: './', server: { host: true, port: 5305, hmr: !!process.env.HMR, watch: { ignored: ['**/art/**', '**/android/**', '**/.pylib/**', '**/.tmp/**', '**/.shots/**', '**/release/**', '**/tools/**'] } },
  preview: { host: true, port: 5305 },
  build: { target: 'es2022', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0 },
})
