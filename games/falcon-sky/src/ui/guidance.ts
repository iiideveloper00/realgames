import { PerspectiveCamera, Vector3 } from 'three'
import { clamp, damp, smooth } from '../core/math'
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
  return [next ? { t:'下一關', main:true, icon:'wSharp', go:() => start(i + 1, true) }
    : { t:'今日飛行', main:true, icon:'day', go:daily }, { t:'回標題', icon:'home', go:home },
    { t:'重玩', icon:'retry', go:() => start(i, false) }]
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
  const limit = top + 20 + 44 + 12
  // 海蝕門會先停在操作點，鏡頭才完成推近。預留推近後的高度，箭頭才不會壓進光圈。
  const anchor = c.s.sea ? Math.min(y, h * .395) : y
  const radius = c.festival ? clamp(h*.078,25,42) : nest ? h * .14 : Math.min(29 + (1 - c.travel) * 16, Math.max(25, anchor - limit - 58))
  // 上方放不下整枚標記時，保留箭頭，把圖示與距離移到進度旁。
  const wing = c.bird || c.s.airCatch ? Math.min(.27 * h, .85 * h / cam.position.distanceTo(c.target.p)) : 0
  const clearance = nest ? .17 * h : Math.max(radius, wing)
  let mx = x, my = anchor - clearance - 4
  if (off) {
    const t = Math.min((w / 2 - 63) / Math.max(.001, Math.abs(Math.sin(ang))), (h / 2 - 64) / Math.max(.001, Math.abs(Math.cos(ang))))
    mx = clamp(w / 2 + t * Math.sin(ang), left + 65, w - right - 65)
    my = clamp(h / 2 - t * Math.cos(ang), top + 58, h - bottom - 65)
    if (Math.abs(mx - w / 2) < 106 || mx > w - right - 116) my = Math.max(my, limit + 44)
    if (mx < left + 155 || mx > w - right - 155) my = Math.min(my, h - bottom - 181)
  } else {
    if (!nest && player.z >= -1 && player.z <= 1 && Math.abs(x - w * (1 + player.x) / 2) < .28 * h + 22)
      my = Math.min(my, h * (1 - player.y) / 2 - .09 * h - 4)
    my = Math.max(limit + 12, my)
  }
  const p = c.s.falcon.pos
  return { x: mx, y: my, off, ang, tx: x, ty: y, close, radius, limit, small: !off && my < limit + 52,
    step: c.s.step, kind: nest ? 'nearNest' : c.target.kind, px: p.x, py: p.y, pz: p.z }
}
type Mark = ReturnType<typeof project>
export function settle(m: Mark, prev: Mark | undefined, dt: number) {
  if (!prev || m.off || prev.off || m.step !== prev.step || m.kind !== prev.kind || !dt) return m
  // 停在操作點時忽略拍翅和鏡頭微震，不能讓提示自己飄走。
  if (m.px === prev.px && m.py === prev.py && m.pz === prev.pz) {
    m.x = prev.x; m.y = prev.y; m.small = prev.small
  } else {
    const y = damp(prev.y, m.y, 24, dt)
    if (Math.abs(y - m.y) > .25) m.y = Math.max(m.limit + 12, Math.min(y, m.ty - m.radius))
    m.small = m.small || m.y < m.limit + 52 + (prev.small ? 2 : 0)
  }
  return m
}

