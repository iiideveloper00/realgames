import { VIEW } from '../render/shared'
import * as THREE from 'three'
import type { Game } from './game'
import { Creature, clamp, rand } from './creature'
import { Pup } from './young'
import { Wolf, PERSONAS } from './pack'
import { BOOK, FULL_AT, GIFT, HALF_AT, adults, brood, color, feed, found, goals, hatch, level, litter, member, open, pending, perk, persona, promote, reach, wantsHatch, young } from './clan'
import { MODS, SPRING, THAW, TYPE, daily, dayStars, downhill, herding, dayKey, dayNo, elapsed, goalText, harder, isChorus, isRelay, keyOf, make, nice, score, stat0, wild, type GoalId, type Stat, type Trip, type TripType } from './daily'
import { S, type Gift, type Member } from '../core/save'
import { REGIONS, PLACES, height, type RegionId } from '../render/field'
import { hit, map } from '../ui/map'
import { ICON, type Icon } from '../ui/icons'
import { Print } from '../render/trail'

const NAV: Record<string, [string, Icon]> = { pack: ['狼群', 'follow'], land: ['領地', 'map'], book: ['見聞錄', 'book'], wild: ['自選出獵', 'more'], set: ['設定', 'gear'] }
const PREP: Record<string, [string, Icon]> = { full: ['省力', 'bolt'], warm: ['保暖', 'flame'], nose: ['聞遠', 'scent'] }
const WANT: Record<GoalId, Icon> = { done: 'aim', noHurt: 'safe', warm: 'flame', quiet: 'hush', fast: 'clock', clean: 'pounce', pack: 'heart' }
const MOD = { fog: 'fog', deep: 'deep', gale: 'gust', cold: 'cold', moon: 'moon', duo: 'duo' } as const
const KIND: Record<string, Icon> = { 動物: 'follow', 足跡: 'patrol', 天象: 'cold' }
type Tale = { n: string; t: TripType; seed?: number; sky?: string; at?: RegionId; goals?: GoalId[]; par?: number }
const STORY: Record<number, Tale> = { 3: { n: '白色之夜', t: 'elk' }, 4: { n: '凍原的老牆', t: 'musk', seed: 501, sky: 'noon', goals: ['done', 'noHurt', 'pack'], par: 420 }, 5: { n: '雪崩谷', t: 'gorge', seed: 602, sky: 'dusk', goals: ['done', 'noHurt', 'fast'], par: 300 }, ...(SPRING ? { 6: { n: '第一次出門', t: 'cub', seed: 707, sky: 'spring', at: 'home', goals: ['done', 'pack', 'fast'], par: 330 }, 7: { n: '浮冰', t: 'floe', seed: 811, sky: 'morning', at: 'bend', goals: ['done', 'noHurt', 'fast'], par: 200 }, 8: { n: '兩家人', t: 'sow', seed: 923, sky: 'dusk', at: 'slope', goals: ['done', 'noHurt', 'pack'], par: 260 }, 9: { n: '守住新領地', t: 'stand', seed: 1010, sky: 'dawn', at: 'home', goals: ['done', 'noHurt', 'pack'], par: 360 }, 10: { n: '春日尋蹤', t: 'cub', seed: 1111, sky: 'spring', at: 'home', goals: ['done', 'fast', 'pack'], par: 270 }, 11: { n: '星夜合唱', t: 'cub', seed: 1212, sky: 'night', at: 'home', goals: ['done', 'fast', 'clean'], par: 45 },
  12: { n: TYPE.ski.name, t: 'ski', seed: 1313, sky: 'morning', goals: ['done', 'fast', 'clean'], par: TYPE.ski.par },
  13: { n: TYPE.rush.name, t: 'rush', seed: 1414, sky: 'dusk', goals: ['done', 'fast', 'clean'], par: TYPE.rush.par },
  14: { n: TYPE.herding.name, t: 'herding', seed: 1515, sky: 'morning', goals: ['done','fast','clean'], par: TYPE.herding.par },
  15: { n: TYPE.pass.name, t: 'pass', seed: 1616, sky: 'storm', goals: ['done','fast','clean'], par: TYPE.pass.par },
  16: { n: TYPE.raven.name, t:'raven', seed:1717, sky:'dawn', goals:['done','quiet','fast'], par:TYPE.raven.par }
} as Record<number, Tale> : {}) }
/** 走到春天的哪裡，家門口的雪就退到哪裡 */
export const denThaw = (): [number, number, number] | null => (!SPRING || S.m < 6 ? null : S.m < 7 ? [.45, 1, .2] : S.m < 8 ? [.62, 1, .43] : S.m < 9 ? [.70, 1, .52] : S.m < 10 ? [.79, 1, .63] : [.96, 1, .95])
const PAW = '<svg viewBox="0 0 40 40" class="pw"><ellipse cx="20" cy="26" rx="8" ry="7"/><ellipse cx="8.5" cy="18" rx="3.4" ry="4.8"/><ellipse cx="31.5" cy="18" rx="3.4" ry="4.8"/><ellipse cx="15.5" cy="10" rx="3.4" ry="5"/><ellipse cx="24.5" cy="10" rx="3.4" ry="5"/></svg>'
function dayBadge(t: Trip) {
  if (!/^\d/.test(t.key)) return ICON[t.type]
  const stars=dayStars(S.days)
  return `<span class="orbit">${ICON[t.type]}<svg viewBox="0 0 64 64" aria-hidden="true">${stars.map((v,i)=>
    `<path class="star${v}" transform="rotate(${i*360/7} 32 32)" d="M32 0l1.6 3.5L37 5l-3.4 1.4L32 10l-1.5-3.6L27 5l3.5-1.5z"/>`).join('')}</svg></span>`
}
const pips = (L: number) => `<div class="lv">${[1, 2, 3].map((i) => `<i class="${i <= L ? 'on' : ''}"></i>`).join('')}</div>`
const paws = (b: number) => `<span class="paws">${[0, 1, 2].map((i) => `<i class="${b & (1 << i) ? 'on' : ''}">${PAW}</i>`).join('')}</span>`
/** 狼群圍成的位子：r＝鏡頭右方、b＝往裡面 */
const SEAT: [number, number, number][] = [[-1.55, .35, .5], [1.15, .85, -.6], [-.5, 1.75, .1], [-2.75, 1.35, .7], [.75, 2.5, -.2], [-1.75, 2.75, .3], [2.1, 2.3, -.7], [-3.6, 2.6, .8]], CUB: [number, number][] = [[-.55, -1.05], [.45, -.9], [-1.6, -.85], [-2.5, -.2]]
let Q0 = 2.2; export const setView = (q: number) => { Q0 = q }
type Life = { c: Creature; m: Member | null; t: number; mode: string; home: { x: number; z: number } }

