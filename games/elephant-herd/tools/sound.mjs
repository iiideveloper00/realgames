// 離線算出每個音效的波形：量峰值、響度，手機喇叭聽得到的部分（250 Hz 以上）占多少，並輸出 wav 做頻譜圖
import puppeteer from 'puppeteer-core'; import { writeFileSync, mkdirSync } from 'node:fs'
mkdirSync('.tmp/snd',{recursive:true})
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,userDataDir:'D:/ClaudeTemp/eh_snd'}),p=await b.newPage()
await p.goto('http://localhost:5315/viewer.html',{waitUntil:'domcontentloaded'})
const names=['trumpet','rumble','call','roar','sneeze','foot','suck','spray','splash','sand','snap','fall','thunder','ok','win']
for(const k of names){
  const r=await p.evaluate(async k=>{
    const {Sound}=await import('/src/core/audio.ts'),R=22050*2,O=new OfflineAudioContext(1,R*4,R),real=window.AudioContext
    window.AudioContext=function(){O.resume=O.suspend=async()=>{};return O};const s=new Sound({save:{settings:{sound:1,music:1}}});s.start();s.play(k,1);window.AudioContext=real
    const buf=(await OfflineAudioContext.prototype.startRendering.call(O)).getChannelData(0)
    const H=new OfflineAudioContext(1,buf.length,R),n=H.createBufferSource(),q=H.createBuffer(1,buf.length,R);q.copyToChannel(buf,0);n.buffer=q
    let x=n;for(let i=0;i<2;i++){const f=H.createBiquadFilter();f.type='highpass';f.frequency.value=250;x.connect(f);x=f}x.connect(H.destination);n.start();const hp=(await H.startRendering()).getChannelData(0)
    const m=a=>{let pk=0,best=0;for(let i=0;i<a.length;i+=2205){let e=0;for(let j=i;j<Math.min(a.length,i+8820);j++){e+=a[j]**2;pk=Math.max(pk,Math.abs(a[j]))}best=Math.max(best,Math.sqrt(e/8820))}return [pk,20*Math.log10(best+1e-9)]}
    return {all:m(buf),hp:m(hp),pcm:Array.from(buf,v=>Math.round(Math.max(-1,Math.min(1,v))*32767))}
  },k)
  const d=Buffer.alloc(44+r.pcm.length*2);d.write('RIFF',0);d.writeUInt32LE(36+r.pcm.length*2,4);d.write('WAVEfmt ',8);d.writeUInt32LE(16,16);d.writeUInt16LE(1,20);d.writeUInt16LE(1,22);d.writeUInt32LE(44100,24);d.writeUInt32LE(88200,28);d.writeUInt16LE(2,32);d.writeUInt16LE(16,34);d.write('data',36);d.writeUInt32LE(r.pcm.length*2,40);r.pcm.forEach((v,i)=>d.writeInt16LE(v,44+i*2));writeFileSync('.tmp/snd/'+k+'.wav',d)
  console.log(k.padEnd(8),'峰值',r.all[0].toFixed(2),'響度',r.all[1].toFixed(1),'dB；手機喇叭聽得到',r.hp[1].toFixed(1),'dB')
}
await b.close()
