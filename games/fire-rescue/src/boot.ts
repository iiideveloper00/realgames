// 開場第一眼：靜態海報與「出動」先出現，遊戲在後面載；先按也算數，載完自己出動
export interface Boot { /** 已經先按了 */ go: boolean; /** 真的選單好了：海報退到選單後面 */ ui: () => void; /** 場景好了：收起海報 */ off: (now?: boolean) => void }
const e = document.querySelector('#boot') as HTMLElement, b = e.querySelector('button') as HTMLElement
const full = () => { removeEventListener('pointerup', full); removeEventListener('touchend', full); if (!matchMedia('(pointer:coarse)').matches) return; try { void document.documentElement.requestFullscreen?.().then(() => (screen.orientation as never as { lock?: (o: string) => Promise<void> }).lock?.('landscape')).catch(() => {}) } catch { /* 有些瀏覽器不支援 */ } }
const B: Boot = { go: false, ui() { e.classList.add('ui') }, off(now) { e.style.pointerEvents = 'none'; if (now) { e.remove(); return } e.classList.add('off'); setTimeout(() => e.remove(), 450) } }
const go = () => { if (B.go) return; B.go = true; e.classList.add('go'); addEventListener('pointerup', full); addEventListener('touchend', full) }
b.addEventListener('pointerdown', go); b.addEventListener('click', go); addEventListener('keydown', (k) => { if ((k.key === 'Enter' || k.key === ' ') && e.isConnected && !e.classList.contains('ui')) go() })
;(window as never as { __boot: Boot }).__boot = B
/* 先讓海報畫出來，再開始跑大的那一包（分頁在背景時不會畫，等一下就直接跑） */
const run = () => void import('./main.ts')
requestAnimationFrame(() => setTimeout(run, 0)); setTimeout(run, 400)
