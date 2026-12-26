// 載入時先鋪的首頁靜態圖：每種天候各拍兩張標題畫面（不含文字與按鈕）→ public/boot/天候.webp（第一次玩）與 p_天候.webp（救過人，停在機坪揮手）。W=1100 H=520 X=1
import { mkdirSync, writeFileSync } from 'node:fs'
export default async ({ p, ev, wait }) => {
  mkdirSync('public/boot', { recursive: true })
  for (const pre of ['', 'p_']) for (const w of ['clear', 'dusk', 'grey', 'moon', 'night', 'typhoon', 'gold', 'mist']) {
    await ev(async (w, pre) => { const g = __game; __save.log = pre ? [{ n: '', r: '船長', w: '', d: '' }, { n: '', r: '甲板員', w: '', d: '' }, { n: '', r: '水手', w: '', d: '' }] : []; g.engine.stopRenderLoop(); await g.env.load(w); g.lightUp(); g.title(); document.getElementById('hud').style.display = 'none'; document.getElementById('menu').style.visibility = 'hidden'; for (let k = 0; k < 20; k++) { g.sim(0.0008); g.scene.render(); await new Promise((r) => setTimeout(r, 20)) } await Promise.race([g.scene.whenReadyAsync(true), new Promise((r) => setTimeout(r, 3000))]); for (let k = 0; k < 5; k++) { g.sim(0.0008); g.scene.render(); await new Promise((r) => requestAnimationFrame(r)) } g.engine.runRenderLoop(() => g.scene.render()) }, w, pre); await wait(400)
    const b = await p.screenshot({ type: 'webp', quality: 62 }); writeFileSync(`public/boot/${pre}${w}.webp`, b); console.log(pre + w, Math.round(b.length / 1024) + ' KB'); await ev(() => __game.engine.stopRenderLoop())
  }
}
