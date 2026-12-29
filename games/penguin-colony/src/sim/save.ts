export const KEY = 'penguin-colony.save.v1'
export function fresh() {
  return {
    rev: 0, year: 1, level: 1, kids: 0, stars: [0,0,0,0,0,0],
    learned: {} as Record<string, boolean>, daily: {} as Record<string, number>,
    music: true, sound: true, swap: false, assist: true, eco: false,
    checkpoint: null as null | Record<string, any>
  }
}
export type Save = ReturnType<typeof fresh>
export const size = (s: Save) => Math.min(900, 180 + (s.year - 1) * 80)
export function upgrade(raw: string | null): Save {
  const s = fresh()
  try {
    const v = JSON.parse(raw || '{}')
    for (const k of Object.keys(s) as (keyof Save)[]) {
      if (v[k] != null && typeof s[k] === typeof v[k]) Object.assign(s, { [k]: v[k] })
    }
    if (!Array.isArray(s.stars)) s.stars = []
    s.stars = Array.from({length:6}, (_,i)=>Math.min(3,Math.max(0,s.stars[i]|0)))
    s.level = Math.min(6,Math.max(1,s.level|0))
    s.year = Math.max(1,s.year|0)
    s.kids = Math.max(0,s.kids|0)
  } catch { return fresh() }
  return s
}
interface Store { getItem(k:string):string|null; setItem(k:string,v:string):void }
export class Saves {
  private raw: string|null = null
  isolated = false
  constructor(private store?: Store) {}
  read() {
    try { this.raw = this.store?.getItem(KEY) ?? null } catch { this.isolated = true }
    return upgrade(this.raw)
  }
  write(s: Save) {
    if (!this.store || this.isolated) return false
    try {
      // 比對讀入時的整份內容，連不帶版本號的舊分頁也能辨別。
      if (this.store.getItem(KEY) !== this.raw) return false
      const next = JSON.stringify({...s,rev:s.rev+1})
      this.store.setItem(KEY,next)
      this.raw = next
      s.rev++
      return true
    } catch { return false }
  }
}
