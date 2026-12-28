import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { waypoint } from '../ui/waypoint';
import { view } from '../core/util';
import type { Game } from './game';
import { IC, type Ic } from '../ui/hud';

export const CARGO = 27;
const initial = ['ABC', 'BCA', 'CAB', '', ''];
const goal: Ic[] = ['box'];
const full = (s: string) => s.length === 3 && s[0] === s[1] && s[1] === s[2];
const done = (p: string[]) => p.every(s => !s || full(s));
type Move = [number, number];

function legal(a: string, b: string) {
  if (!a || full(a) || b.length === 3) return false;
  const color = a.slice(-1);
  // 混色可拆，已整好的同色堆只往更高或等高的同色堆併，避免兩堆來回搬。
  if (a === color.repeat(a.length)) return b.length >= a.length && b === color.repeat(b.length);
  return !b || b.endsWith(color);
}
function moved(p: string[], i: number, j: number) {
  const q = p.slice(); q[j] += q[i].slice(-1); q[i] = q[i].slice(0, -1); return q;
}
// 只在盤面改變後找最短路第一步。交換整列視為相同局面。
function suggest(board: string[]): Move | undefined {
  const queue: { p: string[]; first?: Move }[] = [{ p: board }], seen = new Set<string>();
  for (const { p, first } of queue) {
    if (done(p)) return first;
    const key = p.slice().sort().join('/');
    if (seen.has(key)) continue;
    seen.add(key);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++)
      if (i !== j && legal(p[i], p[j])) queue.push({ p: moved(p, i, j), first: first ?? [i, j] });
  }
}

export function normalizeCargo(port: Game['save']['port']) {
  const p = port.sort;
  if (p === undefined) return;
  if (Array.isArray(p) && p.length === 5 && p.every(s => typeof s === 'string' && s.length <= 3)
      && p.join('').split('').sort().join('') === 'AAABBBCCC') {
    if (done(p)) port.sorted = true;
    else { const next = suggest(p); if (next) return next; }
  }
  delete port.sort;
}

