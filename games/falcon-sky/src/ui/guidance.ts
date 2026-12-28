import { PerspectiveCamera, Vector3 } from 'three'
import { clamp } from '../core/math'
import { VIEW } from '../core/view'
import type { Cruise } from '../game/cruise'
import { MISSIONS } from '../game/missions'
import type { Hud, Btn } from './hud'
import { I } from './icons'

type Start = (i: number, resume: boolean) => void
export function playButton(i: number, start: Start): Btn {
  return { t:'玩', icon:'wSharp', go:() => start(i, true) }
}
export function resultButtons(i: number, start: Start, daily: () => void, home: () => void): Btn[] {
  const next = MISSIONS[i + 1]
  return [next ? { t:next.name, main:true, icon:'wSharp', go:() => start(i + 1, true) }
    : { t:'今日飛行', main:true, icon:'day', go:daily }, { t:'回標題', icon:'home', go:home }]
}
const point = new Vector3()
type Screen = typeof VIEW
export function layout(v: Screen, swap: boolean) {
  const { w, h, top, left, right, bottom } = v
  const d = clamp(.27 * h, 100, 116)
  return { play: [left + Math.max(36, w * .06), h * .5 - 48, 180, 96],
    menu: [w - right - 76, top + 20, 56, 56], portal: [left + 20, top + 20, 56, 56],
    steps: [w / 2 - 76, top + 20, 152, 44],
    button: [swap ? left + 36 : w - right - 26 - d, h - bottom - 24 - d, d, d],
    stick: [w * (swap ? .79 : .21) - 52, h * .7 - 52, 104, 104] }
}
export function project(c: Cruise, cam: PerspectiveCamera, v: Screen, nest = false) {
  const { w, h, top, bottom, left, right } = v
  const q = point.copy(c.target.p).project(cam)
  const behind = q.z > 1 || q.z < -1
  const x = nest ? w * .45 : w * (.5 + (behind ? -.5 : .5) * q.x)
  const y = nest ? h * .56 : h * (.5 + (behind ? .5 : -.5) * q.y)
  const off = !nest && (behind || x < 0 || x > w || y < 0 || y > h)
  const ang = Math.atan2(x - w / 2, h / 2 - y)
  const player = point.copy(c.s.falcon.pos).project(cam)
  const gap = nest ? 0 : player.z < -1 || player.z > 1 ? Infinity
    : Math.hypot(x - w * (1 + player.x) / 2, y - h * (1 - player.y) / 2)
  const close = !off && gap < 80
  const radius = nest ? h * .14 : Math.min(29 + (1 - c.travel) * 16, Math.max(25, y - top - 78))
  // 尾巴指向光圈上緣。矮螢幕或巢邊把整組移到側上方，數字仍在圖示下方。
  const side = nest ? -1 : c.side || (x > w / 2 + 2 ? -1 : 1)
  const beside = nest || close || c.bird || c.s.airCatch || y - radius - 65 < top + 128
  let mx = beside ? x + side * Math.max(108, h * .28 + 24) : x
  let my = beside ? y - 61 : y - radius - 65
  if (off) {
    const t = Math.min((w / 2 - 63) / Math.max(.001, Math.abs(Math.sin(ang))), (h / 2 - 64) / Math.max(.001, Math.abs(Math.cos(ang))))
    mx = w / 2 + t * Math.sin(ang); my = h / 2 - t * Math.cos(ang)
  }
  mx = clamp(mx, left + 65, w - right - 65)
  my = clamp(my, top + (off ? 58 : 72), h - bottom - 65)
  if (my < top + 96 && Math.abs(mx - w / 2) < 106)
    mx = w / 2 + (mx < w / 2 ? -110 : 110)
  if (my < top + 112 && mx > w - right - 116) my = top + 118
  if (mx < left + 155 || mx > w - right - 155) my = Math.min(my, h - bottom - 181)
  return { x: mx, y: my, off, ang, tx: x, ty: y, close, radius }
}

