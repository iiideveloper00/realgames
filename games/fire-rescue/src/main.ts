import { MISSIONS } from './missions.ts'
import { App } from './game/app.ts'
import { KEEP, KEY } from './game/save.ts'
import { QA, qs } from './qa.ts'
import type { Boot } from './boot.ts'
const boot = (window as never as { __boot: Boot }).__boot
if (qs.has('view')) { boot.off(true); void import('./view.ts').then((m) => m.viewer(qs)) }
else {
  if (qs.has('fresh')) for (const k of [KEY, KEEP]) localStorage.removeItem(k)
  const app = new App(document.querySelector('#gl') as HTMLCanvasElement, document.querySelector('#ui') as HTMLElement)
  app.first(boot); const loop = (t: number) => { requestAnimationFrame(loop); app.loop(t) }; requestAnimationFrame(loop)
  boot.here = true; /* 測試工具要的把手（跳關、改進度）只在開發機給；正式網站和安裝檔只看得到現在在哪一頁、畫幾張，碰不到存檔 */ const X = window as never as Record<string, unknown>; if (QA) { X.__game = app; X.__MS = MISSIONS } else X.__game = Object.freeze({ get mode() { return app.mode }, stats: () => app.stats() })
  // Android 返回鍵與背景暫停（在瀏覽器裡沒有這個外掛就略過）。來電、系統視窗只會送 pause，不一定有 appStateChange
  const act = (v: boolean) => { app.active = v; app.life() }
  void import('@capacitor/app').then(({ App: C }) => { void C.addListener('backButton', () => { if (!app.back()) void C.exitApp() }); void C.addListener('appStateChange', (s: { isActive: boolean }) => act(s.isActive)); void C.addListener('pause', () => act(false)); void C.addListener('resume', () => act(true)) }).catch(() => {})
}
