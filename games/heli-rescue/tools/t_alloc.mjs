// 每格配置了多少記憶體、是誰配的：要用沒壓縮的版本（batch.sh prof）。MS=任務編號 SEC=秒數
export default async ({ p, ev, wait }) => {
  const c = await p.createCDPSession(), ms = (process.env.MS ?? '0,2').split(',').map(Number)
  for (const i of ms) { await ev((i) => __game.play(__game.missions()[i], true), i); await wait(1500); if (process.env.HOIST) await ev(() => { const g = __game; g.hoist(); g.winch.setOut(true, g.hoistW); g.setView('hoist') }); await wait(500)
    const n0 = await ev(() => { window.FN = 0; const s = __game.sim.bind(__game); if (!window.FS) { window.FS = s; __game.sim = (d) => { FN++; FS(d) } } return 0 }); void n0
    await c.send('HeapProfiler.startSampling', { samplingInterval: 2048, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true }); await wait((+process.env.SEC || 6) * 1000); const { profile } = await c.send('HeapProfiler.stopSampling'), n = await ev(() => FN), M = new Map()
    let tot = 0; const walk = (q) => { const s = q.selfSize; tot += s; if (s) { const k = q.callFrame.functionName + ' ' + q.callFrame.url.split('/').pop() + ':' + q.callFrame.lineNumber; M.set(k, (M.get(k) ?? 0) + s) } q.children.forEach(walk) }; walk(profile.head)
    console.log(`任務${i} 每格 ${(tot / n / 1024).toFixed(1)} KB（${n} 格）`); for (const [k, v] of [...M].sort((a, b) => b[1] - a[1]).slice(0, 26)) console.log('  ', (v / n / 1024).toFixed(2).padStart(6), 'KB', k) }
}
