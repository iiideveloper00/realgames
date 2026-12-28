/** 只在載入與旋轉時讀安全區。iframe 已由外層留白。 */
export const view = { w: 844, h: 390, left: 0, right: 0, top: 0, bottom: 0 }
/** 右下控制區的排版以扣除安全區後的高度為準。 */
export function layout() {
  const right = Math.max(14, view.right), top = Math.max(10, view.top), bottom = Math.max(12, view.bottom)
  const height = view.h - top - bottom
  const actionBottom = bottom + (view.h <= 360 ? 162 : Math.max(162, Math.min(190, height - 120)))
  const actionRight = right + (view.h - actionBottom - 56 < top + 64 ? 64 : 4)
  const short = actionRight === right+64
  const twoColumns = view.w <= 730 || view.h <= 420 || height < 74 + 4 * 56 + 3 * 9 + 8 + 60
  return { short, right, top, bottom, actionBottom, actionRight, twoColumns }
}
// 相對於右下控制區的右、下、直徑。DOM 和無畫面的遊玩測試共用。
export const buttons = { spray:[4,16,92], fog:[110,18,64], cr:[186,18,64], tic:[98,98,60] } as const

if (typeof addEventListener === 'function' && typeof innerWidth === 'number') {
  const f = () => {
    view.w = innerWidth; view.h = innerHeight
    if (typeof getComputedStyle !== 'function' || !document.body) return
    const e = document.createElement('div')
    e.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'
    document.body.append(e)
    const s = getComputedStyle(e)
    view.left = parseFloat(s.paddingLeft) || 0; view.right = parseFloat(s.paddingRight) || 0
    view.top = parseFloat(s.paddingTop) || 0; view.bottom = parseFloat(s.paddingBottom) || 0
    e.remove()
    const { actionRight, actionBottom, twoColumns, short } = layout(), root = document.documentElement
    root.style.setProperty('--action-right', actionRight + 'px')
    root.style.setProperty('--action-bottom', actionBottom + 'px')
    root.classList.toggle('short-clock',short)
    root.classList.toggle('scroll-paint', view.w-Math.max(view.left,42)-Math.max(view.right,14)<536)
    root.classList.toggle('compact-ups', twoColumns)
  }
  f(); addEventListener('resize', f)
}
