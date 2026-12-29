import { preview, splitAt } from './src/mips.ts'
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
      // H3 無損坡度差。小差值一個位元組，中差值兩個，平坦區以 254 記連續長度。
      const grid=join(dir,'bake','h.bin'), src=readFileSync(grid)
      const out=Buffer.alloc(src.length*1.5)
      out.write('H3')
      let n=2,last=0,slope=0,zeros=0
      for(let i=0;i<src.length;i+=2){
        const h=src.readUInt16LE(i), d=h-last-slope
        const code=d<0?-2*d-1:2*d
        zeros=d===0?zeros+1:0
        if(zeros===2){out[n-1]=254;out[n++]=2}
        else if(zeros>2){out[n-1]=zeros;if(zeros===255)zeros=0}
        else if(code<240)out[n++]=code
        else if(code<14*256){out[n++]=240+(code>>8);out[n++]=code&255}
        else{out[n++]=255;out.writeUInt16LE(h,n);n+=2}
        slope=h-last;last=h
      }
      writeFileSync(join(dir,'bake','h.delta'),out.subarray(0,n))
      unlinkSync(grid)
      for(const k of preview){
        const name=join(dir,'tex',k)
        const data=readFileSync(name+'.ktx2')
        const at=splitAt(data.buffer.slice(data.byteOffset,data.byteOffset+data.length) as ArrayBuffer)
        writeFileSync(name+'.low',data.subarray(0,at))
        writeFileSync(name+'.high',data.subarray(at))
        unlinkSync(name+'.ktx2')
      }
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
