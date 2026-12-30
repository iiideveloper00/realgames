import { defineConfig } from 'vite'
import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { read, write } from 'ktx-parse'
export default defineConfig({
  base: './',
  plugins: [{
    name: 'first-frame-mips',
    apply: 'build',
    writeBundle(options) {
      // Drop just the largest preview mip in the output copy. Full textures stream separately.
      if (!options.dir) return
      // The legacy blank slot list is only used by the local regression test.
      const scan = join(options.dir,'scan')
      rmSync(join(scan,'scan.json'),{force:true})
      if (readdirSync(scan).some(name=>name!=='elephant-herd.pak')) throw Error('Unexpected scan asset')
      // Static hosts and Capacitor do not always apply HTTP compression to binary files.
      // The portal's packed build has its own compression pass.
      if (!process.env.VITE_PACKED) for (const animal of ['calf', 'adult', 'juv']) {
        const file = join(options.dir, 'ele', animal + '.bin')
        const raw = readFileSync(file)
        if (raw.readUInt16LE(0) !== 0x8b1f) writeFileSync(file, gzipSync(raw, {level: 9}))
      }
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
