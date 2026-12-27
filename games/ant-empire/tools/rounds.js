// 在頁面裡跑：Codex 第二、三輪挑的存檔與選單問題，實際按一遍。會把頁面上的存檔換掉，跑之前先備份。
// 開發伺服器：await (await import('/tools/rounds.js')).rounds()
export async function rounds() {
  const G = window.__game, g = G.g, D = document, q = (s) => D.querySelector(s), out = [], K = 'ant-empire-save', zz = (ms) => new Promise((r) => setTimeout(r, ms)), ok = (n, v, d = '') => out.push(`${v ? '○' : '✗'} ${n}${d !== '' ? '（' + d + '）' : ''}`)
  const until = async (f, ms = 9000) => { for (let t = 0; t < ms; t += 50) { if (f()) return true; await zz(50) } return false }, R = (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }
  const ev = (e, t, x, y, id = 21) => e.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: id, pointerType: 'touch', clientX: x, clientY: y })), click = (e) => e.click(), saved = () => JSON.parse(localStorage.getItem(K) ?? 'null')
  G.manual(false); g.newGame(); Object.assign(g.save, { mission: 4, ch2: 2, food: 77, delivered: 30, total: 120 }); g.save.tips = ['k:stick', 'k:look', 'k:bite', 'k:home', 'k:leap']; g.persist(); if (g.mode !== 'title') g.toTitle(); await until(() => g.mode === 'title' && q('.title.on')); await zz(500)
  // 二之 1：清除進度
  click(q('.title [data-a="chap"]')); await zz(400); click(q('.panel.on [data-a="set"]') ?? q('[data-a="set"]')); await zz(400); let bin = q('.menu [data-a="new"]'); click(bin); await zz(100); const asked = bin.classList.contains('sure'); const ql = q('.menu [data-a="q"]'); if (ql) click(ql); await zz(900); bin = q('.menu [data-a="new"]'); const back = !bin.classList.contains('sure'); click(bin); await zz(200)
  ok('清除：問過之後改別的設定，再碰一下只會重新問', asked && back && g.save.food === 77, `糧 ${g.save.food}`); await zz(3700); ok('清除：3.5 秒後恢復成垃圾桶、沒刪', !q('.menu [data-a="new"]').classList.contains('sure') && g.save.food === 77)
  g.back?.(); q('.menu [data-a="back"]')?.click(); await zz(300)
  // 二之 9：長按重來，手指滑出按鈕
  await G.play(1, 0); await until(() => g.mode === 'play'); await zz(300); g.pause(); await until(() => q('.menu.on [data-h="restart"]')); await zz(300); { const b = q('[data-h="restart"]'), [x, y] = R(b); const c0 = (g.clock = 33.3); ev(b, 'pointerdown', x, y); await zz(200); ev(b, 'pointermove', x + 120, y + 60); await zz(800); ev(b, 'pointerup', x + 120, y + 60); ok('長按重來：滑開就取消', g.mode === 'pause' && g.clock === c0, g.mode); ev(b, 'pointerdown', x, y, 22); await zz(250); ev(b, 'pointerup', x, y, 22); await zz(600); ok('只點一下重來：沒有重來', g.mode === 'pause' && g.clock === c0) }
  // 二之 4：橋的紀錄在續玩之後
  g.resume(); await zz(200); g.persist(); const s1 = saved(); ok('玩到一半有存檔點', !!s1?.snap, s1?.snap?.run?.kind)
  // 三之 4：換關載入到一半，存檔點還在
  { const p = G.play(1, 1); await zz(250); g.persist(); const s = saved(); ok('載入新關到一半：上一關的進度沒有被清掉', g.mode !== 'load' || !!s?.snap, `${g.mode} ${!!s?.snap}`); await p; await until(() => g.mode === 'play') }
  // 二之 2：今天的每日玩到一半
  { const key = G.today?.() ?? new Date(Date.now()).toLocaleDateString('sv'); g.save.days = {}; await G.day(key, 1); await until(() => g.mode === 'play'); g.clock = 47; await zz(200); g.persist(); g.toTitle(); await until(() => g.mode === 'title' && q('.title.on')); await zz(400); const s = g.save.snap; ok('每日玩到一半：回首頁還留著', s?.run?.kind === 'day' && s.clock >= 47, Math.round(s?.clock ?? -1)); const go = q('.title .go'); click(go); await until(() => g.mode === 'play'); ok('首頁播放：接著玩，不是重來', g.run?.kind === 'day' && g.clock >= 46, Math.round(g.clock)) }
  // 三之 3：另一個分頁存了比較新的進度
  { const now = saved(), more = { ...now, food: 555, ch2: 3 }; g.toTitle(); await until(() => g.mode === 'title'); localStorage.setItem(K, JSON.stringify(more)); dispatchEvent(new StorageEvent('storage', { key: K, newValue: JSON.stringify(more), storageArea: localStorage })); await zz(200); g.persist(); await zz(100); ok('別的分頁存過檔：舊分頁不會蓋回去', saved().food === 555, saved().food) }
  return out
}
