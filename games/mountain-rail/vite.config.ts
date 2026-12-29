import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { crc32, deflateSync, inflateSync } from 'node:zlib'
import { join } from 'node:path'
import { defineConfig } from 'vite'
/** 解碼器用 public/basis 那一份；three 自己帶進來的重複檔不要打包（省 571 KB） */
const once = { name: 'one-basis', generateBundle(_: unknown, b: Record<string, unknown>) { for (const k in b) if (/basis_transcoder/.test(k)) delete b[k] } }
/** JS 壓縮器保留 GLSL 字串。預處理指令、換行、變數名與運算子都保留。 */
const trimGLSL = {
  name: 'trim-glsl', apply: 'build' as const,
  transform(code: string, id: string) {
    if (id.endsWith('/three/build/three.module.js'))
      return code.replace(/^var (\w+) = (".*\\n.*");$/gm, (line, name, value) => {
        const glsl = JSON.parse(value) as string
        if (!/^(?:#|uniform |float |vec[234] |varying |void |struct |mat[234] |const |bool )/m.test(glsl)) return line
        const compact = glsl.split('\n').map(l => l.trimStart().startsWith('#') ? l.trimStart()
          : l.trim().replace(/ *([(),;{}=<>*?:\[\]]) */g, '$1')).join('\n')
        return 'var '+name+' = '+JSON.stringify(compact)+';'
      }).replace(/\/\* glsl \*\/`[^`]*`/g, s => s.replace(/^[ \t]*(?:\/\/[^\r\n]*)?/gm, ''))
  }
}
// 首頁圖示原為逐列 Sub。改用 Paeth 儲存相同 RGB，避免新關增加冷啟動位元組。
function iconFilter(png:Buffer,data:Buffer) {
  const stride=png.readUInt32BE(16)*3+1
  if(png[24]!==8 || png[25]!==2 || png[28]!==0 || data.length!==stride*png.readUInt32BE(20))return data
  for(let j=0;j<data.length;j+=stride)if(data[j]!==1)return data
  const pixels=Buffer.from(data),out=Buffer.alloc(data.length)
  for(let j=0;j<data.length;j+=stride) {
    out[j]=4
    for(let i=j+1;i<j+stride;i++) {
      const a=i>j+3?pixels[i-3]:0, b=j?pixels[i-stride]:0, c=j && i>j+3?pixels[i-stride-3]:0
      pixels[i]+=a
      const x=Math.abs(b-c), y=Math.abs(a-c), z=Math.abs(a+b-2*c)
      out[i]=pixels[i]-(x<=y && x<=z?a:y<=z?b:c)
    }
  }
  return out
}
// 只切分正式輸出的貼圖，不重編、不複製 mip。開發版仍使用完整原圖。
const splitMip = {
  name: 'split-mip', apply: 'build' as const,
  writeBundle({dir}: {dir?: string}) {
    // 只重壓圖示的 IDAT，原像素和其他 PNG 區塊不動，抵銷分檔與新增介面大小。
    const icon=join(dir!, 'icon.png'),png=readFileSync(icon),blocks:Buffer[]=[]
    let first=0,last=0
    for(let i=8;i<png.length;){
      const n=png.readUInt32BE(i)
      if(png.toString('ascii',i+4,i+8)==='IDAT'){
        first ||= i; last=i+12+n
        blocks.push(png.subarray(i+8,i+8+n))
      }
      i+=12+n
    }
    if(first){
      const data=deflateSync(iconFilter(png,inflateSync(Buffer.concat(blocks))),{level:9,strategy:1})
      const chunk=Buffer.concat([Buffer.alloc(4),Buffer.from('IDAT'),data,Buffer.alloc(4)])
      chunk.writeUInt32BE(data.length);chunk.writeUInt32BE(crc32(chunk.subarray(4,-4)),chunk.length-4)
      if(chunk.length<last-first)writeFileSync(icon,Buffer.concat([png.subarray(0,first),chunk,png.subarray(last)]))
    }
    const root=join(dir!, 'tex')
    for(const name of readdirSync(root).filter(n=>n.endsWith('.ktx2'))){
      const path=join(root,name), data=readFileSync(join('public/tex',name))
      const cut=data.readUInt32LE(104)
      writeFileSync(path,data.subarray(0,cut))
      writeFileSync(path+'.hi',data.subarray(cut))
    }
  }
}
export default defineConfig({ base: './', plugins: [once, trimGLSL, splitMip], server: { host: true, strictPort: true, watch: { ignored: ['**/android/**', '**/shots/**', '**/release/**'] } }, build: { target: 'es2022', chunkSizeWarningLimit: 2000 } })
