import type { Colony, LevelId } from './contract'
import { counts, grow, makeColony, mature, size } from './colony'
import { localDate } from './daily'

export const KEY='bee-kingdom-save'
export const levels:LevelId[]=['first','dance','fan','rain','hornet','swarm']
export interface SaveData {
  version:number
  timestamp:number
  stars:Partial<Record<LevelId,number>>
  best:Partial<Record<LevelId,number>>
  colony:Colony
  learned:Record<string,boolean>
  daily:{date:string; seed:number; stars:number} | null
  lastDate:string
  checkpoint?:string
}
export function newSave(today=localDate()):SaveData {
  return { version:1,timestamp:0,stars:{},best:{},colony:makeColony(),learned:{},daily:null,lastDate:today }
}
export const nextLevel=(s:SaveData):LevelId=>levels.find(level=>!s.stars[level]) ?? 'daily'

// 本機年月日先映到同一時區再相減，跨夏令時間也只前進一天。
function dayNumber(date:string) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN
  const t=Date.parse(date+'T00:00:00Z')
  return Number.isFinite(t) && new Date(t).toISOString().slice(0,10)===date ? t/86400000 : NaN
}
export function applyDays(s:SaveData,today=localDate()) {
  const days=dayNumber(today)-dayNumber(s.lastDate)
  if(!(days>0)) return 0
  s.lastDate=today
  return mature(s.colony,days)
}

const digits='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'
function encode(c:Colony) {
  let data=''
  for(let i=0;i<size;i++) {
    data+=digits[c.kind[i]]+digits[Math.round(c.fill[i]*63)]+digits[Math.round(c.tint[i]*63)]
  }
  return data
}
function valid(n:number) { return Number.isSafeInteger(n) && n>=0 }
function decode(text:string|null) {
  if(!text) return null
  try {
    const raw=JSON.parse(text)
    const c=raw.colony
    if(raw.version!==1 || !valid(raw.timestamp) || !Number.isFinite(dayNumber(raw.lastDate))
      || typeof c.data!=='string' || c.data.length!==size*3 || !valid(c.bees) || !valid(c.sheets)
      || c.sheets>4 || !valid(c.days) || !valid(c.version)) return null
    const s=newSave(raw.lastDate)
    s.timestamp=raw.timestamp
    for(const id of [...levels,'daily'] as LevelId[]) {
      if(valid(raw.stars[id]) && raw.stars[id]<=3) s.stars[id]=raw.stars[id]
      if(Number.isFinite(raw.best[id]) && raw.best[id]>0) s.best[id]=raw.best[id]
    }
    for(const [key,v] of Object.entries(raw.learned)) if(v===true) s.learned[key]=true
    const d=raw.daily
    if(d && Number.isFinite(dayNumber(d.date)) && valid(d.seed) && valid(d.stars) && d.stars<=3) s.daily=d
    if(typeof raw.checkpoint==='string') s.checkpoint=raw.checkpoint
    const out=s.colony
    out.bees=c.bees
    out.sheets=c.sheets
    out.days=c.days
    out.version=c.version
    for(let i=0;i<size;i++) {
      const k=digits.indexOf(c.data[3*i]), f=digits.indexOf(c.data[3*i+1]), t=digits.indexOf(c.data[3*i+2])
      if(k<0 || k>7 || f<0 || t<0) return null
      out.kind[i]=k
      out.fill[i]=f/63
      out.tint[i]=t/63
    }
    grow(out,counts[0])
    return s
  } catch { return null }
}
const memory=new Map<string,string>()
function read(key:string) {
  try { if(globalThis.localStorage) return globalThis.localStorage.getItem(key) } catch { /* 私密模式 */ }
  return memory.get(key)??null
}
function write(key:string,data:string) {
  try {
    if(globalThis.localStorage) {
      globalThis.localStorage.setItem(key,data)
      return true
    }
  } catch { return false }
  memory.set(key,data)
  return true
}
const backup=KEY+'-backup'
export function loadSave():SaveData {
  return decode(read(KEY)) ?? decode(read(backup)) ?? newSave()
}

// 測試入口可在第一次搬位置前呼叫，整頁都不再落盤，換關也不會重設。
let blocked=false
export function disableSaving() { blocked=true }
export function saveGame(s:SaveData) {
  if(blocked || s.version!==1) return false
  const raw=read(KEY)
  let head
  try { head=JSON.parse(raw??'null') } catch { /* 用上一份完整資料修復 */ }
  if(head?.version>1) return false
  const current=decode(raw)
  const disk=current??decode(read(backup))
  if(disk && disk.timestamp>s.timestamp) return false
  const timestamp=Math.max(Date.now(),s.timestamp+1)
  const c=s.colony
  const data=JSON.stringify({...s,timestamp,colony:{data:encode(c),bees:c.bees,sheets:c.sheets,days:c.days,version:c.version}})
  if(current && raw) write(backup,raw)
  if(!write(KEY,data)) return false
  if(!disk) write(backup,data)
  s.timestamp=timestamp
  return true
}
export { localDate, localDate as today } from './daily'
export { loadSave as load, newSave as freshSave, saveGame as writeSave, saveGame as save }
