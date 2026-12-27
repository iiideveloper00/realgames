// 每格送進引擎檢查、但其實沒畫的網格是哪些（AT=關,關）。數字大就值得先在 World.pick 挑掉
export default async ({ p, wait, log }) => {
  await p.waitForFunction('window.__game?.g.booted', { timeout: 60000 })
  for (const at of (process.env.AT ?? 'solar,gorge,stars2,free,launch').split(',')) {
    await p.evaluate(at => { __game.jump(at) }, at); await wait(2500); await p.waitForFunction(() => !__game.g.frozen, { timeout: 40000 }); for (let i = 0; i < 4; i++) { await p.evaluate(() => { const g = __game.g; g.busy = 0; g.skip() }); await wait(150) } await p.evaluate(at => { const g = __game.g; if (at === 'gorge' && g.mode === 'walk') g.enter() }, at); await wait(1500)
    log(at, await p.evaluate(() => { const s = __game.w.scene, L = s.getActiveMeshCandidates(), a = s.getActiveMeshes(), on = new Set(a.data.slice(0, a.length)), C = {}, top = m => { let q = m; while (q.parent) q = q.parent; return m.name.replace(/[\d_].*$/, '') + '<' + q.name }; for (let i = 0; i < L.length; i++) if (!on.has(L.data[i])) { const k = top(L.data[i]); C[k] = (C[k] ?? 0) + 1 } return JSON.stringify([L.length, a.length, Object.entries(C).sort((a, b) => b[1] - a[1]).map(x => x.join(' ')).join('、')]) }))
  }
}
