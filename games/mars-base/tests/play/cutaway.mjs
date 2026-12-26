// 拍電力頁的剖面圖（要用開發伺服器）。W=1700 H=810 D=1；拍完用 tools/cutaway_img.py 轉成 public/ui/*.webp
export default async ({ p, wait, log }) => {
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mars-base.q', '2') }); await p.reload(); await p.waitForFunction('window.__game && document.querySelector("#boot").classList.contains("off")', { timeout: 90000 })
  await p.addStyleTag({ content: '#ui,#boot{display:none!important}' }); await p.evaluate(async () => { const m = await import('/src/dev/cutaway.ts'); const s = window.__st = await m.stage(__game.g); s.hour(19.15) }); await wait(3500); await p.evaluate(() => { __game.g.paused = true })
  for (const k of ['none', 'dark', 'litL', 'litR']) { await p.evaluate(k => __st.show(k), k); await wait(1800); await p.screenshot({ path: `.tmp/cut_${k}.png` }); log(k, await p.evaluate(() => JSON.stringify(__game.stats()))) }
}
