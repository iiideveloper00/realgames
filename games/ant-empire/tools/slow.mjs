// node tools/sim.mjs --slow=10。只從畫面節點決定觸控，看到提示一秒後才動。
import assert from 'node:assert/strict'
export async function slow(g, api, runs) {
  const q = s => document.querySelector(s), { pointer } = api
  const left = q('.gl'), right = q('.gr'), look = q('.gk'), arrow = q('.stick b')
  const on = el => el.classList.contains('on') && !el.classList.contains('yay')
  let time = 0
  const dt = 1/30, frame = () => { time++; g.frame(dt,dt) }
  const wait = n => { for (let j=0; j<n; j++) frame() }
  const down = k => pointer('pointerdown', 2, q('.'+k))
  const up = k => pointer('pointerup', 2, q('.'+k))
  const tap = k => { down(k); wait(2); up(k) }
  for (let n=1; n<=runs; n++) {
    g.newGame()
    Object.assign(g.save, { mission:4, ch2:3, ch3:4, chap:2, tips:[] })
    await g.start(g.next)
    const log = []
    time = 0
    let since = 0, misses = 0, taps = 0, moves = 0, held = false, pendingBeat = [], lastBeat = false
    while (time<30*900 && g.mode === 'play') {
      frame()
      const beat = on(right) && right.classList.contains('g-beat')
      if (beat) {
        const dn = right.classList.contains('dn')
        if (pendingBeat[0] <= time) { pendingBeat.shift(); tap('bite'); taps++ }
        if (dn && !lastBeat) pendingBeat.push(time + 30)
        lastBeat = dn
        continue
      }
      lastBeat = false; pendingBeat.length = 0
      if (held) {
        if (time-since > 90 || on(right) && right.classList.contains('g-release')) {
          wait(30); up('bite'); held = false; wait(6); log.push('release')
        }
        continue
      }
      if (on(look)) {
        const x = parseFloat(look.style.left), dx = parseFloat(look.style['--reach']) * +look.style['--x']
        wait(30); pointer('pointerdown', 3, document.body, x-dx, 170)
        for (let j=1;j<=8;j++) { pointer('pointermove',3,document.body,x-dx+j*dx/4,170); frame() }
        pointer('pointerup',3); log.push('look'); continue
      }
      if (on(right)) {
        const act = right.className.match(/r-(\w+)/)?.[1], hold = right.classList.contains('g-hold')
        wait(30)
        if (!misses) { tap('bite'); misses++; log.push('wrong') }
        else if (hold) {
          down(act); held = true; since = time; log.push('hold')
          if (misses === 2) { wait(6); up(act); held = false; misses++; wait(9) }
        } else { tap(act); log.push(act) }
        continue
      }
      if (on(left) || on(arrow)) {
        const angle = parseFloat(arrow.style.transform?.slice(7)) * Math.PI/180
        const x = on(left) ? +left.style['--x'] : Math.sin(angle)
        const y = on(left) ? +left.style['--y'] : -Math.cos(angle)
        wait(30)
        const sign = ++moves === n%5+2 ? -1 : 1
        if (sign < 0) misses++
        pointer('pointerdown',1,document.body,155,285)
        pointer('pointermove',1,document.body,155+sign*x*49,285+sign*y*49)
        wait(10+n%3); pointer('pointerup',1); wait(4)
        log.push('move'); continue
      }
    }
    if (held) up('bite')
    const status = [n, g.mode, Math.round(g.clock)+'s', '誤操作'+misses, '合拍按鍵'+taps, g.save.tips.join(',')]
    console.log(...status)
    assert.equal(g.mode, 'result', JSON.stringify([g.step,g.coach.op,g.herd.honey,g.player.b.c,log.slice(-18)]))
    assert.ok(g.result.stars[0] && g.mission.id === 'b5' && misses >= 3)
    g.toTitle()
  }
  console.log(runs + '/' + runs + ' 守護蜜田慢反應通過')
}
