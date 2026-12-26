const q = new URLSearchParams(location.search)
if (q.has('view')) import('./viewer').then((m) => m.viewer(q))
else if (q.has('world')) import('./worldview').then((m) => m.worldview(q))
else import('./game/game').then(async ({ Game }) => {
  const g = new Game(); await g.boot(document.getElementById('c') as HTMLCanvasElement, document.getElementById('ui')!)
  const { S, save } = await import('./core/save'); const { setView } = await import('./game/den'); const { bot, auto, until, outing } = await import('./dev/bot')
  // 除錯入口：跳關、設定狀態、讀統計、不畫面快轉
  ;(window as any).__game = { g, S, stats: () => g.stats(), jump: (m: number, cp = 0) => g.begin(m, cp), set: (o: Partial<Record<'warmth' | 'food' | 'sta' | 'hp', number>>) => Object.assign(g, o), wipe: () => { localStorage.clear(); location.reload() }, save,
    sim: (sec: number, dt = 1 / 30) => { for (let t = 0; t < sec; t += dt) g.step(dt); return { state: g.state, step: g.mission?.step } }, until: (m: number, cp: number, step: string, extra = 0) => until(g, m, cp, step, extra), auto: (m: number, cp = 0, lim = 400) => auto(g, m, cp, lim), trip: (ty: any, seed = 7, o: any = {}) => g.trip(outing(ty, seed, o), o.cp || 0), play: (T: any, lim = 500) => auto(g, 0, 0, lim, () => g.trip(T, 0)), run: (lim = 400) => auto(g, 0, 0, lim, async () => {}), autoTrip: (ty: any, seed = 7, o: any = {}, lim = 600) => auto(g, 0, 0, lim, () => g.trip(outing(ty, seed, o), o.cp || 0)), untilTrip: (ty: any, seed: number, o: any, step: string, extra = 0, lim = 400) => until(g, 0, 0, step, extra, lim, () => g.trip(outing(ty, seed, o), o.cp || 0)), view: setView, den: (sky?: string) => g.enterDen(sky), bot: (on = true) => { g.onDebug = on ? bot(g) : null; g.input.fake = on } }
  if (q.has('jump')) { const [m, cp] = q.get('jump')!.split('.'); void g.begin(+m, +(cp || 0)) } if (q.has('bot')) (window as any).__game.bot()
}).catch((e) => { console.error(e); const u = document.getElementById('ui')!; u.innerHTML = '<div class="panel on dim"><h2>這台裝置開不起來</h2></div>' })
