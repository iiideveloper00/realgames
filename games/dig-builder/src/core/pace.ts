/**
 * 畫格節奏。
 * 上限 60 格：90／120／144 Hz 的螢幕也照固定步伐畫，不會越玩越燙。
 * 撐不住：先降 3D 解析度 → 再降一檔 → 最後鎖穩定的 30。回升很慢，試了不行就等更久才再試，不會來回跳。
 */
export interface PaceHost { /** 3D 解析度倍率 */ scale(k: number): void; /** 降一檔；沒得降回 false */ lower(): boolean }
const R = [1, .87, .75, .65];
export class Pace {
  /** 量餘裕用：不限格數、不調解析度 */ readonly uncap = new URLSearchParams(location.search).get('uncap') === '1';
  cap = 60; i = 0; eco = false; private last = 0; private due = 0; private lr = 0; private vs = 16.7; private t = 0; private n = 0; private late = 0; private sum = 0; private bad = 0; private good = 0; private hold = 25; private since = 0; private settle = 3; private up = false; private avg = 0; private flat = 0; /** 試著調回去之前的設定：不行就退回這裡 */ private undo: [number, number] | null = null; ft = 16.7; log: string[] = [];
  constructor(private h: PaceHost) { }
  get scale() { return this.eco ? R[2] : R[this.i]; }
  setEco(on: boolean) { this.eco = on; this.cap = on ? 30 : 60; if (on) this.i = 0; this.wait(); this.h.scale(this.scale); }
  /** 換關、回前景：重新計時，別把載入的停頓當成跑不動 */
  wait(s = 3) { this.last = 0; this.t = this.n = this.late = this.sum = 0; this.settle = s; }
  /** 這個螢幕更新要不要畫；要畫就回傳離上一格多久（毫秒），不畫回 0 */
  tick(title=false) {
    const now = (document.timeline?.currentTime as number | null) ?? performance.now(), d = now - this.lr; this.lr = now; if (d > .02 && d < 40) this.vs += (d - this.vs) * .04;
    if (this.uncap) { const q = this.last ? now - this.last : 16; this.last = now; return q || .01; }
    // 只有真的接近 60 Hz 的螢幕每次都畫（61 Hz 的螢幕照算會每秒掉一格）；再快的一律照時間點
    const cap=title ? 30 : this.cap, step = 1000 / cap, slack = Math.min(2.5, this.vs * .3); if (this.last && now < this.due - slack && !(cap === 60 && this.vs > 15.6)) return 0;
    const raw = this.last ? now - this.last : step; this.last = now; /* 晚到的記著，下一格提早補回來；欠超過一格就算了；差一點點就慢慢對齊螢幕節拍，不要停在邊緣時快時慢 */ const off = now - this.due; this.due = Math.abs(off) > step ? now + step : this.due + step + (Math.abs(off) < slack ? off * .1 : 0); return raw;
  }
  /** 每畫一格報一次；playing＝正在玩 */
  note(raw: number, playing: boolean) {
    if (raw < 200) this.ft += (raw - this.ft) * .04; if (this.uncap || !playing || raw > 400) return; const step = 1000 / this.cap; if (this.settle > 0) { this.settle -= raw / 1000; return; }
    this.t += raw; this.n++; this.sum += raw; if (raw > step * 1.35) this.late++; if (this.t < 1000) return;
    const k = this.late / this.n, avg = this.sum / this.n; this.t = this.n = this.late = this.sum = 0; this.since++;
    if (k > .18 || avg > step * 1.15) { this.good = 0; if (++this.bad >= 2) this.down(avg); } else { if (k < .05) { this.bad = 0; this.good++; } if (this.good >= this.hold) this.rise(); }
  }
  private down(avg: number) {
    this.bad = 0; const back = this.since < 15 ? this.undo : null; if (this.up && this.since < 90) this.hold = Math.min(960, this.hold * 2); this.up = false; this.undo = null; this.since = 0; if (this.eco) return; if (back) { [this.i, this.cap] = back; this.done('降'); return; }
    // 解析度降了格數還是一樣，問題不在顯示晶片，直接往下一招
    if (this.i && avg > this.avg * .95) this.flat++; else this.flat = 0; this.avg = avg;
    if (this.i < R.length - 1 && this.flat < 2) this.i++; else if (this.cap === 60) { this.flat = 0; if (this.h.lower()) this.i = Math.min(this.i, 1); else { this.cap = 30; this.i = Math.min(this.i, 2); } } else return; this.done('降');
  }
  private rise() { this.good = 0; if (this.eco || (!this.i && this.cap === 60)) return; const was: [number, number] = [this.i, this.cap]; if (this.i && this.cap === 60) this.i--; else if (this.cap === 30) { if (this.hold < 60) { this.hold = 60; return; } this.cap = 60; } this.up = true; this.undo = was; this.since = 0; this.done('升'); }
  private done(w: string) { this.settle = 1.5; this.h.scale(this.scale); if (this.log.length < 40) this.log.push(`${w} ${this.cap}格 ×${this.scale}`); }
}

/** 正式渲染迴圈與測試共用的單格入口。 */
export function runFrame(game: { loading: boolean; frozen: boolean; state: string }, pace: Pace, frame: (dt: number) => void) {
  if (document.hidden || game.loading || game.frozen) { pace.wait(1); return; }
  const raw = pace.tick(game.state==='title');
  if (!raw) return;
  frame(Math.min(.05, raw / 1000));
  pace.note(raw, game.state === 'play' || game.state === 'free');
}
