// 整段遊玩裡有沒有繪製被 WebGL 拒絕（例如燈變了、著色器還是舊的）：每次繪製後都查錯誤
export default async ({ ev, wait }) => {
  await ev(() => { const g = __game, gl = g.engine._gl; window.BAD = {}; window.NOW = '標題'; for (const k of ['drawElements', 'drawElementsInstanced', 'drawArrays', 'drawArraysInstanced']) { const f = gl[k]; gl[k] = function (...a) { while (gl.getError()); f.apply(gl, a); if (gl.getError()) { const n = NOW + '｜' + (g.scene.getCachedMaterial?.()?.name ?? '?') + '｜凍住 ' + g.cold + '｜黑幕中 ' + g.blind; BAD[n] = (BAD[n] ?? 0) + 1 } } } })
  const go = async (n, f, ms, ...a) => { await ev((n) => (NOW = n), n); await ev(f, ...a); await wait(ms) }, N = await ev(() => __game.missions().length)
  await wait(800); for (const i of [0, 2, 1, 4, 5, ...(N > 7 ? [7, 8, 9, 10] : [])]) { await go('m' + (i + 1), (i) => __game.play(__game.missions()[i]), 2600, i); if (i === 2) { await go('熱像', () => __game.toggleIR(), 900); await go('熱像關', () => __game.toggleIR(), 900); await go('閃電', () => __game.env.strike(), 1500) } if (i === 1) { await go('座艙', () => __game.setView('cockpit'), 700); await go('機外', () => __game.setView('chase'), 700) } }
  const B = await ev(() => BAD); console.log((Object.keys(B).length ? 'FAIL ' : 'PASS ') + '被拒絕的繪製 ' + JSON.stringify(B))
}