export class Cargo {
  private board = initial;
  private pick = -1;
  private hint!: Move;
  private wait = 0;
  private misses = 0;
  private help = 0;
  private revision = -1;
  private target = { x: 0, y: 0, t: '' };
  constructor(private g: Game) {}
  enter() {
    const valid = normalizeCargo(this.g.save.port);
    this.board = this.g.save.port.sort ?? initial;
    this.pick = -1; this.misses = this.help = this.wait = 0;
    this.hint = valid || suggest(initial)!;
    this.g.harbor.set.arrange(this.board);
    this.g.hud.notch(3); this.revision = -1;
  }
  replay() {
    this.g.save.seen = this.g.save.seen.filter(k => k !== 'k:sort:27');
    this.g.teach.enter();
    this.wait = this.misses = this.help = 0; this.pick = -1; this.revision = -1; }
  private dest(i: number) { return i !== this.pick && legal(this.board[this.pick], this.board[i]); }
  private canPick(i: number) { return this.board.some((s, j) => i !== j && legal(this.board[i], s)); }
  private get next() {
    if (this.pick < 0) return this.hint[0];
    return this.pick === this.hint[0] ? this.hint[1] : this.board.findIndex((_, i) => this.dest(i));
  }
  tap(i: number) {
    this.g.teach.input();
    if(this.help) { this.help=this.wait=0; this.pick=-1; this.revision=-1; this.g.hud.aid(false); }
    if (!Number.isInteger(i) || i < 0 || i >= 5) return;
    const g = this.g;
    if (this.pick === i) { this.pick = -1; this.revision = -1; return; }
    if (this.pick < 0 ? !this.canPick(i) : !this.dest(i)) {
      g.snd.play('creak', .4); g.hud.toast('cross', '', true, 420);
      if (++this.misses >= 4 && !g.save.precise) { this.pick = -1; this.revision = -1; }
      return;
    }
    if (this.pick < 0) { this.revision = -1; this.wait=0; this.pick = i; g.snd.play('clank'); return; }
    this.move(this.pick, i, false);
  }
  private move(i: number, j: number, helped: boolean) {
    const g = this.g, p = g.save.port;
    this.board = moved(this.board, i, j);
    this.pick = -1; this.wait = this.misses = this.help = 0; this.revision = -1;
    g.harbor.set.arrange(this.board); g.snd.play('thud'); g.buzz(18); g.success();
    if (!helped) g.teach.did('sort');
    if (done(this.board)) {
      delete p.sort; p.sorted = true; g.cargoDone(); return;
    }
    this.hint = suggest(this.board)!;
    p.sort = this.board; void g.flush();
  }
  private layout() {
    const g = this.g, h = g.hud, next = this.next;
    g.scene.updateTransformMatrix(true);
    this.revision = view.revision;
    // 三層的八個外角，空位也保留相同按區。相鄰外角之間的空隙各分一半。
    const boxes = this.board.map((_, i) => {
      const x = -4 + (i - 2) * 3.4;
      let left = view.w, right = 0, top = view.h, bottom = 0;
      for (const dx of [-1.05, 1.05]) for (const y of [1.63, 5.21]) for (const z of [-22.08, -19.92]) {
        const p = g.screen(new Vector3(x + dx, y, z));
        left = Math.min(left, p.x); right = Math.max(right, p.x);
        top = Math.min(top, p.y); bottom = Math.max(bottom, p.y);
      }
      return { left, right, top, bottom };
    });
    const narrow = boxes.some((b,i) => i && (b.left+b.right-boxes[i-1].left-boxes[i-1].right)/2 < 58);
    const col = (view.w - view.sl - view.sr) / 5;
    const html = this.board.map((s, i) => {
      const b = boxes[i];
      const left = narrow ? view.sl + i*col : i ? (boxes[i-1].right + b.left) / 2 + .25 : Math.max(view.sl, b.left - 6);
      const right = narrow ? view.sl + (i+1)*col : i < 4 ? (b.right + boxes[i+1].left) / 2 - .25 : Math.min(view.w - view.sr, b.right + 6);
      const center = (left + right) / 2, width = right - left;
      const bottom = Math.min(view.h - view.sb - 35, b.bottom + 9);
      const height = Math.max(56, bottom - Math.max(72, b.top - 5));
      if (next === i) { this.target.x = center; this.target.y = bottom - height + 5; }
      const active = this.pick === i, ok = this.pick < 0 ? this.canPick(i) : this.dest(i);
      const icon = active ? 'hook' : full(s) ? 'check' : !s ? 'plus' : 'box';
      return `<button class="crate${active ? ' picked' : ok ? ' available' : ''}" data-a="crate:${i}" aria-label="第${i+1}疊 ${s.length}箱" style="left:${center}px;top:${bottom-height}px;width:${width}px;height:${height}px"><b>${IC[icon]}</b></button>`;
    }).join('');
    h.screen(`<div class="scr yard">${html}</div>`);
    const n = this.board.filter(full).length;
    h.objective(goal, n / 3, n + '/3');
  }
  update(dt: number) {
    const g = this.g, h = g.hud;
    if (this.help > 0 && !g.teach.touching) {
      this.help = Math.max(0, this.help - dt);
      if (!this.help) { h.aid(false); this.move(...this.hint, true); if (g.state !== 'free') return; }
      else if (this.help <= 1 && this.pick < 0) { this.pick = this.hint[0]; this.revision = -1; }
    }
    if (this.revision !== view.revision || !h.scr) this.layout();
    this.wait = g.teach.blocked ? Math.min(3,this.wait+dt) : this.wait+dt;
    if(!g.save.precise && !g.teach.blocked && this.wait>=g.teach.delay('sort') && !this.help) {g.teach.assisted();this.help=1;this.pick=this.hint[0];this.revision=-1;}
    const point={x:this.target.x,y:this.target.y+9};
    const mark=g.marker=waypoint(point,this.pick<0?'hook':'box',this.pick<0?0:Math.abs(this.pick-this.next)*3.4);
    mark.x=point.x; mark.y=point.y; h.guide(mark,[{x:this.pick<0?view.w/2:point.x+(this.pick-this.next)*view.w/6,y:view.h*.72},point],this.wait>=3);
    h.aid(this.help > 0);
    if (!this.help && !g.teach.need('sort') && !this.misses && this.pick < 0 && this.wait < 3) h.hand(null);
    else h.hand(point.x,point.y,g.clock % (this.misses>=2?2:1.1)>.4,1,-1,undefined,true);
  }
}