/** 巢穴：狼群的家。每次出門的起點和終點，也看得見牠們長大 */
export class Den {
  private life: Life[] = []; private t = 0; private tab = 'home'; private sel: RegionId = 'pine'; private howlT = 12; private last: Trip | null = null; private day = ''; /** 長夜：多一個條件，分數 ×1.5 */ private hard = false
  constructor(private g: Game) {}
  private at(r: number, b: number) { const [x, z] = PLACES.newDen; return { x: x + Math.cos(Q0) * r - Math.sin(Q0) * b, z: z - Math.sin(Q0) * r - Math.cos(Q0) * b } }
  /** 真實時間決定天色 */
  static hourSky() { const h = new Date().getHours(); if (SPRING && S.m >= 7 && h >= 7 && h < 16) return 'spring'; return h < 5 ? 'night' : h < 7 ? 'dawn' : h < 10 ? 'morning' : h < 15 ? 'noon' : h < 18 ? 'dusk' : 'night' }
  enter(sky?: string) {
    const g = this.g; g.clear(); g.state = 'den'; g.hud.show(false); g.stage.sky.set(sky && sky !== 'home' ? sky : Den.hourSky()); g.wind.set(1, 0, .4); const W = denThaw(); g.snowAmt = W ? W[0] > .5 ? 0 : .05 : .16; if (W) { g.stage.spring.season(...W); g.stage.spring.flow(.9) } g.warmth = g.hp = g.sta = 1; g.stage.trail.clear(); const p = this.at(0, 0); g.player.place(p.x, p.z, Q0 - .35); g.player.pose({ lie: 1 }); this.life = []; this.tab = 'home'; this.t = 0; this.howlT = rand(9, 16); this.day = dayKey()
    let born = litter(); if (W && S.m < 10 && wantsHatch()) { const v = hatch(3); if (v.length) born = [...(born || []), ...v] } if (born) { g.save(); g.note('litter') } const old = [...S.pack].filter((m) => m.stage > 0).sort((a, b) => (S.party.includes(b.id) ? 1 : 0) - (S.party.includes(a.id) ? 1 : 0)).slice(0, SEAT.length)
    old.forEach((m, i) => { const [r, b, y] = SEAT[i], q = this.at(r, b), w = new Wolf(g.env, PERSONAS[m.id] || persona(m)); w.place(q.x, q.z, Q0 + y); w.here = false; g.mates.push(w); this.life.push({ c: w, m, t: rand(4, 14), mode: ['lie', 'sit', 'lie', ''][i % 4], home: q }) }); young().filter((m) => m.stage === 0).slice(0, 4).forEach((m, i) => { const [r, b] = CUB[i], q = this.at(r, b), u = new Pup(g.env, m.name, m.coat === 'sand' ? 'pup' : m.coat, .56 + clamp(m.grow / HALF_AT, 0, 1) * .12); u.saved = true; u.place(q.x, q.z, Q0 + rand(-.6, .6)); g.pups.push(u); this.life.push({ c: u, m, t: rand(2, 6), mode: i ? 'sit' : 'play', home: q }) }); this.life.forEach((l) => this.pose(l))
    for (let i = 0; i < 46; i++) { const q = this.at(rand(-3.6, 2), rand(-1.6, 3)); g.stage.trail.stamp(q.x, q.z, rand(6.28), .075, Print.Paw, rand(.35, .7)) }   // 踩得亂亂的雪，才像住了一陣子
    g.camPitch = .1; g.stage.trail.update(g.stage.r, g.player.pos.x, g.player.pos.z, 0); g.sound.mood('den'); g.sound.loop('blizzard', 0); this.home(); if (born) this.newborn(born); else if (pending()) this.grow()
  }
  close() { this.sideWatch?.disconnect(); this.life = []; this.g.hud?.tags(''); this.g.hud?.closePanel() }
  back() { if (this.tab !== 'home') this.home(); else { this.g.hud.closePanel(); this.g.toTitle() } }
  private pose(l: Life) { l.c.pose({ lie: l.mode === 'lie' ? 1 : 0, sit: l.mode === 'sit' ? 1 : 0, shake: l.mode === 'shake' ? 1 : 0, feed: l.mode === 'sniff' ? .8 : 0 }) }
  tick(dt: number) {
    const g = this.g; this.t += dt; if ((this.howlT -= dt) < 0) { this.howlT = rand(22, 40); const n = this.life.filter((l) => l.c instanceof Wolf); const f = [g.player, ...n.slice(0, 3).map((l) => l.c)]; const k = f[Math.floor(rand(f.length - .01))]; k.howl(3); g.sound.howl(k as any, .45) }
    for (const l of this.life) { const c = l.c; if (c.howlT > 0) { c.wantSpeed = 0; continue } l.t -= dt; const pup = c instanceof Pup; if (l.mode === 'play') { const d = c.go(l.home, 2.4, .3); if (d < .5) { c.wantSpeed = 0; if (Math.random() < dt * .8) c.leap(c.yaw + rand(-1, 1), .8) } if (l.t < 0) { l.home = this.at(rand(-2.2, .7), rand(-1.35, -.5)); l.t = rand(2, 5); if (Math.random() < .35) { l.mode = 'sit'; this.pose(l) } if (Math.random() < .25) g.sound.at('pupcry', c.pos, .22, 1.3) } continue }
      c.wantSpeed = 0; if (l.mode === 'sit' || l.mode === '') c.look(this.t % 17 < 9 ? g.player.rig.headPos : null); else c.look(null); if (l.t < 0) { l.mode = pup ? (['sit', 'play', 'play', 'lie'][Math.floor(rand(3.99))]) : l.mode === 'shake' ? 'sit' : ['lie', 'sit', 'lie', 'shake', 'sniff'][Math.floor(rand(4.99))]; l.t = l.mode === 'shake' ? 1 : l.mode === 'sniff' ? 3 : rand(7, 22); this.pose(l) } }
    if (this.day !== dayKey() && this.tab === 'home') { this.day = dayKey(); this.home() }
  }
  camera(C: { pos: THREE.Vector3; look: THREE.Vector3; fov: number }) {
    const [nx, nz] = PLACES.newDen, wide = VIEW.w / VIEW.h, a = Q0 + Math.sin(this.t * .06) * .09, D = 5.7 + Math.sin(this.t * .043) * .3, y = height(nx, nz), off = this.tab === 'home' ? 1.55 : 1.9; const rx = Math.cos(a), rz = -Math.sin(a); C.pos.set(nx + Math.sin(a) * D + rx * off * .5, y + 1.2, nz + Math.cos(a) * D + rz * off * .5); C.pos.y = Math.max(C.pos.y, height(C.pos.x, C.pos.z) + .4); C.look.set(nx + rx * off, y + .72, nz + rz * off); C.fov = 40 * clamp(2.1 / wide, .85, 1.35)
  }
  private panel(html: string, cls: string) { const p = this.g.hud.panel(html, 'dn ' + cls); p.querySelectorAll<HTMLElement>('[data-go]').forEach((b) => b.addEventListener('click', () => { void this.g.sound.start(); this.g.buzz(8); this.nav(b.dataset.go!) })); return p }
  private nav(k: string) { const [a, b] = k.split(':'); if (a === 'home') this.home(); else if (a === 'day') this.start(this.today()); else if (a === 'prep') this.prepare(); else if (a === 'pack') this.pack(b); else if (a === 'land') this.land(b as RegionId); else if (a === 'book') this.book(b); else if (a === 'wild') this.wild(); else if (a === 'story') this.story(); else if (a === 'set') { this.tab = 'set'; this.g.hud.tags(''); this.g.settings(() => this.home()) } else if (a === 'title') { this.g.hud.closePanel(); this.g.toTitle() } }
  private today() { return daily(dayKey(), open(), S.days[dayKey()]) }
  /** 隊伍與準備：沒選過就幫忙選好，按下去就能走 */
  private party() { if (!PREP[S.prep]) S.prep = 'full'; S.party = S.party.filter((i) => (member(i)?.stage || 0) > 0).slice(0, 3); if (!S.party.length) S.party = adults().slice(0, 3).map((m) => m.id); return S.party }
  /** 一鍵出發 */
  private start(T: Trip) { if (S.run) return this.home(); /* 還有一趟沒走完：先接著走或放棄，別的入口不能把它蓋掉 */ this.party(); this.g.hud.tags(''); return this.g.trip(this.hard && !T.story ? harder(T) : T) }
  tale(replay: boolean | 'chorus' = false): Trip {
    const q = STORY[replay === 'chorus' ? 11 : replay ? 10 : S.m]
    const T = make(replay === 'chorus' ? 'free-chorus' : replay ? 'free-relay' : 'story', q.t, q.seed!)
    return { ...T, story: replay ? undefined : S.m + 1, region: q.at || T.region, sky: q.sky!, mods: [], goals: q.goals!, par: q.par! }
  }
  story(replay = false) { if (S.m < 4) return this.g.begin(S.m, S.cp); return this.start(this.tale(replay)) }
  private limits(T: Trip, missed = false) {
    return `<span class="limits">${ICON.clock}${goalText(T, 'fast')}<i class="nodrop${missed ? ' lost' : ''}" aria-label="${goalText(T, 'pack')}">${ICON.drop}</i></span>`
  }
  private heads(ids: string[]) { return ids.map((i) => `<i style="color:${color(member(i)!.coat)}">${ICON.head}</i>`).join('') }
  private mods(T: Trip) { return `<span class="mi">${T.mods.map((m) => ICON[MOD[m]]).join('')}</span>` }
  // —— 首頁：一個大按鈕，其他都是圖示
  home() {
    this.tab = 'home'; const run = S.run, T = run ? run.T : this.today(), done = S.days[T.key], G = S.horns && S.horns < 9 ? { go: 'wild', icon: 'herding' as const, t: '野牛 ' + S.horns + '/9', v: S.horns / 9 } : S.peaks && S.peaks < 9 ? { go: 'wild', icon: 'ski' as const, t: '雪峰 ' + S.peaks + '/9', v: S.peaks / 9 } : goals(REGIONS)[0], tm = daily(keyOf(dayNo(dayKey()) + 1), open()), st = STORY[S.m]
    const act = run ? `<button class="btn main go" data-k="cont" aria-label="接著走">${ICON.play}</button><button class="btn rb hold" data-hold="drop" aria-label="放棄這一趟">${ICON.close}<svg class="hr" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" pathLength="100"/></svg></button>` : `<button class="btn main go" data-go="day" aria-label="出發">${ICON.play}</button><button class="btn pty ${this.hard ? 'hard' : ''}" data-go="prep" aria-label="隊伍">${this.heads(herding(T) ? this.g.crew(2).slice(0,2) : this.party())}</button>`
    const p = this.panel(`<div class="side"><button data-go="title" class="x" aria-label="回標題">${ICON.close}</button><div class="card2"><div class="tc"><span class="ic">${dayBadge(T)}</span><div><b>${this.name(T)}</b>${run && isChorus(T) ? `<small>目前位置 ${Math.min(6,run.cp)}/6</small>` : ''}${run && isRelay(T) ? this.limits(T, !!run.stat.miss) + this.mods(T) : done && !run ? `<div class="tm">明天${ICON[tm.type]}</div>` : this.mods(T)}</div>${done && !run ? paws(done.p ? done.s & 7 : 0) : ''}</div><div class="act">${act}</div></div>${st && !run ? `<button class="sty ${S.m > 5 ? 'new' : ''}" data-go="story">${S.m === 11 ? ICON.howl : ICON[st.t]}<b>${st.n}</b>${S.m === 11 ? '<small>目前位置</small>' : ''}${S.m === 10 ? this.limits(this.tale()) : ''}${ICON.play}</button>` : ''}<button class="nx" data-go="${G.go}">${ICON[G.icon]}<b>${G.t}</b><div class="bar"><i style="width:${G.v * 100}%"></i></div></button><nav>${Object.entries(NAV).map(([k, [n, i]]) => `<button data-go="${k}" aria-label="${n}">${ICON[i]}${k === 'pack' && pending() ? '<u></u>' : ''}</button>`).join('')}</nav></div>`, 'home')
    p.querySelector('[data-k=cont]')?.addEventListener('click', () => this.resume(run)); p.querySelector('[data-hold=drop]')?.addEventListener('held', () => { if (!run || run !== S.run) return; S.run = null; this.g.save(); this.home() }); this.tags()
  }
  resume(run: typeof S.run) {
    if (!run || run !== S.run) return
    const go = () => {
      if (run !== S.run) return
      S.prep = run.prep
      return this.g.trip(run.T, run.cp, { ...stat0(), ...run.stat } as Stat)
    }
    // 第七、九輪的單人舊檔沒有版本，只有救援順序不同時才需確認。
    if (run.T.story === 11 && run.cp > 0 && run.cp < 3 && !run.pups && run.party.length === 1) {
      const early = brood(3), later = brood(3, run.party)
      if (early.some((m, i) => m.id !== later[i].id)) {
        const names = (list: Member[]) => list.map(m => m.name).join(' → ')
        const p = this.panel(`<h2>當時的救援順序？</h2><button class="btn" data-list="early">${names(early)}</button><button class="btn" data-list="later">${names(later)}</button><button class="btn rb" data-go="home">${ICON.back}</button>`, 'dim')
        for (const [key, list] of [['early', early], ['later', later]] as const)
          p.querySelector('[data-list=' + key + ']')!.addEventListener('click', () => {
            if (run !== S.run || run.pups) return
            run.pups = list.map(m => m.id)
            go()
          })
        return
      }
    }
    return go()
  }
  nextName(){
    return S.run?this.name(S.run.T):STORY[S.m]?.n || ['走散的同伴','落後的那一隻','冰河'][S.m] || this.name(this.today())
  }
  private name(T: Trip) { return isChorus(T) ? STORY[11].n : isRelay(T) ? STORY[10].n : T.story ? STORY[T.story - 1].n : TYPE[T.type].name }
  private names: HTMLElement[] = []; private nameK: number[] = []; private nameT = 0; private nameAt = 0; private nameOdd = 0
  private tagX: number[] = []; private tagY: number[] = []; private sideLeft = 0; private sideWatch?: ResizeObserver
  private tags() { const h = this.g.hud.tags(this.life.map((l, i) => `<button data-i="${i}">${l.m!.name}</button>`).join('')); this.names = [...h.querySelectorAll<HTMLElement>('button')]; this.nameK = this.names.map(() => -2); this.nameT = performance.now(); this.nameOdd = 0; this.names.forEach((b) => b.addEventListener('click', () => { const l = this.life[+b.dataset.i!]; if (l.c instanceof Wolf && l.c.howlT <= 0) { l.mode = ''; l.t = 4; this.pose(l) } this.pack(l.m!.id) }))
    this.sideWatch?.disconnect()
    const side = this.g.hud.root.querySelector<HTMLElement>('.side')!
    this.sideLeft = 0
    this.sideWatch = new ResizeObserver(() => { this.sideLeft = side.getBoundingClientRect().left })
    this.sideWatch.observe(side)
  }
  /** 每幀：名牌跟著狼走 */
  /** 名字跟著狼走。看得見時兩格搬一次；3.6 秒後淡掉了，只剩「點得到」要顧，每半秒對一次就好 */
  draw() {
    if (this.tab !== 'home' || !this.life.length || !this.names.length) return; const now = performance.now(), gone = now - this.nameT > 3800; if (gone ? now - this.nameAt < 500 : this.nameOdd++ & 1) return; this.nameAt = now; const h = this.g.hud
    for (let i = 0; i < this.names.length; i++) { const e = this.names[i], l = this.life[i]; if (!l) continue; const q = this.g.proj(l.c.pos.x, l.c.pos.y + (l.c.rig.want.lie ? .62 : l.c instanceof Pup ? .6 : 1.02) * l.c.rig.scale + .08, l.c.pos.z)
      const x = Math.round(q.x), y = Math.round(q.y)
      let v = q.on && x >= h.sl + 30 && x + 30 < Math.min(this.sideLeft, VIEW.w - h.sr) && y >= h.st + 45 && y + 14 < VIEW.h - h.sb
      for (let j = 0; v && j < i; j++) if (this.nameK[j] >= 0 && Math.abs(x - this.tagX[j]) < 58 && Math.abs(y - this.tagY[j]) < 58) v = false
      this.tagX[i] = x; this.tagY[i] = y
      const k = v ? x * 8192 + y : -1
      if (this.nameK[i] === k) continue
      if (this.nameK[i] < 0 || !v) e.style.display = v ? '' : 'none'
      this.nameK[i] = k
      if (v) e.style.transform = `translate(${x}px,${y}px) translate(-50%,-78%)`
    }
  }
  private moon() { return `<button class="tg ${this.hard ? 'on' : ''}" data-k="hard" aria-label="長夜，分數一倍半">${ICON.moon}<b>×1.5</b></button>` }
  // —— 隊伍：想換人、換準備、加難度才進來
  private prepare() {
    this.tab = 'prep'; this.party(); this.g.hud.tags(''); const T0 = this.today(), walk = S.pack.filter((m) => m.stage > 0); const show = () => { const T = this.hard ? harder(T0) : T0, max = herding(T) ? 2 : T.mods.includes('duo') ? 1 : 3; const p = this.panel(`<div class="wide"><div class="hd"><button class="bk" data-k="bk" aria-label="返回">${ICON.back}</button><span class="ic">${ICON[T.type]}</span><b>${this.name(T)}</b>${this.moon()}</div><div class="cols"><div class="lf"><div class="ms">${T.mods.map((m) => `<span>${ICON[MOD[m]]}${MODS[m]}</span>`).join('')}</div><div class="gl">${T.goals.map((g) => `<div>${ICON[WANT[g]]}${goalText(T, g)}</div>`).join('')}</div></div><div class="rt"><div class="pt">${walk.map((m) => { const i = (herding(T) ? this.g.crew(2) : S.party).indexOf(m.id); return `<button data-m="${m.id}" class="${i >= 0 && i < max ? 'on' : ''}"><i style="color:${color(m.coat)}">${ICON.head}</i><b>${m.name}</b>${m.gift ? `<em>${ICON[GIFT[m.gift].icon]}</em>` : ''}</button>` }).join('')}</div><div class="pr">${Object.entries(PREP).map(([k, [n, i]]) => `<button data-p="${k}" class="${S.prep === k ? 'on' : ''}" aria-label="${n}">${ICON[i]}<b>${n}</b></button>`).join('')}</div></div></div><div class="ft"><button class="btn main go" data-k="go" aria-label="出發">${ICON.play}</button></div></div>`, 'dimmed')
      p.querySelector('[data-k=bk]')!.addEventListener('click', () => this.home()); p.querySelector('[data-k=hard]')!.addEventListener('click', () => { this.hard = !this.hard; show() }); p.querySelectorAll<HTMLElement>('[data-p]').forEach((b) => b.addEventListener('click', () => { S.prep = b.dataset.p!; show() }))
      p.querySelectorAll<HTMLElement>('[data-m]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.m!, i = S.party.indexOf(id); if (herding(T) || max === 1) S.party = [id, ...S.party.filter((q) => q !== id)].slice(0, 3); else if (i >= 0) { if (S.party.length > (T0.type === 'gorge' ? 2 : 1)) S.party.splice(i, 1) } else { if (S.party.length >= 3) S.party.shift(); S.party.push(id) } this.g.buzz(8); show() })); p.querySelector('[data-k=go]')!.addEventListener('click', () => this.start(T0)) }
    show()
  }
  // —— 自選與補走：點了就出發
  private wild() {
    const run = S.run, blocked = run && !isChorus(run.T)
    this.tab = 'wild'; this.g.hud.tags(''); const all: TripType[] = [...open().filter(t=>t==='herding'||t==='pass'||t==='raven'), ...(S.m >= 14 ? ['rush' as const] : []), ...(S.m >= 13 ? ['ski' as const] : []), 'hare', 'elk', 'patrol', 'musk', 'gorge', ...(SPRING ? ['cub', 'floe'] as TripType[] : [])], O = open(), n = dayNo(dayKey()), past = [1, 2, 3, 4, 5, 6].map((d) => daily(keyOf(n - d), O, S.days[keyOf(n - d)])); const p = this.panel(`<div class="wide"><div class="hd"><button class="bk" data-go="home" aria-label="返回">${ICON.back}</button><b>${S.peaks ? `雪峰 ${S.peaks}/9` : ''} ${S.horns ? `野牛 ${S.horns}/9` : ''}</b>${this.moon()}</div><div class="wl">${SPRING && S.m >= 11 ? `<button data-k="chorus" ${blocked ? 'class="no" disabled' : ''}>${ICON.howl}<b>星夜合唱</b><em>${blocked ? '先完成出獵' : run || S.m === 11 ? '目前位置' : S.best.chorus || ''}</em></button>` : ''}${all.map((t) => { const o = O.includes(t) || t === 'rush'; return `<button data-t="${t}" class="${o ? '' : 'no'}">${ICON[t]}<b>${o ? TYPE[t].name : '？'}</b><em>${S.best[t] || ''}</em></button>` }).join('')}${SPRING && S.m >= 11 ? `<button data-k="relay">${ICON.follow}<b>春日尋蹤</b><em>${S.best.relay || ''}</em>${this.limits(this.hard ? harder(this.tale(true)) : this.tale(true))}</button>` : ''}</div><div class="ds">${past.map((T, i) => { const d = S.days[T.key], old = !!d && !d.k; return `<button data-d="${i}" class="${old ? 'old' : ''}"><b>${nice(T.key)}</b>${old ? ICON.book : ICON[T.type]}${paws(d ? d.s & 7 : 0)}</button>` }).join('')}</div></div>`, 'dimmed')
    p.querySelector('[data-k=relay]')?.addEventListener('click', () => this.story(true))
    p.querySelector('[data-k=chorus]')?.addEventListener('click', () => {
      if (blocked) return
      if (run) return this.resume(run)
      const first = S.m === 11, T = this.tale(first ? false : 'chorus')
      this.start(first && this.hard ? harder(T) : T)
    })
    p.querySelector('[data-k=hard]')!.addEventListener('click', () => { this.hard = !this.hard; this.wild() }); p.querySelectorAll<HTMLElement>('[data-t]').forEach((b) => b.addEventListener('click', () => { const t = b.dataset.t as TripType; if (O.includes(t) || (t === 'rush' && S.m >= 14)) this.start(wild(t, Math.floor(Math.random() * 1e9))) })); p.querySelectorAll<HTMLElement>('[data-d]').forEach((b) => b.addEventListener('click', () => this.start(past[+b.dataset.d!])))
  }
  // —— 狼群
  private pack(id?: string) {
    if (pending()) return this.grow(); this.tab = 'pack'; const m = (id && member(id)) || S.pack[0]; const need = m.stage === 0 ? HALF_AT : FULL_AT, inP = S.party.includes(m.id)
    const p = this.panel(`<div class="wide"><div class="hd"><button class="bk" data-go="home" aria-label="返回">${ICON.back}</button></div><div class="cols"><div class="lf pk">${S.pack.map((q) => `<button data-m="${q.id}" class="${q === m ? 'on' : ''} s${q.stage}"><i style="color:${color(q.coat)}">${ICON.head}</i><b>${q.name}</b>${S.party.includes(q.id) ? '<u></u>' : ''}</button>`).join('')}</div><div class="rt one"><i class="big" style="color:${color(m.coat)}">${ICON.head}</i><h3>${m.name}</h3>${m.gift ? `<div class="md">${ICON[GIFT[m.gift].icon]}<b>${GIFT[m.gift].name}</b>${GIFT[m.gift].text}</div>` : ''}${m.stage < 2 ? `<div class="gw">${ICON.meat}<div class="bar"><i style="width:${m.grow / need * 100}%"></i></div></div>` : ''}${m.stage > 0 ? `<button class="btn small" data-k="p">${inP ? '留在家' : '帶牠去'}</button>` : ''}</div></div></div>`, 'dimmed')
    p.querySelectorAll<HTMLElement>('[data-m]').forEach((b) => b.addEventListener('click', () => this.pack(b.dataset.m))); p.querySelector('[data-k=p]')?.addEventListener('click', () => { if (inP) { if (S.party.length > 1) S.party.splice(S.party.indexOf(m.id), 1) } else { if (S.party.length >= 3) S.party.shift(); S.party.push(m.id) } this.g.save(); this.pack(m.id) }); this.g.hud.tags('')
  }
  /** 長大：半大時挑一位老師，本領就傳下去 */
  private grow() {
    const m = pending(); if (!m) return this.home(); this.tab = 'grow'; const g = this.g; g.hud.tags(''); if (m.stage === 0) { const T: [Member, Gift][] = []; for (const a of adults()) if (a.gift && !T.some((t) => t[1] === a.gift)) T.push([a, a.gift]); const tt = T.length > 3 ? [T[0], T[1 + (m.id.length + S.litters) % (T.length - 1)], T[T.length - 1]].filter((v, i, q) => q.indexOf(v) === i) : T
      const p = this.panel(`<h2>${m.name}跟誰學？</h2><div class="cards">${tt.map(([a, q]) => `<button class="card" data-g="${q}"><i style="color:${color(a.coat)}">${ICON.head}</i><b>${a.name}</b><span>${ICON[GIFT[q].icon]}${GIFT[q].text}</span></button>`).join('')}</div>`, 'dim'); p.querySelectorAll<HTMLElement>('[data-g]').forEach((b) => b.addEventListener('click', () => { promote(m, b.dataset.g as Gift); g.note('grown'); g.sound.play('chime', .7); g.save(); void this.g.enterDen() })) }
    else { const p = this.panel(`<h2>${m.name}成年了</h2><i class="big" style="color:${color(m.coat)}">${ICON.head}</i><button class="btn main rb xl" data-k="ok" aria-label="一起嚎叫">${ICON.howl}</button>`, 'dim'); p.querySelector('[data-k=ok]')!.addEventListener('click', () => { promote(m); g.sound.play('chime', .7); g.save(); void this.g.enterDen().then(() => { g.player.howl(3); g.sound.howl(g.player, .6); g.mates.slice(0, 4).forEach((w, i) => g.after(0, () => { w.howl(2.4 + i * .2) })) }) }) }
  }
  private newborn(b: Member[]) { this.tab = 'grow'; const p = this.panel(`<h2>新生幼狼 ×${b.length}</h2><button class="btn main rb xl" data-k="ok" aria-label="去看看">${ICON.heart}</button>`, 'dim'); p.querySelector('[data-k=ok]')!.addEventListener('click', () => (pending() ? this.grow() : this.home())); this.g.hud.tags('') }
  // —— 領地
  private land(id?: RegionId) {
    this.tab = 'land'; if (id && REGIONS[id]) this.sel = id; const ok = (r: RegionId) => reach(r), r = this.sel, R = REGIONS[r], L = level(r), o = ok(r); const ids = Object.keys(REGIONS) as RegionId[], at = ids.indexOf(r)
    const p = this.panel(`<div class="wide"><div class="hd"><button class="bk" data-go="home" aria-label="返回">${ICON.back}</button></div><div class="cols"><div class="lf mp"></div><div class="rt one"><div class="row"><button class="bk" data-go="land:${ids[(at + ids.length - 1) % ids.length]}" aria-label="上一區">${ICON.back}</button><button class="bk next" data-go="land:${ids[(at + 1) % ids.length]}" aria-label="下一區">${ICON.back}</button></div><h3>${o ? R.name : '？'}</h3>${o ? `${pips(L)}<div class="md ${L ? '' : 'no'}">${R.perk}</div>` : ''}</div></div></div>`, 'dimmed')
    const c = map(this.g.stage.forest, r, ok); p.querySelector('.mp')!.append(c); c.addEventListener('click', (e) => { const b = c.getBoundingClientRect(), q = hit((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height); if (q) this.land(q) }); this.g.hud.tags('')
  }
  // —— 見聞錄
  private book(id?: string) { this.tab = 'book'; const b = BOOK.find((q) => q.id === id) || BOOK.find((q) => S.book[q.id]) || BOOK[0], e = S.book[b.id]; const p = this.panel(`<div class="wide"><div class="hd"><button class="bk" data-go="home" aria-label="返回">${ICON.back}</button><span>${found()}／${BOOK.length}</span></div><div class="cols"><div class="lf bk2">${BOOK.map((q) => { const s = S.book[q.id]; return `<button data-b="${q.id}" class="${q === b ? 'on' : ''} ${s ? '' : 'no'}">${s?.img ? `<img src="${s.img}" alt="">` : `<i>${s ? ICON[KIND[q.kind]] : ''}</i>`}<b>${s ? q.name : '？'}</b></button>` }).join('')}</div><div class="rt one">${e?.img ? `<img class="ph" src="${e.img}" alt="">` : `<div class="ph no">${e ? ICON[KIND[b.kind]] : '？'}</div>`}${e ? `<h3>${b.name}</h3><p>${b.text}</p>` : ''}</div></div></div>`, 'dimmed'); p.querySelectorAll<HTMLElement>('[data-b]').forEach((q) => q.addEventListener('click', () => { const l = p.querySelector('.lf')!.scrollTop; this.book(q.dataset.b); this.g.hud.root.querySelector('.lf')!.scrollTop = l })); this.g.hud.tags('') }
  // —— 結算
  results(T: Trip, s: Stat) {
    if (S.run?.T !== T) return // 這趟已結算或已換場
    this.tab = 'sum'; this.g.hud.tags(''); const g = this.g, R = score(T, s), record = isChorus(T) ? 'chorus' : isRelay(T) ? 'relay' : T.type, old = S.best[record] || 0, day = /^\d/.test(T.key), n0 = R.stars.filter(Boolean).length, L0 = level(T.region), oldPeaks = herding(T) ? S.horns : S.peaks; const firstStory = T.story && S.m < T.story; const meat = Math.round((firstStory ? 8 : day ? 4 + n0 : 2 + n0 * .7) + perk('north') * 2) + (s.extra || 0); if (day) { const was = S.days[T.key]; if (was && !was.k) S.days['old-' + T.key] ??= { ...was };   /* 舊版沒記那天玩的是哪一種：另外留著，不跟這次的星星混在一起 */ const d = was?.k === T.type ? was : { s: 0, p: 0 }; S.days[T.key] = { s: d.s | R.bits | (T.hard ? 8 : 0), p: Math.max(d.p, R.sum), k: T.type } } if (herding(T)) S.horns = Math.min(9, S.horns + n0); if (downhill(T)) S.peaks = Math.min(9, S.peaks + n0)
    S.best[record] = Math.max(old, R.sum); S.land[T.region] = (S.land[T.region] || 0) + 1; S.nights++; const yb = young().map((m) => [m.name, m.grow, m.stage === 0 ? HALF_AT : FULL_AT] as const); feed(meat); for (const i of S.run?.party || S.party) { const m = member(i); if (m) { m.trips++; if (m.stage === 1) m.grow = Math.min(FULL_AT, m.grow + 3) } } if (T.story) S.m = Math.max(S.m, T.story); const L1 = level(T.region); S.run = null; g.food = Math.min(1, g.food + .2); g.save(); this.last = T
    const ya = yb.map(([n, a, need]) => { const m = S.pack.find((q) => q.name === n)!, up = m.grow >= need; return `<div class="gr"><b>${n}</b><div class="bar ${up ? 'up' : ''}"><i style="width:${a / need * 100}%" data-w="${m.grow / need * 100}"></i></div></div>` }).join(''); const tm = daily(keyOf(dayNo(dayKey()) + 1), open()), rec = R.sum > old && old > 0
    const p = g.hud.panel(`<div class="wide rs"><div class="hd"><span class="ic">${dayBadge(T)}</span><b>${this.name(T)}</b></div><div class="cols"><div class="lf"><div class="gl big">${T.goals.map((q, i) => `<div class="${R.stars[i] ? 'on' : ''}" style="--d:${.3 + i * .28}s">${PAW}${(isRelay(T) || isChorus(T) || downhill(T) || herding(T) || T.type === 'raven') && q === 'fast' ? elapsed(s.t > T.par ? Math.ceil(s.t) : s.t) + ' / ' : ''}${(isChorus(T) || downhill(T) || herding(T)) && q === 'clean' ? '失誤 ' + s.miss + ' / 2' : goalText(T, q)}</div>`).join('')}</div><div class="sum"><b data-sum="${R.sum}">0</b>${T.hard ? `<span>${ICON.moon}</span>` : ''}${rec ? '<em>新紀錄！</em>' : ''}</div></div><div class="rt"><div class="mt">${ICON.meat}<b>+${meat}</b></div><div class="ys ${yb.length > 3 ? 'many' : ''}">${ya}</div><div class="gr"><b>${herding(T) ? "野牛 " + S.horns + "/9" : downhill(T) ? "雪峰 " + S.peaks + "/9" : REGIONS[T.region].name}</b>${pips(herding(T) ? Math.floor(S.horns / 3) : downhill(T) ? Math.floor(S.peaks / 3) : L1).replace('class="lv"', `class="lv ${((herding(T) || downhill(T)) ? Math.floor((herding(T) ? S.horns : S.peaks)/3) > Math.floor(oldPeaks/3) : L1 > L0) ? 'up' : ''}"`)}</div>${T.story && STORY[T.story] ? `<div class="tmw new">${ICON[STORY[T.story].t]}<b>${STORY[T.story].n}</b></div>` : `<div class="tmw">明天${ICON[tm.type]}</div>`}</div></div><div class="ft"><button class="btn rb" data-k="re" aria-label="再一次">${ICON.retry}</button><button class="btn main rb xl" data-k="ok" aria-label="回巢穴">${ICON.home}</button></div></div>`, 'dn dimmed')
    requestAnimationFrame(() => requestAnimationFrame(() => p.querySelectorAll<HTMLElement>('[data-w]').forEach((e) => (e.style.width = Math.min(100, +e.dataset.w!) + '%')))); const e = p.querySelector<HTMLElement>('[data-sum]')!, up = () => { const n = performance.now(); if (!g.hidden) ran += Math.min(n - at, 100); at = n; const k = Math.min(1, ran / 1300); e.textContent = String(Math.round(R.sum * (1 - Math.pow(1 - k, 3)) / 5) * 5); if (k < 1 && e.isConnected) requestAnimationFrame(up) }; let ran = 0, at = performance.now(); up(); R.stars.forEach((v, i) => v && g.hud.later(() => { if (e.isConnected) { g.sound.play('chime', .3, 1 + i * .12); g.buzz(12) } }, 420 + i * 280)); p.querySelector('[data-k=ok]')!.addEventListener('click', () => void g.enterDen()); p.querySelector('[data-k=re]')!.addEventListener('click', () => { if (T.story) void g.trip({ ...T, story: undefined, key: isChorus(T) ? 'free-chorus' : isRelay(T) ? 'free-relay' : 'free-' + T.type }); else void g.trip(T) })
  }
}
