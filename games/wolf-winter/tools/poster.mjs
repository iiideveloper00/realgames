// 載入畫面的底圖：把首頁實景拍成一張靜態圖（public/title0–3.webp：找回 0–3 個家人各一張）。改了首頁場景就重拍：python _shared/heavy.py -- node tools/poster.mjs
import { lab } from './lib.mjs'
import fs from 'node:fs'
const L = await lab(), pg = await L.open({ w: 1440, h: 600, dpr: 2 })
for (const n of [0, 1, 2, 3]) {
  const u = await pg.evaluate(async (n) => { const g = __game.g, S = __game.S; S.den = S.done = false; S.m = n > 2 ? 1 : 0; S.cp = n > 2 ? 0 : n; document.getElementById('ui').style.visibility = 'hidden'; g.setTier('high'); g.title(); for (let i = 0; i < 200; i++) await new Promise((r) => requestAnimationFrame(r)); g.env.t = 1; g.draw(1 / 60); g.draw(1 / 60); const c = document.getElementById('c'), o = document.createElement('canvas'); o.width = 1280; o.height = 533; g.draw(1 / 60); const x = o.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, 1280, 533); return o.toDataURL('image/webp', .6) }, n)
  const b = Buffer.from(u.split(',')[1], 'base64'); fs.writeFileSync(`public/title${n}.webp`, b); console.log(`public/title${n}.webp`, (b.length / 1024).toFixed(1), 'KB')
} await L.done()
