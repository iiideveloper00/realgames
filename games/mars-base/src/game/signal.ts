import { icon } from '../ui/icons'
import type { Game } from './game'

type Flags = Record<string, number>
// 三顆旋鈕各佔兩個位元。第二組向右連動，第三組向左連動。
const codes = [[1, 2, 3], [2, 1, 3], [3, 2, 1]]
const angle = (f: Flags, i: number) => (f.dials >> (2*i)) & 3
const match = (f: Flags, i: number) => angle(f,i) === codes[f.signal-1][i]
export function nextDial(f: Flags) {
  for (let j = 0; j < 3; j++) {
    const i = f.signal === 3 ? 2-j : j
    if (!match(f,i)) return i
  }
  return -1
}

export function turnDial(f: Flags, i: number, aligned?: () => void) {
  if (f.signalDone || !codes[f.signal-1] || !Number.isInteger(i) || i < 0 || i > 2) return false
  const spin = (k: number) => { f.dials = (f.dials & ~(3 << (2*k))) | (((angle(f,k)+1)%4) << (2*k)) }
  spin(i)
  if (f.signal === 2 && i < 2) spin(i+1)
  if (f.signal === 3 && i > 0) spin(i-1)
  if (nextDial(f) >= 0) return false
  if (f.signal === 3) return true
  aligned?.()
  f.signal++; f.dials = 0
  return false
}

const hand = icon('tap', 44)
export const signalBoard = `<button class="cx" aria-label="離開">${icon('x')}</button>
<div class="signalHead">${icon('dish',32)}<strong></strong><span></span></div>
<div class="dials">${[0,1,2].map(i => `<button data-dial="${i}" aria-label="轉動第${i+1}盤">
  <i class="notch"></i><i class="needle"></i><b>${icon('check',22)}</b><em>${hand}</em>
</button>${i < 2 ? '<i class="couple">'+icon('next',18)+'</i>' : ''}`).join('')}</div>`

export function signalPanel(g: Game, exit: () => void, finish: (done: (ok: boolean) => void) => void) {
  const h = g.hud, f = g.S.flags
  if (!codes[f.signal-1]) { f.signal = 1; f.dials = 0; g.checkpoint() }
  h.sheet(signalBoard, (el, close) => {
    el.dataset.stay = '1'
    const dials = [...el.querySelectorAll<HTMLButtonElement>('[data-dial]')]
    const head = el.querySelector('strong')!, row = el.querySelector('.dials')!
    const leave = el.querySelector<HTMLButtonElement>('.cx')!
    let busy = false, complete = false, assisted=false, idle=0
    const remind=()=>{
      if(!el.isConnected || complete || !dials[0].isConnected)return
      if(!busy && g.takeHelp('dial',++idle/4)){
        const i=nextDial(f)
        if(i>=0){assisted=true;idle=0;dials[i].click()}
      }
      g.after(250,remind,true)
    }
    if(g.helpOn)g.after(250,remind,true)
    // 由九點回到十二點仍然順時針走一格。
    const turns = dials.map((_,i) => angle(f,i))
    const draw = (reset = false) => {
      head.textContent = f.signal + ' / 3'
      row.setAttribute('data-stage', String(f.signal))
      const hint = nextDial(f)
      dials.forEach((b,i) => {
        b.style.setProperty('--target', codes[f.signal-1][i]*90+'deg')
        if (reset) turns[i] = 0
        else if (turns[i] % 4 !== angle(f,i)) turns[i]++
        b.style.setProperty('--dial', turns[i]*90+'deg')
        b.classList.toggle('aligned', match(f,i))
        b.classList.toggle('guide', i === hint)
      })
    }
    leave.onclick = () => { if (!busy && !h.shell && !h.background) { close(); exit() } }
    const commit = () => {
      if (busy || complete || h.shell || h.background || !el.isConnected) return
      busy = leave.disabled = true
      finish(ok => {
        busy = leave.disabled = false
        if (!ok) {
          head.textContent = '沒存到'
          row.innerHTML = `<button class="go" aria-label="再存一次">${icon('turn',32)}</button>`
          row.querySelector('button')!.onclick = commit
          return
        }
        complete = true
        head.textContent = '訊號接通'
        row.innerHTML = `${icon('dish',54)}${icon('next',24)}${icon('sci',42)}<strong>+3</strong>`
        leave.innerHTML = icon('check',32)
        row.innerHTML += '<button class="go" style="margin-left:12px;padding:0 12px">冰洞飛行</button>'
        row.querySelector('button')!.onclick = () => {
          if (!h.shell && !h.background && el.isConnected) { close(); exit(); g.openFlight() }
        }
        g.snd.big()
      })
    }
    dials.forEach((b,i) => {
      b.onclick = () => {
        if (busy || complete || h.shell || h.background || !el.isConnected) return
        if(nextDial(f)===i)idle=0
        const before = f.signal, last = f.dials
        row.classList.remove('reset')
        const win = turnDial(f,i,draw)
        if (before === f.signal) draw()
        if (win) {
          // 保留最後一次按下之前的可玩狀態，提交成功才替換。
          f.dials = last
          commit()
        } else {
          if (before !== f.signal) {
            if(!assisted)g.learn('dial'); g.snd.ok();assisted=false;idle=0
            // 立即存下一組，畫面先停在三個綠勾。離開再回來仍是可玩的盤面。
            busy = true
            g.after(450, () => {
              if (!el.isConnected) return
              row.classList.add('reset'); draw(true); busy = false
            }, true)
          } else g.snd.click()
          g.checkpoint()
        }
      }
    })
    draw()
  }, 'sheet signal')
}
