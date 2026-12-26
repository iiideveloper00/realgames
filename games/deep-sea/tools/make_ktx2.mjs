// 貼圖壓成 KTX2：node tools/make_ktx2.mjs [名稱…]。原圖在 art_src/tex/*.webp，輸出 public/tex/*.ktx2（已上下翻好，因為壓縮貼圖上傳時不能翻）
// 近看、又拿亮度當凹凸的用 UASTC（細節準）；生物身上的用 ETC1S（檔案小）。手機上兩種都轉成 ASTC／ETC2，顯示記憶體約原本的四分之一
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { encodeToKTX2 } from '../node_modules/ktx2-encoder/dist/node/index.js'
const UASTC = new Set(['sand', 'reef', 'basalt', 'coral', 'chimney', 'rust', 'wood', 'porcelain', 'seafan', 'sky', 'bone', 'shard']), SKIP = ['caus'], src = 'art_src/tex', args = process.argv.slice(2)
const names = args.length ? args : fs.readdirSync(src).map((f) => f.replace(/\.\w+$/, '')).filter((n) => !SKIP.includes(n)); let tot = 0
for (const n of names) {
  const t = Date.now(), raw = execFileSync('python', ['-c', `import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGBA').transpose(Image.FLIP_TOP_BOTTOM);sys.stdout.buffer.write(i.width.to_bytes(4,'little')+i.height.to_bytes(4,'little')+i.tobytes())`, `${src}/${n}.webp`], { maxBuffer: 1 << 28 })
  const width = raw.readUInt32LE(0), height = raw.readUInt32LE(4), u = UASTC.has(n), srgb = n !== 'sky'
  const out = await encodeToKTX2(new Uint8Array(raw.subarray(8)), { ...(u ? { isUASTC: true, needSupercompression: true, uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: 1.2 } : { isUASTC: false, qualityLevel: 230, compressionLevel: 3 }), generateMipmap: srgb, isKTX2File: true, isSetKTX2SRGBTransferFunc: srgb, isPerceptual: srgb, imageDecoder: async (b) => ({ width, height, data: b }) })
  fs.writeFileSync(`public/tex/${n}.ktx2`, out); tot += out.length; console.log(n, u ? 'UASTC' : 'ETC1S', `${width}x${height}`, (out.length / 1024).toFixed(0) + ' KB', Date.now() - t + ' ms')
}
console.log('合計', (tot / 1048576).toFixed(2), 'MB')
