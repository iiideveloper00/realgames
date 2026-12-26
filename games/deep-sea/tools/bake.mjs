// 烘焙：地形高度網格（public/bake/h.bin）和兩張海圖底圖（public/img/map0、map1.webp）。改了 src/height.ts 或地標座標就重跑：node tools/bake.mjs
import { createServer } from 'vite'
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const v = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
try {
  const H = await v.ssrLoadModule('/src/height.ts'), t = Date.now(), a = H.bakeGrid(); mkdirSync('public/bake', { recursive: true }); mkdirSync('.tmp', { recursive: true }); writeFileSync('public/bake/h.bin', Buffer.from(a.buffer)); console.log('高度', a.length, '點', a.byteLength, 'B', Date.now() - t, 'ms'); H.loadGrid(a.buffer)
  let e = 0, n = 0; for (let i = 0; i < 20000; i++) { const x = -160 + Math.random() * 320, z = -640 + Math.random() * 690, d = Math.abs(H.height(x, z) - H.heightExact(x, z)); e = Math.max(e, d); n += d } console.log('查表與公式的差：平均', (n / 20000).toFixed(3), '最大', e.toFixed(2))
  const W = await v.ssrLoadModule('/src/world.ts'); for (const [i, q] of [.55, .8, 1].entries()) { const f = W.packFlora(q); writeFileSync(`public/bake/f${i}.bin`, Buffer.from(f.buffer)); console.log('植物', i, Array.from(f.slice(1, 9)).join(' '), f.byteLength, 'B') }
  const M = await v.ssrLoadModule('/src/map.ts'); for (const [i, r] of M.REGS.entries()) { const p = M.paintReg(r); writeFileSync(`.tmp/map${i}.rgb`, Buffer.from(p.d.buffer)); execFileSync('python', ['-c', `from PIL import Image;Image.frombytes('RGB',(${p.w},${p.h}),open('.tmp/map${i}.rgb','rb').read()).save('public/img/map${i}.webp',quality=82,method=6)`]); rmSync(`.tmp/map${i}.rgb`); console.log('海圖', i, p.w, p.h) }
} finally { await v.close() }
