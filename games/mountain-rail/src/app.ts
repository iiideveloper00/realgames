/** 三維世界與主迴圈；由 main.ts 在首頁出現之後才載入 */
import { World, STEPS } from './world.ts'
import { type UI } from './ui.ts'
import { type Sound } from './audio.ts'
import { Game } from './game.ts'
import { MISSIONS } from './missions.ts'
import { wipe, type Save } from './save.ts'
import { timetable, addDay } from './daily.ts'
import { breathe } from './util.ts'
import { early } from './jobs.ts'
import { fit } from './creatures.ts'
export async function boot(ui: UI, au: Sound, s0: Save, q0: number, ctx: WebGL2RenderingContext | null, shown: (w: World) => string) {
const qs = new URLSearchParams(location.search)
const w = new World(document.getElementById('c') as HTMLCanvasElement, q0, ctx); w.auto = s0.set.q < 0 && !qs.has('q')
await w.build(p => ui.prog(p * .6)); (await early.folk).forEach((s, i) => fit('h' + i, s)); await w.light(); const g = new Game(w, ui, au); let last = performance.now(), hold = false; ui.prog(.62); await breathe(); await w.compile(); ui.prog(.7); g.tick(0); await w.first(p => ui.prog(.7 + p * .1))
{ const c = (window as unknown as { Capacitor?: { Plugins?: { App?: { addListener: (n: string, f: (e?: { isActive?: boolean }) => void) => void, exitApp: () => void } } } }).Capacitor?.Plugins?.App; c?.addListener('backButton', () => g.back()); g.onExit = () => c?.exitApp() }
addEventListener('resize', () => { w.resize(); if (hold) w.render(0) }); document.addEventListener('visibilitychange', () => { if (document.hidden) { g.pause(); au.suspend() } else { last = performance.now(); if (g.st !== 'pause') au.resume() } })
const K: Record<string, boolean> = {}; const lev = { reg: 0, brake: 0 }
addEventListener('keydown', e => {
  if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault(); if (e.repeat) return; K[e.code] = true; au.start(); const I = ui.inp
  switch (e.code) { case 'KeyW': lev.reg = 1; break; case 'KeyS': lev.reg = -1; break; case 'ArrowUp': lev.brake = 1; break; case 'ArrowDown': lev.brake = -1; break; case 'Space': I.whistle = 1; break; case 'KeyF': I.sand = true; break; case 'KeyV': I.inj = true; break; case 'KeyH': I.hand = true; break; case 'KeyC': g.coal(); break; case 'ArrowLeft': case 'KeyA': for (let i = 0; i < 4; i++) g.sawMove(-innerWidth); break; case 'ArrowRight': case 'KeyD': for (let i = 0; i < 4; i++) g.sawMove(innerWidth); break; case 'KeyR': if (g.st === 'drive') g.reverser(); break; case 'Digit1': g.camera(0); break; case 'Digit2': g.camera(1); break; case 'Digit3': g.camera(2); break; case 'Tab': g.camera(); break; case 'KeyM': if (document.getElementById('route')) g.resume(); else g.route(); break; case 'Escape': case 'KeyP': g.back(); break; case 'Enter': { const b = document.querySelector<HTMLElement>('#scr .hot, #scr .pl'); if (g.st !== 'drive') b?.click(); else g.ui.onAct() } }
})
addEventListener('keyup', e => { K[e.code] = false; const I = ui.inp; if (e.code === 'KeyW' && lev.reg > 0 || e.code === 'KeyS' && lev.reg < 0) lev.reg = 0; if (e.code === 'ArrowUp' && lev.brake > 0 || e.code === 'ArrowDown' && lev.brake < 0) lev.brake = 0; if (e.code === 'Space') I.whistle = 0; if (e.code === 'KeyF') I.sand = false; if (e.code === 'KeyV') I.inj = false; if (e.code === 'KeyH') I.hand = false })
w.gl.setAnimationLoop(() => {
  const n = performance.now(), raw = (n - last) / 1000; last = n; if (g.fast) return; const dt = Math.min(.05, raw); for (const k of ['reg', 'brake'] as const) if (lev[k]) { ui.inp[k] = Math.min(1, Math.max(0, ui.inp[k] + lev[k] * dt * .7)); ui.sync() }
  hold = g.st === 'pause'; if (hold) { if (w.dirty) w.render(0); return } if (g.mid) return; g.tick(dt); w.render(dt); if (!document.hidden && !g.busy) w.perf(raw)
})
const loadMs = performance.now()
Object.assign(window, { __game: {
  g, w, ui, au, MISSIONS, STEPS, loadMs, wipe, ready: true, info: () => g.info(), go: (i: number, step = 0) => { g.fast = true; g.start(MISSIONS[i], step); g.fast = false },
  /** 測試：直接開某種每日班次 */
  job: (id: string, mood = '', step = 0, look = '') => { let k = '2026-01-01'; for (let i = 0; i < 400; i++, k = addDay(k, 1)) { const m = timetable(k, 3).find(q => q.intro === 'd_' + id && (!mood || q.mood === mood)); if (m) { if (look) m.look = look as typeof m.look; g.fast = true; g.start(m, step); g.fast = false; return m.name + ' ' + m.mood } } return '沒有' },
  /** 快轉：只跑規則不畫圖 */
  run: (sec: number, until?: string) => { g.fast = true; let t = 0; const f = until ? new Function('g', 'return ' + until) as (x: Game) => boolean : null; while (t < sec) { g.tick(1 / 60); t += 1 / 60; if (f?.(g)) break } g.fast = false; w.cut(); for (let i = 0; i < 60; i++) w.env.update(Math.min(.25, t / 60), w.cam.position, w.look); return t },
} })
g.menu(shown(w)); const hot = g.warm(); void hot.then(() => { (window as unknown as { __game: { hotMs: number } }).__game.hotMs = performance.now() }); return g
}
