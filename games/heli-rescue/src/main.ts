import { App } from '@capacitor/app'
import { Game } from './game/game'
import { Hud } from './ui/hud'
import { Input } from './ui/input'
import { Sound } from './audio/audio'
import { dayKey, load, save, store } from './core/save'
import * as daily from './game/daily'
import { OPS } from './game/events'
import { rng } from './core/math'
load()
const app = document.getElementById('app')!, canvas = document.getElementById('view') as HTMLCanvasElement, boot = document.getElementById('boot')!
const snd = new Sound(), input = new Input(app), hud = new Hud(app, input, snd), game = new Game(canvas, hud, input, snd)
snd.vol.sfx = save.sfx; snd.vol.music = save.music; snd.vol.voice = save.voice; input.sens = save.sens
input.onKey = (k) => { if (k === 'escape' && game.hud.mapOn) { game.hud.openMap(false); return } if (k === 'escape' || k === 'p') { if (game.mode === 'pause') game.pause(false); else game.pause(true) } if (game.mode !== 'play') return; if (k === 'f') game.spotOn(!game.light); else if (k === 't') { if (game.ir || game.irNeed) game.toggleIR() } else if (k === 'v') game.cycleView(); else if (k === 'm') game.hud.openMap(!game.hud.mapOn); else if (k === ' ') game.act() }
for (const n of ['pointerdown', 'pointerup', 'touchend']) window.addEventListener(n, () => snd.start(), { capture: true }) // iOS 只認放開手指的那一下
document.addEventListener('visibilitychange', () => { if (document.hidden) { game.pause(true); snd.suspend(true); store() } else if (game.mode !== 'pause') snd.suspend(false) })
void App.addListener('backButton', () => { if (game.hud.mapOn) game.hud.openMap(false); else if (game.mode === 'play') game.pause(true); else if (game.mode === 'pause') game.pause(false); else if (game.mode === 'result') void game.toTitle(); else { const b = document.querySelector<HTMLElement>('.back'); if (b) b.click(); else void App.exitApp() } }).catch(() => {})
;(window as any).__game = game; (window as any).__daily = { ...daily, OPS, rng, dayKey }; (window as any).__save = save; (window as any).__store = store
game.init((k) => boot.style.setProperty('--p', String(Math.round(k * 100)))).then(() => { boot.classList.add('gone'); if ((window as any).__early && game.mode === 'title') hud.go(); setTimeout(() => boot.remove(), 900) }).catch((e) => { console.error(e); boot.querySelector('p')!.textContent = '無法啟動：' + (e?.message ?? e) })
