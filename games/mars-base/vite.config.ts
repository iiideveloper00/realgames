import { defineConfig } from 'vite'
import { gzipSync } from 'node:zlib'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
const list = (d: string) => existsSync('public/' + d) ? readdirSync('public/' + d).map(f => d + '/' + f) : []
export default defineConfig({
  // 只建立 WebGL Engine。排除 Babylon 動態載入但此平台永遠不走的 WebGPU 著色器。
  plugins: [{
    name: 'opening-files', apply: 'build',
    writeBundle({dir}) {
      if (!dir) throw Error('缺少輸出目錄')
      // KTX2 的小 mip 在檔頭後連續排列。保留原索引，補齊時只需接回尾段。
      for (const name of list('tex').filter(x => x.endsWith('.ktx2') && !x.includes('canyon'))) {
        const b = readFileSync('public/' + name), skip = Math.log2(b.readUInt32LE(20) / 128)
        if (!Number.isInteger(skip) || skip < 1) continue
        const cut = b.readUInt32LE(80 + (skip - 1) * 24)
        writeFileSync(dir + '/' + name, b.subarray(0, cut))
        writeFileSync(dir + '/' + name + '.part', b.subarray(cut))
      }
      // 每塊石頭六個 float。先把相同位元組排在一起，讓 gzip 也縮小已壓縮封裝的體積。
      const raw = readFileSync('public/data/rocks.bin'), columns = Buffer.alloc(raw.length)
      for (let i=0;i<raw.length;i++) columns[i%24*(raw.length/24)+Math.floor(i/24)] = raw[i]
      writeFileSync(dir + '/data/rocks.bin', gzipSync(columns, {level:9}))
      // 高度採樣分兩段，兩邊各自差分。保留基地附近一公尺網格，其餘先取八公尺。
      const data = readFileSync('public/data/height1.bin'), n = 1025, N = n*n
      const a = new Uint16Array(N), coarse:number[] = [], fine:number[] = []
      for (let z=0; z<n; z++) for (let x=0; x<n; x++) {
        const i=z*n+x, d=data[i]+256*data[i+N]
        a[i]=d+(x?a[i-1]:0)+(z?a[i-n]:0)-(x&&z?a[i-n-1]:0)
        if (x>=384 && x<=640 && z>=384 && z<=640) {
          coarse.push(a[i]-(x>384?a[i-1]:0)-(z>384?a[i-n]:0)+(x>384&&z>384?a[i-n-1]:0))
        } else if (!(x%8 || z%8)) coarse.push(a[i]-(x?a[i-8]:0))
        // 外圍的帶符號差值大多接近 0。交錯排列正負數，讓高位元組有更長的連續零。
        else fine.push(((d << 1) ^ (d >> 15 ? -1 : 0)) & 65535)
      }
      for (const [file, values] of [['height1.bin',coarse],['height1.part',fine]] as const) {
        const out=Buffer.alloc(values.length*2)
        values.forEach((d,i)=>{out[i]=d;out[i+values.length]=d>>8})
        writeFileSync(dir+'/data/'+file,gzipSync(out,{level:9}))
      }
    },
  }, {
    name: 'webgl-only', apply: 'build', enforce: 'pre',
    resolveId(id, from) {
      if (from?.replaceAll('\\', '/').includes('@babylonjs/core/') && id.includes('/ShadersWGSL/')) return '\0unused-wgsl'
    },
    transform(code, id) {
      // 正式包只移除著色器字串裡的註解和縮排，保留換行及預處理指令。
      if (/\/src\/(game\/iceScene|world\/(atmo|materials))\.ts$/.test(id))
        return code.replace(/`[^`]*`/g, s => /\bvec[234]\b/.test(s) ? s.replace(/\/\/[^\r\n]*/g, '').replace(/\n[ \t]+/g, '\n') : s)
      // 場景建立前 useKtx 已註冊 .ktx2。包內沒有 .ktx，略過重複的解碼器和未使用格式。
      if (id.endsWith('/@babylonjs/core/Materials/Textures/Loaders/textureLoaderManager.js'))
        return code.replace(/if \(extension\.endsWith\("\.(ies|dds|basis|env|hdr|tga|exr)"\)\) \{[^{}]+\}/g, '')
          .replace(/if \(extension\.endsWith\("\.ktx"\) \|\| extension\.endsWith\("\.ktx2"\)\) \{[^{}]+\}/g, '')
    },
    load(id) { if (id === '\0unused-wgsl') return 'export {}' },
  }],
  base: './', define: { __HAVE__: JSON.stringify([...list('data'), ...list('voice').filter(f => f.endsWith('.json'))]) },
  // Havok 的 wasm 要用原檔載入，不能被預先打包
  optimizeDeps: { exclude: ['@babylonjs/havok'] },
  build: { target: 'es2022', chunkSizeWarningLimit: 4000, assetsInlineLimit: 0 },
  preview: { port: 5310 },
  server: { watch: { ignored: ['**/android/**', '**/art/**', '**/shots/**', '**/release/**'] } },
})
