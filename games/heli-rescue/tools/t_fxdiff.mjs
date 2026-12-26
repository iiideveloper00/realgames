// 按下大鍵之後才編譯的著色器：名稱和它與最接近的舊版差在哪些設定（MS=任務序號，沒給就按大鍵；SEC=飛幾秒）
export default async ({ p, ev, wait }) => {
  const list = () => ev(() => Object.entries(__game.engine._compiledEffects).map(([k, e]) => [k.split('@')[0].slice(0, 60), String(e.defines ?? '')])); let a = await list(); console.log('載入後', a.length)
  const show = (b, t) => { const old = new Set(a.map((x) => x.join('|'))), n = b.filter((x) => !old.has(x.join('|'))); console.log(t + ' 新編 ' + n.length); for (const [k, d] of n.slice(0, 14)) { const D = new Set(d.split('\n')); let best = null, bs = 1e9; for (const [k2, d2] of a) if (k2 === k) { const E = new Set(d2.split('\n')), x = [...[...D].filter((q) => !E.has(q)).map((q) => '+' + q), ...[...E].filter((q) => !D.has(q)).map((q) => '-' + q)]; if (x.length < bs) { bs = x.length; best = x } } console.log('  ' + k + ' ' + (best ? best.slice(0, 16).join(' ').replace(/#define /g, '').slice(0, 420) : '（全新）')) } a = b }
  for (const m of (process.env.MS ?? 'go,3,6').split(',')) {
    await ev(async (m) => { if (m === 'go') { document.querySelector('.menu [data-a=go]').click(); while (__game.mode !== 'play' || document.querySelector('.fade.show')) await new Promise((r) => setTimeout(r, 30)) } else await __game.play(__game.missions()[+m]) }, m); show(await list(), m + ' 進場'); await wait(+(process.env.SEC ?? 7) * 1000); show(await list(), m + ' 飛行中')
  }
}
