/** 三維世界與主迴圈；由 main.ts 在首頁出現之後才載入 */
import { Pace } from './pace'
import { World, STEPS } from './world.ts'
import { type UI } from './ui.ts'
import { type Sound } from './audio.ts'
import { Game } from './game.ts'
import { MISSIONS } from './missions.ts'
import { sandbox, type Save } from './save.ts'
import { timetable, addDay } from './daily.ts'
import { VH, VW } from './util.ts'
import { snowAt } from './title.ts'
import { early } from './jobs.ts'
import { fit } from './creatures.ts'
/** 只包裝量測端。讀里程不影響存檔，直接改車位或從 g.start 跳關也會隔離。 */
export function measuredGame(g: Game) { return measurementAPI(g).g }
export function measurementAPI(g: Game) {
  const views = new WeakMap<object, object>(), originals = new WeakMap<object, object>()
  // 同一物件從頂層或 g 取得時共用保護。陣列方法沿用代理作為 this，讀取不隔離、寫入才隔離。
  const guarded = <T>(value: T): T => {
    if (!value || typeof value !== 'object' || (typeof Node !== 'undefined' && value instanceof Node)) return value
    const prior = views.get(value)
    if (prior) return prior as T
    const view = new Proxy<object>(value, {
      get(o,k) {
        const v = Reflect.get(o,k)
        if (typeof v !== 'function') return guarded(v)
        if (Array.isArray(o) && Reflect.get(Array.prototype,k) === v) return v
        if (o === g && k === 'info') return () => g.info()
        return (...args: unknown[]) => {
          const read = o === g && ['did','knows','next','opening'].includes(String(k)) ||
            o === g.ui && (k === 'free' || k === 'stopped' || k === 'aims') ||
            o === g.w?.gl && k === 'getPixelRatio' ||
            o === g.sim?.path && k === 'at' ||
            o === g.sim && ((k === 'S' && !args.length) || k === 'lim') ||
            o === g.snow && (k === 'next' || k === 'ball' || k === 'drift')
          if (!read) sandbox()
          const result = v.apply(o,args.map(a => originals.get(a as object) ?? a))
          return read ? guarded(result) : result
        }
      },
      getOwnPropertyDescriptor(o,k) {
        const d = Reflect.getOwnPropertyDescriptor(o,k)
        if (d?.configurable && 'value' in d) d.value = Reflect.get(view,k)
        return d
      },
      setPrototypeOf(o,p) { sandbox(); return Reflect.setPrototypeOf(o,p) },
      set(o,k,v) { sandbox(); return Reflect.set(o,k,originals.get(v) ?? v) },
      deleteProperty(o,k) { sandbox(); return Reflect.deleteProperty(o,k) },
      defineProperty(o,k,d) { sandbox(); return Reflect.defineProperty(o,k,d) },
    })
    views.set(value,view); originals.set(view,value)
    return view as T
  }
  const { w, ui, au } = g, loadMs = performance.now()
  return {
    g: guarded(g), w: guarded(w), ui: guarded(ui), au: guarded(au), MISSIONS: guarded(MISSIONS), STEPS: guarded(STEPS),
    loadMs, hotMs: loadMs, ready: true, info: () => g.info(),
    eve: (level:'yard'|'lake', stage='start') => {
      sandbox()
      g.fast=true
      try {
        g.start(MISSIONS.find(m=>m.eve===level)!)
        g.eveAt(stage)
      } finally { g.fast=false }
      return g.info()
    },
    fog: (stage: 'start'|'signal'|'approach'|'contact'|'climb'|'summit'='start') => {
      sandbox()
      g.fast=true
      try {
        g.start(MISSIONS.find(m=>m.fog)!)
        g.fogAt(stage)
      } finally { g.fast=false }
      return g.info()
    },
    timber: (stage: 'mill' | 'storm' | 'run' | 'bridge' | 'bend') => {
      sandbox()
      g.fast = true
      try {
        g.start(MISSIONS.find(m => m.id === (stage === 'mill' || stage === 'run' ? 't1' : 't2'))!,
          stage === 'bridge' || stage === 'bend' ? 2 : 0)
        if (stage !== 'mill' && stage !== 'storm') g.timberAt(stage)
      } finally { g.fast = false }
      return g.info()
    },
    chase: (stage: 'freight' | 'night' | 'match' | 'bridge') => {
      sandbox()
      g.fast = true
      try {
        g.start(MISSIONS.find(m => m.id === (stage === 'freight' || stage === 'match' ? 'r1' : 'r2'))!)
        if (stage === 'match' || stage === 'bridge') g.rescueAt(stage)
      } finally { g.fast = false }
      return g.info()
    },
    go: (i: number, step = 0) => { sandbox(); g.fast = true; g.start(MISSIONS[i], step); g.fast = false },
    /** 測試：直接開某種每日班次 */
    job: (id: string, mood = '', step = 0, look = '') => { sandbox(); let k = '2026-01-01'; for (let i = 0; i < 400; i++, k = addDay(k, 1)) { const m = timetable(k, id==='lake'?10:/^(plow|supply|fair)$/.test(id) ? 5 : 3).find(q => q.intro === 'd_' + id && (!mood || q.mood === mood)); if (m) { if (look) m.look = look as typeof m.look; g.fast = true; g.start(m, step); g.fast = false; return m.name + ' ' + m.mood } } return '沒有' },
    /** 快轉：只跑規則不畫圖 */
    run: (sec: number, until?: string) => { sandbox(); g.fast = au.skip = true; let t = 0; const f = until ? new Function('g', 'return ' + until) as (x: Game) => boolean : null; while (t < sec) { g.tick(1 / 60); t += 1 / 60; if (f?.(g)) break } g.fast = au.skip = false; w.cut(); for (let i = 0; i < 60; i++) w.env.update(Math.min(.25, t / 60), w.cam.position, w.look); return t },
  }
}
export async function boot(ui: UI, au: Sound, s0: Save, q0: number, ctx: WebGL2RenderingContext | null, panels: Promise<void>, shown: (w: World) => string, oops: () => void) {
const qs = new URLSearchParams(location.search), /** 量餘裕用：不限格數、不動解析度 */ UNCAP = qs.get('uncap') === '1'
const w = new World(document.getElementById('c') as HTMLCanvasElement, q0, ctx); w.auto = s0.set.q < 0 && !qs.has('q') && !UNCAP; w.eco = !!s0.set.eco && !UNCAP; w.half = !!s0.set.qa?.h && w.auto; if (w.eco) w.step = Math.max(w.step, 3)
const sn=snowAt(s0), at=sn?{p:sn.p,s:sn.s,k:sn.kinds}:{p:MISSIONS[0].p,s:128,k:s0.stars.m1?undefined:MISSIONS[0].kinds}
await w.build(p=>ui.prog(.08+p*.62),at.p.pos(at.s,{x:0,y:0,z:0}),at.k)
;(await early.folk).forEach((s,i)=>fit('h'+i,s))
await w.sky
const g=new Game(w,ui,au)
let last=performance.now(),hold=false,rolling=false
await g.prepareScene()
performance.mark('rail-scene')
ui.prog(.74)
await w.compile()
ui.prog(.9)
g.tick(0)
await panels
await w.first(p=>ui.prog(.9+p*.1))
w.ter.both=false
ui.prog(1)
performance.mark('rail-ready')
last=performance.now()
void early.map.then(d=>{g.rm.set(d as Uint8ClampedArray<ArrayBuffer>);g.rm.prepareRails()}).catch(()=>{})
{ const c = (window as unknown as { Capacitor?: { Plugins?: { App?: { addListener: (n: string, f: () => void) => void, exitApp: () => void } } } }).Capacitor?.Plugins?.App; c?.addListener('backButton', () => g.back()); /* 來電、拉下通知：不等網頁自己發現 */ c?.addListener('pause', () => { ui.letGo(); if(!ui.frozen) g.pause(); au.suspend() }); c?.addListener('resume', () => { last = performance.now(); if (g.st !== 'pause' && !ui.frozen) au.resume() }); g.onExit = () => c?.exitApp() }
addEventListener('resize', () => { w.resize(); if (hold) { g.dials(); w.render(0) } }); document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = performance.now(); if (g.st !== 'pause' && !ui.frozen) au.resume() } }); ui.thaw = () => { last = performance.now() }
addEventListener('keydown', e => {
  if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault(); if (e.repeat) return; if (ui.frozen || (g.st === 'pause' && !['Escape','KeyP','KeyM','Enter'].includes(e.code))) return; if (g.st !== 'pause') au.start()
  switch (e.code) { case 'KeyW': case 'ArrowUp': ui.setLever(1); break; case 'KeyS': case 'ArrowDown': ui.setLever(-1); break; case 'KeyX': ui.setLever(0); break; case 'Space': ui.onTarget(); break; case 'ArrowLeft': case 'KeyA': for (let i = 0; i < 4; i++) g.sawMove(-VW); break; case 'ArrowRight': case 'KeyD': for (let i = 0; i < 4; i++) g.sawMove(VW); break; case 'KeyM': if (document.getElementById('route')) g.resume(); else g.route(); break; case 'Escape': case 'KeyP': g.back(); break; case 'Enter': { const b = document.querySelector<HTMLElement>('#confirm [data-a=no]') ?? document.querySelector<HTMLElement>('#scr .hot, #scr .pl'); if (g.st !== 'drive') b?.click(); else g.ui.onAct() } }
})
/* 顯示卡把畫面收走（切出去太久、記憶體不夠）：車先停、聲音先關；拿回來就重新載入，從最近的站接著開 */ let lost = false
w.gl.domElement.addEventListener('webglcontextlost', () => { lost = true; g.pause(); au.suspend() }); w.gl.domElement.addEventListener('webglcontextrestored', () => location.reload())
/* 手機轉直時整個畫面換成「轉橫」圖示：車要跟著停，轉回來再自己按播放 */ const up = matchMedia('(orientation:portrait) and (max-width:700px)'), /** 在入口網站的框架裡：直拿由外層叫停，自己不另外跳暫停頁 */ framed = window.top !== window
/* 高刷新率螢幕也只畫 60 格：照時鐘挑哪一格要畫，節拍平均；算的永遠是真的過了多久，遊戲速度不變 */ const pace = new Pace()
w.gl.setAnimationLoop((n: number) => { if (lost || document.hidden) return; /* 入口網站叫停：畫面留在最後一格 */ if (ui.frozen) { hold = true; if (w.dirty) w.render(0); return } /* 有的瀏覽器不限速時，動畫時鐘走得比真的時間慢；差太多就改看真的時間 */ n = Math.max(n, performance.now() - 20)
  if (!UNCAP && !pace.hit(n, w.beat)) return; const raw = (n - last) / 1000; last = n; if (g.fast || raw <= 0) return; const t0 = performance.now(), dt = Math.min(.05, raw)
  if (!framed && up.matches && g.st === 'drive') g.pause(); hold = g.st === 'pause'; if (hold) { if (w.dirty) w.render(0); return } if (g.mid) return; ui.advance(dt); g.tick(dt); w.render(dt)
  if(!rolling && g.st==='drive' && Math.abs(g.sim.v)>.05){
    rolling=true;performance.mark('rail-roll')
    w.sharpen();au.enableMusic()
    void g.prepareRoad().catch(oops)
  }
  if (!document.hidden && !g.busy) w.perf(raw, performance.now() - t0)
})
Object.assign(window, { __game: measurementAPI(g) })
{ const a = shown(w); g.onBroken = oops; g.quick = a === 'go'; g.menu(a) } return g
}
