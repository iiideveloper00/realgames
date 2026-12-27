import { Game } from './game'
import { measurement } from './measure'
import { addDay, daily, dayKey } from './daily'
import { App } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
const oops = (window as any).oops as ((t?: string) => void) | undefined
let g: Game
try { g = new Game() } catch (e) { oops?.(document.createElement('canvas').getContext('webgl2') ? '重試' : '打不開 3D'); throw e }
g.load().catch((e) => { console.error(e); oops?.() })
if (Capacitor.isNativePlatform()) { void App.addListener('backButton', () => { if (!g.back()) void App.exitApp() }); void App.addListener('pause', () => { g.snd.pause(true); g.pause(true) }); void App.addListener('resume', () => { if (!g.paused || g.mapOn) g.snd.pause(false) }) }
;(window as any).__game = measurement(g)
;(window as any).__daily = (i: number, hull = 2) => daily(dayKey(addDay(i)), hull, () => true)
