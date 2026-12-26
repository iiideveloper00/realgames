import { Game } from './game'
import { MISSIONS, SPECIES, toMeters, toUnits } from './config'
import { addDay, daily, dayKey } from './daily'
import { App } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
const oops = (window as any).oops as ((t?: string) => void) | undefined
let g: Game
try { g = new Game() } catch (e) { oops?.(document.createElement('canvas').getContext('webgl2') ? '重試' : '打不開 3D'); throw e }
g.load().catch((e) => { console.error(e); oops?.() })
if (Capacitor.isNativePlatform()) { void App.addListener('backButton', () => { if (!g.back()) void App.exitApp() }); void App.addListener('pause', () => { g.snd.pause(true); g.pause(true) }); void App.addListener('resume', () => { if (!g.paused || g.mapOn) g.snd.pause(false) }) }
// 測試用入口：跳關、設狀態、讀統計
;(window as any).__game = Object.assign(g, { MISSIONS, SPECIES, toMeters, toUnits, go: (m: number, ck = ''): void => { if (!g.ready) { g.later = () => (window as any).__game.go(m, ck); return } g.snd.unlock(); if (m < MISSIONS.length) { g.s.ups.hull = Math.max(g.s.ups.hull, MISSIONS[m].hull); g.s.done = Math.max(g.s.done, m) } g.dive(m, ck) }, tp: (x: number, y: number, z: number, yaw = 0) => { g.sub.reset(x, y, z, yaw); (g as any).camera(0, true) }, info: () => ({ mode: g.mode, m: Math.round(toMeters(-g.sub.pos.y)), o2: +g.o2.toFixed(1), pw: +g.pw.toFixed(1), hp: +g.hp.toFixed(1), step: g.step, cl: g.cl, got: [...g.got], pts: g.s.pts, calls: g.stats.calls, tris: g.stats.tris, ms: +g.stats.ms.toFixed(1), tex: g.r.info.memory.textures, geo: g.r.info.memory.geometries, prog: g.r.info.programs?.length, pos: g.sub.pos.toArray().map((v) => +v.toFixed(1)) }) })

;(window as any).__daily = (i: number, hull = 2) => daily(dayKey(addDay(i)), hull, () => true)
