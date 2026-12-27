// 山谷場景檢查：WHAT=look（固定鏡頭看各處）、m8..m11（自動推進看關鍵畫面）、cost（各處的繪製數與三角形）
export default async ({ p, snap, ev, wait }) => {
  const S = (process.env.WHAT ?? 'look').split(','), T0 = Date.now(); await ev(() => { for (const m of ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10']) __save.done[m] = { stars: 3, best: 200 }; __save.saved = 90; __save.tips.flown = 1 })
  const cam = (P, T, fov = 0.9) => ev((P, T, fov) => { const g = __game, c = g.scene.activeCamera; g.engine.stopRenderLoop(); g.camera0 ??= g.camera; const a = g.valley.at(...P), b = g.valley.at(...T); g.camera = () => { c.position.copyFrom(a); c.setTarget(b); c.fov = fov; c.computeWorldMatrix() }; for (let i = 0; i < 45; i++) g.sim(1 / 30); g.scene.render(); g.scene.render(); const s = g.stats(); return `${s.draws} 次 ${(s.tris / 1e4).toFixed(1)} 萬` }, P, T, fov)
  const go = async (id) => { const t = await ev(async (id) => { const t = performance.now(); await __game.play(__game.missions().find((m) => m.id === id)); return Math.round(performance.now() - t) }, id); console.log(id, '進場', t, 'ms'); await wait(700) }
  if (S.includes('look')) {
    await go('m8'); await snap('v_m8'); const V = { 河口: [[60, 90, 980], [20, 10, 400]], 村子: [[70, 46, 440], [20, 0, 250]], 屋頂: [[20, 22, 300], [-30, 4, 262]], 橋: [[70, 34, 130], [50, 8, 40]], 峽谷: [[60, 60, 20], [10, 60, -150]], 岩棚: [[62, 54, -44], [90, 46, -18]], 壩: [[-20, 70, -300], [-10, 30, -440]], 營地: [[150, 50, 300], [205, 25, 250]], 高空: [[300, 420, 700], [0, 0, 0]] }
    await ev(() => __game.hud.root.classList.add('x')); let i = 0; for (const k in V) { console.log(k, await cam(...V[k])); await snap('v_look' + i++) }
  }
  for (const id of ['m8', 'm9', 'm10', 'm11']) if (S.includes(id)) { await go(id); await snap('v_' + id) }
  console.log(JSON.stringify(await ev(() => __game.stats())), ((Date.now() - T0) / 1000).toFixed(0) + 's')
}
