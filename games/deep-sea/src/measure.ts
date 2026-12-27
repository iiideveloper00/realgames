import type { Game } from './game'
import { MISSIONS, SPECIES, toMeters, toUnits } from './config'
export function measurement(g: Game) {
  // 量測讀值不影響存檔。從任何別名改狀態或執行指令，整頁都轉入試玩。
  const api = Object.assign(g, { MISSIONS, SPECIES, toMeters, toUnits,
    go: (m: number, ck = ''): void => {
      if (!g.ready) { g.later = () => api.go(m, ck); return }
      g.snd.unlock()
      if (m < MISSIONS.length) { g.s.ups.hull = Math.max(g.s.ups.hull, MISSIONS[m].hull); g.s.done = Math.max(g.s.done, m) }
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
