(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var i=(e,t,n,r=.055)=>e.setTargetAtTime(t,n,r),mr=e=>Math.max(0,Math.min(1,e)),cs=[0,4,7,9,12],wc=class{gain;pitch;filter;constructor(e,t,n,r=0,i){this.gain=e.createGain(),this.gain.gain.value=0,this.filter=e.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.frequency.value=n,this.filter.Q.value=i?-.5:2.2;let a=e.createStereoPanner();if(a.pan.value=r,this.filter.connect(a).connect(this.gain).connect(t),i){let t=e.createBufferSource();t.buffer=i,t.loop=!0,t.connect(this.filter),t.start(0,Math.random()*i.duration)}else{let t=e.createOscillator();t.type=`sawtooth`,this.pitch=t.frequency,t.connect(this.filter),t.start()}}play(e,t,n,r=0,a=.065){this.pitch&&i(this.pitch,t,e,.035),r&&i(this.filter.frequency,r,e),i(this.gain.gain,n,e,a)}},e=class{ctx;effects;songs;ambience;buzz;left;right;bass;threat;wind;rain;hum;noise;music=.65;sfx=.85;paused=!1;voices=0;lastSpeed=0;vx=0;vz=0;bird=4;ping=0;build=0;last=new Map;buffer=new Map;track;tail;wanted=``;request=0;wave;unlock(){if(!this.paused){if(!this.ctx)try{let e=new AudioContext({latencyHint:`interactive`}),t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,t.attack.value=.004,t.release.value=.19,t.connect(e.destination),this.effects=e.createGain(),this.songs=e.createGain(),this.effects.connect(t),this.songs.connect(t),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.wave=e.createPeriodicWave(new Float32Array(5),new Float32Array([0,1,.18,.06,.16]));let r=this.ambience=e.createGain();r.connect(this.effects),this.buzz=new wc(e,r,820),this.left=new wc(e,r,620,-.62),this.right=new wc(e,r,680,.62),this.bass=new wc(e,r,430),this.threat=new wc(e,r,540),this.wind=new wc(e,r,500,-.15,this.noise),this.rain=new wc(e,r,3900,.18,this.noise),this.hum=new wc(e,r,360),this.ctx=e,this.volume(this.music,this.sfx)}catch{return}this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{})}}volume(e,t){this.music=e,this.sfx=t;let n=this.ctx;n&&(i(this.songs.gain,e*.36,n.currentTime),i(this.effects.gain,t,n.currentTime))}pause(e){if(this.paused===e)return;this.paused=e;let t=this.ctx;t&&(e?t.suspend():t.resume()).catch(()=>{})}async musicFor(e){let t=this.ctx;if(!t)return;this.wanted=e;let n=++this.request;if(this.track?.name===e)return;let r=null;if([`meadow`,`hive`,`storm`,`flight`].includes(e)){let i=this.buffer.get(e);if(i||(i=fetch(`./audio/`+e+`.mp3`).then(async e=>e.ok?t.decodeAudioData(await e.arrayBuffer()):null).catch(()=>null),this.buffer.set(e,i)),r=await i,n!==this.request)return}let a=t.currentTime;if(i(this.ambience.gain,r?.68:1,a,.48),this.tail&&(this.tail.source.stop(),this.tail.gain.disconnect()),this.tail=this.track,this.track){let e=this.track,t=e.gain.gain.value;e.gain.gain.cancelScheduledValues(a),e.gain.gain.setValueAtTime(t,a),e.gain.gain.linearRampToValueAtTime(0,a+1.7),e.source.stop(a+1.75),e.source.onended=()=>{this.tail===e&&(this.tail=void 0)},this.track=void 0}if(!r)return;let o=t.createBufferSource(),s=t.createGain();o.buffer=r,o.loop=!0,s.gain.setValueAtTime(0,a).linearRampToValueAtTime(1,a+1.7),o.connect(s).connect(this.songs),o.start(),this.track={name:e,source:o,gain:s}}note(e,t,n,r,i=0,a=`wood`,o=0){let s=this.ctx;if(!s||!this.sfx||this.voices>=6||this.paused)return;let c=s.currentTime+i,l=s.createGain(),u=s.createStereoPanner(),d;if(a===`noise`){let n=s.createBufferSource(),i=s.createBiquadFilter();n.buffer=this.noise,i.type=`lowpass`,i.frequency.setValueAtTime(e,c).exponentialRampToValueAtTime(t,c+r),n.connect(i).connect(l),d=n}else{let n=s.createOscillator();a===`wood`&&n.setPeriodicWave(this.wave),n.frequency.setValueAtTime(e,c).exponentialRampToValueAtTime(t,c+r*.74),n.connect(l),d=n}u.pan.value=o,l.connect(u).connect(this.effects),l.gain.setValueAtTime(0,c).linearRampToValueAtTime(n,c+Math.min(.012,r*.1)).exponentialRampToValueAtTime(1e-4,c+r),this.voices++,d.onended=()=>{this.voices--,u.disconnect()},d.start(c),d.stop(c+r+.01)}touch(){this.note(365,270,.085,.09)}cue(e,t=1){let n=this.ctx;if(!(!n||e!==`star`&&n.currentTime-(this.last.get(e)??-2)<(e===`drop`?.14:.052)))switch(this.last.set(e,n.currentTime),e){case`collect`:case`pollen`:this.note(500,1060,.105,.24);break;case`full`:case`arrive`:this.note(660,660,.13,.34),this.note(990,990,.11,.46,.1);break;case`unload`:case`cellfill`:this.note(225,490,.19,.21),this.note(420,270,.12,.17,.12);break;case`cap`:this.note(1200,230,.34,.11,0,`noise`),this.note(340,170,.18,.16);break;case`build`:{let e=440*2**(cs[this.build++%5]/12);this.note(e*1.01,e,.14,.25);break}case`beat`:case`ballbeat`:this.note(345,190,.24,.19);break;case`perfect`:this.note(1047,1050,.14,.34),this.note(1568,1572,.085,.45,.065);break;case`greet`:case`join`:case`recruit`:this.note(450,690,.1,.18),this.note(710,890,.08,.21,.09);break;case`hatch`:this.note(1300,420,.18,.13,0,`noise`),this.note(470,940,.14,.41,.08);break;case`star`:this.note(740*1.2**mr(t/3),1140+90*t,.14,.52,.22+.28*Math.max(0,t-1));break;case`drop`:case`splash`:this.note(390,1170,.075,.14,0,`sine`,Math.random()*1.6-.8);break;case`thunder`:this.note(800,155,.72,1.85,0,`noise`),this.note(154,63,.22,1.3,.12);break;case`miss`:case`bump`:case`land`:case`enter`:this.note(265,91,.16,.25);break;case`takeoff`:case`exit`:case`fanstart`:this.note(950,400,.14,.36,0,`noise`);break;case`cool`:case`step`:case`win`:this.note(523,784,.12,.32)}}quiet(){if(!this.ctx)return;let e=this.ctx.currentTime;for(let t of[this.buzz,this.left,this.right,this.bass,this.threat,this.wind,this.rain,this.hum])t.play(e,180,0);this.musicFor(``)}update(e,t,n=!1){let r=this.ctx;if(!r)return;let i=e.bee,a=i.v,o=r.currentTime,s=e.place===`hive`,c=Math.hypot(a.x,a.z),l=mr(c/225),u=mr((c-this.lastSpeed)/Math.max(.01,t)/470),d=mr(Math.abs(a.x*this.vz-a.z*this.vx)/Math.max(1,c*this.lastSpeed*t*3));this.vx=a.x,this.vz=a.z,this.lastSpeed=c;let f=i.mode===`dance`||i.waggle>.1,p=i.mode===`collect`,m=f?250:p?365:221+l*32+u*14+d*19+Math.sin(o*19)*2,h=f?.04+.095*(.5+.5*Math.sin(o*42)):p?.094:.126*i.wing;this.buzz.play(o,m,n?0:h,p?1450:790+280*l,f?.012:.054);let g=0,_=e.crowd;for(let e=0;e<_.n;e+=3){let t=e*3,n=_.pos[t]-i.p.x,r=_.pos[t+1]-i.p.y,a=_.pos[t+2]-i.p.z;g+=(.18+.82*_.wing[e])/(1+(n*n+r*r+a*a)/500)}let v=e.swarm.on?e.swarm.pour*(1-.55*e.swarm.gather):0,y=n?0:Math.min(.085,.025*Math.sqrt(g)+.05*v);this.left.play(o,207+7*Math.sin(o*4)-v*47,y),this.right.play(o,216+4*Math.sin(o*5)-v*39,y*.94),this.bass.play(o,122+Math.sin(o*1.5)*3,.129*v);let b=e.hornet;this.threat.play(o,90+Math.sin(o*9)*3+(b.mode===`chase`?9:0),b.on&&!n?.24/(1+b.p.distanceTo(i.p)/39):0),this.hum.play(o,139+Math.sin(o*2),s?.067:0);let x=e.airflow.on?e.airflow.k:0;if(this.wind.play(o,0,s?.14*x:.045+.06*l+.05*e.weather.wind,470+820*l+1520*x),this.rain.play(o,0,s?0:e.weather.rain*.135),!s&&!e.weather.rain&&(this.bird-=t)<=0){let e=1550+Math.random()*760,t=Math.random()*1.8-.9;this.note(e,e*1.41,.026,.22,0,`sine`,t),this.note(e*1.36,e*.95,.019,.19,.136,`sine`,t),this.bird=6+Math.random()*15}let S=e.target;if(S&&e.phase===`play`&&!e.action&&!e.dance.on&&(this.ping-=t)<=0){let e=mr(1-S.dist/(s?10:105));e>0&&this.note(770,810,.028*e,.18,0,`sine`),this.ping=1.35-e}for(let t=0;t<e.events.length;t++)this.cue(e.events[t].type,e.events[t].k);let C=this.music?s?`hive`:e.weather.storm>.45?`storm`:e.swarm.on?`flight`:`meadow`:``;this.wanted!==C&&this.musicFor(C)}},a=function(e){return e[e.None=0]=`None`,e[e.Empty=1]=`Empty`,e[e.Nectar=2]=`Nectar`,e[e.Honey=3]=`Honey`,e[e.Pollen=4]=`Pollen`,e[e.Egg=5]=`Egg`,e[e.Larva=6]=`Larva`,e[e.Brood=7]=`Brood`,e}({}),o=.62,s=o*.866,c=(e,t)=>(e-23.5+(t&1?.25:-.25))*o,l=e=>(17.5-e)*s,u=1e3,d=1001,f=1002,p=1003,m=1004,h=1005,g=1006,_=1007,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,k=1020,A=35902,j=35899,ee=1021,te=1022,ne=1023,M=1026,re=1027,N=1028,ie=1029,ae=1030,oe=1031,se=1033,ce=33776,le=33777,ue=33778,de=33779,fe=35840,pe=35841,me=35842,he=35843,ge=36196,_e=37492,ve=37496,ye=37488,be=37489,xe=37490,Se=37491,Ce=37808,we=37809,Te=37810,Ee=37811,et=37812,tt=37813,nt=37814,rt=37815,it=37816,at=37817,ot=37818,st=37819,ct=37820,lt=37821,ut=36492,P=36494,dt=36495,ft=36283,pt=36284,F=36285,mt=36286,I=2300,L=2301,ht=2302,gt=2303,_t=2400,vt=2401,yt=2402,bt=3200,xt=`srgb`,St=`srgb-linear`,Ct=`linear`,wt=`srgb`,Tt=7680,Et=35044,en=35048,tn=2e3;function nn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var rn={};function an(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function on(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function sn(...e){let t=e.join(` `);t in rn||(rn[t]=!0,R(...e))}var cn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},un=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dn=1234567,fn=Math.PI/180,pn=180/Math.PI;function mn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(un[e&255]+un[e>>8&255]+un[e>>16&255]+un[e>>24&255]+`-`+un[t&255]+un[t>>8&255]+`-`+un[t>>16&15|64]+un[t>>24&255]+`-`+un[n&63|128]+un[n>>8&255]+`-`+un[n>>16&255]+un[n>>24&255]+un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function hn(e,t){return(e%t+t)%t}function gn(e,t,n){return(1-n)*e+n*t}function _n(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function vn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var yn={DEG2RAD:fn,RAD2DEG:pn,generateUUID:mn,clamp:B,euclideanModulo:hn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:gn,damp:function(e,t,n,r){return gn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(hn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(dn=e);let t=dn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*fn},radToDeg:function(e){return e*pn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vn,denormalize:_n},V=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xn.copy(this).projectOnVector(e),this.sub(xn)}reflect(e){return this.sub(xn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xn=new H,Sn=new bn,U=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return sn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Cn.makeScale(e,t)),this}rotate(e){return sn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Cn.makeRotation(-e)),this}translate(e,t){return sn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cn=new U,wn=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tn=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),En=function(){let e={enabled:!0,workingColorSpace:St,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ct:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return sn(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return sn(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[St]:{primaries:t,whitePoint:r,transfer:Ct,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:t,whitePoint:r,transfer:wt,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),e}();function er(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nr,rr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=nn(`canvas`)),nr.width=e.width,nr.height=e.height;let t=nr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=nn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=er(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(er(t[e]/255)*255):t[e]=er(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ir=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(or(r[t].image)):e.push(or(r[t]))}else e=or(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function or(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var sr=0,cr=new H,lr=class e extends ln{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=d,i=d,a=g,o=v,s=ne,c=y,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=mn(),this.name=``,this.source=new ar(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(cr).x}get height(){return this.source.getSize(cr).y}get depth(){return this.source.getSize(cr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case u:e.x-=Math.floor(e.x);break;case d:e.x=e.x<0?0:1;break;case f:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case u:e.y-=Math.floor(e.y);break;case d:e.y=e.y<0?0:1;break;case f:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lr.DEFAULT_IMAGE=null,lr.DEFAULT_MAPPING=300,lr.DEFAULT_ANISOTROPY=1;var ur=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dr=class extends ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ur(0,0,e,t),this.scissorTest=!1,this.viewport=new ur(0,0,e,t),this.textures=[];let r=new lr({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:g,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fr=class extends dr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},hr=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),i=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vr,e,yr)}lookAt(e,t,n){let r=this.elements;return Sr.subVectors(e,t),Sr.lengthSq()===0&&(Sr.z=1),Sr.normalize(),br.crossVectors(n,Sr),br.lengthSq()===0&&(Math.abs(n.z)===1?Sr.x+=1e-4:Sr.z+=1e-4,Sr.normalize(),br.crossVectors(n,Sr)),br.normalize(),xr.crossVectors(Sr,br),r[0]=br.x,r[4]=xr.x,r[8]=Sr.x,r[1]=br.y,r[5]=xr.y,r[9]=Sr.y,r[2]=br.z,r[6]=xr.z,r[10]=Sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],te=r[3],ne=r[7],M=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*ne,i[8]=a*C+o*D+s*j+c*M,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*ne,i[9]=l*C+u*D+d*j+f*M,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*ne,i[10]=p*C+m*D+h*j+g*M,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*ne,i[11]=_*C+v*D+y*j+b*M,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(r[0],r[1],r[2]).length(),o=gr.set(r[4],r[5],r[6]).length(),s=gr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_r.copy(this);let c=1/a,l=1/o,u=1/s;return _r.elements[0]*=c,_r.elements[1]*=c,_r.elements[2]*=c,_r.elements[4]*=l,_r.elements[5]*=l,_r.elements[6]*=l,_r.elements[8]*=u,_r.elements[9]*=u,_r.elements[10]*=u,t.setFromRotationMatrix(_r),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=tn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=tn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new H,_r=new hr,vr=new H(0,0,0),yr=new H(1,1,1),br=new H,xr=new H,Sr=new H,Cr=new hr,wr=new bn,Tr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wr.setFromEuler(this),this.setFromQuaternion(wr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER=`XYZ`;var Er=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ei=0,ti=new H,ni=new bn,ri=new hr,ii=new H,ai=new H,oi=new H,si=new bn,ci=new H(1,0,0),li=new H(0,1,0),ui=new H(0,0,1),di={type:`added`},fi={type:`removed`},pi={type:`childadded`,child:null},mi={type:`childremoved`,child:null},hi=class e extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=mn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Tr,r=new bn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new hr},normalMatrix:{value:new U}}),this.matrix=new hr,this.matrixWorld=new hr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(ci,e)}rotateY(e){return this.rotateOnAxis(li,e)}rotateZ(e){return this.rotateOnAxis(ui,e)}translateOnAxis(e,t){return ti.copy(e).applyQuaternion(this.quaternion),this.position.add(ti.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ci,e)}translateY(e){return this.translateOnAxis(li,e)}translateZ(e){return this.translateOnAxis(ui,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ii.copy(e):ii.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ai,ii,this.up):ri.lookAt(ii,ai,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),ni.setFromRotationMatrix(ri),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,e,oi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,si,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};hi.DEFAULT_UP=new H(0,1,0),hi.DEFAULT_MATRIX_AUTO_UPDATE=!0,hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=class extends hi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_i={type:`move`},vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_i)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},bi={h:0,s:0,l:0},xi={h:0,s:0,l:0};function Si(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,En.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=En.workingColorSpace){return this.r=e,this.g=t,this.b=n,En.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=En.workingColorSpace){if(e=hn(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Si(i,r,e+1/3),this.g=Si(i,r,e),this.b=Si(i,r,e-1/3)}return En.colorSpaceToWorking(this,r),this}setStyle(e,t=xt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=yi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return En.workingToColorSpace(Ci.copy(this),e),Math.round(B(Ci.r*255,0,255))*65536+Math.round(B(Ci.g*255,0,255))*256+Math.round(B(Ci.b*255,0,255))}getHexString(e=xt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=En.workingColorSpace){En.workingToColorSpace(Ci.copy(this),t);let n=Ci.r,r=Ci.g,i=Ci.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=En.workingColorSpace){return En.workingToColorSpace(Ci.copy(this),t),e.r=Ci.r,e.g=Ci.g,e.b=Ci.b,e}getStyle(e=xt){En.workingToColorSpace(Ci.copy(this),e);let t=Ci.r,n=Ci.g,r=Ci.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(xi);let n=gn(bi.h,xi.h,t),r=gn(bi.s,xi.s,t),i=gn(bi.l,xi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new W;W.NAMES=yi;var wi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ti=class extends hi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new H,ea=new H,ta=new H,na=new H,ra=new H,ia=new H,aa=new H,oa=new H,sa=new H,ca=new H,la=new ur,ua=new ur,da=new ur,fa=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ei.subVectors(r,t),ea.subVectors(n,t),ta.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ea),s=Ei.dot(ta),c=ea.dot(ea),l=ea.dot(ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,na)!==null&&na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,na)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,na.x),s.addScaledVector(a,na.y),s.addScaledVector(o,na.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return la.setScalar(0),ua.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(la,i.x),a.addScaledVector(ua,i.y),a.addScaledVector(da,i.z),a}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ea.subVectors(e,t),Ei.cross(ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Ei.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ra.subVectors(r,n),ia.subVectors(i,n),oa.subVectors(e,n);let s=ra.dot(oa),c=ia.dot(oa);if(s<=0&&c<=0)return t.copy(n);sa.subVectors(e,r);let l=ra.dot(sa),u=ia.dot(sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ra,a);ca.subVectors(e,i);let f=ra.dot(ca),p=ia.dot(ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return aa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(aa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pa=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ha):ha.fromBufferAttribute(r,t),ha.applyMatrix4(e.matrixWorld),this.expandByPoint(ha);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ha),ha.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),wa.subVectors(this.max,Ca),_a.subVectors(e.a,Ca),va.subVectors(e.b,Ca),ya.subVectors(e.c,Ca),ba.subVectors(va,_a),xa.subVectors(ya,va),Sa.subVectors(_a,ya);let t=[0,-ba.z,ba.y,0,-xa.z,xa.y,0,-Sa.z,Sa.y,ba.z,0,-ba.x,xa.z,0,-xa.x,Sa.z,0,-Sa.x,-ba.y,ba.x,0,-xa.y,xa.x,0,-Sa.y,Sa.x,0];return!eo(t,_a,va,ya,wa)||(t=[1,0,0,0,1,0,0,0,1],!eo(t,_a,va,ya,wa))?!1:(Ta.crossVectors(ba,xa),t=[Ta.x,Ta.y,Ta.z],eo(t,_a,va,ya,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new H,new H,new H,new H,new H,new H,new H,new H],ha=new H,ga=new pa,_a=new H,va=new H,ya=new H,ba=new H,xa=new H,Sa=new H,Ca=new H,wa=new H,Ta=new H,Ea=new H;function eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ea.fromArray(e,a);let o=i.x*Math.abs(Ea.x)+i.y*Math.abs(Ea.y)+i.z*Math.abs(Ea.z),s=t.dot(Ea),c=n.dot(Ea),l=r.dot(Ea);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var to=new H,no=new V,ro=0,io=class extends ln{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Et,this.updateRanges=[],this.gpuType=T,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),r=vn(r,this.array),i=vn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},ao=class extends io{constructor(e,t,n){super(new Int8Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},co=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},lo=new pa,uo=new H,fo=new H,po=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(fo)),this.expandByPoint(uo.copy(e.center).sub(fo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mo=0,ho=new hr,go=new hi,_o=new H,vo=new pa,yo=new pa,bo=new H,xo=class e extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mo++}),this.uuid=mn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?so:oo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ho.makeRotationFromQuaternion(e),this.applyMatrix4(ho),this}rotateX(e){return ho.makeRotationX(e),this.applyMatrix4(ho),this}rotateY(e){return ho.makeRotationY(e),this.applyMatrix4(ho),this}rotateZ(e){return ho.makeRotationZ(e),this.applyMatrix4(ho),this}translate(e,t,n){return ho.makeTranslation(e,t,n),this.applyMatrix4(ho),this}scale(e,t,n){return ho.makeScale(e,t,n),this.applyMatrix4(ho),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new co(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,vo.min),this.boundingBox.expandByPoint(bo),bo.addVectors(this.boundingBox.max,vo.max),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(vo.min),this.boundingBox.expandByPoint(vo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(vo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(vo.min,yo.min),vo.expandByPoint(bo),bo.addVectors(vo.max,yo.max),vo.expandByPoint(bo)):(vo.expandByPoint(yo.min),vo.expandByPoint(yo.max))}vo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bo.fromBufferAttribute(a,t),o&&(_o.fromBufferAttribute(e,t),bo.add(_o)),r=Math.max(r,n.distanceToSquared(bo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let c=new H,l=new H,u=new H,d=new V,f=new V,p=new V,m=new H,h=new H;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new H,y=new H,b=new H,x=new H;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bo.fromBufferAttribute(e,t),bo.normalize(),e.setXYZ(t,bo.x,bo.y,bo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Et,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Co=new H,wo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix4(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyNormalMatrix(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.transformDirection(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),r=vn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),r=vn(r,this.array),i=vn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){an(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new io(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){an(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},To=new H,Eo=new H,es=new U,ts=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=To.subVectors(n,t).cross(Eo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(To),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||es.getNormalMatrix(e),r=this.coplanarPoint(To).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ns=0,rs=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=mn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tt,this.stencilZFail=Tt,this.stencilZPass=Tt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ts().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},is=new H,as=new H,os=new H,ss=new H,n=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){as.copy(e).add(t).multiplyScalar(.5),os.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(as);let i=e.distanceTo(t)*.5,a=-this.direction.dot(os),o=ss.dot(this.direction),s=-ss.dot(os),c=ss.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(as).addScaledVector(os,d),f}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),r=is.dot(is)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let ne=S/w,M=C/w,re=1/w,N=T-ne*D,ie=E-M*D,ae=O-ne*A,oe=k-M*A,se=j-ne*te,ce=ee-M*te,le=se*oe-ce*ae,ue=N*ce-ie*se,de=ae*ie-oe*N;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},us=new hr,ds=new n,fs=new po,ps=new H,ms=new H,hs=new H,gs=new H,_s=new H,vs=new H,ys=new H,bs=new H,xs=class extends hi{constructor(e=new xo,t=new ls){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){vs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(_s.fromBufferAttribute(s,e),a?vs.addScaledVector(_s,r):vs.addScaledVector(_s.sub(t),r))}t.add(vs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(i),ds.copy(e.ray).recast(e.near),fs.containsPoint(ds.origin)===!1&&(ds.intersectSphere(fs,ps)===null||ds.origin.distanceToSquared(ps)>(e.far-e.near)**2)||(us.copy(i).invert(),ds.copy(e.ray).applyMatrix4(us),(n.boundingBox===null||ds.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ss(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ss(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ss(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ss(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ss(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ms),e.getVertexPosition(c,hs),e.getVertexPosition(l,gs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bs.copy(s),bs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bs);return c<n.near||c>n.far?null:{distance:c,point:bs.clone(),object:e}}(e,t,n,r,ms,hs,gs,ys);if(u){let e=new H;fa.getBarycoord(ys,ms,hs,gs,e),i&&(u.uv=fa.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=fa.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=fa.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};fa.getNormal(ms,hs,gs,t.normal),u.face=t,u.barycoord=e}return u}var Cs=class extends lr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=p,l=p,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ws=class extends io{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new hr,Es=new hr,ec=[],tc=new pa,nc=new hr,rc=new xs,ic=new po,ac=class extends xs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,nc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),tc.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(tc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),ic.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(ic)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rc.geometry=this.geometry,rc.material=this.material,rc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(n),e.ray.intersectsSphere(ic)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ts),Es.multiplyMatrices(n,Ts),rc.matrixWorld=Es,rc.raycast(e,ec);for(let e=0,n=ec.length;e<n;e++){let n=ec[e];n.instanceId=i,n.object=this,t.push(n)}ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(r*this.count),r,this.count,N,T));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oc=new po,sc=new V(.5,.5),cc=new H,lc=class{constructor(e=new ts,t=new ts,n=new ts,r=new ts,i=new ts,a=new ts){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oc)}intersectsSprite(e){return oc.center.set(0,0,0),oc.radius=.7071067811865476+sc.distanceTo(e.center),oc.applyMatrix4(e.matrixWorld),this.intersectsSphere(oc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cc.x=r.normal.x>0?e.max.x:e.min.x,cc.y=r.normal.y>0?e.max.y:e.min.y,cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uc=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dc=new hr,fc=new n,pc=new po,mc=new H,hc=class extends hi{constructor(e=new xo,t=new uc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),pc.radius+=i,e.ray.intersectsSphere(pc)===!1)return;dc.copy(r).invert(),fc.copy(e.ray).applyMatrix4(dc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);mc.fromBufferAttribute(l,n),gc(mc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)mc.fromBufferAttribute(l,a),gc(mc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gc(e,t,n,r,i,a,o){let s=fc.distanceSqToPoint(e);if(s<n){let n=new H;fc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _c=class extends lr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vc=class extends lr{constructor(e,t,n=w,r,i,a,o=p,s=p,c,l=M,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yc=class extends vc{constructor(e,t=w,n=301,r,i,a=p,o=p,s,c=M){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bc=class extends lr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xc=class e extends xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new co(c,3)),this.setAttribute(`normal`,new co(l,3)),this.setAttribute(`uv`,new co(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sc=class e extends xo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new co(i,3)),this.setAttribute(`normal`,new co(i.slice(),3)),this.setAttribute(`uv`,new co(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Cc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new hr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Tc=new H,Ec=new H,el=new r,tl=new r,nl=new r,rl=class extends Cc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Ec.subVectors(n[0],n[1]).add(n[0]),s=Ec);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Tc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Tc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),el.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),tl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),nl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(el.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),tl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),nl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(el.calc(o),tl.calc(o),nl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},il=class e extends Sc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},al=class e extends xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ol=class e extends xo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function sl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ll(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ll(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cl(e){let t={};for(let n=0;n<e.length;n++){let r=sl(e[n]);for(let e in r)t[e]=r[e]}return t}function ll(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ul(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:En.workingColorSpace}var dl={clone:sl,merge:cl},fl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ml=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fl,this.fragmentShader=pl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ur().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new hr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hl=class extends ml{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gl=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_l=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=bt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sl=class extends xl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_t,endingEnd:_t}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vt:i=e,o=2*t-n;break;case yt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case vt:a=e,s=2*n-t;break;case yt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends xl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tu(n,t,g,y,r);i[p]=El(x,o,_,b,m)}return i}};function El(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=El(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yl(t,this.TimeBufferType),this.values=yl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yl(e.times,Array),values:yl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bl(e.settings)&&(n.settings={inTangents:yl(e.settings.inTangents,Array),outTangents:yl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case I:t=this.InterpolantFactoryMethodDiscrete;break;case L:t=this.InterpolantFactoryMethodLinear;break;case ht:t=this.InterpolantFactoryMethodSmooth;break;case gt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return I;case this.InterpolantFactoryMethodLinear:return L;case this.InterpolantFactoryMethodSmooth:return ht;case this.InterpolantFactoryMethodBezier:return gt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bl(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ht,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ru(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nu.prototype.ValueTypeName=``,nu.prototype.TimeBufferType=Float32Array,nu.prototype.ValueBufferType=Float32Array,nu.prototype.DefaultInterpolation=L;var iu=class extends nu{constructor(e,t,n){super(e,t,n)}};iu.prototype.ValueTypeName=`bool`,iu.prototype.ValueBufferType=Array,iu.prototype.DefaultInterpolation=I,iu.prototype.InterpolantFactoryMethodLinear=void 0,iu.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};au.prototype.ValueTypeName=`color`;var ou=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};ou.prototype.ValueTypeName=`number`;var su=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bn.slerpFlat(i,0,a,c-o,a,c,s);return i}},cu=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}};cu.prototype.ValueTypeName=`quaternion`,cu.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends nu{constructor(e,t,n){super(e,t,n)}};lu.prototype.ValueTypeName=`string`,lu.prototype.ValueBufferType=Array,lu.prototype.DefaultInterpolation=I,lu.prototype.InterpolantFactoryMethodLinear=void 0,lu.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};uu.prototype.ValueTypeName=`vector`;var du={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(fu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!fu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function fu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var pu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},mu=class{constructor(e){this.manager=e===void 0?pu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var hu=new WeakMap,gu=class extends mu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=du.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=hu.get(a);e===void 0&&(e=[],hu.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=nn(`img`);function s(){l(),t&&t(this);let n=hu.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}hu.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),du.remove(`image:${e}`);let n=hu.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}hu.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),du.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},_u=class extends mu{constructor(e){super(e)}load(e,t,n,r){let i=new lr,a=new gu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},vu=class extends hi{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yu=class extends vu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bu=new hr,xu=new H,Su=new H,Cu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new hr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lc,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new ur(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(xu),Su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wu=new H,Tu=new bn,Eu=new H,ed=class extends hi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new hr,this.projectionMatrix=new hr,this.projectionMatrixInverse=new hr,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wu,Tu,Eu),Eu.x===1&&Eu.y===1&&Eu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wu,Tu,Eu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wu,Tu,Eu),Eu.x===1&&Eu.y===1&&Eu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wu,Tu,Eu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},td=new H,nd=new V,rd=new V,id=class extends ed{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pn*2*Math.atan(Math.tan(fn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){td.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(td.x,td.y).multiplyScalar(-e/td.z),td.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(td.x,td.y).multiplyScalar(-e/td.z)}getViewSize(e,t){return this.getViewBounds(e,nd,rd),t.subVectors(rd,nd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ad=class extends ed{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},od=class extends Cu{constructor(){super(new ad(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sd=class extends vu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new od}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},cd=class extends xo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ld=-90,ud=1,dd=class extends hi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new id(ld,ud,e,t);r.layers=this.layers,this.add(r);let i=new id(ld,ud,e,t);i.layers=this.layers,this.add(i);let a=new id(ld,ud,e,t);a.layers=this.layers,this.add(a);let o=new id(ld,ud,e,t);o.layers=this.layers,this.add(o);let s=new id(ld,ud,e,t);s.layers=this.layers,this.add(s);let c=new id(ld,ud,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fd=class extends id{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},pd=RegExp(`[\\[\\]\\.:\\/]`,`g`),md=`[^\\[\\]\\.:\\/]`,hd=`((?:WC+[\\/:])*)`.replace(`WC`,md),gd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,md),_d=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,md),vd=RegExp(`^`+hd+`([^\\[\\]:\\/]+)?`+gd+_d+`$`),yd=[`material`,`materials`,`bones`,`map`],bd=class{constructor(e,t,n){let r=n||xd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pd,``)}static parseTrackName(e){let t=vd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xd.Composite=bd,xd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xd.prototype.GetterByBindingType=[xd.prototype._getValue_direct,xd.prototype._getValue_array,xd.prototype._getValue_arrayElement,xd.prototype._getValue_toArray],xd.prototype.SetterByBindingTypeAndVersioning=[[xd.prototype._setValue_direct,xd.prototype._setValue_direct_setNeedsUpdate,xd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xd.prototype._setValue_array,xd.prototype._setValue_array_setNeedsUpdate,xd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xd.prototype._setValue_arrayElement,xd.prototype._setValue_arrayElement_setNeedsUpdate,xd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xd.prototype._setValue_fromArray,xd.prototype._setValue_fromArray_setNeedsUpdate,xd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sd=class extends So{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function Cd(e,t,n,r){let i=function(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case A:case j:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ee:return e*t;case N:case ie:return e*t/i.components*i.byteLength;case ae:case oe:return e*t*2/i.components*i.byteLength;case te:return e*t*3/i.components*i.byteLength;case ne:case se:return e*t*4/i.components*i.byteLength;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:case he:return Math.max(e,16)*Math.max(t,8)/4;case fe:case me:return Math.max(e,8)*Math.max(t,8)/2;case ge:case _e:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ve:case xe:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case we:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Te:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ct:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ut:case P:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ft:case pt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case F:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function wd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Td(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Ed={basic:{uniforms:cl([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:cl([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:cl([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:cl([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:cl([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:cl([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:cl([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:cl([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:cl([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:cl([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:cl([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:cl([K.common,K.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:cl([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};Ed.physical={uniforms:cl([Ed.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var ef={r:0,b:0,g:0},tf=new hr,nf=new U;nf.set(-1,0,0,0,1,0,0,0,1);function rf(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(ef,ul(e)),n.buffers.color.setClear(ef.r,ef.g,ef.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new xs(new xc(1,1,1),new ml({name:`BackgroundCubeMaterial`,uniforms:sl(Ed.backgroundCube.uniforms),vertexShader:Ed.backgroundCube.vertexShader,fragmentShader:Ed.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nf),l.material.toneMapped=En.getTransfer(i.colorSpace)!==wt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xs(new al(2,2),new ml({name:`BackgroundMaterial`,uniforms:sl(Ed.background.uniforms),vertexShader:Ed.background.vertexShader,fragmentShader:Ed.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=En.getTransfer(i.colorSpace)!==wt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function af(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function of(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ts,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lf=4,uf=6,df=20,ff=256,pf=new ad,mf=new W,hf=null,gf=0,_f=0,vf=!1,yf=new H,bf=new H,xf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=yf}=i;hf=this._renderer.getRenderTarget(),gf=this._renderer.getActiveCubeFace(),_f=this._renderer.getActiveMipmapLevel(),vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(hf,gf,_f),this._renderer.xr.enabled=vf,e.scissorTest=!1,Cf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hf=this._renderer.getRenderTarget(),gf=this._renderer.getActiveCubeFace(),_f=this._renderer.getActiveMipmapLevel(),vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:g,minFilter:g,generateMipmaps:!1,type:E,format:ne,colorSpace:St,depthBuffer:!1},r=Sf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=function(e){let t=[],n=[],r=e,i=e-lf+1+uf;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?bf.set(1,r,n):e===1?bf.set(-n,1,-r):e===2?bf.set(-n,r,1):e===3?bf.set(-1,r,-n):e===4?bf.set(-n,-1,r):bf.set(n,r,-1),bf.toArray(l,(e*6+t)*3)}}let u=new xo;u.setAttribute(`position`,new io(c,3)),u.setAttribute(`outputDirection`,new io(l,3)),n.push(new xs(u,null)),r>lf&&r--}return{lodMeshes:n,sizeLods:t}}(r)),this._blurMaterial=function(e,t,n){return new ml({name:`SphericalGaussianBlur`,defines:{SAMPLES:df,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ef(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new ml({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:ff,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ef(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new xs(new xo,e);this._renderer.compile(t,pf)}_sceneToCubeUV(e,t,n,r,i){let a=new id(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(mf),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xs(new xc,new ls({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(mf),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Cf(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Cf(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,pf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-lf?n-d+lf:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Cf(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,pf),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Cf(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,pf)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];Cf(t,3*l*(r>this._lodMax-lf?r-this._lodMax+lf:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,pf)}};function Sf(e,t,n){let r=new fr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Cf(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function wf(){return new ml({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Tf(){return new ml({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ef(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ep=class extends fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _c(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xc(5,5,5),i=new ml({name:`CubemapFromEquirect`,uniforms:sl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=g),new dd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function tp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new xf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new xf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ep(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function np(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&sn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rp(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?so:oo)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function ip(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ap(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function op(e,t,n){let r=new WeakMap,i=new ur;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pr(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function sp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var cp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lp(e,t,n,r,i,a){let o=new fr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new xo;l.setAttribute(`position`,new co([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new co([0,2,0,0,2,0],2));let u=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new xs(l,u),f=new ad(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new fr(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new fr(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},En.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=cp[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var up=new lr,dp=new vc(1,1),fp=new pr,pp=new t,mp=new _c,hp=[],gp=[],_p=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function bp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hp[i];if(a===void 0&&(a=new Float32Array(i),hp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cp(e,t){let n=gp[t];n===void 0&&(n=new Int32Array(t),gp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2fv(this.addr,t),Sp(n,t)}}function Ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xp(n,t))return;e.uniform3fv(this.addr,t),Sp(n,t)}}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4fv(this.addr,t),Sp(n,t)}}function tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;yp.set(r),e.uniformMatrix2fv(this.addr,!1,yp),Sp(n,r)}}function nm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;vp.set(r),e.uniformMatrix3fv(this.addr,!1,vp),Sp(n,r)}}function rm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;_p.set(r),e.uniformMatrix4fv(this.addr,!1,_p),Sp(n,r)}}function im(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2iv(this.addr,t),Sp(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xp(n,t))return;e.uniform3iv(this.addr,t),Sp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4iv(this.addr,t),Sp(n,t)}}function cm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2uiv(this.addr,t),Sp(n,t)}}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xp(n,t))return;e.uniform3uiv(this.addr,t),Sp(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4uiv(this.addr,t),Sp(n,t)}}function fm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(dp.compareFunction=n.isReversedDepthBuffer()?518:515,a=dp):a=up,n.setTexture2D(t||a,i)}function pm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pp,i)}function mm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||mp,i)}function hm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fp,i)}function gm(e,t){e.uniform1fv(this.addr,t)}function _m(e,t){let n=bp(t,this.size,2);e.uniform2fv(this.addr,n)}function vm(e,t){let n=bp(t,this.size,3);e.uniform3fv(this.addr,n)}function ym(e,t){let n=bp(t,this.size,4);e.uniform4fv(this.addr,n)}function bm(e,t){let n=bp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xm(e,t){let n=bp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Sm(e,t){let n=bp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Cm(e,t){e.uniform1iv(this.addr,t)}function wm(e,t){e.uniform2iv(this.addr,t)}function Tm(e,t){e.uniform3iv(this.addr,t)}function Em(e,t){e.uniform4iv(this.addr,t)}function eh(e,t){e.uniform1uiv(this.addr,t)}function th(e,t){e.uniform2uiv(this.addr,t)}function nh(e,t){e.uniform3uiv(this.addr,t)}function rh(e,t){e.uniform4uiv(this.addr,t)}function ih(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i),o;xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?dp:up;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ah(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pp,a[e])}function oh(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||mp,a[e])}function sh(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fp,a[e])}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return wp;case 35664:return Tp;case 35665:return Ep;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return rm;case 5124:case 35670:return im;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return sm;case 5125:return cm;case 36294:return lm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return hm}}(t.type)}},lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return gm;case 35664:return _m;case 35665:return vm;case 35666:return ym;case 35674:return bm;case 35675:return xm;case 35676:return Sm;case 5124:case 35670:return Cm;case 35667:case 35671:return wm;case 35668:case 35672:return Tm;case 35669:case 35673:return Em;case 5125:return eh;case 36294:return th;case 36295:return nh;case 36296:return rh;case 35678:case 36198:case 36298:case 36306:case 35682:return ih;case 35679:case 36299:case 36307:return ah;case 35680:case 36300:case 36308:case 36293:return oh;case 36289:case 36303:case 36311:case 36292:return sh}}(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function fh(e,t){e.seq.push(t),e.map[t.id]=t}function ph(e,t,n){let r=e.name,i=r.length;for(dh.lastIndex=0;;){let a=dh.exec(r),o=dh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fh(n,l===void 0?new ch(s,e,t):new lh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new uh(s),fh(n,e)),n=e}}}var mh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ph(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gh=37297,_h=0,vh=new U;function yh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var bh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},xh=new H;function Sh(e){return e!==``}function Ch(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Th=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(e){return e.replace(Th,tg)}var eg=new Map;function tg(e,t){let n=G[t];if(n===void 0){let e=eg.get(t);if(e!==void 0)n=G[e],R(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Eh(n)}var ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rg(e){return e.replace(ng,ig)}function ig(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ag(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var og={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},sg={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},cg={302:`ENVMAP_MODE_REFRACTION`},lg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ug(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return og[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:sg[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:cg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:lg[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Sh).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Sh).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Sh).join(`
`)).length>0&&(_+=`
`)):(g=[ag(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Sh).join(`
`),_=[ag(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=bh[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){En._getMatrix(vh,En.workingColorSpace,e);let t=`mat3( ${vh.elements.map(e=>e.toFixed(4))} )`;switch(En.getTransfer(e)){case Ct:return[t,`LinearTransferOETF`];case wt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(En.getLuminanceCoefficients(xh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xh.x.toFixed(4)}, ${xh.y.toFixed(4)}, ${xh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Sh).join(`
`)),o=Eh(o),o=Ch(o,n),o=wh(o,n),s=Eh(s),s=Ch(s,n),s=wh(s,n),o=rg(o),s=rg(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=hh(i,i.VERTEX_SHADER,y),S=hh(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=yh(i,x,`vertex`),n=yh(i,S,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new mh(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,gh)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_h++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var dg=0,fg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pg(e),t.set(e,n)),n}},pg=class{constructor(e){this.id=dg++,this.code=e,this.usedTimes=0}};function mg(e,t,n,r,i,a){let o=new Er,s=new fg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=Ed[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=h.isInstancedMesh===!0,M=h.isBatchedMesh===!0,re=!!i.map,N=!!i.matcap,ie=!!S,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=pe&&!!i.anisotropyMap,xe=me&&!!i.clearcoatMap,Se=me&&!!i.clearcoatNormalMap,Ce=me&&!!i.clearcoatRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,et=ve&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ye&&!!i.transmissionMap,at=ye&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,P=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(P=e.toneMapping);let dt={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:M,batchingColor:M&&h._colorsTexture!==null,instancing:ne,instancingColor:ne&&h.instanceColor!==null,instancingMorph:ne&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:En.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:N,envMap:ie,envMapMode:ie&&S.mapping,envMapCubeUVHeight:C,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:be,clearcoat:me,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ye,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:re&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:se&&m(i.bumpMap.channel),normalMapUv:ce&&m(i.normalMap.channel),displacementMapUv:le&&m(i.displacementMap.channel),emissiveMapUv:ue&&m(i.emissiveMap.channel),metalnessMapUv:de&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:be&&m(i.anisotropyMap.channel),clearcoatMapUv:xe&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&m(i.sheenRoughnessMap.channel),specularMapUv:tt&&m(i.specularMap.channel),specularColorMapUv:nt&&m(i.specularColorMap.channel),specularIntensityMapUv:rt&&m(i.specularIntensityMap.channel),transmissionMapUv:it&&m(i.transmissionMap.channel),thicknessMapUv:at&&m(i.thicknessMap.channel),alphaMapUv:st&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ce||pe),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(re||st),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:P,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&En.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&En.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=Ed[t];n=dl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ug(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function hg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function gg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _g(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||gg),r.length>1&&r.sort(t||_g),i.length>1&&i.sort(t||_g)}}}function yg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new vg,e.set(t,[i])):n>=r.length?(i=new vg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function bg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var xg=0;function Sg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cg(e){let t=new bg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new hr,o=new hr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Sg);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=xg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function wg(e){let t=new Cg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function Tg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wg(e),t.set(n,[a])):r>=i.length?(a=new wg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],n_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],r_=new hr,i_=new H,a_=new H;function o_(e,t,n){let r=new lc,i=new V,a=new V,o=new ur,s=new _l,c=new vl,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ml({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Eg,fragmentShader:e_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new xo;h.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xs(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fr(i.x,i.y,{format:ae,type:E,minFilter:g,magFilter:g,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vc(i.x,i.y,T),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=M,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p}else l.isPointLight?(d.map=new ep(i.x),d.map.depthTexture=new yc(i.x,w)):(d.map=new fr(i.x,i.y),d.map.depthTexture=new vc(i.x,i.y,w)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=M,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),i_.setFromMatrixPosition(l.matrixWorld),e.position.copy(i_),a_.copy(e.position),a_.add(t_[t]),e.up.copy(n_[t]),e.lookAt(a_),e.updateMatrixWorld(),n.makeTranslation(-i_.x,-i_.y,-i_.z),r_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(r_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new fr(i.x,i.y,{format:ae,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function s_(e,t){let n=new function(){let t=!1,n=new ur,r=null,i=new ur(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let te=null,ne={},M=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),N=new ur().fromArray(M),ie=new ur().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,ne={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,N.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function c_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):nn(`canvas`)}function T(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ct:En.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=e.target;t.removeEventListener(`dispose`,ee),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function te(t){let n=t.target;n.removeEventListener(`dispose`,te),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let ie={[u]:e.REPEAT,[d]:e.CLAMP_TO_EDGE,[f]:e.MIRRORED_REPEAT},ae={[p]:e.NEAREST,[m]:e.NEAREST_MIPMAP_NEAREST,[h]:e.NEAREST_MIPMAP_LINEAR,[g]:e.LINEAR,[_]:e.LINEAR_MIPMAP_NEAREST,[v]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=En.getPrimaries(En.workingColorSpace),r=o.colorSpace===``?null:En.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=T(o.image,!1,i.maxTextureSize);t=ye(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=j(o,t);if(o.isDepthTexture)p=A(o.format===re,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Cd(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Cd(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=be(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=be(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);E(o)&&D(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=k(o.internalFormat,c,l,o.normalized,o.colorSpace);ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,ee)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),se(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else N(i.depthTexture,0);let u=l.__webglTexture,d=_e(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[],ge=[];function _e(e){return Math.min(i.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(En.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=En.getPrimaries(En.workingColorSpace),r=o.colorSpace===``?null:En.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ye(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=k(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(o,h),C;if(se(e.TEXTURE_CUBE_MAP,o),f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(o)&&D(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ve(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)&&D(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),E(a)&&D(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)&&D(r),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,ge.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(he.push(l),ge.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ve,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function l_(e,t){return{convert:function(n,r=``){let i,a=En.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,f_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ml({vertexShader:u_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xs(new al(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p_=class extends ln{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new f_,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new V,T=null,E=null,D=new id;D.viewport=new ur;let O=new id;O.viewport=new ur;let A=[D,O],j=new fd,ee=null,te=null;function N(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,te=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new vi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new vi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new vi,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?re:M,a=_.stencil?k:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new fr(d.textureWidth,d.textureHeight,{format:ne,type:y,depthTexture:new vc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new fr(f.framebufferWidth,f.framebufferHeight,{format:ne,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}let oe=new H,se=new H;function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(ee!==j.near||te!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,te=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ce(j,i);for(let e=0;e<a.length;e++)ce(a[e],i);a.length===2?function(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(j,D,O):j.projectionMatrix.copy(D.projectionMatrix),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let le=null,ue=new wd;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new id,o.layers.enable(n),o.viewport=new ur,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},m_=new hr,h_=new U;h_.set(-1,0,0,0,1,0,0,0,1);function g_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(h_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ul(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function __(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return z(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var v_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),y_=null,b_=class{constructor(e={}){let{canvas:t=function(){let e=nn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=y}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,_=new Set([se,oe,ie]),b=new Set([y,w,S,k,D,O]),x=new Uint32Array(4),C=new Int32Array(4),T=new H,A=null,j=null,ee=[],te=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,re=!1,N=null,ce=null,le=null,ue=null;this._outputColorSpace=xt;let de=0,fe=0,pe=null,me=-1,he=null,ge=new ur,_e=new ur,ve=null,ye=new W(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new ur(0,0,xe,Se),et=new ur(0,0,xe,Se),tt=!1,nt=new lc,rt=!1,it=!1,at=new hr,ot=new H,st=new ur,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return pe===null?Ce:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,mt,I,L,ht,gt,_t,vt,yt,bt,St,Ct,wt,Tt,Et,en,rn,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),z(`WebGLRenderer: `+e.message),e}function un(){ft=new np(P),ft.init(),sn=new l_(P,ft),pt=new sf(P,ft,e,sn),F=new s_(P,ft),pt.reversedDepthBuffer&&f&&F.buffers.depth.setReversed(!0),ce=P.createFramebuffer(),le=P.createFramebuffer(),ue=P.createFramebuffer(),mt=new ap(P),I=new hg,L=new c_(P,ft,F,I,pt,sn,mt),ht=new tp(M),gt=new Td(P),cn=new af(P,gt),_t=new rp(P,gt,mt,cn),vt=new sp(P,_t,gt,cn,mt),en=new op(P,pt,L),wt=new cf(I),yt=new mg(M,ht,ft,pt,cn,wt),bt=new g_(M,I),St=new yg,Ct=new Tg(ft),Et=new rf(M,ht,F,vt,m,s),Tt=new o_(M,vt,pt),ln=new __(P,mt,pt,F),rn=new of(P,ft,mt),on=new ip(P,ft,mt),mt.programs=yt.programs,M.capabilities=pt,M.extensions=ft,M.properties=I,M.renderLists=St,M.shadowMap=Tt,M.state=F,M.info=mt}h!==1009&&(ne=new lp(h,t.width,t.height,o,r,i));let dn=new p_(M,P);function fn(e){e.preventDefault(),an(`WebGLRenderer: Context Lost.`),re=!0}function pn(){an(`WebGLRenderer: Context Restored.`),re=!1;let e=mt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;un(),mt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function mn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function B(e){let t=e.target;t.removeEventListener(`dispose`,B),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial&&yt.releaseShaderCache(e))})(e),I.remove(e)}(t)}function hn(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),rt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){dn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.viewport(ge.copy(Ee).multiplyScalar(Ce).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),F.scissor(_e.copy(et).multiplyScalar(Ce).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){F.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=_.has(t)}if(e){let e=pe.texture.type,t=b.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,P.clearBufferuiv(P.COLOR,0,x)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,P.clearBufferiv(P.COLOR,0,C))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),Et.dispose(),St.dispose(),Ct.dispose(),I.dispose(),ht.dispose(),vt.dispose(),cn.dispose(),ln.dispose(),yt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,_n),dn.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:En.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=j.state.lights;if(rt===!0&&(it===!0||e!==he)){let t=e===he&&r.id===me;wt.setState(r,e,t)}let S=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version?S=!0:b.outputColorSpace===s?i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===l?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==wt.numPlanes||b.numIntersection!==wt.numIntersection)?S=!0:b.vertexAlphas===u&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.toneMapping===_&&b.morphTargetsCount===y?!!b.lightProbeGrid!=j.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,b.__version=r.version);let C=b.currentProgram;S===!0&&(C=Cn(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,b));let w=!1,D=!1,O=!1,k=C.getUniforms(),A=b.uniforms;if(F.useProgram(C.program)&&(O=D=w=!0),r.id!==me&&(me=r.id,D=!0),b.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];T.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(T))return n}return null}(j.state.lightProbeGridArray,i);b.lightProbeGrid!==e&&(b.lightProbeGrid=e,D=!0)}if(w||he!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(P,`projectionMatrix`,e.projectionMatrix),k.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&k.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,O=D=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(P,`sunShadowMap`,x.state.sunShadowMap,L),x.state.directionalShadowMap.length>0&&k.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,L),x.state.spotShadowMap.length>0&&k.setValue(P,`spotShadowMap`,x.state.spotShadowMap,L),x.state.pointShadowMap.length>0&&k.setValue(P,`pointShadowMap`,x.state.pointShadowMap,L)),i.isSkinnedMesh){k.setOptional(P,i,`bindMatrix`),k.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(k.setOptional(P,i,`batchingTexture`),k.setValue(P,`batchingTexture`,i._matricesTexture,L),k.setOptional(P,i,`batchingIdTexture`),k.setValue(P,`batchingIdTexture`,i._indirectTexture,L),k.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&en.update(i,n,C),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(y_===null&&(y_=new Cs(v_,16,16,ae,E),y_.name=`DFG_LUT`,y_.minFilter=g,y_.magFilter=g,y_.wrapS=d,y_.wrapT=d,y_.generateMipmaps=!1,y_.needsUpdate=!0),y_)),D){if(k.setValue(P,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&bt.refreshFogUniforms(A,a),bt.refreshMaterialUniforms(A,r,Ce,Se,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.lightProbeGrid){let e=b.lightProbeGrid;A.probesSH.value=e.texture,A.probesMin.value.copy(e.boundingBox.min),A.probesMax.value.copy(e.boundingBox.max),A.probesResolution.value.copy(e.resolution)}mh.upload(P,wn(b),A,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mh.upload(P,wn(b),A,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(P,`center`,i.center),k.setValue(P,`modelViewMatrix`,i.modelViewMatrix),k.setValue(P,`normalMatrix`,i.normalMatrix),k.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,C),ln.bind(n,C)}}return C}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,f=n.attributes.position,p=u.start*l,m=(u.start+u.count)*l;a!==null&&(p=Math.max(p,a.start*l),m=Math.min(m,(a.start+a.count)*l)),c===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,c.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,s,n,c);let _,v=rn;if(c!==null&&(_=gt.get(c),(v=on).setIndex(_)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),j=Ct.get(n),j.init(t),te.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),N!==null&&N.updateLights(j.state.lightsArray),it=this.localClippingEnabled,(rt=wt.init(this.clippingPlanes,it))===!0&&wt.setGlobalState(this.clippingPlanes,t),N!==null&&Tt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),j=te.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new wd;function V(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)j.pushLightProbeGrid(e);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(nt)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=vt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,st.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(nt))){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,st.z,s,t)}}else a.visible&&A.push(e,i,a,n,st.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)V(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),rt===!0&&wt.setGlobalState(M.clippingPlanes,n),r&&F.viewport(ge.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new fr(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:v,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:En.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),(be=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),lt&&Et.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),rt===!0&&wt.setGlobalState(M.clippingPlanes,r),Sn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,U(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(ye,be),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&U(o,t,n,s,l,c)}}function U(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Cn(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,B),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=yt.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=j.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,_n),dn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;N!==null&&N.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ne!==null&&(pe===null||n)&&ne.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),j=Ct.get(e,te.length),j.init(t),j.state.textureUnits=L.getTextureUnits(),te.push(j),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),nt.setFromProjectionMatrix(at,tn,t.reversedDepth),it=this.localClippingEnabled,rt=wt.init(this.clippingPlanes,it),A=St.get(e,ee.length),A.init(),ee.push(A),dn.enabled===!0&&dn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&V(e,t,-1/0,M.sortObjects)}V(e,t,0,M.sortObjects),A.finish(),N!==null&&N.updateLights(j.state.lightsArray),M.sortObjects===!0&&A.sort(we,Te),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&Et.addToRenderList(A,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),rt===!0&&wt.beginShadows();let i=j.state.shadowsArray;if(Tt.render(i,e,t),rt===!0&&wt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);lt&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(A,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),lt&&Et.render(e),bn(A,e,t)}pe!==null&&fe===0&&(L.updateMultisampleRenderTarget(pe),L.updateRenderTargetMipmap(pe)),r&&ne.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),cn.resetDefaultState(),me=-1,he=null,te.pop(),te.length>0?(j=te[te.length-1],L.setTextureUnits(j.state.textureUnits),rt===!0&&wt.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,ee.pop(),A=ee.length>0?ee[ee.length-1]:null,N!==null&&N.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,F.viewport(ge),F.scissor(_e),F.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).floor(),_e.copy(et).multiplyScalar(Ce).floor(),ve=tt;if(n!==0&&(r=ce),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ge),F.scissor(_e),F.setScissorTest(ve),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{let e=pe===null?null:I.get(pe).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=er(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(l),sn.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=pe===null?null:I.get(pe).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,o,s,f,p,o,s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,le),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,o,s,f,p,o,s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=En._getDrawingBufferColorSpace(e),t.unpackColorSpace=En._getUnpackColorSpace()}};function x_(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var S_={trunk:46,hole:new H(0,120,-38),out:new H(0,120,-62)},C_={p:new H(120,0,-2750),trunk:52,hole:new H(120,150,-2702),out:new H(120,150,-2670)},w_={from:new H(30,210,-20),to:new H(330,236,-400),hang:new H(268,205,-326)},T_=(e,t)=>{let n=Math.hypot(e,t),r=Math.min(1,n/700),i=14*Math.sin(e*.0041+1.3)*Math.cos(t*.0035)+7*Math.sin(e*.011+t*.0083)+2.2*Math.sin(e*.037-t*.029)+26*Math.sin((e-t)*.0011+.6),a=16*Math.exp(-Math.max(0,n-40)/26);return i*(.25+.75*r)-6+a},E_=[{id:0,kind:`daisy`,x:70,z:-330,r:95,n:12},{id:1,kind:`foxglove`,x:-430,z:-900,r:150,n:6},{id:2,kind:`poppy`,x:-330,z:-760,r:150,n:14},{id:3,kind:`sunflower`,x:620,z:-1150,r:240,n:8}],e1={daisy:[34,52],poppy:[48,70],foxglove:[120,160],sunflower:[130,185]},t1={daisy:3.6,poppy:5,foxglove:1.9,sunflower:17};function n1(e,t=7,n=0){let r=x_(t*977+e.id*131+5),i=[],a=[],o=e.kind===`sunflower`?62:e.kind===`foxglove`?58:22;for(let t=0;a.length<e.n&&t<900;t++){let t=r()*6.2832,n=Math.sqrt(r())*e.r,i=e.x+Math.cos(t)*n,s=e.z+Math.sin(t)*n;a.every(([e,t])=>Math.hypot(e-i,t-s)>o)&&a.push([i,s])}for(let[t,o]of a){let[a,s]=e1[e.kind],c=a+r()*(s-a),l=T_(t,o),u=Math.atan2(-t,-o);if(e.kind===`foxglove`){for(let a=0;a<4;a++){let s=u+(a-1.5)*.62+(r()-.5)*.2,d=c*(.5+a*.085),f=new H(Math.sin(s),-.32,Math.cos(s)).normalize();i.push({id:n+i.length,kind:e.kind,p:new H(t,l+d,o).addScaledVector(f,6.2),n:f,r:t1.foxglove,h:d,seed:r(),patch:e.id,nectar:1})}continue}let d=e.kind===`sunflower`?.95:.16+r()*.22,f=e.kind===`sunflower`?u+(r()-.5)*.5:u+(r()-.5)*1.6;i.push({id:n+i.length,kind:e.kind,p:new H(t,l+c,o),n:new H(Math.sin(f)*Math.sin(d),Math.cos(d),Math.cos(f)*Math.sin(d)),r:t1[e.kind]*(.88+r()*.24),h:c,seed:r(),patch:e.id,nectar:1})}return i}var r1=()=>{let e=[];for(let t of E_)e.push(...n1(t,7,e.length));return e},i1=(e,t)=>Math.atan2(e,-t),a1=1728,o1=e=>c(e%48,Math.floor(e/48)),s1=e=>l(Math.floor(e/48)),c1=Array.from({length:a1},(e,t)=>t);function l1(e){let t=o1(e),n=l(0)-s1(e);return Math.hypot(t*1.24,n)+n*.07}c1.sort((e,t)=>l1(e)-l1(t));var u1=[330,540,810,1030,1260,1470,1500],d1=[60,110,180,320,600,3e3,900];function f1(){let e={bees:60,sheets:0,days:0,hatched:0,version:0,kind:new Uint8Array(a1),fill:new Float32Array(a1),tint:new Float32Array(a1)};return h1(e,u1[0]),e}function p1(e){let t=0;for(let n=0;n<a1;n++)e.kind[n]&&t++;return t}function m1(e,t,n,r=1,i=0){e.kind[t]=n,e.fill[t]=r,e.tint[t]=i,e.version++}function h1(e,t){t=Math.min(a1,t);let n=l(0)-s1(c1[t-1]),r=Math.max(n,Math.min(18,Math.sqrt(t)*.56));for(let n=0;n<t;n++){let t=c1[n];if(e.kind[t])continue;let i=Math.hypot(o1(t)*.83,l(0)-s1(t)-r*.59)/r,o=(t*31+n*17)%13,s=i<.29?a.Egg+o%3:i<.4?a.Pollen:o<4?a.Empty:o<8?a.Nectar:a.Honey;m1(e,t,s,s===a.Empty?0:s===a.Nectar?.55:1)}}function g1(e,t){h1(e,u1[t]),e.bees=t===6?900:Math.max(e.bees,d1[t]),e.sheets=Math.max(e.sheets,t>=5?4:t>=2?2:0),e.version++}function _1(e,t,n){let r=Math.round((l(0)-n)/s),i=Math.round((t-c(0,r))/o);if(r<0||r>=36||i<0||i>=48)return-1;let a=r*48+i;return e.kind[a]?a:-1}function v1(e,t,n,r=!1){let i=1/0,o=-1;for(let s=0;s<a1;s++){if(!e.kind[s]||r&&e.kind[s]!==a.Empty)continue;let c=(o1(s)-t)**2+(s1(s)-n)**2;r&&(_1(e,o1(s),s1(s)-1)<0||_1(e,o1(s),s1(s)+1)<0)&&(c+=12),c<i&&(i=c,o=s)}return o<0&&r?v1(e,t,n):o}function y1(e){let t=9;for(let n=0;n<a1;n++)e.kind[n]&&Math.abs(o1(n))<.6&&(t=Math.min(t,s1(n)));return t+1.05}function b1(e=new Date){return[e.getFullYear(),String(e.getMonth()+1).padStart(2,`0`),String(e.getDate()).padStart(2,`0`)].join(`-`)}var x1=[`daisy`,`foxglove`,`sunflower`,`poppy`];function S1(e=b1(),t=Number(e.replaceAll(`-`,``))){let n=x_(t),r=x1[Math.floor(n()*4)],i={id:4,kind:r,x:0,z:0,r:150,n:r===`foxglove`?6:r===`sunflower`?10:24};do{let e=n()*2.65-1.325,t=750+n()*500;i.x=t*Math.sin(e),i.z=-t*Math.cos(e)}while(E_.some(e=>Math.hypot(e.x-i.x,e.z-i.z)<e.r+i.r+20));let a=i1(i.x,i.z)+(n()<.5?-1:1)*(.46+n()*.63);return{date:e,seed:t,patch:i,tint:.04+n()*.95,sun:a,day:n(),storm:n()**2*.7,wind:n()}}var C1=`bee-kingdom-save`,w1=[`first`,`dance`,`fan`,`rain`,`hornet`,`swarm`];function T1(e=b1()){return{version:1,timestamp:0,stars:{},best:{},colony:f1(),learned:{},daily:null,lastDate:e}}var E1=e=>w1.find(t=>!e.stars[t])??`daily`;function e0(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(e))return NaN;let t=Date.parse(e+`T00:00:00Z`);return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===e?t/864e5:NaN}function t0(e,t=b1()){let n=e0(t)-e0(e.lastDate);return n>0?(e.lastDate=t,function(e,t){e.hatched=0;let n=p1(e),r=Math.min(18,Math.sqrt(n)*.56);for(let n=0;n<a1;n++){if(e.kind[n]===a.Empty&&Math.hypot(o1(n)*.83,l(0)-s1(n)-r*.59)<r*.29){m1(e,n,a.Egg);continue}let i=e.kind[n];i<a.Egg||(i+t>a.Brood?(e.hatched++,m1(e,n,a.Empty,0)):m1(e,n,i+t))}return e.days+=t,e.bees+=e.hatched,e.version++,e.hatched}(e.colony,n)):0}var n0=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_`;function r0(e){return Number.isSafeInteger(e)&&e>=0}function i0(e){if(!e)return null;try{let t=JSON.parse(e),n=t.colony;if(t.version!==1||!r0(t.timestamp)||!Number.isFinite(e0(t.lastDate))||typeof n.data!=`string`||n.data.length!==a1*3||!r0(n.bees)||!r0(n.sheets)||n.sheets>4||!r0(n.days)||!r0(n.version))return null;let r=T1(t.lastDate);r.timestamp=t.timestamp;for(let e of[...w1,`daily`])r0(t.stars[e])&&t.stars[e]<=3&&(r.stars[e]=t.stars[e]),Number.isFinite(t.best[e])&&t.best[e]>0&&(r.best[e]=t.best[e]);for(let[e,n]of Object.entries(t.learned))n===!0&&(r.learned[e]=!0);let i=t.daily;i&&Number.isFinite(e0(i.date))&&r0(i.seed)&&r0(i.stars)&&i.stars<=3&&(r.daily=i),typeof t.checkpoint==`string`&&(r.checkpoint=t.checkpoint);let a=r.colony;a.bees=n.bees,a.sheets=n.sheets,a.days=n.days,a.version=n.version;for(let e=0;e<a1;e++){let t=n0.indexOf(n.data[3*e]),r=n0.indexOf(n.data[3*e+1]),i=n0.indexOf(n.data[3*e+2]);if(t<0||t>7||r<0||i<0)return null;a.kind[e]=t,a.fill[e]=r/63,a.tint[e]=i/63}return h1(a,u1[0]),r}catch{return null}}var a0=new Map;function o0(e){try{if(globalThis.localStorage)return globalThis.localStorage.getItem(e)}catch{}return a0.get(e)??null}function s0(e,t){try{if(globalThis.localStorage)return globalThis.localStorage.setItem(e,t),!0}catch{return!1}return a0.set(e,t),!0}var c0=C1+`-backup`,l0=!1;function u0(e){if(l0||e.version!==1)return!1;let t=o0(C1),n;try{n=JSON.parse(t??`null`)}catch{}if(n?.version>1)return!1;let r=i0(t),i=r??i0(o0(c0));if(i&&i.timestamp>e.timestamp)return!1;let a=Math.max(Date.now(),e.timestamp+1),o=e.colony,s=JSON.stringify({...e,timestamp:a,colony:{data:function(e){let t=``;for(let n=0;n<a1;n++)t+=n0[e.kind[n]]+n0[Math.round(e.fill[n]*63)]+n0[Math.round(e.tint[n]*63)];return t}(o),bees:o.bees,sheets:o.sheets,days:o.days,version:o.version}});return r&&t&&s0(c0,t),s0(`bee-kingdom-save`,s)?(i||s0(c0,s),e.timestamp=a,!0):!1}var q=1/60,d0=Math.PI/180,J=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),f0=e=>Math.atan2(Math.sin(e),Math.cos(e)),p0=e=>J(e)**2*(3-2*J(e)),m0=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function h0(e,t){e.mode!==t&&(e.mode=t,e.t=0)}function g0(e){let t=()=>new H;return{place:`meadow`,phase:`title`,level:`first`,time:0,veil:0,dew:{on:!1,p:new H(-55,35,-92),r:3},bee:{water:0,p:S_.hole.clone(),v:t(),q:new bn,mode:`rest`,wing:0,pollen:0,basket:0,nectar:0,stride:0,waggle:0,t:0},crowd:function(){let e=x_(102),t=(e=1)=>new Float32Array(200*e);return{cap:200,n:0,pos:t(3),quat:t(4),wing:t(),pollen:t(),waggle:t(),stride:t(),scale:t().fill(1),seed:t().map(()=>e()),heat:t()}}(),queen:{on:!1,p:t(),q:new bn},swarm:{on:!1,count:3e3,path:[],head:0,length:155,spread:28,gather:0,hang:w_.hang.clone(),pour:0,origin:S_.hole.clone()},hornet:{on:!1,p:t(),q:new bn,mode:`hover`,heat:0,t:0},weather:{day:.1,sun:.35,storm:0,rain:0,heat:0,wind:.15},flowers:r1(),colony:e,steps:[`flower`,`home`,`cell`],step:0,stars:0,target:null,path:{n:0,pts:new Float32Array(192)},action:null,actionReady:!1,beat:{on:!1,ring:1,count:0,total:0},dance:{on:!1,angle:0,center:t(),length:4,run:0,lap:0,laps:4,phase:`aim`,ring:1,grade:0,recruits:0},coach:{show:!1,kind:`stick`,x:0,y:1,nudge:!1,helping:!1},cam:{p:t(),look:t(),fov:62,focus:7},events:[],drops:{n:0,pos:new Float32Array(192)},airflow:{on:!1,from:t(),to:t(),k:0}}}var _0=[],v0=new H(0,1,0),y0=new rl([new H(9,175,-8),w_.from,new H(84,222,-82),new H(151,213,-175),new H(213,220,-248),w_.hang.clone().add(new H(0,3.05,0)),w_.to,new H(380,269,-433)]),b0=e=>.8+13.7*(1-e)**1.38+12*Math.exp(-e*e*31),x0=[[.31,139,304,-76,8],[.49,88,273,-269,6],[.62,287,268,-244,4.7],[.81,285,261,-419,2.6],[.9,402,248,-368,1.9]];function S0(e,t,n){let r=t.clone().sub(e),i=r.length();_0.push({base:e,axis:r.normalize(),height:i,radius:n})}_0.push({base:new H,axis:v0,height:465,radius:46,gate:S_.hole},{base:C_.p,axis:v0,height:465,radius:52,gate:C_.hole});for(let e=0;e<21;e++)S0(y0.getPoint(e/21),y0.getPoint((e+1)/21),b0(e/21));for(let[e,t,n,r,i]of x0){let a=y0.getPoint(e),o=new H(t,n,r),s=a.clone().lerp(o,.5);s.y-=8,S0(a,s,i),S0(s,o,i*.55),S0(s,s.clone().add(new H(e<.6?-31:36,37,-34)),i*.48)}var C0=new WeakMap;function w0(e){let t=C0.get(e.flowers);if(t)return t;t=_0.slice();let n=0;for(let r of e.flowers)if(r.kind===`sunflower`&&t.push({base:r.p.clone().addScaledVector(r.n,-3.7),axis:r.n,height:3.8,radius:r.r*.9,disk:!0}),r.kind===`foxglove`&&n++%4==0){let e=r.p.clone().addScaledVector(r.n,-6.2);e.y-=r.h,t.push({base:e,axis:v0,height:r.h*2,radius:2.15})}return C0.set(e.flowers,t),t}var T0=new H,E0=new H,ev=new H;function tv(e,t){let n=e.bee.p;for(let r of w0(e)){let{base:e,axis:i,height:a,radius:o,gate:s}=r;if(s||(T0.subVectors(n,e),Math.abs(T0.x)>o+1+a*Math.abs(i.x)||Math.abs(T0.z)>o+1+a*Math.abs(i.z)))continue;let c=T0.dot(i),l=r.disk?3.1:.42;if(c<-l||c>a+.42||(T0.addScaledVector(i,-c),T0.lengthSq()>(o+.45)**2))continue;let u=ev.subVectors(t,e).dot(i);if(r.disk&&(u>=a||u<=0||T0.length()<o-.2)){let e=u>a*.5?a+.42:-l;n.addScaledVector(i,e-c)}else T0.lengthSq()<1e-8&&T0.set(1,0,0),n.copy(e).addScaledVector(i,J(c,-.42,a+.42)).addScaledVector(T0.normalize(),o+.46)}}var nv=new H,rv=new H,iv=new H,av=new H,ov=new Tr(0,0,0,`YXZ`),sv=new bn,cv=[S_.hole,C_.hole],lv=[new H,C_.p],uv=[S_.out,C_.out],dv=[48,54];function fv(e,t,n){n.copy(t);for(let r=0;r<2;r++){let i=lv[r],a=dv[r],o=r===0?-1:1,s=e.x-i.x,c=e.z-i.z,l=Math.hypot(s,c);if(l<a+1&&o*c>0&&Math.abs(s)<13)return m0(t,cv[r])<1?n:n.copy(uv[r]);m0(t,cv[r])<1&&(o*c<a||Math.abs(s)>12)&&n.copy(uv[r]);let u=n.x-e.x,d=n.z-e.z,f=J(-(s*u+c*d)/(u*u+d*d||1));if(f>0&&Math.hypot(s+f*u,c+f*d)<a&&m0(n,cv[r])>1){let t=s*d-c*u>=0?1:-1,r=Math.atan2(c,s)+t*(Math.acos(J(a/l))+.24);return n.set(i.x+(a+6)*Math.cos(r),e.y,i.z+(a+6)*Math.sin(r))}}return n}var pv=(e,t)=>T_(e,t)+39;function mv(e,t,n,r){let i=Math.hypot(r.x-t,r.z-n);if(e.stage===`rescue`||e.stage===`cover`)return r.y;if(e.stage===`rim`&&e.flower&&i<60){let t=e.flower;return r.y+(t.p.y+t.r+7-r.y)*p0(i/11)}let a=function(e,t,n){let r=pv(t,n)+5,i=e.state.flowers;for(let e=0;e<i.length;e++){let a=i[e],o=a.p.x-t,s=a.p.z-n;if(Math.abs(o)>115||Math.abs(s)>115)continue;let c=Math.max(0,Math.sqrt(o*o+s*s)-a.r);r=Math.max(r,a.p.y+(a.kind===`foxglove`?6:a.r*.6)-c*1.75)}return r+14}(e,t,n),o=r.y+.38*Math.min(60,i),s=Math.max(a,o-Math.max(0,i-60)*.85);if(e.stage===`migration`){let t=e.course[e.checkpointIndex-6],n=J(1-i/(m0(t,r)||1));return Math.max(a,t.y+(r.y-t.y)*n)}return e.stage===`branch`||e.stage===`follow`||e.stage===`regroup`||e.stage===`orient`?Math.max(a,r.y):o+(s-o)*p0(i/60)}function hv(e,t,n){ov.set(Math.PI/2,0,-Math.atan2(t,n),`ZXY`),e.setFromEuler(ov)}function gv(e){for(let t=0;t<2;t++){let n=lv[t],r=dv[t],i=e.x-n.x,a=e.z-n.z;if(a*(t===0?-1:1)>0&&Math.abs(i)<12&&Math.abs(a)>=Math.abs(cv[t].z-n.z)-2&&Math.abs(e.y-cv[t].y)<13)continue;let o=Math.hypot(i,a);o<r&&(e.x=n.x+i*r/(o||1),e.z=n.z+a*r/(o||1))}}function _v(e,t){return fv(e.state.bee.p,t,rv),rv.sub(e.state.bee.p)}var vv=new H,yv=new H,bv=new H,xv=new H(0,1,0),Sv=new bn,Cv=new H,wv=class{yaw=0;pitch=-12*d0;speed=0;pitchSpeed=0;reverse=0;clear=1;range=6.5;lift=2.6;pivot=new H;wallOffset=new H;update(e,t=!1){let n=e.state,r=n.bee,i=n.cam,a=n.dance,o=e.flower,s=n.place===`hive`,c=a.on,l=e.stage===`flower`&&e.arrived&&o&&(r.mode===`collect`||r.mode===`rest`)&&!s,u=e.stage===`flower`&&o?.kind===`foxglove`&&(l||(n.target?.dist??1/0)<55),d=n.target?.p??r.p,f=this.yaw,p=-12*d0,m=6.5,h=2.6,g=r.p;if(n.level===`swarm`&&!s&&(c||e.stage===`gather`))f=0,p=h=0,g=Cv.copy(n.swarm.hang),g.y-=8,m=20;else if(n.airflow.on&&s)f=0,p=h=0,g=Cv.lerpVectors(n.airflow.from,n.airflow.to,.46),g.x=r.p.x,m=5.86;else if(c)p=f=0,g=a.center,m=s?5.8:6.6,h=0;else if(s)f=0,p=36*d0,h=-1.72,m=2.75;else if(e.stage===`orient`){let e=p0((-r.p.z-45)/72),t=i1(-r.p.x,S_.hole.z-r.p.z);f=(Math.PI+f0(t-Math.PI))*e,m=3.35+e*5.65,p=(-10-5*e)*d0,h=1.05+e*1.65}else if(e.stage===`parade`)f=Math.PI,m=25,p=-5*d0,h=4;else if(e.stage===`forage`&&o)f=i1(-o.n.x,-o.n.z),p=-28*d0,m=o.kind===`sunflower`?7.5:4.6,h=m*Math.tan(-p);else if(u)f=i1(-o.n.x,-o.n.z),p=12*d0,m=3.95,h=-1.22,l&&(g=Cv.copy(o.p).addScaledVector(o.n,-.26));else if(l)f=e.landingYaw+.74,p=-6*d0,h=1.25,m=5.4;else{let t=i1(d.x-r.p.x,d.z-r.p.z),i=Math.hypot(r.v.x,r.v.z)>4,a=i?i1(r.v.x,r.v.z):t,o=Math.abs(f0(a-this.yaw))>2.1;if(this.reverse=o?this.reverse+q:0,i&&o&&this.reverse<.5&&e.wrong<3?f=this.yaw:e.wrong>=3||e.guided?f=t:(i||(n.target?.dist??0)>4)&&(f=a),n.phase===`intro`){f=t;let e=1-p0(n.time/1.5),i=Math.atan2(d.y-r.p.y-4,Math.hypot(d.x-r.p.x,d.z-r.p.z)+11);p=-12*d0+(J(i,-28*d0,12*d0)+12*d0)*e,m+=5*e,h+=1.4*e}let s=S_.hole.z-r.p.z;if(Math.abs(r.p.x-S_.hole.x)<16&&s>-6&&s<34&&Math.abs(r.p.y-S_.hole.y)<14&&Math.hypot(d.x-S_.hole.x,d.z-S_.hole.z)>40){let e=(12+95*p0((s-10)/24))*d0;f=J(f0(f),-e,e)}e.stage===`migration`&&(p=-5*d0,h=2.1),(e.stage===`guard`||e.stage===`wave`)&&(f=Math.PI,m=e.stage===`guard`?15.4:19.4,g=Cv.copy(S_.hole),g.x=n.hornet.p.x*.39,g.y+=.25*(r.p.y-g.y)+.46*(n.hornet.p.y-g.y),h=1.2,p=-4*d0),(e.stage===`ball`||e.stage===`escape`)&&(f=Math.PI,m=10.65,h=1.3,p=-9*d0),e.stage===`pour`&&(g=Cv.copy(S_.hole),g.z-=4,f=Math.PI-.65,m=14,p=-7*d0,h=1.75)}if(t)this.yaw=f,this.pitch=p,this.speed=this.pitchSpeed=0,this.range=m,this.lift=h,this.pivot.copy(g);else{let t=J(f0(f-this.yaw)*3.7,-75*d0,75*d0);this.speed+=J(t-this.speed,-180*d0*q,180*d0*q),this.yaw=f0(this.yaw+this.speed*q),this.pitchSpeed+=J(J((p-this.pitch)*3,-32*d0,32*d0)-this.pitchSpeed,-95*d0*q,95*d0*q),this.pitch=J(this.pitch+this.pitchSpeed*q,-28*d0,(s?38:12)*d0),this.range+=(m-this.range)*.072,this.lift+=(h-this.lift)*.072,c||e.stage===`escape`?this.pivot.lerp(g,.12):this.pivot.copy(g)}if(n.airflow.on&&(this.range=Math.max(5.78,this.range)),s&&!c&&!n.airflow.on){let e=0,i=0;for(let t=1;t<=10;t++){let a=t*.43,o=t*.21;_1(n.colony,r.p.x+a,r.p.y)<0&&(e-=.245),_1(n.colony,r.p.x-a,r.p.y)<0&&(e+=.245),_1(n.colony,r.p.x,r.p.y+o)<0&&(i-=.15),_1(n.colony,r.p.x,r.p.y-o)<0&&(i+=.1)}let a=t?1:.18;this.wallOffset.x+=(e-this.wallOffset.x)*a,this.wallOffset.y+=(i-this.wallOffset.y)*a,this.pivot.add(this.wallOffset)}else this.wallOffset.set(0,0,0);let _=Math.sin(this.yaw),v=-Math.cos(this.yaw);if(i.p.copy(this.pivot),i.p.x-=_*this.range,i.p.y+=n.airflow.on?-Math.tan(this.pitch)*this.range:this.lift,i.p.z-=v*this.range,i.look.set(i.p.x+_*this.range,i.p.y+Math.tan(this.pitch)*this.range,i.p.z+v*this.range),!s){let e=pv(i.p.x,i.p.z)+4-i.p.y;e>0&&(i.p.x-=_*e,i.p.z-=v*e,i.p.y=pv(i.p.x,i.p.z)+4,i.look.y=Math.max(r.p.y,i.p.y-(this.range+e)*Math.tan(28*d0)))}let y=s?1:function(e,t,n){E0.subVectors(n,t);let r=E0.length(),i=1;for(let n of w0(e)){let{base:e,axis:a,height:o,radius:s,gate:c}=n;if(T0.subVectors(t,e),Math.abs(T0.x)>r+s+o*Math.abs(a.x)||Math.abs(T0.z)>r+s+o*Math.abs(a.z))continue;let l=T0.dot(a),u=E0.dot(a),d=0,f=i;if(Math.abs(u)<1e-8){if(l<0||l>o)continue}else{let e=-l/u,t=(o-l)/u;if(d=Math.max(0,Math.min(e,t)),f=Math.min(f,Math.max(e,t)),d>f)continue}let p=E0.lengthSq()-u*u,m=T0.dot(E0)-l*u,h=T0.lengthSq()-l*l-s*s;if(p<1e-8){if(h>0)continue}else{let e=m*m-p*h;if(e<0)continue;let t=Math.sqrt(e);if(d=Math.max(d,(-m-t)/p),f=Math.min(f,(-m+t)/p),d>f)continue}if(c){let e=c===S_.hole?-1:1,n=n=>Math.abs(t.x+E0.x*n-c.x)<12&&Math.abs(t.y+E0.y*n-c.y)<14&&e*(t.z+E0.z*n-c.z)>-18;if(n(d)&&n(f))continue;if(n(d))for(let e=0;e<9;e++){let e=(d+f)/2;n(e)?d=e:f=e}}i=d}return i===1?1:Math.max(.001,i-.24/(r||1))}(n,r.p,i.p);if(this.clear=t?y:Math.min(y,this.clear+(1-this.clear)*.085),y===1&&this.clear>.999&&(this.clear=1),this.clear<1&&(i.p.lerp(r.p,1-this.clear),i.look.lerp(r.p,1-this.clear),!s)){let e=Math.max(0,pv(i.p.x,i.p.z)+4-i.p.y);i.p.y+=e,i.look.y+=e}i.focus=i.p.distanceTo(r.p)}};function Tv(e,t,n,r={x:0,y:0,on:!1,angle:0}){let i=t.p,a=t.look,o=a.x-i.x,s=a.y-i.y,c=a.z-i.z,l=Math.hypot(o,c),u=Math.hypot(l,s)||1,d=l?-c/l:1,f=l?o/l:0,p=e.x-i.x,m=e.y-i.y,h=e.z-i.z,g=(o*p+s*m+c*h)/u,_=Math.max(.01,n),v=Math.tan(t.fov*Math.PI/360),y=(p*d+h*f)/_,b=(l*m-s*(f*p-d*h))/u;g<=0&&Math.abs(y)+Math.abs(b)<1e-6&&(b=-1);let x=Math.max(Math.abs(y),Math.abs(b));r.on=g>0&&x<=g*v;let S=r.on?g*v:x;return r.x=y/S,r.y=b/S,r.angle=Math.atan2(b,y*_),r}var Ev={x:0,y:0,angle:0,on:!1};function ey(e){let t=e.state,n=t.coach,r=t.target,i=t.bee,a=t.place===`hive`,o=t.dance,s=e.stage===`forage`,c=t.actionReady,l=o.on?c?`beat`:`aim`:[`wave`,`fanning`,`ball`].includes(e.stage)?e.stage===`wave`?`wave`:t.level===`fan`?`fanBeat`:`shake`:c?e.actionSkill():s?`petal`:a?`walk`:`fly`;e.skill!==l&&(e.resetCoach(),e.skill=l);let u=r.dist;u<e.best-(a?.18:1)?(e.best=u,e.idle=0):e.idle+=q,u>e.previous+.001&&!c?e.wrong+=q:e.returning||(e.wrong=0),e.previous=u;let d=e.learned[l]===!0,f=e.input.tap,p=e.stick&&e.input.mx*n.x+e.input.my*n.y>.77;(e.stick&&!e.wasStick||f||e.returning&&p)&&(e.returning=!1,e.wrong=0,e.auto=!1,e.tapTime=0),(d&&e.wrong>=6||e.idle>=(d?6:21))&&!p&&!f&&(e.returning=!0),e.helpMove=e.returning&&!p&&!f||e.idle>=22&&!c,e.helpPress=e.idle>=(d?10:21);let m=(!o.on||o.phase===`aim`||o.phase===`beat`)&&i.mode!==`collect`&&!(i.mode===`fan`&&!t.beat.on)&&(e.stage!==`ball`&&e.stage!==`wave`||!!t.beat.on);if(n.nudge=m&&(e.idle>=3||e.wrong>=3),n.show=m&&(!d||n.nudge||c||!e.stick&&!e.auto),n.helping=m&&(c?e.helpPress:e.helpMove),n.kind=c?`button`:`stick`,o.on)n.x=Math.sin(o.angle),n.y=Math.cos(o.angle);else if(s){Tv(r.p,t.cam,e.input.aspect,Ev);let i=Math.hypot(Ev.x*e.input.aspect,Ev.y)||1;n.x=Ev.x*e.input.aspect/i,n.y=Ev.y/i}else if(e.stage===`guard`){let e=i.p.x-r.p.x,t=r.p.y-i.p.y,a=Math.hypot(e,t)||1;n.x=e/a,n.y=t/a}else if(a)n.x=(r.p.x-i.p.x)/(u||1),n.y=(r.p.y-i.p.y)/(u||1);else{let t=_v(e,r.p),i=Math.hypot(t.x,t.z)||1,a=e.rig.yaw;n.x=(Math.cos(a)*t.x+Math.sin(a)*t.z)/i,n.y=(Math.sin(a)*t.x-Math.cos(a)*t.z)/i}}function ty(e,t,n){let r=e.state,i=r.dance,a=r.bee;i.on=!0,i.center.copy(a.p),i.angle=f0(t-r.weather.sun),i.laps=n,i.phase=`aim`,i.length=r.level===`swarm`?4.8:3.6,i.center.x+=Math.sin(i.angle)*i.length/2,i.center.y+=Math.cos(i.angle)*i.length/2,h0(a,`dance`),a.wing=0,e.goal(`dance`,i.center,`dance`,.5,null,r.step),r.target.p.x+=Math.sin(i.angle)*i.length/2,r.target.p.y+=Math.cos(i.angle)*i.length/2}function ny(e){let t=e.state,n=t.dance,r=t.bee,i=e.input,a=Math.sin(n.angle),o=Math.cos(n.angle);if(e.timer+=q,n.phase===`aim`){let t=e.onMarker,s=t?0:Math.abs(f0(Math.atan2(i.mx,i.my)-n.angle)),c=t||e.stick&&s<=40*d0+1e-8;if(!c&&!e.helpMove)return;c?e.learned.aim=!0:e.assisted=!0,n.grade=c?s<=12*d0+1e-8?2:1:0,n.phase=`run`,e.timer=0,e.emit(`waggle`),hv(r.q,a,o)}else if(n.phase===`run`)n.run=J(e.timer/(t.level===`swarm`?1.28:1.04)),r.waggle=1,n.run>=1&&(n.phase=`beat`,n.ring=1,e.timer=0,e.button(`dance`));else if(n.phase===`beat`){let t=n.lap<2?1.02:.8;n.ring=J(1-e.timer/t);let a=(i.press||e.onMarker)&&Math.abs(e.timer-t)<=.35+1e-8;if(!a&&e.timer>t+.35&&!e.helpPress){e.emit(`miss`),e.timer=0,n.grade=Math.min(1,n.grade);return}(a||e.helpPress)&&(a?e.learned.beat=!0:(n.grade=0,e.assisted=!0),e.emit(a?n.grade===2?`perfect`:`beat`:`miss`),n.phase=`turn`,e.button(null),r.waggle=0,e.timer=0)}else if(n.phase===`turn`){let i=J(e.timer/1.1)*Math.PI,s=n.lap%2?-1:1,c=n.length*.5*Math.cos(i),l=s*2.35*Math.sin(i);r.p.set(n.center.x+a*c+o*l,n.center.y+o*c-a*l,n.center.z),hv(r.q,-a*Math.sin(i)+s*o*Math.cos(i),-o*Math.sin(i)-s*a*Math.cos(i)),r.stride+=q*6,i>=Math.PI&&(n.lap++,n.recruits=Math.min(32,n.recruits+3+n.grade+ +(n.grade===2&&n.lap%3==0)),n.phase=n.lap===n.laps?`done`:`aim`,n.phase===`done`&&(n.recruits=Math.max(18,n.recruits)),t.crowd.n=n.recruits,e.emit(`recruit`,n.recruits),n.run=0,e.timer=0,e.resetCoach());return}r.p.set(n.center.x+a*(n.run-.5)*n.length,n.center.y+o*(n.run-.5)*n.length,n.center.z),n.phase===`run`&&(r.stride+=q*4)}function ry(e,t,n){let r=e.state.beat,i=e.stage===`fanning`,a=e.stage===`wave`;r.total=t;let o=e.timer-e.beatStart;if(r.on=r.count<t&&o>=0,r.ring=J(1-o/.85),e.button(r.on?i?`fan`:`shake`:null),!r.on)return!1;let s=(e.input.press||e.onMarker)&&Math.abs(o-.85)<=.35+1e-8;return!s&&!e.helpPress?(o>1.2&&(e.emit(`miss`),e.beatStart=e.timer),!1):(s?(e.learned[i?`fanBeat`:a?`wave`:`shake`]=!0,e.hits++):e.assisted=!0,e.emit(i||a?`beat`:`ballbeat`,r.count),r.on=!1,r.count++,e.beatStart+=n,e.button(null),e.resetCoach(),!0)}var iy=new H(0,117.65,-44),ay=new H(0,1,0),oy=new H,sy=new bn().setFromAxisAngle(ay,Math.PI),cy=[new H(-7,119,-40.5),new H(0,128,-40.5),new H(7,122,-40.5)],ly=Array.from({length:165},(e,t)=>{let n=t%55,r=[Math.PI,Math.PI/2,0][Math.floor(t/55)],i=r+(r===0?-.48:r===Math.PI?.48:0)+(n*.618034%1-.5)*2.08,a=4.5+8.8*(n/55)**1.16,o=Math.cos(i)*a,s=Math.sin(i)*(a+2.35),c=Math.asin(o/38),l=120+s,u=38+Math.min(1,Math.max(Math.abs(s)/18,Math.abs(o)/13))**2*(-s/15+2.1*Math.sin(c*11+l*.029)+1.38*Math.sin(c*21-l*.071)+.86*Math.sin(c*47+l*.04)),d=Math.max(0,1-Math.abs(a-6)/3.5);return new H(o,l,-u*Math.cos(c)-.64-d*1.24-7.8*Math.max(0,-Math.sin(i))**5*d)});function uy(e,t){return t.copy(ly[e])}function dy(e,t=0){let n=e.state.hornet,r=n.t,i=e.index===4?J(r/2.8):0,a=Math.cos(Math.PI*i);n.p.set(a*(10+t*3.5)+.4*Math.sin(3*r),120+Math.sin(4*r)+5*Math.sin(Math.PI*i)+t*2,-45-1.7*t+.52*Math.cos(2*r)),n.q.setFromAxisAngle(ay,-i1(-n.p.x,-39-n.p.z))}function fy(e){let t=e.state;t.bee.p.copy(S_.hole),t.bee.p.z-=3,e.goal(`guard`,cy[e.index],`team`,3,`team`,0),dy(e),e.rig.update(e,!0)}var py=new bn,my=new hr,hy=new H,gy=new H,_y=new H,vy=new H(0,1,0);function yy(e,t,n){return _y.crossVectors(vy,e.n).normalize(),gy.copy(e.p).addScaledVector(_y,t*e.r).addScaledVector(_y.crossVectors(e.n,_y),n*e.r).addScaledVector(e.n,e.kind===`sunflower`?.72:.14)}function by(e,t){let n=t.kind===`sunflower`,r=e.floret*2*Math.PI/3,i=n?yy(t,.43*Math.cos(r),.43*Math.sin(r)):yy(t,0,0),a=n?`sunflower`:`flower`;e.goal(`forage`,i,a,.31,a,e.state.step),e.flower=t}function xy(e,t){let n=e.state,r,i=1/0;for(let e=0;e<n.flowers.length;e++){let a=n.flowers[e],o=n.bee.p.distanceTo(a.p);a.patch===t&&a.nectar>.99&&o<i&&(r=a,i=o)}if(!r)throw Error(`花田已空`);Sy(e,r)}function Sy(e,t){let n=e.state,r=t.kind===`sunflower`?`sunflower`:t.kind===`foxglove`?`foxglove`:`flower`,i=t.kind!==`foxglove`&&n.level!==`daily`;i?yy(t,t.kind===`sunflower`?-.46:-.71,0):gy.copy(t.p).addScaledVector(t.n,t.kind===`sunflower`?.8:0),e.floret=0,e.goal(`flower`,gy,r,t.kind===`foxglove`?1.5:3,i?null:r,n.step),e.flower=t}function Cy(e,t){let n=e.state.bee,r=e.flower;if(e.stage===`flower`&&!e.action)return e.arrived&&by(e,r),!1;if(e.stage===`forage`&&r.kind===`sunflower`&&e.floret<2)return e.act()&&(e.emit(`pollen`,++e.floret/3),r.nectar=1-e.floret/3,n.pollen=n.basket=(e.collected+e.floret/3)/3,by(e,r)),!1;if(n.mode!==`collect`){if(!e.act())return!1;h0(n,`collect`),e.emit(`collect`)}let i=J(n.t/1.3);if(r.kind===`foxglove`){let e=Math.min(1,Math.sin(Math.PI*i)*1.18);hy.copy(vy).projectOnPlane(r.n).normalize().negate(),_y.crossVectors(hy,r.n),n.q.slerp(py.setFromRotationMatrix(my.makeBasis(_y,hy,r.n)),.32),n.p.copy(r.p).addScaledVector(r.n,-3.36*e).addScaledVector(hy,-Math.min(1,e*4)*1.67),n.stride+=Math.abs(Math.cos(Math.PI*i))*.12}else n.q.setFromAxisAngle(r.n,i*Math.PI*2).multiply(py.setFromUnitVectors(vy,r.n));return n.wing=.2,r.nectar=(1-i)/(e.floret+1),i<1?!1:(n.p.copy(e.target.p),n.nectar=n.basket=n.pollen=J(n.nectar+t),e.emit(`pollen`,n.pollen),n.nectar>=.99&&e.emit(`full`),e.collected++,h0(n,`rest`),!0)}function wy(e,t){e.goal(`home`,S_.hole,`home`,5,null,t)}var Ty=[new H(0,119,-112),new H(58,128,-170)],Ey=[[-3,4.4],[3,6.7],[.1,2.3]];function e2(e){let t=e.state,[n,r]=Ey[e.progress];e.index=v1(t.colony,n,r,!0),gy.set(o1(e.index),s1(e.index),0),e.goal(`cell`,gy,`cell`,.42,`cell`,2)}function t2(e){let t=e.state,n=t.colony,r=t.bee;if(e.stage===`cell`){if(!e.act())return;e.base=p1(n),e.show(`build`),e.emit(`unload`);return}let i=J(e.timer/.43);r.nectar=1-(e.progress+i)/3;let o=t.level===`daily`;m1(n,e.index,i===1&&t.level!==`first`?a.Honey:a.Nectar,i,o?e.day.tint:0);let s=o?6:Math.max(0,Math.min(1500-e.base,t.level===`first`?70:90));for(let t=e.base;t<e.base+Math.floor(i*s)&&t<c1.length;t++){let r=c1[t];n.kind[r]||(m1(n,r,a.Empty,0),t%5==0&&e.emit(`build`,r,gy.set(o1(r),s1(r),0)))}i<1||(e.emit(`cellfill`,e.index),++e.progress<3?e2(e):e.win(t.level===`first`?80:130,!e.assisted&&(t.level===`first`||t.dance.recruits>=22)))}var n2=new H;function r2(e,t){return t.copy(e.p).addScaledVector(e.n,-4),t.y-=e.r*.73,t}function i2(e,t){r2(t,n2),n2.x-=t.n.x*t.r*1.4,n2.z-=t.n.z*t.r*1.4;let n=e.index===4;e.goal(`rim`,n2,n?`rain`:`friend`,3,null,n?2:1),e.flower=t}function a2(e){i2(e,e.state.flowers[e.strays[e.index]])}function o2(e){let t=e.state,n=t.bee,r=t.drops.pos;t.weather.rain=J(t.weather.rain+q*.36);let i=Math.floor(48*t.weather.rain);for(let a=0;a<i;a++){let i=a*4;if(n2.fromArray(r,i),n2.y-=e.fall[a]*q,e.stage===`shelter`&&Math.hypot(n2.x-n.p.x,n2.z-n.p.z)<7&&n2.y<n.p.y+7&&(e.emit(`splash`,0,n2),n2.y-=100),a>=t.drops.n||n2.distanceToSquared(n.p)>8100||n2.y<T_(n2.x,n2.z)){a<t.drops.n&&n2.y<=T_(n2.x,n2.z)&&e.emit(`splash`,0,n2);let o=(e.random()-.5)*76,s=(e.random()-.5)*76;n2.set(n.p.x+o,n.p.y+28+40*e.random(),n.p.z+s),r[i+3]=.7+e.random()*.8,e.fall[a]=130+40*e.random()}else e.stage!==`shelter`&&n.mode!==`tumble`&&n2.distanceToSquared(n.p)<(r[i+3]+.85)**2&&(e.emit(`drop`,1,n2),n.v.set(n2.x-n.p.x,0,n2.z-n.p.z).normalize().multiplyScalar(-18),h0(n,`tumble`),n2.copy(n.p),n2.y-=89);n2.toArray(r,i)}t.drops.n=i}var s2=new H(1,3,0),c2=new H(-2,-5,0),l2=new H,u2=new H(0,1,0),d2=w_.hang.clone().add(new H(0,-3,2));function f2(e){let t=w_.hang,n=J((t.y+.82-e.y)/16.48),r=(2.34+3.55*Math.sin(Math.PI*n**.71))*Math.sqrt(1-n),i=e.x-t.x-1.12*n*n;return e.z=t.z+.42*Math.sin(n*5)+Math.sqrt(Math.max(0,r*r-i*i))+.64,e}var p2=f2(w_.hang.clone().add(new H(-.8,-9.35,0))),m2=i1(C_.hole.x-w_.hang.x,C_.hole.z-w_.hang.z),h2=[new H(53,136,-234),new H(219,175,-142),new H(184,177,-350)],g2=new H(130,162,-194);function _2(e,t){let n=e.state.swarm;n.path=new rl(t).getSpacedPoints(96),n.origin.copy(t[0]),n.head=e.queenHead=e.distance=0;for(let t=1;t<=96;t++)e.distance+=n.path[t].distanceTo(n.path[t-1])}function v2(e){let t=e.state,n=t.swarm,r=t.queen,i=t.bee,a=1/0,o=0,s=Math.floor(n.head/e.distance*96);for(let t=Math.max(0,s-3);t<Math.min(96,s+9);t++){let r=n.path[t],s=e.axis.subVectors(n.path[t+1],r),c=J(l2.subVectors(i.p,r).dot(s)/s.lengthSq()),l=l2.addScaledVector(s,-c).lengthSq();l<a&&(o=t+c,a=l)}n.head=Math.max(n.head,o*e.distance/96),e.queenHead=Math.min(e.distance,n.head+16);let c=e.queenHead/e.distance*96,l=Math.min(95,Math.floor(c));r.p.copy(n.path[l]).lerp(n.path[l+1],c-l);let u=e.axis.subVectors(n.path[l+1],n.path[l]);r.q.setFromAxisAngle(u2,-i1(u.x,u.z))}function y2(e){let t=e.checkpointIndex+=6;e.goal(`migration`,e.course[t],`tree`,t===96?4:9,null,1),h0(e.state.bee,`fly`),e.state.bee.wing=1}function b2(e){let t=v1(e.state.colony,(e.index-1)*3,6.5);e.goal(`chain`,l2.set(o1(t),s1(t),0),`gather`,.42,`gather`,2)}var Y=new H,x2=new bn,S2=new bn,C2=new H(0,1,0);function w2(e,t=!1){let n=e.state,r=n.crowd,i=n.bee,a=n.hornet,o=e.bodyYaw,s=Math.cos(e.rig.yaw),c=Math.sin(e.rig.yaw);e.stage===`migration`&&function(e){let t=e.state,n=t.swarm,r=t.bee.p,i=Math.sin(e.rig.yaw),a=Math.cos(e.rig.yaw);n.head=188,n.length=134,n.spread=17;for(let e=0;e<=12;e++){let o=e*16-48,s=6*Math.sin(o*.041+t.time*.6),c=4+.075*o+1.5*Math.cos(o*.062+t.time);(n.path[e]??=new H).set(r.x+i*o+a*s,r.y+c,r.z-a*o+i*s)}}(e);let l=n.place===`meadow`&&(e.team||n.level===`rain`||e.stage===`migration`),u=n.cam.p,d=n.cam.look,f=(d.y-u.y)/(Math.hypot(d.x-u.x,d.z-u.z)||1);for(let d=0;d<r.n;d++){let p=d*3,m=r.seed[d],h=d*2.3999632,g=d%5-2,_=Math.floor(d/5),v=.13,y=1,b=0;if(x2.copy(i.q),a.mode===`balled`||a.mode===`dizzy`){let t=d%2,o=Math.floor(d/2),s=(o+.5)/50-1,c=Math.sqrt(1-s*s),l=1-p0((a.t-m*.48)/1.12),u=a.mode===`dizzy`,f=u?4.5+p0(a.t/1.5)*(8+m*8):3.52+t*.91+l*(12+14*m),p=o*2.3999632+t*1.65;Y.set(Math.sin(p)*c,s,Math.cos(p)*c),x2.setFromUnitVectors(C2,Y).multiply(S2.setFromAxisAngle(C2,m*6.28)),Y.multiplyScalar(f).add(u?i.p:a.p),y=u?1:l,b=u?0:a.heat;let h=J(1-Math.abs(n.time-e.waveTime-.1-t*.12)*4);r.heat[d]=u?0:J(a.heat+.22*h),v=1}else if(n.level===`hornet`){uy(d,Y);let t=Math.atan2(-Y.x,Y.y-120)+(m-.5)*1.32;hv(x2,Math.sin(t),Math.cos(t)),x2.premultiply(S2.setFromAxisAngle(C2,Math.PI-Math.atan2(Y.x,-Y.z))),y=e.stage===`guard`&&d>=e.index*55?0:.25;let r=n.time-e.waveTime-Y.distanceTo(i.p)/15;if(r>=0&&r<.68&&(b=Math.sin(r*Math.PI/.68),y=.25+.75*b,Y.z-=.65*b),e.stage===`chase`){let e=15+m*12;Y.set(Math.cos(h)*e,Math.sin(h)*e,(m-.5)*32).add(a.p),y=1}}else if(n.dance.on||e.stage===`rally`){let e=n.dance,t=2*Math.PI*(d%14)/14,r=3.28+1.08*Math.floor(d/14);Y.set(Math.sin(t)*r,Math.cos(t)*r,0).add(e.center),hv(x2,-Math.sin(t),-Math.cos(t)),y=0,b=i.waggle*.64}else if(e.stage===`chain`||e.stage===`weave`){let e=d%3;Y.set((e-1)*3+.12*Math.sin(n.time*2+_),6.5-Math.floor(d/3)*1.12,.35),hv(x2,0,1),y=.1}else if(n.airflow.on){let e=(1+(d>>1))*(d%2?1:-1);Y.set(i.p.x+e*1.02,i.p.y+.08*Math.abs(e),0),y=.7+.3*n.airflow.k,v=1}else if(n.level===`fan`&&n.place===`hive`)Y.set(i.p.x+(d%6-2.5)*1.62,i.p.y-1.8-Math.floor(d/6)*1.6,0),hv(x2,0,1),y=0;else if(n.place===`hive`){let e=1.15*Math.sqrt(d+1);Y.set(Math.cos(h)*e,Math.sin(h)*e*.8,n.phase===`intro`?m*2:0),hv(x2,-Y.x,-Y.y),y=0}else if((e.stage===`rescue`||e.stage===`rim`)&&d>=14+e.index)r2(n.flowers[e.strays[d-14]],Y),y=0;else if(e.stage===`regroup`&&Math.floor(d/18)>=e.index)Y.copy(h2[Math.floor(d/18)]),Y.x+=Math.sin(h+n.time)*5,Y.z+=Math.cos(h+n.time)*5,Y.y+=Math.sin(h)*4;else if(e.stage===`shelter`)Y.copy(i.p),Y.x+=g*1.2,Y.z+=(_-1.5)*1.22,Y.y+=m*.6,y=.18;else if(e.stage===`parade`){let t=J((e.timer-d*1.22/r.n)/1.6);Y.copy(S_.hole),Y.z-=t*66,Y.x+=Math.sin(t*7)*5*t,Y.y+=Math.sin(t*5)*4*t,v=1}else if(l&&(d<12||e.stage===`migration`||!e.team||!(e.bloom[d]>0&&e.bloom[d]<1.35))){let e=d>>1,t=e%6,r=11.5+t*2.45+Math.floor(e/6)*4.5+m,i=(d%2?1:-1)*r*(.31+t*.07+.1*Math.sin(h+n.time*.84)),a=r*(.13*Math.sin(h*1.8+n.time*1.2)+.08*m);Y.set(u.x+c*r+s*i,u.y+r*f+a,u.z-s*r+c*i),x2.setFromAxisAngle(C2,-o),v=1}else if(e.team&&(e.stage===`flower`||e.stage===`home`)&&e.bloom[d]>0&&e.bloom[d]<1.35){let t=n.flowers[e.assignments[d]];Y.copy(t.p).addScaledVector(t.n,.48),Y.x+=Math.cos(h)*1.1,Y.z+=Math.sin(h)*1.1,y=J(1-e.bloom[d]+d*.11),v=.18}else{let e=Math.cos(o),t=Math.sin(o),r=g*3.5+Math.sin(h+n.time),a=5+_*3.6+Math.abs(g)*1.4;Y.set(i.p.x+r*e-a*t,i.p.y+Math.sin(h+n.time*2)*1.9,i.p.z+r*t+a*e),x2.setFromAxisAngle(C2,-o)}if(n.place===`hive`&&_1(n.colony,Y.x,Y.y)<0){let e=v1(n.colony,Y.x,Y.y);Y.x=o1(e),Y.y=s1(e)}(t||d>=e.lastCount||n.place===`hive`&&_1(n.colony,r.pos[p]+(Y.x-r.pos[p])*v,r.pos[p+1]+(Y.y-r.pos[p+1])*v)<0)&&(v=1);let x=(Y.x-r.pos[p])*v,S=(Y.y-r.pos[p+1])*v,C=(Y.z-r.pos[p+2])*v;r.pos[p]+=x,r.pos[p+1]+=S,r.pos[p+2]+=C,x2.toArray(r.quat,d*4),r.wing[d]=y,r.waggle[d]=b,y||(r.stride[d]+=Math.sqrt(x*x+S*S+C*C)),r.scale[d]=(a.mode===`balled`?1.18:.87)+.15*m}e.lastCount=r.n}var T2=new H(0,2,0);function E2(e){let t=e.state,n=1/0;for(let r=0;r<t.flowers.length;r++){let i=t.flowers[r];if(i.patch!==1)continue;let a=t.bee.p.distanceTo(i.p);i.nectar===1&&a<n&&(e.tower=r,n=a),r+=3}Sy(e,t.flowers[e.tower])}function e4(e){let t=e.state,n=e.tower;for(let r=0;r<4;r++){let i=t.flowers[n+r];i.nectar=.12,e.emit(`pollen`,1,i.p)}for(let r=0;r<t.crowd.n;r++)e.assignments[r]=n+r%4,e.bloom[r]=q}function t4(e){let t=e.state,n=t.bee,r=t.dance,i=e.day,a=t.level===`daily`;switch(e.stage){case`start`:{a&&(t.flowers.push(...n1(i.patch,i.seed,t.flowers.length)),Object.assign(t.weather,{sun:i.sun,day:i.day,wind:i.wind,storm:i.storm}));let n=a?i.patch:E_[1],r=n.kind===`sunflower`?`sunflower`:n.kind===`foxglove`?`foxglove`:`flower`;t.steps=a?[r,`home`,`dance`]:[`flower`,`foxglove`,`home`],xy(e,a?4:2),e.destination=i1(n.x,n.z);break}case`flower`:case`forage`:case`home`:if(e.team&&!a){for(let n=0;n<t.crowd.n;n++)if(e.bloom[n]>0){e.bloom[n]+=q;let r=t.flowers[e.assignments[n]];r.nectar=.12+.86*J((e.bloom[n]-n%4*.12)*2),t.crowd.pollen[n]=r.nectar}}if(e.stage===`home`){e.arrived&&e.cross(`hive`,e.team?`unload`:`floor`);break}if(!Cy(e,e.team?a?1:1/3:a?.5:.2))return;e.team?(a||e4(e),a||e.collected===3?wy(e,1):E2(e)):a||e.collected<2?e.collected===2?wy(e,1):xy(e,a?4:2):e.collected===2?(t.step=1,E2(e)):e.collected<5?Sy(e,t.flowers[e.tower+e.collected-2]):wy(e,2);break;case`floor`:n.nectar=n.basket=n.pollen=0,t.steps=[`dance`,`team`,`foxglove`],a&&(t.steps[2]=i.patch.kind===`foxglove`?`foxglove`:i.patch.kind===`sunflower`?`sunflower`:`flower`),e.goal(`stage`,T2,`dance`,.45,`dance`,0);break;case`stage`:e.act()&&ty(e,e.destination,a?4:6);break;case`dance`:ny(e),r.phase===`done`&&(r.on=!1,h0(n,`walk`),e.show(`rally`),t.step=1);break;case`rally`:e.timer>=1.5&&e.cross(`meadow`,`parade`);break;case`parade`:e.team||(e.team=!0,e.collected=0,n.p.copy(S_.out),n.wing=1),n.p.z-=.23,e.timer>=1.8&&(t.steps=[t.steps[2],`home`,`cell`],t.step=0,a?xy(e,4):E2(e));break;case`unload`:e2(e);break;case`cell`:case`build`:t2(e)}}var n4=[[-4,2],[0,4],[4,2]],r4=new H;function i4(e,t=!1){let n=e.state,[r,i]=t?[e.index?5:-5,5]:n4[e.index],a=v1(n.colony,r,i);r4.set(o1(a),s1(a),0),t?e.goal(`wet`,r4,`heat`,.45,`honey`,2):e.goal(`spot`,r4,`fan`,.45,`fan`,1),h0(n.bee,`walk`),n.bee.wing=0,n.beat.count=e.beatStart=e.progress=0}var a4={first:function(e){let t=e.state,n=t.bee;switch(e.stage){case`start`:n.p.copy(S_.hole),n.p.z+=1.5,t.steps=[`tree`,`flower`,`home`],e.goal(`orient`,Ty[0],`tree`,6,null,0),t.phase=`intro`;break;case`orient`:if(!e.arrived)return;e.emit(`greet`),++e.index<Ty.length?e.goal(`orient`,Ty[e.index],`tree`,6,null,0):(t.steps=[`flower`,`home`,`cell`],xy(e,0));break;case`flower`:case`forage`:Cy(e,.2)&&(e.collected===5?wy(e,1):xy(e,0));break;case`home`:e.arrived&&e.cross(`hive`,`deposit`);break;case`deposit`:e2(e);break;case`cell`:case`build`:t2(e)}},dance:t4,fan:function(e){let t=e.state,n=t.airflow,r=t.colony,i=t.bee;switch(e.stage){case`start`:t.steps=[`honey`,`home`,`heat`],t.weather.day=.5,t.weather.heat=1,t.dew.on=!0,e.goal(`dew`,t.dew.p,`honey`,t.dew.r,`honey`,0);break;case`dew`:if(!e.act())return;i.water=i.nectar=1,t.dew.on=!1,e.emit(`splash`),wy(e,1);break;case`home`:e.arrived&&e.cross(`hive`,`water`);break;case`water`:t.crowd.n=12;for(let e=0;e<3;e++)for(let t=0;t<12;t++)m1(r,v1(r,(e-1)*5+(t%4-1.5)*.65,5.5+Math.floor(t/4)*.65),a.Nectar,.5);i4(e,!0);break;case`wet`:if(!e.act())return;i.water=i.nectar=1-++e.index/2,e.emit(`splash`),m1(r,v1(r,i.p.x,i.p.y),a.Nectar,1),t.weather.heat-=.1,e.index<2?i4(e,!0):(e.index=0,t.steps=[`heat`,`fan`,`honey`],i4(e));break;case`spot`:if(!e.act())return;e.stage=`fanning`,e.timer=0,t.crowd.n=6,n.on=!0,n.from.copy(i.p),n.to.set((e.index-1)*5,6.3,0),hv(i.q,n.to.x-i.p.x,n.to.y-i.p.y),h0(i,`fan`),i.wing=1,e.emit(`fanstart`);break;case`fanning`:{e.timer+=q;let i=ry(e,8,1.45);if(n.k=.6+.4*(1-t.beat.ring),!i)return;let o=t.beat.count/8;for(t.weather.heat=.8*(1-(e.index+o)/3);e.progress<Math.floor(o*12);){let t=e.progress++,i=v1(r,n.to.x+(t%4-1.5)*.65,5.5+Math.floor(t/4)*.65);m1(r,i,a.Honey),e.emit(`cap`,i,r4.set(o1(i),s1(i),0))}o===1&&(n.on=!1,t.crowd.n=12,e.emit(`cool`),++e.index===3?(t.step=2,e.win(85,e.hits===24)):i4(e))}}},rain:function(e){let t=e.state,n=t.weather;switch(n.storm=J(n.storm+q*.055),e.stage){case`start`:t.steps=[`sunflower`,`friend`,`rain`],t.crowd.n=14,n.sun=.15,n.day=.51,xy(e,3);break;case`flower`:case`forage`:if(Cy(e,1/3)){if(e.collected<3)xy(e,3);else{let n=0;for(let r=0;r<t.flowers.length&&n<4;r++){let i=t.flowers[r];i.patch===3&&i.nectar>.5&&(e.strays[n++]=r)}t.crowd.n=18,e.emit(`thunder`),a2(e)}}break;case`rim`:e.index===4&&o2(e),e.arrived&&(r2(e.flower,n2),e.index===4?e.goal(`cover`,n2,`rain`,3,null,2):e.goal(`rescue`,n2,`friend`,3,null,1));break;case`rescue`:e.arrived&&(e.emit(`join`,e.index),e.assistedStep||e.hits++,++e.index<4?a2(e):(i2(e,t.flowers.find(t=>t.patch===3&&t.nectar>0&&!e.strays.includes(t.id))),e.emit(`thunder`)));break;case`cover`:o2(e),e.arrived&&(e.show(`shelter`),e.emit(`thunder`));break;case`shelter`:o2(e),e.timer>=3&&(t.steps=[`friend`,`rain`,`home`],wy(e,2));break;case`home`:o2(e),n.rain=Math.min(.72,n.rain),e.arrived&&e.cross(`hive`,`safe`);break;case`safe`:e.timer>.6&&e.win(100,e.hits===4)}},hornet:function(e){let t=e.state,n=t.hornet,r=t.bee;switch(n.t+=q,e.stage){case`start`:t.steps=[`team`,`shake`,`hornet`],t.crowd.n=165,n.on=!0,r.p.copy(S_.hole),r.p.z-=3,dy(e),e.emit(`hornet`,0,n.p),e.goal(`guard`,cy[0],`team`,3,`team`,0);break;case`guard`:if(dy(e),e.arrived&&(hv(r.q,-r.p.x,r.p.y-120),r.q.premultiply(sy)),!e.act())return;e.emit(`join`,e.index),e.index<3&&++e.index<3?e.goal(`guard`,cy[e.index],`team`,3,`team`,0):(e.goal(`wave`,r.p,`shake`,1,null,1),h0(r,`cling`),r.wing=0,e.beatStart=1.1);break;case`wave`:{e.timer+=q;let i=e.index===4,a=i?5:4;ry(e,a,i?2.35:2.7)&&(e.waveTime=t.time);let o=t.time-e.waveTime,s=J((o-.36)/.48)*J((2.2-o)/1.36);if(r.waggle=J(1-o*2.5),dy(e,s),t.beat.count===a&&o>=2.1){if(t.beat.count=e.beatStart=e.hits=0,h0(r,`rest`),!i){e.index=4,n.t=0,e.emit(`chase`),e.goal(`guard`,cy[0],`team`,1.1,`team`,0);break}t.steps=[`hornet`,`surround`,`shake`],n.p.set(-18,126,-98),e.goal(`bait`,n.p,`hornet`,10,null,0)}break}case`bait`:n.p.y=126+Math.sin(n.t*3),e.arrived&&(h0(r,`fly`),n.mode=`chase`,n.t=0,e.emit(`chase`),e.goal(`chase`,iy,`surround`,5,`surround`,1));break;case`chase`:{oy.subVectors(r.p,n.p);let i=oy.length();if(n.q.setFromAxisAngle(ay,-i1(oy.x,oy.z)),i>4?n.p.addScaledVector(oy,Math.min(.9,q*76/i)):n.t>.7&&!e.arrived&&(n.t=0,n.p.addScaledVector(oy.normalize(),-7),r.v.addScaledVector(oy,24),e.emit(`bump`)),!e.arrived||i>10){e.button(null);return}e.button(`surround`),e.act()&&(n.p.copy(iy),n.mode=`balled`,n.t=0,e.emit(`surround`),e.goal(`ball`,n.p,`shake`,1,null,2),t.crowd.n=200,e.beatStart=1.15,h0(r,`cling`));break}case`ball`:e.timer+=q,r.p.lerp(oy.copy(n.p).add(e.shell),.12),ry(e,8,2.35)&&(e.waveTime=t.time),n.heat=t.beat.count/8,r.waggle=n.heat,n.heat>=1&&e.timer>=e.beatStart-.85&&(e.show(`escape`),n.mode=`dizzy`,n.t=0,r.waggle=0,r.wing=1,h0(r,`fly`),e.emit(`dizzy`));break;case`escape`:n.p.x+=q*(22+14*Math.cos(n.t*9)),n.p.y+=q*38*Math.sin(n.t*6),n.p.z-=q*(22+35*n.t),n.q.setFromAxisAngle(ay,Math.sin(n.t*6)),n.t>=3&&(t.crowd.n=0,n.mode=`gone`,n.on=!1,e.win(80,e.hits===8&&!e.assisted))}},swarm:function(e){let t=e.state,n=t.swarm,r=t.queen,i=t.bee;switch(e.stage){case`start`:t.steps=[`queen`,`home`,`team`],e.inside(),r.on=!0,r.p.copy(s2),t.crowd.n=90,t.weather.sun=m2-.34,t.weather.day=0,e.goal(`queen`,s2,`queen`,.65,`queen`,0),t.phase=`intro`;break;case`queen`:t.weather.day=J(t.weather.day+q*.26,0,.38),e.act()&&(e.emit(`greet`),e.goal(`door`,c2,`home`,.55,null,1));break;case`door`:r.p.lerp(l2.copy(i.p).add(e.offset),.12),e.arrived&&e.cross(`meadow`,`pour`);break;case`pour`:n.on||(n.on=!0,t.crowd.n=0,_2(e,[S_.hole,S_.out,g2,w_.hang]),n.spread=5,n.length=18,e.emit(`pour`),t.step=2),n.pour=p0(e.timer/3),n.head=25*n.pour,i.p.copy(S_.hole).lerp(S_.out,n.pour*.43),r.p.copy(i.p).add(e.offset),e.timer>=3&&(t.steps=[`queen`,`team`,`branch`],e.goal(`follow`,g2,`queen`,5,null,0));break;case`follow`:n.spread=Math.min(28,n.spread+q*10),n.length=Math.min(155,n.length+q*55),v2(e),e.arrived&&(t.weather.wind=1,n.spread=64,n.count-=54,t.crowd.n=54,e.emit(`thunder`),e.goal(`regroup`,h2[0],`team`,4,`team`,1));break;case`regroup`:if(n.spread=Math.max(28,n.spread-q*3),!e.act())return;e.emit(`join`,e.index),++e.index<3?e.goal(`regroup`,h2[e.index],`team`,4,`team`,1):(t.weather.wind=.18,t.crowd.n=0,n.count+=54,e.goal(`branch`,d2,`branch`,5,null,2));break;case`branch`:v2(e),e.arrived&&(e.show(`gather`),e.emit(`cluster`));break;case`gather`:n.gather=p0(e.timer/2.7),i.p.copy(d2).lerp(p2,n.gather),n.gather===1&&(t.steps=[`dance`,`tree`,`gather`],t.step=0,ty(e,m2,5),hv(i.q,Math.sin(t.dance.angle),Math.cos(t.dance.angle)),f2(e.target.p));break;case`dance`:ny(e),f2(i.p),t.crowd.n=0,t.dance.phase===`done`&&(t.dance.on=!1,e.cross(`meadow`,`dusk`));break;case`dusk`:t.weather.day=1,i.p.set(70,0,-330).sub(w_.hang).setY(0).setLength(46).add(w_.hang),i.p.y-=14,_2(e,[i.p,new H(70,112,-330),new H(-330,133,-760),new H(80,177,-1020),new H(620,250,-1150),new H(504,156,-1680),new H(58,109,-2210),C_.out,C_.hole]),e.course=n.path,n.path=[],y2(e),t.crowd.n=12;break;case`migration`:n.gather=J(n.gather-q*.52),l2.subVectors(e.target.p,i.p),r.q.setFromAxisAngle(u2,-i1(l2.x,l2.z)),r.p.copy(i.p).add(l2.setLength(Math.min(18,l2.length()))),r.p.y+=2,e.arrived&&(e.checkpointIndex<96?y2(e):(e.emit(`arrive`),e.cross(`hive`,`chain`)));break;case`chain`:n.on?(n.on=r.on=!1,t.crowd.n=3,t.colony=e.newHome,i.p.set(0,y1(t.colony),0),e.index=0,b2(e)):e.act()&&(e.emit(`join`,e.index),e.base=p1(t.colony),e.show(`weave`));break;case`weave`:{let n=J(e.timer/.86),r=e.base+Math.floor(n*50);t.crowd.n=3+9*e.index+3*Math.floor(n*3),h1(t.colony,r);let i=c1[r-1];e.emit(`build`,i,l2.set(o1(i),s1(i),0)),n===1&&(++e.index<3?b2(e):e.win(165,!e.assisted&&t.dance.recruits>=18))}}},daily:t4},o4=()=>({mx:0,my:0,press:!1,tap:null,aspect:2}),s4=new Set([`dance`,`fanning`,`ball`,`wave`]),c4=class{rig=new wv;input=o4();tap={x:0,y:0};stick=!1;wasStick=!1;onMarker=!1;auto=!1;guided=!1;tapTime=0;tapYaw=0;bodyYaw=0;landingYaw=0;leave=0;manualDistance=0;wrong=0;returning=!1;idle=0;skill=``;best=1/0;previous=1/0;helpMove=!1;helpPress=!1;assisted=!1;assistedStep=!1;arrived=!1;action=null;flower=null;freeFlower=null;stage=`start`;timer=0;base=0;index=0;indexDone=!1;progress=0;collected=0;hits=0;team=!1;teamTime=0;destination=0;distance=0;queenHead=0;axis=new H;offset=new H(1.4,.5,0);forward=new H(0,0,-1);shell=new H(0,1,-4.3);lastCount=0;beatStart=0;waveTime=-10;checkpointIndex=0;course=[];floret=0;tower=-1;assignments=new Uint16Array(32);bloom=new Float32Array(32);strays=new Uint16Array(4);fall=new Float32Array(48);target={p:new H,place:`meadow`,icon:`flower`,dist:0,r:4};crossing=null;next=``;fade=0;accumulator=0;draws=0;newHome=f1()},l4=class extends c4{save;seed;state;learned;day;randomSource;pool=Array.from({length:256},()=>({type:`step`,k:0,p:new H}));constructor(e,t){super(),this.save=e,this.seed=t,this.state=g0(e.colony),this.learned=e.learned,this.day=S1(b1(),t),this.randomSource=x_(t??7),this.rig.update(this,!0)}random(){return this.draws++,this.randomSource()}checkpoint(){if(this.state.phase===`title`||this.state.phase===`won`)return;let e=new c4;for(let t of Object.keys(e))Reflect.set(e,t,this[t]);this.save.checkpoint=JSON.stringify({run:e,state:this.state,day:this.day,seed:this.seed},function(e,t){let n=this[e];return e===`events`?[]:n instanceof H?{v3:n.toArray()}:n instanceof bn?{q4:n.toArray()}:n instanceof Float32Array?{f32:Array.from(n)}:n instanceof Uint16Array?{u16:Array.from(n)}:n instanceof Uint8Array?{u8:Array.from(n)}:t})}resume(){if(!this.save.checkpoint)return!1;try{let{run:e,state:t,day:n,seed:r}=JSON.parse(this.save.checkpoint,(e,t)=>t?.v3?new H().fromArray(t.v3):t?.q4?new bn().fromArray(t.q4):t?.f32?new Float32Array(t.f32):t?.u16?new Uint16Array(t.u16):t?.u8?new Uint8Array(t.u8):t);if(!Object.hasOwn(a4,t.level)||!t.bee?.p?.isVector3||!t.cam?.p?.isVector3||!Number.isSafeInteger(e.draws)||e.draws<0||e.draws>1e7||t.level===`daily`&&n.date!==b1())return!1;if(!t.dew)return this.seed=r,this.start(t.level),!0;e.rig=Object.assign(new wv,e.rig),e.input=o4(),e.best??=1/0,e.previous??=1/0,e.flower=t.flowers[e.flower?.id]??null,e.freeFlower=t.flowers[e.freeFlower?.id]??null,t.target&&(e.target=t.target);for(let t of Object.keys(new c4))Reflect.set(this,t,e[t]);this.course??=[],this.stage===`migration`&&!this.course.length&&(this.course=t.swarm.path,t.swarm.path=[]),this.day=n,this.seed=r,this.randomSource=x_(r??7);for(let e=0;e<this.draws;e++)this.randomSource();return Object.assign(this.state,t),this.stage===`guard`&&this.target.p.distanceTo(S_.hole)>18&&(fy(this),this.refresh(),w2(this,!0)),!0}catch{return!1}}title(){this.state.phase=`title`,this.state.target=null,this.state.path.n=0,this.state.events.length=0,this.state.colony=this.save.colony,this.state.veil=0,this.button(null)}start(e){Object.assign(this,new c4),this.day=S1(b1(),this.seed),this.randomSource=x_(this.seed??7);let t=this.state,n=structuredClone(this.save.colony),r=w1.indexOf(e);r>0&&!this.save.stars.swarm&&g1(n,r),e===`daily`&&h1(n,Math.max(540,p1(n))),Object.assign(t,g0(n)),t.level=e,t.phase=`play`,h0(t.bee,`rest`),t.bee.wing=0,a4[e](this),this.rig.update(this,!0),this.refresh(),t.target&&ey(this),w2(this,!0)}skipIntro(){this.state.phase===`intro`&&(this.state.phase=`play`)}emit(e,t=0,n=this.state.bee.p){let r=this.state.events,i=this.pool[r.length];i&&(i.type=e,i.p.copy(n),i.k=t,r.push(i))}button(e){this.state.action=e,this.state.actionReady=e!==null}resetCoach(){this.idle=this.wrong=this.manualDistance=0,this.returning=this.helpMove=this.helpPress=!1,this.best=this.previous=1/0,this.skill=``}goal(e,t,n,r,i,a){let o=this.state,s=this.target;this.stage=e,this.timer=0,this.arrived=this.auto=this.guided=this.assistedStep=!1,this.freeFlower=this.flower=null,this.tapTime=this.leave=0,this.action=i,this.button(null),this.resetCoach(),o.phase=`play`,a!==o.step&&this.emit(`step`,a),o.step=a,s.place=o.place,s.p.copy(t),s.icon=n,s.r=r,s.dist=t.distanceTo(o.bee.p),o.target=s,o.coach.show=o.coach.nudge=o.coach.helping=!1}actionSkill(){return[`dew`,`wet`,`guard`,`regroup`,`chain`].includes(this.stage)?this.stage:this.state.action}act(){let e=this.state;if(!e.actionReady||!e.action)return!1;if(this.input.press||this.onMarker)this.learned[this.actionSkill()]=!0;else if(this.helpPress)this.assisted=this.assistedStep=!0;else return!1;return this.button(null),!0}show(e){this.state.phase=`show`,this.state.coach.show=!1,this.stage=e,this.timer=0,this.button(null)}inside(){let e=this.state,t=e.bee;e.place=`hive`,h0(t,`walk`),t.p.set(0,y1(e.colony),0),t.v.set(0,0,0),t.wing=0,hv(t.q,0,1),e.drops.n=0}cross(e,t){this.crossing=e,this.next=t,this.show(`fade`)}transition(){let e=this.state;this.fade+=q,e.veil=Math.min(1,this.fade/.35),this.fade+1e-9<.35?(this.rig.update(this),w2(this)):(this.fade=0,e.veil=1,e.target=null,this.stage=this.next,this.timer=0,this.crossing===`hive`?this.inside():(e.place=`meadow`,h0(e.bee,`fly`),e.bee.wing=1,e.bee.p.copy(S_.hole)),this.crossing=null,this.emit(e.place===`hive`?`enter`:`exit`),a4[e.level](this),this.rig.update(this,!0),w2(this,!0))}win(e,t){let n=this.state,r=n.level,i=this.save;n.phase=`won`,n.stars=1+Number(n.time<=e*1.4)+Number(t),this.button(null),n.target=null,n.coach.show=!1,n.beat.on=!1;let a=!i.stars[r];if(i.stars[r]=Math.max(i.stars[r]??0,n.stars),i.best[r]=Math.min(i.best[r]??1/0,n.time),r===`daily`){let e=i.daily,t=this.day,r=e?.date===t.date&&e.seed===t.seed?e.stars:0;i.daily={date:t.date,seed:t.seed,stars:Math.max(r,n.stars)},r||(n.colony.bees+=12)}r!==`swarm`&&(i.colony=n.colony),a&&r!==`daily`&&(!i.stars.swarm||r===`swarm`)&&g1(i.colony,w1.indexOf(r)+1),delete i.checkpoint,this.emit(`win`,n.stars);for(let e=0;e<n.stars;e++)this.emit(`star`,e+1)}step(e,t){let n=this.state;if(!(e>0)||n.phase===`title`||n.phase===`won`)return;let r=this.input;for(r.mx=t.mx,r.my=t.my,r.aspect=t.aspect,r.press||=t.press,t.tap&&(this.tap.x=t.tap.x,this.tap.y=t.tap.y,r.tap=this.tap),this.accumulator+=Math.min(.1,e);this.accumulator+1e-10>=q&&(this.accumulator-=q,this.tick(),r.press=!1,r.tap=null,!n.stars););}refresh(){let e=this.state;e.target&&(e.target.dist=e.bee.p.distanceTo(e.target.p)),function(e){let t=e.state,{pts:n}=t.path,r=t.target;if(!r||t.phase===`won`||t.phase===`show`){t.path.n=0;return}let i=t.place===`hive`||t.dance.on||e.stage===`guard`;iv.copy(t.bee.p),iv.toArray(n,0);let a=1;for(;a<64;){let t=iv.distanceTo(r.p);if(t<=24){t>.01&&r.p.toArray(n,3*a++);break}i?av.copy(r.p):(fv(iv,r.p,rv),av.copy(iv).lerp(rv,Math.min(1,16/(m0(iv,rv)||1))),av.y=mv(e,av.x,av.z,r.p));let o=iv.distanceTo(av);if(o<.01)break;iv.lerp(av,Math.min(1,22/o)),iv.toArray(n,3*a++)}t.path.n=a}(this)}tick(){let e=this.state,t=this.input;e.time+=q,e.bee.t+=q,this.stick=t.mx*t.mx+t.my*t.my>.0025,e.phase===`intro`&&(e.time+1e-8>=(e.level===`first`?1.5:3)||this.stick||t.tap||t.press)&&this.skipIntro(),this.crossing?(this.transition(),this.refresh()):(e.veil=Math.max(0,e.veil-q/.45),e.phase===`play`?(this.onMarker=function(e){let t=e.state,n=t.target,r=e.input,i=r.tap;if(!n||!i)return!1;Tv(n.p,t.cam,r.aspect,Ev);let a=Ev.on?1:.86;return Math.hypot((i.x-Ev.x*a)*r.aspect,i.y-Ev.y*a)<.35||Math.hypot((i.x-Ev.x)*r.aspect,i.y-Ev.y)<.25}(this),ey(this),!s4.has(this.stage)&&e.bee.mode!==`collect`&&(this.helpMove&&!this.arrived&&(this.assisted=this.assistedStep=!0),function(e){let t=e.state,n=t.bee,r=t.target,i=e.input,a=e.stage===`forage`,o=t.place===`hive`||a||e.stage===`guard`,s=t.coach,c=i.mx,l=i.my,u=e.rig.yaw;if(e.stick)e.auto=!1,e.tapTime=0;else if(i.tap){if(e.onMarker)e.auto=!0;else{let n=.22;if(e.freeFlower=null,!o)for(let r=0;r<t.flowers.length;r++){let a=t.flowers[r];Tv(a.p,t.cam,i.aspect,Ev);let o=Math.hypot((Ev.x-i.tap.x)*i.aspect,Ev.y-i.tap.y);Ev.on&&o<n&&(n=o,e.freeFlower=a)}e.auto=!!e.freeFlower,e.tapTime=2,e.tapYaw=u+Math.atan2(i.tap.x*i.aspect,i.tap.y+.24)}e.onMarker&&(e.freeFlower=null)}(e.stick||e.helpMove)&&(e.freeFlower=null);let d=e.freeFlower?.p??r.p,f=o?n.p.distanceTo(d):m0(n.p,d),p=Math.min(1,Math.hypot(c,l)),m=c*s.x+l*s.y;Tv(r.p,t.cam,i.aspect,Ev);let h=c*Ev.x+l*Ev.y>.987*p*Math.hypot(Ev.x,Ev.y),g=e.stick&&(m>.9*p||h&&(m>-.985*p||e.manualDistance>3)),_=e.helpMove||e.auto||g;if(e.guided=_,_){let t=e.helpMove?.68:g?p:1;if(c=s.x*t,l=s.y*t,e.freeFlower){let t=_v(e,d),n=Math.hypot(t.x,t.z)||1;c=(Math.cos(u)*t.x+Math.sin(u)*t.z)/n,l=(Math.sin(u)*t.x-Math.cos(u)*t.z)/n}}else e.tapTime>0?(c=Math.sin(e.tapYaw-(o?0:u)),l=Math.cos(e.tapYaw-(o?0:u)),e.tapTime-=q):e.stick||(c=l=0);if(e.arrived){if((!e.stick||e.wasStick||e.helpMove||i.press)&&(!i.tap||e.onMarker))return;e.arrived=!1,e.button(null),e.leave=.45}if(e.leave>0&&(e.leave-=q),e.freeFlower&&f<4&&Math.abs(n.p.y-d.y)<6){n.p.copy(d),e.freeFlower.kind===`sunflower`&&n.p.addScaledVector(e.freeFlower.n,.8),n.v.set(0,0,0),h0(n,`rest`),n.wing=0;return}if(!o&&n.mode===`rest`&&!_&&!e.stick&&e.tapTime<=0)return;e.stage===`guard`?(h0(n,`fly`),n.wing=1,n.p.x=Math.max(-11,Math.min(11,n.p.x-c*5.4*q)),n.p.y=Math.max(110,Math.min(130,n.p.y+l*5.4*q)),n.p.z=-40.5,n.q.set(0,1,0,0)):a?function(e,t,n,r){let i=e.state.bee,a=e.flower,o=a.n;yv.set(Math.cos(e.rig.yaw),0,Math.sin(e.rig.yaw)).projectOnPlane(o).normalize(),bv.crossVectors(o,yv),r?vv.subVectors(e.target.p,i.p).setLength(Math.hypot(t,n)):vv.copy(yv).multiplyScalar(t).addScaledVector(bv,n),i.v.copy(vv).multiplyScalar(a.kind===`sunflower`?2.6:1.82),iv.copy(i.p).addScaledVector(i.v,q),iv.distanceTo(a.p)<a.r*.88&&i.p.copy(iv),vv.lengthSq()>.001&&(sv.setFromUnitVectors(xv,o),bv.copy(vv).applyQuaternion(Sv.copy(sv).invert()),sv.multiply(Sv.setFromAxisAngle(xv,-i1(bv.x,bv.z))),i.q.slerp(sv,.32),i.stride+=i.v.length()*q/.88),i.wing=0,h0(i,`walk`)}(e,c,l,_):o?function(e,t,n){let r=e.state.bee,i=r.p.x,a=r.p.y,o=1.75*q,s=i+t*o,c=a+n*o,l=e.state.colony;_1(l,s,c)>=0?r.p.set(s,c,0):_1(l,s,a)>=0?r.p.x=s:_1(l,i,c)>=0&&(r.p.y=c),r.v.set((r.p.x-i)/q,(r.p.y-a)/q,0),r.stride+=r.v.length()*q/.88,t*t+n*n>.001&&(hv(sv,t,n),r.q.slerp(sv,.32)),r.wing=0,h0(r,`walk`)}(e,c,l):function(e,t,n,r,i){let a=e.state,o=a.bee,s=o.p,c=o.v;nv.copy(s);let l=m0(s,r),u=fv(s,r,rv),d=u.x-s.x,f=u.z-s.z,p=Math.hypot(d,f)||1,m=Math.min(1,Math.hypot(t,n)),h=(t*d+n*f)/p;(i||h>.65*m&&(!u.equals(r)||l<60))&&(t=d/p*m,n=f/p*m);let g=(74+72*(p0((l-150)/170)*p0((h-.42)/.45)))*(.32+.68*p0(l/55));(e.stage===`orient`||e.stage===`bait`)&&(g*=1.1),e.stage===`migration`&&(g=e.distance/42),e.stage===`branch`&&(g=Math.min(g,62)),e.stage===`chase`&&(g=Math.max(g,65));let _=Math.hypot(s.x,s.z+1300),v=p0((_-1670)/165);if(t=t*(1-v)-s.x/(_||1)*v,n=n*(1-v)-(s.z+1300)/(_||1)*v,o.mode===`tumble`&&o.t<.5){c.multiplyScalar(.94),o.q.multiply(sv.setFromEuler(ov.set(0,0,.21,`YXZ`))),s.addScaledVector(c,q),gv(s),tv(a,nv),s.y=Math.max(s.y,pv(s.x,s.z)+14);return}(o.mode===`rest`||o.mode===`cling`)&&e.emit(`takeoff`),h0(o,`fly`),o.wing=1;let y=c.x,b=c.z,x=m>0?.18:.32;c.x+=(t*g-c.x)*x,c.z+=(n*g-c.z)*x;let S=Math.hypot(c.x,c.z),C=Math.min(60,S*.32,l),w=c.x/(S||1),T=c.z/(S||1),E=mv(e,s.x,s.z,r),D=mv(e,s.x+w*C,s.z+T*C,r),O=!e.helpMove&&e.stick?5*e.input.my*p0(l/60):0,k=Math.max(E,D-.22*C)+O;c.y+=(J((k-s.y)*6,-135,160)-c.y)*.22,S<.35&&!m&&(c.x=.26*Math.cos(a.time*2),c.z=0,c.y+=.1*Math.sin(a.time*3)),s.addScaledVector(c,q),gv(s),tv(a,nv);let A=pv(s.x,s.z)+14;if(s.y=Math.max(s.y,A-Math.max(0,A-r.y)*(1-p0(m0(s,r)/60))),S>1){let t=e.stage===`orient`?i1(-s.x,-38-s.z):i1(c.x,c.z),n=J(f0(t-e.bodyYaw)*2,-.62,.62);e.bodyYaw=t;let r=J((S-Math.hypot(y,b))*.025+S*.001,0,.4);o.q.slerp(sv.setFromEuler(ov.set(-r,-t,-n,`YXZ`)),.23)}}(e,c*Math.cos(u)+l*Math.sin(u),c*Math.sin(u)-l*Math.cos(u),d,_);let v=o?n.p.distanceTo(r.p):m0(n.p,r.p);!e.helpMove&&(g||e.auto&&!e.freeFlower||m>.5)&&v<f&&!e.freeFlower&&(e.manualDistance+=f-v,e.manualDistance>=(o?.45:3)&&(e.learned[a?`petal`:o?`walk`:`fly`]=!0)),!e.freeFlower&&v<=r.r&&e.leave<=0&&(o||Math.abs(n.p.y-r.p.y)<7)&&(e.arrived=!0,e.auto=!1,e.landingYaw=e.rig.yaw,e.stage!==`bait`&&e.stage!==`migration`&&n.p.copy(r.p),e.stage!==`migration`&&n.v.set(0,0,0),h0(n,o?`walk`:`rest`),n.wing=0,e.emit(`land`),e.button(e.action),e.resetCoach())}(this)),a4[e.level](this)):e.phase===`show`&&(this.timer+=q,a4[e.level](this)),this.wasStick=this.stick,this.rig.update(this),this.refresh(),w2(this))}},u4=class{free=!1;eco=!1;slow=!1;period=1e3/60;scale=1;log=[];last=0;drawn=0;next=0;lo=1e9;seen=0;n=0;late=0;js=0;sum=0;age=0;calm=0;hits=0;wall=9;wait=90;held=0;was=0;back=1;deaf=0;rest=12;get cap(){return this.eco||this.slow?30:60}get top(){return this.eco?.72:1}due(e){let t=e-this.last;if(this.last=e,t>1.5&&t<60&&(this.seen===0&&t<this.period*.9&&t>=4&&(this.period=t),t<this.lo&&(this.lo=t),++this.seen>=40&&(this.lo<18&&(this.period=this.lo<this.period*.9||this.lo>this.period*1.1?this.lo:this.period+(this.lo-this.period)*.2),this.lo=1e9,this.seen=0)),this.free)return this.drawn=e,!0;let n=1e3/this.cap,r=this.period,i=n/r,a=Math.round(i);return i<1.12?(this.drawn=e,!0):a<5&&Math.abs(i-a)<a*.12?e-this.drawn<(a-.5)*r?!1:(this.drawn=e,!0):e<this.next-r*.5?!1:(this.next=Math.max(this.next+n,e),this.drawn=e,!0)}smooth(e){let t=this.period,n=Math.round(e/t);return n>0&&Math.abs(e-n*t)<t*.3?n*t:e}did(e,t,n){this.log.push(`${Math.round(this.age)}s ${e} 慢${Math.round(t*100)}% 程式${n.toFixed(1)}`),this.log.length>24&&this.log.shift(),this.hits=0,this.calm=this.held=0,this.mute=Math.max(this.mute,1.4)}suspend(){this.n=this.late=this.js=this.sum=this.calm=this.hits=0}note(e,t,n){if(this.free||e>250)return;if(this.age+=e/1e3,this.scale>this.top&&(this.scale=this.top),this.mute>0){this.mute-=e/1e3;return}let r=Math.max(1e3/this.cap,this.period);if(this.n++,this.sum+=e,this.js+=t,e>r*1.45&&this.late++,this.sum<1e3)return;let i=1e3*this.n/this.sum/(1e3/r),a=Math.max(this.late/this.n,i<.92?(1-i)*1.5:0),o=this.js/this.n,s=this.sum/1e3,c=this.scale;if(this.n=this.late=this.js=this.sum=0,this.deaf>0&&(this.deaf-=s),a>.2){if(this.calm=0,++this.hits<(a>.5?2:3))return;let e=a>.85;if(this.was>0&&!e&&a>this.was*.7){this.scale=Math.min(this.top,this.back),this.was=0,this.deaf=45,this.did(`降了沒用，調回 ${this.scale.toFixed(2)}`,a,o);return}if(c>.62&&this.deaf<=0){this.was||(this.back=c),this.was=a,this.wall=c,this.scale=Math.max(.6,c*(e?.8:.86)),this.did(`解析度 ${this.scale.toFixed(2)}`,a,o);return}if((o>r*.6||a>.4)&&n()){this.was=0,this.wall=9,this.scale=this.top,this.did(`降一檔`,a,o);return}a>.4&&!this.slow&&!this.eco&&(this.slow=!0,this.was=0,this.wall=9,this.scale=this.top,this.did(`鎖 30`,a,o),this.rest=Math.min(240,this.rest*2));return}if(this.hits=0,this.was&&(this.held+=s)>4?this.was=0:this.was||(this.held+=s),this.held>this.wait&&(this.wall=9,this.wait=Math.min(900,this.wait*2),this.held=0),this.calm=a<.05?this.calm+s:0,this.slow&&!this.eco&&this.calm>this.rest&&o<11){this.slow=!1,this.did(`再試 60`,a,o);return}let l=Math.min(this.top,this.wall-.05);this.calm>8&&c<l-.005&&(this.calm=0,this.scale=Math.min(l,c+.07))}mute=0;ignore(e){this.mute=e,this.n=this.late=this.js=this.sum=0}fresh(){return this.mute=Math.max(this.mute,2.5),this.hits=this.was=0,this.n=this.late=this.js=this.sum=0,this.slow?(this.rest<100&&(this.slow=!1),!1):this.scale>=this.top&&this.held>40&&this.ups++<2}ups=0};new u4;var d4=e=>.35+.77*Math.sin(e*Math.PI)-.281*yn.smoothstep(e,.52,1),f4=class{point=new H;uniforms={uFlow:{value:new ur},uBreeze:{value:0},uDew:{value:new ur(0,0,0,0)},uLens:{value:new V},uLight:{value:new H},uEvening:{value:-1},uRain:{value:0}};update(e,t){let n=this.uniforms,r=e.weather,i=e.dew;n.uEvening.value=e.place===`meadow`?yn.smoothstep(r.day,.52,1):-1,n.uDew.value.w=0;let a=e.airflow;if(n.uBreeze.value=e.place===`hive`&&a.on?a.k:0,n.uBreeze.value>0){let e=this.point.copy(a.from).project(t),r=n.uFlow.value;r.set(.5+.5*e.x,.5+.5*e.y,0,0),e.copy(a.to).project(t),r.z=.5+.5*e.x,r.w=.5+.5*e.y}if(e.place!==`meadow`)return;let o=t.projectionMatrix.elements;if(n.uLens.value.set(o[0],o[5]),n.uLight.value.set(Math.sin(r.sun),Math.tan(d4(r.day)),-Math.cos(r.sun)).transformDirection(t.matrixWorldInverse),n.uRain.value=r.rain,i?.on&&i.r>0){let e=n.uDew.value.set(i.p.x,i.p.y,i.p.z,1).applyMatrix4(t.matrixWorldInverse);e.w=e.z<-i.r?i.r:0}}},p4=`
uniform vec4 uDew;
uniform vec2 uLens;
uniform vec3 uLight;
uniform float uEvening,uRain,uBreeze,uF;
uniform vec4 uFlow;
float heatAt(vec2 uv){
  vec2 aspect=vec2(uAsp,1.);
  float edge=smoothstep(.15,.65,length((uv-.5)*vec2(1.24,1.)));
  float lower=1.-smoothstep(.02,.49,uv.y);
  float deep=smoothstep(.98,1.42,lin(at(tD,uv*uS).r)/max(uF,.1));
  float heat=uHeat*(edge*(.19+.32*deep)+.36*lower+.17*deep);
  if(uBreeze>0.){
    vec2 a=(uv-uFlow.xy)*aspect,b=(uFlow.zw-uFlow.xy)*aspect;
    float along=clamp(dot(a,b)/max(dot(b,b),.00001),0.,1.);
    float radius=.072+along*.055+.012*sin(uT*6.-along*7.);
    heat*=1.-uBreeze*(1.-smoothstep(radius,radius+.085,length(a-b*along)));
  }
  return heat;
}
vec3 air(vec3 c,vec2 uv){
  if(uEvening<0.)return c;
  vec2 q=(2.*uv-1.)/uLens;
  vec3 ray=normalize(vec3(q,-1.));
  float z=lin(at(tD,uv*uS).r);
  float facing=max(dot(uLight,ray),0.);
  float reach=smoothstep(16.,510.,z);
  if(uStorm<.98 && facing>.36){
    vec2 axis=q*max(.08,-uLight.z)-uLight.xy;
    float angle=atan(axis.y,axis.x);
    float rays=.56+.21*sin(angle*17.+.18*uT+sin(angle*9.))+.14*cos(angle*29.-.09*uT);
    c+=vec3(1.,.72,.34)*(.061+.058*uEvening)*pow(facing,6.)*rays*reach*(1.-uStorm);
    c+=vec3(1.,.46,.135)*uEvening*reach*.14*exp(-abs(axis.y)*9.)*facing*(1.-uStorm);
  }
  if(uDew.w>0.){
    float along=dot(ray,uDew.xyz);
    vec3 lateral=(along*ray-uDew.xyz)/uDew.w;
    float rr=dot(lateral,lateral);
    if(rr<1. && along>0.){
      float front=sqrt(1.-rr);
      float depth=-(along-uDew.w*front)*ray.z;
      if(z>depth){
        vec3 normal=lateral-front*ray;
        vec3 bent=refract(ray,normal,.752);
        vec3 exitN=normalize(normal-2.*dot(bent,normal)*bent);
        vec3 outRay=refract(bent,-exitN,1.33);
        vec2 sampleUv=.5+.5*uLens*outRay.xy/max(.33,-outRay.z);
        vec3 glass=at(tC,clamp(sampleUv,.002,.998)*uS).rgb;
        float fresnel=.045+.95*pow(1.-front,3.);
        vec3 reflection=reflect(ray,normal);
        float glint=pow(max(0.,dot(reflection,uLight)),88.);
        glass=mix(glass*vec3(.91,1.,.97),vec3(.79,.94,1.12),fresnel);
        glass+=vec3(1.7,1.45,1.14)*(3.*glint+.48*pow(max(0.,dot(normal,vec3(-.32,.51,.798))),96.));
        c=mix(c,glass,1.-smoothstep(.975,1.,rr));
      }
    }
  }
  return c;
}`,m4={low:{name:`low`,pr:1.1,cv:1.5,shadow:1024,samples:0,dof:8,bloom:!1,density:.55},mid:{name:`mid`,pr:1.55,cv:2,shadow:1024,samples:2,dof:16,bloom:!0,density:1},high:{name:`high`,pr:2,cv:2,shadow:1024,samples:2,dof:34,bloom:!0,density:1.2}},h4=`uniform vec2 uS; varying vec2 vUv; void main(){ vUv=(position.xy*.5+.5)*uS; gl_Position=vec4(position.xy,0.,1.); }`,g4=`uniform float uNear,uFar; float lin(float d){ return uNear*uFar/(uFar-d*(uFar-uNear)); }`,_4=`uniform vec2 uM; vec4 at(sampler2D t,vec2 u){ return texture2D(t,clamp(u,vec2(0.),uM)); }`,v4=class{r;air=new f4;rt;a;b;c;d;hdr;cam=new ad(-1,1,1,-1,0,1);quad;sc=new Ti;time=0;focus=16;aperture=1;heat=0;storm=0;fade=0;q=m4.high;stats={calls:0,tris:0};scale=1;at=0;pre;blurs=new Map;blur;bright;gauss;out;constructor(e){this.r=e,this.hdr=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`);let t=new xo;t.setAttribute(`position`,new co([-1,-1,0,3,-1,0,-1,3,0],3)),this.quad=new xs(t),this.quad.frustumCulled=!1,this.sc.add(this.quad);let n=[`uPx`,`uM`,`uS`,`uD`],r=(e,t)=>new ml({vertexShader:h4,fragmentShader:e,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:Object.fromEntries(t.map(e=>[e,{value:n.includes(e)?new V(1,1):null}]))});this.pre=r(g4+_4+`uniform sampler2D tC,tD; uniform float uF,uA; uniform vec2 uPx; varying vec2 vUv;
      float coc(float z){ float c=(z-uF)/z; return c>0.? clamp((c-.16)*1.15,0.,1.) : -clamp((-c-.6)*.32,0.,1.); }
      void main(){ vec3 c=vec3(0.); float m=0.; for(int i=0;i<4;i++){ vec2 u=vUv+vec2(float(i%2)-.5,float(i/2)-.5)*uPx; c+=min(at(tC,u).rgb,vec3(9.)); float k=coc(lin(at(tD,u).r)); m = i==0? k : (abs(k)<abs(m)? k : m); }
      gl_FragColor=vec4(c*.25,m*uA); }`,[`tC`,`tD`,`uF`,`uA`,`uPx`,`uNear`,`uFar`,`uS`,`uM`]),this.bright=r(_4+`uniform sampler2D tC; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++) c+=at(tC,vUv+vec2(float(i%2)-.5,float(i/2)-.5)*uPx*2.).rgb; c*=.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(.9,2.6,l),1.); }`,[`tC`,`uPx`,`uS`,`uM`]),this.gauss=r(_4+`uniform sampler2D tC; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=at(tC,vUv).rgb*.227; c+=(at(tC,vUv+uPx*1.385).rgb+at(tC,vUv-uPx*1.385).rgb)*.316; c+=(at(tC,vUv+uPx*3.23).rgb+at(tC,vUv-uPx*3.23).rgb)*.0703; gl_FragColor=vec4(c,1.); }`,[`tC`,`uPx`,`uS`,`uM`]),this.out=r(`uniform float uNear,uFar; float lin(float d){ return uNear*uFar/(uFar-d*(uFar-uNear)); }uniform vec2 uM; vec4 at(sampler2D t,vec2 u){ return texture2D(t,clamp(u,vec2(0.),uM)); }uniform sampler2D tC,tB,tG,tD; uniform vec2 uPx,uS; uniform float uDof,uBloom,uHeat,uStorm,uFade,uT,uAsp,uK; varying vec2 vUv;
      ${p4}
      vec3 aces(vec3 v){ v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081); return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.); }
      vec3 tn(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); }
      void main(){
      vec2 uvHeat=vUv;
      float heat=0.;
      if(uHeat>0.){
        vec2 screen=vUv/uS;
        heat=heatAt(screen);
        float wave=sin(screen.y*83.-uT*4.+2.*sin(screen.x*18.+uT));
        uvHeat+=uS*heat*smoothstep(.16,.51,length(screen-.5))*vec2(.004*wave,.002*sin(screen.x*54.+uT*3.));
      }
      vec3 c=at(tC,uvHeat).rgb; float dz=0.; vec4 b=vec4(0.); if(uDof>0.){ b=at(tB,uvHeat); dz=smoothstep(.06,.3,b.a); }
      /* 對到焦的地方：和上下左右比一比，把邊緣拉利，放大之後觸角與細毛才不糊。先壓亮部再比，亮點旁邊才不會出現黑邊 */
      if(uK>0. && dz<1.){ vec3 m=tn(c), n=tn(at(tC,uvHeat+vec2(0.,uPx.y)).rgb), s=tn(at(tC,uvHeat-vec2(0.,uPx.y)).rgb), e=tn(at(tC,uvHeat+vec2(uPx.x,0.)).rgb), w=tn(at(tC,uvHeat-vec2(uPx.x,0.)).rgb); vec3 lo=min(m,min(min(n,s),min(e,w))), hi=max(m,max(max(n,s),max(e,w))); vec3 t=(hi-lo)*.12, q=clamp(clamp(m+(m*4.-n-s-e-w)*uK*(1.-dz),lo-t,hi+t),0.,.985); c=q/(1.-max(q.r,max(q.g,q.b))); }
      if(uDof>0.) c=mix(c,b.rgb,dz); if(uBloom>0.) c+=at(tG,uvHeat).rgb*.29;
      vec2 z=uvHeat/uS; c=air(c,z); c*=mix(vec3(1.),vec3(.94,.97,1.06),uStorm); c=aces(c*1.18); vec2 p=(z-.5)*vec2(min(uAsp,1.9)/1.6,1.); float r=dot(p,p); c*=1.-r*.62;
      c=mix(c,c*c*(3.-2.*c),.16); c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.08); c=mix(c,c*vec3(1.08,.56,.36)+vec3(.12,.012,.002),heat); c=pow(max(c,0.),vec3(1./2.2));
      c+=(fract(sin(dot(gl_FragCoord.xy+uT*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.016; gl_FragColor=vec4(c*(1.-uFade),1.); }`,[`tC`,`tB`,`tG`,`uDof`,`uBloom`,`uHeat`,`uStorm`,`uFade`,`uT`,`uAsp`,`uPx`,`uS`,`uM`,`uK`,`tD`,`uNear`,`uFar`]),Object.assign(this.out.uniforms,this.air.uniforms),this.out.uniforms.uF=this.pre.uniforms.uF}blurOf(e){let t=this.blurs.get(e);return t||this.blurs.set(e,t=new ml({vertexShader:h4,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tC:{value:null},uPx:{value:new V},uM:{value:new V(1,1)},uS:{value:new V(1,1)},uR:{value:12}},fragmentShader:`uniform vec2 uM; vec4 at(sampler2D t,vec2 u){ return texture2D(t,clamp(u,vec2(0.),uM)); }uniform sampler2D tC; uniform vec2 uPx; uniform float uR; varying vec2 vUv;
      void main(){ vec4 c0=at(tC,vUv); float s0=abs(c0.a)*uR; vec3 c=c0.rgb; float tot=1.,cov=0.,ang=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
      const int N=${e}; for(int i=0;i<N;i++){ float r=sqrt((float(i)+.7)/float(N))*uR; ang+=2.39996; vec4 s=at(tC,vUv+vec2(cos(ang),sin(ang))*r*uPx); float z=abs(s.a)*uR; if(s.a>=c0.a) z=min(z,s0*1.6); float m=smoothstep(r-1.2,r+.8,z); c+=mix(c/tot,s.rgb,m); if(s.a<0.) cov+=m; tot+=1.; }
      gl_FragColor=vec4(c/tot,max(abs(c0.a),min(1.,cov/float(N)*1.6))); }`})),t}shaders(e){return[e.dof||e.bloom?this.pre:null,e.dof?this.blurOf(e.dof):null,e.bloom?this.bright:null,e.bloom?this.gauss:null].filter(e=>e)}get last(){return this.out}setQuality(e){this.q=e,e.dof&&(this.blur=this.blurOf(e.dof)),this.resize()}resize(){let e=innerWidth,t=innerHeight,n=devicePixelRatio||1,r=Math.min(this.q.pr,n),i=Math.max(16,Math.round(e*r)),a=Math.max(16,Math.round(t*r));this.r.setPixelRatio(Math.min(this.q.cv,n)),this.r.setSize(e,t,!0),this.at=0;let o={type:this.hdr?E:y,depthBuffer:!1};if(this.rt&&this.rt.samples===this.q.samples)this.rt.setSize(i,a),this.a.setSize(i>>1,a>>1),this.b.setSize(i>>1,a>>1),this.c.setSize(i>>3,a>>3),this.d.setSize(i>>3,a>>3);else{for(let e of[this.rt,this.a,this.b,this.c,this.d])e?.dispose();this.rt=new fr(i,a,{type:this.hdr?E:y,samples:this.q.samples}),this.rt.depthTexture=new vc(i,a,w),this.a=new fr(i>>1,a>>1,o),this.b=new fr(i>>1,a>>1,o),this.c=new fr(i>>3,a>>3,o),this.d=new fr(i>>3,a>>3,o)}}fit(){if(this.at!==this.scale){this.at=this.scale;for(let e of[this.rt,this.a,this.b,this.c,this.d]){let t=Math.max(2,Math.round(e.width*this.scale)),n=Math.max(2,Math.round(e.height*this.scale));e.viewport.set(0,0,t,n),e.scissor.set(0,0,t,n),e.scissorTest=this.scale<1}}}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}from(e,t,n=1,r=1){e.tC.value=t.texture,e.uPx.value.set(n/t.width,r/t.height),e.uS.value.set(t.viewport.z/t.width,t.viewport.w/t.height),e.uM.value.set((t.viewport.z-.5)/t.width,(t.viewport.w-.5)/t.height)}render(e,t,n=!0){this.fit();let r=this.r,i=this.q;r.info.autoReset=!1,r.info.reset(),r.setRenderTarget(this.rt),r.render(e,t),this.stats.calls=r.info.render.calls,this.stats.tris=r.info.render.triangles;let a=n&&i.dof>0,o=this.pre.uniforms;if((a||i.bloom)&&(this.from(o,this.rt),o.tD.value=this.rt.depthTexture,o.uF.value=this.focus,o.uA.value=this.aperture,o.uNear.value=t.near,o.uFar.value=t.far,this.pass(this.pre,this.a)),a){let e=this.blur.uniforms;this.from(e,this.a),e.uR.value=Math.max(5,this.a.viewport.w*.018),this.pass(this.blur,this.b)}if(i.bloom){this.from(this.bright.uniforms,a?this.b:this.a),this.pass(this.bright,this.c);let e=this.gauss.uniforms;for(let t=0;t<2;t++)this.from(e,this.c,1+t,0),this.pass(this.gauss,this.d),this.from(e,this.d,0,1+t),this.pass(this.gauss,this.c)}let s=this.out.uniforms;this.from(s,this.rt),s.tD.value=this.rt.depthTexture,s.uNear.value=t.near,s.uFar.value=t.far,s.tB.value=this.b.texture,s.tG.value=this.c.texture,s.uDof.value=+!!a,s.uBloom.value=+!!i.bloom,s.uHeat.value=this.heat,s.uStorm.value=this.storm,s.uFade.value=this.fade,s.uT.value=this.time,s.uAsp.value=t.aspect,s.uK.value=i.name===`low`?0:.22,this.pass(this.out,null)}},y4=()=>new Promise(requestAnimationFrame),b4=class{renderer;cam=new id(52,1,.055,6500);post;dynamic=new u4;views=new Set;last=-1;start=0;elapsed=0;tick=0;current;shadowBee;shadowTime=-1;postQueued=!1;depth=new _l;ceiling=`mid`;steady=0;get tier(){return this.post.q}constructor(e){let t=this.renderer=new b_({canvas:e,powerPreference:`high-performance`,depth:!1,stencil:!1});t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1,this.dynamic.free=new URLSearchParams(location.search).get(`uncap`)===`1`,this.post=new v4(t),this.setTier(`mid`),this.resize()}quality(e){this.post.setQuality(m4[e]);for(let e of this.views)e.setTier(this.tier);return this.tier}setTier(e){return this.steady=0,this.ceiling=e,this.dynamic.scale=this.post.scale=1,this.dynamic.slow=!1,this.dynamic.ignore(2),this.quality(e)}resize(){this.shadowBee=void 0,this.cam.aspect=innerWidth/Math.max(innerHeight,1),this.cam.updateProjectionMatrix(),this.post.resize()}applyCam(e){let t=this.cam;t.position.copy(e.p),t.lookAt(e.look),t.fov!==e.fov&&(t.fov=e.fov,t.updateProjectionMatrix()),t.updateMatrixWorld(),this.post.focus=Math.max(.1,e.focus)}drop=()=>(this.steady=0,this.tier.name!==`low`&&(this.quality(this.tier.name===`high`?`mid`:`low`),!0));frame(e){let t=this.dynamic;return t.due(e)?(this.elapsed=this.last<0?1e3/60:e-this.last,this.last=e,this.start=performance.now(),this.elapsed>250&&t.suspend(),this.post.scale=t.free?1:t.scale,Math.min(.06,Math.max(0,t.free?this.elapsed:t.smooth(this.elapsed))*.001)):null}render(e,t){let n=this.post,r=this.renderer;n.air.update(t,this.cam),n.time=t.time,n.heat=t.level===`fan`&&t.place===`hive`?t.weather.heat:0,n.storm=t.place===`meadow`?t.weather.storm:0,n.fade=t.veil,n.aperture=t.place===`meadow`?t.bee.mode===`fly`?.68:.91:.54;let i=!(this.tick++&1)||this.current!==e;r.shadowMap.needsUpdate=i&&(this.current!==e||t.place!==`meadow`||this.shadowBee!==t.bee||this.shadowTime!==t.time),r.shadowMap.needsUpdate&&(this.shadowBee=t.bee,this.shadowTime=t.time),this.current=e,n.render(e,this.cam),this.elapsed>0&&this.dynamic.note(this.elapsed,performance.now()-this.start,this.drop),!this.dynamic.free&&!this.dynamic.slow&&this.dynamic.scale===1&&this.tier.name!==this.ceiling&&this.elapsed<23?(this.steady+=this.elapsed,this.steady>=45e3&&(this.steady=0,this.quality(this.tier.name===`low`?`mid`:`high`),this.dynamic.ignore(2))):this.steady=0,this.elapsed=0}stats(){let{calls:e,tris:t}=this.post.stats;return{calls:e,tris:t,programs:this.renderer.info.programs?.length??0,tier:this.tier.name}}async compile(e){let t=this.renderer,n=e.scene,r=new Ti,i=new Ti;this.views.add(e),e.setTier(this.tier);let a=[],o=new Set,s=e=>{if(!e.material||!e.geometry)return;let t=[(Array.isArray(e.material)?e.material[0]:e.material).uuid,e.type,!!e.isInstancedMesh,!!e.instanceColor,e.castShadow,e.customDepthMaterial?.uuid].join();o.has(t)||(o.add(t),a.push(e))};n.traverse(s);for(let t of e.hidden())t.traverse(s);n.traverseVisible(e=>{e.isLight&&i.add(e.clone(!1))});let c=[],l=(e,n,r)=>{let i=t.getRenderTarget(),a=e.children;try{e.children=[],t.setRenderTarget(r),c.push(t.compileAsync(e,this.cam,n))}finally{e.children=a,t.setRenderTarget(i)}},u=new xo().setAttribute(`position`,new co(new Float32Array(9),3));if(!this.postQueued){this.postQueued=!0;let e=new Set(Object.values(m4).flatMap(e=>this.post.shaders(e)));e.add(this.post.last);let t=0;for(let n of e)t++%2==0&&await y4(),l(new xs(u,n),r,n===this.post.last?null:this.post.a)}let d=0;for(let e of a){if(d++%2==0&&await y4(),l(e,n,this.post.rt),!e.castShadow)continue;let t=Array.isArray(e.material)?e.material[0]:e.material,r=e.customDepthMaterial??this.depth,a=r.side,o=r.map,s=r.alphaMap,c=r.alphaTest;r.side=t.shadowSide??(t.side===2?2:+(t.side===0)),r.map=t.map??null,r.alphaMap=t.alphaMap??null,r.alphaTest=t.alphaTest;let u=e.material;try{e.material=r,l(e,i,this.post.rt)}finally{e.material=u,r.side=a,r.map=o,r.alphaMap=s,r.alphaTest=c}}await Promise.all(c),u.dispose()}},x4={flower:`M12 9C10 0 22 0 20 9C29 4 33 16 23 17C33 24 21 31 18 23Q16 34 12 25L11 22C1 29 -1 17 8 16C-1 11 6 4 12 9ZM20 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z`,foxglove:`M8 29Q6 10 20 3M10 13Q1 7 4 21L10 18M17 8Q26 4 27 14L18 13ZM12 17Q22 11 26 24L16 27Q16 19 12 17Z`,sunflower:`M16 2l3 5 6-2-1 6 6 3-5 4 3 6-7-1-2 6-4-5-6 4-1-7-6-1 4-5-3-6 7 1 1-6 5 4M22 16a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z`,home:`M2 15 16 3l14 12M6 13v15h20V13M12 28v-7a4 4 0 0 1 8 0v7`,cell:`M16 2 28 9v14l-12 7-12-7V9ZM16 8l7 4v8l-7 4-7-4v-8Z`,dance:`M16 16C-3 1 31-3 16 16S35 32 16 16ZM5 26 26 5m-8 0h8v8`,team:`M10 29v-5a6 6 0 0 1 12 0v5M21 10a5 5 0 1 1-10 0 5 5 0 1 1 10 0M7 11a4 4 0 1 0 0 8q-5 0-5 7m23-15a4 4 0 1 1 0 8q5 0 5 7`,fan:`M5 11h13a4 4 0 1 0-4-4M2 16h24a3.5 3.5 0 1 0-3-5M6 21h13a4 4 0 1 1-4 4`,heat:`M16 29C1 28 1 14 9 10q0 5 4 6Q11 8 19 2q0 7 5 11Q33 26 16 29ZM16 29q-5-2 1-9 5 7-1 9Z`,honey:`M16 3C14 9 6 15 6 20a10 10 0 0 0 20 0C26 15 18 9 16 3ZM11 20q0 4 4 5`,friend:`M12 13C3 1 -2 18 11 18M20 13C29 1 34 18 21 18M13 9l-2-4m8 4 2-4M11 17C11 6 21 6 21 17Q21 24 16 27Q11 24 11 17ZM12 15h8m-8 5h8`,rain:`M8 19a6 6 0 1 1 0-12q9-10 15 2a5 5 0 1 1 2 10ZM10 23l-2 5m9-5-2 6m9-6-2 5`,hornet:`M10 8 6 3m16 5 4-5M8 8h16l-2 10-6 5-6-5ZM10 13l3 2m9-2-3 2M7 12l-5 9 8-2m15-7 5 9-8-2m-9 5 3 6 3-6`,surround:`M4 14a12 12 0 0 1 20-7l3 4m-1-7 1 7-7-1M28 18a12 12 0 0 1-20 7l-3-4m1 7-1-7 7 1M20 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0`,shake:`M6 6Q0 16 6 26M10 10q-4 6 0 12M26 6q6 10 0 20M22 10q4 6 0 12M17 7l-4 10h6l-4 9`,queen:`M4 23 2 8l8 7 6-12 6 12 8-7-2 15ZM6 28h20`,branch:`M4 29Q14 17 27 3M14 18Q11 6 4 6q0 10 10 12ZM18 13q10-4 12 0-5 6-12 0ZM9 24l15-2`,tree:`M11 29h10l-2-9C32 23 32 11 25 10 24 0 8 0 7 10 0 11 0 23 13 20ZM16 21v-9m0 6 5-4`,gather:`M3 19Q16 35 29 19M3 25q13 11 26 0M16 3C14 8 10 10 10 14a6 6 0 1 0 12 0Q22 11 16 3Z`,sun:`M23 16a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2 2m16 16 2 2M6 26l2-2M24 8l2-2`,daily:`M5 7h22v21H5ZM10 3v7m12-7v7M5 13h22M16 17v7m-4-4h8m-7-3 6 6m0-6-6 6`,hive:`M16 3l6 3v7l-6 3-6-3V6ZM10 13l-6 4v7l6 4 6-4v-8m6-3 6 4v7l-6 4-6-4`,gear:`M12 6l1-4h6l1 4 4 2 4-1 2 5-3 3v3l3 3-3 5-4-1-3 2-1 3h-6l-1-4-4-2-4 1-2-5 3-3v-3l-3-3 3-5 4 1ZM21 16a5 5 0 1 1-10 0 5 5 0 1 1 10 0`,pause:`M10 6v20h3V6ZM20 6v20h3V6Z`,resume:`M9 5v22l17-11Z`,retry:`M26 12a11 11 0 1 0 1 7M26 5v7h-7`,back:`M14 6 4 16l10 10M4 16h24`,portal:`M14 4h14v24H14M10 9l-7 7 7 7M3 16h17`,yes:`M4 16l8 8L28 7`,no:`M6 6l20 20M6 26 26 6`,help:`M9 10a7 7 0 1 1 10 6q-3 1-3 5m0 5v1`,arrow:`M4 16h23M17 6l10 10-10 10`,star:`M16 2l4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1Z`,hand:`M11 18V6a2.5 2.5 0 0 1 5 0v8-3q4-2 5 2 4-1 4 2 4 0 4 4l-2 10H13L4 18q-1-5 4-3Z`,swap:`M3 10h25l-6-6M29 22H4l6 6`,music:`M12 23V7l15-4v17M12 23a4 4 0 1 1-8 0 4 4 0 1 1 8 0M27 20a4 4 0 1 1-8 0 4 4 0 1 1 8 0`,sfx:`M4 12h5l8-7v22l-8-7H4ZM22 11q5 5 0 10m4-14q8 9 0 18`},S4={first:`flower`,dance:`dance`,fan:`fan`,rain:`rain`,hornet:`hornet`,swarm:`queen`,daily:`daily`};function C4(e){return`<svg aria-hidden="true" viewBox="0 0 32 32"><path d="${x4[e]}"/></svg>`}var w4=e=>document.getElementById(e);function T4(e,t){e.hidden===t&&(e.hidden=!t)}function E4(e,t,n,r=``){let i=`translate3d(${Math.round(t*2)/2}px,${Math.round(n*2)/2}px,0)${r}`;e.style.transform!==i&&(e.style.transform=i)}var e3=48,t3=class{fingers=new Map;keys=new Set;owner;active=!1;swapped=!1;mx=0;my=0;pending=!1;tapped=!1;pos={x:0,y:0};out={mx:0,my:0,press:!1,tap:null,aspect:1};base=w4(`stick`);knob=this.base.querySelector(`i`);button=w4(`action`);down;testX=0;testY=0;blocked=!1;sx=0;sy=0;bx=0;by=0;left=20;right=20;top=20;bottom=20;onButton;onBack;onTouch;onPress;onDrag;onTap;constructor(){addEventListener(`pointerdown`,e=>{if(this.blocked||e.button!==0||e.clientX<28&&Math.abs(e.clientY-innerHeight/2)<29)return;let t=e.target.closest(`button`),n={x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY,at:e.timeStamp,tap:!t,button:t};this.fingers.set(e.pointerId,n),t?t===this.button&&this.active&&!this.down&&(this.down=n,this.press()):this.active&&(this.onTouch?.(),!this.owner&&this.side(n.x)&&this.claim(n))}),addEventListener(`pointermove`,e=>{let t=this.fingers.get(e.pointerId);if(!t||t.button)return;let n=e.clientX-t.x;t.x=e.clientX,t.y=e.clientY,Math.hypot(t.x-t.cx,t.y-t.cy)>10&&(t.tap=!1),this.active&&this.owner===t&&this.push(t),!this.active&&!this.blocked&&this.onDrag?.(n)});let e=e=>{let t=this.fingers.get(e.pointerId);this.fingers.delete(e.pointerId),t&&(t===this.owner&&(this.owner=void 0,this.rest()),t===this.down&&(this.down=void 0,this.button.classList.remove(`down`)),this.blocked||e.type!==`pointerup`||(t.button?t.button!==this.button&&document.elementFromPoint(e.clientX,e.clientY)?.closest(`button`)===t.button&&this.onButton?.(t.button.dataset.cmd??t.button.id):e.timeStamp-t.at>=250||Math.hypot(e.clientX-t.cx,e.clientY-t.cy)>10||(this.active&&t.tap?this.onTap?.(e.clientX,e.clientY)||this.tap(e.clientX*2/innerWidth-1,1-e.clientY*2/innerHeight):!this.active&&t.tap&&this.onTap?.(e.clientX,e.clientY))))};addEventListener(`pointerup`,e),addEventListener(`pointercancel`,e),addEventListener(`keydown`,e=>{e.repeat||this.blocked||(e.code===`Escape`?(e.preventDefault(),this.onBack?.()):this.active&&[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`Space`].includes(e.code)&&(e.preventDefault(),this.onTouch?.(),this.keys.add(e.code),e.code===`Space`&&this.press()))}),addEventListener(`keyup`,e=>{this.keys.delete(e.code),e.code===`Space`&&!this.down&&this.button.classList.remove(`down`)}),addEventListener(`blur`,()=>this.clear()),addEventListener(`resize`,()=>this.resize()),addEventListener(`contextmenu`,e=>e.preventDefault()),this.resize()}side(e){return this.swapped?e>=innerWidth/2:e<innerWidth/2}resize(){let e=getComputedStyle(document.body);this.left=parseFloat(e.paddingLeft),this.right=parseFloat(e.paddingRight),this.bottom=parseFloat(e.paddingBottom),this.top=parseFloat(e.paddingTop),this.bx=this.swapped?this.left+76:innerWidth-this.right-76,this.by=innerHeight-this.bottom-67,this.button.style.translate=this.bx+`px `+this.by+`px`,this.out.aspect=innerWidth/innerHeight,this.owner||this.rest()}handed(e){this.swapped=e,this.resize()}get idleX(){return this.swapped?innerWidth-this.right-86:this.left+86}get idleY(){return innerHeight-this.bottom-76}rest(){this.mx=this.my=0,this.sx=this.idleX,this.sy=this.idleY,this.base.classList.remove(`held`),E4(this.base,this.sx,this.sy),E4(this.knob,0,0)}claim(e){this.owner=e,this.sx=e.cx,this.sy=e.cy,this.base.classList.add(`held`),E4(this.base,this.sx,this.sy),this.push(e)}push(e){let t=e.x-this.sx,n=this.sy-e.y,r=Math.hypot(t,n),i=r<3?0:1/Math.max(r,e3);this.mx=t*i,this.my=n*i,E4(this.knob,this.mx*e3,-this.my*e3)}enable(e){if(this.active!==e){if(this.active=e,e){for(let e of this.fingers.values())if(!e.button&&this.side(e.cx)){this.claim(e);break}}else{this.cancel();for(let e of this.fingers.values())e.tap=!1}}}cancel(){this.pending=this.tapped=!1,this.keys.clear(),this.owner=this.down=void 0,this.button.classList.remove(`down`),this.testX=this.testY=0,this.rest()}clear(){this.fingers.clear(),this.cancel()}tap(e,t){this.pos.x=e,this.pos.y=t,this.tapped=!0}press(){!this.active||this.blocked||this.button.hidden||(this.pending=!0,(this.down||this.keys.has(`Space`))&&this.button.classList.add(`down`),navigator.vibrate?.(12),this.onPress?.())}stick(e,t){this.testX=e,this.testY=t}read(){let e=this.out,t=this.keys,n=this.owner?this.mx:this.testX+Number(t.has(`KeyD`))-Number(t.has(`KeyA`)),r=this.owner?this.my:this.testY+Number(t.has(`KeyW`))-Number(t.has(`KeyS`)),i=this.active?1/Math.max(1,Math.hypot(n,r)):0;return e.mx=n*i,e.my=r*i,e.press=this.active&&this.pending,e.tap=this.active&&this.tapped?this.pos:null,this.pending=this.tapped=!1,e}},n3=(e,t,n)=>Math.max(t,Math.min(n,e)),r3=[{transform:`scale(.78)`},{transform:`scale(1.15)`,offset:.56},{transform:`scale(1)`}],i3=class{input;controls=w4(`controls`);steps=[];icons=[];step=-1;marker=w4(`marker`);homeLine=document.createElement(`div`);homePoint={x:0,y:0,on:!1,angle:0};heroPoint={x:0,y:0,on:!1,angle:0};badge=w4(`badge`);symbol=this.badge.querySelector(`i`);distance=this.badge.querySelector(`b`);arrow=this.marker.querySelector(`span`);projection={x:0,y:0,on:!1,angle:0};mx=0;my=0;prev;lastDist=-1;age=0;button=w4(`action`);face=this.button.querySelector(`i`);ring=this.button.querySelector(`span`);stars=w4(`spark`);icon=null;sun=w4(`sun`);dot=w4(`stick`).querySelector(`b`);hand=w4(`finger`);demo=0;clock=0;lastKind=``;constructor(e){this.input=e,this.homeLine.id=`homeLine`,this.controls.prepend(this.homeLine),w4(`pause`).innerHTML=C4(`pause`),this.sun.innerHTML=C4(`sun`),this.arrow.innerHTML=C4(`arrow`),this.hand.innerHTML=C4(`hand`),this.stars.innerHTML=C4(`star`).repeat(3);for(let e=0;e<3;e++){let e=document.createElement(`div`);e.innerHTML=`<i></i><b>`+C4(`yes`)+`</b>`,w4(`steps`).append(e),this.steps.push(e)}}reset(){this.prev=void 0,this.demo=0,this.clock=0,this.lastKind=``}replay(){this.demo=5,this.clock=0}hit(e,t){return this.controls.hidden||this.marker.hidden||Math.hypot(this.mx-e,this.my-t)>42?!1:(this.input.tap(this.projection.x,this.projection.y),!0)}target(e,t){let n=e.target,r=this.input;if(!n||n.place!==e.place||n.dist<=n.r||e.actionReady||e.dance.on||e.beat.on||[`collect`,`fan`,`cling`].includes(e.bee.mode)){T4(this.marker,!1),this.prev=void 0;return}let i=innerWidth,a=innerHeight,o=Tv(n.p,e.cam,i/a,this.projection),s=n3(1-(n.dist-n.r)/Math.max(4*n.r,e.place===`hive`?8:60),0,1),c=Math.round((.9+.24*s)*40)/40,l=(1+o.x)*i/2,u=(1-o.y)*a/2,d=l,f=u,p=o.on&&u<r.top+121,m=!o.on||p;o.on?(f=p?r.top+41:u-83,Math.abs(d-i/2)<114&&f<r.top+80&&(d=i/2+(d>i/2?130:-130)),d>i-r.right-92&&f<r.top+96&&(d=i-r.right-104)):(Math.abs(d-i/2)<114&&(f=Math.max(f,r.top+90)),d>i-r.right-92&&(f=Math.max(f,r.top+96))),d=n3(d,Math.max(r.left+42,m?81:62),i-r.right-42),f=n3(f,r.top+37,a-r.bottom-46),Math.abs(d-r.bx)<90&&f>r.by-90&&(d=r.bx+(r.bx>i/2?-98:98)),Math.abs(d-r.idleX)<88&&Math.abs(f-r.idleY)<90&&f>a/2&&(d=n3(r.idleX+(r.idleX>i/2?-96:96),r.left+40,i-r.right-40));let h=this.prev!==n.icon||Math.abs(d-this.mx)+Math.abs(f-this.my)>62,g=h?0:Math.exp(-t*29);if(this.mx=d+n3((this.mx-d)*g,-4,4),this.my=f+n3((this.my-f)*g,-4,4),E4(this.marker,this.mx,this.my),this.prev!==n.icon&&(this.symbol.innerHTML=C4(n.icon),this.prev=n.icon),T4(this.marker,!0),T4(this.badge,!p),T4(this.arrow,m),m){let e=p?Math.atan2(u-this.my,l-this.mx):-o.angle;this.arrow.style.transform=`rotate(${e}rad) translateX(${p?0:36}px)`}this.badge.classList.toggle(`near`,s>.56),this.marker.classList.toggle(`nudge`,e.coach.nudge),this.badge.style.transform=`scale(${c})`,this.age+=t;let _=Math.max(0,Math.round(n.dist));(h||this.age>=.09)&&(this.age=0,_!==this.lastDist&&(this.distance.textContent=String(_),this.lastDist=_))}action(e){let t=e.dance,n=t.on&&t.phase===`beat`,r=n||e.beat.on,i=n3(n?t.ring:e.beat.ring,0,1);T4(this.button,!!e.action),this.icon!==e.action&&(this.icon=e.action,this.icon&&(this.face.innerHTML=C4(this.icon),this.face.animate(r3,240))),this.button.classList.toggle(`ready`,e.actionReady),T4(this.ring,r),r&&(this.ring.style.transform=`scale(${1+i*.67})`),this.button.classList.toggle(`now`,r&&i<.15),w4(`steps`).classList.toggle(`dancing`,t.on),T4(this.sun,t.on),T4(this.dot,t.on),t.on&&(this.dot.style.transform=`rotate(${t.angle}rad) translateY(-58px)`);for(let t=0;t<e.events.length;t++)e.events[t].type===`perfect`&&(this.stars.style.translate=this.input.bx+`px `+this.input.by+`px`,this.stars.animate([{opacity:1,transform:`scale(.5)`},{opacity:1,offset:.5},{opacity:0,transform:`scale(1.55) rotate(20deg)`}],560),navigator.vibrate?.(19))}coach(e,t){this.demo=Math.max(0,this.demo-t);let n=e.coach,r=n.kind,i=e.bee.mode!==`collect`&&(!e.dance.on||e.dance.phase===`aim`||e.dance.phase===`beat`),a=(n.show||this.demo>0&&i||n.helping)&&e.phase===`play`&&(r===`stick`||(r===`tap`?!this.marker.hidden:!!e.action&&e.actionReady));if(T4(this.hand,a),!a){this.lastKind=``;return}r!==this.lastKind&&(this.clock=0,this.lastKind=r),this.hand.classList.toggle(`helping`,n.helping),this.clock=(this.clock+t)%1.42;let o=this.clock,s=this.input,c=s.bx,l=s.by;if(r===`stick`){let e=n3((o-.18)/.74,0,1),t=e*e*(3-2*e)*52;c=s.sx+n.x*t,l=s.sy-n.y*t}else r===`tap`&&(c=this.mx,l=this.my);let u=r===`stick`||(e.dance.phase===`beat`&&e.dance.on?e.dance.ring<.15:e.beat.on?e.beat.ring<.15:o>.42&&o<.74);this.hand.style.opacity=String(n3((1.42-o)*4,0,1)),E4(this.hand,c,l+(u?0:-9),u?` scale(.89)`:``)}update(e,t){let n=e.phase===`play`||e.phase===`intro`;if(T4(this.controls,n),!n){this.prev=void 0;return}for(let t=0;t<3;t++){let n=this.steps[t];this.icons[t]!==e.steps[t]&&(this.icons[t]=e.steps[t],n.querySelector(`i`).innerHTML=C4(e.steps[t])),this.step!==e.step&&(n.className=t<e.step?`done`:t===e.step?`current`:``)}this.step=e.step;let r=e.level===`first`&&e.target?.icon===`tree`&&e.bee.p.z<S_.hole.z-5;if(T4(this.homeLine,r),r){let t=innerWidth,n=innerHeight,r=Tv(e.bee.p,e.cam,t/n,this.heroPoint),i=Tv(S_.hole,e.cam,t/n,this.homePoint),a=(i.x-r.x)*t/2,o=(r.y-i.y)*n/2;E4(this.homeLine,(1+r.x)*t/2,(1-r.y)*n/2,` rotate(`+Math.atan2(o,a)+`rad) scaleX(`+Math.hypot(a,o)/100+`)`)}this.target(e,t),this.action(e),this.coach(e,t)}},a3=`bee-kingdom-settings`,o3=[`low`,`mid`,`high`],s3=e=>e===`low`||e===`mid`||e===`high`,c3={swap:!1,assist:!0,music:.65,sfx:.85,tier:`mid`};try{let e=JSON.parse(localStorage.getItem(a3)||`{}`);s3(e.tier)&&(c3.tier=e.tier);for(let t of[`swap`,`assist`])typeof e[t]==`boolean`&&(c3[t]=e[t]);for(let t of[`music`,`sfx`])Number.isFinite(e[t])&&(c3[t]=Math.min(1,Math.max(0,e[t])))}catch{}var l3=(e,t,n,r=``,i=``)=>`<button data-cmd="${e}" aria-label="${t}" class="${i}">${C4(n)}${r}</button>`,u3=parent===window?``:l3(`portal`,`主頁`,`portal`,`主頁`),d3=e=>C4(S4[e]),f3=class{home=w4(`home`);menu=w4(`menu`);hud=w4(`hud`);task=``;pending=`home`;constructor(){w4(`shortcuts`).innerHTML=l3(`daily`,`今天的花`,`daily`)+l3(`visit`,`我的蜂巢`,`hive`),w4(`utilities`).innerHTML=u3+l3(`settings`,`設定`,`gear`)}get screen(){return this.task}show(e,t=``){this.task=e,this.menu.className=e,this.menu.innerHTML=t,T4(this.menu,!!t),T4(this.home,e===`home`||e===`settings`||e===`loading`),T4(this.hud,e===`game`),document.body.classList.toggle(`loading`,e===`loading`)}title(e){w4(`play`).querySelector(`i`).innerHTML=d3(e),this.show(`home`)}loading(){this.show(`loading`)}visit(){this.show(`visit`,l3(`home`,`首頁`,`back`,``,`corner left`))}play(){this.show(`game`)}pause(){this.show(`paused`,`<div class="corner left row">${l3(`askHome`,`回首頁`,`home`,`回首頁`)}${l3(`askRestart`,`重來`,`retry`,`重來`)}${u3}</div>
      <div class="pause-options row">${l3(`swap`,`換手`,`swap`)+l3(`music`,`音樂`,`music`)+l3(`sfx`,`音效`,`sfx`)+l3(`assist`,`幫忙`,`hand`)+l3(`help`,`重看示範`,`help`)}</div>
      ${l3(`resume`,`繼續`,`resume`,`繼續`,`gold continue`)}`),this.sync()}confirm(e){this.pending=e,this.show(`confirm`,C4(e===`home`?`home`:`retry`)+l3(`cancel`,`否`,`no`)+l3(`yes`,`是`,`yes`,``,`gold`))}get confirmed(){return this.pending}settings(){let e=[`低`,`中`,`高`],t=o3.map((t,n)=>`<button data-cmd="${t}">${e[n]}</button>`).join(``);this.show(`settings`,`${l3(`home`,`返回`,`back`,``,`corner left`)}
      <div class="options"><div class="row">${l3(`swap`,`換手`,`swap`,`換手`)+l3(`assist`,`幫忙`,`hand`,`幫忙`)}</div>
      <div class="row">${l3(`music`,`音樂`,`music`,`音樂`)+l3(`sfx`,`音效`,`sfx`,`音效`)}</div>
      <div class="row">畫質${t}</div></div>`),this.sync()}sync(){for(let e of this.menu.querySelectorAll(`button[data-cmd]`)){let t=e.getAttribute(`data-cmd`);s3(t)?e.setAttribute(`aria-pressed`,String(t===c3.tier)):Object.hasOwn(c3,t)&&e.setAttribute(`aria-pressed`,String(!!c3[t]))}}change(e,t){let n;if(s3(e))n=`tier`,c3.tier=e;else if(e===`music`||e===`sfx`)n=e,c3[n]=c3[n]?0:n===`music`?.65:.85;else if(e===`swap`||e===`assist`)n=e,c3[n]=!c3[n];else return!1;if(t)try{let e=JSON.parse(localStorage.getItem(a3)||`{}`);e[n]=c3[n],localStorage.setItem(a3,JSON.stringify(e))}catch{}return this.sync(),!0}won(e,t,n){let r=``;for(let t=0;t<3;t++)r+=`<i class="${t<e?`earned`:``}" style="animation-delay:${t*.28}s">${C4(`star`)}</i>`;this.show(`won`,`<div class="score row">${r}<span>${C4(`friend`)}+${Math.max(0,t)}</span></div>
      <button data-cmd="next" class="gold">下一關${d3(n)}</button>
      <div class="row">${l3(`restart`,`再一次`,`retry`,`再一次`)+l3(`home`,`首頁`,`home`,`首頁`)}</div>`)}},X=(e=0,t=0,n=0)=>new H(e,t,n),p3=2*Math.PI,m3=class{p=[];n=[];info=[];ix=[];rand=x_(94851);part=0;vertex(e,t,n,r=0){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.info.push(this.part,n,r),this.p.length/3-1}ring(e,t,n){for(let r=0;r<n;r++){let i=(r+1)%n;this.ix.push(e+r,e+i,t+r,t+r,e+i,t+i)}}loft(e,t,n=0){let r=-1;for(let i=0;i<e.length;i++){let[a,o,s,c,l=0,u=0]=e[i],d=e[Math.max(0,i-1)],f=e[Math.min(i+1,e.length-1)],p=this.p.length/3;for(let e=0;e<t;e++){let r=Math.cos(p3*e/t),i=Math.sin(p3*e/t),p=X(r/Math.max(o,1e-4),i/Math.max(s,1e-4),0);p.z=-(p.x*(f[1]-d[1])*r+p.y*(f[2]-d[2])*i)/Math.max(1e-4,f[0]-d[0]),this.vertex(X(u+o*r,l+s*i,a),p.normalize(),c,n)}r>=0&&this.ring(r,p,t),r=p}}oval(e,t,n,r,i,a,o,s,c,l=0,u=0){let d=-1;for(let f=0;f<=c;f++){let p=Math.PI*(f/c-.5),m=this.p.length/3;for(let c=0;c<s;c++){let d=p3*c/s,f=Math.cos(d)*Math.cos(p),m=Math.sin(d)*Math.cos(p),h=Math.sin(p),g=r*f,_=i*m,v=Math.cos(u),y=Math.sin(u);this.vertex(X(e+v*g-y*_,t+y*g+v*_,n+a*h),X(v*f/r-y*m/i,y*f/r+v*m/i,h/a).normalize(),o,l)}d>=0&&this.ring(d,m,s),d=m}}strand(e,t,n,r,i,a,o=!1){let s=this.rand,c=X(s()-.5,s()-.5,s()-.5).cross(t).normalize().multiplyScalar(r),l=X(s()-.5,s()-.5,s()-.5).multiplyScalar(.46).add(t);l.z+=a;let u=e.clone().addScaledVector(l.normalize(),n),d=this.vertex(e.clone().sub(c),t,i*.2,1);if(this.vertex(e.clone().add(c),t,i*.24,1),o)this.ix.push(d,d+1,d+2);else{let r=e.clone().lerp(u,.49).addScaledVector(t,n*.16);this.vertex(r.clone().addScaledVector(c,-.56),t,i*.77,1),this.vertex(r.addScaledVector(c,.56),t,i*.8,1),this.ix.push(d,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4)}return this.vertex(u,t,i*1.55,1),u}geometry(e=!1){let t=e?new cd:new xo;t.setIndex(this.ix);for(let[e,n]of[[`position`,this.p],[`normal`,this.n],[`info`,this.info]])t.setAttribute(e,new co(n,3));return t}},h3=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function g3(e){let t=new Uint8Array(65536),n=x_(121);for(let r=0;r<16384;r++){let i=r%128/128,a=Math.floor(r/128)/128,o=n()*36+104+17*Math.sin(p3*(6*a+Math.sin(p3*i*3)))+11*Math.cos(p3*(11*i+4*a));e.endsWith(`_n`)?t.set([128,128,255,255],4*r):(t.fill(e===`wing`?220:o,4*r,4*r+3),t[4*r+3]=e===`wing`?76:255)}let r=new Cs(t,128,128);r.wrapS=r.wrapT=u,r.minFilter=v,r.magFilter=g,r.generateMipmaps=!0,r.needsUpdate=!0;let i={value:r},a=!1;if(r.addEventListener(`dispose`,()=>{a=!0,i.value!==r&&i.value.dispose()}),typeof document<`u`){let t=new Image;t.onload=()=>{if(a)return;let e=new lr(t);e.wrapS=e.wrapT=u,e.needsUpdate=!0,i.value=e},t.onerror=()=>{},t.src=`./tex/`+e+`.webp`}return{map:i,tex:r}}function _3(e,t){let n=new xs(e,t);return n.frustumCulled=!1,t.forceSinglePass=!0,n}function v3(e,t){let n=new ws(new Float32Array(e*t),e).setUsage(en),r={start:0,count:0};return{attr:n,send(i,a=0){if(!(i<=0)){if(a<0||a+i>t)throw RangeError(`instance upload exceeds capacity`);r.start=a*e,r.count=i*e,n.clearUpdateRanges(),n.updateRanges.push(r),n.needsUpdate=!0}}}}var y3=`
vec3 amber(float k){
  return mix(vec3(.014,.008,.005),vec3(.73,.465,.182),vec3(k,k,k*.92));
}
`,b3=`
vec4 filmAt(sampler2D tex, vec2 coord, float light, float beat){
  float u=clamp(coord.x,.002,.998);
  float w=.023+.155*sqrt(max(.0,sin(3.14159*pow(u,1.44))));
  vec4 sampleWing=texture2D(tex,vec2(.468+.032*u+(coord.y*2.-1.)*w,u));
  float vein=smoothstep(.22,.84,sampleWing.a);
  vec3 film=vec3(.68,.63,.54)+.045*cos(vec3(0.,2.,4.)+light*3.);
  return vec4(mix(film,vec3(.145,.061,.018),vein),
    clamp((.067+.77*sampleWing.a+.02*light)*(1.-.34*beat),.03,.91));
}`,x3=class{tex=g3(`wing`);u={vein:this.tex.map,beat:{value:0},spread:{value:0},clock:{value:0},span:{value:1},blur:{value:1}};obj;constructor(){let e=[],t=[];for(let n of[-1,1])for(let r=0;r<3;r++){let i=r===2?16:6,a=e.length/3;for(let o=0;o<=20;o++)for(let s=0;s<=i;s++){let c=a+o*(i+1)+s;e.push(n*o/20,s/i,r),o<20&&s<i&&t.push(c,c+1,c+i+1,c+1,c+i+2,c+i+1)}}let n=new xo;n.setAttribute(`position`,new co(e,3)),n.setIndex(t),this.obj=_3(n,new ml({uniforms:this.u,side:2,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float beat,spread,clock,span;
      varying vec3 wingUV,wingView; varying float glint;
      void main(){
        float u=abs(position.x),v=position.y,side=sign(position.x),kind=position.z;
        float fan=step(1.5,kind),rear=step(.5,kind)*(1.-fan);
        float w=pow(max(.0,sin(3.14159*pow(u,1.38))),.52);
        float x=u*mix(1.025,.665,rear)*span;
        float z=(v-.34)*(.025+w*.284)+.07*u;
        if(rear>.5){
          float joinU=.665*u/1.025;
          float lip=.66*(.025+.284*pow(max(.0,sin(3.14159*pow(joinU,1.38))),.52))+.07*joinU;
          z=lip-.014+w*v*.158;
        }
        float sweep=mix(1.39,.19,spread)+.034*sin(42.*clock)*beat;
        float a=.115+beat*mix(.24+.29*sin(clock*48.+.42*u),-1.01+v*2.23,fan);
        float y=x*sin(a)+.032*w*sin(v*3.14);
        x*=cos(a);
        if(fan>.5)z=.08*u;
        vec3 p=vec3(side*(.127+x*cos(sweep)-z*sin(sweep)),.151+y,-.18+x*sin(sweep)+z*cos(sweep));
        wingUV=vec3(u,v,kind);glint=sin(17.*u+3.*v+a*3.);
        wingView=(modelViewMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*vec4(wingView,1.);
      }`,fragmentShader:`
      varying vec3 wingUV,wingView; varying float glint;
      uniform sampler2D vein; uniform float beat,blur;
      ${b3}
      void main(){
        float u=wingUV.x,v=wingUV.y;
        float edge=smoothstep(0.,.07,v)*(1.-smoothstep(.92,1.,v));
        if(wingUV.z>1.5){
          float a=(.089+.31*pow(abs(v*2.-1.),3.))*beat*smoothstep(.05,.4,u)*(1.-smoothstep(.75,1.,u))*edge;
          gl_FragColor=vec4(1.27,1.06,.74,a*blur);
        }else{
          gl_FragColor=filmAt(vein,vec2(u,v),glint,beat);
          vec3 n=normalize(cross(dFdx(wingView),dFdy(wingView)));
          float grazing=1.-smoothstep(.04,.68,abs(dot(n,normalize(wingView))));
          float rim=grazing*(.23+.77*(1.-edge));
          gl_FragColor+=vec4(.84,.78,.65,.32)*rim;
        }
      ${h3}`})),this.obj.material.addEventListener(`dispose`,()=>this.tex.tex.dispose())}},S3=X(),C3=X(),w3=X(),T3=X(),E3=X(),e6=X(),t6=X(),n6=X(),r6=X(),i6=X(),a6=new Tr,o6=new bn,s6=new bn,c6=X(0,1,0),l6=X(1,0,0),u6={daisy:X(.91,.61,.126),sunflower:X(.93,.39,.074),poppy:X(.46,.205,.086),foxglove:X(.32,.262,.51)};function d6(e,t,n,r=c6){return w3.subVectors(n,t),S3.crossVectors(r,w3),S3.lengthSq()<1e-9&&S3.crossVectors(l6,w3),S3.normalize(),C3.crossVectors(w3,S3).normalize(),e.makeBasis(S3,C3,w3).setPosition(t)}var f6=class{group=new gi;body=new gi;bones=Array.from({length:34},()=>new hr);sun=X(.4,.8,-.6).normalize();shell;wings=new x3;feet=Array.from({length:6},()=>({pos:X(),from:X(),phase:-1}));prevQ=new bn;velocity=X();lean=0;bend=0;airborne=-1;lastBasket=0;species;constructor(e=`worker`){this.species=e,this.shell=function(e,t,n){let r={species:{value:n===`hornet`?2:+(n===`queen`)},bones:{value:e},sun:{value:t},honey:{value:0},load:{value:0},fever:{value:0},basketColor:{value:X(.88,.55,.09)}};return{mat:new ml({uniforms:r,side:2,vertexShader:`
    attribute vec3 info;
    uniform mat4 bones[34];
    varying vec3 vN,vP,vLocal,vInk;
    void main(){
      mat4 joint=bones[int(info.x+.5)];
      vec4 p=modelMatrix*joint*vec4(position,1.);
      vN=mat3(modelMatrix)*mat3(joint)*normal;
      vP=p.xyz;vLocal=position;vInk=info;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,fragmentShader:`
    varying vec3 vN,vP,vLocal,vInk;
    uniform vec3 sun,basketColor;
    uniform float honey,fever,species;
    ${y3}
    void main(){
      vec3 n=normalize(vN),eye=normalize(cameraPosition-vP),h=normalize(sun+eye);
      float facing=clamp(dot(n,eye),0.,1.),fres=pow(1.-facing,3.),nl=max(dot(n,sun),0.);
      float back=max(0.,-dot(eye,sun)),shine=max(0.,dot(n,h));
      float k=vInk.y;
      float part=floor(vInk.x+.5),surface=floor(vInk.z+.5);
      vec3 base=amber(max(0.,k));
      if(species>1.5)base=mix(vec3(.024,.012,.006),vec3(.96,.37,.025),smoothstep(.2,1.18,k));
      else if(part>=3.&&surface!=4.)base*=vec3(.33,.25,.22);
      else if(surface==1.&&part==1.)base=vec3(.56,.48,.38)*k;
      else if(part==2.&&species<.5)base=mix(vec3(.021,.011,.007),vec3(.86,.69,.43),k);
      else if(part==1.)base=vec3(.028,.015,.009);
      vec3 c=base*(.29+.27*facing+.14*n.y+nl*1.16);
      float grain=fract(sin(dot(floor(vLocal*390.),vec3(13.5,75.1,22.5)))*512.35);
      c*=.92+.14*grain;

      if(surface==2.){
        vec2 uv=vec2(vLocal.y,vLocal.z+.4*abs(vLocal.x))*108.;
        vec2 cell=vec2(1.,1.73205),a=mod(uv,cell)-.5*cell,b=mod(uv+.5*cell,cell)-.5*cell;
        vec2 d=dot(a,a)<dot(b,b)?a:b;
        float facet=1.-smoothstep(.34,.48,length(d));
        if(species>1.5)shine=max(0.,dot(normalize(n+.085*vec3(d.x,d.y,0.)),h));
        vec3 refl=reflect(-eye,n);
        c=vec3(.017,.009,.006)+vec3(.11,.125,.128)*smoothstep(.22,.9,refl.y)*(.38+.62*facet)
          +vec3(1.35)*pow(shine,102.)*(.58+.42*facet)+vec3(.38,.43,.47)*pow(max(0.,dot(n,normalize(eye+vec3(-.45,.63,.18)))),85.);
        if(species>1.5)c+=vec3(.055,.016,.008)*facet*(.45+fres);
      }else if(surface==1.){
        c+=vec3(1.,.65,.21)*k*(.09*nl+fres*(.32+1.53*back));
      }else{
        c+=vec3(.47,.39,.3)*pow(shine,48.);
        if(surface==3.)c+=vec3(1.,.43,.043)*honey*(.012+k*.24+back*fres*.4);
        if(surface==3.&&species>1.5)c+=vec3(.51,.32,.16)*(.68+.32*k)*pow(shine,17.);
        if(surface==4.)c=basketColor*k*(.44+.61*nl+.32*facing)*(.68+.56*grain);
      }
      if(surface!=4.)c+=vec3(1.,.58,.16)*fres*(.044+back*.32+fever*.85+(species==1.?.39:0.));
      gl_FragColor=vec4(c,1.);
    ${h3}`}),uniforms:r}}(this.bones,this.sun,e);let t=function(e){let t=new m3,n=t.rand,r=e===`hornet`,i=e===`queen`,a=!r&&!i,o=[];function s(e,r,i,s,c,l,u,d,f){for(let p=0;p<e;p++){let e=n()*p3,p=2*n()-1,m=Math.sqrt(1-p*p),h=Math.cos(e)*m,g=Math.sin(e)*m;if(t.part===1&&Math.abs(h)>.48&&p<.56)continue;let _=X(r+h*c,i+g*l,s+p*u),v=X(h/c,g/l,p/u).normalize(),y=f*(.52+.7*n())*(g<-.25?.5:1),b=n()<.58,x=t.strand(_,v,d*((b?.32:.76)+n()*.52),a?.0027:.003,y,t.part===1?-.32:.7,b);a&&n()<(t.part===1?.44:.185)&&o.push(x.x,x.y,x.z,t.part,n()*.97,.0032+n()**2*.008)}}let c=r?.295:.239;t.oval(0,0,-.104,c,c*.99,.294,r?.045:.25,24,14),s(r?1140:i?700:4020,0,0,-.104,c,c*.99,.294,r?.037:.083,r?.38:.68),t.part=1;let l=r?.318:.214,u=r?.248:.205;t.oval(0,0,-.15,l,u,.185,r?1.22:.055,24,14),s(r?185:i?220:1360,0,0,-.15,l,u,.185,.033,r?.29:.64);for(let e of[-1,1]){if(t.oval(e*l*.8,.017,-.202,l*.334,u*.713,.107,-1,18,12,2,-e*.22),t.oval(e*.052,.187,-.149,.024,.021,.024,-1,8,5,2),r)for(let n=0;n<3;n++){let r=-.477+.036*n,i=.052+.024*n;t.loft([[r-.017,.005,.006,.08,-.172,e*(i-.05)],[r,.022,.023,.2,-.156,e*i],[r+.022,.024,.027,.45,-.148,e*(i+.023)]],5)}t.loft(r?[[-.509,.005,.006,.09,-.121,-e*.012],[-.478,.025,.04,.13,-.162,e*.056],[-.41,.077,.079,.065,-.133,e*.115],[-.336,.089,.092,.52,-.106,e*.127],[-.258,.042,.043,.39,-.071,e*.115]]:[[-.397,.004,.004,.09,-.17,e*.014],[-.368,.035,.041,.27,-.14,e*.052],[-.312,.052,.057,r?.83:.14,-.107,e*.082],[-.27,.018,.019,.07,-.08,e*.088]],9)}t.oval(0,.182,-.209,.023,.023,.023,-1,8,5,2),t.part=3,t.loft([[0,.025,.024,.08],[.42,.02,.022,.19],[.6,.011,.01,.31],[.95,.008,.008,.47],[1,.012,.009,.71]],7);for(let e=0;e<2;e++){t.part=4+2*e,t.loft([[0,.024,.024,.16],[.14,.015,.015,.1],[.88,.012,.012,.08],[1,.017,.017,.24]],7),t.part++;let n=[];for(let e=0;e<10;e++){let t=e/10,r=.011+t*.003;n.push([t,r*.68,r*.68,.28],[t+.034,r,r,.11],[t+.091,r*.9,r*.9,.063])}n.push([1,.004,.004,.22]),t.loft(n,6)}t.part=2;let d=r?[.068,.214,.274,.278,.242,.175,.004]:[.09,.201,.24,.241,.212,.144,.006];for(let e=0;e<6;e++){let o=e*.116,s=d[e],c=d[e+1],l=(s+c)*.525,u=r?1.14:i?.8:[.62,.62,.62,.62,.46,.035][e],f=i?.29:.035;t.loft([[o-.009,s*.93,s*.84,f],[o+.006,s,s*.91,u],[o+(r?.054:.017),l,l*.92,u],[o+(r?.062:.024),l,l*.92,f],[o+.112,c*1.02,c*.94,f],[o+.119,c*.96,c*.86,.024]],22,3);for(let i=0;i<(a?208:r?72:46);i++){let r=n()*p3,u=Math.cos(r),d=Math.sin(r),f=a&&i<148,p=n(),m=f?s+(l-s)*p:l+(1.02*c-l)*p;t.strand(X(u*m,.92*d*m,o+(f?.006+p*.011:.025+p*.087)),X(u,d,(s-c)*6).normalize(),.009+.014*n(),.0019,f?e>4||d<-.35?.07+n()*.06:.63+n()*.32:.21,1.8,!0)}}for(let e=0;e<6;e++){let i=e%3==2;t.part=8+4*e,t.loft([[0,.04,.039,.09],[.62,.037,.032,.14],[1,.022,.023,.07]],7),t.part++,t.loft([[0,.023,.023,.08],[.12,.037,.035,.17],[.53,.033,.032,.084],[.94,.02,.019,.11],[1,.023,.024,.21]],8),t.part++;let o=i&&!r?.062:.025;t.loft([[0,.017,.018,.12],[.19,.022,.023,.16],[.74,o,.024,.23],[.92,o*.89,.019,.1],[1,.02,.018,.18]],9);for(let e=0;e<36;e++){let r=e%2?1:-1,i=.2+n()*.72;t.strand(X(r*(.02+(o-.02)*i),0,i),X(r,n()-.5,0),.021+n()*.029,.0025,.52,1.2,!0)}t.part++;let s=[];for(let e=0;e<5;e++){let t=e*.2,n=(i?.024:.018)-e*.002;s.push([t,n*.73,n*.73,.1],[t+.12,n,n,.24])}if(s.push([1,.003,.004,.08]),t.loft(s,6),i&&a){t.part=32+(e<3?0:1),t.oval(0,0,0,.078,.084,.133,1,9,6,4);for(let e=0;e<68;e++){let r=(e+.5)/34-1,i=e*2.39996+n()*.42,a=Math.sqrt(1-r*r)*(.86+.24*n()),o=.077*a*Math.cos(i)+.012*r,s=.083*a*Math.sin(i),c=.014+.016*n(),l=X(o,s,.128*r),u=.67+.42*n(),d=t.p.length/3;for(let e of[X(0,0,-1),X(0,0,1),X(1),X(0,1),X(-1),X(0,-1)])t.vertex(l.clone().addScaledVector(e,c),e,u,4);for(let e=0;e<4;e++){let n=d+2+e,r=d+2+(e+1)%4;t.ix.push(d,r,n,d+1,n,r)}}}}return{solid:t.geometry(),grains:o}}(e);this.body.add(_3(t.solid,this.shell.mat),this.wings.obj),t.grains.length&&this.body.add(function(e,t){let n=new cd,r=new il(1);n.setAttribute(`position`,r.attributes.position),n.setAttribute(`normal`,r.attributes.normal);let i=new Sd(new Float32Array(e),6);return n.setAttribute(`root`,new wo(i,3,0)),n.setAttribute(`seed`,new wo(i,3,3)),n.instanceCount=e.length/6,_3(n,new ml({uniforms:t,vertexShader:`
    attribute vec3 root,seed; uniform float load; uniform mat4 bones[34]; varying float light;
    void main(){
      float k=smoothstep(seed.y,seed.y+.03,load);
      light=.87+.28*normal.y+.32*seed.y;
      gl_Position=projectionMatrix*modelViewMatrix*bones[int(seed.x)]*vec4(root+position*seed.z*k,1.);
    }`,fragmentShader:`varying float light;void main(){gl_FragColor=vec4(vec3(1.48,.87,.032)*light,1.);
    ${h3}`}))}(t.grains,this.shell.uniforms)),this.group.add(this.body),this.group.scale.setScalar(e===`hornet`?2.72:e===`queen`?1.14:1),this.wings.u.span.value=e===`queen`?.79:1,this.wings.u.blur.value=e===`hornet`?1.36:1}update(e,t,n,r,i){let a=e.mode===`fly`||e.mode===`tumble`,o=e.mode===`fan`,s=e.mode===`dance`,c=e.mode===`collect`?Math.min(1,e.t*6):0,l=this.shell.uniforms,u=this.bones,d=1-Math.exp(-16*t);if(this.sun.copy(r).normalize(),l.honey.value=e.nectar,l.load.value=e.pollen,e.basket>this.lastBasket&&this.species===`worker`){let t=i??(e.p.z<-50?function(e){for(let t of E_)if((e.x-t.x)**2+(e.z-t.z)**2<=(t.r+14)**2)return t.kind;return S1().patch.kind}(e.p):`daisy`);l.basketColor.value.copy(u6[t])}this.lastBasket=e.basket,this.airborne<0&&(this.airborne=+a,this.prevQ.copy(e.q),this.velocity.copy(e.v)),this.airborne+=(+a-this.airborne)*d,o6.copy(e.q).invert();let f=i6.subVectors(e.v,this.velocity).applyQuaternion(o6).z/Math.max(t,.001);this.velocity.copy(e.v),this.lean+=(yn.clamp(f*28e-5,-.19,.14)-this.lean)*d;let p=i6.set(0,0,-1).applyQuaternion(this.prevQ).applyQuaternion(o6).x;this.prevQ.copy(e.q),this.bend+=(yn.clamp(p*2,-.33,.33)-this.bend)*d,this.group.position.copy(e.p),this.group.quaternion.copy(e.q);let m=Math.sin(n*86)*c;this.body.position.set(.012*m,(1-this.airborne)*.326-.067*c+.009*m,0),this.body.rotation.set(this.lean*this.airborne-.24*c+(e.mode===`tumble`?.41*Math.sin(e.t*p3*2):0),.025*m,.033*m+.03*e.waggle*Math.sin(n*82)),s6.copy(this.body.quaternion).invert();let h=.016*Math.sin(n*4.6);u[2].makeRotationFromEuler(a6.set(o?-.57:.048+h,this.bend+.45*e.waggle*Math.sin(n*p3*13),.04*Math.sin(n*2.4))),u[2].scale(S3.set(1+.052*e.nectar+h,1+.06*e.nectar+h,(this.species===`queen`?1.63:1)+.112*e.nectar+h*1.8)).setPosition(0,0,.123),u[1].makeRotationFromEuler(a6.set(-.38*c+.04*Math.sin(n*4),-.5*this.bend+.035*Math.sin(n*3),0)).setPosition(0,-.012,-.33);let g=.038+c*(.214+.031*Math.sin(n*23));d6(u[3],T3.set(0,-.14,-.294),E3.set(0,-.14-g,-.294-g*.52),l6).premultiply(u[1]);for(let t=0;t<2;t++){let r=t?1:-1,i=e.mode===`rest`?Math.max(0,Math.sin(n*3+r*1.6)):0;T3.set(.065*r,.045,-.307),E3.set(r*(.115+.024*Math.sin(n*6+r)),.177-.115*i,-.446),e6.set(r*(.246+.06*Math.sin(n*4+r)),.111+.072*Math.cos(8*n+r)-.18*i,-.675),d6(u[4+2*t],T3,E3).premultiply(u[1]),d6(u[5+2*t],E3,e6).premultiply(u[1])}for(let t=0;t<6;t++)this.leg(t,e,n,c);let _=this.wings.u;_.clock.value=n,_.beat.value=o?1:e.wing,_.spread.value=o?1:s?.35:Math.max(.04,e.wing)}leg(e,t,n,r){let i=e%3,a=e<3?-1:1,o=this.feet[e],s=this.bones,c=8+4*e,l=t.stride+e%2*.5,u=l-Math.floor(l),d=t.mode===`walk`||t.mode===`dance`;if(n6.set(a*(i===1?.51:.362),.008,(i-1)*.51-.071).applyQuaternion(t.q).add(t.p),!d||o.phase<0||o.pos.distanceToSquared(n6)>.62)o.pos.copy(n6),o.from.copy(n6);else if(u<.46){o.phase>=.46&&o.from.copy(o.pos);let e=u/.46;n6.addScaledVector(i6.copy(t.v).normalize(),.217),o.pos.lerpVectors(o.from,n6,e*e*(3-2*e))}else o.phase<.46&&o.pos.copy(n6).addScaledVector(i6.copy(t.v).normalize(),.217);o.phase=d?u:-1,n6.subVectors(o.pos,t.p).applyQuaternion(o6),d&&u<.46&&(n6.y+=.093*Math.sin(u*Math.PI/.46)),i||(n6.z-=r*.118*Math.cos(n*24+a),n6.y+=r*.094*(1+Math.sin(n*24+a)),t.mode===`rest`&&n6.lerp(i6.set(.145*a,.386,-.785),Math.max(0,Math.sin(n*3+a*1.6)))),n6.sub(this.body.position).applyQuaternion(s6),n6.lerp(i6.set(a*(.19+i*.083),-.228-i*.046,-.123+.357*i),this.airborne),T3.set(.092*a,-.127,-.244+.146*i),E3.set(.158*a,-.194,-.244+.156*i),t6.copy(n6).add(i6.set(-.07*a,.067,(1-i)*.099-.074*this.airborne)),i6.subVectors(t6,E3);let f=Math.sqrt(Math.max(.001,(.218+.047*i)**2-.25*i6.lengthSq()));if(i6.normalize(),r6.set(.91*a,1.2,(i-1)*.42),r6.addScaledVector(i6,-r6.dot(i6)).normalize(),e6.lerpVectors(E3,t6,.5).addScaledVector(r6,f),d6(s[c],T3,E3),d6(s[c+1],E3,e6),d6(s[c+2],e6,t6,l6),d6(s[c+3],t6,n6),i===2&&this.species===`worker`){let n=Math.sqrt(t.basket);d6(s[e<3?32:33],e6,t6,l6),s[e<3?32:33].scale(S3.set(n,n,n/Math.max(.001,e6.distanceTo(t6)))).setPosition(i6.lerpVectors(e6,t6,.61).addScaledVector(l6,a*(.027+.043*n)))}}get fever(){return this.shell.uniforms.fever}hidden(){return[this.group]}dispose(){this.group.traverse(e=>{e instanceof xs&&(e.geometry.dispose(),e.material.dispose())})}};function p6(e,t=!1){let n=new m3,r=n.rand;if(e===`swarm`)n.loft([[-.69,.012,.012,.03],[-.51,.214,.204,.07],[-.35,.148,.147,.11],[-.14,.267,.254,.52],[.113,.137,.131,.18],[.32,.243,.222,.06],[.55,.209,.19,.055],[.79,.006,.006,.018]],6);else if(e<=1){let t=e?4:3,r=e?[[-.69,.02,.08],[-.54,.205,.1],[-.369,.156,.18],[-.16,.278,.52],[.107,.15,.3],[.22,.226,1],[.35,.24,.082],[.47,.225,.93],[.62,.16,.1],[.8,0,.2]]:[[-.695,0,.035],[-.363,.29,.14],[.004,.302,.87],[.42,.31,.32],[.786,0,.13]],i=0;for(let e=0;e<r.length;e++){let[a,o,s]=r[e],c=n.p.length/3,l=e===r.length-1;for(let r=0;r<(l||!e?1:t);r++){let i=p3*r/t,c=Math.cos(i),u=Math.sin(i);n.vertex(X(o*c,o*u,a),l||!e?X(0,0,l?1:-1):X(c,u,(a+.03)*.45).normalize(),s)}if(e===1||l)for(let e=0;e<t;e++)n.ix.push(l?c:i,(l?i:c)+e,(l?i:c)+(e+1)%t);else e&&n.ring(i,c,t);i=c}}else{let t=e===3,i=t?10:7;n.loft([[-.672,.026,.03,.05],[-.618,.161,.161,.065],[-.48,.215,.209,.08],[-.345,.163,.16,.065],[-.299,.21,.202,.31],[-.143,.266,.257,.54],[.013,.24,.235,.46],[.115,.138,.138,.2],[.164,.171,.167,.06],[.29,.232,.215,.08],[.427,.245,.221,.055],[.573,.217,.196,.05],[.714,.139,.124,.06],[.798,.003,.003,.034]],i);for(let e of[-1,1])n.oval(.163*e,.016,-.537,.075,.139,.109,.012,t?6:4,t?4:3,2),t&&n.loft([[-.925,.006,.006,.12,.103,e*.235],[-.773,.014,.014,.13,.158,e*.132],[-.633,.018,.018,.15,.038,e*.068]],4);for(let e=0;e<(t?512:54);e++){let i=e%4==0,a=e*2.39996+r()*.37,o=r()*2-1,s=Math.sqrt(1-o*o),c=X(Math.cos(a)*s,Math.sin(a)*s,o);if(i&&Math.abs(c.x)>.51&&o<.38)continue;let l=i?X(c.x*.207,c.y*.202,-.487+.163*o):X(c.x*.251,c.y*.244,-.116+.239*o);n.strand(l,c,(i?.033:.078)*(.51+.67*r()),t?.005:.009,(i?.47:.68)*(.48+.66*r()),i?-.29:.65,!0)}if(t)for(let e=0;e<104;e++){let t=e*2.39996,i=e%4,a=.285+i*.128+.012*r(),o=[.233,.245,.219,.174][i],s=X(Math.cos(t),Math.sin(t),.15*i).normalize();n.strand(X(o*Math.cos(t),o*.91*Math.sin(t),a),s,.018+r()*.019,.004,.68,1.6,!0)}if(t)for(let e=0;e<6;e++){n.part=2+e;let t=e<3?-1:1,r=e%3,i=(r-1)*.14-.09,a=[X(.118*t,-.118,i),X(.331*t,-.072,i+.1*(r-1)),X(.398*t,-.28,i+.233*(r-1)),X(.474*t,-.318,i+.313*(r-1))];for(let e=0;e<4;e++){let t=a[Math.min(3,e+1)].clone().sub(a[Math.max(0,e-1)]).normalize(),r=X(0,0,1).cross(t).normalize(),i=t.cross(r),o=n.p.length/3;for(let t=0;t<4;t++){let o=t*p3/4,s=r.clone().multiplyScalar(Math.cos(o)).addScaledVector(i,Math.sin(o));n.vertex(a[e].clone().addScaledVector(s,[.034,.031,.022,.008][e]),s,.13)}e&&n.ring(o-4,o,4)}}}if(e===1||e===2)for(let e of[-1,1])for(let t=0;t<4;t++){let r=t===3,i=r?.07:.165,a=r?-.61:(t-1)*.14-.09;n.part=r?8:2+t+(e>0?3:0);let o=n.vertex(X(e*i,0,a),X(0,1,0),.14);n.vertex(X(e*(r?.14:.33),r?.126:-.08,a+(r?-.12:.09*(t-1))),X(0,1,0),.13),n.vertex(X(e*(r?.137:.339),r?.114:-.105,a+(r?-.113:.09*(t-1))+.027),X(0,1,0),.19),n.vertex(X(e*(r?.232:.47),r?.063:-.32,a+(r?-.31:.32*(t-1))),X(0,1,0),.14),n.ix.push(o,o+1,o+2,o+1,o+2,o+3)}let i=n.ix.length;if(t){n.part=9;let e=n.p.length/3;for(let e of[-1,1])for(let t of[-1,1])n.vertex(X(e*.54,.042,t*.91),X(0,1,0),e,t);n.ix.push(e,e+1,e+2,e+1,e+2,e+3)}n.part=1;for(let t of[-1,1]){let r=e===0?1:e===1||e===`swarm`?2:e===2?5:9;for(let e=0;e<=r;e++){let i=e/r,a=r===1?.11:.02+.12*Math.sqrt(Math.max(0,Math.sin(3.14*i))),o=n.vertex(X(t*(.137+.895*i),.143,-.185+.12*i-a),X(0,1,0),i,0);n.vertex(X(t*(.137+.895*i),.148,-.185+.12*i+a),X(0,1,0),i,1),e&&n.ix.push(o-2,o-1,o,o-1,o,o+1)}let i=n.vertex(X(t*.137,.14,-.185),X(0,1,0),0,2.5);for(let e of[2,3])n.vertex(X(t*1.097,.14,-.065),X(0,1,0),1,e);if(n.ix.push(i,i+1,i+2),e===`swarm`)for(let e=0;e<=2;e++){let r=e*.5,i=e===1?.104:.018,a=t*(.137+.61*r),o=-.067+.222*r,s=n.vertex(X(a,.126,o-i),X(0,1,0),r,0);n.vertex(X(a,.126,o+i),X(0,1,0),r,1),e&&n.ix.push(s-2,s-1,s,s-1,s,s+1)}}let a=n.geometry(!0);return a.userData.bodyIndices=i,a}var m6=`
attribute vec3 info;
varying vec3 pigment;
varying vec4 detail;
varying vec3 lighting;
varying vec4 nap;
uniform float clock;
vec3 spin(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
vec3 moveBee(vec3 p,float seed,float flight,float stride,float waggle){
  float beat=clock*43.+seed;
  if(info.x==1.){
    float s=sign(p.x),u=abs(p.x)-.137,a=1.36-1.12*flight,z=p.z+.185;
    p.x=s*(.137+u*cos(a)-z*sin(a));
    p.z=-.185+u*sin(a)+z*cos(a);
    p.y+=u*(.133+(info.z>1.5?(info.z-2.5)*1.02:.38*sin(beat))*flight);
  }else if(info.x>7.5){
    p.x+=sin(clock*6.+seed)*.047*smoothstep(.64,.91,-p.z);
  }else if(info.x>1.5){
    float stepPhase=(stride+.5*info.x)*6.28318;
    float leg=smoothstep(.105,.315,-p.y);
    p.z+=leg*mix(.13*cos(stepPhase),.36,flight);
    p.y+=leg*(.077*max(0.,sin(stepPhase))+.054*flight);
  }
  float shake=sin(81.68*clock+seed)*waggle;
  float rise=waggle*(.43+.09*cos(63.*clock+seed));
  if(info.x<1.5||info.x>7.5){
    p.y+=(p.z+.34)*rise+.025*shake;
    p.x+=(p.z+.19)*shake*.24;
  }
  return p;
}
void shadeBee(vec3 n,vec3 view,float seed,float heat,float dust,float wag){
  float k=info.y;
  float rim=pow(max(0.,1.-abs(dot(view,n))),2.);
  vec3 sun=normalize(vec3(-.4,.8,.5));
  float nl=max(0.,dot(n,sun));
  float light=.27+.18*abs(dot(view,n))+.85*nl+.055*sin(seed);
  float wear=.5+.5*sin(seed*2.33);
  vec3 ink=vec3(.018,.009,.005)+vec3(.73,.445,.173)*k;
  ink*=mix(vec3(.82,.71,.65),vec3(1.07,1.13,1.19),wear);
  float gloss=pow(max(0.,dot(n,normalize(view+sun))),26.);
  if(info.z==2.)ink=vec3(.018,.011,.008);
  float coat=info.x==0.&&info.z<1.5&&position.z<.125?1.:0.;
  pigment=ink*light+vec3(.32,.268,.21)*gloss*(1.-.92*coat);
  float flash=(1.-smoothstep(.01,.12,heat))*smoothstep(.45,.94,wag);
  pigment+=vec3(1.,.62,.21)*(rim*(.14+flash*.98)+dust*k*.51);
  // 熱只從縫隙和掠射角透出。中央仍能辨認體節、複眼和毛色。
  vec3 fire=mix(vec3(.68,.109,.012),vec3(1.58,.79,.21),heat*heat);
  pigment+=fire*heat*(.02+.27*rim*rim);
  nap=vec4(position.xy,wear,info.x==1.?flash:coat);
  if(info.x==1.)nap.x=rim;
  lighting=vec3(light,heat,1.);
  detail=vec4(position.z,info.x,info.yz);
}
`,h6=`
varying vec3 pigment,lighting;
varying vec4 nap;
varying vec4 detail;
uniform sampler2D vein;
${b3}
void main(){
  if(detail.y>8.5){
    float a=max(0.,1.-dot(detail.zw,detail.zw));
    gl_FragColor=vec4(.008,.003,.001,.77*a*a);
  }else if(abs(detail.y-1.)<.01){
    if(detail.w>1.5){
      float v=abs(detail.w-2.5)*2.;
      gl_FragColor=vec4(1.18,.94,.62,(.076+.11*v*v)*smoothstep(.08,.38,detail.z)*(1.-smoothstep(.73,1.,detail.z)));
    }else{
      vec4 film=filmAt(vein,detail.zw,sin(detail.z*15.+detail.w*2.),.22);
      film.rgb*=vec3(.91,.86,.79)+lighting.y*vec3(.28,.11,.035);
      float rim=smoothstep(.34,.5,abs(detail.w-.5))*(.21+.79*nap.x);
      film+=vec4(.58,.53,.41,.23)*rim*(1.-nap.z*.48)+vec4(1.7,1.22,.47,.39)*nap.w;
      gl_FragColor=vec4(film.rgb*lighting.z,film.a);
    }
  }else{
    vec3 c=pigment;
    // 在甲殼座標中拉長雜訊，順體軸形成細絨；不到一像素時漸退。
    float fibre=0.;
    if(detail.y<.5){
      float u=(nap.x+.71*nap.y)*37.+detail.x*4.;
      float width=fwidth(u);
      float coarse=fract(52.982*fract(floor(u)*.06711+floor(detail.x*13.)*.00584+nap.z));
      float fine=fract(52.982*fract(floor(u*3.7)*.06711+floor(detail.x*29.)*.00584+nap.z));
      fibre=(mix(fine,coarse,smoothstep(.21,.64,width))-.5)*(1.-smoothstep(.96,2.8,width));
      c*=1.+nap.w*fibre*(1.32-.61*nap.z);
    }
    if(detail.y<.5&&detail.x>.137){
      float d=abs(fract((detail.x-.16)*7.83+.5+.092*fibre)-.5);
      float aa=min(.22,fwidth(detail.x)*4.);
      float stripe=(1.-smoothstep(.046,.116+aa,d))*(1.-.86*smoothstep(.66,.8,detail.x));
      c=mix(c,vec3(.029,.015,.007)*lighting.x+c*.24,.52);
      #ifdef SWARM_BANDS
        c+=vec3(.79,.715,.59)*stripe*lighting.x*(.94+.55*fibre-.18*nap.z);
      #else
        c+=vec3(.72,.536,.295)*stripe*(lighting.x+.31*lighting.y)*(1.1+.86*fibre-.28*nap.z);
      #endif
    }
    gl_FragColor=vec4(c,1.);
  }
${h3}`;function g6(e){let t=new cd,n=e.userData.bodyIndices,r=e.index;for(let n in e.attributes)t.setAttribute(n,e.attributes[n]);return t.setIndex(new io(r.array.slice(n),1)),e.setIndex(new io(r.array.slice(0,n),1)),t}var _6=class{rows=new Map;feet=[];origin=X();up=X(0,1,0);correction=new bn;sampled=!1;index(e){let t=S_.hole.y;for(let n of e.children){if(!(n instanceof xs)||n instanceof ac)continue;let e=n.geometry,r=e.attributes.part,i=e.attributes.position,a=e.index;if(r&&a&&r.getX(0)===4)for(let e=0;e<a.count;e+=3){let n=a.getX(e);if(r.getX(n)!==4||i.getZ(n)>-20||Math.abs(i.getX(n))>23||Math.abs(i.getY(n)-t)>48)continue;let o=X().fromBufferAttribute(i,n),s=X().fromBufferAttribute(i,a.getX(e+1)),c=X().fromBufferAttribute(i,a.getX(e+2)),l=Math.max(t-19,Math.floor(Math.min(o.y,s.y,c.y))),u=Math.min(t+19,Math.floor(Math.max(o.y,s.y,c.y)));if(l>u)continue;let d=fa.getNormal(o,s,c,X());if(Math.abs(d.z)<.001)continue;d.z>0&&d.negate();let f={a:o,b:s,c,n:d};for(let e=l;e<=u;e++)this.rows.has(e)||this.rows.set(e,[]),this.rows.get(e).push(f)}}this.sampled=!0}fit(e,t,n,r,i,a){if(!this.sampled){let t=e;for(;t.parent;)t=t.parent;if(!(t instanceof Ti))return i;this.index(t)}let o=this.feet[t];if(!o||o.x!==n||o.y!==r){o=this.feet[t]={x:n,y:r,z:1/0,n:X()};for(let{a:e,b:t,c:i,n:a}of this.rows.get(Math.floor(r))??[]){let s=n-e.x,c=r-e.y,l=t.x-e.x,u=t.y-e.y,d=i.x-e.x,f=i.y-e.y,p=l*f-u*d,m=(s*f-c*d)/p,h=(c*l-s*u)/p;if(m<0||h<0||m+h>1)continue;let g=e.z+m*(t.z-e.z)+h*(i.z-e.z);g<o.z&&(o.z=g,o.n.copy(a))}}return Number.isFinite(o.z)?(a.premultiply(this.correction.setFromUnitVectors(this.origin.copy(this.up).applyQuaternion(a).normalize(),o.n)),o.z-.024):i}},v6=class{cap;nearLimit;group=new gi;tex=g3(`wing`);clock={value:0};mat=new ml({uniforms:{clock:this.clock,vein:this.tex.map,pool:{value:new H}},side:2,vertexShader:`${m6}
      uniform vec3 pool;
      attribute vec4 place,orient,action;attribute vec3 tone;
      void main(){
        float seed=tone.x;
        bool guard=tone.z<0.,ball=tone.z>0.;
        float wave=guard?smoothstep(.06,.94,action.z):0.;
        float beat=guard?(.08+.91*wave):ball?(.08+.27*step(1.5,tone.z)) :action.x;
        float flight=guard||ball?0.:action.x;
        vec3 p=moveBee(position,seed,info.x==1.?beat:flight,action.y,ball?.12+.14*action.z:action.z);
        p.y+=(1.-flight)*.322;
        if(guard&&info.x<1.5)p.y+=.29*wave*max(0.,p.z+.06);
        if(ball)p+=vec3(.041*sin(clock*61.+seed),.031*cos(clock*56.+seed),.029*sin(clock*74.+seed));
        p+=flight*vec3(.063*sin(clock*5.+seed),.078*sin(4.*clock+seed),.135*cos(clock*2.7+seed));
        if(info.x==9.)p=guard?position:vec3(0.);
        vec3 world=place.xyz+spin(orient,p)*place.w;
        shadeBee(spin(orient,normal),normalize(cameraPosition-world),seed,tone.y,action.w,wave);
        vec2 delta=place.xy-pool.xy;
        float diffuse=mix(1.,.17+.87*exp(-dot(delta,delta)*.046),pool.z);
        pigment*=diffuse;lighting.x*=diffuse;lighting.z=diffuse;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:h6});film=new ml({uniforms:this.mat.uniforms,vertexShader:this.mat.vertexShader,fragmentShader:h6,transparent:!0,depthWrite:!1,side:2});sets;inv=new bn;orientation=new bn;right=new H;bark=new _6;local=new H;core=_3(new ol(1,24,16),new ml({uniforms:{heat:{value:0},clock:this.clock},vertexShader:`varying vec3 v;void main(){v=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float clock,heat;varying vec3 v;
      void main(){
        float glow=.81+.11*sin(4.*v.x+3.*v.y+clock*2.)+.08*cos(v.z*5.-clock*3.);
        vec3 c=mix(vec3(.19,.042,.008),vec3(1.64,.72,.132),heat*heat);
        gl_FragColor=vec4(c*glow,1.);
      ${h3}`}));constructor(e=512,t=10){this.cap=e,this.nearLimit=t,this.sets=[1,2,3].map(t=>function(e,t,n,r){let i=p6(e,!0),a=v3(4,t),o=v3(4,t),s=v3(4,t),c=v3(3,t);i.setAttribute(`place`,a.attr),i.setAttribute(`orient`,o.attr),i.setAttribute(`action`,s.attr),i.setAttribute(`tone`,c.attr),i.instanceCount=0;let l=_3(i,n),u=_3(g6(i),r);return u.geometry.instanceCount=0,{p:a,q:o,action:s,tone:c,obj:l,wings:u,n:0,flush(){let e=i.instanceCount=this.n;u.geometry.instanceCount=e,u.visible=l.visible=e>0,a.send(e),o.send(e),s.send(e),c.send(e),this.n=0}}}(t,e,this.mat,this.film)),this.mat.addEventListener(`dispose`,()=>this.tex.tex.dispose());for(let e of this.sets)this.group.add(e.obj,e.wings),e.obj.onBeforeRender=e.wings.onBeforeRender=(e,t)=>{let n=t.userData.hivePlayer;this.mat.uniforms.pool.value.set(n?.x??0,n?.y??0,+!!n)};this.core.visible=!1,this.group.add(this.core)}update(e,t,n){let r=Math.min(e.n,this.cap,e.cap),i=e.pos,a=e.quat;this.clock.value=n,this.inv.copy(t.quaternion).invert(),this.right.set(1,0,0).applyQuaternion(t.quaternion);let o=t.projectionMatrix.elements,s=.5*(typeof innerHeight==`number`?innerHeight:412)*o[5],c=0,l=0,u=this.core.position.set(0,0,0);if(r===200)for(let t=0;t<r;t++)e.wing[t]<.04&&(u.add(this.local.fromArray(i,3*t)),c++,l+=e.heat[t]);this.core.visible=c>=100,this.core.visible&&(u.multiplyScalar(1/c),this.core.scale.setScalar(3.39*yn.smoothstep(c,99,185)),this.core.material.uniforms.heat.value=l/c);for(let n=0;n<r;n++){let c=n*3,l=n*4,d=e.seed[n]*47+n*7.112,f=r===165&&(e.wing[n]<.99||e.waggle[n]>0),p=this.core.visible&&e.wing[n]<.04,m=this.orientation.fromArray(a,l),h=this.local.fromArray(i,c);f&&(h.z=this.bark.fit(this.group,n,h.x,h.y,h.z,m)),p&&h.lerp(u,n&1?.119:.054);let g=h.x,_=h.y,v=h.z;h.sub(t.position).applyQuaternion(this.inv);let y=-h.z,b=yn.smoothstep(h.lengthSq(),1.6**2,2.35**2);if(!b)continue;let x=(e.scale[n]||1)*(1+.063*Math.sin(d))*(p?1.19:1)*b,S=1.42*x;if(y<=.12||Math.abs(h.x)>y/o[0]+S||Math.abs(h.y)>y/o[5]+S)continue;let C=1.5*x*s/y,w=(1-b)*(h.x<0?-2.65:2.65),T=this.sets[C>70&&this.sets[2].n<this.nearLimit?2:+(C>28)],E=T.n++;T.p.attr.setXYZW(E,g+w*this.right.x,_+w*this.right.y,v+w*this.right.z,x),T.q.attr.setXYZW(E,m.x,m.y,m.z,m.w),T.action.attr.setXYZW(E,e.wing[n],e.stride[n],e.waggle[n],e.pollen[n]),T.tone.attr.setXYZ(E,d,e.heat[n],f?-1:p?1+(n&1):0)}for(let e of this.sets)e.flush()}hidden(){return this.group.children}dispose(){this.mat.dispose(),this.film.dispose(),this.core.geometry.dispose(),this.core.material.dispose();for(let e of this.sets)e.obj.geometry.dispose(),e.wings.geometry.dispose()}},y6=128,b6=`
  vec3 dropAt(float v,float a,float offset){
    float r=(2.34+3.55*sin(3.14159*pow(v,.71)))*sqrt(max(0.,1.-v));
    r*=1.+.046*sin(a*3.+v*6.)+.033*cos(5.*a-v*11.);
    return vec3(1.12*v*v,.82-16.48*v,.42*sin(v*5.))+vec3(cos(a),0.,sin(a))*max(0.,r+offset);
  }`,x6=class{group=new gi;wing=g3(`wing`);path=new Float32Array(512);tex=new Cs(this.path,y6,1,ne,T);u={vein:this.wing.map,clock:{value:0},baseIndex:{value:40},route:{value:this.tex},origin:{value:X()},hang:{value:X()},travel:{value:new ur},shape:{value:new ur},migration:{value:0}};core=function(e){return _3(new ol(1,24,20),new ml({uniforms:{hang:e,amount:{value:0}},side:2,vertexShader:`uniform vec3 hang;uniform float amount;varying float light;
      ${b6}
      void main(){
        float v=1.-uv.y;
        vec3 p=dropAt(v,uv.x*6.283185,-.59);
        if(v<.001||v>.999)p.xz=vec2(v*1.12,.42*sin(v*5.));
        light=.65+.28*sin(uv.x*25.+v*14.)+.19*cos(v*73.);
        gl_Position=projectionMatrix*viewMatrix*vec4(hang+p*amount,1.);
      }`,fragmentShader:`varying float light;void main(){gl_FragColor=vec4(vec3(.049,.021,.008)*light,1.);}`}))}(this.u.hang);mat=new ml({side:2,uniforms:this.u,fragmentShader:h6,vertexShader:`${m6}
    uniform sampler2D route;
    uniform float baseIndex,migration;
    uniform vec3 origin,hang;
    uniform vec4 travel,shape;
    float random1(float x){return fract(sin(mod(x,731.47)*12.9898)*43758.5453);}
    vec3 pathAt(float d){
      float j=clamp(d*shape.w,0.,126.9999);
      int i=int(j);
      return mix(texelFetch(route,ivec2(i,0),0).xyz,texelFetch(route,ivec2(i+1,0),0).xyz,fract(j));
    }
    ${b6}
    void main(){
      float id=float(gl_InstanceID)+baseIndex;
      float seed=random1(id+.1)*6.283,r=random1(id+138.3),w=random1(id+23.4);
      float born=.965*random1(id+58.16);
      float age=max(0.,travel.w-born);
      float pour=smoothstep(0.,.032,age);
      float gather=smoothstep(.27*r,.73+.27*r,shape.x);
      float lane=random1(id+117.8);
      // 模擬端的遷徙曲線已經往視線前方延伸，取整段，避免夾到前端擠成一點。
      float d=travel.x+travel.y*mix(.44-1.68*lane,-1.32*lane,migration);
      float endD=127./shape.w;
      d=clamp(d,.0,endD);
      vec3 line=pathAt(d),f=pathAt(max(d,0.)+1.)-pathAt(max(d,0.)-1.);
      f=normalize(f+vec3(.0001,0.,-.001));
      vec3 right=normalize(cross(f,vec3(0.,1.,0.))),up=cross(right,f);
      float a=seed+clock*(.32+.43*r),stray=smoothstep(.91,1.,w);
      float radius=travel.z*(.08+.73*w+.71*stray)*(.8+.19*sin(.057*d+clock*.42));
      vec3 orbit=right*(radius*cos(a)+.26*travel.z*sin(.053*d)+.7*sin(3.*a))
        +up*(radius*.64*sin(a)+travel.z*.33*sin(.084*d+.7*clock)+.83*cos(2.7*a));
      vec3 flight=line+orbit+f*(.83*sin(a*4.)+2.*w);
      float launch=(1.-migration)*(1.-smoothstep(25.,82.,travel.x));
      if(launch>0.){
        // 單隻錯開出洞時間，喉部窄，越飛越快、越散。方向取發射曲線的切線。
        float depth=(8.+age*(28.+21.*r))*age+.42;
        float spread=w*(1.4+depth*.56);
        vec3 jet=vec3(cos(a)*spread,sin(a)*spread*.79+.15*depth,-depth);
        vec3 velocity=vec3(.56*w*cos(a),.44*w*sin(a)+.15,-1.);
        flight=mix(flight,origin+jet,launch);
        f=normalize(mix(f,normalize(velocity),launch));
        right=normalize(cross(f,vec3(0.,1.,0.)));up=cross(right,f);
      }
      float layer=mod(id,3.);
      vec3 world=flight,radial=vec3(0.,0.,1.);
      if(gather>0.){
        float v=.014+.983*pow(random1(id+47.4),1.34);
        float theta=seed+.027*sin(clock*1.34+12.*r);
        if(id<112.){
          layer=-.38;v=.032+.94*fract(id*.618034+.08*w);
          theta=1.57+1.59*(2.*r-1.)+.031*sin(clock*1.2+seed);
        }
        float loose=smoothstep(.93,1.,w);
        radial=vec3(cos(theta),0.,sin(theta));
        vec3 drop=hang+dropAt(v,theta,-.28*layer+.23*r+.36*loose+.053*sin(3.*clock+seed));
        drop.y+=.092*cos(clock*1.48+seed)-loose*.47;
        world=mix(flight,drop,gather);
      }
      // 遠級在接近鏡頭前先淡出，整隻共用中心距離，避免切碎翅膀。
      float range=distance(cameraPosition,world);
      float visible=baseIndex<.5?smoothstep(2.,5.,range):smoothstep(25.,38.,range);
      vec3 p=moveBee(position,seed,1.-gather,clock*w*(1.-.91*gather),.058+.052*sin(clock*3.+seed));
      if(info.x>1.5&&info.x<7.5)p.xz*=1.+gather*.26;
      float tilt=mix(.66*(lane-.5)+.23*sin(a*3.),1.46*(lane-.5)+.109*cos(clock*1.73+seed),gather);
      float roll=(1.-gather)*(.98*(random1(id+7.6)-.5)+.29*sin(2.*a+seed));
      mat2 bank=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
      mat2 yaw=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
      vec3 norm=normal;
      p.xy=bank*p.xy;norm.xy=bank*norm.xy;
      p.xz=yaw*p.xz;norm.xz=yaw*norm.xz;
      p.y+=gather*.05*sin(6.*clock+seed);
      mat3 fly=mat3(right,up,-f),cling=mat3(cross(vec3(0.,1.,0.),radial),radial,vec3(0.,-1.,0.));
      vec3 local=mix(fly*p,cling*p,gather);
      float farSun=migration*smoothstep(47.,139.,range);
      world+=local*visible*(.85+.25*r+.14*gather+.45*farSun)*max(pour,gather);
      vec3 view=normalize(cameraPosition-world);
      vec3 n=normalize(mix(fly*norm,cling*norm,gather)+.0001);
      shadeBee(n,view,seed,0.,0.,0.);
      pigment*=1.-.19*max(0.,layer)*gather;
      pigment+=vec3(1.14,.64,.14)*pow(1.-min(1.,abs(dot(view,n))),3.)*(.12+.29*shape.y);
      pigment+=vec3(1.73,.89,.21)*farSun*pow(max(0.,sin(clock*4.+seed*13.)),14.);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`});obj=_3(p6(0),this.mat);frontMat=new ml({side:2,defines:{SWARM_BANDS:1},uniforms:{...this.u,baseIndex:{value:0}},vertexShader:this.mat.vertexShader,fragmentShader:h6});front=_3(p6(`swarm`),this.frontMat);wingBatch(e,t){return _3(g6(e),new ml({uniforms:t.uniforms,vertexShader:t.vertexShader,fragmentShader:h6,side:2,transparent:!0,depthWrite:!1}))}farFilm=this.wingBatch(this.obj.geometry,this.mat);frontFilm=this.wingBatch(this.front.geometry,this.frontMat);farFaces=(this.obj.geometry.index.count+this.farFilm.geometry.index.count)/3;frontFaces=(this.front.geometry.index.count+this.frontFilm.geometry.index.count)/3;constructor(){this.group.add(this.obj,this.front,this.farFilm,this.frontFilm,this.core),this.group.visible=!1}update(e,t,n){if(this.group.visible=e.on&&e.count>0,!this.group.visible)return;let r=e.origin.distanceToSquared(e.hang)<576,i=r?yn.smoothstep(e.gather,0,.85):1,a=Math.min(32+Math.floor(688*i),e.count);this.core.visible=e.gather>.42,this.core.material.uniforms.amount.value=yn.smoothstep(e.gather,.42,.94);let o=this.core.visible?this.core.geometry.index.count/3:0,s=r?Math.min(e.count-a,Math.floor((8e4-o-a*this.frontFaces)/this.farFaces)):0;this.front.geometry.instanceCount=this.frontFilm.geometry.instanceCount=a,this.mat.uniforms.baseIndex.value=a,this.obj.geometry.instanceCount=this.farFilm.geometry.instanceCount=s,this.obj.visible=this.farFilm.visible=s>0;let c=e.path,l=this.u;l.clock.value=t,l.hang.value.copy(e.hang),l.origin.value.copy(e.origin),l.travel.value.set(e.head,e.length,e.spread,e.pour);let u=0;for(let e=1;e<c.length;e++)u+=c[e-1].distanceTo(c[e]);l.migration.value=+r;let d=1,f=0,p=!1;for(let t=0;t<y6;t++){let n=t*u/127;for(;d<c.length-1&&f+c[d-1].distanceTo(c[d])<n;)f+=c[d-1].distanceTo(c[d]),d++;let r=c[d-1]??e.origin,i=c[d]??r,a=(n-f)/(r.distanceTo(i)||1);for(let e=0;e<3;e++){let n=Math.fround(r.getComponent(e)*(1-a)+i.getComponent(e)*a);this.path[t*4+e]!==n&&(this.path[t*4+e]=n,p=!0)}}(p||!this.tex.version)&&(this.tex.needsUpdate=!0),l.shape.value.set(e.gather,Math.min(1,n.position.distanceTo(e.hang)/72),e.count,127/(u||1))}hidden(){return[this.group,...this.group.children]}dispose(){this.core.geometry.dispose(),this.core.material.dispose(),this.wing.tex.dispose();for(let e of[this.farFilm,this.frontFilm])e.geometry.dispose(),e.material.dispose();this.tex.dispose(),this.obj.geometry.dispose(),this.front.geometry.dispose(),this.mat.dispose(),this.frontMat.dispose()}},S6=X(.54,.73,-.45).normalize();function C6(){return{p:X(),q:new bn,v:X(),mode:`fly`,wing:1,pollen:0,basket:0,nectar:0,stride:0,waggle:0,t:0}}function w6(){return _3(new al(4.5,4.5),new ml({uniforms:{strength:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 v; void main(){v=uv-.5;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
      p.xy+=position.xy*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform float strength;varying vec2 v;void main(){float r=dot(v,v);
      gl_FragColor=vec4(1.24,.68,.094,strength*.38*exp(-17.*r)*(1.-smoothstep(.12,.25,r)));
    ${h3}`}))}var T6=class{rig=new f6(`queen`);b=C6();wall=new bn().setFromAxisAngle(X(1,0,0),Math.PI/2);halo=w6();group=this.rig.group;constructor(){this.halo.material.uniforms.strength.value=.25,this.group.add(this.halo),this.group.visible=!1}update(e,t,n=S6){if(this.group.visible=e.on,!e.on)return;let r=this.b;r.p.copy(e.p),r.q.copy(e.q);let i=e.p.z===0&&e.p.y>0&&e.p.y<10;r.mode=i?`rest`:`fly`,r.wing=+!i,i&&Math.abs(e.q.w)>.999&&r.q.copy(this.wall),i||(r.p.y+=.047*Math.sin(5.1*t)),r.t=t,this.rig.update(r,1/60,t,n),this.halo.scale.setScalar(.51+.024*Math.sin(3.2*t))}hidden(){return[this.group]}dispose(){this.rig.dispose()}},E6=class{rig=new f6(`hornet`);b=C6();group=this.rig.group;stars=new gi;previous=X();recoil=0;last=-1;constructor(){for(let e=0;e<5;e++){let t=e*p3/5,n=w6();n.scale.setScalar(.13),n.position.set(.37*Math.sin(t),.39+.063*Math.cos(t),.34*Math.cos(t)-.5),this.stars.add(n)}this.group.add(this.stars),this.group.visible=!1}update(e,t,n=S6){if(this.group.visible=e.on&&e.mode!==`gone`,!this.group.visible){this.last=-1,this.recoil=0;return}let r=this.b,i=e.mode===`dizzy`,a=e.mode===`balled`,o=e.mode===`chase`;r.p.copy(e.p),r.q.copy(e.q),r.t=e.t;let s=t-this.last,c=this.last>=0&&s>0&&s<.2?this.previous.subVectors(e.p,this.previous).dot(r.v.set(0,0,1).applyQuaternion(e.q))/s:0;if(r.v.set(0,0,0),this.previous.copy(e.p),this.last=t,this.recoil=e.mode===`hover`&&s>=0&&s<.2?Math.max(this.recoil*Math.exp(-4*s),yn.smoothstep(c,3,8)):0,r.waggle=+!!a,r.wing=a?.38:i?.65:1,r.p.y+=i?.52*Math.sin(9*t):a?.12*Math.cos(46*t):.14*Math.sin(4*t),this.rig.fever.value=e.heat*.23,this.rig.update(r,1/60,t,n),this.group.rotateX(o?-.28:a?.35*Math.cos(t*41):.079*Math.sin(t*4)+.61*this.recoil),e.mode===`hover`&&this.group.rotateY(.085*Math.sin(t*3.1)),a){let n=Math.sin(t*3.6);this.group.translateZ((n<0?2.47:2.09)*n**5*yn.smoothstep(e.t,.96,1.6))}this.group.rotateZ(i?.83*Math.sin(6*t):a?.48*Math.sin(38*t):.05*Math.cos(4*t)),this.stars.visible=i,this.stars.rotation.y=7*t}hidden(){return[this.group,this.stars]}dispose(){this.rig.dispose()}},eb=288,tb=`
attribute vec4 seed;
uniform float clock, flight, inside;
uniform vec3 eye, sun;
uniform vec3 source, destination;
uniform float breeze;
varying vec2 tangent2D;
varying vec4 tint;
varying float kind;
float hash(float x){return fract(sin(x*63.17)*4375.83);}
void main(){
  float i=float(gl_VertexID)+1., r=seed.z, age=clock-seed.x;
  vec3 p=position;
  kind=seed.y;
  float a=1., size=.15;
  vec3 col=vec3(1.8,.84,.06);
  tangent2D=vec2(1.,0.);
  if(i>288. && breeze>0.){
    // 搧風時以原有微塵排出七股流線，沿巢脾展開，前端比尾端亮。
    float j=i-289.,lane=floor(j/16.),tail=mod(j,16.)/16.;
    float t=fract(clock*(.92+.047*lane)+lane*.381-tail*.53);
    vec3 dir=destination-source;
    vec2 side=vec2(-dir.y,dir.x)/max(.001,length(dir.xy));
    p=mix(source,destination,t);
    p.xy+=side*((lane-3.)*(.136+.19*t)+.083*sin(9.*t+lane-clock*3.));
    p.z+=.32+.14*sin(t*3.14159);
    vec2 axis=(mat3(viewMatrix)*dir).xy;
    tangent2D=vec2(axis.x,-axis.y)/max(.001,length(axis));
    kind=5.;
    size=clamp(length(dir)*.067,.19,.46);
    a=breeze*(1.-.77*tail)*smoothstep(0.,.15,t)*(1.-smoothstep(.72,1.,t));
    col=vec3(.44,1.08,1.62);
  }else if(i>288.){
    r=hash(i);
    float span=mix(37.,18.,inside);
    vec3 u=vec3(r,hash(i+54.),hash(i+137.))*span;
    u+=vec3(sin(clock*.57+i)+clock*.54,cos(i+clock*.42)-clock*.26,clock*.1);
    vec3 off=mod(u-eye+span*.5,span)-span*.5;
    p=eye+off;
    size=.032+r*r*.11;
    a=(1.-smoothstep(.32,.50,length(off)/span))*smoothstep(.8,3.,length(off))*flight*(.18+.54*r);
    col=vec3(1.4,1.03,.43)*(1.+2.8*pow(max(0.,dot(normalize(off),sun)),5.));
  }else{
    float life=seed.w;
    if(age<0. || age>=life){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    float q=age/life, b=r*194., h=hash(i+r);
    vec3 v=vec3(cos(b),h*1.7+.28,sin(b));
    float speed=kind==2.?9.:kind==1.?3.:4.7;
    p+=v*(.45+h)*speed*age/(1.+age*2.);
    p.y-=age*age*(kind==2.?13.:kind==1.?6.:1.8);
    size=.09+.16*h;
    a=1.-smoothstep(.42,1.,q);
    if(kind==0.){
      p.x+=sin(age*3.+i)*age*.5;
      col*=1.25+2.*max(0.,dot(normalize(p-eye),sun));
    }else if(kind==1.){ col=vec3(2.4,.72,.055); size*=1.65; }
    else if(kind==2.){ col=vec3(.65,1.5,2.1); }
    else if(kind==3.){ col=vec3(.46,1.27,1.65);p+=breeze>0.?(destination-source)*q:vec3(q*2.,0.,0.);size*=1.8; }
    else if(kind==4.){ size*=2.4;col=vec3(3.,2.,.47); }
  }
  vec4 mv=viewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(size*projectionMatrix[1][1]*340./max(.1,-mv.z),1.,50.);
  tint=vec4(col,a);
}`,nb=`
varying vec2 tangent2D;
varying vec4 tint;
varying float kind;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  if(kind==5.){
    float width=abs(dot(p,vec2(-tangent2D.y,tangent2D.x)));
    gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.02,.21,width))*(1.-smoothstep(.29,.97,length(p))));
    return;
  }
  float d=dot(p,p);
  float a=(1.-smoothstep(.03,.28,d))*.77+.23*(1.-smoothstep(.1,1.,d));
  if(kind==4.) a+=exp(-abs(p.x*p.y)*49.)*(1.-smoothstep(.1,1.,d));
  if(kind==3.) a*=exp(-abs(p.y)*7.);
  if(kind==1. || kind==2.) a+=.7*exp(-45.*dot(p+.26,p+.26));
  gl_FragColor=vec4(tint.rgb,tint.a*a);
}`,rb={pollen:0,collect:0,land:0,takeoff:0,full:4,unload:1,cellfill:1,cap:1,drop:2,splash:2,waggle:3,fanstart:3,cool:3,beat:4,perfect:4,recruit:4,join:4,ballbeat:4,hatch:4,win:4,step:4,star:4,arrive:4,bump:0,greet:4},ib=class{pos=new io(new Float32Array(1200),3).setUsage(en);seed=new io(new Float32Array(1600),4).setUsage(en);u={clock:{value:0},flight:{value:0},inside:{value:0},eye:{value:new H},sun:{value:new H},source:{value:new H},destination:{value:new H},breeze:{value:0}};rnd=x_(718);head=0;group;constructor(){let e=new xo().setAttribute(`position`,this.pos).setAttribute(`seed`,this.seed);this.group=new hc(e,new ml({uniforms:this.u,vertexShader:tb,fragmentShader:nb,transparent:!0,depthWrite:!1,blending:2})),this.group.frustumCulled=!1}emit(e,t,n=1){let r=rb[e];if(r===void 0)return;let i=Math.min(60,Math.ceil((e===`collect`?38:r===0?11:r===4?18:8)*Math.max(.35,n))),a=this.head;for(let e=0;e<i;e++){let e=this.head;this.head=(e+1)%eb,this.pos.setXYZ(e,t.x,t.y,t.z),this.seed.setXYZW(e,this.u.clock.value,r,this.rnd(),(.68+this.rnd()*.52)*(r===0?1.6:r===2?.48:.75))}let o=Math.min(i,eb-a);this.range(a,o),o<i&&this.range(0,i-o)}range(e,t){this.pos.addUpdateRange(e*3,t*3),this.seed.addUpdateRange(e*4,t*4),this.pos.needsUpdate=this.seed.needsUpdate=!0}update(e,t,n){let r=this.u;r.clock.value+=e,r.eye.value.copy(n.position),r.flight.value=(t.bee.mode===`fly`?1:.43)*(1-.92*t.weather.rain),r.inside.value=+(t.place===`hive`);let i=t.airflow;r.breeze.value=r.inside.value&&i.on?i.k:0,r.breeze.value&&(r.source.value.copy(i.from),r.destination.value.copy(i.to)),r.sun.value.set(Math.sin(t.weather.sun),Math.tan(d4(t.weather.day)),-Math.cos(t.weather.sun)).normalize()}},ab=0xffcd54,ob=new H(0,0,1),sb={transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0},cb=class{p=new io(new Float32Array(384),3).setUsage(en);d=new io(new Float32Array(512),4).setUsage(en);u={clock:{value:0},nearEnd:{value:1},hue:{value:new W(ab)},span:{value:1}};mesh;constructor(){let e=new xo().setAttribute(`position`,this.p).setAttribute(`tangentD`,this.d),t=[];for(let e=0;e<126;e+=2)t.push(e,e+1,e+2,e+1,e+3,e+2);e.setIndex(t);let n=new ml({...sb,uniforms:this.u,vertexShader:`
      attribute vec4 tangentD;
      varying vec2 st;
      uniform float nearEnd;
      void main(){
        vec4 p=viewMatrix*vec4(position,1.);
        vec3 v=mat3(viewMatrix)*tangentD.xyz;
        vec3 side=cross(p.xyz,v);
        st=vec2(float(gl_VertexID%2)*2.-1.,tangentD.w);
        p.xyz+=side/max(.00001,length(side))*st.x*(.24*nearEnd+min(1.2,length(p.xyz)*.009));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 st;
      uniform float clock,nearEnd,span;
      uniform vec3 hue;
      float fleck(vec2 q,float id){
        float x=fract(sin(floor(q.y)*47.3+id)*945.4);
        vec2 xy=vec2(q.x+(x-.5)*1.2,(fract(q.y)-.5)*4.);
        return exp(-dot(xy,xy)*(18.+x*38.))*(1.+x);
      }
      void main(){
        float u=st.y/nearEnd, v=u-clock*3.8;
        float particles=fleck(vec2(st.x,v*.68),2.)+fleck(vec2(st.x,v*.44+2.),8.);
        float a=smoothstep(.32,1.95,u)*(1.-smoothstep(.84,1.,abs(st.x)));
        a*=1.-.55*smoothstep(.96,1.,st.y/span);
        float haze=exp(-st.x*st.x*5.)*(.112+.057*cos(v*2.2));
        gl_FragColor=vec4(hue*1.9,a*(haze+particles));
      }`});this.mesh=new xs(e,n),this.mesh.frustumCulled=!1,this.mesh.visible=!1}update(e,t,n=1,r=ab){let i=Math.min(64,e.n),a=e.pts;if(this.mesh.visible=i>1,i<2)return;this.u.clock.value=t,this.u.nearEnd.value=Math.max(.18,n),this.u.hue.value.set(r);let o=0;for(let e=0;e<i;e++){let t=3*e,n=Math.max(0,t-3),r=Math.min((i-1)*3,t+3);o+=Math.hypot(a[t]-a[n],a[t+1]-a[n+1],a[t+2]-a[n+2]);for(let i=e*2;i<e*2+2;i++)this.p.setXYZ(i,a[t],a[t+1],a[t+2]),this.d.setXYZW(i,a[r]-a[n],a[r+1]-a[n+1],a[r+2]-a[n+2],o)}this.u.span.value=Math.max(.01,o);for(let e of[this.p,this.d])e.clearUpdateRanges(),e.addUpdateRange(0,2*i*e.itemSize),e.needsUpdate=!0;this.mesh.geometry.setDrawRange(0,(i-1)*6)}},lb=new WeakMap,ub=class{u={clock:{value:0},opacity:{value:1},hue:{value:new W(ab)}};mesh=new xs(new al(2.6,2.6),new ml({...sb,uniforms:this.u,vertexShader:`varying vec2 p;
      void main(){p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;
      uniform vec3 hue;
      uniform float clock,opacity;
      void main(){
        float radius=length(p);
        if(radius<.76||radius>1.)discard;
        float angle=atan(p.y,p.x);
        float band=angle*10.185916+clock*.92;
        float seed=fract(sin(floor(band)*41.13)*4731.31);
        float d=radius-.88-.034*sin(5.*angle+clock)-.062*(seed-.5);
        vec2 q=vec2((fract(band)-.5)*.086,d);
        float fleck=exp(-dot(q,q)*(1800.+2600.*seed));
        float halo=.093*exp(-d*d*380.);
        gl_FragColor=vec4(hue*1.52,opacity*(halo+fleck*(.34+.48*seed)));
      }`}));constructor(){this.mesh.visible=!1}update(e,t,n,r,i=ab){let a=lb.get(e),o=a?.target,s=1;if(a&&o?.p===e&&a.place===`meadow`&&(s=yn.smoothstep(a.bee.p.distanceTo(e),o.r,o.r*1.53),o.icon===`flower`||o.icon===`sunflower`||o.icon===`foxglove`))for(let r of a.flowers){let i=r.p.distanceTo(e);if(!(i>r.r)){t=r.n,n=Math.min(n,Math.max(.12,r.r-i));break}}this.u.opacity.value=s,this.mesh.visible=s>0,this.mesh.position.copy(e).addScaledVector(t,.06+n*.045),this.mesh.quaternion.setFromUnitVectors(ob,t),this.mesh.scale.setScalar(n),this.u.clock.value=r,this.u.hue.value.set(i)}},Z=Math.PI*2,db=new H(0,1,0),Q=new H,fb=new hr,pb=new bn,mb=new H,hb=class{xyz=[];uv=[];part=[];index=[];grid(e,t,n,r){let i=new H,a=new V;for(let o=0;o<=t;o++)for(let s=0;s<=e;s++){let c=s/e,l=o/t;a.set(c,l),r(c,l,i,a);let u=this.part.length;this.xyz.push(i.x,i.y,i.z),this.uv.push(a.x,a.y),this.part.push(n),s&&o&&this.index.push(u-e-2,u-e-1,u,u-e-2,u,u-1)}}tube(e,t,n,r,i,a=7,o=1,s=0){let c=t.clone().sub(e).normalize(),l=new H().crossVectors(c,Math.abs(c.y)>.96?new H(1,0,0):db).normalize(),u=c.clone().cross(l);this.grid(a,o,i,(i,a,o)=>{let c=n+(r-n)*a;o.lerpVectors(e,t,a).addScaledVector(l,c*Math.cos(Z*i)+s*Math.sin(a*Math.PI)).addScaledVector(u,c*Math.sin(Z*i))})}geometry(){let e=new xo().setIndex(this.index);return e.setAttribute(`position`,new co(this.xyz,3)),e.setAttribute(`uv`,new co(this.uv,2)),e.setAttribute(`part`,new co(this.part,1)),e.computeVertexNormals(),e.computeBoundingSphere(),e}},gb=new WeakMap;function _b(e,t){let n=gb.get(e);n.first=Math.min(n.first,t),n.last=t}function vb(e,t,n,r,i=!1){let a=new ac(e,t,n);a.count=0,a.castShadow=i,a.receiveShadow=i,a.frustumCulled=!1,a.setColorAt(0,new W(1,1,1)),a.instanceMatrix.setUsage(en),a.instanceColor.setUsage(en);for(let e of[a.instanceMatrix,a.instanceColor])gb.set(e,{first:n,last:-1});return r.add(a),a}function yb(e,t,n,r,i){let a=e.count++,o=e.instanceMatrix,s=e.instanceColor;for(let n=0;n<16;n++)if(o.array[16*a+n]!==Math.fround(t.elements[n])){e.setMatrixAt(a,t),_b(o,a);break}(s.getX(a)!==Math.fround(n)||s.getY(a)!==Math.fround(r)||s.getZ(a)!==Math.fround(i))&&(s.setXYZ(a,n,r,i),_b(s,a))}function bb(e){if(e.visible=e.count>0,e.visible)for(let t of[e.instanceMatrix,e.instanceColor]){let n=gb.get(t),r=Math.min(e.count,n.last+1);r>n.first&&xb(t,r-n.first,n.first),n.first=t.count,n.last=-1}}function xb(e,t,n=0){t&&(e.clearUpdateRanges(),e.addUpdateRange(n*e.itemSize,t*e.itemSize),e.needsUpdate=!0)}var Sb=[`soil`,`moss`,`leaf`,`bark`,`soil_n`,`moss_n`,`leaf_n`,`bark_n`],Cb=[`daisy`,`poppy`,`sunflower`,`foxglove`,`disc`,`daisy_n`,`poppy_n`,`sunflower_n`,`foxglove_n`,`disc_n`];function wb(e,t){var n;let r=new Uint8Array(t*t*4*e.length),i=new pr(r,t,t,e.length);return i.generateMipmaps=!0,{slot:{value:(n=i,n.colorSpace=``,n.wrapS=n.wrapT=u,n.minFilter=v,n.magFilter=g,n.anisotropy=2,n.needsUpdate=!0,n)},ready:async function(){if(typeof document>`u`)return;let n=document.createElement(`canvas`);n.width=n.height=t;let a=n.getContext(`2d`,{willReadFrequently:!0});a.setTransform(1,0,0,-1,0,t),await Promise.all(e.map(async(e,n)=>{let i=new Image;i.src=`./tex/`+e+`.webp`;try{await i.decode(),a.drawImage(i,0,0,t,t)}catch{a.fillStyle=e.endsWith(`_n`)?`#8080ff`:`#bfad83`,a.fillRect(0,0,t,t)}r.set(a.getImageData(0,0,t,t).data,n*t*t*4)})),i.needsUpdate=!0}()}}var Tb=`
  uniform float clock,storm,wind,rain,dusk;
  uniform vec3 sunDir,player;
  varying vec3 worldP,detail,meta;
`,Eb=`
  uniform highp sampler2DArray terrainMap,petalMap;
  vec3 earth(vec2 uv,float layer){ vec3 c=texture(terrainMap,vec3(uv,layer)).rgb; return c*c; }
  vec3 relief(vec2 uv,float layer){return texture(terrainMap,vec3(uv,layer+4.)).xyz*2.-1.;}
  vec3 flowers(vec2 uv,float layer){ vec3 c=texture(petalMap,vec3(uv,layer)).rgb;return c*c; }
  float shadowWave(vec2 p){
    p=p*.005+vec2(clock*.17,-clock*.066);
    return smoothstep(-.8,.68,sin(p.x+sin(p.y*.8))+sin(p.y+sin(p.x*1.83)));
  }
`,e8=`
  float species=meta.x, honey=meta.y, age=meta.z;
  vec2 flowerUv=clamp(st,.002,.998);
  if(code<.5){
    base=flowers(flowerUv,species);
    bump=texture(petalMap,vec3(flowerUv,species+5.)).xyz*2.-1.;
    float ridge=sin(85.*st.x+3.*sin(4.*st.y+age*4.));
    base*=mix(vec3(1.),vec3(1.02,.83,.55),age*age*smoothstep(.6,1.,st.y)*.54);
    base*=.97+.03*ridge;
    float x=st.x-.5;
    float lines=exp(-150.*x*x)+.44*exp(-950.*pow(abs(abs(x)-.15-.035*sin(st.y*4.)),2.));
    float inward=.58+.42*cos(st.y*14.+clock*2.9+age);
    float tip=1.-smoothstep(.47,1.,st.y);
    emission=honey*tip*(.14+.68*lines*inward)*vec3(1.,.57,.13);
    base*=.61+.39*smoothstep(.0,.42,st.y);
    trans=.74;
    if(species>2.5){
      // 鐘內的白喉只留在下唇；斑點和透光都沿用原圖色素，避免加白洗掉深斑。
      float throat=1.-smoothstep(.09,.24,abs(x));
      base*=mix(vec3(.78,.075,.84),vec3(.94,.44,.68),throat);
      base.b=max(base.b,base.r*.34);
      base=mix(vec3(dot(base,vec3(.36,.5,.14))),base,.74)*(.62+.3*st.y);
      emission=base*(vec3(.14,.04,.21)+honey*tip*lines*inward*vec3(.47,.21,.34));
      trans=.62;
    }
  }else if(code<1.5){
    base=flowers(flowerUv,4.);
    bump=texture(petalMap,vec3(flowerUv,9.)).xyz*2.-1.;
    if(species<.5) base=base*vec3(1.6,1.65,.5)+vec3(.36,.14,.004);
    emission=honey*vec3(.47,.205,.012)*(1.-smoothstep(.18,.53,length(st-.5)));
  }else if(code<2.5){
    base=mix(vec3(.095,.033,.009),vec3(1.,.46,.02),st.y)*(.66+.34*meta.z);
    emission=honey*vec3(.22,.105,.007);
  }else if(code<3.5) base=vec3(.027,.007,.023)*(.45+.55*st.y);
  else if(code<4.5) base=vec3(.21,.29,.053)*(.7+.3*cos(75.4*st.x));
  else if(code<5.5){base=vec3(.93,.75,.72);trans=.72;}
  else {base=vec3(.084,.19,.014);trans=.32;}
`,t8=`
  if(code<.5){
    vec2 uv=worldP.xz*.029;
    float m=smoothstep(-.5,.48,sin(uv.x*.51+sin(uv.y))+cos(uv.y*.78+uv.x*.3)+.55*sin(uv.x*2.2-uv.y));
    float fleck=earth(uv*.34+uv.yx*.16,1.).g;
    float mottling=.5+.25*sin(worldP.x*.017+sin(worldP.z*.009))+.25*cos(worldP.z*.027+worldP.x*.011);
    vec3 turf=mix(vec3(.049,.115,.022),vec3(.168,.266,.037),mottling)*(.68+fleck*1.38);
    base=mix(earth(uv,0.)*vec3(.62,.79,.43),turf,.74+.26*m);
    base*=mix(vec3(1.),vec3(1.54,.91,.52),dusk);
    bump=mix(relief(uv,0.),relief(uv*.8,1.),m);
    base*=.47+.53*smoothstep(30.,120.,length(worldP.xz));
    // 低角度日照時地表也反射草梢的散射光，銜接稀疏草卡與遠處坡面。
    emission=base*(.29+.72*dusk+.18*storm)*(.76+.24*m);
  }else if(code<1.5){
    float rib=exp(-abs(st.x-.5)*62.);
    // 共用素材是褐色的落葉，保留明暗與脈紋，將 UV 限在葉緣內。
    vec2 leafUV=vec2(.5+(st.x-.5)*(.28+.58*sin(3.14159*st.y)),.17+.66*st.y);
    float veins=earth(leafUV,2.).r;
    base=vec3(.21,.5,.044)*veins+vec3(.044,.079,.008)*rib;
    bump=relief(leafUV,2.);
    trans=.47;
  }else if(code<2.5){
    base=mix(vec3(.045,.114,.008),vec3(.24,.35,.052),.5+.4*sin(st.x*42.));
    emission+=vec3(.26,.22,.073)*pow(1.-abs(dot(N,V)),4.)*(.45+.55*sin(190.*st.y));
    trans=.31;
  }else if(code<3.5){
    float rib=exp(-abs(st.x-.5)*29.);
    base=mix(vec3(.024,.062,.006),vec3(.215,.39,.036),st.y)*(.68+.51*meta.y);
    base+=vec3(.09,.125,.016)*rib;
    base*=mix(vec3(1.),vec3(1.42,.91,.54),meta.z);
    trans=.64;
  }else if(code<4.5){
    vec2 uv=st;
    float growth=.5+.28*sin(9.*uv.x+uv.y)+.22*sin(5.3*uv.y-uv.x);
    float m=(1.-smoothstep(14.,89.+71.*growth,worldP.y))*smoothstep(.08,.4,earth(uv*.62,1.).g)*growth;
    base=mix(earth(uv,3.),earth(uv*.62,1.),m);
    bump=mix(relief(uv,3.),relief(uv*.62,1.),m)*1.6;
    vec3 delta=worldP-(worldP.z< -1350.?vec3(120.,150.,-2702.):vec3(0.,120.,-38.));
    float depth=delta.z*(worldP.z< -1350.?-1.:1.);
    if(length(vViewPosition)<58.){
      float nearBark=1.-smoothstep(22.,58.,length(vViewPosition));
      vec2 grain=uv*5.7;
      base*=mix(1.,.78+earth(grain,3.).r*1.53,nearBark);
      bump+=relief(grain,3.)*(.86*nearBark);
    }
    float lip=length(delta.xy*vec2(1.,.54));
    float wall=(1.-smoothstep(6.,9.,lip))*smoothstep(0.,6.,depth);
    base*=1.-wall*.96;
    emission+=vec3(.32,.075,.006)*wall*smoothstep(5.,19.,depth)*(.45+.55*base.r);
    // 著陸處以木台表面座標取紋理，避免原本垂直樹皮拉成長條。
    if(delta.y< -4. && delta.y> -13. && depth<0. && lip<10.){
      float worn=(1.-smoothstep(2.4,5.9,abs(delta.x)))*smoothstep(1.,4.,-depth)*smoothstep(.12,.71,N.y*viewMatrix[1].y+N.x*viewMatrix[1].x+N.z*viewMatrix[1].z);
      vec2 wood=vec2(delta.x*.112,depth*.054);
      float rings=.5+.5*sin(19.*wood.x+sin(wood.y*17.)+.4*sin(delta.x*12.));
      base=mix(base,mix(vec3(.17,.122,.082),vec3(.33,.215,.12),earth(wood*2.3,3.).g)*(.5+.22*rings+1.25*earth(wood*3.1,3.).r),worn);
      bump=mix(bump,1.5*relief(wood*3.1,3.),worn);
      emission+=vec3(.12,.042,.006)*worn*smoothstep(-8.,0.,depth);
    }
  }else if(code<5.5){
    vec2 uv=vec2(st.x*2.6,1.35*st.y+.05*sin(st.x*29.));
    float streak=earth(uv,3.).r;
    bump=relief(uv,3.)*.93;
    base=mix(vec3(.05,.021,.009),vec3(.26,.108,.034),smoothstep(.06,.6,streak));
    emission=vec3(.22,.066,.006)*streak*pow(max(0.,1.-st.y),1.5);
  }else if(code<6.5){
    base=vec3(.009,.003,.001);
    emission=vec3(.95,.3,.04)*pow(max(0.,1.-st.y),2.)*(.35+1.5*earth(vec2(st.x*2.1,st.y*1.7),3.).r);
  }else if(code<7.5){
    base=earth(st,0.)*1.48; bump=relief(st,0.);
  }else if(code<8.5){
    vec2 fallen=st*vec2(.58,.47)+vec2(.21,.24);
    base=earth(fallen,2.)*vec3(1.08,.93,.69); bump=relief(fallen,2.);
  }else{
    base=vec3(.61,.57,.24);
    emission=vec3(.46,.38,.15)*st.y;
    trans=.64;
  }
`;function n8(e,t=!1){let n=new gl({side:2,roughness:.81});return n.customProgramCacheKey=()=>t?`ray`:`oak`,n.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=Tb+`attribute float part;
`+n.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      detail=vec3(uv,part);
      meta=vec3(0.);
      #ifdef USE_INSTANCING
        meta=instanceColor;
        worldP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        ${t?``:`
          if(part==3.){
            vec2 root=instanceMatrix[3].xz;
            float dist=length(cameraPosition.xz-root);
            float fade=meta.x<.5?1.-smoothstep(51.,71.,dist):1.-smoothstep(114.,148.,dist);
            fade*=smoothstep(3.,12.,dist);
            fade*=1.-smoothstep(49.,81.,cameraPosition.y-instanceMatrix[3].y);
            transformed.y=(transformed.y+1.5)*fade*(1.-storm*.37)-1.5;
            transformed.xz*=fade;
            float wave=sin(dot(root,vec2(.039,.019))-clock*2.8+sin(root.y*.024-clock));
            transformed.x+=((.9+wind*1.8)*wave+storm*7.)*uv.y*uv.y*fade;
            transformed.z+=sin(clock*1.66+root.x*.13)*uv.y*.55*fade;
          }`}
        // 近到會切穿的葉片與花瓣向各自的根或花心收攏，避免透明網點。
        ${t?`
          if(part==0.){
            float gap=length(worldP-cameraPosition);
            transformed*=.24+.76*smoothstep(.58,2.35,gap);
          }`:`
          if(part==1. || part==3.){
            float gap=length(worldP-cameraPosition);
            transformed*=smoothstep(.65,3.6,gap);
          }`}
        worldP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      #else
        worldP=(modelMatrix*vec4(position,1.)).xyz;
      #endif
    `),n.fragmentShader=Tb+Eb+n.fragmentShader.replace(`#include <color_fragment>`,``).replace(`#include <normal_fragment_maps>`,`
        vec3 N=normalize(normal),V=normalize(vViewPosition),L=mat3(viewMatrix)*sunDir;
        vec3 base=vec3(1.),emission=vec3(0.),bump=vec3(0.);
        float trans=0.,code=detail.z;
        vec2 st=detail.xy;
        ${t?e8:t8}
        vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
        vec2 tx=dFdx(st),ty=dFdy(st);
        vec3 B=cross(dy,N),A=cross(N,dx);
        vec3 U=B*tx.x+A*ty.x,W=B*tx.y+A*ty.y;
        normal=normalize(N+.69*(U*bump.x+W*bump.y)*inversesqrt(max(1.e-12,max(dot(U,U),dot(W,W)))));
        float sunlit=max(0.,-dot(N,L))+.42*pow(max(0.,dot(-V,L)),4.);
        float shade=1.-storm*.28*shadowWave(worldP.xz);
        vec3 contact=(worldP-player)*vec3(1.8,2.4,1.8);
        shade*=1.-.41*exp(-dot(contact,contact));
        float under=1.-smoothstep(56.,290.,min(length(worldP.xz),length(worldP.xz-vec2(120.,-2750.))));
        vec2 leafShadow=worldP.xz*.086+worldP.y*.051+sin(clock*.71)*.23;
        shade*=1.-.32*under*smoothstep(-.7,.84,sin(leafShadow.x+cos(leafShadow.y))+cos(1.6*leafShadow.y));
        float rim=pow(clamp(1.-abs(dot(N,V)),0.,1.),2.);
        float through=pow(max(0.,dot(L,-V)),3.);
        float edge=${t?`(code<.5?smoothstep(.64,1.,max(st.y,2.*abs(st.x-.5))):0.)`:`(code==3.?st.y*st.y:0.)`};
        vec3 fringe=${t?`(meta.x>2.5?base*vec3(1.,.61,1.16):vec3(1.,.7,.26))`:`vec3(1.,.7,.26)`};
        emission+=fringe*edge*(.08+.62*through+.24*rim+.14*storm)*(.72+dusk);
        diffuseColor.rgb=base*shade*mix(vec3(.68,.93,.89),vec3(1.),smoothstep(-.38,.38,dot(N,L)));
        vec3 transmission=${t?`(meta.x>2.5?vec3(1.,.68,.98):vec3(1.,.89,.63))`:`vec3(1.,.89,.63)`};
        totalEmissiveRadiance+=emission+base*trans*(.23+sunlit*1.4)*shade*transmission;
        roughnessFactor=${t?`.74`:`(code>4.5 && code<5.5?.31+.37*abs(bump.x):.87)`}-rain*.22;
      `),t||(n.vertexShader=n.vertexShader.replace(`#include <fog_vertex>`,`
      #include <fog_vertex>
      #ifdef USE_FOG
        if(part==4.)vFogDepth*=.65;
      #endif
    `))},n}var r8=[`daisy`,`poppy`,`sunflower`,`foxglove`],i8=[.327,.23,.62,.34],a8=2.39996323;function o8(e,t){let n=new hb,r=x_(501+e);if(e===3)return function(e,t){let n=x_(422);function r(e,t,n){let r=(e-.5)*Z,i=Math.max(0,Math.cos(r))**5,a=(.086+.914*t**.54)*(1+.078*Math.sin(t*7)+.065*t*Math.cos(5*r));return n.set(a*Math.sin(r),-3.42*(1-t)+t**5*(.32*i+.115*Math.cos(r*5)-.08),a*Math.cos(r)*1.05-.26*Math.sin(Math.PI*t))}if(e.grid(t?52:7,t?22:3,0,r),!t)return e.geometry();if(e.grid(52,3,0,(e,t,n,i)=>{r(e,1,n);let a=1-.025*(1-Math.cos(t*Math.PI));n.x*=a,n.z*=a,n.y+=.028*Math.sin(t*Math.PI),i.set(e,.999)}),e.grid(12,2,2,(e,t,n)=>n.set(.13*t*Math.sin(e*Z),-3.41,.13*t*Math.cos(e*Z))),t){let t=new H,i=new H;for(let a=0;a<390;a++)r(.29+n()*.42,.28+.72*n(),t),i.copy(t),i.x*=.94,i.z-=.035+.074*n(),i.y+=.035,e.tube(t,i,.006,0,5,3);for(let n=0;n<4;n++)t.set((n-1.5)*.055,-3.31,-.04),i.set((n-1.5)*.123,-1.15-n%2*.27,-.72),e.tube(t,i,.026,.013,5,7,8,.078),t.copy(i),i.y+=.142,e.tube(t,i,.057,.026,2,7)}return e.geometry()}(n,t);let i=e===1,a=e===2,o=i8[e],s=i?6:a?38:24;for(let e=0;e<s;e++){let s=e*a8,c=Math.cos(s),l=Math.sin(s),u=.91+.14*r(),d=r()-.5,f=r(),p=r()*Z,m=(i?.54:a?.095:.119)*(.84+.28*r()),h=i?.045:o*.65,g=t?i?26:10:i?5:2;n.grid(g,t?12:i?5:3,0,(e,n,r,o)=>{let s=t?-Math.cos(e*Z):e*2-1,g=t?Math.sin(e*Z)*.005*Math.sin(Math.PI*n):0,_=s*(m*(i?.12+n**.65*.85:.19+.81*Math.sin(n*2.72)**.76))+n*n*d*.105,v=h+(u-h)*n-(i?.15:.071)*s*s*n**5+.016*Math.sin(s*9+p)*n**8,y=i?.058:.017,b=-.125+g+(i?.57:a?-.13:.03)*n*n+d*n*.27+y*(.4+n)*Math.sin(s*(i?13:5)+p+2*n)+s*s*(.032+.036*f)+n**4*(.16*f-.071)+.018*Math.sin(n*6+p);r.set(v*c-_*l,b,v*l+_*c),o.set(.5+.496*s,n)})}if(n.grid(t?48:12,t?10:3,1,(e,t,n,r)=>{let i=Math.cos(e*Z)*t,a=Math.sin(e*Z)*t;n.set(o*i,-.03-.096*t*t,o*a),r.set(.5+i*.498,.5+a*.498)}),n.grid(14,3,6,(e,t,n)=>{let r=(o*.99-.033)*Math.sin(t*1.57)+.033;n.set(r*Math.cos(e*Z),-.26+.137*t,r*Math.sin(e*Z))}),i){let e=new H,i=new H;for(let a=0;a<(t?96:8);a++){let o=a*a8,s=.154+r()*.105;e.set(.12*Math.cos(o),-.065,.12*Math.sin(o)),i.set(s*Math.cos(o),.033+r()*.112,s*Math.sin(o)),n.tube(e,i,.004,.006,3,t?4:3),e.copy(i),i.y+=.045,n.tube(e,i,.017,.011,3,t?5:3)}n.grid(t?48:9,t?7:3,4,(e,t,n)=>{let r=.117*(.86+.18*Math.sin(t*Math.PI)+.061*Math.sin(e*Z*12))*(t===1?0:1);n.set(r*Math.cos(Z*e),-.044+t*.21,r*Math.sin(Z*e))})}let c=n.geometry();return i&&c.translate(0,-.166,0),c}function s8(e){let t=[],n=[],r=[],i=[];function a(i,a,o,s){return t.push(Math.cos(i)*a,o,Math.sin(i)*a),n.push(i/Z,s),r.push(e?4:2)-1}let o=e?[[.56,0,0],[.87,.47,.45],[.53,.81,.8]]:[[.57,0,0],[.71,.74,.82]];for(let[e,t,n]of o){let o=r.length;for(let r=0;r<6;r++){let s=a(r*Z/6,e,t,n),c=o+(r+1)%6;o&&i.push(s-6,s,c,c,c-6,s-6)}}let s=r.length-6,c=a(0,0,e?1:.43,e?1:.04);for(let t=0;t<6;t++){let n=s+(t+1)%6;i.push(s+t,c,n),e||i.push(s+t,a((t+.5)*Z/6,1.04,1+.07*Math.sin(4*t),1),n)}let l=new xo().setIndex(i);return l.setAttribute(`position`,new co(t,3)),l.setAttribute(`uv`,new co(n,2)),l.setAttribute(`part`,new co(r,1)),l.computeVertexNormals(),l}var c8=new bn,l8=new H(1,0,0),u8=new po,d8=new hr,f8=new H,p8=128,m8=new bn;function h8(e,t){if(e.kind===`foxglove`)pb.setFromAxisAngle(db,Math.atan2(e.n.x,e.n.z)).multiply(c8.setFromAxisAngle(l8,Math.acos(e.n.y))),t.compose(e.p,pb,mb.set(e.r,6.55/3.42,e.r));else{m8.setFromUnitVectors(db,e.n).multiply(c8.setFromAxisAngle(db,e.seed*Z));let n=.94+.12*e.seed;t.compose(e.p,m8,mb.set(e.r*n,e.r*(.82+.36*e.seed),e.r/n))}}function g8(e,t,n,r,i){let a=e.kind===`foxglove`,o=e.kind===`sunflower`;t.copy(e.p).addScaledVector(e.n,a?-6.2:-e.r*.16);let s=T_(t.x,t.z),c=a?e.h*2:t.y-s;t.y=s-.82;let l=o?1.04:a?.52:.18;fb.makeScale(l,c+1,l).setPosition(t),yb(n,fb,0,e.seed,0);let u=i?7:3;for(let n=0;n<u;n++){let i=e.seed*Z+2.4*n,s=(o?28:a?16:9)*(1-n*.053);Q.copy(t),Q.y+=c*(.055+n/u*(a?.38:.71)),fb.compose(Q,pb.setFromAxisAngle(db,i),mb.setScalar(s)),yb(r,fb,0,e.seed,0)}}function _8(e,t,n,r){for(let i=0;i<21;i++){let a=Math.atan2(t.x,t.z)+(i<12?Math.sin(i*2.4+r)*1.46:i*2.4),o=1-i*.032,s=5.84*o;pb.setFromAxisAngle(db,a).multiply(c8.setFromAxisAngle(l8,1.96+.09*Math.sin(i))),Q.set(0,s,0).applyQuaternion(pb).add(t),Q.y+=n*(.431+i*.0278),fb.compose(Q,pb,mb.set(1.86*o,s/3.42,1.86*o)),yb(e,fb,3,0,r)}}function v8(e,t,n){let r=vb(new al(1,1).translate(0,.5,0),t,2401,e);r.renderOrder=1;for(let e=-24;e<=24;e++)for(let t=-24;t<=24;t++)e*e+t*t<=576&&yb(r,fb.makeTranslation(e,0,t),0,0,n);let i=t.uniforms;return(e,t)=>{i.density.value=t}}function y8(e,t,n){let r=n===0?27:n===1?29:9,i=n===0?6.4:n===1?12:11,a=vb(n===2?function(){let e=new hb;return e.grid(6,3,7,(e,t,n)=>{let r=(1+.19*Math.sin(11*e))*Math.sin(t*Math.PI);n.set(Math.sin(Z*e)*r,t*1.45-.48,Math.cos(Z*e)*r*.7)}),e.grid(2,4,8,(e,t,n)=>n.set((e-.5)*2.2*Math.sin(t*Math.PI),.14+.35*t*t+.28*Math.abs(e-.5),t*5)),e.geometry()}():function(e){let t=new hb;for(let n=0;n<(e?5:4);n++){let r=n*2.4,i=Math.cos(r),a=Math.sin(r),o=12+n*3.2;t.grid(e?2:1,e?2:1,3,(t,r,s)=>{let c=(t-.5)*(e?2.15:5.9)*(1-.98*r**1.8),l=1.5+(6+n)*r*r+(e?.29*Math.abs(c):0);s.set(i*l-a*c,o*r-1.5,a*l+i*c)})}return t.geometry()}(n===0),t,r*r,e),o=-1,s=1/0,c=1/0;return(e,t,l=!1)=>{let u=Math.round(e.x/i/2)*2,d=Math.round(e.z/i/2)*2;if(l&&o===t&&Math.abs(u-s)<=2&&Math.abs(d-c)<=2||s===u&&c===d&&o===t)return a;if(s=u,c=d,o=t,a.count=0,t<=0)return bb(a),a;for(let e=0;e<r;e++)for(let o=0;o<r;o++){let s=e-(r>>1),c=o-(r>>1);if(s*s+c*c>r*r*.25)continue;let l=u+s,f=d+c,p=Math.imul(l,0x5f356495)^Math.imul(f,0xe336beb9)^n;p=Math.imul(p^p>>>16,0x85ebca6b),p^=p>>>13;let m=(p&255)/256,h=(p>>>8&255)/256,g=(p>>>16&255)/256;if(g>t*.94)continue;let _=(l+m-.5)*i,v=(f+h-.5)*i,y=.74+g*.63+.23*Math.sin(_*.084+v*.05)+(n===0&&h>.85?.48:0);Q.set(_,T_(_,v),v),fb.compose(Q,pb.setFromAxisAngle(db,Z*((p>>>24)/256)),mb.set(y,n===1?y*1.22:y,y)),yb(a,fb,n,m,h*h)}return bb(a),a}}function b8(e,t,n,r,i,a,o=9){let s=n.clone().sub(t).normalize(),c=n.distanceTo(t),l=new H().crossVectors(s,db).normalize(),u=l.clone().cross(s);e.grid(r>10?9:6,o,4,(e,o,s,d)=>{let f=(r+(i-r)*o)*(1+.082*Math.sin(o*13+e*Z*4)+.047*Math.cos(5*Z*e+o*7));s.lerpVectors(t,n,o).addScaledVector(l,Math.cos(e*Z)*f).addScaledVector(u,Math.sin(e*Z)*f),s.y+=a*Math.sin(o*Math.PI),s.addScaledVector(l,Math.sin(o*Math.PI)*Math.sin(o*5.1+n.x)*Math.min(c*.037,r*.39)),d.set(e*Math.max(1,Math.round(r/6)),o*c/55)})}function x8(e,t,n,r){let i=x_(r?887:552),a=new hb,o=r?C_:S_,s=o.hole,c=r?C_.p:new H,l=r?1:-1,u=Math.abs(s.z-c.z),d=s.y,f=10/u;function p(e,t,n,r){let i=Math.min(1,Math.max(Math.abs(r-d)/18,Math.abs(Math.atan2(Math.sin(n),Math.cos(n)))*u/13))**2,a=Math.max(0,1-Math.max(0,r)/85)**2,s=Math.max(0,r-d-15),f=Math.exp(-((r-d-29)**2)/87-12*(1-Math.cos(n-.53)))+.82*Math.exp(-((r-d+36)**2)/122-16*(1-Math.cos(n+.76))),p=u+i*(Math.max(-17,(d-r)*(o.trunk-u)/d)+(2.1*Math.sin(n*11+r*.029)+1.38*Math.sin(n*21-r*.071)+.86*Math.sin(n*47+r*.04))+a*(16+10*Math.cos(6*n))+8*f);e.set(c.x+p*Math.sin(n)+.047*s+7*Math.sin(.017*s),r,c.z+l*(p*Math.cos(n)+9*Math.sin(.013*s))),t.set(n/Z*7+.068*f*Math.sin(n*6),r*.021+.11*f)}for(let e=0;e<3;e++){let t=[-38,d-12,d+12][e],n=[d-12,d+12,545][e],r=r=>t+(e===2?r*(.22+.78*r):r)*(n-t);a.grid(70,e===1?12:e===0?10:17,4,(e,t,n,i)=>p(n,i,f+(Z-f*2)*e,r(t))),e!==1&&a.grid(12,e===0?10:17,4,(e,t,n,i)=>p(n,i,(2*e-1)*f,r(t)))}function m(e,t){let n=Math.cos(e),r=Math.sin(e),i=1+.1*Math.sin(5*e)+.055*Math.sin(9*e+.73)+.032*Math.cos(17*e);t.set(s.x+3.48*n*i+.38*Math.sin(3*e),d+6.54*r*(.94+.06*i)+.21*Math.sin(6*e),s.z+l*(.28*Math.cos(3*e)+.18*Math.sin(7*e)))}let h=new H;a.grid(48,12,4,(e,t,n,r)=>{let i=e*Z,a=Math.cos(i),o=Math.sin(i),u=Math.round(e*4),g=2*(e*4-u),_=u*Math.PI*.5;m(i,n),p(h,r,f*(Math.cos(_)-g*Math.sin(_)),d+12*(Math.sin(_)+g*Math.cos(_))),n.lerp(h,t);let v=Math.sin(Math.PI*t),y=Math.max(0,-o)**5,b=(2.05+.61*Math.sin(5*i)+.31*Math.sin(13*i+t*5))*Math.sin(Math.PI*Math.min(1,t*2.1));n.z+=l*(b*(1-.78*y)+.37*v*Math.sin(15*i+3*t)+y*8.8*v**.74),n.y+=y*1.27*v,n.x+=y*4.3*a*v,r.set(Math.atan2(n.x-s.x,l*(n.z-c.z))/Z*7,(n.y+y*v*3.2)*.021)});function g(e,t,n){m(e,n);let r=Math.sin(Math.min(1,t/2.1)*Math.PI)*(.31+.11*Math.cos(7*e));n.x+=(n.x-s.x)*(.037*t-r*.26),n.y+=(n.y-d)*(.036*t-r*.16),n.z-=l*t}function _(e){return .93+.52*Math.sin(3*e)+.22*Math.cos(9*e)+.14*Math.cos(17*e)}for(let e=0;e<2;e++)a.grid(48,e?8:4,e?4:5,(t,n,r,i)=>{let a=t*Z,o=_(a),s=e?o+(19-o)*n:o*n;g(a,s,r),i.set(2*t,e?s*.058:n)});a.grid(48,4,6,(e,t,n)=>{g(e*Z,19,n),n.sub(s).multiplyScalar(t).add(s),n.z-=l*(1-t)*21});let v=new H,y=new H,b=new H;for(let e=0;e<10;e++){let t=Z*(e+i()*.52)/10,n=85+i()*74,r=Math.sin(t),o=Math.cos(t);v.set(c.x+r*28,32+i()*42,c.z+o*28),y.set(c.x+r*n,0,c.z+o*n),y.y=T_(y.x,y.z)-4,b8(a,v,y,13+i()*9,2,-11)}let x=vb(new al(1,1),n,600,e);x.renderOrder=1;let S=new Tr,C=new H;function w(e,t){for(let n=0;n<10;n++){let r=n*2.4,a=t*Math.sqrt(i())*(n<7?.34:.5);Q.set(e.x+Math.cos(r)*a,e.y+(i()-.45)*t*.46,e.z+Math.sin(r)*a);let o=t*(.68+.32*i())*(n<7?1:.54);pb.setFromEuler(S.set(n%3==0?1.37:(i()-.5)*1.42,r,i()-.5,`YXZ`)),fb.compose(Q,pb,mb.set(o,o*(.69+i()*.28),1)),yb(x,fb,1,i(),yn.clamp(.47+(Q.y-e.y)/t*1.7,0,1))}}if(!r){let e=new H,t=new H,n=new H;a.grid(12,56,4,(r,i,a,o)=>{y0.getPoint(i,a),y0.getTangent(i,n),e.crossVectors(n,db).normalize(),t.crossVectors(e,n);let s=b0(i),c=Z*r,l=s*(1+.058*Math.cos(5*c+7*i)+.032*Math.sin(3*c-17*i));a.addScaledVector(e,l*Math.cos(c)).addScaledVector(t,l*Math.sin(c)),o.set(2*r,11*i)}),w(y0.getPoint(1),76);for(let[e,t,n,r,i]of x0)y0.getPoint(e,v),y.set(t,n,r),b8(a,v,y,i,.68,-8,10),w(y,54+i*6),C.lerpVectors(v,y,.5),C.y-=8,b.copy(C),b.x+=e<.6?-31:36,b.y+=37,b.z-=34,b8(a,C,b,i*.48,.46,3,6),w(b,42+i*3)}for(let e=0;e<14;e++){let t=e*2.4,n=174+i()*191,r=664-n*.53+i()*127+53*Math.sin(t*2+.4);v.set(c.x+9,227+e*14,c.z),y.set(c.x+n*Math.cos(t),r,c.z+n*Math.sin(t)),b8(a,v,y,22,4,23),w(y,159+i()*94);for(let e=0;e<2;e++){let n=t+(e?1:-1)*(.61+i()*.52);C.lerpVectors(v,y,.54+e*.21),C.y+=23*Math.sin(Math.PI*(.54+e*.21)),b.set(C.x+Math.cos(n)*155,C.y+49+i()*117,C.z+Math.sin(n)*155),b8(a,C,b,9,1.6,9,5),w(b,117+i()*71)}}w(y.set(c.x,652,c.z),284),bb(x);let T=new xs(a.geometry(),t);T.receiveShadow=!0,e.add(T)}var S8=`
uniform sampler2D dayMap,duskMap;
uniform float dusk,storm,clock;
uniform vec3 sunDir,haze;
vec3 sky(vec3 d){
  // 只取背景左側的天空，避開原圖中央的日輪。地平線隨方位起伏。
  float az=atan(d.x,-d.z);
  float hills=.027*sin(az*5.+1.3)+.018*sin(az*13.)+.009*cos(az*29.);
  float h=d.y-hills;
  vec2 uv=vec2(.15+.142*sin(az*3.+.7),clamp(.445+h*.95,.36,.995));
  vec3 c=mix(texture2D(dayMap,uv).rgb,texture2D(duskMap,uv).rgb,dusk);
  float sun=max(0.,dot(d,sunDir));
  c=c*c*1.13;
  float belt=exp(-abs(d.y-.055)*7.);
  c=mix(c,c*vec3(1.24,.86,.76)+vec3(.52,.2,.055)*belt,dusk);
  float line=smoothstep(.031,.096,h);
  float grove=.53+.19*sin(az*19.)+.18*sin(az*51.+sin(az*9.));
  vec3 woods=mix(haze,c*(.43+grove),.56);
  if(storm>.001){
    vec2 p=d.xz/(max(.08,d.y+.22))*.86+vec2(clock*.039,0.);
    float cloud=0.,w=.63;
    for(int i=0;i<4;i++){
      cloud+=w*sin(p.x+cos(p.y*1.41))*cos(p.y+.71*sin(p.x*2.));
      p=mat2(1.8,1.11,-1.11,1.8)*p+2.;
      w*=.56;
    }
    float bank=smoothstep(-.53,.76,cloud-.28*d.y);
    vec3 banks=mix(vec3(.014,.026,.065),vec3(.17,.245,.35),bank);
    banks+=vec3(.14,.16,.19)*smoothstep(.48,.84,cloud);
    float ridge=.029+.58*hills+.006*sin(az*23.+sin(az*11.));
    float opening=.093+.019*sin(az*4.+.8)+.012*cos(az*9.)+.018*cloud;
    float wisp=.64*cloud+.21*sin(az*17.+cloud*3.+d.y*57.-clock*.32);
    float width=.052+.021*bank+.009*sin(az*7.);
    float height=(d.y-opening+.017*wisp)/width;
    float gap=exp(-height*height)*(.42+.58*smoothstep(-.74,.75,wisp+.21));
    banks+=vec3(1.34,.68,.21)*gap;
    float phase=mod(clock+5.1,11.7)-8.;
    float flash=exp(-phase*phase*27.)*smoothstep(.1,.25,d.y);
    float patchLight=pow(max(0.,dot(d,vec3(.49,.36,-.79))),12.);
    banks+=vec3(.23,.32,.51)*flash*patchLight*(.32+bank);
    c=mix(c,banks,storm);
    float mist=smoothstep(-.056,.042,d.y-ridge);
    vec3 treeline=mix(haze*.52,haze*.86+vec3(.17,.083,.027)*gap,mist);
    woods=mix(woods,treeline,storm);
    line=mix(line,smoothstep(-.023,.072,d.y-ridge-.009*wisp),storm);
  }
  c=mix(woods,c,line);
  c+=vec3(1.,.74,.31)*(pow(sun,9.)*.29+pow(sun,145.)*(.94+1.35*dusk)+smoothstep(.99956,.99981,sun)*5.6)*(1.-storm);
  return mix(haze,c,smoothstep(-.075,.033,d.y));
}`,C8=class{centers=new io(new Float32Array(384),3).setUsage(en);n=0;add(e){if(!(this.n>=this.centers.count))for(let t=0;t<4;t++)this.centers.setXYZ(this.n++,e.x,e.y,e.z)}},w8=(e,t)=>{let n=new Ti,r=function(){let e=wb(Sb,512),t=wb(Cb,512),n={value:new lr},r={value:new lr},i=!1,a=async(e,t)=>{if(typeof document>`u`)return;let n=await new _u().loadAsync(`./tex/`+e+`.webp`).catch(()=>null);n&&(i?n.dispose():(n.wrapS=f,t.value.dispose(),t.value=n))};return{uniforms:{terrainMap:e.slot,petalMap:t.slot,dayMap:n,duskMap:r},ready:Promise.all([e.ready,t.ready,a(`back_day`,n),a(`back_dusk`,r)]).then(()=>{}),dispose(){i=!0,e.slot.value.dispose(),t.slot.value.dispose(),n.value.dispose(),r.value.dispose()}}}(),i=(e=>({...e,sunDir:{value:new H},clock:{value:0},storm:{value:0},dusk:{value:0},wind:{value:0},rain:{value:0},player:{value:new H},haze:{value:new W}}))(r.uniforms),a=n8(i),o=n8(i,!0),s=[],c=new C8,l=function(e,t,n){let r=new xs(new xc(6e3,6e3,6e3),new ml({uniforms:t,side:1,depthWrite:!1,vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}`,fragmentShader:S8+`varying vec3 ray;
      void main(){gl_FragColor=vec4(sky(normalize(ray)),1.);}`}));r.renderOrder=9,e.add(r);let i=new sd,a=new yu(0xfff4df,6919800,1.53);i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.bias=-24e-5,i.shadow.normalBias=.022,i.shadow.radius=1.38,Object.assign(i.shadow.camera,{left:-31,right:31,bottom:-31,top:31,near:.5,far:205}),i.shadow.camera.updateProjectionMatrix(),e.add(i,i.target,a);let o=new xs(new ol(1,10,6),new ls({colorWrite:!1,depthWrite:!1}));o.scale.set(.34,.32,.74),o.castShadow=!0,e.add(o);let s=new wi(0x98aa70,91e-5);e.fog=s;let c=function(e,t,n){let r=new H(0,0,1),i=new ml({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 N,I;
      void main(){
        vec4 p=instanceMatrix*vec4(position,1.);
        mat3 axes=mat3(instanceMatrix);
        N=axes*(normal/vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2])));
        I=p.xyz-cameraPosition;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`varying vec3 N,I;
      uniform vec3 haze,sunDir;
      void main(){
        vec3 n=normalize(N),i=normalize(I);
        float f=pow(max(0.,1.-abs(dot(n,i))),3.);
        vec3 c=haze*(.47+.68*f)+vec3(.09,.14,.21)*max(0.,reflect(i,n).y);
        c+=vec3(.68,.85,1.)*(.19+1.19*f+1.7*pow(max(0.,dot(reflect(i,n),vec3(-.52,.8,.3))),32.)+3.*pow(max(0.,dot(reflect(i,n),sunDir)),72.));
        gl_FragColor=vec4(c,.41+.57*f);
      }`}),a=new ac(new ol(1,10,7),i,64);a.frustumCulled=!1;let o=x_(334),s=new ac(new al(1,1),new ml({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`uniform float clock,rain,wind; varying float alpha; varying vec2 st;
      void main(){
        vec3 seed=instanceColor;
        vec3 speed=vec3(18.+wind*21.+seed.x*9.,-161.-seed.y*85.,seed.z*14.-7.);
        vec3 p=mod(seed*206.+clock*speed-cameraPosition,206.)-103.;
        float d=length(p);
        vec3 mv=mat3(viewMatrix)*p;
        vec3 trail=mat3(viewMatrix)*speed*(.016+.029*seed.z);
        vec2 side=normalize(vec2(trail.y,-trail.x)+vec2(.0001));
        mv+=trail*position.y;
        mv.xy+=side*position.x*(.052+.072*seed.x+.0021*d);
        st=uv;
        alpha=rain*(.26+.34*seed.x)*smoothstep(7.,17.,d)*(1.-smoothstep(61.,101.,d));
        gl_Position=projectionMatrix*vec4(mv,1.);
      }`,fragmentShader:`varying float alpha;varying vec2 st;void main(){
      float blur=(1.-smoothstep(.03,.5,abs(st.x-.5)))*st.y*(1.-smoothstep(.73,1.,st.y));
      gl_FragColor=vec4(.72,.86,1.15,alpha*blur);
    }`}),560),c=new W;for(let e=0;e<560;e++)s.setColorAt(e,c.setRGB(o(),o(),o()));s.frustumCulled=!1;let l=n.centers,u=new xo().setAttribute(`position`,l),d=new hc(u,new ml({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`uniform float clock,rain;varying float a;
      void main(){
        float id=float(gl_VertexID),t=fract(clock*2.3+floor(id/4.)*.618);
        vec3 p=position+vec3(cos(id*4.)*t,(3.3+mod(id,4.))*t*(1.-t),sin(id*4.)*t);
        vec4 mv=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;gl_PointSize=clamp(94./max(1.,-mv.z),1.4,8.);
        a=rain*(1.-t);
      }`,fragmentShader:`varying float a;void main(){gl_FragColor=vec4(.72,.87,1.,a*(1.-smoothstep(.13,.49,length(gl_PointCoord-.5))));}`}));return d.frustumCulled=!1,e.add(a,s,d),e=>{s.visible=e.weather.rain>.001,d.visible=s.visible&&n.n>0,a.visible=e.drops.n>0,a.count=Math.min(64,e.drops.n),pb.setFromAxisAngle(r,.16);for(let t=0;t<a.count;t++){let n=e.drops.pos[t*4+3],r=1.84+.19*Math.sin(e.time*23+t);fb.compose(Q.fromArray(e.drops.pos,t*4),pb,mb.set(n,r*n,n)),a.setMatrixAt(t,fb)}xb(a.instanceMatrix,a.count),d.visible&&(xb(l,n.n),u.setDrawRange(0,n.n))}}(e,t,n),l=new W(0xffe5b0),u=new W(0xff9c43),d=new W(0xc2d4eb),f=new W(0xbcc6a1),p=new W(0xe7a463),m=new W(6912145);return(e,n)=>{let h=e.weather,g=h.storm,_=yn.smoothstep(h.day,.52,1);r.position.copy(n.position),t.clock.value=e.time,t.storm.value=g,t.wind.value=h.wind,t.rain.value=h.rain,t.dusk.value=_,t.player.value.copy(e.bee.p);let v=d4(h.day),y=t.sunDir.value.set(Math.sin(h.sun)*Math.cos(v),Math.sin(v),-Math.cos(h.sun)*Math.cos(v));i.target.position.copy(e.bee.p),o.visible=n.position.distanceToSquared(e.bee.p)>.01,o.quaternion.copy(e.bee.q),o.position.set(0,.21,0).applyQuaternion(e.bee.q).add(e.bee.p),i.position.copy(e.bee.p).addScaledVector(y,98),i.color.copy(l).lerp(u,_).lerp(d,g*.36),i.intensity=(4.32-_*.21)*(1-g*.47),a.color.copy(l).lerp(u,.36*_).lerp(d,g),a.intensity=1.38-.29*g,s.color.copy(f).lerp(p,_).lerp(m,g),t.haze.value.copy(s.color),s.density=69e-5+g*39e-5-_*27e-5,c(e)}}(n,i,c),u=function(e,t){let n=new hb;n.grid(12,16,1,(e,t,n)=>{let r=2*e-1,i=(t-.5)*7;n.set(r*2.05*Math.sin(t*Math.PI)**.73,.34*r*r+.048*i*i-.024*i*i*i,i)});let r=new xs(n.geometry(),t),i=new hb;i.tube(new H,new H(0,1,0),.096,.065,2,7,4,.14);let a=new xs(i.geometry(),t);return r.visible=a.visible=!1,e.add(r,a),e=>{let t=e.dew;if(r.visible=a.visible=!!t?.on,!t?.on)return;r.position.copy(t.p),r.position.y-=t.r*.94,r.scale.setScalar(t.r);let n=a.position.copy(r.position);n.z-=3.5*t.r;let i=n.y+1.617*t.r;n.y=T_(n.x,n.z)-1,a.scale.set(t.r,i-n.y,t.r)}}(n,a),d=function(e,t,n,r){let i=[],a=[],o=[],s=vb(function(){let e=new hb;return e.grid(7,5,2,(e,t,n)=>{let r=1-.32*t;n.set(Math.cos(Z*e)*r,t,Math.sin(Z*e)*r)}),e.geometry()}(),t,p8,e),c=vb(function(){let e=new hb;return e.grid(4,5,1,(e,t,n)=>{let r=(e-.5)*2;n.set(.26*r*Math.sin(t*Math.PI)**.73,.46*t-.62*t*t+.077*Math.abs(r),t)}),e.geometry()}(),t,896,e),l=vb(function(){let e=new hb;return e.grid(5,2,2,(e,t,n)=>{let r=.58+t*t*.41;n.set(r*Math.cos(e*Z),t*(1+.18*Math.sin(13*e)),r*Math.sin(e*Z))}),e.grid(5,1,2,(e,t,n)=>n.set(t*Math.cos(e*Z),.62+.38*t,t*Math.sin(e*Z))),e.geometry()}(),n,480,e,!0),u=function(e){let t=new io(new Float32Array(384),3),n=new io(new Float32Array(256),2),r=new xo().setAttribute(`position`,t).setAttribute(`power`,n),i=new hc(r,new ml({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec2 power; varying float glow;
      void main(){
        vec4 p=viewMatrix*vec4(position,1.);
        float d=max(1.,-p.z);
        gl_PointSize=clamp(1050.*power.x/d,1.,220.);
        glow=power.y*(.15+.24*smoothstep(20.,160.,d))*(1.-smoothstep(330.,940.,d));
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying float glow;
      void main(){vec2 p=gl_PointCoord-.5;gl_FragColor=vec4(1.65,.78,.116,glow*exp(-22.*dot(p,p)));}`}));return i.frustumCulled=!1,e.add(i),{g:r,pos:t,power:n}}(e),d=vb(s8(!1),n,364,e,!0),f=vb(s8(!0),n,150,e,!0),p=new hr,m=-1;function h(e,t,n){if(t!==m||!p.equals(d8)){m=t,p.copy(d8),l.count=d.count=f.count=0,function(e,t,n,r,i,a){let o=r.kind===`daisy`?0:2,s=o===0?172:412,c=i8[o];for(let r=0;r<s;r++){let l=r*2.39996323,u=Math.sqrt((r+.25)/s),d=c/Math.sqrt(s)*1.03,f=o===2&&u<.54+.045*Math.cos(7*l),p=o===0?.025+.011*Math.sin(23*l)+.014*u:(f?.038:.064)+.009*Math.sin(23*l)+.006*Math.cos(17*l);f8.set(Math.sin(l)*c*u,-.039-.096*u*u,Math.cos(l)*c*u),pb.setFromAxisAngle(db,l),fb.compose(f8,pb,mb.set(d,p,d)).premultiply(a),yb(o===0?e:f?n:t,fb,o,f?0:i,.41+.58*u)}}(l,d,f,e,n,d8),bb(l),bb(d),bb(f);return}let r=t===0?l:d,i=r.instanceColor;if(i.getY(0)!==n){for(let e=0;e<r.count;e++)i.setY(e,n);xb(i,r.count)}r.visible=!0,f.visible=t===2}let g=vb(function(){let e=new hb;for(let t=0;t<102;t++){let n=t*2.399963,r=t%37*.46;e.grid(1,1,9,(e,t,i)=>{let a=(e-.5)*.014*(1-t);i.set(.11*t,a+r+.071*t,0),i.applyAxisAngle(db,n),i.x+=.17*Math.cos(n),i.z-=.17*Math.sin(n)})}return e.geometry()}(),t,1,e),_=new Float32Array(p8).fill(-1),v=Array(p8),y=new H,b=new lc,x=new hr;function S(t){a[t]=vb(o8(t,!1),n,t===3?896:p8,e),o.push(a[t])}function C(t){i[t]=vb(o8(t,!0),n,1,e,!0),o.push(i[t])}S(0),C(0);for(let e=1;e<4;e++)r.push(()=>S(e),()=>C(e));return o.push(s,c,g),(e,t,n,r)=>{let p=e.flowers,m=Math.min(p8,p.length);for(let e=0;e<o.length;e++)o[e].count=0;l.visible=d.visible=f.visible=!1,b.setFromProjectionMatrix(x.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let S=-1,C=1/0,w=0,T=p8,E=0,D=p8,O=0,{pos:k,power:A}=u;for(let r=0;r<m;r++){let a=p[r],o=n.position.distanceTo(a.p);v[r]!==a&&(_[r]=a.nectar,v[r]=a),_[r]+=yn.clamp(a.nectar-_[r],-t/.59,t/.32);let s=r8.indexOf(a.kind);e.swarm.on||!i[s]||o>Math.max(24,3.8*a.r)||(u8.center.copy(a.p),u8.radius=a.r+(s===3?7:0),o<C&&b.intersectsSphere(u8)&&(S=r,C=o))}let j=0;for(let t=0;t<m;t++){let o=p[t],l=r8.indexOf(o.kind),u=n.position.distanceTo(o.p),d=l!==3||j++%4==0;if(!a[l]||u>(e.swarm.on?240:2100))continue;let f=_[t];if(u8.center.copy(o.p),l!==3&&(u8.center.y-=o.h*.5),u8.radius=o.h*(l===3?1.1:.5)+o.r+7,d&&b.intersectsSphere(u8)&&(g8(o,y,s,c,u<250),l===3&&u<850&&_8(a[l],y,o.h*2,o.seed)),u8.center.copy(o.p),u8.radius=o.r+(l===3?7:0),!b.intersectsSphere(u8))continue;h8(o,d8);let m=t===S;if(m&&l!==3){Q.copy(o.p).addScaledVector(o.n,-o.r*.16),Q.y-=17;let e=l===2?4.38:.81;yb(g,fb.makeScale(e,1,e).setPosition(Q),0,0,0)}let v=m?i[l]:a[l];if(yb(v,d8,l,f,o.seed),e.weather.rain>.001&&u<110&&l!==3){let e=v.geometry.attributes.position;for(let t=0;t<4;t++){let n=Math.floor(e.count*(.034+t*.084+o.seed*.023));r.add(Q.fromBufferAttribute(e,n).applyMatrix4(d8))}}m&&(l===0||l===2)&&h(o,l,f),f>.001&&(Q.copy(o.p).addScaledVector(o.n,.11*o.r),(k.getX(w)!==Math.fround(Q.x)||k.getY(w)!==Math.fround(Q.y)||k.getZ(w)!==Math.fround(Q.z))&&(k.setXYZ(w,Q.x,Q.y,Q.z),T=Math.min(T,w),E=w+1),(A.getX(w)!==Math.fround(o.r)||A.getY(w)!==f)&&(A.setXY(w,o.r,f),D=Math.min(D,w),O=w+1),w++)}u.g.setDrawRange(0,w),E>T&&xb(k,E-T,T),O>D&&xb(A,O-D,D);for(let e=0;e<o.length;e++)bb(o[e])}}(n,a,o,s),p=function(e){let t=function(){let e=new Uint8Array(262144),t=x_(364);for(let n=0;n<190;n++){let n=t()*256,r=80+t()*167,i=1+t()*4,a=(t()-.5)*78,o=95+t()*150;for(let t=0;t<r;t++){let s=t/r,c=n+a*s*s,l=i*(1-s*s);for(let n=Math.ceil(c-l);n<=c+l;n++){let r=4*(t*256+(n+256)%256);e[r]=o*(.65+.35*s),e[r+1]=255}}}for(let n=0;n<65;n++){let n=t()*Z,r=Math.sqrt(t())*98,i=128+r*Math.cos(n),a=128+r*Math.sin(n);for(let n=0;n<27;n++){let n=t()*Z,r=Math.sin(n),o=Math.cos(n),s=Math.sqrt(t())*24,c=5+t()*9,l=62+t()*166;for(let t=-c;t<=c;t++){let n=3.4*(1-t*t/(c*c))*(1+.24*Math.cos(t*1.55));for(let c=-n;c<=n;c+=.75){let n=Math.round(i+o*(s+t)-r*c),u=Math.round(a+r*(s+t)+o*c);if(n<1||n>254||u<1||u>254)continue;let d=4*(u*256+n);e[d+2]=l+(c>0?20:0),e[d+3]=255}}}}let n=new Cs(e,256,256);return n.generateMipmaps=!0,n.minFilter=v,n.magFilter=g,n.needsUpdate=!0,n}(),n=new ml({uniforms:{...e,mask:{value:t},density:{value:1}},side:2,vertexShader:`
      uniform float clock,wind,storm,dusk,density;
      uniform vec3 sunDir,haze;
      varying vec2 st;
      varying vec3 shade,light;
      varying float crown,mist;
      void main(){
        st=uv;
        vec3 root=instanceMatrix[3].xyz;
        float seed=instanceColor.y;
        crown=instanceColor.x;
        vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
        if(crown<.5){
          // 固定相對格，風、明暗及位置由世界格號決定。外圈先在霧裡收攏才換格。
          float span=instanceColor.z;
          vec2 cell=floor(cameraPosition.xz/span+.5)+root.xz;
          uint hash=uint(int(cell.x))*1597334677u ^ uint(int(cell.y))*3812015801u ^ uint(span);
          hash=(hash^(hash>>16u))*2246822507u;hash^=hash>>13u;
          if(float(hash>>24u)/256.>density){gl_Position=vec4(2.,2.,2.,1.);return;}
          vec2 jitter=vec2(float(hash&255u),float((hash>>8u)&255u))/256.;
          seed=float((hash>>16u)&255u)/256.;
          vec2 q=(cell+jitter-.5)*span;
          float x=q.x,z=q.y,dist=length(q);
          // 與 field.groundY 共用地形，根埋在土面下。
          float y=(14.*sin(x*.0041+1.3)*cos(z*.0035)+7.*sin(x*.011+z*.0083)
            +2.2*sin(x*.037-z*.029)+26.*sin((x-z)*.0011+.6))*(.25+.75*min(1.,dist/700.))
            -6.+16.*exp(-max(0.,dist-40.)/26.);
          root=vec3(x,y-4.-span*.12,z);
          float rise=7.*sin(.017*x+.011*z)+5.*cos(.022*z-.009*x);
          float h=29.+13.*seed+5.*sin(.053*x+.034*z)+.13*span+rise;
          float a=6.283185*seed;
          vec2 offset=mat2(cos(a),-sin(a),sin(a),cos(a))*vec2(position.x*(1.93+.68*jitter.x),position.y*.42);
          p=root+vec3(offset.x*span,h*position.y,offset.y*span);
        }
        float d=length(root-cameraPosition);
        float wave=sin(dot(root.xz,vec2(.025,.013))-clock*(1.55+wind)+sin(.021*root.z-clock));
        float back=pow(max(0.,dot(normalize(root-cameraPosition),sunDir)),3.);
        if(crown<.5){
          float span=instanceColor.z;
          float k=length(root.xz-cameraPosition.xz)/span;
          float fade=smoothstep(.88,2.25,d/span)*(1.-smoothstep(19.,22.8,k));
          float gust=.5+.5*wave;
          p.y=root.y+(p.y-root.y)*fade*(.96+.1*gust-storm*(.21+.18*gust));
          p.x+=uv.y*fade*(wave*(2.+wind*3.)+storm*(10.+6.*gust));
          float mottling=.5+.25*sin(root.x*.017+sin(root.z*.009))+.25*cos(root.z*.027+root.x*.011);
          shade=mix(vec3(.019,.071,.025),vec3(.19,.285,.035),mottling)*(.72+.48*seed);
          light=mix(vec3(.29,.41,.048),vec3(1.28,.53,.063),dusk)*(.46+.38*gust+.77*back);
        }else{
          p.x+=wave*(1.+wind*2.)*uv.y;
          shade=mix(vec3(.012,.036,.014),vec3(.12,.205,.024),instanceColor.z)*(.62+.57*seed);
          light=mix(vec3(.32,.43,.055),vec3(.94,.42,.047),dusk)*(.36+back);
        }
        float fog=d*(.00069+.00039*storm-.00027*dusk)*mix(1.,.65,crown);
        mist=1.-exp(-fog*fog);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform sampler2D mask;
      uniform float storm,dusk;
      uniform vec3 haze;
      varying vec2 st;
      varying vec3 shade,light;
      varying float crown,mist;
      void main(){
        vec4 tex=texture2D(mask,st);
        vec2 leaf=mix(tex.rg,tex.ba,crown);
        float cut=mix(.32,.95,(1.-crown)*smoothstep(.38,.5,abs(st.x-.5)));
        if(crown>.5)cut=.43+.12*smoothstep(.24,.48,length(st-.5));
        if(leaf.y<cut)discard;
        float grain=leaf.x/leaf.y;
        float edge=mix(st.y*st.y,smoothstep(.19,.48,length(st-.5)),crown);
        vec3 c=shade*(.34+grain)*(1.-.21*storm)+light*edge*grain*grain*(1.-.49*storm);
        gl_FragColor=vec4(mix(c,haze,mist),1.);
      }`});return n.addEventListener(`dispose`,()=>t.dispose()),n}(i),m=function(e,t,n,r,i,a){let o=function(e,t){let n=new hb,r=e=>e*320+e**3*3580;n.grid(54,54,0,(e,t,n,i)=>{n.set(r(2*e-1),0,r(1-2*t)),i.set(n.x*.029,n.z*.029)});let i=n.geometry(),a=i.getAttribute(`position`),o=i.getAttribute(`normal`),s=new ao(new Int8Array(a.count*3),3,!0),c=new xs(i,t);c.frustumCulled=!1,c.receiveShadow=!0,e.add(c);let l=1/0,u=1/0;return e=>{let t=Math.round(e.x/68)*68,n=Math.round(e.z/68)*68;if(t!==l||n!==u){c.position.set(l=t,0,u=n);for(let e=0;e<a.count;e++){let r=t+a.getX(e),i=n+a.getZ(e);a.setY(e,T_(r,i)-.11)}a.needsUpdate=!0,i.setAttribute(`normal`,o),i.computeVertexNormals();for(let e=0;e<a.count;e++)s.setXYZ(e,o.getX(e),o.getY(e),o.getZ(e));return s.needsUpdate=!0,i.setAttribute(`normal`,s),!0}}}(e,t),s=y8(e,t,0),c=y8(e,t,1),l=y8(e,t,2),u=function(e,t,n,r){let i=x_(421),a=new Float32Array(16500),o=Array.from({length:4},(n,r)=>vb(function(e){let t=new hb,n=e===3,r=n?6:e===1?5:9,i=e===2?6:n?11:9;t.tube(new H,new H(0,i,0),.067,.047,6,3);for(let e=0;e<r;e++){let a=Z*e/r,o=Math.cos(a),s=Math.sin(a);t.grid(n?4:1,n?1:2,0,(t,r,c)=>{let l=n?r*1.1:.21+r*.76,u=n?.39*Math.cos(t*Z):(t-.5)*.85*(1-.64*r*r);c.set(o*l-u*s,n?i-e*1.46-.48*r+Math.sin(t*Z)*.4:i+.34*r*r+.11*Math.cos(a),s*l+o*u)})}return t.geometry()}(r),t,90,e)),s=new hb;for(let e=0;e<2;e++)s.grid(1,1,e,(e,t,n)=>n.set(e-.5,t,0));let c={value:1},l=vb(s.geometry(),new ml({uniforms:{...n,density:c},side:2,vertexShader:`
      uniform vec3 haze;
      uniform float dusk,storm,clock,density;
      attribute float part;
      varying vec3 tint;
      varying vec2 st;
      varying float kind;
      void main(){
        float k=instanceColor.x,r=instanceColor.y,h=instanceColor.z;
        vec3 p=instanceMatrix[3].xyz;
        float range=length(cameraPosition-p-vec3(0.,h,0.));
        if(r>0.){
          float blend=smoothstep(112.*112.,161.*161.,range*range);
          if(float(gl_InstanceID%10)*.1>=density || blend<=0. || range>2100.){
            gl_Position=vec4(2.,2.,2.,1.);return;
          }
          r*=blend;
        }else r=-r;
        vec3 right=vec3(viewMatrix[0][0],0.,viewMatrix[2][0]);
        float wave=sin(.025*p.x+.013*p.z-clock*2.3);
        vec3 stalk=vec3(.1*wave+storm*.22,1.-storm*.23,0.)*h;
        float d=length(cameraPosition-p);
        if(part<.5){
          p+=stalk*uv.y+right*position.x*max(.19*r,min(.87,d*.0019));
          tint=vec3(.077,.18,.019);
        }else{
          p+=stalk+right*position.x*2.*r;
          p+=vec3(right.z,.32+.23*abs(wave),-right.x)*(uv.y-.5)*r*1.8;
          tint=k<.5?vec3(.97,.85,.64):k<1.5?vec3(1.16,.045,.007):k<2.5?vec3(1.42,.68,.018):vec3(.83,.105,.36);
          tint*=mix(vec3(1.),vec3(1.68,1.07,.77),dusk);
        }
        float fog=d*(.00069+storm*.00039-dusk*.00027);
        tint=mix(tint*(1.-storm*.32),haze,1.-exp(-fog*fog));
        st=uv*2.-1.;kind=part;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 tint;
      varying vec2 st;
      varying float kind;
      void main(){
        vec3 c=tint;
        if(kind>.5){
          float r=length(st);
          if(r>.86+.14*sin(atan(st.y,st.x)*9.))discard;
          c*=mix(vec3(.94,.48,.055),vec3(1.),smoothstep(.23,.38,r));
        }
        gl_FragColor=vec4(c,1.);
      }`}),3300,e),u=vb(l.geometry,l.material,128,e),d=new lc,f=new hr,p=new po,m=[],h=0;function g(e,t,n,r,o){let s=h;for(let s=0;s<o&&h<3300;s++){let o=i()*Z,c=Math.sqrt(i())*n,u=e+Math.sin(o)*c,d=t+Math.cos(o)*c,f=(r===2?8.4:r===3?4.1:r===1?4.8:3.38)*(.58+.68*i())*(1+.17*Math.sin(.029*u+.017*d)+(s%11==0&&r<2?.51:0)),p=h++*5;a[p]=u,a[p+1]=T_(u,d),a[p+2]=d,a[p+3]=f,a[p+4]=r,yb(l,fb.makeTranslation(u,a[p+1],d),r,f,f*(r===3?11:r===2?6:9))}m.push({x:e,z:t,rangeSq:(n+162)**2,start:s,end:h})}function _(e){let t=E_[e];for(let n=0;n<9;n++){let n=i()*Z,r=t.r*(1.12+i()*.91);g(t.x+Math.sin(n)*r,t.z+Math.cos(n)*r,63+i()*65,[0,3,1,2][e],19)}}_(0),r.push(()=>_(1),()=>_(2),()=>_(3));for(let e=0;e<9;e++)r.push(()=>{for(let t=0;t<18;t++){let t=-(e*302+i()*300);g((i()-.5)*1850,t,54+i()*123,i()<.58?0:Math.floor(i()*4),14)}});return(e,t,n)=>{let r=e.position;d.setFromProjectionMatrix(f.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let e=0;e<4;e++)o[e].count=0;c.value=t,u.count=0;for(let e=0;e<m.length;e++){let n=m[e];if(!((n.x-r.x)**2+(n.z-r.z)**2>n.rangeSq))for(let e=n.start;e<n.end;e++){if(e%10*.1>=t)continue;let n=e*5,i=a[n+3],s=a[n+4],c=o[s],l=i*(s===3?11:s===2?6:9);Q.fromArray(a,n);let u=(Q.x-r.x)**2+(Q.z-r.z)**2+(Q.y+l-r.y)**2;if(u>=161**2||c.count>=c.instanceMatrix.count||(p.center.copy(Q),p.center.y+=l*.5,p.radius=l*.62+i,!d.intersectsSphere(p)))continue;let f=yn.smoothstep(u,112**2,161**2),m=yn.smoothstep(u,(i*.58+1)**2,(i+4)**2);if(f<1&&m>0){let t=i*(1-f)*m;fb.compose(Q,pb.setFromAxisAngle(db,e*2.4),mb.set(t,i,t)),yb(c,fb,s,0,e%11*.09)}}}if(n.swarm.on)for(let e of n.flowers){let t=r.distanceToSquared(e.p);if(t<=240**2||t>2100**2||u.count>=u.instanceMatrix.count)continue;let n=e.kind===`daisy`?0:e.kind===`poppy`?1:e.kind===`sunflower`?2:3,i=T_(e.p.x,e.p.z);yb(u,fb.makeTranslation(e.p.x,i,e.p.z),n,-e.r,e.p.y-i)}bb(u);for(let e=0;e<4;e++)bb(o[e])}}(e,n,i,a),d=0,f=v8(e,r,19),p=v8(e,r,67);return(e,t,n,r)=>{let i=e.position,a=i.y-T_(i.x,i.z)>91?0:t,m=o(i),h=s(i,a,m);if(c(i,a,m||h.instanceMatrix.version!==d),d=h.instanceMatrix.version,l(i,a),u(e,t,n),f(i,t),p(i,t),n.weather.rain>.001){let e=h.geometry.attributes.position,t=n.time;for(let a=0;a<h.count&&r.n<r.centers.count;a+=5){h.getMatrixAt(a,fb),Q.setFromMatrixPosition(fb);let o=(Q.x-i.x)**2+(Q.z-i.z)**2;if(o<144||o>2601||i.y-Q.y>49)continue;let s=Math.sin(Q.x*.039+Q.z*.019-t*2.8+Math.sin(Q.z*.024-t)),c=Math.sin(t*1.66+Q.x*.13)*.55;Q.fromBufferAttribute(e,e.count-2),Q.x+=(.9+n.weather.wind*1.8)*s+n.weather.storm*7,Q.y=(Q.y+1.5)*(1-n.weather.storm*.37)-1.5,Q.z+=c,r.add(Q.applyMatrix4(fb))}}}}(n,a,o,p,i,s);x8(n,a,p,!1),s.push(()=>x8(n,a,p,!0));let h=new Set(n.children),_=0,y=1,b=!1;return{scene:n,ready:r.ready,setTier(e){y=e.density},more(){if(b||_===s.length)return!0;let e=performance.now();do{let e=n.children.length;s[_++]();for(let t=e;t<n.children.length;t++)h.add(n.children[t])}while(_<s.length&&performance.now()-e<2.4);return _===s.length},hidden(){return n.children.filter(e=>!e.visible)},update(e,t,n){(function(e){e.target?.place===`meadow`&&lb.set(e.target.p,e)})(e),c.n=0,u(e),d(e,t,n,c),m(n,y,e,c),l(e,n)},dispose(){if(b)return;b=!0;let e=new Set;for(let t of h){let r=t;r.geometry&&r.geometry.dispose(),r.material&&!Array.isArray(r.material)&&e.add(r.material),t.isInstancedMesh&&t.dispose(),t.isDirectionalLight&&t.dispose(),n.remove(t)}for(let t of e)t.dispose();r.dispose(),h.clear()}}},T8=`modulepreload`,E8={},ex={},tx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},nx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return tx(E8,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ex[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:T8,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ex[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ex[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},rx=(e,t,n)=>nx(e,t,n).then(e=>e?.()),ix=()=>({compiled:!1,more:!1}),ax=new H(0,1,0),ox=new H(0,0,1),sx=class{engine;views={meadow:ix(),hive:ix()};actors=new gi;hero=new f6;walker={};crowd=new v6;swarm=new x6;queen=new T6;hornet=new E6;trail=new cb;ring=new ub;sun=new H;water={value:0};turn=!1;fx=new ib;constructor(e){this.engine=e,this.hero.group.traverse(e=>{if(!(e instanceof xs)||!(e.material instanceof ml))return;let t=e.material;t.uniforms.honey&&e.geometry.hasAttribute(`info`)&&t.fragmentShader.includes(`vInk`)&&(t.uniforms.carriedWater=this.water,t.fragmentShader=`uniform float carriedWater;
`+t.fragmentShader.replace(/void\s+main\s*\(\s*\)\s*\{/,`void main(){
        if(carriedWater>0. && abs(vInk.x-2.)<.5) {
          float mask=fract(dot(floor(gl_FragCoord.xy),vec2(.7548777,.5698403)));
          if(mask<.55*carriedWater)discard;
        }`))}),this.actors.add(this.hero.group,this.crowd.group,this.swarm.group,this.queen.group,this.hornet.group,this.trail.mesh,this.ring.mesh,this.fx.group)}ready(e){return this.views.meadow.compiled&&this.views.hive.compiled}prepare(e,t){let n=this.views[e];return n.ready??=this.load(n,e,t)}async load(e,t,n){let r=(t===`meadow`?w8:(await nx(async()=>{let{makeHive:e}=await import(`./hive-D9lWEVLP.js`);return{makeHive:e}},[],import.meta.url)).makeHive)(this.engine.renderer,n);e.view=r,r.setTier(this.engine.tier);let i=r.hidden.bind(r);r.hidden=()=>i().concat(this.actors),e.more=!0;let a=r.ready;for(;e.more;)await new Promise(requestAnimationFrame);await Promise.all([a,this.engine.compile(r)]),e.compiled=!0}more(){let e=this.views;this.turn=!this.turn;let t=e.hive.more&&(this.turn||!e.meadow.more)?e.hive:e.meadow;t.more&&t.view&&(t.more=!t.view.more())}update(e,t,n=!0){let r=this.views[e.place].view,i=this.engine.cam,a=e.time;this.actors.parent!==r.scene&&r.scene.add(this.actors),this.engine.applyCam(e.cam),r.update(e,t,i);let o=e.place===`hive`,s=e.weather.sun;if(o?this.sun.set(-.4,.8,.5):this.sun.set(Math.sin(s),.68,-Math.cos(s)).normalize(),this.water.value=e.bee.water??0,this.hero.group.visible=n,this.hero.group.scale.setScalar(!o&&e.dance.on?1.68:1),n){let n=e.bee,r=e.target?.icon===`foxglove`&&n.mode===`collect`&&(n.t<.42||n.t>.88),i=r?Object.assign(this.walker,n):n;r&&(i.mode=`walk`),this.hero.update(i,t,a,this.sun)}this.crowd.update(e.crowd,i,a),this.swarm.update(e.swarm,a,i),this.queen.update(e.queen,a,this.sun),this.hornet.update(e.hornet,a,this.sun);let c=e.target;if(c&&c.place===e.place&&(e.phase===`play`||e.phase===`intro`)){let t=c.icon===`heat`?0xff4422:e.coach.nudge?0xffed99:0xffc550;this.trail.update(e.path,a,o?.58:1,t);let n=o||e.dance.on||c.icon===`home`||c.icon===`tree`?ox:ax;for(let t=0;!o&&t<e.flowers.length;t++){let r=e.flowers[t];if(r.p.distanceToSquared(c.p)<1||c.icon===`sunflower`&&r.kind===`sunflower`&&r.p.distanceToSquared(c.p)<r.r*r.r){n=r.n;break}}e.dance.on||e.beat.on||e.bee.mode===`fan`||e.bee.mode===`cling`||c.dist<=c.r||e.bee.mode===`collect`?this.ring.mesh.visible=!1:this.ring.update(c.p,n,c.r,a,t)}else this.trail.mesh.visible=this.ring.mesh.visible=!1;for(let t=0;t<e.events.length;t++){let n=e.events[t];this.fx.emit(n.type,n.p,n.k)}return this.fx.update(t,e,i),r.scene}},cx=e=>Math.min(1,Math.max(0,e)),lx=e=>cx(e)**2*(3-2*cx(e)),ux=class{state;x=0;y=0;width=0;height=0;pan=0;idle=0;hatch=new H;point=new H;tapped=-1;born=!1;constructor(e,t){let n=this.state=g0(e);n.place=`hive`,n.cam.fov=48;let r=n.bee;r.mode=`walk`,hv(r.q,0,1);let i=1/0,a=-1/0,o=1/0,s=-1/0;for(let t=0;t<e.kind.length;t++){if(!e.kind[t])continue;let n=Math.floor(t/48),r=c(t%48,n),u=l(n);i=Math.min(r,i),a=Math.max(r,a),o=Math.min(u,o),s=Math.max(u,s)}i===1/0&&(i=o=-3,a=s=3),this.x=(i+a)/2,this.y=(o+s)/2,this.width=a-i+2,this.height=s-o+2,this.born=t>=0;let u=Math.floor(t/48);this.born?this.hatch.set(c(t%48,u),l(u),0):this.hatch.set(this.x,this.y,0),r.p.copy(this.hatch)}drag(e){this.idle=4,this.pan=Math.max(-1,Math.min(1,this.pan-e/innerWidth*2.5))}tap(e,t,n,r){let i=this.state,o=i.cam,s=o.p.z*Math.tan(o.fov*Math.PI/360)*2/innerHeight,u=o.p.x+(e-innerWidth/2)*s,d=o.p.y-(t-innerHeight/2)*s,f=Math.max(.44,17*s),p=-1;for(let e=0;e<i.colony.kind.length;e++){if(i.colony.kind[e]!==a.Larva)continue;let t=Math.floor(e/48),n=c(e%48,t),r=l(t),o=Math.hypot(u-n,d-r);o<f&&(f=o,p=e,this.point.set(n,r,.16))}p<0||(n.emit(`greet`,this.point,.48),r.cue(`greet`),this.tapped=i.time)}get showBee(){return this.born&&this.state.time<5}update(e,t,n){let r=this.state,i=r.cam,a=r.bee,o=r.time;r.time+=e;let s=r.time;this.idle=Math.max(0,this.idle-e),this.idle||(this.pan+=(Math.sin(s*.22)*.8-this.pan)*(1-Math.exp(-e*.76)));let c=Math.max(this.height,this.width*innerHeight/innerWidth)/.88,l=this.born?lx((s-2.1)/2.8):1,u=c*(.84+.16*Math.cos(s*.32)-.22*Math.abs(this.pan)),d=this.x+this.pan*this.width*.22,f=this.y+this.height*.115*Math.sin(s*.29);if(i.p.set(this.hatch.x+(d-this.hatch.x)*l,this.hatch.y+.48+(f-this.hatch.y-.48)*l,4.5+(u-4.5)*l),i.look.set(i.p.x,i.p.y,0),i.focus=i.p.z,this.showBee){let e=lx((s-.75)/1.45);a.p.set(this.hatch.x+.23*e,this.hatch.y+1.18*e,-.9+.92*lx(s/1.15)),a.stride=e*3.2,a.wing=.18*Math.sin(s*8)**2,a.t=s,o<.65&&s>=.65&&(t.emit(`hatch`,this.hatch,1),n.cue(`hatch`))}let p=s-this.tapped;this.tapped>=0&&p<.48&&(i.p.z-=.14*Math.sin(p*Math.PI/.48))}},dx={team:`parade`,flight:`migration`,hang:`gather`,storm:`cover`,heat:`ball`,end:`won`},fx=window.beeBoot,px=new URLSearchParams(location.search),mx=w4(`view`),hx=w4(`veil`),gx=new t3,_x=new i3(gx),vx=new f3,yx=new e,bx=i0(o0(`bee-kingdom-save`))??i0(o0(c0))??T1(),xx=!1;function Sx(){l0=xx=!0}px.get(`uncap`)===`1`&&Sx();var Cx=bx.lastDate,wx=bx.colony.kind.slice(),Tx=t0(bx,b1())?wx.findIndex((e,t)=>e>=a.Egg&&bx.colony.kind[t]===a.Empty):-1,$=new l4(bx),Ex;bx.checkpoint&&$.resume()&&(Ex=$.state.level,Cx!==bx.lastDate&&(t0({...bx,lastDate:Cx,colony:$.state.colony},bx.lastDate),$.checkpoint()),$.title());var e5,t5,n5,r5=!1,i5=!1,a5=!1,o5=!0,s5=!1,c5=0,l5=0,u5,d5=new Set,f5=window.parent!==window,p5=matchMedia(`(orientation: portrait)`),m5=px.get(`tier`);s3(m5)&&(c3.tier=m5);function h5(e){s3(e)&&(c3.tier=e,e5?.setTier(e))}function g5(){!xx&&s5&&($.checkpoint(),u0(bx))}function _5(){let e=d5.size>0||i5;gx.blocked=e||fx.failed,gx.enable(s5&&!r5&&!a5&&!e&&$.state.phase!==`won`),(e||r5)&&($.input.press=!1,$.input.tap=null),yx.pause(e||r5||a5),e&&gx.clear(),o5=!0}var v5=[];function y5(e,t){if(d5.has(e)!==t){if(t?d5.add(e):d5.delete(e),t&&d5.size===1){v5=document.getAnimations().filter(e=>e.playState===`running`&&!w4(`rotate`).contains(e.effect?.target??null));for(let e of v5)e.pause();s5&&!r5&&!a5&&g5()}else if(!d5.size){for(let e of v5)e.playState===`paused`&&e.play();v5=[]}_5()}}function b5(){y5(`hidden`,document.hidden)}function x5(){d5.size||i5||r5||yx.unlock()}function S5(e){console.error(e),gx.blocked=!0,yx.pause(!0),fx.fail()}function C5(){u5?.(),u5=void 0,s5=r5=a5=i5=!1,n5=void 0,$.title(),yx.quiet(),_x.reset(),gx.clear(),T4(hx,!1),vx.title(Ex??E1(bx)),_5()}function w5(e){return u5?.(),a5=!0,l5=0,r5=i5=!1,_x.reset(),gx.clear(),vx.loading(),_5(),t5.prepare(e,n5?.state??$.state).catch(S5),new Promise(e=>{u5=e})}function T5(e,t=!1,n){return n5=void 0,s5=!0,c5=bx.colony.bees,t&&$.resume()||($.seed=n?.seed,$.start(e)),Ex=void 0,n&&function(e,t,n){let r=e.state,i=t.part,a={mx:0,my:0,press:!1,tap:null,aspect:n};(t.skipIntro||i!==void 0)&&e.skipIntro();let o=typeof i==`string`&&Object.hasOwn(dx,i)?dx[i]:i;if(o!==`start`){if((o===`unload`||o===`deposit`)&&(o=`cell`),o===`floor`&&(o=`stage`),o===`water`&&(o=`wet`),o!==void 0){let t=!1;for(let n=0;n<7200;n++){if(typeof o==`number`?r.step===o:o===`poppy`&&e.flower?.kind===`poppy`||o===`bell`&&e.flower?.kind===`foxglove`&&!e.team||o===`towers`&&e.team&&e.stage===`flower`||o===`collect`&&r.bee.mode===`collect`||o===`return`&&e.stage===`home`&&e.team||e.stage===o||r.phase===o||r.dance.on&&r.dance.phase===o||o===`beat`&&r.beat.on||o===`action`&&r.actionReady){t=!0;break}if(r.phase===`won`)break;e.idle=30,e.step(1/15,a),r.events.length=0}if(!t)throw Error(`找不到段落 `+r.level+`/`+o);e.stage!==`fade`&&(r.veil=0),e.resetCoach(),e.rig.update(e,!0)}for(let n=Math.min(180,t.time??0);n>0;n-=.1)e.step(Math.min(.1,n),a),r.events.length=0}}($,n,innerWidth/innerHeight),w5($.state.place)}function E5(){s5=!1,n5=new ux(bx.colony,Tx),w5(`hive`)}function e7(e){s5&&!a5&&(r5=e,e?(vx.pause(),g5()):vx.play(),_5())}function t7(){if(d5.size||a5)return!0;switch(vx.screen){case`home`:return!1;case`game`:e7(!0);break;case`paused`:e7(!1);break;case`confirm`:vx.pause();break;default:C5()}return!0}document.addEventListener(`visibilitychange`,b5),addEventListener(`pagehide`,()=>y5(`page`,!0)),addEventListener(`pageshow`,()=>y5(`page`,!1)),addEventListener(`message`,e=>{f5&&e.source===parent&&e.origin===location.origin&&e.data?.type===`portal-pause`&&typeof e.data.paused==`boolean`&&y5(`portal`,e.data.paused)}),p5.addEventListener(`change`,()=>y5(`portrait`,p5.matches)),y5(`portrait`,p5.matches),y5(`portal`,fx.portal),b5(),addEventListener(`resize`,()=>e5?.resize()),mx.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),y5(`lost`,!0)}),mx.addEventListener(`webglcontextrestored`,()=>{e5.resize(),y5(`lost`,!1)}),addEventListener(`pointerdown`,x5,!0),addEventListener(`pointerup`,x5,!0),addEventListener(`keydown`,x5,!0),yx.volume(c3.music,c3.sfx),gx.handed(c3.swap),gx.onBack=t7,gx.onTouch=()=>{$.state.phase===`intro`&&$.skipIntro()},gx.onPress=()=>yx.touch(),gx.onDrag=e=>{a5||n5?.drag(e)},gx.onTap=(e,t)=>n5&&!a5?(n5.tap(e,t,t5.fx,yx),!0):s5&&!r5&&!a5&&_x.hit(e,t),gx.onButton=e=>{if(!(!fx.ready||a5||fx.failed))switch(e===`yes`&&(e=vx.confirmed),e){case`play`:case`daily`:fx.full(),T5(e===`daily`?`daily`:Ex??E1(bx),e===`play`&&!!Ex);break;case`visit`:E5();break;case`home`:r5&&(Ex=$.state.level,g5()),C5();break;case`settings`:vx.settings();break;case`pause`:e7(!0);break;case`resume`:e7(!1);break;case`help`:_x.replay(),e7(!1);break;case`askHome`:vx.confirm(`home`);break;case`askRestart`:vx.confirm(`restart`);break;case`cancel`:vx.pause();break;case`restart`:T5($.state.level);break;case`next`:T5(E1(bx));break;case`portal`:f5&&parent.postMessage({type:`portal-home`},location.origin);break;default:vx.change(e,!xx)&&(s3(e)&&h5(e),e===`swap`&&gx.handed(c3.swap),yx.volume(c3.music,c3.sfx))}},nx(async()=>{let{App:e}=await import(`./esm-DRVXmukE.js`);return{App:e}},[],import.meta.url).then(({App:e})=>{e.addListener(`pause`,()=>y5(`app`,!0)),e.addListener(`resume`,()=>y5(`app`,!1)),e.addListener(`backButton`,()=>{t7()||e.exitApp()})}).catch(()=>{});function n7(e){let t=n5?.state??$.state;if(!a5&&s5){let t=gx.read();c3.assist||($.idle=Math.min(4,$.idle),$.wrong=Math.min(4,$.wrong),$.returning=!1),$.step(e,t)}if(!t5.ready(t.place)){a5||(a5=!0,l5=0,T4(hx,!0),_5(),t5.prepare(t.place,t).catch(S5)),(l5+=e)>20&&S5(Error(`場景載入逾時`));return}n5&&n5.update(e,t5.fx,yx);let n=t5.update(t,e,n5?.showBee??!0);a5&&(a5=!1,T4(hx,!1),n5?(vx.visit(),Tx>=0&&!xx&&u0(bx),Tx=-1):vx.play(),_5()),yx.update(t,e,!!n5),n5||_x.update(t,e),t.events.length=0,e5.render(n,t),s5&&t.phase===`won`&&(s5=!1,gx.enable(!1),xx||u0(bx),vx.won($.state.stars,bx.colony.bees-c5,E1(bx)),yx.quiet()),u5&&=(u5(),void 0)}function r7(e){if(fx.failed||(requestAnimationFrame(r7),i5||d5.size||r5||document.hidden))return;let t=e5.frame(e);if(t!==null)try{if(s5||n5){let e=o5?1/60:t;o5=!1,n7(e)}t5.more()}catch(e){S5(e)}}function i7(e,t={}){if(Sx(),!w1.includes(e)&&e!==`daily`)throw Error(`未知關卡 `+e);return T5(e,!1,t)}var a7={get sim(){return Sx(),$},get state(){return Sx(),n5?.state??$.state},get engine(){return e5},start:i7,go:(e,t)=>i7(e,{part:t,skipIntro:!0}),stats:()=>({...e5.stats(),level:$.state.level,step:$.state.step,stage:$.stage,place:n5?`hive`:$.state.place,phase:$.state.phase,screen:vx.screen,paused:r5||!!d5.size||i5}),title:C5,setTier:h5,freeze(e){Sx(),i5=e,_5()},press(){Sx(),gx.press()},stick(e,t){Sx(),gx.stick(e,t)}};(async function(){fx.failed||(vx.title(Ex??E1(bx)),fx.queued&&vx.loading(),await new Promise(requestAnimationFrame),e5=new b4(mx),h5(c3.tier),t5=new sx(e5),fx.failed||(window.__game=a7,fx.ready=!0,t5.prepare(`meadow`,$.state).catch(S5),t5.prepare(`hive`,$.state).catch(S5),fx.queued&&T5(Ex??E1(bx),!!Ex),requestAnimationFrame(r7)))})().catch(S5);export{ur as C,l as D,c as E,H as S,o as T,xs as _,_3 as a,Ti as b,p3 as c,Tr as d,co as f,wo as g,Sd as h,g3 as i,W as l,cd as m,v6 as n,h3 as o,gi as p,X as r,v3 as s,rx as t,en as u,al as v,a as w,ml as x,bn as y};