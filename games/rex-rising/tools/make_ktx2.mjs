// 貼圖壓成 KTX2（ETC1S）：手機上顏色每像素 4 位元、法線與透明貼圖 8 位元，原本是 32 位元。
// 法線（dino/*_n、地面 *_n）拆成兩片：RGB 片存 nx、透明片存 ny，兩片各自是灰階，比三色一起壓準得多；
//   第三個值（恐龍＝粗糙度、地面＝高低）藏在藍減紅裡：B = nx + (值 - 中心) × 倍率。著色器用 texNrm() 還原。
// node tools/make_ktx2.mjs [名稱…]；原圖放在 art/tex_src，輸出到 public/dino、public/tex。小圖（腳印、煙）維持 webp
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads'
const D = fs.readdirSync('art/tex_src/dino').filter((f) => f.endsWith('_c.webp')).map((f) => f.slice(0, -7)), G = ['litter', 'moss', 'mud', 'rock']
const ALL = [...D.flatMap((n) => [`dino/${n}_c`, `dino/${n}_n`]), ...G.flatMap((n) => [`tex/${n}_c`, `tex/${n}_n`]), 'tex/bark_c', 'tex/bark_n', 'tex/water_n', 'tex/plants']
if (isMainThread) { const L = process.argv.slice(2).length ? process.argv.slice(2) : ALL; let i = 0, tot = 0; await Promise.all([0, 1, 2].map(async () => { while (i < L.length) { const n = L[i++], [m, z] = await new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: n, stdout: true }); w.on('message', ok); w.on('error', no) }); console.log(m); tot += z } })); console.log('合計', (tot / 1048576).toFixed(2), 'MB') }
else {
  const n = workerData, t = Date.now(), nm = n.endsWith('_n'), two = nm && (n.startsWith('dino/') || G.some((g) => n === `tex/${g}_n`)), ua = n === 'tex/plants' || nm && !two
  const raw = execFileSync('python', ['-c', `import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGBA');i=i if i.width<=1536 else i.resize((1536,1536),Image.LANCZOS);sys.stdout.buffer.write(i.width.to_bytes(4,'little')+i.height.to_bytes(4,'little')+i.tobytes())`, `art/tex_src/${n}.webp`], { maxBuffer: 1 << 28 }), w = raw.readUInt32LE(0), h = raw.readUInt32LE(4), px = new Uint8Array(raw.subarray(8))
  if (two) { const c = n.startsWith('dino/') ? 178 : 128, k = n.startsWith('dino/') ? 1 : 0.5; for (let i = 0; i < px.length; i += 4) { const x = px[i], y = px[i + 1], b = px[i + 2]; px[i] = px[i + 1] = x; px[i + 2] = Math.max(0, Math.min(255, Math.round(x + (b - c) * k))); px[i + 3] = y } }
  const B = await (await import('../node_modules/ktx2-encoder/dist/basis/basis_encoder.js')).default(); B.initializeBasis(); const e = new B.BasisEncoder()
  e.setUASTC(ua); e.setCreateKTX2File(true); e.setMipGen(true); e.setPerceptual(!nm); (e.setKTX2AndBasisSRGBTransferFunc ?? e.setKTX2SRGBTransferFunc).call(e, !nm); e.setMipSRGB?.(!nm); e.setTexType(0)
  if (ua) { e.setKTX2UASTCSupercompression(true); e.setPackUASTCFlags(2); e.setRDOUASTC(true); e.setRDOUASTCQualityScalar(n === 'tex/plants' ? 0.8 : 1.4) } else { e.setQualityLevel(two ? 255 : 235); (e.setETC1SCompressionLevel ?? e.setCompressionLevel).call(e, 3) }
  e.setSliceSourceImage(0, px, w, h, 0); const out = new Uint8Array(w * h * 6 + 65536), z = e.encode(out); if (!z) throw new Error(n); fs.writeFileSync(`public/${n}.ktx2`, out.subarray(0, z)); parentPort.postMessage([`${n} ${w}x${h} ${(z / 1024).toFixed(0)} KB（原 ${(fs.statSync(`art/tex_src/${n}.webp`).size / 1024).toFixed(0)} KB）${Date.now() - t} ms`, z])
}
