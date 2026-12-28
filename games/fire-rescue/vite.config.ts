import { defineConfig } from 'vite'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// 只壓縮正式輸出。相鄰三角形多半共用頂點，索引差通常只需一個位元組。
function packMeshes(){
  const dir=join(import.meta.dirname,'dist','mesh')
  for(const name of readdirSync(dir)){
    if(!name.endsWith('.bin'))continue
    const path=join(dir,name),b=readFileSync(path),size=b.readUInt32LE()
    if(size>=0x80000000)continue
    const h=JSON.parse(b.toString('utf8',4,4+size))
    const start=4+size+h.n*(h.uv?20:16)
    if(start+h.i*2!==b.length)throw Error('網格格式不符 '+name)
    const bytes:number[]=[]
    let prev=0
    for(let j=start;j<b.length;j+=2){
      const index=b.readUInt16LE(j),delta=index-prev
      let n=(delta<<1)^(delta>>31)
      while(n>=128){bytes.push(128|(n&127));n>>>=7}
      bytes.push(n);prev=index
    }
    if(bytes.length>=h.i*2)continue
    // 位置、法線、顏色都只讀前三分量。正式檔略過對齊用的第四分量，UV 與索引不變。
    b.writeUInt32LE(size+0xc0000000)
    let dst=4+size,src=dst
    for(const stride of [8,4,4]){
      const used=stride*3/4
      for(let i=0;i<h.n;i++,src+=stride,dst+=used)b.copyWithin(dst,src,src+used)
    }
    writeFileSync(path,Buffer.concat([b.subarray(0,dst),b.subarray(src,start),Buffer.from(bytes)]))
  }
}
export default defineConfig({ plugins:[{name:'mesh-index-pack',apply:'build',writeBundle:packMeshes}], base: './', build: { target: 'es2022', chunkSizeWarningLimit: 1500 }, server: { port: 5307, strictPort: true, hmr: false, watch: { ignored: ['**/android/**', '**/release/**', '**/assets_src/**', '**/.shots/**', '**/.tmp/**', '**/.git/**', '**/dist/**', '**/public/**', '**/tools/**', '**/tests/**'] } } })
