// 介面的陰影、圓角、漸層第一次畫到時，瀏覽器會在顯示卡行程裡現編著色器，一次停 90～260 毫秒，3D 畫面也跟著停。
// 所以在開場海報或黑幕底下，用幾乎透明的一層把每種樣子各畫一次：一次只加一樣、隔兩格，不會一口氣塞住。
import { lifeRing } from './hud.ts'
import { I } from './icons.ts'
import { Pipes } from './pipes.ts'
import { HAND } from './coach.ts'
import { pic, thumbOf } from './hub.ts'
import { MISSIONS } from '../missions.ts'
const ic = (k: string) => `<span class="ic">${I[k]}</span>`, ring = (v: number) => `<svg class="rg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="none" stroke="#7fd6a0" stroke-width="8" pathLength="100" stroke-dasharray="${v} 100"/></svg>`
const pin = (c: string, i: string, x: number) => `<div class="pin ${c}" style="--k:1.15;transform:translate(${x}px,150px)"><b>${I[i]}${/go|dot/.test(c) ? '' : lifeRing(c === 'hot' ? 0.2 : 0.6)}</b><i style="transform:rotate(1rad)"></i></div>`
const WORDS = '救出阿嬤橘貓平安滅了蓋住沒氣拉車鬆手兩戶受困走廊起火先開縫快出去退後別沖水屋頂地板將塌復燃水量拿鉤子搬幫浦按住閘門熱像放下開風機扣上破門破窗救人收隊✓½！0123456789／：'
export class HudWarm {
  private box: HTMLElement; private hud: HTMLElement; private q: (() => void)[]; private n = 0; private end = 3; done = false
  constructor(real: HTMLElement) {
    this.box = document.createElement('div'); this.box.className = 'hw'; this.box.setAttribute('aria-hidden', 'true'); const H = (this.hud = real.cloneNode(true) as HTMLElement); H.className = 'hud show'; const kids = [...H.querySelectorAll<HTMLElement>('.cross,.cry,.obj,.radio,.big,.count,.gauges,.a1,.a2,.spray,.fogb,.crb,.ticb,.pausebtn')]; for (const k of kids) k.style.display = 'none'; this.box.append(H); document.body.append(this.box)
    const g = (s: string) => H.querySelector<HTMLElement>(s)!, on = (s: string, d = '') => { g(s).style.display = d }, add = (h: string) => H.insertAdjacentHTML('beforeend', h), big = (c: string, h: string) => { const b = g('.big'); b.style.display = ''; b.className = 'big show ' + c; b.innerHTML = h }
    this.q = [
      () => add(`<div class="rescue ready edge"><svg class="beam"><path d="M340 280L360 120"/></svg><div class="steps"><i class="now">${I.carry}</i><i class="checked">${I.check}</i></div><div class="beacon24" style="transform:translate(220px,128px)"><b>${I.door}</b><i></i><small>12 m</small></div><button class="primary" style="transform:translate(100px,160px)">${I.straight}</button></div>`),
      () => {g('.rescue').classList.remove('edge'); add('<div class="rescue ready"><div class="halo" style="transform:translate(280px,150px)"></div></div>')},
      () => on('.cross'), () => on('.pausebtn'), () => on('.spray'), () => { on('.fogb'); on('.crb'); on('.ticb'); g('.ticb').classList.add('tg'); g('.fogb').classList.add('pop') }, () => on('.gauges', 'flex'), () => { for (const b of H.querySelectorAll<HTMLElement>('.gz .bar i')) b.style.transform = 'scaleX(.437)' },
      () => { on('.obj', 'flex'); g('.goal').innerHTML = I.heat + ring(40) }, () => { g('.vics').innerHTML = `<div class="vic seen">${I.person}${ring(60)}</div><div class="vic safe">${I.check}</div><div class="vic bonus">${I.paw}</div>` },
      () => { on('.radio'); g('.radio').classList.add('show'); g('.radio span').textContent = WORDS }, () => add(pin('', 'person', 200)), () => add(pin('off', 'person', 260) + pin('off main', 'paw', 92)), () => add(pin('hot', 'heat', 320)), () => add(pin('go off', 'out', 380)), () => add(pin('sel', 'door', 440)), () => add(pin('dot', 'dot', 500)),
      () => { on('.a1'); g('.a1 .t').textContent = '開門救人'; (g('.a1 u') as HTMLElement).style.transform = 'scaleX(.6)' }, () => { on('.a2'); g('.a2 .t').textContent = '開縫' }, () => { g('.a1').classList.add('glow'); g('.spray').classList.add('glow', 'on') }, () => H.classList.add('nudge'),
      ...['tap', 'hold', 'drag', 'sway', 'lift'].map((k) => () => { this.box.querySelector('.coach')?.remove(); this.box.insertAdjacentHTML('beforeend', `<div class="coach show ${k}" style="transform:translate(300px,200px);--dx:62px;--dy:-30px;--n:76px;--a:-.4rad"><div class="tk"></div><div class="ds"></div><div class="rg"></div><div class="hd">${HAND}</div></div>`) }), () => { this.box.querySelector('.coach')?.remove(); add(pin('go main', 'door', 560)) }, () => add(pin('off main', 'person', 620)), () => big('', WORDS), () => big('warn', '退後！'),
      () => add('<div class="stick on" style="transform:translate(150px,260px)"><i style="transform:translate(20px,-30px)"></i></div>'), () => g('.cross').classList.add('hit'), () => { on('.cry'); g('.cry').style.cssText = 'opacity:1;transform:rotate(.7rad)' }, () => { on('.count', 'block'); g('.count').textContent = '12' }, () => { g('.gz.heat').classList.add('low') },
      /* 已經畫好的圖層局部更新，走的是另一條路，也各來一次 */ ...[0.5, 0.3].map((l) => () => { for (const b of H.querySelectorAll<HTMLElement>('.pin b')) b.innerHTML = I.door + lifeRing(l); g('.goal').innerHTML = I.out + ring(l * 100); g('.radio span').textContent = '阿嬤還在裡面！'; (g('.a1 u') as HTMLElement).style.transform = `scaleX(${l})`; g('.count').textContent = String(l * 10); g('.a1 .t').textContent = '抱起'; g('.vics').innerHTML = `<div class="vic seen">${I.paw}${ring(l * 100)}</div>` }),
      () => { for (const e of H.querySelectorAll('.pin')) e.className = 'pin off go'; big('', '漂亮！'); add('<div style="position:absolute;left:20px;top:200px;width:30px;height:9px;background:#fff;will-change:transform"></div>') }, () => { for (const e of H.querySelectorAll('.pin')) e.className = 'pin'; g('.radio span').textContent = '好！'; g('.stick i').style.transform = 'translate(-11.3px,7.7px)' },
      () => this.box.insertAdjacentHTML('beforeend', `<div class="scr res show shade2"><div class="stars"><span class="y">${I.star}</span><span>${I.star}</span></div><div class="row cks"><span class="ck y">${ic('check')}12</span></div><div class="row"><button class="cta xl">${ic('truck')}</button><button class="ib dot">${ic('home')}</button></div></div>`),
      () => { this.box.querySelector('.res')?.remove(); this.box.insertAdjacentHTML('beforeend', `<div class="scr show shade2 halt"><button class="cont"><i>${I.play}</i></button><div class="row tl"><button class="ib hd2 hold">${ring(46)}${ic('again')}<em>按住</em></button><button class="ib">${ic('vol')}</button><button class="ib ask">${ic('ask')}</button></div></div>`) },
      () => {
        const p=new Pipes()
        this.box.insertAdjacentHTML('beforeend',`<div class="scr show pipeRoom">${p.html()}</div>`)
        p.el=this.box.querySelector<HTMLElement>('.pipeRoom')!
        p.turn(0)
      },
      () => this.box.querySelector('.pipeRoom')?.remove(),
      /* 日曆、任務的圖卡 */ () => { this.box.querySelector('.halt')?.remove(); this.box.insertAdjacentHTML('beforeend', `<div class="scr show shade2"><div class="row head"><button class="ib">${ic('back')}</button></div><div class="board"></div></div>`) },
      ...[['', 0], [' now', 0], ['', 1]].map(([c, d]) => () => this.box.querySelector('.board')!.insertAdjacentHTML('beforeend', `<button class="pc${c}" ${d ? 'disabled' : ''} ${pic(thumbOf(MISSIONS[0]))}><b>12</b><span class="mk">${ic('wind')}</span><span class="st">${d ? ic('lock') : `<span class="y">${I.star}</span><span>${I.star}</span>`}</span></button>`)),
    ] }
  /** 每格叫一次；做完回傳 true */
  step(fast = false) { if (this.done) return true; if (this.n++ & 1 && !fast) return false; const f = this.q.shift(); if (f) { f(); return false } if (this.end-- > 0) return false; this.box.remove(); return (this.done = true) }
}
