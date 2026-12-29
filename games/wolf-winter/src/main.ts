const q = new URLSearchParams(location.search), LAB = import.meta.env.DEV || import.meta.env.MODE === 'lab'   // 看模型、看場景的頁面只在開發與 --mode lab 的建置裡有
if (LAB && q.has('view')) import('./viewer').then((m) => m.viewer(q))
else if (LAB && q.has('world')) import('./worldview').then((m) => m.worldview(q))
else import('./game/game').then(async ({ Game }) => {
  const g = new Game(); await g.boot(document.getElementById('c') as HTMLCanvasElement, document.getElementById('ui')!)
  const { S, save, saveKey, sandbox, wipe, reset } = await import('./core/save'); const { setView } = await import('./game/den'), dev = () => import('./dev/bot')   // 試玩機器人不在一般開機裡載入，下指令才去抓
  // 除錯入口：跳關、設定狀態、讀統計、不畫面快轉
  const at = async (ty: any, seed: number, o: any) => { const T = (await dev()).outing(ty, seed, o); return () => g.trip(T, o.cp || 0) }
  const dbg = { g, S,
    fresh: () => { sandbox(); reset();g.title();g.titlePanel() },
    raven: (point: 'start' | 'bear' | 'food' | 'final' = 'start') => g.ravenScene(point),
    roundup: (chapter: 15 | 16 = 15, point: 'start' | 'gust' | 'final' = 'start') => g.roundupScene(chapter, point),
    slope: (chapter: 13 | 14 = 13, point: 'start' | 'rescue' | 'final' | 'howl' = 'start') => g.slopeScene(chapter, point),
    stats: () => g.stats(), jump: (m: number, cp = 0) => g.begin(m, cp), set: (o: Partial<Record<'warmth' | 'food' | 'sta' | 'hp', number>>) => Object.assign(g, o), wipe: () => { wipe(); location.reload() }, save, /** 現在寫到哪一份 */ key: saveKey,
    sim: (sec: number, dt = 1 / 30) => { for (let t = 0; t < sec; t += dt) g.step(dt); return { state: g.state, step: g.mission?.step } }, view: setView, den: (sky?: string) => g.enterDen(sky),
    until: async (m: number, cp: number, step: string, extra = 0) => (await dev()).until(g, m, cp, step, extra), auto: async (m: number, cp = 0, lim = 400) => (await dev()).auto(g, m, cp, lim), run: async (lim = 400) => (await dev()).auto(g, 0, 0, lim, async () => {}), play: async (T: any, lim = 500) => (await dev()).auto(g, 0, 0, lim, () => g.trip(T, 0)),
    trip: async (ty: any, seed = 7, o: any = {}) => (await at(ty, seed, o))(), autoTrip: async (ty: any, seed = 7, o: any = {}, lim = 600) => { const go = await at(ty, seed, o); return (await dev()).auto(g, 0, 0, lim, go) }, untilTrip: async (ty: any, seed: number, o: any, step: string, extra = 0, lim = 400) => { const go = await at(ty, seed, o); return (await dev()).until(g, 0, 0, step, extra, lim, go) },
    bot: async (on = true) => { g.onDebug = on ? (await dev()).bot(g) : null; g.input.fake = on },
    /** 測試用：機器人只出主意，手由外面真的去按 */ mind: async () => { const { bot } = await dev(), I: any = { mx: 0, my: 0, mag: 0, pressed: new Set<string>(), scent: false, order: null }, h = Object.create(g, { input: { value: I }, lastOrder: { value: null, writable: true } }), f = bot(h); return (dt: number) => { I.pressed.clear(); I.order = null; f(dt); const cam = Object.hasOwn(h, 'camYaw') ? h.camYaw - g.camYaw : 0; delete h.camYaw; return { cam: Math.atan2(Math.sin(cam), Math.cos(cam)), mx: I.mx, my: I.my, mag: I.mag, tap: [...I.pressed], scent: I.scent, order: I.order, turn: I.turn } } } }
  ;Object.defineProperty(window, '__game', { configurable: true, get: () => (sandbox(), dbg) })   // 一碰到測試入口，這個分頁就換成另一份存檔：跳關、清除、機器人都動不到玩家的進度
  if (import.meta.env.DEV) { if (q.has('jump') || q.has('bot')) sandbox(); if (q.has('jump')) { const [m, cp] = q.get('jump')!.split('.'); void g.begin(+m, +(cp || 0)) } if (q.has('bot')) void dbg.bot() }
}).catch((e) => { console.error(e); document.querySelector('.boot')?.remove(); const u = document.getElementById('ui')!; u.innerHTML = '<div class="panel on dim"><h2>沒有開成功</h2><button class="btn main">再試一次</button></div>'; u.querySelector('button')!.addEventListener('click', () => location.reload()) })
