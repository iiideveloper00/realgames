import * as THREE from 'three'
import { G, clamp, lerp, rng, smooth, wrap, TAU } from '../core/g'
import { ground, LM } from '../world/terrain'
import { relic, seedPick } from '../world/relics'
import { SNEAK, SOFT_DRAG } from './input'
import { Cancel, Danger, type Game } from './game'
import type { Missions } from './missions'
import type { Actor } from './actor'
import * as B from './brains'
import { save, putSave, settle, sync, sameDaily, meet, formOf, growUp, win, southOpen, FORMS } from './save'
import { ICON } from '../ui/hud'
import { RX, PLAIN, bigZ } from '../world/south'
import { croc, elder, pinch, wait } from './trek'
function raptorCount(g: Game) {
  let n = 0
  for (const a of g.actors) if (a.kind === 'raptor' && !a.dead) n++
  return n
}
/** 每日狩獵：日期當種子，決定地區、天候、主目標、轉折與兩個挑戰。完全離線，同一天每個人都一樣 */
export type Goal = 'ambush' | 'stalk' | 'duel' | 'trike' | 'anky' | 'fish' | 'guard' | 'ferry' | 'pincer'
export type Area = 'grove' | 'pass' | 'bay' | 'caldera' | 'meadow' | 'valley' | 'coast' | 'ridge' | 'ash' | 'nest' | 'river' | 'south'
export type Twist = 'thieves' | 'storm' | 'stampede' | 'king'
export type Chal = 'nohurt' | 'fast' | 'amber' | 'fewroar' | 'unseen' | 'push' | 'dodge' | 'mosa' | 'eggs'
export type Spec = { day: string; area: Area; sky: string; goal: Goal; goal2?: Goal; twist: Twist; chal: [Chal, Chal]; seed: number; free?: boolean }
export const AREAS: Record<Area, { name: string; c: [number, number]; c2: [number, number]; e: [number, number]; e2?: [number, number]; goals: Goal[]; sky: string[]; hide: [number, number]; amb: string; view: [number, number, number] }> = {
  grove: { name: '護巢林', c: [-108, 100], c2: [-77, 116], e: [-64, 80], goals: ['duel','trike'], sky: ['gale','dawn','storm'], hide: [-102, 96], amb: 'amb_forest', view: [1.1, 24, 6] },
  pass: { name: '遷徙山口', c: [-90, -110], c2: [-36, -120], e: [0, -42], goals: ['anky', 'duel', 'trike'], sky: ['dusk', 'erupt', 'dawn'], hide: [-75, -114], amb: 'amb_ash', view: [0.46, 24, 7] },
  caldera: { name: '灰燼山脊', c: [-145, -112], c2: [-190, -88], e: [-103, -78], goals: ['duel', 'trike', 'anky'], sky: ['erupt', 'dusk', 'night'], hide: [-170, -124], amb: 'amb_ash', view: [0.86, 28, 6] },
  meadow: { name: '草原', c: [78, 126], c2: [112, 104], e: [6, 126], goals: ['ambush', 'stalk', 'trike', 'duel'], sky: ['dawn', 'day', 'dusk', 'rain', 'mist', 'storm'], hide: [46, 146], amb: 'amb_forest', view: [0.9, 26, 7] },
  valley: { name: '河谷', c: [16, -48], c2: [180, -12], e: [-34, 26], goals: ['trike', 'duel', 'stalk'], sky: ['day', 'mist', 'rain', 'night', 'dawn'], hide: [8, -70], amb: 'amb_forest', view: [1.7, 26, 6] },
  coast: { name: '海岸', c: [190, 40], c2: [186, -30], e: [195, 118], goals: ['fish', 'fish', 'ambush', 'duel'], sky: ['day', 'dusk', 'dawn', 'night', 'storm'], hide: [170, 26], amb: 'amb_sea', view: [0.7, 30, 8] },
  ridge: { name: '山脊隘口', c: [8, -162], c2: [78, -128], e: [70, -122], goals: ['anky', 'ambush', 'duel'], sky: ['day', 'dusk', 'mist', 'rain', 'night'], hide: [-6, -186], amb: 'amb_forest', view: [2.6, 26, 7] },
  ash: { name: '火山灰原', c: [-160, -42], c2: [-168, 14], e: [-104, 8], e2: [-108, 64], goals: ['duel', 'trike', 'anky'], sky: ['dusk', 'erupt', 'storm', 'night'], hide: [-120, -44], amb: 'amb_ash', view: [0.87, 30, 4] },
  bay: { name: '鱷灣', c: [-34, 150], c2: [-12, 134], e: [-34, 98], goals: ['ferry', 'duel'], sky: ['rain', 'day', 'dusk'], hide: [-50, 148], amb: 'amb_sea', view: [3.5, 24, 9] },
  river: { name: '大河', c: [RX + 4, 150], c2: [74, 138], e: [30, 98], goals: ['ferry', 'ferry', 'duel'], sky: ['dawn', 'mist', 'day', 'dusk', 'storm'], hide: [20, 150], amb: 'amb_sea', view: [3.5, 24, 9] },
  south: { name: '南原', c: [PLAIN[0], PLAIN[1]], c2: [48, 260], e: [66, 262], goals: ['pincer', 'pincer', 'trike', 'stalk', 'duel'], sky: ['day', 'dusk', 'gale', 'dawn', 'mist'], hide: [6, 282], amb: 'amb_forest', view: [1.2, 34, 9] },
  nest: { name: '巢邊', c: [LM.nest[0], LM.nest[1]], c2: [-106, 50], e: [-88, 48], goals: ['guard'], sky: ['night', 'night', 'storm', 'mist'], hide: [LM.nest[0], LM.nest[1]], amb: 'amb_forest', view: [0.4, 13, 3] },
}
export const GOALS: Record<Goal, { name: string; par: number; relic: string }> = {
  ambush: { name: '帶孩子學伏擊', par: 260, relic: 'feather' },
  stalk: { name: '潛行狩獵', par: 210, relic: 'ribs' },
  duel: { name: '趕走入侵者', par: 220, relic: 'tooth' },
  trike: { name: '挑戰三角龍', par: 230, relic: 'horn' },
  anky: { name: '挑戰甲龍', par: 200, relic: 'club' },
  fish: { name: '海邊捕魚', par: 240, relic: 'shell' },
  guard: { name: '守住巢', par: 260, relic: 'claw' },
  ferry: { name: '叼孩子過河', par: 190, relic: 'scute' },
  pincer: { name: '夾擊', par: 200, relic: 'horn' },
}
export const CH: Record<Chal, string> = { nohurt: '少受傷', fast: '夠快', amber: '琥珀', fewroar: '少吼', unseen: '不被發現', push: '角力', dodge: '閃避', mosa: '滄龍', eggs: '蛋全在' }
const RED = [[0.60, 0.09, 0.05], [0.66, 0.26, 0.04], [0.42, 0.05, 0.16]] as [number, number, number][]
/** 出發前寫在圖示旁邊：能用數字就用數字 */
export const chText = (s: Spec, c: Chal) => c === 'fast' ? `${Math.floor(parOf(s) / 60)}:${String(parOf(s) % 60).padStart(2, '0')}` : ({ nohurt: '≤2', fewroar: '≤3', push: '×1', dodge: '×3', mosa: '×3' } as Partial<Record<Chal, string>>)[c] ?? CH[c]
export const chIcon = (c: Chal) => ICON[{ nohurt: 'block', fast: 'time', amber: 'amber', fewroar: 'roar', unseen: 'eye', push: 'push', dodge: 'dodge', mosa: 'fin', eggs: 'egg' }[c]]
const OWN: Record<Goal, Chal> = { ambush: 'fewroar', stalk: 'unseen', duel: 'push', trike: 'dodge', anky: 'dodge', fish: 'mosa', guard: 'eggs', ferry: 'dodge', pincer: 'dodge' }
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 }
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
/** 大河和南原：走過「渡河」以後才會抽到 */
export const SOUTH: Area[] = ['river', 'south', 'bay']; const OLD = (Object.keys(AREAS) as Area[]).filter((a) => a !== 'grove' && a !== 'caldera' && a !== 'pass' && !SOUTH.includes(a))
function make(seed: number, day: string, area?: Area, avoid?: Spec, used?: Record<string, number>, ext = false, primary?: Goal): Spec {
  const ridge: Area[] = ext && day >= '2026-12-29' ? ['caldera'] : []
  const all: Area[] = ext ? [...OLD, 'river', 'south', 'river', 'south', ...ridge] : OLD
  const r = rng(seed); for (let i = 0; i < 4; i++) r(); let a = area ?? seedPick(r, ['meadow', 'coast', 'ridge', 'ash', 'valley', 'nest', 'coast', 'valley', 'ash', ...(ext ? ['river', 'south', 'river', 'south'] : []), ...ridge] as Area[]), g = seedPick(r, AREAS[a].goals); if (avoid && !area) for (let i = 0; i < 12 && (a === avoid.area || g === avoid.goal); i++) { a = seedPick(r, all); g = seedPick(r, AREAS[a].goals) } if (primary) g = primary; else if ((a === 'river' || a === 'bay') && !area) g = 'ferry'; /* 每日的大河：先過河，再決鬥 */ const sky = seedPick(r, AREAS[a].sky.filter((k) => k !== avoid?.sky || !primary && a === 'nest')), g2 = a === 'nest' ? 'duel' as Goal : seedPick(r, AREAS[a].goals.filter((x) => x !== g && !((a === 'river' || a === 'bay') && x === 'ferry'))) ?? 'duel', tws = (['thieves', 'storm', 'stampede', 'king'] as Twist[]), fit = (t: Twist) => !(t === 'storm' && sky === 'storm') && !(t === 'king' && (g === 'duel' || g2 === 'duel')) && !(t === 'thieves' && g === 'guard'), tw0 = seedPick(r, tws.filter(fit)), tw = used ? tws.filter(fit).sort((p, q) => (used[p] ?? 0) - (used[q] ?? 0))[0] : tw0, c2 = seedPick(r, (['nohurt', 'fast', 'amber'] as Chal[]).filter((c) => !(c === 'amber' && a === 'nest'))); return { day, area: a, sky, goal: g, goal2: g2, twist: tw, chal: [OWN[g], c2], seed } }
// 每天輪換主獵物。副目標、挑戰、氣候照日期抽，回程事件優先選最久沒出現的。
const north: [Area, Goal][] = [['coast','fish'], ['ash','trike'], ['meadow','ambush'], ['nest','guard'],
  ['valley','stalk'], ['caldera','duel'], ['ridge','anky']]
