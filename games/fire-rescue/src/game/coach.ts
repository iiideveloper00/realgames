// 操作教學：一隻會動的手，放在那個操作真正的位置上示範。一次只教一個；玩家自己做對了（方向對、按夠久、放手時機對）才算學會。
// 學會以後，停住五秒不動，「現在該做的那個」會再示範一次；連錯兩次就當作還不會，重教。暫停選單的「？」可以從頭再看一遍。
// 還沒學會的動作，遊戲不替他做：自動帶路、自動開門、自動瞄準都先問 knows()。
// 每一步都有出口：一直試、一直不對，先從頭再示範；還是不行，這一場就先放他過（不記成學會）。完全沒動手的人不算在試，遊戲不會自己玩起來。
import { view } from './screen.ts'
import type { Input } from './input.ts'
export type Kind = 'tap' | 'hold' | 'drag' | 'sway' | 'lift'
export interface Demo { handScale?: number; /** 學會了沒，靠這個記（存檔 seen 的 c_…） */ id: string; kind: Kind; /** 指在哪個按鈕上（選擇器、元素），或畫面座標 */ at: string | Element | [number, number]; /** 往哪拖（像素） */ v?: [number, number]; /** 鍵盤玩家看的鍵 */ key?: string; /** 本來就要一放一按的（拉車）：放開不算做錯 */ loose?: boolean }
/** 停住幾秒，就再示範一次；第一次出勤還不熟，一停手就示範 */ export const IDLE = 5, FIRST = 1.4; /** 這一關還沒過過：會的動作也早一點提醒該往哪 */ export const NEW = 2.6
/** 同一步示範了這麼久還沒做對：從頭再示範一次／試了這麼久還不對：這一場先放他過 */ export const RETRY = 20, GIVE = 14
const ZERO = [0, 0]
const SHOWN: Record<string, 'cr' | 'fog' | 'tic'> = { '.crb': 'cr', '.fogb': 'fog', '.ticb': 'tic' }
type Maybe = Demo | null | undefined | false | '' | 0
const STICK = /^(mv|mvt|st|brake|back)$/
/** doing：正在照做，手收起來、箭頭和光圈留著 */ export interface Stage { show(d: Demo | null, doing?: boolean): void }
export class Coach {
  /** 幾秒沒碰了 */ idle = 0; /** 停多久才再示範 */ wait = IDLE; /** 「？」：整套再教一遍 */ tour = false; cur: Demo | null = null; /** 剛學會（給一聲「叮」） */ onLearn: (id: string) => void = () => {}
  private stick = 0; private water = 0; private drag = 0; private look = -1; private turned = 0; private aimed = 0; private aimPx = 0; private lookT = 0; private side = 0; private moving = false; private pend = ''; private pendT = 0; private on = ''; private rest = 0; private inp: Input | null = null
  /** 還沒學會、現在正要教的那個（手收起來讓他做的時候也算）：有它在，遊戲就不插手 */ lesson: Demo | null = null; private bad: Record<string, number> = {}; private grip = ''; private taps = 0; private slow = 0; private miss = 0
  /** 「？」重看，或連錯兩次：這一場當作還不會。只記在這裡，存檔裡學過的不動 */ private replay = new Set<string>(); /** 試了很久都不對：這一場先放他過，不寫進存檔 */ private gave = new Set<string>()
  /** 這一步示範多久了、他試了多久 */ private choices: Demo[] = []
  private errors = 0
  private tries: Record<string, [number, number]> = {}; /** 推到反方向多久了 */ private antiT = 0; private kind = 'mv'; private aimL = 46; /** 上一格示範的那個（學會了的也算） */ private last: Demo | null = null
  /** 示範要指的鈕還藏著（用得到才出現的那三顆）：先叫它出來 */ reveal: (k: 'cr' | 'fog' | 'tic') => void = () => {}
  placeDrag?: (at: [number, number], v: [number, number]) => number | undefined
  seen: Record<string, number>; private stage: Stage | null
  constructor(seen: Record<string, number>, stage: Stage | null = null) { this.seen = seen; this.stage = stage }
  knows(id: string) { return this.gave.has(id) || (!this.replay.has(id) && !!this.seen['c_' + id]) }
  did(id: string) { if (id === this.grip) this.grip = '-'; delete this.bad[id]; if (!this.replay.delete(id) && this.seen['c_' + id]) return; this.gave.delete(id); this.seen['c_' + id] = 1; this.rest = 0.45; if (this.lesson?.id === id) this.lesson = null; this.onLearn(id) }
  /** 做錯了（按太短、拉太緊斷掉）：連錯兩次就當作還不會，再教一次 */
  oops(id: string) { if ((this.bad[id] = (this.bad[id] ?? 0) + 1) > 1) { delete this.bad[id]; this.unlearn(id) } this.fumble(id) }
  /** 點了標記卻沒點到、點到別的東西 */ fumble(id: string) { if (id === this.lesson?.id) { this.tries[id][1] += 2; if (++this.errors >= 2) this.retry() } }
  private retry() { this.errors = 0; this.rest = 0.35; this.antiT = 0; this.on = this.pend = '' }
  /** 遊玩鍵連點錯兩次，重播目前這一步。 */
  pressed(selector: string) {
    const d = this.lesson
    if (d && d.at !== selector && !d.loose && d.kind !== 'lift') this.fumble(d.id)
  }
  private unlearn(id: string) { /* 這一場已經放他過的，不再回頭煩他 */ if (!this.gave.has(id)) this.replay.add(id) }
  /** 再看一次：這一場從搖桿開始重教。存檔裡學過的都留著，下一場照舊 */
  again() { this.reset(); this.gave.clear(); for (const k of Object.keys(this.seen)) if (k.startsWith('c_') && k !== 'c_go') this.replay.add(k.slice(2)); this.tour = true }
  /** 換場、回檢查點、重看：做到一半的（推了半秒、煞車煞一半、錯了一次）都不帶過去 */
  reset() { this.none(); this.idle = this.stick = this.slow = this.drag = this.water = this.aimPx = this.taps = this.miss = this.lookT = this.side = this.rest = this.antiT = 0; this.errors = 0; this.tries = {}; this.last = null; this.look = -1; this.moving = false; this.bad = {}; this.grip = '' }
  /** 換一場：重看示範只管那一場 */ scene() { this.reset(); this.replay.clear(); this.gave.clear(); this.tour = false }
  /** 碰了一下（點標記、按選單） */ touch() { this.idle = 0 }
  /** 每格一次：玩家自己動了多少才算數，遊戲替他走的不算。stick＝這裡的搖桿是哪一種（走路、雲梯、方向盤）；water＝現在按水柱真的會噴 */
  watch(dt: number, i: Input, stick = 'mv', water = true, driving = false) {
    this.inp = i; if (stick !== this.kind) { this.kind = stick; this.stick = this.slow = this.drag = this.water = this.aimPx = this.taps = 0 } const m = stick === 'st' ? Math.abs(i.mx) : Math.hypot(i.mx, i.my), l = this.look < 0 ? 0 : i.looked - this.look, s = this.look < 0 ? 0 : i.turned - this.turned, a = this.look < 0 ? 0 : i.aimed - this.aimed, T = this.lesson, v = T?.v; this.look = i.looked; this.turned = i.turned; this.aimed = i.aimed; this.moving = (stick === 'st' ? Math.hypot(i.mx, i.my) : m) > 0.15; this.lookT = l > 0 ? 0.35 : this.lookT - dt
    /* 推到位、方向對，才往上加；手指著哪邊就要往哪邊，推反了就往回扣 */ const L = T ?? this.last, w = L && STICK.test(L.id) ? L.v : undefined, V = w ? (i.mx * w[0] + i.my * w[1]) / Math.hypot(w[0], w[1]) : 0; this.antiT = this.moving && V < -0.15 ? this.antiT + dt : 0; if (this.antiT > 0.7 && L && L.id === stick && this.knows(stick)) { this.unlearn(stick); this.antiT = 0 } if (this.antiT) this.stick = Math.max(0, this.stick - dt); if (m > 0.5 && (T?.id !== stick || !v || (i.mx * v[0] + i.my * v[1]) / Math.hypot(v[0], v[1]) > 0.35 * m)) { this.stick += dt; if (this.stick > 0.7) { this.stick = 0; this.did(stick) } }
    if (s && stick !== 'st' && !i.spraying && !i.hold) { this.drag += T?.id === 'lk' && v ? s * Math.sign(v[0]) : Math.abs(s); if (this.drag < 0) this.drag = 0; if (this.drag > 90) { this.drag = 0; this.did('lk') } }
    /* 噴水：一直按著才算，點一下的不算；連點三下就是還不知道要按住 */ if (i.spraying && water) { this.water += dt; this.aimPx += Math.max(0, a); if (this.water > 0.7) { this.taps = 0; this.did('sp') } } else { if (this.water > 0 && this.water < 0.3) this.taps++; this.water = this.aimPx = 0 }
    if (stick === 'st') { this.slow = driving && i.my > 0.45 ? this.slow + dt : 0; if (this.slow > 0.35) this.did('brake') }
    this.idle = this.moving || l > 0 || i.spray || i.hold ? 0 : this.idle + dt
    /* 他在試這一步嗎？試的是同一種動作就整份算；在做別的，只算一點點（一直推著走、從沒按過鈕的人，過很久也會放行） */ if (T && !this.idle) { const k = STICK.test(T.id) ? this.moving : T.id === 'lk' || T.id === 'su' || T.id === 'sd' ? l > 0 || this.lookT > 0 : T.id === 'sp' || T.id === 'sa' ? i.spray : T.kind === 'hold' || T.kind === 'lift' ? i.hold : false; this.tries[T.id][1] += dt * (k ? 1 : 0.15) } }
  /** 水噴在火上：按著拖過去才噴到的，瞄準就算會了 */ wet(hit: boolean, fire = false, dt = 0) { if (hit) { this.miss = 0; if (this.aimPx > Math.min(24, this.aimL * 0.6)) this.did('sa') } else if (fire && this.inp?.spraying && (this.miss += dt) > 2.5) { /* 火就在眼前，水一直噴不到：再教一次怎麼瞄 */ this.miss = 0; this.unlearn('sa') } }
  /** 正在照著做：手先讓開，別擋住 */
  private busy(d: Demo) { const i = this.inp; if (!i) return false; return d.id === 'brake' ? i.my > 0.3 : STICK.test(d.id) ? this.moving && this.antiT < 0.4 : d.id === 'lk' ? this.lookT > 0 : d.id === 'sa' ? i.spraying && this.lookT > 0 : d.id === 'sp' ? i.spraying : d.kind === 'lift' ? (d.id==='brakeUp' ? i.my<=0.45 : !i.hold) : d.id[0] === 'a' ? i.hold : false }
  /** L：現在用得到的示範，急的排前面。還沒學會的先教；都會了就等他停住五秒，再示範第一個 */
  teach(dt: number, L: Maybe[], now = false) {
    this.rest = now ? 0 : this.rest - dt; const l = this.choices; l.length = 0; for (const d of L) if (d) {
      // 先選可操作的示範，連錯、放行和學習判定才會跟著同一顆按鈕。
      if ((d.id === 'su' || d.id === 'sd') && this.placeDrag && d.v && Array.isArray(d.at)) {
        d.handScale = this.placeDrag(d.at,d.v)
        if (!d.handScale) {
          d.v[1] = Math.sign(d.v[1]) * 84
          d.handScale = this.placeDrag(d.at,d.v)
          if (!d.handScale) { l.push(tap(d.id === 'su' ? 'a_siphon' : 'a_cord', '.a1', 'E')); continue }
        }
      }
      l.push(d)
    }
    if (this.taps > 2) { this.taps = 0; if (l.some((d) => d.id === 'sp')) this.unlearn('sp') } /* 長按鈕太早放開：算錯一次 */ { const a = l.find((d) => d.kind === 'hold' && d.id[0] === 'a' && !d.loose)?.id ?? '', h = !!this.inp?.hold; if (h) this.grip ||= a || '-'; else { if (this.grip && this.grip === a) this.oops(a); this.grip = '' } }
    let n = l.find((d) => !this.knows(d.id)); if (n) { const q = (this.tries[n.id] ??= [0, 0]), k = Math.floor(q[0] / RETRY); q[0] += dt; /* 叫他退開、放手的那種不能放過 */ if (!now) { if (q[1] > GIVE && q[0] > RETRY + 5) { this.gave.add(n.id); delete this.tries[n.id]; n = l.find((d) => !this.knows(d.id)); if (n) this.tries[n.id] ??= [0, 0] } else if (Math.floor(q[0] / RETRY) > k) this.retry() } }
    if (n?.id !== this.lesson?.id) this.errors = 0
    this.lesson = n ?? null; if (this.tour && !n) this.tour = false; /* 第一次出勤、重看示範：箭頭和光圈一直在，隨時看得出該往哪動；停手了手才出來 */ const soft = this.wait <= FIRST || this.tour; let T = n ?? (soft || this.idle >= this.wait ? (l[0] ?? null) : null), doing = false; this.last = T; if (T && n && this.rest > 0) T = null; if (T && (this.busy(T) || (!n && this.idle < this.wait && !(soft && this.antiT > 0.4)))) { if (n || soft) doing = true; else T = null }
    /* 一閃而過的不算：同一個穩定 0.2 秒才換上去 */ const id = T ? T.id + T.kind : ''; if (id !== this.pend) { this.pend = id; this.pendT = 0 } else this.pendT += dt; const button = T && typeof T.at === 'string' && SHOWN[T.at]
    if (button) this.reveal(button)
    if (T?.id === 'lk' && T.v && Array.isArray(T.at)) T.handScale = this.placeDrag?.(T.at,T.v)
    if (T && (!now || button) && this.pendT < 0.2 && this.on !== T.id) T = null; this.on = T?.id ?? ''; this.cur = doing ? null : T; this.stage?.show(T, doing) }
  /** 會走也會轉頭了、人又在動：手不會出來，不必替它找路 */ get quiet() { return this.knows('mv') && this.knows('lk') && !this.tour && this.idle < 0.8 }
  none() { this.cur = this.lesson = this.last = null; this.pend = this.on = ''; this.stage?.show(null) }
  /** 選單：第一次直接指著要按的那顆，之後停住五秒才指 */
  point(dt: number, at: Element | null) { this.idle += dt; this.teach(dt, [at && { id: 'go', kind: 'tap', at }]) }
  // ── 常用的幾種 ──
  /** 往 e 弧度的方向走（左正右負）：在眼前就推搖桿，在旁邊就先滑畫面轉過去 */
  toward(e: number, i: Input): Demo { e = Math.atan2(Math.sin(e), Math.cos(e)); return Math.abs(e) < 0.7 ? this.push(-Math.sin(e), -Math.cos(e), i) : /* 要轉到背後：示範滑長一點，一次轉多一些 */ this.turn(e > 0 ? -1 : 1, Math.abs(e) > 2 ? 236 : Math.abs(e) > 1.3 ? 185 : 130) }
  push(x: number, y: number, i: Input, id = 'mv'): Demo { const l = Math.hypot(x, y) || 1; /* 分成三十二個方向：夠準，手也不會一直抖 */ const a = Math.round((Math.atan2(y, x) * 16) / Math.PI) * (Math.PI / 16); return { id, kind: 'drag', at: i.homeAt(), v: l < 0.01 ? [0, -62] : [Math.cos(a) * 62, Math.sin(a) * 62], key: 'W A S D' } }
  turn(s: number, px = 130): Demo { /* 正在滑的時候不換邊：滑過頭一點不算滑錯 */ if (this.lookT > 0 && this.side) s = this.side; else this.side = s; return { id: 'lk', kind: 'drag', at: [view.w * (s > 0 ? 0.53 : 0.68), view.h * 0.44], v: [s * Math.max(100, Math.min(px, view.w * (px > 130 ? 0.28 : 0.16))), 0] } }
  /** 最先教的兩樣：推搖桿、滑畫面轉頭。沒學會就先教這兩個，其他的等一下。e＝要去的地方偏左（正）還是偏右 */
  basics(i: Input, go: Demo | null, e = 0): Demo | null { if (this.knows('mv') && this.knows('lk')) return null; return go && !this.knows(go.id) ? go : !this.knows('mv') ? this.push(0, -1, i) : this.turn(e > 0.05 ? -1 : 1, 100) }
  /** 按著水柱鈕拖，把水帶到火上。e、p＝火在準心的左邊（正）、上面（正）多少弧度；右下角的鈕往右往下沒什麼空間，手指只比那麼遠 */
  aim(e: number, p: number, i: Input): Demo { void i; let x = -Math.sin(e) * 190, y = -p * 150; const l = Math.hypot(x, y); if (l < 46) { const k = l < 8 ? 0 : 46 / l; x = k ? x * k : -46; y *= k } x = Math.max(-92, Math.min(40, x)); y = Math.max(-64, Math.min(34, y)); this.aimL = Math.hypot(x, y); return { id: 'sa', kind: 'drag', at: '.spray', v: [Math.round(x / 8) * 8, Math.round(y / 8) * 8] } }
}
export const tap = (id: string, at: string, key = ''): Demo => ({ id, kind: 'tap', at, key }), hold = (id: string, at: string, key = ''): Demo => ({ id, kind: 'hold', at, key })
/** 食指指尖在 (25,4)／64×78 */
export const HAND = '<svg viewBox="0 0 64 78"><path d="M19 47V10.500a6.200 6.200 0 0112.400 0V30a5.400 5.400 0 0110.200 1.700 5.200 5.200 0 019.700 2.500 5 5 0 018.700 3.300V53c0 13-8 22-20 22h-4c-7 0-12-3-15.500-9L10 51.500a5.400 5.400 0 018.600-6.200z" fill="#fff" stroke="#10151a" stroke-width="3.400" stroke-linejoin="round"/><path d="M31.400 31v10M41.600 32.500V42M51.300 35v8.500" fill="none" stroke="#10151a" stroke-width="2.600" stroke-linecap="round"/></svg>'
/** 畫面上的那隻手。位置只在換示範、按鈕移動時才量一次；動的部分全部交給 CSS（只動 transform 和 opacity） */
export class Hand implements Stage {
  el: HTMLElement; private p: HTMLElement; private k = ''; private x = 0; private y = 0; private v = [0, 0]; private n = 0; private touch: boolean
  constructor(root: HTMLElement, touch: boolean) { this.touch = touch; const e = (this.el = document.createElement('div')); e.className = 'coach'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = `<div class="tk"></div><div class="ds"></div><div class="rg"></div><div class="hd">${HAND}</div><p></p>`; this.p = e.lastChild as HTMLElement; root.append(e) }
  private soft = false
  show(d: Demo | null, doing = false) {
    const e = this.el; if (d && doing !== this.soft) { this.soft = doing; e.classList.toggle('doing', doing) } if (!d) { if (this.k) { this.k = ''; e.classList.remove('show') } return } const k = d.id + d.kind + (d.handScale ?? 1), w = d.v ?? ZERO, turn = k === this.k && Math.hypot(w[0] - this.v[0], w[1] - this.v[1]) > 12, fresh = k !== this.k || turn; /* 方向只差一點點就不換，手才不會抖 */ if (fresh) this.v = w; const v = this.v; /* 按鈕可能會動、字會變長：每二十格再量一次就夠 */ if (!fresh && !Array.isArray(d.at) && this.n++ % 20) return
    let x = 0, y = 0, tile = 0, pill = false; if (Array.isArray(d.at)) [x, y] = d.at; else { const b = typeof d.at === 'string' ? document.querySelector(d.at) : d.at, r = b?.getBoundingClientRect(); /* 藏著的鈕也有大小：看得見才指 */ if (!r?.width || getComputedStyle(b!).visibility === 'hidden') { this.k = ''; e.classList.remove('show'); return } /* 指尖壓在鈕的中間偏下，圖示才看得到 */ tile=r.height; x = r.left + r.width / 2; /* 有字的長鈕：再往下一點、不畫光圈，字也看得到；貼著畫面下緣的就不能再低，手會跑出去 */ pill = r.width > r.height * 1.5; y = r.top + r.height * (d.id==='pipe' ? 0.4 : pill ? (r.bottom < view.h - 90 ? 0.86 : 0.45) : 0.6) }
    if (d.id==='pipe' && !Array.isArray(d.at)) {
      e.style.setProperty('--pipe-scale', String(Math.min(0.64, tile/180)))
    }
    if (Math.abs(x - this.x) > 1.5 || Math.abs(y - this.y) > 1.5) { this.x = x; this.y = y; e.style.transform = `translate(${x.toFixed(0)}px,${y.toFixed(0)}px)`; e.dataset.x = x.toFixed(0); e.dataset.y = y.toFixed(0) } if (!fresh) return
    if (d.handScale && d.handScale < 1) e.style.setProperty('--hand-scale', String(d.handScale))
    else e.style.removeProperty('--hand-scale')
    this.k = k; e.className = 'coach show ' + d.kind + (doing ? ' doing' : '') + (pill ? ' pill' : '') + /* 往下拖到畫面底邊，手掌會被切掉：把手打橫，靠右邊的往左倒 */ (d.id==='pipe' ? ' pipeHand' : d.handScale && d.handScale < 1 ? ' narrow' : y + v[1] < view.h - 63 ? '' : x + v[0] > view.w - 90 ? ' low lf' : ' low'); const s = e.style; s.setProperty('--dx', v[0].toFixed(0) + 'px'); s.setProperty('--dy', v[1].toFixed(0) + 'px'); s.setProperty('--n', (Math.hypot(v[0], v[1]) + 14).toFixed(0) + 'px'); s.setProperty('--a', Math.atan2(v[1], v[0]).toFixed(3) + 'rad'); /* 換方向：從頭示範，不然手會停在舊的那一邊 */ if (turn) for (const a of e.getAnimations?.({ subtree: true }) ?? []) a.currentTime = 0; this.p.textContent = this.touch ? '' : (d.key ?? ''); Object.assign(e.dataset, { id: d.id, kind: d.kind, dx: v[0].toFixed(0), dy: v[1].toFixed(0) }) }
}
