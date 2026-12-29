import type { Icon, LevelId } from '../game/contract'

// 共用同一把刻刀，縮到步驟列時仍保留中空的蜜滴與翅膀。
const bee = 'M12 13C3 1 -2 18 11 18M20 13C29 1 34 18 21 18M13 9l-2-4m8 4 2-4M11 17C11 6 21 6 21 17Q21 24 16 27Q11 24 11 17ZM12 15h8m-8 5h8'
const glyphs = {
  flower: 'M12 9C10 0 22 0 20 9C29 4 33 16 23 17C33 24 21 31 18 23Q16 34 12 25L11 22C1 29 -1 17 8 16C-1 11 6 4 12 9ZM20 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  foxglove:'M8 29Q6 10 20 3M10 13Q1 7 4 21L10 18M17 8Q26 4 27 14L18 13ZM12 17Q22 11 26 24L16 27Q16 19 12 17Z',
  sunflower:'M16 2l3 5 6-2-1 6 6 3-5 4 3 6-7-1-2 6-4-5-6 4-1-7-6-1 4-5-3-6 7 1 1-6 5 4M22 16a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z',
  home:'M2 15 16 3l14 12M6 13v15h20V13M12 28v-7a4 4 0 0 1 8 0v7',
  cell:'M16 2 28 9v14l-12 7-12-7V9ZM16 8l7 4v8l-7 4-7-4v-8Z',
  dance:'M16 16C-3 1 31-3 16 16S35 32 16 16ZM5 26 26 5m-8 0h8v8',
  team:'M10 29v-5a6 6 0 0 1 12 0v5M21 10a5 5 0 1 1-10 0 5 5 0 1 1 10 0M7 11a4 4 0 1 0 0 8q-5 0-5 7m23-15a4 4 0 1 1 0 8q5 0 5 7',
  fan:'M5 11h13a4 4 0 1 0-4-4M2 16h24a3.5 3.5 0 1 0-3-5M6 21h13a4 4 0 1 1-4 4',
  heat:'M16 29C1 28 1 14 9 10q0 5 4 6Q11 8 19 2q0 7 5 11Q33 26 16 29ZM16 29q-5-2 1-9 5 7-1 9Z',
  honey:'M16 3C14 9 6 15 6 20a10 10 0 0 0 20 0C26 15 18 9 16 3ZM11 20q0 4 4 5',
  friend:bee,
  rain:'M8 19a6 6 0 1 1 0-12q9-10 15 2a5 5 0 1 1 2 10ZM10 23l-2 5m9-5-2 6m9-6-2 5',
  hornet:'M10 8 6 3m16 5 4-5M8 8h16l-2 10-6 5-6-5ZM10 13l3 2m9-2-3 2M7 12l-5 9 8-2m15-7 5 9-8-2m-9 5 3 6 3-6',
  surround:'M4 14a12 12 0 0 1 20-7l3 4m-1-7 1 7-7-1M28 18a12 12 0 0 1-20 7l-3-4m1 7-1-7 7 1M20 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  shake:'M6 6Q0 16 6 26M10 10q-4 6 0 12M26 6q6 10 0 20M22 10q4 6 0 12M17 7l-4 10h6l-4 9',
  queen:'M4 23 2 8l8 7 6-12 6 12 8-7-2 15ZM6 28h20',
  branch:'M4 29Q14 17 27 3M14 18Q11 6 4 6q0 10 10 12ZM18 13q10-4 12 0-5 6-12 0ZM9 24l15-2',
  tree:'M11 29h10l-2-9C32 23 32 11 25 10 24 0 8 0 7 10 0 11 0 23 13 20ZM16 21v-9m0 6 5-4',
  gather:'M3 19Q16 35 29 19M3 25q13 11 26 0M16 3C14 8 10 10 10 14a6 6 0 1 0 12 0Q22 11 16 3Z',
  sun:'M23 16a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2 2m16 16 2 2M6 26l2-2M24 8l2-2',
  daily:'M5 7h22v21H5ZM10 3v7m12-7v7M5 13h22M16 17v7m-4-4h8m-7-3 6 6m0-6-6 6',
  hive:'M16 3l6 3v7l-6 3-6-3V6ZM10 13l-6 4v7l6 4 6-4v-8m6-3 6 4v7l-6 4-6-4',
  gear:'M12 6l1-4h6l1 4 4 2 4-1 2 5-3 3v3l3 3-3 5-4-1-3 2-1 3h-6l-1-4-4-2-4 1-2-5 3-3v-3l-3-3 3-5 4 1ZM21 16a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  pause:'M10 6v20h3V6ZM20 6v20h3V6Z', resume:'M9 5v22l17-11Z',
  retry:'M26 12a11 11 0 1 0 1 7M26 5v7h-7', back:'M14 6 4 16l10 10M4 16h24',
  portal:'M14 4h14v24H14M10 9l-7 7 7 7M3 16h17',
  yes:'M4 16l8 8L28 7', no:'M6 6l20 20M6 26 26 6', help:'M9 10a7 7 0 1 1 10 6q-3 1-3 5m0 5v1',
  arrow:'M4 16h23M17 6l10 10-10 10', star:'M16 2l4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1Z',
  hand:'M11 18V6a2.5 2.5 0 0 1 5 0v8-3q4-2 5 2 4-1 4 2 4 0 4 4l-2 10H13L4 18q-1-5 4-3Z',
  swap:'M3 10h25l-6-6M29 22H4l6 6', music:'M12 23V7l15-4v17M12 23a4 4 0 1 1-8 0 4 4 0 1 1 8 0M27 20a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  sfx:'M4 12h5l8-7v22l-8-7H4ZM22 11q5 5 0 10m4-14q8 9 0 18'
} satisfies Record<Icon | string,string>
export type Glyph = keyof typeof glyphs
export const levelIcon: Record<LevelId,Icon | 'daily'> = { first:'flower', dance:'dance', fan:'fan', rain:'rain', hornet:'hornet', swarm:'queen', daily:'daily' }
export function svg(id: Glyph) {
  return `<svg aria-hidden="true" viewBox="0 0 32 32"><path d="${glyphs[id]}"/></svg>`
}
export const el = (id: string) => document.getElementById(id)!
export function visible(e: HTMLElement, show: boolean) {
  if (e.hidden === show) e.hidden = !show
}
export function move(e: HTMLElement, x: number, y: number, extra = '') {
  const value = `translate3d(${Math.round(x * 2) / 2}px,${Math.round(y * 2) / 2}px,0)${extra}`
  if (e.style.transform !== value) e.style.transform = value
}
