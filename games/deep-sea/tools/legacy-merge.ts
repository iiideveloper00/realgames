// Regression fixture copied from ebaf144:src/save.ts, before run checkpoints.
import type { Save } from '../src/save.ts'
const RUN = ['rs', 'ck', 'got', 'giantEye'] as const
const OWN = ['music', 'sfx', 'voice', 'q', 'view', 'eco', 'last'] as const
/** 只會往前的進度：次數取大的，清單合在一起 */
const mix = (m: any, o: any): any => { if (Array.isArray(m) && Array.isArray(o)) return [...new Set([...o, ...m])]; if (typeof m === 'number' && typeof o === 'number') return Math.max(m, o); if (typeof m === 'boolean' && typeof o === 'boolean') return m || o; if (m && o && typeof m === 'object' && typeof o === 'object') { const r: any = { ...o }; for (const k in m) r[k] = k in o ? mix(m[k], o[k]) : m[k]; return r } return o ?? m }
/** 兩個分頁都玩過：m＝我的，o＝對方剛寫的，b＝我上次讀寫時的樣子。點數和瓷片兩邊各自的增減都算，花掉的不會退回來 */
export function merge(b: Save, m: Save, o: Save, active = false): Save {
  /* 對方寫的時候沒有跟著往上數：是更新前就開著的舊分頁，它的點數不能信，只收它的進度 */ const old = o.rev <= m.rev && m.rev > 0, r: Save = mix(m, o), sum = (k: 'pts' | 'bits') => Math.max(0, o[k] + m[k] - b[k])
  r.pts = old ? m.pts : sum('pts'); r.bits = old ? Math.max(m.bits, o.bits) : sum('bits'); r.days = old ? Math.max(m.days, o.days) : o.days + Object.keys(m.log).filter((k) => !b.log[k] && !o.log[k]).length
  r.best = { ...o.best }; for (const k in m.best) r.best[k] = Math.min(m.best[k], o.best[k] ?? 1e9) /* 時間越短越好 */; r.log = { ...o.log }; for (const k in m.log) if (!o.log[k] || m.log[k].s > o.log[k].s) r.log[k] = m.log[k] /* 同一天留高分的那一筆，連海域一起 */
  // 任務、重來位置與巨眼資格必須來自同一趟。
  const run = active || old || RUN.some(k => JSON.stringify(m[k]) !== JSON.stringify(b[k])) ? m : o
  r.rs = run.rs; r.ck = run.rs?.ck ?? run.ck; r.got = run.got; r.giantEye = run.giantEye
  for (const k of OWN) (r as any)[k] = old || JSON.stringify(m[k]) !== JSON.stringify(b[k]) ? m[k] : o[k]; return r
}
