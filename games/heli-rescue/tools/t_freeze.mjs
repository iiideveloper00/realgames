// 材質凍結有沒有讓畫面過時：同一瞬間各畫一張「凍住」和「全部重算」，逐點比較。換天候、熱像、座艙、閃電、塗裝之後都比
export default async ({ p, ev, wait }) => {
  const cmp = (n) => ev(async (n) => {
    const g = __game, s = g.scene, e = g.engine, cv = e.getRenderingCanvas(), P = s.materials.filter((m) => m.freeze && m.getClassName().startsWith('PBR')), fz = P.filter((m) => m.isFrozen).length, q = document.createElement('canvas'); q.width = 480; q.height = 270; const x = q.getContext('2d', { willReadFrequently: true }), L = [...e._activeRenderLoops]; e.stopRenderLoop(); s.particlesEnabled = false
    const shot = () => { s.render(); x.drawImage(cv, 0, 0, 480, 270); return x.getImageData(0, 0, 480, 270).data }; shot(); const a = shot(), a2 = shot(), was = P.filter((m) => m.isFrozen); for (const m of P) m.unfreeze(); s.resetCachedMaterial(); shot(); const b = shot(); for (const m of was) m.freeze(); s.particlesEnabled = true; for (const f of L) e.runRenderLoop(f)
    const d = (u, v) => { let mx = 0, sm = 0; for (let i = 0; i < u.length; i++) { if (i % 4 === 3) continue; const k = Math.abs(u[i] - v[i]); sm += k; if (k > mx) mx = k } return [mx, +(sm / u.length * 4 / 3).toFixed(3)] }; let lum = 0; for (let i = 0; i < a.length; i += 4) lum += a[i + 1]; return { n, 凍住: fz + '/' + P.length, 亮: +(lum / a.length * 4).toFixed(0), 自己比: d(a, a2), 重算比: d(a, b) }
  }, n).then((r) => { console.log(`${r.重算比[0] > Math.max(6, r.自己比[0] * 2) ? 'FAIL' : 'PASS'} ${r.n} 凍住 ${r.凍住} 亮度 ${r.亮} 同法重畫差 ${r.自己比} 解凍重算差 ${r.重算比}`) })
  const N = await ev(() => __game.missions().length); for (const i of [0, 2, 4, 5, ...(N > 7 ? [7, 9] : [])]) {
    await ev((i) => __game.play(__game.missions()[i]), i); await wait(3500); await cmp('m' + (i + 1) + ' 開場')
    if (i === 2) { await ev(() => __game.toggleIR()); await wait(900); await cmp('熱像開'); await ev(() => __game.toggleIR()); await wait(900); await cmp('熱像關'); await ev(() => __game.env.strike()); await wait(150); await cmp('閃電中'); await wait(2500); await cmp('閃電後') }
    if (i === 0) { await ev(() => __game.setView('cockpit')); await wait(600); await cmp('座艙'); await ev(() => __game.setView('chase')); await wait(600); await cmp('回機外') }
    if (i === 5) { await ev(() => __game.spotOn(!__game.light)); await wait(700); await cmp('燈切換') }
  }
}
