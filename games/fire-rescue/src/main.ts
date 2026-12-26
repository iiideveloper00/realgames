import { App } from './game/app.ts'
import type { Boot } from './boot.ts'
const q = new URLSearchParams(location.search), boot = (window as never as { __boot: Boot }).__boot
if (q.has('view')) { boot.off(true); void import('./view.ts').then((m) => m.viewer(q)) }
else {
  if (q.has('fresh')) localStorage.removeItem('fire-rescue')
  const app = new App(document.querySelector('#gl') as HTMLCanvasElement, document.querySelector('#ui') as HTMLElement)
  app.first(boot); const loop = (t: number) => { requestAnimationFrame(loop); app.frame(t) }; requestAnimationFrame(loop)
  ;(window as never as Record<string, unknown>).__game = app
  // Android 返回鍵與背景暫停（在瀏覽器裡沒有這個外掛就略過）
  void import('@capacitor/app').then(({ App: C }) => { void C.addListener('backButton', () => { if (!app.back()) void C.exitApp() }); void C.addListener('appStateChange', (s: { isActive: boolean }) => { if (!s.isActive) app.pause(true); app.audio.pause(!s.isActive || app.paused) }) }).catch(() => {})
}
