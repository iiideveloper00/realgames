import {V} from '../core/math'
import {Goal,Action} from './guide'
import {Save,dailyPlan} from './save'
import {Siege} from './levels/siege'
import {Roof} from './levels/l1'
import {Works} from './levels/works'
export type EventName=Action|'step'|'star'|'win'|'crumble'|'dry'|'hiss'|'wings'|'wind'|'quake'|'rise'|'lick'|'thunder'
export type Input={x:number,y:number,right:V,up:V,press:boolean,tap:boolean,ground?:V}
export function controls():Input {
  return {x:0,y:0,right:new V(1,0,0),up:new V(0,0,-1),press:false,tap:false}
}
export interface Level {
  goal:Goal
  steps:readonly string[]
  step:number
  done:boolean
  tick(dt:number,input:Input):void
}
export type Encounter='soldiers'|'aardvark'|'swarm'
export type Game=Roof|Works|Siege
export const daily=(save:Save,date?:string)=>new Works(save,4,dailyPlan(date))
export const levels:((save:Save)=>Game)[]=[save=>new Roof(save),
  save=>new Works(save,2),save=>new Works(save,3),save=>new Works(save,4),
  save=>new Siege(save,5),save=>new Siege(save,6),save=>daily(save,save.checkpoint?.date)]
