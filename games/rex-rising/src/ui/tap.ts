/** 多指也能按：瀏覽器只替「唯一一根手指」產生 click，左手按著搖桿時右手點選單會沒反應，所以抬手當下自己補上，再把隨後的原生 click 擋掉 */
export function multiTap() {
  const live = new Map<number, { b: HTMLElement; x: number; y: number }>(); let until = 0
  const hit = (t: Element | null) => t ? (t.closest<HTMLElement>('button,#map') ?? (t.id === 'menu' ? t as HTMLElement : null)) : null
  addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch') return; const b = hit(e.target as Element); if (b) live.set(e.pointerId, { b, x: e.clientX, y: e.clientY }) }, true)
  addEventListener('pointercancel', (e) => live.delete(e.pointerId), true)
  addEventListener('pointerup', (e) => { const s = live.get(e.pointerId); live.delete(e.pointerId); if (!s || Math.hypot(e.clientX - s.x, e.clientY - s.y) > 24 || hit(document.elementFromPoint(e.clientX, e.clientY)) !== s.b) return; until = performance.now() + 400; s.b.click() }, true)
  addEventListener('click', (e) => { if (e.isTrusted && performance.now() < until) { e.stopImmediatePropagation(); e.preventDefault() } }, true)
}
