import './ui/style.css'
import { Game } from './game/game'
import { makeDay } from './game/daily'
import { migrate } from './save'
import { ALBUM } from './game/growth'
import { Panels } from './ui/panels'
import { I } from './ui/icons'

// 一打開就是首頁：靜態圖先鋪著、播放鈕馬上能按，真正的世界在後面準備
const w = window as unknown as { __tap?: number }, root = document.getElementById('ui')!, cover = document.getElementById('cover'), marks: [number, string][] = [[Math.round(performance.now()), '程式碼']]
const g = new Game(document.getElementById('view') as HTMLCanvasElement), ui = new Panels(g, root); ui.home(); if (w.__tap) ui.tap('go'); w.__tap = 0
root.insertAdjacentHTML('beforeend', `<div class="rot" aria-label="把手機橫過來">${I.phone}</div>`)
root.querySelector('.enter')!.addEventListener('click', () => g.enterNest())
document.addEventListener('visibilitychange', () => { if (!g.ready) return; if (document.hidden) { if (g.mode === 'play') g.pause(); g.audio.hidden(true) } else if (g.mode !== 'pause') g.audio.hidden(false); g.persist() })
// 左手還按著搖桿時，瀏覽器不會替第二根手指送出 click：自己補一個
const HIT = 'button,[data-a],[data-s],[data-do]', held = new Map<number, HTMLElement>(); let synth = 0
document.addEventListener('pointerdown', (e) => { const b = e.pointerType === 'touch' && !e.isPrimary ? ((e.target as Element).closest?.(HIT) as HTMLElement | null) : null; if (b) held.set(e.pointerId, b) }, true)
document.addEventListener('pointerup', (e) => { const b = held.get(e.pointerId); held.delete(e.pointerId); if (b && document.elementFromPoint(e.clientX, e.clientY)?.closest(HIT) === b) { synth = performance.now(); b.click() } }, true)
document.addEventListener('pointercancel', (e) => held.delete(e.pointerId), true); document.addEventListener('click', (e) => { if (e.isTrusted && performance.now() - synth < 400) { e.stopImmediatePropagation(); e.preventDefault() } }, true)
addEventListener('resize', () => { if (g.ready) g.engine.resize() }); addEventListener('contextmenu', (e) => e.preventDefault())
const back = () => { if (!g.ready) return ui.back(); if (g.mode === 'nest') { if (!ui.back()) g.leaveNest() } else if (g.mode === 'play') g.pause(); else if (g.mode === 'pause') g.resume(); else return ui.back(); return true }
addEventListener('keydown', (e) => { if (e.code === 'Escape' && !e.repeat && g.mode !== 'play') { e.stopImmediatePropagation(); back() } }, true)
void import('@capacitor/app').then(({ App }) => App.addListener('backButton', () => { if (!back()) void App.exitApp() })).catch(() => {})
// 小圖先下載、先解碼：換目標、認識新東西時直接出現
for (const id of [...ALBUM.map((a) => a.id), 'worker', 'soldier']) { const i = new Image(); i.src = `pic/${id}.webp`; void i.decode().catch(() => {}) }
await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))) // 首頁先畫出來，再開始做重的事
g.hud.warm(true); setTimeout(() => g.hud.warm(false), 900)
await g.init((k, t) => { void k; marks.push([Math.round(performance.now()), t]) })

let last = performance.now(), manual = false, drawn = 0
const tick = (t: number) => { requestAnimationFrame(tick); const real = Math.min(0.5, (t - last) / 1000); last = t; if (manual || document.hidden) return; g.frame(Math.min(0.05, real), real); if (cover && ++drawn === 3) { cover.classList.add('off'); setTimeout(() => cover.remove(), 700) } }
requestAnimationFrame(tick); { let n = 0; const go = () => { if (++n < 3) requestAnimationFrame(go); else ui.ready() }; requestAnimationFrame(go) } // 第一次畫世界最花時間：留在進度條底下畫完，再開始玩
/** 除錯入口：跳關、傳送、加速模擬、讀統計 */
Object.assign(window, { __game: { g, marks, stats: () => ({ ...g.engine.stats(), mission: g.save.mission, run: g.run, step: g.step, mode: g.mode, food: g.save.food, workers: g.colony.workers, followers: g.colony.followers, ants: g.colony.ants.reduce<Record<string, number>>((o, a) => ((o[a.st] = (o[a.st] ?? 0) + 1), o), {}) }), ui, go: (i: number) => { ui.hide(); if (g.mode === 'nest') { if (!ui.back()) g.leaveNest() } void g.startMission(i) }, day: (key: string, team = 'worker') => { ui.hide(); return g.start({ kind: 'day', day: makeDay(key), team }) }, play: (ch: 0 | 1, i: number) => { ui.hide(); return g.start({ kind: 'story', ch, i }) }, free: (map: 'yard' | 'kitchen') => { ui.hide(); return g.start({ kind: 'free', map }) }, makeDay, migrate, tp: (x: number, z: number, fx = 0, fz = 1) => g.player.spawn(x, z, fx, fz), manual: (v: boolean) => (manual = v), run: (sec: number, dt = 1 / 60) => { const r = g.engine.render; g.engine.render = () => {}; for (let i = 0; i < sec / dt; i++) g.frame(dt, 0.016); g.engine.render = r; g.frame(dt, 0.016) } } })

if (import.meta.env.MODE !== 'production') { void import('./dev/bake').then((m) => Object.assign(window, { __bake: m.baker(g) })); void import('./dev/pilot').then((m) => Object.assign(window, { __pilot: m.pilot(g) })) }
