import { App } from '@capacitor/app'
import { Game } from './game/game'
import { Hud } from './ui/hud'
import { Input } from './ui/input'
import { Sound } from './audio/audio'
import { dayKey, load, sandbox, save, store } from './core/save'
import * as daily from './game/daily'
import { OPS } from './game/events'; import { VOPS } from './game/valley'
import { rng } from './core/math'
import { ShaderStore } from '@babylonjs/core/Engines/shaderStore'
const W = window as any, app = document.getElementById('app')!, canvas = document.getElementById('view') as HTMLCanvasElement, boot = document.getElementById('boot')!
/** 開遊戲：任何一步失敗都要走到「重新載入」那一頁，不能停在按不動的起飛鍵 */
async function start() {
  load(); const snd = new Sound(), input = new Input(app), hud = new Hud(app, input, snd), game = new Game(canvas, hud, input, snd)
  snd.vol.sfx = save.sfx; snd.vol.music = save.music; snd.vol.voice = save.voice; input.sens = save.sens
  input.onKey = (k) => { if (game.held || app.inert || hud.turned || document.hidden) return; if (k === 'escape' && game.hud.mapOn) { game.hud.openMap(false); return } if (k === 'escape' || k === 'p') { if (hud.backMenu()) return; if (game.mode === 'pause') game.pause(false); else game.pause(true) } if (game.mode !== 'play') return; if (k === 'f') game.spotOn(!game.light, true); else if (k === 't') { if (game.ir || game.irNeed) game.toggleIR(true) } else if (k === 'v') game.cycleView(); else if (k === 'm') game.hud.openMap(!game.hud.mapOn); else if (k === ' ') game.act(true) }
  for (const n of ['pointerdown', 'pointerup', 'touchend']) window.addEventListener(n, () => snd.start(), { capture: true }) // iOS 只認放開手指的那一下
  background(game)
  void App.addListener('backButton', () => { if (app.inert || game.held) return; if (game.hud.mapOn) game.hud.openMap(false); else if (hud.backMenu()) return; else if (game.mode === 'play') game.pause(true); else if (game.mode === 'pause') game.pause(false); else if (game.mode === 'result') void game.toTitle(); else void App.exitApp() }).catch(() => {})
  // 先隔離這一頁，才把能改動遊戲的參照交出去。重試、回首頁也不切回正式存檔。
  const entries = { __game: () => game, __save: () => save, __store: () => store, __ss: () => ShaderStore.ShadersStore, __daily: () => ({ ...daily, OPS, VOPS, rng, dayKey }) }
  for (const [key, get] of Object.entries(entries)) {
    let cached: unknown
    Object.defineProperty(W, key, { configurable: true, get() {
      sandbox()
      return key === '__save' ? get() : (cached ??= get())
    } })
  }
  await game.init((k) => boot.style.setProperty('--p', String(Math.round(k * 100)))); W.__ready = 1
  boot.classList.add('gone'); if (W.__early) snd.start(); if (W.__early && game.mode === 'title') hud.go(); setTimeout(() => boot.remove(), 900)
}
/** 切到背景、來電、入口網站開選單：都要整個停下來。
 *  單獨開和 APK：停在暫停選單，回來時由玩家按繼續。放在入口網站的框裡：外層有自己的選單，外層放開就直接接下去 */
function background(game: Game) {
  const framed = window.top !== window; let native = false, /** 外層現在停著 */ outer = false, /** 這次停住是外層叫的 */ by = false
  const sync = () => {
    if (document.hidden || native || outer) { if (!framed) game.pause(true); game.halt(true); return }
    if (!game.held) return; const real = framed && !by; by = false; game.halt(false); if (real) game.pause(true) // 框裡不是外層停的（鎖螢幕、切分頁）：停在暫停選單，由玩家按繼續
  }
  document.addEventListener('visibilitychange', sync); if (document.hidden) sync()
  if (framed) window.addEventListener('message', (e) => { if (e.origin !== location.origin || e.source !== parent || e.data?.type !== 'portal-pause') return; outer = !!e.data.paused; if (outer) by = true; sync() })
  else { void App.addListener('pause', () => { native = true; sync() }).catch(() => {}); void App.addListener('resume', () => { native = false; sync() }).catch(() => {}) }
}
start().catch((e) => { console.error(e); W.__fail?.(document.createElement('canvas').getContext('webgl2') ? '' : '不支援 3D') })
