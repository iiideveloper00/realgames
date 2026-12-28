// 電力頁：基地切開來看，點哪一間就關掉或打開哪一間的燈。上面一顆大電池會演給你看照這樣用下去夠不夠：用光了整座基地會暗掉，夠用太陽就亮起來。
import type { Hud } from './hud'
import { icon } from './icons'
import { sty } from './view'
import { cap, demand, operational, outTemp, Sim, SysId } from '../base/sim'

/** 圖是 34×16.2 公尺；每間的左右邊界（公尺，中央是 0），圖示擺在這間的正中間 */
const W = 34, ROOMS: [SysId, string, string, number, number][] = [['charge', 'wheel', '充電', -17, -11.7], ['heat', 'temp', '暖氣', -11.7, -2.0], ['oxy', 'o2', '製氧機', -2.0, 2.25], ['green', 'leaf', '溫室', 2.25, 11.3], ['tower', 'dish', '通訊塔', 11.3, 17]]
const IMG = (n: string) => `url(./ui/base_${n}.webp)`, CYC = 3.7, RUN = 2.5
type Now = { temp?: number; hour: number; storm: number; car: number }
const state = (S: Sim) => {
  const has: Record<SysId, boolean> = { heat: true, oxy: S.mods.some(m => m.kind === 'oxy' && operational(m)), green: S.mods.some(m => m.kind === 'greenhouse' && operational(m)), tower: S.mods.some(m => m.kind === 'tower' && operational(m)), charge: true }, gone = { green: !S.mods.some(m => m.kind === 'greenhouse'), tower: !S.mods.some(m => m.kind === 'tower') } as Partial<Record<SysId, boolean>>
  return { has, gone }
}
/** 整頁的內容；先做好藏著和真的打開要用同一份 */
export function powerPage(S: Sim, o: Now) {
  const { has, gone } = state(S)
  const pc = (x: number) => (x + W / 2) / W * 100, col = (l: number, r: number, n: string, k: string) => { const w = r - l, p = (l + W / 2) / (W - w) * 100; return `<i class="${k}" style="background-image:${IMG(n)};background-size:${(W / w * 100).toFixed(2)}% 100%;background-position:${p.toFixed(2)}% 0"></i>` }
  return `<div class="cutp" style="background-image:${IMG('none')}">${ROOMS.map(([k, , , l, r]) => gone[k] ? '' : `<div class="col" data-c="${k}" style="left:${pc(l)}%;width:${(r - l) / W * 100}%">${col(l, r, 'dark', 'dk')}${has[k] ? col(l, r, 'lit', 'lt') : ''}</div>`).join('')}<div id="pwl">${ROOMS.map(([k, i, n, l, r], q) => has[k] ? `<button class="rm" data-k="${k}" role="switch" aria-label="${n}" style="grid-column:${q+1}"><span class="chip">${icon(i, 30)}</span></button><span class="fl" data-f="${k}" style="--x:${pc((l + r) / 2)};--n:${q}"></span>` : '').join('')}</div></div><div class="haze${o.storm > .3 ? ' st' : ''}"></div>
<div id="pwt" role="img"><div class="bt"><u></u><s></s></div><span class="sn">${icon('sun', 46)}</span></div><button class="go rb" id="pk" aria-label="好了">${icon('check', 34)}</button><div class="g hnd">${icon('tap')}</div>`
}
export function power(h: Hud, S: Sim, o: Now & { help?:boolean;lesson: boolean; done: (manual: boolean) => void; click: () => void; sound: (k: 'on' | 'off' | 'dead' | 'ok') => void }) {
  const { has } = state(S)
  const loads = demand(S, o.temp ?? outTemp(o.hour, o.storm), o.car > 0, has.oxy, has.green, has.tower)
  const kw = (k: SysId) => loads[k], need = o.storm > .3 ? 3 : 6   // 要撐多久：沙塵最濃的三小時，平常看六小時
  h.sheet(powerPage(S, o), (el, close) => {
    const $ = <T extends HTMLElement>(q: string) => el.querySelector(q) as T, top = $('#pwt'), bar = $('#pwt u'), pic = $('.cutp'), pk = $('#pk'), hand = $('.hnd'); let t = 0, last = performance.now(), dead = false, won = false, still = 0, ok = false, L = 0, A = 0, raf = 0
    const lesson = new PowerLesson(o.lesson)
    const total = () => ROOMS.reduce((a, [k]) => a + (S.on[k] ? kw(k) : 0), 0)
    const initial = total()
    let ready: boolean | undefined, out = false
    const refresh = () => {
      if (ready === lesson.ready) return
      ready = lesson.ready; el.classList.toggle('ok', ready); pk.setAttribute('aria-disabled', String(!ready))
    }
    const portrait = matchMedia('(orientation:portrait) and (max-width:900px)')
    let target: HTMLElement | null = null, shown: HTMLElement | null = null, size = 0
    const sum = () => {
      const list = ROOMS.filter(r => has[r[0]]), use = total(), C = cap(S); L = Math.min(1, S.battery / C); A = Math.min(1, (S.battery + (S.gen - use) * need) / C); ok = A > .02; t = 0; dead = won = false; still = 0; top.setAttribute('aria-label', `電量 ${Math.round(L * 100)}%，${ok ? '夠用' : '不夠'}`)
      for (const [k] of list) { const on = S.on[k], b = $(`[data-k="${k}"]`); b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); $(`[data-c="${k}"]`).classList.toggle('on', on); const n = on ? Math.round(kw(k) / .42) : 0; $(`[data-f="${k}"]`).innerHTML = Array.from({ length: Math.min(5, n) }, (_, i) => `<i style="animation-delay:${(-1.5 * i / n).toFixed(2)}s">${icon('bolt', 22)}</i>`).join('') }
      lesson.changed = Math.abs(use - initial) > .001
      lesson.ok = ok
      refresh()
      const k = (['charge', 'oxy', 'green', 'tower', 'heat'] as SysId[]).find(k => has[k] && S.on[k] && kw(k) > .1)
      target = k ? $(`[data-k="${k}"] .chip`) : null
      if (!target && !lesson.ready) {
        const off = list.find(([id]) => kw(id) > .1)
        if (off) target = $('[data-k="' + off[0] + '"] .chip')
      }
      hand.classList.remove('on'); shown = null
    }
    const tick = () => {
      if (!el.isConnected) return; raf = requestAnimationFrame(tick); const n = performance.now(), dt = Math.min(.1, (n - last) / 1000); last = n; if (document.hidden || h.shell || h.background || portrait.matches) return; lesson.elapsed += dt; refresh(); t += dt; still += dt; if (t > CYC) { t = 0; dead = won = false }
      if(o.lesson&&o.help!==false&&lesson.elapsed>=10&&!lesson.manual&&!h.input.touching&&!h.input.rescued){h.input.rescued=true;pk.click();return}
      const u = Math.min(1, t / RUN), v = L + (A - L) * u, k = Math.max(0, v); sty(bar, 'transform', `scaleX(${k.toFixed(3)})`); top.classList.toggle('lo', k < .16); top.classList.toggle('mid', k >= .16 && k < .4); if (k <= 0 && !dead) { dead = true; o.sound('dead') } if (out !== dead) { el.classList.toggle('out', out = dead); shown = null } if (ok && u >= 1 && !won) { won = true; if (still < CYC) o.sound('ok') } top.classList.toggle('win', won)
      // 一時沒動作：手指點給你看。電不夠就指最不急的一間，夠了就指打勾
      if (still < (lesson.ready ? 2.4 : .35)) return
      const q = lesson.ready && (ok || o.lesson || !target) ? pk : target, viewport = innerWidth * 10000 + innerHeight
      if (!q || (q === shown && size === viewport)) return
      shown = q; size = viewport
      const r = q.getBoundingClientRect(); hand.style.left = r.left + r.width / 2 - 28 + 'px'; hand.style.top = Math.min(r.top + r.height / 2 - 8, innerHeight - 58) + 'px'; hand.classList.add('on')
    }
    el.querySelectorAll<HTMLElement>('.rm').forEach(b => { b.onclick = () => { const k = b.dataset.k as SysId; S.on[k] = !S.on[k]; o.sound(S.on[k] ? 'on' : 'off'); sum() } }); pk.onclick = () => { if (!lesson.confirm()) { refresh(); still = 3; shown = null; o.click(); return } cancelAnimationFrame(raf); o.click(); close(); if (o.lesson && !lesson.manual) h.assisting(); o.done(lesson.manual) }; sum(); tick()
  }, 'cutw')
}

/** 確認鍵不能代替第一次切換。長時間卡住可直接離開，不授予操作紀錄。 */
export class PowerLesson {
  ok = false
  changed = false
  elapsed = 0
  misses = 0
  constructor(private required: boolean) {}
  get manual() { return this.changed && this.ok }
  get ready() { return !this.required || this.manual || this.elapsed >= 10 || this.misses >= 2 && this.elapsed >= 6 }
  confirm() { if (this.ready) return true; this.misses++; return false }
}
