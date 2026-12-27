import { grow, type Outfit } from './grow'
// 在另一個執行緒長人體，遊戲畫面完全不受影響
onmessage = (e: MessageEvent<Outfit>) => { const g = grow(e.data); let r = g.next(); while (!r.done) r = g.next(); const b = r.value; (postMessage as (m: unknown, t: Transferable[]) => void)([e.data, b], Object.values(b).map((a) => (a as Float32Array<ArrayBuffer>).buffer)) }
