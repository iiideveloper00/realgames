import { IC, type Hud, type Ic } from './hud';
import { GM, GN, planOf, planStr, planVol, type Plan } from '../world/town';

/** 做幾個好看的起手圖案 */
function preset(k: number): Plan {
  const h = [
    ['...cc.cc....', '..cddcddc.hh', '..cdddddc.hh', '...cdddc..ff', '....cdc.....', '.....c......', '............'],
    ['............', '.cccccccccc.', '.cddddddddc.', '.cddffhhddc.', '.cddffhhddc.', '.cddddddddc.', '.cccccccccc.'],
    ['ff.......cc.', 'hhf.....ccc.', 'hhf...cccc..', 'ff...ccc....', '...cccc...ff', '.cccc....fhh', '.ccc.....fhh'],
    ['....fff.....', '...fhhhf....', '..ccccccc...', '.ccdcccdcc..', '.cccccccccc.', '..cddddddc..', '....cccc....']][k]; return planOf([...h].reverse().join(''));
}
/** 自己畫藍圖：手指塗格子，塗完就真的去挖 */
export function planEditor(hud: Hud, draft: string, save: (p: string) => void, go: (p: string) => void, back: () => void, snd: (n: string) => void) {
  let P: Plan = draft.length === GN * GM ? planOf(draft) : new Array(GN * GM).fill(0), brush = -2, shape = -1; const cell = Math.floor(Math.min((innerHeight - 96) / GM, (innerWidth * .62) / GN));
  hud.screen(`<div class="scr dim solid"><div class="plan"><div class="gr" style="grid-template-columns:repeat(${GN},${cell}px);grid-auto-rows:${cell}px">${P.map(() => '<i></i>').join('')}</div><div class="sd"><div class="br">${([[-2, 'dig2', '挖深'], [-1, 'dig1', '挖淺'], [2, 'fill2', '堆更高'], [1, 'fill1', '堆高'], [0, 'erase', '擦掉']] as [number, Ic, string][]).map(([v, i, n]) => `<button data-b="${v}" class="b${v + 2}" aria-label="${n}">${IC[i]}</button>`).join('')}<button data-b="x" aria-label="清空">${IC.cross}</button></div><div class="bal"><i class="c"><s></s></i><i class="f"><s></s></i></div><div class="row"><button class="go" data-b="g" aria-label="開工">${IC.play}</button><button class="ic" data-b="s" aria-label="換圖案">${IC.swap}</button><button class="ic" data-b="q" aria-label="返回">${IC.home}</button></div></div></div></div>`);
  const R = hud.scr!, gr = R.querySelector('.gr') as HTMLElement, cs = [...gr.children] as HTMLElement[], bal = [...R.querySelectorAll('.bal i')] as HTMLElement[], goB = R.querySelector('[data-b="g"]') as HTMLButtonElement; const at = (n: number) => { const j = Math.floor(n / GN), i = n % GN; return (GM - 1 - j) * GN + i; };   // 畫面上方＝北
  const show = () => { cs.forEach((c, n) => { c.className = 'c' + (P[at(n)] + 2); }); const v = planVol(P), ok = v.cut > 1.5 && v.fill <= v.cut * 1.15 + .2; goB.disabled = !ok; const M = Math.max(12, v.cut, v.fill); [v.cut, v.fill].forEach((q, i) => { (bal[i].firstElementChild as HTMLElement).style.width = q / M * 100 + '%'; }); bal[0].classList.toggle('no', !ok); bal[1].classList.toggle('no', !ok && v.fill > 1); for (const b of R.querySelectorAll('.br button')) b.classList.toggle('on', (b as HTMLElement).dataset.b === String(brush)); };
  const paint = (e: PointerEvent) => { const r = gr.getBoundingClientRect(), i = Math.floor((e.clientX - r.left) / r.width * GN), j = Math.floor((e.clientY - r.top) / r.height * GM); if (i < 0 || j < 0 || i >= GN || j >= GM) return; const k = at(j * GN + i); if (P[k] !== brush) { P[k] = brush; snd('ui'); show(); } };
  let on = false; gr.addEventListener('pointerdown', e => { on = true; gr.setPointerCapture(e.pointerId); paint(e); e.preventDefault(); }); gr.addEventListener('pointermove', e => { if (on) paint(e); }); for (const n of ['pointerup', 'pointercancel']) gr.addEventListener(n, () => { on = false; save(planStr(P)); });
  R.addEventListener('pointerdown', e => { const b = (e.target as HTMLElement).closest('[data-b]') as HTMLButtonElement | null; if (!b || b.disabled) return; const k = b.dataset.b!; snd('ui'); if (k === 's') { shape = (shape + 1) % 4; P = preset(shape); } else if (k === 'x') P.fill(0); else if (k === 'g') { save(planStr(P)); go(planStr(P)); return; } else if (k === 'q') { save(planStr(P)); back(); return; } else brush = +k; show(); if (k === 's' || k === 'x') save(planStr(P)); }); show();
}
