// 貼圖壓成 KTX2：顏色用 ETC1S（手機上是 ETC2，每像素半個位元組）、法線與分布圖用 UASTC（手機上是 ASTC 4x4，每像素一個位元組）。
// 原圖放在 art/tex/*.webp，輸出 public/tex/*.ktx2。node tools/make_ktx2.mjs [名稱…]；TRY=1 只印大小、寫到 .tmp/k
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { encodeToKTX2 } from '../node_modules/ktx2-encoder/dist/node/index.js'
// 名稱: [格式, 邊長, 品質]；沒列的用預設
const SPEC = { terrain_n: ['u', 1024, .4], terrain_s: ['u', 1024, .8], regolith_n: ['u', 1024, 1.4], sand_n: ['u', 1024, 1.4], bedrock_n: ['u', 1024, 1.2], rock_n: ['u', 1024, 1.2], suit_n: ['u', 512, .8], hull_n: ['u', 1024, .8], wear_n: ['u', 1024, 1], foil_n: ['u', 512, .8], leaf: ['u', 256, .8], leaf2: ['u', 256, .8], canyon_n: ['u', 1024, .4], canyon_s: ['u', 1024, .8] }
const src = 'art/tex', out = process.env.TRY ? '.tmp/k' : 'public/tex', all = fs.readdirSync(src).filter(f => f.endsWith('.webp')).map(f => f.slice(0, -5)); let sum = 0
for (const n of process.argv.slice(2).length ? process.argv.slice(2) : all) {
  const [k, size, q] = process.env.SPEC ? JSON.parse(process.env.SPEC) : SPEC[n] ?? ['e', 1024, 200], nm = /_n$/.test(n), lin = nm || /_s$/.test(n), t = Date.now()
  const raw = execFileSync('python', ['-c', `import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGBA');s=int(sys.argv[2]);i=i if i.width<=s else i.resize((s,s),Image.LANCZOS);sys.stdout.buffer.write(i.width.to_bytes(4,'little')+i.height.to_bytes(4,'little')+i.tobytes())`, `${src}/${n}.webp`, String(size)], { maxBuffer: 1 << 28 })
  const width = raw.readUInt32LE(0), height = raw.readUInt32LE(4), opt = { isKTX2File: true, generateMipmap: true, isNormalMap: nm, isSetKTX2SRGBTransferFunc: !lin, isPerceptual: !lin, imageDecoder: async b => ({ width, height, data: b }) }
  const o = await encodeToKTX2(new Uint8Array(raw.subarray(8)), k === 'e' ? { ...opt, isUASTC: false, qualityLevel: q, compressionLevel: 3 } : { ...opt, isUASTC: true, needSupercompression: true, uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: q })
  fs.writeFileSync(`${out}/${n}.ktx2`, o); sum += o.length; console.log(n, k, `${width}x${height}`, q, (o.length / 1024).toFixed(0) + ' KB', Date.now() - t + ' ms')
}
console.log('合計', (sum / 1048576).toFixed(2), 'MB')
