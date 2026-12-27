// 開場第一眼：靜態海報與「出動」先出現，遊戲在後面載；先按也算數，載完自己出動
export interface Boot { /** 已經先按了 */ go: boolean; /** 主程式到了，聲音由它接手 */ here?: boolean; /** 那一下就先把聲音打開：主程式還沒到，等它來接手 */ ac?: AudioContext; /** 真的選單好了：海報退到選單後面 */ ui: () => void; /** 場景好了：收起海報 */ off: (now?: boolean) => void }
const e = document.querySelector('#boot') as HTMLElement, b = e.querySelector('button') as HTMLElement
const full = () => { removeEventListener('pointerup', full); removeEventListener('touchend', full); void B.ac?.resume().catch(() => {}); /* 嵌在入口網站裡：全螢幕由外層管，不然會蓋掉它的主頁把手 */ if (window.top !== window || !matchMedia('(pointer:coarse)').matches) return; try { void document.documentElement.requestFullscreen?.().then(() => (screen.orientation as never as { lock?: (o: string) => Promise<void> }).lock?.('landscape')).catch(() => {}) } catch { /* 有些瀏覽器不支援 */ } }
const B: Boot = { go: false, ui() { e.classList.add('ui') }, off(now) { e.style.pointerEvents = 'none'; if (now) { e.remove(); return } e.classList.add('off'); setTimeout(() => e.remove(), 450) } }
const go = () => { if (B.go) return; B.go = true; e.classList.add('go'); /* 遊戲還沒來：這一下手勢先開聲音，不然要等第二下 */ if (!B.here) try { const A = window.AudioContext ?? (window as never as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext; if (A) { B.ac = new A(); void B.ac.resume().catch(() => {}) } } catch { /* 沒有聲音也能玩 */ } addEventListener('pointerup', full); addEventListener('touchend', full) }
b.addEventListener('pointerdown', go); b.addEventListener('click', go); addEventListener('keydown', (k) => { if ((k.key === 'Enter' || k.key === ' ') && e.isConnected && !e.classList.contains('ui')) go() })
;(window as never as { __boot: Boot }).__boot = B
/* 先讓海報畫出來，再開始跑大的那一包（分頁在背景時不會畫，等一下就直接跑） */
let ran = false; const run = () => { if (ran) return; ran = true; import('./main.ts').catch((x) => { console.error(x); (window as never as { BAD: () => void }).BAD() }) }
requestAnimationFrame(() => setTimeout(run, 0)); setTimeout(run, 400)
