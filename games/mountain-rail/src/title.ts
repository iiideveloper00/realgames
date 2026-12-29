/** 首頁：開機時先畫出來，不等三維引擎 */
import { ICON, TAP } from './ui.ts'
import { MISSIONS } from './missions.ts'
import { dailyById, dayKey, dayNum, tableOf } from './daily.ts'
import { homeLook } from './season.ts'
import { type Save } from './save.ts'
export const dayPart = (h = new Date().getHours()) => h >= 18 || h < 5 ? 'night' : h >= 16 ? 'dusk' : 'morning'
/** 首頁的時段：第一次玩固定是清晨，第一眼就看得清楚；之後跟著時鐘 */
export const partOf = (S: Save, h?: number) => h !== undefined ? dayPart(h) : S.d0 || S.stars.m1 ? dayPart() : 'morning'
/** 今天首頁的景色；第一天是平常的樣子 */
export const homeOf = (S: Save, k = dayKey()) => homeLook(dayNum(k), S.d0)
/** 首頁停在雪山線的哪一站：做到哪一關，車就停在哪；全部做完以後兩邊輪流 */
export const snowAt = (S: Save, k = dayKey()) => S.stars.m4 ? MISSIONS.find(q => q.kinds[0] === 'plow' && !S.stars[q.id]) ?? (dayNum(k) % 2 ? MISSIONS.find(m => m.id === 's6') : undefined) : undefined
/** 開機先看到的定格圖 */
export const poster = (S: Save) => { const l = homeOf(S), t = partOf(S), q = snowAt(S); if (q) return `${q.id === 's5' ? 's2' : q.id === 's6' ? 's1' : q.id}-${t === 'night' ? 'night' : 'day'}`; return l ? `${l}-${t === 'night' ? 'night' : 'day'}` : t }
export function portalButton() {
  return typeof window !== 'undefined' && window.parent && window.parent !== window
    ? `<button class="ib" data-a="portal" aria-label="主頁">${ICON.home}</button>` : ''
}
export function portalHome() {
  if (window.parent !== window) window.parent.postMessage({type:'portal-home'}, location.origin)
}
export function titleHtml(S: Save) {
  const ck = S.ck, cm = ck && (MISSIONS.find(q => q.id === ck.m) ?? dailyById(ck.m, ck.tp))
  const m = cm || MISSIONS.find(q => !S.stars[q.id])
  const day=dayKey()
  const daily=m ? undefined : tableOf(S,day)
  const trip=m ?? daily?.find((_,i)=>!S.days[day]?.[i]) ?? daily?.[0]
  const stop = trip?.steps.slice(cm ? ck!.i : 0).find(q => q.k === 'stop')
  const next = stop?.k === 'stop' ? stop.st.name : '避難側線'
  return `<div class="n">高山列車${S.stars.y1 ? `<i class="souvenir">${ICON.car}${S.stars.y2 ? ICON.bloom : ''}</i>` : ''}<small>${m?.name ?? '今日班次'}　→　${next}</small></div>
    <div class="m"><button class="pl" data-a="${m ? 'go' : 'day'}" aria-label="${cm ? '繼續' : '玩'}">玩${TAP(3)}</button>
    <button class="ib" data-a="map" aria-label="任務">${ICON.map}</button>${portalButton()}</div>`
}
