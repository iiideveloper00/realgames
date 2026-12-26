import { defineConfig } from 'vite'
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 6000, assetsInlineLimit: 0 }, optimizeDeps: { exclude: ['@babylonjs/havok'] }, server: { port: 5308, strictPort: true, watch: { ignored: ['**/android/**', '**/release/**', '**/shots/**'] } } })
