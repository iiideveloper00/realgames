import { hyp } from '../core/num'
/** 按鈕一律在放開手指時觸發。
 *  左手按著搖桿時，瀏覽器不會替第二根手指送出 click，所以自己補一個；瀏覽器隨後可能再送一次原生的 click，要擋掉才不會按兩下。 */
export function taps(root: HTMLElement) {
  /* 回傳：整個停住時叫，按到一半的都不算 */ const down = new Map<number, { t: Element; x: number; y: number }>(); let last = -1e9, from: Element | null = null; addEventListener('pointerdown', (e) => (from = e.target as Element), true)
  const hit = (t: EventTarget | null) => { const e = t as Element | null; if (!e?.closest || e.closest('input,[data-act],[data-hold]')) return null; return e.closest('button') || (e.closest('.panel.on') ? e : null) }
  root.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') return; const t = hit(e.target); if (t) down.set(e.pointerId, { t, x: e.clientX, y: e.clientY }) }, true)
  addEventListener('pointercancel', (e) => down.delete(e.pointerId), true)
  addEventListener('pointerup', (e) => {
    const d = down.get(e.pointerId); if (!d) return; down.delete(e.pointerId); if (hyp(e.clientX - d.x, e.clientY - d.y) > 28 || !d.t.isConnected) return
    last = performance.now(); d.t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: e.clientX, clientY: e.clientY }))
  }, true)
  // 「暫停」一碰就開面板，放手時瀏覽器補的 click 會落在剛出現的「繼續」上：按下去的地方跟 click 的地方不是同一個，就不算
  const stray = (e: MouseEvent) => { const t = e.target as Element; return e.detail > 0 && !!from && !!t?.contains && !t.contains(from) && !from.contains(t) }
  addEventListener('click', (e) => { if (e.isTrusted && (stray(e) || (performance.now() - last < 600 && (e as PointerEvent).pointerType !== 'mouse' && !(e.target as Element)?.closest?.('input')))) { e.stopImmediatePropagation(); e.preventDefault() } }, true); return () => down.clear()
}
/** 怕誤按的鈕（離開、重來）：按住 0.6 秒，外圈繞滿才算；手一滑開或太早放就取消，圈會彈一下提示要按住。 */
export function holds(root: HTMLElement) {
  let cur: { id: number; b: HTMLElement; t: number; x: number; y: number } | null = null
  const end = (done = false) => { if (!cur) return; const { b, t } = cur; clearTimeout(t); cur = null; b.classList.remove('on'); if (!done) { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 450) } }
  root.addEventListener('pointerdown', (e) => { const b = (e.target as Element)?.closest?.<HTMLElement>('[data-hold]'); if (!b || cur) return; b.classList.remove('no'); b.classList.add('on'); cur = { id: e.pointerId, b, x: e.clientX, y: e.clientY, t: window.setTimeout(() => { if (cur?.b !== b) return; end(true); if (b.isConnected && b.closest('.panel.on')) b.dispatchEvent(new Event('held')) }, 600) } }, true)
  for (const n of ['pointerup', 'pointercancel'] as const) addEventListener(n, (e) => { if (cur?.id === e.pointerId) end() }, true)
  addEventListener('pointermove', (e) => { if (cur?.id === e.pointerId && hyp(e.clientX - cur.x, e.clientY - cur.y) > 40) end() }, true); root.addEventListener('contextmenu', (e) => e.preventDefault())
  // 入口選單蓋上來、切走、來電：按到一半的不能在背後自己做完
  addEventListener('blur', () => end()); document.addEventListener('visibilitychange', () => { if (document.hidden) end() }); return () => end()
}
