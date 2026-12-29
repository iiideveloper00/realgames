// 全部音效即時合成；配樂與語音是檔案。三條音量線：音樂、音效、語音。iOS 需第一次觸控後 resume。
type Src = { s: AudioBufferSourceNode; g: GainNode; f: BiquadFilterNode; gain?: number; freq?: number }
export class Sound {
  ac: AudioContext | null = null; music!: GainNode; sfx!: GainNode; voice!: GainNode; private out!: GainNode; private noise!: AudioBuffer; private loops: Record<string, Src> = {}; private mus: { name: string; el: HTMLAudioElement; g: GainNode } | null = null; vol = { music: 0.6, sfx: 0.9, voice: 1 }; private want = ''; private bph = 0; private last: Record<string, number> = {}; private sirenN: { o: OscillatorNode; g: GainNode } | null = null; voices = new Set<string>(); private vEl: HTMLAudioElement | null = null; tracks = new Set<string>(); muted = false
  /** 停在背景：手指碰到也不要自己響起來 */ private held = false
  /** 回到前景但還停在暫停頁：先不放音樂，手指碰到再醒 */ release() { this.held = false }
  /** music＝可以放配樂（暫停頁上不要自己響起來） */
  unlock(got?: AudioContext, music = true) {
    if (this.ac) { if (this.held) return; if (this.ac.state !== 'running') void this.ac.resume().catch(() => {}); /* 之前被瀏覽器擋下來的配樂，趁這一下再放 */ if (music && this.mus?.el.paused) void this.mus.el.play().catch(() => {}); return }
    const AC = window.AudioContext ?? (window as never as { webkitAudioContext: typeof AudioContext }).webkitAudioContext; if (!got && !AC) return; const ac = (this.ac = got ?? new AC()); this.out = ac.createGain(); const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; this.out.connect(c).connect(ac.destination)
    const mk = (v: number) => { const g = ac.createGain(); g.gain.value = v; g.connect(this.out); return g }; this.music = mk(this.vol.music); this.sfx = mk(this.vol.sfx); this.voice = mk(this.vol.voice)
    this.epoch++; this.ambientWork = this.ambient(ac)
    if (this.want) this.play(this.want)
  }
  // 只有解鎖需要手勢。三秒環境音的取樣分到後續影格，第一下仍有按鍵音。
  private ambientWork?: Generator<void>
  warmAudio() {
    if (!this.ambientWork) return
    const start = performance.now()
    while (performance.now()-start < 1) if (this.ambientWork.next().done) { this.ambientWork=undefined; break }
  }
  epoch=0 // 音源就緒或靜音後，停車也要重送環境聲。
  private *ambient(ac: AudioContext) {
    const n = ac.sampleRate * 3, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0)
    for (let i = 0; i < n;) {
      const end = Math.min(i+8192,n)
      for (; i < end; i++) d[i] = Math.random() * 2 - 1
      yield
    }
    this.noise = b
    // 火的劈啪：稀疏脈衝
    const cb = ac.createBuffer(1, n, ac.sampleRate), e = cb.getChannelData(0); for (let k = 0; k < 95; k++) { const p = (Math.random() * (n - 3000)) | 0, a = Math.random() ** 2.5, L = 60 + Math.random() * 700; for (let i = 0; i < L * 4; i++) e[p + i] += (Math.random() * 2 - 1) * a * Math.exp(-i / L); if (k%6===5) yield }
    const loop = (name: string, buf: AudioBuffer, type: BiquadFilterType, f: number, q = 0.7, rate = 1) => { const s = ac.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; const F = ac.createBiquadFilter(); F.type = type; F.frequency.value = f; F.Q.value = q; const g = ac.createGain(); g.gain.value = 0; s.connect(F).connect(g).connect(this.sfx); s.start(0, Math.random() * 2); this.loops[name] = { s, g, f: F } }
    this.epoch++
    loop('fire', b, 'lowpass', 380); loop('crackle', cb, 'highpass', 700); loop('roar', b, 'lowpass', 110, 1.2, 0.6); loop('water', b, 'bandpass', 1500, 0.5); loop('hiss', b, 'highpass', 3800, 0.5); loop('breath', b, 'bandpass', 900, 1.6); loop('amb', b, 'lowpass', 240, 0.4, 0.5)
  }
  setVol(k: 'music' | 'sfx' | 'voice', v: number) { this.vol[k] = v; if (this.ac) this[k].gain.setTargetAtTime(v, this.ac.currentTime, 0.05) }
  private lv(n: string, v: number, f?: number) { const l = this.loops[n]; if (!l || !this.ac) return; const t = this.ac.currentTime; if (l.gain !== v) l.g.gain.setTargetAtTime(l.gain = v, t, 0.08); if (f && l.freq !== f) l.f.frequency.setTargetAtTime(l.freq = f, t, 0.1) }
  /** 每幀更新環境聲 */
  mix(o: { fire: number; roar: number; flow: number; fog: boolean; steam: number; breath: number; rate: number; mask: boolean; low: boolean; amb: number }) {
    if (!this.ac) return; this.lv('fire', o.fire * 0.5, 300 + o.fire * 260); this.lv('crackle', Math.min(0.5, o.fire * 0.6)); this.lv('roar', o.roar * 1.1); this.lv('water', o.flow * (o.fog ? 0.16 : 0.26), o.fog ? 3000 : 1250); this.lv('hiss', Math.min(0.3, o.steam * 0.3)); this.lv('amb', o.amb * 0.12)
    const p = o.breath % 1, inh = p < 0.4; this.lv('breath', o.mask ? (inh ? Math.sin((p / 0.4) * 3.14) * 0.10 : p < 0.85 ? Math.sin(((p - 0.4) / 0.45) * 3.14) * 0.055 : 0) * Math.min(1.6, 0.8 + o.rate) : 0, inh ? 1250 : 520); if (o.mask && this.bph > 0.9 && p < 0.1) this.click(0.05, 1900); this.bph = p; if (o.low) this.every('low', 1.1, () => { this.must = true; this.tone(2050, 0.09, 0.10, 'square'); this.tone(2050, 0.09, 0.10, 'square', 0.16); this.must = false })
  }
  silence() { this.epoch++; for (const k in this.loops) this.lv(k, 0); this.siren(0) }
  private every(k: string, s: number, f: () => void) { const t = performance.now() / 1000; if (t - (this.last[k] ?? -9) < s) return; this.last[k] = t; f() }
  /** 同時排著幾個短音：太多手機會破音，裝飾的先不放 */ private n = 0; private must = false; private full(k = 90) { return this.n >= k && !this.must } private count(s: AudioScheduledSourceNode, g:GainNode) { this.n++; s.onended = () => {this.n--;s.disconnect?.();g.disconnect?.()} }
  tone(f: number, dur: number, v: number, type: OscillatorType = 'sine', at = 0, to = f, pan = 0) { const ac = this.ac; if (!ac || this.full()) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(0.012, dur * 0.2)); g.gain.exponentialRampToValueAtTime(0.0006, t + dur); o.connect(g); this.pan(g, pan); this.count(o,g); o.start(t); o.stop(t + dur + 0.02) }
  burst(f: number, q: number, dur: number, v: number, type: BiquadFilterType = 'bandpass', at = 0, to = f, pan = 0, att = 0.004) { const ac = this.ac; if (!ac || !this.noise || this.full()) return; const t = ac.currentTime + at, s = ac.createBufferSource(), F = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.noise; F.type = type; F.Q.value = q; F.frequency.setValueAtTime(f, t); F.frequency.exponentialRampToValueAtTime(Math.max(25, to), t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(0.0006, t + dur); s.connect(F).connect(g); this.pan(g, pan); this.count(s,g); s.start(t, Math.random() * 2, dur + 0.1) }
  private pan(g: GainNode, p: number) { const ac = this.ac!; if (p && ac.createStereoPanner) { const n = ac.createStereoPanner(); n.pan.value = Math.max(-1, Math.min(1, p)); g.connect(n).connect(this.sfx) } else g.connect(this.sfx) }
  click(v = 0.08, f = 2400) { this.burst(f, 3, 0.03, v) }
  ui() { this.tone(620, 0.07, 0.09, 'triangle'); this.click(0.05) } ok() { [523, 659, 784].forEach((f, i) => this.tone(f, 0.3, 0.12, 'triangle', i * 0.08)) } win() { [392, 523, 659, 784, 1046].forEach((f, i) => { this.tone(f, 0.6, 0.12, 'triangle', i * 0.11); this.tone(f / 2, 0.7, 0.06, 'sine', i * 0.11) }) } star(i: number) { this.tone(880 * 2 ** (i / 6), 0.5, 0.12, 'triangle'); this.tone(1760 * 2 ** (i / 6), 0.4, 0.05) } fail() { this.tone(330, 0.5, 0.12, 'triangle', 0, 240); this.tone(220, 0.8, 0.12, 'triangle', 0.25, 150) }
  /** 火被壓滅：一聲長嘶加兩個往上的音 */
  douse(p = 0) { this.burst(5200, 0.7, 0.9, 0.3, 'highpass', 0, 2600, p); this.tone(587, 0.16, 0.09, 'triangle', 0.05, 587, p); this.tone(880, 0.32, 0.1, 'triangle', 0.15, 880, p) }
  step(h: number) { this.burst(150 + Math.random() * 60, 1, 0.09, 0.26 * h, 'lowpass'); this.burst(1700, 0.8, 0.05, 0.035 * h, 'bandpass', 0.01) }
  radio() { this.burst(2100, 1.5, 0.12, 0.09); this.tone(1400, 0.05, 0.05, 'square', 0.1) } touch(hot: number) { this.burst(500, 1, 0.08, 0.12); if (hot > 0.5) this.burst(5200, 0.7, 0.6, 0.10 * hot, 'highpass', 0.05) } latch() { this.burst(1500, 5, 0.05, 0.3); this.burst(900, 4, 0.06, 0.25, 'bandpass', 0.07) } creak() { for (let i = 0; i < 5; i++) this.tone(170 + Math.random() * 130, 0.16, 0.035, 'sawtooth', i * 0.09, 130 + Math.random() * 190) }
  axe(metal: boolean) { this.burst(190, 0.9, 0.2, 0.85, 'lowpass'); this.burst(metal ? 2600 : 900, metal ? 7 : 1.2, metal ? 0.35 : 0.13, 0.42); if (metal) this.tone(1240, 0.5, 0.09, 'triangle', 0, 1180) } crash() { this.burst(260, 0.8, 0.5, 0.9, 'lowpass'); for (let i = 0; i < 6; i++) this.burst(600 + Math.random() * 1200, 2, 0.12, 0.3, 'bandpass', Math.random() * 0.35) } glass(p = 0) { this.burst(5200, 0.6, 0.35, 0.4, 'highpass', 0, 5200, p); for (let i = 0; i < 12; i++) this.tone(2300 + Math.random() * 4200, 0.12 + Math.random() * 0.2, 0.05, 'sine', Math.random() * 0.45, 2300 + Math.random() * 3000, p) }
  boom(v = 1) { this.burst(130, 0.6, 2.2, 1.5 * v, 'lowpass', 0, 38); this.burst(700, 0.4, 1.1, 0.6 * v, 'lowpass', 0, 90); this.tone(62, 1.6, 0.8 * v, 'sine', 0, 26) } suck() { this.burst(220, 0.9, 1.6, 0.6, 'bandpass', 0, 1500, 0, 1.45) } flare() { this.burst(240, 0.5, 0.9, 0.9, 'lowpass', 0, 90); this.burst(4200, 0.5, 0.6, 0.2, 'highpass') } groan() { this.tone(74, 1.2, 0.32, 'sawtooth', 0, 52); this.burst(240, 5, 0.9, 0.3, 'bandpass', 0.1, 120) }
  cough(p: number, v: number, hi = 1) { for (let i = 0; i < 2 + ((Math.random() * 2) | 0); i++) { const t = i * 0.33 + Math.random() * 0.05; this.burst(620 * hi, 1.6, 0.17, 0.75 * v, 'bandpass', t, 380 * hi, p); this.burst(1500 * hi, 2.2, 0.12, 0.35 * v, 'bandpass', t, 1100 * hi, p); this.tone(170 * hi, 0.13, 0.10 * v, 'sawtooth', t, 110 * hi, p) } }
  knock(p: number, v: number) { for (let i = 0; i < 3; i++) { this.burst(260, 2.5, 0.09, 1.1 * v, 'bandpass', i * 0.24, 200, p); this.burst(95, 1, 0.1, 0.8 * v, 'lowpass', i * 0.24, 80, p) } }
  meow(p: number, v: number) { const ac = this.ac; if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), F = ac.createBiquadFilter(), g = ac.createGain(), d = 0.55 + Math.random() * 0.25; o.type = 'sawtooth'; o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(790, t + d * 0.35); o.frequency.linearRampToValueAtTime(430, t + d); F.type = 'bandpass'; F.Q.value = 3.2; F.frequency.setValueAtTime(900, t); F.frequency.linearRampToValueAtTime(2100, t + d * 0.4); F.frequency.linearRampToValueAtTime(950, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.3 * v, t + 0.07); g.gain.setValueAtTime(0.3 * v, t + d * 0.6); g.gain.linearRampToValueAtTime(0, t + d); o.connect(F).connect(g); this.pan(g, p); o.start(t); o.stop(t + d) }
  bark(p: number, v: number) { for (let i = 0; i < 2; i++) { const t = i * 0.34; this.tone(420, 0.15, 0.4 * v, 'sawtooth', t, 190, p); this.burst(900, 1.4, 0.14, 0.7 * v, 'bandpass', t, 500, p) } }
  private sirenLevel = 0
  siren(v: number) { const ac = this.ac; if (!ac) return; if (!this.sirenN) { if (v <= 0) return; const o = ac.createOscillator(), F = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 780; l.type = 'triangle'; l.frequency.value = 0.42; lg.gain.value = 330; l.connect(lg).connect(o.frequency); F.type = 'bandpass'; F.frequency.value = 1150; F.Q.value = 0.8; g.gain.value = 0; o.connect(F).connect(g).connect(this.sfx); o.start(); l.start(); this.sirenN = { o, g } } if (v === this.sirenLevel) return; this.sirenLevel = v; this.sirenN.g.gain.setTargetAtTime(v * 0.16, ac.currentTime, 0.15) }
  /** 接到人：樓下一片掌聲、口哨 */
  cheer() { if (this.full(56)) return; for (let i = 0; i < 46 && !this.full(56); i++) { const t = Math.random() ** 1.3 * 1.9; this.burst(1150 + Math.random() * 1100, 1.1, 0.045, 0.16 * (1 - t / 2.6), 'bandpass', t, 900, Math.random() * 1.6 - 0.8, 0.002) } this.burst(620, 2.2, 1.7, 0.34, 'bandpass', 0.05, 900, 0, 0.35); this.burst(1050, 2.6, 1.4, 0.16, 'bandpass', 0.15, 1350, 0, 0.3); this.tone(1750, 0.16, 0.05, 'sine', 0.25, 2500, 0.4); this.tone(2500, 0.32, 0.05, 'sine', 0.42, 1900, 0.4) }
  /** 窗邊有人喊「喂」：兩聲往上揚的喉音 */
  hey(p: number, hi = 1) { for (const t of [0, 0.42]) { this.tone(190 * hi, 0.3, 0.11, 'sawtooth', t, 265 * hi, p); this.burst(720 * hi, 3.5, 0.3, 0.4, 'bandpass', t, 1150 * hi, p, 0.05) } }
  /** 隊友在車上按兩聲短喇叭：漂亮 */
  toot() { for (const t of [0.12, 0.36]) for (const f of [349, 440]) this.tone(f, t > 0.2 ? 0.26 : 0.13, 0.1, 'sawtooth', t, f * 0.99) }
  horn() { for (const f of [233, 294, 370]) this.tone(f, 0.75, 0.2, 'sawtooth', 0, f * 0.985) } brake() { this.burst(2600, 0.5, 0.7, 0.24, 'highpass', 0, 1400) } /** 警報一定要聽得到 */ alarm() { this.must = true; this.tone(1100, 0.16, 0.12, 'square'); this.tone(830, 0.2, 0.12, 'square', 0.18); this.must = false }
  /** 曲目清單剛到：放現在該放的那首，不是開場那首 */ refresh() { if (this.want) this.play(this.want) }
  private ready = new Map<string, HTMLAudioElement>()
  prepare(name: string) {
    if (!this.ac || !this.tracks.has(name) || this.ready.has(name) || this.mus?.name === name) return
    const el = new Audio(`./music/${name}.m4a`)
    el.preload = 'auto'; this.ready.set(name, el)
    el.onerror = () => { if (this.ready.get(name) === el) this.ready.delete(name) }
  }
  /** 配樂：淡入淡出切換；沒有檔案就安靜 */
  play(name: string) { this.want = name; if (!this.ac || this.mus?.name === name) return; const ac = this.ac, old = this.mus; this.mus = null; if (old) { old.g.gain.setTargetAtTime(0, ac.currentTime, 0.5); setTimeout(() => { old.el.pause(); old.g.disconnect(); old.el.src = '' }, 2200) } if (!name || !this.tracks.has(name)) return; const el = this.ready.get(name) ?? new Audio(`./music/${name}.m4a`); this.ready.delete(name); el.loop = true; /* 抓不到就別記著，下次選到同一首再試 */ el.onerror = () => { if (this.mus?.el === el) this.mus = null }; const g = ac.createGain(); g.gain.value = 0; try { ac.createMediaElementSource(el).connect(g).connect(this.music) } catch { return } g.gain.setTargetAtTime(1, ac.currentTime + 0.2, 0.7); /* 停在背景：先記著，回來才放 */ if (!this.held) void el.play().catch(() => {}); this.mus = { name, el, g } }
  private voiceSource?:MediaElementAudioSourceNode
  say(key: string) { if (!this.ac || !this.voices.has(key)) return 0; this.vEl?.pause(); this.voiceSource?.disconnect(); const el = (this.vEl = new Audio(`./voice/${key}.m4a`)); try { this.voiceSource=this.ac.createMediaElementSource(el);this.voiceSource.connect(this.voice) } catch { return 0 } if (!this.held) void el.play().catch(() => {}); return 1 }
  pause(p: boolean) { this.held = p; if (!this.ac) return; if (p) { this.mus?.el.pause(); this.vEl?.pause(); void this.ac.suspend() } else { void this.ac.resume().catch(() => {}); void this.mus?.el.play().catch(() => {}); /* 講到一半被叫停的那句，接著講完 */ const v = this.vEl; if (v && v.paused && !v.ended) void v.play().catch(() => {}) } }
}
