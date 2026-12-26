// 一開頁就先開始下載一定會用到的資料，和物理引擎、材質的準備同時進行。
const got = new Map<string, Promise<Response>>()
export const ahead = (...u: string[]) => { for (const x of u) { const p = fetch(x); p.catch(() => {}); got.set(x, p) } }
/** 先下載過的直接拿（只能拿一次），沒有就現在下載 */
export const get = (u: string) => { const p = got.get(u); got.delete(u); return p ?? fetch(u) }
/** 讓一下：手指按下去的反應、畫面更新可以插隊 */
export const breathe = () => new Promise<void>(r => setTimeout(r))
