import { delay, cancel, now } from '../core/timers'
// 開始畫面與各種面板：選關、每日遠征、標本冊、成績單、設定、載入。能用圖就不用字
import { I, pic, dots } from './icons'
import { behind, store } from '../save'
import { CH, CMAP, DONE, mmss } from '../game/missions'
import { makeDay, dayKey, dayMission, shift, GOALS, CONDS, TEAMS, type Day } from '../game/daily'
import type { SkyId } from '../world/skies'
import { VOICED } from '../game/lines'
import { CHARTS } from './maps'
import { RANKS, ALBUM } from '../game/growth'
import type { Game, Result, Run } from '../game/game'

const SKY: Record<SkyId, string> = { clear: I.sun, dusk: I.dusk, mist: I.mist, cloudy: I.cloud, rain: I.rain, windy: I.wind, moon: I.moon, kmorning: I.sun, knight: I.moon, kevening: I.lamp, bmorning: I.sun, brain: I.rain, bnoon: I.cloud, bsunset: I.dusk }
const CLOSE = `<header><button class="bk" data-a="back" aria-label="返回">${I.back}</button></header>`
const stars = (n: number, big = false) => `<i class="stars${big ? ' big' : ''}">${[0, 1, 2].map((i) => `<u class="${i < n ? 'on' : ''}">${I.star}</u>`).join('')}</i>`
export class Panels {
  private p: Record<string, HTMLElement> = {}; private stack: string[] = []; private day = dayKey(); private pick = 0; private sure = 0; private paused = false
  private volumes = new Set<'music'|'sfx'|'voice'>()
  flushVolumes() {
    for (const key of this.volumes) store(this.g.save,key)
    this.volumes.clear()
  }
  constructor(private g: Game, private root: HTMLElement) {
    const mk = (id: string, cls = '') => { const e = document.createElement('div'); e.className = `panel ${id} ${cls}`; root.appendChild(e); e.addEventListener('click', (ev) => { const b = (ev.target as HTMLElement).closest('[data-a]') as HTMLElement | null; if (b && !b.classList.contains('lock')) this.act(b.dataset.a!, b) }); this.p[id] = e; return e }
    mk('title'); mk('chap', 'sheet'); mk('daily', 'sheet'); mk('album', 'sheet'); mk('result', 'sheet'); mk('menu'); mk('trip')
    // 離開、重來：按住 0.6 秒才算，放開就取消
    let h: { id: number; b: HTMLElement; t: number } | null = null; const off = (e: PointerEvent) => { if (!h || e.pointerId !== h.id) return; const b = h.b; cancel(h.t); h = null; b.classList.remove('holding'); b.classList.add('short'); delay(() => b.classList.remove('short'), 260); if (b.isConnected && this.p.menu.classList.contains('on')) { g.hud.point(b, 'hold'); this.shown = now() + 2600 } /* 只點了一下：示範要按住 */ }; this.unhold = () => h && off({ pointerId: h.id } as PointerEvent)
    this.p.menu.addEventListener('pointerdown', (e) => { const b = (e.target as HTMLElement).closest('[data-h]') as HTMLElement | null; if (!b || h) return; b.classList.remove('short'); b.classList.add('holding'); g.audio.play('ui', 0.6); h = { id: e.pointerId, b, t: delay(() => { h = null; b.classList.remove('holding'); g.buzz(25); this.act(b.dataset.h!, b) }, 600) } }); addEventListener('pointerup', off); addEventListener('pointercancel', off); addEventListener('blur', () => this.unhold()); addEventListener('pointermove', (e) => { if (!h || e.pointerId !== h.id) return; const r = h.b.getBoundingClientRect(); if (e.clientX < r.left - 14 || e.clientX > r.right + 14 || e.clientY < r.top - 14 || e.clientY > r.bottom + 14) off(e) }) /* 手指滑開就不算 */
    // 選單裡停住五秒：手指指著該按的那一顆
    for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { this.still = now(); if (this.shown) { this.shown = 0; g.hud.point(null) } }, true); const nag = () => { this.nag(); delay(nag, 400) }; delay(nag, 400); this.p.chap.addEventListener('pointerdown', () => { this.from = this.p.chap.scrollLeft })
    this.p.chap.addEventListener('scroll', () => { if (Math.abs(this.p.chap.scrollLeft - this.from) > 44 && this.p.chap.classList.contains('on')) { this.still = now(); if (!g.save.tips.includes('u:swipe')) g.save.tips.push('u:swipe') } }, { passive: true })
    this.p.chap.addEventListener('wheel', (e) => { this.p.chap.scrollLeft += e.deltaY }, { passive: true }); this.p.menu.addEventListener('input', (e) => { const i = e.target as HTMLInputElement, s = g.save; if (i.dataset.v !== 'music' && i.dataset.v !== 'sfx' && i.dataset.v !== 'voice') return; this.volumes.add(i.dataset.v); s[i.dataset.v as 'music' | 'sfx' | 'voice'] = +i.value; g.audio.volume(s.music, s.sfx, s.voice) })
    // 拖曳時即時試聽，放開才把最後的值寫入。
    this.p.menu.addEventListener('change', e => {
      const key = (e.target as HTMLInputElement).dataset.v
      if ((key === 'music' || key === 'sfx' || key === 'voice') && this.volumes.delete(key)) store(g.save, key)
    })
    g.onSaveChanged = r => delay(() => {
      if (g.mode === 'result' && g.result === r && this.p.result.classList.contains('on')) this.result(r)
    })
    g.onPause = (v) => { this.paused = v; if (v) { this.menu(); this.show('menu') } else this.hide() }; g.onResult = (r) => this.result(r); g.onTitle = () => this.home(); g.onOpen = (a) => this.act(a, this.p.title)
    g.onLoad = (v, k, sky) => { if (v) { this.p.trip.innerHTML = `<div class="bg" style="background-image:url(pic/bl_${sky}.webp)"></div>${pic(k)}<i><u></u></i>`; this.show('trip') } else this.hide() }
  }
  unhold = () => {}; /** 指著選單的手指亮到什麼時候 */ private shown = 0; private still = now(); private from = NaN
  private nag() {
    const g = this.g, time = now(), on = (k: string) => this.p[k].classList.contains('on'), t = time - this.still; if (this.shown) { if (time > this.shown) { this.shown = 0; g.hud.point(null) } else return }
    if (g.mode === 'play' || g.mode === 'nest' || g.mode === 'load' || this.helpOff) return; const q = on('title') && t > 5000 && !document.body.classList.contains('queued') ? this.p.title.querySelector('.go') : on('result') && t > 6000 ? this.p.result.querySelector('.foot .go') : on('chap') ? (!g.save.tips.includes('u:swipe') ? this.p.chap : null) : this.paused && on('menu') && t > 8000 ? this.p.menu.querySelector('[data-a=resume]') : null
    if (q === this.p.chap) {
      const left = q.scrollLeft, right = q.scrollWidth - q.clientWidth - left
      g.hud.point(Math.max(left, right) > 44 ? q : null, right > 44 ? 'swipe' : 'swipeRight')
    } else g.hud.point(q)
  }
  private show(id: string) { this.flushVolumes(); this.unhold(); this.still = now(); this.shown = 0; this.g.hud.point(null); for (const [k, e] of Object.entries(this.p)) e.classList.toggle('on', k === id); this.stack = id === 'title' ? ['title'] : [...this.stack.filter((x) => x !== id), id] }
  /** 世界還在準備時按了要用到它的按鈕：先記著，好了立刻去 */
  private wait: (() => void) | null = null
  ready() { document.body.classList.remove('queued'); const f = this.wait; this.wait = null; f?.() }
  tap(a: string) { const b = this.p.title.querySelector(`[data-a=${a}]`) as HTMLElement | null; if (b) this.act(a, b) }
  hide() { this.flushVolumes(); this.helpOff?.(); this.unhold(); this.shown = 0; this.g.hud.point(null); for (const e of Object.values(this.p)) e.classList.remove('on'); this.stack = [] }
  /** 返回鍵：有上一層就回上一層 */
  back() { const top = this.stack[this.stack.length - 1]; if (!top || top === 'title' || top === 'trip') return false; if (this.helpOff) { this.helpOff(true); return true } if (top === 'menu' && this.paused) { this.g.resume(); return true } if (top === 'result') { this.g.toTitle(); return true } this.stack.pop(); if (this.stack.length) this.show(this.stack[this.stack.length - 1]); else if (this.g.mode === 'nest') this.hide(); else this.home(); return true }
  /** 沒玩完的就是這一局：接著玩，不從頭來（要重來用暫停頁的重來） */
  private same(r: Run) { const s = this.g.save.snap?.run; return !!s && s.kind === r.kind && (s.kind === 'story' ? r.kind === 'story' && s.ch === r.ch && s.i === r.i : s.kind === 'day' && r.kind === 'day' && s.day.key === r.day.key && s.team === r.team) }
  private go(r: Run) { const cont = this.same(r); if (this.g.mode === 'nest') this.g.nest.leave(); this.hide(); this.full(); this.soon(() => (cont ? this.g.resumeRun() : void this.g.start(r))) }
  /** 先讓畫面回應這一下，下一格再開始擺關卡：不要全擠在同一格 */
  private soon(f: () => void) { requestAnimationFrame(() => delay(f)) }
  private dateFor(key: string) {
    const s = this.g.save, r = s.snap?.run
    return r?.kind === 'day' && r.day.key === key ? r.day : makeDay(key, s.days[key]?.old, s.days[key]?.goal)
  }
  private sail(key: string) { const g = this.g; store(g.save); this.go({ kind: 'day', day: this.dateFor(key), team: g.save.team }) }
  full() { if (window.top !== window) return /* 放在入口網站的框裡：全螢幕與方向由外層管 */; if (navigator.userActivation?.isActive !== false && matchMedia('(pointer: coarse)').matches) void document.documentElement.requestFullscreen?.().then(() => (screen.orientation as unknown as { lock?: (o: string) => Promise<void> }).lock?.('landscape')).catch(() => {}) }
  private act(a: string, b: HTMLElement) {
    const g = this.g
    if (a === 'retrySave') {
      const button = b as HTMLButtonElement, result = g.result
      if (g.saving || g.mode !== 'result' || !result || button.disabled) return
      button.disabled = true
      void Promise.resolve(g.persist()).then(() => delay(() => {
        if (g.mode === 'result' && g.result === result && g.saveFailed) button.disabled = false
      }))
      return
    }
    if ((a === 'restart' || a === 'title') && g.saving) {
      void g.saving.then(() => delay(() => {
        if (b.isConnected && (g.mode === 'pause' || g.mode === 'result')) this.act(a,b)
      }))
      return
    }
    if (a === 'go') {
      b.classList.add('starting')
      g.audio.sync()
    } else void g.audio.start().catch(() => {})
    g.audio.play('ui')
    if (!g.ready && ['go', 'today', 'sail', 'play', 'nest', 'new'].includes(a)) { if (a !== 'nest' && a !== 'new') this.full(); this.wait = () => this.act(a, b); document.body.classList.add('queued'); return }
    if (a === 'go') {
      this.full(); this.hide()
      this.soon(() => { void g.audio.start().catch(() => {}); if (g.save.snap) g.resumeRun(); else g.begin() })
    } else if (a === 'chap') { this.chap(); this.show('chap'); const n = g.entry, c = g.save.ch3 >= 5 && g.save.ch3 < 8 ? 2 : n.kind === 'story' ? n.ch : g.save.chap; this.from = NaN; this.p.chap.scrollLeft = this.p.chap.querySelectorAll<HTMLElement>('.land')[c]?.offsetLeft ?? 0 } else if (a === 'today') this.sail(dayKey()); else if (a === 'daily') { this.day = dayKey(); this.daily(); this.show('daily') } else if (a === 'album') { this.album(); this.show('album') } else if (a === 'set') { this.paused = false; this.menu(); this.show('menu') } else if (a === 'nest') { this.hide(); g.enterNest() }
    else if (a === 'back') this.back(); else if (a === 'play') this.go(b.dataset.m === 'free' ? { kind: 'free', map: CMAP[+b.dataset.c!] } : { kind: 'story', ch: +b.dataset.c! as 0 | 1 | 2, i: +b.dataset.m! }); else if (a === 'sail') this.sail(this.day); else if (a === 'team') { g.save.team = b.dataset.t!; this.daily() } else if (a === 'pickday') { this.day = b.dataset.d!; this.daily() } else if (a === 'spec') { this.pick = +b.dataset.i!; this.album() }
    else if (a === 'next') this.go(g.result!.next!); else if (a === 'again') this.go(g.result!.run); else if (a === 'more') this.p.result.classList.toggle('open'); else if (a === 'title') { this.hide(); g.toTitle() }
    else if (a === 'resume') g.resume(); else if (a === 'help') this.help(); else if (a === 'restart') { this.hide(); g.restart() } else if (a === 'q') { g.setQuality(b.dataset.k as 'auto'); this.menu() } else if (a === 'eco') { g.setEco(!g.save.eco); this.menu() } else if (a === 'buzz') { g.save.buzz = !g.save.buzz; g.buzz(20); store(g.save, 'buzz'); this.menu() }
    else if (a === 'new') { const t = now() - this.sure; if (!b.classList.contains('sure')) { this.sure = now(); b.classList.add('sure'); b.innerHTML = `${I.trash}清除？`; delay(() => { if (b.isConnected && b.classList.contains('sure')) { b.classList.remove('sure'); b.innerHTML = I.trash } }, 3500); return } if (t < 600) return /* 連點兩下不算 */; this.sure = 0; if (g.mode === 'nest') { g.nest.leave(); g.toTitle() } g.newGame(); this.home() }
  }
  /** 聚落等級：巢的圖示、名稱、進度條 */
  private rank() { const s = this.g.save, k = this.g.rank, R = RANKS[k + 1]; return `<div class="rank">${this.g.floodRank ? I.rain + '⁺' + this.g.floodRank : I.nest}<span><b>${RANKS[k].name}</b><i><u style="width:${R ? Math.min(100, ((s.total - RANKS[k].at) / (R.at - RANKS[k].at)) * 100) : 100}%"></u></i></span></div>` }
  /** 某一天的樣子：目標的圖、天色、特別狀況 */
  private look(d: Day) { return `${pic(GOALS[d.goal].pic)}<span class="chips">${SKY[d.sky]}${CONDS[d.cond].tag ? `<em>${CONDS[d.cond].tag}</em>` : ''}</span>` }
  /** 今天去哪裡：當天的風景、要找的東西、右上角的勾（做完變星星） */
  private scene(d: Day, n?: number) { return `<span class="scene" style="background-image:url(pic/at_${d.sky}.webp)">${pic(GOALS[d.goal].pic)}<i class="chk${n === undefined ? '' : ' ok'}">${n === undefined ? '' : I.ok}</i>${n ? stars(n) : ''}</span>` }
  /** 第一次開：只有一顆播放鈕，玩過才長出其他入口 */
  home() {
    const g = this.g, s = g.save, rain = s.ch3 >= 6 && s.ch3 < 8, old = s.mission > 0 || s.delivered > 0 || s.ch2 > 0 || s.ch3 > 0, fresh = rain || old && !s.ch3 && (s.mission > 1 || s.ch2 > 0) || s.ch3 === 5 && !s.stars[13], sn = s.snap, n = sn?.run ?? g.next, t = n.kind === 'story' ? CH[n.ch][n.i].name : n.kind === 'day' ? GOALS[n.day.goal].name : '自由覓食', len = sn ? (n.kind === 'story' ? CH[n.ch][n.i] : n.kind === 'day' ? dayMission(n.day) : null)?.steps.length : 0, d = this.dateFor(dayKey()), rec = s.days[d.key]
    this.p.title.innerHTML = `<div class="topbar">${old ? this.rank() : ''}</div><i class="ns" aria-label="進度存不進去">${I.nosave}</i><h1>螞蟻帝國</h1>
      <div class="row">${fresh && (!sn || rain) ? `<button class="scene lit" data-a="play" data-c="2" data-m="${s.ch3}" style="background-image:url(pic/at_${rain?'brain':'bmorning'}.webp)" aria-label="${CH[2][s.ch3].name}">${pic(CH[2][s.ch3].pic)}</button>` : ''}<button class="go" data-a="go" aria-label="${old || sn ? '繼續' : '開始'}">${I.play}<span>${t}${len ? `<small>${sn!.step + 1}／${len}</small>` : ''}</span></button>${old || sn ? `<div class="card"><button data-a="today" aria-label="今天的每日遠征：${GOALS[d.goal].name}">${this.scene(d, rec?.stars)}</button></div>` : ''}</div>
      <div class="row dock"${old || sn ? '' : ' hidden'}><button data-a="chap"${fresh ? ' class="new"' : ''} aria-label="選關卡">${I.map}</button><button data-a="nest"${g.canDig ? ' class="new"' : ''} aria-label="蟻巢">${I.nest}</button></div>`; this.show('title')
  }
  /** 選關：從空中看下去的草地、廚房與花盆，左右滑。走過的地方是亮的，還沒去的暗著 */
  private chap() {
    const g = this.g, s = g.save, nx = g.entry, land = (c: 0 | 1 | 2) => {
      const M = CHARTS[c], done = s[DONE[c]], now = nx.kind === 'story' && nx.ch === c ? nx.i : -1, P = [M.nest, ...M.at], n = Math.min(done, M.at.length - 1) + 1, way = (l: [number, number][]) => l.map(([x, y]) => `${x},${y}`).join(' '), mask = P.slice(0, n + 1).map(([x, y], i) => `radial-gradient(ellipse ${i ? 19 : 15}% ${i ? 31 : 25}% at ${x}% ${y}%,#000 38%,transparent)`).join()
      return `<section class="land"><div class="in" style="background-image:url(pic/${M.img}.webp)"><div class="lit" style="background-image:url(pic/${M.img}.webp);-webkit-mask-image:${mask};mask-image:${mask}"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline class="un" points="${way(P.slice(n))}"/><polyline points="${way(P.slice(0, n + 1))}"/></svg>
        <button class="lv free" style="left:${(M.free ?? M.nest)[0]}%;top:${(M.free ?? M.nest)[1]}%" data-a="play" data-c="${c}" data-m="free" aria-label="自由覓食">${I.nest}</button>${CH[c].map((m, i) => { const open = i <= done, [x, y] = M.at[i]; return `<button class="lv${open ? '' : ' lock'}${i === now || c === 2 && i >= 5 && s.ch3 === i && !s.stars[i+8] ? ' now' : ''}" style="left:${x}%;top:${y}%" data-a="play" data-c="${c}" data-m="${i}" ${i === now ? 'aria-current="step"' : ''} aria-label="${open ? m.name : '還沒開放'}">${pic(m.pic)}${open ? stars(s.stars[c * 4 + i] ?? 0) : ''}</button>` }).join('')}</div></section>`
    }
    this.p.chap.innerHTML = `${CLOSE}${land(0)}${land(1)}${land(2)}`
  }
  private daily() {
    const s = this.g.save, today = dayKey(), d = this.dateFor(this.day), m = dayMission(d), G = GOALS[d.goal], rec = s.days[d.key], b = s.dbest[d.goal], tm = makeDay(shift(today, 1)), week = Array.from({ length: 7 }, (_, i) => shift(today, i - 6))
    this.p.daily.innerHTML = `${CLOSE}<div class="body two"><section class="ticket">${this.scene(d, rec?.stars)}${CONDS[d.cond].tag ? `<span class="chips"><em>${CONDS[d.cond].tag}</em></span>` : ''}<h2>${G.name}</h2><ol>${m.stars.map(([t], i) => `<li class="${rec && (rec.met ? rec.met[i] : i < rec.stars) ? 'on' : ''}">${I.star}${t}</li>`).join('')}${b ? `<li class="best">${I.crown}${G.lower ? mmss(b) : Math.floor(b)}</li>` : ''}</ol></section>
      <section><div class="teams">${TEAMS.map((t) => `<button data-a="team" data-t="${t.id}" class="${s.team === t.id ? 'on' : ''}" aria-label="${t.name}">${t.pic ? pic(t.pic) : ''}<em>${t.tag}</em></button>`).join('')}</div>
        <button class="go wide" data-a="sail" aria-label="出發">${I.play}</button><div class="week">${week.map((k) => `<button data-a="pickday" data-d="${k}" class="${k === this.day ? 'on' : ''}" aria-label="${k}"><small>${+k.slice(8)}</small>${stars(s.days[k]?.stars ?? 0)}</button>`).join('')}<div class="tmr"><small>${+tm.key.slice(8)}</small>${pic(GOALS[tm.goal].pic)}</div></div></section></div>`
  }
  /** 還沒見過的東西住在哪裡：那一關的風景、進得去嗎、按了去哪 */
  private place(a: (typeof ALBUM)[number]) { const s = this.g.save, [c, m] = a.at, i = typeof m === 'number' ? m : 0; return { bg: `style="background-image:url(pic/pl_${CH[c][m === 'day' ? 2 : i].id}.webp)"`, open: typeof m !== 'number' || m <= s[DONE[c]], to: m === 'day' ? 'data-a="daily"' : `data-a="play" data-c="${c}" data-m="${m}"` } }
  private album() {
    const s = this.g.save, a = ALBUM[this.pick], has = s.seen.includes(a.id), at = this.place(a)
    this.p.album.innerHTML = `${CLOSE}<div class="body alb"><div class="grid">${ALBUM.map((x, i) => `<button data-a="spec" data-i="${i}" class="${s.seen.includes(x.id) ? 'has' : ''}${i === this.pick ? ' on' : ''}" ${s.seen.includes(x.id) ? '' : this.place(x).bg} aria-label="${s.seen.includes(x.id) ? x.name : '還沒見過'}">${pic(x.id)}</button>`).join('')}</div><section class="fact${has ? ' has' : ''}">${has ? `${pic(a.id)}<h2>${a.name}</h2><p>${a.fact}</p>` : `<button class="place${at.open ? '' : ' lock'}" ${at.to} ${at.bg} aria-label="${at.open ? '去找牠' : '還沒開放'}">${pic(a.id)}<i>${at.open ? I.play : I.lock}</i></button>`}</section></div>`
  }
  /** 過關：慶祝的畫面還在後面。只有三顆星和一顆大按鈕；想看細節再點星星 */
  private result(r: Result) {
    const g = this.g, d = r.run.kind === 'day' ? r.run.day : null, n = r.stars.filter(Boolean).length, low = !d || GOALS[d.goal].lower, N = r.next, img = N ? (N.kind === 'story' ? CH[N.ch][N.i].pic : 'worker') : ''
    if (g.saveFailed) {
      const action = behind() ? '未儲存・請重讀' : `<button class="go" data-a="retrySave">${I.nosave}未儲存・重試</button>`
      this.p.result.innerHTML = `<button class="rnd hm" data-a="title" aria-label="回開頭">${I.home}</button><div class="row foot">${action}</div>`
      this.show('result')
      return
    }
    this.p.result.innerHTML = `<button class="rnd hm" data-a="title" aria-label="回開頭">${I.home}</button><button class="won" data-a="more" aria-label="這一局的紀錄">${stars(n, true)}</button>
      <div class="more"><ol>${r.tags.map((t, i) => `<li class="${r.stars[i] ? 'on' : ''}">${I.star}${t}</li>`).join('')}</ol><div class="nums"><span class="${r.record ? 'rec' : ''}">${low ? I.clock + mmss(Math.ceil(r.time)) : I.food + r.got}${r.record ? I.crown : ''}</span>${low && r.got ? `<span>${I.food}+${r.got}</span>` : ''}${r.lost ? `<span>${I.ant}−${r.lost}</span>` : ''}</div>${this.rank()}<div class="row dock"><button data-a="again" aria-label="再玩一次">${I.again}</button><button data-a="nest" aria-label="蟻巢">${I.nest}</button></div></div>
      <div class="row foot">${N ? `<button class="go" data-a="next" aria-label="${N.kind === 'story' ? CH[N.ch][N.i].name : '自由覓食'}">${I.play}${pic(img)}</button>` : n ? `<button class="go" data-a="nest" aria-label="回蟻巢">${I.nest}</button><div class="tmr">${I.day}${this.scene(makeDay(shift(dayKey(), 1)))}</div>` : `<button class="go" data-a="again" aria-label="再玩一次">${I.again}${pic(r.pic)}</button>`}</div>`; this.show('result'); if (n) g.audio.play('star'); if (!g.burrow) this.fly(r); if (d) delay(() => { if (g.mode === 'result') g.say('end') }, 900)
  }
  /** 每顆新的星星飛到主角身邊，落地的地方站起一隻新同伴 */
  private fly(r: Result) {
    const g = this.g, n = r.gift.ants || r.gift.food / 3, el = this.p.result, on = [...el.querySelectorAll<HTMLElement>('.stars.big u')]; if (!n) return
    for (let i = 0; i < n; i++) delay(() => {
      const from = on[r.gift.from + i]; if (g.result !== r || g.mode !== 'result' || !from) return; const a = from.getBoundingClientRect(), t = g.egg(i), x = a.x + a.width / 2, y = a.y + a.height / 2, e = document.createElement('i'), at = (x: number, y: number, s: number, o = 1) => ({ transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s})`, opacity: o }); e.className = 'fly'; e.innerHTML = I.star; el.appendChild(e)
      e.animate([{ ...at(x, y, 1), easing: 'cubic-bezier(.2,.7,.5,1)' }, { ...at(x + (t.x - x) * 0.42, Math.min(y, t.y) - innerHeight * 0.2, 1.35), offset: 0.42, easing: 'cubic-bezier(.5,0,.8,.4)' }, at(t.x, t.y, 0.5)], { duration: 820, fill: 'forwards' }).onfinish = () => { delay(() => { e.classList.add('hit'); delay(() => e.remove(), 500); if (g.result !== r || g.mode !== 'result') return; g.born(i, r.gift.ants > 0); g.audio.play('hatch', 0.8) }) }
    }, 1000 + i * 420)
  }
  /** 再看一次怎麼操作：不寫字，在真正的搖桿和按鈕上一個一個示範；點一下就回來 */
  private help() {
    if (this.g.burrow) { this.g.burrow.replay(); this.g.resume(); return }
    const g = this.g, H = g.hud, l = g.coach.list().flatMap(o => o.op === 'fly' || o.op === 'milk' ? [o, { ...o, gest: 'release' as const }] : [o])
    let i = -1, t = 0, beat = 0
    const pulse = () => { H.beatAt(1); beat = delay(() => { H.beatAt(0); beat = delay(pulse, 700) }, 240) }
    const step = () => { i = (i + 1) % l.length; const o = l[i]; H.demo(true, o.card + dots(i + 1, l.length), o.icon); H.gesture(o.gest, o.op === 'turn' || o.gest === 'look' ? 1 : 0, o.op === 'turn' ? 0 : -1)
      cancel(beat)
      H.beatOn(o.gest === 'beat'); if (o.gest === 'beat') pulse()
      H.glow(o.gest === 'phero' || o.gest === 'rally' || o.gest === 'drop' ? o.gest : ['', 'stick', 'look', 'dodge'].includes(o.gest) ? '' : 'bite'); t = delay(step, o.gest === 'hold' || o.gest === 'phero' ? 3900 : 2700) }
    const tap = (e: Event) => { e.preventDefault(); e.stopPropagation(); this.helpOff?.(true) }; for (const e of Object.values(this.p)) e.classList.remove('on'); step(); const on = delay(() => addEventListener('pointerdown', tap, true), 250)
    this.helpOff = (back = false) => { this.helpOff = null; cancel(beat); cancel(t); cancel(on); removeEventListener('pointerdown', tap, true); H.gesture(''); H.glow(''); H.demo(false); H.beatOn(g.rhythm.on); if (back && g.mode === 'pause') { this.menu(); this.show('menu') } }
  }
  private helpOff: ((back?: boolean) => void) | null = null
  private menu() {
    this.flushVolumes()
    const s = this.g.save, P = this.paused, hold = (a: string, i: string, n: string) => `<button class="rnd" data-h="${a}" aria-label="按住：${n}">${i}<svg class="hr" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" pathLength="100"/></svg></button>`, sl = (k: 'music' | 'sfx' | 'voice', i: string, n: string) => `<label class="opt">${i}<input type="range" min="0" max="1" step=".05" data-v="${k}" value="${s[k]}" aria-label="${n}"></label>`
    const vols = sl('music', I.note, '音樂') + sl('sfx', I.sound, '音效') + (VOICED.size ? sl('voice', I.voice, '語音') : ''); this.p.menu.classList.toggle('paused', P)
    /* 遊戲中的暫停：右半邊只有「繼續」，亂按不會離開 */ if (P) { this.p.menu.innerHTML = `<div class="holds">${hold('title', I.home, '存檔，回到開頭')}${hold('restart', I.again, '重新開始這一局')}<button class="rnd" data-a="help" aria-label="再看一次怎麼操作">${I.help}</button></div><div class="vols">${vols}</div><button class="rnd big" data-a="resume" aria-label="繼續">${I.play}</button>`; return }
    this.p.menu.innerHTML = `<div class="row"><button class="rnd" data-a="back" aria-label="返回">${I.back}</button></div><div class="cols"><div><div class="opt">${I.eye}<div class="seg">${[['auto', '自動'], ['low', '低'], ['mid', '中'], ['high', '高']].map(([k, n]) => `<button data-a="q" data-k="${k}" class="${s.quality === k ? 'on' : ''}">${n}</button>`).join('')}</div></div><div class="opt">${I.buzz}<button class="sw${s.buzz ? ' on' : ''}" data-a="buzz" aria-label="震動"><u></u></button></div><div class="opt">${I.batt}<button class="sw${s.eco ? ' on' : ''}" data-a="eco" aria-label="省電：30 格、低解析度"><u></u></button></div></div><div>${vols}</div></div><button class="lnk" data-a="new" aria-label="清除進度">${I.trash}</button>`
  }
}
