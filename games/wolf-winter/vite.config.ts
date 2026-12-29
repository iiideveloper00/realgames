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
      // 法線的第四個位元組固定為 0，和位置一樣只傳 XYZ。
      const nor=l.nor
      l.nor=at
      for(let i=0;i<l.n;i++,at+=3){
        const p=base+nor+i*4
        if(raw[p+3]!==0)throw Error(file+' normal padding')
        raw.copy(body,at,p,p+3)
      }
      at=(at+3)&~3
      // 快速開始只抓狼。四個骨架索引多半重複，權重總和固定為 255。
      // 用一個位元組查表，最後一個權重及其後的零不用傳。其他模型保留原格式。
      if(file==='wolf.bin'){
        const palette=new Map<number,number>(), ids=base+l.ji, weights=base+l.jw
        l.ji=at
        for(let i=0;i<l.n;i++){
          const key=raw.readUInt32LE(ids+i*4)
          if(!palette.has(key))palette.set(key,palette.size)
          body[at++]=palette.get(key)!
        }
        if(palette.size>256)throw Error('wolf joint palette')
        at=(at+3)&~3
        l.palette=at
        for(const key of palette.keys()){body.writeUInt32LE(key,at);at+=4}
        l.jw=at
        for(let i=0;i<l.n;i++){
          let left=255
          for(let j=0;j<4;j++){
            const w=raw[weights+i*4+j]
            if(j<3&&left)body[at++]=w
            left-=w
            if(left<0)throw Error('wolf weight')
          }
          if(left)throw Error('wolf weight sum')
        }
        at=(at+3)&~3
      }
      const startAttr=l.palette?l.pat:l.ji, offset=at-startAttr
      raw.copy(body,at,base+startAttr,base+index)
      if(!l.palette){l.ji+=offset;l.jw+=offset}
      for(const k of ['pat','flow','idx'])l[k]+=offset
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
    m.delta=1; m.xyz=1; m.normal3=1
    const json=Buffer.from(JSON.stringify(m)), n=(json.length+3)&~3
    const head=Buffer.alloc(n+4,32);head.writeUInt32LE(n);json.copy(head,4)
    writeFileSync(path,Buffer.concat([head,body.subarray(0,at)]))
  }
}
export default defineConfig({ base: './', build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 1500 },
  // JS 壓縮器會保留字串裡的 GLSL 註解。建置時去掉註解和縮排，保留前置指令需要的換行。
  plugins: [{name:'pack-indices',apply:'build',writeBundle(options){
    if(options.dir)packModels(join(options.dir,'models'))
  }},{ name: 'compact-shaders', apply: 'build', enforce: 'pre',
    transform(code, id) {
      // Three 內建 shader 字串的行首縮排也佔快速開始清單。保留換行、巨集與 include。
      if (id.endsWith('/three/build/three.module.js')) return code.replace(/\\n(?:\\t)+/g,'\\n')
      if (!/\/src\/(render\/\w+|animal\/fur)\.ts$/.test(id)) return
      return code.replace(/`[^`]*`/g, s => /\b(float|vec[234])\b/.test(s)
        ? s.replace(/\/\/[^`\r\n]*/g, '').replace(/^[ \t]+/gm, '').replace(/[ \t]*([,;(){}*=+\/])[ \t]*/g,'$1') : s)
    }
  }],
  server: { hmr: false, watch: { ignored: ['**/android/**', '**/dist/**', '**/.tmp/**', '**/release/**', '**/shots/**'] } }   /* 監看打包資料夾會鎖住它，APK 就打不成 */ })
