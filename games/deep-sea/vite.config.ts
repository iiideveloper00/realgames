import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  // 這些語音仍在素材庫，正式包不再教玩家手動下潛、關燈、展翼、找聲納或排氣。
  plugins: [{
    name: 'omit-retired-instructions', apply: 'build',
    writeBundle({dir}) {
      if (!dir) return
      const file=join(dir,'audio','index.json')
      if (!existsSync(file)) return
      const index=JSON.parse(readFileSync(file,'utf8'))
      for (const id of ['m1c','m2b','dD','m4c','m6a','m7b','dC','bat','m0a','m0b']) {
        const clip=join(dir,'audio','v',id+'.m4a')
        if (existsSync(clip)) unlinkSync(clip)
        delete index.voice[id]
      }
      writeFileSync(file,JSON.stringify(index))
    }
  }],
  build: { target: 'es2022', chunkSizeWarningLimit: 2000, assetsInlineLimit: 0 },
  server: { watch: { ignored: ['**/android/**', '**/art_src/**', '**/shots/**', '**/dist/**', '**/release/**', '**/.tmp/**', '**/.phone/**'] } },
})
