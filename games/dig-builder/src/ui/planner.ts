import { IC, type Hud, type Ic } from './hud';
import { canBuild, GM, GN, planOf, planStr, planVol, type Plan } from '../world/town';

/** 做幾個好看的起手圖案 */
function preset(k: number): Plan {
  const h = [
    ['...cc.cc....', '..cddcddc.hh', '..cdddddc.hh', '...cdddc..ff', '....cdc.....', '.....c......', '............'],
    ['............', '.cccccccccc.', '.cddddddddc.', '.cddffhhddc.', '.cddffhhddc.', '.cddddddddc.', '.cccccccccc.'],
    ['ff.......cc.', 'hhf.....ccc.', 'hhf...cccc..', 'ff...ccc....', '...cccc...ff', '.cccc....fhh', '.ccc.....fhh'],
    ['....fff.....', '...fhhhf....', '..ccccccc...', '.ccdcccdcc..', '.cccccccccc.', '..cddddddc..', '....cccc....']][k]; return planOf([...h].reverse().join(''));
}
/** 只顯示完整格，翻頁時至少保留一格供對照。 */
export function planWindow(w: number, h: number, x = 0, y = 0) {
  const cols = Math.max(1, Math.min(GN, Math.floor((w - 4) / 56)));
  const rows = Math.max(1, Math.min(GM, Math.floor((h - 4) / 56)));
  return { cols, rows, x: Math.max(0, Math.min(GN - cols, x)), y: Math.max(0, Math.min(GM - rows, y)) };
}
/** 自己畫藍圖：手指塗格子，塗完就真的去挖 */
export function planEditor(hud: Hud, draft: string, save: (p: string) => void, go: (p: string) => void, back: () => void, snd: (n: string) => void) {
  let P: Plan = draft.length === GN * GM ? planOf(draft) : new Array(GN * GM).fill(0), brush = -2, shape = -1;
  hud.screen(`<div class="scr dim solid"><div class="plan"><div class="gw"><div class="gr">${P.map(() => '<i></i>').join('')}</div></div><div class="sd"><div class="nav">${['左','上','下','右'].map((v,i) => `<button class="ic" data-b="n${i}" aria-label="往${v}"><span style="transform:rotate(${[90,180,0,-90][i]}deg)">${IC.arrow}</span></button>`).join('')}</div><div class="br">${([[-2, 'dig2', '挖深'], [-1, 'dig1', '挖淺'], [2, 'fill2', '堆更高'], [1, 'fill1', '堆高'], [0, 'erase', '擦掉']] as [number, Ic, string][]).map(([v, i, n]) => `<button data-b="${v}" class="b${v + 2}" aria-label="${n}">${IC[i]}</button>`).join('')}<button data-b="x" aria-label="清空">${IC.cross}</button></div><div class="bal"><i class="c"><s></s></i><i class="f"><s></s></i></div><div class="row"><button class="go" data-b="g" aria-label="開工">${IC.play}</button><button class="ic" data-b="s" aria-label="換圖案">${IC.swap}</button><button class="ic" data-b="q" aria-label="返回">${IC.home}</button></div></div></div></div>`);
  const R = hud.scr!, gr = R.querySelector('.gr') as HTMLElement, cs = [...gr.children] as HTMLElement[], bal = [...R.querySelectorAll('.bal i')] as HTMLElement[], goB = R.querySelector('[data-b="g"]') as HTMLButtonElement;
  const panel = R.querySelector<HTMLElement>('.sd')!, frame = gr.parentElement!;
  const arrows = [...panel.querySelectorAll<HTMLButtonElement>('.nav button')];
  let pointer: number | null = null, undo:Plan|undefined;
  const clear=R.querySelector<HTMLButtonElement>('[data-b="x"]')!;
  const remember=(plan?:Plan)=>{
    undo=plan;
    clear.innerHTML=undo?IC.retry:IC.cross;
    clear.setAttribute('aria-label',undo?'復原藍圖':'清空');
  };
  const finish = hud.finishStroke = () => { if (pointer !== null) { pointer = null; show(); save(planStr(P)); } };
  let win = planWindow(0, 0), bounds: DOMRect | undefined;
  const centers = new Map<Element, number[]>(), D: number[] = [];
  const mid = (e: Element) => {
    let p = centers.get(e);
    if (!p) { const r = e.getBoundingClientRect(); centers.set(e, p = [r.x + r.width / 2, r.y + r.height / 2]); }
    return p;
  };
  const pen = R.querySelector('[data-b="-2"]')!;
  const fit = (dx = 0, dy = 0) => {
    finish(); const root = panel.parentElement!, css = getComputedStyle(root);
    const w = root.clientWidth - panel.offsetWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight) - 14;
    const h = root.clientHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom);
    win = planWindow(w, h, win.x + dx, win.y + dy);
    frame.style.width = win.cols * 56 + 4 + 'px'; frame.style.height = win.rows * 56 + 4 + 'px';
    gr.style.transform = `translate(${-win.x * 56}px,${-win.y * 56}px)`;
    arrows.forEach((a,i) => a.disabled = [!win.x, !win.y, win.y + win.rows === GM, win.x + win.cols === GN][i]);
    bounds = undefined; centers.clear();
  };
  fit(); const re = () => { if (gr.isConnected) fit(); else removeEventListener('resize', re); }; addEventListener('resize', re); hud.closePlan=()=>removeEventListener('resize',re); const at = (n: number) => { const j = Math.floor(n / GN), i = n % GN; return (GM - 1 - j) * GN + i; };   // 畫面上方＝北
  const show = () => { cs.forEach((c, n) => { c.className = 'c' + (P[at(n)] + 2); }); const v = planVol(P), ok = canBuild(v); goB.disabled = pointer !== null || !ok; const M = Math.max(12, v.cut, v.fill); [v.cut, v.fill].forEach((q, i) => { (bal[i].firstElementChild as HTMLElement).style.width = q / M * 100 + '%'; }); bal[0].classList.toggle('no', !ok); bal[1].classList.toggle('no', !ok && v.fill > 1); for (const b of R.querySelectorAll('.br button')) b.classList.toggle('on', (b as HTMLElement).dataset.b === String(brush)); };
  const paint = (e: PointerEvent) => { const r = bounds ??= gr.getBoundingClientRect(), i = Math.floor((e.clientX - r.left - 2) / 56), j = Math.floor((e.clientY - r.top - 2) / 56);
    if (i < win.x || j < win.y || i >= win.x + win.cols || j >= win.y + win.rows) return; const k = at(j * GN + i); if (P[k] !== brush) { if(undo) remember(); P[k] = brush; snd('ui'); show(); } };
  /* 手指一次示範一件事：拿到會挖的筆 → 在還沒挖的格子上橫著塗 → 按開工 */
  let elapsed = 0, was = '';
  hud.planTick = dt => {
    if (pointer !== null) { hud.hand(null); return; }
    const step = goB.disabled ? brush >= 0 ? 'pen' : 'dig' : 'go';
    if (step !== was) { was = step; elapsed = 0; }
    const t = ((elapsed += dt) / (step === 'dig' ? 2.6 : 1.5)) % 1;
    if (step !== 'dig') { const [x, y] = mid(step === 'go' ? goB : pen); hud.hand(x, y, t > .3 && t < .8, 1); return; }
    let b = [win.y, win.x, 0]; for (let j = win.y; j < win.y + win.rows; j++) { let s = -1; for (let i = win.x; i <= win.x + win.cols; i++) { const free = i < win.x + win.cols && P[at(j * GN + i)] >= 0; if (free && s < 0) s = i; else if (!free && s >= 0) { const l = Math.min(i - s, 6) - Math.abs(j - 3) * .3; if (l > b[2]) b = [j, s, l]; s = -1; } } }
    if (!b[2]) {
      const next = P.findIndex(v => v >= 0), col = next % GN, row = GM - 1 - Math.floor(next / GN);
      const [x, y] = mid(arrows[col < win.x ? 0 : row < win.y ? 1 : row >= win.y + win.rows ? 2 : 3]);
      return hud.hand(x, y, t > .3 && t < .8);
    }
    const len = Math.max(1, Math.ceil(b[2])), A = mid(cs[b[0] * GN + b[1]]), B = mid(cs[b[0] * GN + Math.min(GN - 1, b[1] + len - 1)]), u = Math.min(1, Math.max(0, (t - .18) / .6)); D.length = 0; for (let q = 1; q <= 6; q++) D.push(A[0] + (B[0] - A[0]) * q / 6, A[1]); hud.hand(A[0] + (B[0] - A[0]) * u, A[1], t > .12 && t < .84, 1, -1, D);
  };
  gr.addEventListener('pointerdown', e => {
    if (pointer !== null) return;
    pointer = e.pointerId; goB.disabled = true; hud.hand(null); gr.setPointerCapture(pointer); paint(e); e.preventDefault();
  });
  gr.addEventListener('pointermove', e => { if (pointer === e.pointerId) paint(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'] as const)
    gr.addEventListener(n, e => { if (pointer === e.pointerId) finish(); });
  R.addEventListener('pointerdown', e => { const b = (e.target as HTMLElement).closest('[data-b]') as HTMLButtonElement | null; if (!b || b.disabled || pointer !== null) return; const k = b.dataset.b!; snd('ui'); if (k[0] === 'n') {
    const a = +k[1], x = Math.max(1, win.cols - 1), y = Math.max(1, win.rows - 1);
    fit(a === 0 ? -x : a === 3 ? x : 0, a === 1 ? -y : a === 2 ? y : 0); return;
  } else if (k === 's') { if(!undo && P.some(Boolean)) remember(P);
    shape = (shape + 1) % 4; P = preset(shape);
  } else if (k === 'x') {
    if(undo) { P=undo; remember(); }
    else if(P.some(Boolean)) { remember(P.slice()); P.fill(0); }
  } else if (k === 'g') { save(planStr(P)); go(planStr(P)); return; } else if (k === 'q') { save(planStr(P)); back(); return; } else brush = +k; show(); if (k === 's' || k === 'x') save(planStr(P)); }); show();
}
