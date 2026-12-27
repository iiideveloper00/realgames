/** 視窗大小只在改變時讀一次：每格去問瀏覽器 innerWidth，會逼它當場重算樣式和排版 */
export const VIEW = { w: 0, h: 0, left: 0, top: 0, right: 0, bottom: 0 }
const read = () => {
  VIEW.w = innerWidth; VIEW.h = innerHeight
  const style = getComputedStyle(document.documentElement)
  VIEW.left = parseFloat(style.getPropertyValue('--sl')) || 0
  VIEW.top = parseFloat(style.getPropertyValue('--st')) || 0
  VIEW.right = parseFloat(style.getPropertyValue('--sr')) || 0
  VIEW.bottom = parseFloat(style.getPropertyValue('--sb')) || 0
}
if (typeof innerWidth !== 'undefined') { read(); addEventListener('resize', read); addEventListener('orientationchange', read) }
