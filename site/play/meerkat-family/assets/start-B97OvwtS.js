const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./esm-zfyBpkoy.js","./index-mu0VGZC_.js"])))=>i.map(i=>d[i]);
import{t as F}from"./index-mu0VGZC_.js";var R=(e=0,t=0)=>({x:e,z:t}),z=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),et=e=>Math.atan2(Math.sin(e),Math.cos(e)),i=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),a=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z);function o(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}var s=R(0,10),c=R(-7,19),l=[R(1,12),R(16,32),R(-5,48)],u=[R(0,0),R(-2,1),R(2,1),R(3,-1),R(-3,-1),R(-6,24),R(7,6),R(-8,7),R(10,36),R(-21,34),R(31,26),R(-42,-15),R(36,-20),R(0,-30),R(-25,4),R(45,52),R(10,64),R(-61,40),R(-45,72)],d=[R(-9,19),R(13,14),R(-13,30),R(18,39),R(-14,-8)],f=[[8,72,13],[-58,40,13],[-5,13,3.2],[9,28,3.2],[-6,43,4],[2,9,2.4],[3,22,2.4],[8,19,3]];for(let e=1;e<9;e++)f.push([4-7.2*e,73-3.7*e,4.5],[6.5-7.2*e,68-3.7*e,6]);function p(e,t){let n=1;for(let[r,i,a]of f)n=Math.min(n,z((Math.hypot(e-r,t-i)/a-.82)*3.5));return n}var m=o(421);for(let e=0;e<76;e++){let e=R(m()*220-110,m()*220-110);Math.abs(e.x)<21&&e.z>-15&&e.z<52||u.some(t=>i(t,e)<5)||f.some(([t,n,r])=>Math.hypot(e.x-t,e.z-n)<r+3)||d.push(e)}d.push(R(25,59));function h(e,t){return Math.abs(e-18+8*Math.sin(t*.062)+2*Math.sin(t*.19))}var g=(e,t,n)=>Math.max(0,1-(e*e+t*t)/(n*n))**2,_=u.map((e,t)=>{let n=t===0?1.15:t<5?Math.atan2(e.x,e.z):t===5?.35:Math.atan2(1.8*Math.sin(e.z*.24)-e.x,.4);return n+=.25*Math.sin(t*2.7),{x:e.x,z:e.z,fx:Math.sin(n),fz:Math.cos(n)}}),v=new Map;for(let e of _)for(let t=Math.floor((e.x-3)/8);t<=Math.floor((e.x+3)/8);t++)for(let n=Math.floor((e.z-3)/8);n<=Math.floor((e.z+3)/8);n++){let r=t*64+n;v.has(r)||v.set(r,[]),v.get(r).push(e)}function y(e,t){return b(e,t)+function(e,t){let n=0,r=v.get(Math.floor(e/8)*64+Math.floor(t/8));if(!r)return 0;for(let i of r){let r=e-i.x+i.fx*.62,a=t-i.z+i.fz*.62,o=1-(r*r+a*a)/4.2;o>0&&(n=Math.max(n,.6*o*o))}return n}(e,t)}function b(e,t){let n=h(e,t),r=z((Math.hypot(e,t-12)-28)/60);return .52*Math.sin(e*.14+t*.08)+.4*Math.cos(t*.22-e*.045)+.09*Math.sin(e*.51+t*.38)+r*(3.2*Math.sin(e*.071+t*.1)+1.9*Math.cos(t*.149)+r*4)-.72*z(1-n/6)**2+1.35*g(e,t-10,4.6)+.84*g(e,t,6)+.95*g(e+7,t-19,3.2)+.47*g(e+6,t-24,2.8)}function x(e){let t=u[0],n=1/0;for(let r of u){let a=i(r,e);a<n&&(t=r,n=a)}return t}function S(e){e.x=z(e.x,-106,106),e.z=z(e.z,-106,106);for(let t of d){let n=e.x-t.x,r=e.z-t.z;if(n*n+r*r>=1.45)continue;let i=1.21/(Math.hypot(n,r)||1);e.x=t.x+(n||.001)*i,e.z=t.z+r*i}}function C(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i)||1,o=a;n.x=t.x,n.z=t.z;for(let t of d){let s=t.x-e.x,c=t.z-e.z,l=(s*r+c*i)/a,u=(s*i-c*r)/a;if(l<=0||l>=o||Math.abs(u)>1.28)continue;let d=(u<0?1:-1)*1.9/a;n.x=t.x+i*d,n.z=t.z-r*d,o=l}return n}var w=[R(-5,13),R(9,28),R(-6,43)],T=[R(2,9),R(3,22),R(-5,42)],E=R(8,19),D=[];for(let e=0;e<3;e++){let t=e===0?R():e===1?T[0]:E,n=w[e],r=T[e];e<2?D.push({kind:`dig`,from:t,to:n,round:e},{kind:`uncover`,from:n,duration:4,round:e}):D.push({kind:`discover`,from:t,duration:6,round:e}),D.push({kind:`pin`,from:R(n.x,n.z-2),to:n,round:e,radius:1.65},{kind:`pluck`,from:R(n.x,n.z-1),duration:e===2?6:4.5,round:e}),e<2&&D.push({kind:`give`,from:n,to:r,round:e}),e||D.push({kind:`snuggle`,from:r,duration:4,round:e},{kind:`chew`,from:r,duration:7,round:e}),e===1&&D.push({kind:`chase`,from:r,duration:5,round:e},{kind:`block`,from:r,to:E,arrive:!0,round:e},{kind:`catch`,from:E,duration:5,round:e})}D.push({kind:`lap`,round:2,from:w[2],duration:7},{kind:`imitate`,round:2,from:w[2],duration:7},{kind:`den`,from:R()});function O(e){let t=e.time%3.2;return t>=1.8&&t<3.2}var k={sky:`late`,steps:D,onEnter(e){let t=w[e.round];e.foe.x=t.x,e.foe.z=t.z,e.kind===`give`&&e.sound(`kit`),e.kind===`discover`&&(e.yaw=a(e.hero,e.foe)),e.kind===`pin`&&e.sound(`hiss`),(e.kind===`block`||e.kind===`catch`)&&(e.foe.x=E.x,e.foe.z=E.z)},guide(e){let t=e.kind;e.steps[0]=`dig`,e.steps[1]=`pin`,e.steps[2]=`give`,e.slot=t===`dig`?0:t===`pin`?1:2,e.mark=e.steps[e.slot],t===`pin`&&(e.action=e.dist<=1.65&&O(e)&&!e.recoil?e.round===2?`brace`:`pin`:``,e.mark=e.steps[1]=e.round===2?`brace`:`pin`),t===`block`&&(e.mark=e.steps[2]=`block`)},press(e){return e.kind===`pin`?e.dist<=1.85&&!O(e)?(e.recoil||(e.recoil=.5,e.miss++,e.sound(`peep`)),!0):(e.action&&e.sound(`bite`),!1):!1},onTick(e,t){let n=e.kind,r=e.hero;return e.time,n===`pin`&&e.recoil>0?(r.pose=`shake`,r.x-=Math.sin(r.yaw)*t*.44,r.z-=Math.cos(r.yaw)*t*.44,e.guide(),k.actors(e,t),!0):(e.speedLimit=n===`pin`&&e.dist<1.4?0:n===`give`?3.6:6,!1)},actors(e,t){let n=e.hero,r=e.kind,i=e.time,o=e.round,s=T[o],c=e.foe;if(r===`uncover`&&(n.pose=i<2.6?`dig`:``),r===`pluck`&&(n.pose=i<1.1?`brace`:o<2?`feed`:`brace`,n.lift=.38*Math.sin(Math.PI*z(i/.65)),n.move(c.x,c.z,t,2,.64),i>=2.2&&i-t<2.2&&e.sound(`bite`)),r===`chase`){let e=z(i/4.8);c.x=s.x+(E.x-s.x)*e,c.z=s.z+(E.z-s.z)*e}r===`imitate`&&(n.pose=`stand`);for(let l=1;l<10;l++){let u=e.actors[l],d=e.clock+l*2.7;if(u.pose=``,u.wag=u.lift=u.roll=0,l<7)u.move(n.x+(l%2?1:-1)*(4+l*.5),n.z+3*Math.sin(l*2),t,4,.5),u.speed<.2&&(u.pose=Math.sin(d)>.4?`feed`:`dig`),(r===`lap`||r===`imitate`)&&(u.pose=`stand`,u.yaw=a(u,e.actors[9]));else if(r===`imitate`)u.move(n.x+(l===7?-1.1:l===8?1:1.85),n.z,t,5),u.yaw=n.yaw,u.pose=i<1.6+(l-7)*.4?``:l===7&&i>4?`sit`:`stand`,u.roll=i>2&&i<4.6?.28*Math.sin(6*i+l):0;else if(l===7+o&&r!==`dig`&&r!==`uncover`){let e=s.x,l=s.z;(r===`discover`||o===2)&&(e=c.x+1,l=c.z+.25),(r===`chase`||r===`block`||r===`catch`)&&(e=c.x-(r===`catch`?0:1.55),l=c.z,u.lift=.36*Math.sin(Math.PI*z((i-(r===`catch`?1:.6))/.72)),r===`chase`&&i<1.8&&(e+=1.8)),r===`lap`&&(e=n.x+3*Math.cos(i*.91),l=n.z+3*Math.sin(i*.91),u.wag=1),u.move(e,l,t,r===`discover`?6:5),u.speed<.2&&(u.yaw=a(u,n)),r===`snuggle`&&(u.pose=i<2?`sit`:`feed`,n.pose=i<2?`feed`:`sit`,u.wag=1),(r===`chew`||r===`catch`&&i>1.6||r===`pluck`&&o===2&&i>1.4)&&(u.pose=`feed`,u.wag=1)}else{let e=l>7&&Math.sin(d*1.4)>.91,r=1+(l-7)*.91-(e?.72:0),i=n.yaw+.52*Math.sin(d);u.move(n.x-r*Math.sin(i),n.z-r*Math.cos(i),t,6.6,.26),e?u.lift=.27*Math.max(0,Math.sin(d*1.4))**16:u.speed<.25?u.pose=Math.sin(d)>.45?`dig`:`sit`:u.lift=.22*Math.max(0,Math.sin(d*3.2))**8}}}},A=[R(-7,19),R(5,28),R(10,39)],j=[R(-3,9),R(-3,23),R(6,33),R(12,41)],M=u[16],N=[];for(let e=0;e<3;e++){let t=e?A[e-1]:R(),n=A[e],r=j[e];N.push({kind:`call`,from:t,to:t,instant:!0,round:e},{kind:`join`,from:t,duration:2.3,round:e},{kind:`march`,from:t,to:n,arrive:!0,round:e}),e<2&&N.push({kind:`stand`,from:n,to:n,round:e,radius:2},{kind:`sky`,from:n,round:e,duration:14,az:e?1.52:-1.42},{kind:`hide`,from:n,duration:5,round:e}),N.push({kind:`carry`,from:n,to:r,round:e},{kind:`return`,from:r,to:n,round:e,arrive:!0},{kind:`release`,from:n,duration:3.5,round:e})}N.push({kind:`cloud`,from:A[2],to:R(10,49),arrive:!0,round:3},{kind:`fall`,from:R(10,49),duration:2.2,round:3},{kind:`rescue`,from:R(10,49),to:j[3],round:3},{kind:`escape`,from:j[3],to:M,arrive:!0,round:3},{kind:`sweep`,from:M,duration:3.5,round:3},{kind:`den`,from:R()});var ee=[8,9,7,7],P=e=>ee[e],e={sky:`noon`,steps:N,onEnter(e){let t=e.kind;if(e.carried=t===`return`||t===`escape`&&!e.rescue?P(e.round):-1,t===`rescue`&&(e.foe.x=j[3].x,e.foe.z=j[3].z),(t===`stand`||t===`fall`||t===`sweep`)&&e.sound(`wing`),t===`hide`&&e.sound(`soil`),(t===`escape`||t===`rescue`)&&e.sound(`sky`),t===`escape`&&e.rescue){e.carried=-1;let t=e.actors[3];t.x=M.x+1,t.z=M.z,e.hold=0}if(t===`carry`||t===`rescue`){let t=e.actors[P(e.round)],n=j[e.round];t.x=n.x,t.z=n.z}e.speedLimit=t===`march`||t===`cloud`?3.6:t===`return`?4.4:8},guide(e){let t=e.kind;e.steps[0]=`call`,e.steps[1]=t===`sky`?`sky`:`stand`,e.steps[2]=`carry`,e.slot=t===`call`||t===`march`||t===`cloud`?0:e.watch||t===`stand`?1:2,(t===`march`||t===`cloud`)&&(e.steps[0]=`walk`),t===`return`&&(e.steps[2]=`head`),t===`escape`&&(e.steps[2]=`hole`),t===`rescue`&&e.action&&(e.action=`carry`),e.mark=e.steps[e.slot]},onTick(e,t){if((e.kind===`rescue`||e.kind===`escape`)&&!e.rescue&&e.helping){let t=e.kind===`escape`;e.rescue=!0,e.penalty++,e.sound(`kit`),t&&(e.foe.x=e.hero.x,e.foe.z=e.hero.z),e.enter(N.findIndex(e=>e.kind===`escape`)),t&&(e.helping=e.assisted=!0)}return!1},actors(e,t){let n=e.kind,r=e.hero,o=e.round,s=e.time,c=e.actors[1],l=e.actors[3],u=j[o];for(let t=1;t<7;t++)e.actors[t].sink=2;o===3&&(c.sink=0,c.x=M.x-1,c.z=M.z,c.pose=`stand`,c.yaw=a(c,r),e.rescue&&(l.sink=0,e.carried!==7&&n===`escape`?(l.move(e.foe.x,e.foe.z,t,13),i(l,e.foe)<.8&&(e.carried=7,e.sound(`kit`))):l.move(M.x+.84,M.z,t,10))),n===`fall`&&(r.pose=`stand`),n===`escape`&&Math.floor(s/2.7)!==Math.floor((s-t)/2.7)&&e.sound(`kit`),(n===`hide`||n===`sweep`)&&(r.pose=`dive`,r.sink=n===`hide`?z(Math.sin(Math.PI*s/5))*.54:z(s-.45)*1.52);for(let i=7;i<=9;i++){let a=e.actors[i],c=i===P(o),l=1.3+(i-7)*1.1;if(a.wag=a.lift=a.sink=0,a.pose=``,a.carrier=-1,e.rescue&&i===7&&e.carried<0&&n===`escape`)a.x=e.foe.x,a.z=e.foe.z,a.pose=`lie`,a.speed=0;else if(e.carried===i){a.roll=0,a.carrier=e.rescue?3:0,a.pose=`curl`,a.speed=0;let t=e.actors[a.carrier];a.x=t.x,a.z=t.z,a.yaw=t.yaw+1.57}else if(c&&n!==`call`&&n!==`join`&&n!==`return`&&n!==`release`&&n!==`sweep`)a.move(u.x,u.z,t,4),a.speed<.3&&(a.pose=o===3?`lie`:`feed`),n===`fall`&&(a.roll=.82*z(s*3));else{a.roll=0;let o=n===`hide`||n===`sweep`,c=o?e.def.from:r,u=r.yaw+(i-8)*.48;a.move(c.x-(o?(i-8)*.65:l*Math.sin(u)),c.z-(o?.28:l*Math.cos(u)),t,6.5,.16),o&&(a.pose=`dive`,a.sink=n===`sweep`?z(s*2)*1.5:Math.max(0,Math.sin(s*.63))*.58),n===`release`&&(a.wag=1,a.pose=`sit`)}}}},te=u[16],ne=u[17],re=R(10,66),ie=R(4,70),I=[{kind:`call`,from:re,to:R(10,73),instant:!0},{kind:`rally`,from:re,duration:8}];for(let e=0;e<6;e++){let t=e<3?R(10,66+e):R(4,70+e-3);e===3&&I.push({kind:`hood`,from:R(10,69),duration:5},{kind:`dodge`,from:R(10,69),to:R(12,69),instant:!0},{kind:`counter`,from:R(10,69),duration:5},{kind:`circle`,from:R(10,70),duration:6},{kind:`flank`,from:R(10,70),to:ie}),I.push({kind:`rock`,round:e,from:t,duration:2.6},{kind:`hop`,round:e,from:t,to:R(t.x,t.z+3),instant:!0},{kind:e===5?`highest`:`leap`,round:e,from:t,duration:e===5?3.2:2.4})}I.push({kind:`retreat`,from:R(4,73),duration:9},{kind:`gather`,from:R(4,73),duration:7},{kind:`move`,from:R(4,73),to:ne,arrive:!0},{kind:`stand`,from:ne,to:ne,instant:!0},{kind:`line`,from:ne,duration:12},{kind:`den`,from:R()});var L=e=>e.level===5&&(e.kind===`gather`||e.kind===`move`||e.kind===`stand`||e.kind===`line`);function ae(e){return e.time%1.6>=.82}function oe(e){return(e%2?1:-1)*Math.ceil(e/2)}function se(e){let t=oe(e>13?e-4:e),n=t*.8;return R(n,-.03*n*n-(Math.abs(t)%2?.95:.12))}function ce(e,t,n){let r=t===`highest`,i=t===`counter`,a=i&&e>=1.88,o=i?a?2.1:.62:.18,s=i?a?.86:.83:r?1.65:.82;if(!n)return(e-o)/s;let c=n*7%13/13*(r?.46:.23)-.06;return(e-o-c)/(s*(.74+.29*(n*5%11)/10))}var le={sky:`dusk`,steps:I,onEnter(e){let t=e.kind;if(e.foe.x=t===`circle`?10:t===`flank`?4:e.hero.x,e.foe.z=e.hero.z+2.85,t===`call`){e.sound(`kit`),e.actors[7].pose=`stand`;for(let t=1;t<18;t++){let n=e.actors[t];n.x=re.x+Math.sin(t*2.4)*12,n.z=re.z+Math.cos(t*2.4)*10}}if((t===`hood`||t===`dodge`||t===`circle`)&&e.sound(`hiss`),t===`move`&&(e.yaw=a(e.hero,ne),e.speedLimit=3),t===`flank`&&(e.yaw=0,e.speedLimit=3),t===`highest`||t===`leap`||t===`counter`)for(let t=1;t<18;t++){if(t>=10&&t<=13)continue;let n=e.actors[t],r=se(t);(i(n,e.hero)>11||e.intro===1)&&(n.x=e.hero.x+r.x,n.z=e.hero.z+r.z)}(t===`hop`||t===`stand`||t===`call`)&&(e.yaw=0)},guide(e){let t=e.kind;e.steps[0]=`call`,e.steps[1]=t===`dodge`?`dodge`:t===`flank`?`block`:`hop`,e.steps[2]=t===`stand`?`stand`:t===`move`?`hill`:`snake`,e.slot=t===`call`?0:L(e)?2:1,e.mark=e.steps[e.slot],t===`flank`&&(e.action=``)},press(e,t){let n=e.kind;if(n===`hop`){if(!ae(e))return e.recoil||(e.recoil=.4,e.origin.z+=.09,e.pulse=.15,e.sound(`step`),e.miss++),!0;e.sound(`heart`)}return n===`dodge`&&(--e.hero.z,e.missed=!1,e.sound(`wing`)),!1},onTick(e,t){let n=e.kind,r=e.hero,a=e.time;if(n===`hop`&&e.helping&&ae(e))return e.press(!0),!0;if((n===`hop`||n===`rock`)&&(r.z=e.origin.z+.21*Math.sin(a*Math.PI*1.25)),n===`move`&&(e.speedLimit=2.8+.65*Math.sin(a*1.2)),(n===`hop`||n===`rock`)&&a%1.6>=.82&&(a-t)%1.6<.82&&(e.sound(`heart`),e.pulse=.26),n===`dodge`){if(Math.abs(e.mx)>.32&&(r.x-=Math.sign(e.mx)*t*5,Math.abs(r.x-e.origin.x)>.85))return e.missed=!1,e.learn(`dodge`),e.enter(e.step+1),!0;if(a>3.4)return e.penalty=Math.max(e.penalty,1),e.knows(`dodge`)?(e.missed=!0,e.enter(e.step+1)):(e.time=0,e.show=!0,e.miss++,e.sound(`hiss`)),!0}if(n===`flank`){if(i(r,ie)<1.15)return e.hold+=t,r.speed=0,r.yaw=0,e.guide(),le.actors(e,t),e.hold>=2&&(e.helping||e.learn(`block`),e.enter(e.step+1)),!0;e.hold=0}return!1},actors(e,t){let n=e.hero,r=e.kind,i=e.time,o=L(e),s=Math.sin(i*Math.PI*1.25);r===`call`&&(e.foe.z=69+6*Math.exp(-i*.39)),(r===`leap`||r===`highest`||r===`counter`)&&function(e,t){let n=e.time,r=e.kind,i=e.hero,a=r===`highest`,o=r===`counter`,s=o?n<2?z((n-.62)/.83):1+z((n-2.1)/.86):z((n-.18)/(a?1.65:.82)),c=o?s*.58:s;i.z=e.origin.z+c,i.lift=Math.abs(Math.sin(s*Math.PI))*(a?1.48:.79),(s>=1&&!e.hold||o&&s===2&&e.hold===1)&&(e.hold++,e.pulse=.35,e.sound(`soil`),e.sound(`kit`)),e.foe.z=e.origin.z+2.8+c*1.45,o&&e.missed&&n<1.4&&(i.roll=2*Math.PI*z(n/1.25),i.x=e.origin.x+1.15*Math.sin(n*2.25))}(e,t),r===`circle`&&(e.foe.x=10-z(i/6)*6,e.foe.z=72+Math.sin(i*.55)*2),r===`retreat`&&(e.foe.x=4-i*1.45,e.foe.z=76+i*1.75),r===`flank`&&(e.foe.x=4,e.foe.z=73),(r===`hop`||r===`rock`)&&(n.lift=e.recoil?.23*Math.sin(e.recoil*7.85):0),n.pose=o?r===`line`?`stand`:``:r===`call`?`stand`:`puff`,r===`line`&&(n.yaw=-1.43);for(let c=1;c<18;c++){let l=e.actors[c],u=oe(c),d=c>=10&&c<=13;if(l.pose=``,l.lift=0,l.carrier=-1,l.wag=0,l.sink=0,r===`line`)l.move(n.x+.16*Math.sin(c*3),n.z+u*1.06,t,6),i>1.5+c*.34&&(l.pose=`stand`,l.yaw=-1.43);else if(o){if(d){l.carrier=c-9;let t=e.actors[l.carrier];l.x=t.x,l.z=t.z,l.pose=`curl`,l.speed=0;continue}let o=c>13?c-4:c,s=a(e.def.from,ne),u=1.36*o+.17*Math.sin(o*2.37),f=r===`gather`?a(n,ne):r===`stand`?a(I[I.length-4].from,ne):s,p=.52*Math.sin(o*2.1)+.23*Math.cos(i*.76+o);l.move(n.x-u*Math.sin(f)+p*Math.cos(f),n.z-u*Math.cos(f)-p*Math.sin(f),t,5.8,.12)}else if(d)l.x=te.x+(c-11.5)*.35,l.z=te.z,l.pose=`curl`,l.sink=1.5;else if(r===`call`)c===7?(l.x=10.95,l.z=64,l.pose=`stand`):l.pose=c%2?`dig`:`feed`;else{let o=se(c),u=n.z+o.z+(r===`hop`||r===`rock`?s*.22:0);if(l.move(n.x+o.x,u,t,r===`rally`?4:9,.035),l.pose=`puff`,l.lift=n.lift,l.yaw=a(l,e.foe),r===`leap`||r===`highest`||r===`counter`){let e=z(ce(i,r,c)),t=4*e*(1-e);l.lift=t*(r===`highest`?1.48:.79)*(.66+.41*(c*3%13)/12),l.yaw+=t*(.19+.28*Math.sin(c*2.3))*(c%2?1:-1)}r===`counter`&&e.missed&&c===6&&i<1.45&&l.move(n.x-1,n.z,t,8)}}}},t=(e,t,n,r)=>({x:e,y:t,rx:n,ry:r,f:t-r*.62}),ue=[t(0,-2.3,2.75,1.22),t(-6.1,-4,2.05,1),t(5.7,-3.9,1.95,.98),t(10.2,-2.2,1.25,.75),t(-2.5,-6.3,2.5,1.05),t(4.6,-7.2,3.5,1.42)],de=[[-4.3,.5,-3.2,-1.35,.44,0],[-3.2,-1.35,-1.5,-2.35,.46,0],[-2.2,-2.75,-4.8,-4.2,.42,1],[2.2,-2.75,4.6,-4.1,.42,2],[6.9,-3.9,9.6,-2.4,.4,3],[10.4,-1.9,11.4,.5,.42,3],[-5.4,-4.6,-3.8,-6.3,.4,4],[-.7,-6.6,2,-7.4,.44,5]],fe=ue.map(e=>()=>e.f+.075),pe=[[-.4,-1.75,9],[-2.9,-2.5,12.4],[-.4,-2.4,16.6],[1.9,-2.4,19.6],[1.7,-3.4,20.6],[1.7,-4,21.8]],me=[0,0,0,2,1,4],he=[0,2,3,4,6,7];function ge(e,t=!1){e.den&&!e.pause.stopped&&e.mode===`play`&&(t?(e.digs=3,e.finish()):e.digs!==3&&(e.digs++,e.sound(`dig`),e.flash=.38,e.progress++,e.idle=0,e.digs===3&&(e.openTime=e.time),e.guide()))}var n=(e,t,n,r=0,i=0)=>({id:e,size:t,look:n,kink:r,born:i}),_e=[n(`you`,1,{notch:-1}),n(`dad`,1.12,{tail:1,scar:1,tint:[.91,.84,.77]}),n(`mum`,1.06,{pale:1}),n(`aunt`,1,{mask:1.45}),n(`sister`,.96,{tint:[1.16,.81,.67]}),n(`brother`,1,{notch:1,tint:[.78,.86,.94]}),n(`little`,.86,{},.7),n(`pip`,.42,{mask:1.2},0,2),n(`dew`,.46,{pale:.8},0,2),n(`sun`,.5,{tail:1},0,2),n(`reed`,.3,{pale:.6},0,4),n(`ash`,.3,{mask:1.4},0,4),n(`clay`,.3,{tint:[1.1,.9,.8]},0,4),n(`seed`,.3,{tail:1},.3,4),n(`cousin1`,.74,{mask:1.35},0,5),n(`cousin2`,.8,{notch:1},0,5),n(`rover1`,.92,{tail:1},0,5),n(`rover2`,.95,{pale:.6},0,5)],B=[7,7,10,10,14,18];function ve(e,t){let n=_e[e];return n.born===2?t>=4?.78:n.size+.16*Math.max(0,t-2):n.size+(n.born===4&&t>=5?.13:0)}function ye(e,t){for(let n=0;n<B[t];n++){let r=e[n]??(e[n]={..._e[n],skills:[]});Object.assign(r,_e[n]),r.size=ve(n,t),n>=7&&n<=9&&t>=3&&!r.skills.includes(`scorpion`)&&r.skills.push(`scorpion`)}}var be=class{x=0;z=0;yaw=0;room=0;speed=0;rate=0;sink=0;pose=``;goal=R();via=R();hole=u[0];lift=0;roll=0;wag=0;carrier=-1;floor=0;onFloor=()=>this.floor;carriedAt(e,t){this.x=e.x,this.z=e.z,this.floor=e.y-.62*t}move(e,t,n,r=5,i=.08){let a=this.x,o=this.z;this.goal.x=e,this.goal.z=t,this.walk(n,r,i),this.speed=Math.hypot(this.x-a,this.z-o)/n,this.rate=this.speed>.05?z(et(Math.atan2(this.x-a,this.z-o)-this.yaw)/n,-8,8):0,this.yaw+=this.rate*n}walk(e,t,n=.1){let r=C(this,this.goal,this.via),o=i(this,r);if(o<=n){this.speed=0;return}let s=a(this,r),c=Math.min(o-n,t*e);this.x+=Math.sin(s)*c,this.z+=Math.cos(s)*c,S(this)}};function V(e){for(let t=0;t<e.actors.length;t++){let n=e.actors[t],r=(t%2?1:-1)*Math.ceil(t/2);if(n.room=n.lift=n.wag=n.roll=0,n.carrier=-1,n.x=r*.12,n.z=r*1.08,n.yaw=1.43,n.rate=n.speed=n.sink=0,n.pose=`sun`,e.mode===`title`){let i=+(t>=7);n.z=i?((t-7)%6-2.5)*.9:r*.96,n.x=i?t>=13?-1.15:.96:-.05*n.z*n.z,e.data.stars[4]&&(n.x=-61-n.x,n.z+=40,n.yaw=-1.43)}else n.pose=``,t?e.level>=3&&!e.den?(n.x=e.spawn.x+r*(t<7?1.85:.48),n.z=e.spawn.z+(t<7?4+t%3:-1-(t-7)*.65)):t===1&&!e.den&&!e.reunion?(n.x=e.level===1?c.x:s.x,n.z=e.level===1?c.z:s.z):e.den||(t>=7?(n.x=(t-8)*.56,n.z=0,n.sink=.78):e.reunion?(n.x=r*.73,n.z=.42):(n.x=e.hero.x+r*1.8,n.z=e.hero.z+2+t%3*1.8)):(n.x=e.spawn.x,n.z=e.spawn.z,n.yaw=e.yaw)}}function xe(e,t){if(e.mode===`title`||e.den)return;let n=e.alarm,r=e.time,o=e.hero,d=e.count;for(let f=1;f<d;f++){let p=e.actors[f],m=p.x,h=p.z,g=p.yaw,_=p.goal,v=e.clock*.75+f*2.71,y=3.2,b=.12;if(p.pose=``,_.x=m,_.z=h,e.reunion){let e=f>=7?(f-8)*.65:f*.88-2.9;_.x=f>=7?e:Math.sin(e)*2.3,_.z=f>=7?0:Math.cos(e)*2.3,p.sink=f>=7?z(.78-(r-(f-7)*.38)*.48,0,.78):Math.max(0,p.sink-t*2),p.pose=f>=7?`stand`:`feed`,y=6}else if(n)r<.3+f*.042?(p.pose=`stand`,p.hole=e.snake?u[7]:x(p)):(_.x=p.hole.x,_.z=p.hole.z,y=e.late&&f===6?8.8:14+f*.42,b=0,(p.sink>.2||i(p,_)<.56)&&(p.sink=Math.min(1.65,p.sink+t*3.4),p.pose=`dive`));else if(p.sink>0)p.sink=Math.max(0,p.sink-t*(p.sink<.9&&p.sink>.58?.31:1.2)),p.pose=`stand`;else if(e.level===1&&f===2&&e.step===0)_.x=2,_.z=Math.min(12,o.z+3.2),y=i(p,o)>4?0:3.5,p.pose=i(p,o)>4?`stand`:``;else if(e.kind===`sniff`&&f===(e.step===3?2:6))_.x=o.x+1.25,_.z=o.z+.3,y=5,p.pose=r<2?`feed`:`stand`;else if(e.level===1&&(e.kind===`flock`||e.kind===`stand`))p.pose=`stand`;else if(e.kind===`brother`&&f===6||e.kind===`gift`&&f===1)_.x=o.x+(f===1?-1.35:1.32),_.z=o.z+.3,y=4,p.pose=i(p,_)<.45?f===1?`feed`:`stand`:``;else if(f===1&&e.level===1)_.x=c.x,_.z=c.z,p.pose=`stand`;else if(f===1&&e.level===2&&e.step<=1)_.x=.9,_.z=0,y=3.8,i(p,_)<.4&&(p.pose=`lie`);else if(e.startle>0)p.pose=`stand`;else{let t=e.level===1&&(e.step>=15||e.kind===`empty`)&&f===6,n=e.level===2?s:t?e.kind===`empty`?o:l[2]:e.step<2&&f===2?l[0]:o,r=t?1.42:3.7+f*.37,a=f*2.39+.34*Math.sin(v*.6);_.x=n.x+r*Math.sin(a),_.z=n.z+r*Math.cos(a),t&&(_.x=n.x+1.35,_.z=n.z+.32),e.snake&&f===6&&(_.x=-3,_.z=12);let c=i(p,_);y=c>6?10:2.5,b=.65,c<1&&(p.pose=t?`sit`:Math.floor(e.clock/3)%6==f-1?`stand`:Math.sin(v)>.25?`dig`:`feed`)}if(!n&&!e.reunion&&p.sink===0){let t=m-o.x,n=h-o.z,r=-t*Math.sin(e.yaw)-n*Math.cos(e.yaw),i=t*Math.cos(e.yaw)-n*Math.sin(e.yaw);if(r>0&&r<3.8&&Math.abs(i)<1||r<0&&r>-4&&Math.abs(i)<-r*.58){let t=i<0?-2:2;_.x=m+Math.cos(e.yaw)*t,_.z=h-Math.sin(e.yaw)*t,y=6}}if(p.walk(t,y,b),p.sink<.25&&!n||n&&i(p,p.hole)>1.15){for(let t=0;t<d;t++){let n=e.actors[t];if(f===t||n.sink>.35)continue;let r=i(p,n),a=.47*(_e[f].size+_e[t].size);if(r<a){let e=(a-r)/(r||1);p.x+=r?(p.x-n.x)*e:a,p.z+=(p.z-n.z)*e}}S(p)}p.speed=Math.min(18,Math.hypot(p.x-m,p.z-h)/t),p.rate=z(et((p.speed>.1?Math.atan2(p.x-m,p.z-h):e.reunion?a(p,u[0]):a(p,o))-g)/t,-9,9),p.yaw+=p.rate*t}}var H=[`sleep`,`nursery`,`exit`,`cool`,`hall`],Se=[[0,1,4,10,11,12,15,16,17,18,19],[0,1,3,4,7,8,12,13,14,15]],Ce=`meerkat-family.v1`;function we(){return{version:1,chapterFormat:2,stamp:0,level:1,step:0,penalty:0,stars:[0,0,0,0,0],members:_e.slice(0,7).map(e=>({...e,skills:[]})),rooms:[],settings:{left:!1,help:!0,eco:!1,sound:!0}}}var Te=class{data=we();key=Ce;blocked=!1;store;constructor(e){this.store=e;try{let t=e?.getItem(Ce);if(t){let e=JSON.parse(t);if(e.version!==1||!Number.isSafeInteger(e.stamp)||!Array.isArray(e.members)||e.members.length<7||!e.members.every(e=>Array.isArray(e?.skills))||!Array.isArray(e.stars)||!Number.isInteger(e.level)||e.level<1||e.chapterFormat>2||e.level>5)throw Error();e.stars=H.map((t,n)=>Math.max(0,Math.min(3,Number(e.stars[n])||0)));let n=Math.max(e.stars.findLastIndex(e=>e>0)+1,e.level-1);e.chapterFormat||(e.step=Se[e.level-1]?.[e.step]??0,n>=2&&(e.level=3,e.step=0)),e.rooms=H.slice(0,n),ye(e.members,n),this.data={...this.data,...e,settings:{...this.data.settings,...e.settings}}}}catch{this.blocked=!0}}isolate(e=!1){if(this.key===`meerkat-family.v1`||e){this.key=Ce+`.test`,this.data=e?we():structuredClone(this.data),this.blocked=!1;try{this.data.stamp=JSON.parse(this.store?.getItem(this.key)||`null`)?.stamp||0}catch{this.blocked=!0}}}write(){if(this.blocked||!this.store)return!1;try{let e=JSON.parse(this.store.getItem(this.key)||`null`);if((e?.stamp??0)!==this.data.stamp||e&&e.version!==1)return this.blocked=!0,!1;let t=Math.max(Date.now(),this.data.stamp+1);return this.store.setItem(this.key,JSON.stringify({...this.data,stamp:t})),this.data.stamp=t,!0}catch{return!1}}},Ee=class{manual=!1;portal=!1;hidden=!1;get stopped(){return this.manual||this.portal||this.hidden}message(e,t,n){return e.origin!==n||e.source!==t||e.data?.type!==`portal-pause`||typeof e.data.paused!=`boolean`?!1:(this.portal=e.data.paused,!0)}},r=u[5],tt=R(0,1.5),nt=R(-7,25),rt=R(12,32),it=[{sky:`dawn`,steps:[{kind:`dig`,from:tt,to:l[0]},{kind:`eat`,from:l[0],duration:6},{kind:`trail`,from:l[0],to:R(-4,18),arrive:!0},{kind:`sniff`,from:R(-4,18),duration:4.5},{kind:`dig`,from:R(-4,18),to:nt},{kind:`empty`,from:nt,duration:6},{kind:`stand`,from:nt,to:nt,instant:!0},{kind:`flock`,from:nt,duration:6},{kind:`trail`,from:nt,to:R(5,30),arrive:!0},{kind:`dig`,from:R(5,30),to:l[1]},{kind:`unearth`,from:l[1],duration:2.4},{kind:`pounce`,from:l[1],to:rt},{kind:`bite`,from:R(15,32),duration:3.6},{kind:`trail`,from:R(15,32),to:R(6,42),arrive:!0},{kind:`sniff`,from:R(6,42),duration:4},{kind:`dig`,from:R(6,42),to:l[2]},{kind:`share`,from:l[2],duration:7},{kind:`hole`,from:l[2],to:r},{kind:`dive`,from:r,to:r,duration:1},{kind:`den`,from:R()}]},{sky:`morning`,steps:[{kind:`stand`,from:R(0,1.5),to:s},{kind:`birds`,from:s,duration:10},{kind:`horizon`,from:s,duration:7,az:-.64},{kind:`sky`,from:s,duration:18,az:-1.06},{kind:`flight`,from:s,duration:6},{kind:`brother`,from:s,duration:9},{kind:`survey`,from:s,duration:10,az:1.54},{kind:`snake`,from:s,duration:15,az:2.36},{kind:`flight`,from:s,duration:6},{kind:`gust`,from:s,duration:10,az:-1.52},{kind:`dust`,from:s,duration:7,az:2.4},{kind:`gift`,from:s,duration:10},{kind:`sky`,from:s,duration:10,az:1.082},{kind:`hole`,from:s,to:u[0]},{kind:`dive`,from:u[0],to:u[0],duration:1},{kind:`kits`,from:R(0,-2.1),duration:7},{kind:`den`,from:R()}]},k,e,le],at=class{journal;pause=new Ee;actors=_e.map(()=>new be);hero=this.actors[0];mode=`title`;level=1;step=0;clock=0;time=0;yaw=0;rise=0;intro=0;epoch=0;target=R();via=R();dest=R();goal=R();height=0;dist=0;delta=0;digs=0;openTime=0;recoil=0;pulse=0;hold=0;rescue=!1;carried=-1;foe=R();origin=R();missed=!1;speedLimit=8;get round(){return this.def.round??0}get freeLook(){return this.kind===`horizon`||this.kind===`dust`||this.kind===`survey`||this.kind===`gust`}get day(){return this.mode===`title`?this.data.rooms.length:this.den?this.level:this.level-1}rooms=0;steps=[`walk`,`dig`,`hole`];slot=0;action=``;mark=``;skill=``;mx=0;my=0;follow=!1;go=!1;idle=0;away=0;miss=0;helping=!1;assisted=!1;startle=0;flash=0;penalty=0;retry=!1;late=!1;locked=!1;turned=!1;retries=0;recover=0;correct=0;show=!1;best=1/0;last=1/0;stars=0;progress=0;success=0;beat=0;sound=e=>{};constructor(e=new Te){this.journal=e,this.home()}get data(){return this.journal.data}get stage(){return it[this.level-1]}get def(){return this.stage.steps[this.step]}get kind(){return this.mode===`title`?`title`:this.def.kind}get spawn(){return this.def.from}get watch(){return this.freeLook||this.kind===`sky`||this.kind===`snake`||this.kind===`birds`}get snake(){return this.kind===`snake`||this.kind===`flight`&&this.step===8}get alarm(){return this.recover>0||this.kind===`flight`||this.kind===`hole`||this.kind===`dive`}get den(){return this.kind===`den`}get reunion(){return this.kind===`kits`}get count(){return this.reunion?10:this.mode===`title`?this.data.members.length:this.den?B[this.level]:this.level===5?18:B[this.level-1]}get live(){return this.recover<=0&&this.mode===`play`&&(this.den?this.digs<3:this.watch||!!this.def.to&&this.kind!==`dive`)}get stuck(){return this.live&&!this.den&&(this.idle>=23||this.miss>=4||this.retries>=2)}requestHelp(){this.stuck&&!this.pause.stopped&&(this.clear(),this.helping=this.assisted=!0,this.action&&this.kind!==`rescue`?this.press(!0):this.watch&&(this.follow=!0))}get demo(){return this.live?this.watch?this.freeLook?!this.turned||Math.abs(this.delta)>=.3:!this.locked||!!this.action:this.den||!!this.action||this.show||!this.knows(this.skill)||this.idle>=5||this.miss>=2||this.helping:!1}knows(e){return this.data.members[0].skills.includes(e)}learn(e){!e||this.assisted||this.helping||(this.success++,this.knows(e)||(this.data.members[0].skills.push(e),this.journal.write()))}clear(){this.mx=this.my=0,this.follow=this.go=!1}home(){this.mode=`title`,this.carried=-1,this.clear(),this.pause.manual=!1,this.time=this.rise=this.intro=0,this.epoch++,V(this)}play(e=this.data.level,t=this.data.step){this.level=z(Math.trunc(e)||1,1,it.length),this.mode=`play`,this.pause.manual=!1,this.penalty=this.level===this.data.level&&t===this.data.step?this.data.penalty:0,this.stars=0,this.retry=!1,this.recover=0,this.startle=0,this.rise=0,this.yaw=0,this.intro=1,this.success=0,this.retries=0,this.rescue=!1,this.carried=-1,this.missed=!1,this.recoil=this.pulse=0,this.enter(this.stage.steps[t]?t:0,!0)}enter(e,t=!1){this.step=e,this.time=0,this.progress++,this.clear(),this.resetCoach(),this.locked=this.turned=!1,this.correct=this.hold=0,this.speedLimit=8,this.hero.pose=``,this.hero.speed=this.hero.lift=this.hero.roll=this.hero.sink=0;let n=this.kind,r=this.hero;(n===`dig`||n===`trail`||n===`give`||n===`hole`||this.level===4)&&(this.show=!0);let i=t||this.den||this.reunion;if(i&&(this.epoch++,V(this)),(n===`hole`||n===`dive`&&t)&&(r.hole=x(r)),this.goal=n===`hole`||n===`dive`?r.hole:this.def.to??this.def.from,i&&(this.watch||n===`flight`?(this.yaw=e>=4?-1:0,this.rise=1):this.def.to&&(this.yaw=a(r,this.goal)),r.yaw=this.yaw,this.reunion)){r.yaw=0,this.yaw=0;for(let e=1;e<7;e++)this.actors[e].sink=1.15}if(this.den&&function(e){let t=e.rooms=e.level;e.digs=e.openTime=0;let n=ue.map(()=>[]);for(let r=0;r<e.count;r++){let e=r%t;t===2&&(r===2||r>=7)&&(e=0),t>=3&&(r===2||r>=7&&r<=13)&&(e=2),(r===4||r===5)&&(e=me[t]),n[e].push(r)}n.forEach((t,n)=>t.forEach((r,i)=>{let a=e.actors[r],o=function(e,t,n){let r=ue[e],i=n<2?0:(t/(n-1)-.5)*2;return{x:r.x+i*r.rx*.7,z:-.6-.3*(t*2%3),yaw:.55*Math.sin(t*2.9)-i*.35}}(n,i,t.length),s=r>=10&&r<=13;a.room=n,a.x=o.x,a.z=o.z,a.yaw=o.yaw,a.floor=ue[n].f+.075,a.pose=n===1?`curl`:n===4||n===2&&r===2?`lie`:`sit`,n===2&&(r===2&&(a.x=ue[n].x),s&&(a.x=ue[n].x+(r-11.5)*.31,a.z=-.5,a.yaw=Math.PI,a.pose=`feed`))}))}(this),this.level===1&&e===0&&(this.speedLimit=2.55),this.origin.x=r.x,this.origin.z=r.z,n===`hole`||n===`flight`){for(let e=1;e<7;e++)this.actors[e].hole=this.snake?u[7]:u[0];this.level===1&&(this.late=!1,this.sound(`sky`))}(n===`birds`||n===`hole`||n===`flock`)&&this.sound(`wing`),n===`snake`&&this.sound(`hiss`),n===`sky`&&!this.recover&&this.sound(`eagle`),n===`den`&&this.sound(`soil`),(n===`kits`||n===`share`)&&this.sound(`kit`),this.den||this.stage.onEnter?.(this),this.guide(),(this.data.level<=this.level||this.data.stars[4])&&(this.data.level=this.level,this.data.step=this.retry&&n===`flight`?e-1:e,this.data.penalty=this.penalty,this.journal.write())}resetCoach(){this.show=!1,this.idle=this.away=this.miss=0,this.best=this.last=1/0,this.helping=this.assisted=!1}finish(){this.mode=`win`,this.stars=Math.max(1,3-this.penalty),this.sound(`win`),this.clear();let e=this.data,t=this.level-1;e.stars[t]=Math.max(this.stars,e.stars[t]||0),e.rooms=H.slice(0,Math.max(this.level,e.rooms.length)),ye(e.members,e.rooms.length),e.level>this.level&&!e.stars[4]||(e.level=this.level===it.length?1:Math.max(e.level,this.level+1),e.step=0,e.penalty=0),this.journal.write()}next(){this.level<it.length?this.play(this.level+1,0):this.home()}guide(){let e=this.kind,t=this.hero,n=this.target,r=this.def,o=this.goal;if(n.x=o.x,n.z=o.z,this.height=0,this.den){let e=ue[this.level];n.x=e.x,n.z=0,this.height=e.y-.93,this.dist=i(t,n),this.delta=0,this.via.x=n.x,this.via.z=0,this.action=this.live?`dig`:``,this.skill=this.mark=`dig`,this.steps[0]=`dig`,this.steps[1]=`hole`,this.steps[2]=`head`,this.slot=0;return}if(e===`pounce`){let e=Math.min(1,this.time/10)*Math.PI*4;n.x+=3*Math.cos(e),n.z+=3*Math.sin(e)}if(this.freeLook)e===`horizon`?(n.x=-32,n.z=54,this.height=y(n.x,n.z)+6):(n.x=t.x+21*Math.sin(r.az),n.z=t.z+21*Math.cos(r.az),this.height=y(n.x,n.z)+(e===`survey`?1.3:3.6));else if(this.watch){let t=z(this.time/r.duration),i=(r.az??.72)+.17*Math.sin(t*5),a=this.snake?27-23*t:e===`birds`?14+t*13:78-71*t,o=this.level===4?r.from:s;n.x=o.x+a*Math.sin(i),n.z=o.z+a*Math.cos(i),this.snake?(n.x=-3+(1-t)*24,n.z=12-(1-t)*15+Math.sin(t*13)):this.height=y(s.x,s.z)+2.3+(e===`birds`?t*9:this.step===12?a*(.53-.35*t):a*.245)}this.height||=y(n.x,n.z)+.35,this.dist=i(t,n),this.delta=et(a(t,n)-this.yaw),C(t,n,this.via);let c=r.instant||this.dist<=(r.radius??(e===`hole`?2.1:e===`stand`?1.1:e===`pounce`?1.85:1.35));this.action=this.live?this.watch?this.locked&&e!==`birds`?e:``:c?e:``:``,(this.freeLook||r.arrive||e===`pounce`&&this.time<10)&&(this.action=``),this.mark=this.watch?this.snake?`snake`:`sky`:e,this.slot=e===`hole`||this.watch?2:this.action||e===`pounce`?1:0,this.steps[0]=this.level===1?`walk`:`hill`,this.steps[1]=this.level===1?e===`pounce`?`pounce`:e===`stand`?`stand`:`dig`:`stand`,this.steps[2]=this.level===1||e===`hole`?`hole`:this.snake?`snake`:`sky`,this.level===1&&e===`stand`&&(this.slot=1),this.level===1&&e===`trail`&&(this.mark=`walk`),this.level>=3&&this.stage.guide?.(this),this.watch&&!this.action&&(this.mark=this.steps[this.slot]=`look`),this.skill=this.action||(this.watch?`look`:`walk`),this.action&&(this.follow=this.go=!1)}grab(){this.clear(),this.intro=0,this.helping=this.assisted=!1,this.away=0}stick(e,t){this.pause.stopped||(this.mx=e,this.my=t,(e||t)&&(this.follow=this.go=!1,this.intro=0))}tap(e,t){this.live&&!this.pause.stopped&&(this.grab(),this.action||this.kind===`birds`&&this.locked?this.press():this.watch||e===void 0||t===void 0||Math.hypot(e-this.target.x,t-this.target.z)<2.8?this.follow=!0:(this.go=!0,this.dest.x=e,this.dest.z=t))}press(e=!1){if(!this.live||this.pause.stopped)return;if(this.intro=0,e||(this.helping=this.assisted=!1),this.den){ge(this),!e&&this.digs===3&&this.learn(`excavate`);return}if(this.stage.press?.(this,e))return;let t=this.kind;t===`birds`&&this.locked?this.startle<=0&&(this.startle=1,this.sound(`sky`)):this.action?(e||this.learn(this.action),this.flash=.38,this.sound(t===`call`?`sky`:t===`carry`||t===`give`||t===`rescue`?`kit`:t===`stand`?`peep`:t===`hole`?`soil`:t===`pounce`?`bite`:t),this.watch&&(this.retries=0,this.late=this.time>this.def.duration*.68,this.retry=!1,this.late&&(this.penalty=Math.max(1,this.penalty))),this.enter(this.step+1)):this.miss++}steer(e){let t=this.hero,n=this.kind,r=t.x,o=t.z,s=t.yaw,c=Math.min(1,Math.hypot(this.mx,this.my)),l=c>.08||this.follow||this.go,u=this.watch?Math.abs(this.delta)*6:this.dist;u<this.best-.18&&(!this.watch||l)&&(this.best=u,this.helping||(this.idle=0),this.progress++),this.idle+=e,this.idle>=3&&(this.show=!0),!this.watch&&!this.action&&l&&this.dist<9&&this.clock>this.beat&&(this.beat=this.clock+.48+this.dist*.16,this.sound(`peep`)),this.away=c&&u>this.last+.001?this.away+e:Math.max(0,this.away-e*.5),this.last=u;let d=this.data.settings.help;if(this.idle>=20&&this.idle-e<20&&(this.show=!0,this.sound(`peep`)),this.watch){let n=this.follow?z(this.delta*3,-1,1):-this.mx;(this.follow||Math.abs(n)>.05)&&(this.turned=!0),this.locked||(this.yaw+=e*n*2.45),!this.freeLook&&this.turned&&Math.abs(et(a(t,this.target)-this.yaw))<(d?.38:.23)&&!this.locked&&(this.locked=!0,this.learn(`look`),this.resetCoach(),this.follow=!1,this.sound(`peep`)),this.freeLook&&this.turned&&Math.abs(this.delta)<.3&&this.correct===0&&(this.progress++,this.correct=1,this.learn(`look`)),this.locked&&(this.yaw+=this.delta*Math.min(1,e*9));let r=et(this.yaw-t.yaw);Math.abs(r)>.7&&(t.yaw+=z(r,-3*e,3*e)),t.pose=`stand`}else{let r=this.helping||this.follow,o=a(t,this.via),s=r?n===`hole`?15:n===`pounce`?8:this.helping?6.8:5.2:c*(n===`hole`?16:8);!r&&this.go?(o=a(t,C(t,this.dest,t.via)),s=5.5,i(t,this.dest)<.3&&(this.go=!1)):r||(o=this.yaw+Math.atan2(-this.mx,this.my),d&&Math.abs(et(o-a(t,this.via)))<.45&&(o=a(t,this.via))),s=Math.min(s,this.speedLimit),r&&this.dist<.25&&(s=0),!r&&this.away>1.05&&d&&Math.abs(et(o-a(t,this.via)))>1.57&&(s=Math.min(s,.52)),(this.action||n===`pounce`&&this.dist<.8)&&(s=0),l&&!this.helping&&s>0&&Math.abs(et(o-a(t,this.via)))<.45&&!this.knows(`walk`)?(this.correct+=s*e,this.correct>1.5&&this.learn(`walk`)):this.correct=0,s>0&&(t.x+=Math.sin(o)*s*e,t.z+=Math.cos(o)*s*e,S(t));let u=s>0?o:a(t,this.target);t.yaw+=z(et(u-t.yaw),-e*10,e*10),this.dist>.2&&n!==`flank`&&(this.yaw+=z(this.delta,-e*3.8,e*3.8)),t.pose=this.alarm&&this.time<.45?`stand`:``;let f=!!this.action;if(this.guide(),!f&&this.action&&(l&&!this.helping&&this.learn(`walk`),this.follow=this.go=!1,this.resetCoach(),this.flash=.26,this.sound(`peep`)),this.def.arrive&&this.dist<=(this.def.radius??1.25)&&s>0){this.helping||this.learn(`walk`),this.flash=.3,this.sound(`peep`),this.enter(this.step+1);return}}t.rate=et(t.yaw-s)/e,t.speed=Math.hypot(t.x-r,t.z-o)/e,this.guide()}tick(e){if(this.pause.stopped||e<=0||(this.clock+=e,this.time+=e,this.mode!==`play`))return;if(this.recoil=Math.max(0,this.recoil-e),this.pulse=Math.max(0,this.pulse-e),this.startle=Math.max(0,this.startle-e),this.flash=Math.max(0,this.flash-e),this.intro=Math.max(0,this.intro-e),this.den){{let t=this,n=t.rooms,r=t.time,i=t.digs===3;t.idle+=e;for(let n=7;n<Math.min(t.count,10);n++){let i=t.actors[n];i.x+=Math.sin(r*2+n)*e*.32,i.yaw=.8*Math.sin(r*1.2+n),i.speed=.27}if(i){if(n===2)for(let n of[2,7,8,9]){let i=t.actors[n],a=z((r-t.openTime-.15-(n===2?0:(n-7)*.19))/2.4),o=ue[2].x+(n===2?0:(n-8)*.5);i.x+=(o-i.x)*Math.min(1,e/Math.max(e,2.4*(1-a))),i.floor=ue[0].f+.075+(ue[2].f-ue[0].f)*z((i.x-2.2)/2.4),i.room=2,i.speed=a<1?2:0,i.yaw=a<1?1.57:n===2?0:Math.PI,i.pose=a<1?``:n===2?`lie`:`feed`}let i=de[he[n]],a=ue[n],o=ue[me[n]];for(let s=4;s<=5;s++){let c=t.actors[s],l=r-t.openTime-(s-4)*.53,u=z((l-.52)/1.4);c.room=n,c.pose=l<.5?`stand`:l>2.6?`lie`:``,c.speed=l<0||l>2.6?0:2.4;let d=a.x+(s===4?-.4:.4),f=z((l-1.92)/.68);if(l>=0){let t=z(l/.52);c.x=l<.52?c.x+(i[0]-c.x)*Math.min(1,e/(.53-l)):i[0]+(i[2]-i[0])*u+(d-i[2])*f,c.z=-.85,c.yaw=Math.sign(i[2]-i[0])*1.57*(1-f),c.floor=o.f+.075+(i[1]-.24-o.f)*t+(i[3]-i[1])*u+(a.f-i[3]+.24)*f}}}(i&&r-t.openTime>3.9||r>=12&&t.knows(`excavate`)&&!i)&&ge(t,!0)}return}if(this.stage.onTick?.(this,e))return;if(this.recover>0){this.stage.actors?this.stage.actors(this,e):xe(this,e),this.recover=Math.max(0,this.recover-e),this.recover||(this.time=0,this.guide(),this.sound(`eagle`));return}let t=this.kind,n=this.hero,r=this.time,i=this.def.duration;if(this.rise=z(this.rise+(this.watch||t===`flight`||t===`brother`||t===`gift`||t===`flock`?1:-1)*e/.7),this.live){if(this.guide(),this.steer(e),t!==this.kind)return}else{if(n.speed=n.rate=0,t===`flight`&&(n.pose=`stand`,this.yaw+=z(et(a(n,this.snake?u[7]:u[0])-this.yaw),-e*3.2,e*3.2)),t===`eat`||t===`unearth`||t===`share`||t===`bite`){let i=t===`bite`?r+1.2:r;n.pose=i<1.2?`dig`:i<2.35?`feed`:`shake`,i>=1.75&&i-e<1.75&&this.sound(`bite`)}if(t===`dive`){n.pose=`dive`,n.sink=z((r-.12)*2.6)*1.5;let t=this.goal;n.x+=(t.x-n.x)*e*8,n.z+=(t.z-n.z)*e*8}t===`sniff`&&(n.pose=r<2?`feed`:`shake`),t===`empty`&&(n.pose=r<2.6?`dig`:r<4.4?`shake`:`sit`),(t===`brother`||t===`flock`||t===`gift`)&&(n.pose=t===`gift`&&r>6?`feed`:`stand`),t===`kits`&&(n.pose=`sit`),t===`bite`&&r<.32&&(n.x+=Math.sin(n.yaw)*e*2.1,n.z+=Math.cos(n.yaw)*e*2.1)}this.stage.actors?this.stage.actors(this,e):xe(this,e),t!==this.kind||!i||r<i||((t===`birds`&&!this.locked||this.freeLook&&!this.correct)&&!this.knows(`look`)?(this.time=0,this.show=!0,this.miss++):this.watch&&!this.freeLook&&t!==`birds`&&(this.retries++,this.sound(t),this.penalty=Math.max(1,this.penalty),this.retry=this.late=!0,this.step===12||this.level===4)?(this.startle=1,this.recover=3.45,this.enter(this.step)):t===`flight`&&this.retry?(this.retry=!1,this.enter(this.step-1)):this.enter(this.step+1))}},ot=`attached`,st=`detached`,ct=1e3,lt=1001,ut=1002,dt=1003,ft=1004,pt=1005,mt=1006,ht=1007,gt=1008,U=1009,_t=1010,vt=1011,yt=1012,bt=1013,xt=1014,St=1015,Ct=1016,wt=1017,Tt=1018,Et=1020,en=35902,tn=35899,nn=1021,rn=1022,an=1023,on=1026,sn=1027,cn=1028,ln=1029,un=1030,dn=1031,fn=1033,pn=33776,mn=33777,hn=33778,gn=33779,_n=35840,vn=35841,yn=35842,bn=35843,xn=36196,Sn=37492,Cn=37496,wn=37488,Tn=37489,En=37490,er=37491,tr=37808,nr=37809,rr=37810,ir=37811,ar=37812,or=37813,sr=37814,cr=37815,lr=37816,ur=37817,dr=37818,fr=37819,pr=37820,mr=37821,hr=36492,gr=36494,_r=36495,vr=36283,yr=36284,br=36285,xr=36286,Sr=2300,Cr=2301,wr=2302,Tr=2303,Er=2400,ei=2401,ti=2402,ni=3200,ri=3201,ii=`srgb`,ai=`srgb-linear`,oi=`linear`,si=`srgb`,ci=7680,li=35044,ui=35048,di=2e3;function fi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var pi={};function mi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function hi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=hi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=hi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function gi(...e){let t=e.join(` `);t in pi||(pi[t]=!0,W(...e))}var _i={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},yi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),bi=1234567,xi=Math.PI/180,Si=180/Math.PI;function Ci(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(yi[e&255]+yi[e>>8&255]+yi[e>>16&255]+yi[e>>24&255]+`-`+yi[t&255]+yi[t>>8&255]+`-`+yi[t>>16&15|64]+yi[t>>24&255]+`-`+yi[n&63|128]+yi[n>>8&255]+`-`+yi[n>>16&255]+yi[n>>24&255]+yi[r&255]+yi[r>>8&255]+yi[r>>16&255]+yi[r>>24&255]).toLowerCase()}function wi(e,t,n){return Math.max(t,Math.min(n,e))}function Ti(e,t){return(e%t+t)%t}function Ei(e,t,n){return(1-n)*e+n*t}function ea(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function ta(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var na={DEG2RAD:xi,RAD2DEG:Si,generateUUID:Ci,clamp:wi,euclideanModulo:Ti,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Ei,damp:function(e,t,n,r){return Ei(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Ti(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(bi=e);let t=bi+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*xi},radToDeg:function(e){return e*Si},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ta,denormalize:ea},K=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wi(this.x,e.x,t.x),this.y=wi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wi(this.x,e,t),this.y=wi(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ra=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(aa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(aa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wi(this.x,e.x,t.x),this.y=wi(this.y,e.y,t.y),this.z=wi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wi(this.x,e,t),this.y=wi(this.y,e,t),this.z=wi(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ia.copy(this).projectOnVector(e),this.sub(ia)}reflect(e){return this.sub(ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ia=new q,aa=new ra,J=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return gi(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(oa.makeScale(e,t)),this}rotate(e){return gi(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return gi(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oa=new J,sa=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ca=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),la=function(){let e={enabled:!0,workingColorSpace:ai,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ua(e.r),e.g=ua(e.g),e.b=ua(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=da(e.r),e.g=da(e.g),e.b=da(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?oi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return gi(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return gi(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ai]:{primaries:t,whitePoint:r,transfer:oi,toXYZ:sa,fromXYZ:ca,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:r,transfer:si,toXYZ:sa,fromXYZ:ca,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),e}();function ua(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function da(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fa,pa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fa===void 0&&(fa=fi(`canvas`)),fa.width=e.width,fa.height=e.height;let t=fa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=fi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ua(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ua(t[e]/255)*255):t[e]=ua(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ma=0,ha=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ga(r[t].image)):e.push(ga(r[t]))}else e=ga(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ga(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?pa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var _a=0,va=new q,ya=class e extends vi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=lt,i=lt,a=mt,o=gt,s=an,c=U,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_a++}),this.uuid=Ci(),this.name=``,this.source=new ha(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ct:e.x-=Math.floor(e.x);break;case lt:e.x=e.x<0?0:1;break;case ut:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ct:e.y-=Math.floor(e.y);break;case lt:e.y=e.y<0?0:1;break;case ut:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ya.DEFAULT_IMAGE=null,ya.DEFAULT_MAPPING=300,ya.DEFAULT_ANISOTROPY=1;var ba=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wi(this.x,e.x,t.x),this.y=wi(this.y,e.y,t.y),this.z=wi(this.z,e.z,t.z),this.w=wi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wi(this.x,e,t),this.y=wi(this.y,e,t),this.z=wi(this.z,e,t),this.w=wi(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ba(0,0,e,t),this.scissorTest=!1,this.viewport=new ba(0,0,e,t),this.textures=[];let r=new ya({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ha(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sa=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ca=class extends ya{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dt,this.minFilter=dt,this.wrapR=lt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wa=class extends ya{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dt,this.minFilter=dt,this.wrapR=lt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ta=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ea.setFromMatrixColumn(e,0).length(),i=1/Ea.setFromMatrixColumn(e,1).length(),a=1/Ea.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(to,e,no)}lookAt(e,t,n){let r=this.elements;return ao.subVectors(e,t),ao.lengthSq()===0&&(ao.z=1),ao.normalize(),ro.crossVectors(n,ao),ro.lengthSq()===0&&(Math.abs(n.z)===1?ao.x+=1e-4:ao.z+=1e-4,ao.normalize(),ro.crossVectors(n,ao)),ro.normalize(),io.crossVectors(ao,ro),r[0]=ro.x,r[4]=io.x,r[8]=ao.x,r[1]=ro.y,r[5]=io.y,r[9]=ao.y,r[2]=ro.z,r[6]=io.z,r[10]=ao.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ea.set(r[0],r[1],r[2]).length(),o=Ea.set(r[4],r[5],r[6]).length(),s=Ea.set(r[8],r[9],r[10]).length();i<0&&(a=-a),eo.copy(this);let c=1/a,l=1/o,u=1/s;return eo.elements[0]*=c,eo.elements[1]*=c,eo.elements[2]*=c,eo.elements[4]*=l,eo.elements[5]*=l,eo.elements[6]*=l,eo.elements[8]*=u,eo.elements[9]*=u,eo.elements[10]*=u,t.setFromRotationMatrix(eo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=di,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=di,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ea=new q,eo=new Ta,to=new q(0,0,0),no=new q(1,1,1),ro=new q,io=new q,ao=new q,oo=new Ta,so=new ra,co=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return so.setFromEuler(this),this.setFromQuaternion(so,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};co.DEFAULT_ORDER=`XYZ`;var lo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},uo=0,fo=new q,po=new ra,mo=new Ta,ho=new q,go=new q,_o=new q,vo=new ra,yo=new q(1,0,0),bo=new q(0,1,0),xo=new q(0,0,1),So={type:`added`},Co={type:`removed`},wo={type:`childadded`,child:null},To={type:`childremoved`,child:null},Eo=class e extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=Ci(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new co,r=new ra,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ta},normalMatrix:{value:new J}}),this.matrix=new Ta,this.matrixWorld=new Ta,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.multiply(po),this}rotateOnWorldAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.premultiply(po),this}rotateX(e){return this.rotateOnAxis(yo,e)}rotateY(e){return this.rotateOnAxis(bo,e)}rotateZ(e){return this.rotateOnAxis(xo,e)}translateOnAxis(e,t){return fo.copy(e).applyQuaternion(this.quaternion),this.position.add(fo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yo,e)}translateY(e){return this.translateOnAxis(bo,e)}translateZ(e){return this.translateOnAxis(xo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mo.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ho.copy(e):ho.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mo.lookAt(go,ho,this.up):mo.lookAt(ho,go,this.up),this.quaternion.setFromRotationMatrix(mo),r&&(mo.extractRotation(r.matrixWorld),po.setFromRotationMatrix(mo),this.quaternion.premultiply(po.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?G(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(So),wo.child=e,this.dispatchEvent(wo),wo.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Co),To.child=e,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mo.multiply(e.parent.matrixWorld)),e.applyMatrix4(mo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(So),wo.child=e,this.dispatchEvent(wo),wo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,_o),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,vo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Eo.DEFAULT_UP=new q(0,1,0),Eo.DEFAULT_MATRIX_AUTO_UPDATE=!0,Eo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var es=class extends Eo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ts={type:`move`},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ts)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new es;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rs={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},is={h:0,s:0,l:0},as={h:0,s:0,l:0};function os(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ss=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,la.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=la.workingColorSpace){return this.r=e,this.g=t,this.b=n,la.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=la.workingColorSpace){if(e=Ti(e,1),t=wi(t,0,1),n=wi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=os(i,r,e+1/3),this.g=os(i,r,e),this.b=os(i,r,e-1/3)}return la.colorSpaceToWorking(this,r),this}setStyle(e,t=ii){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){let n=rs[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}copyLinearToSRGB(e){return this.r=da(e.r),this.g=da(e.g),this.b=da(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return la.workingToColorSpace(cs.copy(this),e),Math.round(wi(cs.r*255,0,255))*65536+Math.round(wi(cs.g*255,0,255))*256+Math.round(wi(cs.b*255,0,255))}getHexString(e=ii){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=la.workingColorSpace){la.workingToColorSpace(cs.copy(this),t);let n=cs.r,r=cs.g,i=cs.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=la.workingColorSpace){return la.workingToColorSpace(cs.copy(this),t),e.r=cs.r,e.g=cs.g,e.b=cs.b,e}getStyle(e=ii){la.workingToColorSpace(cs.copy(this),e);let t=cs.r,n=cs.g,r=cs.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(as);let n=Ei(is.h,as.h,t),r=Ei(is.s,as.s,t),i=Ei(is.l,as.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cs=new ss;ss.NAMES=rs;var ls=class extends Eo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new co,this.environmentIntensity=1,this.environmentRotation=new co,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},us=new q,ds=new q,fs=new q,ps=new q,ms=new q,hs=new q,gs=new q,_s=new q,vs=new q,ys=new q,bs=new ba,xs=new ba,Ss=new ba,Cs=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),us.subVectors(e,t),r.cross(us);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){us.subVectors(r,t),ds.subVectors(n,t),fs.subVectors(e,t);let a=us.dot(us),o=us.dot(ds),s=us.dot(fs),c=ds.dot(ds),l=ds.dot(fs),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ps)!==null&&ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ps)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ps.x),s.addScaledVector(a,ps.y),s.addScaledVector(o,ps.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return bs.setScalar(0),xs.setScalar(0),Ss.setScalar(0),bs.fromBufferAttribute(e,t),xs.fromBufferAttribute(e,n),Ss.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bs,i.x),a.addScaledVector(xs,i.y),a.addScaledVector(Ss,i.z),a}static isFrontFacing(e,t,n,r){return us.subVectors(n,t),ds.subVectors(e,t),us.cross(ds).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return us.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),us.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ms.subVectors(r,n),hs.subVectors(i,n),_s.subVectors(e,n);let s=ms.dot(_s),c=hs.dot(_s);if(s<=0&&c<=0)return t.copy(n);vs.subVectors(e,r);let l=ms.dot(vs),u=hs.dot(vs);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ms,a);ys.subVectors(e,i);let f=ms.dot(ys),p=hs.dot(ys);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(hs,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return gs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(gs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ms,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ws=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Es.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Es.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Es.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Es):Es.fromBufferAttribute(r,t),Es.applyMatrix4(e.matrixWorld),this.expandByPoint(Es);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Es),Es.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sc),cc.subVectors(this.max,sc),tc.subVectors(e.a,sc),nc.subVectors(e.b,sc),rc.subVectors(e.c,sc),ic.subVectors(nc,tc),ac.subVectors(rc,nc),oc.subVectors(tc,rc);let t=[0,-ic.z,ic.y,0,-ac.z,ac.y,0,-oc.z,oc.y,ic.z,0,-ic.x,ac.z,0,-ac.x,oc.z,0,-oc.x,-ic.y,ic.x,0,-ac.y,ac.x,0,-oc.y,oc.x,0];return!dc(t,tc,nc,rc,cc)||(t=[1,0,0,0,1,0,0,0,1],!dc(t,tc,nc,rc,cc))?!1:(lc.crossVectors(ic,ac),t=[lc.x,lc.y,lc.z],dc(t,tc,nc,rc,cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Es).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Es).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ts)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ts=[new q,new q,new q,new q,new q,new q,new q,new q],Es=new q,ec=new ws,tc=new q,nc=new q,rc=new q,ic=new q,ac=new q,oc=new q,sc=new q,cc=new q,lc=new q,uc=new q;function dc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){uc.fromArray(e,a);let o=i.x*Math.abs(uc.x)+i.y*Math.abs(uc.y)+i.z*Math.abs(uc.z),s=t.dot(uc),c=n.dot(uc),l=r.dot(uc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fc=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),pc=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&W(`DataUtils.toHalfFloat(): Value out of range.`),e=wi(e,-65504,65504),fc.floatView[0]=e;let t=fc.uint32View[0],n=t>>23&511;return fc.baseTable[n]+((t&8388607)>>fc.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return fc.uint32View[0]=fc.mantissaTable[fc.offsetTable[t]+(e&1023)]+fc.exponentTable[t],fc.floatView[0]}(e)}},mc=new q,hc=new K,gc=0,_c=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=li,this.updateRanges=[],this.gpuType=St,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyMatrix3(e),this.setXY(t,hc.x,hc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.applyMatrix3(e),this.setXYZ(t,mc.x,mc.y,mc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.applyMatrix4(e),this.setXYZ(t,mc.x,mc.y,mc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.applyNormalMatrix(e),this.setXYZ(t,mc.x,mc.y,mc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.transformDirection(e),this.setXYZ(t,mc.x,mc.y,mc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ea(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ta(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ea(t,this.array)),t}setX(e,t){return this.normalized&&(t=ta(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ea(t,this.array)),t}setY(e,t){return this.normalized&&(t=ta(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ea(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ta(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ea(t,this.array)),t}setW(e,t){return this.normalized&&(t=ta(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ta(t,this.array),n=ta(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ta(t,this.array),n=ta(n,this.array),r=ta(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=ta(t,this.array),n=ta(n,this.array),r=ta(r,this.array),i=ta(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},vc=class extends _c{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yc=class extends _c{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends _c{constructor(e,t,n){super(new Float32Array(e),t,n)}},bc=new ws,xc=new q,Sc=new q,Cc=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xc.subVectors(e,this.center);let t=xc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xc.copy(e.center).add(Sc)),this.expandByPoint(xc.copy(e.center).sub(Sc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wc=0,Tc=new Ta,Ec=new Eo,el=new q,tl=new ws,nl=new ws,rl=new q,il=class e extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wc++}),this.uuid=Ci(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?yc:vc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tc.makeRotationFromQuaternion(e),this.applyMatrix4(Tc),this}rotateX(e){return Tc.makeRotationX(e),this.applyMatrix4(Tc),this}rotateY(e){return Tc.makeRotationY(e),this.applyMatrix4(Tc),this}rotateZ(e){return Tc.makeRotationZ(e),this.applyMatrix4(Tc),this}translate(e,t,n){return Tc.makeTranslation(e,t,n),this.applyMatrix4(Tc),this}scale(e,t,n){return Tc.makeScale(e,t,n),this.applyMatrix4(Tc),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(el).negate(),this.translate(el.x,el.y,el.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tl.setFromBufferAttribute(n),this.morphTargetsRelative?(rl.addVectors(this.boundingBox.min,tl.min),this.boundingBox.expandByPoint(rl),rl.addVectors(this.boundingBox.max,tl.max),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(tl.min),this.boundingBox.expandByPoint(tl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(tl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nl.setFromBufferAttribute(n),this.morphTargetsRelative?(rl.addVectors(tl.min,nl.min),tl.expandByPoint(rl),rl.addVectors(tl.max,nl.max),tl.expandByPoint(rl)):(tl.expandByPoint(nl.min),tl.expandByPoint(nl.max))}tl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rl.fromBufferAttribute(a,t),o&&(el.fromBufferAttribute(e,t),rl.add(el)),r=Math.max(r,n.distanceToSquared(rl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _c(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let c=new q,l=new q,u=new q,d=new K,f=new K,p=new K,m=new q,h=new q;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new q,y=new q,b=new q,x=new q;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _c(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rl.fromBufferAttribute(e,t),rl.normalize(),e.setXYZ(t,rl.x,rl.y,rl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _c(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},al=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=li,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},ol=new q,sl=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix4(e),this.setXYZ(t,ol.x,ol.y,ol.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyNormalMatrix(e),this.setXYZ(t,ol.x,ol.y,ol.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.transformDirection(e),this.setXYZ(t,ol.x,ol.y,ol.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ea(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ta(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ta(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ta(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ta(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ta(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ea(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ea(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ea(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ea(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ta(t,this.array),n=ta(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ta(t,this.array),n=ta(n,this.array),r=ta(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ta(t,this.array),n=ta(n,this.array),r=ta(r,this.array),i=ta(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){mi(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new _c(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mi(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cl=new q,ll=new q,ul=new J,dl=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cl.subVectors(n,t).cross(ll.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ul.getNormalMatrix(e),r=this.coplanarPoint(cl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fl=0,pl=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fl++}),this.uuid=Ci(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ss(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ss().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new dl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ml=new q,hl=new q,gl=new q,_l=new q,vl=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ml)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ml.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ml.copy(this.origin).addScaledVector(this.direction,t),ml.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hl.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),_l.copy(this.origin).sub(hl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gl),o=_l.dot(this.direction),s=-_l.dot(gl),c=_l.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hl).addScaledVector(gl,d),f}intersectSphere(e,t){if(e.radius<0)return null;ml.subVectors(e.center,this.origin);let n=ml.dot(this.direction),r=ml.dot(ml)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ml)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,F=1/w,te=T-ee*D,ne=E-P*D,re=O-ee*A,ie=k-P*A,I=j-ee*N,L=M-P*N,ae=I*ie-L*re,oe=te*L-ne*I,se=re*ne-ie*te;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=F*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yl=class extends pl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ss(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new co,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bl=new Ta,xl=new vl,Sl=new Cc,Cl=new q,wl=new q,Tl=new q,El=new q,eu=new q,tu=new q,nu=new q,ru=new q,iu=class extends Eo{constructor(e=new il,t=new yl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){tu.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(eu.fromBufferAttribute(s,e),a?tu.addScaledVector(eu,r):tu.addScaledVector(eu.sub(t),r))}t.add(tu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(i),xl.copy(e.ray).recast(e.near),Sl.containsPoint(xl.origin)===!1&&(xl.intersectSphere(Sl,Cl)===null||xl.origin.distanceToSquared(Cl)>(e.far-e.near)**2)||(bl.copy(i).invert(),xl.copy(e.ray).applyMatrix4(bl),(n.boundingBox===null||xl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=au(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=au(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=au(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=au(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function au(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,wl),e.getVertexPosition(c,Tl),e.getVertexPosition(l,El);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ru.copy(s),ru.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ru);return c<n.near||c>n.far?null:{distance:c,point:ru.clone(),object:e}}(e,t,n,r,wl,Tl,El,nu);if(u){let e=new q;Cs.getBarycoord(nu,wl,Tl,El,e),i&&(u.uv=Cs.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=Cs.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=Cs.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};Cs.getNormal(wl,Tl,El,t.normal),u.face=t,u.barycoord=e}return u}var ou=new ba,su=new ba,cu=new ba,lu=new ba,uu=new Ta,du=new q,fu=new Cc,pu=new Ta,mu=new vl,hu=class extends iu{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ot,this.bindMatrix=new Ta,this.bindMatrixInverse=new Ta,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ws),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,du),this.boundingBox.expandByPoint(du)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,du),this.boundingSphere.expandByPoint(du)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(r),e.ray.intersectsSphere(fu)!==!1&&(pu.copy(r).invert(),mu.copy(e.ray).applyMatrix4(pu),this.boundingBox===null||mu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,mu))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ba,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():W(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;su.fromBufferAttribute(r.attributes.skinIndex,e),cu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ou.copy(t),t.set(0,0,0,0)):(ou.set(...t,1),t.set(0,0,0)),ou.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=cu.getComponent(e);if(r!==0){let i=su.getComponent(e);uu.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(lu.copy(ou).applyMatrix4(uu),r)}}return t.isVector4&&(t.w=ou.w),t.applyMatrix4(this.bindMatrixInverse)}},gu=class extends Eo{constructor(){super(),this.isBone=!0,this.type=`Bone`}},_u=class extends ya{constructor(e=null,t=1,n=1,r,i,a,o,s,c=dt,l=dt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vu=new Ta,yu=new Ta,bu=class e{constructor(e=[],t=[]){this.uuid=Ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){W(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Ta)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Ta;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:yu;vu.multiplyMatrices(i,t[r]),vu.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _u(t,e,e,an,St);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(W(`Skeleton: No bone found with UUID:`,r),i=new gu),this.bones.push(i),this.boneInverses.push(new Ta().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},xu=class extends _c{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Su=new Ta,Cu=new Ta,wu=[],Tu=new ws,Eu=new Ta,ed=new iu,td=new Cc,nd=class extends iu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Eu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ws),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Su),Tu.copy(e.boundingBox).applyMatrix4(Su),this.boundingBox.union(Tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Su),td.copy(e.boundingSphere).applyMatrix4(Su),this.boundingSphere.union(td)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ed.geometry=this.geometry,ed.material=this.material,ed.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),td.copy(this.boundingSphere),td.applyMatrix4(n),e.ray.intersectsSphere(td)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Su),Cu.multiplyMatrices(n,Su),ed.matrixWorld=Cu,ed.raycast(e,wu);for(let e=0,n=wu.length;e<n;e++){let n=wu[e];n.instanceId=i,n.object=this,t.push(n)}wu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _u(new Float32Array(r*this.count),r,this.count,cn,St));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rd=new Cc,id=new K(.5,.5),ad=new q,od=class{constructor(e=new dl,t=new dl,n=new dl,r=new dl,i=new dl,a=new dl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rd)}intersectsSprite(e){return rd.center.set(0,0,0),rd.radius=.7071067811865476+id.distanceTo(e.center),rd.applyMatrix4(e.matrixWorld),this.intersectsSphere(rd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ad.x=r.normal.x>0?e.max.x:e.min.x,ad.y=r.normal.y>0?e.max.y:e.min.y,ad.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ad)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sd=class extends ya{constructor(e,t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},cd=class extends sd{constructor(e,t,n,r,i,a){super(e,t,n,i,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=lt,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ld=class extends sd{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,301),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},ud=class extends ya{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dd=class extends ya{constructor(e,t,n=xt,r,i,a,o=dt,s=dt,c,l=on,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fd=class extends dd{constructor(e,t=xt,n=301,r,i,a=dt,o=dt,s,c=on){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pd=class extends ya{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},md=class e extends il{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hd=class e extends il{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gd=class e extends il{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Y(i,3)),this.setAttribute(`normal`,new Y(i.slice(),3)),this.setAttribute(`uv`,new Y(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},_d=class e extends gd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vd=class e extends gd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yd=class e extends il{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=wi(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`uv`,new Y(o,2)),this.setAttribute(`normal`,new Y(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},bd=class e extends gd{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xd=class e extends il{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Sd=class e extends il{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Td(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Td(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wd(e){let t={};for(let n=0;n<e.length;n++){let r=Cd(e[n]);for(let e in r)t[e]=r[e]}return t}function Td(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ed(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:la.workingColorSpace}var ef={clone:Cd,merge:wd},tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rf=class extends pl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tf,this.fragmentShader=nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ss().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ba().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ta().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},af=class extends rf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},of=class extends pl{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new ss(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ss(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new co,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sf=class extends pl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ni,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cf=class extends pl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function uf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var df=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ff=class extends df{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Er,endingEnd:Er}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ei:i=e,o=2*t-n;break;case ti:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ei:a=e,s=2*n-t;break;case ti:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hf=class extends df{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vf(n,t,g,y,r);i[p]=gf(x,o,_,b,m)}return i}};function gf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _f(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_f(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lf(t,this.TimeBufferType),this.values=lf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lf(e.times,Array),values:lf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),uf(e.settings)&&(n.settings={inTangents:lf(e.settings.inTangents,Array),outTangents:lf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case wr:t=this.InterpolantFactoryMethodSmooth;break;case Tr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return wr;case this.InterpolantFactoryMethodBezier:return Tr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;uf(this.settings)&&(bf(this.settings.inTangents,e),bf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,uf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yf.prototype.ValueTypeName=``,yf.prototype.TimeBufferType=Float32Array,yf.prototype.ValueBufferType=Float32Array,yf.prototype.DefaultInterpolation=Cr;var xf=class extends yf{constructor(e,t,n){super(e,t,n)}};xf.prototype.ValueTypeName=`bool`,xf.prototype.ValueBufferType=Array,xf.prototype.DefaultInterpolation=Sr,xf.prototype.InterpolantFactoryMethodLinear=void 0,xf.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}};Sf.prototype.ValueTypeName=`color`;var Cf=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}};Cf.prototype.ValueTypeName=`number`;var wf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ra.slerpFlat(i,0,a,c-o,a,c,s);return i}},Tf=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wf(this.times,this.values,this.getValueSize(),e)}};Tf.prototype.ValueTypeName=`quaternion`,Tf.prototype.InterpolantFactoryMethodSmooth=void 0;var Ef=class extends yf{constructor(e,t,n){super(e,t,n)}};Ef.prototype.ValueTypeName=`string`,Ef.prototype.ValueBufferType=Array,Ef.prototype.DefaultInterpolation=Sr,Ef.prototype.InterpolantFactoryMethodLinear=void 0,Ef.prototype.InterpolantFactoryMethodSmooth=void 0;var ep=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}};ep.prototype.ValueTypeName=`vector`;var tp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(np(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!np(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function np(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var rp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ip=class{constructor(e){this.manager=e===void 0?rp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ip.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ap={},op=class extends Error{constructor(e,t){super(e),this.response=t}},sp=class extends ip{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=tp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(ap[e]!==void 0){ap[e].push({onLoad:t,onProgress:n,onError:r});return}ap[e]=[],ap[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&W(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=ap[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new op(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{tp.add(`file:${e}`,t);let n=ap[e];delete ap[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=ap[e];if(n===void 0)throw this.manager.itemError(e),t;delete ap[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},cp=new WeakMap,lp=class extends ip{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=tp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=cp.get(a);e===void 0&&(e=[],cp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=fi(`img`);function s(){l(),t&&t(this);let n=cp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}cp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),tp.remove(`image:${e}`);let n=cp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}cp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),tp.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},up=class extends ip{constructor(e){super(e)}load(e,t,n,r){let i=new ya,a=new lp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},dp=class extends Eo{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ss(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fp=new Ta,pp=new q,mp=new q,hp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=U,this.map=null,this.mapPass=null,this.matrix=new Ta,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new od,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new ba(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(pp),mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){fp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gp=new q,_p=new ra,vp=new q,yp=class extends Eo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ta,this.projectionMatrix=new Ta,this.projectionMatrixInverse=new Ta,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gp,_p,vp),vp.x===1&&vp.y===1&&vp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gp,_p,vp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(gp,_p,vp),vp.x===1&&vp.y===1&&vp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gp,_p,vp.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bp=new q,xp=new K,Sp=new K,Cp=class extends yp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Si*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Si*2*Math.atan(Math.tan(xi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bp.x,bp.y).multiplyScalar(-e/bp.z),bp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bp.x,bp.y).multiplyScalar(-e/bp.z)}getViewSize(e,t){return this.getViewBounds(e,xp,Sp),t.subVectors(Sp,xp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wp=class extends yp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tp=class extends hp{constructor(){super(new wp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ep=class extends dp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Eo.DEFAULT_UP),this.updateMatrix(),this.target=new Eo,this.shadow=new Tp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},em=class extends il{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},tm=-90,nm=1,rm=class extends Eo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cp(tm,nm,e,t);r.layers=this.layers,this.add(r);let i=new Cp(tm,nm,e,t);i.layers=this.layers,this.add(i);let a=new Cp(tm,nm,e,t);a.layers=this.layers,this.add(a);let o=new Cp(tm,nm,e,t);o.layers=this.layers,this.add(o);let s=new Cp(tm,nm,e,t);s.layers=this.layers,this.add(s);let c=new Cp(tm,nm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},im=class extends Cp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},am=RegExp(`[\\[\\]\\.:\\/]`,`g`),om=`[^\\[\\]\\.:\\/]`,sm=`((?:WC+[\\/:])*)`.replace(`WC`,om),cm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,om),lm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,om),um=RegExp(`^`+sm+`([^\\[\\]:\\/]+)?`+cm+lm+`$`),dm=[`material`,`materials`,`bones`,`map`],fm=class{constructor(e,t,n){let r=n||pm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(am,``)}static parseTrackName(e){let t=um.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);dm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pm.Composite=fm,pm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pm.prototype.GetterByBindingType=[pm.prototype._getValue_direct,pm.prototype._getValue_array,pm.prototype._getValue_arrayElement,pm.prototype._getValue_toArray],pm.prototype.SetterByBindingTypeAndVersioning=[[pm.prototype._setValue_direct,pm.prototype._setValue_direct_setNeedsUpdate,pm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pm.prototype._setValue_array,pm.prototype._setValue_array_setNeedsUpdate,pm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pm.prototype._setValue_arrayElement,pm.prototype._setValue_arrayElement_setNeedsUpdate,pm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pm.prototype._setValue_fromArray,pm.prototype._setValue_fromArray_setNeedsUpdate,pm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mm=class extends al{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function hm(e,t,n,r){let i=function(e){switch(e){case U:case _t:return{byteLength:1,components:1};case yt:case vt:case Ct:return{byteLength:2,components:1};case wt:case Tt:return{byteLength:2,components:4};case xt:case bt:case St:return{byteLength:4,components:1};case en:case tn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case nn:return e*t;case cn:case ln:return e*t/i.components*i.byteLength;case un:case dn:return e*t*2/i.components*i.byteLength;case rn:return e*t*3/i.components*i.byteLength;case an:case fn:return e*t*4/i.components*i.byteLength;case pn:case mn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hn:case gn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vn:case bn:return Math.max(e,16)*Math.max(t,8)/4;case _n:case yn:return Math.max(e,8)*Math.max(t,8)/2;case xn:case Sn:case wn:case Tn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Cn:case En:case er:case tr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case rr:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ir:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ar:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case or:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case sr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case cr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case lr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ur:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case dr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case pr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case mr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case hr:case gr:case _r:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vr:case yr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case br:case xr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function gm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _m(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Z={common:{diffuse:{value:new ss(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ss(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new ss(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new ss(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},vm={basic:{uniforms:wd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:wd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new ss(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:wd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new ss(0)},specular:{value:new ss(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:wd([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new ss(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:wd([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new ss(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:wd([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:wd([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:wd([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:wd([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:wd([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:wd([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:wd([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:wd([Z.lights,Z.fog,{color:{value:new ss(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};vm.physical={uniforms:wd([vm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new ss(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new ss(0)},specularColor:{value:new ss(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var ym={r:0,b:0,g:0},bm=new Ta,xm=new J;xm.set(-1,0,0,0,1,0,0,0,1);function Sm(e,t,n,r,i,a){let o=new ss(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(ym,Ed(e)),n.buffers.color.setClear(ym.r,ym.g,ym.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new iu(new md(1,1,1),new rf({name:`BackgroundCubeMaterial`,uniforms:Cd(vm.backgroundCube.uniforms),vertexShader:vm.backgroundCube.vertexShader,fragmentShader:vm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xm),l.material.toneMapped=la.getTransfer(i.colorSpace)!==si,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new iu(new xd(2,2),new rf({name:`BackgroundMaterial`,uniforms:Cd(vm.background.uniforms),vertexShader:vm.background.vertexShader,fragmentShader:vm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=la.getTransfer(i.colorSpace)!==si,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Cm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Tm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Em(e){let t=this,n=null,r=0,i=!1,a=!1,o=new dl,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var eh=4,th=6,nh=20,rh=256,ih=new wp,ah=new ss,oh=null,sh=0,ch=0,lh=!1,uh=new q,dh=new q,fh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=uh}=i;oh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(oh,sh,ch),this._renderer.xr.enabled=lh,e.scissorTest=!1,mh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mt,minFilter:mt,generateMipmaps:!1,type:Ct,format:an,colorSpace:ai,depthBuffer:!1},r=ph(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=function(e){let t=[],n=[],r=e,i=e-eh+1+th;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?dh.set(1,r,n):e===1?dh.set(-n,1,-r):e===2?dh.set(-n,r,1):e===3?dh.set(-1,r,-n):e===4?dh.set(-n,-1,r):dh.set(n,r,-1),dh.toArray(l,(e*6+t)*3)}}let u=new il;u.setAttribute(`position`,new _c(c,3)),u.setAttribute(`outputDirection`,new _c(l,3)),n.push(new iu(u,null)),r>eh&&r--}return{lodMeshes:n,sizeLods:t}}(r)),this._blurMaterial=function(e,t,n){return new rf({name:`SphericalGaussianBlur`,defines:{SAMPLES:nh,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:_h(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new rf({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:rh,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_h(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new iu(new il,e);this._renderer.compile(t,ih)}_sceneToCubeUV(e,t,n,r,i){let a=new Cp(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(ah),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new iu(new md,new yl({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(ah),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;mh(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;mh(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ih)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-eh?n-d+eh:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,mh(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,ih),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,mh(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,ih)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];mh(t,3*l*(r>this._lodMax-eh?r-this._lodMax+eh:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,ih)}};function ph(e,t,n){let r=new Sa(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function mh(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function hh(){return new rf({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function gh(){return new rf({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _h(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var vh=class extends Sa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ud(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new md(5,5,5),i=new rf({name:`CubemapFromEquirect`,uniforms:Cd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new iu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=mt),new rm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function yh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new fh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xh(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?yc:vc)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function Sh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ch(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function wh(e,t,n){let r=new WeakMap,i=new ba;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ca(h,p,m,u);g.type=St,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new K(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Th(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Eh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function eg(e,t,n,r,i,a){let o=new Sa(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new il;l.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let u=new af({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new iu(l,u),f=new wp(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new Sa(t,n,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),c=new Sa(t,n,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},la.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=Eh[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var tg=new ya,ng=new dd(1,1),rg=new Ca,ig=new wa,ag=new ud,og=[],sg=[],cg=new Float32Array(16),lg=new Float32Array(9),ug=new Float32Array(4);function dg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=og[i];if(a===void 0&&(a=new Float32Array(i),og[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mg(e,t){let n=sg[t];n===void 0&&(n=new Int32Array(t),sg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2fv(this.addr,t),pg(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fg(n,t))return;e.uniform3fv(this.addr,t),pg(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4fv(this.addr,t),pg(n,t)}}function yg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;ug.set(r),e.uniformMatrix2fv(this.addr,!1,ug),pg(n,r)}}function bg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;lg.set(r),e.uniformMatrix3fv(this.addr,!1,lg),pg(n,r)}}function xg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;cg.set(r),e.uniformMatrix4fv(this.addr,!1,cg),pg(n,r)}}function Sg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2iv(this.addr,t),pg(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fg(n,t))return;e.uniform3iv(this.addr,t),pg(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4iv(this.addr,t),pg(n,t)}}function Eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2uiv(this.addr,t),pg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fg(n,t))return;e.uniform3uiv(this.addr,t),pg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4uiv(this.addr,t),pg(n,t)}}function r_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(ng.compareFunction=n.isReversedDepthBuffer()?518:515,a=ng):a=tg,n.setTexture2D(t||a,i)}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ig,i)}function a_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ag,i)}function o_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rg,i)}function s_(e,t){e.uniform1fv(this.addr,t)}function c_(e,t){let n=dg(t,this.size,2);e.uniform2fv(this.addr,n)}function l_(e,t){let n=dg(t,this.size,3);e.uniform3fv(this.addr,n)}function u_(e,t){let n=dg(t,this.size,4);e.uniform4fv(this.addr,n)}function d_(e,t){let n=dg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function f_(e,t){let n=dg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function p_(e,t){let n=dg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function m_(e,t){e.uniform1iv(this.addr,t)}function h_(e,t){e.uniform2iv(this.addr,t)}function g_(e,t){e.uniform3iv(this.addr,t)}function __(e,t){e.uniform4iv(this.addr,t)}function v_(e,t){e.uniform1uiv(this.addr,t)}function y_(e,t){e.uniform2uiv(this.addr,t)}function b_(e,t){e.uniform3uiv(this.addr,t)}function x_(e,t){e.uniform4uiv(this.addr,t)}function S_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i),o;fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ng:tg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function C_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i);fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ig,a[e])}function w_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i);fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ag,a[e])}function T_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i);fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rg,a[e])}var E_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hg;case 35664:return gg;case 35665:return _g;case 35666:return vg;case 35674:return yg;case 35675:return bg;case 35676:return xg;case 5124:case 35670:return Sg;case 35667:case 35671:return Cg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}(t.type)}},e1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return s_;case 35664:return c_;case 35665:return l_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return h_;case 35668:case 35672:return g_;case 35669:case 35673:return __;case 5125:return v_;case 36294:return y_;case 36295:return b_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}(t.type)}},t1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},n1=/(\w+)(\])?(\[|\.)?/g;function r1(e,t){e.seq.push(t),e.map[t.id]=t}function i1(e,t,n){let r=e.name,i=r.length;for(n1.lastIndex=0;;){let a=n1.exec(r),o=n1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){r1(n,l===void 0?new E_(s,e,t):new e1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new t1(s),r1(n,e)),n=e}}}var a1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);i1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function o1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var s1=37297,c1=0,l1=new J;function u1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var d1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},f1=new q;function p1(e){return e!==``}function m1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function h1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _1(e){return e.replace(g1,y1)}var v1=new Map;function y1(e,t){let n=X[t];if(n===void 0){let e=v1.get(t);if(e!==void 0)n=X[e],W(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return _1(n)}var b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x1(e){return e.replace(b1,S1)}function S1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var w1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T1={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},E1={302:`ENVMAP_MODE_REFRACTION`},e0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:T1[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:E1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e0[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(p1).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(p1).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(p1).join(`
`)).length>0&&(_+=`
`)):(g=[C1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(p1).join(`
`),_=[C1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=d1[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=function(e){la._getMatrix(l1,la.workingColorSpace,e);let t=`mat3( ${l1.elements.map(e=>e.toFixed(4))} )`;switch(la.getTransfer(e)){case oi:return[t,`LinearTransferOETF`];case si:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(la.getLuminanceCoefficients(f1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${f1.x.toFixed(4)}, ${f1.y.toFixed(4)}, ${f1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(p1).join(`
`)),o=_1(o),o=m1(o,n),o=h1(o,n),s=_1(s),s=m1(s,n),s=h1(s,n),o=x1(o),s=x1(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=o1(i,i.VERTEX_SHADER,y),S=o1(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=u1(i,x,`vertex`),n=u1(i,S,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new a1(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,s1)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c1++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var n0=0,r0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i0(e),t.set(e,n)),n}},i0=class{constructor(e){this.id=n0++,this.code=e,this.usedTimes=0}};function a0(e,t,n,r,i,a){let o=new lo,s=new r0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=vm[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),ee=h.isInstancedMesh===!0,P=h.isBatchedMesh===!0,F=!!i.map,te=!!i.matcap,ne=!!S,re=!!i.aoMap,ie=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,R=i.clearcoat>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=le&&!!i.anisotropyMap,ge=R&&!!i.clearcoatMap,z=R&&!!i.clearcoatNormalMap,_e=R&&!!i.clearcoatRoughnessMap,B=fe&&!!i.iridescenceMap,ve=fe&&!!i.iridescenceThicknessMap,ye=pe&&!!i.sheenColorMap,be=pe&&!!i.sheenRoughnessMap,V=!!i.specularMap,xe=!!i.specularColorMap,H=!!i.specularIntensityMap,Se=me&&!!i.transmissionMap,Ce=me&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,et=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:P,batchingColor:P&&h._colorsTexture!==null,instancing:ee,instancingColor:ee&&h.instanceColor!==null,instancingMorph:ee&&h.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:la.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:te,envMap:ne,envMapMode:ne&&S.mapping,envMapCubeUVHeight:C,aoMap:re,lightMap:ie,bumpMap:I,normalMap:L,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:he,clearcoat:R,clearcoatMap:ge,clearcoatNormalMap:z,clearcoatRoughnessMap:_e,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:B,iridescenceThicknessMap:ve,sheen:pe,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:V,specularColorMap:xe,specularIntensityMap:H,transmission:me,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:i.combine,mapUv:F&&m(i.map.channel),aoMapUv:re&&m(i.aoMap.channel),lightMapUv:ie&&m(i.lightMap.channel),bumpMapUv:I&&m(i.bumpMap.channel),normalMapUv:L&&m(i.normalMap.channel),displacementMapUv:ae&&m(i.displacementMap.channel),emissiveMapUv:oe&&m(i.emissiveMap.channel),metalnessMapUv:se&&m(i.metalnessMap.channel),roughnessMapUv:ce&&m(i.roughnessMap.channel),anisotropyMapUv:he&&m(i.anisotropyMap.channel),clearcoatMapUv:ge&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:z&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&m(i.sheenRoughnessMap.channel),specularMapUv:V&&m(i.specularMap.channel),specularColorMapUv:xe&&m(i.specularColorMap.channel),specularIntensityMapUv:H&&m(i.specularIntensityMap.channel),transmissionMapUv:Se&&m(i.transmissionMap.channel),thicknessMapUv:Ce&&m(i.thicknessMap.channel),alphaMapUv:Te&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(L||le),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(F||Te),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&la.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&la.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=vm[t];n=ef.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||s0),r.length>1&&r.sort(t||c0),i.length>1&&i.sort(t||c0)}}}function u0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l0,e.set(t,[i])):n>=r.length?(i=new l0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new ss};break;case`SpotLight`:n={position:new q,direction:new q,color:new ss,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new ss,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new ss,groundColor:new ss};break;case`RectAreaLight`:n={color:new ss,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}var f0=0;function p0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m0(e){let t=new d0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new Ta,o=new Ta;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(p0);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=f0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h0(e){let t=new m0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function g0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h0(e),t.set(n,[a])):r>=i.length?(a=new h0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v0=`uniform sampler2D shadow_pass;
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
}`,y0=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],b0=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],x0=new Ta,S0=new q,C0=new q;function w0(e,t,n){let r=new od,i=new K,a=new K,o=new ba,s=new sf,c=new cf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new rf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:_0,fragmentShader:v0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new il;m.setAttribute(`position`,new _c(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new iu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Sa(i.x,i.y,{format:un,type:Ct,minFilter:mt,magFilter:mt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new dd(i.x,i.y,St),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=on,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=dt,d.map.depthTexture.magFilter=dt}else l.isPointLight?(d.map=new vh(i.x),d.map.depthTexture=new fd(i.x,xt)):(d.map=new Sa(i.x,i.y),d.map.depthTexture=new dd(i.x,i.y,xt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=on,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=mt,d.map.depthTexture.magFilter=mt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=dt,d.map.depthTexture.magFilter=dt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),S0.setFromMatrixPosition(l.matrixWorld),e.position.copy(S0),C0.copy(e.position),C0.add(y0[t]),e.up.copy(b0[t]),e.lookAt(C0),e.updateMatrixWorld(),n.makeTranslation(-S0.x,-S0.y,-S0.z),x0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(x0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Sa(i.x,i.y,{format:un,type:Ct}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function T0(e,t){let n=new function(){let t=!1,n=new ba,r=null,i=new ba(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_i[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ss(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new ba().fromArray(P),ne=new ba().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),I(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),I(e.CULL_FACE),se(0);function I(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(I(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?L(e.CULL_FACE):(I(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function R(t,n,i){t?(I(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:I,disable:L,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):I(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),R(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:R,setScissorTest:function(t){t?I(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ss(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function E0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):fi(`canvas`)}function g(e,t,n){let r=1,i=oe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?oi:la.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(t){let n=t.target;n.removeEventListener(`dispose`,w),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let E=0;function D(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ee(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let O={[ct]:e.REPEAT,[lt]:e.CLAMP_TO_EDGE,[ut]:e.MIRRORED_REPEAT},k={[dt]:e.NEAREST,[ft]:e.NEAREST_MIPMAP_NEAREST,[pt]:e.NEAREST_MIPMAP_LINEAR,[mt]:e.LINEAR,[ht]:e.LINEAR_MIPMAP_NEAREST,[gt]:e.LINEAR_MIPMAP_LINEAR},A={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function j(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,O[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,O[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,O[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,k[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,k[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,A[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function M(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function N(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ee(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=M(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=la.getPrimaries(la.workingColorSpace),r=o.colorSpace===``?null:la.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=ae(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);j(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===sn,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=N(n.start,r.width,4),c=N(t.start,r.width,4);n.start<=i+1&&a===c&&N(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=hm(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=hm(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=oe(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=oe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function P(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,I(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function te(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),j(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else D(i.depthTexture,0);let u=l.__webglTexture,d=I(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ne(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)te(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?te(i.__webglFramebuffer[0],t,0):te(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),F(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),F(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let re=[],ie=[];function I(e){return Math.min(i.maxSamples,e.samples)}function L(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(la.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=E;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),E+=1,e},this.resetTextureUnits=function(){E=0},this.getTextureUnits=function(){return E},this.setTextureUnits=function(e){E=e},this.setTexture2D=D,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ee(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ee(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=M(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=la.getPrimaries(la.workingColorSpace),r=o.colorSpace===``?null:la.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ae(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h),O;if(j(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=oe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&P(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ne(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&L(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=I(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),F(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),j(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)P(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),j(c,a),P(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),j(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else P(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&ne(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(L(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(re.length=0,ie.length=0,re.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(re.push(l),ie.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ie)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,re))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=P,this.useMultisampledRTT=L,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function ev(e,t){return{convert:function(n,r=``){let i,a=la.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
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

}`,rv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rf({vertexShader:tv,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new iu(new xd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iv=class extends vi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new rv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new Cp;T.viewport=new ba;let E=new Cp;E.viewport=new ba;let D=[T,E],O=new im,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ns,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ns,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ns,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?sn:on,a=_.stencil?Et:xt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Sa(d.textureWidth,d.textureHeight,{format:an,type:U,depthTexture:new dd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sa(f.framebufferWidth,f.framebufferHeight,{format:an,type:U,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let ee=new q,P=new q;function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;F(O,i);for(let e=0;e<a.length;e++)F(a[e],i);a.length===2?function(e,t,n){ee.setFromMatrixPosition(t.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);let r=ee.distanceTo(P),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Si*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new gm;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Cp,o.layers.enable(n),o.viewport=new ba,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new pd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},av=new Ta,ov=new J;ov.set(-1,0,0,0,1,0,0,0,1);function sv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ov),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Ed(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function cv(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return G(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),uv=null,dv=class{constructor(e={}){let{canvas:t=function(){let e=fi(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=U}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([fn,dn,ln]),g=new Set([U,xt,yt,Et,wt,Tt]),_=new Uint32Array(4),v=new Int32Array(4),y=new q,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ii;let j=0,M=0,N=null,ee=-1,P=null,F=new ba,te=new ba,ne=null,re=new ss(0),ie=0,I=t.width,L=t.height,ae=1,oe=null,se=null,ce=new ba(0,0,I,L),le=new ba(0,0,I,L),R=!1,ue=new od,de=!1,fe=!1,pe=new Ta,me=new q,he=new ba,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function _e(){return N===null?ae:1}let B=n;function ve(e,n){return t.getContext(e,n)}let ye,be,V,xe,H,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,ut,dt,ft,pt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,St,!1),B===null){let t=`webgl2`;if((B=ve(t,e))===null)throw ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),G(`WebGLRenderer: `+e.message),e}function ht(){ye=new bh(B),ye.init(),dt=new ev(B,ye),be=new Tm(B,ye,e,dt),V=new T0(B,ye),be.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),xe=new Ch(B),H=new o0,Se=new E0(B,ye,V,H,be,dt,xe),Ce=new yh(T),we=new _m(B),ft=new Cm(B,we),Te=new xh(B,we,xe,ft),Ee=new Th(B,Te,we,ft,xe),st=new wh(B,be,Se),it=new Em(H),et=new a0(T,Ce,ye,be,ft,it),tt=new sv(T,H),nt=new u0,rt=new g0(ye),ot=new Sm(T,Ce,V,Ee,p,s),at=new w0(T,Ee,be),pt=new cv(B,xe,be,V),ct=new wm(B,ye,xe),ut=new Sh(B,ye,xe),xe.programs=et.programs,T.capabilities=be,T.extensions=ye,T.properties=H,T.renderLists=nt,T.shadowMap=at,T.state=V,T.info=xe}m!==1009&&(w=new eg(m,t.width,t.height,o,r,i));let _t=new iv(T,B);function vt(e){e.preventDefault(),mi(`WebGLRenderer: Context Lost.`),E=!0}function bt(){mi(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=at.enabled,n=at.autoUpdate,r=at.needsUpdate,i=at.type;ht(),xe.autoReset=e,at.enabled=t,at.autoUpdate=n,at.needsUpdate=r,at.type=i}function St(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function en(e){let t=e.target;t.removeEventListener(`dispose`,en),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){et.releaseProgram(e)}),e.isShaderMaterial&&et.releaseShaderCache(e))})(e),H.remove(e)}(t)}function tn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),de===!0&&it.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,gn(e,t,r),e.side=0,e.needsUpdate=!0,gn(e,t,r),e.side=2):gn(e,t,r)}this.xr=_t,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(e){e!==void 0&&(ae=e,this.setSize(I,L,!1))},this.getSize=function(e){return e.set(I,L)},this.setSize=function(e,n,r=!0){_t.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(I=e,L=n,t.width=Math.floor(e*ae),t.height=Math.floor(n*ae),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(I*ae,L*ae).floor()},this.setDrawingBufferSize=function(e,n,r){I=e,L=n,ae=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),V.viewport(F.copy(ce).multiplyScalar(ae).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),V.scissor(te.copy(le).multiplyScalar(ae).round())},this.getScissorTest=function(){return R},this.setScissorTest=function(e){V.setScissorTest(R=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ot.getClearColor(),r=ot.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,St,!1),ot.dispose(),nt.dispose(),rt.dispose(),H.dispose(),Ce.dispose(),Ee.dispose(),ft.dispose(),pt.dispose(),et.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,rn),_t.removeEventListener(`sessionend`,an),on.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ge),Se.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:la.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ce.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(de===!0&&(fe===!0||e!==P)){let t=e===P&&r.id===ee;it.setState(r,e,t)}let S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?S=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==it.numPlanes||v.numIntersection!==it.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,v.__version=r.version);let C=v.currentProgram;S===!0&&(C=gn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,C,v));let w=!1,E=!1,O=!1,k=C.getUniforms(),A=v.uniforms;if(V.useProgram(C.program)&&(O=E=w=!0),r.id!==ee&&(ee=r.id,E=!0),v.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,E=!0)}if(w||P!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,me.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,O=E=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(B,`sunShadowMap`,b.state.sunShadowMap,Se),b.state.directionalShadowMap.length>0&&k.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,Se),b.state.spotShadowMap.length>0&&k.setValue(B,`spotShadowMap`,b.state.spotShadowMap,Se),b.state.pointShadowMap.length>0&&k.setValue(B,`pointShadowMap`,b.state.pointShadowMap,Se)),i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,Se))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,Se),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,Se),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,Se));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&st.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(uv===null&&(uv=new _u(lv,16,16,un,Ct),uv.name=`DFG_LUT`,uv.minFilter=mt,uv.magFilter=mt,uv.wrapS=lt,uv.wrapT=lt,uv.generateMipmaps=!1,uv.needsUpdate=!0),uv)),E){if(k.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&tt.refreshFogUniforms(A,a),tt.refreshMaterialUniforms(A,r,ae,L,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;A.probesSH.value=e.texture,A.probesMin.value.copy(e.boundingBox.min),A.probesMax.value.copy(e.boundingBox.max),A.probesResolution.value.copy(e.resolution)}a1.upload(B,_n(v),A,Se)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(a1.upload(B,_n(v),A,Se),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pt.update(n,C),pt.bind(n,C)}}return C}(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Te.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ft.setup(i,r,s,n,c);let h,g=ct;if(c!==null&&(h=we.get(c),(g=ut).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*_e()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=rt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),fe=this.localClippingEnabled,(de=it.init(this.clippingPlanes,fe))===!0&&it.setGlobalState(this.clippingPlanes,t),D!==null&&at.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];tn(o,n,t,e),r.add(o)}else tn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let nn=null;function rn(){on.stop()}function an(){on.start()}let on=new gm;function sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(ue)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let i=Ee.update(e),a=e.material;a.visible&&b.push(e,i,a,n,he.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(ue))){let i=Ee.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),he.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,he.z,s,t)}}else a.visible&&b.push(e,i,a,n,he.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)sn(i[e],t,n,r)}function cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),de===!0&&it.setGlobalState(T.clippingPlanes,n),r&&V.viewport(F.copy(r)),i.length>0&&mn(i,t,n),a.length>0&&mn(a,t,n),o.length>0&&mn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function pn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Sa(1,1,{generateMipmaps:!0,type:e?Ct:U,minFilter:gt,samples:Math.max(4,be.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:la.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),z&&ot.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),de===!0&&it.setGlobalState(T.clippingPlanes,r),mn(e,n,r),Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,hn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function mn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&hn(o,t,n,s,l,c)}}function hn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function gn(e,t,n){t.isScene!==!0&&(t=ge);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=et.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,en),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return vn(e,s),d}else s.uniforms=et.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=it.uniform),vn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function _n(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=a1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function vn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function yn(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=be.textureFormatReadable(e.format),t.__typeReadable=be.textureTypeReadable(e.type)),t}on.setAnimationLoop(function(e){nn&&nn(e)}),typeof self<`u`&&on.setContext(self),this.setAnimationLoop=function(e){nn=e,_t.setAnimationLoop(e),e===null?on.stop():on.start()},_t.addEventListener(`sessionstart`,rn),_t.addEventListener(`sessionend`,an),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=_t.enabled===!0&&_t.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=rt.get(e,C.length),x.init(t),x.state.textureUnits=Se.getTextureUnits(),C.push(x),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ue.setFromProjectionMatrix(pe,di,t.reversedDepth),fe=this.localClippingEnabled,de=it.init(this.clippingPlanes,fe),b=nt.get(e,S.length),b.init(),S.push(b),_t.enabled===!0&&_t.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&sn(e,t,-1/0,T.sortObjects)}sn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(z=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&ot.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),de===!0&&it.beginShadows();let i=x.state.shadowsArray;if(at.render(i,e,t),de===!0&&it.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)pn(n,r,e,i[t]);z&&ot.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];cn(b,e,n,n.viewport)}}else r.length>0&&pn(n,r,e,t),z&&ot.render(e),cn(b,e,t)}N!==null&&M===0&&(Se.updateMultisampleRenderTarget(N),Se.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ft.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],Se.setTextureUnits(x.state.textureUnits),de===!0&&it.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,V.viewport(F),V.scissor(te),V.setScissorTest(ne),ee=-1;return}if(o.__webglFramebuffer===void 0)Se.setupRenderTarget(e);else if(o.__hasExternalTextures)Se.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Se.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Se.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else F.copy(ce).multiplyScalar(ae).floor(),te.copy(le).multiplyScalar(ae).floor(),ne=R;if(n!==0&&(r=O),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(F),V.scissor(te),V.setScissorTest(ne),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=H.get(e.textures[r]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=yn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,dt.convert(c),dt.convert(l),a)}finally{let e=N===null?null:H.get(N).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=yn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,dt.convert(l),dt.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=N===null?null:H.get(N).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Se.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dt.convert(t.format),_=dt.convert(t.type),v;t.isData3DTexture?(Se.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Se.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Se.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,o,s,f,p,o,s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,k),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,o,s,f,p,o,s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&Se.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Se.setTextureCube(e,0):e.isData3DTexture?Se.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Se.setTexture2DArray(e,0):Se.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,V.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=la._getDrawingBufferColorSpace(e),t.unpackColorSpace=la._getUnpackColorSpace()}},fv=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener(`message`,this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:t,msg:n,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(n,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let r=this._getIdleWorker();r===-1?this.queue.push({resolve:n,msg:e,transfer:t}):(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=n,this.workers[r].postMessage(e,t))})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},pv=0x3b9b9cf1,mv=0x3b9b9cf4,hv=0x3b9b9cf5,gv=0x3b9bcbd4,_v=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var vv=[171,75,84,88,32,50,48,187,13,10,26,10];function yv(e){return new TextDecoder().decode(e)}var bv,xv,Sv,Cv={env:{emscripten_notify_memory_growth:function(e){Sv=new Uint8Array(xv.exports.memory.buffer)}}},wv=class{init(){return bv||=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+Tv).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Cv)).then(this._init):WebAssembly.instantiate(Buffer.from(Tv,`base64`),Cv).then(this._init)}_init(e){xv=e.instance,Cv.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!xv)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=xv.exports.malloc(n);Sv.set(e,r),t||=Number(xv.exports.ZSTD_findDecompressedSize(r,n));let i=xv.exports.malloc(t),a=xv.exports.ZSTD_decompress(i,t,r,n),o=Sv.slice(i,i+a);return xv.exports.free(r),xv.exports.free(i),o}},Tv=`AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ`,Ev=`display-p3`,ey=`display-p3-linear`;({...la.spaces[ii]});var ty=new URL(new URL(`basis_transcoder-VXdx5NbI.wasm`,import.meta.url).href,``+import.meta.url).toString(),ny=new URL(new URL(`basis_transcoder-o4Hde_L7.js`,import.meta.url).href,``+import.meta.url).toString(),ry=new WeakMap,iy=0,ay,oy=class e extends ip{constructor(e){super(e),this.transcoderPath=``,this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new fv,this.workerSourceURL=``,this.workerConfig=null,typeof MSC_TRANSCODER<`u`&&console.warn(`THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.`)}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn(`KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.`),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature(`texture-compression-astc`),astcHDRSupported:!1,etc1Supported:e.hasFeature(`texture-compression-etc1`),etc2Supported:e.hasFeature(`texture-compression-etc2`),dxtSupported:e.hasFeature(`texture-compression-s3tc`),bptcSupported:e.hasFeature(`texture-compression-bc`),pvrtcSupported:e.hasFeature(`texture-compression-pvrtc`)}:(this.workerConfig={astcSupported:e.extensions.has(`WEBGL_compressed_texture_astc`),astcHDRSupported:e.extensions.has(`WEBGL_compressed_texture_astc`)&&e.extensions.get(`WEBGL_compressed_texture_astc`).getSupportedProfiles().includes(`hdr`),etc1Supported:e.extensions.has(`WEBGL_compressed_texture_etc1`),etc2Supported:e.extensions.has(`WEBGL_compressed_texture_etc`),dxtSupported:e.extensions.has(`WEBGL_compressed_texture_s3tc`),bptcSupported:e.extensions.has(`EXT_texture_compression_bptc`),pvrtcSupported:e.extensions.has(`WEBGL_compressed_texture_pvrtc`)||e.extensions.has(`WEBKIT_WEBGL_compressed_texture_pvrtc`)},typeof navigator<`u`&&navigator.platform!==void 0&&navigator.userAgent!==void 0&&navigator.platform.indexOf(`Linux`)>=0&&navigator.userAgent.indexOf(`Android`)<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new sp(this.manager);t.setWithCredentials(this.withCredentials);let n=new sp(this.manager),r,i;n.setWithCredentials(this.withCredentials),n.setResponseType(`arraybuffer`),this.transcoderPath===``?(r=t.loadAsync(ny),i=n.loadAsync(ty)):(t.setPath(this.transcoderPath),r=t.loadAsync(`basis_transcoder.js`),n.setPath(this.transcoderPath),i=n.loadAsync(`basis_transcoder.wasm`)),this.transcoderPending=Promise.all([r,i]).then(([t,n])=>{let r=e.BasisWorker.toString(),i=[`/* constants */`,`let _EngineFormat = `+JSON.stringify(e.EngineFormat),`let _EngineType = `+JSON.stringify(e.EngineType),`let _TranscoderFormat = `+JSON.stringify(e.TranscoderFormat),`let _BasisFormat = `+JSON.stringify(e.BasisFormat),`/* basis_transcoder.js */`,t,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i])),this.transcoderBinary=n,this.workerPool.setWorkerCreator(()=>{let e=new Worker(this.workerSourceURL),t=this.transcoderBinary.slice(0);return e.postMessage({type:`init`,config:this.workerConfig,transcoderBinary:t},[t]),e})}),iy>0&&console.warn(`THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.`),iy++}return this.transcoderPending}load(e,t,n,r){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new sp(this.manager);i.setPath(this.path),i.setCrossOrigin(this.crossOrigin),i.setWithCredentials(this.withCredentials),i.setRequestHeader(this.requestHeader),i.setResponseType(`arraybuffer`),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(ry.has(e))return ry.get(e).promise.then(t).catch(n);this._createTexture(e).then(e=>t?t(e):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:r,data:{faces:i,width:a,height:o,format:s,type:c,dfdFlags:l}}=e,u;if(n===`error`)return Promise.reject(r);if(t.faceCount===6)u=new ld(i,s,c);else{let e=i[0].mipmaps;u=t.layerCount>1?new cd(e,a,o,t.layerCount,s,c):new sd(e,a,o,s,c)}return u.minFilter=i[0].mipmaps.length===1?mt:gt,u.magFilter=mt,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=fy(t),u.premultiplyAlpha=!!(l&1),u}async _createTexture(e,t={}){let n=function(e){let t=new Uint8Array(e.buffer,e.byteOffset,vv.length);if(t[0]!==vv[0]||t[1]!==vv[1]||t[2]!==vv[2]||t[3]!==vv[3]||t[4]!==vv[4]||t[5]!==vv[5]||t[6]!==vv[6]||t[7]!==vv[7]||t[8]!==vv[8]||t[9]!==vv[9]||t[10]!==vv[10]||t[11]!==vv[11])throw Error(`Missing KTX 2.0 identifier.`);let n={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},r=17*Uint32Array.BYTES_PER_ELEMENT,i=new _v(e,vv.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=3*Math.max(n.levelCount,1)*8,f=new _v(e,vv.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new _v(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&t.channelType?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new _v(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=yv(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=yv(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}b._skip(e%4?4-e%4:0)}if(u<=0)return n;let x=new _v(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,A=k+w,j=A+T,M=j+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+A,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+j,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+M,D)},n}(new Uint8Array(e)),r=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return dy(n);let i=t,a=this.init().then(()=>this.workerPool.postMessage({type:`transcode`,buffer:e,taskConfig:i},[e])).then(e=>this._createTextureFrom(e.data,n));return ry.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),iy--}};oy.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},oy.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},oy.EngineFormat={RGBAFormat:an,RGBA_ASTC_4x4_Format:tr,RGB_BPTC_UNSIGNED_Format:_r,RGBA_BPTC_Format:hr,RGBA_ETC2_EAC_Format:Cn,RGBA_PVRTC_4BPPV1_Format:yn,RGBA_S3TC_DXT5_Format:gn,RGB_ETC1_Format:xn,RGB_ETC2_Format:Sn,RGB_PVRTC_4BPPV1_Format:_n,RGBA_S3TC_DXT1_Format:mn},oy.EngineType={UnsignedByteType:U,HalfFloatType:Ct,FloatType:St},oy.BasisWorker=function(){let e,t,n,r=_EngineFormat,i=_EngineType,a=_TranscoderFormat,o=_BasisFormat;self.addEventListener(`message`,function(n){let r=n.data;switch(r.type){case`init`:e=r.config,s(r.transcoderBinary);break;case`transcode`:t.then(()=>{try{let{faces:e,buffers:t,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}=c(r.buffer);self.postMessage({type:`transcode`,id:r.id,data:{faces:e,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}},t)}catch(e){console.error(e),self.postMessage({type:`error`,id:r.id,error:e.message})}})}});function s(e){t=new Promise(t=>{n={wasmBinary:e,onRuntimeInitialized:t},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn(`THREE.KTX2Loader: Please update Basis Universal transcoder.`)})}function c(t){let r=new n.KTX2File(new Uint8Array(t)),a;function s(){r.close(),r.delete()}if(!r.isValid())throw s(),Error(`THREE.KTX2Loader:	Invalid or unsupported .ktx2 file`);if(r.isUASTC())a=o.UASTC;else if(r.isETC1S())a=o.ETC1S;else if(r.isHDR())a=o.UASTC_HDR;else throw Error(`THREE.KTX2Loader: Unknown Basis encoding`);let c=r.getWidth(),l=r.getHeight(),p=r.getLayers()||1,m=r.getLevels(),h=r.getFaces(),g=r.getHasAlpha(),_=r.getDFDFlags(),{transcoderFormat:v,engineFormat:y,engineType:b}=function(t,n,r,i){let a=u[t];for(let o=0;o<a.length;o++){let s=a[o];if((!s.if||e[s.if])&&s.basisFormat.includes(t)&&!(i&&s.transcoderFormat.length<2)&&(!s.needsPowerOfTwo||d(n)&&d(r)))return{transcoderFormat:s.transcoderFormat[+!!i],engineFormat:s.engineFormat[+!!i],engineType:s.engineType[0]}}throw Error(`THREE.KTX2Loader: Failed to identify transcoding target.`)}(a,c,l,g);if(!c||!l||!m)throw s(),Error(`THREE.KTX2Loader:	Invalid texture`);if(!r.startTranscoding())throw s(),Error(`THREE.KTX2Loader: .startTranscoding failed`);let x=[],S=[];for(let e=0;e<h;e++){let t=[];for(let n=0;n<m;n++){let a=[],o,c;for(let t=0;t<p;t++){let l=r.getImageLevelInfo(n,t,e);e===0&&n===0&&t===0&&(l.origWidth%4!=0||l.origHeight%4!=0)&&console.warn(`THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.`),m>1?(o=l.origWidth,c=l.origHeight):(o=l.width,c=l.height);let u=new Uint8Array(r.getImageTranscodedSizeInBytes(n,t,0,v)),d=r.transcodeImage(u,n,t,e,v,0,-1,-1);if(b===i.HalfFloatType&&(u=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!d)throw s(),Error(`THREE.KTX2Loader: .transcodeImage failed.`);a.push(u)}let l=f(a);t.push({data:l,width:o,height:c}),S.push(l.buffer)}x.push({mipmaps:t,width:c,height:l,format:y,type:b})}return s(),{faces:x,buffers:S,width:c,height:l,hasAlpha:g,dfdFlags:_,format:y,type:b}}let l=[{if:`astcSupported`,basisFormat:[o.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[r.RGBA_ASTC_4x4_Format,r.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:`bptcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[r.RGBA_BPTC_Format,r.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:`dxtSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[r.RGBA_S3TC_DXT1_Format,r.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:`etc2Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[r.RGB_ETC2_Format,r.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:`etc1Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1],engineFormat:[r.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:`pvrtcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[r.RGB_PVRTC_4BPPV1_Format,r.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:`bptcSupported`,basisFormat:[o.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[r.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[r.RGBAFormat,r.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[r.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[o.ETC1S]:l.filter(e=>e.basisFormat.includes(o.ETC1S)).sort((e,t)=>e.priorityETC1S-t.priorityETC1S),[o.UASTC]:l.filter(e=>e.basisFormat.includes(o.UASTC)).sort((e,t)=>e.priorityUASTC-t.priorityUASTC),[o.UASTC_HDR]:l.filter(e=>e.basisFormat.includes(o.UASTC_HDR)).sort((e,t)=>e.priorityHDR-t.priorityHDR)};function d(e){return e<=2||!(e&e-1)&&e!==0}function f(e){if(e.length===1)return e[0];let t=0;for(let n=0;n<e.length;n++){let r=e[n];t+=r.byteLength}let n=new Uint8Array(t),r=0;for(let t=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.byteLength}return n}};var sy=new Set([an,rn,un,cn]),cy=new Set([91]),ly={109:an,103:un,100:cn,97:an,83:un,76:cn,91:an,43:an,37:an,22:un,16:un,15:cn,9:cn,123:rn,122:rn,152:Cn,148:Sn,153:wn,154:Tn,155:En,156:er,1000066e3:tr,158:tr,157:tr,[gv]:ar,166:ar,165:ar,134:mn,133:mn,132:pn,131:pn,138:gn,137:gn,140:yr,139:vr,142:xr,141:br,146:hr,145:hr,[hv]:yn,[pv]:yn,[mv]:bn,1000054e3:bn},uy={109:St,103:St,100:St,97:Ct,83:Ct,76:Ct,91:yt,43:U,37:U,22:U,16:U,15:U,9:U,123:en,122:tn,152:U,148:U,153:U,154:U,155:U,156:U,1000066e3:Ct,158:U,157:U,[gv]:Ct,166:U,165:U,134:U,133:U,132:U,131:U,138:U,137:U,140:U,139:U,142:U,141:U,146:U,145:U,[hv]:U,[pv]:U,[mv]:U,1000054e3:U};async function dy(e){let{vkFormat:t}=e,n;if(ly[t]===void 0)throw Error(`THREE.KTX2Loader: Unsupported vkFormat: `+t);uy[t]===void 0&&console.warn(`THREE.KTX2Loader: Missing ".type" for vkFormat: `+t),e.supercompressionScheme===2&&(ay||=new Promise(async e=>{let t=new wv;await t.init(),e(t)}),n=await ay);let r=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),o=Math.max(1,e.pixelHeight>>i),s=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,c=e.levels[i],l,u;if(e.supercompressionScheme===0)l=c.levelData;else if(e.supercompressionScheme===2)l=n.decode(c.levelData,c.uncompressedByteLength);else throw Error(`THREE.KTX2Loader: Unsupported supercompressionScheme.`);u=uy[t]===1015?new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):uy[t]===1016||uy[t]===1012?new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):uy[t]===35902||uy[t]===35899?new Uint32Array(l.buffer,l.byteOffset,l.byteLength/Uint32Array.BYTES_PER_ELEMENT):l,r.push({data:u,width:a,height:o,depth:s})}let i=e.levelCount===0||r.length>1,a;if(sy.has(ly[t]))a=e.pixelDepth===0?new _u(r[0].data,e.pixelWidth,e.pixelHeight):new wa(r[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),a.minFilter=i?ft:dt,a.magFilter=dt,a.generateMipmaps=e.levelCount===0,a.normalized=cy.has(t);else{if(e.pixelDepth>0)throw Error(`THREE.KTX2Loader: Unsupported pixelDepth.`);a=new sd(r,e.pixelWidth,e.pixelHeight),a.minFilter=i?gt:mt,a.magFilter=mt}return a.mipmaps=r,a.type=uy[t],a.format=ly[t],a.colorSpace=fy(e),a.needsUpdate=!0,Promise.resolve(a)}function fy(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?ii:ai:t.colorPrimaries===10?t.transferFunction===2?Ev:ey:(t.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),``)}var py=(e,t)=>new Promise((n,r)=>{let i=setTimeout(()=>r(Error(`等太久`)),t);e.then(e=>{clearTimeout(i),n(e)},e=>{clearTimeout(i),r(e)})});function my(e){e.boneTexture||e.computeBoneTexture();let t=e.boneTexture,n=t.image.width;t.image.height=Math.ceil(e.bones.length*4/n);let r=new Uint16Array(n*t.image.height*4);t.image.data=r,t.type=Ct;let i=e.update.bind(e);e.update=()=>{i();let t=e.boneMatrices;for(let n=0;n<e.bones.length*16;n++)r[n]=pc.toHalfFloat(t[n])}}innerWidth,innerHeight;var hy={uRadiance:{value:null},uTime:{value:0},uScent:{value:0},uSunDir:{value:new q(.4,.3,-.6).normalize()},uSunCol:{value:new ss(1,.8,.6)},uZen:{value:new ss(.1,.2,.45)},uHor:{value:new ss(.6,.65,.8)},uGlow:{value:new ss(1,.5,.25)},uFog:{value:new ba(.004,.02,0,0)},uWind:{value:new q(1,0,.3)},uSnowCol:{value:new ss(.85,.9,1)},uNoise:{value:null},uND:{value:null},uSH:{value:Array.from({length:9},()=>new q)},uEnvI:{value:1},uFocus:{value:new q},uFocus2:{value:new q},uShake:{value:new ba(0,0,0,3)},uBare:{value:[0,1,2].map(()=>new ba(0,0,0,3))},uAurora:{value:0},uStars:{value:0},uCloud:{value:.4},uMoon:{value:0},uThaw:{value:new q},uHawk:{value:new ba},uFlow:{value:new K},uWave:{value:new K}},gy=`
uniform sampler2D uRadiance;
vec3 reflection(vec3 dir,float rough){
vec2 uv=vec2(.5+atan(dir.x,-dir.z)*.15915494,clamp(dir.y*.5+.5,.008,.992));
float l=clamp(rough*3.,0.,3.);
vec3 a=textureLod(uRadiance,vec2(uv.x,(uv.y+floor(l))*.25),0.).rgb;
vec3 b=textureLod(uRadiance,vec2(uv.x,(uv.y+ceil(l))*.25),0.).rgb;
vec3 e=mix(a,b,fract(l));return e*e*4.;
}
`,_y=`
uniform float uTime, uScent; uniform vec3 uSunDir, uSunCol, uZen, uHor, uGlow, uWind, uSnowCol, uFocus, uFocus2; uniform vec4 uFog, uShake, uHawk; uniform vec2 uFlow, uWave; uniform sampler2D uNoise, uND; uniform vec3 uSH[9], uThaw; uniform float uEnvI;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(floor(p), vec2(.06711056, .00583715)))); }   
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 hazeCol(vec3 rd){
vec2 s = normalize(uSunDir.xz + 1e-4), r = normalize(rd.xz + 1e-4);
float a = clamp(.5 + .5 * dot(s, r), 0., 1.); float g = pow(a, 5.) * .75 + pow(a, 1.6) * .25;
return mix(uHor, uGlow, g * (1. - uFog.z));
}
vec4 fogAt(vec3 wp, vec3 cam){
vec3 d = wp - cam; float L = length(d); vec3 rd = d / max(L, .001);
float h = max(0., (wp.y + cam.y) * .5 - uFog.w); float dens = uFog.x * (.55 + .75 * exp(-h * uFog.y));
float f = 1. - exp(-pow(L * dens, 1.25)); return vec4(hazeCol(rd), clamp(f, 0., 1.));
}
vec3 applyFog(vec3 c, vec3 wp, vec3 cam){ vec4 f = fogAt(wp, cam); return mix(c, f.rgb, f.a); }
vec3 skyAmb(vec3 n){ return max(vec3(0.), uSH[0] + uSH[1] * n.y + uSH[2] * n.z + uSH[3] * n.x + uSH[4] * (n.x * n.y) + uSH[5] * (n.y * n.z) + uSH[6] * (n.z * n.z) + uSH[7] * (n.x * n.z) + uSH[8] * (n.x * n.x - n.y * n.y)); }
vec3 scentGrade(vec3 c){ return c * (1. - uScent * .07); }   
`,vy=e=>`
#include <shadowmap_pars_vertex>
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
uniform highp sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
#endif
float sunSh(){
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
vec3 c=vDirectionalShadowCoord[0].xyz;
vec2 e=abs(c.xy-.5);
float m=max(max(e.x,e.y),.46+.04*clamp((vViewPosition.z-52.)/13.,0.,1.));
if(m>=.5||c.z>1.||!receiveShadow)return 1.;
c.z+=directionalLightShadows[0].shadowBias;
${e?`vec2 t = .6 / directionalLightShadows[0].shadowMapSize; return mix((texture(directionalShadowMap[0], c + vec3(t, 0.)) + texture(directionalShadowMap[0], c - vec3(t, 0.))) * .5, 1., smoothstep(.46, .5, m));`:`
    vec2 t=1./directionalLightShadows[0].shadowMapSize;
    float s = texture(directionalShadowMap[0], c + vec3(-.35 * t.x, -.95 * t.y, 0.)) + texture(directionalShadowMap[0], c + vec3(.95 * t.x, -.35 * t.y, 0.)) + texture(directionalShadowMap[0], c + vec3(.35 * t.x, .95 * t.y, 0.)) + texture(directionalShadowMap[0], c + vec3(-.95 * t.x, .35 * t.y, 0.));
    return mix(s * .25, 1., smoothstep(.46, .5, m));`}
  #else
    return 1.;
  #endif
}
#define SUN directionalLights[0].color
`,yy=`vec3 gN = normalize((vec4(normal, 0.) * viewMatrix).xyz); float gSh = sunSh(), gNL = max(dot(gN, uSunDir), 0.); vec3 gDif = diffuseColor.rgb + .018; reflectedLight.directDiffuse = gDif * RECIPROCAL_PI * SUN * (gNL * gSh); reflectedLight.indirectDiffuse = gDif * skyAmb(gN);`;function by(e){return e.userData.cast||=(()=>{let t=new es;return t.visible=!1,e.add(t),t})()}function xy(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,hy,t.uniforms||{});let n=e.vertexShader,r=e.fragmentShader;n=n.replace(`#include <common>`,`#include <common>
${_y}
varying vec3 vWP; varying vec4 vFog;
${t.vertHead||``}`),r=r.replace(`#include <common>`,`#include <common>
${_y}
varying vec3 vWP; varying vec4 vFog;
${t.fragHead||``}`);let i={...t.vert||{}},a={lights_lambert_fragment:``,lights_fragment_begin:yy,lights_fragment_maps:``,lights_fragment_end:``,...t.frag||{}},o=`{ vec4 wp4 = vec4(transformed, 1.);
#ifdef USE_INSTANCING
 wp4 = instanceMatrix * wp4;
#endif
 vWP = (modelMatrix * wp4).xyz; ${t.noFog?`vFog = vec4(0.);`:`vFog = fogAt(vWP, cameraPosition);`} }`;i.project_vertex=(i.project_vertex||`#C`)+`
`+o,t.noFog||(a.tonemapping_fragment=`gl_FragColor.rgb = mix(gl_FragColor.rgb, vFog.rgb, vFog.a);
`+(a.tonemapping_fragment||``)+`
#C
gl_FragColor.rgb = scentGrade(gl_FragColor.rgb);`);for(let[e,t]of Object.entries(i))n=n.replace(`#include <${e}>`,t.replace(`#C`,`#include <${e}>`));for(let[e,t]of Object.entries(a))r=r.replace(`#include <${e}>`,t.replace(`#C`,`#include <${e}>`));r.includes(`reflection(`)&&(r=gy+r),r.includes(`#include <shadowmap_pars_fragment>`)&&(r=r.replace(`#include <lights_pars_begin>`,`
uniform bool receiveShadow;
struct DirectionalLight{vec3 direction;vec3 color;};
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
`).replace(`#include <lights_lambert_pars_fragment>`,`varying vec3 vViewPosition;`),r=r.replace(`#include <shadowmap_pars_fragment>`,r.includes(`sunSh()`)?vy(!!t.coatShadow):`#define SUN directionalLights[0].color`)),e.vertexShader=n,e.fragmentShader=r},t.uniforms&&(e.userData.slots=t.uniforms),e.transparent&&(e.forceSinglePass=!0),e.customProgramCacheKey=()=>t.key,e}var Sy=[`sand`,`clay`,`sand_n`,`clay_n`,`bark`,`bark_n`,`grass`,`leaf`,`tree`,`bush`,`soil`,`soil_n`,`scale`,`scale_n`,`eagle`],Cy=new WeakMap;function wy(e){let t=Cy.get(e);if(t)return t;t=new oy().setWorkerLimit(2).detectSupport(e);let n=t.workerConfig,r=e.getContext();return(/Android/i.test(navigator.userAgent)||n.astcSupported)&&(n.astcSupported=function(e){if(!e.getExtension(`WEBGL_compressed_texture_astc`))return!1;let t=e.TEXTURE_2D_ARRAY,n=e.getParameter(e.TEXTURE_BINDING_2D_ARRAY),r=e.createTexture();e.bindTexture(t,r),e.compressedTexImage3D(t,0,37808,4,4,2,0,new Uint8Array(32));let i=e.getError()===e.NO_ERROR;return e.bindTexture(t,n),e.deleteTexture(r),i}(r),!n.astcSupported&&r.getExtension(`WEBGL_compressed_texture_etc`)&&(n.etc2Supported=!0,n.bptcSupported=n.dxtSupported=n.etc1Supported=!1)),Cy.set(e,t),t}async function Ty(e,t,n=`./tex/`+t+`.ktx2`){let r=await py(wy(e).loadAsync(n),2e4);return r.name=t,r.colorSpace=t.endsWith(`_n`)||[`strand`,`noise`,`slope`].includes(t)?``:ii,r.wrapS=r.wrapT=[`tree`,`leaf`,`bush`,`eagle`,`coat`].includes(t)?lt:ct,r.minFilter=gt,r.anisotropy=2,r}async function Ey(e){let[t,n]=await Promise.all([Ty(e,`noise`),Ty(e,`slope`)]);hy.uNoise.value=t,hy.uND.value=n,e.initTexture(t),e.initTexture(n)}function e2(e,t){if(e.format!==t.format||e.image.width!==t.image.width||e.image.height!==t.image.height||e.mipmaps.length!==t.mipmaps.length)throw Error(`incompatible terrain maps`);let n=new cd(e.mipmaps.map((e,n)=>{let r=e.data,i=t.mipmaps[n].data,a=new Uint8Array(r.byteLength+i.byteLength);return a.set(r),a.set(i,r.byteLength),{data:a,width:e.width,height:e.height}}),e.image.width,e.image.height,2,e.format,e.type);return n.wrapS=n.wrapT=ct,n.minFilter=gt,n.needsUpdate=!0,n}function t2(e){let t=e.mipmaps,n=t.reduce((e,t)=>e+t.data.byteLength,0);for(;t.length>1&&(n>458752||t[0].width%4||t[0].height%4);)n-=t.shift().data.byteLength;if(n>458752||t[0].width%4||t[0].height%4)throw Error(`texture budget`);return e.image.width=t[0].width,e.image.height=t[0].height,n}var n2=Promise.resolve();function r2(){let e=n2.then(a2);return n2=e.catch(()=>{}),e}function i2(e,t){t2(t);let n=n2.then(async()=>{let n=e.getContext();for(let r=0;r<2;r++){await a2();for(let e=0;e<8;e++){let t=n.getError();if(t===n.NO_ERROR)break;if(t===n.CONTEXT_LOST_WEBGL||e===7)throw Error(`GL unavailable `+t);console.warn(`GL before texture upload`,t)}e.initTexture(t);let i=n.getError();if(i===n.NO_ERROR)return;t.dispose();let{width:a,height:o}=t.image;if(r||i===n.CONTEXT_LOST_WEBGL)throw Error(`texture upload `+i+` `+a+`x`+o+` format `+t.format);t.needsUpdate=!0}});return n2=n.catch(()=>{}),n}var a2=()=>new Promise(e=>requestAnimationFrame(()=>e()));function o2(e){if(![`grass`,`tree`,`bush`,`leaf`].includes(e))throw Error(e);let t=new _u(new Uint8Array(4),1,1);return t.userData.pending=!0,t}async function s2(e){let t={};await Promise.all(Sy.map(async n=>{let r=()=>Ty(e,n,`./tex/preview/`+n+`.ktx2`);t[n]=await r().catch(r).catch(()=>o2(n))})),t.groundN=e2(t.sand_n,t.clay_n);for(let[n,r]of Object.entries(t))if(![`sand_n`,`clay_n`].includes(n)){if(r.userData.pending)continue;e.initTexture(r),e.getContext().getError()!==0&&(t[n]=o2(n),r.dispose())}return t}async function c2(e,t,n){let r=new Map;function i(e,t){if(!e?.[t]?.isTexture)return;let n=e[t],i=r.get(n)??[];i.push(r=>{e[t]===n&&(t===`map`&&e[t].userData.pending&&(e.visible=!0),e[t]=r)}),r.set(e[t],i)}t.traverse(e=>{for(let t of[e.material,e.customDepthMaterial])if(t&&!Array.isArray(t)){i(t,`map`);for(let e of Object.values(t.userData.slots??{}))i(e,`value`)}});let a=async(t,i)=>{await i2(e,i);let a=n[t];n[t]=i;for(let e of r.get(a)??[])e(i);a.dispose()},o=!0,s=t=>Ty(e,t),c=0,l=Sy.filter(e=>![`clay_n`,`sand_n`].includes(e)).concat(`groundN`);async function u(){for(;c<l.length;){let e=l[c++];try{let t;if(e===`groundN`){let[e,n]=await Promise.all([s(`sand_n`),s(`clay_n`)]);await r2(),t2(e),t2(n),t=e2(e,n)}else t=await s(e);await a(e,t)}catch(t){o=!1,console.warn(`Retaining preview`,e,t)}}}return await Promise.all([u(),u()]),o}var l2=(e,t)=>Math.sqrt(e*e+t*t),u2=()=>new q,d2=()=>new ra,f2=na.clamp,p2=na.lerp,m2=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),h2=new q(1,0,0),g2=new q(0,1,0),_2=new q(0,0,1),v2=(e,t,n,r,i)=>{i>.001&&(e.x=p2(e.x,t,i),e.y=p2(e.y,n,i),e.z=p2(e.z,r,i))},y2=new Float64Array(3),b2=u2(),x2=u2(),S2=u2(),C2=u2(),w2=d2(),T2=d2();d2();var E2={walk:{ph:[0,.5,.25,.75],duty:.63,lift:.075},trot:{ph:[0,.5,.5,0],duty:.44,lift:.12},gallop:{ph:[0,.11,.6,.47],duty:.235,lift:.17}},e4=2.236,t4=class{sp;mat=new Uint16Array(252);pos=u2();yaw=0;speed=0;yawRate=0;want={crouch:0,sit:0,lie:0,air:0,feed:0,side:0,shake:0,brace:0,stand:0,sun:0,dig:0,puff:0,curl:0};w={...this.want};jaw=0;tailUp=0;earBack=0;look=u2();lookW=0;limp=-1;airY=0;airPitch=0;sink=0;slip=0;headLow=0;wag=0;wagW=0;kink=0;jolt=0;digT=0;standV=0;bark(){this.jolt=1}gait=`walk`;phase=0;onFoot=null;legs=[];headPos=u2();mouth=u2();scale;g={ph:[0,.5,.25,.75],duty:.63,lift:.075};P;O;R;bi;y=0;pitch=0;roll=0;init=!1;hy=0;hp=0;sway=0;swayV=0;lean=0;T=0;seed=Math.random()*100;k;bodyQ=d2();inv=d2();org=u2();earT=0;earA=[0,0];flexN=0;constructor(e,t=1){this.sp=e,this.scale=t,this.bi=e.bi,this.k=e.height/.8,this.R=e.bones.map(t=>new q(...e.joints[t])),this.P=this.R.map(e=>e.clone()),this.O=this.R.map(()=>d2());for(let[t,n]of[[0,`L`],[0,`R`],[1,`L`],[1,`R`]]){let r=(t?[`scap`,`hum`,`rad`,`mcp`,`pto`]:[`fem`,`tib`,`met`,`toe`]).map(e=>e+n),i=r.map(t=>new q(...e.joints[t])),a=i.length;this.legs.push({fore:!!t,side:n===`L`?1:-1,j:r.map(t=>e.bi[t]),r:i,rest:i[a-1].clone(),world:u2(),from:u2(),planted:!0,sw:0,cur:u2(),pitch:0,L1:i[a-3].distanceTo(i[a-4+0]),L2:i[a-3].distanceTo(i[a-2])})}}place(e,t,n,r){this.pos.set(e,r(e,t),t),this.yaw=n,this.y=this.pos.y,this.init=!0,this.pitch=this.roll=0,this.speed=0;for(let e of this.legs)this.toWorld(e.rest.x,e.rest.z,e.world),e.world.y=r(e.world.x,e.world.z),e.cur.copy(e.world),e.planted=!0,e.from.copy(e.world)}toWorld(e,t,n,r=this.pos.x,i=this.pos.z,a=this.yaw){let o=Math.sin(a),s=Math.cos(a),c=this.scale;return n.set(r+(e*s+t*o)*c,0,i+(-e*o+t*s)*c)}strideFreq(e){let t=Math.sqrt(1/(this.k*this.scale))*e4,n=e/e4/Math.sqrt(this.k*this.scale);return(this.gait===`walk`?.62+.5*n:this.gait===`trot`?1.45+.2*n:1.85+.085*n)*t}glide=0;tuck=0;update(e,t,n=!0){this.init||this.place(this.pos.x,this.pos.z,this.yaw,t),this.T+=e;let r=this.speed,i=this.k*this.scale,a=r/Math.sqrt(i)/e4;{let t=this.w,n=this.want,r=1-Math.exp(-6*e);t.crouch+=(n.crouch-t.crouch)*r,t.sit+=(n.sit-t.sit)*r,t.lie+=(n.lie-t.lie)*r,t.feed+=(n.feed-t.feed)*r,t.shake+=(n.shake-t.shake)*r,t.brace+=(n.brace-t.brace)*r,t.sun+=(n.sun-t.sun)*r,t.dig+=(n.dig-t.dig)*r,t.puff+=(n.puff-t.puff)*r,t.curl+=(n.curl-t.curl)*r*.5,t.air+=(n.air-t.air)*(1-Math.exp(-14*e)),t.side+=(n.side-t.side)*r,this.standV+=((n.stand-t.stand)*90-this.standV*15)*e,t.stand=f2(t.stand+this.standV*e,0,1.06),this.jolt=Math.max(0,this.jolt-e*4.2),this.digT+=e*21}this.gait===`walk`&&a>1.9?this.gait=`trot`:this.gait===`trot`?a<1.55?this.gait=`walk`:a>5&&(this.gait=`gallop`):this.gait===`gallop`&&a<4.3&&(this.gait=`trot`);let o=E2[this.gait],s=1-Math.exp(-7*e);for(let e=0;e<4;e++){let t=o.ph[e]-this.g.ph[e];t-=Math.round(t),this.g.ph[e]=(this.g.ph[e]+t*s+1)%1}this.g.duty+=(o.duty-this.g.duty)*s,this.g.lift+=(o.lift-this.g.lift)*s;let c=Math.sin(this.yaw),l=Math.cos(this.yaw),u=r>.06||Math.abs(this.yawRate)>.25;for(let e=0;!u&&e<4;e++){let t=this.legs[e];this.toWorld(t.rest.x,t.rest.z,b2),u=!t.planted||l2(t.world.x-b2.x,t.world.z-b2.z)>.13*i}let d=u?this.strideFreq(Math.max(r,Math.abs(this.yawRate)*.35*i))*(r<.06?1.25:1):0;this.phase=(this.phase+d*e)%1;let f=this.w.air,p=d>0?1/d:1;for(let n=0;n<4;n++){let o=this.legs[n],s=n===this.limp,d=this.g.duty*(s?.62:1),m=(this.phase-this.g.ph[n]+2)%1;if(this.glide){let e=this.w.crouch*(1-f)*this.k,n=(o.fore?.148:.205)+o.side*this.yawRate*.038;this.toWorld(o.rest.x+o.side*n*e,o.rest.z+(o.fore?.19:-.135)*e,o.world),o.world.y=t(o.world.x,o.world.z),o.planted=!0,o.sw=0}else if(!u)o.sw=0,o.planted||(o.planted=!0,o.world.copy(o.cur),o.world.y=t(o.world.x,o.world.z));else if(m<d)o.planted||(o.planted=!0,o.world.copy(o.cur),o.world.y=t(o.world.x,o.world.z),f<.4&&this.onFoot?.(n,o.world,this.yaw,r)),o.sw=0,this.slip>0&&(o.world.x+=this.slip*c*r*.55*e,o.world.z+=this.slip*l*r*.55*e);else{let e=(m-d)/(1-d);o.planted&&(o.planted=!1,o.from.copy(o.world));let n=(1-e)*(1-d)*p,c=this.yaw+this.yawRate*n,l=this.yaw+this.yawRate*n*.5,u=Math.min(r*d*p*.5,.47*i*(o.fore?1:1.05))*(o.fore?1.02:.98);this.toWorld(o.rest.x*(1-.28*f2(a/5,0,1)),o.rest.z,b2,this.pos.x+Math.sin(l)*r*n,this.pos.z+Math.cos(l)*r*n,c),b2.x+=Math.sin(c)*u,b2.z+=Math.cos(c)*u;let f=e<.5?2*e*e*.5+e*.5:1-(2*(1-e)*(1-e)*.5+(1-e)*.5);o.cur.lerpVectors(o.from,b2,f);let h=t(o.cur.x,o.cur.z),g=(this.g.lift+this.sink*.8/i)*i*(s?.55:1)*(r<.06?.55:1);o.cur.y=p2(o.from.y,t(b2.x,b2.z),f),o.cur.y=Math.max(o.cur.y,h-this.sink*.5)+Math.sin(Math.PI*e**.85)**1.15*g,o.sw=e}o.planted&&o.cur.copy(o.world)}let m=this.legs[2].rest.z*this.scale,h=this.legs[0].rest.z*this.scale,g=t(this.pos.x+c*m,this.pos.z+l*m),_=t(this.pos.x+c*h,this.pos.z+l*h),v=t(this.pos.x+l*.25*i,this.pos.z-c*.25*i),y=t(this.pos.x-l*.25*i,this.pos.z+c*.25*i),b=(g+_)*.5;this.y=this.glide?b:m2(this.y,b,14,e),Math.abs(this.y-b)>.5&&(this.y=b),this.pitch=m2(this.pitch,Math.atan2(g-_,m-h),9,e),this.lean=m2(this.lean,f2(this.glide?this.yawRate*.25:-this.yawRate*r*.03,-.3,.3),6,e),this.roll=m2(this.roll,Math.atan2(v-y,.5*i)*.35,6,e),this.pos.y=this.y,n&&this.pose(e,this.glide?0:a)}pose(e,t){let n=this.w,r=this.R,i=this.P,a=this.O,o=this.bi,s=this.phase*Math.PI*2,c=this.k,l=this.T+this.seed,u=this.gait===`walk`?f2(t/.8,0,1):0,d=+(this.gait===`trot`),f=+(this.gait===`gallop`);this.flexN=m2(this.flexN,f,6,e);let p=this.flexN,m=1-f2(t/.5,0,1),h=Math.sin(l*(3.2+t*.6))*.006,g=n.stand,_=n.sun*Math.min(1,g),v=n.puff,y=n.dig,b=Math.sin(this.jolt*Math.PI),x=u*Math.sin(s*2+.6)*.01+d*-Math.cos(s*2+.55)*.02*f2(t/3,.5,1.2)+p*Math.sin(s-.4)*.055-.012*f2(t/4,0,1),S=p*Math.sin(s+1.15)*.105+u*Math.sin(s*2)*.01,C=p*Math.cos(s+.44)*.4-p*.05;if(this.limp>=0){let n=this.legs[this.limp].planted&&t>.1?1:0;this.hp+=(n-this.hp)*Math.min(1,e*14),x-=this.hp*.015,S+=(this.legs[this.limp].fore?1:-1)*this.hp*.07}let w=n.crouch;if(x-=w*.185+this.sink/(c*this.scale)*.85,S+=n.sit*.6+this.airPitch*n.air-n.brace*.06,S+=g*(1.4+_*.16+Math.sin(l*.8)*.012)-v*.08-y*.3+b*.05,x+=-g*.035-_*.29+v*.055-y*.055+Math.sin(this.digT*2)*.006*y+b*.012,this.glide){let e=w*(1-n.air);x-=e*(.096+.042*Math.abs(this.yawRate)),S-=e*.055}x-=n.sit*.26+n.lie*.44+n.feed*.05+n.brace*.04+n.curl*.05;let T=this.bodyQ.setFromAxisAngle(g2,this.yaw);w2.setFromAxisAngle(h2,-this.pitch),T.multiply(w2),w2.setFromAxisAngle(_2,this.lean+this.roll*(1-n.side)+n.side*1.42+Math.sin(l*26)*.16*n.shake),T.multiply(w2),this.org.set(this.pos.x,this.pos.y+this.airY+n.side*.13*c*this.scale,this.pos.z),this.inv.copy(T).invert();let E=o.pelvis;i[E].copy(r[E]),i[E].y+=(x+h*.3)*c,i[E].x+=(u*Math.sin(s)*.01+Math.sin(l*.7)*.004*m)*c,i[E].z-=(n.sit*.02+g*.045+_*.05)*c,a[E].setFromAxisAngle(h2,-S-C*.55),w2.setFromAxisAngle(g2,u*Math.sin(s+.3)*.055-f2(this.yawRate,-3,3)*.055),a[E].multiply(w2),w2.setFromAxisAngle(_2,u*Math.sin(s+.2)*.035),a[E].multiply(w2),n.sit>.01&&(i[E].y-=0);let D=f2(this.yawRate,-3,3);y2[0]=C*.75+n.sit*.1+v*.34+g*.05-_*.1+y*.1,y2[1]=D*.075-u*Math.sin(s+.3)*.035+n.curl*.62,y2[2]=-u*Math.sin(s+.2)*.02,this.fk(`spine`,`pelvis`),y2[0]=C*.55+n.sit*.22-n.brace*.05+v*.3+g*.06+_*.14+y*.16,y2[1]=D*.085-u*Math.sin(s+.3)*.045+n.curl*.75,y2[2]=-u*Math.sin(s+.2)*.03,this.fk(`chest`,`spine`);let O=0,k=0;this.lookW>.01?(b2.copy(this.look).sub(this.org).applyQuaternion(this.inv).multiplyScalar(1/this.scale).sub(x2.copy(r[o.neck2])),O=f2(Math.atan2(b2.x,b2.z),-1.5,1.5)*this.lookW,k=f2(Math.atan2(b2.y,l2(b2.x,b2.z)),-.7,.6)*this.lookW*(1-w*.5)):O=this.glance(e)*m*(1-y)*(1-n.curl),O=p2(O,-.42,n.side),k*=1-n.side,this.hy=m2(this.hy,O,5,e),this.headP=m2(this.headP,k,5,e);let A=n.feed,j=S-C*.75+this.pitch*.6,M=Math.max(w,this.headLow)+p*.22+d*.15,N=u*Math.sin(s*2+1.9)*.035+d*Math.sin(s*2+.8)*.02-p*Math.sin(s+1)*.05,ee=M*.34,P=Math.min(1,g),F=this.hy,te=p2(.55,.13,P),ne=p2(.25,.3,P),re=1-te-ne,ie=1-P,I=this.headP,L=n.curl;y2[0]=j*te+A*.62+y*.42+ee-I*.3+N+v*.05,y2[1]=F*.3*ie+L*.55,y2[2]=0,this.fk(`neck`,`chest`),P>.01&&this.turn(`neck`,F*.3*P),y2[0]=j*ne+A*.42+y*.22+ee*.25-I*.3,y2[1]=F*.32*ie+L*.45,y2[2]=0,this.fk(`neck2`,`neck`),P>.01&&this.turn(`neck2`,F*.25*P),y2[0]=j*re-ee*1.12-A*.34-y*.05-I*.4-N*.8+Math.sin(l*1.7)*.012*m-b*.22-v*.18-_*.05,y2[1]=F*.38*ie,y2[2]=Math.sin(l*.43)*.05*m-F*.1*ie+Math.sin(l*34)*.35*n.shake,this.fk(`head`,`neck2`),P>.01&&this.turn(`head`,F*.45*P),y2[0]=-.05+f2(this.jaw+b*.9,0,1)*.52,y2[1]=0,y2[2]=0,this.fk(`jaw`,`head`),(this.earT-=e)<0&&(this.earT=.6+Math.random()*3,this.earA=[(Math.random()-.5)*.7,(Math.random()-.5)*.7]);let ae=f2(this.earBack+p*.5+y*.8,0,1);y2[0]=-ae*.3,y2[1]=this.earA[0]*(1-ae)*.35,y2[2]=-ae*.12,this.fk(`earL`,`head`),y2[0]=-ae*.3,y2[1]=this.earA[1]*(1-ae)*.35,y2[2]=ae*.12,this.fk(`earR`,`head`);let oe=f2(-this.yawRate*.22,-.8,.8)+(u*Math.sin(s)*.13+d*Math.sin(s)*.06+m*Math.sin(l*.9)*.07);this.swayV+=((oe-this.sway)*60-this.swayV*9)*e,this.sway+=this.swayV*e;let se=f2(this.tailUp+p*.42+d*.3+u*.22+y*.5+n.air*.3,-.5,1.4)*(1-g)*(1-v)*(1-L);this.wagW=m2(this.wagW,this.wag,5,e);let ce=this.wg(0)*(1-L),le=1-Math.min(1,g);y2[0]=se*.7+j*le+Math.sin(s)*p*.12+g*(1.27+_*.1)+v*1.05+n.sit*.5-n.lie*.06,y2[1]=ce*(1-g*.7)+L*.75+(g-_)*.57,y2[2]=0,this.fk(`tail1`,`pelvis`),y2[0]=se*.3+g*(.12+_*.2)+v*.22+n.sit*.06,y2[1]=this.wg(1)*(1-g*.6)+L*.85,y2[2]=0,this.fk(`tail2`,`tail1`),y2[0]=se*.16+g*.1+v*.06,y2[1]=this.wg(2)+this.kink+L*.8,y2[2]=0,this.fk(`tail3`,`tail2`),y2[0]=-.1+se*.06+g*.12,y2[1]=this.wg(3)+this.kink*.5+L*.7,y2[2]=0,this.fk(`tail4`,`tail3`);for(let t=0;t<4;t++)this.leg(this.legs[t],t,e);let R=this.mat,ue=this.scale,de=pc.toHalfFloat,fe=Math.round(this.org.x),pe=Math.round(this.org.y),me=Math.round(this.org.z);R[248]=de(fe),R[249]=de(pe),R[250]=de(me);for(let e=0;e<r.length;e++){T2.multiplyQuaternions(T,a[e]);let{x:t,y:n,z:o,w:s}=T2,c=2*ue,l=t*c,u=n*c,d=o*c,f=ue-n*u-o*d,p=t*u+s*d,m=t*d-s*u,h=t*u-s*d,g=ue-t*l-o*d,_=n*d+s*l,v=t*d+s*u,y=n*d-s*l,b=ue-t*l-n*u,x=e*8,S=r[e];b2.copy(i[e]).multiplyScalar(ue).applyQuaternion(T).add(this.org),R[x]=de(t),R[x+1]=de(n),R[x+2]=de(o),R[x+3]=de(s),R[x+4]=de(b2.x-fe-f*S.x-h*S.y-v*S.z),R[x+5]=de(b2.y-pe-p*S.x-g*S.y-y*S.z),R[x+6]=de(b2.z-me-m*S.x-_*S.y-b*S.z),R[x+7]=de(ue)}let he=o.head;T2.copy(T).multiply(a[he]),this.headPos.copy(i[he]).multiplyScalar(ue).applyQuaternion(T).add(this.org);let ge=r[o.jaw];this.mouth.set(0,ge.y-r[he].y,(ge.z-r[he].z)*2.6).multiplyScalar(ue).applyQuaternion(T2).add(this.headPos)}headP=0;gT=0;gA=0;gB=0;glance(e){return(this.gT-=e)<0&&(this.gT=.5+Math.random()*2.2,this.gA=(Math.random()*2-1)*(this.w.stand>.5?1.25:.5)),this.gB+=(this.gA-this.gB)*(1-Math.exp(-13*e)),this.gB}turn(e,t){w2.setFromAxisAngle(g2,t),this.O[this.bi[e]].premultiply(w2)}wg(e){return this.sway*.5+Math.sin(this.T*17-e*.75)*this.wagW*(.34+e*.04)}fk(e,t){let n=y2[0],r=y2[1],i=y2[2],a=this.bi[e],o=this.bi[t],s=this.O,c=this.P,l=this.R;w2.setFromAxisAngle(g2,r),s[a].copy(s[o]).multiply(w2),w2.setFromAxisAngle(h2,n),s[a].multiply(w2),i&&(w2.setFromAxisAngle(_2,i),s[a].multiply(w2)),c[a].copy(l[a]).sub(l[o]).applyQuaternion(s[o]).add(c[o])}seg(e,t,n){let r=this.P,i=this.R;b2.copy(i[t]).sub(i[e]).normalize().applyQuaternion(n),x2.copy(r[t]).sub(r[e]).normalize(),this.O[e].setFromUnitVectors(b2,x2).multiply(n)}leg(e,t,n){let r=this.P,i=this.O,a=this.R,o=this.bi,s=this.w,c=this.k;e.j.length;let l=e.fore?o.chest:o.pelvis,u=e.side,d=C2.copy(e.cur).sub(this.org).applyQuaternion(this.inv).multiplyScalar(1/this.scale);d.y+=e.rest.y-this.sink/this.scale*(e.planted?1:1-.9*Math.sin(Math.PI*f2(e.sw,0,1)));let f=Math.min(1,s.stand),p=s.sun*f;if(e.fore){if(s.air>.001&&v2(d,e.rest.x,e.rest.y+.26*c,e.rest.z+.3*c,s.air),s.lie>.001&&v2(d,e.rest.x*1.05,e.rest.y+.01,e.rest.z+.22*c,s.lie),f>.001&&v2(d,e.rest.x*(.78+p*.6),.77-p*.28+Math.sin(this.T*1.3+u)*.004,-.085+p*.05,f),s.dig>.001){let t=this.digT+(u>0?0:Math.PI),n=Math.cos(t);v2(d,e.rest.x*.62,e.rest.y-.015+Math.max(0,n)*.11,e.rest.z+.085+Math.sin(t)*.115,s.dig)}s.curl>.001&&v2(d,e.rest.x*.7+.2,e.rest.y+.02,e.rest.z-.16,s.curl)}else s.air>.001&&v2(d,e.rest.x,e.rest.y+.14*c,e.rest.z-.3*c,s.air),s.sit>.001&&v2(d,e.rest.x*1.25,e.rest.y,e.rest.z+.16*c,s.sit),s.lie>.001&&v2(d,e.rest.x*1.6,e.rest.y+.02,e.rest.z+.16*c,s.lie),p>.001&&v2(d,e.rest.x*1.7,e.rest.y+.01,e.rest.z+.16,p),s.dig>.001&&v2(d,e.rest.x*1.25,e.rest.y,e.rest.z-.05,s.dig*.7);this.tuck&&v2(d,e.rest.x*1.34,e.rest.y+(e.fore?.39:.24)*c,e.rest.z+(e.fore?-.06:.14)*c,this.tuck),s.side>.01&&v2(d,e.rest.x+(u>0?-0:.06)*c,e.rest.y+.1*c,e.rest.z+(e.fore?.1:-.06)*c,s.side);let m=e.sw>0?e.sw:0,h=Math.sin(Math.PI*m)*+(e.sw>0),g,_=0;if(e.fore){let t=e.j[0],n=f2((d.z-e.rest.z)/c,-.5,.5),o=Math.min(1,s.stand);w2.setFromAxisAngle(h2,-n*.62*(1-o)+s.lie*.3-o*.1),i[t].copy(i[l]).multiply(w2),r[t].copy(a[t]).sub(a[l]).applyQuaternion(i[l]).add(r[l]),r[t].y+=Math.max(0,.02-Math.abs(n)*.05)*(e.planted?1:-.4)*c,g=e.j[1],r[g].copy(a[g]).sub(a[t]).applyQuaternion(i[t]).add(r[t]),_=1}else g=e.j[0],r[g].copy(a[g]).sub(a[l]).applyQuaternion(i[l]).add(r[l]);let v=r[g],y=e.j[_+1],b=e.j[_+2],x=e.j[_+3],S=a[g].distanceTo(a[y]),C=a[y].distanceTo(a[b]),w=a[b].distanceTo(a[x]),T=f2((d.z-v.z)/c,-.6,.6),E;E=e.fore?e.planted?-T*.75:-T*.5-h*1.55*(1-m*.55):e.planted?-T*.55:-T*.3-h*.55,E=p2(E,e.fore?-.2:-.5,s.air),E=p2(E,e.fore?.9:.95,s.lie),e.fore?(E=p2(E,-.35,f),E=p2(E,-.25,s.dig)):(E=p2(E,.8,s.sit),E=p2(E,.74,f));let D=b2.copy(a[b]).sub(a[x]).applyAxisAngle(h2,-E),O=r[b].copy(d).add(D),k=(S+C)*.992,A=Math.abs(S-C)*1.08;for(let e=0;e<2;e++){x2.copy(O).sub(v);let e=x2.length();(e>k||e<A)&&(x2.multiplyScalar((e>k?k:A)/e),O.copy(v).add(x2),S2.copy(O).sub(d).setLength(w),O.copy(d).add(S2))}x2.copy(O).sub(v);let j=x2.length();if(j>k){x2.multiplyScalar(k/j);let e=S2.copy(v).add(x2).sub(O);O.add(e),d.add(e),j=k}let M=x2.normalize(),N=f2((S*S-C*C+j*j)/(2*j),-S,S),ee=Math.sqrt(Math.max(0,S*S-N*N)),P=S2.set(u*(e.fore?.1+f*.56:.16+p*.7+(f-p)*.65),0,e.fore?-1:1);P.addScaledVector(M,-P.dot(M)).normalize(),r[y].copy(v).addScaledVector(M,N).addScaledVector(P,ee),r[x].copy(d),this.seg(g,y,i[l]),this.seg(y,b,i[g]),this.seg(b,x,i[y]);let F=e.planted?f2((v.z-d.z)/c-.16,0,.5)*1.1:m<.6?.95*Math.sin(m/.6*Math.PI*.9+.25):-.18*Math.sin((m-.6)/.4*Math.PI);F=p2(F,.5,s.air),F=p2(F,0,Math.max(s.lie,e.fore?0:s.sit)),e.fore?(F=p2(F,1.15-p*.5,f),F=p2(F,.55+Math.sin(this.digT+(u>0?0:Math.PI))*.5,s.dig)):F=p2(F,0,f),e.pitch=m2(e.pitch,F,22,n),w2.setFromAxisAngle(h2,this.pitch*(e.planted?1:.5)*(1-s.side)+e.pitch),i[x].copy(w2)}};function n4(e,t){let n=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),i=4+n,a=new Uint8Array(t),o=(n,i)=>{if(!r.delta)return new Uint16Array(t,n,i);let o=new Uint16Array(i),s=0;for(let t=0;t<i;t++){let r=0,i=0,c;do{if((c=a[n++])===void 0||i>14)throw Error(e+`.bin`);r|=(c&127)<<i,i+=7}while(c&128);s+=r>>>1^-(r&1),o[t]=s}return o},s=r.lods.map(e=>{let n=r.xyz?3:4,a=new Uint16Array(t,i+e.pos,e.n*n),s=new Float32Array(e.n*3);for(let t=0;t<e.n;t++)for(let e=0;e<3;e++)s[t*3+e]=r.lo[e]+a[t*n+e]/65535*(r.hi[e]-r.lo[e]);return{pos:s,nor:new Int8Array(t,i+e.nor,e.n*4),ji:new Uint8Array(t,i+e.ji,e.n*4),jw:new Uint8Array(t,i+e.jw,e.n*4),pat:new Uint8Array(t,i+e.pat,e.n*4),flow:new Int8Array(t,i+e.flow,e.n*4),idx:o(i+e.idx,e.t*3),tris:e.t}});return{...r,lods:s,bi:Object.fromEntries(r.bones.map((e,t)=>[e,t]))}}typeof document>`u`&&typeof self<`u`&&(self.onmessage=({data:{name:e,ab:t}})=>{let n=n4(e,t),r=new Set(n.lods.flatMap(e=>[e.pos.buffer,e.idx.buffer,e.nor.buffer]));self.postMessage(n,{transfer:[...r]})});async function r4(e,t){if(typeof Worker>`u`)return n4(e,t);let n;try{return n=new Worker(new URL(new URL(`unpack-CTinm0W8.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),await py(new Promise((r,i)=>{n.onmessage=e=>r(e.data),n.onerror=i,n.postMessage({name:e,ab:t})}),4e3)}catch{return n4(e,t)}finally{n?.terminate()}}var i4=new Map,a4={};function o4(e){return i4.has(e)||i4.set(e,(async()=>{let t=await r4(e,await py(fetch(`models/${e}.bin`).then(t=>{if(!t.ok)throw Error(`${e}.bin ${t.status}`);return t.arrayBuffer()}),2e4));return a4[e]=t,t})().catch(t=>{throw i4.delete(e),t})),i4.get(e)}var s4;async function c4(e){s4=await Ty(e,`strand`),e.initTexture(s4)}var l4=`attribute vec4 iA, aJ, aW; uniform highp sampler2D uBones;
vec4 B0,B1,B2;
void skin(){
int r=int(iA.x);
vec3 org=texelFetch(uBones,ivec2(62,r),0).xyz;
B0=B1=B2=vec4(0.);
for(int i=0;i<4;i++){
float w=aW[i]; if(w<.002)break; 
int j=int(aJ[i]+.5)*2;
vec4 q=normalize(texelFetch(uBones,ivec2(j,r),0));
vec4 t=texelFetch(uBones,ivec2(j+1,r),0);
vec3 a=q.xyz*2.,d=q.xyz*a,b=q.www*a,c=q.xyz*a.yzx;
B0+=w*vec4(t.w*vec3(1.-d.y-d.z,c.x-b.z,c.z+b.y),t.x);
B1+=w*vec4(t.w*vec3(c.x+b.z,1.-d.x-d.z,c.y-b.x),t.y);
B2+=w*vec4(t.w*vec3(c.z-b.y,c.y+b.x,1.-d.x-d.y),t.z);
}
B0.w+=org.x;B1.w+=org.y;B2.w+=org.z;
}

vec3 sp(vec3 p){
float st=max(fract(iA.x)-.02,0.)*2.5;
float torso=st*smoothstep(.25,.43,p.y);
if(torso>0.){
float shoulder=1.-smoothstep(.05,.21,abs(p.z-.235));
float waist=1.-smoothstep(.025,.20,abs(p.z+.055));
float hip=1.-smoothstep(.055,.19,abs(p.z+.325));
p.x*=1.+torso*(.14*shoulder-.15*waist+.13*hip);
p.y+=torso*smoothstep(0.,.3,p.z)*(1.-smoothstep(.46,.55,p.z))*(1.-smoothstep(.46,.68,p.y))*.08;
}
return vec3(dot(B0.xyz,p)+B0.w,dot(B1.xyz,p)+B1.w,dot(B2.xyz,p)+B2.w);
}
vec3 sn(vec3 n){ return normalize(vec3(dot(B0.xyz, n), dot(B1.xyz, n), dot(B2.xyz, n))); }`,u4={shells:[14,7,3],dist:[4.2,11],a2c:!0,cover:1.5,tri:13e4,pxm:900,asp:2.2,tanH:.5},d4=48,f4=new Cc,p4=class{sp;kind;look;scale;rig;visible=!0;hero=!1;lit=.5;fade=1;radius;shown=!1;lod=1;n=3;want=3;cover=0;dist=0;row=0;ground;constructor(e,t,n,r){this.sp=e,this.kind=t,this.look=n,this.scale=r,this.rig=new t4(e,r),this.radius=1.7*r}lookAt(e,t=1){e?(this.rig.look.copy(e),this.rig.lookW=t):this.rig.lookW=0}},m4=class{r;all=[];free=[];bones=new Uint16Array(12096);bt;lk;fur;cast;top=0;order=[];static async load(e){let[,,t]=await Promise.all([o4(`meerkat`),o4(`kit`),Ty(e,`coat`),c4(e),Ey(e)]);return e.initTexture(t),t}constructor(e,t,n,r=d4){this.r=e;for(let e=r-1;e>=0;e--)this.free.push(e);this.bt=new _u(this.bones.subarray(0,r*252),63,r,an,Ct),this.lk=new Uint8Array(r*12),this.bt.needsUpdate=!0,e.initTexture(this.bt);let i=(e,n,r,i,a)=>{let o=e.lods[n],s=new em,c=(e,t,n)=>t===3?new sl(new al(e,4),3,0,n):new _c(e,4,n);if(s.setAttribute(`position`,new _c(o.pos,3)),s.setAttribute(`aJ`,c(o.ji,4,!1)),s.setAttribute(`aW`,c(o.jw,4,!0)),s.setAttribute(`normal`,c(o.nor,3,!0)),a||(s.setAttribute(`aPat`,c(o.pat,4,!0)),s.setAttribute(`aFlow`,c(o.flow,4,!0))),!a){let e=new mm(new Uint8Array(i*12),12).setUsage(ui);for(let[t,n]of[`iTint`,`iLook`,`iMark`].entries())s.setAttribute(n,new sl(e,4,t*4))}s.setIndex(new _c(o.idx,1));let l=new xu(new Float32Array(i*4),4);l.setUsage(ui),s.setAttribute(`iA`,l),s.instanceCount=0,s.boundingSphere=new Cc(new q,1e5);let u=new iu(s,r);return u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.visible=!1,a?(u.castShadow=!0,u.customDepthMaterial=function(e){let t=new sf;return t.onBeforeCompile=t=>{t.uniforms.uBones={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${l4}`).replace(`#include <begin_vertex>`,`skin(); vec3 transformed = sp(position);`)},t.customProgramCacheKey=()=>`mk-depth`,t}(this.bt),by(t).add(u)):(u.receiveShadow=!0,u.renderOrder=-10+n,t.add(u)),{mesh:u,a:l,g:s,n:0,tris:o.tris}},a=e=>{let t=a4[e],r=function(e){let t={uStr:{value:s4},uBones:{value:e.bones},uCoat:{value:e.coat},uFurLen:{value:e.furMax},uH0:{value:new q(...e.h0)},uHS:{value:new q(...e.hs)}},n=new of({side:0});return n.alphaToCoverage=e.a2c,n.blending=0,xy(n,{coatShadow:!0,key:`mk-fur`+ +!!e.a2c,uniforms:t,vertHead:`${l4} attribute vec4 aPat, aFlow; uniform float uFurLen; attribute vec4 iTint,iLook,iMark; varying vec3 vRP, vRN, vFl; varying vec4 vPat; varying float vSh, vG, vSolid; flat varying vec4 vTint, vLook, vMark;`,vert:{beginnormal_vertex:`skin(); vec3 objectNormal = sn(normal);`,begin_vertex:`vec3 transformed; { float eye = step(.93, aFlow.w), sh = iA.y, L = aPat.w * uFurLen * (1. - eye), h = abs(sh), pf = iA.w; vSolid = sh < .001 ? 1. : 0.;
int r = int(iA.x); vTint = (iTint-100.)*.01; vLook = (iLook-100.)*.01; vMark = (iMark-100.)*.01; vMark.w = iA.z;
float cycle=mod(uTime+float(r)*1.783,3.15+.21*mod(float(r),6.));
vMark.z=1.-smoothstep(.012,.104,abs(cycle-.14));
vec3 fl = aFlow.xyz; float comb = (h * h * .85 + h * .30) * (1.7 - pf * .7);
float gust = sin(uTime * 6.3 + position.z * 9. + position.y * 7. + iA.x) * .5 + sin(uTime * 10.7 + position.z * 17.) * .3;
float standing=clamp((fract(iA.x)-.02)*2.5,0.,1.);
vLook.z=standing;
L*=1.-.68*standing*aPat.y;
vec3 p = position + (normal * h * mix(.99, 1.37, pf - 1.) + fl * comb * (1. + gust * .12 * min(1., length(uWind.xz) * .12))) * L * (1. + (pf - 1.) * step(position.z, .62) * 1.1);
if(eye>.5)p.y-=aFlow.y*.016*vMark.z; transformed = sp(p); vRP = position; vRN = normal; vFl = fl; vPat = aPat; vSh = h; vG = aFlow.w; }`},fragHead:`uniform sampler2D uStr, uCoat; uniform vec3 uH0, uHS; varying vec3 vRP, vRN, vFl; varying vec4 vPat; varying float vSh, vG, vSolid; flat varying vec4 vTint, vLook, vMark; float gGloss, gEye, gFur;

vec3 coat(vec3 P, vec3 N, float px){
float hd = P.y > .60 ? smoothstep(.485, .545, P.z) : 0.; vec3 c = vec3(0.);
if (hd < .99) c = textureLod(uCoat, vec2(clamp((P.z * 800. + 990.) / 1774., .002, .998), clamp((815. - P.y * 800.) / 1774., .004, .497)), log2(px * 462. + 1e-6) - .4).rgb;
if (hd > .01) { float fv = .5 + clamp((.95 - P.y) / .26, .006, .994) * .5, ff = smoothstep(.30, .72, N.z / (abs(N.x) + abs(N.z) + .001) + (abs(N.y) - .5) * .25) * smoothstep(.60, .68, P.z), l = log2(px * 1450. + 1e-6) - .4; vec3 h = vec3(0.);
if (ff > .01) h += ff * textureLod(uCoat, vec2(clamp(.25 + P.x * 1.25, .003, .497), fv), l).rgb; if (ff < .99) h += (1. - ff) * textureLod(uCoat, vec2(clamp(.5 + (P.z - .46) / .88, .503, .997), fv), l).rgb;
c = mix(c, h, hd); }
return c; }`,frag:{map_fragment:`
gEye = step(.93, vG); gGloss = gEye > .5 ? 1. : vG; gFur = vPat.w;
if (vSolid < .5 && (gFur < .015 || gEye > .5)) discard;
vec3 RP = vRP; if (RP.z > .47 && RP.y > .62) RP = uH0 + (RP - uH0) / uHS;
if (vMark.x != 0. && RP.x * vMark.x > .116 && length(RP.yz - vec2(.846, .556)) < .021) discard;   
vec3 an = abs(vRN), q = vRP * 5.0, dx = dFdx(vRP), dy = dFdy(vRP), qx = dx * 5.0, qy = dy * 5.0; float px = sqrt(max(dot(dx, dx), dot(dy, dy)));
bool mx = an.x > an.y && an.x > an.z, my = an.y > an.z; float lz = abs(vFl.z) > .62 ? 1. : 0.;
vec2 str = mx ? mix(vec2(1., .36), vec2(.36, 1.), lz) : my ? vec2(.36, 1.) : vec2(1., .36), uv = (mx ? q.zy : my ? q.zx : q.xy) * str, gx = (mx ? qx.zy : my ? qx.zx : qx.xy) * str, gy = (mx ? qy.zy : my ? qy.zx : qy.xy) * str;
float l1 = dot(gx, gx), l2 = dot(gy, gy), lod = .25 * log2((l1 + 1e-9) * (l2 + 1e-9)) + 7.5, lodk = clamp((.5 * log2(max(l1, l2) + 1e-9) + 8.3) * .46, 0., 1.);
vec2 st = textureLod(uStr, uv, lod).rg; st.g = mix(st.g, .5, lodk); vec4 nz = textureLod(uNoise, uv * .23, lod - 1.6);
float tip = mix(st.r, st.r * .55 + .55, lodk), al = vSolid > .5 ? 1. : smoothstep(vSh - .02, vSh + .10, tip * (.78 + .42 * nz.r) * (1.-.42*vLook.z*vPat.y)); al *= vMark.w;
#ifdef ALPHA_TO_COVERAGE
if (al < .06) discard; diffuseColor.a = al;
#else
if (al < .45) discard; diffuseColor.a = 1.;
#endif
float n1 = nz.g - .5, n2 = nz.b - .5, bare = 1. - smoothstep(.0, .05, gFur); vec3 c;
if (gEye > .5) { 
vec3 e = normalize(vFl);
if(abs(e.y) > 1.01-vMark.z)discard;
float r = length(e.xy); c = mix(vec3(.040, .018, .009) * (.5 + 1.2 * smoothstep(.10, .5, r)), vec3(.006), smoothstep(.36, .28, length(e.xy * vec2(.78, 1.12)))); c = mix(c, vec3(.012, .009, .007), smoothstep(.56, .70, r)); if (e.z < 0.) c = vec3(.012);
} else {
float mantle=smoothstep(.45,.69,RP.y)*(1.-smoothstep(.32,.50,RP.z));
c = coat(RP + vec3(0., 0., mantle*(.018*n1+.014*n2-.18*abs(RP.x))), vRN, px); float l = dot(c, vec3(.3, .55, .15));
bool face = RP.z > .50 && RP.y > .62; float ed = length(vec2(abs(RP.x), RP.y) - vec2(.066, .832)) + (1. - step(.64, RP.z)) * 9.;
c = mix(c, c * vTint.rgb, face ? .55 : 1.); if (face) { c = mix(c, mix(c, vec3(.74, .69, .62), .5), clamp(vLook.y, 0., 1.) * smoothstep(.05, .2, l)); c *= 1. - .85 * smoothstep(.034 + .020 * vLook.x, .020 + .016 * vLook.x, ed) * step(.01, vLook.x); if (vMark.y > .01) { float sc = smoothstep(.0055, .002, abs(RP.x - .016 - (RP.y - .84) * .45)) * smoothstep(.80, .82, RP.y) * smoothstep(.885, .865, RP.y) * step(.72, RP.z); c = mix(c, vec3(.50, .30, .26), sc * vMark.y); } }

float back=smoothstep(.46,.66,RP.y)*smoothstep(-.61,-.36,RP.z)*(1.-smoothstep(.28,.51,RP.z));
if(back>0.){
float fleck=textureLod(uNoise,RP.xz*vec2(1.54,.72),max(0.,lod)).r-.5;
float phase=39.*RP.z-9.*abs(RP.x)+1.3*sin(RP.z*9.+RP.x*3.)+n1*2.4+n2+fleck*2.6+vTint.r*3.;
float band=.5+.5*cos(phase);
vec3 guard=mix(vec3(.22,.119,.062),vec3(.49,.326,.185),clamp(.48+.63*fleck+.53*n1+.42*(st.g-.5),0.,1.));
c=mix(c,guard*vTint.rgb,back*.65);
c*=1.-back*(.18+.15*st.r)*band*(1.-smoothstep(.005,.017,px));
}
if(vPat.y>0.){
vec3 bel = vec3(.61, .525, .403) * vTint.rgb * (.86 + .3 * nz.r) * mix(.62, 1., smoothstep(.0, .045, abs(RP.x) + n1 * .02)); bel=mix(bel,vec3(.45,.254,.17)*(.92+.16*st.g),vLook.z*(1.-smoothstep(.035,.155,abs(RP.x)+n1*.026))*(1.-.45*st.r));
c = mix(c, bel, clamp(vPat.y, 0., 1.) * .88); }   
c = mix(c, vec3(.011, .009, .008), clamp(vPat.x, 0., 1.) * (1. - bare)); if (RP.y < .60 && RP.z < -.55) c = mix(c, vec3(.010,.008,.006), (.93+.07*vTint.w)*(1.-smoothstep(-1.21,-.89+vTint.w*.23,RP.z)));
if(face){
float ear=length((RP.yz-vec2(.837,.553))*vec2(.88,1.));
c=mix(c,vec3(.070,.033,.021),smoothstep(.095,.139,abs(RP.x))*(1.-smoothstep(.035,.068,ear))*.78);
c=mix(c,vec3(.016,.011,.008),.88*(1.-smoothstep(.019,.055,ed+.006*n1)));
gGloss=max(gGloss,smoothstep(.826,.856,RP.z)*(1.-smoothstep(.016,.045,abs(RP.x)))*.86);
}
if (RP.z > .47 && RP.y > .62) c = mix(c, vec3(.52, .44, .34) * (.85 + .3 * nz.r), smoothstep(.735, .700, RP.y) * smoothstep(-.05, -.5, vRN.y));
if (RP.y < .24 && RP.z > -.55) c *= mix(vec3(1.), vec3(.80, .71, .58), smoothstep(.24, .12, RP.y) * smoothstep(.12, .32, l));   
c *= .84 + .32 * st.g; if (vSolid > .5) c *= mix(1., mix(.56 + .74 * st.r, .93 + .14 * nz.g, lodk), 1. - bare);   
c = mix(c, vPat.z > .9 ? vec3(.24, .07, .06) : (vPat.y > .9 ? vec3(.80, .74, .60) : (RP.y < .06 && vG > .3 ? vec3(.055, .045, .040) : RP.z > .83 ? c * .42 + .006 : vec3(.026, .021, .019))), bare * step(.02, vG + bare * .02) * (gFur < .02 ? 1. : bare));
}
if(RP.y<.062&&vG>.3&&bare>.5){c=vec3(.055,.033,.019);gGloss=.63;}
float ao = mix(mix(.46, 1.10, pow(vSh, .75)), .95, bare); ao = mix(ao, mix(.70, 1.04, vSh), max(lodk * .7, vSh * vSolid)); if (gEye > .5) ao = 1.;
diffuseColor.rgb = c * ao;`,lights_fragment_begin:`
{ 
normal=normalize(normal+vec3(st.g-.5,n1,0.)*.18*(1.-bare));
vec3 Vd = normalize(vViewPosition), Ld = directionalLights[0].direction, sun = SUN, dif = diffuseColor.rgb * 1., base = dif + .020, wn = (vec4(normal, 0.) * viewMatrix).xyz; float nl = dot(normal, Ld), fc = max(dot(normal, Vd), 0.), fk = (1. - gEye) * smoothstep(.02, .12, gFur); float shade = nl<=0.&&fk==0.?1.:sunSh(); vec3 Hh = normalize(Ld + Vd), lit = sun * base * (RECIPROCAL_PI * max(nl, 0.) * shade), amb = base * skyAmb(wn);
float rim = pow(1. - fc, 2.6), bk = max(dot(-Vd, Ld), 0.), back = bk * bk * (1.92-.65*uSunDir.y) + .13;
lit += sun * (dif * .55 + .06) * (rim * back * fk * smoothstep(.2, .9, vSh + .1) * mix(.25, 1., shade));
float hm = dot(uHor, vec3(.33)), sky = hm + dot(uSunCol, vec3(.33)) * .10;
if (vLook.w > .01 && gEye<.5) { 
amb += (dif * mix(1.1, .26, smoothstep(.10, .45, sky)) + .008) * (mix(uHor, vec3(1., .93, .84) * hm, .55) + mix(.20, .05, smoothstep(.08, .40, sky))) * ((.35 + .65 * fc) * vLook.w);
float ri = 1. - fc; lit += mix(uHor, uSunCol, .45) * (sky * ri * ri * ri * (.30 + .70 * clamp(vRN.y * .6 + .5, 0., 1.)) * fk * vLook.w * smoothstep(.25, .95, vSh + .1) * .62);
}
if (fk > .01 && vSh>0. && nl>-.3) { vec3 T = normalize((viewMatrix * vec4(vFl, 0.)).xyz); float th = dot(T, Hh); lit += sun * (pow(max(0., 1. - th * th), 21.) * .035 * max(nl + .3, 0.) * fk * vSh * shade); }
if (gGloss > .4) { 
float e = gEye > .5 ? 420. : 96., f = .04 + .5 * pow(1. - fc, 5.); vec3 r = reflect(-Vd, normal), rw = (vec4(r, 0.) * viewMatrix).xyz; lit += sun * (pow(max(dot(normal, Hh), 0.), e) * (gEye > .5 ? 4. : .62) * shade * step(0., nl)); amb += reflection(rw,gEye>.5?.045:.17)*(f*uEnvI);
if(gEye>.5)lit+=vec3(2.1,1.95,1.72)*(1.-vMark.z)*(1.-smoothstep(.065,.192,length(normalize(vFl).xy-vec2(-.21,.28))));
}else if(fk>0.)amb+=reflection((vec4(reflect(-Vd,normal),0.)*viewMatrix).xyz,.82)*(.016+.052*rim)*fk;
reflectedLight.directDiffuse = lit; reflectedLight.indirectDiffuse = amb;
}`}}),n}({bones:this.bt,coat:n,furMax:t.fur,h0:t.joints.head,hs:t.hs,a2c:u4.a2c});return[i(t,0,r,64,!1),i(t,1,r,200,!1),i(t,2,r,160,!1)]},o=new yl({colorWrite:!1,depthWrite:!1});this.fur={meerkat:a(`meerkat`),kit:a(`kit`)},this.cast={meerkat:i(a4.meerkat,2,o,d4,!0),kit:i(a4.kit,2,o,d4,!0)}}add(e,t={},n=1){let r=new p4(a4[e],e,t,n);return r.row=this.free.pop(),r.rig.mat=this.bones.subarray(r.row*252,r.row*252+252),this.all.push(r),this.relook(r),this.top=Math.max(...this.all.map(e=>e.row))+1,r}remove(e){let t=this.all.indexOf(e);t<0||(this.all.splice(t,1),this.free.push(e.row),this.free.sort((e,t)=>t-e),this.top=this.all.reduce((e,t)=>Math.max(e,t.row+1),0))}clear(){for(let e of this.all.slice())this.remove(e)}relook(e){let t=e.look,n=e.row*12,r=t.tint||[1,1,1];this.lk.set([r[0],r[1],r[2],t.tail||0,t.mask||0,t.pale||0,0,e.hero?1:e.lit,t.notch||0,t.scar||0,0,0].map(e=>Math.round(e*100)+100),n)}update(e,t,n,r,i=26){let a=this.order;a.length=0;let o=0,s=0;for(let e of[`meerkat`,`kit`]){for(let t of this.fur[e])t.n=0;this.cast[e].n=0}for(let c of this.all){let l=c.rig.pos,u=c.dist=n.position.distanceTo(l);f4.center.set(l.x,l.y+.7*c.scale,l.z),f4.radius=c.radius,c.shown=c.visible&&c.fade>.02&&r.intersectsSphere(f4);let d=c.visible&&u<i;c.rig.update(e,c.ground||t,c.shown||d||c.hero);let f=this.lk,p=c.row*12+7,m=c.hero?1:c.lit;if(f[p]=Math.round(m*100)+100,d){let e=this.cast[c.kind],t=e.a.array,n=e.n++*4;t[n]=c.row+.02+Math.min(1,Math.max(0,c.rig.w.stand))*.4,t[n+1]=0,t[n+2]=1,t[n+3]=1}if(!c.shown)continue;let h=u/Math.max(.5,c.scale);c.lod=h<(c.hero?u4.dist[0]*1.3:u4.dist[0])?0:h<u4.dist[1]?1:2;let g=Math.max(.7,u),_=.8*c.scale,v=c.sp.fur*c.scale*u4.pxm/g;c.want=c.lod===2?1:Math.max(c.hero||v>5?3:1,Math.min(u4.shells[c.lod],v/1.4));let y=g*u4.tanH*2;c.cover=Math.min(1,_*1.4/y)*Math.min(1,_*1.5/(y*u4.asp))*.55,o+=c.cover*c.want,s+=c.sp.lods[c.lod].tris*c.want,a.push(c)}let c=Math.min(1,u4.cover/Math.max(o,.01),u4.tri/Math.max(s,1));a.sort(_4);for(let e of a){let t=e.dist/e.scale,n=Math.max(1,3+(3.6-t)*(t<3.6?5:.85)),r=e.lod===2?1:Math.min(n,Math.max(e.hero?4:e.sp.fur*e.scale*u4.pxm/Math.max(.7,e.dist)>11?2:1,e.want*c));Math.abs(r-e.n)>=.7&&(e.n=Math.round(r));let i=e.n,a=this.fur[e.kind][e.lod],o=a.a.array,s=1+e.rig.w.puff;if(e.fade<(u4.a2c?.06:.45))continue;let l=a.g.attributes.iTint.data,u=a.n,d=-.16-.18*Math.min(1,Math.max(0,(11-t)/5));for(let t=0;t<i&&a.n*4<o.length;t++){let n=a.n++*4;o[n]=e.row+.02+Math.min(1,Math.max(0,e.rig.w.stand))*.4,o[n+1]=i>3?(i-1-t)/i:i===3?h4[t]:i===2?g4[t]:d,o[n+2]=e.fade,o[n+3]=s}for(let t=u;t<a.n;t++)for(let n=0;n<12;n++)l.array[t*12+n]=this.lk[e.row*12+n]}for(let e of[`meerkat`,`kit`]){for(let t of this.fur[e])this.flush(t);this.flush(this.cast[e])}this.upload()}flush(e){e.g.instanceCount=e.n,e.mesh.visible=e.n>0,e.n&&function(e,t){e.clearUpdateRanges(),e.addUpdateRange(0,t),e.needsUpdate=!0}(e.a,e.n*4);let t=e.g.attributes.iTint?.data;t&&e.n&&(t.clearUpdateRanges(),t.addUpdateRange(0,e.n*12),t.needsUpdate=!0)}upload(){if(!this.top)return;let e=this.r.properties.get(this.bt).__webglTexture;if(!e){this.bt.needsUpdate=!0;return}let t=this.r.getContext(),n=this.r.state;n.bindTexture(t.TEXTURE_2D,e),n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(t.UNPACK_ALIGNMENT,4),t.texSubImage2D(t.TEXTURE_2D,0,0,0,63,this.top,t.RGBA,t.HALF_FLOAT,this.bones)}warm(){for(let e of[`meerkat`,`kit`])for(let t of[...this.fur[e],this.cast[e]])t.g.instanceCount=Math.max(1,t.n),t.mesh.visible=!0}stats(){return{n:this.all.length,shown:this.order.length,shells:this.order.map(e=>e.n),lod:this.order.map(e=>e.lod)}}},h4=[.86,.5,-.18],g4=[.78,-.34],_4=(e,t)=>e.dist-t.dist,v4=`
const table = Uint32Array.from({length:256}, (_,i) => {
  for(let k=0;k<8;k++) i=(i>>>1)^((i&1)?0xedb88320:0)
  return i
})
function mesh(raw) {
  const view=new DataView(raw.buffer), count=view.getUint32(0,true), n=view.getUint32(4,true)
  const f=i=>view.getFloat32(i,true), u=i=>view.getUint16(i,true)/65535
  const start=36+14*count, Index=count>65535?Uint32Array:Uint16Array
  if(!count || !n || n%3 || start+n*Index.BYTES_PER_ELEMENT!==raw.length) throw Error()
  const pos=new Float32Array(count*3), normal=new Int8Array(count*3)
  const uv=new Float32Array(count*2), wind=new Uint8Array(count)
  for(let i=0;i<count;i++) {
    const o=36+14*i
    for(let j=0;j<3;j++) {
      pos[3*i+j]=(u(o+2*j)-(j===1?0:.5))*f(8+4*j)
      normal[3*i+j]=view.getInt8(o+6+j)
    }
    wind[i]=raw[o+9]
    for(let j=0;j<2;j++) uv[i*2+j]=f(20+4*j)+u(o+10+2*j)*(f(28+4*j)-f(20+4*j))
  }
  const index=new Index(raw.buffer.slice(start))
  for(const id of index) if(id>=count) throw Error()
  return {pos,normal,uv,wind,index}
}
self.onmessage=async ({data:{id,bytes,block,kind}})=>{
  try {
    let x=block.seed
    const data=new Uint8Array(bytes)
    for(let i=0;i<data.length;i++) {
      x^=x<<13; x^=x>>>17; x^=x<<5
      data[i]^=x
    }
    const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
    const reader=stream.getReader(), chunks=[]
    let len=0, sum=-1
    for (;;) {
      const {value,done}=await reader.read()
      if(done) break
      len+=value.length
      if(len>(block.size || 1048576)) { await reader.cancel(); throw Error() }
      chunks.push(value)
      for(const b of value) sum=(sum>>>8)^table[(sum^b)&255]
    }
    if((block.size && len!==block.size) || (~sum>>>0)!==block.crc) throw Error()
    const raw=new Uint8Array(len)
    let off=0
    for(const chunk of chunks) { raw.set(chunk,off); off+=chunk.length }
    if(kind==='index') self.postMessage({id,result:JSON.parse(new TextDecoder().decode(raw))})
    else if(kind==='mesh') {
      const result=mesh(raw)
      self.postMessage({id,result},Object.values(result).map(a=>a.buffer))
    } else self.postMessage({id,result:raw.buffer},[raw.buffer])
  } catch { self.postMessage({id}) }
}
`;function y4(){let e=URL.createObjectURL(new Blob([v4],{type:`text/javascript`})),t;try{t=new Worker(e)}finally{URL.revokeObjectURL(e)}let n=new Map,r=0,i=!1;function a(){i=!0,t.terminate();for(let e of n.values())e()}return t.onerror=e=>{e.preventDefault(),a()},t.onmessage=({data:e})=>n.get(e.id)?.(e.result),{decode:function(e,o,s){return new Promise((c,l)=>{if(i)return l();let u=++r,d=setTimeout(a,4e4);n.set(u,e=>{clearTimeout(d),n.delete(u),e==null?l():c(e)});try{t.postMessage({id:u,bytes:e,block:o,kind:s},[e])}catch{a()}})},dispose:a}}function b4(e,t,n){return new Promise((r,i)=>{if(!e)return i();let a=setTimeout(i,4e4);try{e.parse(t,e=>{clearTimeout(a),e.isCompressedTexture?(e.colorSpace=n?ii:``,e.wrapS=e.wrapT=ct,e.minFilter=gt,e.magFilter=mt,e.needsUpdate=!0,r(e)):(e.dispose(),i())},()=>{clearTimeout(a),i()})}catch{clearTimeout(a),i()}})}function x4(e){let t=new il;return t.setAttribute(`position`,new _c(e.pos,3)),t.setAttribute(`normal`,new _c(e.normal,3,!0)),t.setAttribute(`uv`,new _c(e.uv,2)),t.setAttribute(`wind`,new _c(e.wind,1,!0)),t.setIndex(new _c(e.index,1)),t}function S4(e){let t;return async(n,r)=>{let i=n+r;if(!Number.isSafeInteger(n)||n<0||!Number.isSafeInteger(r)||r<1||r>67108864)throw Error();if(!t){let a=await fetch(e,{headers:{Range:`bytes=`+n+`-`+(i-1)},signal:AbortSignal.timeout(4e4)});if(a.status===206){let e=a.headers.get(`Content-Range`);if(e&&!e.startsWith(`bytes `+n+`-`+(i-1)+`/`))throw Error();let o=await a.arrayBuffer();if(o.byteLength<r)throw Error();return o.byteLength===r?o:(n===0&&(t=o),o.slice(0,r))}if(a.status!==200)throw Error();t=await a.arrayBuffer()}if(i>t.byteLength)throw Error();return t.slice(n,i)}}function C4(e,t,n,r,i){let a=new Map(t.slots.map(e=>[e.name,e])),o=new Map;async function s(e,a){let o=t.blocks[e];if(!o||o.size<1||o.size>67108864||o.offset<0)throw Error();return i.decode(await r(n+o.offset,o.length),o,a)}return{slots:a,asset:async function(t,n=2){let r=a.get(t);if(!r)throw Error(t);let[i,c]=await Promise.all([function(t){let n=(t,n)=>function(e,t){return o.has(e)||o.set(e,t().catch(t=>{throw o.delete(e),t})),o.get(e)}(`t`+t,async()=>b4(e,await s(t,`texture`),n));return Promise.all([n(t.color,!0),n(t.data,!1)])}(r),r.kind===`ground`?null:s(r.lod[n],`mesh`).then(x4)]);return{slot:r,maps:i,mesh:c}},close:()=>i.dispose()}}async function w4(e,t){let n;try{let r=S4(e),i=new DataView(await r(0,16)),a=i.getUint32(4,!0);if(i.getUint32(0)!==0x53434e31||a>1048576)return null;n=y4();let o={offset:0,length:a,seed:i.getUint32(8,!0),crc:i.getUint32(12,!0),size:0},s=await n.decode(await r(16,a),o,`index`);if(!Array.isArray(s.slots)||!Array.isArray(s.blocks))throw Error();return C4(t,s,16+a,r,n)}catch{return n?.dispose(),null}}var T4=[`red_desert_sand_2f31`,`cracked_soil_acec`,`dry_grass_dbb5`],E4={stone:`canyon_sandstone_boulder_3660`,ledge:`sandstone_rocky_ground_137c`,pebble:`grassland_african_ground_patch_gravel_rough_01_006f`,twig:`dry_branches_80fd`,snag:`dead_tree_c0c4`,shrub:`dead_shrubs_d8fb`,tuft:`dry_grass_472c`};function e3(){let e=()=>({value:null});return{red:e(),cracks:e(),litter:e(),redN:e(),cracksN:e(),litterN:e(),scanned:{value:0}}}var t3=`uniform sampler2D red,cracks,litter,redN,cracksN,litterN;uniform float scanned;`,n3=class{ground=e3();layout=function(){let e=o(12137),t=new Eo,n={stone:[],ledge:[],pebble:[],twig:[],snag:[],shrub:[],tuft:[]},r=(r,i,a,o,s,c=e()*6.28)=>{let l=y(i,a),u=y(i+.35,a)-y(i-.35,a),d=y(i,a+.35)-y(i,a-.35);t.position.set(i,l-s*o,a),t.rotation.set(-Math.atan(d/.7),c,Math.atan(u/.7),`ZXY`),r===`snag`&&t.rotation.set(.04*e(),c,.06*(e()-.5));let f=r===`stone`||r===`shrub`||r===`pebble`;t.scale.set(o*(f?.71+.68*e():.89+.21*e()),o,o*(f?.64+.79*e():.87+.25*e())),t.updateMatrix(),n[r].push(t.matrix.clone())};for(let[e,t]of[[0,1.65],[4,2.15],[24,2.44]]){let n=d[e];r(`snag`,n.x,n.z,t,.19)}r(`twig`,-7,19,4.7,.048,1.48);let i=[..._,...l,s];for(let[t,n]of[[-5,4],[6,9],[-11,17],[7,23],[-6,35],[18,28],[3,45],[-13,51],[23,59],[-7,65],[15,86],[-23,71],[-39,58],[-54,50],[-70,34]]){let a=.64+.76*e(),o=e()*6.28;for(let[s,c,l,u]of[[`ledge`,0,1.42,.145],[`stone`,1.04,.91,.25],[`stone`,1.88,.36,.19],[`shrub`,2.52,1.42,.063],[`twig`,3.39,1.25,.038],[`pebble`,4.12,.97,.008]]){let d=o+c*.57+e()*.75,f=t+Math.cos(d)*c,m=n+Math.sin(d)*c;i.some(e=>(f-e.x)**2+(m-e.z)**2<4)||p(f,m)<.4&&s!==`pebble`||r(s,f,m,l*a,u)}}for(let[t,n]of[[-1.8,4],[2.2,8],[-2,14],[3,20],[8,30],[-4,45],[10,64],[4,72],[-28,57],[-58,42]])r(`pebble`,t,n,.54+e()*.43,.006),r(`twig`,t+.84,n+.64,.58+e()*.5,.046);return n}();changes=[];blades;local=[];last=new q(1/0,0,0);stage;constructor(e){this.stage=e}bindFallbacks(){this.stage.land.root.traverse(e=>{if(!E4[e.userData.scan])return;let t=e.material,n=e.userData.outgoing={value:0},r=t.onBeforeCompile.bind(t),i=t.customProgramCacheKey();t.customProgramCacheKey=()=>i+`-fallback`,t.onBeforeCompile=(e,t)=>{r(e,t),e.uniforms.outgoing=n,e.fragmentShader=`uniform float outgoing;
`+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
if(outgoing>0.&&ign(gl_FragCoord.xy)<=outgoing)discard;`)}})}async load(){let{r:e}=this.stage,t=await w4(`./scan/meerkat-family.pak`,wy(e));if(!t)return!1;let n=!0;async function r(n,r=2){let i=await t.asset(n,r);for(let t of i.maps)await i2(e,t);return i}try{let[e,t,n]=await Promise.all(T4.map(e=>r(e))),i=this.ground;[i.red.value,i.redN.value]=e.maps,[i.cracks.value,i.cracksN.value]=t.maps,[i.litter.value,i.litterN.value]=n.maps,this.changes.push({fade:i.scanned,old:[]})}catch{n=!1}for(let e of Object.keys(E4))try{let t=await r(E4[e],e===`snag`?1:2);await this.mount(e,t)}catch{n=!1}return t.close(),n}async mount(e,t){let{land:n,grass:r,r:i,scene:a,view:o}=this.stage,s=t.mesh,c=this.layout[e],l=e===`tuft`;await r2();let u={value:0},d=function(e,t,n,r){let i=t.slot.kind===`plant`,a=e===`tuft`;return xy(new of({map:t.maps[0],normalMap:t.maps[1],side:i?2:0,alphaTest:i?.39:0,alphaToCoverage:i}),{key:`field-`+(i||e===`pebble`?e:`solid`),uniforms:{arrival:n,red:r.red,scanned:r.scanned},vertHead:`attribute float wind; varying vec2 rootTint;`,vert:{begin_vertex:`#C
vec2 baseXZ=instanceMatrix[3].xz;
rootTint=vec2(position.y,hash12(baseXZ));
${e===`pebble`?`transformed.y=(position.y-.020)*2.7+.005;`:``}
`+(i?`
float gust=sin(dot(baseXZ,vec2(.34,.12))+uTime*1.91)+.32*sin(uTime*3.4+baseXZ.x*.63);
vec2 lean=(vec2(.12,.046)*gust+vec2(.43,-.18)*(rootTint.y-.5))*wind*wind;
transformed.xz+=vec2(dot(normalize(instanceMatrix[0].xz),lean),dot(normalize(instanceMatrix[2].xz),lean));
`:``)+(a?`
vec2 line=uFocus.xz-cameraPosition.xz,dif=baseXZ-cameraPosition.xz;
float along=clamp(dot(dif,line)/max(.01,dot(line,line)),0.,1.);
transformed.xz*=1.+.29*wind;
transformed.y*=mix(.08,1.,smoothstep(.14,1.22,length(dif-line*along)))*(1.-smoothstep(9.,13.,length(dif)));
`:``)},fragHead:`varying vec2 rootTint;uniform float arrival,scanned;uniform sampler2D red;`,frag:{alphatest_fragment:`vec2 soilUV=vWP.xz*.1,soilDx=dFdx(soilUV),soilDy=dFdy(soilUV);
#C
if(arrival<1.&&ign(gl_FragCoord.xy)>arrival)discard;
${e===`pebble`?`if(rootTint.x<.020)discard;`:``}
float foot=1.-smoothstep(0.,`+(a?`.38`:e===`pebble`?`.024`:`.21`)+`,rootTint.x);
diffuseColor.rgb*=mix(vec3(.91,.82,.72),vec3(1.13,1.025,.91),rootTint.y);
`+(i?`diffuseColor.rgb*=mix(vec3(1.15,1.,.74),vec3(.62,.91,.49),smoothstep(.56,.94,rootTint.y));`:``)+`
if(foot>0.){
vec4 sand=vec4(0.);
if(scanned>0.)sand=textureGrad(red,soilUV,soilDx,soilDy);
foot=clamp(foot+(sand.a-.5)*foot*(1.-foot)*scanned,0.,1.);
vec3 dust=mix(vec3(.25,.082,.036),sand.rgb,scanned);
diffuseColor.rgb=mix(diffuseColor.rgb,dust,foot*.56)*(1.-foot*.36);}`,normal_fragment_maps:`vec4 detail=texture2D(normalMap,vNormalMapUv);
vec2 slope=detail.rg*2.-1.;
normal=normalize(tbn*vec3(slope,sqrt(max(.01,1.-dot(slope,slope)))));
diffuseColor.rgb*=.38+.62*detail.a;`,lights_fragment_end:`reflectedLight.indirectDiffuse+=reflection(reflect(normalize(vWP-cameraPosition),gN),detail.b)*(.013+.058*(1.-detail.b))*detail.a;`}})}(e,t,u,this.ground);l&&s.scale(4.6,2.1,4.6);let f=new nd(s,d,l?r.near.instanceMatrix.count:c.length);f.name=E4[e],f.receiveShadow=!0,f.castShadow=e===`snag`,f.renderOrder=l?1:2,l?(f.instanceMatrix=r.near.instanceMatrix,f.count=r.near.count,f.frustumCulled=!1):c.forEach((e,t)=>f.setMatrixAt(t,e)),await r2();let p=i.getRenderTarget(),m;try{i.setRenderTarget(this.stage.post.rt),m=i.compileAsync(f,o.cam,a)}finally{i.setRenderTarget(p)}await m,await r2();let h=[];if(!l&&e!==`pebble`){let t=n.contacts,r=e===`snag`?1.35:e===`twig`?.39:e===`shrub`?1:e===`ledge`?1.82:2.65,i=t.count;for(let n of c){let i=n.clone().scale(new q(r,1,e===`twig`?1.23:r)),a=i.elements;a[13]=y(a[12],a[14])+.028,t.setMatrixAt(t.count++,i)}t.instanceMatrix.addUpdateRange(i*16,c.length*16),t.instanceMatrix.needsUpdate=!0,t.boundingSphere=null}if(n.root.traverse(t=>{t.userData.scan===e&&h.push(t)}),e===`stone`||e===`shrub`){let r=e===`stone`?this.stage.wild.rockCover:this.stage.wild.shrubCover;if(r.geometry=e===`stone`?s.clone().translate(0,-.5,0).scale(.82,1.6,.95):s,r.material=d,r.boundingSphere=null,e===`stone`){n.scatter.stones(s,t.maps[0]);let e=this.stage.den.stones;e.geometry=r.geometry,e.material=d,e.boundingSphere=null}}if(l)this.blades=f;else if(e!==`snag`){s.computeBoundingSphere();let t=c.map(t=>{let n=s.boundingSphere.clone();return e===`shrub`&&(n.radius+=.6),e===`pebble`&&(n.radius+=1.7*(Math.abs(n.center.y)+n.radius+.02)),n.applyMatrix4(t)});f.frustumCulled=!1,this.local.push({mesh:f,sites:c,bounds:t,visible:c.slice()}),this.last.x=1/0}n.root.add(f),this.changes.push({fade:u,old:h})}update(e){this.blades&&(this.blades.count=this.stage.grass.near.count);let t=this.stage.view.cam.position;if(!this.stage.g.den){this.last.distanceToSquared(t)>16&&this.last.copy(t);for(let{mesh:e,sites:t,bounds:n,visible:r}of this.local){let i=0,a=t.length;for(let o=0;o<t.length;o++){let s=t[o],c=s.elements;(c[12]-this.last.x)**2+(c[14]-this.last.z)**2>1764||!this.stage.fr.intersectsSphere(n[o])||(r[i]!==s&&(r[i]=s,e.setMatrixAt(i,s),a=Math.min(a,i)),i++)}a<i&&(e.instanceMatrix.updateRanges.length&&(a=0),e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(a*16,(i-a)*16),e.instanceMatrix.needsUpdate=!0),(a<i||e.count!==i)&&(e.boundingSphere=null),e.count=i}}for(let t=this.changes.length-1;t>=0;t--){let{fade:n,old:r}=this.changes[t];n.value=Math.min(1,n.value+e*1.7);for(let e of r)e.userData.outgoing.value=n.value;if(n.value===1){for(let e of r)e.visible=!1;this.changes.splice(t,1)}}}},r3={high:{pr:2,cv:2,samples:4},mid:{pr:1.55,cv:2,samples:2},low:{pr:1.1,cv:1.5,samples:2}},i3=class{step=20;start=-1;frames=0;streak=0;get scale(){return this.step/20}reset(){this.start=-1,this.frames=this.streak=0}tick(e,t){if(this.start<0||t>.25||t<=0||e<=this.start)return this.reset(),this.start=e,!1;this.frames++;let n=e-this.start;if(n<1e3)return!1;let r=this.frames*1e3/n;if(this.start=e,this.frames=0,this.streak=r<55?Math.min(0,this.streak)-1:r>=58?Math.max(0,this.streak)+1:0,this.streak>-3&&this.streak<5)return!1;let i=this.step;return this.step=Math.max(15,Math.min(20,i+Math.sign(this.streak))),this.streak=0,i!==this.step}},a3=class{since=-1;last=-1;reset(){this.since=this.last=-1}sample(e,t,n){return(e-this.last>450||e<=this.last||!(t>n)||!Number.isFinite(t))&&this.reset(),this.last=e,!(t>n)||!Number.isFinite(t)||(this.since<0&&(this.since=e),e-this.since<3e3)?!1:(this.reset(),!0)}},o3=class{gl;ext;query=null;at=-1;pressure=new a3;ms=null;constructor(e){this.gl=e,this.ext=new URLSearchParams(location.search).get(`uncap`)===`1`?null:e.getExtension(`EXT_disjoint_timer_query_webgl2`)}reset(){this.query&&this.gl.deleteQuery(this.query),this.query=null,this.pressure.reset(),this.at=-1}begin(e,t){let n=this.gl,r=this.ext;if(!r||e-this.at<240||this.active||typeof window<`u`&&window.__gpuProbe!==void 0)return!1;if(n.getParameter(r.GPU_DISJOINT_EXT))return this.reset(),!1;if(this.query){if(!n.getQueryParameter(this.query,n.QUERY_RESULT_AVAILABLE))return!1;if(this.ms=n.getQueryParameter(this.query,n.QUERY_RESULT)/1e6,n.deleteQuery(this.query),this.query=null,this.pressure.sample(this.at,this.ms,t))return!0}return n.getQuery(r.TIME_ELAPSED_EXT,n.CURRENT_QUERY)||(this.query=n.createQuery(),this.query&&(n.beginQuery(r.TIME_ELAPSED_EXT,this.query),this.at=e,this.active=!0)),!1}active=!1;end(){this.active&&=(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),!1)}},s3=`varying vec2 v; void main(){v=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,c3=`varying vec2 v; uniform sampler2D rgb,depthTex,soft; uniform vec2 px,clipZ; uniform vec4 rect; uniform float focus,aperture,exposure,clock,heat;`,l3=c3+`
void main(){
vec3 c=vec3(0.);float glow=0.;
for(int i=0;i<4;i++){
vec2 p=v*rect.xy+px*vec2(i%2==0?-1.:1.,i<2?-1.:1.);
vec3 s=min(texture2D(rgb,min(p,rect.zw)).rgb,vec3(10.));
c+=s;glow+=max(0.,dot(s,vec3(.28,.59,.13))*exposure-1.25);
}
gl_FragColor=vec4(c*.25,glow*.25);
}`,u3=c3+`
void main(){
vec2 d=px*1.35;
vec4 s=texture2D(soft,v)*2.;
s+=texture2D(soft,v+d)+texture2D(soft,v-d);
s+=texture2D(soft,v+vec2(-d.x,d.y))+texture2D(soft,v+vec2(d.x,-d.y));
s+=texture2D(soft,v+vec2(2.,0.)*d)+texture2D(soft,v-vec2(2.,0.)*d);
s+=texture2D(soft,v+vec2(0.,2.)*d)+texture2D(soft,v-vec2(0.,2.)*d);
gl_FragColor=s*.1;
}`,d3=c3+`
vec3 film(vec3 c){
c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;
c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);
return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);
}
void main(){
vec2 lookup=v;
float invZ=0.;
if(aperture>0.||heat>0.){
float z=texture2D(depthTex,v*rect.xy).r;
invZ=mix(1./clipZ.x,1./clipZ.y,z);
if(heat>0.&&invZ<.027&&abs(v.y-.47)<.3){
float wave=sin(v.y*242.+sin(v.x*46.+clock*1.7)*2.+clock*3.4);
lookup.y+=(1.-smoothstep(.009,.027,invZ))*heat*.00145*wave*(1.-smoothstep(.05,.3,abs(v.y-.47)));
}
}
vec3 c=texture2D(rgb,min(lookup*rect.xy,rect.zw)).rgb;
if(aperture>=0.){

float coc=1.-focus*invZ;
vec4 b=texture2D(soft,v);

float amount=coc<0.?smoothstep(.86,2.1,-coc)*.42:smoothstep(.32,.99,coc)*.64;
c=mix(c,b.rgb,amount*aperture);
c+=b.a*.18*min(vec3(1.2),b.rgb/(.06+dot(b.rgb,vec3(.333))));
}
vec2 d=v-.5;
c=film(c*exposure*1.56);
c*=mix(vec3(.974,1.,1.035),vec3(1.035,1.005,.968),c.g)*(1.-.31*dot(d,d));
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,f3=class{r;tier=`high`;rt;a;b;sc=new ls;cam=new yp;quad;u={clock:hy.uTime,heat:{value:0},rgb:{value:null},depthTex:{value:null},soft:{value:null},rect:{value:new ba},px:{value:new K},clipZ:{value:new K},focus:{value:3},aperture:{value:1},exposure:{value:1}};shaders=[l3,u3,d3].map(e=>new rf({uniforms:this.u,vertexShader:s3,fragmentShader:e,depthWrite:!1,depthTest:!1,toneMapped:!1}));hdr;timer;resolution=new i3;packed;supported;constructor(e){this.r=e;let t=e.getContext();this.timer=new o3(t);let n=t.getExtension(`EXT_color_buffer_float`);this.hdr=!!(n||t.getExtension(`EXT_color_buffer_half_float`));let r=Array.from(t.getInternalformatParameter(t.RENDERBUFFER,t.DEPTH_COMPONENT24,t.SAMPLES)??[]),i=e=>Array.from(t.getInternalformatParameter(t.RENDERBUFFER,e,t.SAMPLES)??[]).filter(e=>r.includes(e)),a=n?i(t.R11F_G11F_B10F):[];this.packed=a.includes(4),this.supported=this.packed?a:i(this.hdr?t.RGBA16F:t.RGBA8);let o=new il().setAttribute(`position`,new Y([-1,-1,0,3,-1,0,-1,3,0],3));this.quad=new iu(o,this.shaders[0]),this.quad.frustumCulled=!1,this.sc.add(this.quad),e.info.autoReset=!1}canvasW=0;canvasH=0;pixelRatio=0;resize(e,t){let{width:n,height:r,canvas:i}=function(e,t,n,r){let{pr:i,cv:a}=r3[e],o=Math.min(i,r||1);return{width:Math.max(1,Math.round(t*o)),height:Math.max(1,Math.round(n*o)),canvas:Math.min(a,r||1)}}(this.tier,e,t,devicePixelRatio);(this.canvasW!==e||this.canvasH!==t||this.pixelRatio!==i)&&(this.canvasW=e,this.canvasH=t,this.pixelRatio=i,this.r.setPixelRatio(i),this.r.setSize(e,t,!1));let a=r3[this.tier].samples,o=this.supported.includes(a)?a:Math.min(...this.supported,4);if(this.rt&&this.rt.width===n&&this.rt.height===r&&this.rt.samples===o)return;this.timer.reset(),this.rt?.dispose(),this.a?.dispose(),this.b?.dispose();let s=this.hdr?Ct:U;this.rt=new Sa(n,r,{...this.packed?{format:rn,type:tn}:{type:s},samples:this.supported.includes(o)?o:0}),this.rt.storeMultisampledColorBuffer=!1,this.rt.depthTexture=new dd(n,r,xt);let c=()=>new Sa(Math.max(1,n>>2),Math.max(1,r>>2),{type:s,depthBuffer:!1});this.a=c(),this.b=c(),this.resolution.reset(),this.viewport()}viewport(){let{rt:e,resolution:t}=this,n=Math.max(1,Math.round(e.width*t.scale)),r=Math.max(1,Math.round(e.height*t.scale));e.viewport.set(0,0,n,r),e.scissor.copy(e.viewport),e.scissorTest=t.scale<1,this.u.rect.value.set(n/e.width,r/e.height,(n-.5)/e.width,(r-.5)/e.height)}discardDepth=()=>{let e=this.r.getContext();e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[e.DEPTH_ATTACHMENT])};render(e,t,n,r,i){let{r:a,rt:o,a:s,b:c,u:l}=this;l.rgb.value=o.texture,l.depthTex.value=o.depthTexture,l.clipZ.value.set(t.near,t.far),l.heat.value=r>0&&this.tier!==`low`?Math.max(0,hy.uSunDir.value.y-.08):0,l.focus.value=n,l.exposure.value=a.toneMappingExposure,l.aperture.value=this.tier===`low`||!this.hdr?-1:r,o.resolveDepthBuffer=o.storeMultisampledDepthBuffer=l.aperture.value>0||l.heat.value>0,a.info.reset(),a.setRenderTarget(o);let u=o.samples>0&&!!a.properties.get(o).__webglMultisampledFramebuffer,d=u&&!o.resolveDepthBuffer&&i;if(d){let{renderOrder:n,onAfterRender:r}=d;d.renderOrder=1/0,d.onAfterRender=this.discardDepth;try{a.render(e,t)}finally{d.renderOrder=n,d.onAfterRender=r}}else a.render(e,t);if(u){let e=a.getContext();e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,d?[e.COLOR_ATTACHMENT0]:[e.COLOR_ATTACHMENT0,e.DEPTH_ATTACHMENT])}l.aperture.value>=0?(l.px.value.set(1/o.width,1/o.height),this.pass(0,s),l.soft.value=s.texture,l.px.value.set(1/s.width,1/s.height),this.pass(1,c),l.soft.value=c.texture):l.soft.value=o.texture,this.pass(2,null)}pass(e,t){this.quad.material=this.shaders[e],this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}},p3=[109,99,91,95,96,108,101,98,96,111,105,102,112,96,94,106,92,133,117,105,110,84,125,120,98,134,91,91,123,96,140,112,99,115,85,100,111,96,129,116,96,121,94,135,112,81,115,84,85,111,92,143,133,92,92,63,80,112,88,141,110,80,106,78,112,126,80,99,90,87,95,84,169,112,92,126,117,91,121,81,147,119,76,154,95,174,119,85,123,150,89,82,94,159,141,79,148,130,115,125,61,155,120,45,127,124,108,129,53,134,168,92,93,130,187,147,66,116,142,121,152,78,153,152,69,115,144,151,145,49,128,152,88,97,156,180,174,73,116,143,131,109,47,135,161,61,92,158,134,121,135,111,102,126,145,137,116,181,149,79],m3={dawn:{sun:[98,11],sunCol:[1,.72,.46],sunI:3.3,zen:[.15,.25,.46],hor:[.6,.55,.53],glow:[1.12,.74,.44],envI:.85,fog:.005,fogH:.05,storm:0,aurora:0,stars:0,cloud:.42,moon:0,exp:.86,snowCol:[.34,.19,.11]},morning:{sun:[118,30],sunCol:[1,.89,.72],sunI:3.7,zen:[.1,.24,.52],hor:[.55,.6,.66],glow:[.9,.82,.66],envI:.85,fog:.003,fogH:.05,storm:0,aurora:0,stars:0,cloud:.3,moon:0,exp:.78,snowCol:[.4,.22,.13]},noon:{sun:[165,64],sunCol:[1,.96,.88],sunI:4,zen:[.09,.24,.56],hor:[.62,.66,.68],glow:[.8,.76,.68],envI:.85,fog:.0036,fogH:.05,storm:0,aurora:0,stars:0,cloud:.22,moon:0,exp:.7,snowCol:[.46,.26,.15]},late:{sun:[248,24],sunCol:[1,.8,.55],sunI:3.7,zen:[.11,.23,.48],hor:[.58,.57,.58],glow:[1.05,.78,.5],envI:.85,fog:.0036,fogH:.05,storm:0,aurora:0,stars:0,cloud:.34,moon:0,exp:.8,snowCol:[.38,.21,.12]},dusk:{sun:[262,6.5],sunCol:[1,.5,.24],sunI:3.4,zen:[.13,.15,.32],hor:[.52,.37,.36],glow:[1.3,.58,.24],envI:.85,fog:.0066,fogH:.05,storm:0,aurora:0,stars:0,cloud:.48,moon:0,exp:.96,snowCol:[.3,.15,.09]},night:{sun:[205,34],sunCol:[.55,.7,1],sunI:.9,zen:[.01,.018,.048],hor:[.045,.065,.11],glow:[.06,.085,.13],envI:.42,fog:.0036,fogH:.05,storm:0,aurora:0,stars:1,cloud:.15,moon:1,exp:1.8,snowCol:[.05,.05,.06]}},h3=(e,t,n)=>{let r={};for(let i in e){let a=e[i],o=t[i];r[i]=Array.isArray(a)?a.map((e,t)=>e+(o[t]-e)*n):a+(o-a)*n}return r},g3=Array.from({length:320},(e,t)=>{let n=1-(t+.5)/160,r=Math.sqrt(1-n*n),i=t*2.399963;return[Math.cos(i)*r,n,Math.sin(i)*r]}),_3=2/3*.488603,v3=.25,y3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function b3(e){let t=new Float32Array(27),n=0,r=e.sun[0]*Math.PI/180,i=e.sun[1]*Math.PI/180,a=Math.sin(r)*Math.cos(i),o=Math.sin(i),s=-Math.cos(r)*Math.cos(i),c=l2(a,s),l=(1-e.moon)*(1-e.storm),u=[0,0,0],d=(e,n,r,i)=>{for(let a=0;a<3;a++){let o=u[a]*i,s=o*.315392*(3*r*r-1)*v3*.315392;t[a]+=o*.282095*.282095-s,t[3+a]+=o*.488603*n*_3,t[6+a]+=o*.488603*r*_3,t[9+a]+=o*.488603*e*_3;let c=v3*1.092548*1.092548*o;t[12+a]+=c*e*n,t[15+a]+=c*n*r,t[18+a]+=s*3,t[21+a]+=c*e*r,t[24+a]+=v3*.546274*.546274*o*(e*e-n*n)}};for(let[t,r,i]of g3){let f=l2(t,i)||1,p=Math.min(1,Math.max(0,.5+.5*(t*a+i*s)/(f*c))),m=(p**5*.75+p**1.6*.25)*(1-e.storm),h=Math.max(r,0),g=Math.max(0,t*a+r*o+i*s),_=1-Math.exp(-h*4.2),v=Math.exp(-h*(16-11*e.storm)),y=0,b=0,x=0;if(r>0&&e.cloud>.01){let t=p3[n++]/255+.05;y=y3(1.02-e.cloud*.78,1.28-e.cloud*.62,t+.22)*y3(0,.14,r)*(.88+.09*e.storm),b=.5}r>.03&&e.aurora>.01&&(x=.2*e.aurora*y3(.03,.28,r));for(let t=0;t<3;t++){let n=e.hor[t]+(e.glow[t]-e.hor[t])*m,i=n+(e.zen[t]-n)*_+e.glow[t]*g**6*.22*l;if(i+=[.3,1,.52][t]*x,y){let n=(e.zen[t]+(e.hor[t]-e.zen[t])*.62)*.92,r=(e.hor[t]+(e.glow[t]-e.hor[t])*(.4+.6*g*g))*1.25;i+=(n+(r-n)*b+e.sunCol[t]*g**10*.35*l*(1-y*.6)-i)*y}i+=(n-i)*v,r<0&&(i=n+(e.snowCol[t]-n)*y3(0,-.18,r)),u[t]=i}d(t,r,i,.03926990625)}for(let t=0;t<3;t++)u[t]=e.sunCol[t]*l*.048;d(a,o,s,1);for(let n=0;n<27;n++)t[n]*=e.envI;return t}var x3=`
varying vec3 vDir; uniform float uAurora, uStars, uCloud, uMoon;
${_y}
#include <common>

float curtain(vec2 p, float L){
float a = textureLod(uNoise, vec2(p.x * .052 + uTime * .0022, p.y * .012), max(L - 4.27, 0.)).r;
float r = 1. - abs(a * 2. - 1.); if (r < .52) return 0.; float s = textureLod(uNoise, vec2(p.x * .9 + uTime * .010, p.y * .06), max(L - .15, 0.)).g;
return pow(r, 9.) * (.55 + .75 * s);
}
void main(){
vec3 rd = normalize(vDir); vec3 col; float up = max(rd.y, 0.); vec2 bp = rd.xz / (up + .10); vec2 bx = dFdx(bp), by = dFdy(bp);   
vec3 hz = hazeCol(rd);
col = mix(hz, uZen, 1. - exp(-up * 4.2)); 
float sd = max(dot(rd, uSunDir), 0.);
float day = 1. - uMoon;
col += uGlow * pow(sd, 6.) * .22 * day * (1. - uFog.z) + uSunCol * (pow(sd, 90.) * .45 + pow(sd, 900.) * 2.5) * day * (1. - uFog.z);

if (uStars > .01 && rd.y > 0.) {
vec3 q = rd * 190.; vec3 id = floor(q); float h = fract(sin(dot(id, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
float st = step(.9915, h) * smoothstep(.42, .0, length(fract(q) - .5)); float mag = fract(h * 7919.); 
col += vec3(.85, .92, 1.) * st * (.25 + 1.9 * mag * mag) * uStars * smoothstep(.02, .3, rd.y) * (.75 + .25 * sin(uTime * (1. + mag * 3.) + h * 900.));
float mw = textureLod(uNoise, rd.xz / (rd.y + .35) * .22, 0.).r; col += vec3(.05, .065, .11) * smoothstep(.45, .95, mw) * uStars * .5;
}
if (uMoon > .01) {
float m = acos(clamp(dot(rd, uSunDir), -1., 1.)); float disc = smoothstep(.0165, .0150, m);
vec3 t = normalize(cross(uSunDir, vec3(0, 1, 0))), b = cross(t, uSunDir); vec2 mp = vec2(dot(rd, t), dot(rd, b)) / .0165;
float mar = textureLod(uNoise, mp * .16 + .37, 0.).r; col = mix(col, vec3(1.25, 1.22, 1.12) * (.62 + .55 * mar), disc * uMoon);
col += vec3(.30, .42, .62) * (exp(-m * 9.) * .16 + exp(-m * 55.) * .25) * uMoon;
}

if (uAurora > .01 && rd.y > .03) {
vec3 au = vec3(0.); const float n = 14.; float dj = ign(gl_FragCoord.xy), L = log2(max(length(bx), length(by)) * 256. * 3.2 + 1e-5);
vec2 p0 = rd.xz / (rd.y + .12) * 2.1, sh = vec2(uTime * .0016, 0.), w0 = textureLod(uNoise, (p0 + vec2(1.7, .4)) * .055 + sh, 0.).rg, w1 = textureLod(uNoise, (p0 * 1.575 + vec2(1.7, .4)) * .055 + sh, 0.).rg, w2 = textureLod(uNoise, (p0 * 2.15 + vec2(1.7, .4)) * .055 + sh, 0.).rg;   
for (float i = 0.; i < n; i++) {
float t = (i + dj) / n; vec2 w = t < .5 ? mix(w0, w1, t * 2.) : mix(w1, w2, t * 2. - 1.), p = p0 * (1. + t * 1.15) + vec2(1.7, .4) + (w - .5) * 5.5;
float c = curtain(p, L); if (c < .003) continue; vec3 k = mix(vec3(.10, 1., .46), vec3(.42, .22, .95), smoothstep(.25, .95, t)); k = mix(k, vec3(.55, 1., .62), exp(-t * 9.) * .6);
au += k * c * exp(-t * 2.1);
}
float reg = smoothstep(.25, .75, textureLod(uNoise, rd.xz / (rd.y + .3) * .10 + uTime * .0007, 0.).g + .18);
col += au / n * 3.1 * uAurora * reg * smoothstep(.03, .28, rd.y);
}

if (uCloud > .01 && rd.y > .0) {
vec2 p = rd.xz / (rd.y + .09); vec2 w = uWind.xz * uTime * .00035;
float a = textureGrad(uNoise, p * .085 + w, bx * .085, by * .085).r * .62 + textureGrad(uNoise, p * vec2(.31, .24) + w * 2.1, bx * .3, by * .3).g * .28 + textureGrad(uNoise, p * .95 + w * 3., bx * .95, by * .95).r * .10;
float c = smoothstep(1.02 - uCloud * .78, 1.28 - uCloud * .62, a + .22) * smoothstep(.0, .14, rd.y);
if(c>0.){
float a2 = textureGrad(uNoise, (p + normalize(uSunDir.xz) * .22) * .085 + w, bx * .085, by * .085).r; float lit = clamp((a - a2) * 2.2 + .55, 0., 1.);
vec3 cc = mix(mix(uZen, uHor, .62) * .92, mix(uHor, uGlow, .4 + .6 * pow(sd, 2.)) * 1.25, lit); cc += uSunCol * pow(sd, 10.) * .35 * day * (1. - c * .6);
col = mix(col, cc, c * mix(.88, .97, uFog.z));
}
}
col = mix(col, hz, exp(-up * mix(16., 5., uFog.z)));       
if (rd.y < 0.) col = hz;
gl_FragColor = vec4(col, 1.);
gl_FragColor.rgb += (hash12(gl_FragCoord.xy + fract(uTime)) - .5) * .004;
#include <tonemapping_fragment>
gl_FragColor.rgb = scentGrade(gl_FragColor.rgb); 
#include <colorspace_fragment>
}`,S3=class{r;scene;mesh;sun=new Ep(0xffffff,3);cur=m3.dawn;from=this.cur;to=this.cur;t=1;dur=1;A=[];B=[];name=`dawn`;skies=new Map;reflect(e){if(typeof document>`u`)return;let t=this.skies.get(e);t?hy.uRadiance.value=t:new up().load(`./env/`+e+`.webp`,t=>{t.flipY=!1,t.generateMipmaps=!1,t.minFilter=mt,t.wrapS=ct,this.skies.set(e,t),this.name===e&&(hy.uRadiance.value=t)})}constructor(e,t){this.r=e,this.scene=t,this.mesh=new iu(new Sd(1,32,20),new rf({uniforms:{...hy},side:1,depthWrite:!1,vertexShader:`varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`,fragmentShader:x3})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=50,t.add(this.mesh),t.add(this.sun,this.sun.target),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.reflect(this.name),this.apply(this.cur),this.A=this.B=b3(this.cur),this.shine(1)}setShadow(e,t){let n=this.sun.shadow;if(this.sun.castShadow=e>0,!e)return;if(n.mapSize.x!==e||!n.map){n.mapSize.set(e,e),n.map?.depthTexture?.dispose(),n.map?.dispose();let t=new Sa(e,e,{format:cn,generateMipmaps:!1}),r=new dd(e,e,yt);r.format=on,r.compareFunction=515,r.minFilter=r.magFilter=mt,t.depthTexture=r,n.map=t}let r=n.camera;r.left=r.bottom=-t,r.right=r.top=t,r.near=1,r.far=260,r.updateProjectionMatrix()}set(e,t=0){this.name=e,this.reflect(e),this.from=this.cur,this.to=m3[e],this.dur=Math.max(t,.001),this.t=0,this.A=this.now(),this.B=b3(this.to),t||(this.t=1,this.apply(this.to),this.shine(1))}now(){let e=hy.uSH.value,t=new Float32Array(27);for(let n=0;n<9;n++)e[n].toArray(t,n*3);return t}shine(e){let{A:t,B:n}=this;hy.uSH.value.forEach((r,i)=>r.set(t[i*3]+(n[i*3]-t[i*3])*e,t[i*3+1]+(n[i*3+1]-t[i*3+1])*e,t[i*3+2]+(n[i*3+2]-t[i*3+2])*e))}apply(e){this.cur=e;let t=e.sun[0]*Math.PI/180,n=e.sun[1]*Math.PI/180;hy.uSunDir.value.set(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n)),hy.uSunCol.value.fromArray(e.sunCol),hy.uZen.value.fromArray(e.zen),hy.uHor.value.fromArray(e.hor),hy.uGlow.value.fromArray(e.glow),hy.uSnowCol.value.fromArray(e.snowCol),hy.uFog.value.set(e.fog,e.fogH,e.storm,0),hy.uAurora.value=e.aurora,hy.uStars.value=e.stars,hy.uCloud.value=e.cloud,hy.uMoon.value=e.moon,this.sun.color.fromArray(e.sunCol),this.sun.intensity=e.sunI,hy.uEnvI.value=e.envI,this.r.toneMappingExposure=e.exp}update(e,t){if(this.t<1){this.t=Math.min(1,this.t+e/this.dur);let t=this.t*this.t*(3-2*this.t);this.apply(this.t<1?h3(this.from,this.to,t):this.to),this.shine(t)}let n=this.sun.shadow.camera,r=(n.right-n.left)/this.sun.shadow.mapSize.x,i=hy.uSunDir.value,a=C3.set(0,1,0).cross(i).normalize(),o=w3.copy(i).cross(a),s=Math.round(t.dot(a)/r)*r,c=Math.round(t.dot(o)/r)*r,l=t.dot(i),u=this.sun.target.position.copy(a).multiplyScalar(s).addScaledVector(o,c).addScaledVector(i,l);this.sun.position.copy(u).addScaledVector(i,130),this.sun.target.updateMatrixWorld()}},C3=new q,w3=new q;function T3(e,t){let n=new em;n.setIndex(e.index);for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);return n.setAttribute(`site`,t),n.instanceCount=t.count,n}function E3(e){let t=new hd(.011,e?.068:.039,1,4,3,!0).rotateX(Math.PI/2),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getZ(t);n.setXY(t,n.getX(t)+Math.sin(8*r)*(e?.119:.046),n.getY(t)+.042+.04*Math.cos(7*r))}return t.computeVertexNormals(),t}var e6=`attribute vec4 site; varying vec2 markUV;`,t6=`
float a=mod(site.w,16.)*.39269908;
mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
float size=floor(site.w/16.)*.001;
markUV=uv-.5;
`,n6=`
transformed.x*=.72+.62*fract(site.x*.431);
transformed.z*=.69+.62*fract(site.z*.317);
transformed.xz=rot*transformed.xz;
transformed=site.xyz/vec3(192.,512.,192.)+transformed*size;
`,r6=class{chunks=[];constructor(e,t){let n=(t,n,r,i,a,o,s,c)=>{let l=new xu(new Int16Array(o*o*4),4).setUsage(ui),u=xy(new of({map:r,color:i,side:2}),{key:`debris`,vertHead:e6,vert:{beginnormal_vertex:t6+`vec3 objectNormal=normal;objectNormal.xz=rot*objectNormal.xz;`,begin_vertex:`#C
`+n6},frag:{normal_fragment_maps:`vec3 fine=texture2D(uND,vMapUv*1.73).rgb;
normal=normalize(normal+vec3(fine.rg-.5,0.)*.48);
diffuseColor.rgb*=.76+.39*texture2D(uNoise,vWP.xz*1.4).r;`,lights_fragment_end:`reflectedLight.directDiffuse+=SUN*gSh*.025*(1.-fine.b)*pow(max(0.,dot(normal,normalize(normalize(vViewPosition)+directionalLights[0].direction))),18.);`}}),d=new iu(T3(n,l),u);this.chunks.push({mesh:d,attr:l,side:o,cell:s,size:a,id:this.chunks.length+1,cx:999,cz:999}),d.userData.scan=t,d.frustumCulled=!1,d.receiveShadow=!0;let f=xy(new yl({color:4267283,transparent:!0,opacity:.59,depthWrite:!1}),{key:`scatter-ao`,vertHead:e6,vert:{begin_vertex:`#C
`+t6+n6},fragHead:`varying vec2 markUV;`,frag:{map_fragment:`diffuseColor.a*=1.-smoothstep(.01,.46,length(markUV*vec2(.97,1.16))+.09*(texture2D(uNoise,vWP.xz*2.).g-.5));`}}),p=new iu(T3(new xd(c,1.46).rotateX(-Math.PI/2).translate(0,.025,0),l),f);p.userData.scan=t,p.frustumCulled=!1,e.add(d,p)};n(`pebble`,new vd(.5,0).scale(1,.67,.86).translate(0,.086,0),t.clay,0xb8a394,.21,15,.98,1.53),n(`clod`,new _d(.47,0).scale(.82,.58,1),t.soil,0xf9c29c,.24,5,1.66,1.34),n(`twig`,E3(!1),t.bark,0xffebd9,.71,7,2.28,.29),n(`dryLeaf`,function(){let e=[],t=[],n=[];for(let r=0;r<4;r++){let i=r/3;for(let a=-1;a<=1;a++){e.push(a*(.012+.14*Math.sin(i*Math.PI)),.045*a*a+.11*i*i+.05*Math.sin(i*4+a),i-.5),t.push((a+1)*.5,i);let o=r*3+a+1;r&&a>-1&&n.push(o-4,o-1,o,o-4,o,o-3)}}let r=new il().setIndex(n);return r.setAttribute(`position`,new Y(e,3)),r.setAttribute(`uv`,new Y(t,2)),r.computeVertexNormals(),r}(),t.bark,0xe2cd83,.32,7,1.82,.59),n(`root`,E3(!0),t.bark,0xc9996c,.53,6,2.4,.52),n(`anthill`,new yd([new K(.49,-.06),new K(.23,.12),new K(.11,.16),new K(.06,.04)],10),t.soil,0xffc28f,1.04,3,6.4,1.38)}stones(e,t){let{mesh:n,attr:r}=this.chunks.find(e=>e.mesh.userData.scan===`clod`),i=e.clone();i.computeBoundingBox();let a=i.boundingBox,o=a.getCenter(new q),s=a.getSize(new q);i.translate(-o.x,-a.min.y-.22*s.y,-o.z).scale(1/s.x,.69/s.y,.92/s.z),n.geometry.dispose(),n.geometry=T3(i,r);let c=n.material;c.map=t,c.color.setRGB(1.06,1.01,.91)}update(e,t){for(let n of this.chunks){if(!n.mesh.visible)continue;let{attr:r,cell:i,side:a,size:s,id:c}=n,l=Math.floor(e/i),u=Math.floor(t/i);if(l===n.cx&&u===n.cz)continue;let d=a>>1;for(let e=0;e<a;e++)for(let t=0;t<a;t++){let f=l+e-d,p=u+t-d;if(f>=n.cx-d&&f<n.cx-d+a&&p>=n.cz-d&&p<n.cz-d+a)continue;let m=(f%a+a)%a*a+(p%a+a)%a,h=o(Math.imul(f,73856093)^Math.imul(p,19349663)^Math.imul(c,83492791)),g=(f+h())*i,v=(p+h())*i,b=_.some(e=>(g-e.x)**2+(v-e.z)**2<.35)?0:Math.round(s*(320+h()**2*940));r.setXYZW(m,Math.round(g*192),Math.round((y(g,v)+.008)*512),Math.round(v*192),b*16+Math.floor(h()*16)),r.addUpdateRange(m*4,4)}r.needsUpdate=!0,n.cx=l,n.cz=u}}},i6=(e,t,n,r={})=>{let i=new of({map:e,side:2,alphaTest:.42});return i.alphaToCoverage=!0,xy(i,{key:t,vert:n,frag:{normal_fragment_maps:`float leafL=dot(diffuseColor.rgb,vec3(.333));normal=normalize(normal+vec3(dFdx(leafL),dFdy(leafL),0.)*.53);`,lights_fragment_end:`reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*(.068+.58*pow(max(0.,dot(normalize(vWP-cameraPosition),uSunDir)),2.));reflectedLight.directDiffuse+=SUN*gSh*.055*leafL*pow(max(0.,dot(normal,normalize(normalize(vViewPosition)+directionalLights[0].direction))),18.);`,...r}})},a6=e=>i6(e,`tree-card`,{beginnormal_vertex:`vec2 tdir=normalize(cameraPosition.xz-instanceMatrix[3].xz);vec3 objectNormal=normalize(vec3(tdir.x*.5,.75,tdir.y*.5));`,begin_vertex:`vec3 transformed=vec3(tdir.y*position.x,position.y,-tdir.x*position.x);if(fract(instanceMatrix[3].x*7.3)>.5)vMapUv.x=1.-vMapUv.x;`}),o6=`vMapUv.x=(uv.x*.96+.02+floor(fract(instanceMatrix[3].x*3.7+instanceMatrix[3].z*5.1)*2.999))/3.;`,s6=`transformed.xz+=position.y*position.y*.074*sin(uTime*1.7+instanceMatrix[3].xz*.48);`,c6=e=>i6(e,`bush-card`,{beginnormal_vertex:`vec3 objectNormal=normalize(vec3(normal.x*.4,1.,normal.z*.4));`,begin_vertex:`#C
 ${o6} transformed.x+=position.y*position.y*.035*sin(uTime*1.9+instanceMatrix[3].x*2.);`}),l6=(e,t=1)=>new xd(e,t).translate(0,t/2,0);function u6(e,t,n,r,i,a){let o=new q(0,1,0),s=new q,c=new q,l=(n,u,d,f,p,m)=>{let h=p>2?6:4,g=n.clone(),_=u.clone().normalize(),v=e.pos.length/3,y=new q(t()-.5,(t()-.42)*.7,t()-.5).multiplyScalar(p>3?.16:.34);s.crossVectors(Math.abs(_.y)>.9?new q(1,0,0):o,_).normalize();for(let n=0;n<=h;n++){let o=n/h,l=p===4?1+.75*(1-o)**6:1,u=f*(1-o*.42)*l*(1+.07*Math.sin(o*9+f*40));c.crossVectors(_,s).normalize(),s.crossVectors(c,_).normalize();for(let t=0;t<=8;t++){let r=t/8*Math.PI*2,i=1+.1*Math.sin(r*3+o*4+f*50),a=Math.cos(r)*i,l=Math.sin(r)*i,p=s.x*a+c.x*l,h=s.y*a+c.y*l,_=s.z*a+c.z*l;if(e.pos.push(g.x+p*u,g.y+h*u,g.z+_*u),e.nor.push(p,h,_),e.uv.push(t/8*Math.max(1,Math.round(f*6)),m+o*d*.42),n&&t<8){let r=v+n*9+t,i=r-8-1;e.idx.push(i,i+1,r,r,i+1,r+1)}}if(n<h&&(g.addScaledVector(_,d/h),_.addScaledVector(y,1/h),p<3&&(_.y+=(i?.1:.02)/h*3),_.normalize()),i&&p<=1&&n>1)for(let e=0;e<(p?1:2);e++)c.set(t()-.5,.05+t()*.55,t()-.5).normalize().addScaledVector(_,.55).normalize(),a(g,c.clone(),r*(.135+t()*.13))}if(!p)return;let b=p>=3?2+ +(t()>.55):2,x=t()*6.28;for(let e=0;e<b;e++){let n=x+e*6.283/b+t()*.7,r=p>=3?.72:.95;c.set(Math.cos(n)*r,0,Math.sin(n)*r).addScaledVector(_,p>=3?.95:.62),i&&p<3&&(c.y*=.55),l(g,c.normalize(),d*(.6+t()*.22),f*(.52+t()*.12),p-1,m+d*.42)}};l(n,new q((t()-.5)*.28,1,(t()-.5)*.28),r*.34,r*.036+.05,4,0)}function d6(e){let t=new il;return t.setAttribute(`position`,new Y(e.pos,3)),t.setAttribute(`normal`,new Y(e.nor,3)),t.setAttribute(`uv`,new Y(e.uv,2)),t.setIndex(e.idx),t}function f6(e,t=64){let n=[],r=[],i=[];for(let a=0;a<t;a++){let t=e()*6.283,o=Math.sin(t),s=Math.cos(t),c=a%7==0,l=c?.86+e()*.24:.3+e()**.8*.62,u=c?.0031:.0039+e()*.0047,d=.02+Math.sqrt(e())*.12,f=(c?.1:.16)+e()*.34,p=e()*6.28,m=Math.sin(p)*.03,h=Math.cos(p)*.03,g=e(),_=(e()-.5)*1.6,v=e=>[d+f*e*e*l,l*(e-(c?.1:.38)*f*2*e*e*e*e)];for(let e=0;e<=4;e++){let a=e/4,[c,l]=v(a),d=u*(e===4?.08:1-.35*a),f=_*a+.35*Math.sin(a*4+t),p=Math.cos(t+f),y=-Math.sin(t+f),b=n.length/3;for(let e of[-1,1]){n.push(o*c+m+p*d*e,l,s*c+h+y*d*e);let t=.42+.58*a;r.push((.4+.36*a+.08*g)*t,(.33+.27*a+.03*g)*t,(.13+.15*a)*t)}e&&i.push(b-2,b-1,b,b,b-1,b+1)}if(c)for(let e=0;e<7;e++){let[a,c]=v(.8+e*.034),l=n.length/3,u=(e%2?1:-1)*(.013-.001*e),d=Math.cos(t),f=-Math.sin(t);n.push(o*a+m,c,s*a+h,o*a+m+d*u,c+.018,s*a+h+f*u,o*a+m+o*.006,c+.034,s*a+h+s*.006);for(let e=0;e<3;e++)r.push(.66+.1*g,.5+.06*g,.28);i.push(l,l+1,l+2)}}let a=new il;a.setAttribute(`position`,new Y(n,3)),a.setAttribute(`color`,new Y(r,3)),a.setIndex(i);let o=new Float32Array(n.length);for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e]*1.4,.8,n[e+2]*1.4);o[e]=n[e]*1.4/t,o[e+1]=.8/t,o[e+2]=n[e+2]*1.4/t}return a.setAttribute(`normal`,new _c(o,3)),a}var p6=(e,t)=>Math.sin(e*5.1+t*2.7)*.5+Math.sin(e*2.3-t*6.3)*.3+Math.sin(e*11+t*9)*.2;function m6(e,t,n,r){let i=(r[t*3]+r[(t-n)*3])/2,a=(r[t*3+2]+r[(t-n)*3+2])/2,o=Math.hypot(i-e.x,a-e.z);return _.every(t=>t===e||t.x===e.x&&t.z===e.z||Math.hypot(i-t.x,a-t.z)>Math.max(.62,Math.min(o-.45,1.6)))}var h6=new Eo;function g6(e,t,n,r,i,a,o,s=0,c=0,l=0){h6.position.set(t,n,r),h6.rotation.set(l,s,c,`YXZ`),h6.scale.set(i,a,o),h6.updateMatrix(),e.setMatrixAt(e.count++,h6.matrix)}function _6(e){let t=e.instanceMatrix;t.clearUpdateRanges(),t.addUpdateRange(0,e.count*16),t.needsUpdate=!0}function v6(e,t,n,r,i=!1){let a=new nd(t,n,r);return a.count=0,a.receiveShadow=!0,a.castShadow=i,e.add(a),a}function y6(e,t,n=`rough`,r){return xy(new of({map:e,color:t,side:2}),{key:n,uniforms:{surface:r?{value:r}:hy.uND},fragHead:`uniform sampler2D surface;`,frag:{normal_fragment_maps:`#C
vec4 grain=texture2D(surface,vMapUv);
normal=normalize(normal+vec3(grain.rg-.5,0.)*.64);
diffuseColor.rgb*=.87+.25*texture2D(uNoise,vWP.xz*.47+vWP.y*.31).b;`,lights_fragment_end:`reflectedLight.indirectDiffuse+=reflection(reflect(normalize(vWP-cameraPosition),gN),grain.b)*.022;reflectedLight.directDiffuse+=SUN*(1.-grain.b)*.067*gSh*pow(max(0.,dot(normal,normalize(normalize(vViewPosition)+directionalLights[0].direction))),20.);`}})}var b6=8,x6=class{root=new es;tiles=[];trackBounds=new ba(321,321,-1,-1);wear=new _u(new Uint8Array(409600),320,320);tread(e,t){let n=Math.floor(e*1.5+160),r=Math.floor(t*1.5+160);if(n<0||r<0||n>=320||r>=320)return;let i=(r*320+n)*4,a=this.wear,o=a.image.data;if(o[i])return;o[i]=255,a.addUpdateRange(i,4),a.needsUpdate=!0;let s=this.trackBounds;s.set(Math.min(s.x,n-.5),Math.min(s.y,r-.5),Math.max(s.z,n+1.5),Math.max(s.w,r+1.5))}contacts;scatter;pits;constructor(e,t,n=e3()){let r=this.root,i=o(552);e.add(r),this.wear.magFilter=this.wear.minFilter=mt,this.wear.needsUpdate=!0;let a=()=>xy(new of({map:t.sand,vertexColors:!0}),{key:`dunes`,uniforms:{...n,mud:{value:t.clay},terrain:{value:t.groundN},tracks:{value:this.wear},trackBounds:{value:this.trackBounds}},fragHead:t3+`uniform sampler2D mud,tracks;uniform vec4 trackBounds;uniform highp sampler2DArray terrain;`,frag:{map_fragment:`
vec2 st=vWP.xz;
vec3 n=texture2D(uNoise,st*.027).rgb;
vec2 p=st*.181+n.rg*.098;
vec2 fine=mat2(.89,.46,-.46,.89)*st*.49+n.gb*.12;
vec4 grit=vec4(.5,.5,.8,.95);
vec3 sand=vec3(0.),bed=vec3(0.);
if(scanned<1.){
grit=mix(texture(terrain,vec3(p,0.)),texture(terrain,vec3(p*.79,1.)),vColor.r);
sand=mix(texture2D(map,p).rgb,texture2D(map,fine).rgb,.18+n.b*.34);
bed=texture2D(mud,p*.79).rgb;
}
float nearSand=1.-smoothstep(3.,13.,distance(cameraPosition,vWP));
vec4 fineN=texture(terrain,vec3(fine*2.7,0.));
vec2 gx=dFdx(fine)*3.6,gy=dFdy(fine)*3.6;
float grain=0.;
if(nearSand>0.){
vec3 grains=textureGrad(map,fine*3.6,gx,gy).rgb;
grain=clamp(dot(grains,vec3(.45,.39,.16))*3.2-.54,-.46,.55);
}
float soilDepth=vColor.b+(n.b-.5)*.105*smoothstep(.01,.15,vColor.b)*(1.-smoothstep(.28,.48,vColor.b));
float worn=smoothstep(.12,.32,soilDepth)*(1.-smoothstep(.42,.56,soilDepth));
float dry=smoothstep(.23,.74,vColor.r+.53*(n.g-.5)+.30*(.92-fineN.a));

float trail=(1.-smoothstep(.34,1.34,abs(st.x-1.8*sin(st.y*.24))+.46*(n.g-.5)))*(1.-smoothstep(48.,57.,abs(st.y)));
worn=max(worn,trail);
float pressed=worn;
vec2 track=clamp(st*1.5+160.,0.,320.);
if(worn<1.&&all(greaterThanEqual(track,trackBounds.xy))&&all(lessThanEqual(track,trackBounds.zw)))
pressed=max(worn,smoothstep(.055,.31,textureLod(tracks,track/320.,0.).r));
const vec2 windDir=vec2(.95578,.29409); 
vec3 faceN=(vec4(vNormal,0.)*viewMatrix).xyz;
float exposed=smoothstep(.025,.17,-dot(faceN.xz,windDir));
float relief=exposed*(1.-dry)*(1.-pressed)*smoothstep(.24,.72,n.b)*(1.-smoothstep(.03,.27,soilDepth));
float ridge=0.,slopeWind=0.;
if(relief>0.){
float phase=dot(st,windDir)*14.+n.r*11.+3.6*sin(dot(st,vec2(.91,-.76))+n.g*3.);
ridge=sin(phase)*relief;slopeWind=.068*cos(phase)*relief;
}
sand=mix(sand,vec3(dot(sand,vec3(.36,.5,.14))),.30)*vec3(1.34,1.17,.95);
float dug=smoothstep(.035,.51,soilDepth),deep=smoothstep(.52,1.,soilDepth);
vec3 soilBase=mix(sand,bed,dry);
if(scanned>0.){
vec2 q=st*.1+(n.rb-.5)*.055;
vec2 v=mat2(.81,.59,-.59,.81)*q;
vec4 s=texture2D(red,q),b=texture2D(cracks,v),g=texture2D(litter,q*1.17);
float grass=smoothstep(.24,.89,vColor.g+n.r*.48-.20)*(1.-worn*.78)*(1.-dug);
vec3 w=vec3(1.-.75*dry,.02+dry,.005+.75*grass)*exp2((vec3(s.a,b.a,g.a)-.5)*4.);
w.x+=worn;w/=dot(w,vec3(1.));
vec3 scanRGB=s.rgb*w.x+b.rgb*vec3(1.1,.85,.72)*w.y+g.rgb*vec3(1.2,1.02,.81)*w.z;
soilBase=mix(soilBase,scanRGB,scanned);

vec2 qx=dFdx(q),qy=dFdy(q),vx=dFdx(v),vy=dFdy(v);
vec4 rn=texture2D(redN,q),blend=rn;
if(w.y>.005)blend+=(textureGrad(cracksN,v,vx,vy)-rn)*w.y;
if(w.z>.005)blend+=(textureGrad(litterN,q*1.17,qx*1.17,qy*1.17)-rn)*w.z;
grit=mix(grit,blend,scanned);
sand=mix(sand,s.rgb,scanned);
}
diffuseColor.rgb=soilBase*(.84+.32*n.g+.075*ridge);
diffuseColor.rgb=mix(diffuseColor.rgb,sand*vec3(.69,.57,.48)*(.70+.55*n.r),dug*.75);
float luma=dot(diffuseColor.rgb,vec3(.34,.52,.14));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(luma)*vec3(1.12,1.17,.78),.32);
float spoil=dug*(1.-deep);
diffuseColor.rgb*=1.+nearSand*grain*(.38+.57*spoil)+spoil*(fineN.a-.85)*.7;
diffuseColor.rgb*=mix(1.,.024,deep*deep*(3.-2.*deep))*mix(1.,grit.a,.63)*(1.-.19*worn);
float distant=smoothstep(24.,55.,distance(cameraPosition,vWP));
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.83,.94,.62),distant*vColor.g);
diffuseColor.rgb*=mix(vec3(1.),vec3(.68,.76,.5),vColor.g*.6);
if(uHawk.w>.001 && distance(vWP.xz,uHawk.xy)<4.){
vec2 e=vWP.xz-uHawk.xy;
e=mat2(cos(uHawk.z),-sin(uHawk.z),sin(uHawk.z),cos(uHawk.z))*e;

float hx=abs(e.x),chord=mix(.60,.30,smoothstep(.2,3.4,hx)),wy=e.y-.10+.10*hx;
float wing=(1.-smoothstep(chord-.14,chord+.06,abs(wy)))*(1.-smoothstep(3.0+.35*sin(wy*14.),3.45+.35*sin(wy*14.),hx));
float body=1.-smoothstep(.75,1.,length(vec2(e.x*3.4,(e.y-.12)*.95)));
float tail=(1.-smoothstep(.0,.10,abs(e.x)-.22-.20*clamp(-e.y-.7,0.,1.)))*smoothstep(-1.65,-1.5,e.y)*(1.-smoothstep(-.7,-.5,e.y));
diffuseColor.rgb*=1.-uHawk.w*.62*max(wing,max(body,tail));
}
`,color_fragment:``,normal_fragment_maps:`
vec2 slope=(grit.rg-.5)*1.12+(fineN.rg-.5)*(.49+nearSand*.62+spoil*1.46);
slope=slope*(1.-pressed*.32)+windDir*slopeWind;
normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y));
`,lights_fragment_end:`
float rough=clamp(.72+.25*grit.b-.08*worn,.68,.98);
vec3 h=normalize(normalize(vViewPosition)+directionalLights[0].direction);
reflectedLight.directDiffuse+=SUN*gSh*(1.-deep)*.034*(1.-rough)*pow(max(dot(h,normal),0.),26.);
`}}),c=a(),f=[-120,-28,0,28,56,120],m=[21,40,40,37,19];for(let e=0;e<5;e++)for(let t=0;t<5;t++){let n=new xd(1,1,m[e],m[t]).rotateX(-Math.PI/2),i=n.attributes.position,a=new Float32Array(i.count*3);for(let n=0;n<i.count;n++){let r=f[e]+(i.getX(n)+.5)*(f[e+1]-f[e]),o=f[t]+(i.getZ(n)+.5)*(f[t+1]-f[t]);i.setXYZ(n,r,S6(r,o),o),a[n*3]=z(1-h(r,o)/6),a[n*3+1]=C6(r,o)}n.setAttribute(`color`,new _c(a,3));let o=n.attributes.normal;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getZ(e),r=S6(t-.35,n)-S6(t+.35,n),a=S6(t,n-.35)-S6(t,n+.35),s=Math.hypot(r,.7,a);o.setXYZ(e,r/s,.7/s,a/s)}let s=new iu(n,c);s.receiveShadow=!0,s.renderOrder=b6,r.add(s),n.computeBoundingBox(),this.tiles.push(s)}let g=y6(t.bark,0xffffff,`rough`,t.bark_n);g.color.setRGB(2.1,1.85,1.55);let v=v6(r,new hd(.62,1,1,8,1,!0),g,24,!0),x=v6(r,w6(1,1),y6(t.clay,0xb59a80),170),S=xy(new yl({color:3413260,transparent:!0,depthWrite:!1}),{key:`contact`,fragHead:`varying vec2 disc;`,vertHead:`varying vec2 disc;`,vert:{begin_vertex:`#C
 disc=uv-.5;`},frag:{map_fragment:`
vec2 q=disc*vec2(1.,1.17),p=vWP.xz*.53,dx=dFdx(p),dy=dFdy(p);
if(dot(q,q)>.515*.515)discard;
diffuseColor.a*=.48*(1.-smoothstep(.0,.46,length(q)+.11*(textureGrad(uNoise,p,dx,dy).r-.5)));`}}),C=this.contacts=v6(r,new xd(1,1).rotateX(-Math.PI/2),S,430),w={pos:[],nor:[],uv:[],idx:[]},T=[],E={pos:[],nor:[],uv:[],idx:[]},D=v6(r,l6(1),a6(t.tree),d.length*2),O=[];D.renderOrder=6,d.forEach((e,t)=>{let{x:n,z:r}=e,a=b(n,r);if(t<5)u6(t&&t!==4?w:E,i,new q(n,a-.25,r),t?11+i()*4:6.4,t>0&&t!==4,(e,t,n)=>T.push([e.clone(),t,n]));else if(t===24)u6(E,i,new q(n,a-.25,r),10,!1,()=>{});else{let e=3.5+i()**2*11;O.push([n,a-.35,r,e*(1.02+i()*.38),e])}g6(C,n,a+.05,r,t<5?4.5:7,1,t<5?4.5:7)});for(let e=0;e<11;e++){let t=e*2.399,n=112+i()*34,r=Math.sin(t)*n,a=Math.cos(t)*n+12,o=4+i()*6;O.push([r,b(z(r,-119,119),z(a,-119,119))-.6,a,o*1.4,o])}O.sort((e,t)=>Math.hypot(e[0],e[2]-25)-Math.hypot(t[0],t[2]-25));for(let[e,t,n,r,i]of O)g6(D,e,t,n,r,i,r);let k=new iu(d6(E),y6(t.bark,0xdec6a4,`rough`,t.bark_n));k.userData.scan=`snag`,k.castShadow=k.receiveShadow=!0,r.add(k);let A=new iu(d6(w),y6(t.bark,0xe8c9a6,`rough`,t.bark_n));A.userData.scan=`acacia`,v.userData.scan=`twig`,x.userData.scan=`stone`,A.castShadow=A.receiveShadow=!0,A.renderOrder=2,r.add(A);let j=v6(r,function(){let e=new xd(.99,1,2,2).translate(0,.5,0),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e);t.setXYZ(e,n*(.67+.43*Math.sin(2.8*r)),r-.36*n*n,.28*Math.sin(r*3.1)-.96*n*n+.13*n)}return e.computeVertexNormals(),e}(),(e=>i6(e,`leaf-card`,{beginnormal_vertex:`vec3 objectNormal=normalize(normal+vec3(0.,.9,0.));`,begin_vertex:`#C
 ${o6} ${s6}`}))(t.leaf),T.length),M=new q,N=new q,ee=new q,P=new Ta,F=v6(by(e),l6(.72),new yl({map:t.leaf,alphaTest:.42,side:2,colorWrite:!1,depthWrite:!1}),Math.ceil(T.length/3),!0),te=new q(1.5,1.35,1.5);F.frustumCulled=!1;for(let[e,t,n]of T)M.set(i()-.5,.35,i()-.5).cross(t).normalize(),ee.crossVectors(M,t),N.copy(t),P.makeBasis(M.multiplyScalar(n),N.multiplyScalar(n),ee.multiplyScalar(n)).setPosition(e),j.setMatrixAt(j.count++,P),j.count%3==0&&F.setMatrixAt(F.count++,P.scale(te));j.renderOrder=2,F.visible=!0,F.customDepthMaterial=function(e){let t=new sf({map:e,side:2,alphaTest:.42,depthPacking:ri});return t.customProgramCacheKey=()=>`acacia-depth`,t.onBeforeCompile=e=>{e.uniforms.uTime=hy.uTime,e.vertexShader=`uniform float uTime;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+o6+s6)},t}(t.leaf);let ne=v6(r,l6(.92),c6(t.bush),130);ne.renderOrder=4,ne.userData.scan=`shrub`;for(let e=0;e<64;e++){let e=i()*150-75,t=i()*140-52;if(Math.abs(e)<5.5&&t>-8&&t<50||h(e,t)<2||[...u,...l,s].some(n=>Math.hypot(n.x-e,n.z-t)<3.4)||p(e,t)<1)continue;let n=1.1+i()*1.9,r=i()*3.1;g6(ne,e,b(e,t)-.06,t,n*1.1,n,n,r),g6(ne,e+.05,b(e,t)-.06,t+.05,n,n*.94,n,r+1.6),g6(C,e,b(e,t)+.03,t,n*1.2,1,n*1.2)}h6.position.set(-6.9,y(-7,19)+.3,19),h6.quaternion.setFromUnitVectors(new q(0,1,0),new q(1,-.05,.1).normalize()),h6.scale.set(.3,5.2,.3),h6.updateMatrix(),v.setMatrixAt(v.count++,h6.matrix);for(let[e,t,n,r,i]of[[-5.6,.5,.3,1.5,.11],[-7.7,.45,-.4,1.9,.09]])h6.position.set(e,y(-7,19)+t,19+n),h6.quaternion.setFromUnitVectors(new q(0,1,0),new q(.35,.9,n).normalize()),h6.scale.set(i,r,i),h6.updateMatrix(),v.setMatrixAt(v.count++,h6.matrix);for(let e=0;e<23;e++){let e=i()*134-67,t=i()*121-46;if(!(Math.abs(e)<16&&t>-8&&t<46))for(let n=0;n<5;n++){let n=.45+i()*.77,r=i()*6.28;g6(x,e+Math.sin(r),b(e,t),t+Math.cos(r),n,1+i()*3,n*.86,r,.14*i())}}this.scatter=new r6(r,t);let re=v6(r,w6(0,5),y6(t.soil,0xffc099,`rough`,t.soil_n),_.length*14);for(let e of _)for(let t=0;t<14;t++){let t=i()*3.8-1.9,n=.53+i()**2*.7,r=e.x+n*(e.fx*Math.cos(t)+e.fz*Math.sin(t)),a=e.z+n*(e.fz*Math.cos(t)-e.fx*Math.sin(t)),o=.026+i()**2*.079,s=.03+.096*(1-z((n-.53)/.29))*(1-.35*Math.cos(t));g6(re,r,y(r,a)+s-o*.14,a,o*(.81+i()*.53),o*(.62+i()*.48),o*.78,t,i()*.86)}let ie=xy(new yl({transparent:!0,depthWrite:!1,color:5976606,opacity:.4}),{key:`oldTracks`,vertHead:`varying vec2 paw;`,vert:{begin_vertex:`#C
 paw=uv-.5;`},fragHead:`varying vec2 paw;`,frag:{map_fragment:`
vec2 t=paw+.096*(texture2D(uNoise,vWP.xz*2.24).gr-.5);t.x=abs(t.x);
float pad=length((t-vec2(0.,.105))*vec2(.78,1.1))-.18;
float toe=min(length(t-vec2(.10,-.185)),length(t-vec2(.285,-.104)))-.081;
diffuseColor.a*=1.-smoothstep(-.035,.065,min(pad,toe));`}}),I=v6(r,new xd(1,1).rotateX(-Math.PI/2),ie,240);for(let e=0;e<24;e++){let t=i()*36-18,n=i()*50-5,r=i()*6.28;for(let i=0;i<10;i++){let a=t+Math.sin(r)*i*.39+Math.cos(r)*(i%2*.1),o=n+Math.cos(r)*i*.39;g6(I,a,y(a,o)+.019,o,.175,1,.219,r+.21*Math.sin(e+3*i),Math.atan((y(a+.1,o)-y(a-.1,o))*5),-Math.atan((y(a,o+.1)-y(a,o-.1))*5))}}let L=new iu(function(e){let t=[],n=[],r=[];for(let i of _){let a=t.length/3,o=i.fx,s=i.fz,c=s,l=-o,u=y(i.x,i.z);t.push(i.x-o*.4,u-.4,i.z-s*.4),n.push(0,0,1);let d=[[.42,.27,1],[.28,.31,1],[.14,.345,.93],[.03,.375,.72],[-1,.43,.52],[-1,.53,.44],[-1,.7,.34],[-1,.98,.2],[-1,1.38,.09],[-1,1.9,.02],[-1,2.6,0]];d.forEach(([u,f,p],m)=>{for(let g=0;g<24;g++){let _=g/24*Math.PI*2,v=1+.07*Math.sin(_*3+i.x)+.05*Math.sin(_*5+i.z*2),b=Math.cos(_)*f*v*(m<6?1.12:1),x=Math.sin(_)*f*v*(m<6?.92:1),S=i.x+c*b+o*x,C=i.z+l*b+s*x,w;u>=0?(w=y(S,C)+.02-u*.95,S-=o*u*.95,C-=s*u*.95):w=m===d.length-1?y(S,C)-.1:y(S,C)+.03+(m<7?.057:m===7?.026:.009)*p6(S*2,C*2)+(m===4?.089:m===5?.113:m===6?.044:0)*(1-.35*Math.sin(_)),t.push(S,w,C),n.push(z(1-h(S,C)/6),e(S,C),p);let T=a+1+m*24+g,E=a+1+m*24+(g+1)%24;m?(m<6||m6(i,T,24,t))&&r.push(T-24,T,E-24,E-24,T,E):r.push(a,T,E)}})}let i=new il;i.setAttribute(`position`,new Y(t,3)),i.setAttribute(`color`,new Y(n,3)),i.setIndex(r),i.computeVertexNormals();let a=i.attributes.normal;if(a.getY(169)<0){for(let e=0;e<r.length;e+=3){let t=r[e];r[e]=r[e+1],r[e+1]=t}i.setIndex(r),i.computeVertexNormals()}let o=new q,s=new q;for(let e=0;e<a.count;e++){let r=n[3*e+2];if(r>=.2)continue;let i=t[3*e],c=t[3*e+2];s.set(b(i-.35,c)-b(i+.35,c),.7,b(i,c-.35)-b(i,c+.35)).normalize(),o.fromBufferAttribute(a,e).lerp(s,z((.2-r)/.17)).normalize(),a.setXYZ(e,o.x,o.y,o.z)}return i}(C6),c);L.receiveShadow=!0,L.renderOrder=7,r.add(L),this.pits=v6(r,function(){let e=o(77),t=[0,-.1,0],n=[0,0,1],r=[],i=[[.13,-.08,1],[.23,-.01,.95],[.32,.07,.78],[.4,.125,.56],[.52,.15,.5],[.68,.125,.47],[.88,.075,.44],[1.12,.032,.36],[1.42,.008,.2],[1.75,-.035,.04]],a=(e,t)=>.5*Math.sin(e*3+1.3+t*4)+.3*Math.sin(e*7-t*9)+.2*Math.sin(e*13+t*17);i.forEach(([i,o,s],c)=>{for(let l=0;l<34;l++){let u=l/34*Math.PI*2,d=Math.max(0,Math.cos(u)),f=(1+.13*a(u,c<3?0:i))*(c>3?.72+.62*d*d:1),p=o>0&&c>2?o*(.35+1.15*d*d)*(1+.35*a(u+2,i*2))+(e()-.5)*.012:o;t.push(Math.sin(u)*i*f,p,Math.cos(u)*i*f+(c>3?.05*c*d:0)),n.push(0,0,s);let m=1+c*34+l,h=1+c*34+(l+1)%34;c?r.push(m-34,m,h-34,h-34,m,h):r.push(0,m,h)}});let s=new il;return s.setAttribute(`position`,new Y(t,3)),s.setAttribute(`color`,new Y(n,3)),s.setIndex(r),s.computeVertexNormals(),s}(),a(),3),this.pits.frustumCulled=!1,this.pits.renderOrder=7}order(e,t){for(let n of this.tiles){let r=n.geometry.boundingBox;n.visible=t.intersectsBox(r),n.visible&&(n.renderOrder=b6+r.distanceToPoint(e.position)*.01)}}update(e){if(this.root.visible=!e.den,this.pits.count=0,e.level===1&&e.mode!==`title`)for(let t=0;t<3;t++){let n=t===2?7:t*2+1,r=l[t];if(e.step<n)break;let i=z(e.step>n?1:e.time/1.2,.01,1),a=y(r.x,r.z);g6(this.pits,r.x,a+.01,r.z,i*.86,.35+i*.75,i*.86,t*1.7)}this.pits.instanceMatrix.needsUpdate=!0}};function S6(e,t){let n=z((Math.max(Math.abs(e),Math.abs(t))-106)/14);return b(e,t)+n*n*(2.8+2.3*Math.sin(.086*e+.061*t)+.94*Math.cos(.13*t-.082*e))}function C6(e,t){return z(.52+.29*Math.sin(e*.49+t*.16)+.27*Math.cos(t*.39-e*.27)+.15*Math.sin(t*.94+e*.5))}function w6(e,t){let n=new vd(1,e),r=n.attributes.position,i=new q;for(let e=0;e<r.count;e++){i.fromBufferAttribute(r,e);let n=1+.17*Math.sin(i.x*2.6+t)*Math.cos(i.z*2.9)+.1*Math.sin(i.y*5.1+i.x*4.3+t);r.setXYZ(e,i.x*n,i.y*n*.8,i.z*n)}n.computeVertexNormals();let a=n.attributes.normal,o=new Map,s=e=>r.getX(e).toFixed(3)+r.getY(e).toFixed(3)+r.getZ(e).toFixed(3);for(let e=0;e<r.count;e++){let t=s(e),n=o.get(t)||new q;n.add(i.fromBufferAttribute(a,e)),o.set(t,n)}for(let e=0;e<r.count;e++){let t=o.get(s(e)).clone().normalize();a.setXYZ(e,t.x,t.y,t.z)}return n}var T6=`
#C
vec2 root=instanceMatrix[3].xz;
vec2 line=uFocus.xz-cameraPosition.xz;
vec2 dif=root-cameraPosition.xz;
float along=clamp(dot(dif,line)/max(.01,dot(line,line)),0.,1.);
float open=smoothstep(.13,mix(.72,1.46,along),length(dif-along*line));
float h=max(position.y,0.);
vec2 away=root-uFocus.xz;
vec2 ripple=root-uShake.xy;
vec2 breeze=vec2(.18,.063)*sin(dot(root,vec2(.34,.12))+uTime*1.91);
transformed.xz+=h*h*(vec2(dot(normalize(instanceMatrix[0].xz),breeze),dot(normalize(instanceMatrix[2].xz),breeze))
+away*.37*(1.-smoothstep(.1,1.7,length(away)))+ripple*.48*uShake.z*(1.-smoothstep(.2,1.4,length(ripple))));
transformed.y*=mix(.09,1.,open);
`,E6=class{near;far=[];short={value:1};cells=[];seen=[];lastX=999;lastZ=999;lastA=999;constructor(e,t){let n={normal_fragment_maps:`vec3 reed=texture2D(uND,vWP.xy*.67+vWP.z*.28).rgb; normal=normalize(normal+vec3((reed.rg-.5)*.19,0.));`,lights_fragment_end:`reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*(.75+.45*reed.b)*(.08+.63*pow(max(0.,dot(normalize(vWP-cameraPosition),uSunDir)),2.));`},r=xy(new of({side:2,vertexColors:!0}),{key:`blade`,vert:{begin_vertex:T6+` transformed.y*=1.-smoothstep(9.,13.,length(dif));`},frag:n}),i=xy(new of({side:2,map:t.grass,alphaTest:.42,alphaToCoverage:!0}),{key:`tuft`,uniforms:{shorten:this.short},vertHead:`uniform float shorten;`,vert:{beginnormal_vertex:`vec3 objectNormal=normalize(vec3(normal.x*.4,1.,normal.z*.4));`,begin_vertex:T6+` float dist=length(dif);transformed.x+=h*h*(hash12(root)-.5)*.67;transformed.y*=smoothstep(7.,11.,dist)*(1.-smoothstep(25.,40.,dist))*shorten;`},frag:{...n,map_fragment:`vec2 q=vMapUv;float c=q.x<.30?.116:q.x<.66?.465:.818,k=smoothstep(0.,.5,q.y);q.x=c+(q.x-c)*mix(.40,1.,k);q.y=q.y*.93+.07;
diffuseColor*=texture2D(map,q);`,alphatest_fragment:`#C
diffuseColor.rgb*=mix(vec3(.71,.89,.51),vec3(1.09,.93,.74),texture2D(uNoise,vWP.xz*.065).r)*mix(vec3(.50,.40,.33),vec3(1.),smoothstep(.02,.34,q.y));`}});this.near=v6(e,f6(o(110),34),r,97),this.near.userData.scan=`tuft`,this.near.frustumCulled=!1,this.near.renderOrder=1;let a=new xd(1.52,1,1,2).translate(0,.5,0),d=new Map,f=o(31),m=[...u,...l,s,c];for(let t=-12;t<12;t++)for(let n=-12;n<12;n++){let r=[];for(let e=0;e<36;e++){let i=e%3?r.at(-1):void 0,a=i?i.x+(f()-.5)*1.9:t*10+f()*10,o=i?i.z+(f()-.5)*1.9:n*10+f()*10,s=C6(a,o);if(f()>s*s*1.68||h(a,o)<2.7||Math.abs(a-1.8*Math.sin(o*.24))<1.12||m.some(e=>Math.hypot(e.x-a,e.z-o)<2.65)||Math.abs(a)<7&&Math.abs(o)<5.5)continue;let c=p(a,o);c<.5&&f()>.42||r.push({x:a,z:o,y:b(a,o)-.05,h:(f()<.46?.37+f()*.78:.89+f()*1.15+s*.45)*(.17+.83*c),a:f()*6.28})}let o=Math.floor(t/3),s=Math.floor(n/3),c=o*16+s,l=d.get(c);l||(l=v6(e,a,i,324),l.renderOrder=3,this.far.push({mesh:l,x:o*30+15,z:s*30+15}),d.set(c,l));for(let e of r)g6(l,e.x,e.y-e.h*.035,e.z,e.h*1.42,e.h*.74,1,e.a);this.cells.push({x:t*10+5,z:n*10+5,d:0,items:r})}}update(e,t){let n=e.position.x,r=e.position.z;if(Math.abs(this.lastX-n)+Math.abs(this.lastZ-r)<.36&&Math.abs(this.lastA-t)<.12)return;this.lastX=n,this.lastZ=r,this.lastA=t;for(let e of this.far){let t=(n-e.x)**2+(r-e.z)**2;e.mesh.visible=t<4096,e.mesh.renderOrder=3+t*1e-4}let i=this.near,a=this.seen;i.count=a.length=0;let o=-e.matrixWorld.elements[8],s=-e.matrixWorld.elements[10];for(let e of this.cells){let t=e.x-n,i=e.z-r;t*t+i*i>380||t*o+i*s<-10||(e.d=t*t+i*i,a.push(e))}a.sort((e,t)=>e.d-t.d);for(let e of a)for(let t of e.items){let e=t.x-n,a=t.z-r,c=e*e+a*a;c>3600||e*o+a*s<Math.sqrt(c)*.44-3||c<135&&i.count<36&&g6(i,t.x,t.y,t.z,t.h*1.25,t.h,t.h*1.15,t.a)}i.count&&_6(i)}},eb=ue.length,tb=de.length,nb=`uniform float uOpen[${eb}];`,rb=nb+`uniform vec4 uRoom[${eb}],uWay[${tb}];uniform vec2 uWayB[${tb}];
float wob(vec2 p){return .11*sin(p.x*2.7+p.y*1.3)+.075*sin(p.x*5.9-p.y*4.7)+.035*sin(p.y*11.+p.x*8.);}

float hollow(vec2 p,bool mask){float w=wob(p),o=0.;
for(int i=0;i<${eb};i++){float k=uOpen[i];if(k<.01)continue;vec4 r=uRoom[i];vec2 c=vec2(r.x,mix(r.y-r.w*.3,r.y,k)),s=r.zw*k;

if(any(greaterThan(abs(p-c),s*(1.+.22/(1.15*min(s.x,s.y))))))continue;
float d=max((length((p-c)/s)-1.)*min(s.x,s.y)*1.15+w,(c.y-s.y*.62)-p.y+w*.16);float t=clamp(-d/.50,0.,1.);t=1.-t;o=max(o,1.-t*t*t);if(mask&&o>.004)return o;}
for(int i=0;i<${tb};i++){float k=uOpen[int(uWayB[i].y+.5)];if(k<.5)continue;vec2 a=uWay[i].xy,b=mix(a,uWay[i].zw,smoothstep(.5,1.,k))-a,q=p-a;
if(any(greaterThan(abs(q-.5*b),.5*abs(b)+uWayB[i].x+.133)))continue;
float d=length(q-b*clamp(dot(q,b)/max(dot(b,b),.001),0.,1.))-uWayB[i].x+w*.6,t=clamp(-d/.36,0.,1.);t=1.-t;o=max(o,(1.-t*t*t)*.82);if(mask&&o>.004)return o;}
return o;}`,ib=class{stones;straw;root=new es;eyes;open=ue.map((e,t)=>+(t===0));want=ue.map((e,t)=>+(t===0));mark=-1;glow={value:new ba(0,0,1,0)};lamp={value:new ba};constructor(e,t,n=e3()){let r=this.root,i=o(91);e.add(r),r.visible=!1;let a={...n,soilN:{value:t.soil_n},uRoom:{value:ue.map(e=>new ba(e.x,e.y,e.rx,e.ry))},uWay:{value:de.map(e=>new ba(e[0],e[1],e[2],e[3]))},uWayB:{value:de.map(e=>new K(e[4],e[5]))},uOpen:{value:this.open},uDig:this.glow,uLamp:this.lamp},s=e=>xy(new of({map:t.soil}),{key:e?`strata-front`:`strata`,uniforms:a,vertHead:rb+`varying float vIn,vWarm,vDay;varying vec3 vNN;`,vert:{beginnormal_vertex:`vec2 pp=position.xy;${e?`float h0=0.;vec3 objectNormal=vec3(0.,0.,1.);vNN=objectNormal;`:`float e=.045,h0=hollow(pp,false),hx=hollow(pp+vec2(e,0.),false)-hollow(pp-vec2(e,0.),false),hy=hollow(pp+vec2(0.,e),false)-hollow(pp-vec2(0.,e),false);
        vec3 objectNormal=normalize(vec3(hx*2.1/(2.*e),hy*2.1/(2.*e),1.));vNN=objectNormal;`}`,begin_vertex:`vec3 transformed=vec3(pp,${e?`.07`:`-2.1*h0+.05*wob(pp*2.3)*(1.-h0)`});vIn=h0;
vWarm=0.;for(int i=0;i<${eb};i++){vec2 q=(pp-uRoom[i].xy)/(uRoom[i].zw+.55);vWarm+=smoothstep(.35,1.,uOpen[i])*exp(-dot(q,q)*1.05);}
vec2 a=pp-vec2(-4.0,-.1),b=pp-vec2(11.2,-.1);vDay=exp(-dot(a,a)*.24)+uOpen[3]*exp(-dot(b,b)*.24);`},fragHead:t3+(e?rb:nb)+`uniform sampler2D soilN;uniform vec4 uDig,uLamp;varying float vWarm,vDay;`+(e?`
#define vIn 0.0
#define vNN vec3(0.,0.,1.)
`:`varying float vIn;varying vec3 vNN;`),frag:{map_fragment:`${e?`if(hollow(vWP.xy,true)>.004)discard;`:``}
vec3 w=vWP;
${e?`vec3 c=texture2D(map,w.xy*.21).rgb;`:`
        vec3 an=abs(vNN);an=an*an*an;an/=an.x+an.y+an.z;
        // Keep the third axis at corners to avoid visible seams between projections.
        vec3 dx=dFdx(w),dy=dFdy(w),c=vec3(0.);
        an*=step(vec3(.008),an);an/=an.x+an.y+an.z;
        if(an.z>0.)c+=textureGrad(map,w.xy*.21,dx.xy*.21,dy.xy*.21).rgb*an.z;
        if(an.x>0.)c+=textureGrad(map,w.zy*.33,dx.zy*.33,dy.zy*.33).rgb*an.x;
        if(an.y>0.)c+=textureGrad(map,w.xz*.33,dx.xz*.33,dy.xz*.33).rgb*an.y;`}
float n=texture2D(uNoise,w.xy*.045).r,f=texture2D(uNoise,w.xy*.31).g;
vec2 sq=w.xy*.16+vec2(.04*n,.017*f);
if(scanned>0.)c=mix(c,mix(texture2D(cracks,sq).rgb,texture2D(red,sq*.72).rgb,.27+.34*f),scanned*.85);
float g=dot(c,vec3(.4,.45,.15));c=mix(vec3(g),c,.52)*vec3(1.30,1.06,.80);
float layer=w.y+.57*(n-.5)+.18*sin(w.x*.64+w.y*.47)+.06*w.x*sin(w.y*.38);                                   
c*=mix(vec3(1.),vec3(.52,.44,.38),smoothstep(-.75,-.05,layer));c*=mix(vec3(1.),vec3(1.18,1.10,.96),smoothstep(-2.6,-1.2,layer)*(1.-smoothstep(-1.1,-.3,layer)));c*=mix(vec3(1.),vec3(.76,.80,.84),1.-smoothstep(-7.2,-4.8,layer));

vec2 bed=texture2D(uNoise,vec2(w.x*.018,layer*.19+.11*n)).rg;
float seam=1.-smoothstep(.045,.18,abs(layer+3.06+.28*bed.g));
c*=1.+(1.-vIn)*(.23*(bed.r-.5)+.13*(bed.g-.5)+seam*(f-.55)*.64);
float rim=smoothstep(.005,.05,vIn)*(1.-smoothstep(.07,.20,vIn));c*=1.-.38*rim;    

vec2 rake=mat2(.83,.56,-.56,.83)*w.xy;
float cut=sin(54.*rake.x+3.*sin(3.*rake.y)+f*3.);
float claw=smoothstep(.51,.69,n)*smoothstep(.38,.64,f)*vIn;
c*=1.+claw*(.18*smoothstep(.7,1.,-cut)-.42*smoothstep(.44,.93,cut));
diffuseColor.rgb=c;`,lights_fragment_begin:`
vec4 detail=vec4(0.);
if(scanned<1.)detail=texture2D(soilN,vWP.xy*.21);
if(scanned>0.)detail=mix(detail,texture2D(cracksN,sq),scanned);
float shaft=exp(-pow(abs(vWP.x+4.06+vWP.y*.57)*1.58,2.))*smoothstep(-3.2,.1,vWP.y)
+uOpen[3]*exp(-pow(abs(vWP.x-11.24-vWP.y*.42)*2.,2.))*smoothstep(-3.4,.1,vWP.y); vec3 nn=normalize(vNN+vec3((detail.rg-.5)*.95,0.));
float key=.52+.48*max(0.,dot(nn,normalize(vec3(-.25,.62,.74)))),deep=1.-.19*vIn;
vec3 warm=vec3(2.36,1.82,1.36)*min(vWarm,1.15)*uLamp.x,day=(uSunCol*.14+uHor*1.38)*(vDay*(.35+.65*vIn)+shaft*vIn*1.85);
vec3 L=vec3(.20,.165,.145)*(1.-.35*vIn)+warm*(smoothstep(.03,.30,vIn)*.93+.07)*deep+day;
vec2 q=(vWP.xy-uDig.xy)/vec2(uDig.z,uDig.z*.52);float mk=uDig.w*(1.-smoothstep(.55,1.15,length(q)+.16*sin(vWP.x*5.)*sin(vWP.y*6.)));
reflectedLight.directDiffuse=diffuseColor.rgb*L*key*detail.a+L*.05*(1.-detail.b)*pow(max(0.,nn.z),12.);reflectedLight.indirectDiffuse=diffuseColor.rgb*vec3(1.6,1.0,.42)*mk*(.55+.35*sin(uTime*3.4));`}}),c=new iu(new xd(38,13.4,330,118).translate(1.6,-6.35,0),s(!1));c.frustumCulled=!1,c.renderOrder=8,r.add(c);let l=new iu(new xd(38,13.4,60,22).translate(1.6,-6.35,0),s(!0));l.frustumCulled=!1,l.renderOrder=7,r.add(l);let u=new iu(new xd(90,40).translate(0,-32.9,.02),xy(new yl({color:1313800}),{key:`underground`}));r.add(u);let d=this.stones=v6(r,w6(2,4),xy(new of({map:t.clay,color:9270883}),{key:`buried`,frag:{normal_fragment_maps:`vec3 dust=texture2D(uND,vMapUv*1.8).rgb;normal=normalize(normal+vec3((dust.rg-.5)*.44,0.));`,lights_fragment_begin:`float bk=.26+.74*max(0.,normal.y*.55+normal.z*.45);reflectedLight.indirectDiffuse=diffuseColor.rgb*bk*(.35+.14*dust.b);`}}),90);d.userData.scan=`buried`;for(let e of ue)for(let t=0;t<4;t++){let t=.057+.114*i()**2;g6(d,e.x+(i()-.5)*e.rx*1.32,e.y+(.51*i()-.28)*e.ry,-2.06,t*1.4,t*.83,t,0,i()*3)}function f(e,t,n){return ue.some(r=>((e-r.x)/(r.rx+n))**2+((t-r.y)/(r.ry+n))**2<1)||de.some(r=>{let i=r[2]-r[0],a=r[3]-r[1],o=Math.max(0,Math.min(1,((e-r[0])*i+(t-r[1])*a)/(i*i+a*a)));return Math.hypot(e-r[0]-i*o,t-r[1]-a*o)<r[4]+n})}for(let e=0;e<150&&d.count<62;e++){let e=i()*34-15,t=-.5-i()*11,n=.06+i()**3*.34;f(e,t,.6)||g6(d,e,t,0,n*1.3,n*.85,n*.6,0,i()*3)}let p=o(123);for(let e=0;e<85&&d.count<90;e++){let t=-9+e*.26+p()*.19,n=-3.46+.052*t+.17*Math.sin(.64*t)+(p()-.5)*.19;if(f(t,n,.21)||p()<.24)continue;let r=.045+.088*p();g6(d,t,n,.067,r*1.32,r*.62,r*.72,0,(p()-.5)*.72)}let m=new iu(function(e){let t=[],n=[],r=[],i=[],a=(a,s,c,l,u,d,f)=>{let p=t.length/3,m=a,h=s,g=c,_=d;for(let a=0;a<=9;a++){let s=a/9,c=u*(1-s*.86);for(let e=0;e<=6;e++){let o=e/6*6.283,u=Math.cos(o),d=Math.sin(o);if(t.push(m+u*c,h+u*c*_*.5,g+d*c),n.push(u,0,d),r.push(e/6,s*l),a&&e<6){let t=p+a*7+e,n=t-6-1;i.push(n,t,n+1,t,t+1,n+1)}}f&&a>2&&a<8&&e()<.42&&o.push([m,h,g,l*(.22+e()*.25),c*.55,_+(e()-.5)*2.4,f-1]),_+=(e()-.5)*.55,m+=_*l/9*.6,h-=l/9,g+=(e()-.5)*.03}},o=[];for(let t of ue)a(t.x+(.13+.44*e())*t.rx*(e()<.5?-1:1),t.y+t.ry,-1.62,t.ry*.82,.034,(e()-.5)*.76,1);for(let t=0;t<17;t++){let n=t*2.1-15+e()*1.4;Math.abs(n+4.1)<1.1||Math.abs(n-11.2)<1.1||a(n,.32,.115,.91+e()*1.65,.038+e()*.034,(e()-.5)*.8,2)}for(let e of o)a(...e);let s=new il;return s.setAttribute(`position`,new Y(t,3)),s.setAttribute(`normal`,new Y(n,3)),s.setAttribute(`uv`,new Y(r,2)),s.setIndex(i),s}(i),y6(t.bark,9071184));r.add(m);let h=v6(r,l6(.95),c6(t.grass),120),g=v6(r,l6(.92),c6(t.bush),10),_=v6(r,l6(1),a6(t.tree),9);for(let e=0;e<120;e++){let e=i()*38-17.5;if(Math.abs(e+4.3)<.8||Math.abs(e-11.4)<.8)continue;let t=.8+i()*1.6,n=-.15-i()*4;g6(h,e,.24-t*.1,n,t,t,t,(i()-.5)*.9)}for(let e=0;e<10;e++){let e=1+i()*1.2;g6(g,i()*36-16,.2,-1.5-i()*3,e,e,e,i()-.5)}for(let e=0;e<9;e++){let t=5+i()*5;g6(_,e*5-19+i()*3,-.2,-13-i()*14,t*1.4,t,t*1.4)}let v=new iu(new xd(90,30).rotateX(-Math.PI/2).translate(0,.3,-15.4),y6(t.sand,0xb99878));r.add(v);let y=ue[2],b=v6(r,new hd(.004,.014,1,3,2),xy(new of({color:0xe4b769}),{key:`nest`,frag:{lights_fragment_begin:`reflectedLight.indirectDiffuse=diffuseColor.rgb*vec3(1.,.78,.51)*(.65+.4*normal.y);`}}),128);for(let e=0;e<128;e++){let e=i()*2-1;g6(b,y.x+e*1.25,y.f+.072+i()*.055+e*e*.085,-.41-i()*.68,1,.23+i()*.54,1,i()*2.2,1.26+i()*.58)}this.straw=b,this.eyes=v6(r,new Sd(.015,5,4),xy(new yl({color:0xffefba}),{key:`eyes`}),40),this.eyes.frustumCulled=!1}tick(e){for(let t=0;t<eb;t++){let n=this.want[t]-this.open[t];this.open[t]=Math.abs(n)<.002?this.want[t]:this.open[t]+n*(1-Math.exp(-7*e))}}update(e,t,n=1/60){if(this.root.visible=e.den,!e.den)return;this.tick(n),this.straw.visible=this.open[2]>.94;let r=this.mark;r>=0?this.glow.value.set(ue[r].x,ue[r].y,ue[r].rx,1):this.glow.value.w=0,this.lamp.value.x=.92+.05*Math.sin(e.clock*2.3),this.eyes.count=0,this.eyes.instanceMatrix.needsUpdate=!0}},ab=40,ob=7,sb=1.75,cb=e=>`vec3 gN = normalize((vec4(normal, 0.) * viewMatrix).xyz); float gSh = sunSh(), gNL = max(dot(gN, uSunDir), 0.); vec3 gDif = diffuseColor.rgb + .006, gV = normalize(cameraPosition - vWP), gH = normalize(gV + uSunDir); float gG = ${e}, gF = .03 + .30 * pow(1. - max(dot(gN, gV), 0.), 4.);
  reflectedLight.directDiffuse = gDif * RECIPROCAL_PI * SUN * (gNL * gSh) + SUN * (pow(max(dot(gN, gH), 0.), 46.) * .34 * gG * gSh * step(0., gNL)); reflectedLight.indirectDiffuse = gDif * skyAmb(gN) + reflection(reflect(-gV,gN),clamp(.71-.54*gG,.1,.82)) * (gF * gG);`,lb=[[0,.0012,.0012,-.006,0],[.003,.018,.017,-.005,0],[.012,.034,.03,-.003,0],[.035,.052,.043,.002,0],[.075,.068,.053,.006,0],[.13,.083,.061,.008,0],[.19,.094,.065,.006,0],[.25,.092,.063,.002,0],[.31,.078,.058,0,.1],[.38,.07,.058,0,.42],[.5,.071,.06,0,.82],[.66,.073,.063,0,1],[.84,.076,.066,0,.92],[1.04,.08,.07,0,.62],[1.26,.085,.076,0,.28],[1.5,.09,.082,0,.06],[1.9,.097,.09,0,0],[2.8,.106,.099,0,0],[4,.104,.097,0,0],[5,.086,.081,0,0],[5.9,.056,.054,0,0],[6.6,.028,.027,0,0],[7,.004,.004,0,0]],ub=(e,t)=>{let n=0;for(;n<lb.length-2&&lb[n+1][0]<e;)n++;let r=lb[n],i=lb[n+1],a=Math.min(1,Math.max(0,(e-r[0])/(i[0]-r[0]))),o=e=>{let n=lb[Math.max(0,e-1)],r=lb[Math.min(lb.length-1,e+1)];return(r[t]-n[t])/(r[0]-n[0])},s=i[0]-r[0],c=a*a,l=c*a;return Math.max(t<3?.001:-1,(2*l-3*c+1)*r[t]+(l-2*c+a)*s*o(n)+(3*c-2*l)*i[t]+(l-c)*s*o(n+1))},db=`attribute vec4 aK; uniform vec4 uP[${ab}]; uniform vec3 uN[${ab}]; uniform vec3 uMood;   // uMood：張頸、吐信、呼吸
  vec3 cbN; vec3 bend(vec3 q, vec3 nn){ float hd = uMood.x * aK.x, wx = 1. + hd * 1.95, hy = 1. - hd * .42; if (aK.z > 1.5) q.z = q.z < .05 ? .05 - (.05 - q.z) * uMood.y : q.z; float x0 = q.x; q.x *= wx; q.y = q.y * hy + hd * (.030 - q.x * q.x * 1.05); q.xy *= 1. + uMood.z * smoothstep(1.2, 2., q.z) * smoothstep(5., 3., q.z);
    vec3 n2 = normalize(vec3(nn.x / wx + hd * nn.y * q.x * 2.1, nn.y / hy, nn.z));
    float t = clamp(q.z / ${(ob/39).toFixed(6)}, 0., ${39 .toFixed(1)} - .001), f = fract(t); int i = int(t); vec3 a = uP[max(i - 1, 0)].xyz, b = uP[i].xyz, c = uP[i + 1].xyz, d = uP[min(i + 2, 39)].xyz;
    vec3 p = .5 * (2. * b + (c - a) * f + (2. * a - 5. * b + 4. * c - d) * f * f + (3. * b - a - 3. * c + d) * f * f * f), T = normalize(.5 * ((c - a) + 2. * (2. * a - 5. * b + 4. * c - d) * f + 3. * (3. * b - a - 3. * c + d) * f * f)), U0 = mix(uN[i], uN[i + 1], f), X = normalize(cross(T, U0)), Y = cross(X, T);
    if (q.z < 0.) p += T * q.z; cbN = normalize(X * n2.x + Y * n2.y + T * n2.z); return p + X * q.x + Y * q.y; }`,fb,pb=class{mesh;pos=new q;yaw=0;speed=0;want={rear:0,hood:0,strike:0};w={rear:0,hood:0,strike:0};head=new q;look=null;P=Array.from({length:ab},()=>new ba);N=Array.from({length:ab},()=>new q(0,1,0));mood=new q;hist=new Float32Array(800);hn=0;ph=0;left=0;t=0;tongue=0;turn=0;constructor(e,t,n=t){fb||=function(e,t){let n=[],r=[],i=[],a=[],o=[];for(let t=0;t<=e;t++){let n=t/e;o.push(n<.42?1.5*(n/.42)**1.5:1.5+5.5*(n-.42)/.58)}for(let e of o)for(let a=0;a<=t;a++){let o=a/t*Math.PI*2,s=ub(e,1),c=ub(e,2),l=Math.sin(o),u=Math.cos(o),d=+(e<.3)&&u>0?1-.1*u*u:1,f=e>.06&&e<.16&&u>.25&&u<.9?.006:0,p=u<0?u*.86:u*d;n.push(l*(s+f),p*c+ub(e,3),e);let m=(ub(e+.004,1)-ub(Math.max(0,e-.004),1))/.008,h=new q(l/s,u/c,0).normalize();h.z=-m,h.normalize(),r.push(h.x,h.y,h.z),i.push(ub(e,4),a/t,0,0)}for(let e=0;e<o.length-1;e++)for(let n=0;n<t;n++){let r=e*21+n,i=r+t+1;a.push(r,r+1,i,i,r+1,i+1)}for(let e of[1,-1]){let t=n.length/3,o=[e*.065,.023,.1];for(let t=0;t<=8;t++)for(let a=0;a<=8;a++){let s=t/8*Math.PI,c=a/8*6.2832,l=Math.sin(s)*Math.cos(c),u=Math.cos(s),d=Math.sin(s)*Math.sin(c);n.push(o[0]+l*.019*.8,o[1]+u*.019,o[2]+d*.019),r.push(l,u,d),i.push(0,0,1,l*e)}for(let e=0;e<8;e++)for(let n=0;n<8;n++){let r=t+e*9+n,i=r+8+1;a.push(r,i,r+1,i,i+1,r+1)}}{let e=n.length/3;for(let[e,t,a]of[[0,.1,0],[0,-.075,0],[.018,-.125,.008],[-.018,-.125,.008]])for(let o of[-1,1])n.push(e+o*.0045*(e?.5:1),-.021+a,t),r.push(0,1,0),i.push(0,0,2,0);for(let[t,n]of[[0,1],[1,2],[1,3]]){let r=e+t*2,i=e+n*2;a.push(r,r+1,i,i,r+1,i+1,r,i,r+1,i,i+1,r+1)}}let s=new il;return s.setAttribute(`position`,new Y(n,3)),s.setAttribute(`normal`,new Y(r,3)),s.setAttribute(`aK`,new Y(i,4)),s.setIndex(a),s.boundingSphere=new Cc(new q,9),s}(104,20);let r={uP:{value:this.P},uN:{value:this.N},uMood:{value:this.mood},uScale:{value:t},uScaleN:{value:n}},i=xy(new of,{key:`mk-cobra`,uniforms:r,vertHead:db+`varying vec4 vK; varying vec3 vQ;`,vert:{beginnormal_vertex:`vec3 cbP = bend(position, normal), objectNormal = cbN;`,begin_vertex:`vec3 transformed = cbP; vK = aK; vQ = position;`},fragHead:`uniform sampler2D uScale,uScaleN; vec3 scaleDetail; uniform vec3 uMood; varying vec4 vK; varying vec3 vQ; float cbG;`,frag:{map_fragment:`{
        float s = vQ.z, a = vK.y * 6.28318, back = cos(a); vec3 c; cbG = 1.;
        if (vK.z > 1.5) { c = vec3(.020, .010, .012); cbG = .3; }
        else if (vK.z > .5) { c = mix(vec3(.10, .040, .010), vec3(.002), smoothstep(.80, .86, vK.w)); cbG = 1.6; }
        else {
          vec2 uv = vec2(s * 3.1, vK.y * 2.); vec3 t = texture2D(uScale, uv).rgb; float l = dot(t, vec3(.33)); float hd = smoothstep(.36, .24, s);
          c = t * mix(vec3(.80, .70, .66), vec3(1.10, .98, .84), smoothstep(.9, -.2, back)); float sp = textureLod(uNoise, vec2(s * .37, vK.y * .8), 1.).g; c *= mix(1., .62, smoothstep(.50, .74, sp) * (1. - hd));
          // 頭頂是大片的鱗板
          vec2 pl = abs(fract(vec2(s * 15., vQ.x * 13. + .5)) - .5); float seam = smoothstep(.46, .50, max(pl.x, pl.y)); c = mix(c, vec3(.30, .165, .062) * (.92 + .22 * sp) * (1. - .38 * seam * smoothstep(.1, .5, back)), hd * .86);
          // 腹面：一節一節寬寬的淺色鱗；喉部一道深色橫帶
          float bl = smoothstep(-.34, -.58, back), sc = fract(s * 21.), ed = smoothstep(.0, .10, sc) * smoothstep(1., .86, sc); vec3 cr = vec3(.60, .43, .20) * mix(.62, 1.04, ed); cr = mix(cr, vec3(.055, .036, .028), smoothstep(.60, .68, s + sp * .05) * smoothstep(.98, .90, s + sp * .05) * .92); c = mix(c, cr, bl * smoothstep(.05, .12, s));
          float mo = abs(vQ.y + .020 + s * .02); c *= 1. - .82 * smoothstep(.0052, .0018, mo) * step(s, .225) * step(-.1, -back + .5); c *= 1. - .85 * smoothstep(.0085, .0050, length(vec2(s - .022, vQ.y - .010)));   // 嘴線、鼻孔
          c *= 1. - .35 * smoothstep(.032, .020, length(vec2(s - .098, vQ.y - .024))) * step(.04, abs(vQ.x));
          scaleDetail=texture2D(uScaleN,uv).rgb; cbG = mix(1.15-scaleDetail.b+.42*l,.68,bl); }
        diffuseColor.rgb = c; }`,lights_fragment_begin:cb(`cbG`),normal_fragment_maps:`if (vK.z < .5) { vec2 slope=(scaleDetail.rg-.5)*smoothstep(.2,.38,vQ.z);normal=normalize(normal+vec3(slope*.66,0.)); }`}}),a=this.mesh=new iu(fb,i);a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0;let o=new sf;o.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+db).replace(`#include <begin_vertex>`,`vec3 transformed = bend(position, normal);`)},o.customProgramCacheKey=()=>`mk-cobra-d`,a.customDepthMaterial=o,e.add(a)}place(e,t,n){this.pos.set(e,0,t),this.yaw=n,this.hn=0;let r=this.hist,i=Math.cos(n),a=-Math.sin(n),o=Math.sin(n),s=Math.cos(n);for(let n=0;n<160;n++){let c=n*.08,l=Math.min(1,c/1.2),u=Math.sin(c*1.75)*.62*l,d=c*.62;r[n*2]=e-o*d+i*u,r[n*2+1]=t-s*d+a*u,this.hn++}this.left=0}lookAt(e){this.look=e}update(e,t){this.t+=e;let n=this.w,r=this.hist,i=t=>1-Math.exp(-t*e);n.rear+=(this.want.rear-n.rear)*i(3.2),n.hood+=(this.want.hood-n.hood)*i(5),n.strike+=(this.want.strike-n.strike)*i(this.want.strike>n.strike?16:5);let a=this.speed*e,o=Math.sin(this.yaw),s=Math.cos(this.yaw);if(a>0){this.pos.x+=o*a,this.pos.z+=s*a,this.ph+=a*2.7,this.left+=a;let e=Math.sin(this.ph)*.3*(1-n.rear*.8);this.left>=.08&&(this.left=0,r.copyWithin(2,0,Math.min(this.hn,398)*2),r[0]=this.pos.x+Math.cos(this.yaw)*e,r[1]=this.pos.z-Math.sin(this.yaw)*e,this.hn=Math.min(399,this.hn+1))}else if(a<0){this.pos.x+=o*a,this.pos.z+=s*a;for(let e=0;e<Math.min(this.hn,70);e++){let t=Math.exp(-e*.035);r[e*2]+=o*a*t,r[e*2+1]+=s*a*t}}let c=0;this.look&&(c=Math.atan2(this.look.x-this.pos.x,this.look.z-this.pos.z)-this.yaw,c=Math.atan2(Math.sin(c),Math.cos(c)),c=Math.max(-1.5,Math.min(1.5,c))),this.turn+=(c-this.turn)*i(5);let l=ob/39,u=Math.round(sb/l),d=n.rear*(1-n.strike*.55),f=Math.sin(this.t*1.15)*.1*n.rear,p=r[0],m=r[1],h=t(p,m)+.085,g=this.P,_=this.N;{let e=r[0],n=r[1],i=1,a=0,o=0;for(let s=u;s<ab;s++){for(o=(s-u)*l;i<this.hn-1;){let t=Math.sqrt((r[i*2]-e)**2+(r[i*2+1]-n)**2);if(a+t>=o)break;a+=t,e=r[i*2],n=r[i*2+1],i++}let c=Math.sqrt((r[i*2]-e)**2+(r[i*2+1]-n)**2)||1,d=Math.min(1,(o-a)/c),f=e+(r[i*2]-e)*d,p=n+(r[i*2+1]-n)*d;g[s].set(f,t(f,p)+.085*Math.min(1,(ab-s)/9+.25),p,0),_[s].set(0,1,0)}}for(let e=9;e>=0;e--){let n=1-e/u,r=d*(1.42*(Math.min(1,n*3.2)*(1-na.smoothstep(n,.74,.97)))-.06*n)+(1-d)*(n<.3?.1:-.05)*Math.min(1,n*4),i=this.yaw+this.turn*na.smoothstep(n,.1,1)+f*n,a=Math.cos(r)*l,o=Math.sin(r)*l;p+=Math.sin(i)*a,m+=Math.cos(i)*a,h+=o;let s=t(p,m)+.075;h<s&&(h=s),g[e].set(p,h,m,0),_[e].set(-Math.sin(i)*Math.sin(r),Math.cos(r),-Math.cos(i)*Math.sin(r))}this.head.set(g[0].x,g[0].y,g[0].z),this.tongue-=e,this.tongue<-.5&&(this.tongue=1.1+(Math.sin(this.t*7.3)+1)*.7),this.mood.set(n.hood,this.tongue<0?Math.sin(-this.tongue/.5*Math.PI)*(.8+.2*Math.sin(this.t*50)):0,Math.sin(this.t*1.6)*.022)}dispose(){this.mesh.removeFromParent(),this.mesh.material.dispose(),this.mesh.customDepthMaterial?.dispose()}},mb=[.5,.245,.07],hb=[.105,.04,.018],gb=[.17,.046,.018],_b=[.62,.36,.13],vb=(e,t,n)=>(n=Math.min(1,Math.max(0,n)),[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]),yb=class{P=[];N=[];C=[];B=[];W=[];G=[];I=[];loft(e,t,n,r,i={}){let a=i.seg||10,o=this.P.length/3,s=e.length,c=new q,l=new q,u=new q,d=i.up||new q(0,1,0);for(let o=0;o<s;o++){let f=o/(s-1);c.copy(e[Math.min(s-1,o+1)]).sub(e[Math.max(0,o-1)]).normalize(),l.crossVectors(d,c).normalize(),u.crossVectors(c,l);let[p,m]=t(f,o),h=r(f);for(let t=0;t<=a;t++){let r=t/a*Math.PI*2,s=1+(i.keel?.09*Math.max(0,Math.cos(r*i.keel))**3:0),c=Math.sin(r)*p*s,d=Math.cos(r)*m*s*(i.flat&&Math.cos(r)<0?i.flat:1),g=e[o];this.P.push(g.x+l.x*c+u.x*d,g.y+l.y*c+u.y*d,g.z+l.z*c+u.z*d);let _=n(f,r);this.C.push(..._),this.B.push(h[0],h[1],0,0),this.W.push(1-h[2],h[2],0,0),this.G.push(i.gran??1),this.N.push(0,0,0)}}for(let e=0;e<s-1;e++)for(let t=0;t<a;t++){let n=o+e*(a+1)+t,r=n+a+1;this.I.push(n,r,n+1,r,r+1,n+1)}}geo(){let e=new il;e.setAttribute(`position`,new Y(this.P,3)),e.setAttribute(`color`,new Y(this.C,3)),e.setAttribute(`skinIndex`,new vc(this.B,4)),e.setAttribute(`skinWeight`,new Y(this.W,4)),e.setAttribute(`aG`,new Y(this.G,1)),e.setIndex(this.I),e.computeVertexNormals();let t=e.attributes.position,n=e.attributes.normal,r=new Map;for(let e=0;e<t.count;e++){let n=`${t.getX(e).toFixed(5)},${t.getY(e).toFixed(5)},${t.getZ(e).toFixed(5)}`;(r.get(n)||r.set(n,[]).get(n)).push(e)}let i=new q;for(let e of r.values())if(e.length>1){i.set(0,0,0);for(let t of e)i.add(new q(n.getX(t),n.getY(t),n.getZ(t)));i.normalize();for(let t of e)n.setXYZ(t,i.x,i.y,i.z)}return e}},bb=(e,t,n)=>new q(e,t,n),xb,Sb=1,Cb=7,wb=13,Tb=class{root=new es;mesh;speed=0;sting=!0;want={raise:1,wave:.3,flip:0};w={raise:1,wave:.3,flip:0};striking=-1;tip=new q;b;q0;t=Math.random()*9;ph=0;constructor(e){xb||=function(){let e=new yb,t=[{p:-1,at:bb(0,.085,0)}],n=e=>{let t=Math.sin(e*91.7)*43758.5;return t-Math.floor(t)};{let t=[],n=[],r=[],i=(e,i,a,o,s)=>{t.push(bb(0,o,e)),n.push([i,a]),r.push(s)};i(.172,.006,.006,.088,hb),i(.17,.04,.02,.088,hb),i(.15,.055,.03,.09,hb),i(.11,.066,.036,.092,hb),i(.078,.072,.039,.093,hb);for(let e=0;e<7;e++){let t=.074-e*.043,n=.074+.012*Math.sin((e+.6)/7*Math.PI)-(e>4?(e-4)*.009:0),r=.043+.008*Math.sin((e+.5)/7*Math.PI);i(t,n*.93,r*.88,.092,vb(gb,mb,.25)),i(t-.01,n,r,.093,hb),i(t-.034,n*1.015,r*1.05,.093,hb),i(t-.04,n*1.01,r*1.02,.092,vb(hb,mb,.6))}i(-.236,.034,.03,.09,hb),i(-.246,.008,.008,.09,hb),e.loft(t,(e,t)=>n[t],(e,n)=>{let i=Math.round(e*(t.length-1)),a=Math.max(0,-Math.cos(n)*1.6-.1);return vb(r[i],_b,a*.75)},()=>[0,0,0],{seg:22,flat:.72})}let r=-.228;for(let n=0;n<5;n++){let i=.06+n*.007,a=.036+(n===1||n===2?.003:0)-(n===4?.003:0),o=Sb+n;t.push({p:n?o-1:0,at:bb(0,.096,r)});let s=r;e.loft([0,.02,.1,.3,.55,.8,.94,1].map(e=>bb(0,.096,s-e*i)),(e,t)=>{let n=[.3,.62,.86,1,1.04,.98,.78,.42][t];return[a*n,a*n*1.04]},(e,t)=>vb(vb(n>2?hb:vb(gb,hb,.4),mb,.22+.5*Math.max(0,-Math.cos(t))),mb,e<.06||e>.94?.7:0),()=>[o,0,0],{seg:16,keel:4,gran:1.6}),r-=i}t.push({p:5,at:bb(0,.096,r)}),e.loft([[0,0],[.006,0],[.02,.002],[.036,.003],[.05,.001],[.06,-.004],[.074,-.014],[.088,-.03],[.097,-.048],[.1,-.062]].map(([e,t])=>bb(0,.096+t,r-e)),(e,t)=>{let n=[.01,.02,.027,.026,.017,.0085,.006,.0042,.0024,4e-4][t];return[n,n*1.05]},e=>vb(vb(mb,_b,.2),[.018,.006,.004],(e-.48)*5),()=>[6,0,0],{seg:12,gran:.5});for(let n of[1,-1]){let r=Cb+(n>0?0:3),i=bb(n*.046,.082,.15),a=bb(n*.118,.1,.178),o=bb(n*.112,.078,.262);t.push({p:0,at:i},{p:r,at:o},{p:r+1,at:bb(n*.12,.076,.33)}),e.loft([i,bb(n*.075,.096,.158),bb(n*.1,.104,.164),a],(e,t)=>{let n=[.012,.019,.021,.016][t];return[n,n]},()=>vb(mb,gb,.3),()=>[r,0,0],{seg:10,keel:2}),e.loft([bb(n*.119,.102,.172),bb(n*.124,.1,.195),bb(n*.121,.092,.23),o],(e,t)=>{let n=[.012,.021,.022,.013][t];return[n,n]},()=>vb(mb,gb,.35),()=>[r,0,0],{seg:10,keel:2}),e.loft([[.262,.01],[.27,.019],[.292,.026],[.316,.024],[.334,.017],[.352,.0105],[.376,.0076],[.4,.005],[.416,.001]].map(([e],t)=>bb(n*(.112-Math.max(0,t-3)*.0022),.078+(t>4?(t-4)*.0012:0),e)),(e,t)=>{let n=[.01,.019,.026,.024,.016,.0095,.0072,.0048,.001][t];return[n,n*1.05]},e=>vb(mb,hb,(e-.42)*2.4),()=>[r+1,0,0],{seg:12,keel:2}),e.loft([.326,.344,.366,.39,.41].map((e,t)=>bb(n*(.124+[0,.009,.011,.006,-.004][t]),.076,e)),(e,t)=>{let n=[.01,.0092,.0072,.0048,.001][t];return[n,n]},e=>vb(mb,hb,.25+e),()=>[r+2,0,0],{seg:8})}for(let r of[1,-1])for(let i=0;i<4;i++){let a=wb+(r>0?0:12)+i*3,o=[.95,.28,-.38,-.95][i],s=[.115,.125,.135,.16][i],c=bb(r*.052,.07,.112-i*.042),l=bb(r*Math.cos(o),0,Math.sin(o)),u=(e,t)=>bb(c.x+l.x*e,t,c.z+l.z*e),d=u(s*.48,.128+i*.006),f=u(s*.92,.07),p=u(s*1.16,.004);t.push({p:0,at:c},{p:a,at:d},{p:a+1,at:f});let m=vb(_b,mb,.35+n(i)*.2);e.loft([c,u(s*.16,.094),u(s*.34,.118),d],(e,t)=>{let n=[.01,.0135,.0125,.0085][t];return[n*.8,n]},()=>vb(m,gb,.12),()=>[a,0,0],{seg:7,gran:.5}),e.loft([d,u(s*.6,.116),u(s*.78,.092),f],(e,t)=>{let n=[.0085,.0098,.0082,.0055][t];return[n*.8,n]},()=>m,()=>[a+1,0,0],{seg:7,gran:.5}),e.loft([f,u(s*1.02,.04),u(s*1.1,.016),p],(e,t)=>{let n=[.0055,.0048,.0034,.001][t];return[n,n]},e=>vb(m,gb,e*.6),()=>[a+2,0,0],{seg:6,gran:.3})}for(let t of[1,-1])e.loft([.127,.13,.135,.14,.143].map(e=>bb(t*.009,.1295,e)),(e,t)=>{let n=[5e-4,.0055,.0075,.0055,5e-4][t];return[n,n]},()=>[.004,.003,.003],()=>[0,0,0],{seg:8,gran:0});let i=xy(new of({vertexColors:!0}),{key:`mk-scorp`,vertHead:`attribute float aG; varying float vG; varying vec3 vQ;`,vert:{begin_vertex:`#C
 vG = aG; vQ = position;`},fragHead:`varying float vG; varying vec3 vQ; float scH;`,frag:{map_fragment:`{ vec3 q = vQ * 3.4; vec2 u = abs(vQ.x) > .1 ? q.zy + 3.1 : q.xz; float n = texture2D(uNoise, u).a * .55 + texture2D(uNoise, u * .43 + .3).b * .45; scH = smoothstep(.42, .80, n) * vG; diffuseColor.rgb *= .74 + .75 * scH; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.5, 1.35, 1.2) + vec3(.02, .010, .004), smoothstep(.55, .9, scH) * .5); }`,normal_fragment_maps:`{ vec3 dx = dFdx(vWP), dy = dFdy(vWP), nW = normalize((vec4(normal, 0.) * viewMatrix).xyz), r1 = cross(dy, nW), r2 = cross(nW, dx); float dt = dot(dx, r1); vec3 gr = sign(dt) * (dFdx(scH) * r1 + dFdy(scH) * r2); normal = normalize((viewMatrix * vec4(normalize(abs(dt) * nW - gr * .0022), 0.)).xyz); }`,lights_fragment_begin:cb(`(.36+.62*vG+.32*scH)`)}});return{geo:e.geo(),bones:t,mat:i}}();let t=xb;this.b=t.bones.map(()=>new gu),t.bones.forEach((e,n)=>{let r=this.b[n];e.p>=0?(this.b[e.p].add(r),r.position.copy(e.at).sub(t.bones[e.p].at)):r.position.copy(e.at)}),this.q0=this.b.map(e=>e.position.clone());let n=this.mesh=new hu(t.geo,t.mat);n.add(this.b[0]),n.updateMatrixWorld(!0),n.bind(new bu(this.b)),my(n.skeleton),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,this.root.add(n),e.add(this.root)}strike(){this.striking<0&&(this.striking=0)}update(e){let t=this.w,n=this.b,r=1-Math.exp(-6*e);this.t+=e;for(let e of[`raise`,`wave`,`flip`])t[e]+=(this.want[e]-t[e])*r;this.ph+=Math.abs(this.speed)*e*26;let i=0;if(this.striking>=0){this.striking+=e/.55;let t=this.striking;i=t<.28?Math.sin(t/.28*1.57):Math.max(0,1-(t-.28)/.72),t>=1&&(this.striking=-1)}let a=t.raise,o=Math.sin(this.t*2.1)*.02;n[0].position.y=this.q0[0].y+o*.15+t.flip*.03,n[0].rotation.set(-.05*a,0,t.flip*3.05);let s=[.62,.6,.55,.62,.7,.55];for(let e=0;e<6;e++)n[Sb+e].rotation.set(s[e]*a*(1+o)+(e<3?.2:-.24)*i+(1-a)*.05,Math.sin(this.t*1.3+e*.5)*.03*(1-i),0);n[6].scale.setScalar(this.sting?1:.001);for(let e of[0,1]){let r=Cb+e*3,i=e?-1:1,a=Math.sin(this.t*3.1+e*1.9)*t.wave;n[r].rotation.set(-.12-a*.22,i*(.1+a*.1),0),n[r+1].rotation.set(-a*.18,i*-.18,0),n[r+2].rotation.y=i*(.1+Math.max(0,a)*.5)}let c=Math.min(1,Math.abs(this.speed)*1.5);for(let e=0;e<2;e++)for(let r=0;r<4;r++){let i=wb+e*12+r*3,a=this.ph+(r%2?Math.PI:0)+(e?Math.PI:0)+r*.5,o=e?-1:1,s=Math.max(0,Math.sin(a))*c,l=t.flip;n[i].rotation.set(0,o*-Math.cos(a)*.3*c*Math.sign(this.speed||1),o*(s*.34+l*(.5+Math.sin(this.t*9+r*2+e)*.25))),n[i+1].rotation.z=-o*(s*.16+l*.8),n[i+2].rotation.z=-o*l*.5}n[6].getWorldPosition(this.tip)}dispose(){this.root.removeFromParent(),this.mesh.skeleton.dispose()}};function Eb(e,t,n,r,i,a=10){let o=e.p.length/3,s=t.length-1,c=new q,l=new q,u=new q,d=new q(0,1,0);for(let f=0;f<=s;f++){let p=f/s,m=t[f],[h,g]=n(p);c.subVectors(t[Math.min(s,f+1)],t[Math.max(0,f-1)]).normalize(),l.crossVectors(Math.abs(c.y)>.95?new q(1,0,0):d,c).normalize(),u.crossVectors(c,l);for(let t=0;t<=a;t++){let n=t/a*6.2832,s=Math.cos(n)*h,c=Math.sin(n)*g;if(e.p.push(m.x+l.x*s+u.x*c,m.y+l.y*s+u.y*c,m.z+l.z*s+u.z*c),e.c.push(...r(p,n)),e.w.push(i(p)),f&&t<a){let n=o+f*(a+1)+t,r=n-a-1;e.i.push(r,r+1,n,n,r+1,n+1)}}}for(let l of[0,s]){let u=t[l],d=t[l?s-1:1],f=n(l/s)[0],p=e.p.length/3,m=o+l*(a+1);c.subVectors(u,d).normalize(),e.p.push(u.x+c.x*f*.45,u.y+c.y*f*.45,u.z+c.z*f*.45),e.c.push(...r(l/s,0)),e.w.push(i(l/s));for(let t=0;t<a;t++)l?e.i.push(m+t,m+t+1,p):e.i.push(m+t+1,m+t,p)}}var e8=(e,t)=>Array.from({length:e+1},(n,r)=>new q(...t(r/e))),t8=e=>{let t=new il;return t.setAttribute(`position`,new Y(e.p,3)),t.setAttribute(`color`,new Y(e.c,3)),t.setAttribute(`aW`,new Y(e.w,1)),t.setIndex(e.i),t.computeVertexNormals(),t},n8=(e,t=.12)=>Math.sqrt(Math.max(0,1-Math.max(0,(e-(1-t))/t)**2))*Math.sqrt(Math.max(0,1-Math.max(0,(t-e)/t)**2));function r8(e,t,n){let r=t===`grub`,i=xy(new of({vertexColors:!0}),{key:`bug-`+t,vertHead:`attribute float aW;varying vec3 vBN;`,vert:{beginnormal_vertex:`#C
 vBN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal);`,begin_vertex:r?`#C
 transformed.x+=.035*sin(uTime*7.+aW*7.+instanceMatrix[3].x*9.);transformed.y+=.012*max(0.,sin(uTime*9.+aW*12.));`:`#C
 float st=sin(uTime*24.+instanceMatrix[3].x*3.);transformed.z+=aW*.085*st;transformed.y+=abs(aW)*.045*max(0.,cos(uTime*24.+instanceMatrix[3].x*3.)*sign(aW));`},fragHead:`varying vec3 vBN;`,frag:{lights_fragment_end:`{vec3 V=normalize(cameraPosition-vWP),H=normalize(V+uSunDir);float s=pow(max(0.,dot(normalize(vBN),H)),${r?`26.`:`48.`}),f=pow(1.-max(0.,dot(normalize(vBN),V)),3.);reflectedLight.indirectDiffuse+=uSunCol*s*${r?`.10`:`.22`}+uHor*f*${r?`.10`:`.16`}${r?`+diffuseColor.rgb*uSunCol*.10`:``};}`}}),a=new nd(r?function(){let e={p:[],c:[],w:[],i:[]},t=e=>{let t=(e-.5)*2.7;return[.3*Math.cos(t)-.22,.145,.42*Math.sin(t)]};Eb(e,e8(44,t),e=>{let t=(.095+.06*Math.sin(Math.PI*Math.min(1,e*.9+.12)))*n8(e,.1)*(1-.11*Math.abs(Math.cos(e*Math.PI*10))**3);return[t,t*.94]},(e,t)=>{let n=1-.24*Math.abs(Math.cos(e*Math.PI*10))**6,r=na.smoothstep(.3-e,0,.25)*.55,i=.9+.1*Math.sin(t);return[.86*n*i*(1-r*.55),.7*n*i*(1-r*.65),.44*n*i*(1-r*.6)]},e=>e,14);let n=t(.985),r=t(.93),i=new q(n[0]-r[0],0,n[2]-r[2]).normalize();Eb(e,e8(8,e=>[n[0]+i.x*(e*.13-.035),.142,n[2]+i.z*(e*.13-.035)]),e=>{let t=.082*Math.sin(Math.PI*(.1+.86*e))**.6;return[t,t]},e=>e>.8?[.05,.022,.01]:[.4,.16,.045],()=>1,12);for(let n=0;n<3;n++)for(let r of[-1,1]){let i=.82+n*.055,a=t(i);Eb(e,e8(3,e=>[a[0]+(r*.05+.06*e*r),.1-.085*e,a[2]+.03*e]),e=>[.012*(1-e*.6),.012*(1-e*.6)],()=>[.52,.27,.09],()=>i,5)}return t8(e)}():function(){let e={p:[],c:[],w:[],i:[]},t=e=>[.052*e,.036*e,.027*e];Eb(e,e8(18,e=>[0,.175-.02*e,-.47+e*.62]),e=>{let t=Math.sin(Math.PI*(.04+.9*e))**.55;return[.205*t,.15*t]},(e,n)=>{let r=.75+.75*Math.abs(Math.sin(n*9))*(Math.sin(n)>0?1:.2),i=Math.abs(n-1.5708)<.12?.35:1;return t(r*i)},()=>0,22),Eb(e,e8(8,e=>[0,.155,.13+e*.2]),e=>{let t=Math.sin(Math.PI*(.13+.76*e))**.5;return[.158*t,.112*t]},()=>t(1.15),()=>0,16),Eb(e,e8(7,e=>[0,.14,.3+e*.16]),e=>{let t=Math.sin(Math.PI*(.12+.82*e))**.6;return[.085*t,.07*t]},()=>t(1.4),()=>0,12);for(let n of[-1,1]){Eb(e,e8(6,e=>[n*(.05+.15*e),.15+.07*Math.sin(e*2.4),.43+.16*e]),e=>[.0085+.003*(e>.7),.0085],()=>[.09,.05,.03],()=>0,5);for(let r=0;r<3;r++){let i=.2-r*.2,a=[.16,-.03,-.24][r],o=(r%2?1:-1)*n,s=[[n*.1,.115,i],[n*.27,.235,i+a*.5],[n*.4,.045,i+a*1.15],[n*.46,.004,i+a*1.5]];for(let n=0;n<3;n++)Eb(e,[new q(...s[n]),new q(...s[n+1])],e=>{let t=[.021,.014,.008][n]*(1-e*.3);return[t,t]},()=>t(1.5),e=>o*(n+e)/3,6)}}return t8(e)}(),i,n);return a.count=0,a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,e.add(a),a}var i8=(e,t=0,n=1)=>e<t?t:e>n?n:e,a8=(e,t,n)=>e+(t-e)*n,o8=(e,t,n)=>{let r=i8((n-e)/(t-e));return r*r*(3-2*r)};function s8(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var c8=new Uint8Array(512);{let e=s8(5),t=[...Array(256).keys()];for(let n=255;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)c8[e]=t[e&255]}var l8={priT:0,priU:1,secT:2,secU:3,tailT:4,tailU:5},u8=(e,t,n)=>[(e+.02+i8(t)*.96)*.125,.01+n*.98],d8=(e,t,n)=>[.75+(.02+t*.96)*.25,1-(e+1)*.25+(.02+n*.96)*.25],f8=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],p8=e=>{for(;;){let t=e.next();if(t.done)return t.value}},m8=(e,t,n)=>[e**2.2,t**2.2,n**2.2],h8=e=>{let t=e.neck??1,n=e.long??0;return[[-.168,.008,.008,.008,.004],[-.14,.019,.015,.016,.004],[-.105,.034*e.w,.025,.032*e.h,.003],[-.065,.046*e.w,.036,.048*e.h,.001],[-.02,.0535*e.w,.043,.057*e.h,0],[.025,.0545*e.w,.044,.056*e.h,.001],[.062,.047*e.w,.04,.047*e.h,.004],[.092,.0365*t,.0335,.036*t,.009],[.112,.0285*e.head,.0275*e.head,.0275*e.head,.0135],[.13,.0252*e.head,.0252*e.head,.0235*e.head,.0165],[.148,.0244*e.head,.0242*e.head,.0215*e.head,.0175],[.165,.0212*e.head,.02*e.head,.0178*e.head,.0165],[.177,.015*e.head,.013*e.head,.0125*e.head,.015],[.184,.0075*e.head,.007,.007,.0135]].map(e=>[(e=>e+n*o8(.04,.115,e))(e[0]),...e.slice(1)])},g8=(()=>{let e=m8(.34,.245,.17),t=m8(.68,.51,.32),n=m8(.31,.215,.15);return{scale:1.95,headZ:[.08,.12],featherStep:.0155,profile:h8({w:1.04,h:1,head:1.11,neck:1.08}),tint:(r,i)=>{let a=Math.abs(i>Math.PI?2*Math.PI-i:i),o=o8(.07,.115,r)*o8(2.96,1.42,a);return{c:f8(f8(e,n,o8(1.3,1.9,a)),t,o*.9),cell:function(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=(e,t)=>c8[c8[n+e&255]+(r+t&255)]/127.5-1;return(c(0,0)*(1-o)+c(1,0)*o)*(1-s)+(c(0,1)*(1-o)+c(1,1)*o)*s}(r*260,i*8)>.25?3:0}},eye:{z:.1555,x:.0244,y:.0232,r:.0048,ring:m8(.38,.24,.12),iris:m8(.91,.63,.21)},beak:{z:.176,y:.0145,len:.03,w:.0085,h:.0108,hook:.6,base:m8(.88,.72,.22),tip:m8(.12,.12,.14)},foot:{c:m8(.88,.7,.2),size:1.18,tarsus:.026},wing:{S:[.04,.02,.052],hum:.088,fore:.112,hand:.07,nPri:10,nSec:16,pri:[.15,.245,.205],sec:[.148,.152],width:.042,finger:1,chord:.046},wingTint:{top:e,edge:f8(e,t,.5),under:m8(.46,.335,.225),topCell:3,underCell:3},tail:{len:.165,w:.036,n:12,z:-.135,wedge:.06}}})(),Q=q,_8=class{p=[];n=[];uv=[];c=[];si=[];sw=[];ex=[];idx=[];get count(){return this.p.length/3}v(e,t,n,r,i,a=0,o=1,s=0,c=0){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.uv.push(...n),this.c.push(...r),this.si.push(i,s,0,0),this.sw.push(1-c,c,0,0),this.ex.push(a,o),this.count-1}grid(e,t,n,r=!1){for(let i=0;i<n-1;i++)for(let n=0;n<t-1;n++){let a=e+i*t+n,o=a+1,s=a+t,c=s+1;r?this.idx.push(a,s,o,o,s,c):this.idx.push(a,o,s,o,c,s)}}auto(e,t,n){let r=e=>new Q(this.p[e*3],this.p[e*3+1],this.p[e*3+2]),i=(e,t,n)=>{let i=r(e),a=r(t).sub(i).cross(r(n).sub(i)),o=new Q;for(let r of[e,t,n])o.add(b8.set(this.n[r*3],this.n[r*3+1],this.n[r*3+2]));a.dot(o)>=0?this.idx.push(e,t,n):this.idx.push(e,n,t)};for(let r=0;r<n-1;r++)for(let n=0;n<t-1;n++){let a=e+r*t+n,o=a+1,s=a+t,c=s+1;i(a,o,s),i(o,c,s)}}},v8=class{lod;mesh;pose={phase:0,amp:0,fold:0,dihedral:.06,sweep:0,twist:0,spread:.1,tailPitch:0,tailRoll:0,legs:0,headYaw:0,headPitch:0,flutter:0,bend:0,brake:0,perch:0};M;skel;fl=new ba;sp=g8;nb=0;iHead;iLeg;iTail;iF=[];iC=[];stations=[];footPos=new Q;tip=new Q;legY;primaryCurve;constructor(e,t,n=0){this.lod=n;let r=this.sp;this.legY=-this.prof(-.012)[2]*.55,this.primaryCurve=Array.from({length:r.wing.nPri},(e,t)=>(t/(r.wing.nPri-1))**1.16);let i=r.wing;this.iHead=1,this.iLeg=2,this.iTail=4,this.nb=4+r.tail.n;let a=i.nPri+i.nSec;this.stations=[{s:0,seg:-1}];for(let e=0;e<i.nSec;e++)this.stations.push({s:(e+.5)/i.nSec,seg:0});for(let e=0;e<i.nPri;e+=2)this.stations.push({s:(e+.7)/i.nPri,seg:1});for(let e=0;e<2;e++)this.iF[e]=this.nb,this.nb+=a,this.iC[e]=this.nb,this.nb+=this.stations.length;this.grow(t),e.add(this.mesh)}*build(){let e=new _8,t=s8(4);yield*this.body(e,t),this.head(e),yield,this.lod||(yield*this.legs(e));for(let n=0;n<2;n++)yield*this.wing(e,n,t),yield;this.tail(e),yield;let n=new il;return n.setAttribute(`position`,new Y(e.p,3)),n.setAttribute(`normal`,new Y(e.n,3)),n.setAttribute(`uv`,new Y(e.uv,2)),n.setAttribute(`color`,new Y(e.c,3)),yield,n.setAttribute(`skinIndex`,new vc(e.si,4)),n.setAttribute(`skinWeight`,new Y(e.sw,4)),n.setAttribute(`aEx`,new Y(e.ex,2)),n.setIndex(e.idx),yield,n}grow(e){let t=p8(this.build()),n={uFl:{value:this.fl}};this.rig(t,xy(new of({map:e,vertexColors:!0,alphaTest:.38,alphaToCoverage:!0}),{key:`eagle`,uniforms:n,vertHead:`attribute vec2 aEx; uniform vec4 uFl; varying vec2 vDetail;`,fragHead:`varying vec2 vDetail;`,vert:{begin_vertex:`#C
        vDetail=vec2(aEx.y,skinWeight.y*float(skinIndex.y==1.)+float(skinIndex.x==1.));
        { float f2 = aEx.x * aEx.x, ph = float(skinIndex.x) * 2.4; transformed.y += f2 * (uFl.z + uFl.x * (sin(uFl.y * 41. + ph + aEx.x * 3.) + .6 * sin(uFl.y * 67. + ph * 1.7))); }`},frag:{map_fragment:`diffuseColor*=texture2D(map,vec2(vMapUv.x,1.-vMapUv.y));`,normal_fragment_maps:`#C
        float vane=dot(diffuseColor.rgb,vec3(.34));
        normal=normalize(normal+vec3(dFdx(vane),dFdy(vane),0.)*.48);
        float edge=0.;
        if(vMapUv.x<.75){
          // Six atlas columns hold the upper and lower vanes of each flight feather.
          float u=fract(vMapUv.x*8.),t=vMapUv.y;
          float bar=smoothstep(-.4,.65,sin(29.*t+2.4*abs(u-.34)+.7*u));
          edge=max(smoothstep(.77,.99,t),smoothstep(.32,.51,abs(u-.5)));
          diffuseColor.rgb=diffuseColor.rgb*vec3(1.48,1.32,1.16)
            +vec3(.092,.047,.019)*(.36+.64*bar)*(1.-.48*smoothstep(.68,.96,t));
        }`,lights_fragment_end:`
          vec3 viewDir=normalize(vViewPosition);
          float shine=pow(max(0.,dot(normal,normalize(viewDir+directionalLights[0].direction))),24.+vane*35.);
          float grazing=1.-clamp(dot(normal,viewDir),0.,1.);
          float back=max(0.,-dot(viewDir,directionalLights[0].direction));
          reflectedLight.directDiffuse+=SUN*shine*.045;
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*(.26+.46*vDetail.y+.55*grazing*grazing)*(.65+uHor);
          reflectedLight.indirectDiffuse+=vec3(.17,.086,.032)*edge*(.26+back+.42*grazing);
          if(vDetail.x<.1)reflectedLight.directDiffuse+=vec3(1.3,1.1,.86)*(1.-smoothstep(.04,.28,length(normal.xy-vec2(-.25,.31))));
        `}}))}rig(e,t){this.M=new Float32Array(this.nb*16);let n=Array.from({length:this.nb},()=>new gu);this.skel=new bu(n,n.map(()=>new Ta)),this.skel.boneMatrices=this.M,this.skel.computeBoneTexture(),this.M=this.skel.boneMatrices,this.skel.update=()=>{this.skel.boneTexture&&(this.skel.boneTexture.needsUpdate=!0)},my(this.skel),this.mesh=new hu(e,t),this.mesh.boundingSphere=new Cc(new Q,1.2),this.mesh.bindMode=st,this.mesh.bind(this.skel,new Ta),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.scale.setScalar(this.sp.scale),this.apply(0)}prof(e){let t=this.sp.profile,n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let r=t[Math.max(n-1,0)],i=t[n],a=t[n+1],o=t[Math.min(n+2,t.length-1)],s=i8((e-i[0])/(a[0]-i[0]));return[1,2,3,4].map(e=>{let t=(a[e]-r[e])/(a[0]-r[0]||1)*(a[0]-i[0]),n=(o[e]-i[e])/(o[0]-i[0]||1)*(a[0]-i[0]),c=s*s,l=c*s;return(2*l-3*c+1)*i[e]+(l-2*c+s)*t+(3*c-2*l)*a[e]+(l-c)*n})}surf(e,t,n=new Q){let[r,i,a,o]=this.prof(e),s=Math.cos(t),c=Math.sin(t);return n.set(Math.sign(c)*Math.abs(c)**.92*r,o+(s>0?i:a)*Math.sign(s)*Math.abs(s)**.92,e)}snorm(e,t){let n=this.surf(e+.002,t),r=this.surf(e-.002,t),i=this.surf(e,t+.03),a=this.surf(e,t-.03),o=n.sub(r).cross(i.sub(a)).normalize(),s=this.surf(e,t);return s.y-=this.prof(e)[3],o.dot(s.setZ(0))<0&&o.negate(),o}hw(e){return o8(this.sp.headZ[0],this.sp.headZ[1],e)}*body(e,t){let n=this.sp.profile,r=n[0][0],i=n[n.length-1][0],a=this.lod>1?6:this.lod?12:36,o=this.lod>1?7:this.lod?15:58,s=e.count;for(let t=0;t<=o;t++){let n=a8(r,i,1-(1-t/o)**1.35);for(let t=0;t<=a;t++){let r=t/a*Math.PI*2,i=this.surf(n,r),o=this.sp.tint(n,r,i.y);e.v(i,this.snorm(n,r),d8(0,.5,.62),o.c,0,0,1,this.iHead,this.hw(n))}t%6==5&&(yield)}if(e.auto(s,a+1,o+1),yield,this.lod)return;let c=this.sp.eye,l=this.sp.featherStep,u=this.sp.headZ[1]+.004;for(let n=i-.004,a=0;n>r+.012;a++){let o=n>u?.55:n>this.sp.headZ[0]?.78:1,s=l*o,[d,f,p]=this.prof(n),m=Math.PI*(d+(f+p)/2),h=Math.max(6,Math.round(m/(s*1.05)));for(let l=0;l<h;l++){let u=(l+(a&1)*.5+(t()-.5)*.3)/h*Math.PI*2,d=n+(t()-.5)*s*.4,f=s*(1.9+t()*.4),p=s*1.62,m=this.surf(d-f*.5,u);if(Math.hypot(m.y-c.y,m.z-c.z)<c.r*1.25+f*.42&&Math.abs(m.x)>c.x*.5)continue;let g=e.count,_=this.sp.tint(d-f*.45,u,this.surf(d-f*.45,u).y),v=.88+t()*.24;for(let n=0;n<3;n++)for(let a=0;a<3;a++){let s=n/2,c=i8(d-s*f,r+.001,i-.001),l=Math.max(this.prof(c)[0],.006),m=u+(a-1)*p*.5/l,h=this.surf(c,m),g=this.snorm(c,m);h.addScaledVector(g,6e-4*o+s*.0021*o*(.7+t()*.5)+(a===1?5e-4:0)),e.v(h,g,d8(_.cell,a/2,s),[_.c[0]*v,_.c[1]*v,_.c[2]*v],0,s*.16*o,1,this.iHead,this.hw(c))}e.auto(g,3,3),l%12==11&&(yield)}n-=s*.92,yield}}ball(e,t,n,r,i,a,o=1,s=12){let c=e.count;for(let c=0;c<=s/2;c++)for(let l=0;l<=s;l++){let u=c/(s/2)*Math.PI,d=l/s*Math.PI*2,f=new Q(Math.sin(u)*Math.cos(d),Math.cos(u),Math.sin(u)*Math.sin(d));e.v(f.clone().multiply(new Q(n*o,n,n)).add(t),f,d8(0,.5,.62),r,i,0,a)}e.auto(c,s+1,s/2+1)}tube(e,t,n,r,i,a,o=8){let s=e.count,c=new Q(0,1,0);t.forEach((s,l)=>{let u=t[Math.min(l+1,t.length-1)].clone().sub(t[Math.max(l-1,0)]).normalize(),d=Math.abs(u.y)>.95?new Q(1,0,0):c.clone().cross(u).normalize(),f=u.clone().cross(d).normalize();for(let t=0;t<=o;t++){let c=t/o*Math.PI*2,u=d.clone().multiplyScalar(Math.cos(c)).addScaledVector(f,Math.sin(c));e.v(s.clone().addScaledVector(d,Math.cos(c)*n[l][0]).addScaledVector(f,Math.sin(c)*n[l][1]),u,d8(0,.5,.62),r[l],i,0,a)}}),e.auto(s,o+1,t.length)}head(e){let{eye:t,beak:n}=this.sp,r=this.iHead,i=this.lod;for(let a of[1,-1])if(!(i>1)){if(i)this.ball(e,new Q((t.x+t.r*.3)*a,t.y,t.z),t.r*1.1,[.01,.008,.008],r,0,.7,6);else if(this.ball(e,new Q((t.x+t.r*.1)*a,t.y,t.z),t.r*1.26,t.ring,r,.8,.42,18),this.ball(e,new Q((t.x+t.r*.24)*a,t.y,t.z),+t.r,t.iris,r,0,.66,18),this.ball(e,new Q((t.x+t.r*.63)*a,t.y,t.z),t.r*.6,[.004,.004,.005],r,0,.74,14),n.hook>.3){let n=this.sp.tint(t.z,.7,t.y).c;this.tube(e,[new Q((t.x-t.r*.1)*a,t.y+t.r*.85,t.z-t.r*1.7),new Q((t.x+t.r*.45)*a,t.y+t.r*1.22,t.z),new Q((t.x-t.r*.2)*a,t.y+t.r*.75,t.z+t.r*1.7)],[[3e-4,3e-4],[t.r*.42,t.r*.3],[3e-4,3e-4]],[n,n,n],r,1,6)}}let a=[],o=[],s=[],c=i>1?3:i?4:9;for(let e=0;e<c;e++){let t=e/(c-1),r=n.len*Math.sin(Math.min(t*1.25,1.2)*1.25)*.98,i=-n.hook*n.len*t**2.6;a.push(new Q(0,n.y+i,n.z+r));let l=(1-t)**.62+.015;o.push([n.w*l,n.h*l]);let u=o8(.18,.34,t);s.push([a8(n.base[0],n.tip[0],u),a8(n.base[1],n.tip[1],u),a8(n.base[2],n.tip[2],u)])}this.tube(e,a,o,s,r,.28,i>1?3:i?6:12),i||this.tube(e,[0,.4,.75,.95].map(e=>new Q(0,n.y-n.h*.72,n.z+n.len*e*.72)),[0,.4,.75,.95].map(e=>[n.w*.62*(1-e*.85),n.h*.42*(1-e*.8)]),[n.base,n.tip,n.tip,n.tip],r,.35,10)}*legs(e){let t=this.sp.foot,n=-.012,r=-this.prof(n)[2]*.72+this.prof(n)[3];for(let i=0;i<2;i++){let a=i?-1:1,o=this.iLeg+i,s=new Q(this.sp.profile[7][1]*.5*a,r,n),c=this.sp.tint(n,2.5,-1).c,l=s.clone().add(new Q(.004*a,-.03*t.size,.008)),u=l.clone().add(new Q(0,-t.tarsus,-.012));this.tube(e,[s.clone().add(new Q(0,.02,0)),s.clone().lerp(l,.45),l,l.clone().lerp(u,.12)],[[.019*t.size,.021*t.size],[.017*t.size,.018*t.size],[.0085*t.size,.009*t.size],[.002,.002]],[c,c,c,c],o,1,10);for(let n=0;n<6;n++)for(let r=0;r<9;r++){let i=s.clone().lerp(l,n/6*.95-.08),a=s.clone().lerp(l,n/6*.95+.34),u=(r+(n&1)*.5)/9*Math.PI*2,d=a8(.0192,.0098,n/6)*t.size,f=a8(.0192,.0098,Math.min(1,n/6+.34))*t.size+.0022,p=e.count,m=.92+(r*7+n*3)%5*.035;for(let t=0;t<3;t++)for(let n=0;n<3;n++){let r=u+(n-1)*.44,s=new Q(Math.cos(r),.15,Math.sin(r)).normalize(),l=a8(d,f,t/2)+(n===1?6e-4:0);e.v(i.clone().lerp(a,t/2).addScaledVector(s,l),s,d8(1,n/2,t/2),[c[0]*m,c[1]*m,c[2]*m],o,t*.04,1)}e.auto(p,3,3)}this.tube(e,[l,l.clone().lerp(u,.5),u],[[.0038*t.size,.004*t.size],[.0032*t.size,.0036*t.size],[.0044*t.size,.0042*t.size]],[t.c,t.c,t.c],o,.55,8);for(let[n,r]of[[-.42,.85],[0,1],[.42,.85],[Math.PI,.62]]){let i=.042*t.size*r,a=new Q(Math.sin(n),0,Math.cos(n)),s=(e,n)=>u.clone().addScaledVector(a,i*e).add(new Q(0,n*t.size,0)),c=.003*t.size;this.tube(e,[s(0,0),s(.3,.001),s(.62,-.002),s(.85,-.01)],[[c,c],[c*1.12,c],[c*.95,c*.95],[c*.72,c*.72]],[t.c,t.c,t.c,t.c],o,.55,7),this.tube(e,[s(.82,-.009),s(.96,-.014),s(1,-.022),s(.96,-.028)],[[c*.7,c*.8],[c*.5,c*.55],[c*.3,c*.33],[1e-4,1e-4]],[[.02,.02,.022],[.02,.02,.022],[.03,.03,.03],[.03,.03,.03]],o,.25,6)}i||this.footPos.copy(u).setX(0),yield}}quill(e,t,n,r,i,a,o,s,c=[1,1,1],l=1){for(let u of[0,1]){let d=e.count,f=this.lod>1?1:this.lod?2:6,p=this.lod>1?2:3;for(let d=0;d<=f;d++)for(let m=0;m<p;m++){let h=d/f,g=m/(p-1),_=(g-.3)*r*s,v=-(1-Math.abs(g-.3)*1.6)*-.0016-h*h*n*.05,y=u?-1:1,b=h*h*r*(i===l8.priT?.16:.06),x=1+.105*Math.sin(t*2.37)-.13*Math.abs(g-.3);e.v(new Q((_+b)*a,o+v-(u?5e-4:0),-h*n),new Q((g-.4)*.35*a*s*y,y,-.1*h*y).normalize(),u8(i+u,g,h),[c[0]*x,c[1]*x,c[2]*x],t,h*l*Math.sqrt(n/.25))}e.auto(d,p,f+1)}}*wing(e,t,n){let r=t?-1:1,i=this.sp.wing,a=this.sp.wingTint;for(let n=0;n<i.nSec;n++){let a=n/(i.nSec-1);this.quill(e,this.iF[t]+n,a8(i.sec[0],i.sec[1],a)*(n===0?.8:n===1?.9:n===2?.97:1),i.width*(1.25-.1*a),l8.secT,r,n*-35e-5,-1)}for(let n=0;n<i.nPri;n++){let a=n/(i.nPri-1),o=a<.86?a8(i.pri[0],i.pri[1],(a/.86)**.92):a8(i.pri[1],i.pri[2],(a-.86)/.14);this.quill(e,this.iF[t]+i.nSec+n,o,i.width*a8(1.38,1.04,a)*(1-i.finger*.12*a),l8.priT,r,-.0035-n*4e-4,-1)}if(yield,this.lod>1){let n=this.stations.map((e,t)=>t).filter((e,t,n)=>e%2==0||e===n.length-1),o=[[1,0],[.55,.8],[-.62,.1],[.4,-.18],[1,0]],s=e.count;n.forEach(n=>{let r=a8(.0145,.0045,Math.min(1,n/(this.stations.length-1)*1.15))*(i.chord/.035);o.forEach(([i,o],s)=>e.v(new Q(0,o*r,i),new Q(0,s===0||s===4?0:s<3?1:-1,i>.7?.9:.1).normalize(),d8(0,.5,.62),s<3?s?a.top:a.edge:a.under,this.iC[t]+n))}),e.grid(s,o.length,n.length,r>0);return}let o=this.stations,s=o.length,c=[[1,0],[.96,.3],[.8,.62],[.55,.8],[.2,.72],[-.2,.45],[-.62,.16],[-.62,.04],[-.1,-.1],[.4,-.18],[.8,-.2],[.97,-.14],[1,0]],l=e.count;o.forEach((n,r)=>{let o=a8(.0145,.0045,Math.min(1,r/(s-1)*1.15))*(i.chord/.035);c.forEach(([n,i],s)=>{let c=s<7,l=o8(.72,1,n),u=c?[a8(a.top[0],a.edge[0],l),a8(a.top[1],a.edge[1],l),a8(a.top[2],a.edge[2],l)]:a.under,d=s===0||s===12?0:c?1:-1;e.v(new Q(0,i*o,n),new Q(0,d,n>.7?.9:.1).normalize(),d8(0,.5,.62),u,this.iC[t]+r)})}),e.grid(l,c.length,s,r>0);let u=[[.93,.3,1],[.76,.34,1],[.58,.4,1],[.38,.48,1],[.14,.72,0]];for(let l=0;l<s-1;l++){yield;for(let d of[0,1])u.forEach(([u,f],p)=>{if(this.lod&&(d||p!==4&&p!==1)||l===0&&p===4)return;let m=this.lod?1:2;for(let h=0;h<m;h++){let g=(h+(p&1)*.5)/m,_=a8(.0145,.0045,Math.min(1,(l+g)/(s-1)*1.15))*(i.chord/.035),v=o[l].seg===1,y=e.count,b=1-p/4*.22*!d,x=d?0:o8(.7,1,u),S=d?a.under:[a8(a.top[0],a.edge[0],x),a8(a.top[1],a.edge[1],x),a8(a.top[2],a.edge[2],x)],C=(.86+n()*.26)*b,w=[S[0]*C,S[1]*C,S[2]*C],T=f*(p===4&&v?1.25:1)*(.9+n()*.2),E=e=>{let t=0,n=d?c.slice(6).reverse():c.slice(0,7);for(;t<n.length-2&&e<n[t+1][0];)t++;let r=i8((e-n[t][0])/(n[t+1][0]-n[t][0]));return a8(n[t][1],n[t+1][1],r)*_};for(let n=0;n<3;n++)for(let i=0;i<3;i++){let o=n/2,s=u-o*T,c=g+(i/2-.5)*(p===4?.86:.78),f=(7e-4+o*.0017)*(d?-1:1),m=s>-.62?E(s):d?-.0012:.0016,h=i8(c,0,1);e.v(new Q(0,m+f,s),new Q(r*(i-1)*.22,d?-1:1,u>.8?.5:.05).normalize(),d8(d?a.underCell:p>2?0:a.topCell,i/2,o),w,this.iC[t]+l,o*.14,1,this.iC[t]+l+1,h)}e.grid(y,3,3,r>0==!!d)}})}}tail(e){let t=this.sp.tail;for(let n=0;n<t.n;n++){let r=(n-(t.n-1)/2)/((t.n-1)/2),i=t.len*(1-t.wedge*Math.abs(r));this.quill(e,this.iTail+n,i,t.w,l8.tailT,r>=0?1:-1,(1-Math.abs(r))*.004,-1,[1,1,1],.55)}}set(e,t,n,r,i,a,o=1){let s=this.M,c=e*16,l=a?-1:1;s[c]=t.x,s[c+1]=t.y*l,s[c+2]=t.z*l,s[c+3]=0,s[c+4]=n.x*l,s[c+5]=n.y,s[c+6]=n.z,s[c+7]=0,s[c+8]=r.x*l*o,s[c+9]=r.y*o,s[c+10]=r.z*o,s[c+11]=0,s[c+12]=i.x*l,s[c+13]=i.y,s[c+14]=i.z,s[c+15]=1}pivot(e,t,n){let r=y8.makeRotationFromEuler(n),i=b8.copy(t).applyMatrix4(r);r.elements[12]=t.x-i.x,r.elements[13]=t.y-i.y,r.elements[14]=t.z-i.z,r.toArray(this.M,e*16)}apply(e){let t=this.pose,n=this.sp,r=n.wing;y8.identity().toArray(this.M,0),this.fl.set(t.flutter*.0035,e,t.bend*.05,0),this.pivot(this.iHead,x8.set(0,n.profile[5][4],(n.headZ[0]+n.headZ[1])/2-.01),S8.set(-t.headPitch,t.headYaw,0,`YXZ`));let i=this.legY;for(let e=0;e<2;e++){this.pivot(this.iLeg+e,x8.set(0,i,-.012),S8.set(a8(1.72,-.75,t.legs),0,0));let n=a8(.42,1,o8(0,.4,t.legs)),r=(this.iLeg+e)*16,a=this.M;for(let e=0;e<12;e++)a[r+e]*=n;a[r+13]=i+(a[r+13]-i)*n,a[r+14]=-.012+(a[r+14]- -.012)*n}let a=n.tail.n,o=t.tailPitch,s=Math.sin(t.tailRoll);for(let e=0;e<a;e++){let r=(e-(a-1)/2)/((a-1)/2),i=-r*(.05+t.spread*.62),c=Math.sin(i);T8.set(c,o-c*s-Math.abs(r)*t.spread*.1,Math.cos(i)).normalize(),w8.set(-s,1,0),C8.crossVectors(w8,T8).normalize(),w8.crossVectors(T8,C8),this.set(this.iTail+e,C8,w8,T8,E8.set(-r*-.008,.002,n.tail.z),!1)}let c=Math.max(0,Math.cos(t.phase))*t.amp,l=o8(0,1,i8(t.fold+c*.22)),u=t.dihedral+t.amp*Math.sin(t.phase),d=t.amp*.55*Math.sin(t.phase-1),f=a8(0,-.8,l*l),p=a8(u,0,l)+f,m=p+a8(d+t.bend*.1,0,l),h=a8(-.34-t.sweep*.5,-1.5,l),g=a8(.42+t.sweep*.25,1.42,l),_=a8(-.12-t.sweep*.75-t.brake*-.15,-1.54,l),v=ex.set(r.S[0],r.S[1],r.S[2]),y=(e,t,n)=>{let r=Math.cos(e);return n.set(r*Math.cos(t),r*Math.sin(t),Math.sin(e))};y(h,p,tx),y(g,p,nx),y(_,m,rx),ix.copy(v).addScaledVector(tx,r.hum),ax.copy(ix).addScaledVector(nx,r.fore),ox.copy(ax).addScaledVector(rx,r.hand);let b=r.nSec,x=r.nPri,S=t.twist;for(let e=0;e<b+x;e++){let n=e<b,i=n?e/(b-1):(e-b)/(x-1),a=n?a8(p,m,i*.3):m,o=n?a8(-1.62,-1.3,i):a8(-1.24,-.38-t.sweep*.72,this.primaryCurve[e-b]);o=a8(o,-1.545+(n?.05*i:.055-.05*i),l),n?e<3?E8.copy(v).lerp(ix,.3+e*.27):E8.copy(ix).lerp(ax,(e-3+.3)/(b-3)):E8.copy(ax).lerp(ox,(e-b+.3)/x),y(o,a,T8).negate(),sx.set(-Math.sin(a),Math.cos(a),0);let s=n?0:r.finger*i*(.16+t.bend*.1)*(1-l);T8.addScaledVector(sx,-s+S*(n?.5:1)+(l>.5?(e-b)*-6e-4:0)).normalize(),C8.crossVectors(sx,T8).normalize(),w8.crossVectors(T8,C8),E8.addScaledVector(sx,-.001),this.set(this.iF[0]+e,C8,w8,T8,E8,!1),this.set(this.iF[1]+e,C8,w8,T8,E8,!0)}this.tip.copy(E8).addScaledVector(T8,-r.pri[2]*.92);let C=this.stations;y(1.2,p,tx),y(_+1.35,m,nx),cx.copy(v).add(b8.set(.006,0,.022*(r.chord/.035)));for(let e=0;e<C.length;e++){let t=C[e],n=p;t.seg<0?(E8.copy(v).add(b8.set(-.012,0,-.03)),lx.copy(cx).add(b8.set(-.012,0,.004))):t.seg===0?(E8.copy(ix).lerp(ax,t.s),lx.copy(cx).lerp(ax,.12+.88*t.s),lx.addScaledVector(tx,r.chord*.42)):(n=m,E8.copy(ax).lerp(ox,t.s),lx.copy(E8).addScaledVector(nx,r.chord*a8(.55,.22,t.s))),T8.copy(lx).sub(E8);let i=T8.length(),a=r.chord*.3;i<a&&(y(1.2,n,T8),i=a),T8.normalize(),i=Math.max(i,a),sx.set(-Math.sin(n),Math.cos(n),0),C8.crossVectors(sx,T8).normalize(),w8.crossVectors(T8,C8).normalize(),this.set(this.iC[0]+e,C8,w8,T8,E8,!1,i),this.set(this.iC[1]+e,C8,w8,T8,E8,!0,i)}}},y8=new Ta,b8=new Q,x8=new Q,S8=new co,C8=new Q,w8=new Q,T8=new Q,E8=new Q,ex=new Q,tx=new Q,nx=new Q,rx=new Q,ix=new Q,ax=new Q,ox=new Q,sx=new Q,cx=new Q,lx=new Q,ux=class{wings;body;snake;eagle;t=0;larva;beetle;scorps=[];sting;warning;refuges=new es;hide=[];rockCover;shrubCover;moving;bounds=new Cc(new q,7);animals=new es;plumage;gaze=new q;constructor(e,t,n){let r=new Sd(1,9,6);this.plumage=y6(t.bark,0xffefde,`feathers`),this.plumage.vertexColors=!0,this.wings=v6(e,function(){let e=[],t=[],n=[];function r(r,i,a,o,s){for(let c of[0,1])e.push(r,a,i+c*o),n.push(r*.55,c),t.push(s,s*.79,s*.58)}r(0,-.48,0,.87,.17),r(.52,-.63,.15,1.12,.33),r(.81,-.5,.17,.94,.91),r(1.22,-.36,.13,.84,.58),r(1.62,-.35,.1,.74,.18);let i=[];for(let e=0;e<8;e+=2)i.push(e,e+1,e+2,e+1,e+3,e+2);for(let t=0;t<7;t++){let n=e.length/3,a=-.41+t*.116;r(1.44,a,.115,.16,.19),r(2.04+.25*Math.sin(t*.56),a*1.51-.18,.02+t*.016,.035,.075),i.push(n,n+1,n+2,n+1,n+3,n+2)}let a=new il;return a.setAttribute(`position`,new Y(e,3)),a.setAttribute(`color`,new Y(t,3)),a.setAttribute(`uv`,new Y(n,2)),a.setIndex(i),a.computeVertexNormals(),a}(),this.plumage,24),this.body=v6(e,r,y6(t.bark,9924177),40),this.snake=new pb(n,t.scale,t.scale_n),this.eagle=new v8(e,t.eagle),this.eagle.mesh.visible=!1,this.snake.place(-23,21,2),this.snake.update(.016,y),this.larva=r8(e,`grub`,4),this.beetle=r8(e,`beetle`,3);for(let t=0;t<3;t++){let t=new Tb(e);t.root.scale.setScalar(1),t.root.visible=!1,this.scorps.push(t)}this.sting=v6(e,r,xy(new yl({color:0xffb534}),{key:`sting-light`}),3),this.sting.frustumCulled=!1,this.warning=new iu(new xd(1,1).rotateX(-Math.PI/2),xy(new yl({color:0xe42f18,transparent:!0,opacity:.64,depthWrite:!1}),{key:`warning`,fragHead:`varying vec2 tailUV;`,vertHead:`varying vec2 tailUV;`,vert:{begin_vertex:`#C
 tailUV=uv;`},frag:{map_fragment:`
vec2 q=tailUV-.5;
q.x+=.058*sin(q.y*9.)+.1*(texture2D(uNoise,vWP.xz*.76).r-.5);
diffuseColor.a*=(1.-smoothstep(.03,.38,abs(q.x)))*(1.-smoothstep(.15,.5,abs(q.y)));`}})),e.add(this.warning,this.refuges,this.animals);let i=this.shrubCover=v6(this.refuges,l6(1),c6(t.bush),7),a=this.rockCover=v6(this.refuges,w6(2,3),y6(t.clay,0xa6653d),5,!0),[,o,s]=A;for(let e=0;e<7;e++)g6(i,o.x+Math.sin(e)*1.15,y(o.x,o.z),o.z+Math.cos(e),2.4,2.1,2,e);for(let e=0;e<5;e++)g6(a,s.x+.87*Math.sin(e*2),y(s.x,s.z),s.z+1+.52*Math.cos(e),.68,1.3+e*.42,.67,e);for(let[e,t,n]of[[i,o,3.4],[a,s,2.5]])this.hide.push(r=>{e.visible=Math.hypot(r.x-t.x,r.z-t.z-+(e===a))>n});let c=v6(this.animals,r,y6(t.bark,7426100),18);for(let e=0;e<2;e++){let t=-32+e*6,n=54+e*4,r=y(t,n);g6(c,t,r+3,n,1.65,1,.66),g6(c,t+1.67,r+5,n,.43,2.6,.42,0,-.29),g6(c,t+2.6,r+7.43,n,.7,.39,.38);for(let e=0;e<4;e++)g6(c,t+(e%2?1:-1),r+1.43,n+(e<2?.37:-.37),.14,1.58,.14)}let l=v6(e,new vd(1,0),xy(new of({color:6440761}),{key:`oryx`,vert:{begin_vertex:`#C
float d=length(instanceMatrix[3].xz-cameraPosition.xz);
transformed*=smoothstep(26.,49.,d);`}}),160);for(let[e,t,n]of[[-47,23,5],[39,81,4],[68,17,5]])for(let r=0;r<n;r++){let n=e+r*3.76,i=t+Math.sin(r*5+e)*4.4,a=y(n,i),o=.79+.33*Math.sin(r*1.1+t)**2;g6(l,n,a+1.94*o,i,1.42*o,.68*o,.5*o),g6(l,n+1.08*o,a+2.65*o,i,.37*o,.94*o,.34*o,0,-.45),g6(l,n+1.57*o,a+3.31*o,i,.61*o,.32*o,.28*o,0,-.32);for(let e of[-1,1]){g6(l,n+1.23*o,a+3.98*o,i+e*.18,.05,.88*o,.055,0,.43);for(let t of[-1,1])g6(l,n+t*.82*o,a+.89*o,i+e*.27,.105,1.17*o,.12,0,e*.18)}}this.moving=[this.wings,this.body,this.larva,this.beetle];for(let e of this.moving)e.frustumCulled=!1}bird(e,t,n,r,i,a,o=0){if(i>1){let s=this.eagle,c=s.pose;s.mesh.visible=!0,s.mesh.position.set(e,t,n),s.mesh.rotation.set(o*.35,r,.12*Math.sin(this.t*1.1),`YXZ`),s.mesh.scale.setScalar(i*3.5),c.dihedral=.09+a*.8,c.bend=.5,c.flutter=.6,c.spread=.35+o*.6,c.fold=o*.22,c.legs=o,c.headPitch=-.15*o,c.headYaw=-.22*o,s.apply(this.t)}else{g6(this.body,e,t,n,.19*i,.18*i,.71*i,r),g6(this.body,e+.62*i*Math.sin(r),t+.09*i,n+.62*i*Math.cos(r),.149*i,.16*i,.22*i,r);for(let o=-1;o<=1;o+=2)g6(this.wings,e,t,n,i*o,i,i,r,a*o)}}scorpions(e,t,n){let r=e.kind,i=e.round,a=e.time,o=e.foe,s=t.all[7+i];this.sting.count=0;for(let c=0;c<3;c++){let l=this.scorps[c],u=c===i,d=c<i&&r===`imitate`;if(l.root.visible=e.level===3&&e.mode===`play`&&(d||u&&r!==`dig`&&(r!==`uncover`||a>2.25)),!l.root.visible)continue;let f=r===`give`||r===`pluck`&&a>3||r===`lap`||r===`chew`||r===`snuggle`||r===`catch`&&a>1.6,p=r===`pin`&&!O(e);l.sting=u&&(r===`uncover`||r===`discover`||r===`pin`||r===`pluck`&&a<2.2),l.want.raise=p||l.sting&&r!==`pin`&&r!==`pluck`?1:.38,l.root.scale.setScalar(f?.62:r===`imitate`?.79:1),l.want.wave=p?.92:.18,l.want.flip=+(d||r===`chew`),l.speed=u&&r===`chase`?1.6:0;let m=l.root.position;if(d||r===`imitate`){let e=t.all[7+c].rig.pos,n=e.x+.09*Math.sin(c*4),r=e.z+.57+.08*c;m.set(n,y(n,r)+.035,r)}else f?m.copy((r===`lap`||r===`chew`||r===`catch`||r===`snuggle`||i===2?s:t.all[0]).rig.mouth):m.set(o.x,y(o.x,o.z)+.025,o.z);if(l.root.rotation.y=f?e.hero.yaw+1.57:Math.atan2(e.hero.x-m.x,e.hero.z-m.z),r===`pin`&&a%3.2>=1.25&&a%3.2<1.25+n&&l.strike(),l.update(n),l.sting&&l.want.raise>.9&&g6(this.sting,l.tip.x,l.tip.y,l.tip.z,.048,.056,.048),r===`pluck`&&a>2.2&&a<2.68){let e=(a-2.2)/.48;g6(this.sting,o.x+e*.8,m.y+.55*Math.sin(e*3.14),o.z,.036,.063,.036,0,e*7)}}this.sting.count&&_6(this.sting)}update(e,t,n,r,i){let a=e.time,o=e.kind,s=e.hero,c=e.target;if(this.t+=n,this.eagle.mesh.visible=!1,this.wings.count=this.body.count=this.larva.count=this.beetle.count=0,this.plumage.emissive.setHex(e.locked&&e.watch?0x995718:0),this.refuges.visible=e.level===4&&e.mode===`play`,this.animals.visible=e.level===2&&e.mode===`play`,this.refuges.visible)for(let e of this.hide)e(i);this.scorpions(e,t,n);let u=e.level===5&&e.mode===`play`&&!L(e);this.warning.visible=u&&(o===`dodge`||o===`hood`&&a>3),this.warning.visible&&(this.warning.position.set(s.x,y(s.x,s.z+1)+.1,s.z+1),this.warning.scale.set(1.55,1,3.7)),this.snake.mesh.visible=u||e.snake&&(o===`snake`||a<1.8);let d=hy.uHawk.value;if(d.w=0,hy.uShake.value.z=0,o===`flock`)for(let e=0;e<9;e++)this.bird(s.x+Math.sin(e)*3+a,y(s.x,s.z)+2+e*.17+a*.76,s.z+7+e,.83,.36,.78*Math.sin(e+a*13));if(o===`gift`&&a<7){let e=t.all[+(a<5.7)].rig.mouth;g6(this.larva,e.x,e.y,e.z,.34,.34,.34)}if(e.level===4&&e.mode===`play`){if(o===`march`||o===`carry`){let t=j[e.round],n=t.x+Math.cos(a*3)*.64,r=t.z+.55*Math.sin(a*3);e.round===1?g6(this.beetle,n,y(n,r),r,.42,.42,.42,a):this.bird(n,y(n,r)+.63+.2*Math.cos(6*a),r,a,.105,.9*Math.sin(25*a))}if(o===`stand`&&d.set(s.x+Math.sin(a*2)*5,s.z,.45,.8),e.round===3){let e=o===`sweep`?1-a*4:Math.max(.8,6-a*1.32),t=s.x-.3,n=s.z-e;this.bird(t,y(t,n)+(o===`sweep`?1.6:2.25+e*.39),n,0,1.73,.3*Math.sin(a*6),o===`sweep`?1:z((4.5-e)/3)),d.set(t,n,0,.95)}}if(o===`birds`)for(let t=0;t<9;t++)this.bird(c.x+Math.sin(t*47)*4,e.height+t*.28,c.z+Math.cos(15*t)*3,.9,.32,.71*Math.sin(a*17+t));if(o===`sky`&&!e.recover){let t=Math.atan2(s.x-c.x,s.z-c.z)+Math.cos(a*.74)*.84;this.bird(c.x,e.height,c.z,t,1.35,.19*Math.sin(a*3)),e.step===12&&d.set(s.x+Math.sin(a*1.4)*5,s.z-a%2,.28,.75)}if(e.alarm&&!e.snake){let t=e.yaw,n=(a-(e.late?1.25:.65))*12,r=e.actors[6],i=e.late&&e.kind===`flight`,o=(i?r.x:s.x)+Math.sin(t)*n,c=(i?r.z:s.z)+Math.cos(t)*n;this.bird(o,y(o,c)+3.9+Math.abs(n)*.35,c,t,1.6,.21*Math.sin(7*a),z(1.2-Math.abs(n)*.12)),d.set(o,c,t,.84)}if(this.snake.mesh.visible){let t=u?e.foe:o===`snake`?c:this.snake.pos;this.bounds.center.set(t.x,y(t.x,t.z)+1,t.z),this.snake.mesh.visible=r.intersectsSphere(this.bounds)}if(o===`gust`&&hy.uShake.value.set(s.x+15-a*3,s.z+3,2.6,4),u&&this.snake.mesh.visible){let t=this.snake,r=e.foe,i=r.x-t.pos.x,c=r.z-t.pos.z,l=Math.hypot(i,c),u=o===`leap`||o===`highest`||o===`counter`;l>3?t.place(r.x,r.z,Math.PI):l>.001?t.yaw=Math.atan2(i,c)+(u?Math.PI:0):o!==`retreat`&&(t.yaw=Math.atan2(s.x-t.pos.x,s.z-t.pos.z)),t.speed=l>3?0:Math.min(6,l/n)*(u?-1:1),t.want.hood=o===`retreat`?0:o===`call`?.17:1,t.want.rear=o===`retreat`?0:o===`call`?.24:o===`hood`||o===`dodge`?1:.82,t.want.strike=o===`dodge`?z((a-2.9)/.3):o===`counter`?z(1-a/.48):0,t.lookAt(o===`retreat`?null:this.gaze.set(s.x,y(s.x,s.z)+.7,s.z)),t.update(n,y)}else if(this.snake.mesh.visible){this.snake.want.strike=0;let t=this.snake,r=c.x,i=c.z,s=e.actors[6];if(o===`snake`){let e=r-t.pos.x,o=i-t.pos.z,s=Math.sqrt(e*e+o*o);s>2||a<n?t.place(r,i,-.94):s>.001&&(t.yaw=Math.atan2(e,o)),t.speed=Math.min(3.5,s/n),t.want.rear=z((a-6)/6),t.want.hood=z((a-7)/5)}else t.speed=-2.6,t.want.hood=1,t.want.rear=1;t.lookAt(this.gaze.set(s.x,y(s.x,s.z)+.55,s.z)),t.update(n,y),hy.uShake.value.set(t.head.x,t.head.z,1,2)}if(o===`pounce`||o===`unearth`&&a>1.09||o===`bite`&&a<.4){let e=o===`unearth`?l[1].x:o===`bite`?s.x:c.x,t=o===`unearth`?l[1].z:o===`bite`?s.z:c.z,n=y(e,t)+.15;g6(this.beetle,e,n-.15,t,.5,.5,.5,-a*1.26)}if((o===`eat`||o===`share`)&&a>=1.2)for(let e=0;e<(o===`share`?2:1);e++){let n=a-1.2-e*.45;if(n<0||n>1.3)continue;let r=t.all[e?6:0].rig.mouth,i=z((n-.19)*2.3),o=l[e?2:0],s=.36*(1-z((n-.8)*2));g6(this.larva,o.x+(r.x-o.x)*i,y(o.x,o.z)*(1-i)+r.y*i+Math.sin(i*Math.PI)*.12,o.z+(r.z-o.z)*i,s,s,s)}for(let e of this.moving)e.count&&_6(e)}},dx=class extends iu{data;constructor(e,t,n){let r=new em;r.setIndex(e.index);for(let[t,n]of Object.entries(e.attributes))r.setAttribute(t,n);let i=new mm(new Int16Array(n*8),8).setUsage(ui);r.setAttribute(`centerYaw`,new sl(i,4,0)),r.setAttribute(`span`,new sl(i,4,4));let a=t.onBeforeCompile;t.onBeforeCompile=(e,n)=>{a.call(t,e,n),e.vertexShader=`attribute vec4 centerYaw;attribute vec4 span;
`+e.vertexShader.replace(`#include <project_vertex>`,`
float ang=centerYaw.w/4096.;
transformed*=span.xyz/8192.;
transformed.xz=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*transformed.xz;
${t.userData.groundPatch?`transformed.y=dot(transformed.xz,span.yw/8192.);`:``}
transformed+=centerYaw.xyz/vec3(192.,512.,192.);
#include <project_vertex>`)},super(r,t),this.data=i,this.used=0,this.frustumCulled=!1}get used(){return this.geometry.instanceCount}set used(e){this.geometry.instanceCount=e}};function fx(e,t,n,r){let i=new dx(t,n,r);return e.add(i),i}function px(e,t,n,r,i,a,o,s=0,c=!1){let l=e.data.array,u=e.used++*8;l[u]=Math.round(t*192),l[u+1]=Math.round(n*512),l[u+2]=Math.round(r*192),l[u+3]=Math.round(s%(2*Math.PI)*4096),l[u+4]=Math.round(i*8192),l[u+5]=Math.round(a*8192),l[u+6]=Math.round(o*8192),c?l[u+5]=l[u+7]=0:e.material.userData.groundPatch?(l[u+5]=Math.round((y(t+.08,r)-y(t-.08,r))*51200),l[u+7]=Math.round((y(t,r+.08)-y(t,r-.08))*51200)):l[u+7]=0}function mx(e){e.data.clearUpdateRanges(),e.data.addUpdateRange(0,e.used*8),e.data.needsUpdate=!0}var hx=o(123);function gx(e,t,n){let r=new yl({color:e,transparent:!0,opacity:t,depthWrite:!1,side:2});return r.userData.groundPatch=n!==`glow`,xy(r,{key:n,vertHead:`varying vec2 local;`,fragHead:`varying vec2 local;`,vert:{begin_vertex:`#C
float twist=(fract(float(gl_InstanceID)*.618034)-.5)*${n===`glow`?`6.28`:`.48`};
local=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*(uv-.5);`},frag:{map_fragment:`
vec2 uvDust=local*.49+vWP.xz*.09,dxDust=dFdx(uvDust),dyDust=dFdy(uvDust);
if(dot(local,local)>=.25)discard;
vec2 warp=textureGrad(uNoise,uvDust,dxDust,dyDust).rg-.5;
vec2 q=local+warp*.093;
${n===`paw`?`
      vec2 foot=vec2(abs(q.x),q.y);
      float toe=min(length(foot-vec2(.10,-.20)),length(foot-vec2(.27,-.12)));
      float pad=length((foot-vec2(0.,.105))*vec2(.78,1.14));
      diffuseColor.a*=1.-smoothstep(.035,.22,min(pad,toe*1.88));`:`
      float d=length(q*vec2(.97,1.19));
      diffuseColor.a*=pow(1.-smoothstep(.0,.46,d),1.6)*(.86+.45*warp.y);`}
      diffuseColor.a*=1.-smoothstep(.38,.5,length(local));`}})}var _x=class{motes;sand;dots;prints;ring;ao;particles=Array.from({length:140},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:0}));changing;next=0;index=0;dust=0;lastStep=0;constructor(e){let t=new xd(1,1).rotateX(-Math.PI/2);this.prints=fx(e,t,gx(4793108,.57,`paw`),124),this.ao=fx(e,t,gx(1643791,.48,`feet`),32),this.motes=fx(e,new xd(1,1),gx(0xffe8b0,.6,`glow`),128),this.sand=fx(e,new vd(1,0),xy(new of({color:0xe49a55}),{key:`grains`}),140),this.dots=fx(e,new bd(1),xy(new yl({color:0xffda57}),{key:`path`}),180),this.ring=new iu(new xd(1.36,.76).rotateX(-Math.PI/2),xy(new yl({color:0xffcb50,side:2,transparent:!0,opacity:.82,depthWrite:!1}),{key:`goal`,vertHead:`varying vec2 signUV;`,fragHead:`varying vec2 signUV;`,vert:{begin_vertex:`#C
 signUV=uv-.5;`},frag:{map_fragment:`float x=abs(signUV.x),v=signUV.y+.22-x*.96;
diffuseColor.a*=(1.-smoothstep(.018,.14,abs(v)))*(1.-smoothstep(.19,.46,x));`}})),this.changing=[this.motes,this.sand,this.dots,this.ao],e.add(this.ring);for(let e of[this.ao,this.prints,this.sand,this.motes,this.dots])e.frustumCulled=!1}emit(e,t,n,r,i){let a=this.particles[this.next++%140];a.x=e,a.y=t,a.z=n,a.t=.25+hx()*.34,a.vx=-Math.sin(r)*i+hx()*2-1,a.vz=-Math.cos(r)*i+hx()*2-1,a.vy=hx()*i+1}foot(e,t,n,r,i){if(e.mode!==`play`||e.den||r<1)return;let a=this.prints;a.used=this.index++%124,px(a,t.x,t.y+.018,t.z,.125,1,.195,n+Math.PI),a.data.addUpdateRange((a.used-1)*8,8),a.data.needsUpdate=!0,a.used=Math.min(124,this.index),r>4&&this.emit(t.x,t.y,t.z,n,r*.2),i&&e.clock-this.lastStep>.128&&(e.sound(`step`),this.lastStep=e.clock)}update(e,t,n){let r=e.hero,a=e.clock,o=e.target,s=this.motes,c=this.sand,l=this.dots;s.used=l.used=c.used=this.ao.used=0,this.prints.visible=!e.den;for(let t=0;t<e.count;t++){let r=e.actors[t];if(r.sink>.62)continue;let i=n.all[t];if(!(!i.visible||r.carrier>=0||r.lift>.18||i.fade<.25)){if(!t&&!e.den)for(let e of i.rig.legs)e.planted&&px(this.ao,e.world.x,e.world.y+.016,e.world.z,.37,1,.49,r.yaw);else px(this.ao,r.x,e.den?r.floor+.02:y(r.x,r.z)+.025,r.z,.88*i.scale,1,1.31*i.scale,r.yaw,e.den);e.pulse>0&&e.level===5&&i.shown&&this.emit(r.x,y(r.x,r.z),r.z,r.yaw,1.6)}}if(e.den)for(let e=0;e<52;e++){let t=(e*.31+a*.14)%1;px(s,-4.3+t*2.7+.55*Math.sin(e*5+a),.3-3.1*t,-.6,.038,.038,1)}for(let t=0;!e.den&&t<52;t++){let n=r.x+(t*14.71+a*.48)%24-12,i=r.z+t*7.937%25-12,o=y(n,i)+1+t*.963%4+.4*Math.sin(a+t),c=.025+.047*(.5+.5*Math.sin(t*83+a));e.den||px(s,n,o,i,c,c,1,e.yaw)}if(e.kind===`dust`||e.kind===`gust`){let t=r.x+Math.sin(e.def.az)*21,n=r.z+Math.cos(e.def.az)*21;for(let r=0;r<55;r++){let i=(r/55+a*.23)%1,o=.34+1.7*i,c=i*8+a*5+r*.12;px(s,t+o*Math.sin(c),y(t,n)+i*7,n+o*Math.cos(c),o*.66*z(i*15),o*.84,1,e.yaw)}}for(this.dust+=t;this.dust>.018;){if(this.dust-=.018,r.pose===`dig`&&this.emit(r.x+.44*Math.sin(r.yaw),y(r.x,r.z)+.28,r.z+.44*Math.cos(r.yaw),r.yaw,2+hx()*3),e.den&&e.flash>0){let t=ue[e.rooms];this.emit(t.x+(hx()-.5)*t.rx,t.y,.12,0,.6)}e.kind===`sweep`&&this.emit(r.x+hx()*2-1,y(r.x,r.z)+.2,r.z,0,3),e.den&&e.time<3&&this.emit(hx()*4-2,-1.2,-hx()*1.2,0,.4)}for(let e of this.particles)if(e.t>0){e.t-=t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.vy-=16*t;let n=Math.min(.035,Math.max(.001,e.t*.21));px(c,e.x,e.y,e.z,n,n*.73,n)}if(this.ring.visible=e.live&&!e.watch&&!e.den,e.live&&!e.den){let t=i(r,e.via),n=t+i(e.via,o),c=Math.min(n,38);for(let i=0;i<100;i++){let s=(i*.39+a*1.72)%39;if(s>c||s<.45)continue;let u=s<=t,d=u?r:e.via,f=u?e.via:o,p=u?s/t:(s-t)/(n-t),m=d.x+(f.x-d.x)*p+.083*Math.cos(i*2.4),h=d.z+(f.z-d.z)*p+.083*Math.sin(i*1.4),g=e.watch&&!e.snake?y(r.x,r.z)+1.7+(e.height-y(r.x,r.z)-1.7)*s/n:y(m,h)+.113,_=(.022+.022*Math.sin(i*7.8)**2)*(e.idle>3?1.52:1);px(l,m,g+.03*Math.sin(i+a*7),h,_,_*.85,_*1.43,e.yaw+i*2.4)}let u=Math.atan2(o.x-r.x,o.z-r.z),d=o.x-.79*Math.sin(u),f=o.z-.79*Math.cos(u);if(this.ring.position.set(d,y(d,f)+.115,f),this.ring.rotation.set(-Math.atan((y(d,f+.2)-y(d,f-.2))*2.5),u,Math.atan((y(d+.2,f)-y(d-.2,f))*2.5),`ZXY`),this.ring.scale.setScalar((e.kind===`hole`?.87:1.05)+.045*Math.sin(a*5)),e.kind===`dig`)for(let t=0;t<27;t++){let n=(t/27+a*.55)%1,r=.17+n*.27;px(s,o.x+Math.sin(7*n+a)*.14+.26*n,y(o.x,o.z)+n*1.6,o.z+.12*Math.cos(t+a),r,r*.95,1,e.yaw)}}if(e.flash>0&&e.mode===`play`&&!e.den)for(let t=0;t<24;t++){let n=1.4-e.flash*3;px(l,r.x+n*Math.sin(t*2.4),y(r.x,r.z)+.54+t%5*n*.22,r.z+n*Math.cos(t*2.4),.039,.089,.039)}for(let e of this.changing)e.used&&mx(e)}},vx=e=>e*e*(3-2*e),yx=class{cam=new Cp(55,2,.045,330);dot=new q;marker={x:0,y:0,edge:!1,angle:0};width=915;height=412;resize(e,t){this.width=e,this.height=t,this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}update(e){let t=this.cam,n=e.hero,r=e.kind,i=vx(e.rise),a=e.yaw,o=z(n.speed/14),s=vx(e.intro),c=r===`highest`?39:55+o*3+i*5;if(t.fov!==c&&(t.fov=c,t.updateProjectionMatrix()),r===`title`){let r=Math.max(e.count>10?4.85:4.14,7.8/t.aspect)+.09*Math.sin(e.clock*.43),i=y(n.x,n.z),a=(e.data.stars[4]?-1:1)*r;t.position.set(n.x+a*.92,i+.86,n.z-r*.32),t.lookAt(n.x-.2,i+.86,n.z-.62)}else if(e.den){let[n,r,i]=pe[z(e.rooms,0,pe.length-1)],a=Math.tan(27.5*Math.PI/180),o=Math.max(i/(2*a*t.aspect),i*.42/(2*a));t.position.set(n,r+o*.1,o),t.lookAt(n,r,0)}else if(e.level===5&&r===`line`){let r=vx(z(e.time/10)),i=4.6+r*5.2,a=1.4+(1-r)*1.8,o=y(n.x,n.z);t.position.set(n.x+i*Math.sin(a),o+1.05+r*.6,n.z-i*Math.cos(a)),t.lookAt(n.x,o+.85,n.z)}else if(e.level===5&&r===`move`&&e.time>7&&e.time<16){let r=Math.sin((e.time-7)*Math.PI/9),i=3.12+r*6.5,o=a+r*1.48,s=n.x-7*r*Math.sin(a),c=n.z-7*r*Math.cos(a),l=s-i*Math.sin(o),u=c-i*Math.cos(o);t.position.set(l,Math.max(y(n.x,n.z),y(l,u))+1.4+r*.5,u),t.lookAt(s,y(s,c)+.9,c)}else if(e.level===5&&r!==`move`&&r!==`stand`&&r!==`gather`){let i=y(n.x,n.z),a=Math.max(6.3,13.8/t.aspect);if(r===`highest`){let r=vx(z((e.time-.94)/1.08)),o=n.x-6.5,s=n.z-a*1.56;t.position.set(o,Math.max(y(o,s)+.45,i-.96)+r*3.5,s),t.lookAt(n.x+.32,i+1.5-r*.93,n.z+.65+r*.5)}else t.position.set(n.x+3.1,i+2.35,n.z-a),t.lookAt(n.x+.1,i+.8,n.z+2)}else if(r===`discover`){let r=vx(z(e.time/5)),i=n.x+(e.foe.x-n.x)*r,o=n.z+(e.foe.z-n.z)*r;t.position.set(i-4*Math.sin(a),y(i,o)+2.6,o-4*Math.cos(a)),t.lookAt(i,y(i,o)+.46,o)}else if(e.level===3&&(r===`pin`&&e.dist<3||r===`pluck`||r===`chew`||r===`catch`||r===`imitate`||r===`lap`)){let e=r===`imitate`||r===`lap`,i=e?4.32:2.16,o=y(n.x,n.z);t.position.set(n.x-i*Math.sin(a+.63),o+(e?2.24:.96),n.z-i*Math.cos(a+.63)),t.lookAt(n.x+.57*Math.sin(a),o+(e?.8:.4),n.z+.57*Math.cos(a))}else if(e.level===2&&r===`hole`||r===`escape`||r===`sweep`){let e=y(n.x,n.z);t.position.set(n.x-5.6*Math.sin(a+.71),e+2.34,n.z-5.6*Math.cos(a+.71)),t.lookAt(n.x,e+1.22,n.z)}else if(e.reunion)t.position.set(3,y(0,0)+2.4,-5.1),t.lookAt(0,y(0,0)+.65,0);else{let r=y(n.x,n.z),c=r+.96-o*.18+i*.95,l=a-s*1.48,u=Math.sin(l),f=Math.cos(l),p=2.72+i*1.56+s*.68;for(let e of d){let t=n.x-e.x,r=n.z-e.z,i=t*u+r*f;i>0&&i<p+.65&&Math.abs(t*f-r*u)<.85&&(p=Math.min(p,Math.max(.84,i-.85)))}let m=n.x-p*u,h=n.z-p*f;t.position.set(m,Math.max(c,y(m,h)+.69),h);let g=e.kind===`flight`||e.recover?1.52:e.snake?1.53:e.step===12&&e.watch?1.94:1.73;t.lookAt(n.x,r+.77+(g-.77)*i+s*.1,n.z)}t.updateMatrixWorld(),e.live&&this.project(e)}project(e){let t=this.dot.set(e.target.x,e.height+(e.watch?.55:.93),e.target.z).applyMatrix4(this.cam.matrixWorldInverse),n=this.marker,r=this.width,i=this.height,a=t.z>=-.05;t.applyMatrix4(this.cam.projectionMatrix);let o=a?e.delta>0?-2:2:t.x,s=a?0:-t.y,c=r-116;n.angle=Math.atan2(s*i,o*r),n.edge=a||r*(1+o)*.5<106||r*(1+o)*.5>c||Math.abs(s)>1,n.x=z(r*(1+o)*.5,106,c),n.y=z(i*(1+s)*.5-25,n.x>r-190?130:Math.abs(n.x-r*.5)<120?105:80,i-(Math.abs(n.x-r*.5)>r*.5-165?166:49)),a&&(n.y=i*.42)}},bx=[1,5,10,16],xx=class e{scenery=new n3(this);r;scene=new ls;view=new yx;herd;sky;land;grass;den;wild;fx;fr=new od;pm=new Ta;focus=new q;head=new q;fullGrass;shortGrass;lastPit=-1;castDay=-1;castCount=-1;epoch=-1;g;frame=0;post;maps;detail;shadowTime=-1;get low(){return this.post.tier===`low`}static async create(t){let n=new dv({canvas:document.getElementById(`c`),antialias:!1,alpha:!1,depth:!1,powerPreference:`high-performance`});n.toneMapping=0,n.shadowMap.enabled=!0,n.shadowMap.type=1;let[r,i]=await Promise.all([m4.load(n).catch(()=>m4.load(n)),s2(n)]),a=new e(t,n,r,i);return await a.warm(),a}constructor(e,t,n,r){this.g=e,this.r=t,this.maps=r,this.post=new f3(t),this.post.resize(innerWidth,innerHeight),u4.a2c=this.post.rt.samples>0;let i=this.scene;(function(e,t){let n=e.shadowMap,r=n.render,i=by(t);n.render=(e,t,a)=>{i.visible=!0,r.call(n,e,t,a),i.visible=!1}})(t,i),this.sky=new S3(t,i),this.sky.setShadow(1024,26),this.land=new x6(i,r,this.scenery.ground),this.grass=new E6(this.land.root,r),this.fullGrass=this.grass.cells,this.den=new ib(i,r,this.scenery.ground),this.wild=new ux(this.land.root,r,i),this.fx=new _x(i),i.traverse(e=>{let t=e.material;t?.map?.userData.pending&&(t.visible=!1)}),this.scenery.bindFallbacks(),this.herd=new m4(t,i,n,_e.length),this.cast(),u4.tri=99e3,u4.shells=[13,6,2],u4.cover=1.58,this.resize()}detailed=!1;prepare(){return this.detail??=Promise.all([this.scenery.load(),c2(this.r,this.scene,this.maps)]).then(e=>{this.detailed=e.every(Boolean)}).catch(()=>{this.detailed=!1}).finally(()=>wy(this.r).dispose())}cast(){let e=this.herd,t=this.g;if(this.castCount!==t.count||this.castDay!==t.day){e.clear(),this.castDay=t.day,this.castCount=t.count;for(let n=0;n<t.count;n++){let r=_e[n],i=ve(n,t.day)*(n?1+.028*Math.sin(n*3.92):1),a=e.add(n>=7&&n<14&&i<.78?`kit`:`meerkat`,r.look,i),o=a.rig,s=o.update.bind(o),c=t.actors[n];o.update=(r,l,u=!0)=>{if(!a.visible)return;if(c.carrier>=0){let t=e.all[c.carrier].rig;o.pos.x=t.mouth.x,o.pos.z=t.mouth.z,o.yaw=t.yaw+Math.PI/2,c.carriedAt(t.mouth,i),o.airY=0,l=c.onFloor}let d=n>0&&c.carrier<0&&(!a.shown||a.dist>12)&&!c.lift;s(r,l,u&&(!d||(this.frame+n)%3==0||this.epoch!==t.epoch))},a.rig.phase=n*.618034%1,a.hero=n===0,a.rig.kink=r.kink,e.relook(a),a.rig.onFoot=(e,r,i,a)=>{t.mode===`play`&&!t.den&&a>0&&!c.lift&&c.carrier<0&&this.land.tread(r.x,r.z),this.fx.foot(t,r,i,a,n===0)}}}}resize(){let e=innerWidth,t=innerHeight;this.view.resize(e,t),this.post.resize(e,t),u4.asp=e/t,u4.tri=this.low?76e3:99e3}async warm(){let{r:e,scene:t,view:n,herd:r}=this;for(let e=0;e<18;e++)this.update(1/30);r.warm();let i=[1,0,2],a=new Sa(4,4,{type:this.post.rt.texture.type,format:this.post.rt.texture.format,samples:this.post.rt.samples}),o=[],s=[];t.traverse(e=>{let t=e;if(!t.isMesh&&!(e instanceof es)||t.isMesh&&!t.material.visible)return;let n=e.visible,r=e.frustumCulled;if(e.visible=!0,e.frustumCulled=!1,s.push(()=>{e.visible=n,e.frustumCulled=r}),t.geometry instanceof em&&!t.geometry.instanceCount){let e=t.geometry;e.instanceCount=1,s.push(()=>{e.instanceCount=0})}t instanceof nd&&t.count===0&&(t.count=1,s.push(()=>{t.count=0}))}),e.setRenderTarget(a),t.traverse(r=>{let a=r.material;if(!r.isMesh||!r.castShadow||!a.visible)return;let s=r.customDepthMaterial||new sf;s.colorWrite=!1,r.customDepthMaterial=s,s.side=a.shadowSide??i[a.side],s.map=a.map??null,s.alphaTest=a.alphaTest,r.material=s,o.push(e.compileAsync(r,n.cam,t)),r.material=a}),o.push(e.compileAsync(t,n.cam)),await Promise.all(o),e.render(t,n.cam),e.setRenderTarget(null);for(let e of s)e();a.dispose(),e.shadowMap.autoUpdate=!1,this.draw(1/60)}update(e){let t=this.g,n=t.hero,r=this.view.cam,i=this.herd,a=t.den?fe[0]:y;this.cast();let o=t.mode===`title`?t.data.stars[4]?`dusk`:`dawn`:t.stage.sky;u4.tri=t.level===5||t.level===3?69e3:this.low?76e3:99e3,this.sky.name!==o&&this.sky.set(o),hy.uTime.value=t.clock,hy.uFocus.value.set(n.x,a(n.x,n.z),n.z),this.sky.update(e,hy.uFocus.value),hy.uFog.value.x=(t.den?4e-4:this.sky.cur.fog*2.05)*(1-t.rise*.32),hy.uWind.value.set(1.3+t.rise*2,0,.4);let s=t.mode===`play`&&t.level===4&&t.round===3?t.kind===`cloud`?z(t.time*.32):1:0;this.sky.sun.intensity=this.sky.cur.sunI*(1-.58*s),this.r.toneMappingExposure=this.sky.cur.exp*(1-.23*s),hy.uCloud.value=this.sky.cur.cloud+.3*s,this.view.update(t),u4.tanH=Math.tan(r.fov*Math.PI/360),u4.pxm=this.post.rt.height/(2*u4.tanH),this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse));let c=this.epoch!==t.epoch;for(let o=0;o<i.all.length;o++){let s=i.all[o],l=t.actors[o],u=s.rig,d=u.want,f=l.pose;s.ground=t.den?l.onFloor:void 0,s.visible=l.sink<1.43,s.lit=t.den?1:.5;let p=l.x-n.x,m=l.z-n.z,h=p*Math.sin(t.yaw)+m*Math.cos(t.yaw),g=h>0&&h<4&&Math.abs(p*Math.cos(t.yaw)-m*Math.sin(t.yaw))<h*.577,_=o&&t.live&&!t.den&&l.carrier<0&&o!==t.carried;if(s.fade=_?z((Math.hypot(r.position.x-l.x,r.position.z-l.z)-1.38)/.85):1,_&&g&&t.level<5&&o!==7+t.round&&t.kind!==`carry`&&t.kind!==`rescue`&&(s.fade*=.12),!s.visible)continue;c&&(u.place(l.x,l.z,l.yaw,s.ground||a),u.w.stand=+(f===`stand`||f===`sun`||!o&&t.rise===1),u.w.sun=+(f===`sun`)),u.pos.x=l.x,u.pos.z=l.z,u.yaw=l.yaw,u.speed=l.speed,u.yawRate=l.rate,d.stand=+(f===`stand`||f===`sun`),d.sun=+(f===`sun`),d.feed=+(f===`feed`),d.dig=+(f===`dig`),d.sit=+(f===`sit`),d.lie=+(f===`lie`),d.shake=+(f===`shake`),d.crouch=+(f===`dive`),u.sink=l.sink,d.brace=+(f===`brace`),d.curl=+(f===`curl`),d.puff=+(f===`puff`),d.side=l.roll/1.42,u.tailUp=+(f===`puff`||t.kind===`lap`&&o===9),t.mode===`title`&&(o===6&&t.clock%10>7&&(d.stand=d.sun=0,d.side=.77,d.lie=1),o===3&&t.clock%8>6.6&&(d.shake=1,d.sun=0,d.sit=1));let v=!o&&t.kind===`bite`&&t.time<.4;if(d.air=+(v||f===`dive`||l.lift>.01||l.carrier>=0),u.airY=v?.38*Math.sin(t.time*7.85):l.lift,u.airPitch=f===`dive`?-.7:0,u.tuck=0,t.level===5&&f===`puff`&&(t.kind===`highest`||t.kind===`leap`||t.kind===`counter`)){let e=ce(t.time,t.kind,o),n=o*5%9/8;u.airPitch=(.42+.32*n)*(.54-z(e)),u.tuck=z(1-Math.abs(e-.43)*2.1)*(.24+.76*n),d.puff=1-.83*z(l.lift*3),d.crouch=(.44+.45*n)*z(1-Math.abs(e-1.01)*6)}if(u.headLow=o===6&&f===`sun`?z((Math.sin(t.clock*1.23)-.65)*3):0,u.jaw=f===`feed`?.36+.32*Math.sin(t.clock*25):0,u.wag=l.wag||(t.reunion||t.den?.47:0),!o&&t.watch)s.lookAt(this.head.set(n.x+Math.sin(t.yaw)*6,a(n.x,n.z)+(t.snake?.7:2.78),n.z+Math.cos(t.yaw)*6));else if(o&&t.startle>0||o===6&&t.kind===`share`)s.lookAt(this.head.set(n.x,a(n.x,n.z)+.8,n.z));else if(f===`puff`)s.lookAt(this.head.set(t.foe.x,y(t.foe.x,t.foe.z)+1.25,t.foe.z));else if(t.mode===`title`||f===`sun`){let e=Math.sin(t.clock*.86)*.67+.38*Math.tanh(5*Math.sin(t.clock*1.26)),r=Math.sin(t.clock*(.57+o%4*.08)+o*2.37);s.lookAt(this.head.set(n.x+(t.data.stars[4]?-7:7),a(n.x,n.z)+2.36+.74*r,n.z-1.65+e*3.4+r*2.9))}else t.kind===`flock`?s.lookAt(this.head.set(n.x+3,a(n.x,n.z)+6,n.z+12)):s.lookAt(null);t.level===5&&t.kind===`call`&&o===7&&t.time<e*1.1&&u.bark(),t.alarm&&t.time<e*1.1&&o===(t.level===1||t.retry?1:0)&&u.bark()}if(c){this.fx.prints.used=this.fx.index=0;for(let e of this.fx.particles)e.t=0}if(i.update(e,a,r,this.fr,26),this.epoch=t.epoch,c&&(this.land.update(t),this.lastPit=-1,t.level===4&&t.mode===`play`&&!t.den?(this.shortGrass??=this.fullGrass.map(e=>({...e,items:e.items.filter((e,t)=>t%2==0).map(e=>({...e,h:e.h*.44}))})),this.grass.cells=this.shortGrass):this.grass.cells=this.fullGrass,this.grass.short.value=this.grass.cells===this.fullGrass?1:.44,this.grass.lastX=999),t.level===1&&t.mode===`play`&&!t.den){let e=bx,n=this.land.pits;if(t.step!==this.lastPit||t.time<1.25&&e.includes(t.step)){this.lastPit=t.step,n.count=0;for(let r=+(t.step>=16);r<4&&e[r]<=t.step;r++){let i=e[r],a=t.stage.steps[i].from,o=z(i===t.step?t.time/1.2:1,.01,1);g6(n,a.x,y(a.x,a.z)+.01,a.z,o*.86,.35+o*.75,o*.86,r*1.7)}n.count&&(n.instanceMatrix.needsUpdate=!0)}}if(t.den){this.den.mark=t.digs===3?-1:t.rooms;for(let e=0;e<this.den.want.length;e++){let n=e<t.rooms?1:e>t.rooms?0:t.digs===1?.4:t.digs===2?.7:+(t.digs===3);this.den.want[e]=n,c&&(this.den.open[e]=n)}}this.den.update(t,i,e),t.den?this.wild.snake.mesh.visible=!1:(this.land.order(r,this.fr),this.land.scatter.update(r.position.x,r.position.z),(c||this.frame%2==0)&&this.grass.update(r,t.yaw),this.wild.update(t,i,e,this.fr,r.position)),this.scenery.update(e),this.fx.update(t,e,i)}draw(e){let t=this.epoch!==this.g.epoch;this.update(e),this.r.shadowMap.needsUpdate=this.frame++%2==0&&this.shadowTime!==this.g.clock||t,this.r.shadowMap.needsUpdate&&(this.shadowTime=this.g.clock);let n=this.g,r=this.view.cam,i=-this.focus.copy(hy.uFocus.value).addScaledVector(r.up,.62+n.rise*.52+n.hero.lift).applyMatrix4(r.matrixWorldInverse).z,a=n.watch||n.level===5||n.kind===`escape`||n.kind===`sweep`||n.kind===`discover`||n.kind===`imitate`||i>6;this.post.render(this.scene,r,Math.max(.5,i),n.den||n.kind===`highest`?0:a?.14:n.mode===`title`?.58:.91,this.fx.motes)}},Sx=class{free=new URLSearchParams(location.search).get(`uncap`)===`1`;eco=!1;last=0;lastRaf=0;due=0;gap=new Float32Array(24);gi=0;hz=16.7;get T(){return 1e3/(this.eco?30:60)}tick(e){let t=e-this.lastRaf;if(this.lastRaf=e,t>0&&t<100&&(this.gap[this.gi++%24]=t,this.gi%24==0&&(this.hz=this.mid())),!this.free){let t=this.T;if(e<this.due-this.hz*.45)return-1;let n=e-this.due;this.due=Math.abs(n)<this.hz*.3||n>t?e+t:this.due+t}let n=this.last?e-this.last:1e3/60;return this.last=e,n/1e3}mid(){let e=this.gap;for(let t=0;t<24;t++){let n=0;for(let r=0;r<24;r++)(e[r]<e[t]||e[r]===e[t]&&r<t)&&n++;if(n===11)return e[t]}return this.hz}rest(){this.last=this.lastRaf=this.due=0}},Cx=[`wind`,`birds`,`peep`,`step`,`dig`,`bite`,`kit`,`sky`,`snake`,`hiss`,`soil`,`heart`,`eagle`,`wing`,`win`],wx=class{ctx;clips=new Map;loops=new Map;running=!1;enabled=!0;last=0;start(){if(window.AudioContext){if(!this.ctx){let e=this.ctx=new AudioContext;for(let t of Cx)this.decode(e,t)}this.enabled&&this.resume(!0)}}requested=!1;music(){if(this.ctx&&!this.requested){this.requested=!0;for(let e of[`home`,`watch`,`cobra`])this.decode(this.ctx,e)}}async decode(e,t){for(let n=0;n<2;n++)try{let n=await fetch(`audio/`+t+`.mp3`);if(!n.ok)continue;let r=await e.decodeAudioData(await n.arrayBuffer());if(this.clips.set(t,r),t===`birds`||t===`wind`||t===`heart`||t===`home`||t===`watch`||t===`cobra`){let n=e.createGain(),i=e.createBufferSource();i.buffer=r,i.loop=!0,n.gain.value=0,i.connect(n).connect(e.destination),i.start(),this.loops.set(t,n)}return}catch{}}resume(e){let t=this.ctx;t&&(this.running=e&&this.enabled,this.running?t.resume().catch(()=>{}):t.suspend().catch(()=>{}))}play(e){let t=this.ctx,n=this.clips.get(e);if(!n||!t||!this.running)return;let r=t.createBufferSource(),i=t.createGain();r.buffer=n,i.gain.value=e===`step`?.18:e===`peep`?.27:.51,r.playbackRate.value=.96+Math.random()*.08,r.connect(i).connect(t.destination),r.start()}update(e){if(!this.ctx||e.clock<this.last+.16)return;this.last=e.clock;let t=this.ctx.currentTime,n=e.mode===`play`&&!e.den&&(e.level===2&&e.kind!==`kits`||e.level===4&&(e.watch||e.kind===`stand`)),r=e.mode===`play`&&!e.den&&e.level===5,i=e.alarm?.45:1;this.loops.get(`home`)?.gain.setTargetAtTime(e.den?.128:n||r?0:.32*i,t,.43),this.loops.get(`watch`)?.gain.setTargetAtTime(n?.34*i:0,t,.43),this.loops.get(`cobra`)?.gain.setTargetAtTime(r?.36*i:0,t,.43),this.loops.get(`wind`)?.gain.setTargetAtTime(e.den?.022:.15+.24*e.rise,t,.22),this.loops.get(`birds`)?.gain.setTargetAtTime(e.den||e.alarm||e.level===4&&(e.watch||e.kind===`stand`||e.round===3)||e.level===2&&e.step>=7?0:.175,t,.21),this.loops.get(`heart`)?.gain.setTargetAtTime(e.alarm?.48:e.watch?.14:0,t,.2)}},Tx={walk:`M8 29q-3-10 3-13t10 9l-1 9q-7 8-12-5ZM27 16q-1-8 5-8t7 10l-3 8q-8 4-9-10ZM11 40l6 1M29 32l5 1`,dig:`M8 11l5 13q2 6 9 5l12-4q4-3 0-6l-9 1 3-11M17 23l3 5m4-6 2 5m-20 10 8-3 7 5 11-4 10 2M36 10l3-3m0 8 4-1`,stand:`M10 40q8-2 8-12l2-12q-7-9 2-10 7-4 11 3l5 3-6 4-4 1 2 10-1 10 5 3H20M20 20l9 4 5-1M11 22V7m-5 6 5-6 5 6`,hill:`M4 38l12-17 9-2 7 5 12 14M23 16V6m-5 5 5-5 5 5M7 27l5-7`,sky:`M4 11q11-3 20 6 8-10 20-6l-10 5-6 7-4-3-4 3-6-7ZM20 28q4-4 8 0M14 33q10-9 20 0M8 39q16-14 32 0`,snake:`M5 34q4-8 12-3t13-1q5-5 2-11t5-7l5 4-5 3M9 39h31M9 20q4-4 8 0M5 15q8-8 16 0M3 9q10-9 20 0`,hole:`M4 36q1-15 12-18m15 0q12 4 13 18H4M15 35q3-13 10-13t9 13M24 4v13m-7-7 7 7 7-7`,pounce:`M4 28Q14 0 35 14l6 6m-1-10 1 10-10 1M31 29a7 6 0 1 0 1 0M25 32l-5-2m6 7-5 3m16-8 5-2m-5 7 5 3M7 38l8-6`,call:`M5 22l11-7 7 4 5 7-9 4-7-3-5 5M31 16q9 7 0 15M37 10q15 13 0 27`,look:`M3 24Q24 2 45 24Q24 46 3 24ZM17 24a7 7 0 1 0 14 0a7 7 0 1 0-14 0`,give:`M6 26l8 4h12q7-4 11-2l6 2-17 10-17-3M22 21Q4 9 16 6l6 4 6-4Q41 9 22 21Z`,pin:`M8 21q-10-9 0-14t9 5l-6 3M8 21q0 13 17 11l6-5 6 4 4-7M20 31l-5 9m10-8 5 8M30 4v16m-6-6 6 6 6-6`,brace:`M6 29q15-4 22 4t12-9l-5-6M13 5v16m-6-6 6 6 6-6M24 24l6-9 6-2`,block:`M10 6h28v14q-1 16-14 22Q10 36 10 20ZM4 22h18m-6-6 6 6-6 6`,dodge:`M5 24h38M14 14 5 24l9 10m20-20 9 10-9 10`,carry:`M5 16l7-6 10 3 7 7 10 2-4 6H18L9 24M24 28q-6 12 4 11t6-11`,hop:`M8 36q0-16 16-16t16 16M24 14V4m-6 6 6-6 6 6M4 41h40`,hand:`M16 24V8a4 4 0 0 1 8 0v12q4-5 7 0 5-3 7 2 7-1 6 7l-5 13H19L6 28q-2-8 5-6l5 5Z`,head:`M10 16Q1 5 14 7l4 4q6-3 12 0l5-4q12-1 4 10l-2 14-13 10-13-10ZM15 21l4 2m14-2-4 2m-7 8h4`,pause:`M17 11v26m14-26v26`,play:`M15 8l25 16-25 16Z`,home:`M5 22 24 6l19 16m-33-3v21h10V28h8v12h10V19`,next:`M9 9l19 15L9 39Zm28 0v30`,help:`M12 16C12 1 37 2 35 16c-1 8-11 7-11 15m0 7v1`,assist:`M5 24 15 34 41 9M7 38h32`,swap:`M6 15h35l-8-8m8 26H6l8 8`,sound:`M5 18h9L25 8v32L14 30H5ZM32 16q8 8 0 16m6-22q12 14 0 28`,eco:`M9 35Q2 10 40 7q1 32-27 30M7 42l22-24`,star:`M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2Z`,check:`M8 24l11 11L40 12`,arrow:`M8 24h31L27 12m12 12L27 36`},Ex={look:`轉頭看`,call:`叫`,give:`給`,pin:`撲`,brace:`壓尾巴`,block:`擋住`,dodge:`往後跳`,walk:`走向目標`,dig:`挖`,stand:`站直`,hill:`上土堆`,sky:`空中警報`,snake:`地面警報`,hole:`鑽洞`,pounce:`撲`,carry:`叼`,hop:`蹦`,pause:`暫停`,play:`繼續`,home:`回主頁`,next:`下一關`,help:`重看示範`,assist:`幫忙`,swap:`左右手互換`,sound:`聲音`,eco:`省電`,head:`家人`,star:`星星`},e5={};for(let e in Tx)e5[e]=`<svg aria-hidden="true" viewBox="0 0 48 48" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="`+(e===`hand`?`#fff4cc`:e===`star`||e===`play`||e===`next`?`currentColor`:`none`)+`"><path d="`+Tx[e]+`"/></svg>`;var $=e=>document.getElementById(e),t5=(e,t)=>{e.hidden===t&&(e.hidden=!t)},n5=(e,t,n,r=1)=>{t=Math.round(t),n=Math.round(n),r=Math.round(r*100)/100,(e.x!==t||e.y!==n||e.zoom!==r)&&(e.x=t,e.y=n,e.zoom=r,e.style.transform=`translate3d(`+t+`px,`+n+`px,0) scale(`+r+`)`)},r5=(e,t=e,n=``)=>`<button id="`+e+`" class="`+n+`" aria-label="`+Ex[t]+`">`+e5[t]+`</button>`,i5=(e,t)=>{e.dataset.key!==t&&(e.dataset.key=t,e.innerHTML=e5[t],e.setAttribute(`aria-label`,Ex[t]||t))},a5=parent!==window,o5=class{g;v;pointer=-1;x=0;y=0;drag=!1;side=!1;keys=new Set;cancel;vec=new q;lastMark=``;lastDist=-1;oldMode=``;oldAction=``;oldCount=-1;select=e=>this.g.play(e,0);pauseChanged=()=>{};settingsChanged=()=>{};constructor(e,t){this.g=e,this.v=t;let n=$(`ui`);n.innerHTML=`<div id="veil"></div><div id="cue"></div><div id="steps"><i></i><i></i><i></i></div><div id="stick" class="float"><i></i></div><button id="mark" class="float"><span></span><b></b><em>`+e5.arrow+`</em></button>`+r5(`act`,`dig`,`big float`)+`<div id="finger" class="float">`+e5.hand+`</div>`+r5(`pause`)+`<div id="chapters">`+[`dig`,`sky`,`pin`,`carry`,`snake`].map((e,t)=>r5(`chapter`+t,e)).join(``)+`</div>`+r5(`skip`,`next`)+`<div id="heads">`+(`<i>`+e5.head+`</i>`).repeat(18)+`</div><div id="won"><div id="stars">`+(`<i>`+e5.star+`</i>`).repeat(3)+`</div>`+r5(`next`,`next`,`big`)+`</div><div id="panel"><div id="options">`+r5(`home`)+r5(`swap`)+r5(`assist`)+r5(`resume`,`play`,`big`)+r5(`help`)+r5(`sound`)+r5(`eco`)+`</div></div>`+r5(`portal`,`home`),this.cancel=function(e){let t=new Map,n=-1e9,r=null;addEventListener(`pointerdown`,e=>r=e.target,!0),e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`)return;let n=(e=>!e?.closest||e.closest(`input,[data-act],[data-hold]`)?null:e.closest(`button`)||(e.closest(`.panel.on`)?e:null))(e.target);n&&t.set(e.pointerId,{t:n,x:e.clientX,y:e.clientY})},!0),addEventListener(`pointercancel`,e=>t.delete(e.pointerId),!0),addEventListener(`pointerup`,e=>{let r=t.get(e.pointerId);r&&(t.delete(e.pointerId),l2(e.clientX-r.x,e.clientY-r.y)>28||!r.t.isConnected||(n=performance.now(),r.t.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,clientX:e.clientX,clientY:e.clientY}))))},!0);let i=e=>{let t=e.target;return e.detail>0&&!!r&&!!t?.contains&&!t.contains(r)&&!r.contains(t)};return addEventListener(`click`,e=>{e.isTrusted&&(i(e)||performance.now()-n<600&&e.pointerType!==`mouse`&&!e.target?.closest?.(`input`))&&(e.stopImmediatePropagation(),e.preventDefault())},!0),()=>t.clear()}(n),$(`skip`).onclick=()=>e.den?ge(e,!0):e.requestHelp();for(let t=0;t<5;t++)$(`chapter`+t).onclick=()=>{e.mode===`title`&&!e.pause.stopped&&this.select(t+1)};$(`act`).onclick=()=>e.press(),$(`mark`).onclick=()=>e.tap(),$(`pause`).onclick=()=>this.pause(!0),$(`resume`).onclick=()=>this.pause(!1),$(`help`).onclick=()=>{e.show=!0,e.idle=0,this.pause(!1)},$(`portal`).onclick=()=>parent.postMessage({type:`portal-home`},location.origin),$(`home`).onclick=()=>{a5?parent.postMessage({type:`portal-home`},location.origin):(this.pause(!1),e.home())},$(`next`).onclick=()=>e.next();for(let[t,n]of Object.entries({swap:`left`,assist:`help`,sound:`sound`,eco:`eco`}))$(t).onclick=()=>{let t=e.data.settings;t[n]=!t[n],e.journal.write(),this.settingsChanged(),this.options()};let r=$(`c`);r.onpointerdown=n=>{this.pointer===-1&&!e.pause.stopped&&e.live&&(this.pointer=n.pointerId,r.setPointerCapture(n.pointerId),e.grab(),this.x=n.clientX,this.y=n.clientY,this.drag=!1,this.side=this.x<t.width/2!==e.data.settings.left)},r.onpointermove=t=>{if(t.pointerId!==this.pointer||e.pause.stopped)return;let n=t.clientX-this.x,r=this.y-t.clientY;if(Math.hypot(n,r)<6&&!this.drag||(this.drag=!0,!this.side&&!e.watch))return;let i=Math.max(42,Math.hypot(n,r));e.stick(n/i,r/i)},r.onpointerup=n=>{if(n.pointerId===this.pointer&&(this.pointer=-1,e.stick(0,0),!this.drag&&!e.pause.stopped)){let r=this.vec.set(2*n.clientX/t.width-1,1-2*n.clientY/t.height,.4).unproject(t.cam),i=t.cam.position;if(r.sub(i).normalize(),e.watch||e.action||r.y>=-.02){e.tap();return}for(let t=.25;t<55;t+=.25){let n=i.x+r.x*t,a=i.z+r.z*t;if(i.y+r.y*t<y(n,a)){e.tap(n,a);return}}e.tap()}},r.onlostpointercapture=r.onpointercancel=e=>{this.pointer===e.pointerId&&this.reset()},addEventListener(`keydown`,t=>{t.repeat||e.pause.hidden||e.pause.portal||(t.code===`Escape`&&e.mode===`play`?this.pause(!e.pause.manual):e.pause.stopped||(t.code===`Space`?(t.preventDefault(),e.mode===`title`?$(`play`).click():e.mode===`win`?e.next():e.press()):[`KeyW`,`KeyA`,`KeyS`,`KeyD`].includes(t.code)&&(e.grab(),this.keys.add(t.code),this.keyboard())))}),addEventListener(`keyup`,e=>{this.keys.delete(e.code)&&this.keyboard()}),addEventListener(`blur`,()=>this.reset()),this.options(),this.update()}options(){let e=this.g.data.settings;for(let[t,n]of Object.entries({swap:e.left,assist:e.help,sound:e.sound,eco:e.eco}))$(t).setAttribute(`aria-pressed`,String(n))}keyboard(){let e=this.keys;this.g.stick(+e.has(`KeyD`)-e.has(`KeyA`),+e.has(`KeyW`)-e.has(`KeyS`))}reset(){this.pointer=-1,this.keys.clear(),this.g.clear(),this.cancel()}pause(e){this.g.pause.manual=e,this.reset(),this.pauseChanged(),this.update()}update(){let e=this.g,t=this.v,n=t.width,r=t.height,i=t.marker,o=e.clock,s=e.live&&!e.pause.stopped,c=s&&e.demo,l=e.mode===`title`,u=e.mode===`win`;if(t5($(`title`),l),t5($(`portal`),l&&a5),t5($(`pause`),e.mode===`play`&&!e.pause.stopped),t5($(`panel`),e.pause.manual),t5($(`won`),u),t5($(`heads`),e.den&&!u),t5($(`skip`),(e.den||e.stuck)&&!u&&!e.pause.stopped),t5($(`chapters`),l&&!!e.data.stars[4]),u&&this.oldMode!==`win`){for(let t=0;t<3;t++)$(`stars`).children[t].classList.toggle(`on`,t<e.stars);i5($(`next`),e.level===it.length?`home`:`next`)}if(this.oldMode=e.mode,e.den){let t=Math.min(e.count,Math.floor(e.time*e.count/3.6));if(t!==this.oldCount){for(let n=0;n<18;n++){let r=$(`heads`).children[n];t5(r,n<e.count),r.classList.toggle(`on`,n<t)}this.oldCount=t}}let d=e.kind===`dive`?z((e.time-.33)*3):e.den||e.reunion?z(1-e.time*3):0;(d||$(`veil`).style.opacity!==`0`)&&($(`veil`).style.opacity=String(d)),t5($(`stick`),s&&!e.den),t5($(`mark`),s),t5($(`steps`),s&&!e.den);let f=e.kind===`pin`&&e.dist<1.65,p=f&&!e.action||e.kind===`hop`&&!ae(e),m=e.action===`sky`||e.action===`snake`;if(t5($(`finger`),c&&!p),t5($(`act`),s&&(!!e.action||f)),$(`act`).classList.toggle(`dim`,p),$(`act`).classList.toggle(`lit`,!p&&(f||e.kind===`hop`||m)),t5($(`cue`),c&&e.watch&&!e.locked),!s)return;let h=e.data.settings.left,g=z(r*.23,96,118),_=h?g/2+26:n-g/2-26,v=r-g/2-24,y=this.pointer!==-1&&this.side,b=y?this.x:h?n-90:90,x=y?this.y:r-81;if(n5($(`stick`),b-50,x-50),n5($(`stick`).firstElementChild,31*e.mx,-31*e.my),(e.action||f)&&(i5($(`act`),e.action||e.mark),n5($(`act`),_-g/2,v-g/2),this.oldAction!==e.action)){let e=$(`act`).style.transform;$(`act`).animate([.77,1.08,1].map(t=>({transform:e+` scale(`+t+`)`})),{duration:220})}this.oldAction=e.action;let S=$(`mark`);e.mark!==this.lastMark&&(i5(S.firstElementChild,e.mark),S.setAttribute(`aria-label`,Ex[e.mark]),this.lastMark=e.mark),this.lastDist!==Math.ceil(e.dist)&&(this.lastDist=Math.ceil(e.dist),S.children[1].textContent=String(this.lastDist)),t5(S.children[1],!e.den&&!e.def.instant);let C=S.lastElementChild;t5(C,i.edge),i.edge&&(C.style.transform=`rotate(`+i.angle+`rad)`),n5(S,i.x-28,i.y-28,1+.15*z(1-e.dist/10)+(e.idle>3?.045*Math.sin(6*o):0));for(let t=0;t<3;t++){let n=$(`steps`).children[t],r=t<e.slot?`ok`:t===e.slot?`on`:``;n.className!==r&&(n.className=r),i5(n,t<e.slot?`check`:e.steps[t])}if(c&&e.watch&&!e.locked){let t=$(`cue`),n=e.delta>0?`none`:`translateX(566.67%) scaleX(-1)`;t.style.transform!==n&&(t.style.transform=n)}if(c&&!p){let t=$(`finger`);t.classList.toggle(`aided`,e.helping);let n=m?Math.max(0,1-Math.abs(e.idle%1.35-.28)*5):.5-.5*Math.cos(o*4.6);if(e.action)n5(t,_-19,v-6+(m?(n-1)*32:n*7),1.15-.23*n);else{let r=e.watch?0:et(a(e.hero,e.via)-e.yaw),i=e.watch?-Math.sign(e.delta):-Math.sin(r),o=e.watch?0:-Math.cos(r);n5(t,b+i*n*46-19,x+o*n*46-6,1.12)}}}};async function s5(){let e;try{e=localStorage}catch{}let t=new at(new Te(e)),n=new Sx,r=new wx,i=document.getElementById(`play`),a=!1,o;t.pause.portal=i.dataset.paused===`1`,t.pause.hidden=document.hidden;let s=()=>{n.eco=t.data.settings.eco,r.enabled=t.data.settings.sound,r.resume(!t.pause.stopped)},c=()=>{n.rest(),o?.reset(),r.resume(!t.pause.stopped),a&&(f.post.timer.reset(),f.post.resolution.reset(),o.update(),!t.pause.stopped&&i.dataset.intent&&d())};addEventListener(`message`,e=>{parent!==window&&t.pause.message(e,parent,location.origin)&&c()}),document.addEventListener(`visibilitychange`,()=>{t.pause.hidden=document.hidden,c()});let l=!1,u;async function d(){t.pause.stopped||(r.start(),a&&!l&&t.mode===`title`&&(l=!0,i.classList.add(`wait`),f.prepare(),l=!1,t.pause.stopped||t.mode!==`title`||(delete i.dataset.intent,i.classList.remove(`wait`),r.music(),t.play(u,u?0:void 0),u=void 0,o.update(),n.rest())))}s(),addEventListener(`playgame`,d),addEventListener(`pointerdown`,()=>{!t.pause.stopped&&!r.ctx&&r.start()},{passive:!0});let f=await xx.create(t);t.sound=e=>r.play(e),o=new o5(t,f.view),o.pauseChanged=c;let p=()=>{f.resize(),f.post.resolution.reset(),n.rest()};o.select=e=>{u=e,i.dataset.intent=`1`,d()},o.settingsChanged=()=>{s(),p()},addEventListener(`resize`,p),p(),document.getElementById(`sky`).hidden=!0,document.getElementById(`c`).style.opacity=`1`,a=!0,i.dataset.intent&&d();function m(e=!1){t.journal.isolate(e),o.reset(),o.options()}function h(){let e=f.r.info.render,{tier:n,rt:r,hdr:i,timer:a,resolution:o}=f.post,{z:s,w:c}=r.viewport;return{detailed:f.detailed,quality:n,q:n,width:s,height:c,scale:o.scale,px:s+`x`+c,hdr:i,samples:r.samples,gpuMs:a.ms,tris:e.triangles,level:t.level,step:t.step,kind:t.kind,mode:t.mode,time:t.time,action:t.action,target:t.live?{...t.target,y:t.height}:null,marker:t.live?{...f.view.marker,icon:t.mark,distance:t.dist}:null,path:t.live?[{x:t.hero.x,z:t.hero.z},{...t.via},{...t.target}]:[],steps:t.live?[...t.steps]:[],active:t.slot,rooms:t.rooms,digs:t.digs,count:t.count,visible:f.herd.stats().shown,calls:e.calls,triangles:e.triangles,stars:t.stars,paused:t.pause.stopped,key:t.journal.key,programs:f.r.info.programs?.length}}let g=()=>(t.pause.stopped||f.draw(1/60),o.update(),n.rest(),h());function _(e=1,n=0){m(),f.prepare(),t.play(e,0);let r=typeof n==`number`?Se[e-1]?.[n]??n:t.stage.steps.findIndex(e=>e.kind===n);return r>0&&t.stage.steps[r]&&t.play(e,r),t.intro=0,t.snake&&t.watch&&(t.yaw+=t.delta,t.hero.yaw=t.yaw,t.guide()),g()}function v(e=1,n=!1){if(m(),t.pause.stopped)return h();n&&t.live&&!t.action&&t.tap();let r=Math.ceil(Math.min(600,e)*60);for(let e=1;e<=r;e++)t.tick(1/60),e%3==0&&e>r-90&&f.update(.05);return g()}let y=!1;window.__game={jump:_,stats:h,sim:v,key:()=>t.journal.key,scene:(e,n,r=0,i=0,a=0)=>{m(),f.prepare(),t.play(e,0);let o=t.stage.steps.findIndex(e=>e.kind===n&&(e.round??0)===i);if(o<0)throw Error(`Unknown scene `+[e,n,i]);if(t.play(e,o),t.intro=0,t.den)for(let e=0;e<Math.min(3,a);e++)ge(t);return v(r,n===`move`||n===`escape`||n===`return`||n===`pin`||n===`march`)},until:(e,t=0,n=0)=>(_(e,t),v(n)),fresh:()=>(m(!0),t.home(),y=!1,g()),auto:(e=!0)=>(m(),y=e,e&&t.mode===`title`&&(f.prepare(),t.play()),g())};let b=0,x=e=>{if(requestAnimationFrame(x),t.pause.stopped)return;let i=n.tick(e);if(i<0)return;let a=Math.min(.075,i);y&&t.clock>b+.48&&(b=t.clock,t.live&&t.tap()),t.tick(a);let s=f.post;n.free||(!n.eco&&s.resolution.tick(e,i)&&s.viewport(),s.timer.begin(e,1e3/(n.eco?30:60))),f.draw(a),s.timer.end(),o.update(),r.update(t)};requestAnimationFrame(x),window.Capacitor?.isNativePlatform?.()&&F(async()=>{let{App:e}=await import(`./esm-zfyBpkoy.js`);return{App:e}},__vite__mapDeps([0,1]),import.meta.url).then(({App:e})=>{e.addListener(`pause`,()=>{t.pause.hidden=!0,c()}),e.addListener(`resume`,()=>{t.pause.hidden=document.hidden,c()}),e.addListener(`backButton`,()=>{t.mode===`title`?e.exitApp():t.mode===`play`?o.pause(!t.pause.manual):(t.home(),o.update())})}).catch(()=>{})}export{s5 as start};