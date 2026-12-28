// node tools/sim.mjs --slow=10。只從畫面節點決定觸控，看到提示一秒後才動。
import { touchPad } from './regression.mjs'
import assert from 'node:assert/strict'
export async function slow(g, api, runs) {
  const q = s => document.querySelector(s), { pointer } = api
  const left = q('.gl'), right = q('.gr'), look = q('.gk'), arrow = q('.stick b')
  const on = el => el.classList.contains('on') && !el.classList.contains('yay')
  let time = 0, misses = 0, replay = false, offered = false
  const dt = 1/30, frame = () => {
    const before = g.coach.wrong
    time++; g.frame(dt,dt)
    if (g.coach.wrong > before) misses += g.coach.wrong - before
    replay ||= g.coach.replayed
    offered ||= g.coach.offered
  }
  const wait = n => { for (let j=0; j<n; j++) frame() }
  const button = touchPad(g,api)
  const down = k => button('pointerdown', k)
  const up = k => button('pointerup', k)
  const tap = k => { down(k); wait(2); up(k) }
  for (let n=1; n<=runs; n++) {
    g.newGame()
    Object.assign(g.save, { mission:4, ch2:3, ch3:4, chap:2, tips:[] })
    await g.start(g.next)
    const log = []
    time = misses = 0; replay = offered = false
    let since = 0, tapped = false, early = false, reversed = false, taps = 0, moves = 0, held = false, pendingBeat = [], lastBeat = false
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
        if (!g.input.enabled || !on(right)) continue // 反應這一秒內可能已結算或換步驟
        if (!tapped) { tap('bite'); tapped = true; log.push('wrong') }
        else if (hold) {
          down(act); held = true; since = time; log.push('hold')
          if (!early) {
            wait(6)
            const {wrong, replayed, retry} = g.coach, honey = g.herd.honey
            up(act)
            assert.equal(g.coach.wrong, wrong+1)
            assert.equal(g.herd.honey, honey)
            assert.equal(g.coach.replayed, replayed)
            misses++; held = false; early = true; wait(9)
            if (retry+1>=2) assert.ok(g.coach.replayed)
          }
        } else { tap(act); log.push(act) }
        continue
      }
      if (on(left) || on(arrow)) {
        const angle = parseFloat(arrow.style.transform?.slice(7)) * Math.PI/180
        const x = on(left) ? +left.style['--x'] : Math.sin(angle)
        const y = on(left) ? +left.style['--y'] : -Math.cos(angle)
        wait(30)
        const sign = on(left) && ++moves === 1 ? -1 : 1
        const before = misses
        pointer('pointerdown',1,document.body,155,285)
        pointer('pointermove',1,document.body,155+sign*x*49,285+sign*y*49)
        if (sign < 0) {
          for (let j=0;j<105 && !reversed;j++) {
            if (j%4===0 && on(left)) pointer('pointermove',1,document.body,155-left.style['--x']*49,285-left.style['--y']*49)
            frame()
            reversed = misses>=before+2 && g.coach.replayed
          }
        } else wait(10+n%3)
        pointer('pointerup',1); wait(4)
        log.push('move'); continue
      }
    }
    if (held) up('bite')
    const status = [n, g.mode, Math.round(g.clock)+'s', '判錯'+misses, '重播'+replay, '反向重播'+reversed, '協助鍵'+offered, '合拍按鍵'+taps, g.save.tips.join(',')]
    console.log(...status)
    assert.equal(g.mode, 'result', JSON.stringify([g.step,g.coach.op,g.herd.honey,g.player.b.c,log.slice(-18)]))
    assert.ok(g.result.stars[0] && g.mission.id === 'b5' && early && misses >= 3 && replay && reversed)
    g.toTitle()
  }
  console.log(runs + '/' + runs + ' 守護蜜田慢反應通過')
}

// 每局 25 次觸控，15 次正確。只讀手指位置，錯時按另一顆鍵。
export async function weave(g,api,runs) {
  const dt = 1/30, wait = frames => { for(let j=0;j<frames;j++) g.frame(dt,dt) }
  const hand = document.querySelector('.gr'), press = touchPad(g,api)
  for (let n=0;n<runs;n++) {
    g.newGame()
    const old = {...g.save, mission:4,ch2:3,chap:2,ch3:5}
    old.stars=old.stars.slice(0,13); old.stars[12]=3
    old.best=old.best.slice(0,13); old.best[12]=231
    g.save=api.migrate(old)
    assert.equal(g.save.stars[13],0)
    await g.start(g.entry)
    const wrong = new Set()
    while (wrong.size<10) wrong.add(Math.floor(Math.random()*24))
    for (let i=0;i<25;i++) {
      let delay=0
      while (!hand.classList.contains('on') && delay++<120) wait(1)
      assert.ok(hand.classList.contains('on') && hand.classList.contains('g-bite'))
      const key = hand.className.match(/r-(bite|rally)/)[1]
      wait(36)
      const before=g.step, k=wrong.has(i) ? (key==='rally'?'bite':'rally') : key
      press('pointerdown',k); wait(1); press('pointerup',k); wait(1)
      if (wrong.has(i)) assert.equal(g.step,before)
      else assert.equal(g.wave,before+1)
      if (i===11) {
        g.pause()
        const s=api.load(), stage=g.step, raft=g.pot.raft
        assert.equal(s.snap.step,stage)
        g.toTitle(); g.save=s; await g.start(g.entry,s.snap)
        assert.equal(g.step,stage); assert.equal(g.pot.raft,raft)
      }
    }
    const locked=g.clock
    assert.ok(g.hud.value.includes('class="dots"') && (g.hud.value.match(/class="on"/g)??[]).length===3)
    if(n%2) {
      g.pause()
      const mid=api.load().snap
      assert.equal(mid.wave,15)
      g.toTitle(); await g.start(mid.run,mid)
    }
    wait(180)
    const s=api.load()
    assert.deepEqual(g.result.stars,[true,true,false])
    assert.equal(g.result.time,locked)
    assert.equal(s.best[13],locked)
    assert.equal(g.mode,'result')
    assert.ok(s.ch3===6 && s.stars[13]===2 && s.best[13]>0 && !s.snap && s.stars[12]===3 && s.best[12]===231)
    assert.ok(s.tips.includes('k:weave') && g.hurts===10)
    console.log('PASS',n+1,g.result.name,g.result.time.toFixed(1)+'s', '15/25')
    if(n===0) {
      for (const [time,fast,gain] of [[60.001,false,0],[60,true,1],[59,true,0],[30,true,0]]) {
        await g.start({kind:'story',ch:2,i:5})
        const before=g.colony.workers+g.save.food/3
        wait(3)
        for(let j=0;j<15;j++){
          const key=g.coach.lit
          if (j===14) g.clock=time-dt
          press('pointerdown',key); press('pointerup',key); wait(1)
        }
        wait(180)
        assert.equal(g.mode,'result')
        assert.equal(g.result.time,time)
        assert.deepEqual(g.result.stars,[true,fast,true])
        assert.equal(g.colony.workers+g.save.food/3-before,gain)
        assert.equal(api.load().best[13],Math.min(locked,time))
      }
    }
    g.toTitle()
  }
  console.log(runs+'/'+runs+' 花瓣拼橋慢反應通過')
}
