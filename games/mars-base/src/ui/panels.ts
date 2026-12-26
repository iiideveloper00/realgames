// 各種面板。原則：圖示、數字和星星說得清楚的，就不寫字。
import { icon, stars } from './icons'
import { $, Hud, ic } from './hud'
import { LOADS, Sim, SysId, cap, outTemp } from '../base/sim'
import { SITES } from '../base/props'
import { PAD, PIT } from '../world/route'
import { CONDS, Day, DType, dayNo, Trial, TYPES, WX } from '../game/days'
import { DayRes, mmss } from '../game/daily'
import { PROJ, Proj } from '../game/growth'

const on = (r: ParentNode, s: string, f: (e: HTMLElement) => void) => r.querySelectorAll<HTMLElement>(s).forEach(e => { e.onclick = () => f(e) })
const rb = (id: string, i: string, t: string, c = 'sub') => `<button class="go ${c} rb" id="${id}" aria-label="${t}">${icon(i, 26)}</button>`, X = (id = 'pc') => `<button class="cx" id="${id}" aria-label="關閉">${icon('x', 26)}</button>`
export function title(h: Hud, has: boolean, go: (fresh: boolean) => void, day: { d: Day; stars?: number; open: () => void } | null = null, set: () => void = () => {}) {
  const t = document.createElement('div'); t.id = 'title'; t.style.pointerEvents = 'auto'
  t.innerHTML = `<h1>火星基地</h1><div class="row"><button class="go" data-g="${has ? 0 : 1}">${has ? '繼續' : '開始'}</button>${has ? `<button class="go sub" data-g="1" aria-label="重新開始">${icon('turn', 24)}</button>` : ''}</div>${day ? `<button class="today" id="td" aria-label="今天的火星日：${TYPES[day.d.type].n}">${icon(TYPES[day.d.type].i, 40)}<b>${TYPES[day.d.type].n}${stars(day.stars ?? 0, 3, 17)}</b>${icon(WX[day.d.wx].i, 24)}</button>` : ''}<button class="ib gr" id="ts" aria-label="設定">${icon('gear', 28)}</button>`
  $('#over').append(t); on(t, '.go', e => { if (e.dataset.g === '1' && has && e.dataset.sure !== '1') { e.dataset.sure = '1'; e.textContent = '從頭來？'; return } t.remove(); go(e.dataset.g === '1') }); on(t, '#td', () => day!.open()); on(t, '#ts', set)
}
/** 按住 0.6 秒才算：外圈轉滿就執行，提早放開就退回去。鍵盤按 Enter 直接算 */
const press = (r: ParentNode, s: string, f: () => void) => r.querySelectorAll<HTMLElement>(s).forEach(e => {
  let t = 0; const off = () => { clearTimeout(t); t = 0; e.classList.remove('dn') }; e.addEventListener('pointerdown', v => { v.preventDefault(); try { e.setPointerCapture(v.pointerId) } catch { /* 手指已經離開 */ } off(); e.classList.add('dn'); t = window.setTimeout(() => { off(); f() }, 600) })
  for (const k of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) e.addEventListener(k, off); e.onkeydown = k => { if (k.key === 'Enter') f() }
})
export interface VolO { vol: number; mus: number; voc: number; sound: (v: number, m: number, c: number) => void; click: () => void }
export interface PauseO extends VolO { day: boolean; resume: () => void; rescue: () => void; retry: () => void; quit: () => void }
const vols = (o: VolO) => ([['vol', 'sound', '音效'], ['mus', 'music', '配樂'], ...(o.voc >= 0 ? [['voc', 'mic', '語音']] : [])] as [string, string, string][]).map(([k, i, n]) => `<label class="vol">${icon(i, 28)}<input type="range" min="0" max="10" step="1" data-k="${k}" aria-label="${n}音量" value="${Math.round((o as any)[k] * 10)}"></label>`).join('')
const volOn = (el: HTMLElement, o: VolO) => el.querySelectorAll<HTMLInputElement>('.vol input').forEach(e => { e.oninput = () => { (o as any)[e.dataset.k!] = Number(e.value) / 10; o.sound(o.vol, o.mus, Math.max(0, o.voc)) }; e.onchange = () => o.click() })
export function pause(h: Hud, o: PauseO) {
  const hb = (id: string, i: string, t: string) => `<button class="hb" id="${id}" aria-label="${t}（按住）"><svg class="rg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29"/></svg>${icon(i, 26)}</button>`
  h.sheet(`<div class="pzl">${hb('px', 'exit', o.day ? '離開任務' : '回到標題')}${hb('pt', 'turn', '這一步重來')}${hb('ph', 'home', '送我回基地')}</div><div class="pzv">${vols(o)}</div><button class="pzr" id="pr" aria-label="繼續"><span>${icon('go', 64)}</span></button>`, (el, close) => {
    volOn(el, o); on(el, '#pr', () => { o.click(); close(); o.resume() }); press(el, '#pt', () => { close(); o.retry() }); press(el, '#ph', () => { close(); o.rescue() }); press(el, '#px', () => { close(); o.quit() })
  }, 'pzw')
}
/** 首頁的設定：三段畫質（條狀圖示）和音量 */
export function settings(h: Hud, o: VolO & { q: number; quality: (i: number) => void }) {
  const bars = (n: number) => `<svg viewBox="0 0 48 32" width="60" height="40" aria-hidden="true">${[0, 1, 2].map(i => `<rect x="${5 + i * 14}" y="${21 - i * 8}" width="10" height="${8 + i * 8}" rx="2.500" fill="currentColor" opacity="${i <= n ? 1 : .2}"/>`).join('')}</svg>`
  h.sheet(`<div class="row qs">${['省電', '標準', '精緻'].map((n, i) => `<button class="go sub" data-q="${i}" aria-label="畫質：${n}">${bars(i)}</button>`).join('')}</div>${vols(o)}${X('sx')}`, (el, close) => {
    const mark = () => el.querySelectorAll<HTMLElement>('.qs button').forEach(b => { b.classList.toggle('sel', Number(b.dataset.q) === o.q); b.setAttribute('aria-pressed', String(Number(b.dataset.q) === o.q)) }); mark(); on(el, '.qs button', e => { o.click(); o.q = Number(e.dataset.q); o.quality(o.q); mark() }); volOn(el, o); on(el, '#sx', () => { o.click(); close() })
  })
}
/** 地圖：滿版，打開時從全景拉近到「你」和目標；一指拖、兩指縮放，點圖釘就會帶路過去 */
export function map(h: Hud, o: { me: [number, number, number]; rover: [number, number] | null; goal: [number, number] | null; goalI: string; wp: boolean; box?: number[] | null; pit?: boolean; pad?: boolean; sci: string[]; sol: number; hour: number; go: ((x: number, z: number, i: string) => void) | null; close: () => void }) {
  type Pin = [number, number, string, string]; const me = o.me, L: Pin[] = []; if (o.goal) L.push([o.goal[0], o.goal[1], o.goalI, 'goal']); L.push([0, 0, 'home', '']); if (o.rover) L.push([o.rover[0], o.rover[1], 'wheel', '']); if (o.box) L.push([o.box[0], o.box[1], 'box', '']); if (o.pit) L.push([PIT[0], PIT[1], 'rope', '']); if (o.pad) L.push([PAD[0], PAD[1], 'jet', '']); for (const s of SITES) L.push([s.x, s.z, o.sci.includes(s.id) ? 'check' : 'scan', o.sci.includes(s.id) ? 'ok' : 'q'])
  const P = (x: number, z: number) => `left:${((x + 512) / 1024 * 100).toFixed(2)}%;top:${((512 - z) / 1024 * 100).toFixed(2)}%`, dist = o.goal ? Math.hypot(o.goal[0] - me[0], o.goal[1] - me[1]) : 0
  h.sheet(`<div id="mapv" style="background-image:url(./tex/map.webp)">${L.map(([x, z, i, c], n) => `<button class="pn ${c}" data-n="${n}" style="${P(x, z)}">${icon(i, c === 'goal' ? 30 : 24)}${c === 'goal' && dist > 20 ? `<b>${Math.round(dist)}</b>` : ''}</button>`).reverse().join('')}<span class="me" style="${P(me[0], me[1])}"><i style="transform:rotate(${me[2] * 57.3}deg)"></i>${icon('astro', 34)}</span></div>
<div class="side"><span>${ic('sun', o.sol)}</span><span>${ic('clock', `${Math.floor(o.hour).toString().padStart(2, '0')}:${Math.floor(o.hour % 1 * 60).toString().padStart(2, '0')}`)}</span><span>${ic('scan', `${o.sci.length}/${SITES.length}`)}</span></div>${X('mc')}`, (el, close) => {
    const v = $('#mapv', el), W = innerWidth, H = innerHeight, lo = Math.max(W, H), hi = lo * 4.2; let S = lo, cx = 0, cz = 0, moved = 0, pinch = 0; const pt = new Map<number, [number, number]>()
    const put = () => {   // 圖不會拖出畫面；太靠近的圖釘只留比較重要的，目標離自己太近就往外推一點，不會疊在一起
      S = Math.max(lo, Math.min(hi, S)); const k = S / 1024, mx = 512 - W / 2 / k, mz = 512 - H / 2 / k; cx = Math.max(-mx, Math.min(mx, cx)); cz = Math.max(-mz, Math.min(mz, cz)); v.style.width = v.style.height = S + 'px'; v.style.left = W / 2 - (cx + 512) * k + 'px'; v.style.top = H / 2 - (512 - cz) * k + 'px'; if (o.goal) { const dx = (o.goal[0] - me[0]) * k, dy = (me[1] - o.goal[1]) * k, q = Math.hypot(dx, dy) || 1, m = Math.max(0, 66 - q) / q; $('[data-n="0"]', el).style.translate = `${(dx * m).toFixed(1)}px ${(dy * m).toFixed(1)}px` }
      const kept: [number, number][] = [[me[0], me[1]]]; L.forEach(([x, z, , c], n) => { const near = kept.some(q => Math.hypot(q[0] - x, q[1] - z) * k < 40), hide = near && c !== 'goal'; if (!hide) kept.push([x, z]); $(`[data-n="${n}"]`, el).classList.toggle('no', hide) })
    }
    const zoom = (f: number, x: number, y: number) => { const k = S / 1024, wx = cx + (x - W / 2) / k, wz = cz - (y - H / 2) / k; S = Math.max(lo, Math.min(hi, S * f)); const q = S / 1024; cx = wx - (x - W / 2) / q; cz = wz + (y - H / 2) / q; put() }
    cx = me[0]; cz = me[1]; put(); requestAnimationFrame(() => { v.classList.add('ease'); if (o.goal) { cx = (me[0] + o.goal[0]) / 2; cz = (me[1] + o.goal[1]) / 2 } S = 1024 * (dist ? Math.min(W * .42, H * .5) / Math.max(30, dist) : 1.8); S = Math.max(lo * 1.25, Math.min(lo * 3.2, S)); put() })
    el.addEventListener('pointerdown', e => { if (pt.size === 0) moved = 0; pt.set(e.pointerId, [e.clientX, e.clientY]) })
    el.addEventListener('pointermove', e => { const a = pt.get(e.pointerId); if (!a) return; const b: [number, number] = [e.clientX, e.clientY]; if (pt.size === 1) { moved += Math.hypot(b[0] - a[0], b[1] - a[1]); if (moved > 8) { v.classList.remove('ease'); cx -= (b[0] - a[0]) / S * 1024; cz += (b[1] - a[1]) / S * 1024; put() } } else { const c = [...pt.entries()].find(q => q[0] !== e.pointerId)![1], f = Math.hypot(b[0] - c[0], b[1] - c[1]) / Math.max(20, Math.hypot(a[0] - c[0], a[1] - c[1])); moved = 99; pinch = performance.now(); v.classList.remove('ease'); zoom(f, (b[0] + c[0]) / 2, (b[1] + c[1]) / 2) } pt.set(e.pointerId, b) })
    for (const k of ['pointerup', 'pointercancel', 'pointerleave'] as const) el.addEventListener(k, e => pt.delete((e as PointerEvent).pointerId)); el.addEventListener('wheel', e => { e.preventDefault(); v.classList.remove('ease'); zoom(Math.exp(-e.deltaY * .0015), e.clientX, e.clientY) }, { passive: false })
    on(el, '#mc', () => { close(); o.close() }); on(el, '.pn', e => { if (!o.go || moved > 8 || performance.now() - pinch < 350) return; const [x, z, i, c] = L[Number(e.dataset.n)]; h.click(); close(); o.close(); if (c !== 'goal') o.go(x, z, i); else if (o.wp) o.go(0, 0, '') })
  }, 'mapw')
}
export interface Opt { i: string; t: string; d?: string; off?: boolean; s?: number; b?: [string, number][]; sel?: boolean }
export function pick(h: Hud, head: string, opts: Opt[], cb: (i: number) => void, cancel?: () => void, more?: { i: string; t: string; cb: () => void }) {
  h.sheet(`${cancel ? X() : ''}${head ? `<h2>${head}</h2>` : ''}<div class="pick">${opts.map((o, i) => `<button data-i="${i}" class="${o.sel ? 'sel' : ''}" ${o.off ? 'disabled' : ''}>${icon(o.i, 44)}<b>${o.t}</b>${o.d ? `<small>${o.d}</small>` : ''}${o.b ? o.b.map(([n, k]) => `<em class="pb">${icon(n, 16)}<u><i style="width:${k * 100}%"></i></u></em>`).join('') : ''}${o.s !== undefined ? stars(o.s, 3, 20) : ''}</button>`).join('')}</div>${more ? `<div class="row"><button class="go sub" id="pm" aria-label="${more.t}">${icon(more.i, 24)}${more.t}</button></div>` : ''}`, (el, close) => { on(el, '#pm', () => { close(); more!.cb() }); on(el, '.pick button', e => { close(); cb(Number(e.dataset.i)) }); on(el, '#pc', () => { close(); cancel?.() }) }, 'sheet pk')
}
/** 失敗：看圖就知道缺了什麼，一顆鍵馬上再來 */
export function fail(h: Hud, i: string, why: string, cb: () => void) { h.sheet(`<div class="fx" aria-label="${why}">${icon(i, 92)}</div>${rb('fr', 'turn', '再試一次', '')}`, (el, close) => on(el, '.go', () => { close(); cb() }), 'sheet fl') }
/** 光譜線圖：雷射打在岩石上發出的光 */
export function spectrum(c: HTMLCanvasElement, peaks: [number, number][], seed = 1) {
  const W = c.width = 640, H = c.height = 150, g = c.getContext('2d')!; const grd = g.createLinearGradient(0, 0, W, 0); [['0', '#7a5cff'], ['.25', '#3fa0ff'], ['.45', '#4fe08a'], ['.62', '#ffe066'], ['.8', '#ff8a3c'], ['1', '#d83a2e']].forEach(([a, b]) => grd.addColorStop(Number(a), b)); g.strokeStyle = 'rgba(255,220,190,.14)'; for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(i * W / 8, 0); g.lineTo(i * W / 8, H); g.stroke() }
  g.beginPath(); for (let x = 0; x <= W; x++) { const u = x / W; let y = .05 + .02 * Math.sin(u * 190 + seed) * Math.sin(u * 71); for (const [p, a] of peaks) y += a * Math.exp(-(((u - p) / .008) ** 2)) + a * .12 * Math.exp(-(((u - p) / .05) ** 2)); const Y = H - 8 - y * (H - 22); x ? g.lineTo(x, Y) : g.moveTo(x, Y) } g.strokeStyle = grd; g.lineWidth = 2.4; g.stroke(); g.lineTo(W, H); g.lineTo(0, H); g.globalAlpha = .16; g.fillStyle = grd; g.fill()
}
/** 透地雷達剖面：回波強的地方代表冰層頂面 */
export class Radargram {
  private g: CanvasRenderingContext2D; private last = 0
  constructor(private c: HTMLCanvasElement) { this.g = c.getContext('2d')!; this.clear() }
  clear() { this.g.fillStyle = '#0a1418'; this.g.fillRect(0, 0, this.c.width, this.c.height) }
  push(dist: number, sig: number, dt: number) {
    this.last += dt; if (this.last < .045) return; this.last = 0; const { g, c } = this, W = c.width, H = c.height; g.drawImage(c, -3, 0)
    for (let y = 0; y < H; y += 2) { const d = y / H; let v = .10 * Math.random() * (1 - d * .6) + .55 * Math.exp(-(((d - .08) / .018) ** 2)) + .20 * Math.exp(-(((d - .15 - Math.sin(dist * .3) * .01) / .02) ** 2)); const ice = .34 + .28 * (1 - sig); v += sig * 1.0 * Math.exp(-(((d - ice) / .022) ** 2)) * (.75 + .25 * Math.random()) + sig * .35 * Math.exp(-(((d - ice - .30) / .03) ** 2)); if (sig > .3 && d > ice && d < ice + .28) v *= .4; v = Math.min(1, v); g.fillStyle = `rgb(${Math.round(20 + 140 * v)},${Math.round(34 + 200 * v)},${Math.round(44 + 210 * v)})`; g.fillRect(W - 3, y, 3, 2) }
  }
}
/** 小卡：名字、光譜、一句話 */
export function find(h: Hud, o: { name: string; text: string; sp: number; spec: [number, number][]; seed: number; click: () => void }) {
  h.card(`<h2>${o.name}<span class="gain">${ic('sci', '+' + o.sp)}</span></h2>${o.spec.length ? '<canvas></canvas>' : ''}<p>${o.text}</p><button class="go sub" aria-label="收好"></button>`, (el, close) => { const c = el.querySelector('canvas'); if (c) spectrum(c, o.spec, o.seed); (el.querySelector('.go') as HTMLElement).onclick = () => { o.click(); close() }; setTimeout(close, 6500) })
}
const DW = ['日', '一', '二', '三', '四', '五', '六'], dstr = (n: number) => { const d = new Date(n * 864e5); return n === dayNo() ? '今天' : `${d.getUTCMonth() + 1}/${d.getUTCDate()}` }, dw = (n: number) => DW[new Date(n * 864e5).getUTCDay()]
const score = (t: DType, v: number) => t === 'land' ? ic('star', v) : t === 'shower' ? ic('meteor', v) : ic('clock', mmss(v))
/** 每日火星日：今天的任務、接下來的預報、補玩前幾天 */
export function days(h: Hud, o: { list: Day[]; next: Day[]; log: Record<string, number>; best: Record<string, number>; go: (d: Day) => void; close: () => void; click: () => void }) {
  const t = o.list[0], T = TYPES[t.type], b = o.best[t.type], got = o.log[t.key]
  h.sheet(`${X('dc')}<div class="dayh"><div class="dico">${icon(T.i, 54)}</div><div><h2>${T.n}</h2><p>${ic(WX[t.wx].i, WX[t.wx].n)}${ic(CONDS[t.cond].i, CONDS[t.cond].n)}${b !== undefined ? score(t.type, b) : ''}</p></div>${stars(got ?? 0, 3, 30)}</div>
<div class="row"><button class="go big1" id="dg" aria-label="出發">${icon('go', 30)}</button></div>
<div class="dl"><div class="past">${o.list.slice(1).map((d, i) => `<button data-i="${i + 1}" aria-label="${dstr(d.n)} ${TYPES[d.type].n}"><small>${dw(d.n)}</small>${icon(TYPES[d.type].i, 26)}${stars(o.log[d.key] ?? 0, 3, 11)}</button>`).join('')}</div>${icon('next', 22)}<div class="nxt">${o.next.map(d => `<div aria-label="${dstr(d.n)} ${TYPES[d.type].n}"><small>${dw(d.n)}</small>${icon(TYPES[d.type].i, 26)}${icon(WX[d.wx].i, 14)}</div>`).join('')}</div></div>`, (el, close) => {
    on(el, '#dg', () => { o.click(); close(); o.go(t) }); on(el, '.past button', e => { o.click(); close(); o.go(o.list[Number(e.dataset.i)]) }); on(el, '#dc', () => { close(); o.close() })
  }, 'sheet dayS')
}
const nextBar = (p: Proj, sp: number) => `<div class="pj">${icon(p.icon, 30)}<i><u style="width:${Math.min(100, sp / p.sp * 100)}%"></u></i><em>${sp}/${p.sp}</em></div>`
/** 每日任務結算：每顆星下面就是它的條件，再來是離下一個基地計畫多遠，最後預告明天 */
export function dayEnd(h: Hud, o: { d: Day; r: DayRes; gain: number; best: number; better: boolean; next: Day; count: number; sp: number; proj: Proj | null; again: () => void; home: () => void }) {
  const N = TYPES[o.next.type]
  h.sheet(`<div class="big ck">${o.r.lines.map(([i, t, k]) => `<div class="${k ? 'y' : ''}">${stars(k ? 1 : 0, 1, 62)}${ic(i, t)}</div>`).join('')}</div>
<p class="sum">${score(o.d.type, o.r.score)}${o.better ? '<b class="rec">新紀錄</b>' : `<small>${score(o.d.type, o.best)}</small>`}${o.gain ? ic('sci', '+' + o.gain, 'y') : ''}</p>${o.proj ? nextBar(o.proj, o.sp) : ''}
<div class="row ed">${rb('eh', 'home', '回基地', '')}${rb('ea', 'turn', '再試一次')}<div class="tmr"><small>明天</small>${icon(N.i, 28)}${icon(WX[o.next.wx].i, 18)}</div></div>`, (el, close) => { on(el, '#eh', () => { close(); o.home() }); on(el, '#ea', () => { close(); o.again() }) })
}
/** 計時賽結算：差幾秒到下一面獎牌，一眼看得到 */
export function trialEnd(h: Hud, o: { t: Trial; sec: number; stars: number; old?: number; better: boolean; gain: number; again: () => void; home: () => void }) {
  const nx = o.sec > o.t.silver ? [o.t.silver, 2] : o.sec > o.t.gold ? [o.t.gold, 3] : null
  h.sheet(`<div class="big">${stars(o.stars, 3, 54)}</div><p class="tm"><b>${o.sec.toFixed(2)}</b>${o.old ? `<em class="${o.better ? 'y' : ''}">${o.better ? '−' : '+'}${Math.abs(o.sec - o.old).toFixed(2)}</em>` : ''}${o.better ? '<b class="rec">新紀錄</b>' : ''}</p>
${nx ? `<p class="sum">${stars(nx[1], 3, 18)}<b>${nx[0].toFixed(0)}</b>${ic('clock', '−' + (o.sec - nx[0]).toFixed(1))}</p>` : ''}${o.gain ? `<p class="sum">${ic('sci', '+' + o.gain, 'y')}</p>` : ''}<div class="row ed">${rb('ea', 'turn', '再跑一次', '')}${rb('eh', 'home', '回基地')}</div>`, (el, close) => { on(el, '#eh', () => { close(); o.home() }); on(el, '#ea', () => { close(); o.again() }) })
}
/** 基地計畫：一次只有一個目標，做完的打勾 */
export function projects(h: Hud, o: { sp: number; done: string[]; close: () => void; buy: (p: Proj) => void; extra: (i: number) => void }) {
  const n = PROJ.find(p => !o.done.includes(p.id)); h.sheet(`${X()}<ol class="pl">${PROJ.map(p => `<li class="${o.done.includes(p.id) ? 'y' : p === n ? 'c' : ''}" aria-label="${p.t}">${icon(p.icon, 28)}${o.done.includes(p.id) ? icon('check', 16) : `<small>${p.sp}</small>`}</li>`).join('')}</ol>
${n ? `<div class="pj nowp">${icon(n.icon, 58)}<b>${n.t}<i><u style="width:${Math.min(100, o.sp / n.sp * 100)}%"></u></i></b><button class="go" id="pb" aria-label="動工" ${o.sp < n.sp ? 'disabled' : ''}>${ic('sci', `${o.sp}/${n.sp}`)}${icon('build', 26)}</button></div>` : `<div class="pj nowp">${icon('star', 58)}<b>${ic('sci', o.sp)}</b></div>`}
<div class="row"><button class="go sub" data-x="0" aria-label="加一塊太陽能板" ${o.sp < 2 ? 'disabled' : ''}>${icon('sun', 26)}+1${ic('sci', 2)}</button><button class="go sub" data-x="1" aria-label="加一組電池" ${o.sp < 3 ? 'disabled' : ''}>${icon('bat', 26)}+1${ic('sci', 3)}</button></div>`, (el, close) => { on(el, '#pb', () => { close(); o.buy(n!) }); on(el, '[data-x]', e => { close(); o.extra(Number(e.dataset.x)) }); on(el, '#pc', () => { close(); o.close() }) })
}
