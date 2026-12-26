import { defineConfig } from 'vite';
import { pruneShaders } from './tools/prune-shaders.mjs';
export default defineConfig({
  base: './', plugins: [pruneShaders()],
  server: { host: true, watch: { ignored: ['**/android/**', '**/art/**', '**/shots/**', '**/release/**'] } },
  build: { target: 'es2022', chunkSizeWarningLimit: 6000, assetsInlineLimit: 0 },
  optimizeDeps: { exclude: ['@babylonjs/havok'] },
});
