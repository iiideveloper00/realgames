import type { Game } from './game'
import type { Icon, SkyName, Guide } from './types'
import type { P2 } from '../world/land'

export type Cue = {
  step: number; icon: Icon; at: P2; r: number; duration: number; press: boolean
}
export const go = (step: number, icon: Icon, at: P2, r=1.2, duration=.45, press=false): Cue =>
  ({step, icon, at, r, duration, press})
export const doAt = (step: number, icon: Icon, at: P2, r=1.7, duration=1.5) =>
  go(step, icon, at, r, duration, true)
export interface Level {
  title: string; sky: SkyName; start: P2; steps: Guide['steps']; cues: Cue[]
  big: number; ending: number
  setup(g: Game): void
  enter?(g: Game): void
  frame?(g: Game): void
  begin?(g: Game): void
  act?(g: Game, u: number): void
  finish?(g: Game): void
  end?(g: Game, t: number): void
}
export const DT = 1/60
export const sat = (x: number) => Math.max(0,Math.min(1,x))
export const angle = (v: number) => Math.atan2(Math.sin(v),Math.cos(v))
export const toward = (v:number,d:number) => Math.max(-d,Math.min(d,v))
export const dist = (a:{x:number;z:number}, b:{x:number;z:number}) => Math.hypot(a.x-b.x,a.z-b.z)
export const sizes = [0,.34,.36,.4,.62,.72,.96,.96]
export const skill = [0,.06,.28,.45,.66,.8,1,1]
