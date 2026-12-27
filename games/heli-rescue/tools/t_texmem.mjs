import { measureQuality } from './chrome.mjs'
// 貼圖記憶體：各畫質、各區域（KTX2 用轉碼後的實際位元組）
export default async ({ p, ev, wait }) => { for (const q of [2, 1, 0]) { await measureQuality(p, q); const o = []; for (const i of [1, 4, 5, 6]) { await ev((i) => __game.play(__game.missions()[i], true), i); await wait(700); o.push(await ev(() => { const g = __game; for (let k = 0; k < 3; k++) { g.sim(1 / 60); g.scene.render() } return g.stats().texMB })) } console.log(['低', '中', '高'][q], '海上／風場／平台／港都 MB', o.join('／')) } }
