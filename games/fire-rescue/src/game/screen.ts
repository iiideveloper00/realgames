/** 視窗大小先記起來：每幀去問 innerWidth 會逼瀏覽器重算排版 */
export const view = { w: 844, h: 390 }
if (typeof addEventListener === 'function' && typeof innerWidth === 'number') { const f = () => { view.w = innerWidth; view.h = innerHeight }; f(); addEventListener('resize', f) }
