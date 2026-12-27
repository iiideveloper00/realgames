// 小設定存在瀏覽器裡。隱私模式或嵌入環境可能整個不給用：讀不到就用預設，寫不進去就只在這次有效，不能因此進不了遊戲。
/** 除錯跳關、量測用的分頁：設定、首頁照片和影子車另外放，不碰玩家的 */
export const box = { on: false }
export const name = (k: string) => 'mars-base.' + (box.on ? 'test.' : '') + k
export const pref = (k: string) => { try { return localStorage.getItem(name(k)) } catch { return null } }
export const setPref = (k: string, v: string) => { try { localStorage.setItem(name(k), v); return true } catch { return false } }
