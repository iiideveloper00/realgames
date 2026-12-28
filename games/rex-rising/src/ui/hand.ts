/** 會動的手指：指尖正好落在要按的地方，做一遍給玩家看。tap 點一下、mash 連點、drag 按住往箭頭方向拖、swipe 左右滑、hold 按住不放、rest 手放開不要碰 */
export type How = 'tap' | 'mash' | 'drag' | 'swipe' | 'hold' | 'rest'
export class Hand {
  /** 現在畫著的示範（測試工具也讀這裡） */ on = false; how: How = 'tap'; x = 0; y = 0; dx = 0; dy = 0; private e = document.createElement('div'); private lab: HTMLElement; private t = 0; private label = ''
  constructor() {
    const e = this.e; e.id = 'hand'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<u></u><i></i><s></s><b><svg viewBox="0 0 64 64" fill="#fff" stroke="#1c120a" stroke-width="3.4" stroke-linejoin="round"><path d="M24 34V14a5 5 0 0 1 10 0v16l12 3c5 1 7 5 6 10l-2 9c-1 4-4 6-8 6H31c-4 0-7-2-9-5L12 40c-2-4 3-8 7-5Z"/></svg></b><em></em>'; this.lab = e.querySelector('em')!; document.body.append(e)
  }
  get helping() { return this.on && this.label === '幫忙' }
  show(how: How, x: number, y: number, dx = 0, dy = 0, label = '') {
    x = Math.round(x); y = Math.round(y); if (this.on && this.how === how && Math.abs(x - this.x) + Math.abs(y - this.y) < 3 && dx === this.dx && dy === this.dy && this.label === label) return
    const e = this.e, fresh = !this.on || this.how !== how; this.how = how; this.x = x; this.y = y; e.style.transform = `translate(${x}px,${y}px)`; if (dx !== this.dx || dy !== this.dy || fresh) { this.dx = dx; this.dy = dy; e.style.setProperty('--dx', `${dx}px`); e.style.setProperty('--dy', `${dy}px`); e.style.setProperty('--a', `${Math.atan2(dx, -dy)}rad`) }
    if (this.label !== label) this.lab.textContent = this.label = label; clearTimeout(this.t); if (fresh) { this.on = true; e.className = `${how} on` } e.classList.toggle('low', y < 90) /* 太靠上緣：字卡放下面 */ }
  /** ok：玩家照做了，原地亮一圈再收 */
  hide(ok = false) { if (!this.on) return; this.on = false; clearTimeout(this.t); this.e.className = ok ? `${this.how} ok` : this.how; /* 收起後動畫也停掉，不在看不見的地方一直跑 */ this.t = window.setTimeout(() => { this.e.className = '' }, ok ? 420 : 220) }
}
