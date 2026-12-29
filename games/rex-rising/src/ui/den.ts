import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { G, clamp, lerp, smooth } from '../core/g'
import { ground, LM } from '../world/terrain'
import { relic, type Relic } from '../world/relics'
import type { Game } from '../game/game'
import { CP_NAMES, type Missions } from '../game/missions'
import { ICON } from './hud'
import { Hunts, AREAS, GOALS, SOUTH, CH, chIcon, chText, today, free, dayKey, type Area, type Spec } from '../game/hunt'
import { save, putSave, sameDaily, formOf, southOpen, nextTrek, FORMS, LEAVE } from '../game/save'
import { K, type Kind } from '../game/actor'
/** 巢：標題畫面就是家。今日狩獵、家族、圖鑑都用遊戲世界的實景當背景 */
const $ = <T extends HTMLElement>(s: string) => document.querySelector(s) as T
const [NX, NZ] = LM.nest
const DEX: { id: string; kind?: Kind; S: number; name: string; len: number; fact: string; at: string; act: string }[] = [
  { id: 'rex', kind: 'rex', S: 1, name: '暴龍', len: 12, fact: '一年長好幾百公斤', at: '', act: 'roar' },
  { id: 'edmonto', kind: 'edmonto', S: 1, name: '埃德蒙頓龍', len: 11, fact: '幾百顆小磨牙', at: '草原', act: 'graze' },
  { id: 'trike', kind: 'trike', S: 1, name: '三角龍', len: 8.5, fact: '角長一公尺', at: '河谷', act: 'lower' },
  { id: 'anky', kind: 'anky', S: 1.05, name: '甲龍', len: 7, fact: '尾錘打得斷骨頭', at: '山脊隘口', act: 'tail' },
  { id: 'raptor', kind: 'raptor', S: 0.32, name: '迅猛龍', len: 2, fact: '只有火雞那麼大', at: '巢邊', act: 'look' },
  { id: 'ornitho', kind: 'ornitho', S: 0.6, name: '似鳥龍', len: 3.5, fact: '沒有牙齒，跑得快', at: '草原', act: 'look' },
  { id: 'mosa', kind: 'mosa', S: 0.8, name: '滄龍', len: 11, fact: '蜥蜴的遠親', at: '海岸', act: 'swim' },
  { id: 'croc', kind: 'croc', S: 0.66, name: '古鱷', len: 5.5, fact: '背上像穿盔甲', at: '大河', act: 'swim' },
  { id: 'titan', kind: 'titan', S: 2.4, name: '阿拉摩龍', len: 28, fact: '脖子比公車還長', at: '南原', act: 'graze' },
  { id: 'fish', S: 2.6, name: '劍射魚', len: 5, fact: '整條吞下大魚', at: '海岸', act: 'fish' },
]
/** 和一個大人比身長，不用寫公尺數 */
const scale = (m: number) => { const k = 200 / Math.max(12, m), w = m * k, q = Math.min(1, k / (200 / 12)); return `<svg class="sc" viewBox="0 0 224 34"><g fill="currentColor" transform="translate(0 ${32 * (1 - q)}) scale(${q})"><circle cx="6" cy="6.500" r="3"/><path d="M3 10.500h6l1.500 9H8.500L8 32H4l-.5-12.500H1.500Z"/></g><path d="M18 26h${w}M18 21v10M${18 + w} 21v10" fill="none" stroke="#ff7b32" stroke-width="3.500" stroke-linecap="round"/></svg>` }
/** 戰利品的位置：巢的左邊一小片空地，角和牙插在土裡，站在首頁鏡頭看得到的地方。再多就往後面疊 */
const TRO: { k: Relic; at: [number, number, number][]; s: number; r?: [number, number]; y: number; /** 根部離原點多遠：對準位置用 */ o?: number }[] = [
  { k: 'ribs', at: [[-5.6, -2.2, 1.1], [-8.6, -1.5, 1.9], [-3.6, -4.2, 1.5]], s: 1.0, y: -0.03 },
  { k: 'horn', at: [[-4.75, -0.65, 0.2], [-5.45, -0.35, 0.5], [-4.1, -1.15, -0.1], [-6.15, -0.75, 0.8]], s: 0.8, y: -0.05, o: 0.95 },
  { k: 'club', at: [[-7.3, -0.4, 2.2], [-6.7, 0.7, 0.9], [-8.4, 0.5, 1.6]], s: 0.8, y: 0.05 },
  { k: 'fish', at: [[-4.5, 2.45, 1.45]], s: 1.12, y: 0.2, r: [0, 1.5] },
  { k: 'shell', at: [[-5.1, 0.55, 0.3], [-5.8, 0.75, -0.4], [-4.7, 1.05, 0.7]], s: 0.75, r: [-0.2, 0.2], y: 0.38 },
  { k: 'tooth', at: [[-3.1, -0.1, 0.1], [-2.7, -0.55, 0.4], [-3.45, 0.2, -0.3], [-4.25, 0.15, 0.7]], s: 1.35, y: -0.08, o: 0.43 },
  { k: 'feather', at: [[-2.95, -1.35, 0.2], [-2.3, -2.3, 0.5], [-3.5, -1.95, -0.2]], s: 0.95, r: [-0.12, 0], y: 0 },
  { k: 'claw', at: [[-3.95, 0.45, 0.3], [-4.4, 0.8, -0.2], [-3.55, 0.95, 0.7]], s: 1.4, y: 0.1 },
  { k: 'scute', at: [[-3.3, 1.35, 0.9], [-4.3, 1.6, 0.3], [-2.6, 1.95, 1.3]], s: 1.15, y: 0.0 },
  { k: 'spine', at: [[-6.9, -2.9, 0.7], [-7.9, -3.2, 0.2], [-6.2, -3.7, 1.1]], s: 0.95, y: -0.02 },
  { k: 'amber', at: [[3.1, 0.35, 0], [3.7, 0.05, 1], [3.3, -0.4, 2], [4.2, 0.35, 3], [4.3, -0.45, 4]], s: 0.55, y: 0.12 },
]
/** 今天要獵的是誰：剪影檔名（遊戲模型側面拍的） */
const PREY: Record<string, string> = { ambush: 'edmonto', stalk: 'edmonto', duel: 'rex', trike: 'trike', anky: 'anky', fish: 'fish', guard: 'raptor', ferry: 'croc', pincer: 'trike' }
/** 最近七個有完成的日子，同日只放最高爪數。舊檔缺題目時以足跡代替。 */
function tracks() {
  const h = save.h, days = Object.keys(h.log).filter(d => h.log[d] > 0).sort().slice(-7)
  return '<div class="tracks">' + Array.from({ length: 7 }, (_, i) => {
    const day = days[i]
    if (!day) return '<i></i>'
    const target = h.topics?.[day], name = target?.day === day && PREY[target.goal]
    const pose = name ? '<b class="prey" style="--p:url(' + new URL('ui/s_' + name + '.webp', document.baseURI).href + ')"></b>' : ICON.foot
    return '<i class="earned">' + pose + '<small>' + '•'.repeat(clamp(h.log[day], 1, 3)) + '</small></i>'
  }).join('') + '</div>'
}
/** 家族有沒有新變化：換一代或長到下一個階段 */
const famKey = () => save.h.fam.gen * 10 + formOf(save.h.fam.age).i
export class Den {
  private expanded = false
  view: 'home' | 'hunt' | 'fam' | 'dex' = 'home'; hunts: Hunts; private spec!: Spec; private di = 0; private tro = new THREE.Group(); private tags: HTMLElement[] = []; private el: HTMLElement; private show: { dispose: () => void } | null = null; onStory?: (cp: number) => void; onHunt?: (s: Spec | null) => void; /** 還在載入：記下來，載好再做 */ wait?: (f: () => void) => boolean; private vt = 0
  constructor(public g: Game, public m: Missions) { this.hunts = new Hunts(m); this.el = document.createElement('div'); this.el.id = 'den'; $('#title').append(this.el); this.el.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-d]'); if (b) this.act(b.dataset.d!) }); g.scene.add(this.tro); let sx = 0; const T = $('#title'); T.addEventListener('pointerdown', (e) => { sx = e.clientX }); T.addEventListener('pointerup', (e) => { if (this.view === 'dex' && Math.abs(e.clientX - sx) > 50) this.act(e.clientX < sx ? 'dn' : 'dp') }) }
  get open() { return save.done || save.cp >= 5 }
  /** 戰利品擺在巢邊，帶回越多就越熱鬧：舊的合成一個網格，剛贏回來的一個一個從上面掉下來 */
  trophies() {
    for (const o of this.tro.children) (o as THREE.Mesh).geometry.userData.own && (o as THREE.Mesh).geometry.dispose(); this.tro.clear(); this.tro.visible = true; const H = save.h, nw = H.nw.splice(0), left: Record<string, number> = {}; for (const k of nw) left[k] = (left[k] ?? 0) + 1; if (nw.length) putSave()
    const set = new Map<THREE.Material, { m: THREE.Mesh; g: THREE.BufferGeometry[] }>(); let j = 0
    for (const t of TRO) { const n = Math.min(12, t.k === 'amber' ? H.amber : H.relic[t.k] ?? 0); for (let i = 0; i < n; i++) { const [x, z, r] = t.at[i % t.at.length], q = Math.floor(i / t.at.length), px = NX + x - q * 0.62, pz = NZ + z - q * 0.5, S = t.s * (1 - (i % 5) * 0.07), o = relic(t.k, S), w = r + q * 0.7, f = (t.o ?? 0) * S; o.rotation.order = 'YXZ'; o.position.set(px - Math.cos(w) * f, ground(px, pz) + t.y * S, pz + Math.sin(w) * f); o.rotation.set(t.r?.[0] ?? 0, w, t.r?.[1] ?? 0)
      if (i >= n - (left[t.k] ?? 0)) { this.fall(o, 0.9 + j++ * 0.45); this.tro.add(o); continue } o.updateMatrix(); const e = set.get(o.material as THREE.Material) ?? { m: o, g: [] }; e.g.push(o.geometry.clone().applyMatrix4(o.matrix)); set.set(o.material as THREE.Material, e) } }
    for (const { m, g } of set.values()) { const q = mergeGeometries(g); if (!q) continue; g.forEach((x) => x.dispose()); q.userData.own = true; const o = new THREE.Mesh(q, m.material); o.castShadow = o.receiveShadow = true; o.name = 'relic'; this.tro.add(o) }
  }
  /** 剛贏回來的：從兩公尺高掉到定位，彈一下、揚起一點土 */
  private fall(o: THREE.Mesh, wait: number) { const g = this.g, y = o.position.y, s = o.scale.x, t0 = g.time + wait; let hit = false; o.frustumCulled = false; o.scale.setScalar(0.001); o.onBeforeRender = () => { const t = g.time - t0; if (t < 0) return; const f = 0.46, h = t < f ? 2.2 * (1 - (t / f) ** 2) : Math.abs(Math.sin((t - f) * 11)) * 0.28 * Math.exp(-(t - f) * 6); o.position.y = y + h; o.scale.setScalar(s * Math.min(1, 0.2 + t * 6)); if (t >= f && !hit) { hit = true; g.audio.play('thud', { vol: 0.7, rate: 1.5 }); g.fx.dust(o.position.x, o.position.z, 0.5, 8, 0.5); g.fx.spark(o.position.x, y + 0.4, o.position.z, 0.2, [1, 0.8, 0.45], 14) } if (t > 2) { o.position.y = y; o.scale.setScalar(s); o.onBeforeRender = () => {} } } }
  private hour() { const h = new Date().getHours(); return h >= 5 && h < 9 ? 'dawn' : h >= 9 && h < 16 ? 'day' : h >= 16 && h < 19 ? 'dusk' : 'night' }
  private sky(k: string) { const g = this.g; if (g.sky.name !== k) g.sky.set(k); g.fx.mood(k); g.weather.set(k === 'rain' || k === 'storm' ? k : k === 'gale' ? 'storm' : 'clear', true) }
  /** 回到家 */
  home() { this.expanded = false; /* 圖鑑還在換頁的黑幕裡就離開：把黑幕收起來 */ if (this.view === 'dex') { this.show?.dispose(); this.show = null; this.g.hud.fade(0, 0.4) } this.hunts.stop(); this.trophies(); this.m.title(true, this.open); if (this.open) { this.sky(this.hour()); this.g.audio.loop('music', this.hour() === 'night' ? 'm_night' : 'm_family', 0.5) } else { this.g.weather.set('clear', true); this.g.audio.loop('music', 'm_dawn', 0.5) } this.g.audio.loop('amb', this.open && this.hour() === 'night' ? 'amb_night' : 'amb_forest', 0.5); this.view = 'home'; this.draw() }
  private claws(n: number, k = 3) { let s = ''; for (let i = 0; i < k; i++) s += `<i class="${i < n ? 'on' : ''}"></i>`; return `<span class="mc">${s}</span>` }
  draw() {
    const e = this.el, sl = e.querySelector('.rg')?.scrollLeft ?? 0, H = save.h, F = H.fam, f = formOf(F.age); document.body.classList.toggle('open', this.open); document.body.dataset.den = this.view; document.body.classList.remove('nl'); if (!this.open) { e.innerHTML = ''; return } const back = '<button class="bk" data-d="home" aria-label="回巢"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M25 8 13 20l12 12"/></svg></button>'
    const ib = (d: string, k: string, t: string, x = '') => `<button class="ib" data-d="${d}" aria-label="${t}">${ICON[k] ?? `<img src="ui/${k}.webp" alt="">`}${x}</button>`, nu = (on: boolean) => on ? '<i class="new"></i>' : '', play = '<svg class="pl" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>', /* 家族、圖鑑、故事互相切換 */ sw = (v: string) => `<div class="sw">${v === 'fam' ? ib('dex', 'dex', '圖鑑') : ib('fam', 'fam', '家族')}${ib('story', 'tale', '故事', play)}</div>`
    if (this.view === 'home') {
      const action = this.first ?? 'today', daily = today()
      const next = action === 'resume' ? GOALS[H.cur!.s.goal as keyof typeof GOALS].name :
        action === 'today' ? GOALS[daily.goal].name : CP_NAMES[nextTrek() ?? save.cp]
      const options = this.expanded ? '<div class="choices">' + (action === 'trek' && H.cur ? ib('resume','foot','繼續狩獵') : '') + ib('hunt','claw','狩獵') + ib('chapters','story','選關') + ib('fam','fam','家族') + ib('dex','book','圖鑑') + '</div>' : ''
      e.innerHTML = options + '<div class="hm"><button class="big" data-d="'+action+'">玩'+nu(action==='trek')+'</button><span>'+next+'</span>'+ib('more',this.expanded?'close':'book','更多')+'</div>'
    }
    else if (this.view === 'hunt') { const s = this.spec, td = H.log[dayKey()] ?? 0; e.innerHTML = `${back}<div class="rg"><button data-d="r:today" class="${s.free ? '' : 'on'}">今日${this.claws(td)}</button>${(Object.keys(AREAS) as Area[]).filter((a) => southOpen() || !SOUTH.includes(a)).map((a) => `<button data-d="r:${a}" class="${s.free && s.area === a ? 'on' : ''}">${AREAS[a].name}${this.claws(H.terr[a] ?? 0)}</button>`).join('')}</div><div class="in"><h3>${GOALS[s.goal].name}</h3><ul>${s.chal.map((c) => `<li>${chIcon(c)}<span aria-label="${CH[c]}">${chText(s, c)}</span></li>`).join('')}</ul></div><div class="gos">${s.free ? ib('roll', 'again', '換一個目標') : ''}<button class="big" data-d="go"><b>${this.half(s) ? '繼續' : '出發'}</b></button></div>`; /* 重畫後地區列停在原來的位置，選到的那顆一定看得到 */ const R = e.querySelector('.rg')!; R.scrollLeft = sl; R.querySelector('button.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }) }
    else if (this.view === 'fam') { e.innerHTML = `${back}${sw('fam')}<div class="fm">${tracks()}<div class="gd">${Array.from({ length: LEAVE }, (_, i) => `<i class="${i < F.age ? 'on' : ''} ${FORMS.some((x) => x.at === i + 1) || i === LEAVE - 1 ? 'st' : ''}"></i>`).join('')}</div></div>${F.names.map((n) => `<span class="tag">${n}</span>`).join('')}`; this.tags = [...e.querySelectorAll<HTMLElement>('.tag')] }
    else { const d = DEX[this.di], see = H.seen.includes(d.id); e.innerHTML = `${back}${sw('dex')}<button class="ar l" data-d="dp" aria-label="上一種"></button><button class="ar r" data-d="dn" aria-label="下一種"></button><div class="dx"><h2>${see ? d.name : '？'}</h2>${see ? `${scale(d.len)}<p>${d.fact}</p>` : `<p>${d.at}</p>`}</div><div class="pg">${DEX.map((_, i) => `<i class="${i === this.di ? 'on' : ''}"></i>`).join('')}</div>` }
  }
  private half(s: Spec) { const c = save.h.cur?.s; return sameDaily(c, s) }
  /** 首頁最該按的那一顆：沒打完的狩獵 → 新篇章 → 故事接著玩 */
  get first() { if (nextTrek() === 20) return 'trek'; const u = save.h.cur?.s as Spec | undefined; return u && AREAS[u.area] && GOALS[u.goal] ? 'resume' : save.done ? nextTrek() === null ? null : 'trek' : 'story' }
  act(d: string): void {
    const expected = save.h.cur?.runId
    if (this.wait?.(() => d === 'resume' && expected !== save.h.cur?.runId ? this.home() : this.act(d))) { this.el.querySelectorAll('.hit').forEach((b) => b.classList.remove('hit')); this.el.querySelector(`[data-d="${d}"]`)?.classList.add('hit'); return } const g = this.g; g.audio.unlock(); g.audio.play('tap', { vol: 0.6 })
    if (d === 'more') { this.expanded = !this.expanded; return this.draw() }
    if (d === 'chapters') return this.onStory?.(-1)
    if (d === 'today') return this.onHunt?.(today())
    if (d === 'home') return this.home(); if (d === 'story') return this.onStory?.(save.done ? -1 : save.cp); if (d === 'trek') return this.onStory?.(nextTrek() ?? -1)
    if (d === 'hunt') { this.view = 'hunt'; return this.pick(today()) } if (d.startsWith('r:')) return this.pick(d === 'r:today' ? today() : free(d.slice(2) as Area)); if (d === 'roll') { const o = this.spec; let s = free(o.area); for (let i = 0; i < 9 && s.goal === o.goal && s.sky === o.sky; i++) s = free(o.area); return this.pick(s) }
    if (d === 'resume') { document.body.dataset.den = 'off'; return this.onHunt?.(null) }
    /* 今天這趟打到一半：從哪個入口進去都是接著打，不會蓋掉 */ if (d === 'go' && this.half(this.spec)) return this.act('resume')
    if (d === 'go') { document.body.dataset.den = 'off'; return this.onHunt?.(this.spec) }
    if (d === 'fam') { /* 從圖鑑切過來：先把家人請回巢邊 */ if (this.view === 'dex') this.home(); save.h.sf = famKey(); putSave(); this.view = 'fam'; this.family(); return this.draw() } if (d === 'dex') { save.h.sd = save.h.seen.length; putSave(); this.view = 'dex'; return this.dex(this.di) } if (d === 'dn') return this.dex((this.di + 1) % DEX.length); if (d === 'dp') return this.dex((this.di + DEX.length - 1) % DEX.length)
  }
  /** 預覽：鏡頭直接飛到那個地區，天氣就是今天的天氣 */
  private pick(s: Spec) { this.spec = s; this.draw(); const g = this.g, A = AREAS[s.area], [cx, cz] = A.c, [q, R, h] = A.view; g.render(); g.hud.melt(g.r.domElement); { this.sky(s.sky); g.audio.loop('amb', s.sky === 'night' ? 'amb_night' : A.amb, 0.6); g.cineT = 0; g.player.place(cx, cz, 0); const gy = Math.max(0, ground(cx, cz)); g.cine = (t, pos, look) => { const a = q + Math.sin(t * 0.07) * 0.25; pos.set(cx + Math.sin(a) * R, 0, cz + Math.cos(a) * R); pos.y = Math.max(gy, ground(pos.x, pos.z)) + h; look.set(cx - Math.sin(a) * R * 0.5, gy + h * 0.42, cz - Math.cos(a) * R * 0.5); return 56 } } }
  private family() { const g = this.g, f = formOf(save.h.fam.age), S = f.S; g.cineT = 0; const c0 = g.cam.position.clone(), K0 = g.actors.filter((a) => a.data.kid !== undefined); g.cine = (t, pos, look) => { const k = smooth(0, 1.4, t), big = f.i > 1, d = big ? 5 + S * 9 : 1.9 + S * 12, a = 0.30 + Math.sin(t * 0.12) * 0.12, x = big ? NX - 1.4 : NX + 0.9 + S * 1.5, z = big ? NZ - 2.6 - S * 3 : NZ + 1.9 + S * 2, y = ground(x, z); pos.set(lerp(c0.x, x + Math.sin(a) * d, k), lerp(c0.y, y + 0.45 + S * 5, k), lerp(c0.z, z + Math.cos(a) * d, k)); look.set(x + Math.cos(a) * d * 0.30, y + 0.28 + S * 2.6, z - Math.sin(a) * d * 0.30); return 46 }; const v = new THREE.Vector3(); let qx = 0, qy = 0; g.tick = () => { if (this.view !== 'fam') return; K0.forEach((a, i) => { const t = this.tags[i]; if (!t) return; v.set(a.x, a.rig.y + a.S * 5.6 + 0.12, a.z).project(g.cam); const sx = Math.min(innerWidth - 50, Math.max(50, (v.x * 0.5 + 0.5) * innerWidth)); let sy = (-v.y * 0.5 + 0.5) * innerHeight; if (i && Math.abs(sx - qx) < 66 && Math.abs(sy - qy) < 30) sy = qy - 30 /* 兩個名字不疊在一起 */; qx = sx; qy = sy; t.style.transform = `translate(${sx}px,${sy}px) translate(-50%,-100%)` }) } }
  private dex(i: number) {
    this.di = i; this.draw(); const w = DEX[i].kind && this.g.need([K[DEX[i].kind].asset]); if (w) { void w.then(() => { if (this.view === 'dex' && this.di === i) this.dex(i) }, () => {}); return } const g = this.g, d = DEX[i], see = save.h.seen.includes(d.id), sea = d.id === 'mosa' || d.id === 'fish' || d.id === 'croc', x = sea ? (d.id === 'fish' ? 194 : 231) : 82, z = sea ? 44 : 128; g.hud.fade(1, 0.2)
    g.later(0.24, () => { if (this.view !== 'dex' || this.di !== i) return; for (const a of [...g.actors]) if (a !== g.player) g.remove(a); this.show?.dispose(); this.show = null; this.sky(sea ? 'day' : 'dawn'); g.player.place(x, z - 60, 0); g.audio.loop('amb', sea ? 'amb_sea' : 'amb_forest', 0.4); let L = 5, hh = 2, y = ground(x, z)
      if (d.kind) { const a = g.spawn(d.kind, d.S, x, z, 0.5, see ? {} : { tint: [0.004, 0.004, 0.005] }); a.solid = false; if (!see) { a.d.mat.roughness = 1; a.d.mat.envMapIntensity = 0 } L = a.d.asset.meta.len * d.S; hh = (a.d.asset.meta.hip || 1.2) * d.S * 1.1; if (d.kind === 'mosa' || d.kind === 'croc') { y = 0; hh = 0.9; a.data.y = a.swim!.y = 0.55; a.data.pitch = -0.04 } let k = 0; a.brain = (b, dt) => { b.stop(); k += dt; if (!see) for (const f of b.d.fur) f.visible = false; b.wantYaw = 0.5; b.rig.lookYaw = Math.sin(b.t * 0.5) * 0.5; if (d.act === 'roar' && k > 4 && see) { k = -5; b.roar(2.4, 'roar', 0.6) } if (d.act === 'graze') b.target.eat = Math.sin(b.t * 0.4) > 0 ? 0.9 : 0; if (d.act === 'lower') b.target.lower = 0.5 + 0.5 * Math.sin(b.t * 0.7); if (d.act === 'tail') b.target.tailSwing = Math.sin(b.t * 1.1) * 0.9; if (d.act === 'swim') { b.data.thrash = 3; b.target.jaw = 0.5 + 0.5 * Math.sin(b.t * 0.8) } } }
      else { const f = relic('fish', d.S), dark = see ? null : new THREE.MeshBasicMaterial({ color: 0x020203 }); if (dark) f.material = dark; f.position.set(x, y + 0.42, z); f.rotation.set(0, 0.5, 1.35); g.scene.add(f); this.show = { dispose: () => { f.removeFromParent(); dark?.dispose() } }; L = 5.2; hh = 0.5 }
      g.cineT = 0; g.cine = (t, pos, look) => { const a = 1.55 + Math.sin(t * 0.16) * 0.55, D = L * 1.02 + 0.6; pos.set(x + Math.sin(a) * D, y + hh * 1.05 + (sea ? L * 0.22 : 0.1), z + Math.cos(a) * D); const rx = Math.cos(a), rz = -Math.sin(a); look.set(x - rx * L * 0.27, y + hh * 0.86, z - rz * L * 0.27); return 44 }; g.hud.fade(0, 0.4) }) }
  /** 離開首頁；故事是小時候的事，巢邊不放現在的戰利品 */
  leave(keep = false) { this.tro.visible = keep; this.show?.dispose(); this.show = null; this.g.tick = null; /* 從狩獵頁出發時，標題字不要在淡出途中又冒出來 */ document.body.classList.toggle('nl', this.view !== 'home'); document.body.dataset.den = 'off'; this.view = 'home' /* 還在下載的圖鑑恐龍到了，也不能來搶故事的場景 */ }
  update(dt: number) { this.vt += dt }
}
export { K, G, Hunts }
