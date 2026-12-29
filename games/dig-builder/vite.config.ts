import { defineConfig, type Plugin } from 'vite';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// KTX2 的檔頭、字典和小 mip 在前。只切 dist 的副本，兩段合起來逐位元等於原檔。
function splitMips(): Plugin {
  return { name: 'split-mips', writeBundle({ dir }) {
    if (!dir) return;
    for (const file of readdirSync('public/tex')) {
      if (!file.endsWith('.ktx2') || /^sky_(gold|storm)/.test(file)) continue;
      const data = readFileSync('public/tex/' + file);
      const skip = file === 'sky_clear.ktx2' || file === 'facade.ktx2' ? 3 : 2;
      const end = Number(data.readBigUInt64LE(80 + 24 * (skip - 1)));
      const out = resolve(dir, 'tex', file);
      writeFileSync(out, data.subarray(0, end));
      writeFileSync(out + '.hi', data.subarray(end));
    }
  } };
}
import { pruneShaders } from './tools/prune-shaders.mjs';
export default defineConfig({
  base: './', plugins: [pruneShaders(), splitMips()],
  server: { host: true, watch: { ignored: ['**/android/**', '**/art/**', '**/shots/**', '**/release/**'] } },
  build: { target: 'es2022', chunkSizeWarningLimit: 6000, assetsInlineLimit: 0 },
  optimizeDeps: { exclude: ['@babylonjs/havok'] },
});
