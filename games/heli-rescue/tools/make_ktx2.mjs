// 貼圖壓成 KTX2：手機上直接讀 ASTC／ETC2，顯示記憶體是原本的四分之一到八分之一。
// node tools/make_ktx2.mjs [名稱…]　原圖在 assets_src/tex/*.webp，輸出 public/tex/*.ktx2（已先上下翻好，壓縮貼圖上傳時不能翻）
// 半尺寸不另外存檔：載入時跳過第一層就是半尺寸
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'
const E = fs.existsSync('node_modules/ktx2-encoder') ? '../node_modules/ktx2-encoder/dist/node/index.js' : '../../ant-empire/node_modules/ktx2-encoder/dist/node/index.js', { encodeToKTX2 } = await import(E)
const SRC = 'assets_src/tex', all = fs.readdirSync(SRC).filter((f) => f.endsWith('.webp') && !/_h\.webp$|^(foam|puff)/.test(f)).map((f) => f.slice(0, -5)), L = process.argv.slice(2).length ? process.argv.slice(2) : all
let sum = 0
for (const n of L) {
  const t = Date.now(), raw = execFileSync('python', ['-c', `import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGBA').transpose(Image.FLIP_TOP_BOTTOM);sys.stdout.buffer.write(i.width.to_bytes(4,'little')+i.height.to_bytes(4,'little')+i.tobytes())`, `${SRC}/${n}.webp`], { maxBuffer: 1 << 28 })
  const width = raw.readUInt32LE(0), height = raw.readUInt32LE(4), nm = n.endsWith('_n'), data = n.endsWith('_r') || n.endsWith('_m'), sky = n.startsWith('sky'), hero = /^heli_[cn]$/.test(n)
  const u = nm || sky || hero // 法線、天空漸層、主角機身用品質高的 UASTC；其他底色與粗糙度用小一半的 ETC1S
  const out = await encodeToKTX2(new Uint8Array(raw.subarray(8)), { isUASTC: u, generateMipmap: !sky, needSupercompression: true, ...(u ? { uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: sky ? 2.2 : n === 'rock_n' ? 1.4 : nm ? 0.6 : 1 } : { qualityLevel: 230, compressionLevel: 3 }), isKTX2File: true, isNormalMap: nm && n !== 'valley_n' /* 藍色放的是岩石遮罩，不能當法線重新正規化 */, isSetKTX2SRGBTransferFunc: !nm && !data, isPerceptual: !nm && !data, imageDecoder: async (b) => ({ width, height, data: b }) })
  fs.writeFileSync(`public/tex/${n}.ktx2`, out); sum += out.length; console.log(n, `${width}x${height}`, u ? 'UASTC' : 'ETC1S', (out.length / 1024).toFixed(0) + ' KB', Date.now() - t + ' ms')
}
console.log('合計', (sum / 1048576).toFixed(2) + ' MB')
