export const KEY='termite-city-save'
export function localDate(now=new Date()) {
  return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
}
const ordinal=(date:string)=>Date.parse(date+'T00:00:00Z')/86400000
export function dailyPlan(date=localDate()) {
  let seed=Math.imul(ordinal(date),2654435761)
  const draw=()=>{ seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed>>>30 }
  return {date,weather:draw(),shape:draw(),guest:draw(),gain:2+draw()}
}
export type Day=ReturnType<typeof dailyPlan>
export function overnight(s:Save,date=localDate()) {
  if (s.rooms<6 || s.lastDay>=date) return 0
  const end=ordinal(date),start=s.lastDay?Math.max(end-7,ordinal(s.lastDay)):end
  let gain=0
  for (let i=start+1;i<=end;i++) gain+=1+(dailyPlan(new Date(i*86400000).toISOString().slice(0,10)).guest%2)
  s.lastDay=date
  s.cm+=gain
  return gain
}
export function buildDay(s:Save,day:Day,marks:Bite[]) {
  if (s.days.some(d=>d.date===day.date)) return
  s.cm+=day.gain
  s.days.push({...day,cm:s.cm})
  s.bites.push(...marks.map(b=>({...b,level:7,shape:day.shape})))
}
export type Bite={level:number,angle:number,height:number,x:number,y:number,z:number,shape?:number}
export function fresh() {
  return {version:1,stamp:0,rooms:0,cm:0,learned:{} as Record<string,boolean>,
    bites:[] as Bite[],round:0,loaded:false,swap:false,volume:.65,help:true,
    stars:[] as number[],assisted:false,seconds:0,
    days:[] as (Day & {cm:number})[],lastDay:'',
    checkpoint:null as null|{level:number,count:number,mouth:number,repair:number,marks:Bite[],date?:string}}
}
export function nextLevel(s:Save) {
  return s.checkpoint?.level??(s.round || s.loaded?1:Math.min(7,s.rooms+1))
}
export function award(s:Save,level:number,time:number) {
  const stars=1+Number(!s.assisted)+Number(time<=[0,75,80,100,110,120,165,95][level])
  s.stars[level-1]=Math.max(s.stars[level-1]||0,stars)
  s.checkpoint=null
  s.assisted=false
  s.seconds=0
  return stars
}
export type Save=ReturnType<typeof fresh>
type Store={getItem(key:string):string|null,setItem(key:string,value:string):void}

/** Keep the original snapshot as a revision token, even across a restart. */
export class Journal {
  data=fresh()
  isolated=false
  private revision:string|null=null
  constructor(private store:Store) {
    try {
      this.revision=store.getItem(KEY)
      if (!this.revision) return
      const parsed=JSON.parse(this.revision)
      if (parsed.version>this.data.version) this.isolated=true
      else Object.assign(this.data,parsed,{version:1})
    } catch { this.isolated=true }
  }
  write() {
    if (this.isolated) return false
    try {
      if (this.store.getItem(KEY)!==this.revision) {
        this.isolated=true
        return false
      }
      this.data.stamp=Math.max(Date.now(),this.data.stamp+1)
      const raw=JSON.stringify(this.data)
      this.store.setItem(KEY,raw)
      this.revision=raw
      return true
    } catch { return false }
  }
}
