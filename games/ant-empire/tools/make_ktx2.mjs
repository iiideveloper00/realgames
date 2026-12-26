// 貼圖壓成 KTX2（UASTC）：手機上是 ASTC 4x4，顯示記憶體約為原本的四分之一。node tools/make_ktx2.mjs [名稱…]
// 先在這裡上下翻好（壓縮貼圖不能在上傳時翻），輸出 public/tex/*.ktx2，原本的 webp 移到 assets_src/tex/
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { encodeToKTX2 } from '../node_modules/ktx2-encoder/dist/node/index.js'
const NAMES = ['soil', 'sand', 'moss', 'rock', 'bark', 'soil_n', 'sand_n', 'moss_n', 'rock_n', 'bark_n', 'cookie', 'cookie_n', 'leaf', 'tile'], src = fs.existsSync('assets_src/tex') ? 'assets_src/tex' : 'public/tex'
for (const n of ['blade', 'pano']) if (fs.existsSync(`assets_src/tex/${n}.webp`)) fs.copyFileSync(`assets_src/tex/${n}.webp`, `public/tex/${n}.webp`) // 小張漸層圖不壓
for (const n of process.argv.slice(2).length ? process.argv.slice(2) : NAMES) {
  const t = Date.now(), raw = execFileSync('python', ['-c', `import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGBA').transpose(Image.FLIP_TOP_BOTTOM);sys.stdout.buffer.write(i.width.to_bytes(4,'little')+i.height.to_bytes(4,'little')+i.tobytes())`, `${src}/${n}.webp`], { maxBuffer: 1 << 28 })
  const width = raw.readUInt32LE(0), height = raw.readUInt32LE(4), nm = n.endsWith('_n')
  const out = await encodeToKTX2(new Uint8Array(raw.subarray(8)), { isUASTC: true, generateMipmap: true, needSupercompression: true, uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: nm ? 0.5 : 1, isKTX2File: true, isNormalMap: nm, isSetKTX2SRGBTransferFunc: !nm, isPerceptual: !nm, imageDecoder: async (b) => ({ width, height, data: b }) })
  fs.writeFileSync(`public/tex/${n}.ktx2`, out); console.log(n, `${width}x${height}`, (out.length / 1024).toFixed(0) + ' KB', Date.now() - t + ' ms')
}
