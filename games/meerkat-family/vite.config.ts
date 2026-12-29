import { defineConfig } from 'vite'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// 同一三角形的頂點編號通常很接近。只在 dist 壓縮索引，網格與原始資產不變。
function packModels(dir:string) {
  for(const file of readdirSync(dir)){
    if(!file.endsWith('.bin'))continue
    const path=join(dir,file), raw=readFileSync(path), base=4+raw.readUInt32LE()
    const m=JSON.parse(raw.toString('utf8',4,base))
    if(m.delta)continue
    const body=Buffer.alloc(raw.length)
    let at=0
    for(const l of m.lods){
      const start=l.pos, index=l.idx
      // 位置只讀 XYZ，略過原檔每個頂點的兩個對齊位元組。
      l.pos=at
      for(let i=0;i<l.n;i++,at+=6)raw.copy(body,at,base+start+i*8,base+start+i*8+6)
      at=(at+3)&~3
      const offset=at-l.nor
      raw.copy(body,at,base+l.nor,base+index)
      for(const k of ['nor','ji','jw','pat','flow','idx'])l[k]+=offset
      at=l.idx
      let prev=0
      for(let i=0;i<l.t*3;i++){
        const v=raw.readUInt16LE(base+index+i*2), diff=v-prev
        prev=v
        let d=(diff<<1)^(diff>>31)
        while(d>=128){body[at++]=(d&127)|128;d>>>=7}
        body[at++]=d
      }
      at=(at+3)&~3
    }
    if(at>body.length)throw Error(file)
    m.delta=1; m.xyz=1
    const json=Buffer.from(JSON.stringify(m)), n=(json.length+3)&~3
    const head=Buffer.alloc(n+4,32);head.writeUInt32LE(n);json.copy(head,4)
    writeFileSync(path,Buffer.concat([head,body.subarray(0,at)]))
  }
}
const music=readdirSync('public/audio').filter(name=>/^(home|watch|cobra)\.mp3$/.test(name)).map(name=>name.slice(0,-4))
export default defineConfig({ define:{__MUSIC__:JSON.stringify(music)},base: './', build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 1500 },
  // JS 壓縮器會保留字串裡的 GLSL 註解。建置時去掉註解和縮排，保留前置指令需要的換行。
  plugins: [{name:'pack-indices',apply:'build',writeBundle(options){
    if(options.dir)packModels(join(options.dir,'models'))
  }},{ name: 'compact-shaders', apply: 'build', enforce: 'pre',
    transform(code, id) {
      if (!/\/src\/(render\/\w+|animal\/fur)\.ts$/.test(id)) return
      return code.replace(/`[^`]*`/g, s => /\b(float|vec[234])\b/.test(s)
        ? s.replace(/\/\/[^`\r\n]*/g, '').replace(/^[ \t]+/gm, '') : s)
    }
  }],
  server: { hmr: false, watch: { ignored: ['**/android/**', '**/dist/**', '**/.tmp/**', '**/release/**', '**/shots/**'] } }   /* 監看打包資料夾會鎖住它，APK 就打不成 */ })
