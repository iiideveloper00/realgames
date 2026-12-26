// 拍首頁背景給載入畫面用（沒有任何介面）。W=1560 H=650 D=1；拍完用 tools/boot_img.py 轉成 public/boot.webp
export default async ({ p, wait, log }) => {
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('mars-base.q', '2') }); await p.reload(); await p.waitForFunction('window.__game && document.querySelector("#boot").classList.contains("off")', { timeout: 90000 })
  await p.addStyleTag({ content: '#ui,#boot{display:none!important}' }); await wait(500); await p.screenshot({ path: '.tmp/boot.png' }); log('拍好', await p.evaluate(() => JSON.stringify([innerWidth, innerHeight, __game.stats().res])))
}
