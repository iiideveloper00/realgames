/** Load local effects on first use. Missing clips remain silent. */
export class Sound {
  private clips=new Map<string,HTMLAudioElement>()
  private loops=new Set<string>()
  private awake=false
  private paused=false
  volume=.65
  unlock() { this.awake=true }
  play(name:string,loop=false) {
    if (!this.awake || this.paused || !this.volume) return
    let clip=this.clips.get(name)
    if (!clip) {
      clip=new Audio('./audio/'+name+'.mp3')
      this.clips.set(name,clip)
    }
    clip.volume=this.volume*(loop?.37:name==='step'?.29:.78)
    clip.loop=loop
    if (!loop) clip.currentTime=0
    void clip.play().catch(()=>{})
  }
  scene(...names:string[]) {
    for (const name of this.loops) if (!names.includes(name)) {
      const clip=this.clips.get(name)
      clip?.pause()
      if (clip && name==='m_flight') clip.currentTime=0
    }
    this.loops=new Set(names)
    for (const name of names) this.play(name,true)
  }
  gain(name:string,amount:number) {
    const clip=this.clips.get(name)
    if (clip && !this.paused) {
      const v=this.volume*amount
      if (Math.abs(clip.volume-v)>.005 || !v && clip.volume) clip.volume=v
      if (!v && this.loops.delete(name)) clip.pause()
    }
  }
  suspend(value:boolean) {
    this.paused=value
    if (value) for (const clip of this.clips.values()) clip.pause()
    else for (const name of this.loops) this.play(name,true)
  }
}