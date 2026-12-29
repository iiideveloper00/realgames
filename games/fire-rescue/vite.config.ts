import { defineConfig } from 'vite'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { join } from 'node:path'

// 只壓縮正式輸出。相鄰三角形多半共用頂點，索引差通常只需一個位元組。
function packMeshes(){
  const dir=join(import.meta.dirname,'dist','mesh')
  for(const name of readdirSync(dir)){
    if(!name.endsWith('.bin'))continue
    const path=join(dir,name),b=readFileSync(path),size=b.readUInt32LE()
    if((size&65535)===0x8b1f || size>=0x80000000)continue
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
    let dst=4+size,src=dst
    for(const stride of [8,4,4]){
      const used=stride*3/4
      for(let i=0;i<h.n;i++,src+=stride,dst+=used)b.copyWithin(dst,src,src+used)
    }
    // 相鄰頂點的位置、UV 以 16 位元差值儲存，保留原本的精度與頂點順序。
    // 旗標放在 JSON，舊版未差分的網格也能讀。表頭補齊四位元組。
    const json=JSON.stringify({...h,delta:1}),header=Buffer.alloc(4+Math.ceil(Buffer.byteLength(json)/4)*4,32)
    header.writeUInt32LE(header.length-4+0xc0000000);header.write(json,4)
    const diff=(offset:number,count:number,stride:number)=>{
      const a=new Uint16Array(b.buffer,b.byteOffset+offset,count)
      for(let i=count-1;i>=stride;i--)a[i]-=a[i-stride]
    }
    diff(4+size,h.n*3,3)
    if(h.uv)diff(src,h.n*2,2)
    writeFileSync(path,gzipSync(Buffer.concat([header,b.subarray(4+size,dst),b.subarray(src,start),Buffer.from(bytes)]),{level:9}))
  }
}
// 正式版只移除 Three 內嵌 GLSL 的縮排和標點空白，保留換行、前置指令與展開迴圈。
function compactShaders(code:string,id:string){
  if(!id.endsWith('/three/build/three.module.js'))return
  return code.replace(/^(?:var|const) [\w$]+ = ".*";$/gm,line=>{
    if(!line.includes('\\n'))return line
    return line.replace(/".*"/,quoted=>{
      // 部分舊 GLSL ES 編譯器已內建 max3，避免與 Three 的同名函式衝突。
      const shader:string=JSON.parse(quoted).replace(/\bmax3\b/g,'frMax3')
      return JSON.stringify(shader.split('\n').map(s=>/^\s*#|\bfor\s*\(/.test(s)?s.trim():
        s.trim().replace(/ *([,;(){}]) */g,'$1').replace(/ ([-+*=/]) (?=[\w.(])/g,'$1')).join('\n'))
    })
  })
}
export default defineConfig({ plugins:[{name:'shader-space',apply:'build',enforce:'pre',transform:compactShaders},{name:'mesh-index-pack',apply:'build',writeBundle:packMeshes}], base: './', build: { target: 'es2022', chunkSizeWarningLimit: 1500 }, server: { port: 5307, strictPort: true, hmr: false, watch: { ignored: ['**/android/**', '**/release/**', '**/assets_src/**', '**/.shots/**', '**/.tmp/**', '**/.git/**', '**/dist/**', '**/public/**', '**/tools/**', '**/tests/**'] } } })
