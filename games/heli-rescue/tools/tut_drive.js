// 錄教學影片用的「手指」：在頁面裡送出和真手指一樣的觸控事件，推搖桿、按按鈕。只操作畫面上有的東西，不直接改遊戲
(() => {
  const g = __game, W = innerWidth, H = innerHeight, cl = (v, a = -1, b = 1) => Math.min(b, Math.max(a, v)), F = new Map(); let n = 40
  const cap = Element.prototype.setPointerCapture; Element.prototype.setPointerCapture = function (i) { try { cap.call(this, i) } catch { /* 模擬的手指沒有真的裝置 */ } }
  const list = () => [...F.values()].map((f) => new Touch({ identifier: f.id, target: f.el, clientX: f.x, clientY: f.y, radiusX: 8, radiusY: 8 }))
  const send = (f, t) => { const ev = new PointerEvent('pointer' + t, { pointerId: f.id, pointerType: 'touch', isPrimary: F.size <= 1, clientX: f.x, clientY: f.y, bubbles: true, cancelable: true, composed: true }); f.el.dispatchEvent(ev); const T = { down: 'touchstart', move: 'touchmove', up: 'touchend' }[t], L = t === 'up' ? list().filter((q) => q.identifier !== f.id) : list(); f.el.dispatchEvent(new TouchEvent(T, { touches: L, targetTouches: L, changedTouches: [new Touch({ identifier: f.id, target: f.el, clientX: f.x, clientY: f.y })], bubbles: true, cancelable: true, composed: true })) }
  const down = (k, x, y) => { const f = { id: ++n, x, y, x0: x, y0: y, el: document.elementFromPoint(x, y) ?? document.body }; F.set(k, f); send(f, 'down'); return f }, move = (k, x, y) => { const f = F.get(k); if (f && Math.hypot(x - f.x, y - f.y) > 0.4) { f.x = x; f.y = y; send(f, 'move') } }, up = (k) => { const f = F.get(k); if (!f) return; F.delete(k); if (!f.el.isConnected) f.el = document.body /* 按的鍵已經收走了：不然錄影工具的圓點會一直留著 */; send(f, 'up') }
  const mid = (q) => { const e = [...document.querySelectorAll(q)].find((e) => e.getBoundingClientRect().width > 4); if (!e) throw new Error('找不到 ' + q); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }
  const inv = (v) => (Math.abs(v) < 0.03 ? 0 : Math.sign(v) * (0.12 + 0.88 * Math.abs(v) ** (1 / 1.35)) * 58), want = { lx: 0, ly: 0, rx: 0, ry: 0 }, quiet = { L: 0, R: 0 }
  const stick = (k, x, y, dt) => { const on = Math.hypot(x, y) > 0.03; let f = F.get(k); if (!on) { quiet[k] += dt; if (f && quiet[k] > 0.12) up(k); else if (f) move(k, f.x0, f.y0); return } quiet[k] = 0; if (!f) { const [a, b] = mid('.pad.ghost.r'); f = down(k, a, b); return } const tx = f.x0 + inv(x), ty = f.y0 - inv(y), d = Math.hypot(tx - f.x, ty - f.y), m = Math.min(1, 210 * dt / (d || 1)); move(k, f.x + (tx - f.x) * m, f.y + (ty - f.y) * m) }
  const T = (window.TD = { auto: false, hold: (q, k = 'B') => { const [x, y] = mid(q); down(k, x, y); return q }, free: (k = 'B') => { up(k); return 1 }, tap: async (q, ms = 260) => { T.hold(q, 'T'); await new Promise((r) => setTimeout(r, ms)); T.free('T'); return q },
    until: (f, s = 20) => new Promise((r) => { const t0 = performance.now(), i = setInterval(() => { let o = false; try { o = f() } catch { /* 還沒好 */ } if (o || performance.now() - t0 > s * 1000) { clearInterval(i); r(o ? ((performance.now() - t0) / 1000).toFixed(1) : '等太久') } }, 50) }), stop: () => { T.auto = false; Object.assign(want, { lx: 0, ly: 0, rx: 0, ry: 0 }) }, on: () => { T.auto = true }, want })
  // 單桿始終對準下一個標記。
  const think = () => {
    const a=g.pilot
    want.lx=want.ly=want.rx=want.ry=0
    if(!a || g.mode!=='play' || a.intro || a.ready || a.work || g.wall?.cap)return
    want.rx=Math.sin(a.bearing);want.ry=Math.cos(a.bearing)
  }
  let o = performance.now(); const loop = (t) => { const dt = Math.min(0.05, (t - o) / 1000); o = t; if (T.auto) think(); if (g.input.enabled) { stick('L', want.lx, want.ly, dt); stick('R', want.rx, want.ry, dt) } else { for (const k of ['L', 'R']) if (F.has(k)) up(k) } requestAnimationFrame(loop) }; requestAnimationFrame(loop); return 'ok'
})()
