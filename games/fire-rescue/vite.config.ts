import { defineConfig } from 'vite'
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 1500 }, server: { port: 5307, strictPort: true, hmr: false, watch: { ignored: ['**/android/**', '**/release/**', '**/assets_src/**', '**/.shots/**', '**/.tmp/**', '**/.git/**', '**/dist/**', '**/public/**', '**/tools/**', '**/tests/**'] } } })
