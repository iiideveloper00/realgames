/** 所有正式站都能量測。其餘診斷參數只在本機開放。 */
const L = globalThis.location as Location | undefined
export const QA = !!L && L.protocol === 'http:' && /^(localhost|127\.0\.0\.1)$/.test(L.hostname)
export const qs = new URLSearchParams(QA ? L!.search : '')
if (L && new URLSearchParams(L.search).get('uncap') === '1') qs.set('uncap', '1')

// 隔離整頁，包含已經排程的結算與學習紀錄。重載才恢復。
export let measuring = qs.has('fresh')
export function isolate() { measuring = true }

/** 任務定義也含有巢狀的道具、受困者和起火位置，不能把原件交給工具。 */
export function measurements<T extends object, M extends { id: string }>(app: T, missions: M[]) {
  return { __game: controls(app, missions), __MS: structuredClone(missions) }
}

/** 一般操作仍走原本的 App。工具寫入或跳關前先關閉存檔，唯讀查詢沒有副作用。 */
export function controls<T extends object>(app: T, missions: { id: string }[] = []): T {
  const cache = new WeakMap<object, object>()
  function guard(o: object): object {
    const prior = cache.get(o)
    if (prior) return prior
    function wrap(v: unknown) {
      if (!v || typeof v !== 'object') return v
      // 模擬陣列的索引、fill、subarray 和 buffer 都不能改到遊戲本體。
      if (ArrayBuffer.isView(v) || v instanceof ArrayBuffer) return structuredClone(v)
      if (typeof Node !== 'undefined' && v instanceof Node) return v
      return guard(v)
    }
    const p: object = new Proxy(o, {
      get(target, key, receiver) {
        const v = Reflect.get(target, key)
        if (typeof v !== 'function') return wrap(v)
        if (target === app && (key === 'stats' || key === 'nextJob')) return () => structuredClone(v.call(target))
        if ((key === 'totalBurn' || key === 'oilBurning') && target === (app as { run?: { w?: { sim?: object } } }).run?.w?.sim) return () => v.call(target)
        if (key === 'knows' && target === Reflect.get(app, 'coach')) return v.bind(target)
        // 查詢及迭代仍經過代理，push、sort 等真正改到元素時才由 set/delete 停存。
        if (Array.isArray(target) && key !== 'constructor' && v === Reflect.get(Array.prototype, key)) return v.bind(receiver)
        if (key === 'constructor') return v
        if (v === Object.prototype.valueOf) return () => receiver
        if (v === Object.prototype.hasOwnProperty || v === Object.prototype.toString) return v.bind(receiver)
        return (...args: unknown[]) => {
          isolate()
          if (target === app && key === 'start') {
            const id = (args[0] as { id?: string } | undefined)?.id
            args[0] = missions.find(m => m.id === id) ?? args[0]
          }
          return v.apply(target, args)
        }
      },
      getOwnPropertyDescriptor(t, k) {
        const d = Reflect.getOwnPropertyDescriptor(t, k)
        if (d?.configurable && 'value' in d) d.value = Reflect.get(p, k)
        return d
      },
      setPrototypeOf(t, proto) { isolate(); return Reflect.setPrototypeOf(t, proto) },
      set(t, k, v) { isolate(); return Reflect.set(t, k, v) },
      deleteProperty(t, k) { isolate(); return Reflect.deleteProperty(t, k) },
      defineProperty(t, k, v) { isolate(); return Reflect.defineProperty(t, k, v) }
    })
    cache.set(o, p)
    return p
  }
  return guard(app) as T
}
