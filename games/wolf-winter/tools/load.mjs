// 慢網路載入：第一眼看到什麼、多久看到、有沒有全黑。DIST=資料夾 node tools/load.mjs [Mbps]
import { lab } from './lib.mjs'
const L = await lab(), mb = +(process.argv[2] || 8)
const pg0 = await L.open({ dpr: 1, tier: 'low' }), br = pg0.context().browser(); await pg0.context().close()
const ctx = await br.newContext({ viewport: { width: 915, height: 412 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), pg = await ctx.newPage(), c = await ctx.newCDPSession(pg); await c.send('Network.enable'); await c.send('Network.emulateNetworkConditions', { offline: false, latency: 60, downloadThroughput: mb * 125000, uploadThroughput: 1e6 })
L.bytes = 0; const t0 = Date.now(); void pg.goto(L.url).catch(() => 0); const seen = []; let last = ''; let n = 0
const dark = []   // 每張截圖的平均亮度：不該有全黑的一刻
const lum = async () => { const u = await pg.screenshot({ type: 'jpeg', quality: 40 }); return pg0b.evaluate(async (d) => { const m = await createImageBitmap(await (await fetch('data:image/jpeg;base64,' + d)).blob()), c = new OffscreenCanvas(32, 16), x = c.getContext('2d'); x.drawImage(m, 0, 0, 32, 16); const p = x.getImageData(0, 0, 32, 16).data; let s = 0; for (let i = 0; i < p.length; i += 4) s += (p[i] + p[i + 1] + p[i + 2]) / 3; return Math.round(s / 512) }, u.toString('base64')) }
const pg0b = await (await br.newContext()).newPage(); let done = 0
while (Date.now() - t0 < 90000) { const s = await pg.evaluate(() => { const b = document.querySelector('.boot'), t = document.querySelector('.panel.title.on [data-k=go]'); return b ? (b.classList.contains('out') ? '淡接到首頁' : '極光底圖＋播放鈕') : t ? '首頁' : '空白' }).catch(() => '還沒有頁面'); if (s !== last) { seen.push(((Date.now() - t0) / 1000).toFixed(1) + 's ' + s); last = s; if (n < 5 && s !== '還沒有頁面') await pg.screenshot({ path: `shots/load-${n++}.png` }) } if (s !== '還沒有頁面') dark.push([((Date.now() - t0) / 1000).toFixed(1), await lum()]); if (s === '首頁' && ++done > 3) break; await pg.waitForTimeout(40) }
console.log('最暗的一刻', JSON.stringify(dark.slice().sort((a, b) => a[1] - b[1]).slice(0, 3)), '最後', JSON.stringify(dark.at(-1)), '取樣', dark.length)
console.log(`${mb} Mbps 首載 ${(L.bytes / 1048576).toFixed(2)} MB｜` + seen.join('｜')); await L.done()
