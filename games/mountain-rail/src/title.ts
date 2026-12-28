/** 首頁：開機時先畫出來，不等三維引擎 */
import { ICON, TAP } from './ui.ts'
import { MISSIONS } from './missions.ts'
import { tableOf, dailyById, dayKey, dayNum } from './daily.ts'
import { homeLook } from './season.ts'
import { type Save } from './save.ts'
/** 修車廠有東西可以修：第一次免費，或錢夠了 */
const canFix = (S: Save) => !Object.values(S.up).some(q => q) || (S.cash >= 150 && S.up.coach < 1) || (S.cash >= 180 && S.up.loco < 1) || S.cash >= 600
export const dayPart = (h = new Date().getHours()) => h >= 18 || h < 5 ? 'night' : h >= 16 ? 'dusk' : 'morning'
/** 首頁的時段：第一次玩固定是清晨，第一眼就看得清楚；之後跟著時鐘 */
export const partOf = (S: Save, h?: number) => h !== undefined ? dayPart(h) : S.d0 || S.stars.m1 ? dayPart() : 'morning'
/** 今天首頁的景色；第一天是平常的樣子 */
export const homeOf = (S: Save, k = dayKey()) => homeLook(dayNum(k), S.d0)
/** 首頁停在雪山線的哪一站：做到哪一關，車就停在哪；全部做完以後兩邊輪流 */
export const snowAt = (S: Save, k = dayKey()) => S.stars.m4 ? MISSIONS.find(q => q.kinds[0] === 'plow' && !S.stars[q.id]) ?? (dayNum(k) % 2 ? MISSIONS.find(m => m.id === 's6') : undefined) : undefined
/** 開機先看到的定格圖 */
export const poster = (S: Save) => { const l = homeOf(S), t = partOf(S), q = snowAt(S); if (q) return `${q.id === 's5' ? 's2' : q.id === 's6' ? 's1' : q.id}-${t === 'night' ? 'night' : 'day'}`; return l ? `${l}-${t === 'night' ? 'night' : 'day'}` : t }
/** 首頁的按鈕 */
export function titleHtml(S: Save) {
  const ck = S.ck, cm = ck && (MISSIONS.find(q => q.id === ck.m) ?? dailyById(ck.m, ck.tp)), free = !!S.stars.m1, all = MISSIONS.every(q => S.stars[q.id]), k = dayKey(), got = S.days[k] ?? [], left = free ? 3 - tableOf(S, k).filter((_, i) => got[i]).length : 0
  const rescue = S.stars.s6 && (!S.stars.r1 || !S.stars.r2)
  return `<div class="n">高山列車${rescue ? '<small>失控車廂</small>' : ''}</div><div id="cash">${ICON.coin}${S.cash}</div><div class="m"><button class="pl" data-a="${!cm && all ? 'day' : 'go'}">${cm ? '繼續' : rescue ? S.stars.r1 ? '斷橋救援' : '追車接掛' : '出發'}${TAP(free ? 5 : .6)}</button>${free && (cm || !all) ? `<button class="ib" data-a="day" aria-label="今日班次">${ICON.day}${left ? `<i>${left}</i>` : ''}</button>` : ''}<button class="ib " data-a="map" aria-label="任務">${ICON.map}</button><button class="ib " data-a="shop" aria-label="修車廠">${ICON.tools}${canFix(S) ? '<i class="dot"></i>' : ''}</button><button class="ib " data-a="set" aria-label="設定">${ICON.gear}</button></div>`
}
