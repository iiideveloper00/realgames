import { download } from './core/download'
// 聲音：載入時先解碼，第一次觸控才啟動；配樂交叉淡接、用到才下載；切到背景就停
import { VOICED } from './game/lines'
const ONE = ['step', 'bite', 'grab', 'deliver', 'hurt', 'land', 'rally', 'sandthrow', 'snap', 'spider', 'aim', 'leap', 'thump', 'rattle', 'shake', 'spiderdie', 'escape', 'giant', 'drop', 'ui', 'win', 'hatch', 'dig', 'thunder', 'hook', 'splash', 'clunk', 'flip', 'tink', 'scrape', 'charge', 'hey', 'drum', 'star'] as const
const LOOP = ['amb', 'rain', 'phero', 'sand', 'haul', 'vac', 'night'] as const
const MUSIC = ['explore', 'danger', 'nest', 'storm', 'kitchen', 'machine', 'daily', 'pot', 'flight'] as const
const FIXED = ['win', 'giant', 'thunder', 'ui', 'star', 'drum', 'clunk']
export type Sfx = (typeof ONE)[number]
export type Tune = (typeof MUSIC)[number]
export class Audio {
  ctx: AudioContext | null = null; private buf = new Map<string, AudioBuffer>(); private master!: GainNode; private mg!: GainNode; private sg!: GainNode; private vg!: GainNode; private loops = new Map<string, { g: GainNode; v: number }>(); private lv = new Map<(typeof LOOP)[number], number>(); private cur = ''; private want = ''; private tracks = new Map<string, { g: GainNode; s: AudioBufferSourceNode }>(); private last = new Map<string, number>(); music = 0.7; sfx = 0.9; speech = 0.9; private sandV = 0; private haulV = 0; played: string[] = []; private getting = new Set<string>(); private bad = new Map<string, number>(); private live = 0; private mute = false; private gone = false; private voice: AudioBufferSourceNode | null = null
  async start(warm = false) {
    if (this.ctx) { this.sync(); return }
    const C = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext; if (!C) return; const c = (this.ctx = new C()); if (!warm) this.sync(); this.master = c.createGain(); const cp = c.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 5; this.master.connect(cp).connect(c.destination); this.mg = c.createGain(); this.sg = c.createGain(); this.vg = c.createGain(); for (const g of [this.mg, this.sg, this.vg]) g.connect(this.master); this.volume(this.music, this.sfx, this.speech)
    await Promise.all(['ui','bite','step'].map(n=>this.get(n)))
  }
  // 只在該環境真正出聲時解碼，避免在首頁抓完所有音軌。
  private async loopWhenReady(n:(typeof LOOP)[number]){
    await this.get(n)
    const c=this.ctx,b=this.buf.get(n)
    if(!c||!b||this.loops.has(n))return
    const s=c.createBufferSource(),g=c.createGain()
    s.buffer=b;s.loop=true;s.loopStart=.06;s.loopEnd=b.duration-.06;g.gain.value=0
    s.connect(g).connect(this.sg);s.start();this.loops.set(n,{g,v:0})
    this.level(n,this.lv.get(n)??0)
  }
  private async get(n: string) { const c = this.ctx; if (!c || this.buf.has(n) || this.getting.has(n) || (this.bad.get(n) ?? 0) > 2) return; this.getting.add(n); try { const r = await download(`./audio/${n}.mp3`,12000); this.buf.set(n, await c.decodeAudioData(await r.arrayBuffer())) } catch (e) { this.bad.set(n, (this.bad.get(n) ?? 0) + 1); console.warn('audio', n, String(e)) } this.getting.delete(n) }
  volume(m: number, s: number, v = this.speech) { this.music = m; this.sfx = s; this.speech = v; if (this.ctx) { this.mg.gain.value = m * 0.55; this.sg.gain.value = s; this.vg.gain.value = v } }
  play(n: Sfx, vol = 1, rate = 0) { if(n==='step'&&!this.buf.has('grab'))void this.get('grab'); if(n==='grab'||n==='bite')void this.get('deliver'); const c = this.ctx, b = this.buf.get(n); this.played.push(n); if (this.played.length > 60) this.played.shift(); if(c&&!b&&!this.getting.has(n)){
      const started=c.currentTime
      void this.get(n).then(()=>{if(this.buf.has(n)&&c.currentTime-started<.35)this.play(n,vol,rate)})
    }
    if (!c || !b || this.live > 15 /* 同時最多十六個，擠在一起反而糊 */) return; const t = c.currentTime; if (t - (this.last.get(n) ?? -9) < (n === 'step' ? 0.05 : 0.045)) return; this.last.set(n, t); const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = rate || (FIXED.includes(n) ? 1 : 0.9 + Math.random() * 0.2); g.gain.value = vol; s.connect(g).connect(this.sg); this.live++; s.onended = () => { if(this.ctx===c)this.live-- }; s.start() }
  level(n: (typeof LOOP)[number], v: number) { this.lv.set(n, v); const l = this.loops.get(n); if (!l&&v>0&&this.ctx&&!this.getting.has(n)&&(this.bad.get(n)??0)<3) void this.loopWhenReady(n); if (l && this.ctx && Math.abs(l.v - v) > 0.01) { l.v = v; l.g.gain.setTargetAtTime(v, this.ctx.currentTime, 0.18) } }
  loop(n: (typeof LOOP)[number], on: boolean) { this.level(n, on ? 0.5 : 0) }
  sand(v: number) { this.sandV = Math.max(this.sandV, v) }
  haul(v: number) { this.haulV = Math.max(this.haulV, Math.min(1, v)) }
  update(dt: number) { this.level('sand', Math.round(this.sandV * 8) / 12); this.level('haul', Math.round(this.haulV * 8) / 18); this.sandV = Math.max(0, this.sandV - dt * 2); this.haulV = Math.max(0, this.haulV - dt * 2) }
  playMusic(n: Tune) {
    this.want = n; const c = this.ctx; if (!c || this.cur === n || this.getting.has(n) || (this.bad.get(n) ?? 0) > 2) return; const b = this.buf.get(n); if (!b) { void this.get(n).then(() => { if (this.want === n && this.buf.has(n)) this.playMusic(n) }); return } this.cur = n; const t = c.currentTime
    for (const [k, v] of this.tracks) if (k !== n) { v.g.gain.setTargetAtTime(0, t, 0.8); v.s.stop(t + 5); this.tracks.delete(k) }
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = 0.05; s.loopEnd = b.duration - 0.05; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 2.2); s.connect(g).connect(this.mg); s.start(); this.tracks.set(n, { g, s })
  }
  /** 台詞：說話時配樂退後；檔案用到才下載，沒有檔案就只有字幕 */
  async say(id: string) { const c = this.ctx; if (!c || !VOICED.has(id)) return; const k = 'v_' + id; await this.get(k); const b = this.buf.get(k); if (!b || c!==this.ctx) return; try { this.voice?.stop() } catch { /* 已經播完 */ } const s = c.createBufferSource(); s.buffer = b; s.connect(this.vg); s.start(); this.voice = s; const t = c.currentTime; this.mg.gain.setTargetAtTime(this.music * 0.26, t, 0.15); this.mg.gain.setTargetAtTime(this.music * 0.55, t + b.duration, 0.5) }
  /** 遊戲自己的暫停頁 */ hidden(h: boolean) { this.mute = h; this.sync() }
  /** 整個停住：切到背景、外層開了選單、手機直拿 */ away(h: boolean) { this.gone = h; this.sync() }
  /** 該安靜就安靜，不該安靜但還沒開（第一次觸控之前瀏覽器不給開）就再試一次 */
  sync() {
    const c=this.ctx, quiet=this.mute||this.gone
    if(!c)return
    if(c.state==='closed'){
      if(quiet)return
      this.ctx=null; this.voice=null; this.live=0; this.cur=''
      this.loops.clear(); this.tracks.clear(); this.last.clear()
      void this.start().then(()=>{
        for(const [name,v] of this.lv)this.level(name,v)
        if(this.want)this.playMusic(this.want as Tune)
      }).catch(()=>{})
      return
    }
    if(quiet?c.state==='running':c.state!=='running')void (quiet?c.suspend():c.resume()).catch(()=>{})
  }
}
