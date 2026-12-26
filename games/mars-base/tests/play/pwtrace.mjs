// 打開電力頁那一格花在哪：錄瀏覽器的時間紀錄，列出各程序最長的工作
export default async ({ p, shot, wait, log }) => {
  await p.waitForFunction('window.__game && document.querySelector("#boot").classList.contains("off")', { timeout: 90000 }); const c = await p.createCDPSession(), cpu = Number(process.env.CPU ?? 1)
  for (const n of ['第一次', '第二次']) {
    await p.evaluate(() => { document.querySelector('#title')?.remove(); __game.jump('decide'); const g = __game.g; for (let i = 0; i < 3; i++) { g.busy = 0; g.skip() } g.w.atmo.storm = .5 }); if (cpu > 1) await c.send('Emulation.setCPUThrottlingRate', { rate: cpu }); await wait(3000);
    const ev = []; const on = e => ev.push(...e.value); c.on('Tracing.dataCollected', on); await c.send('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'cc', 'gpu', 'viz', 'toplevel', 'skia', 'disabled-by-default-skia.gpu'] } }); await wait(300)
    const r = await p.evaluate(async () => { const g = __game.g, D = []; let l = performance.now(), n = 0, js = 0; await new Promise(r => { const f = t => { D.push(Math.round(t - l)); l = t; if (n++ === 12) { const a = performance.now(); g.openPower(); js = performance.now() - a } n > 50 ? r() : requestAnimationFrame(f) }; requestAnimationFrame(f) }); return { js: +js.toFixed(1), D: D.slice(8, 34).join(' ') } })
    const done = new Promise(r => c.once('Tracing.tracingComplete', r)); await c.send('Tracing.end'); await done; c.off('Tracing.dataCollected', on); const P = {}; for (const e of ev) if (e.name === 'process_name') P[e.pid] = e.args.name; const big = {}; for (const e of ev) if (e.dur > 6000) { const k = `${P[e.pid] ?? e.pid} ${e.name}`; big[k] = Math.max(big[k] ?? 0, e.dur / 1000) }
    log(n, JSON.stringify(r)); log('  ', Object.entries(big).sort((a, b) => b[1] - a[1]).slice(0, 24).map(([k, v]) => `${k} ${v.toFixed(0)}`).join(' | ')); await p.evaluate(() => { document.querySelector('#pk').click() }); await wait(500)
  }
}
