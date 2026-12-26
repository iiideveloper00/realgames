// 雙手：左手拇指一直按著搖桿時，右手按暫停、繼續、設定都要有反應。兩種放開方式都試，並印出瀏覽器真的送出的指標事件
export default async ({ p, ev, wait }) => {
  const at = (sel) => ev((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 } }, sel)
  await ev(async () => { window.E = []; for (const n of ['pointerdown', 'pointerup', 'pointercancel', 'click', 'touchcancel']) addEventListener(n, (e) => E.push(n + ':' + (e.pointerId ?? '') + ':' + (e.target.dataset?.a || e.target.id || e.target.className || e.target.tagName)), true); await __game.play(__game.missions()[0]) }); await wait(500)
  const c = await p.createCDPSession(), V = p.viewport(), L = { x: V.width * 0.16, y: V.height * 0.72, id: 1 }, S = (type, touchPoints) => c.send('Input.dispatchTouchEvent', { type, touchPoints }); let ok = 0, n = 0
  for (const how of ['touchEnd']) for (const sel of ['.menu [data-a=r]', '.menu [data-a=o]']) { // 這版 Chrome：touchEnd 帶的是「放開的那幾根手指」
    const two = async (sel) => { const r = await at(sel); if (!r) return 'no ' + sel; const q = { x: r.x, y: r.y, id: 2 }; await S('touchStart', [L, q]); await wait(80); await S(how, [q]); await wait(300); return ev(() => __game.mode) }
    await ev(() => { E.length = 0 }); await S('touchStart', [L]); await wait(150); const a = await two('#b-pause'), b = sel.includes('=o') ? ((await two(sel)), await ev(() => (document.querySelector('.sets') ? 'play' : 'pause'))) : await two(sel), held = await ev(() => !!document.querySelector('.pad:not(.ghost)')); await S('touchEnd', []); await wait(200); const g = a === 'pause' && b === 'play'; n++; ok += g ? 1 : 0
    console.log((g ? 'OK   ' : 'FAIL ') + sel + ' ' + a + '→' + b + ' 搖桿還在 ' + held + ' ' + (await ev(() => E.join(' ')))); await ev(() => __game.pause(false)); await wait(150)
  }
  console.log('雙手 ' + ok + '/' + n)
}
