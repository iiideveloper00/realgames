// 貼圖壓成 KTX2（UASTC）：手機上直接變成 ASTC，顯示記憶體是原本的四分之一。原圖在 tex_src/，羽毛圖集由 src/birds/plumage.ts 現場畫。
// python ../_shared/heavy.py -- node tools/make_ktx2.mjs [名稱…]　中間檔在 art/ktx2/，全部齊了就打包成 public/tex/{ground,core,more}.bin 和 feathers.webp
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url'; import { build } from 'vite'
import { encodeToKTX2 } from 'ktx2-encoder'
const root = new URL('..', import.meta.url).pathname.slice(1), T = root + 'art/ktx2/', GROUND = ['rock', 'grass', 'canopy', 'scree', 'shingle', 'rock2'], CORE = ['spruce', 'leaves', 'clouds', 'water_n'], only = process.argv.slice(2); fs.mkdirSync(T, { recursive: true })
await build({ root, configFile: false, logLevel: 'error', build: { ssr: 'src/dev/coats.ts', outDir: 'art/coats', emptyOutDir: true, copyPublicDir: false, minify: false }, ssr: { noExternal: true } })
const { KINDS, coat } = await import(pathToFileURL(root + 'art/coats/coats.js').href)
const read = (f, flip, size) => { const b = execFileSync('python', ['-c', `import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGBA')
if sys.argv[2]=='1': i=i.transpose(Image.FLIP_TOP_BOTTOM)
n=int(sys.argv[3])
if n and i.width!=n: i=i.resize((n,n),Image.LANCZOS)
sys.stdout.buffer.write(i.width.to_bytes(4,'little')+i.height.to_bytes(4,'little')+i.tobytes())`, f, flip ? '1' : '0', String(size ?? 0)], { maxBuffer: 1 << 28 }); return { width: b.readUInt32LE(0), height: b.readUInt32LE(4), data: new Uint8Array(b.subarray(8)) } }
/** kind：c 顏色、n 法線、a 有透明的顏色 */
async function enc(name, img, kind, rdo) {
  if (only.length ? !only.includes(name) : fs.existsSync(T + name + '.ktx2')) return
  const t = Date.now(), { width, height, data } = img(); if (kind === 'c') for (let i = 3; i < data.length; i += 4) data[i] = 255
  const etc = kind === 'c'   // 地面顏色用 ETC1S：手機上只要半個位元組一個像素
  const out = await encodeToKTX2(data, { ...(etc ? { isUASTC: false, qualityLevel: 255, compressionLevel: 3 } : { isUASTC: true, needSupercompression: true, uastcLDRQualityLevel: 2, enableRDO: true, rdoQualityLevel: rdo }), generateMipmap: true, isKTX2File: true, isNormalMap: kind === 'n', isSetKTX2SRGBTransferFunc: false, isPerceptual: kind !== 'n', imageDecoder: async b => ({ width, height, data: b }) })
  fs.writeFileSync(T + name + '.ktx2', out); console.log(name, `${width}x${height}`, (out.length / 1024).toFixed(0) + ' KB', Date.now() - t + ' ms')
}
for (const n of GROUND) { await enc(n, () => read(`${root}tex_src/${n}.webp`), 'c', 1.4); await enc(n + '_n', () => read(`${root}tex_src/${n}_n.webp`), 'n', 1.1) }
for (const n of CORE) await enc(n, () => read(`${root}tex_src/${n}.webp`, true), n === 'water_n' ? 'n' : 'a', n === 'clouds' ? .8 : 1)
for (const k of KINDS) await enc('coat_' + k, () => { const c = coat(k); return { width: c.size, height: c.size, data: new Uint8Array(c.data) } }, 'a', k === 'falcon' ? .6 : 1)
for (const n of ['down', 'egg']) await enc(n, () => read(`${root}tex_src/${n}.png`, true), 'a', .8)
// 打包：[檔數 u32]［每檔長度 u32…］［檔案…（四位元組對齊）］
const pack = (out, L) => { const B = L.map(n => fs.readFileSync(T + n + '.ktx2')), H = Buffer.alloc(4 + 4 * L.length); H.writeUInt32LE(L.length, 0); B.forEach((b, i) => H.writeUInt32LE(b.length, 4 + 4 * i)); const P = [H]; for (const b of B) { P.push(b); if (b.length & 3) P.push(Buffer.alloc(4 - (b.length & 3))) } const r = Buffer.concat(P); fs.writeFileSync(`${root}public/tex/${out}.bin`, r); console.log(out, L.length, '張', (r.length / 1024).toFixed(0), 'KB') }
pack('ground', [...GROUND, ...GROUND.map(n => n + '_n')]); pack('core', [...CORE, 'coat_falcon', 'coat_gull', 'coat_pigeon']); pack('more', [...KINDS.slice(3).map(k => 'coat_' + k), 'down', 'egg'])
// 收藏頁和巢邊的羽毛：每種鳥六根，直的排成一列
{ const L = KINDS.map(coat), W = 64, H = 512, A = Buffer.alloc(W * 6 * L.length * H * 4); L.forEach(({ size: S, data: d }, k) => { const w = S / 8, f = S / H; for (let c = 0; c < 6; c++) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const o = (y * W * 6 * L.length + (k * 6 + c) * W + x) * 4; let r = [0, 0, 0, 0], n = 0; for (let j = 0; j < f; j++) for (let i = 0; i < f; i++) { const q = ((S - 1 - y * f - j) * S + c * w + x * f + i) * 4; for (let z = 0; z < 4; z++) r[z] += d[q + z]; n++ } for (let z = 0; z < 4; z++) A[o + z] = r[z] / n } })
  fs.writeFileSync(T + 'feathers.raw', A); execFileSync('python', ['-c', `import sys;from PIL import Image;Image.frombytes('RGBA',(int(sys.argv[2]),512),open(sys.argv[1],'rb').read()).save(sys.argv[3],quality=84,method=6)`, T + 'feathers.raw', String(W * 6 * L.length), root + 'public/tex/feathers.webp']); console.log('feathers.webp', (fs.statSync(root + 'public/tex/feathers.webp').size / 1024).toFixed(0), 'KB') }
fs.rmSync(root + 'art/coats', { recursive: true, force: true })
