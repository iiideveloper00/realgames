// 找出開場那幾格為什麼慢：不截圖，記每一格的時間、長動畫格（誰花的）、長工作；load＝載入中就按，late＝載入好 1.8 秒才按
import { lab, sleep } from './lab.mjs'
import fs from 'node:fs'
const DIR = process.env.DIR ?? 'dist', runs = (process.argv[2] ?? 'late4,load4,late1,load1,late4s').split(','), N = +(process.argv[3] ?? 2)
for (const r of runs) for (let k = 0; k < N; k++) {
  const L = await lab({ dpr: 1.5, dir: DIR }), { pg, cdp } = L, cpu = r.includes('4') ? 4 : 1, shot = r.endsWith('s')
  await pg.evaluateOnNewDocument(() => { const F = (window.__T = { f: [], long: [], loaf: [], mark: [] }); let l = 0; const f = (t) => { if (l && t - l > 45) F.f.push([Math.round(l), Math.round(t - l), window.__game?.g ? [window.__game.g.mode, window.__game.g.mission?.id, window.__game.g.step].join('/') : '']); l = t; requestAnimationFrame(f) }; requestAnimationFrame(f)
    new PerformanceObserver((x) => x.getEntries().forEach((e) => F.loaf.push([Math.round(e.startTime), Math.round(e.duration), Math.round(e.renderStart - e.startTime), e.scripts.map((s) => [s.invoker, s.sourceFunctionName, Math.round(s.duration), 'l' + Math.round(s.forcedStyleAndLayoutDuration)].join(':')).join(' | ')]))).observe({ type: 'long-animation-frame', buffered: true })
    document.addEventListener('click', () => F.mark.push(['按', Math.round(performance.now())]), true) })
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu })
  const tr = process.env.TRACE; if (tr) await pg.tracing.start({ path: `artifacts/tmp/trace_${r}_${k}.json`, categories: ['gpu', 'toplevel', 'gpu.angle', 'devtools.timeline', 'disabled-by-default-gpu.service', 'cc', 'viz', 'media', 'webaudio'] })
  await pg.goto(L.url, { waitUntil: 'domcontentloaded' }); await pg.waitForSelector('.go')
  if (r.startsWith('load')) await sleep(300); else { await pg.waitForFunction(() => window.__game?.g.ready); await sleep(1800) }
  if (shot) await pg.screenshot({ type: 'jpeg', quality: 60 })
  await pg.tap('.title .go'); await pg.waitForFunction(() => window.__game?.g.mode === 'play', { timeout: 30000 }); const t0 = await pg.evaluate(() => Math.round(performance.now())); await sleep(1300); if (shot) await pg.screenshot({ type: 'jpeg', quality: 60 }); await sleep(3700)
  if (r.startsWith('kid')) { // 左手亂推、右手亂按 40 秒（真的雙指），看玩的途中有沒有停頓
    const P = new Map(), S = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([id, x, y]) => ({ id, x, y })) }), all = () => [...P].map(([i, q]) => [i, ...q]), e = Date.now() + 40000; P.set(1, [146, 297]); await S('touchStart', all()); let i = 0
    while (Date.now() < e) { P.set(1, [146 + Math.sin(i * 0.35) * 34, 267 - Math.cos(i * 0.21) * 18]); await S('touchMove', all()); if (i % 9 === 4) { const q = await pg.evaluate(() => { const b = [...document.querySelectorAll('#ui button')].map((e) => [e, e.getBoundingClientRect()]).filter(([e, b]) => b.width > 30 && b.x > innerWidth * 0.55 && b.y > innerHeight * 0.35 && e.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2))).sort((a, c) => c[1].width * c[1].height - a[1].width * a[1].height)[0]?.[1]; return b ? [b.x + b.width / 2, b.y + b.height / 2] : null }); if (q) { P.set(2, q); await S('touchStart', all()); await sleep(i % 27 === 4 ? 900 : 110); P.delete(2); await S('touchEnd', [[2, ...q]]) } } await sleep(140); i++ } await S('touchEnd', all()) }
  if (tr) await pg.tracing.stop()
  const T = await pg.evaluate(() => window.__T), a = T.mark[0]?.[1] ?? 0
  console.log(`== ${r} #${k + 1} 按 ${a} 開玩 ${t0} | 按之後慢格 ${T.f.filter((x) => x[0] + x[1] > a).map((x) => `@${x[0] - a}+${x[1]}${x[1] > 90 ? '(' + x[2] + ')' : ''}`).join(' ') || '無'}`); for (const x of T.loaf.filter((x) => x[0] + x[1] > a - 20).slice(0, 6)) console.log('   長格', x[0] - a, x[1], '算到', x[2], x[3].slice(0, 300)); await L.close()
}
