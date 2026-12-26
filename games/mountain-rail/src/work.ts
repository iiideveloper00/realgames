/** 背景執行緒：收到工作就算，結果用搬的不用抄的 */
import { OPS } from './ops.ts'
const bufs = (v: unknown, o = new Set<ArrayBuffer>()): Set<ArrayBuffer> => { if (ArrayBuffer.isView(v)) o.add(v.buffer as ArrayBuffer); else if (v && typeof v === 'object') for (const q of Object.values(v)) bufs(q, o); return o }
let slow = 1
self.onmessage = async (e: MessageEvent<{ id: number, op: keyof typeof OPS, a: unknown[], slow?: number }>) => {
  const { id, op, a } = e.data; slow = e.data.slow ?? 1
  try { const t = performance.now(), r = await (OPS[op] as (...a: unknown[]) => unknown)(...a), d = performance.now() - t; if (slow > 1) await new Promise(f => setTimeout(f, d * (slow - 1))); /* 量測慢手機時才會用到 */ (self as unknown as Worker).postMessage({ id, r }, [...bufs(r)]) } catch (x) { (self as unknown as Worker).postMessage({ id, x: String(x) }) }
}
