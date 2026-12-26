import { defineConfig } from 'vite'
export default defineConfig({ base: './', publicDir: false, build: { target: 'es2022', outDir: 'dist-bake', emptyOutDir: true, rollupOptions: { input: 'bake.html' } } })