export function flightPath(c: Cruise, cam: PerspectiveCamera, v: Screen, m: ReturnType<typeof project>, nest: boolean) {
  // 螢幕上的光帶取自實際航線，與投影共用相機，離開視野則引到箭頭。
  let line = ''
  if (nest) return ''
  if (!m.off && c.preview <= .5) for (let i = 1; i <= 15; i++) {
    const p = c.point((i / 15) ** 2, point).project(cam)
    if (p.z < -1 || p.z > 1 || Math.abs(p.x) > 1.2 || Math.abs(p.y) > 1.3) continue
    if (Math.hypot((1 + p.x) * v.w / 2 - m.tx, (1 - p.y) * v.h / 2 - m.ty) < m.radius) break
    line += (line ? 'L' : 'M') + Math.round((1 + p.x) * v.w / 2) + ' ' + Math.round((1 - p.y) * v.h / 2)
  }
  if (line.length < 14) line = `M${v.w * .5} ${v.h * .8}Q${v.w * .46} ${v.h * .62} ${m.off ? m.x : m.tx} ${m.off ? m.y : m.ty + m.radius}`
  else line += 'L' + Math.round(m.tx) + ' ' + Math.round(m.ty + m.radius)
  return line
}
export function hitTarget(m: ReturnType<typeof project> | undefined, x: number, y: number) {
  return !!m && (Math.hypot(x - m.x, y - m.y) < 46 || !m.off && Math.hypot(x - m.tx, y - m.ty) < 54)
}
const steps: Record<string, string> = { home: 'nest', land: 'perch', dive: 'prey', seek: 'prey', stoop: 'prey', talon: 'flip', slit: 'roll', openSea: 'sun', soarHome: 'mate', reach: 'thermal', lead: 'sun', join: 'mate', drop: 'drop', watch: 'family', lift: 'up', herd: 'swarm', chase: 'sprint', eagle: 'eagle', split: 'swarm', pass: 'mate', crosswind: 'quill' }
const labels: Record<string, string> = { tuck: '俯衝', family: '餵食', brake: '降落', up: '離開氣流', quill: '撿羽毛', roll: '側翻', flip: '翻身接食', sprint: '衝刺', drop: '放手', prey: '接住', eagle: '趕走金鵰', swarm: '趕鳥' }
const icon = (k: string) => k === 'family' ? I.chicks : I[k as keyof typeof I] ?? I.prey
// 同一組最多三格，合併自動接住、盤旋與滑翔，避免顯示不存在的手勢。
export function track(c: Cruise) {
  const s = c.s
  if (!s.mi) return { row:['prey','nest','family'], active:c.nearNest ? 2 : s.step === 1 ? 0 : 1 }
  if (s.mission.catchRun) return { row:['prey','mate',c.nearNest ? 'family' : 'nest'],
    active:c.target.kind === 'mate' ? 1 : s.cur.id === 'talon' ? 0 : 2 }
  if (s.sea) return { row:['quill','roll','sun'], active:s.sea.out ? 2 : c.ready || c.firing ? 1 : 0 }
  if (s.mission.wings) return { row:['thermal','up','perch'], active:s.cur.id === 'land' ? 2 : s.ring.on ? 1 : 0 }
  const row: string[] = []
  let active = 0
  for (const [i,{id}] of s.mission.steps.entries()) {
    if (['ring','sail','pick','gather','break'].includes(id) && i !== s.step) continue
    const kind = i === s.step ? c.nearNest ? (s.held ? 'family' : 'perch') : s.ring.on ? 'up' : c.target.kind
      : id === 'seek' && s.mi === 1 ? 'quill' : id === 'seek' && s.mi === 2 ? 'thermal' : steps[id] ?? 'up'
    if (row.includes(kind)) {
      if (i === s.step) row.splice(row.indexOf(kind))
      else continue
    }
    if (i === s.step) active = row.length
    row.push(kind)
    if (id === 'home' && i >= s.step && !c.nearNest && row.length < 3) {
      const arrival = s.mission.steps[i].carry ? 'family' : 'perch'
      if (!row.includes(arrival)) row.push(arrival)
    }
  }
  const start = Math.min(active, Math.max(0, row.length - 3))
  return { row:row.slice(start, start + 3), active:active - start }
}
export class Guidance {
  private route: SVGPathElement
  private tail: SVGPathElement
  private group: HTMLElement
  private plot: HTMLElement
  private key = ''
  private mode = ''
  private objective = ''
  private last?: ReturnType<typeof project>
  constructor(private hud: Hud) {
    const root = document.getElementById('hud')!
    root.classList.add('guided')
    root.insertAdjacentHTML('afterbegin', `<svg class="stream"><defs><path id="route"/></defs><use href="#route"/><use class="dots" href="#route"/><path class="tail"/></svg><div id="track"></div><div id="halo"></div>`)
    this.route = root.querySelector('.stream path')!
    this.tail = root.querySelector('.tail')!
    this.group = root.querySelector('#track')!
    this.plot = root.querySelector('#halo')!
  }
  hit(x: number, y: number) {
    return hitTarget(this.last, x, y)
  }
  check(first: boolean) {
    if (first) {
      const stars = document.createElement('div')
      stars.className = 'burst'
      stars.textContent = '✦'
      this.group.after(stars)
      stars.addEventListener('animationend', () => stars.remove(), { once:true })
    }
    const current = this.group.querySelector('.now')
    if (current) { current.className = 'done'; current.insertAdjacentHTML('beforeend', I.check) }
    this.key = ''
  }
  draw(c: Cruise, cam: PerspectiveCamera, intro: boolean) {
    const s = c.s, hud = this.hud, b = hud.tuck, root = b.parentElement!
    const nest = intro || c.showingNest, m = this.last = project(c, cam, VIEW, nest)
    const ready = !intro && c.ready, mode = ready ? c.action : ''
    const swap = !!s.save.cnt.swap
    const k = [s.mi, s.step, c.nearNest, s.ring.on, ready || c.firing, c.target.kind, s.mission.name, VIEW.w, VIEW.h, swap, intro].join('/')
    if (this.key !== k) {
      this.key = k
      const { row, active } = track(c)
      this.objective = row[active]
      this.group.innerHTML = row.map((t,n) => `<i class="${n === active ? 'now' : n < active ? 'done' : ''}">${icon(t)}${n < active ? I.check : ''}</i>`).join('')
      const [x,y,d] = layout(VIEW, swap).button
      Object.assign(b.style, { left: x+'px', top: y+'px', width: d+'px', height: d+'px' })
      root.classList.toggle('hungry', intro)
    }
    root.classList.toggle('solo', !c.stick || intro)
    if (this.mode !== mode) {
      this.mode = mode
      b.dataset.action = mode
      if (mode) {
        b.innerHTML = icon(mode) + `<span>${I.finger}</span>`
        b.setAttribute('aria-label', labels[mode] ?? mode)
        b.animate([{ transform:'scale(.74)' }, { transform:'scale(1.08)' }, { transform:'none' }], 240)
      }
    }
    b.classList.toggle('showHand', c.demo)
    root.classList.toggle('correcting', c.returning)
    root.classList.toggle('waiting', c.demo)
    const kind = this.objective
    hud.marker(m, kind === 'family' ? 'chicks' : kind as keyof typeof I, 0, intro || nest ? 0 : Math.max(1, Math.round(c.distance)))
    const mark = document.getElementById('mark')!
    mark.classList.toggle('close', m.close)
    this.plot.style.display = m.off || nest ? 'none' : ''
    this.plot.style.transform = `translate(${m.tx}px,${m.ty}px) scale(${m.radius / 30})`
    const dx = Math.sign(m.tx - m.x), x = Math.round(m.tx), y = Math.round(m.ty - m.radius - 7)
    const a = Math.round(m.x + dx * (m.close ? 19 : 26)), b0 = Math.round(m.y + (dx ? 0 : 46))
    this.tail.setAttribute('d', m.off ? '' : `M${a} ${b0}Q${x} ${b0} ${x} ${y}m-5 -6l5 6 5 -6`)
    this.tail.style.opacity = m.close ? '.55' : '1'
    this.plot.classList.toggle('lit', ready)
    this.plot.classList.toggle('faint', m.close)
    this.route.setAttribute('d', flightPath(c, cam, VIEW, m, nest))
    hud.stick.classList.toggle('guideSide', !!c.side && !c.firing && !ready)
    if (c.side) hud.stick.style.setProperty('--side', String(c.side))
  }
}
