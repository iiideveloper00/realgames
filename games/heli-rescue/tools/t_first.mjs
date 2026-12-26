// 第一次玩：從標題按下大鍵，黑幕拉開後每一格有沒有東西還沒編譯好（畫面會缺一塊）。印出每格缺的材質與它的燈光設定；截圖 f_open
export default async ({ p, ev, snap, wait }) => {
  await ev(() => {
    const g = __game, s = g.scene, F = (window.F = []); window.t0 = 0
    s.onAfterRenderObservable.add(() => { const f = document.querySelector('.fade'), a = +getComputedStyle(f).opacity; if (!window.t0 || a > 0.95 || F.length > 400) return; const bad = {}
      for (const m of s.meshes) { if (!m.isEnabled() || !m.isVisible || !m.subMeshes || !m.material) continue; for (const q of m.subMeshes) { const M = q.getMaterial(); if (M && !(q.effect && q.effect.isReady())) (bad[M.name] ??= []).push(m.name) } }
      F.push({ t: Math.round(performance.now() - window.t0), a: +a.toFixed(2), n: Object.values(bad).reduce((x, y) => x + y.length, 0), bad: Object.entries(bad).map(([k, v]) => k + '×' + v.length + (s.activeCamera.isInFrustum && v.some((n) => { const q = s.getMeshByName(n); return q && q.isInFrustum(s.frustumPlanes) }) ? '看得到' : '')).slice(0, 14) }) })
    window.t0 = performance.now(); document.querySelector('.menu [data-a=go]').click()
  })
  await p.waitForFunction(() => window.F.length > 2, { timeout: 60000 }); await snap('f_open'); await wait(1500); await snap('f_open2')
  const R = await ev(() => { const L = []; let k = ''; for (const f of F) { const q = f.bad.join('、'); if (q !== k) { k = q; L.push(f) } } return { frames: F.length, first: F[0]?.t, L: L.slice(0, 12), lights: __game.scene.lights.map((l) => [l.name, l.isEnabled(), +l.intensity.toFixed(2), l.shadowEnabled]) } })
  console.log(JSON.stringify(R)); console.log(R.L.every((f) => !f.bad.some((b) => /看得到/.test(b))) ? 'OK   黑幕拉開時該畫的都畫了' : 'FAIL 黑幕拉開時還缺東西')
}
