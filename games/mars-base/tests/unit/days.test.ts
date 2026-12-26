import { describe, expect, it } from 'vitest'
import { CONDS, dayAt, DType, TYPES, WX } from '../../src/game/days'
import { migrate } from '../../src/game/save'
describe('每日火星日', () => {
  const D = Array.from({ length: 400 }, (_, i) => dayAt(20800 + i))
  it('同一天每次算都一樣', () => { for (const d of D) expect(dayAt(d.n)).toEqual(d) })
  it('相鄰兩天的任務、天候、條件都不一樣', () => { for (let i = 1; i < D.length; i++) { expect(D[i].type).not.toBe(D[i - 1].type); expect(D[i].wx).not.toBe(D[i - 1].wx); expect(D[i].cond).not.toBe(D[i - 1].cond) } })
  it('任何連續十四天裡，七種任務都會出現', () => { for (let i = 0; i + 14 <= D.length; i++) expect(new Set(D.slice(i, i + 14).map(d => d.type)).size).toBe(7) })
  it('每個欄位都查得到文字', () => { for (const d of D) { expect(TYPES[d.type]).toBeTruthy(); expect(WX[d.wx]).toBeTruthy(); expect(CONDS[d.cond]).toBeTruthy() } })
  it('還沒解鎖地底和搶修時，換成能玩的', () => { const can = (t: DType) => t !== 'cave' && t !== 'repair'; for (let n = 20800; n < 20900; n++) expect(can(dayAt(n, can).type)).toBe(true); for (let n = 20801; n < 21200; n++) { const a = dayAt(n - 1, can), b = dayAt(n, can); expect(b.type).not.toBe(a.type); expect(b.wx).not.toBe(a.wx); expect(b.cond).not.toBe(a.cond) } })
})
describe('存檔升級', () => {
  const old = { v: 1, step: 25, sim: { mods: [] }, hour: 9, sol: 12, hero: [0, 0, 0], rover: { p: [0, 0, 0], bat: 3, ice: 0, free: true }, cables: [], sci: ['mud'], sp: 7, flags: { tower: 1 }, storm: 0, time: 100, crate: true, score: { off: [], min: 2 }, set: { eye: false } }
  it('第一階段的自由探索接到第五個任務，進度都還在', () => { const s = migrate(old)!; expect(s.v).toBe(2); expect(s.step).toBe(25); expect(s.sp).toBe(7); expect(s.sci).toEqual(['mud']); expect(s.proj).toEqual([]); expect(s.cave).toEqual({ in: false, lights: [], finds: [] }) })
  it('第一階段中途的步驟不變', () => { expect(migrate({ ...old, step: 11 })!.step).toBe(11) })
  it('新版存檔原樣保留', () => { const s = migrate({ ...migrate(old)!, step: 31, proj: ['path'], cave: { in: true, lights: [[1, 2, 3]], finds: ['ice'] } })!; expect(s.step).toBe(31); expect(s.proj).toEqual(['path']); expect(s.cave.in).toBe(true) })
  it('壞掉的內容不會讓遊戲打不開', () => { expect(migrate(null)).toBeNull(); expect(migrate({ v: 9 })).toBeNull(); expect(migrate({ v: 1 })).toBeNull() })
})