const south: [Area, Goal][] = [['bay','ferry'], ['south','pincer'], ...north]
const calendars = [north, south].map(route => ({ route, days: [] as Spec[], used: {} as Record<string, number> }))
export function daily(d = new Date()): Spec {
  const n = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 20)) / 864e5)
  if (n < 0 || n > 9000) return make(hash(dayKey(d)), dayKey(d))
  const open = southOpen(), { route, days, used } = calendars[+open]
  while (days.length <= n) {
    const i = days.length, k = dayKey(new Date(2026, 11, 20 + i)), prev = days[i - 1]
    let s: Spec
    if (i < 10) {
      // 12/30 以前的抽題順序不變。
      s = make(hash(k), k, undefined, prev, used, i >= 7)
    } else {
      const slot = i - 10, [area, goal] = route[slot % route.length]
      const alternate = Math.floor(slot / route.length) % 2
      const a = alternate && area === 'caldera' ? 'grove' : alternate && area === 'ridge' ? 'pass' : alternate && area === 'bay' ? 'river' : area
      s = make(hash('bay/' + k), k, a, prev, used, false, goal)
    }
    used[s.twist] = i + 1; days.push(s)
  }
  const o = days[n], v = SOUTH.includes(o.area) && !open ? make(hash(o.day) >>> 1, o.day, undefined, days[n - 1]) : o
  return { ...v, chal: [...v.chal] }
}
/** 舊版（還沒有南方）那天出的題 */ const oldDaily = (d: string) => { const u: Record<string, number> = {}; let v: Spec | undefined; for (let i = 0; i < 9000; i++) { const k = dayKey(new Date(2026, 11, 20 + i)), s = make(hash(k), k, undefined, v, u); if (k === d) return s; u[s.twist] = i + 1; v = s } return daily() }
/** 今天的題目。沒打完的那趟就是今天的，直接沿用 */
export function today(): Spec { const h = save.h, d = dayKey(), ok = (s: any): s is Spec => !!s && s.day === d && !s.free && !!AREAS[s.area as Area] && !!GOALS[s.goal as Goal] && Array.isArray(s.chal); if (!ok(h.today)) { h.today = ok(h.topics?.[d]) ? h.topics![d] : ok(h.cur?.s) ? h.cur!.s : !h.today && d in h.log ? oldDaily(d) /* 今天用舊版打完才更新的：爪痕要掛在同一題上 */ : daily(); putSave() } const s = h.today as Spec; return { ...s, chal: [...s.chal] } }
export function huntModels(s: Spec) {
  const models = ['rex_adult','rex_baby','rex_juv']
  const prey: Partial<Record<Goal,string>> = { ambush:'ornitho', stalk:'edmonto', trike:'trike',
    anky:'anky', fish:'mosa', guard:'raptor', ferry:'croc', pincer:'trike' }
  for (const goal of [s.goal,s.goal2]) if (goal && prey[goal]) models.push(prey[goal]!)
  if (s.twist === 'thieves') models.push('raptor')
  if (s.twist === 'stampede') models.push('edmonto')
  return models
}
export const free = (a: Area): Spec => ({ ...make((Math.random() * 1e9) | 0, dayKey(), a), goal2: undefined, free: true })
export const bestKey = (s: Spec) => `${s.area}:${s.goal}${s.goal2 ? `+${s.goal2}` : ''}`
export const parOf = (s: Spec) => GOALS[s.goal].par + (s.goal2 ? GOALS[s.goal2].par : 0) + 60
/** 一趟狩獵走得夠久，天色會往後推 */
const LATER: Record<string, string> = { dawn: 'day', day: 'dusk', dusk: 'night' }
type Result = { claws: number; ok: [boolean, boolean]; t: number; rec: boolean; grew: number; form?: string; left?: string[]; first: boolean; land: number }
const D2 = (x: number, z: number, a: number, r: number): [number, number] => [x + Math.sin(a) * r, z + Math.cos(a) * r]
export class Hunts {
  on = false; spec!: Spec; seg = 0; onDone?: (reason?: string) => void; t = 0; kids: Actor[] = []; ally: Actor | null = null; private s0 = { hits: 0, roars: 0, perfect: 0, pushes: 0 }; private flag = { amber: false, unseen: true, mosa: false, eggs: true, food: 1 }; private objs: THREE.Object3D[] = []; private lv = 0; private tk = 0
  constructor(public m: Missions) {}
  get g() { return this.m.g }
  private runId = ''
  private checkpointed = false
  private replacing?: string
  /** 接著上次沒打完的那一趟 */
  resume(expected = save.h.cur?.runId) { sync(); const c = save.h.cur; if (!c || c.runId !== expected) return false; this.t = c.t || 0; this.flag = { amber:false, unseen:true, mosa:false, eggs:true, food:1, ...c.f }; const s = this.g.stats, d = c.d ?? []; this.s0 = { hits: s.hits - (d[0] || 0), roars: s.roars - (d[1] || 0), perfect: s.perfect - (d[2] || 0), pushes: s.pushes - (d[3] || 0) }; void this.start(c.s as Spec, c.seg, c.runId); return true }
  private keep(seg: number) {
    const s = this.g.stats, o = this.s0, id = this.runId, previous = this.replacing
    const opening = !this.checkpointed, tk = this.tk
    const point = { runId: id, updated: Date.now(), s: this.spec, seg, t: Math.round(this.t), f: { ...this.flag }, d: [s.hits - o.hits, s.roars - o.roars, s.perfect - o.perfect, s.pushes - o.pushes] }
    return settle(commit => {
      const last = save.h.cur
      if (last?.runId !== id && (!opening || last && last.runId !== previous)) return 'conflict' as const
      if (last?.runId === id) {
        if (last.f?.amber) point.f.amber = this.flag.amber = true
        if (last.seg >= seg) { this.checkpointed = true; return true }
      }
      const rv = save.rv
      save.h.cur = point
      if (commit()) { this.checkpointed = true; return true }
      save.h.cur = last; save.rv = rv
      return false
    }, () => this.on && this.tk === tk && this.runId === id, this.g)
  }
  private async collectAmber() {
    const id = this.runId, tk = this.tk
    return settle(commit => {
      const cur = save.h.cur
      if (cur?.runId !== id) return null
      if (cur.f?.amber) { this.flag.amber = true; return false }
      const updated = cur.updated, rv = save.rv, flags = cur.f
      cur.updated = Math.max(Date.now(), (updated ?? 0) + 1)
      cur.f = { ...flags, amber: true }; save.h.amber++
      if (commit()) { this.flag.amber = true; return true }
      cur.f = flags; cur.updated = updated; save.rv = rv; save.h.amber--
      return false
    }, () => this.on && tk === this.tk && this.runId === id, this.g)
  }
  private async retrySave(tk: number) {
    const g = this.g
    let retry = false, leave = false
    g.hud.card('<h2>無法存檔</h2><div><button id="retrySave">重試</button><button class="b2" id="leaveSave">回巢</button></div>')
    document.getElementById('retrySave')!.onclick = () => { retry = true }
    document.getElementById('leaveSave')!.onclick = () => { leave = true }
    await g.until(() => leave || retry || g.input.keyAct())
    if (tk !== this.tk) return false
    g.hud.card(null)
    if (leave) { this.stop(); this.onDone?.(); return false }
    return true
  }
  async start(spec: Spec, seg = 0, id?: string, previous: string | null = save.h.cur?.runId ?? null) {
    if (!id) this.replacing = previous ?? undefined
    if (id !== this.runId) this.checkpointed = !!id
    this.runId = id ?? Date.now() + '-' + Math.random()
    const g = this.g, tk = ++this.tk; this.m.halt(); this.clearObjs(); this.on = true; g.chapter = -1; this.spec = spec; this.lv = Math.min(4, Math.floor(save.h.n / 4)); this.m.redo = () => void this.start(this.spec, Math.min(this.seg, 3), this.runId)
    if (!seg) { this.t = 0; this.flag = { amber: !!id && (this.flag.amber || save.h.cur?.runId === id && !!save.h.cur.f?.amber), unseen: true, mosa: false, eggs: true, food: 1 }; const s = g.stats; this.s0 = { hits: s.hits, roars: s.roars, perfect: s.perfect, pushes: s.pushes } }
    const run = [() => this.track(), () => this.main(spec.goal, AREAS[spec.area].c, AREAS[spec.area].e), () => this.main(spec.goal2!, AREAS[spec.area].c2, AREAS[spec.area].e2 ?? AREAS[spec.area].c), () => this.home()]; if ((spec.goal === 'guard' || spec.goal === 'fish' || spec.goal === 'ferry') && !seg) seg = 1; /* 守巢和捕魚直接開始，不必先走一段 */ if (seg === 2 && !spec.goal2) seg = 3
    try {
      for (let i = seg; i < 4; i++) {
        if (i === 2 && !spec.goal2) continue
        this.seg = i
        // 等候寫入時停掉上一段的計時與操作，下一段 setup 會解除。
        g.tick = null; g.lock = true
        // 追蹤也要先取得場次，否則兩頁可以同時出發。
        for (;;) {
          const saved = await this.keep(i)
          if (tk === this.tk && g.paused) await g.until(() => !g.paused)
          if (tk !== this.tk) return
          if (saved === true) break
          if (saved !== false) { this.stop(); this.onDone?.('狩獵進度已變更'); return }
          if (!await this.retrySave(tk)) return
        }
        await run[i]()
        if (tk !== this.tk) return
      }
      await this.result()
    } catch (e) { if (e instanceof Cancel || tk !== this.tk) return; console.error(e); this.m.onFail?.() }
  }
  stop() { this.tk++; this.on = false; this.m.redo = null; this.g.hud.wind(null); this.clearObjs() }
  /** 現在的天色：第二段以後時間往後走 */
  private get sky() { const s = this.spec; return s.goal2 && this.seg >= 2 ? LATER[s.sky] ?? s.sky : s.sky }
  private at: [number, number] = [0, 0]; private hd: [number, number] = [0, 0]
  private clearObjs() { for (const o of this.objs) o.removeFromParent(); this.objs = [] }
  private put(o: THREE.Object3D, x: number, z: number, y = 0) { o.position.set(x, ground(x, z) + y, z); this.g.scene.add(o); this.objs.push(o); return o }
  private setup(x: number, z: number, yaw: number, music: string) {
    const g = this.g, s = this.spec, sk = this.sky, p = this.m.setup(false, 'adult', x, z, yaw, 1, sk)
    const icon = (goal: Goal) => goal === 'ferry' ? 'lift' : goal === 'fish' ? 'fish' :
      goal === 'guard' || goal === 'ambush' ? 'roar' : goal === 'duel' ? 'push' : 'bite'
    g.hud.huntSteps(icon(s.goal),s.goal2 && icon(s.goal2),this.seg)
    g.weather.set(sk === 'rain' || sk === 'storm' ? sk : sk === 'gale' ? 'storm' : 'clear', true); g.audio.loop('music', music, music === 'm_boss' ? 0.55 : 0.5, 1.5); g.audio.loop('amb', sk === 'night' ? 'amb_night' : AREAS[s.area].amb, 0.6); G.uWind.value.z = sk === 'storm' ? 0.95 : sk === 'erupt' ? 0.8 : sk === 'mist' ? 0.2 : 0.42; this.kids = []; this.ally = null; this.spawnKids(p); p.swims = !save.precise || SOUTH.includes(s.area); for (const k of this.kids) k.swims = p.swims; g.tick = null; g.hud.wind(null); p.data.skillGlow = false; g.vista = s.area === 'ash' ? 1 : s.area === 'coast' ? 0.8 : 0.4; if (s.area === 'caldera') g.fx.mood('ash'); if (s.area === 'ash') { if (sk !== 'storm') g.fx.mood('ash'); this.quake() } return p
  }
  private tune(m: string) { this.g.audio.loop('music', m, m === 'm_boss' ? 0.55 : 0.5, 1.2) }
  /** 這一窩孩子跟著出門 */
  private spawnKids(p: Actor, at?: [number, number][]) { const g = this.g, F = save.h.fam, f = formOf(F.age); this.kids = F.names.map((n, i) => { const [x, z] = at?.[i] ?? D2(p.x, p.z, p.yaw + Math.PI + (i ? 0.5 : -0.5), 6 + i * 2), k = g.spawn(f.f.kind, f.S * (i ? 0.92 : 1), x, z, p.yaw, { tint: i ? [1.08, 0.94, 0.80] : [0.92, 0.98, 1.0] }); k.name = n; k.solid = false; k.data.kid = i; k.brain = B.kid(5 + i * 2.2, i ? 3.2 : -3.2); return k }) }
  /** 以前離巢的孩子就住在這一區：聽見動靜會來幫忙 */
  private friend(goal: Goal) {
    const g = this.g, p = g.player, F = save.h.fam.grown.filter((x) => x.a === this.spec.area), f = F[(this.spec.seed >>> 3) % Math.max(1, F.length)]; if (!f || goal === 'fish' || goal === 'ambush' || goal === 'ferry' || goal === 'pincer') return; const [x, z] = D2(p.x, p.z, p.yaw + 2.2, 24), a = g.spawn('rex', 0.88, x, z, p.yaw, { tint: [0.96, 0.90, 0.78] }); this.ally = a; a.name = f.n; a.solid = false; a.data.kid = 2; a.data.cd = 9; a.brain = B.kid(11, 6.5)
    g.later(3.4, () => { if (this.ally !== a || !g.actors.includes(a)) return; a.roar(1.8, 'roar_rival', 0.6); g.hud.toast(f.n, 2, 'good') })
    if (goal === 'guard') a.brain = (q, dt) => { q.data.cd -= dt; const [nx, nz] = LM.nest
      let r: Actor | undefined, best = Infinity
      if (q.data.cd <= 0) for (const o of g.actors) if (o.kind === 'raptor' && !o.dead && Math.hypot(o.x - nx, o.z - nz) < 26) {
        const distance = o.dist(q)
        if (distance < best) { r = o; best = distance }
      }
      if (!r || q.data.cd > 0) { const dir = Math.atan2(nx - p.x, nz - p.z), x = nx + Math.sin(dir) * 11, z = nz + Math.cos(dir) * 11; if (Math.hypot(x - q.x, z - q.z) > 3) q.go(x, z, q.walk * 1.5); else q.stop(); return } q.go(r.x, r.z, 8); if (r.gap(q.x, q.z) < 3.4) { q.data.cd = 5; q.strike(1); r.onBite?.('side', q); g.audio.play('snap', { x: q.x, z: q.z, vol: 0.7 }) } }
  }
  private follow() { this.kids.forEach((k, i) => { k.target = {}; k.brain = B.kid(5 + i * 2.2, i ? 3.2 : -3.2) }) }
  private kidSay(i: number, s = 'chirp1') { const k = this.kids[i % this.kids.length]; if (!k) return; const f = formOf(save.h.fam.age).i; this.g.audio.play(f === 0 ? s : 'growl_juv', { x: k.x, z: k.z, vol: 0.8, ref: 16, rate: f === 0 ? 1 : f === 1 ? 1.5 : 1.15 }); k.target.jaw = 0.8; this.g.later(0.4, () => { k.target.jaw = 0 }) }
  /** 長大一點的孩子會幫忙咬：每隔一陣子衝上去咬一口再跑開 */
  private assist(t: Actor, dt: number) {
    if (t.dead) return
    const g = this.g, age = save.h.fam.age
    let f = 0
    while (f + 1 < FORMS.length && age >= FORMS[f + 1].at) f++
    const count = f ? this.kids.length : 0
    for (let i = 0; i < count + (this.ally ? 1 : 0); i++) {
      const k = i < count ? this.kids[i] : this.ally!, d = k.data; d.cd = (d.cd ?? 5 + d.kid * 4) - dt; if (d.go) { k.go(t.x, t.z, 9.4); d.go -= dt; if (t.gap(k.x, k.z) < k.S * 3.4 + 0.6) { d.go = 0; d.cd = 11 - f * 1.5 + Math.random() * 3; k.strike(1); k.brain = d.old; if (!t.danger && t.state !== 'charge' && !g.latch && !g.grap && t.onBite) { const r = t.onBite('side', k); if (r === 'hit' || r === 'crit') { t.hurtT = 0.2; g.audio.play('snap', { x: t.x, z: t.z, vol: 0.7, rate: 1.4 }) } } } else if (d.go <= 0) { k.brain = d.old; d.cd = 5 } } else if (d.cd <= 0 && k.dist(t) < 40 && !g.grap) { d.go = 4; d.old = k.brain; k.brain = null; this.kidSay(d.kid) } }
  }
  private trail(ax: number, az: number, bx: number, bz: number, k = 1.5) { const a = Math.atan2(bx - ax, bz - az), d = Math.hypot(bx - ax, bz - az), n = Math.min(26, Math.floor(d / 2.6)); for (let i = 1; i < n; i++) { const [x, z] = D2(ax, az, a, i * d / n), s = i % 2 ? 0.7 : -0.7; this.g.fx.print(x + Math.cos(a) * s, z - Math.sin(a) * s, a, k * 1.35, 4) } }
  // ---- 第一段：循著腳印找到獵物
  private async track() {
    const g = this.g, s = this.spec, A = AREAS[s.area], [ex, ez] = A.e, [cx, cz] = A.c, r = rng(s.seed + 5), a = Math.atan2(cx - ex, cz - ez), L = Math.hypot(cx - ex, cz - ez), p = this.setup(ex, ez, a, s.sky === 'night' ? 'm_night' : s.area === 'coast' ? 'm_coast' : 'm_dawn')
    const side = r() < 0.5 ? 1 : -1, w = (t: number, o: number): [number, number] => [ex + Math.sin(a) * L * t + Math.cos(a) * o, ez + Math.cos(a) * L * t - Math.sin(a) * o], P = [w(0.32, side * 9), w(0.62, -side * 7)]
    if (s.area !== 'nest') this.amber(...w(0.42, -side * 27)); g.tick = (dt) => { this.t += dt }; g.later(1.2, () => this.kidSay(0)); g.later(2.1, () => this.kidSay(1, 'chirp2'))
    let from: [number, number] = [p.x, p.z]; const wisp = { a: [p.x, p.z] as [number, number], b: P[0] }; g.tick = (dt) => { this.t += dt; if (Math.random() < dt * 16) { const u = Math.random(), x = lerp(wisp.a[0], wisp.b[0], u), z = lerp(wisp.a[1], wisp.b[1], u); if (Math.hypot(x - p.x, z - p.z) < 46) g.fx.p(x + (Math.random() - 0.5) * 1.6, ground(x, z) + 0.4, z + (Math.random() - 0.5) * 1.6, { vx: Math.sin(a) * 1.1, vz: Math.cos(a) * 1.1, vy: 0.28, s: 0.5, gs: 0.55, life: 2.2, a: 0.26, c: [1.25, 0.86, 0.42] }) } }
    for (const [i, q] of P.entries()) { wisp.a = from; wisp.b = q; this.trail(from[0], from[1], q[0], q[1], s.goal === 'duel' ? 1.9 : 1.4); if (i) g.objective = { x: q[0], z: q[1], near: 6 }; else this.m.goal('追蹤', { x: q[0], z: q[1], near: 6 }); await g.until(() => this.m.near(q[0], q[1], 8)); from = q; g.audio.play('rustle', { vol: 0.5 }); if (!i) { this.kidSay(1) } }
  }
  /** 活火山：噴一下、地面一震，幾塊火石落在附近（紅圈先預告）；裂縫冒火星和煙 */
  private quake() {
    const g = this.g, p = g.player, big = this.sky === 'erupt', vents = [0, 1, 2, 3].map((i) => { const [x, z] = D2(p.x, p.z, p.yaw + (i % 2 ? 0.55 : -0.5) + i * 0.1, 22 + i * 13); return [x, z] }); let next = 0.9, em = 0
    const go = async () => { while (g.player === p) { const dt = await this.dt(); em += dt * 11; while (em > 1) { em--; const [x, z] = D2(p.x, p.z, g.cy + (Math.random() - 0.5) * 1.7, 5 + Math.random() * 30), y = ground(x, z); if (y > 0.4) g.fx.p(x, y + 0.1, z, { vx: 0.8, vz: 0.4, vy: 1.6 + Math.random() * 2.6, s: 0.10 + Math.random() * 0.10, gs: -0.025, life: 2.4, a: 1, c: [4.2, 1.35, 0.25] }) } if (Math.random() < dt * 5) { const v = vents[(Math.random() * 4) | 0], y = ground(v[0], v[1]); if (y > 0.4) g.fx.p(v[0] + (Math.random() - 0.5) * 2, y + 0.4, v[1] + (Math.random() - 0.5) * 2, { vx: 1.2, vz: 0.5, vy: 3.2, s: 1.4, gs: 1.5, life: 3.4, a: 0.30, c: [0.30, 0.28, 0.28] }) }
      if ((next -= dt) > 0 || g.cine) continue; next = (big ? 6.5 : 10) + Math.random() * 4; g.volcano.burst(1); g.audio.play('boom', { vol: big ? 0.85 : 0.6, rate: 0.85 + Math.random() * 0.25 }); g.addShake(big ? 0.42 : 0.28); const n = g.focus ? 1 : big ? 3 : 2; for (let i = 0; i < n; i++) g.later(0.7 + i * 0.55 + Math.random() * 0.3, () => { if (g.player !== p || !this.on) return; const sd = (i % 2 ? 1 : -1) * (Math.random() < 0.5 && g.focus ? -1 : 1); for (let k = 0; k < 6; k++) { const [x, z] = D2(p.x, p.z, g.cy + sd * (0.22 + Math.random() * 0.42), 15 + Math.random() * 13); if (ground(x, z) < 0.3 || g.focus && g.focus.gap(x, z) < 6) continue; this.zap(x, z, 'bomb'); return } }) } }
    void go().catch((e) => { if (!(e instanceof Cancel)) throw e })
  }
  /** 可選的岔路：琥珀 */
  private amber(x: number, z: number) { if (this.flag.amber) return; const g = this.g, tk = this.tk; let bx = x, bz = z; for (let i = 0; i < 30 && (ground(bx, bz) < 0.4 || this.crowd(bx, bz) > 1); i++) { const q = i * 2.4, k = Math.sqrt(i) * 3; bx = x + Math.cos(q) * k; bz = z + Math.sin(q) * k } const m = relic('amber', 1.5); this.put(m, bx, bz, 0.35); let tt = 0; const f = () => { if (this.flag.amber) return; tt++; if (tt % 14 === 0) g.fx.p(bx + (Math.random() - 0.5) * 1.4, ground(bx, bz) + 0.4, bz + (Math.random() - 0.5) * 1.4, { vy: 0.9, s: 0.22, gs: -0.05, life: 1.6, a: 0.9, c: [2.4, 1.3, 0.35] }) }
    const loop = async () => {
      let retryAt = 0
      while (!this.flag.amber && tk === this.tk) {
        f()
        if ((!retryAt || g.time >= retryAt) && this.m.near(bx, bz, 3.4)) {
          const collected = await this.collectAmber()
          if (tk !== this.tk || !this.objs.includes(m)) return
          if (collected === false && !this.flag.amber) {
            if (!retryAt) g.hud.toast('無法存檔', 1.5, 'bad')
            retryAt = g.time + 2
          } else {
            if (collected) {
              g.audio.play('win', { vol: 0.6, rate: 1.2 }); g.hud.pop('amber', 'good')
              g.fx.spark(bx, ground(bx, bz) + 0.8, bz, 1, [2.2, 1.2, 0.3], 14)
            }
            return
          }
        }
        await this.m.frame()
      }
    }
    void loop().catch(e => { if (!(e instanceof Cancel)) throw e }).finally(() => {
      m.removeFromParent()
      const i = this.objs.indexOf(m)
      if (i >= 0) this.objs.splice(i, 1)
    })
  }
  private crowd(x: number, z: number) { let n = 0; this.g.plants.near(x, z, 5, (t) => { if (t.big && Math.hypot(t.x - x, t.z - z) < 5) n++ }); return n }
  // ---- 第二段：主目標
  private async main(goal: Goal, c: [number, number], from: [number, number]) {
    const g = this.g, A = AREAS[this.spec.area], [cx, cz] = c, a = Math.atan2(cx - from[0], cz - from[1]), [x, z] = D2(cx, cz, a + Math.PI, goal === 'guard' ? 9 : goal === 'ferry' ? 1 : 40); this.at = c; this.hd = [A.hide[0] - A.c[0] + cx, A.hide[1] - A.c[1] + cz]; await this.m.cut(); this.setup(x, z, a, goal === 'stalk' || goal === 'ambush' ? 'm_hunt' : goal === 'fish' || goal === 'ferry' ? 'm_coast' : goal === 'guard' ? 'm_night' : 'm_boss'); this.friend(goal); await this[goal](); g.tick = null; g.focus = null; g.hud.eye(0); g.hud.wind(null); g.hud.boss(null); g.objective = null; g.hud.objective(''); g.audio.play('win', { vol: 0.8 }); g.lock = false; await g.wait(1.6)
  }
  private bring(t: Actor) { const g = this.g; g.slow(0.25, 0.9); g.addShake(0.5); g.audio.play('thud', { vol: 1, rate: 0.6 }); g.fx.dust(t.x, t.z, 3, 12, 0.6); g.hud.pop('claw', 'good') }
  /** 帶孩子學伏擊：玩家負責驅趕，孩子負責撲 */
  private async ambush() {
    const g = this.g, [cx, cz] = this.at, [hx, hz] = this.hd, f = formOf(save.h.fam.age), S = clamp(f.S * 2.1, 0.36, 0.62), need = 3; meet('ornitho'); const away = Math.atan2(cx - hx, cz - hz); let n = 0
    const add = (i: number) => { const [x, z] = D2(cx, cz, away + (i % 5 - 2) * 0.35, 8 + (i * 5) % 17), o = g.spawn('ornitho', S * (0.9 + (i % 4) * 0.06), x, z, i * 1.7, { tint: i % 2 ? [1.05, 1, 0.95] : [0.9, 0.95, 1.02] }); o.solid = false; o.data.drive = true
      const driven = B.driven({ cx: (cx + hx) / 2, cz: (cz + hz) / 2, R: 52, tx: hx, tz: hz })
      // 玩家在背後吼對方向後，受驚的獵物往伏擊點跑，避免反覆繞過孩子。
      o.brain = (a,dt) => {
        if (a.data.flushed) { a.go(hx,hz,a.run); return }
        driven(a,dt)
        if (!save.precise && a.data.onRoar && !a.data.driveHook) {
          const roar = a.data.onRoar
          a.data.driveHook = true
          a.data.onRoar = () => {
            if (g.player.data.skillGlow && Math.abs(wrap(g.player.to(a)-Math.atan2(hx-a.x,hz-a.z))) < 1.6) a.data.flushed = true
            return roar()
          }
        }
      }
       o.onBite = () => { o.dead = true; o.brain = null; g.later(4, () => g.remove(o)); return 'hit' }; return o }
    let k = 0; for (; k < 6; k++) add(k); const spots = this.kids.map((_, i) => D2(hx, hz, away + (i ? 1.57 : -1.57), 3.4 + S * 2)), reach = 7 + f.S * 9
    this.kids.forEach((kd, i) => { const [sx, sz] = spots[i]; kd.place(...D2(sx, sz, away + Math.PI, 5), away); let st = 0, cd = 0, pr: Actor | null = null; kd.brain = (q, dt) => { cd -= dt; if (st === 0) { if (Math.hypot(sx - q.x, sz - q.z) > 1.4) { q.target.crouch = 0; q.target.lower = 0; q.go(sx, sz, 5) } else { q.stop(); q.wantYaw = away; q.target.crouch = 0.95; q.target.lower = 0.5; let o: Actor | undefined, best = reach; for (const e of g.actors) if (e.kind === 'ornitho' && !e.dead && e.sp > 1.5) { const d = e.dist(q); if (d < best) { best = d; o = e } } if (o && cd <= 0 && g.coach.done('drive')) { st = 1; pr = o; o.dead = true; q.target.crouch = 0; q.target.lower = 0; q.target.jaw = 1.3; const dur = 0.5, tx = o.x + Math.sin(o.yaw) * o.sp * dur * 0.8, tz = o.z + Math.cos(o.yaw) * o.sp * dur * 0.8; q.wantYaw = Math.atan2(tx - q.x, tz - q.z); q.jumpTo(tx - Math.sin(q.wantYaw) * q.front * 0.6, tz - Math.cos(q.wantYaw) * q.front * 0.6, dur, 0.9 + q.S * 2); g.slow(0.22, 0.8); this.kidSay(i, 'chirp2'); q.t = 0 } } } else if (st === 1) { if (!q.leap) { st = 2; q.t = 0; const o = pr!; o.brain = null; o.stop(); o.threat(null); o.target = { fall: 1 }; g.audio.play('thud', { x: o.x, z: o.z, vol: 0.9 }); g.audio.play('squawk2', { x: o.x, z: o.z, vol: 0.8, rate: 0.8 }); g.fx.dust(o.x, o.z, S * 3, 9, 0.5); g.addShake(0.3); n++; g.hud.pips(n, need); g.later(9, () => g.remove(o)) } } else { q.stop(); q.target.eat = 0.8; q.target.jaw = 0.4 + 0.4 * Math.sin(q.t * 7); if (q.t > 4.5) { st = 0; q.target = {}; cd = 0.5 } } } })
    g.coach.skillAs = 'drive'; g.hud.pips(0, need); this.m.goal(GOALS.ambush.name, { x: hx, z: hz, near: 3, h: 3 }); const p = g.player, [bx, bz] = D2(cx, cz, away, 34); const st = this.m.clear(bx, bz, away + Math.PI, 'adult'); p.place(st[0], st[1], away + Math.PI); g.cy = away + Math.PI; g.snapCam(); let look = 0, aimed = false
    g.tick = (dt) => { this.t += dt; let count = 0, best = Infinity, near: Actor | undefined
      for (const o of g.actors) if (o.kind === 'ornitho' && !o.dead) {
        count++; const d = o.dist(p); if (d < best) { best = d; near = o }
      }
      if (count < 5) add(k++); look += dt; if (g.objective) { const hd = Math.hypot(hx - p.x, hz - p.z), O = g.objective; let ok = false; /* 先繞到獵物背後（腳印），對準了再吼、往孩子埋伏的地方趕（閉眼） */ if (near) { const a = Math.atan2(hx - near.x, hz - near.z), off = Math.abs(wrap(p.to(near) - a)); aimed = ok = near.dist(p) < (aimed ? 30 : 26) && off < (save.precise ? aimed ? 1.0 : .7 : 1.55); if (ok) { O.x = hx; O.z = hz; O.near = 14; O.icon = 'hid' } else { O.x = near.x - Math.sin(a) * 12; O.z = near.z - Math.cos(a) * 12; O.near = 3; O.icon = 'foot' } } p.data.skillGlow = ok; if (hd < 13 && !ok && look > 3) { look = 0; g.hud.pop('hid', 'bad') } } }
    await g.until(() => n >= need); g.coach.skillAs = null; p.data.skillGlow = false
  }
  /** 潛行：速度、距離、風向、天候決定會不會被發現 */
  private async stalk() {
    const g = this.g, s = this.spec, [cx, cz] = this.at, sk = this.sky, p = g.player, H: Actor[] = []; meet('edmonto'); for (let i = 0; i < 6; i++) { const q = i * 1.05 + 0.4, r = 8 + (i % 3) * 5, h = g.spawn('edmonto', [1.05, 0.96, 0.88, 1.0, 0.68, 0.92][i], cx + Math.cos(q) * r, cz + Math.sin(q) * r, q * 2); h.data.o = (i % 4) * 4 - 6; h.data.quiet = true; h.brain = B.herd(cx, cz, 34, h.x, h.z, 1); H.push(h) }
    const t = g.spawn('edmonto', 0.84, cx - 8, cz - 6, 1.2, { tint: [1.18, 0.98, 0.76] }); t.max = t.hp = 11 + this.lv * 2; t.data.kicks = true; t.data.quiet = true; t.data.o = -9; t.brain = B.herd(cx, cz, 34, cx - 8, cz - 6, save.precise ? .70 : .33); H.push(t); let down = false, al = 0, bit = false, prevX = p.x, prevZ = p.z; const nm = '跛腳的鴨嘴龍', wa = rng(s.seed + 9)() * TAU; G.uWind.value.x = Math.sin(wa); G.uWind.value.y = Math.cos(wa)
    t.data.canBite = () => !t.dead && g.coach.done('sneak')
    t.onBite = () => { if (!t.data.canBite()) return null; const sneak = !bit && t.state === 'idle'; if (!bit) { bit = true; g.coach.reach = 50; g.hud.soft(false); this.tune('m_boss') } if (sneak) g.hud.pop('claw', 'good'); t.hp -= sneak ? 4 : 1; g.hud.boss(nm, t.hp / t.max); g.audio.play('honk', { x: t.x, z: t.z, vol: 0.8, rate: 0.9 }); if (t.state === 'idle') t.data.alarm = true; if (t.hp <= 0) { t.dead = true; down = true; t.brain = null; t.stop(); t.threat(null); t.target = { fall: 1 } } return sneak ? 'crit' : 'hit' }
    this.m.goal(GOALS.stalk.name, { x: 0, z: 0, near: 8, h: 4.6, a: t }); void this.m.at(() => t.dist(p) < 30, () => g.hud.boss(nm, t.hp / t.max)); /* 示範只推一小段，搖桿裡畫一個小圈：推在圈裡就是慢慢走 */ g.coach.reach = SOFT_DRAG; g.hud.soft(true); const cover = sk === 'rain' ? 0.5 : sk === 'storm' ? 0.4 : sk === 'night' ? 0.6 : sk === 'mist' ? 0.55 : 1
    g.tick = (dt) => { this.t += dt; if (!bit && !g.coach.done('sneak')) {
        const I = g.input, m = Math.hypot(I.mx, I.my)
        const toward = p.to(t), progress = (p.x - prevX) * Math.sin(toward) + (p.z - prevZ) * Math.cos(toward)
        g.coach.sneak(dt, m > 0.1 && m < SNEAK && progress > dt * 0.15 && p.sp < p.walk * 1.15)
        prevX = p.x; prevZ = p.z
        if (m >= SNEAK) g.coach.urge(1.2, true)
      }
      if (!bit && !save.precise && g.coach.done('sneak') && (t.state !== 'idle' || this.flag.unseen === false)) {
        g.coach.reach = 50; g.hud.soft(false)
      }
      if (bit) { g.hud.eye(0); g.hud.wind(null); this.assist(t, dt); return } let n: Actor | undefined, nd = 1e9; for (const h of H) if (!h.dead && h.state === 'idle') { const q = h.dist(p); if (q < nd) { nd = q; n = h } } if (!n) { al = 0; g.hud.eye(0); return } const d = n.dist(p), y = p.to(n), up = Math.sin(y) * G.uWind.value.x + Math.cos(y) * G.uWind.value.y, noise = p.sp < 0.4 ? 0.04 : p.sp < p.walk * 1.15 ? 0.26 : 1; al = clamp(al + (noise * smooth(44, 11, d) * (up > 0.35 ? 1.7 : up < -0.2 ? 0.7 : 1) * cover * 0.95 - (noise < 0.1 ? 0.2 : 0.07)) * dt); if (noise === 1 && al > 0.3) g.coach.urge(1.2, true); /* 推太大力：馬上再示範一次輕輕推 */ g.hud.eye(al); g.hud.wind(Math.atan2(G.uWind.value.y * Math.sin(g.cy) - G.uWind.value.x * Math.cos(g.cy), G.uWind.value.x * Math.sin(g.cy) + G.uWind.value.y * Math.cos(g.cy)), up > 0.35); if (Math.random() < dt * 7) { const [x, z] = D2(p.x, p.z, Math.random() * TAU, 5); g.fx.p(x, ground(x, z) + 2.5, z, { vx: G.uWind.value.x * 7, vz: G.uWind.value.y * 7, s: 0.5, gs: 0.4, life: 1.5, a: 0.13, c: up > 0.35 ? [1.4, 0.7, 0.3] : [0.7, 0.8, 0.75] }) } if (al >= 1) { al = 0; this.flag.unseen = false; bit = false; for (const h of H) h.data.alarm = true; g.hud.pop('eye', 'bad'); g.audio.play('honk', { x: n.x, z: n.z, vol: 1 }) } }
    await g.until(() => down); for (const h of H) h.data.alarm = true; this.bring(t)
  }
  private async duel() {
    const g = this.g, s = this.spec, [cx, cz] = this.at, p = g.player, R = rng(s.seed + 3), nm = ['斷角', '裂顎', '黑尾', '獨眼', '灰背', '疤臉'][Math.floor(R() * 6)], tint = seedPick(R, [[0.62, 0.52, 0.48], [1.15, 0.80, 0.55], [0.70, 0.78, 0.86], [0.95, 0.72, 0.62]] as [number, number, number][]); const r = g.spawn('rex', 1.0 + this.lv * 0.02, cx + 4, cz + 4, p.yaw + Math.PI, { tint, mark: seedPick(rng(s.seed + 5), RED) }); r.name = 'rival'; meet('rex'); let down = false; r.brain = (a) => { a.stop(); a.face(p) }
    this.m.goal(GOALS.duel.name, { x: 0, z: 0, near: 16, h: 6.5, a: r }); await g.until(() => r.dist(p) < 32); g.lock = true; p.stop(); p.wantYaw = p.to(r); r.brain = null; r.wantYaw = r.to(p); const a0 = p.to(r), mx = (p.x + r.x) / 2, mz = (p.z + r.z) / 2; g.hud.cine(true); g.cineT = 0; g.cine = (t, pos, look) => { const q = a0 + 1.2 - t * 0.08; pos.set(mx + Math.sin(q) * 24, ground(mx, mz) + 2.4, mz + Math.cos(q) * 24); look.set(mx, ground(mx, mz) + 3.6, mz); return 46 }; r.roar(2.4, 'roar_rival', 1); g.addShake(0.6); await g.wait(1.7); p.roar(2, 'roar', 1); await g.wait(1.5); g.cine = null; g.cy = a0; g.snapCam(); g.hud.cine(false); g.lock = false
    r.state = 'stalk'; r.t = 0; g.focus = r; g.hud.boss(nm, 1); g.objective = null; g.hud.objective(''); r.brain = B.rival({ hp: 16 + this.lv * 2, onHp: (f) => g.hud.boss(nm, f), onDown: () => { down = true }, onRoarOff: () => { g.skillCd = 0; p.data.skillGlow = true; g.later(3.2, () => { p.data.skillGlow = false }) } }); g.tick = (dt) => { this.t += dt; this.assist(r, dt) }; await g.until(() => down); p.data.skillGlow = false; await this.m.yields(r, 'growl')
  }
  private async trike() {
    const g = this.g, s = this.spec, [cx, cz] = this.at, p = g.player, R = rng(s.seed + 4); meet('trike'); let left = 2; const calf = g.spawn('trike', 0.5, cx + 12, cz + 14, 1); calf.brain = B.graze(cx + 12, cz + 14, 4)
    const T = [0, 1].map((i) => { const t = g.spawn('trike', 1.1 - i * 0.1, cx + (i ? 9 : -6), cz + (i ? 6 : -3), p.yaw + Math.PI, { tint: i ? [1.1, 0.95, 0.8] : [0.88, 0.92, 0.96] }); t.data.nm = i ? '母三角龍' : '公三角龍'; t.brain = B.charger({ hp: 7 + this.lv, dmg: 0.21, R: 27, every: i ? 3.4 + R() : 1.7, grap: true, onHp: (f) => { g.focus = t; g.hud.boss(t.data.nm, f) }, onDown: () => { left--; t.brain = null; t.stop(); t.dead = true; t.target = { lower: 0.8, fall: 0.25 }; g.audio.play('bellow', { x: t.x, z: t.z, vol: 0.9, rate: 0.75 }); g.hud.pop('claw', 'good'); g.slow(0.3, 0.7); g.later(1.4, () => { if (!g.actors.includes(t)) return; t.target = {}; const y = p.to(t); t.brain = B.walkTo(t.x + Math.sin(y) * 80, t.z + Math.cos(y) * 80, t.walk * 1.6) }) } }); return t })
    this.m.goal(GOALS.trike.name, { x: 0, z: 0, near: 14, h: 5, a: T[0] }); await g.until(() => T[0].dist(p) < 34 || T[1].dist(p) < 34); g.focus = T[0]; g.hud.boss(T[0].data.nm, 1); g.tick = (dt) => { this.t += dt; const a = T[0].dead ? T[1] : T[0]; if (a.dead) return; if (!g.focus || g.focus.dead) { g.focus = a; g.hud.boss(a.data.nm, a.hp / a.max) } if (g.objective) g.objective.a = a; this.assist(a, dt) }; await g.until(() => left <= 0); calf.brain = B.walkTo(calf.x + 40, calf.z + 40, 4); await g.wait(1.2)
  }
  /** 叼孩子過河：成家的孩子在對岸等，把牠那一窩一隻一隻叼過去 */
  private async ferry() {
    const g = this.g, s = this.spec, p = g.player, R = rng(s.seed + 6), center = s.area === 'bay' ? -38 : RX, Z = bigZ(center), N = 2; if (this.sky === 'dawn') G.uFogP.value.x = .0082; p.swims = true; meet('croc'); const mx = center + 5, mz = bigZ(mx) + 43, mum = g.spawn('rex', 0.86, mx, mz, Math.PI, { tint: [1.16, 1.02, 0.86] }); mum.solid = false; mum.name = elder(); mum.brain = (a) => { a.stop(); a.face(p) }; this.kids.forEach((k, i) => { k.place(center - 9 - i * 4, Z - 34 - i * 2, 0.4); k.brain = wait() })
    const K = Array.from({ length: N }, (_, i) => { const k = g.spawn('baby', 0.21 - i * 0.012, center - 3 + i * 6.5, Z - 32.5 - i, 2.9, { tint: i ? [1.1, 0.96, 0.82] : [1, 1, 1] }); k.solid = false; k.swims = true; k.brain = wait(i ? 'chirp2' : 'chirp1'); return k }), left = [...K]; const C = 2 + (this.lv > 1 ? 1 : 0); for (let i = 0; i < C; i++) { const x = center + (i % 2 ? -1 : 1) * (12 + R() * 16), d = i % 2 ? 14.5 : -13.5, c = g.spawn('croc', 0.6 + R() * 0.14, x, bigZ(x) + d, R() * 6); c.brain = croc({ hx: x, hz: bigZ(x) + d, wait: 0.6 + R(), dmg: 0.12 + this.lv * 0.01 }) }
    let n = 0; g.hud.pips(0, N); g.tick = (dt) => { this.t += dt }; g.later(1, () => g.hud.toast(mum.name, 2, 'good')); this.m.goal(GOALS.ferry.name, null); this.amber(center - 27, Z - 40)
    while (n < N) { const k = left.sort((a, b) => a.dist(p) - b.dist(p))[0]; g.liftable = [...left]; g.objective = { x: k.x, z: k.z, near: 4, h: 1.7, a: k, icon: 'lift' }; await g.until(() => !!g.held); left.splice(left.indexOf(g.held!), 1); g.objective = { x: mx - 4, z: mz - 5, near: 6, h: 2.6 }; await g.until(() => p.z > bigZ(p.x) + 33 && !p.afloat); const q = g.putDown()!; n++; g.hud.pips(n, N); g.audio.play('win', { vol: 0.6 }); q.target.shake = 1; g.later(0.9, () => { q.target.shake = 0; q.brain = B.walkTo(mx - 1.5 + n * 1.4, mz - 5, q.run * 0.7, () => { q.brain = wait('chirp2') }) }) }
    for (const q of g.actors) if (q.kind === 'croc') { q.threat(null); q.state = 'gone'; q.t = 0 } g.objective = null; mum.roar(1.8, 'roar_rival', 0.6); g.hud.pop('fam', 'good'); await g.wait(1.6)
  }
  /** 夾擊：和成家的孩子一前一後，輪流引開對手 */
  private async pincer() {
    const g = this.g, s = this.spec, [cx, cz] = this.at, p = g.player, R = rng(s.seed + 7), rx = R() < 0.4, k = g.spawn('rex', 0.86, ...D2(p.x, p.z, p.yaw + 0.5, 9), p.yaw, { tint: [1.16, 1.02, 0.86] }), t = g.spawn(rx ? 'rex' : 'trike', rx ? 1.0 : 1.16, cx, cz, p.yaw + Math.PI, rx ? { tint: [0.92, 0.88, 0.82], mark: [0.60, 0.08, 0.05] } : { tint: [1.05, 0.9, 0.82] }); if (!rx) meet('trike'); k.solid = false; k.brain = B.kid(8, 5); g.later(1.2, () => { k.roar(1.6, 'roar', 0.5); g.hud.toast(elder(), 2, 'good') }); const nm = rx ? '闖入者' : '三角龍'
    t.brain = (a) => { a.stop(); a.face(p) }; this.m.goal(GOALS.pincer.name, { x: 0, z: 0, near: 13, h: 5, a: t }); g.tick = (dt) => { this.t += dt }; await g.until(() => t.dist(p) < 27); this.tune('m_boss'); await pinch(this.m, k, t, nm, 14 + this.lv * 2, (dt) => { this.t += dt })
  }
  private async anky() {
    const g = this.g, s = this.spec, [cx, cz] = this.at, p = g.player; meet('anky'); let down = false; const t = g.spawn('anky', 1.2, cx, cz, p.yaw, { tint: s.area === 'ash' ? [0.72, 0.70, 0.72] : [1, 1, 1] }); t.brain = B.clubber({ hp: 12 + this.lv * 2, dmg: 0.25, onHp: (f) => g.hud.boss('甲龍', f), onDown: () => { down = true } }); this.m.goal(GOALS.anky.name, { x: 0, z: 0, near: 13, h: 3.4, a: t }); await g.until(() => t.dist(p) < 26); g.focus = t; g.hud.boss('甲龍', 1)
    let rock = 6; g.tick = (dt) => { this.t += dt; if ((rock -= dt) <= 0 && t.hp / t.max < 0.7) { rock = 5 + Math.random() * 3; const x = p.x + Math.sin(p.yaw) * p.sp * 0.8 + (Math.random() - 0.5) * 6, z = p.z + Math.cos(p.yaw) * p.sp * 0.8 + (Math.random() - 0.5) * 6; this.zap(x, z, s.sky === 'erupt' || s.area === 'ash' ? 'bomb' : 'rock') } }; await g.until(() => down); await this.m.yields(t, 'bellow')
  }
  /** 天上掉下來的危險：火石、落石、雷 */
  private zap(x: number, z: number, k: 'bomb' | 'rock' | 'bolt') { const g = this.g, p = g.player; if (k !== 'bolt') { g.fx.bomb(x, z, 3.4, 1.7, () => { g.audio.play('bomb', { x, z, vol: 1, ref: 24 }); g.addShake(0.4, x, z); if (Math.hypot(p.x - x, p.z - z) < 3.4 + p.r * 0.5) g.hurt(0.12, { x, z }, 6) }); return } const d = new Danger(g.scene, 'circle', x, z, 0, 4.4, Math.PI, 1.6, 0x9fc4ff), tick = async () => { while (d.left > 0) d.update(await this.dt()); g.hazards.delete(d); d.end(); const a = Math.atan2(x - g.cam.position.x, z - g.cam.position.z); g.weather.strike(g.cam.position, a, Math.hypot(x - g.cam.position.x, z - g.cam.position.z)); g.fx.spark(x, ground(x, z) + 0.5, z, 2, [2, 2.4, 3], 16); g.fx.dust(x, z, 2.4, 9, 0.6); g.addShake(0.6, x, z); g.plants.near(x, z, 7, (t) => { if (!t.big && Math.hypot(t.x - x, t.z - z) < 7) { g.plants.break(t, Math.random() - 0.5, Math.random() - 0.5, 6); g.audio.play('treefall', { x, z, vol: 0.8, ref: 22 }) } }); if (Math.hypot(p.x - x, p.z - z) < 4.4) g.hurt(0.14, { x, z }, 7) }; g.hazards.add(d); void tick().catch((e) => { g.hazards.delete(d); d.end(); if (!(e instanceof Cancel)) throw e }) }
  private async dt() { const g = this.g, t = g.time; await this.m.frame(); return g.time - t }
  /** 海邊捕魚：看準魚影咬下去，丟給岸上的孩子；滄龍會從深水衝上來 */
  private async fish() {
    const g = this.g, s = this.spec, p = g.player; meet('fish'); const z0 = 44, need = 6, sx = (z: number) => { let x = 180; while (ground(x, z) > -0.05 && x < 250) x += 1; return x }, X0 = sx(z0); let n = 0, wait = 0
    type F = { bite?: NonNullable<Game['eatable']>; m: THREE.Mesh; x: number; z: number; a: number; sp: number; t: number; home: number; scare: number; got: boolean }; const F: F[] = []; const mk = (i: number) => { const m = relic('fish', 2.2 + (i % 3) * 0.35), z = z0 + (i - 3) * 9 + Math.random() * 5, f = { m, x: sx(z) + 8 + Math.random() * 6, z, a: Math.random() * TAU, sp: 1.4, t: Math.random() * 9, home: z, scare: 0, got: false }; g.scene.add(m); this.objs.push(m); F.push(f); return f }; for (let i = 0; i < 7; i++) mk(i)
    this.kids.forEach((k, i) => { const x = X0 - 7 - i * 2, z = z0 + i * 5 - 2; k.place(x, z, 1.57); k.brain = (a) => { a.go(x, clamp(p.z + (i ? 4 : -4), z0 - 26, z0 + 26), Math.abs(a.z - clamp(p.z + (i ? 4 : -4), z0 - 26, z0 + 26)) > 2 ? 4 : 0); if (a.wantSp === 0) a.wantYaw = 1.57 } })
    /* 一開場就站在淺灘裡，魚影在腳邊；太久沒叼到，最近的一條會自己游過來 */ let px = X0; while (ground(px, z0) > -0.5 && px < X0 + 24) px++; g.vista = 0.15; p.place(px, z0, 1.57); g.cy = 1.57; g.snapCam(); let since = 0; F.slice(0, 3).forEach((f, i) => { const [x, z] = D2(p.x, p.z, 1.57 + (i - 1) * 0.42, p.front + 1.2 + i * 1.5); f.x = x; f.z = z; f.home = z; f.sp = 0.7 }); if (this.seg === 1) this.amber(X0 - 15, z0 - 24); g.hud.pips(0, need); this.m.goal(GOALS.fish.name, { x: X0 + 9, z: z0, near: 7, h: 2 }); let mos: Actor | null = null, mt = 5 - this.lv, mhp = 3; g.eatLab = '叼！'
    const toss = (f: F) => { const k = this.kids[n % 2], x0 = f.x, z0_ = f.z, m = f.m; let u = 0; const go = async () => { while (u < 1) { u += (await this.dt()) / 0.95; const v = Math.min(1, u); m.position.set(lerp(x0, k.x, v), Math.max(ground(k.x, k.z), 0) * v + 0.4 + Math.sin(v * Math.PI) * 6.5, lerp(z0_, k.z, v)); m.rotation.set(v * 9, v * 5, v * 7) } m.position.set(k.x + 0.8, ground(k.x + 0.8, k.z) + 0.16, k.z); m.rotation.set(0, 1, 1.45); g.audio.play('flap', { x: k.x, z: k.z, vol: 0.9, ref: 18 }); this.kidSay(n); k.target.eat = 0.85; k.target.jaw = 0.6; g.later(3, () => { k.target = {}; m.removeFromParent() }) }; void go().catch((e) => { if (!(e instanceof Cancel)) throw e }) }
    const near = () => {
      const x = p.x + Math.sin(p.yaw) * p.front * 0.75, z = p.z + Math.cos(p.yaw) * p.front * 0.75
      let best = Infinity, first: F | undefined
      for (const f of F) if (!f.got) { const d = Math.hypot(f.x - x, f.z - z); if (d < best) { best = d; first = f } }
      return first
    }
    g.tick = (dt) => { this.t += dt; wait -= dt; since += dt; const lure = since > 1.6 && !mos ? near() : null
      /* 走到深處，海流把人慢慢推回淺灘：魚只在淺水，亂推也不會一個人漂到外海 */ const deep = smooth(-0.95, -1.7, ground(p.x, p.z)); if (deep > 0) { p.x -= deep * Math.max(3, p.sp * 1.15) * dt; if (Math.random() < dt * 14 * deep) g.fx.p(p.x + 3 + Math.random() * 3, 0.05, p.z + (Math.random() - 0.5) * 9, { s: 1, gs: 2, life: 1.2, a: 0.4, c: [0.85, 0.92, 0.92] }) }
      /* 魚群跟著人走：落在後面太遠的，從前方外側再游進來 */ for (const f of F) { const o = f.home - p.z; if (f.got || Math.abs(o) < 22) continue; f.home = p.z - Math.sign(o) * (9 + Math.random() * 9); f.z = f.home; f.x = Math.max(sx2(f.home) + 17, p.x + 13); f.a = -1.57; f.scare = 0 }
      for (const f of F) { if (f.got) continue; f.t += dt; const d = Math.hypot(f.x - p.x, f.z - p.z); if (p.sp > p.walk * 1.25 && d < 10 && f.scare <= -2.5 && f !== lure) f.scare = 0.7; f.scare -= dt; let want: number; if (f.scare > 0 && f !== lure) { want = Math.atan2(f.x - p.x, f.z - p.z); f.sp = lerp(f.sp, 9, dt * 6) } else { let tx = Math.max(sx2(f.home) + 9, p.x + 5) + Math.sin(f.t * 0.23 + f.home) * 4.5, tz = f.home + Math.sin(f.t * 0.31) * 9, v = 1.5 + Math.sin(f.t) * 0.6 + (d > 13 ? 4 : 0); if (f === lure && ground(p.x, p.z) < 0.2) { tx = p.x + Math.sin(p.yaw) * p.front * 0.8; tz = p.z + Math.cos(p.yaw) * p.front * 0.8; const L = Math.hypot(tx - f.x, tz - f.z); v = (L < 1.2 ? 0.5 : Math.min(6.5, 2 + since * 0.8)) + p.sp * 0.95; } want = Math.atan2(tx - f.x, tz - f.z); f.sp = lerp(f.sp, v, dt * (f === lure ? 7 : 2)) } const h = ground(f.x, f.z); if (h > -0.36) want = 1.57; const tr = dt * (f === lure ? 9 : 3); f.a += clamp(wrap(want - f.a), -tr, tr); f.x += Math.sin(f.a) * f.sp * dt; f.z += Math.cos(f.a) * f.sp * dt; f.m.position.set(f.x, Math.max(h + 0.32, -0.34 + Math.sin(f.t * 1.7) * 0.12), f.z); f.m.rotation.set(0, f.a + Math.sin(f.t * (6 + f.sp)) * 0.14, 0); if (Math.random() < dt * (1.0 + f.sp * 0.8)) g.fx.p(f.x, 0.04, f.z, { s: 0.7, gs: 2.2, life: 0.9, a: 0.42, c: [0.82, 0.90, 0.90] }) }
      const c = near()
      if (c && Math.hypot(c.x - p.x, c.z - p.z) < p.front + 3.4 && wait <= 0 && !p.leap) {
        if (!c.bite) c.bite = { x: c.x, z: c.z, r: 3.4, fn: () => { const f = c; wait = 0.7; if (f.got) return; f.got = true; g.coach.learn('fish'); since = 0; n++; g.stats.bites++; g.slow(0.25, 0.4); g.audio.play('bigsplash', { x: f.x, z: f.z, vol: 0.55, rate: 1.4 }); g.fx.dust(f.x, f.z, 1.5, 9); g.addShake(0.2); g.hud.pips(n, need); toss(f); F.splice(F.indexOf(f), 1); g.later(5, () => { if (n < need) mk(Math.floor(Math.random() * 7)) }) } }
        c.bite.x = c.x; c.bite.z = c.z; g.eatable = c.bite
      } else g.eatable = null
      if (g.objective && c) { g.objective.x = c.x; g.objective.z = c.z }
      if (!mos && n > 1 && (mt -= dt) <= 0 && ground(p.x, p.z) < -0.35 && n < need) { mt = 15 - this.lv; meet('mosa'); mos = g.spawn('mosa', 0.96, p.x + 34, p.z + 14, -1.57); this.lunge(mos, () => { mhp--; if (mhp <= 0) { this.flag.mosa = true; g.hud.pop('fin', 'good'); mt = 9e9 } }, () => { mos = null }) } }
    const memo = new Map<number, number>(), sx2 = (z: number) => { const k = Math.round(z); let v = memo.get(k); if (v === undefined) { v = sx(k); memo.set(k, v) } return v }
    try { await g.until(() => n >= need); await g.wait(1) } finally { g.eatLab = ''; g.eatable = null }
  }
  /** 滄龍突襲：背鰭與水痕逼近 → 紅圈 → 破水撲出 → 擱淺一下可以反擊 → 退回深水 */
  private lunge(a: Actor, onHit: () => void, done: () => void) {
    const g = this.g, p = g.player; a.data.y = -1.5; a.place(p.x + 36, p.z + (Math.random() - 0.5) * 30, 0); a.sp = 6; a.state = 'come'; a.t = 0; g.audio.play('rumble', { vol: 0.9, rate: 0.8 }); g.hud.pop('fin', 'bad'); let hits = 0
    a.onBite = () => { if (a.state !== 'beach') return null; hits++; onHit(); a.hurtT = 0.3; g.audio.play('mosa', { x: a.x, z: a.z, vol: 0.8, rate: 1.3 }); g.fx.dust(a.x, a.z, 3, 8); a.t = Math.max(a.t, 1.6); return 'crit' }; a.data.onRoar = () => { if (a.state === 'come' && a.danger && a.dist(p) < 20) { a.threat(null); a.state = 'back'; a.t = 0; g.hud.pop('roar', 'good'); return true } return false }
    a.brain = (_, dt) => { const d = a.dist(p); a.wantYaw = a.to(p)
      if (a.state === 'come') { a.wantSp = d > 16 ? 9 : 5; a.data.y = -1.15; if (Math.random() < dt * 26) { const b = D2(a.x, a.z, a.yaw, -2 * a.S); g.fx.p(b[0], 0.05, b[1], { s: 0.9, gs: 1.7, life: 1.1, a: 0.4, c: [0.75, 0.82, 0.82] }) } if (d < 20 && !a.danger) a.threat(new Danger(g.scene, 'circle', p.x, p.z, 0, 4.6, Math.PI, 1.55)); const D = a.danger; if (D) { if (D.left > 0.6) D.set(p.x, p.z, 0); if (D.left <= 0.42) { a.state = 'leap'; a.t = 0; a.solid = false; a.data.y0 = -2; a.data.y1 = Math.max(0.5, ground(D.x, D.z) + 1.3) * 0.7; a.wantYaw = Math.atan2(D.x - a.x, D.z - a.z); const L = Math.hypot(D.x - a.x, D.z - a.z) - a.S * 3.4; a.target.jaw = 1.7; a.jumpTo(a.x + Math.sin(a.wantYaw) * L, a.z + Math.cos(a.wantYaw) * L, 0.62, 3.5); g.audio.play('mosa', { x: a.x, z: a.z, vol: 1 }); g.audio.play('bigsplash', { x: a.x, z: a.z, vol: 1 }); g.fx.splash(a.x, a.z, 4.4); g.addShake(0.5) } } if (ground(p.x, p.z) > 0.4 && !a.danger || a.t > 14) { a.threat(null); a.state = 'back'; a.t = 0 } }
      else if (a.state === 'leap') { if (!a.leap || a.t > 0.6) { const D = a.danger; g.fx.splash(a.x + Math.sin(a.yaw) * a.S * 2, a.z + Math.cos(a.yaw) * a.S * 2, 3.8); g.audio.play('bigsplash', { x: a.x, z: a.z, vol: 0.9, rate: 0.85 }); g.addShake(0.6); if (D?.has(p.x, p.z, p.r * 0.4)) g.hurt(0.24, a, 12); a.threat(null); a.target.jaw = 0.6; a.state = 'beach'; a.t = 0; hits = 0 } }
      else if (a.state === 'beach') { a.wantSp = 0; a.sp = 0; a.wantYaw = a.yaw; a.data.y = a.data.y1; a.data.thrash = 9; a.data.roll = Math.sin(a.t * 7) * 0.22; a.target.jaw = 0.7 + 0.5 * Math.sin(a.t * 6); if (Math.random() < dt * 14) g.fx.dust(a.x + (Math.random() - 0.5) * 6, a.z + (Math.random() - 0.5) * 6, 1.6, 2); if (a.t > 3 || hits > 0 && a.t > 1.9) { a.state = 'back'; a.t = 0; a.data.thrash = 0; a.data.roll = 0 } }
      else { a.target.jaw = 0; a.wantYaw = 1.57; a.wantSp = 0; a.sp = 0; a.x += dt * (3 + a.t * 5); a.data.y = -3.2; if (a.t > 3) { g.remove(a); done() } } }
  }
  /** 連續幾次守巢失敗 */ private soft = 0
  /** 夜間守巢：迅猛龍從四面八方來偷蛋 */
  private async guard() {
    const g = this.g, p = g.player, [nx, nz] = LM.nest; meet('raptor'); this.m.clearEggs(); type E = { m: THREE.Object3D; home: THREE.Vector3; by: Actor | null; lost: boolean }; const E: E[] = []; for (let i = 0; i < 5; i++) { const q = i * 1.256, e = g.props.egg(nx + Math.cos(q) * 0.6, nz + Math.sin(q) * 0.6, 0.24, 0.5); this.objs.push(e.m); E.push({ m: e.m, home: e.m.position.clone(), by: null, lost: false }) }
    this.kids.forEach((k, i) => { k.place(...D2(nx, nz, 2.4 + i * 0.8, 3.4), i * 2); k.brain = (a) => { a.stop(); a.target.crouch = 0.8; a.target.lower = 0.6; a.rig.lookYaw = Math.sin(a.t * 0.8 + i) * 0.9 } }); const total = save.precise ? 13 + this.lv * 2 : 6, /* 上次蛋被偷光：這次慢一點、少一點 */ slack = 1 - Math.min(2, this.soft) * 0.14; let sent = 0, gone = 0, nt = 2.5; let remaining = E.length; const left = () => remaining
    const send = () => { const q = Math.random() * TAU, R = 38, [x, z] = D2(nx, nz, q, R), a = g.spawn('raptor', 0.27 + Math.random() * 0.03, x, z, q + Math.PI, { tint: [0.8, 0.85, 0.95] }); a.solid = false; a.data.raid = true; sent++; if (sent % 3 === 1) g.audio.play('screech', { x, z, vol: 0.9, ref: 22 }); let egg: E | null = null, take = 0, st = 0; const flee = () => { if (st === 2) return; st = 2; a.data.raid = false; a.t = 0; a.target = {}; if (egg) { if (egg.by === a) { egg.by = null; const h = egg.home; egg.m.position.copy(h); g.hud.pop('egg', 'good') } egg = null } gone++ }; a.data.onRoar = () => { if (st >= 2 || a.dist(p) >= 30) return false; flee(); return true }; a.onBite = () => { flee(); return 'hit' }
      a.brain = (_, dt) => { if (st === 0) { const d = Math.hypot(a.x - nx, a.z - nz), dp = a.dist(p); let y = Math.atan2(nx - a.x, nz - a.z); if (dp < 9) y += (wrap(p.to(a) - y) > 0 ? 1 : -1) * 0.9 * (1 - dp / 9); if (d > 1.7) a.go(a.x + Math.sin(y) * 6, a.z + Math.cos(y) * 6, (4.6 + this.lv * 0.2) * slack); else { a.stop(); a.target.eat = 0.8; take += dt; if (take > 1.5) { egg = E.find((e) => !e.lost && !e.by) ?? null; if (egg) { egg.by = a; a.data.stole = true; g.audio.play('chatter', { x: a.x, z: a.z, vol: 0.9, ref: 14 }); g.hud.pop('egg', 'bad') } a.target.eat = 0; st = 1 } } } else if (st === 1) { if (egg) { a.rig.mouth(egg.m.position); egg.m.position.y -= 0.12 } const y = Math.atan2(a.x - nx, a.z - nz); a.go(a.x + Math.sin(y) * 8, a.z + Math.cos(y) * 8, egg ? 3.9 : 7); if (Math.hypot(a.x - nx, a.z - nz) > 42) { if (egg) {
          this.flag.eggs = false
          if (!save.precise && remaining === 1) { egg.by = null; egg.m.position.copy(egg.home) }
          else { egg.lost = true; remaining--; egg.m.removeFromParent() }
        } gone++; st = 3; a.dead = true; g.later(0.01, () => g.remove(a)) } } else if (st === 2) { const y = p.to(a); a.go(a.x + Math.sin(y) * 9, a.z + Math.cos(y) * 9, 8); if (a.t > 5) { st = 3; a.dead = true; g.later(0.01, () => g.remove(a)) } } } }
    this.m.goal(GOALS.guard.name, null); g.skillMax = 7; g.tick = (dt) => { this.t += dt; nt -= dt; if (nt <= 0 && sent < total && left() > 0 && raptorCount(g) < 5) { nt = Math.max(2.2, 6.2 - sent * 0.28 - this.lv * 0.3) / slack; send(); if (sent < total && (save.precise ? sent > 5 && Math.random() < 0.5 * slack : sent % 2 === 1)) send() } g.hud.pips(left(), 5, 'egg'); /* 還沒偷到就先標出來：叼著蛋的優先，再來是離巢最近的 */ let c: Actor | null = null, bs = 1e9; for (const a of g.actors) { if (!a.data.raid || a.dead) continue; const v = Math.hypot(a.x - nx, a.z - nz) - (a.data.stole ? 100 : 0); if (v < bs) { bs = v; c = a } } const O: NonNullable<typeof g.objective> = g.objective ??= { x: nx, z: nz, near: 9 }; O.a = c ?? undefined; O.icon = c ? 'egg' : 'nest'; O.near = c ? 4 : 9; O.h = c ? 2.4 : 2; if (!c) { O.x = nx; O.z = nz } p.data.skillGlow = !!c && c.dist(p) < 27 }
    await g.until(() => gone >= total && sent >= total || left() === 0); g.skillMax = 9; p.data.skillGlow = false; this.soft = left() ? 0 : this.soft + 1; if (save.precise && left() === 0) { g.hud.pop('egg', 'bad'); await g.wait(1.6); g.later(0, () => this.m.redo?.()); await g.until(() => false) }
  }
  // ---- 第三段：把食物帶回巢，路上出事
  private async home() {
    const g = this.g, s = this.spec, [nx, nz] = LM.nest; await this.m.cut(); const q = [2.3, 1.7, 2.9, 1.95][s.seed % 4], L = 78, st = D2(nx, nz, q, L); this.setup(st[0], st[1], q + Math.PI, this.sky === 'night' ? 'm_night' : 'm_hunt'); const p = g.player; g.hold(relic(s.goal === 'fish' ? 'fish' : 'meat', 1.5)); this.flag.food = 1; const food = (d: number) => { this.flag.food = Math.max(0.15, this.flag.food - d); g.hud.boss('eat', this.flag.food) }; food(0); g.noLatch = true; this.m.goal('回巢', { x: nx, z: nz, near: 9, h: 3, icon:'nest' });
    let nt = 2.5, n = 0; const N = { thieves: 5, storm: 6, stampede: 3, king: 1 }[s.twist]
    g.tick = (dt) => { this.t += dt; if (n >= N || (nt -= dt) > 0) return; if (s.twist === 'thieves' && raptorCount(g) > 3) return; n++
      if (s.twist === 'thieves') { nt = 1.6; for (let i = 0; i < 2; i++) this.nibbler(food) }
      else if (s.twist === 'storm') { if (n === 1) { g.weather.set('storm'); g.sky.set('storm', 5); g.fx.mood('storm') } nt = 2.3; this.zap(p.x + Math.sin(p.yaw) * p.sp * 1.4 + (Math.random() - 0.5) * 5, p.z + Math.cos(p.yaw) * p.sp * 1.4 + (Math.random() - 0.5) * 5, 'bolt') }
      else if (s.twist === 'stampede') { nt = 4.2; this.stampede(n) }
      else void this.king(food).catch((e) => { if (!(e instanceof Cancel)) throw e }) }
    await g.until(() => this.m.near(nx, nz, 9) && !this.busyKing); g.noLatch = false; g.tick = null; for (const a of [...g.actors]) if (a !== p && a !== this.ally && !this.kids.includes(a)) { a.threat(null); const y = p.to(a); a.onBite = undefined; a.brain = (b) => b.go(b.x + Math.sin(y) * 9, b.z + Math.cos(y) * 9, b.run * 0.8) }
    await this.feed()
  }
  private busyKing = false
  private nibbler(food: (d: number) => void) { const g = this.g, p = g.player, [x, z] = D2(p.x, p.z, p.yaw + (Math.random() < 0.5 ? 1 : -1) * (0.9 + Math.random()), 26), a = g.spawn('raptor', 0.27, x, z, 0); a.solid = false; let out = false, cd = 1.5 + Math.random() * 2, q = Math.random() * TAU; g.audio.play('screech', { x, z, vol: 0.7, ref: 18 }); const run = () => { if (out) return false; out = true; a.t = 0; return true }; a.data.onRoar = run; a.onBite = () => { run(); return 'hit' }; a.brain = (_, dt) => { if (out) { const y = p.to(a); a.go(a.x + Math.sin(y) * 9, a.z + Math.cos(y) * 9, 8); if (a.t > 6) { a.dead = true; g.later(0.01, () => g.remove(a)) } return } cd -= dt; q += dt * 0.7; const m = D2(p.x, p.z, p.yaw, p.front * 0.9), R = cd < 0 ? 0.8 : 6; a.go(m[0] + Math.cos(q) * R, m[1] + Math.sin(q) * R, p.sp + (cd < 0 ? 3.6 : 1.8)); if (cd < 0 && Math.hypot(m[0] - a.x, m[1] - a.z) < 2.4) { cd = 3.5; a.strike(1); food(0.07); g.audio.play('rip', { vol: 0.6, rate: 1.3 }) } else if (cd < -3) cd = 2 } }
  private stampede(n: number) { const g = this.g, p = g.player, y = p.yaw + (n % 2 ? 1.57 : -1.57), c = D2(p.x, p.z, p.yaw, 17 + p.sp * 1.1), s = D2(c[0], c[1], y + Math.PI, 44), d = new Danger(g.scene, 'lane', ...s, y, 88, 6.5, 1.9); this.objs.push(d.m); g.audio.play('honk', { x: s[0], z: s[1], vol: 1, ref: 40 }); const H = [0, 1, 2, 3, 4].map((i) => { const o = (i % 3 - 1) * 4, h = g.spawn('edmonto', 0.85 + (i % 3) * 0.08, s[0] + Math.cos(y) * o - Math.sin(y) * i * 5, s[1] - Math.sin(y) * o - Math.cos(y) * i * 5, y); h.solid = false; h.brain = null; h.stop(); return h }); let hit = false; const go = async () => { g.hazards.add(d); while (d.left > 0) d.update(await this.dt()); for (const h of H) { h.sp = h.run * 0.8; h.brain = (a) => { a.wantYaw = y; a.wantSp = a.run * 1.15; if (!hit && a.gap(p.x, p.z) < p.r * 0.6 && !p.leap) { hit = true; g.hurt(0.16, a, 9) } if (Math.random() < 0.02) g.addShake(0.12, a.x, a.z) } } await g.wait(0.4); g.hazards.delete(d); await g.wait(5); d.end(); for (const h of H) g.remove(h) }; void go().catch((e) => { g.hazards.delete(d); d.end(); if (!(e instanceof Cancel)) throw e }) }
  private async king(food: (d: number) => void) { const g = this.g, p = g.player, c = D2(p.x, p.z, p.yaw, 30), r = g.spawn('rex', 1.08, c[0], c[1], p.yaw + Math.PI, { tint: [0.80, 0.74, 0.70], mark: [0.60, 0.08, 0.05] }); this.busyKing = true; r.name = 'king'; r.brain = (a) => { a.stop(); a.face(p) }; g.focus = r; r.roar(2.2, 'roar_rival', 1); g.addShake(0.5); this.tune('m_boss'); this.m.goal('老霸主', { x: 0, z: 0, near: 12, h: 6, a: r }); try { await g.wait(1.6); r.brain = (a) => { a.go(p.x, p.z, a.dist(p) > 12 ? a.run * 0.7 : a.walk) }; await g.until(() => r.dist(p) < 9.5); let ok: boolean | null = null; g.grapple(r, 0.15 + this.lv * 0.008, (v) => { ok = v }); await g.until(() => ok !== null); if (ok) { r.roar(1.6, 'growl', 0.8) } else { food(0.35) } r.onBite = undefined; r.solid = false; const y = p.to(r) + (Math.random() < 0.5 ? 1 : -1) * 0.9; r.brain = B.walkTo(...D2(r.x, r.z, y, 90), r.run * 0.6); g.focus = null; this.m.goal('回巢', { x: LM.nest[0], z: LM.nest[1], near: 9, h: 3 }) } finally { this.busyKing = false } }
  /** 回到巢邊餵孩子 */
  private async feed() {
    const g = this.g, p = g.player; g.hud.boss(null); g.objective = null; g.hud.objective(''); g.lock = true; p.stop(); g.hud.cine(true); g.audio.loop('music', 'm_family', 0.6, 1.5); await g.until(() => p.sp < 0.5 && !p.leap); const y = p.yaw, f = D2(p.x, p.z, y, p.front + 1.2); p.wantYaw = y; const r = formOf(save.h.fam.age).S; this.kids.forEach((k, i) => { const t = D2(f[0], f[1], y + (i ? 0.45 : -0.75), 1 + r * 3.4); k.brain = B.walkTo(t[0], t[1], 6, (a) => { a.face({ x: f[0], z: f[1] }) }) }); const c0 = g.cam.position.clone(), b = y + 1.45; g.cineT = 0; g.cine = (t, pos, look) => { const k = smooth(0, 1.6, t), d = 10.5 + r * 6 - Math.min(7,t) * 0.35; pos.set(lerp(c0.x, f[0] + Math.sin(b) * d, k), lerp(c0.y, ground(f[0], f[1]) + 1.6 + r * 1.6, k), lerp(c0.z, f[1] + Math.cos(b) * d, k)); look.set(f[0] - Math.sin(y) * 1.6, ground(f[0], f[1]) + 2.0 + r * 0.8, f[1] - Math.cos(y) * 1.6); return 46 }
    await g.wait(1.5); p.target.lower = 0.9; p.target.eat = 0.75; await g.wait(0.7); const m = g.drop(); if (m) { this.put(m, f[0], f[1], 0.35 * (this.spec.goal === 'fish' ? 0.6 : 1)); m.rotation.set(0.1, 1.1, this.spec.goal === 'fish' ? 1.4 : 0.1) } g.audio.play('thud', { vol: 0.5, rate: 1.3 }); p.target.eat = 0; p.target.lower = 0.35; await g.wait(0.7); this.kids.forEach((k, i) => { k.brain = (a) => { a.stop(); a.face({ x: f[0], z: f[1] }); a.target.eat = 0.75 + 0.15 * Math.sin(a.t * 5 + i * 2); a.target.jaw = 0.5 + 0.5 * Math.sin(a.t * 8 + i) } }); for (let i = 0; i < 3; i++) { g.audio.play('eat', { vol: 0.6, rate: 1.3 }); this.kidSay(i, i % 2 ? 'chirp2' : 'chirp1'); await g.wait(0.85) }
  }
  // ---- 收尾：爪痕與成長
  private score(): Result {
    const g = this.g, s = this.spec, H = save.h, S = g.stats, d = { hits: S.hits - this.s0.hits, roars: S.roars - this.s0.roars, perfect: S.perfect - this.s0.perfect, pushes: S.pushes - this.s0.pushes }, par = parOf(s), C: Record<Chal, boolean> = { nohurt: d.hits <= 2, fast: this.t <= par, amber: this.flag.amber, fewroar: d.roars <= 3, unseen: this.flag.unseen, push: d.pushes > 0, dodge: d.perfect >= 3, mosa: this.flag.mosa, eggs: this.flag.eggs }
    const ok: [boolean, boolean] = [C[s.chal[0]], C[s.chal[1]]], claws = 1 + +ok[0] + +ok[1], key = bestKey(s), old = H.best[key], first = !s.free && !H.log[s.day], t = Math.round(this.t), rec = !old || claws > old.c || claws === old.c && t < old.t; if (rec) H.best[key] = { c: Math.max(claws, old?.c ?? 0), t: old && old.c === claws ? Math.min(t, old.t) : t }
    H.cur = null; H.n++; H.push += d.pushes
    if (!s.free) {
      if (first) { H.days++; H.last = s.day }
      const topic = H.topics?.[s.day] ?? H.today
      if (first || topic?.day !== s.day || sameDaily(topic, s)) {
        (H.topics ??= {})[s.day] = s
        if (!H.today || H.today.day <= s.day) H.today = s
        H.log[s.day] = Math.max(H.log[s.day] ?? 0, claws)
      }
      const k = Object.keys(H.log).sort()
      while (k.length > 120) { const day = k.shift()!; delete H.log[day]; delete H.topics?.[day] }
    }
    H.terr[s.area] = Math.min(3, (H.terr[s.area] ?? 0) + 1); const rk = GOALS[s.goal].relic; win(rk); if (s.goal2) win(GOALS[s.goal2].relic); if (this.flag.amber) H.nw.push('amber'); const grew = first ? 2 : 1, ev = growUp(grew, s.area); /* 在牠那一區打獵，那裡的孩子就慢慢成家 */ if (save.far) for (const f of H.fam.grown) if (f.a === s.area && !ev.left?.includes(f.n)) f.k = Math.min(3, (f.k ?? 0) + 1)
    return { claws, ok, t, rec, grew, ...ev, first, land: H.terr[s.area] }
  }
  private async result() {
    const tk = this.tk, g = this.g
    let R: Result | null | false
    for (;;) {
      R = await settle(commit => {
        if (save.h.cur?.runId !== this.runId || save.h.cur.seg !== 3) return null
        const before = JSON.parse(JSON.stringify(save.h)), rv = save.rv
        this.flag.amber ||= !!save.h.cur.f?.amber
        const result = this.score()
        if (commit()) return result
        save.h = before; save.rv = rv
        return false as const
      }, () => tk === this.tk, g)
      if (tk === this.tk && g.paused) await g.until(() => !g.paused)
      if (tk !== this.tk) return
      if (R !== false) break
      if (!await this.retrySave(tk)) return
    }
    if (!R) { this.stop(); this.onDone?.('狩獵進度已變更'); return }
    this.last = R; g.audio.play('grow', { vol: 0.8 }); g.hud.show(false); this.m.redo = null; g.hud.result(R.claws,'','againHunt','hdone')
    let choice = ''
    document.getElementById('hdone')!.onclick = () => { choice = 'home' }
    document.getElementById('againHunt')!.onclick = () => { choice = 'replay' }
    await g.until(() => !!choice || g.input.keyAct())
    g.hud.card(null); this.on = false; this.clearObjs()
    if (choice === 'replay') void this.start(this.spec,0,undefined,null)
    else this.onDone?.()
  }
  last: Result | null = null

}
export { meet }
