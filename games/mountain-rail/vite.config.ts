import { defineConfig } from 'vite'
export default defineConfig({ base: './', server: { host: true, strictPort: true, watch: { ignored: ['**/android/**', '**/shots/**', '**/release/**'] } }, build: { target: 'es2022', chunkSizeWarningLimit: 2000 } })
