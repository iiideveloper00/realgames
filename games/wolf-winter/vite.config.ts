import { defineConfig } from 'vite'
export default defineConfig({ base: './', build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 1500 }, server: { hmr: false, watch: { ignored: ['**/android/**', '**/dist/**', '**/.tmp/**', '**/release/**', '**/shots/**'] } }   /* 監看打包資料夾會鎖住它，APK 就打不成 */ })
