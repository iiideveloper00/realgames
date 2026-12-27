// 樹葉、樹皮貼圖壓成 KTX2（UASTC）：手機上是 ASTC 4x4，顯示記憶體是原本的四分之一。node tools/make_ktx2.mjs
// 壓縮貼圖不能在上傳時翻，所以先在這裡上下翻好；原本的 webp 留在 public/tex 當備援（合計 150 KB）
// 編碼器用 螞蟻帝國 已經裝好的那一份（只讀），不在這裡再裝一次
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url'; import path from 'node:path'
const enc = process.env.KTX2_ENCODER || path.resolve('../ant-empire/node_modules/ktx2-encoder/dist/node/index.js'), { encodeToKTX2 } = await import(pathToFileURL(enc).href)
for (const n of ['spruce', 'twigs', 'grass', 'bark', 'birch']) {
  const raw = execFileSync('python', ['-c', `import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGBA').transpose(Image.FLIP_TOP_BOTTOM);sys.stdout.buffer.write(i.width.to_bytes(4,'little')+i.height.to_bytes(4,'little')+i.tobytes())`, `public/tex/${n}.webp`], { maxBuffer: 1 << 28 }), width = raw.readUInt32LE(0), height = raw.readUInt32LE(4)
  const out = await encodeToKTX2(new Uint8Array(raw.subarray(8)), { isUASTC: true, generateMipmap: true, needSupercompression: true, uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: .75, isKTX2File: true, isSetKTX2SRGBTransferFunc: true, isPerceptual: true, imageDecoder: async (b) => ({ width, height, data: b }) })
  fs.writeFileSync(`public/tex/${n}.ktx2`, out); console.log(n, `${width}x${height}`, (out.length / 1024).toFixed(0) + ' KB')
}
