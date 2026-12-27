import { describe, expect, it } from 'vitest'
import { CONDS, dayAt, doneDay, DType, NEW8, packDay, TYPES, WX } from '../../src/game/days'
import { migrate } from '../../src/game/save'
const GOLD: Record<string, string[]> = {"all":["rally,dusk,wide","meteor,night,half","devil,haze,wide","shower,clear,turbo","cave,haze,thin","repair,frost,early","cave,haze,dark","rally,dusk,half","land,clear,gust","meteor,night,spring","devil,noon,wide","repair,clear,early","shower,frost,big"],"few":["rally,dusk,wide","meteor,night,half","devil,haze,wide","shower,clear,turbo","rally,night,wide","land,frost,lean","devil,haze,turbo","rally,dusk,half","land,clear,gust","meteor,night,spring","devil,noon,wide","land,haze,lean","shower,frost,big"]}
describe('每日火星日', () => {
  const D = Array.from({ length: 400 }, (_, i) => dayAt(20800 + i))
  it('同一天每次算都一樣', () => { for (const d of D) expect(dayAt(d.n)).toEqual(d) })
  it('相鄰兩天的任務、天候、條件都不一樣', () => { for (let i = 1; i < D.length; i++) { expect(D[i].type).not.toBe(D[i - 1].type); expect(D[i].wx).not.toBe(D[i - 1].wx); expect(D[i].cond).not.toBe(D[i - 1].cond) } })
  it('任何連續十六天裡，八種任務都會出現（從第八種開放那天算起）', () => { for (let i = NEW8 - 20800; i + 16 <= D.length; i++) expect(new Set(D.slice(i, i + 16).map(d => d.type)).size).toBe(8) })
  it('第八種開放以前，每天的任務和舊版一模一樣', () => {
    // 舊版（e3f97b4）2026-12-15 到 12-27 實際算出來的結果；全部解鎖、只解鎖到通訊塔前
    for (const [k, can] of [['all', () => true], ['few', (t: DType) => t !== 'cave' && t !== 'repair']] as [string, (t: DType) => boolean][]) expect(Array.from({ length: 13 }, (_, i) => packDay(dayAt(NEW8 - 13 + i, can)))).toEqual(GOLD[k])
  })
  it('玩過的那天記下來以後，不管怎麼改排法都還是它', () => { const d = dayAt(20900); expect(doneDay(20900, packDay(d))).toEqual(d); expect(doneDay(20900, undefined)).toBeNull(); expect(doneDay(20900, 'nope,clear,half')).toBeNull() })
  it('每個欄位都查得到文字', () => { for (const d of D) { expect(TYPES[d.type]).toBeTruthy(); expect(WX[d.wx]).toBeTruthy(); expect(CONDS[d.cond]).toBeTruthy() } })
  it('還沒解鎖地底和搶修時，換成能玩的', () => { const can = (t: DType) => t !== 'cave' && t !== 'repair'; for (let n = 20800; n < 20900; n++) expect(can(dayAt(n, can).type)).toBe(true); for (let n = 20801; n < 21200; n++) { const a = dayAt(n - 1, can), b = dayAt(n, can); expect(b.type).not.toBe(a.type); expect(b.wx).not.toBe(a.wx); expect(b.cond).not.toBe(a.cond) } })
})
describe('存檔升級', () => {
  const old = { v: 1, step: 25, sim: { mods: [] }, hour: 9, sol: 12, hero: [0, 0, 0], rover: { p: [0, 0, 0], bat: 3, ice: 0, free: true }, cables: [], sci: ['mud'], sp: 7, flags: { tower: 1 }, storm: 0, time: 100, crate: true, score: { off: [], min: 2 }, set: { eye: false } }
  it('第一階段的自由探索接到第五個任務，進度都還在', () => { const s = migrate(old)!; expect(s.v).toBe(2); expect(s.step).toBe(25); expect(s.sp).toBe(7); expect(s.sci).toEqual(['mud']); expect(s.proj).toEqual([]); expect(s.cave).toEqual({ in: false, lights: [], finds: [] }) })
  it('第一階段中途的步驟不變', () => { expect(migrate({ ...old, step: 11 })!.step).toBe(11) })
  it('新版存檔原樣保留', () => { const s = migrate({ ...migrate(old)!, step: 31, proj: ['path'], cave: { in: true, lights: [[1, 2, 3]], finds: ['ice'] } })!; expect(s.step).toBe(31); expect(s.proj).toEqual(['path']); expect(s.cave.in).toBe(true) })
  it('第二階段玩到自由建造的存檔，補上長途遠征的欄位，其他都不動', () => { const o = { ...migrate(old)!, step: 32, proj: ['path', 'gh2'], sp: 21, days: { 20800: 3 } } as any; delete o.trip; const s = migrate(JSON.parse(JSON.stringify(o)))!; expect(s.trip).toEqual({ in: false, van: null, hook: false, camp: 0, old: 0 }); expect(s.step).toBe(32); expect(s.proj).toEqual(['path', 'gh2']); expect(s.sp).toBe(21); expect(s.days).toEqual({ 20800: 3 }) })
  it('還沒解鎖觀星時，每日任務不會排到星光夜行', () => { for (let n = 20800; n < 21000; n++) expect(dayAt(n, t => t !== 'star').type).not.toBe('star') })
  it('壞掉的內容不會讓遊戲打不開', () => { expect(migrate(null)).toBeNull(); expect(migrate({ v: 9 })).toBeNull(); expect(migrate({ v: 1 })).toBeNull() })
})
