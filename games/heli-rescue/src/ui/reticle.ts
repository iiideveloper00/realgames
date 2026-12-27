import { clamp } from '../core/math'
import type { Game } from '../game/game'
import { Mover } from './dom'
/** 吊掛儀：中央是絞車、圓點是救生員、菱形是目標，外圈是扣掛進度。圖形固定，只移動位置，不重畫 */
export const RETICLE = `<div class="rt" id="ret"><svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="132" fill="rgba(8,16,20,.38)" stroke="rgba(232,240,242,.35)" stroke-width="2"/><circle cx="150" cy="150" r="66" fill="none" stroke="rgba(232,240,242,.35)" stroke-width="2"/><circle class="ra" cx="150" cy="150" r="39" fill="none" stroke="rgba(232,240,242,.85)" stroke-width="3"/><circle class="rh" cx="150" cy="150" r="140" fill="none" stroke-width="12" pathLength="100" transform="rotate(-90 150 150)"/></svg><i class="rl"></i><b class="rg0"></b><b class="rq"></b><b class="rd"></b></div>`
export class Reticle {
  private line: Mover; private dia: Mover; private dot: Mover; private ring: SVGElement; private aim: SVGElement; private fires: Mover[] = []; private pc = -1; private cls = -1; private U = 0.42
  constructor(private root: HTMLElement) { const q = (s: string) => root.querySelector(s) as HTMLElement; this.line = new Mover(q('.rl')); this.dia = new Mover(q('.rq')); this.dot = new Mover(q('.rd')); this.ring = root.querySelector('.rh')!; this.aim = root.querySelector('.ra')!; const f = q('.rg0'); for (let i = 0; i < 12; i++) { const c = i ? f.cloneNode() as HTMLElement : f; if (i) root.insertBefore(c, f); const m = new Mover(c); m.show(false); this.fires.push(m) } }
  /** 儀表寬度變了（轉向、換尺寸）才需要重量 */ size() { const w = this.root.offsetWidth; if (w) { this.U = w / 300; this.box = this.root.getBoundingClientRect() } return w > 0 }
  private box?: DOMRect
  /** 包含目標箭頭的半徑。只在顯示或轉向時量位置。 */
  avoid(x: number, y: number, min: number, max: number, top: number, bottom: number, compact: boolean) {
    const b = this.box, r = compact ? 30 : 56
    if (b && compact && x < b.right + r && y < b.bottom + r) {
      // 小框上排只有儀表和縮小的海圖之間可容納完整箭頭。
      x = (b.right + max) / 2; y = top + r
    } else if (b && x > b.left - r && x < b.right + r && y > b.top - r && y < b.bottom + r) {
      if (b.left - r >= min) x = b.left - r
      else if (b.right + r <= max) x = b.right + r
      else if (b.bottom + r <= bottom) y = b.bottom + r
      else if (b.top - r >= top) y = b.top - r
    }
    this.markY = y
    return x
  }
  markY = 0
  private prog(k: number) { const n = Math.round(k * 50); if (n === this.pc) return; this.pc = n; this.ring.style.strokeDasharray = `${n * 2} 200`; this.ring.style.opacity = n ? '1' : '0' }
  draw(g: Game) {
    const w = g.winch, h = g.fl.heading, s = Math.sin(h), c = Math.cos(h), U = this.U, H = g.hoistAt, dx = w.pos.x - H.x, dz = w.pos.z - H.z, k = 132 / Math.max(6, w.L * 0.5), px = clamp((dx * c - dz * s) * k, -120, 120), py = clamp((dx * s + dz * c) * k, -120, 120), bad = w.swing > 0.24, pail = w.kind === 'bucket', v = pail ? null : g.reachNow; let hot = false
    this.line.line(px * U, -py * U); if (pail) {
      const L = g.fire.list, rr = 132 / 22; let n = 0; for (const f of L) { if (!(f.k > 0 && f.smoke) || n >= 12) continue; const tx = f.p.x - g.hitAt.x, tz = f.p.z - g.hitAt.z; let qx = (tx * c - tz * s) * rr, qy = (tx * s + tz * c) * rr; const l = Math.hypot(qx, qy); if (l > 122) { qx *= 122 / l; qy *= 122 / l } const m = this.fires[n++]; m.at(qx * U, -qy * U, 0, 0.5 + 0.5 * f.k); m.show(true); if (tx * tx + tz * tz < 36) hot = true } for (; n < 12; n++) this.fires[n].show(false)
      this.prog(w.water); this.dia.show(false); this.dot.show(false)
    } else {
      this.dot.show(true); this.dot.at(px * U, -py * U); this.prog(g.hold); this.dia.show(!!v); if (v) { const tx = v.pos.x - w.pos.x, tz = v.pos.z - w.pos.z, r = 11; let qx = (tx * c - tz * s) * r + px, qy = (tx * s + tz * c) * r + py; const l = Math.hypot(qx, qy); if (l > 122) { qx *= 122 / l; qy *= 122 / l } this.dia.at(qx * U, -qy * U, 0.785); hot = tx * tx + tz * tz < 2.56 }
    }
    const m = (pail ? 1 : 0) | (bad ? 2 : 0) | (hot ? 4 : 0); if (m !== this.cls) { if (this.cls < 0 || (this.cls & 1) !== (m & 1)) { this.aim.style.display = pail ? '' : 'none'; if (!pail) for (const f of this.fires) f.show(false) } this.cls = m; this.root.className = 'rt' + (pail ? ' pail' : '') + (bad ? ' bad' : '') + (hot ? ' hot' : '') }
  }
}
