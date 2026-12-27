/** 視窗大小只在改變時讀一次：每格去問瀏覽器 innerWidth，會逼它當場重算樣式和排版 */
export const VIEW = { w: 0, h: 0 }
const read = () => { VIEW.w = innerWidth; VIEW.h = innerHeight }
if (typeof innerWidth !== 'undefined') { read(); addEventListener('resize', read); addEventListener('orientationchange', read) }
