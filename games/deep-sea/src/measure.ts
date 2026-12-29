import { fresh } from './save'
import type { Game } from './game'
import { MISSIONS, SPECIES, toMeters, toUnits } from './config'
export function measurement(g: Game) {
  // 量測讀值不影響存檔。從任何別名改狀態或執行指令，整頁都轉入試玩。
  const api = Object.assign(g, { MISSIONS, SPECIES, toMeters, toUnits,
    // Proxy first isolates this page. Never reset storage to take a screenshot.
    freshTrial: () => {
      if (!g.trial || !g.ready) return false
      g.s=fresh(); g.toTitle()
      return true
    },
    go: (m: number, ck = ''): void => {
      if (!g.ready) { g.later = () => api.go(m, ck); return }
      g.snd.unlock()
      if (m < MISSIONS.length) { g.s.ups.hull = Math.max(g.s.ups.hull, MISSIONS[m].hull); g.s.done = Math.max(g.s.done, m) }
      if (m === 12 || m === 13) {
        const n = m - 10
        // 量測時沿用同一套充洩氣、落石和出水物理。長時間取樣使用明示的協助。
        if (ck === 'breach' || ck === 'haul' || ck === 'debris') {
          const depth = ck === 'breach' ? 60 : m === 12 ? 1200 : 3110
          ck = ['lift',n,n,n,depth,500,0,0,+(ck === 'haul'),...Array(n).fill(66)].join(':') + (ck === 'debris' ? ':rock' : '')
        } else ck = 'rig'
      }
      // 海龜航線允許從魚影、漁網、洋流和月下出海的鏡頭開始量測。
      if(m>=16 && m<=18 && !ck)ck='start'
      if (m===14 || m===15) {
        const last=m===14 ? '3:91300:-13200' : '5:90500:-17900'
        if (!ck) ck='start'
        if (ck==='light' || ck==='cut') ck=['ice',m,0,last,5600,2500,ck==='light'?6284:0,1,0,0,0].join(':')
        else if (m===15 && ck==='pod') ck='ice:15:0:2:88900:-2500:3900:3650:0:0:0:0:0'
      }
      g.dive(m, ck)
    },
    tp: (x: number, y: number, z: number, yaw = 0) => { g.sub.reset(x, y, z, yaw); (g as any).camera(0, true) },
    info: () => ({ mode: g.mode, m: Math.round(toMeters(-g.sub.pos.y)), o2: +g.o2.toFixed(1), pw: +g.pw.toFixed(1), hp: +g.hp.toFixed(1), step: g.step, cl: g.cl, got: [...g.got], pts: g.s.pts, calls: g.stats.calls, tris: g.stats.tris, ms: +g.stats.ms.toFixed(1), tex: g.r.info.memory.textures, geo: g.r.info.memory.geometries, prog: g.r.info.programs?.length, pos: g.sub.pos.toArray().map((v) => +v.toFixed(1)) })
  })
  const views = new WeakMap<object, object>()
  const isolate = () => {
    if (!g.trial) Object.defineProperty(g, 'trial', { get: () => true, set() {}, configurable: false })
  }
  function view(target: any): any {
    if (!target || typeof target !== 'object' || g.trial) return target
    if (views.has(target)) return views.get(target)
    const proxy = new Proxy(target, {
      get(o, k) {
        const value = Reflect.get(o, k)
        if (typeof value !== 'function') return view(value)
        if (o === g && (k === 'info' || k === 'toMeters' || k === 'toUnits')) return value
        if ((o instanceof Set || o instanceof Map) && k === 'has') return value.bind(o)
        if (o.isVector3 && k === 'toArray') return () => o.toArray()
        if (o === g.dv && k === 'today') return () => structuredClone(o.today())
        return (...args: unknown[]) => { isolate(); return value.apply(o, args) }
      },
      getOwnPropertyDescriptor(o, k) {
        const d = Reflect.getOwnPropertyDescriptor(o, k)
        if (d?.configurable && 'value' in d) d.value = proxy[k]
        return d
      },
      set(o, k, v) {
        isolate()
        if (o === g.sub && k === 'pos') { o.pos.copy(v); return true }
        return Reflect.set(o, k, v)
      },
      deleteProperty(o, k) { isolate(); return Reflect.deleteProperty(o, k) },
      defineProperty(o, k, d) { isolate(); return Reflect.defineProperty(o, k, d) }
    })
    views.set(target, proxy)
    return proxy
  }
  return view(api) as typeof api
}
