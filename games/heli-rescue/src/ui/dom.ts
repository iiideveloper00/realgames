/** 介面上會動的東西一律只改 transform：數字變了才寫，沒變就不碰 DOM、也不組字串 */
export class Mover {
  private a = NaN; private b = NaN; private c = NaN; private d = NaN; private on = true
  constructor(public e: HTMLElement | SVGElement) {}
  /** 平移（像素，四捨五入到半像素）、旋轉（弧度）、縮放 */
  at(x: number, y: number, rot = 0, sx = 1) { x = Math.round(x * 2) / 2; y = Math.round(y * 2) / 2; rot = Math.round(rot * 400) / 400; sx = Math.round(sx * 500) / 500; if (x === this.a && y === this.b && rot === this.c && sx === this.d) return; this.a = x; this.b = y; this.c = rot; this.d = sx; this.e.style.transform = `translate(${x}px,${y}px)` + (rot ? ` rotate(${rot}rad)` : '') + (sx !== 1 ? ` scale(${sx})` : '') }
  /** 橫條：只縮放，不改寬度 */ fill(k: number) { k = Math.round(k * 200) / 200; if (k === this.a) return; this.a = k; this.e.style.transform = `scaleX(${k})` }
  /** 線段：從原點往 (x, y) 拉一條 */ line(x: number, y: number) { const l = Math.round(Math.hypot(x, y)), r = Math.round(Math.atan2(y, x) * 200) / 200; if (l === this.a && r === this.b) return; this.a = l; this.b = r; this.e.style.transform = `rotate(${r}rad) scaleX(${l})` }
  show(on: boolean) { if (on === this.on) return; this.on = on; this.e.style.visibility = on ? 'inherit' : 'hidden' }
}