export function flightPath(c: Cruise, cam: PerspectiveCamera, v: Screen, m: Mark, nest: boolean, line: number[] = []) {
  // 航線投影為折線，畫面只搬動預先建立的光點，不重建 SVG 路徑。
  line.length = 0
  if (nest) return line
  if (!m.off && c.preview <= .5) for (let i = 1; i <= 15; i++) {
    const p = c.point((i / 15) ** 2, point).project(cam)
    if (p.z < -1 || p.z > 1 || Math.abs(p.x) > 1.2 || Math.abs(p.y) > 1.3) continue
    const x = (1 + p.x) * v.w / 2, y = (1 - p.y) * v.h / 2
    if (Math.hypot(x - m.tx, y - m.ty) < m.radius) break
    line.push(x, y)
  }
  const x = m.off ? m.x : m.tx, y = m.off ? m.y : m.ty + m.radius
  if (line.length < 4) {
    line.length = 0
    for (let i = 0; i < 8; i++) {
      const t = i / 8, u = 1 - t
      line.push(v.w * u * (.5 * u + .92 * t) + x * t * t, v.h * u * (.8 * u + 1.24 * t) + y * t * t)
    }
  }
  line.push(x, y)
  return line
}
export function guideVisible(c: Cruise, transition: boolean) {
  const s = c.s
  return !transition && s.phase === 'fly' && !c.firing && s.freeze <= 0 && (!c.showingNest || c.nearNest)
}
export function hitTarget(m: ReturnType<typeof project> | undefined, x: number, y: number) {
  return !!m && (m.small && Math.hypot(x - VIEW.w / 2 - 116, y - VIEW.top - 42) < 36 || Math.hypot(x - m.x, y - m.y + (m.off || m.small ? 0 : 26)) < 46 || !m.off && Math.hypot(x - m.tx, y - m.ty) < 54)
}
const steps: Record<string, string> = { home: 'nest', land: 'perch', dive: 'prey', seek: 'prey', stoop: 'prey', talon: 'flip', slit: 'roll', openSea: 'sun', soarHome: 'mate', reach: 'thermal', lead: 'sun', join: 'mate', drop: 'drop', watch: 'family', lift: 'up', herd: 'swarm', chase: 'sprint', eagle: 'eagle', split: 'swarm', pass: 'mate', crosswind: 'quill' }
const labels: Record<string, string> = { tuck: '俯衝', family: '餵食', brake: '降落', up: '離開氣流', quill: '撿羽毛', roll: '側翻', flip: '翻身接食', sprint: '衝刺', drop: '放手', prey: '接住', eagle: '趕走金鵰', swarm: '趕鳥' }
export const icon = (k: string) => k === 'ascend' ? I.up : k === 'family' ? I.chicks : I[k as keyof typeof I] ?? I.prey
// 同一組最多三格，合併自動接住、盤旋與滑翔，避免顯示不存在的手勢。
export function track(c: Cruise) {
  const s = c.s
  if (c.festival) return { row:['balloon','kick',c.festival.windy ? 'family' : 'sun'],
    active:c.festival.final ? 2 : +c.festival.kick }
  if (c.storm) return { row:['family',c.action === 'wave' ? 'wave' : 'shield','beacon'], active:s.step === 0 ? 0 : c.target.kind === 'beacon' ? 2 : 1 }
  if (!s.mi) return { row:['prey','nest',s.cur.carry || s.step === 1 ? 'family' : 'perch'], active:c.nearNest ? 2 : s.step === 1 ? 0 : 1 }
  if (s.mission.catchRun) return { row:['prey','mate',c.nearNest ? 'family' : 'nest'],
    active:c.target.kind === 'mate' ? 1 : s.cur.id === 'talon' ? 0 : 2 }
  if (s.sea) return { row:['slit','roll','sun'], active:s.sea.out ? 2 : c.firing ? 1 : 0 }
  if (s.mi === 11) return { row:['light','swarm','sun'], active:c.target.kind === 'sun' ? 2 : c.firing ? 1 : 0 }
  if (s.mission.wings) return { row:['thermal','up','beacon'], active:s.cur.id === 'land' ? 2 : c.firing ? 1 : 0 }
  const row: string[] = []
  let active = 0
  for (const [i,{id}] of s.mission.steps.entries()) {
    if (['ring','sail','pick','gather','break'].includes(id) && i !== s.step) continue
    const kind = i === s.step ? c.nearNest ? (s.held ? 'family' : 'perch') : c.target.kind
      : id === 'seek' && s.mi === 1 ? 'quill' : id === 'seek' && s.mi === 2 ? 'thermal' : id === 'land' ? (s.mission.home?.k === 'light' ? 'beacon' : s.mission.home?.k === 'ledge' ? 'ledge' : 'perch')
      : id === 'chase' ? 'prey' : id === 'lift' || id === 'drop' ? 'family' : steps[id] ?? 'up'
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
  private dots: HTMLElement[]
  private line: number[] = []
  private flow = 0
  private used = 0
  private viewport = ''
  private distance = 0
  private refresh = 0
  private glow: HTMLElement
  private group: HTMLElement
  private plot: HTMLElement
  private key = ''
  private mode = ''
  private objective = ''
  private last?: ReturnType<typeof project>
  constructor(private hud: Hud) {
    const root = document.getElementById('hud')!
    root.classList.add('guided', 'noTarget')
    root.insertAdjacentHTML('afterbegin', `<div class="stream">${'<i></i>'.repeat(64)}</div><div id="track"></div><div id="halo"></div><div class="preyGlow"></div>`)
    this.dots = Array.from(root.querySelectorAll<HTMLElement>('.stream i'))
    this.glow = root.querySelector('.preyGlow')!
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
  hide() {
    if (!this.last) return
    this.last = undefined
    this.group.parentElement!.classList.add('noTarget')
  }
  private stream(line: number[], dt: number, fast: boolean) {
    this.flow = (this.flow + dt * (fast ? 2 : 1) * 34 / .7) % 17
    let offset = this.flow, n = 0
    for (let i = 2; i < line.length; i += 2) {
      const x = line[i - 2], y = line[i - 1], dx = line[i] - x, dy = line[i + 1] - y
      const len = Math.hypot(dx, dy)
      for (; offset < len && n < this.dots.length; offset += 17) {
        const style = this.dots[n++].style
        style.transform = `translate(${x + dx * offset / len}px,${y + dy * offset / len}px)`
        if (n > this.used) style.opacity = '1'
      }
      offset -= len
    }
    for (let i = n; i < this.used; i++) this.dots[i].style.opacity = '0'
    this.used = n
  }
  draw(c: Cruise, cam: PerspectiveCamera, intro: boolean, dt: number) {
    const s = c.s, hud = this.hud, b = hud.tuck, root = b.parentElement!
    const nest = c.showingNest
    const ready = !intro && c.ready, mode = !intro && !c.firing && !c.showingNest || ready ? c.action : ''
    const swap = !!s.save.cnt.swap
    const k = [s.mi, s.step, c.nearNest, s.ring.on, ready, c.firing, c.target.kind, s.mission.name, intro].join('/')
    if (this.key !== k) {
      this.key = k
      root.classList.toggle('stormFlight', !!c.storm || !!c.festival)
      b.classList.toggle('waiting', !ready)
      const { row, active } = track(c)
      this.objective = row[active]
      this.group.innerHTML = row.map((t,n) => `<i class="${n === active ? 'now' : n < active ? 'done' : ''}">${icon(t)}${n < active ? I.check : ''}</i>`).join('')
      const id = s.cur.id
      if (c.storm && active === 1) {
        const n = c.storm.passed
        this.group.querySelector('.now')!.insertAdjacentHTML('beforeend', '<b>'+'●'.repeat(n)+'○'.repeat(3-n)+'</b>')
      } else {
        const all = s.mission.steps
        const count = all.filter(q => q.id === id).length
        if (count > 1) {
          const index = all.slice(0, s.step + 1).filter(q => q.id === id).length
          this.group.insertAdjacentHTML('beforeend', '<b class="count">'+index+'/'+count+'</b>')
        }
      }
    }
    const viewport = [VIEW.w, VIEW.h, VIEW.top, VIEW.bottom, VIEW.left, VIEW.right, swap].join('/')
    if (this.viewport !== viewport) {
      this.viewport = viewport
      this.hide()
      const [x,y,d] = layout(VIEW, swap).button
      Object.assign(b.style, { left: x+'px', top: y+'px', width: d+'px', height: d+'px' })
    }
    root.classList.toggle('solo', !c.stick || intro)
    if (this.mode !== mode) {
      this.mode = mode
      b.dataset.action = mode
      if (mode) {
        b.innerHTML = icon(mode) + `<span>${I.finger}</span>`
        b.setAttribute('aria-label', c.storm || c.festival ? s.cur.text : labels[mode] ?? mode)
        b.animate([{ transform:'scale(.74)' }, { transform:'scale(1.08)' }, { transform:'none' }], 240)
      }
    }
    b.classList.toggle('rebound', !!(ready && c.festival?.perfect))
    b.classList.toggle('showHand', c.demo)
    root.classList.toggle('correcting', c.returning)
    const side = c.side || c.stormHint
    hud.stick.classList.toggle('guideSide', !!side && !c.firing && !ready)
    if (side && hud.stick.style.getPropertyValue('--side') !== String(side)) hud.stick.style.setProperty('--side', String(side))
    if (!guideVisible(c, intro)) { this.hide(); return }
    if (!this.last) root.classList.remove('noTarget')
    const m = settle(project(c, cam, VIEW, nest), this.last, dt)
    if (!this.last || this.last.step !== m.step || this.last.kind !== m.kind || (this.refresh -= dt) <= 0) {
      this.distance = nest ? 0 : Math.max(1, Math.round(c.distance))
      this.refresh = .1
    }
    this.last = m
    const kind = this.objective
    hud.marker(m, kind === 'family' ? 'chicks' : kind as keyof typeof I, 0, this.distance)
    const mark = document.getElementById('mark')!
    mark.classList.toggle('small', m.small)
    if (m.small) {
      mark.style.setProperty('--badgeX', (VIEW.w / 2 + 116 - m.x) + 'px')
      mark.style.setProperty('--badgeY', (VIEW.top + 68 - m.y) + 'px')
    }
    const show = !m.off && !nest
    this.plot.style.opacity = show ? m.close ? '.37' : '1' : '0'
    this.plot.style.transform = `translate(${m.tx}px,${m.ty}px) scale(${m.radius / 30})`
    this.plot.classList.toggle('lit', ready)
    const glow = show && c.bird?.k === 'pigeon' ? smooth(5, 10, cam.position.distanceTo(c.target.p)) : 0
    this.glow.style.opacity = String(glow)
    if (glow) this.glow.style.transform = `translate(${m.tx}px,${m.ty}px)`
    this.stream(flightPath(c, cam, VIEW, m, nest, this.line), dt, c.returning)
  }
}
