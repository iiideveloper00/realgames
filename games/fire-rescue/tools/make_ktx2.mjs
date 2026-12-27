// 貼圖壓成 KTX2：手機直接讀 ASTC／ETC2，顯示記憶體約剩四分之一以下。原圖放 art/tex（不進安裝檔），輸出 public/tex/*.ktx2。
//   python ../_shared/heavy.py -- node tools/make_ktx2.mjs [名稱…]     不給名稱＝全部；已經有而且比原圖新的跳過
// 顏色用 ETC1S（小），法線、招牌文字、火焰與有透明的用 UASTC（清楚）。先在這裡上下翻好：壓縮貼圖上傳時不能翻。
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { encodeToKTX2 } from 'ktx2-encoder'
/* 磨石子法線再壓緊一點 */ const tight = new Set(['terrazzo_n']); const S = 'art/tex', O = 'public/tex', want = process.argv.slice(2), sharp = new Set(['signs', 'signs2', 'signs3', 'shop', 'flame', 'puff', 'crack', 'skid', 'facade_e', 'shop_e']), linear = new Set(['flame', 'puff', 'crack', 'skid']), rough = new Set(['ground_n', 'concrete_n', 'asphalt_n', 'facade_tile_n', 'quilt_n', 'cardboard_n', 'char_n', 'plank_n', 'wood_floor_n', 'steel_n', 'turnout_n', 'fabric_n']); /* 又粗又暗的表面看不出差別：用小的 */
let n0 = 0, n1 = 0
for (const f of fs.readdirSync(S).filter((f) => f.endsWith('.webp'))) {
  const n = f.slice(0, -5), out = `${O}/${n}.ktx2`; if (want.length && !want.includes(n)) continue; if (!want.length && fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(`${S}/${f}`).mtimeMs) continue
  const t = Date.now(), raw = execFileSync('python', ['-c', `import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGBA').transpose(Image.FLIP_TOP_BOTTOM);sys.stdout.buffer.write(i.width.to_bytes(4,'little')+i.height.to_bytes(4,'little')+i.tobytes())`, `${S}/${f}`], { maxBuffer: 1 << 28 }), width = raw.readUInt32LE(0), height = raw.readUInt32LE(4)
  const nm = n.endsWith('_n'), lin = nm || linear.has(n), ua = (nm && !rough.has(n)) || sharp.has(n), mip = n !== 'flame'
  const b = await encodeToKTX2(new Uint8Array(raw.subarray(8)), { isKTX2File: true, generateMipmap: mip, isPerceptual: !lin, isSetKTX2SRGBTransferFunc: !lin, isNormalMap: false, ...(ua ? { isUASTC: true, needSupercompression: true, uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: tight.has(n) ? 5 : nm ? 1.5 : 0.75 } : { isUASTC: false, qualityLevel: nm || n.startsWith('p_') ? 255 : 200, compressionLevel: 2 }), imageDecoder: async (d) => ({ width, height, data: d }) })
  fs.writeFileSync(out, b); const w = fs.statSync(`${S}/${f}`).size; n0 += w; n1 += b.length; console.log(n, `${width}x${height}`, ua ? 'UASTC' : 'ETC1S', `${(w / 1024) | 0} → ${(b.length / 1024) | 0} KB`, Date.now() - t + ' ms')
}
console.log(`合計 ${(n0 / 1048576).toFixed(1)} → ${(n1 / 1048576).toFixed(1)} MB`)
