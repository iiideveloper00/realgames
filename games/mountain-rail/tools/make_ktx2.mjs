// 貼圖壓成 KTX2：顏色 ETC1S（安卓上每像素半個位元組）、法線與樹葉 UASTC。node tools/make_ktx2.mjs [名稱…]
// 原圖在 assets_src/tex/*.webp，輸出 public/tex/*.ktx2（先上下翻好，壓縮貼圖不能在上傳時翻）。
import fs from 'node:fs'; import { execFile } from 'node:child_process'; import { promisify } from 'node:util'; import { encodeToKTX2 } from 'ktx2-encoder'
const run = promisify(execFile), COL = ['forest', 'grass', 'alpine', 'rock', 'ballast', 'wood', 'stone', 'roof', 'bark'], NRM = [...COL.map(n => n + '_n'), 'metal_n', 'metal']
let sum = 0
for (const n of process.argv.slice(2).length ? process.argv.slice(2) : [...COL, ...NRM, 'leaves']) {
  const t = Date.now(), col = COL.includes(n), nm = n.endsWith('_n'), S = col ? 1024 : n === 'leaves' ? 2048 : 512
  const { stdout: raw } = await run('python', ['-c', `import sys;from PIL import Image;S=int(sys.argv[2]);i=Image.open(sys.argv[1]).convert('RGBA');i=i if i.width==S else i.resize((S,S),Image.LANCZOS);sys.stdout.buffer.write(i.transpose(Image.FLIP_TOP_BOTTOM).tobytes())`, `assets_src/tex/${n}.webp`, S], { maxBuffer: 1 << 28, encoding: 'buffer' })
  const q = col ? { isUASTC: false, qualityLevel: 255, compressionLevel: 2 } : { isUASTC: true, needSupercompression: true, uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: n === 'leaves' ? 2 : .75 }
  const log = console.log; console.log = () => { }; const out = await encodeToKTX2(new Uint8Array(raw), { ...q, generateMipmap: true, isKTX2File: true, isNormalMap: nm, isSetKTX2SRGBTransferFunc: col || n === 'leaves', isPerceptual: col || n === 'leaves', imageDecoder: async b => ({ width: S, height: S, data: b }) }); console.log = log
  fs.writeFileSync(`public/tex/${n}.ktx2`, out); sum += out.length; log(n, S, (out.length / 1024).toFixed(0) + ' KB', Date.now() - t + ' ms')
}
console.log('合計', (sum / 1048576).toFixed(1), 'MB')
