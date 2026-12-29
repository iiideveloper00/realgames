// 拼瓷盤：六片拖回原位，接縫亮起金線（金繕）
import { N, center, cut } from './shards'
import { HAND } from './hud'
type P = [number, number]
interface Pc { cv: HTMLCanvasElement; path: Path2D; c: P; x: number; y: number; a: number; tx: number; ty: number; w: number; h: number; ox: number; oy: number; done: boolean; vx: number }
export class Puzzle {
  private el: HTMLElement | null = null; private raf = 0; /** 入口網站開了選單：停在原地 */ private hold = false; private drop: () => void = () => {}; /** 停住時把手上那片放開：手指在選單上放掉，這裡收不到 */ freeze(on: boolean) { this.hold = on; if (on) this.drop() } /** 給測試用 */ ps: Pc[] = []
  /** 畫面上排好碎片；拼完（或按略過）呼叫 end */
  open(root: HTMLElement, img: HTMLImageElement, seed: number, snd: (n: string, v: number, r: number) => void, cap: string, end: () => void, easy=true, eco=false) {
    const el = document.createElement('div'); el.className = 'pz'; el.innerHTML = '<canvas class="bd"></canvas><canvas class="au"></canvas><div class="sh"></div>' + HAND + '<p></p><button class="sk" aria-label="略過"><svg viewBox="0 0 24 24"><path d="M6 6l7 6-7 6zM15 6v12"/></svg></button>'
    root.append(el)
    const st = getComputedStyle(el), left = parseFloat(st.paddingLeft), top = parseFloat(st.paddingTop)
    const W = innerWidth - left - parseFloat(st.paddingRight), H = innerHeight - top - parseFloat(st.paddingBottom)
    el.remove()
    const D = Math.round(Math.min(H * .80, W * .46)), R = D / 2, dpr = Math.min(2, devicePixelRatio || 1), cx = left + W / 2, cy = top + H / 2
    const skip = el.querySelector<HTMLButtonElement>('.sk')!
    skip.disabled = true
    const polys = cut(seed), mk = (c: HTMLCanvasElement, w: number, h: number) => { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.style.width = w + 'px'; c.style.height = h + 'px'; const g = c.getContext('2d')!; g.scale(dpr, dpr); return g }, [bd, au] = el.querySelectorAll('canvas') as unknown as HTMLCanvasElement[], hd = el.querySelector('.hd') as HTMLElement
    for (const c of [bd, au]) c.style.transform = `translate(${cx - R - 12}px,${cy - R - 12}px)`; const b = mk(bd, D + 24, D + 24), g = mk(au, D + 24, D + 24); for (const q of [b, g]) q.translate(R + 12, R + 12)
    b.fillStyle = 'rgba(12,34,44,.9)'; b.beginPath(); b.arc(0, 0, R + 5, 0, 7); b.fill(); b.strokeStyle = 'rgba(150,215,225,.35)'; b.lineWidth = 1.5; b.stroke(); b.setLineDash([5, 6]); b.strokeStyle = 'rgba(160,215,225,.30)'; const line = (q: CanvasRenderingContext2D, p: P[]) => { q.beginPath(); p.forEach(([x, y], i) => (i ? q.lineTo(x * R, -y * R) : q.moveTo(x * R, -y * R))); q.closePath() }; for (const p of polys) { line(b, p); b.stroke() }
    const Rr = Math.random, sl = polys.map((_, i) => i).sort(() => Rr() - .5); this.ps = polys.map((p, i) => {
      const xs = p.map((q) => q[0] * R), ys = p.map((q) => -q[1] * R), x0 = Math.min(...xs) - 3, y0 = Math.min(...ys) - 3, w = Math.max(...xs) - x0 + 3, h = Math.max(...ys) - y0 + 3, cv = document.createElement('canvas'), q = mk(cv, w, h), path = new Path2D(); q.translate(-x0, -y0); p.forEach(([x, y], k) => (k ? path.lineTo(x * R, -y * R) : path.moveTo(x * R, -y * R))); path.closePath(); q.save(); q.clip(path); q.drawImage(img, -R, -R, D, D); q.restore(); q.strokeStyle = 'rgba(255,250,240,.85)'; q.lineWidth = 1.4; q.stroke(path); q.strokeStyle = 'rgba(60,50,40,.35)'; q.lineWidth = .7; q.stroke(path)
      const c = center(p), side = sl[i] % 2 ? 1 : -1, row = Math.floor(sl[i] / 2), mx = (W - D) / 4; cv.className = 'pc'; el.append(cv); return { cv, path, c: [c[0] * R, -c[1] * R], tx: cx + x0, ty: cy + y0, w, h, ox: -x0, oy: -y0, x: cx + side * (R + mx) - (c[0] * R - x0), y: top + (side > 0 ? 60 + (H - 60) * (row + .5) / 3 : H * (row + .5) / 3) - (-c[1] * R - y0), a: (Rr() - .5) * .9, done: false, vx: 0 } })
    let waiting=false, learned=false
    const fingers=new Set<number>()
    el.addEventListener('pointerdown',e=>{fingers.add(e.pointerId);waiting=false},true)
    for(const k of ['pointerup','pointercancel','lostpointercapture'] as const)el.addEventListener(k,e=>fingers.delete(e.pointerId),true)
    let hold: Pc | null = null, own = -1, mute = false, sx = 0, sy = 0, travel = 0, idle = 0, wait = 0, miss = 0, last = performance.now(), fin = 0, z = 5, n = 0; const put = (p: Pc) => { p.cv.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) rotate(${p.a.toFixed(3)}rad)`; }, org = (p: Pc) => { p.cv.style.transformOrigin = `${(p.c[0] + p.ox).toFixed(1)}px ${(p.c[1] + p.oy).toFixed(1)}px` }; for (const p of this.ps) { org(p); put(p) }
    const stars=document.createElement('div')
    stars.className='reward';stars.textContent='✦　✦';stars.style.opacity='0'
    el.append(stars)
    const snap = (p: Pc) => {
      if (p.done) return
      p.done = true; n++; skip.disabled = false; wait = 0
      if (hold === p) { hold = null; own = -1 }
      p.cv.style.zIndex = '1'; p.cv.classList.add('ok'); p.x = p.tx; p.y = p.ty; p.a = 0; put(p)
      if (!mute) {
        learned=true; snd('scanok', .9, .8 + n * .08); snd('tick', .7, 1.5)
        stars.style.left=(cx+p.c[0])+'px';stars.style.top=(cy+p.c[1])+'px'
        stars.animate?.([{opacity:1},{opacity:1,offset:.2},{opacity:0,translate:'0 -28px'}],700)
      }
      g.save(); g.beginPath(); g.arc(0, 0, R - 1, 0, 7); g.clip(); g.shadowColor = 'rgba(255,190,70,.9)'; g.shadowBlur = 7; g.strokeStyle = '#f0b64a'; g.lineWidth = 3.2; g.lineJoin = 'round'; line(g, polys[this.ps.indexOf(p)]); g.stroke(); g.restore(); if (n >= N) { fin = performance.now(); el.classList.add('fin'); el.querySelector('p')!.textContent = cap; snd('upgrade', 1, 1) } }
    const near = (p: Pc) => Math.hypot(p.x - p.tx, p.y - p.ty) < Math.max(36, R * .27), hit = (x: number, y: number) => { const L = this.ps.filter((p) => !p.done).reverse().sort((a, b) => Number(b.cv.style.zIndex || 0) - Number(a.cv.style.zIndex || 0)), q = g; let nb: Pc | null = null, nd = 40
      for (const p of L) { const px = x - p.x - p.ox - p.c[0], py = y - p.y - p.oy - p.c[1], c = Math.cos(-p.a), s = Math.sin(-p.a), lx = px * c - py * s + p.c[0], ly = px * s + py * c + p.c[1]; q.save(); q.setTransform(1, 0, 0, 1, 0, 0); const i = q.isPointInPath(p.path, lx, ly); q.restore(); if (i) return p; const d = Math.hypot(px, py); if (d < nd) { nd = d; nb = p } } return nb }
    el.onpointerdown = (e) => { if(this.hold)return; if ((e.target as HTMLElement).closest('.sk')) return; if (fin) { if (performance.now() - fin > 500) close(); return } if (hold) return /* 只認抓住碎片的那根手指 */; const p = hit(e.clientX, e.clientY); if (!p) { idle = Math.max(idle, 4); return } /* 沒點到碎片：馬上再示範一次 */ travel = idle = 0; hd.classList.remove('in'); hold = p; own = e.pointerId; sx = e.clientX - p.x; sy = e.clientY - p.y; p.cv.style.zIndex = String(++z); p.cv.classList.add('up'); snd('tap', .7, 1.3); try { el.setPointerCapture(e.pointerId) } catch { /* 測試時沒有真的手指 */ } }
    el.onpointermove = (e) => { if (!hold || e.pointerId !== own) return; travel += Math.hypot(e.clientX - sx - hold.x, e.clientY - sy - hold.y); if (travel > 1) travel = idle = wait = 0; hold.x = e.clientX - sx; hold.y = e.clientY - sy }
    const free = () => { if (!hold) return; const x = hold.ox + hold.c[0], y = hold.oy + hold.c[1]
      hold.x = Math.max(left + 28, Math.min(left + W - 28, hold.x + x)) - x
      hold.y = Math.max(top + (hold.x + x > left + W - 86 ? 88 : 28), Math.min(top + H - 28, hold.y + y)) - y
      own = -1; hold.cv.classList.remove('up'); put(hold); hold = null }; this.drop = () => { fingers.clear(); free() }
    el.onpointerup = (e) => { if (!hold || e.pointerId !== own) return; const p = hold; p.x = e.clientX - sx; p.y = e.clientY - sy /* 快速拖放：最後這一下還沒輪到畫面那一格，先算進來 */; free(); if (near(p)) snap(p); else if (++miss % 2 === 0) idle = 4 /* 連兩次沒放對：再看一次要放哪裡 */ }
    el.onpointercancel = el.onlostpointercapture = (e) => { if (e.pointerId === own) free() } /* 被系統收走的不算放錯 */
    const close = () => { cancelAnimationFrame(this.raf); if (this.el !== el) return; this.el = null; this.ps=[]; this.drop=()=>{}; el.classList.add('out'); setTimeout(() => el.remove(), 380); end() }; skip.onclick = () => { if (skip.disabled || this.hold) return; mute = true; for (const p of this.ps) snap(p); if (fin) fin = performance.now() - 1100 }
    const loop = (t: number) => { this.raf = requestAnimationFrame(loop); if (this.hold) { if (fin) fin += t - last; last = t; return } if(eco && t-last<29)return; const dt = Math.min(.05, (t - last) / 1000); last = t; if (fin) { if (t - fin > (cap ? 4600 : 2600)) close(); return } wait += dt; if(easy && !waiting && wait>=(learned?20:24) && !hold && !fingers.size){
        free()
        const p=this.ps.find(q=>!q.done)
        if(p){hd.classList.remove('in');waiting=true;mute=true;snap(p);mute=false;idle=0}
      }
      idle += dt
      if (hold) { const p = hold; p.a *= Math.exp(-dt * 9); put(p); if (near(p)) { p.cv.classList.remove('up'); snap(p) } }
      if (idle > 3) { /* 沒人動：手指一直示範這一片要去哪裡，等待他動手 */ const p = this.ps.find((q) => !q.done); if (p) { const k = Math.min(1, ((idle - 3) % 2.4) / 1.5), e = k * k * (3 - 2 * k), x0 = p.x + p.ox + p.c[0], y0 = p.y + p.oy + p.c[1], x1 = cx + p.c[0], y1 = cy + p.c[1]; hd.classList.add('in'); hd.style.transform = `translate(${(x0 + (x1 - x0) * e).toFixed(1)}px,${(y0 + (y1 - y0) * e).toFixed(1)}px)` } } }
    this.el = el /* 全部排好才算開啟：中途出錯就當沒開，不會鎖住返回鍵 */; root.append(el); requestAnimationFrame(() => el.classList.add('in')); this.raf = requestAnimationFrame(loop)
  }
  get on() { return !!this.el }
}
