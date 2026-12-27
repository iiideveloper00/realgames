// 記憶體與節點分析：遊玩 SEC 秒，列出誰一直在要記憶體（每格幾 KB），再列場景節點有幾個、幾個沒凍結。AT=solar,drive
export default async ({ p, wait, log }) => {
  const c = await p.createCDPSession(), W = 915, H = 412, sec = Number(process.env.SEC ?? 8), T = (t, q) => c.send('Input.dispatchTouchEvent', { type: t, touchPoints: q ? [{ id: 1, x: q[0], y: q[1] }] : [] })
  await p.waitForFunction('document.querySelector("#boot").classList.contains("off")', { timeout: 90000 }); await wait(800)
  for (const at of (process.env.AT ?? 'solar,drive').split(',')) {
    await p.evaluate(at => { localStorage.removeItem('mars-base.v2'); __game.g.gov.auto = false; __game.jump(at) }, at); await wait(4500); for (let i = 0; i < 2; i++) await p.evaluate(() => { const g = __game.g; g.busy = 0; g.skip() }); await wait(500)
    const N = await p.evaluate(() => { const s = __game.w.scene, by = {}; let en = 0, act = 0, fz = 0; for (const m of s.meshes) { const e = m.isEnabled(), k = m.name.replace(/\d+$/, ''); const b = by[k] ??= [0, 0, 0]; b[0]++; if (e) { b[1]++; en++; if (!m.isWorldMatrixFrozen) b[2]++; else fz++ } } return { meshes: s.meshes.length, tn: s.transformNodes.length, en, fz, act: s.getActiveMeshes().length, by: Object.entries(by).sort((a, b) => b[1][1] - a[1][1]).slice(0, 60).map(([k, v]) => `${k} ${v.join('/')}`).join('、') } }); log(at, JSON.stringify(N))
    const f0 = await p.evaluate(() => { let n = 0; const f = () => { window.__n = ++n; requestAnimationFrame(f) }; requestAnimationFrame(f); return 0 }); void f0
    await c.send('HeapProfiler.enable'); await c.send('HeapProfiler.startSampling', { samplingInterval: 2048, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true })
    await T('touchStart', [W * .16, H * .72]); const e = Date.now() + sec * 1000; let i = 0; while (Date.now() < e) { const a = i++ * .35; await T('touchMove', [W * .16 + Math.sin(a) * 34, H * .72 - 34 - Math.cos(a * .6) * 14]); await wait(140) } await T('touchEnd')
    const { profile: P } = await c.send('HeapProfiler.stopSampling'), n = await p.evaluate(() => __n), S = new Map(); let tot = 0; const go = (d, path) => { const f = d.callFrame, nm = f.functionName || `?${f.lineNumber}`; tot += d.selfSize; if (d.selfSize) { const k = [nm, ...path.slice(0, 2)].join('<'); S.set(k, (S.get(k) ?? 0) + d.selfSize) } for (const q of d.children ?? []) go(q, [nm, ...path]) }; go(P.head, [])
    log(at, '每格配置', (tot / n / 1024).toFixed(1), 'KB', [...S].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([k, v]) => `\n   ${(v / n).toFixed(0)} B ${k}`).join(''))
  }
}
