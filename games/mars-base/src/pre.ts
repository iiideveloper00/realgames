// 一開頁就先開始下載一定會用到的資料，和物理引擎、材質的準備同時進行。
const got = new Map<string, Promise<Response>>()
export const ahead = (...u: string[]) => { for (const x of u) { const p = fetch(x); p.catch(() => {}); got.set(x, p) } }
/** 先下載過的直接拿（只能拿一次），沒有就現在下載 */
export const get = async (u: string) => { const p = got.get(u); got.delete(u); const r = await (p ?? fetch(u)); if (!r.ok) throw Error(`${u} 下載失敗 ${r.status}`); return r }
/** 二進位資料；長度不對就是壞的（例如網站回了一頁錯誤訊息） */
export const bin = async (u: string, n: number) => { const b = await (await get(u)).arrayBuffer(); if (b.byteLength !== n) throw Error(`${u} 不完整 ${b.byteLength}/${n}`); return b }
/** 讓一下：手指按下去的反應、畫面更新可以插隊 */
export const breathe = () => new Promise<void>(r => setTimeout(r))
