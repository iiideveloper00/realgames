// 貼圖壓成 KTX2（UASTC＋RDO）：手機上變成 ASTC 4x4，顯示記憶體是原本的四分之一。
// node tools/make_ktx2.mjs [名稱…]　原圖放 tools/tex/*.webp，輸出 public/tex/*.ktx2；要翻面的先在這裡翻好
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { encodeToKTX2 } from 'ktx2-encoder';
const PY = `
import sys, numpy as np
from PIL import Image
src, y, w, h, size, flip, mix = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), sys.argv[6] == '1', sys.argv[7]
def cut(p, y, w, h):
    i = Image.open('tools/tex/' + p + '.webp').convert('RGBA'); i = i.crop((0, y * h, w, y * h + h)) if h else i; return i.resize((size, size), Image.LANCZOS) if size else i
if mix == 'dirt_a':   # 鬆土：兩層地面相加再提亮，跟原本開場時算的一樣
    a, b = [np.asarray(cut('ground_a', k, 1024, 1024)).astype(float)[..., :3] for k in (1, 2)]; o = np.minimum(255, ((a + b) / 510) ** 1.12 * 335); i = Image.fromarray(np.dstack([o, np.full(o.shape[:2], 255)]).astype('uint8'), 'RGBA')
elif mix == 'dirt_n':
    n = np.asarray(cut('ground_n', 2, 512, 512)).astype(float); x = n[..., 0] / 127.5 - 1; yy = n[..., 1] / 127.5 - 1; n[..., 2] = 127.5 + 127.5 * np.sqrt(np.maximum(0, 1 - x * x - yy * yy)); i = Image.fromarray(n.astype('uint8'), 'RGBA')
else: i = cut(src, y, w, h)
if mix[:3] == 'sky':   # 天空：35 度以下原尺寸，頭頂那一大片很少看到，直向壓扁（天空球的貼圖座標跟著改）
    W, H = i.size; f = int(mix[3:]); K, T = 440, 200; o = Image.new('RGBA', (W // f, (K + T) // f)); o.paste(i.crop((0, 0, W, H - K)).resize((W // f, T // f), Image.LANCZOS), (0, 0)); o.paste(i.crop((0, H - K, W, H)).resize((W // f, K // f), Image.LANCZOS), (0, T // f)); i = o
if flip: i = i.transpose(Image.FLIP_TOP_BOTTOM)
sys.stdout.buffer.write(i.width.to_bytes(4, 'little') + i.height.to_bytes(4, 'little') + i.tobytes())`;
const J = {}; for (let i = 0; i < 4; i++) { J['ga' + i] = ['ground_a', i, 1024, 1024, 0, 0, '', i === 1 ? 3 : 0]; /* rdo 0＝ETC1S：草、碎石、路面離鏡頭遠，看不出差別，省 3 MB；ga1 是挖土時貼著鏡頭的泥土，維持 UASTC */ J['gn' + i] = ['ground_n', i, 512, 512, 0, 0, '', .6, 1]; }
for (const n of ['clear', 'gold', 'storm']) J['sky_' + n] = ['sky_' + n, 0, 0, 0, 0, 1, n === 'storm' ? 'sky2' : 'sky1', 2];
J.cards = ['cards', 0, 0, 0, 0, 1, '', .8]; J.facade = ['facade', 0, 0, 0, 0, 1, '', .8]; J.dirt_a = ['', 0, 0, 0, 512, 0, 'dirt_a', 1]; J.dirt_n = ['', 0, 0, 0, 512, 0, 'dirt_n', .6, 1];
let sum = 0; for (const n of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(J)) {
  const t = Date.now(), [src, y, w, h, size, flip, mix, rdo, nm] = J[n], raw = execFileSync('python', ['-X', 'utf8', '-c', PY, src, y, w, h, size, flip, mix].map(String), { maxBuffer: 1 << 28 }), width = raw.readUInt32LE(0), height = raw.readUInt32LE(4);
  const out = await encodeToKTX2(new Uint8Array(raw.subarray(8)), !rdo ? { isUASTC: false, generateMipmap: true, qualityLevel: 255, compressionLevel: 2, isKTX2File: true, isSetKTX2SRGBTransferFunc: true, isPerceptual: true, imageDecoder: async b => ({ width, height, data: b }) } : { isUASTC: true, generateMipmap: true, needSupercompression: true, uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: rdo, isKTX2File: true, isNormalMap: !!nm, isSetKTX2SRGBTransferFunc: !nm, isPerceptual: !nm, imageDecoder: async b => ({ width, height, data: b }) });
  fs.writeFileSync(`public/tex/${n}.ktx2`, out); sum += out.length; console.log(n, `${width}x${height}`, (out.length / 1024).toFixed(0) + ' KB', ((Date.now() - t) / 1000).toFixed(1) + ' s');
}
console.log('合計', (sum / 1048576).toFixed(2), 'MB');
