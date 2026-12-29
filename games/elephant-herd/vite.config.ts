import { defineConfig } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { read, write } from 'ktx-parse'
export default defineConfig({
  base: './',
  plugins: [{
    name: 'first-frame-mips',
    apply: 'build',
    writeBundle(options) {
      // Drop just the largest preview mip in the output copy. Full textures stream separately.
      if (!options.dir) return
      for (const animal of ['calf', 'adult']) for (const slot of ['c', 'n']) {
        const file = join(options.dir, 'ele', 'lo', animal + '_' + slot + '.ktx2')
        const texture = read(new Uint8Array(readFileSync(file)))
        if (texture.pixelWidth <= 512) continue
        if (texture.faceCount !== 1 || texture.layerCount || texture.globalData?.imageDescs.length !== texture.levels.length)
          throw Error('Unexpected preview texture format in ' + file)
        texture.levels.shift()
        texture.globalData.imageDescs.shift()
        texture.pixelWidth >>= 1
        texture.pixelHeight >>= 1
        texture.levelCount = texture.levels.length
        const bytes = write(texture)
        const check = read(bytes)
        if (check.levels.length !== texture.levels.length || !check.levels.every((l, i) =>
          Buffer.from(l.levelData).equals(texture.levels[i].levelData))) throw Error('Invalid mip chain in ' + file)
        writeFileSync(file, bytes)
      }
    },
  }],
  server: { host: true, port: 5315, hmr: false, watch: { ignored: ['**/art/**', '**/android/**', '**/.pylib/**', '**/.tmp/**', '**/dist/**', '**/release/**', '**/tools/**'] } },
  preview: { host: true, port: 5315 },
  optimizeDeps: { include: ['three', 'three/examples/jsm/loaders/KTX2Loader.js'] },
  build: { target: 'es2022', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0, rollupOptions: { input: process.env.VIEWER ? ['index.html', 'viewer.html'] : ['index.html'] } },
})
