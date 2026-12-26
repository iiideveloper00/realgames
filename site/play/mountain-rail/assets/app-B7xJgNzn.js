import{C as va,a as iu,c as op,d as sp,f as i,g as a,h as o,i as s,l as c,m as l,n as u,o as d,p as f,r as p,t as m,u as h,y as g}from"./body-BB_FvgqB.js";import{C as _,D as v,S as y,T as b,_ as x,a as S,b as C,c as w,d as T,f as E,g as D,h as O,i as k,l as A,m as j,n as ee,o as M,p as te,s as ne,t as re,u as ie,v as ae,w as oe,y as se}from"./title-DmmHprLb.js";import{D as ce,O as N,S as le,T as ue,b as de,c as fe,d as pe,f as me,g as he,h as ge,l as _e,m as ve,n as ye,o as be,p as xe,r as Se,s as Ce,t as P,u as F,v as we,w as I,x as L,y as R}from"./route-3vB1Fw3b.js";var Te=`attached`,z=1e3,Ee=1001,et=1002,tt=1003,nt=1004,rt=1005,it=1006,at=1007,ot=1008,st=1009,ct=1010,lt=1011,ut=1012,dt=1013,ft=1014,pt=1015,mt=1016,ht=1017,gt=1018,_t=1020,vt=35902,yt=35899,bt=1021,xt=1022,St=1023,Ct=1026,wt=1027,Tt=1028,Et=1029,en=1030,tn=1031,nn=1033,rn=33776,an=33777,on=33778,sn=33779,cn=35840,ln=35841,un=35842,dn=35843,fn=36196,pn=37492,mn=37496,hn=37488,gn=37489,_n=37490,vn=37491,yn=37808,bn=37809,xn=37810,Sn=37811,Cn=37812,wn=37813,Tn=37814,En=37815,er=37816,tr=37817,nr=37818,rr=37819,ir=37820,ar=37821,or=36492,sr=36494,cr=36495,lr=36283,ur=36284,dr=36285,fr=36286,pr=2300,mr=2301,hr=2302,gr=2303,_r=2400,vr=2401,yr=2402,br=3200,xr=3201,Sr=`srgb`,Cr=`srgb-linear`,wr=`linear`,Tr=`srgb`,Er=7680,ei=35044,ti=35048,ni=2e3;function ri(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ii={};function ai(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function oi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=oi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=oi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function si(...e){let t=e.join(` `);t in ii||(ii[t]=!0,B(...e))}var ci={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ui=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),di=1234567,fi=Math.PI/180,pi=180/Math.PI;function mi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ui[e&255]+ui[e>>8&255]+ui[e>>16&255]+ui[e>>24&255]+`-`+ui[t&255]+ui[t>>8&255]+`-`+ui[t>>16&15|64]+ui[t>>24&255]+`-`+ui[n&63|128]+ui[n>>8&255]+`-`+ui[n>>16&255]+ui[n>>24&255]+ui[r&255]+ui[r>>8&255]+ui[r>>16&255]+ui[r>>24&255]).toLowerCase()}function hi(e,t,n){return Math.max(t,Math.min(n,e))}function gi(e,t){return(e%t+t)%t}function _i(e,t,n){return(1-n)*e+n*t}function vi(e){return 2**Math.floor(Math.log2(e))}function yi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function bi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function xi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=yi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Si={DEG2RAD:fi,RAD2DEG:pi,generateUUID:mi,clamp:hi,euclideanModulo:gi,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:_i,damp:function(e,t,n,r){return _i(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(gi(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(di=e);let t=di+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*fi},radToDeg:function(e){return e*pi},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:vi,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:xi,denormalize:bi},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ci=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ti.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ti.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wi.copy(this).projectOnVector(e),this.sub(wi)}reflect(e){return this.sub(wi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wi=new U,Ti=new Ci,Ei=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return si(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ea.makeScale(e,t)),this}rotate(e){return si(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ea.makeRotation(-e)),this}translate(e,t){return si(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ea=new Ei,ta=new Ei().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),na=new Ei().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ra=function(){let e={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ia(e.r),e.g=ia(e.g),e.b=ia(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=aa(e.r),e.g=aa(e.g),e.b=aa(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?wr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Cr]:{primaries:t,whitePoint:r,transfer:wr,toXYZ:ta,fromXYZ:na,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Sr},outputColorSpaceConfig:{drawingBufferColorSpace:Sr}},[Sr]:{primaries:t,whitePoint:r,transfer:Tr,toXYZ:ta,fromXYZ:na,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Sr}}}),e}();function ia(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function aa(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var oa,sa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{oa===void 0&&(oa=ri(`canvas`)),oa.width=e.width,oa.height=e.height;let t=oa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=oa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ri(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ia(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ia(t[e]/255)*255):t[e]=ia(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ca=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ca++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ua(r[t].image)):e.push(ua(r[t]))}else e=ua(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ua(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?sa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var da=0,fa=new U,pa=class e extends li{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ee,i=Ee,a=it,o=ot,s=St,c=st,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:da++}),this.uuid=mi(),this.name=``,this.source=new la(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ei,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fa).x}get height(){return this.source.getSize(fa).y}get depth(){return this.source.getSize(fa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case z:e.x-=Math.floor(e.x);break;case Ee:e.x=e.x<0?0:1;break;case et:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case z:e.y-=Math.floor(e.y);break;case Ee:e.y=e.y<0?0:1;break;case et:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pa.DEFAULT_IMAGE=null,pa.DEFAULT_MAPPING=300,pa.DEFAULT_ANISOTROPY=1;var ma=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=hi(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this.w=hi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this.w=hi(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ha=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:it,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ma(0,0,e,t),this.scissorTest=!1,this.viewport=new ma(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pa({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:it,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new la(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ga=class extends ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends pa{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tt,this.minFilter=tt,this.wrapR=Ee,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends pa{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tt,this.minFilter=tt,this.wrapR=Ee,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ya.setFromMatrixColumn(e,0).length(),i=1/ya.setFromMatrixColumn(e,1).length(),a=1/ya.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xa,e,Sa)}lookAt(e,t,n){let r=this.elements;return Ta.subVectors(e,t),Ta.lengthSq()===0&&(Ta.z=1),Ta.normalize(),Ca.crossVectors(n,Ta),Ca.lengthSq()===0&&(Math.abs(n.z)===1?Ta.x+=1e-4:Ta.z+=1e-4,Ta.normalize(),Ca.crossVectors(n,Ta)),Ca.normalize(),wa.crossVectors(Ta,Ca),r[0]=Ca.x,r[4]=wa.x,r[8]=Ta.x,r[1]=Ca.y,r[5]=wa.y,r[9]=Ta.y,r[2]=Ca.z,r[6]=wa.z,r[10]=Ta.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ya.set(r[0],r[1],r[2]).length(),o=ya.set(r[4],r[5],r[6]).length(),s=ya.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ba.copy(this);let c=1/a,l=1/o,u=1/s;return ba.elements[0]*=c,ba.elements[1]*=c,ba.elements[2]*=c,ba.elements[4]*=l,ba.elements[5]*=l,ba.elements[6]*=l,ba.elements[8]*=u,ba.elements[9]*=u,ba.elements[10]*=u,t.setFromRotationMatrix(ba),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ni,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ni,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ya=new U,ba=new W,xa=new U(0,0,0),Sa=new U(1,1,1),Ca=new U,wa=new U,Ta=new U,Ea=new W,eo=new Ci,to=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(hi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-hi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(hi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-hi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(hi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-hi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ea.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ea,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eo.setFromEuler(this),this.setFromQuaternion(eo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};to.DEFAULT_ORDER=`XYZ`;var no=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ro=0,io=new U,ao=new Ci,oo=new W,so=new U,co=new U,lo=new U,uo=new Ci,fo=new U(1,0,0),po=new U(0,1,0),mo=new U(0,0,1),ho={type:`added`},go={type:`removed`},_o={type:`childadded`,child:null},vo={type:`childremoved`,child:null},yo=!0,bo=!0,xo=class e extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=mi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new to,r=new Ci,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new Ei}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=yo,this.matrixWorldAutoUpdate=bo,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.multiply(ao),this}rotateOnWorldAxis(e,t){return ao.setFromAxisAngle(e,t),this.quaternion.premultiply(ao),this}rotateX(e){return this.rotateOnAxis(fo,e)}rotateY(e){return this.rotateOnAxis(po,e)}rotateZ(e){return this.rotateOnAxis(mo,e)}translateOnAxis(e,t){return io.copy(e).applyQuaternion(this.quaternion),this.position.add(io.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fo,e)}translateY(e){return this.translateOnAxis(po,e)}translateZ(e){return this.translateOnAxis(mo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oo.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oo.lookAt(co,so,this.up):oo.lookAt(so,co,this.up),this.quaternion.setFromRotationMatrix(oo),r&&(oo.extractRotation(r.matrixWorld),ao.setFromRotationMatrix(oo),this.quaternion.premultiply(ao.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ho),_o.child=e,this.dispatchEvent(_o),_o.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(go),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oo.multiply(e.parent.matrixWorld)),e.applyMatrix4(oo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ho),_o.child=e,this.dispatchEvent(_o),_o.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,lo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,uo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bo=e}};xo.DEFAULT_UP=new U(0,1,0);var So=class extends xo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Co={type:`move`},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new So,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new So,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new So,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Co)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new So;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},To={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Eo={h:0,s:0,l:0},es={h:0,s:0,l:0};function ts(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ra.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ra.workingColorSpace){return this.r=e,this.g=t,this.b=n,ra.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ra.workingColorSpace){if(e=gi(e,1),t=hi(t,0,1),n=hi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ts(i,r,e+1/3),this.g=ts(i,r,e),this.b=ts(i,r,e-1/3)}return ra.colorSpaceToWorking(this,r),this}setStyle(e,t=Sr){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sr){let n=To[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sr){return ra.workingToColorSpace(ns.copy(this),e),Math.round(hi(ns.r*255,0,255))*65536+Math.round(hi(ns.g*255,0,255))*256+Math.round(hi(ns.b*255,0,255))}getHexString(e=Sr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ra.workingColorSpace){ra.workingToColorSpace(ns.copy(this),t);let n=ns.r,r=ns.g,i=ns.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ra.workingColorSpace){return ra.workingToColorSpace(ns.copy(this),t),e.r=ns.r,e.g=ns.g,e.b=ns.b,e}getStyle(e=Sr){ra.workingToColorSpace(ns.copy(this),e);let t=ns.r,n=ns.g,r=ns.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Eo),this.setHSL(Eo.h+e,Eo.s+t,Eo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Eo),e.getHSL(es),Eo.s===0&&(Eo.h=es.h),es.s===0&&(es.h=Eo.h);let n=_i(Eo.h,es.h,t),r=_i(Eo.s,es.s,t),i=_i(Eo.l,es.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ns=new G;G.NAMES=To;var rs=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},is=class extends xo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new to,this.environmentIntensity=1,this.environmentRotation=new to,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},as=new U,os=new U,ss=new U,cs=new U,ls=new U,us=new U,ds=new U,fs=new U,ps=new U,ms=new U,hs=new ma,gs=new ma,_s=new ma,vs=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),as.subVectors(e,t),r.cross(as);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){as.subVectors(r,t),os.subVectors(n,t),ss.subVectors(e,t);let a=as.dot(as),o=as.dot(os),s=as.dot(ss),c=os.dot(os),l=os.dot(ss),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cs)!==null&&cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,cs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,cs.x),s.addScaledVector(a,cs.y),s.addScaledVector(o,cs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return hs.setScalar(0),gs.setScalar(0),_s.setScalar(0),hs.fromBufferAttribute(e,t),gs.fromBufferAttribute(e,n),_s.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(hs,i.x),a.addScaledVector(gs,i.y),a.addScaledVector(_s,i.z),a}static isFrontFacing(e,t,n,r){return as.subVectors(n,t),os.subVectors(e,t),as.cross(os).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return as.subVectors(this.c,this.b),os.subVectors(this.a,this.b),as.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ls.subVectors(r,n),us.subVectors(i,n),fs.subVectors(e,n);let s=ls.dot(fs),c=us.dot(fs);if(s<=0&&c<=0)return t.copy(n);ps.subVectors(e,r);let l=ls.dot(ps),u=us.dot(ps);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ls,a);ms.subVectors(e,i);let f=ls.dot(ms),p=us.dot(ms);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(us,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ds.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ds,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ls,a).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ys=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xs):xs.fromBufferAttribute(r,t),xs.applyMatrix4(e.matrixWorld),this.expandByPoint(xs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ss.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ss.copy(e.boundingBox)),Ss.applyMatrix4(e.matrixWorld),this.union(Ss)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,xs),xs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(nc),rc.subVectors(this.max,nc),Cs.subVectors(e.a,nc),ws.subVectors(e.b,nc),Ts.subVectors(e.c,nc),!sc(oc,Cs,ws,Ts,rc)))return!1;Es.subVectors(ws,Cs),ec.subVectors(Ts,ws),tc.subVectors(Cs,Ts);let t=[0,-Es.z,Es.y,0,-ec.z,ec.y,0,-tc.z,tc.y,Es.z,0,-Es.x,ec.z,0,-ec.x,tc.z,0,-tc.x,-Es.y,Es.x,0,-ec.y,ec.x,0,-tc.y,tc.x,0];return sc(t,Cs,ws,Ts,rc)?(ic.crossVectors(Es,ec),t=[ic.x,ic.y,ic.z],sc(t,Cs,ws,Ts,rc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bs=[new U,new U,new U,new U,new U,new U,new U,new U],xs=new U,Ss=new ys,Cs=new U,ws=new U,Ts=new U,Es=new U,ec=new U,tc=new U,nc=new U,rc=new U,ic=new U,ac=new U,oc=[1,0,0,0,1,0,0,0,1];function sc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ac.fromArray(e,a);let o=i.x*Math.abs(ac.x)+i.y*Math.abs(ac.y)+i.z*Math.abs(ac.z),s=t.dot(ac),c=n.dot(ac),l=r.dot(ac);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var cc=new U,lc=new H,uc=0,dc=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ei,this.updateRanges=[],this.gpuType=pt,this.version=0,this._normalizationScale=e===void 0?void 0:yi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix4(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyNormalMatrix(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.transformDirection(e),this.setXYZ(t,cc.x,cc.y,cc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?bi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xi(e,this.array):Math.round(e*t)}},fc=class extends dc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pc=class extends dc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends dc{constructor(e,t,n){super(new Float32Array(e),t,n)}},mc=new ys,hc=new U,gc=new U,_c=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hc.subVectors(e,this.center);let t=hc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(hc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hc.copy(e.center).add(gc)),this.expandByPoint(hc.copy(e.center).sub(gc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vc=0,yc=new W,bc=new xo,xc=new U,Sc=new ys,Cc=new ys,wc=new U,Tc=new U,Ec=new U,el=class e extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=mi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?pc:fc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ei().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yc.makeRotationFromQuaternion(e),this.applyMatrix4(yc),this}rotateX(e){return yc.makeRotationX(e),this.applyMatrix4(yc),this}rotateY(e){return yc.makeRotationY(e),this.applyMatrix4(yc),this}rotateZ(e){return yc.makeRotationZ(e),this.applyMatrix4(yc),this}translate(e,t,n){return yc.makeTranslation(e,t,n),this.applyMatrix4(yc),this}scale(e,t,n){return yc.makeScale(e,t,n),this.applyMatrix4(yc),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xc).negate(),this.translate(xc.x,xc.y,xc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Sc.setFromBufferAttribute(n),this.morphTargetsRelative?(Tc.addVectors(this.boundingBox.min,Sc.min),Ec.addVectors(this.boundingBox.max,Sc.max),this.boundingBox.expandByPoint(Tc),this.boundingBox.expandByPoint(Ec)):(this.boundingBox.expandByPoint(Sc.min),this.boundingBox.expandByPoint(Sc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _c);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(Sc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Cc.setFromBufferAttribute(n),this.morphTargetsRelative?(Tc.addVectors(Sc.min,Cc.min),Ec.addVectors(Sc.max,Cc.max),Sc.expandByPoint(Tc),Sc.expandByPoint(Ec)):(Sc.expandByPoint(Cc.min),Sc.expandByPoint(Cc.max))}Sc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wc.fromBufferAttribute(a,t),o&&(xc.fromBufferAttribute(e,t),wc.add(xc)),r=Math.max(r,n.distanceToSquared(wc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new dc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new dc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wc.fromBufferAttribute(e,t),wc.normalize(),e.setXYZ(t,wc.x,wc.y,wc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new dc(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},tl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ei,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nl(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=mi()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var rl=new U,il=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:yi(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rl.fromBufferAttribute(this,t),rl.applyMatrix4(e),this.setXYZ(t,rl.x,rl.y,rl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rl.fromBufferAttribute(this,t),rl.applyNormalMatrix(e),this.setXYZ(t,rl.x,rl.y,rl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rl.fromBufferAttribute(this,t),rl.transformDirection(e),this.setXYZ(t,rl.x,rl.y,rl.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ai(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new dc(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ai(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?bi(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?xi(e,this.data.array):Math.round(e*t)}},al=new U,ol=new U,sl=new Ei,cl=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=al.subVectors(n,t).cross(ol.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(al),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sl.getNormalMatrix(e),r=this.coplanarPoint(al).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ll=0,ul=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ll++}),this.uuid=mi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},dl=class extends ul{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fl,pl=new U,ml=new U,hl=new U,gl=new H,_l=new H,vl=new W,yl=new U,bl=new U,xl=new U,Sl=new H,Cl=new H,wl=new H,Tl=class extends xo{constructor(e=new dl){if(super(),this.isSprite=!0,this.type=`Sprite`,fl===void 0){fl=new el;let e=new tl(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);fl.setIndex([0,1,2,0,2,3]),fl.setAttribute(`position`,new il(e,3,0,!1)),fl.setAttribute(`uv`,new il(e,2,3,!1))}this.geometry=fl,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ml.setFromMatrixScale(this.matrixWorld),vl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hl.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ml.multiplyScalar(-hl.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;El(yl.set(-.5,-.5,0),hl,a,ml,r,i),El(bl.set(.5,-.5,0),hl,a,ml,r,i),El(xl.set(.5,.5,0),hl,a,ml,r,i),Sl.set(0,0),Cl.set(1,0),wl.set(1,1);let o=e.ray.intersectTriangle(yl,bl,xl,!1,pl);if(o===null&&(El(bl.set(-.5,.5,0),hl,a,ml,r,i),Cl.set(0,1),(o=e.ray.intersectTriangle(yl,xl,bl,!1,pl))===null))return;let s=e.ray.origin.distanceTo(pl);s<e.near||s>e.far||t.push({distance:s,point:pl.clone(),uv:vs.getInterpolation(pl,yl,bl,xl,Sl,Cl,wl,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function El(e,t,n,r,i,a){gl.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?_l.copy(gl):(_l.x=a*gl.x-i*gl.y,_l.y=i*gl.x+a*gl.y),e.copy(t),e.x+=_l.x,e.y+=_l.y,e.applyMatrix4(vl)}var eu=new U,tu=new U,nu=new U,ru=new U,t=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,eu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=eu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(eu.copy(this.origin).addScaledVector(this.direction,t),eu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tu.copy(e).add(t).multiplyScalar(.5),nu.copy(t).sub(e).normalize(),ru.copy(this.origin).sub(tu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(nu),o=ru.dot(this.direction),s=-ru.dot(nu),c=ru.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tu).addScaledVector(nu,d),f}intersectSphere(e,t){if(e.radius<0)return null;eu.subVectors(e.center,this.origin);let n=eu.dot(this.direction),r=eu.dot(eu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,eu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,N=ee-ne*M,le=ce*se-N*oe,ue=ie*N-ae*ce,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},au=class extends ul{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new to,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ou=new W,su=new t,cu=new _c,lu=new U,uu=new U,du=new U,fu=new U,pu=new U,mu=new U,hu=new U,gu=new H,_u=new H,vu=new H,yu=new ma,bu=new ma,xu=new U,Su=new U,q=class extends xo{constructor(e=new el,t=new au){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(yu.fromBufferAttribute(a[e],t),o?bu.addScaledVector(yu,r):bu.addScaledVector(yu.sub(n),r))}n.add(bu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cu.copy(n.boundingSphere),cu.applyMatrix4(i),su.copy(e.ray).recast(e.near),cu.containsPoint(su.origin)===!1&&(su.intersectSphere(cu,lu)===null||su.origin.distanceToSquared(lu)>(e.far-e.near)**2)||(ou.copy(i).invert(),su.copy(e.ray).applyMatrix4(ou),(n.boundingBox===null||su.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,su)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Cu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,uu),e.getVertexAttribute(`position`,c,du),e.getVertexAttribute(`position`,l,fu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Su.copy(s),Su.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Su);return c<n.near||c>n.far?null:{distance:c,point:Su.clone(),object:e}}(e,t,n,r,uu,du,fu,xu);if(u){let t=new U;vs.getBarycoord(xu,uu,du,fu,t),i&&(e.getVertexAttribute(`uv`,s,gu),e.getVertexAttribute(`uv`,c,_u),e.getVertexAttribute(`uv`,l,vu),u.uv=new H().addScaledVector(gu,t.x).addScaledVector(_u,t.y).addScaledVector(vu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gu),e.getVertexAttribute(`uv1`,c,_u),e.getVertexAttribute(`uv1`,l,vu),u.uv1=new H().addScaledVector(gu,t.x).addScaledVector(_u,t.y).addScaledVector(vu,t.z)),o&&(e.getVertexAttribute(`normal`,s,pu),e.getVertexAttribute(`normal`,c,mu),e.getVertexAttribute(`normal`,l,hu),u.normal=new U().addScaledVector(pu,t.x).addScaledVector(mu,t.y).addScaledVector(hu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};vs.getNormal(uu,du,fu,n.normal),u.face=n,u.barycoord=t}return u}var wu=new ma,Tu=new ma,Eu=new ma,ed=new ma,td=new ma,nd=new U,rd=new _c,id=new W,ad=new t,od=class extends q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=Te,this.bindMatrix=new W,this.bindMatrixInverse=new W,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ys),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nd),this.boundingBox.expandByPoint(nd)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _c),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,nd),this.boundingSphere.expandByPoint(nd)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rd.copy(this.boundingSphere),rd.applyMatrix4(r),e.ray.intersectsSphere(rd)!==!1&&(id.copy(r).invert(),ad.copy(e.ray).applyMatrix4(id),this.boundingBox===null||ad.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ad))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(td.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,td),n.x=td.x,n.y=td.y,n.z=td.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ma,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Tu.fromBufferAttribute(r.attributes.skinIndex,e),Eu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(wu.copy(t),t.set(0,0,0,0)):(wu.set(t.x,t.y,t.z,1),t.set(0,0,0)),wu.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Eu.getComponent(e);if(r!==0){let i=Tu.getComponent(e);ed.copy(wu).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ed,r)}}return t.isVector4&&(t.w=wu.w),t.applyMatrix4(this.bindMatrixInverse)}},sd=class extends xo{constructor(){super(),this.isBone=!0,this.type=`Bone`}},cd=class extends pa{constructor(e=null,t=1,n=1,r,i,a,o,s,c=tt,l=tt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ld=new W,ud=new W,dd=class e{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new W)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new W;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ud;ld.multiplyMatrices(i,t[r]),ld.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new cd(t,e,e,St,pt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new sd),this.bones.push(i),this.boneInverses.push(new W().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},fd=class extends dc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pd=new W,md=new W,hd=[],gd=new ys,_d=new W,vd=new q,yd=new _c,bd=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_d)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pd),gd.copy(e.boundingBox).applyMatrix4(pd),this.boundingBox.union(gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _c),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pd),yd.copy(e.boundingSphere).applyMatrix4(pd),this.boundingSphere.union(yd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vd.geometry=this.geometry,vd.material=this.material,vd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yd.copy(this.boundingSphere),yd.applyMatrix4(n),e.ray.intersectsSphere(yd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pd),md.multiplyMatrices(n,pd),vd.matrixWorld=md,vd.raycast(e,hd);for(let e=0,n=hd.length;e<n;e++){let n=hd[e];n.instanceId=i,n.object=this,t.push(n)}hd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cd(new Float32Array(r*this.count),r,this.count,Tt,pt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xd=new _c,Sd=new H(.5,.5),Cd=new U,wd=class{constructor(e=new cl,t=new cl,n=new cl,r=new cl,i=new cl,a=new cl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xd)}intersectsSprite(e){return xd.center.set(0,0,0),xd.radius=.7071067811865476+Sd.distanceTo(e.center),xd.applyMatrix4(e.matrixWorld),this.intersectsSphere(xd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cd.x=r.normal.x>0?e.max.x:e.min.x,Cd.y=r.normal.y>0?e.max.y:e.min.y,Cd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new W,Ed=class e{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wd),n[e].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ef=class extends ul{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tf=new U,nf=new U,rf=new W,af=new t,of=new _c,sf=new U,cf=new U,lf=class extends xo{constructor(e=new el,t=new ef){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)tf.fromBufferAttribute(t,e-1),nf.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=tf.distanceTo(nf);e.setAttribute(`lineDistance`,new K(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),of.copy(n.boundingSphere),of.applyMatrix4(r),of.radius+=i,e.ray.intersectsSphere(of)===!1)return;rf.copy(r).invert(),af.copy(e.ray).applyMatrix4(rf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=uf(this,e,af,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=uf(this,e,af,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=uf(this,e,af,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=uf(this,e,af,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function uf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(tf.fromBufferAttribute(s,i),nf.fromBufferAttribute(s,a),n.distanceSqToSegment(tf,nf,sf,cf)>r)return;sf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(sf);if(!(c<t.near||c>t.far))return{distance:c,point:cf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var df=new U,ff=new U,pf=class extends lf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)df.fromBufferAttribute(t,e),ff.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+df.distanceTo(ff);e.setAttribute(`lineDistance`,new K(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},mf=class extends ul{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hf=new W,gf=new t,_f=new _c,vf=new U,yf=class extends xo{constructor(e=new el,t=new mf){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_f.copy(n.boundingSphere),_f.applyMatrix4(r),_f.radius+=i,e.ray.intersectsSphere(_f)===!1)return;hf.copy(r).invert(),gf.copy(e.ray).applyMatrix4(hf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);vf.fromBufferAttribute(l,n),bf(vf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)vf.fromBufferAttribute(l,a),bf(vf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bf(e,t,n,r,i,a,o){let s=gf.distanceSqToPoint(e);if(s<n){let n=new U;gf.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xf=class extends pa{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sf=class extends pa{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cf=class extends pa{constructor(e,t,n=ft,r,i,a,o=tt,s=tt,c,l=Ct,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wf=class extends Cf{constructor(e,t=ft,n=301,r,i,a=tt,o=tt,s,c=Ct){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tf=class extends pa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ef=class e extends el{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ep=class e extends el{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},tp=class e extends el{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},np=class e extends el{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rp=class e extends el{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ip=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(hi(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(hi(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ap=class extends ip{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends ap{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var cp=new U,lp=new U,up=new r,dp=new r,fp=new r,pp=class extends ip{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(lp.subVectors(n[0],n[1]).add(n[0]),s=lp);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(cp.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=cp),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),up.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),dp.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),fp.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(up.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),dp.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),fp.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(up.calc(o),dp.calc(o),fp.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function hp(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function gp(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var _p=class extends ip{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(gp(e,n.x,r.x,i.x,a.x),gp(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vp=class extends ip{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(gp(e,n.x,r.x,i.x,a.x),gp(e,n.y,r.y,i.y,a.y),gp(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yp=class extends ip{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bp=class extends ip{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xp=class extends ip{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(hp(e,n.x,r.x,i.x),hp(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sp=class extends ip{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(hp(e,n.x,r.x,i.x),hp(e,n.y,r.y,i.y),hp(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cp=class extends ip{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(mp(a,o.x,s.x,c.x,l.x),mp(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},wp=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:pp,CubicBezierCurve:_p,CubicBezierCurve3:vp,EllipseCurve:ap,LineCurve:yp,LineCurve3:bp,QuadraticBezierCurve:xp,QuadraticBezierCurve3:Sp,SplineCurve:Cp}),Tp=class extends ip{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new wp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new wp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ep=class extends Tp{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yp(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new xp(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new _p(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Cp([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ap(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},em=class extends Ep{constructor(e){super(e),this.uuid=mi(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ep().fromJSON(n))}return this}};function tm(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=nm(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=nm(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(pm(o))}i.sort(lm);for(let e=0;e<i.length;e++)n=um(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return im(a,o,n,s,c,l,0),o}function nm(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=wm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=wm(i/r|0,e[i],e[i+1],a);return a&&vm(a,a.next)&&(Tm(a),a=a.next),a}function rm(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(vm(n,n.next)||_m(n.prev,n,n.next)===0)){if(Tm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function im(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=fm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?om(e,r,i,a):am(e))t.push(c.i,e.i,l.i),Tm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=sm(rm(e),t),im(e,t,n,r,i,a,2)):o===2&&cm(e,t,n,r,i,a):im(rm(e),t,n,r,i,a,1);break}}}function am(e){let t=e.prev,n=e.next;if(_m(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&hm(r,o,i,s,a,c,p.x,p.y)&&_m(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function om(e,t,n,r){let i=e.prev,a=e.next;if(_m(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=fm(f,p,t,n,r),_=fm(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&hm(o,l,s,u,c,d,v.x,v.y)&&_m(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&hm(o,l,s,u,c,d,y.x,y.y)&&_m(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&hm(o,l,s,u,c,d,v.x,v.y)&&_m(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&hm(o,l,s,u,c,d,y.x,y.y)&&_m(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sm(e,t){let n=e;do{let r=n.prev,i=n.next.next;!vm(r,i)&&ym(r,n,n.next,i)&&Sm(r,i)&&Sm(i,r)&&(t.push(r.i,n.i,i.i),Tm(n),Tm(n.next),n=e=i),n=n.next}while(n!==e);return rm(n)}function cm(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&gm(o,e)){let s=Cm(o,e);o=rm(o,o.next),s=rm(s,s.next),im(o,t,n,r,i,a,0),im(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function lm(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function um(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(vm(e,n))return n;do{if(vm(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&mm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Sm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&dm(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Cm(n,e);return rm(r,r.next),rm(n,n.next)}function dm(e,t){return _m(e.prev,e,t.prev)<0&&_m(t.next,e,e.next)<0}function fm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function pm(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function mm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function hm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&mm(e,t,n,r,i,a,o,s)}function gm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ym(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Sm(e,t)&&Sm(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(_m(e.prev,e,t.prev)||_m(e,t.prev,t))||vm(e,t)&&_m(e.prev,e,e.next)>0&&_m(t.prev,t,t.next)>0)}function _m(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vm(e,t){return e.x===t.x&&e.y===t.y}function ym(e,t,n,r){let i=xm(_m(e,t,n)),a=xm(_m(e,t,r)),o=xm(_m(n,r,e)),s=xm(_m(n,r,t));return!!(i!==a&&o!==s||i===0&&bm(e,n,t)||a===0&&bm(e,r,t)||o===0&&bm(n,e,r)||s===0&&bm(n,t,r))}function bm(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function xm(e){return e>0?1:e<0?-1:0}function Sm(e,t){return _m(e.prev,e,e.next)<0?_m(e,t,e.next)>=0&&_m(e,e.prev,t)>=0:_m(e,t,e.prev)<0||_m(e,e.next,t)<0}function Cm(e,t){let n=Em(e.i,e.x,e.y),r=Em(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function wm(e,t,n,r){let i=Em(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Tm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Em(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var eh=class{static triangulate(e,t,n=2){return tm(e,t,n)}},th=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];nh(e),rh(n,e);let a=e.length;t.forEach(nh);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,rh(n,t[e]);let o=eh.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function nh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function rh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ih=class e extends el{constructor(e=new em([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ah:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;th.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];th.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=th.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=th.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){N(e),N(t),N(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){N(e),N(t),N(a),N(t),N(i),N(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function N(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new wp[i.type]().fromJSON(i)),new e(r,t.options)}},ah={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}},oh=class e extends rp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sh=class e extends el{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=hi(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ch=class e extends el{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},lh=class e extends el{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},uh=class e extends el{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},dh=class e extends el{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},fh=class e extends el{constructor(e=new Sp(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new wp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ph(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hh(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mh(e){let t={};for(let n=0;n<e.length;n++){let r=ph(e[n]);for(let e in r)t[e]=r[e]}return t}function hh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ra.workingColorSpace}var _h={clone:ph,merge:mh},vh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bh=class extends ul{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vh,this.fragmentShader=yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ph(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ma().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ei().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xh=class extends bh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sh=class extends ul{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new to,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ch=class extends ul{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=br,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wh=class extends ul{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Th(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Eh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var eg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tg=class extends eg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_r,endingEnd:_r}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vr:i=e,o=2*t-n;break;case yr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case vr:a=e,s=2*n-t;break;case yr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ng=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rg=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ig=class extends eg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sg(n,t,g,y,r);i[p]=ag(x,o,_,b,m)}return i}};function ag(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function og(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ag(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=og(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Th(t,this.TimeBufferType),this.values=Th(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Th(e.times,Array),values:Th(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Eh(e.settings)&&(n.settings={inTangents:Th(e.settings.inTangents,Array),outTangents:Th(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ng(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ig(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case hr:t=this.InterpolantFactoryMethodSmooth;break;case gr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return hr;case this.InterpolantFactoryMethodBezier:return gr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Eh(this.settings)&&(lg(this.settings.inTangents,e),lg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Eh(this.settings)&&(ug(this.settings.inTangents,e),ug(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===hr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Eh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ug(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cg.prototype.ValueTypeName=``,cg.prototype.TimeBufferType=Float32Array,cg.prototype.ValueBufferType=Float32Array,cg.prototype.DefaultInterpolation=mr;var dg=class extends cg{constructor(e,t,n){super(e,t,n)}};dg.prototype.ValueTypeName=`bool`,dg.prototype.ValueBufferType=Array,dg.prototype.DefaultInterpolation=pr,dg.prototype.InterpolantFactoryMethodLinear=void 0,dg.prototype.InterpolantFactoryMethodSmooth=void 0;var fg=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}};fg.prototype.ValueTypeName=`color`;var pg=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}};pg.prototype.ValueTypeName=`number`;var mg=class extends eg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ci.slerpFlat(i,0,a,c-o,a,c,s);return i}},hg=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mg(this.times,this.values,this.getValueSize(),e)}};hg.prototype.ValueTypeName=`quaternion`,hg.prototype.InterpolantFactoryMethodSmooth=void 0;var gg=class extends cg{constructor(e,t,n){super(e,t,n)}};gg.prototype.ValueTypeName=`string`,gg.prototype.ValueBufferType=Array,gg.prototype.DefaultInterpolation=pr,gg.prototype.InterpolantFactoryMethodLinear=void 0,gg.prototype.InterpolantFactoryMethodSmooth=void 0;var _g=class extends cg{constructor(e,t,n,r){super(e,t,n,r)}};_g.prototype.ValueTypeName=`vector`;var vg=class extends xo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yg=new W,bg=new U,xg=new U,Sg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=st,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wd,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new ma(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bg.setFromMatrixPosition(e.matrixWorld),t.position.copy(bg),xg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){yg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cg=new U,wg=new Ci,Tg=new U,Eg=class extends xo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cg,wg,Tg),Tg.x===1&&Tg.y===1&&Tg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cg,wg,Tg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cg,wg,Tg),Tg.x===1&&Tg.y===1&&Tg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cg,wg,Tg.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},e_=new U,t_=new H,n_=new H,r_=class extends Eg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pi*2*Math.atan(Math.tan(fi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){e_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(e_.x,e_.y).multiplyScalar(-e/e_.z),e_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(e_.x,e_.y).multiplyScalar(-e/e_.z)}getViewSize(e,t){return this.getViewBounds(e,t_,n_),t.subVectors(n_,t_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},i_=class extends Sg{constructor(){super(new r_(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pi*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},a_=class extends vg{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(xo.DEFAULT_UP),this.updateMatrix(),this.target=new xo,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new i_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},o_=class extends Eg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},s_=class extends Sg{constructor(){super(new o_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},c_=class extends vg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(xo.DEFAULT_UP),this.updateMatrix(),this.target=new xo,this.shadow=new s_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},l_=class extends el{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},u_=-90,d_=1,f_=class extends xo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new r_(u_,d_,e,t);r.layers=this.layers,this.add(r);let i=new r_(u_,d_,e,t);i.layers=this.layers,this.add(i);let a=new r_(u_,d_,e,t);a.layers=this.layers,this.add(a);let o=new r_(u_,d_,e,t);o.layers=this.layers,this.add(o);let s=new r_(u_,d_,e,t);s.layers=this.layers,this.add(s);let c=new r_(u_,d_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},p_=class extends r_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},m_=RegExp(`[\\[\\]\\.:\\/]`,`g`),h_=`[^\\[\\]\\.:\\/]`,g_=`((?:WC+[\\/:])*)`.replace(`WC`,h_),__=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,h_),v_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,h_),y_=RegExp(`^`+g_+`([^\\[\\]:\\/]+)?`+__+v_+`$`),b_=[`material`,`materials`,`bones`,`map`],x_=[`__proto__`,`constructor`,`prototype`],S_=class{constructor(e,t,n){let r=n||C_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},C_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(m_,``)}static parseTrackName(e){let t=y_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);b_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(x_.includes(r)||x_.includes(n.objectIndex)||x_.includes(i)||x_.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function w_(e,t,n,r){let i=function(e){switch(e){case st:case ct:return{byteLength:1,components:1};case ut:case lt:case mt:return{byteLength:2,components:1};case ht:case gt:return{byteLength:2,components:4};case ft:case dt:case pt:return{byteLength:4,components:1};case vt:case yt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case bt:return e*t;case Tt:case Et:return e*t/i.components*i.byteLength;case en:case tn:return e*t*2/i.components*i.byteLength;case xt:return e*t*3/i.components*i.byteLength;case St:case nn:return e*t*4/i.components*i.byteLength;case rn:case an:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case on:case sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ln:case dn:return Math.max(e,16)*Math.max(t,8)/4;case cn:case un:return Math.max(e,8)*Math.max(t,8)/2;case fn:case pn:case hn:case gn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mn:case _n:case vn:case yn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Sn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Cn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case wn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Tn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case En:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case er:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ir:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ar:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case or:case sr:case cr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lr:case ur:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dr:case fr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}C_.Composite=S_,C_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},C_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},C_.prototype.GetterByBindingType=[C_.prototype._getValue_direct,C_.prototype._getValue_array,C_.prototype._getValue_arrayElement,C_.prototype._getValue_toArray],C_.prototype.SetterByBindingTypeAndVersioning=[[C_.prototype._setValue_direct,C_.prototype._setValue_direct_setNeedsUpdate,C_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[C_.prototype._setValue_array,C_.prototype._setValue_array_setNeedsUpdate,C_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[C_.prototype._setValue_arrayElement,C_.prototype._setValue_arrayElement_setNeedsUpdate,C_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[C_.prototype._setValue_fromArray,C_.prototype._setValue_fromArray_setNeedsUpdate,C_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function T_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function E_(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`},e1=class extends ga{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ef(5,5,5),i=new bh({name:`CubemapFromEquirect`,uniforms:ph(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=it),new f_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},t1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new f_(1,10,null),this._boxMesh=new q(new Ef(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=a1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function n1(e,t,n){return new e1(e,{minFilter:ot,generateMipmaps:t,type:mt,colorSpace:Cr,depthBuffer:n})}function r1(e,t,n){return new bh({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function i1(e){return r1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function a1(e){return r1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o1=256,s1=256,c1=512,l1=class{constructor(e){this._cubeMapGenerator=new t1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(vi(6/i),16),o1),o=Math.min(2*a,s1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=n1(a,!1,!1),n.texture.minFilter=it);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=r1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vi(n),s1),c1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=n1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ei},alphaMap:{value:null},alphaMapTransform:{value:new Ei},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ei}},envmap:{envMap:{value:null},envMapRotation:{value:new Ei},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ei}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ei}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ei},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ei},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ei},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ei}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ei}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ei}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ei},alphaTest:{value:0},uvTransform:{value:new Ei}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ei},alphaMap:{value:null},alphaMapTransform:{value:new Ei},alphaTest:{value:0}}},u1={basic:{uniforms:mh([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:mh([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:mh([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:mh([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:mh([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:mh([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:mh([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:mh([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:mh([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:mh([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:mh([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new Ei},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ei}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:mh([Y.common,Y.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:mh([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};u1.physical={uniforms:mh([u1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ei},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ei},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ei},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ei},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ei},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ei},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ei},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ei},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ei},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ei},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ei},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ei},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ei}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var d1={r:0,b:0,g:0},f1=new W,p1=new Ei;p1.set(-1,0,0,0,1,0,0,0,1);function m1(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new l1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(d1,gh(e)),n.buffers.color.setClear(d1.r,d1.g,d1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new Ef(1,1,1),new bh({name:`BackgroundCubeMaterial`,uniforms:ph(u1.backgroundCube.uniforms),vertexShader:u1.backgroundCube.vertexShader,fragmentShader:u1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(p1),l.material.toneMapped=ra.getTransfer(i.colorSpace)!==Tr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new ch(2,2),new bh({name:`BackgroundMaterial`,uniforms:ph(u1.background.uniforms),vertexShader:u1.background.vertexShader,fragmentShader:u1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ra.getTransfer(i.colorSpace)!==Tr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function h1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function g1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function _1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function v1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cl,s=new Ei,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var y1=256,b1=3,x1=20,S1=256,C1=16,w1=3,T1=new U,E1=new G,e0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new t1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=T1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(E1));let h=new f_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(y1,vi(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?y1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=n1(e,!1,!1),n=Math.log2(e)-b1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=n1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=r1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/C1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-w1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(S1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function t0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new e0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new e0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new e1(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function n0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&si(`WebGLRenderer: `+e+` extension not supported.`),t}}}function r0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?pc:fc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function i0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function a0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function o0(e,t,n){let r=new WeakMap,i=new ma;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _a(h,p,m,u);g.type=pt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function s0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var c0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function l0(e,t,n,r,i,a){let o=new ga(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new el;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new xh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new o_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ga(t,n,{type:mt,depthBuffer:!1,stencilBuffer:!1}),c=new ga(t,n,{type:mt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Cf(t,n),a===!0&&(l.format=wt,l.type=_t)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ra.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=c0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var u0=new pa,d0=new Cf(1,1),f0=new wf(1),p0=new _a,m0=new e,h0=new xf,g0=[],_0=[],v0=new Float32Array(16),y0=new Float32Array(9),b0=new Float32Array(4);function x0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=g0[i];if(a===void 0&&(a=new Float32Array(i),g0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function S0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function C0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function w0(e,t){let n=_0[t];n===void 0&&(n=new Int32Array(t),_0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function T0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function E0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S0(n,t))return;e.uniform2fv(this.addr,t),C0(n,t)}}function ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(S0(n,t))return;e.uniform3fv(this.addr,t),C0(n,t)}}function tv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S0(n,t))return;e.uniform4fv(this.addr,t),C0(n,t)}}function nv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),C0(n,t)}else{if(S0(n,r))return;b0.set(r),e.uniformMatrix2fv(this.addr,!1,b0),C0(n,r)}}function rv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),C0(n,t)}else{if(S0(n,r))return;y0.set(r),e.uniformMatrix3fv(this.addr,!1,y0),C0(n,r)}}function iv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(S0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),C0(n,t)}else{if(S0(n,r))return;v0.set(r),e.uniformMatrix4fv(this.addr,!1,v0),C0(n,r)}}function av(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ov(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S0(n,t))return;e.uniform2iv(this.addr,t),C0(n,t)}}function sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(S0(n,t))return;e.uniform3iv(this.addr,t),C0(n,t)}}function cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S0(n,t))return;e.uniform4iv(this.addr,t),C0(n,t)}}function lv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function uv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(S0(n,t))return;e.uniform2uiv(this.addr,t),C0(n,t)}}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(S0(n,t))return;e.uniform3uiv(this.addr,t),C0(n,t)}}function fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(S0(n,t))return;e.uniform4uiv(this.addr,t),C0(n,t)}}function pv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?pv(d0):u0,n.setTexture2D(t||a,i)}function hv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||m0,i)}function gv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?pv(f0):h0,n.setTextureCube(t||a,i)}function _v(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||p0,i)}function vv(e,t){e.uniform1fv(this.addr,t)}function yv(e,t){let n=x0(t,this.size,2);e.uniform2fv(this.addr,n)}function bv(e,t){let n=x0(t,this.size,3);e.uniform3fv(this.addr,n)}function xv(e,t){let n=x0(t,this.size,4);e.uniform4fv(this.addr,n)}function Sv(e,t){let n=x0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cv(e,t){let n=x0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wv(e,t){let n=x0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tv(e,t){e.uniform1iv(this.addr,t)}function Ev(e,t){e.uniform2iv(this.addr,t)}function ey(e,t){e.uniform3iv(this.addr,t)}function ty(e,t){e.uniform4iv(this.addr,t)}function ny(e,t){e.uniform1uiv(this.addr,t)}function ry(e,t){e.uniform2uiv(this.addr,t)}function iy(e,t){e.uniform3uiv(this.addr,t)}function ay(e,t){e.uniform4uiv(this.addr,t)}function oy(e,t,n){let r=this.cache,i=t.length,a=w0(n,i),o;S0(r,a)||(e.uniform1iv(this.addr,a),C0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?pv(d0):u0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function sy(e,t,n){let r=this.cache,i=t.length,a=w0(n,i);S0(r,a)||(e.uniform1iv(this.addr,a),C0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||m0,a[e])}function cy(e,t,n){let r=this.cache,i=t.length,a=w0(n,i),o;S0(r,a)||(e.uniform1iv(this.addr,a),C0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?pv(f0):h0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ly(e,t,n){let r=this.cache,i=t.length,a=w0(n,i);S0(r,a)||(e.uniform1iv(this.addr,a),C0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||p0,a[e])}var uy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return T0;case 35664:return E0;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return rv;case 35676:return iv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return sv;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return _v}}(t.type)}},dy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return vv;case 35664:return yv;case 35665:return bv;case 35666:return xv;case 35674:return Sv;case 35675:return Cv;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Ev;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return ry;case 36295:return iy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return ly}}(t.type)}},fy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},py=/(\w+)(\])?(\[|\.)?/g;function my(e,t){e.seq.push(t),e.map[t.id]=t}function hy(e,t,n){let r=e.name,i=r.length;for(py.lastIndex=0;;){let a=py.exec(r),o=py.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){my(n,l===void 0?new uy(s,e,t):new dy(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fy(s),my(n,e)),n=e}}}var gy=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hy(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _y(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vy=37297,yy=0,by=new Ei;function xy(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var Sy={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Cy=new U;function wy(e){return e!==``}function Ty(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ey(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e2=/^[ \t]*#include +<([\w\d./]+)>/gm;function t2(e){return e.replace(e2,n2)}function n2(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t2(n)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i2(e){return e.replace(r2,a2)}function a2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o2(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var s2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c2={302:`ENVMAP_MODE_REFRACTION`},l2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(wy).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wy).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wy).join(`
`)).length>0&&(g+=`
`)):(h=[o2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(wy).join(`
`),g=[o2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Sy[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=function(e){ra._getMatrix(by,ra.workingColorSpace,e);let t=`mat3( ${by.elements.map(e=>e.toFixed(4))} )`;switch(ra.getTransfer(e)){case wr:return[t,`LinearTransferOETF`];case Tr:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ra.getLuminanceCoefficients(Cy),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Cy.x.toFixed(4)}, ${Cy.y.toFixed(4)}, ${Cy.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(wy).join(`
`)),o=t2(o),o=Ty(o,n),o=Ey(o,n),s=t2(s),s=Ty(s,n),s=Ey(s,n),o=i2(o),s=i2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_y(i,i.VERTEX_SHADER,v),x=_y(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xy(i,b,`vertex`),n=xy(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new gy(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,vy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d2=0,f2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p2(e),t.set(e,n)),n}},p2=class{constructor(e){this.id=d2++,this.code=e,this.usedTimes=0}};function m2(e,t,n,r,i,a){let o=new no,s=new f2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=u1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,P=me&&!!i.clearcoatRoughnessMap,F=he&&!!i.diffuseRoughnessMap,we=ve&&!!i.iridescenceMap,I=ve&&!!i.iridescenceThicknessMap,L=ye&&!!i.sheenColorMap,R=ye&&!!i.sheenRoughnessMap,Te=!!i.specularMap,z=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=be&&!!i.transmissionMap,tt=be&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ra.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ct.length-1:null,envMapSize:ae?ct[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:N,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:P,diffuseRoughness:he,diffuseRoughnessMap:F,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:we,iridescenceThicknessMap:I,sheen:ye,sheenColorMap:L,sheenRoughnessMap:R,specularMap:Te,specularColorMap:z,specularIntensityMap:Ee,transmission:be,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:I&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:L&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(N||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&ra.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&ra.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=u1[t];n=_h.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g2),r.length>1&&r.sort(t||_2),i.length>1&&i.sort(t||_2)}}}function y2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v2,e.set(t,[i])):n>=r.length?(i=new v2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var x2=0;function S2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function C2(e){let t=new b2,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(S2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=x2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function w2(e){let t=new C2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function T2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new w2(e),t.set(n,[a])):r>=i.length?(a=new w2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var E2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e4=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t4=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],n4=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],r4=new W,i4=new U,a4=new U;function o4(e,t,n){let r=new wd,i=new H,a=new H,o=new ma,s=new Ch,c=new wh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new bh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:E2,fragmentShader:e4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new el;m.setAttribute(`position`,new dc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ga(i.x,i.y,{format:en,type:mt,minFilter:it,magFilter:it,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Cf(i.x,i.y,pt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ct,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tt,d.map.depthTexture.magFilter=tt}else l.isPointLight?(d.map=new e1(i.x),d.map.depthTexture=new wf(i.x,ft)):(d.map=new ga(i.x,i.y),d.map.depthTexture=new Cf(i.x,i.y,ft)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ct,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=it,d.map.depthTexture.magFilter=it):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=tt,d.map.depthTexture.magFilter=tt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),i4.setFromMatrixPosition(l.matrixWorld),e.position.copy(i4),a4.copy(e.position),a4.add(t4[t]),e.up.copy(n4[t]),e.lookAt(a4),e.updateMatrixWorld(),n.makeTranslation(-i4.x,-i4.y,-i4.z),r4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(r4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ga(i.x,i.y,{format:en,type:mt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function s4(e,t){let n=new function(){let t=!1,n=new ma,r=null,i=new ma(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ci[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ma().fromArray(ne),ae=new ma().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(N(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?N(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:N,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function c4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ri(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?wr:ra.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ra.getPrimaries(ra.workingColorSpace),r=o.colorSpace===``?null:ra.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===wt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[z]:e.REPEAT,[Ee]:e.CLAMP_TO_EDGE,[et]:e.MIRRORED_REPEAT},re={[tt]:e.NEAREST,[nt]:e.NEAREST_MIPMAP_NEAREST,[rt]:e.NEAREST_MIPMAP_LINEAR,[it]:e.LINEAR,[at]:e.LINEAR_MIPMAP_NEAREST,[ot]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&si(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=tt,s=s!==1003&&s!==1006&&a.mipmaps.length>0?nt:tt),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ra.getPrimaries(ra.workingColorSpace),r=o.colorSpace===``?null:ra.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===wt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=w_(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=w_(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function N(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ra.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&N(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)N(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),N(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)N(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else N(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=N,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function l4(e,t){return{convert:function(n,r=``){let i,a=ra.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var u4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d4=`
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

}`,f4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bh({vertexShader:u4,fragmentShader:d4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new ch(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p4=class extends li{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new f4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new r_;T.viewport=new ma;let E=new r_;E.viewport=new ma;let D=[T,E],O=new p_,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new wo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new wo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new wo,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?wt:Ct,a=_.stencil?_t:ft);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ga(d.textureWidth,d.textureHeight,{format:St,type:st,depthTexture:new Cf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ga(f.framebufferWidth,f.framebufferHeight,{format:St,type:st,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new T_;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new r_,o.layers.enable(n),o.viewport=new ma,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Tf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},m4=new W,h4=new Ei;h4.set(-1,0,0,0,1,0,0,0,1);function g4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(m4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(h4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function _4(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var v4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),y4=null,b4=class{constructor(e={}){let{canvas:t=function(){let e=ri(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=st}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([nn,tn,Et]),g=new Set([st,ft,ut,_t,ht,gt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Sr;let j=0,ee=0,M=null,te=-1,ne=null,re=new ma,ie=new ma,ae=null,oe=new G(0),se=0,ce=t.width,N=t.height,le=1,ue=null,de=null,fe=new ma(0,0,ce,N),pe=new ma(0,0,ce,N),me=!1,he=new wd,ge=new Ed,_e=!1,ve=!1,ye=new W,be=new U,xe=new ma,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function P(){return M===null?le:1}let F=n;function we(e,n){return t.getContext(e,n)}let I,L,R,Te,z,et,tt,nt,rt,at,ct,lt,dt,pt,vt,yt,bt,xt,St,Ct,wt,Tt,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,ln,!1),F===null){let t=`webgl2`;if((F=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),V(`WebGLRenderer: `+e.message),e}function an(){I=new n0(F),I.init(),wt=new l4(F,I),L=new _1(F,I,e,wt),R=new s4(F,I),L.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),Te=new a0(F),z=new h2,et=new c4(F,I,R,z,L,wt,Te),tt=new t0(T),nt=new E_(F),Tt=new h1(F,nt),rt=new r0(F,nt,Te,Tt),at=new s0(F,rt,nt,Tt,Te),xt=new o0(F,L,et),vt=new v1(z),ct=new m2(T,tt,I,L,Tt,vt),lt=new g4(T,z),dt=new y2,pt=new T2(I),bt=new m1(T,tt,R,at,p,s),yt=new o4(T,at,L),rn=new _4(F,Te,L,R),St=new g1(F,I,Te),Ct=new i0(F,I,Te),Te.programs=ct.programs,T.capabilities=L,T.extensions=I,T.properties=z,T.renderLists=dt,T.shadowMap=yt,T.state=R,T.info=Te}m!==1009&&(w=new l0(m,t.width,t.height,o,r,i));let on=new p4(T,F);function sn(e){e.preventDefault(),ai(`WebGLRenderer: Context Lost.`),E=!0}function cn(){ai(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=yt.enabled,n=yt.autoUpdate,r=yt.needsUpdate,i=yt.type;an(),Te.autoReset=e,yt.enabled=t,yt.autoUpdate=n,yt.needsUpdate=r,yt.type=i}function ln(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function un(e){let t=e.target;t.removeEventListener(`dispose`,un),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ct.releaseShaderCache(e)})(e),z.remove(e)}(t)}function dn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=on,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=I.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=I.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(ce,N,!1))},this.getSize=function(e){return e.set(ce,N)},this.setSize=function(e,n,r=!0){on.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,N=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,N*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,N=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),R.viewport(re.copy(fe).multiplyScalar(P()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),R.scissor(ie.copy(pe).multiplyScalar(P()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){R.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=bt.getClearColor(),r=bt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),w!==null&&w.dispose(),bt.dispose(),dt.dispose(),pt.dispose(),et.dispose(),z.dispose(),tt.dispose(),at.dispose(),rt.dispose(),Tt.dispose(),rn.dispose(),ct.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,pn),on.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Se),et.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ra.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;vt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==vt.numPlanes||v.numIntersection!==vt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,be.setFromMatrixPosition(e.matrixWorld)),L.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,et),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,et),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,et),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,et)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,et))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,et),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,et),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,et));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&xt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(y4===null&&(y4=new cd(v4,16,16,en,mt),y4.name=`DFG_LUT`,y4.minFilter=it,y4.magFilter=it,y4.wrapS=Ee,y4.wrapT=Ee,y4.generateMipmaps=!1,y4.needsUpdate=!0),y4)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&lt.refreshFogUniforms(j,a),lt.refreshMaterialUniforms(j,r,le,N,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}gy.upload(F,Cn(v),j,et)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gy.upload(F,Cn(v),j,et),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,w),rn.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Tt.setup(i,r,s,n,c);let h,g=St;if(c!==null&&(h=nt.get(c),(g=Ct).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*P()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*P()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(I.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nt.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=pt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=vt.init(this.clippingPlanes,ve))===!0&&vt.setGlobalState(this.clippingPlanes,t),D!==null&&yt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dn(o,n,t,e),r.add(o)}else dn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}I.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new T_;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&vt.setGlobalState(T.clippingPlanes,n),r&&R.viewport(re.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=I.has(`EXT_color_buffer_half_float`)||I.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ga(1,1,{generateMipmaps:!0,type:e?mt:st,minFilter:ot,samples:Math.max(4,L.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ra.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&bt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&vt.setGlobalState(T.clippingPlanes,r),yn(e,n,r),et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a),I.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=Se);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ct.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,un),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=ct.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gy.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=L.textureFormatReadable(e.format),t.__typeReadable=L.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){fn=e,on.setAnimationLoop(e),e===null?hn.stop():hn.start()},on.addEventListener(`sessionstart`,pn),on.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=pt.get(e,C.length),x.init(t),x.state.textureUnits=et.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,ni,t.reversedDepth),ve=this.localClippingEnabled,_e=vt.init(this.clippingPlanes,ve),b=dt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,T.sortObjects)}gn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Ce=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&bt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&vt.beginShadows();let i=x.state.shadowsArray;if(yt.render(i,e,t),_e===!0&&vt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);Ce&&bt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(b,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),Ce&&bt.render(e),_n(b,e,t)}M!==null&&ee===0&&(et.updateMultisampleRenderTarget(M),et.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Tt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],et.setTextureUnits(x.state.textureUnits),_e===!0&&vt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,R.viewport(re),R.scissor(ie),R.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)et.setupRenderTarget(e);else if(o.__hasExternalTextures)et.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);et.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&et.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(le).round(),ie.copy(pe).multiplyScalar(le).round(),ae=me;if(n!==0&&(r=O),R.bindFramebuffer(F.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(re),R.scissor(ie),R.setScissorTest(ae),i){let r=z.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(F.READ_FRAMEBUFFER);R.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,wt.convert(c),wt.convert(l),a)}finally{R.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(F.READ_FRAMEBUFFER);R.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,wt.convert(u),wt.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;et.setTexture2D(e,0),R.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=wt.convert(t.format),_=wt.convert(t.type),v;t.isData3DTexture?(et.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(et.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(et.setTexture2D(t,0),v=F.TEXTURE_2D),R.activeTexture(F.TEXTURE0),R.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(F.UNPACK_ROW_LENGTH),b=R.getParameter(F.UNPACK_IMAGE_HEIGHT),x=R.getParameter(F.UNPACK_SKIP_PIXELS),S=R.getParameter(F.UNPACK_SKIP_ROWS),C=R.getParameter(F.UNPACK_SKIP_IMAGES);R.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(F.UNPACK_SKIP_PIXELS,l),R.pixelStorei(F.UNPACK_SKIP_ROWS,u),R.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);R.bindFramebuffer(F.READ_FRAMEBUFFER,null),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(F.READ_FRAMEBUFFER,k),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);R.bindFramebuffer(F.READ_FRAMEBUFFER,null),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(F.UNPACK_ROW_LENGTH,y),R.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(F.UNPACK_SKIP_PIXELS,x),R.pixelStorei(F.UNPACK_SKIP_ROWS,S),R.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&et.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?et.setTextureCube(e,0):e.isData3DTexture?et.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?et.setTexture2DArray(e,0):et.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,R.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ra._getDrawingBufferColorSpace(e),t.unpackColorSpace=ra._getUnpackColorSpace()}};J.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogMv;
#endif`,J.fog_vertex=`#ifdef USE_FOG
vFogMv = mvPosition.xyz;
#endif`,J.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor; uniform float fogDensity; uniform vec3 uFogSun; uniform vec3 uSunDir; uniform vec4 uFogH; varying vec3 vFogMv;
vec3 applyFog(vec3 c){
  vec3 d = (vec4(vFogMv,0.)*viewMatrix).xyz; float L = length(d); vec3 n = d/max(L,.001);
  float k = clamp(d.y/uFogH.z,-6.,6.); float a = abs(k)<.01 ? 1. : (1.-exp(-k))/k;
  float od = L*(fogDensity*min(exp(-(cameraPosition.y-uFogH.y)/uFogH.z),4.)*a + uFogH.x) + L*L*uFogH.w;
  float s = max(dot(n,uSunDir),0.); vec3 fc = mix(fogColor,uFogSun,clamp(pow(s,5.)*.75,0.,1.));
  return mix(fc,c,exp(-od));
}
#endif`,J.fog_fragment=``,J.tonemapping_fragment=`#ifdef USE_FOG
gl_FragColor.rgb = applyFog(gl_FragColor.rgb);
#endif
`+J.tonemapping_fragment,J.shadowmap_pars_fragment=J.shadowmap_pars_fragment.replaceAll(`float shadow = 1.0;`,`if ( shadowIntensity <= 0. ) return 1.; float shadow = 1.0;`);var x4={uTime:{value:0},uWet:{value:0},uFogSun:{value:new G(1,.9,.7)},uSunDir:{value:new U(0,1,0)},uFogH:{value:new ma(0,0,60,0)},uWind:{value:1},uFocus:{value:new U},uCam:{value:new U},uSunCol:{value:new G(1,1,1)},uSunMul:{value:1},uLiv:{value:new G(.022,.085,.058)},uGl0:{value:new ma(0,0,0,1)},uGl1:{value:new U},uGlA:{value:0},uSe:{value:new ma(0,0,0,0)},uRim:{value:new G(0,0,0)}};function S4(e,t=``,n){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,x4),n?.(e)},e.customProgramCacheKey=()=>`mr`+t,e}var C4=new Set,w4=e=>(C4.add(e),e.finally(()=>C4.delete(e)),e),T4=async()=>{for(;C4.size;)await Promise.allSettled([...C4])},E4=[],e3=new Map,t3=4,n3=e=>{t3=e};async function r3(e,t){try{e.image=await createImageBitmap(await(await fetch(t)).blob(),{imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})}catch{let n=new Image;n.src=t,await n.decode(),e.flipY=!0,e.image=n}e.needsUpdate=!0,E4.push(e)}function i3(e,t=!e.endsWith(`_n`)){let n=e3.get(e);return n||(n=new pa,n.flipY=!1,w4(r3(n,`tex/${e}.webp`)),n.wrapS=n.wrapT=z,n.anisotropy=t3,t&&(n.colorSpace=Sr),e3.set(e,n),n)}function a3(e){let t=new Sh({color:e.color??0xffffff,roughness:e.rough??.8,metalness:e.metal??0,vertexColors:e.vc??!1,side:e.side??0});e.map&&(t.map=i3(e.map),t.normalMap=i3(e.map+`_n`),t.normalScale.setScalar(e.n??1)),e.emissive!==void 0&&(t.emissive.set(e.emissive),t.emissiveIntensity=e.ei??1),e.env!==void 0&&(t.envMapIntensity=e.env);let n={value:e.dirt??0};t.userData.dirt=n;let r=e.dirt!==void 0;return r&&!e.map&&(t.normalMap=i3(`metal_n`),t.normalScale.setScalar(e.n??.35)),S4(t,`s${e.wet??1}${r?`d`+(e.rust??1):``}${e.mr?`mr`:``}${e.cab?`c`:``}${e.snow??``}`,t=>{e.mr&&(t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 mr; varying vec2 vMr;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMr=mr;`)),e.cab&&(t.uniforms.uCab=e.cab,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLoc;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLoc=position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vLoc; uniform vec4 uCab;`+(r||e.mr?``:` uniform vec3 uRim;`)).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
{ float k = 1.+uRim.b*1.1; reflectedLight.indirectSpecular *= k; reflectedLight.indirectDiffuse *= k; } /* 夜裡只把火車的反光提亮，地面和草照舊 */`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
if (uCab.w > .001) { vec3 q = vLoc; q.z -= uCab.x; if (abs(q.x) < .966 && abs(q.z) < uCab.y && q.y > .83 && q.y < 2.55+.3*(1.-q.x*q.x*1.085)) { q.z -= 2.*clamp(floor(q.z*.5+.5),-1.,1.)*step(1.,uCab.y); q.y -= uCab.z; totalEmissiveRadiance += diffuseColor.rgb*vec3(1.,.68,.38)*uCab.w*(.16+.62/(.3+dot(q,q))); } }`)),t.uniforms.uDirt=n,r&&(t.uniforms.uDirtMap={value:i3(`metal`,!1)}),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
${e.mr?`varying vec2 vMr; uniform vec3 uLiv;`:``}uniform vec4 uSe; uniform float uWet;uniform float uDirt;uniform sampler2D uDirtMap;${r||e.mr?`uniform vec4 uGl0; uniform vec3 uGl1,uRim; uniform float uGlA;`:``}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = ${e.mr?`vMr.y`:`roughness`};
      ${e.map?`roughnessFactor *= clamp(1.25-.5*dot(diffuseColor.rgb,vec3(.6)),.6,1.2);`:``}
      ${e.mr?`diffuseColor.rgb = mix(diffuseColor.rgb, uLiv, 1.-smoothstep(.008,.03,distance(vColor.rgb,vec3(.022,.085,.058))));`:``}
      ${r?`vec3 dm = texture2D(uDirtMap, vNormalMapUv).rgb; vec3 dm2 = texture2D(uDirtMap, vNormalMapUv*.31+.2).rgb;
      roughnessFactor = clamp(roughnessFactor + (dm.g-.5)*.22 + (dm2.r-.4)*.35*uDirt, .06, 1.);
      float rust = smoothstep(.78-.34*uDirt, 1.02-.3*uDirt, dm.b*.75+dm2.b*.35)*smoothstep(.12,.5,uDirt)*${(e.rust??1).toFixed(2)};
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.09,.075,.06),vec3(.2,.15,.1),dm.r), clamp(uDirt*(dm2.r*1.3-.25),0.,.75));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16,.062,.022)*(.6+dm.r*.8), rust); roughnessFactor = mix(roughnessFactor,.92,rust);`:``}
      roughnessFactor = mix(roughnessFactor, roughnessFactor*.42, uWet*${(e.wet??1).toFixed(2)}); diffuseColor.rgb *= 1.-.32*uWet*${(e.wet??1).toFixed(2)};${e.snow===0?``:` float snw = 0.; if (uSe.x > .001) { snw = uSe.x*smoothstep(.45,.8,dot(normalize(vNormal),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)))${e.cab?`*smoothstep(2.5,2.72,vLoc.y)`:``}*${(e.snow??.94).toFixed(2)}; diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.74,.79,.86),snw); roughnessFactor = mix(roughnessFactor,.72,snw); }`}`).replace(`#include <metalnessmap_fragment>`,`${r||e.mr?`if (uGlA > .001 || uRim.b > .001) { vec3 ml = normalize((viewMatrix*vec4(uSunDir,0.)).xyz); float fr = 1.-abs(dot(normalize(vViewPosition),normalize(vNormal))); float cv = length(fwidth(normalize(vNormal)))/max(length(fwidth(vViewPosition)),1e-4); /* 彎的邊緣才亮；車頂、月台這種平面不亮，免得像積雪 */ totalEmissiveRadiance += uRim*pow(fr,3.)*(.06+.94*smoothstep(.5,1.6,cv))*smoothstep(-.35,.65,dot(normalize(vNormal),ml))*smoothstep(.5,-.6,dot(normalize(vViewPosition),ml)); vec3 gp = cameraPosition + (vec4(vFogMv,0.)*viewMatrix).xyz - uGl0.xyz, ga = uGl1 - uGl0.xyz; totalEmissiveRadiance += vec3(1.,.74,.36)*uGlA*(1.-smoothstep(.7,1.,length(gp-ga*clamp(dot(gp,ga)/max(dot(ga,ga),1e-4),0.,1.))/uGl0.w))*pow(fr,3.4); }`:``} float metalnessFactor = ${e.mr?`min(vMr.x,1.)*step(vMr.x,1.5)`:`metalness`}; ${e.mr?`totalEmissiveRadiance += vColor.rgb*step(1.5,vMr.x)*(vMr.x-1.);`:``}${r?`metalnessFactor *= 1.-rust;`:``}${e.snow===0?``:` metalnessFactor *= 1.-snw;`}`)})}var o3=class{d;u0=f;v0=o;tex;par;constructor(e){this.d=e,this.tex=new cd(this.d,176,200,Tt,st),this.tex.magFilter=this.tex.minFilter=tt,this.tex.unpackAlignment=1,this.tex.needsUpdate=!0,this.par=new ma(sp,i,this.u0,this.v0)}static GLSL=`uniform float uTime; uniform sampler2D tP; uniform vec4 uPd;
        void paddy(inout vec3 cc,inout float r,inout vec3 N,float n2){ vec2 w=vec2(vW.x*uPd.x+vW.z*uPd.y,-vW.x*uPd.y+vW.z*uPd.x)-uPd.zw; vec2 c=w/vec2(22.,12.), i=floor(c); if(i.x<0.||i.y<0.||i.x>=176.||i.y>=200.) return;
          float t=floor(texture2D(tP,(i+.5)/vec2(176.,200.)).r*255.+.5); if(t<.5) return; vec2 f=(c-i)*vec2(22.,12.); float e=min(min(f.x,22.-f.x),min(f.y,12.-f.y)), h=hsh(i), px=max(fwidth(vW.x),fwidth(vW.z));
          float k=smoothstep(.45,.45+max(.18,px),e+(n2-.5)*.3); float per=t>3.5?1.2:.42; float row=mix(smoothstep(.2,.42,abs(fract(w.y/per)-.5)),.5,smoothstep(per*.25,per*.7,px)); float gap=.75+.5*vn(w*vec2(1.7,2.3)); vec3 a;
          if(t<1.5) a=mix(vec3(.045,.062,.02),mix(vec3(.095,.185,.028),vec3(.15,.235,.04),h),(1.-row*.62)*gap); else if(t<2.5) a=mix(vec3(.2,.16,.04),mix(vec3(.47,.36,.065),vec3(.36,.35,.07),h),(1.-row*.5)*gap); else if(t<3.5) { a=mix(vec3(.035,.032,.02),vec3(.05,.055,.03),n2); } else a=mix(vec3(.115,.078,.045),vec3(.06,.13,.028)*(.8+h*.5),(1.-row)*smoothstep(.35,.6,gap));
          vec3 bund=mix(cc,vec3(.16,.15,.075),.45); cc=mix(bund,a,k); if(t>2.5&&t<3.5){ r=mix(r,.07,k); N=normalize(mix(N,vec3((vn(w*1.3+uTime*.4)-.5)*.02,1.,(vn(w*1.3+9.-uTime*.3)-.5)*.02),k)); } else N=normalize(mix(N,vec3(N.x*.5,1.,N.z*.5),k*.6)); }`},s3=6,c3=96,l3=[3,6,12,24,48,96],u3=[],d3=class{hf;mesh;u;tris;heightTex;coarseTex;constructor(e,t,n,r){this.hf=e;let i=[],a=[];for(let e=0;e<s3;e++){let t=i.length/3,n=c3/2;for(let t=-48;t<=n;t++)for(let r=-48;r<=n;r++)i.push(r,e,t);let r=n/2-1;for(let i=-48;i<n;i++)for(let o=-48;o<n;o++){if(e&&o>=-23&&o<r&&i>=-23&&i<r)continue;let s=t+(i+n)*97+o+n,c=s+1,l=s+c3+1,u=l+1;o+i&1?a.push(s,l,c,c,l,u):a.push(s,l,u,s,u,c)}}let o=new el;o.setAttribute(`position`,new K(i,3)),o.setIndex(a),this.tris=a.length/3;let s=(e,t,n)=>{let r=new cd(e,t,n,Tt,pt);return r.magFilter=r.minFilter=tt,r.needsUpdate=!0,r};this.heightTex=s(e.f,e.nx,e.nz),this.coarseTex=s(e.c,e.cnx,e.cnz);let c=(e,t,n)=>{let r=new cd(e,t,n,St);return r.magFilter=it,r.minFilter=it,r.needsUpdate=!0,r},l=(e,t,n)=>{let r=new _a(null,n,n,5);return r.format=St,r.wrapS=r.wrapT=z,r.minFilter=ot,r.magFilter=it,r.generateMipmaps=!0,r.anisotropy=4,t&&(r.colorSpace=Sr),w4(e.then(e=>{r.image.data=e,r.addLayerUpdate(0),r.needsUpdate=!0,E4.push(r),u3.push(r)})),r},u=Array.from({length:s3},()=>new H);this.u={tH:{value:this.heightTex},tC:{value:this.coarseTex},tA:{value:c(t[0],e.nx,e.nz)},tB:{value:c(t[1],e.cnx,e.cnz)},uF:{value:new ma(e.bx0,e.bz0,e.nx,e.nz)},uK:{value:new ma(e.cx0,e.cz0,e.cnx,e.cnz)},uCen:{value:u},tP:{value:r.tex},uPd:{value:r.par},tL:{value:l(n[0],!0,1024)},tN:{value:l(n[1],!1,512)},uP0:{value:new ma(0,-999,0,0)},uP1:{value:new ma(0,-999,0,0)}};let d=S4(new Sh({roughness:1,metalness:0}),`terrain`,e=>{Object.assign(e.uniforms,this.u);let t=`uniform vec4 uF; uniform vec4 uK; uniform vec2 uCen[${s3}]; varying vec3 vW; flat varying int vL;`;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        uniform highp sampler2D tH; uniform highp sampler2D tC; uniform vec3 uCam; ${t}
        float hc(vec2 w){ vec2 p=clamp((w-uK.xy)/24.,vec2(0.),uK.zw-1.001); ivec2 i=ivec2(p); vec2 f=p-vec2(i); return mix(mix(texelFetch(tC,i,0).r,texelFetch(tC,i+ivec2(1,0),0).r,f.x),mix(texelFetch(tC,i+ivec2(0,1),0).r,texelFetch(tC,i+ivec2(1,1),0).r,f.x),f.y);}
        float hAt(vec2 w,int l){ vec2 p=(w-uF.xy)/3.; if(l<3&&p.x>=0.&&p.y>=0.&&p.x<uF.z-.5&&p.y<uF.w-.5) return texelFetch(tH,ivec2(p+.5),0).r; return hc(w);}`).replace(`#include <begin_vertex>`,`int l=int(position.y+.5); float sp=3.*exp2(position.y); vec2 g=position.xz; vec2 w=uCen[l]+g*sp;
        float md=max(abs(w.x-uCam.x),abs(w.y-uCam.z))/sp; float mo=smoothstep(36.,45.,md); float h=hAt(w,l);
        vec2 od=mod(abs(g),2.);
        if(mo>0.&&od.x+od.y>.5){ float a,b; if(od.x>.5&&od.y>.5){ vec2 q=(g-1.)*.5; bool f=mod(abs(q.x+q.y),2.)>.5; vec2 e=f?vec2(1.,-1.):vec2(1.,1.); a=hAt(w+e*sp,l); b=hAt(w-e*sp,l);} else { a=hAt(w+od*sp,l); b=hAt(w-od*sp,l);} h=mix(h,.5*(a+b),mo); }
        vL=l; vec3 transformed=vec3(w.x,h,w.y); vW=transformed;`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal=vec3(0.,1.,0.);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        precision highp sampler2DArray; uniform sampler2D tA; uniform sampler2D tB; uniform sampler2DArray tL; uniform sampler2DArray tN; uniform vec4 uP0; uniform vec4 uP1; uniform vec4 uSe; uniform float uWet; uniform float uSunMul; ${t}
        float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y);}
        /* 散在地上的花瓣、落葉：每片位置、方向、大小都不同；遠到畫不出一片一片時換成平均的顏色 */ float pet(vec2 p,float dn,vec2 el){ vec2 c=floor(p), f=fract(p)-.5; float h=hsh(c), a=hsh(c+5.3)*6.283, s=sin(a), k=cos(a); f-=(vec2(hsh(c+17.),hsh(c+31.))-.5)*.56; f=vec2(f.x*k-f.y*s,f.x*s+f.y*k)/(el*(.7+.6*hsh(c+47.))); float w=length(fwidth(p)); return mix(step(1.-dn,h)*smoothstep(1.,.7,dot(f,f)),dn*el.x*el.y*3.1,smoothstep(.3,.75,w)); }
        void bore(vec4 p){ if(p.y<-900.) return; vec3 d=vW-p.xyz; vec2 f=vec2(sin(p.w),-cos(p.w)); float a=dot(d.xz,f), b=dot(d.xz,vec2(-f.y,f.x)); if(a>-1.5&&a<17.&&abs(b)<2.5&&d.y<4.9) discard; }
        ${o3.GLSL}
        vec3 gN; float gR; float gAO;`).replace(`#include <map_fragment>`,`
        if(vL>0){ vec2 e=abs(vW.xz-uCen[vL-1]); if(max(e.x,e.y)<48.*1.5*exp2(float(vL))-.01) discard; }
        bore(uP0); bore(uP1);
        vec2 fp=(vW.xz-uF.xy)/3.; vec2 cp=(vW.xz-uK.xy)/24.; vec4 ax=texture2D(tB,(cp+.5)/uK.zw);
        float inf=smoothstep(0.,12.,min(min(fp.x,fp.y),min(uF.z-1.-fp.x,uF.w-1.-fp.y))); ax=mix(ax,texture2D(tA,(fp+.5)/uF.zw),inf);
        vec2 nn=ax.xy*2.-1.; vec3 N0=vec3(nn.x,sqrt(max(0.,1.-dot(nn,nn))),nn.y);
        float n1=vn(vW.xz/37.), n2=vn(vW.xz/9.), dcam=distance(vW,cameraPosition); float y=vW.y+(n1-.5)*26.;
        float wF=smoothstep(13.,34.,y)*(1.-smoothstep(196.,226.,y)); float wA=smoothstep(196.,226.,y); wF=mix(wF, smoothstep(.6,.8,n1)*.45, (1.-smoothstep(13.,34.,y)));
        float steep=1.-N0.y; float wR=smoothstep(.2,.34,steep+(n2-.5)*.12); float wB=ax.w*(1.-wR*.6);
        vec3 an=abs(N0); vec2 uv=vW.xz; vec2 ur=an.x>an.z?vW.zy:vW.xy; ur=mix(uv,ur,step(.3,steep));
        float far=smoothstep(28.,110.,dcam), vfar=smoothstep(180.,900.,dcam); float LG=wA>.5?2.:(wF>.5?0.:1.); float bl=wA>.5?wA:(wF>.5?wF:1.-max(wF,wA));
        #define TX(k,u,s) mix(texture(tL,vec3((u)*(s),k)).rgb, mix(texture(tL,vec3((u)*(s)*.137+.31,k)).rgb,texture(tL,vec3((u)*(s)*.011+.13,k)).rgb,vfar), .35+.65*far)
        vec3 cg=TX(LG,uv,.42); cg*=LG>.5?1.55:1.25; float lum=dot(cg,vec3(.4)); 
        vec3 cb=wA>.5?vec3(.13,.12,.05):(LG<.5?vec3(.075,.062,.028):vec3(.082,.1,.034)); cg=mix(cb*(.7+lum*2.),cg,clamp(bl*2.-.9,.35,1.));
        vec3 cr=TX(3.,ur,.21); vec3 ck=mix(texture(tL,vec3(uv*1.5,4.)).rgb,texture(tL,vec3(uv*.011,4.)).rgb,far*.8+.2); ck=mix(vec3(dot(ck,vec3(.36))),ck,.4)*vec3(.95,.84,.68); ck=mix(ck,cg*.8,smoothstep(.3,.62,n2)*.75);
        cg*=mix(vec3(1.),mix(vec3(.72,.86,.72),vec3(1.2,1.08,.9),n1),.6); cg*=.82+.36*n2;
        // 遠處以樹冠色呈現森林
        float woods=(1.-wA)*smoothstep(12.,26.,y)*smoothstep(170.,420.,dcam); float cn=vn(vW.xz/7.)*.6+vn(vW.xz/16.)*.4; cg=mix(cg,mix(vec3(.018,.034,.014),vec3(.055,.085,.03),cn),woods*.92); wR*=1.-woods*.75; float mt=smoothstep(900.,2200.,dcam); wR=mix(wR,wR*smoothstep(.3,.62,vn(vW.xz/140.)+N0.y*.1),mt);
        vec3 cc=mix(cg,cr,wR); cc=mix(cc,ck,smoothstep(.25,.75,wB)); 
        vec3 dn=texture(tN,vec3(wR>.5?ur*.21:uv*(wB>.5?1.5:.42),wB>.5?4.:(wR>.5?3.:LG))).xyz*2.-1.; dn.xy*=(1.-far)*(wR>.5?1.5:wB>.5?.55:1.1);
        vec3 T=normalize(vec3(N0.y,-N0.x,0.)), B2=cross(N0,T); gN=normalize(N0+T*dn.x*.9-B2*dn.y*.9+woods*vec3(cn-.5,0.,vn(vW.xz/7.+40.)-.5)*1.1);
        gAO=ax.z; gR=mix(.96,.45,uWet*(.55+.45*wB)); if(y<60.&&wB<.5) paddy(cc,gR,gN,n2);
        if(uSe.x+uSe.y+uSe.z>.001){ /* 景色：積雪、落花、紅葉 */ float tr=smoothstep(.42,.6,vn(vW.xz/19.+7.)*.6+cn*.4);
          float sn=uSe.x*mix(smoothstep(.62,.8,N0.y+(n2-.5)*.22),.5+.4*cn,woods)*(1.-.45*wB*(1.-far)); cc=mix(cc,vec3(.7,.75,.83)*(.86+.2*n2),sn); gR=mix(gR,.8,sn);
          cc=mix(cc,mix(vec3(.42,.2,.26),vec3(.8,.5,.57),cn),uSe.y*woods*tr*.9); cc=mix(cc,mix(vec3(.3,.07,.02),vec3(.62,.27,.05),fract(cn*3.7+n1)),uSe.z*woods*tr*.95);
          if(uSe.y+uSe.z>.001){ float cl=vn(vW.xz/2.3+11.)*.55+vn(vW.xz/.8+3.)*.45, dn=clamp(smoothstep(.34,.72,cl*.7+n2*.45)*1.1,0.,.9)*(1.-.75*wB); vec2 q=mat2(.829,.559,-.559,.829)*vW.xz, el=mix(vec2(.3,.19),vec2(.36,.24),uSe.z); float p1=pet(q*11.3,dn,el), p2=pet(q.yx*7.1+vW.xz*2.3,dn*.8,el), pt=max(p1,p2)*(1.-far), v=vn(vW.xz*5.);
            cc=mix(cc,mix(vec3(.5,.24,.29),vec3(.72,.42,.48),cl),uSe.y*dn*.32*(1.-far)); cc=mix(cc,mix(vec3(.82,.44,.5),vec3(.95,.66,.7),v),uSe.y*pt*.85); cc=mix(cc,mix(vec3(.3,.07,.02),vec3(.62,.3,.06),v),uSe.z*pt*.8); } }
        cc*=1.-.35*uWet; diffuseColor.rgb=cc*(.45+.55*gAO);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=gR;`).replace(`#include <normal_fragment_begin>`,`float faceDirection=1.; vec3 normal=normalize((viewMatrix*vec4(gN,0.)).xyz); vec3 nonPerturbedNormal=normal;`).replace(`#include <normal_fragment_maps>`,``).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.directDiffuse*=mix(gAO,1.,.35); reflectedLight.indirectDiffuse*=gAO; reflectedLight.indirectSpecular*=gAO*.5;`)});this.mesh=new q(o,d),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,this.mesh.matrixAutoUpdate=!1}update(e){let t=this.u.uCen.value;for(let n=0;n<s3;n++){let r=l3[n]*2;t[n].set(Math.round(e.x/r)*r,Math.round(e.z/r)*r)}}},f3={morning:{zen:3107256,hor:0xb9d3e4,sun:0xffe9c8,sunI:3.6,el:36,az:250,fog:0x9fbcd4,fogSun:0xffe6bd,fogD:4e-4,fogH:60,haze:5e-8,envI:.95,clouds:.42,cloudCol:0xffffff,exp:.82,overcast:0},mist:{zen:8361893,hor:0xc3cdd0,sun:0xfff0d6,sunI:2.1,el:40,az:215,fog:0xb6c1c2,fogSun:0xf6ecd2,fogD:.0048,fogH:130,haze:4e-7,envI:.95,clouds:.75,cloudCol:0xe4e8ea,exp:.84,overcast:.55},storm:{zen:3888232,hor:8822950,sun:0xc4d6de,sunI:2.1,el:38,az:60,fog:6586506,fogSun:9676454,fogD:.0026,fogH:160,haze:5e-7,envI:2.3,clouds:1,cloudCol:8623776,exp:1.75,overcast:1},dawn:{zen:4158644,hor:0xffd7a2,sun:0xffd09a,sunI:4.6,el:15,az:78,fog:0xa9aec4,fogSun:0xffcf94,fogD:13e-5,fogH:200,haze:28e-9,envI:.95,clouds:.34,cloudCol:0xffd9b8,exp:1,overcast:0},night:{zen:726832,hor:2372686,sun:0xb4c8ee,sunI:.95,el:36,az:262,fog:1187120,fogSun:2043980,fogD:.001,fogH:90,haze:6e-8,envI:1.9,clouds:.22,cloudCol:3820646,exp:1.55,stars:1.3,overcast:0},dusk:{zen:3428479,hor:0xe8b184,sun:0xffd3a4,sunI:3.6,el:19,az:262,fog:0xc6a894,fogSun:0xffc58c,fogD:9e-4,fogH:120,haze:7e-8,envI:1.3,clouds:.4,cloudCol:0xffd9b4,exp:.85,overcast:0},seadawn:{zen:4158644,hor:0xffd7a2,sun:0xffd09a,sunI:4.2,el:23,az:78,fog:0xa9aec4,fogSun:0xffcf94,fogD:13e-5,fogH:200,haze:28e-9,envI:1.9,clouds:.34,cloudCol:0xffd9b8,exp:1,overcast:0},sakura:{zen:4165600,hor:0xe9e1ea,sun:0xfff0dc,sunI:4.1,el:37,az:246,fog:0xd8cbd9,fogSun:0xffeadf,fogD:42e-5,fogH:60,haze:6e-8,envI:1.05,clouds:.3,cloudCol:0xffffff,exp:.84,overcast:0},maple:{zen:3830452,hor:0xf4d2a0,sun:0xffd59a,sunI:4,el:27,az:246,fog:0xccb091,fogSun:0xffd193,fogD:7e-4,fogH:70,haze:6e-8,envI:1,clouds:.24,cloudCol:0xfff0dc,exp:.84,overcast:0},snow:{zen:8823741,hor:0xdde6ee,sun:0xfff0dc,sunI:2.3,el:32,az:240,fog:0xc2cdd8,fogSun:0xefeae2,fogD:.0019,fogH:120,haze:1e-7,envI:1.05,clouds:.7,cloudCol:0xeff3f7,exp:.7,overcast:.35},stars:{zen:660788,hor:2837884,sun:0xa9c4f4,sunI:.95,el:40,az:262,fog:1517898,fogSun:2769514,fogD:5e-4,fogH:80,haze:4e-8,envI:1.75,clouds:.02,cloudCol:2767960,exp:1.35,stars:3,overcast:0},snownight:{zen:1188938,hor:4219022,sun:0xc8d8f8,sunI:1.5,el:40,az:262,fog:3361386,fogSun:4875916,fogD:.0014,fogH:100,haze:6e-8,envI:1.7,clouds:.3,cloudCol:5927576,exp:1.2,stars:1.6,overcast:0},rift:{zen:6260390,hor:0xe8cda0,sun:0xffe2b0,sunI:4.4,el:46,az:70,fog:9675684,fogSun:0xf0cf98,fogD:.0019,fogH:160,haze:2e-7,envI:2.1,clouds:.7,cloudCol:0xd8d2c4,exp:1.3,overcast:.3}},p3=new G,m3=new G,h3=class{scene;gl;sun=new c_(0xffffff,3);sky;sea;rain;fog=new rs(0xffffff,.001);cur={...f3.morning};from=this.cur;rainAmt=0;rainT=0;seaOn=!1;inCloud=0;flash=0;extraFog=0;extraFogT=0;tunnel=0;cy={value:226};fall;fu;fallK=0;u;pm;rt;envScene=new is;lastEnv=null;ru;constructor(e,t,n,r,i,a,o){if(this.scene=e,this.gl=t,e.fog=this.fog,e.add(this.sun,this.sun.target),this.sun.castShadow=o>0,o){this.sun.shadow.mapSize.setScalar(o);let e=this.sun.shadow.camera;e.left=e.bottom=-46,e.right=e.top=46,e.near=1,e.far=260,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,this.sun.shadow.intensity=.96}this.u={uZen:{value:new G},uHor:{value:new G},uSC:{value:new G},uCC:{value:new G},uCl:{value:.4},uOv:{value:0},uSt:{value:0},tNoise:{value:i3(`noise`,!1)},uFC:{value:new G},uFl:{value:0},uEnv:{value:0},...x4};let s=new bh({uniforms:this.u,side:1,depthWrite:!1,depthTest:!1,toneMapped:!0,vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.); gl_Position=p.xyww; }`,fragmentShader:`varying vec3 vD; uniform vec3 uZen,uHor,uSC,uCC,uFC,uSunDir; uniform float uCl,uOv,uSt,uTime,uFl,uEnv; uniform sampler2D tNoise;
      float fb(vec2 p){ return texture2D(tNoise,p).r*.62+texture2D(tNoise,p*2.7+.3).g*.3+texture2D(tNoise,p*6.1).g*.08; }
      void main(){ vec3 d=normalize(vD); float y=max(d.y,0.), s=max(dot(d,uSunDir),0.);
        vec3 c=mix(uHor,uZen,1.-exp(-y*3.4)); c+=uSC*(pow(s,6.)*.16*(1.-y)+pow(s,60.)*.35+pow(s,900.)*1.6)*(1.-uOv*.9); 
        c+=uSC*smoothstep(.99985,.99994,s)*24.*(1.-uOv)*(1.-uEnv);
        if(y>.012){ vec2 p=d.xz/(d.y+.11)*.045; vec2 w=vec2(uTime*.00045,uTime*.0002); float a=fb(p+w), b=fb(p+w+uSunDir.xz*.012); float cov=mix(.62,.3,uCl); float m=smoothstep(cov,cov+.34,a); float lit=clamp(.62+(a-b)*5.,.25,1.25);
          vec3 cc=uCC*mix(.55,1.05,lit)+uSC*pow(s,8.)*.35*(1.-m*.6); c=mix(c,cc,m*smoothstep(.012,.16,y)*mix(.86,1.,uOv)); }
        c=mix(uFC,c,smoothstep(-.02,.085+uOv*.1,d.y)); if(d.y<0.) c=mix(c,uFC*.42,smoothstep(0.,-.5,d.y)*uEnv);
        if(uSt>0.){ vec2 q=floor(d.xz/(d.y+.4)*190.); float h=fract(sin(dot(q,vec2(12.98,78.2)))*43758.5); c+=vec3(.8,.9,1.)*step(.9965,h)*uSt*smoothstep(.15,.5,y)*(.4+.6*fract(h*77.));
          if(uSt>1.5){ /* 銀河與流星 */ float b=dot(d,normalize(vec3(.86,.16,.48))), k=(uSt-1.5)*smoothstep(.02,.14,y); float m=exp(-b*b*13.)*(.2+1.5*pow(fb(vec2(atan(d.x,d.z)*.16,d.y*.34)),2.)); c+=mix(vec3(.05,.085,.17),vec3(.2,.15,.17),m)*m*k*1.5; vec2 s2=d.xz/(d.y+.55)*64., r=floor(s2), rf=s2-r-.5; float e=fract(sin(dot(r,vec2(39.35,11.13)))*24634.6); vec2 jt=vec2(fract(e*91.7),fract(e*37.1))*.6-.3; float sz=.03+.09*pow(fract(e*193.),4.); c+=mix(vec3(1.,.86,.7),vec3(.72,.85,1.),fract(e*17.))*step(.62-.4*m,e)*smoothstep(sz,sz*.25,length(rf-jt))*k*(.75+.35*sin(uTime*3.+e*90.)); float t=uTime/7., i=floor(t), f=fract(t)*7.; vec2 a=vec2(fract(sin(i*12.9)*437.5)*1.6-.8,.45+.3*fract(sin(i*7.3)*913.1)), v=normalize(vec2(fract(i*.37)-.5,-.45)); vec2 q2=vec2(d.x/max(.2,abs(d.z)),d.y)-a-v*f*.9; float al=dot(q2,v), ac=length(q2-v*al); c+=vec3(1.,.95,.85)*k*2.*smoothstep(.0035,0.,ac)*smoothstep(-.28,0.,al)*step(al,0.)*step(f,.7); } }
        c+=uFl*vec3(.5,.6,.8)*(.35+y); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),c=new uh(1,40,24);this.sky=new q(c,s),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,e.add(this.sky);let l=new q(c,s.clone());l.material.uniforms={...this.u,uEnv:{value:1}},l.frustumCulled=!1,this.envScene.add(l),this.pm=new e0(t);let u=[],d=[];for(let e=0;e<=64;e++)for(let t=0;t<=128;t++){let n=9+6200*(e/64)**2.6,r=t/128*Math.PI*2;u.push(Math.cos(r)*n,0,Math.sin(r)*n)}for(let e=0;e<64;e++)for(let t=0;t<128;t++){let n=e*129+t,r=n+128+1;d.push(n,n+1,r,r,n+1,r+1)}let f=new el;f.setAttribute(`position`,new K(u,3)),f.setIndex(d),this.sea=new q(f,new bh({transparent:!0,depthWrite:!1,side:2,uniforms:{...this.u,tH:{value:n},uF:{value:r},tC:{value:i},uK:{value:a},uFogD:{value:0},uCY:this.cy},vertexShader:`uniform vec3 uCam; uniform float uTime,uCY; uniform sampler2D tNoise; varying vec3 vW; varying float vH;
      float cl(vec2 p){ vec2 w=vec2(uTime*.9,uTime*.35); float a=textureLod(tNoise,(p+w)/1900.,0.).r, b=textureLod(tNoise,(p+w*1.5)/520.,0.).g; return (a-.5)*52.+(b-.5)*20.; }
      void main(){ vec3 p=position; p.xz+=uCam.xz; float d=length(position.xz); vH=cl(p.xz); p.y=uCY+vH*(.35+.65*smoothstep(30.,400.,d)); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform vec3 uSC,uZen,uHor,uCC,uFC,uSunDir,uFogSun; uniform float uTime; uniform highp sampler2D tH; uniform highp sampler2D tC; uniform vec4 uF,uK; uniform sampler2D tNoise; varying vec3 vW; varying float vH;
      float fb(vec2 p){ vec2 w=vec2(uTime*.9,uTime*.35); return texture2D(tNoise,(p+w)/520.).g*.6+texture2D(tNoise,(p+w*1.6)/130.).g*.28+texture2D(tNoise,(p+w*2.)/37.).b*.12; }
      float bh(sampler2D t,vec2 p){ ivec2 i=ivec2(floor(p)); vec2 f=fract(p); return mix(mix(texelFetch(t,i,0).r,texelFetch(t,i+ivec2(1,0),0).r,f.x),mix(texelFetch(t,i+ivec2(0,1),0).r,texelFetch(t,i+ivec2(1,1),0).r,f.x),f.y); }
      void main(){ vec3 v=vW-cameraPosition; float d=length(v); vec3 n=v/d; vec2 p=vW.xz; float e=7.+d*.012; float a=fb(p), ax=fb(p+vec2(e,0.)), az=fb(p+vec2(0.,e));
        vec3 N=normalize(vec3((a-ax)*34./e*3.,1.,(a-az)*34./e*3.)); float l=clamp(dot(N,uSunDir)*1.5+.28,0.,1.3); float s=max(dot(n,uSunDir),0.);
        vec3 c=mix(uZen*.55+uHor*.28, uSC*1.02+uHor*.12, l); c*=.62+.62*smoothstep(.3,.72,a); c+=uSC*pow(s,5.)*.35;
        vec2 q=(p-uF.xy)/3.; float th; if(q.x>1.&&q.y>1.&&q.x<uF.z-2.&&q.y<uF.w-2.) th=bh(tH,q); else th=bh(tC,clamp((p-uK.xy)/24.,vec2(0.),uK.zw-2.));
        float thick=vW.y+(a-.5)*16.-th; float al=smoothstep(-2.,30.,thick)*.97; al*=smoothstep(4.,70.,d); al*=smoothstep(-4.,14.,cameraPosition.y-vW.y+d*.02);
        float f=1.-exp(-d*.00016); c=mix(c,mix(uFC,uFogSun,pow(s,4.)*.8),f); al*=1.-smoothstep(4600.,6100.,d); gl_FragColor=vec4(c,al);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.sea.frustumCulled=!1,this.sea.renderOrder=5,this.sea.visible=!1,e.add(this.sea);let p=new Float32Array(15600),m=new Float32Array(5200);for(let e=0;e<2600;e++){let t=Math.random(),n=Math.random(),r=Math.random();p.set([t,n,r,t,n,r],e*6),m[e*2+1]=1}let h=new el;h.setAttribute(`position`,new dc(p,3)),h.setAttribute(`e`,new dc(m,1)),this.ru={...x4,uA:{value:0},uV:{value:new U(2,-17,1)},uC:{value:new G}},this.rain=new pf(h,new bh({transparent:!0,depthWrite:!1,uniforms:this.ru,vertexShader:`attribute float e; uniform vec3 uCam,uV; uniform float uTime,uA; varying float vA; void main(){ vec3 B=vec3(26.,18.,26.); vec3 p=position*B+uV*uTime; p=mod(p-uCam+B*.5,B)-B*.5+uCam; p-=uV*e*.032; float d=distance(p,uCam); vA=smoothstep(1.,4.,d)*(1.-smoothstep(8.,13.,d))*(1.-e*.8); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uA; uniform vec3 uC; varying float vA; void main(){ gl_FragColor=vec4(uC,vA*uA*.5); }`})),this.rain.frustumCulled=!1,this.rain.renderOrder=20,e.add(this.rain);{let t=new Float32Array(6600),n=new Float32Array(2200);for(let e=0;e<1100;e++){let r=Math.random(),i=Math.random(),a=Math.random();t.set([r,i,a,r,i,a],e*6),n[e*2+1]=1}let r=new el;r.setAttribute(`position`,new dc(t,3)),r.setAttribute(`e`,new dc(n,1)),this.lr={...x4,uA:this.ru.uA,uV:this.ru.uV,uP:{value:new U},uD:{value:new U(0,0,-1)},uI:{value:0}},this.lit=new pf(r,new bh({transparent:!0,depthWrite:!1,blending:2,uniforms:this.lr,vertexShader:`attribute float e; uniform vec3 uP,uD,uV; uniform float uTime; varying float vA; void main(){ vec3 B=vec3(24.,11.,24.),C=uP+uD*12.; vec3 p=position*B+uV*uTime; p=mod(p-C+B*.5,B)-B*.5+C; vec3 w=p-uP; float z=dot(w,uD),r=length(w-uD*z); vA=smoothstep(.4,1.6,z)*(1.-smoothstep(7.,24.,z))*(1.-smoothstep(z*.04,z*.34+.3,r))*(1.-e*.7); p-=uV*e*.05; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uA,uI; varying float vA; void main(){ gl_FragColor=vec4(vec3(1.,.9,.68),vA*uA*uI); }`})),this.lit.frustumCulled=!1,this.lit.renderOrder=21,this.lit.visible=!1,e.add(this.lit)}this.flakes()}flakes(){let e=new Float32Array(4500),t=new Float32Array(3e3);for(let n=0;n<1500;n++)e.set([Math.random(),Math.random(),Math.random()],n*3),t.set([Math.random(),Math.random()],n*2);let n=new el;n.setAttribute(`position`,new dc(e,3)),n.setAttribute(`e`,new dc(t,2)),this.fu={...x4,uK:{value:1},uL:{value:1},uH:{value:400},uA:{value:0}},this.fall=new yf(n,new bh({transparent:!0,depthWrite:!1,uniforms:this.fu,vertexShader:`attribute vec2 e; uniform vec3 uCam; uniform float uTime,uK,uH,uA; varying float vA; varying vec2 vE; varying float vT; void main(){ vec3 B=vec3(34.,18.,34.); vec3 v=uK<1.5?vec3(1.1,-1.5,.6):vec3(1.3,-.85,.7); vec3 p=position*B+v*uTime*(.7+.6*e.x); p.x+=sin(uTime*1.3+e.y*40.)*(uK<1.5?.35:.8); p.z+=cos(uTime*1.1+e.x*40.)*(uK<1.5?.3:.7); p=mod(p-uCam+B*.5,B)-B*.5+uCam; vec4 q=viewMatrix*vec4(p,1.); float d=-q.z; vA=smoothstep(.7,2.4,d)*(1.-smoothstep(11.,17.,length(p-uCam)))*step(e.x,uK<1.5?uA:uA*.42); vE=e; vT=uTime; gl_Position=projectionMatrix*q; gl_PointSize=vA<=0.?0.:clamp(uH/max(d,.3)*(uK<1.5?.035+.03*e.y:.085+.03*e.y),1.5,46.); }`,fragmentShader:`uniform float uK,uL; varying float vA; varying vec2 vE; varying float vT; void main(){ vec2 q=gl_PointCoord*2.-1.; vec3 c; float a; if(uK<1.5){ a=smoothstep(1.,.25,length(q)); c=vec3(.93,.96,1.); } else { float r=vT*(1.+2.*vE.x)+vE.y*6.28; q=mat2(cos(r),sin(r),-sin(r),cos(r))*q; q.y/=.35+.55*abs(sin(vT*(1.6+vE.y*2.)+vE.x*9.)); a=smoothstep(1.,.8,length(q)+.25*max(0.,q.x)*step(uK,2.5)); c=uK<2.5?mix(vec3(1.,.7,.78),vec3(1.,.88,.91),vE.x):mix(vec3(.72,.16,.04),vec3(.95,.55,.1),vE.x); c*=.82+.3*q.x*.5; } gl_FragColor=vec4(c*uL,a*vA*.92); if(gl_FragColor.a<.02) discard; }`})),this.fall.frustumCulled=!1,this.fall.renderOrder=19,this.fall.visible=!1,this.scene.add(this.fall)}season(e,t,n){x4.uSe.value.set(t[0],t[1],t[2],0),this.fallK=e,this.fu.uK.value=Math.max(1,e),this.fu.uL.value=n?.62:1}lit;lr;lampRain(e,t,n){this.lr.uP.value.copy(e),this.lr.uD.value.copy(t),this.lr.uI.value=n*.62,this.lit.visible=n>.2&&this.rainAmt>.05}rate=.35;set(e,t=!1,n=.35){this.rate=n,this.target={stars:0,...typeof e==`string`?f3[e]:e};{let e=this.target.az-this.cur.az;this.target.az-=Math.round(e/360)*360}t&&(this.cur={...this.target},this.rainAmt=this.rainT,this.extraFog=this.extraFogT,this.refreshEnv())}target=f3.morning;*ready(){let e=this.gl,t=e.getRenderTarget(),n=new ga(4,4),r=new r_(90,1,.1,100),i=[],a=a=>{e.setRenderTarget(n);try{i.push(...e.compile(a,r))}finally{e.setRenderTarget(t)}};this.apply(),a(this.envScene),yield i;try{let e=this.pm,t=e._cubeMapGenerator,n=Object.prototype.hasOwnProperty.call(t,`render`),r=t.render;e._setSize(256),e._getSourceTarget(!0),t.render=()=>{};try{let t=e._allocateTarget();e._applyPMREM(t),t.dispose()}finally{n?t.render=r:delete t.render}let o=new Ef(1,1,1);for(let t of[e._ggxMaterial,e._integrationMaterial])a(new q(o,t)),yield i}catch{}n.dispose()}refreshEnv(){this.apply();let e=this.rt;this.rt=this.pm.fromScene(this.envScene,0,.1,100),this.scene.environment=this.rt.texture,e?.dispose(),this.lastEnv={...this.cur}}apply(){let e=this.cur,t=e.el*Math.PI/180,n=e.az*Math.PI/180;x4.uSunDir.value.set(Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)),this.u.uZen.value.set(e.zen),this.u.uHor.value.set(e.hor),this.u.uSC.value.set(e.sun),this.u.uCC.value.set(e.cloudCol),this.u.uCl.value=e.clouds,this.u.uOv.value=e.overcast,this.u.uSt.value=e.stars??0,this.u.uFC.value.set(e.fog),this.fog.color.set(e.fog),x4.uFogSun.value.set(e.fogSun),x4.uSunCol.value.set(e.sun)}t=0;envT=0;update(e,t,n){this.t+=e,x4.uTime.value=this.t,x4.uCam.value.copy(t),x4.uFocus.value.copy(n);let r=this.cur,i=this.target,a=1-Math.exp(-e*this.rate);for(let e of[`zen`,`hor`,`sun`,`fog`,`fogSun`,`cloudCol`])r[e]=p3.set(r[e]).lerp(m3.set(i[e]),a).getHex();for(let e of[`sunI`,`el`,`az`,`fogD`,`fogH`,`haze`,`envI`,`clouds`,`exp`,`overcast`,`stars`])r[e]=I(r[e]??0,i[e]??0,a);this.apply(),this.rainAmt=L(this.rainAmt,this.rainT,.5,e),this.extraFog=L(this.extraFog,this.extraFogT,.5,e),this.flash=Math.max(0,this.flash-e*3);let o=t.y,s=this.cy.value,c=this.seaOn?N(s-46,s-14,o)*(1-N(s-2,s+12,o)):0;if(this.inCloud=c,this.fog.density=r.fogD,x4.uFogH.value.set(c*.021+this.extraFog,0,r.fogH,r.haze),this.extraFog>.001||c>.05){let e=R(Math.max(this.extraFog*40,c));this.fog.color.lerp(p3.set(r.hor).lerp(m3.set(r.overcast>.5?r.fog:0xaab4b8),.5),e*.6),this.u.uFC.value.copy(this.fog.color),this.u.uOv.value=Math.max(this.u.uOv.value,e),this.u.uHor.value.lerp(this.fog.color,e),this.u.uZen.value.lerp(this.fog.color,e*.85),this.u.uCl.value=I(this.u.uCl.value,0,e)}let l=1-.7*this.tunnel,u=r.sunI*(1-.8*c)*l;this.u.uFl.value=this.flash,this.sun.color.set(r.sun),this.sun.intensity=u+this.flash*4,x4.uSunMul.value=l,this.scene.environmentIntensity=r.envI*l+this.flash*.6,this.gl.toneMappingExposure=I(this.gl.toneMappingExposure,r.exp*(1+.75*this.tunnel),1-Math.exp(-e*2)),this.tunnel>.01&&(this.fog.color.multiplyScalar(1-.96*this.tunnel),x4.uFogSun.value.multiplyScalar(1-.96*this.tunnel));let d=this.sun.shadow,f=92/Math.max(1,d.mapSize.x),p=x4.uSunDir.value,m=this.sun.target.position.copy(n);if(m.x=Math.round(m.x/f/8)*f*8,m.y=Math.round(m.y/f/8)*f*8,m.z=Math.round(m.z/f/8)*f*8,this.sun.position.copy(m).addScaledVector(p,120),this.sun.target.updateMatrixWorld(),this.sea.visible=this.seaOn&&o>s-16,this.fu.uA.value=L(this.fu.uA.value,this.fallK&&this.tunnel<.5?1:0,2.5,e),this.fall.visible=this.fu.uA.value>.02,this.fu.uH.value=this.gl.domElement.height,this.rain.visible=this.rainAmt>.02&&this.tunnel<.5,this.ru.uA.value=this.rainAmt,this.ru.uC.value.set(r.hor).lerp(p3.set(0xdfe8ee),.5),x4.uWet.value=L(x4.uWet.value,R(this.rainAmt*1.3),.3,e),x4.uWind.value=1+this.rainAmt*1.6,this.envT+=e,this.envT>1.2&&this.lastEnv){this.envT=0;let e=this.lastEnv;Math.abs(e.sunI-r.sunI)+Math.abs(e.overcast-r.overcast)*3+Math.abs(e.exp-r.exp)*3>.5&&this.refreshEnv()}}},g3=d.indexOf(`broad`),_3={palm:[0,0,1,2],fern:[1,0,1,2],cedar:[2,0,1,1],cypress:[2,1,1,1],bamboo:[3,0,1,1],broad:[3,1,1,1],under:[0,2,2,1],grass:[0,3,2,1],tea:[2,2,1,1],azalea:[2,3,1,1],banana:[3,2,1,2]},X=(e=0,t=0,n=0)=>new U(e,t,n),v3=class{p=[];n=[];u=[];k=[];i=[];vert(e,t,n,r,i,a,o){return this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.u.push(n,r),this.k.push(i,a,o),this.p.length/3-1}leaf(e,t,n,r,i,a,o,s,c,l=1,u=0){let[d,f,p,m]=_3[e],h=.003,g=e=>(d+h+e*(p-2*h))/4,_=e=>1-(f+m-h-e*(m-2*h))/4,v=X().crossVectors(n,r).normalize(),y=t.clone(),b=n.clone().normalize(),x=u?[-1,0,1]:[-1,1],S=this.p.length/3;for(let e=0;e<=s;e++){let t=e/s;for(let e of x){let n=y.clone().addScaledVector(v,e*a/2);e&&u&&(n.y-=u*a/2);let r=n.clone().sub(c).normalize().lerp(X(0,1,0),.35).normalize();this.vert(n,r,g((e+1)/2),_(t),0,l*(.62+.38*t),.3+t)}y.addScaledVector(b,i/s),b.y-=o/s,b.normalize()}let C=x.length;for(let e=0;e<s;e++)for(let t=0;t<C-1;t++){let n=S+e*C+t;this.i.push(n,n+1,n+C,n+1,n+C+1,n+C)}}tube(e,t,n,r,i=.55,a=1,o,s=1){let c=this.p.length/3,l=e.length,u=0;for(let c=0;c<l;c++){let d=e[Math.min(l-1,c+1)].clone().sub(e[Math.max(0,c-1)]).normalize(),f=Math.abs(d.y)>.9?X(1,0,0):X(0,1,0),p=X().crossVectors(d,f).normalize(),m=X().crossVectors(d,p);c&&(u+=e[c].distanceTo(e[c-1])*r);for(let r=0;r<=n;r++){let d=r/n*Math.PI*2,f=p.clone().multiplyScalar(Math.cos(d)).addScaledVector(m,Math.sin(d)),h=t[c]*(o?o(d,c/(l-1)):1);this.vert(e[c].clone().addScaledVector(f,h),f,r/n*a,u,s,I(i,1,R(c/(l-1)*3)),c/(l-1)*.3)}}for(let e=0;e<l-1;e++)for(let t=0;t<n;t++){let r=c+e*(n+1)+t,i=r+n+1;this.i.push(r,i,r+1,r+1,i,i+1)}}build(e=!1){let t=new el;if(t.setAttribute(`position`,new K(this.p,3)),t.setAttribute(`normal`,new K(this.n,3)),t.setAttribute(`uv`,new K(this.u,2)),t.setAttribute(`kind`,new K(this.k,3)),t.setIndex(this.i),e){let e=t.attributes.normal.array.slice();t.computeVertexNormals();let n=t.attributes.normal.array;for(let t=0;t<this.k.length/3;t++)this.k[t*3]<.5&&(n[t*3]=e[t*3],n[t*3+1]=e[t*3+1],n[t*3+2]=e[t*3+2])}return t}},y3=(e,t)=>X(Math.cos(e)*Math.cos(t),Math.sin(t),Math.sin(e)*Math.cos(t)),b3=(e,t,n,r,i,a,o,s,c=1)=>()=>{let l=new v3,u=ce(s);l.tube([X(0,-1,0),X(0,.6,0),X(0,t*.5,0),X(0,t*.97,0)],[n*1.5,n,n*.62,.03],8,.5,.5,2);for(let n=0;n<i;n++){let s=n/(i-1),d=t*I(r,.97,s),f=o*(1-s)**c*.9+o*.16;for(let r=0;r<a;r++){let c=r/a*6.283+n*2.4+u()*.7,p=f*(.75+u()*.5);l.leaf(e,X(0,d+(u()-.5)*t/i,0),y3(c,.22+s*.6-.2*u()),X((u()-.5)*1.5,1,(u()-.5)*1.5),p,p*.82,.95-s*.5,2,X(0,d-o*.7,0),.5+.5*s,.35)}}return l.build()},x3={palm:{h:10,w:5.4,make:()=>{let e=new v3,t=ce(1),n=[];for(let e=0;e<=6;e++)n.push(X(.25*Math.sin(e*.4),e/6*8-(e?0:.5),.1*e/6));e.tube(n,[.17,.12,.1,.1,.095,.09,.1],7,.35,.8,1,void 0,2);let r=n[6];e.tube([r,r.clone().add(X(0,1,0))],[.13,.06],7,.3,1,1,void 0,3);for(let n=0;n<10;n++){let i=n*2.4,a=1.15-n*.115;e.leaf(`palm`,r.clone().add(X(0,.8-n*.03,0)),y3(i,a),X(0,1,0),2.7+t()*.4,1.25,1.5,5,r.clone().add(X(0,-.6,0)),1,.45)}return e.build()}},bamboo:{h:11,w:9,make:()=>{let e=new v3,t=ce(2);for(let n=0;n<13;n++){let n=t()*6.28,r=.3+t()*.8,i=.14+t()*.26,a=8+t()*4,o=[];for(let e=0;e<=5;e++){let t=e/5;o.push(X(Math.cos(n)*(r+i*a*t*t),a*t*(1-.1*t*t)-.2,Math.sin(n)*(r+i*a*t*t)))}e.tube(o,[.06,.055,.05,.04,.025,.01],4,.6,.5,1,void 0,3);for(let r=0;r<6;r++){let i=.42+.56*r/5,s=Math.min(4,i*5|0),c=o[s].clone().lerp(o[s+1],i*5-s);e.leaf(`bamboo`,c,y3(n+(t()-.5)*4.5,.35),X(0,1,0),1.7+t()*.7,1.8,1.2,2,X(0,a*.5,0),.7+.3*i,.25)}}return e.build()}},banana:{h:4.6,w:5,make:()=>{let e=new v3,t=ce(3);e.tube([X(0,-.3,0),X(.05,1.2,0),X(0,2.3,0)],[.17,.14,.09],7,.5,1,1,void 0,3);for(let n=0;n<8;n++)e.leaf(`banana`,X(0,2.2,0),y3(n*2.4,1.25-n*.1),X(0,1,0),2.4+t()*.5,.85,1.7,5,X(0,1,0),1,.3);return e.build()}},broad:{h:10,w:9.5,make:()=>{let e=new v3,t=ce(4);e.tube([X(0,-.6,0),X(.1,1.4,0),X(-.1,3.4,.1),X(.2,6.4,0)],[.5,.3,.25,.1],8,.5,.5,2);for(let n=0;n<5;n++){let r=n*1.257+t();e.tube([X(0,2.8+n*.3,0),X(Math.cos(r)*1.4,4.4+t(),Math.sin(r)*1.4),X(Math.cos(r)*2.9,5.7+t(),Math.sin(r)*2.9)],[.15,.09,.04],5,.5)}let n=[X(0,7.6,0)];for(let e=0;e<5;e++){let t=e*1.257+.5;n.push(X(Math.cos(t)*(2.3+e%2*.7),5.1+e*1.7%1.9,Math.sin(t)*(2.3+e%2*.7)))}return n.forEach((n,r)=>{let i=1.15+.5*t();for(let a=0;a<11;a++){let o=1-2*(a+.3)/11,s=Math.sqrt(1-o*o),c=a*2.4+r,l=n.clone().add(X(Math.cos(c)*s*i,o*i*.72,Math.sin(c)*s*i)),u=y3(t()*6.28,.2+t()*1.1);e.leaf(`broad`,l.clone().addScaledVector(u,-.95),u,y3(t()*6.28,.3),1.9,1.9,.1,1,n.clone().add(X(0,-.9,0)),R(.42+.3*(o+1)*.5+.3*(n.y-4.5)/3))}}),e.build()}},cedar:{h:24,w:8,make:b3(`cedar`,24,.34,.26,21,4,3.2,5)},cypY:{h:20,w:9.5,make:b3(`cypress`,20,.4,.2,16,4,3.9,6,.8)},giant:{h:34,w:19,make:()=>{let e=new v3,t=ce(7),n=[],r=[];for(let e=0;e<=12;e++){let t=e/12;n.push(X(Math.sin(t*2.3)*.9,t*27-1.2,Math.sin(t*3.4)*.6)),r.push(2.05*(1-t)**.62+.28+1.3*Math.exp(-t*15))}e.tube(n,r,18,.34,.42,5,(e,t)=>1+(.16*Math.sin(e*5+t*2.4)+.09*Math.sin(e*9-t*5))*(1-t*.55)+.22*Math.max(0,Math.sin(e*4+1))*Math.exp(-t*11));for(let r=0;r<13;r++){let i=.42+.58*r/12,a=r*2.4,o=Math.min(11,i*12|0),s=n[o].clone().lerp(n[o+1],i*12-o),c=(4.6-2.2*i)*(.8+t()*.5),l=s.clone().add(y3(a,.25+t()*.3).multiplyScalar(c));e.tube([s,s.clone().lerp(l,.5).add(X(0,-.3,0)),l],[.42*(1.3-i),.26*(1.3-i),.08],5,.4,.8);for(let n=0;n<8;n++){let n=s.clone().lerp(l,.45+.62*t()).add(X((t()-.5)*2,t()*1.2-.3,(t()-.5)*2));e.leaf(`cypress`,n,y3(t()*6.28,.15+t()*.4),X(0,1,0),3+t(),3.2,.8,2,s.clone().add(X(0,-2,0)),.55+.45*t(),.3)}}for(let t=0;t<9;t++)e.leaf(`cypress`,X(.6,24+t*.75,0),y3(t*2.4,.4),X(0,1,0),3.2-t*.15,3.2,.7,2,X(0,23,0),1,.3);return e.build(!0)}},tfern:{h:6.5,w:6.8,make:()=>{let e=new v3,t=ce(8);e.tube([X(0,-.4,0),X(.1,2,0),X(0,4.3,.1)],[.17,.11,.1],7,.8,.5);for(let n=0;n<13;n++)e.leaf(`fern`,X(0,4.25,.1),y3(n*2.4,1.1-n*.07),X(0,1,0),2.9+t()*.5,1.35,1.45,5,X(0,3,0),.75+.25*t(),.2);return e.build()}},fir:{h:13,w:7,make:b3(`cedar`,13,.26,.1,13,4,2.8,9,.75)},snag:{h:12,w:5,make:()=>{let e=new v3,t=ce(10);e.tube([X(0,-.5,0),X(.1,4,0),X(-.15,8,.1),X(.1,12,0)],[.36,.24,.15,.03],7,.4,.8,1.5);for(let n=0;n<9;n++){let r=3+n*.95,i=n*2.4,a=(2.4-n*.16)*(.6+t()*.7);e.tube([X(0,r,0),X(Math.cos(i)*a*.6,r+.35,Math.sin(i)*a*.6),X(Math.cos(i)*a,r+.9+t()*.6,Math.sin(i)*a)],[.08,.045,.012],4,.5,1)}return e.build()}}},S3={ufern:[`under`,2.3,1.15],ugrass:[`grass`,2.6,1.3],utea:[`tea`,1.25,1],uaz:[`azalea`,1.15,.95]},C3=Object.keys(S3),w3=[[.95,1.05,.62],[.8,.72,.42],[1,1,1],[1,1,1],[.3,.44,.15]];function T3(e,t,n=!1){let r=new Sh({map:e===`near`?i3(`leaves`):t,roughness:.72,metalness:0,side:2,alphaTest:.4}),i={value:i3(`bark`)},a={value:new H(44,56)};return r.userData.lod=a,S4(r,`veg`+e+n,t=>{t.uniforms.tBark=i,t.uniforms.uL=a,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${e===`near`?`attribute vec3 kind;`:`attribute vec4 cellv;`} uniform float uTime,uWind; uniform vec3 uCam; varying vec4 vK; varying vec3 vWp;`).replace(`#include <begin_vertex>`,e===`near`?`vec3 transformed=position; vec3 io=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vK=vec4(kind.xy,distance(io,uCam),fract(io.x*.37+io.z*.73));
        float wv=sin(uTime*1.3+io.x*.21+io.z*.17)*.6+sin(uTime*2.7+io.x*.5+position.y)*.3; transformed.xz+=wv*uWind*vec2(.022,.014)*position.y*.16*(.3+kind.z); if(kind.x<.5) transformed+=normal*sin(uTime*5.+position.x*3.+position.z*2.+io.x)*.018*uWind*kind.z;`:`vec3 io=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vec3 tc=uCam-io; vec2 fw=normalize(tc.xz+vec2(1e-4)); float sx=length(instanceMatrix[0].xyz), sy=length(instanceMatrix[1].xyz); vec3 rt=vec3(fw.y,0.,-fw.x);
        vec3 wp=rt*position.x*sx*cellv.z*(cellv.w)+vec3(0.,position.y*sy*abs(cellv.z)*0.+position.y*sy,0.); vec3 transformed=position; vK=vec4(0.,1.,length(tc),fract(io.x*.37+io.z*.73)); vWp=vec3(position.x*2.,position.y,0.);`),e===`imp`&&(t.vertexShader=t.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
vMapUv=cellv.xy+vec2(uv.x*(1./5.),uv.y*.5);`).replace(`#include <beginnormal_vertex>`,`vec3 io2=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vec2 fw2=normalize((uCam-io2).xz+vec2(1e-4)); vec3 objectNormal=normalize(vec3(fw2.y,0.,-fw2.x)*position.x*1.3+vec3(fw2.x,0.,fw2.y)*.6+vec3(0.,.25+position.y*.5,0.));`).replace(`#include <defaultnormal_vertex>`,`vec3 transformedNormal=(viewMatrix*vec4(objectNormal,0.)).xyz;`).replace(`#include <project_vertex>`,`vec4 mvPosition=viewMatrix*vec4(io+wp,1.); gl_Position=projectionMatrix*mvPosition;`).replace(`#include <worldpos_vertex>`,`vec4 worldPosition=vec4(io+wp,1.);`)),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tBark; uniform vec2 uL; uniform vec3 uCam,uFocus; uniform vec4 uSe; uniform float uWet; varying vec4 vK; varying vec3 vWp; float ig(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }`).replace(`#include <map_fragment>`,`float dz=ig(gl_FragCoord.xy); float fd=smoothstep(uL.x,uL.y,vK.z+(vK.w-.5)*5.); ${e===`near`?`if(fd>dz) discard;`:`if(1.-fd>dz) discard;`}
        ${e===`near`?`vec3 wq=(vec4(vFogMv,0.)*viewMatrix).xyz; float cd=length(wq); if(cd<3.2&&smoothstep(1.,3.2,cd)<dz) discard; vec3 fv=uFocus-cameraPosition; float ft=clamp(dot(wq,fv)/dot(fv,fv),0.,.86); float fq=distance(wq,fv*ft); if(ft>.02&&ft<.85&&fq<2.6&&smoothstep(1.2,2.6,fq)<dz) discard;`:``}
        vec4 tx=texture2D(map,vMapUv); vec2 dx=dFdx(vMapUv*2048.),dy=dFdy(vMapUv*2048.); float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); tx.a*=1.+lod*.22;
        ${e===`near`?`if(vK.x>.5) tx=vec4(vK.x<1.5?texture2D(tBark,vMapUv).rgb*1.5:(vK.x<2.5?vec3(.27,.27,.2):vec3(.16,.23,.07))*(.72+.4*smoothstep(0.,.12,abs(fract(vMapUv.y*2.)-.5))),1.);`:``} /* 色差大於 5 是暗號：10 開頭開花、20 開頭紅葉 */ if(vColor.r>5.&&vK.x<.5){ float lu=dot(tx.rgb,vec3(.33)), hq=fract(vK.w*7.3); ${e===`imp`?`float brn=smoothstep(.02,.1,tx.g-tx.r*.86);`:`float brn=1.;`} vec3 bl=vColor.r<15.?mix(vec3(.78,.27,.22),mix(vec3(1.,.62,.55),vec3(1.,.8,.7),hq),clamp(lu*5.5,0.,1.)):mix(vec3(.24,.05,.015),mix(vec3(.78,.13,.03),vec3(.95,.46,.05),hq),clamp(lu*5.5,0.,1.)); tx.rgb=mix(tx.rgb,bl,brn); } diffuseColor*=tx; diffuseColor.rgb*=mix(.4,1.,vK.y)*(1.-.25*uWet);`).replace(`#include <color_fragment>`,`diffuseColor.rgb*=vColor.r>15.?vec3(vColor.r-20.):vColor.r>5.?vec3(vColor.r-10.):vColor.rgb; if(uSe.x>.001){ float up=dot(normalize(vNormal),normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)); float sn=uSe.x*smoothstep(-.05,.62,up+(vK.w-.5)*.3)*mix(.25,1.,vK.y)*.9; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.77,.84),sn); }`).replace(`#include <normal_fragment_begin>`,`float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 sv=normalize((viewMatrix*vec4(uSunDir,0.)).xyz); if(vK.x<.5) normal=normalize(mix(normal,sv,.28)); vec3 nonPerturbedNormal=normal;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
float bk=pow(max(dot(-normalize(vViewPosition),sv),0.),3.); reflectedLight.directDiffuse*=1.+(1.-step(.5,vK.x))*bk*${n?`.35`:`1.5`}; reflectedLight.indirectDiffuse*=mix(.45,1.,vK.y);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=roughness*(1.-.35*uWet);`)}),r}var E3=class{gl;caps;group=new So;near=[];imp;under=[];cells=new Map;ucells=new Map;lx=1e9;lz=1e9;range=460;undR=46;density=1;count=0;mats=[];geos=[];constructor(e,t){this.gl=e,this.caps=t;let n=T3(`near`);this.mats.push(n)}*init(){let e=this.caps,t=this.mats[0];yield;let n=new Ch({depthPacking:xr,side:2,alphaTest:.4,map:i3(`leaves`)});n.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 kind; varying float vKk;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vKk=kind.x;`),e.fragmentShader=`varying float vKk;
`+e.fragmentShader.replace(`#include <map_fragment>`,`if(vKk<.5) diffuseColor.a=texture2D(map,vMapUv).a;`)};for(let r of d){yield;let i=x3[r].make();this.geos.push(i);let a=new bd(i,t,r===`giant`?40:e.near);a.customDepthMaterial=n,a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a.count=0,a.instanceColor=new fd(new Float32Array(a.instanceMatrix.count*3),3),this.near.push(a),this.group.add(a)}let r=T3(`near`,void 0,!0);r.userData.lod.value.set(this.undR-12,this.undR-2),this.mats.push(r);for(let t of C3){yield;let[n,i,a]=S3[t],o=new v3;for(let e=0;e<3;e++){let t=e*1.047+.2,r=X(Math.cos(t),0,Math.sin(t));o.leaf(n,X(-r.z*.08,-.08,r.x*.08),X(-r.z*.12,1,r.x*.12),r.clone().cross(X(0,1,0)).normalize(),a,i,0,1,X(0,-1.2,0),1)}let s=new bd(o.build(),r,e.under);s.receiveShadow=!0,s.frustumCulled=!1,s.count=0,s.instanceColor=new fd(new Float32Array(e.under*3),3),this.under.push(s),this.group.add(s)}}fallen(e){this.fm??=(()=>{let e=T3(`near`);return e.userData.lod.value.set(900,905),e})();let t=d.indexOf(`cedar`),n=new bd(this.geos[t],this.fm,1);return n.setMatrixAt(0,new W().makeScale(e,e,e)),n.setColorAt(0,new G(1,.98,.85)),n.castShadow=n.receiveShadow=!0,n.customDepthMaterial=this.near[t].customDepthMaterial,n.frustumCulled=!1,n}fm;bake(){let e=new ga(960,768,{generateMipmaps:!0,minFilter:ot,colorSpace:``});e.texture.anisotropy=2;let t=new bh({side:2,uniforms:{map:{value:i3(`leaves`)},bark:{value:i3(`bark`)}},vertexShader:`attribute vec3 kind; varying vec2 u; varying vec3 k; varying vec3 n; void main(){u=uv;k=kind;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D map,bark; varying vec2 u; varying vec3 k; varying vec3 n; void main(){ vec4 c=k.x>.5?vec4(k.x<1.5?texture2D(bark,u).rgb*1.5:(k.x<2.5?vec3(.27,.27,.2):vec3(.16,.23,.07)),1.):texture2D(map,u); if(c.a<.35) discard; c.rgb*=mix(.35,1.,k.y)*(.72+.28*clamp(n.y*.5+n.z*.6+.4,0.,1.)); gl_FragColor=vec4(pow(c.rgb,vec3(1./2.2)),1.); }`}),n=new is,r=this.gl.getRenderTarget(),i=new G;this.gl.getClearColor(i);let a=this.gl.getClearAlpha();this.gl.setClearColor(2898460,0),this.gl.setRenderTarget(e),this.gl.clear();let o=this.gl.autoClear;this.gl.autoClear=!1,d.forEach((r,i)=>{let a=x3[r],o=new q(this.geos[i],t);n.add(o);let s=new o_(-a.w/2,a.w/2,+a.h,0,-50,50);s.position.set(0,0,0),e.viewport.set(i%5*192,(i/5|0)*384,192,384),e.scissor.copy(e.viewport),e.scissorTest=!0,this.gl.setRenderTarget(e),this.gl.render(n,s),n.remove(o)}),e.scissorTest=!1,e.viewport.set(0,0,960,768),this.gl.setRenderTarget(r),this.gl.autoClear=o,this.gl.setClearColor(i,a);let s=T3(`imp`,e.texture);this.mats.push(s),s.alphaTest=.3;let c=s.onBeforeCompile;s.onBeforeCompile=(e,t)=>{c.call(s,e,t),e.fragmentShader=e.fragmentShader.replace(`vec4 tx=texture2D(map,vMapUv);`,`vec4 tx=texture2D(map,vMapUv); tx.rgb=pow(tx.rgb/max(tx.a,.35),vec3(2.2));`)};let l=new ch(1,1);l.translate(0,.5,0),l.setAttribute(`cellv`,new fd(new Float32Array(this.caps.imp*4),4)),this.imp=new bd(l,s,this.caps.imp),this.imp.frustumCulled=!1,this.imp.count=0,this.imp.instanceColor=new fd(new Float32Array(this.caps.imp*3),3),this.group.add(this.imp),this.lx=1e9}*fill(e){for(let[t,n]of[[`t`,this.cells],[`u`,this.ucells]]){let{d:r,key:i,at:a}=e[t];for(let e=0;e<i.length;e++){let t=[];for(let n=a[e]*7,i=a[e+1]*7;n<i;n+=7)t.push({x:r[n],y:r[n+1],z:r[n+2],s:r[n+3],r:r[n+4],k:r[n+5],c:r[n+6]});n.set(i[e],t),this.count+=t.length,e&15||(yield)}}}setRange(e,t,n){this.range=e,this.undR=t,this.mats[0].userData.lod.value.set(n-4,n),this.mats[2]?.userData.lod.value.set(n-4,n),this.mats[1].userData.lod.value.set(t-7,t-2),this.lx=1e9}se=0;season(e){let t=e[1]?1:e[2]?2:0;t!==this.se&&(this.se=t,this.lx=1e9)}update(e,t=!1){if(!this.imp||!t&&Math.hypot(e.x-this.lx,e.z-this.lz)<5)return;this.lx=e.x,this.lz=e.z;let n=this.mats[0].userData.lod.value.y+6,r=this.range,i=d.map(()=>0),a=Math.ceil(r/64),o=Math.floor(e.x/64),s=Math.floor(e.z/64),c=this.se,l=e=>c&&e.k!==9&&e.k!==g3&&d[e.k]!==`giant`&&e.c*57%1<.56?g3:e.k,u=this.imp.geometry.attributes.cellv,f=this.imp.instanceMatrix.array,p=this.imp.instanceColor.array,m=0,h=(e,t,n,r)=>{let i=r===9?1.5:1,a=(.78+n*.42)*(r<20?1.18:1);if(e[t]=a*i*(1+(n*7%1-.5)*.28),e[t+1]=a*i,e[t+2]=a*i*(1-(n*13%1-.5)*.22),r>=20){let n=w3[r-20];e[t]*=n[0],e[t+1]*=n[1],e[t+2]*=n[2]}else c&&r===g3&&(e[t]=e[t+1]=e[t+2]=(c===1?10:20)+.72+n*.34)};for(let t=-a;t<=a;t++)for(let c=-a;c<=a;c++){let a=this.cells.get((o+t+500)*2e3+s+c+1e3);if(a)for(let t of a){let a=t.x-e.x,o=t.z-e.z,s=Math.sqrt(a*a+o*o);if(s>r||this.density<1&&s>60&&t.c>this.density)continue;let c=l(t);if(s<n){let e=this.near[c],n=i[c];if(n<e.instanceMatrix.count){i[c]++;let r=e.instanceMatrix.array,a=n*16,o=Math.cos(t.r)*t.s,s=Math.sin(t.r)*t.s;r[a]=o,r[a+1]=0,r[a+2]=-s,r[a+3]=0,r[a+4]=0,r[a+5]=t.s,r[a+6]=0,r[a+7]=0,r[a+8]=s,r[a+9]=0,r[a+10]=o,r[a+11]=0,r[a+12]=t.x,r[a+13]=t.y,r[a+14]=t.z,r[a+15]=1,h(e.instanceColor.array,n*3,t.c,c)}}if(s>n-26&&m<this.caps.imp){let e=m*16,n=x3[d[c]],r=n.w*t.s,i=n.h*t.s;f[e]=r,f[e+5]=i,f[e+10]=1,f[e+15]=1,f[e+12]=t.x,f[e+13]=t.y,f[e+14]=t.z,u.setXYZW(m,c%5/5,(c/5|0)/2,1,t.c>.5?1:-1),h(p,m*3,t.c,c),m++}}}this.near.forEach((e,t)=>{e.count=i[t],e.visible=i[t]>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,i[t]*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,i[t]*3),e.instanceColor.needsUpdate=!0}),this.imp.count=m,this.imp.instanceMatrix.clearUpdateRanges(),this.imp.instanceMatrix.addUpdateRange(0,m*16),this.imp.instanceMatrix.needsUpdate=!0,u.clearUpdateRanges(),u.addUpdateRange(0,m*4),u.needsUpdate=!0,this.imp.instanceColor.clearUpdateRanges(),this.imp.instanceColor.addUpdateRange(0,m*3),this.imp.instanceColor.needsUpdate=!0;let g=C3.map(()=>0),_=this.undR;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=this.ucells.get((o+t+500)*2e3+s+n+1e3);if(r)for(let t of r){if(Math.hypot(t.x-e.x,t.z-e.z)>_||this.density<1&&t.c>this.density)continue;let n=this.under[t.k],r=g[t.k];if(r>=n.instanceMatrix.count)continue;g[t.k]++;let i=n.instanceMatrix.array,a=r*16,o=Math.cos(t.r)*t.s,s=Math.sin(t.r)*t.s;i[a]=o,i[a+2]=-s,i[a+5]=t.s,i[a+8]=s,i[a+10]=o,i[a+12]=t.x,i[a+13]=t.y,i[a+14]=t.z,i[a+15]=1,h(n.instanceColor.array,r*3,t.c,t.k===1&&t.y<205?24:20+t.k)}}this.under.forEach((e,t)=>{e.count=g[t],e.visible=g[t]>0,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,g[t]*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,g[t]*3),e.instanceColor.needsUpdate=!0})}},e6=(e=0,t=0,n=0)=>new U(e,t,n),t6=new W,n6=new Ei,r6=e6(),i6=e6(),a6=class{p=[];n=[];u=[];c=[];i=[];m=[]},o6=class{bufs=new Map;stack=[new W];col=[1,1,1];mr=null;bone=-1;bones=new Map;get m(){return this.stack[this.stack.length-1]}at(e,t,n,r,i=0,a=0,o=0,s=1){let c=new W().compose(e6(e,t,n),new Ci().setFromEuler(new to(a,i,o,`YXZ`)),e6(s,s,s));return this.stack.push(this.m.clone().multiply(c)),r(),this.stack.pop(),this}in(e,t){this.stack.push(this.m.clone().multiply(e)),t(),this.stack.pop()}tint(e,t=e,n=e){return this.col=[e,t,n],this}buf(e){let t=this.bufs.get(e);return t||this.bufs.set(e,t=new a6),t}add(e,t,n){let r=this.buf(e),i=r.p.length/3,a=t.attributes.position,o=t.attributes.normal,s=t.attributes.uv;n6.getNormalMatrix(this.m);for(let e=0;e<a.count;e++){r6.fromBufferAttribute(a,e),i6.fromBufferAttribute(o,e);let t=r6.x,i=r6.y,c=r6.z,l=Math.abs(i6.x),u=Math.abs(i6.y),d=Math.abs(i6.z);r6.applyMatrix4(this.m),i6.applyMatrix3(n6).normalize(),r.p.push(r6.x,r6.y,r6.z),r.n.push(i6.x,i6.y,i6.z),n?l>u&&l>d?r.u.push(c*n,i*n):u>d?r.u.push(t*n,c*n):r.u.push(t*n,i*n):s?r.u.push(s.getX(e),s.getY(e)):r.u.push(0,0),r.c.push(...this.col),this.mr&&r.m.push(...this.mr)}if(this.bone>=0){let t=this.bones.get(e);t||this.bones.set(e,t=[]);for(let e=0;e<a.count;e++)t.push(this.bone)}let c=t.index;if(c)for(let e=0;e<c.count;e++)r.i.push(i+c.getX(e));else for(let e=0;e<a.count;e++)r.i.push(i+e);return this}box(e,t,n,r,i,a,o,s=.012,c=1,l){let u=s>0&&Math.min(i,a,o)>s*2.5?function(e,t,n,r){let i=new el,a=[],o=[],s=[],c=e/2,l=t/2,u=n/2,d=(e,t)=>{let n=a.length/3;{let[n,r,i]=e,a=r.map((e,t)=>e-n[t]),o=i.map((e,t)=>e-n[t]);(a[1]*o[2]-a[2]*o[1])*t[0]+(a[2]*o[0]-a[0]*o[2])*t[1]+(a[0]*o[1]-a[1]*o[0])*t[2]<0&&(e=e.slice().reverse())}for(let n of e)a.push(...n),o.push(...t);s.push(n,n+1,n+2,n,n+2,n+3)};for(let e of[1,-1]){let t=t=>e>0?t:t.reverse();d(t([[c*e,-l+r,u-r],[c*e,-l+r,-u+r],[c*e,l-r,-u+r],[c*e,l-r,u-r]]),[e,0,0]),d(t([[-c+r,l*e,u-r],[c-r,l*e,u-r],[c-r,l*e,-u+r],[-c+r,l*e,-u+r]]),[0,e,0]),d(t([[-c+r,-l+r,u*e],[c-r,-l+r,u*e],[c-r,l-r,u*e],[-c+r,l-r,u*e]]),[0,0,e])}let f=Math.SQRT1_2;for(let e of[1,-1])for(let t of[1,-1]){let n=(e,t)=>t?e.reverse():e;d(n([[e*(c-r),t*l,u-r],[e*c,t*(l-r),u-r],[e*c,t*(l-r),-u+r],[e*(c-r),t*l,-u+r]],e*t<0),[e*f,t*f,0]),d(n([[c-r,t*l,e*(u-r)],[-c+r,t*l,e*(u-r)],[-c+r,t*(l-r),e*u],[c-r,t*(l-r),e*u]],e*t<0),[0,t*f,e*f]),d(n([[e*c,l-r,t*(u-r)],[e*(c-r),l-r,t*u],[e*(c-r),-l+r,t*u],[e*c,-l+r,t*(u-r)]],e*t<0),[e*f,0,t*f])}return i.setAttribute(`position`,new K(a,3)),i.setAttribute(`normal`,new K(o,3)),i.setIndex(s),i}(i,a,o,s):new Ef(i,a,o);return this.at(t,n,r,()=>this.add(e,u,c),l?.[1]??0,l?.[0]??0,l?.[2]??0)}cylZ(e,t,n,r,i,a,o=16,s=i,c=!1){let l=new np(s,i,a,o,1,c);return l.rotateX(Math.PI/2),this.at(t,n,r,()=>this.add(e,l))}cylX(e,t,n,r,i,a,o=16,s=!1){let c=new np(i,i,a,o,1,s);return c.rotateZ(Math.PI/2),this.at(t,n,r,()=>this.add(e,c))}cylY(e,t,n,r,i,a,o=16,s=i,c=!1){return this.at(t,n,r,()=>this.add(e,new np(s,i,a,o,1,c)))}lathe(e,t,n,r,i,a=24,o=`y`){let s=new sh(i.map(e=>new H(Math.max(e[0],1e-4),e[1])),a);return o===`z`&&s.rotateX(Math.PI/2),this.at(t,n,r,()=>this.add(e,s))}pipe(e,t,n=.02,r=6,i=!0,a=0){let o=t.map(e=>e6(e[0],e[1],e[2])),s=i&&o.length>2?new pp(o,!1,`centripetal`):o.length===2?new bp(o[0],o[1]):(()=>{let e=new Tp;for(let t=0;t<o.length-1;t++)e.add(new bp(o[t],o[t+1]));return e})();return this.add(e,new fh(s,a||(o.length===2?1:o.length*4),n,r))}beam(e,t,n,r,i,a=1){let o=n.clone().sub(t),s=o.length();t6.lookAt(e6(),o,Math.abs(o.y/s)>.98?e6(1,0,0):e6(0,1,0));let c=t6.clone();return c.setPosition(t.clone().add(n).multiplyScalar(.5)),this.in(c,()=>{let t=new Ef(r,i,s);this.add(e,t,a)}),this}sphere(e,t,n,r,i,a=10,o=8,s=Math.PI){return this.at(t,n,r,()=>this.add(e,new uh(i,a,o,0,Math.PI*2,0,s)))}rivet(e,t,n,r,i,a,o,s=.012){let c=s6;t6.lookAt(e6(),e6(-i,-a,-o),Math.abs(a)>.9?e6(1,0,0):e6(0,1,0));let l=t6.clone().scale(e6(s,s,s));return l.setPosition(t,n,r),this.in(l,()=>this.add(e,c)),this}extrude(e,t,n,r=0,i=1){let a=new ih(new em(t.map(e=>new H(e[0],e[1]))),{depth:n,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:1});return a.translate(0,0,-n/2),this.add(e,a,i)}quad(e,t,n){let r=this.buf(e),i=r.p.length/3,a=t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])).normalize();return n6.getNormalMatrix(this.m),a.applyMatrix3(n6).normalize(),t.forEach((e,t)=>{r6.copy(e).applyMatrix4(this.m),r.p.push(r6.x,r6.y,r6.z),r.n.push(a.x,a.y,a.z),r.u.push(n[t][0],n[t][1]),r.c.push(...this.col),this.mr&&r.m.push(...this.mr)}),r.i.push(i,i+1,i+2,i,i+2,i+3),this}geo(e){let t=this.bufs.get(e),n=new el;return n.setAttribute(`position`,new K(t.p,3)),n.setAttribute(`normal`,new K(t.n,3)),n.setAttribute(`uv`,new K(t.u,2)),n.setAttribute(`color`,new K(t.c,3)),t.m.length&&t.m.length/2==t.p.length/3&&n.setAttribute(`mr`,new K(t.m,2)),n.setIndex(t.i),n}build(e,t=!0){let n=new So;for(let r of this.bufs.keys()){let i=e[r];if(!i)throw Error(`mat `+r);let a=new q(this.geo(r),i);a.name=r,a.castShadow=t&&!i.transparent,a.receiveShadow=!0,n.add(a)}return n}},s6=new uh(1,6,3,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),Z=(e=0,t=0,n=0)=>new U(e,t,n);function c6(e,t,n=0,r=new W){let i=e.pos(t,{x:0,y:0,z:0}),a=e.at(e.th,t);return r.makeRotationY(-a),r.setPosition(i.x+Math.cos(a)*n,i.y,i.z+Math.sin(a)*n),r}var l6={qz:-4.3,sk:-4.3,ws:-4.3,yd:-4.3},u6=e=>t=>l6[e.id]*e.side*N(e.a-62,e.a-18,t)*(1-N(e.b+14,e.b+58,t)),d6=class{hf;group=new So;M=function(){let e=S4(new Sh({color:1450015,roughness:.08,metalness:0,transparent:!0,opacity:.42,envMapIntensity:1.6}),`glass`);return{ballast:a3({map:`ballast`,n:1.2,rough:1,snow:.72}),rail:a3({color:9144194,rough:.34,metal:.95,vc:!0,dirt:.25,n:.15,snow:0}),timber:a3({map:`wood`,color:8219226,rough:.95,vc:!0}),wood:a3({map:`wood`,rough:.85,vc:!0}),stone:a3({map:`stone`,rough:.95,vc:!0}),roof:a3({map:`roof`,rough:.75,vc:!0}),paint:a3({color:0xffffff,rough:.5,vc:!0,dirt:.45,n:.25}),iron:a3({color:5987422,rough:.55,metal:.75,vc:!0,dirt:.6}),plaster:a3({color:0xffffff,rough:.95,vc:!0,dirt:.6,n:.5,rust:0,env:.7}),glass:e,lamp:S4(new Sh({color:3353116,emissive:0xffc980,emissiveIntensity:1.6}),`lamp`)}}();sl;sc=new Map;lx=1e9;lz=1e9;chunks=[];signals=[];wires;lampPos=[];tunnels=[];crossing;range=620;constructor(e){this.hf=e}*make(){let e=this.M,t=[{p:P,a:0,b:P.len},{p:ye,a:118,b:ye.len},{p:Se,a:118,b:Se.len},{p:pe,a:me,b:pe.len}];for(let e of xe)if(l6[e.id]){let n=[P,ye,Se][e.path];t.push({p:n,a:Math.max(1,e.a-62),b:Math.min(n.len,e.b+58),off:u6(e),flat:!0})}for(let e of t)yield*this.run(e);let n=new Ef(1.62,.13,.2);{let e=n.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)*.12+.01,e.getY(t)*1.2)}this.sl=new bd(n,e.timber.clone(),1500),this.sl.material.vertexColors=!1;let r=e.timber,i=this.sl.material;i.onBeforeCompile=r.onBeforeCompile,i.customProgramCacheKey=()=>`mrsl`,i.color.set(9075308),this.sl.frustumCulled=!1,this.sl.receiveShadow=!0,this.group.add(this.sl);for(let e of[P,Se])for(let t of e.structs)t.kind===`trestle`?this.trestle(e,t.a,t.b):t.kind===`girder`?this.girder(e,t.a,t.b):this.tunnel(e,t.a,t.b,t.name),yield;for(let e of xe)yield*this.station(e),yield;this.buffer(P,P.len),this.buffer(ye,ye.len),this.buffer(Se,Se.len,!0),this.spurEnd();for(let[e,t,n]of[[P,fe+4,-1],[ye,_e+4,1],[be,me-3,-1]])this.switchStand(e,t,n);yield,this.level(),yield,this.scenery(),yield,this.signs(),yield,this.wires=this.poles()}put(e,t,n,r,i=!0){let a=e.build(this.M,i);return this.group.add(a),this.chunks.push({o:a,x:t,z:n,r}),a}*run(e){let{p:t}=e,n=e.off??(()=>0);for(let r=e.a;r<e.b-1;r+=160){let i=Math.min(e.b,r+160),a=Math.ceil((i-r)/2),o=new o6,s=o.buf(`ballast`),c=o.buf(`rail`),l=-1,u=0,d=new W,f=Z(),p=Z(),m=(r+i)/2,h=t.pos(m,{x:0,y:0,z:0}),g=[[-2.15,-.95,.5],[-1.3,-.2,.8],[-.95,-.15,.85],[.95,-.15,.85],[1.3,-.2,.8],[2.15,-.95,.5]],_=[[-.062,-.11,-1,.3],[-.03,-.075,-1,.28],[-.028,-.004,-1,.5],[-.022,0,0,1.25],[.022,0,0,1.25],[.028,-.004,1,.5],[.03,-.075,1,.28],[.062,-.11,1,.3]];for(let o=0;o<=a;o++){let a=Math.min(i,r+o*2),m=n(a);c6(t,a,0,d);let h=t.inStruct(a);if(!(h&&h.kind!==`tunnel`)&&!(e.off&&Math.abs(m)<1.2)){let e=s.p.length/3;for(let[e,t,n]of g)p.set(e+m,t,0).applyMatrix4(d),s.p.push(p.x,p.y,p.z),f.set(Math.abs(e)>1.2?Math.sign(e)*.6:0,.8,0).transformDirection(d),s.n.push(f.x,f.y,f.z),s.u.push((e+m)*.72,a*.72),s.c.push(n,n,n);if(l>=0)for(let t=0;t<5;t++)s.i.push(l+t,l+t+1,e+t,l+t+1,e+t+1,e+t);l=e}else l=-1;let v=c.p.length/3;for(let e of[-1,1])for(let[t,n,r,i]of _)p.set(e*.403+t+m,n,0).applyMatrix4(d),c.p.push(p.x,p.y,p.z),f.set(r,r?.15:1,0).transformDirection(d),c.n.push(f.x,f.y,f.z),c.u.push(t*2,a*.5),c.c.push(i,i*(i<1?.82:1),i*(i<1?.7:1));if(o)for(let e of[0,8])for(let t=0;t<7;t++){let n=u+e+t,r=v+e+t;c.i.push(n,n+1,r,n+1,r+1,r)}u=v}s.p.length||o.bufs.delete(`ballast`),this.put(o,h.x,h.z,80,!1).children.forEach(e=>{e.castShadow=!1}),yield}for(let r=e.a+.3;r<e.b;r+=.64){let i=n(r);if(e.off&&Math.abs(i)<1.3)continue;t.inStruct(r)?.kind;let a=t.pos(r,{x:0,y:0,z:0}),o=t.at(t.th,r),s=a.x+Math.cos(o)*i,c=a.z+Math.sin(o)*i,l=(Math.floor(s/48)+500)*2e3+Math.floor(c/48)+1e3,u=this.sc.get(l);u||this.sc.set(l,u=[]),u.push(s,a.y,c,o,r*7.31%1)}}trestle(e,t,n){let r=new o6,i=Math.round((n-t)/5.2),a=new W,o=`timber`,s=[null],c=ce(5),l=(t,n,r)=>Z(n,r,0).applyMatrix4(c6(e,t,0,a));for(let u=0;u<=i;u++){let d=t+(n-t)*u/i;c6(e,d,0,a);let f=e.pos(d,{x:0,y:0,z:0}),p=Math.min(...[-3,0,3].map(e=>{let t=l(d,e,0);return this.hf.height(t.x,t.z)}))-f.y-.4;c6(e,d,0,a);let m=Math.min(p,-.8),h=.72+c()*.3;r.tint(h,h,h),r.in(a.clone(),()=>{r.box(o,0,-.62,0,3,.3,.3,0,1);let e=Math.max(1,Math.round((-m-.7)/5.2)),t=(e,t,n)=>e+Math.sign(e)*(-n-.7)*t;for(let[e,n]of[[-.42,.02],[.42,.02],[-1.15,.17],[1.15,.17]])r.beam(o,Z(e,-.75,0),Z(t(e,n,m),m,0),.27,.27);for(let n=0;n<e;n++){let i=I(-.8,m+.3,n/e),a=I(-.8,m+.3,(n+1)/e),s=t(1.15,.17,i)+.25,c=t(1.15,.17,a)+.25;r.box(o,0,a,0,c*2,.22,.16,0,1),r.beam(o,Z(-s,i-.1,.19),Z(c,a,.19),.08,.2),r.beam(o,Z(s,i-.1,-.19),Z(-c,a,-.19),.08,.2)}});let g=[];for(let e=0;e<6;e++){let t=-2.6-e*5;if(t<m+.5)break;let n=1.15+(-t-.7)*.17;g.push([l(d,-n,t),l(d,n,t),l(d,-n,t+2.6-5),l(d,n,t-2.4)])}let _=s[0];if(_)for(let e=0;e<Math.min(g.length,_.length);e++)for(let t of[0,1])r.beam(o,_[e][t],g[e][t],.12,.2),(u+e)%2&&e+1<Math.min(g.length,_.length)&&r.beam(o,_[e][t],g[e+1][t],.1,.18);if(s[0]=g,u<i){let e=t+(n-t)*(u+1)/i;r.tint(.85);for(let t of[-.62,-.38,.38,.62])r.beam(o,l(d,t,-.36),l(e,t,-.36),.2,.3);for(let t of[-.92,.92])r.beam(o,l(d,t,-.04),l(e,t,-.04),.14,.12);r.tint(.95),r.beam(o,l(d,1.35,-.12),l(e,1.35,-.12),.62,.06);for(let t of[.5,.98])r.beam(o,l(d,1.66,t),l(e,1.66,t),.05,.07);r.beam(o,l(d,1.66,-.3),l(d,1.66,1.02),.08,.08);let a=(d+e)/2;r.beam(o,l(a,1.66,-.3),l(a,1.66,1.02),.08,.08),r.beam(o,l(d,1.1,-.5),l(d,1.7,-.2),.1,.1)}}r.tint(1);for(let i of[t-.6,n+.6])r.in(c6(e,i),()=>{r.box(`stone`,0,-1.9,0,4.4,3.2,1.4,.05,.33)});let u=e.pos((t+n)/2,{x:0,y:0,z:0});this.put(r,u.x,u.z,70)}girder(e,t,n){let r=new o6,i=new W;r.tint(.34,.42,.36);for(let a=0;a<8;a++){let o=t+(n-t)*a/8,s=t+(n-t)*(a+1)/8;for(let t of[-.85,.85]){let n=Z(t,-.75,0).applyMatrix4(c6(e,o,0,i)),a=Z(t,-.75,0).applyMatrix4(c6(e,s,0,i));r.beam(`paint`,n,a,.035,1.05,.5);for(let e of[.52,-.52])r.beam(`paint`,n.clone().setY(n.y+e),a.clone().setY(a.y+e),.32,.04,.5);r.in(c6(e,o,0,i),()=>{r.box(`paint`,t,-.75,0,.26,1,.03,0);for(let e=0;e<6;e++)r.rivet(`paint`,t+Math.sign(t)*.02,-1.15+e*.16,.06,Math.sign(t),0,0,.02)})}r.in(c6(e,o,0,i),()=>r.beam(`paint`,Z(-.8,-1.1,0),Z(.8,-1.1,-4),.08,.08))}r.tint(1);for(let i of[t,n,(t+n)/2])r.in(c6(e,i),()=>r.box(`stone`,0,-4.3,0,3.4,5.9,1.5,.06,.33));let a=e.pos((t+n)/2,{x:0,y:0,z:0});this.put(r,a.x,a.z,25);let o=new q(new ch(9,130,6,40).rotateX(-Math.PI/2),S4(new Sh({color:2376764,roughness:.08,metalness:.1,transparent:!0,opacity:.86,normalMap:i3(`metal_n`)}),`water`,e=>{e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <normal_fragment_maps>`,`vec2 wq=vNormalMapUv*vec2(3.,40.); vec3 w1=texture2D(normalMap,wq+vec2(0.,uTime*.12)).xyz*2.-1.; vec3 w2=texture2D(normalMap,wq*1.7-vec2(.1,uTime*-.2)).xyz*2.-1.; normal=normalize(normal+(viewMatrix*vec4(w1.x+w2.x,0.,w1.y+w2.y,0.)).xyz*.35);`)}));o.geometry.computeVertexNormals();let s=e.at(e.th,(t+n)/2)+Math.PI/2;o.rotation.y=-s,o.position.set(a.x,this.hf.height(a.x,a.z)+.55,a.z),o.receiveShadow=!0,this.group.add(o),this.chunks.push({o,x:a.x,z:a.z,r:60})}tunnel(e,t,n,r){let i=new o6,a=new W,o=[[-2.1,-.6,1,0],[-2.1,.9,1,0],[-2.1,2.3,1,0]];for(let e=1;e<8;e++){let t=Math.PI*(1-e/8);o.push([Math.cos(t)*2.1,2.3+Math.sin(t)*2.1,-Math.cos(t),-Math.sin(t)])}o.push([2.1,2.3,-1,0],[2.1,.9,-1,0],[2.1,-.6,-1,0]);let s=i.buf(`stone`),c=Z(),l=Z(),u=Math.ceil((n-t)/3),d=0;for(let r=0;r<=u;r++){let i=t-.4+(n-t+.8)*r/u;c6(e,i,0,a);let f=s.p.length/3,p=0;if(o.forEach(([e,t,n,d],f)=>{f&&(p+=Math.hypot(e-o[f-1][0],t-o[f-1][1])),c.set(e,t,0).applyMatrix4(a),l.set(n,d,0).transformDirection(a),s.p.push(c.x,c.y,c.z),s.n.push(l.x,l.y,l.z),s.u.push(i*.33,p*.33);let m=Math.min(r,u-r),h=I(1,.5,R(m/4));s.c.push(h*.8,h*.78,h*.74)}),r)for(let e=0;e<o.length-1;e++)s.i.push(d+e,f+e,d+e+1,d+e+1,f+e,f+e+1);d=f}for(let[r,a]of[[t,1],[n,-1]])i.in(c6(e,r),()=>i.at(0,0,0,()=>{let e=new em([new H(-6.4,-1.4),new H(6.4,-1.4),new H(6.4,4.4),new H(4.6,6.2),new H(-4.6,6.2),new H(-6.4,4.4)]),t=new Ep;t.moveTo(-2.1,-1.3),t.lineTo(-2.1,2.3),t.absarc(0,2.3,2.1,Math.PI,0,!0),t.lineTo(2.1,-1.3),t.closePath(),e.holes.push(t);let n=new ih(e,{depth:1,bevelEnabled:!1});i.tint(1),i.add(`stone`,n,.33),i.box(`stone`,0,6.35,.5,10,.4,1.3,.05,.33);for(let e of[-3.4,3.4])i.box(`stone`,e,2.2,1.15,.9,7.4,.5,.05,.33);for(let e=0;e<=12;e++){let t=Math.PI*e/12;i.tint(.82+e%2*.16),i.at(Math.cos(t)*2.3200000000000003,2.3+Math.sin(t)*2.3200000000000003,1.08,()=>i.box(`stone`,0,0,0,e===6?.8:.58,.54,.3,.03,.5),0,0,t)}i.tint(1);for(let e of[-1,1])i.box(`stone`,e*7.9,.9,-1.6,.7,4.6,5,.05,.33,[0,e*-.35,0])},a>0?0:Math.PI));i.tint(1);for(let r=t+14;r<n-8;r+=24)i.in(c6(e,r),()=>{i.box(`iron`,-1.95,2.5,0,.16,.1,.12,0),i.sphere(`lamp`,-1.86,2.42,0,.07)});let f=e.pos((t+n)/2,{x:0,y:0,z:0});this.put(i,f.x,f.z,(n-t)/2+15).children.forEach(e=>{e.castShadow=e.name===`stone`});for(let[i,a]of[[t,1],[n,-1]]){let t=new q(new ch(2.6,.62),g6(r,{bg:`#d8d2c2`,fg:`#1b1a17`,w:512,h:122,font:`700 84px "Noto Serif TC","PMingLiU",serif`}));t.applyMatrix4(new W().makeTranslation(0,5.45,a>0?1.02:-1.02).multiply(new W().makeRotationY(a>0?0:Math.PI))),t.applyMatrix4(c6(e,i)),this.group.add(t),this.chunks.push({o:t,x:f.x,z:f.z,r:120})}let p=e.pos(t,{x:0,y:0,z:0}),m=e.pos(n,{x:0,y:0,z:0});this.tunnels.push({a:new ma(p.x,p.y,p.z,e.at(e.th,t)),b:new ma(m.x,m.y,m.z,e.at(e.th,n)+Math.PI),c:Z(f.x,f.y,f.z)})}*station(e){let t=[P,ye,Se][e.path],n=(e.a+e.b)/2,r=e.b-e.a,i=new o6,a=e.side,o=e.kind===`main`;i.in(c6(t,n),()=>i.at(0,0,0,()=>{let t=e=>e*a;if(i.tint(.95),i.box(`stone`,t(2.9),-.22,0,3.1,1.25,r,.03,.4),i.tint(.42,.405,.37),i.box(`plaster`,t(2.9),.42,0,3.24,.07,r+.1,.02,.5),i.tint(.95,.78,.25),i.box(`paint`,t(1.62),.461,0,.12,.012,r,0),o){i.tint(.62,.6,.56),i.box(`stone`,t(7),.05,0,6.6,.7,10.4,.03,.4),i.tint(.78,.6,.44);for(let[e,n,r,a]of[[4.3,0,.12,9],[8.899999999999999,0,.12,9],[6.6,-4.5,4.6,.12],[6.6,4.5,4.6,.12]])i.box(`wood`,t(e),1.85,n,r,2.9,a,0,.85);for(let e of[-4.5,4.5])i.at(t(6.6),3.3,e,()=>i.extrude(`wood`,[[-2.3,0],[2.3,0],[0,1.55]],.1,0,.85));i.tint(.42,.3,.22);for(let e of[-4.5,-1.5,1.5,4.5])i.box(`wood`,t(4.25),1.85,e,.16,2.9,.16,.01),i.box(`wood`,t(4.3-2.1),.35+1.35,e,.16,2.7,.16,.01),i.beam(`wood`,Z(t(4.3-2.1),2.4,e),Z(t(3),3.05,e),.08,.1);i.box(`wood`,t(4.3-2.1),3.08,0,.16,.18,9.6,.01);for(let e of[-3,3]){i.tint(.3,.22,.16),i.box(`wood`,t(4.3-.07),1.95,e,.1,1.5,2.1,.01),i.box(`glass`,t(4.175),1.95,e,.02,1.34,1.94,0),i.tint(.86,.82,.74);for(let n of[-.5,0,.5])i.box(`paint`,t(4.16),1.95,e+n,.03,1.36,.05,0);i.box(`paint`,t(4.16),1.95,e,.03,.05,1.96,0)}i.tint(.36,.25,.17),i.box(`wood`,t(4.3-.07),1.5,0,.1,2.2,1.5,.01),i.tint(1),i.box(`lamp`,t(3.8),2.65,0,.16,.2,.16,0);let e=(e,n,r,o,s)=>{let c=[Z(t(e),n,s),Z(t(e),n,-s),Z(t(r),o,-s),Z(t(r),o,s)],l=Math.hypot(r-e,o-n),u=[[0,0],[s,0],[s,l*.5],[0,l*.5]],d=a>0;i.quad(`roof`,d?c:[c[1],c[0],c[3],c[2]],d?u:[u[1],u[0],u[3],u[2]]),i.tint(.3,.24,.2),i.beam(`wood`,Z(t(e),n-.09,s),Z(t(e),n-.09,-s),.1,.16);for(let a of[s,-s])i.beam(`wood`,Z(t(e),n-.08,a),Z(t(r),o-.08,a),.08,.18);i.tint(1)};i.tint(1),e(3.55,3,6.6,5.05,5.2),e(9.649999999999999,3,6.6,5.05,-5.2),e(4.3-2.7,2.95,4,3.55,5),i.tint(.55),i.cylZ(`roof`,t(6.6),5.08,0,.14,10.5,8),i.tint(.5,.4,.3),i.box(`wood`,t(2.6999999999999997),2.9,0,2.3,.04,9.8,0);let n=r/2-9;i.tint(.7);for(let[e,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.beam(`timber`,Z(t(6.2+e*1.25),-.3,n+r*1.25),Z(t(6.2+e),3.8,n+r),.22,.22);for(let e of[1.6,3.7])for(let r of[-1,1])i.box(`timber`,t(6.2),e,n+r*1.1,2.5,.18,.16,0),i.box(`timber`,t(6.2+r*1.1),e,n,.16,.18,2.5,0);i.tint(.82,.66,.5),i.cylY(`wood`,t(6.2),5.1,n,1.5,2.4,20,1.42),i.tint(.4);for(let e of[4.2,5,5.9])i.cylY(`iron`,t(6.2),e,n,1.52,.07,20);i.tint(.8),i.lathe(`roof`,t(6.2),6.28,n,[[1.75,0],[.02,.75]],16),i.tint(.35),i.pipe(`iron`,[[t(4.8),4.2,n],[t(3.6),4.1,n],[t(2.6),3.9,n],[t(2.3),3.2,n]],.09,8)}else{i.tint(.7,.55,.42);for(let e of[-2,2])for(let n of[2.7,4.2])i.box(`wood`,t(n),1.6,e,.13,2.3,.13,.01);i.box(`wood`,t(4.25),1.3,0,.06,1.6,4,0,.85),i.box(`wood`,t(3.95),.85,0,.42,.06,3.4,.01),i.tint(.9),i.box(`roof`,t(3.4),2.9,0,2.5,.08,5,0,.5,[0,0,a*.16])}i.tint(.2,.27,.24);for(let e of[-r/2+4,-r/6,r/6+6,r/2-4])i.cylY(`iron`,t(4.15),1.95,e,.045,3.1,8),i.pipe(`iron`,[[t(4.15),3.45,e],[t(3.9),3.7,e],[t(3.6),3.55,e]],.025,6),i.lathe(`iron`,t(3.6),3.36,e,[[.2,0],[.06,.16],[.02,.2]],12),i.sphere(`lamp`,t(3.6),3.36,e,.075);for(let e of o?[-9,9,14]:[]){i.tint(.6,.44,.3),i.box(`wood`,t(3.95),.88,e,.44,.05,1.7,.01),i.box(`wood`,t(4.16),1.22,e,.05,.34,1.7,.01),i.tint(.25);for(let n of[-.7,.7])i.box(`iron`,t(3.95),.66,e+n,.4,.4,.05,0)}i.tint(.92,.9,.84);for(let e=-r/2;e<=r/2;e+=2)(!o||Math.abs(e)>6)&&i.box(`paint`,t(4.42),.85,e,.09,.9,.09,.01);if(o)for(let e of[-1,1])for(let n of[.75,1.1])i.box(`paint`,t(4.42),n,e*(r/4+3),.04,.09,r/2-6,0);else for(let e of[.75,1.1])i.box(`paint`,t(4.42),e,0,.04,.09,r,0);i.tint(.3,.24,.2);for(let e of[-.95,.95])i.box(`wood`,t(3.7),1.15,r/4+e,.1,1.5,.1,.01);i.box(`wood`,t(3.7),1.78,r/4,.1,.95,2.15,.01),i.tint(.95,.9,.82);let s=-(e.stop-n);{let r=-(e.a+10-n);i.box(`paint`,t(1.75),.95,r,.06,1.1,.06,0),i.tint(.8,.1,.06),i.box(`paint`,t(1.75),1.55,r,.05,.34,.34,.01),i.tint(.95,.9,.82)}i.box(`paint`,t(1.75),.95,s,.06,1.1,.06,0),i.tint(.8,.1,.06),i.box(`paint`,t(1.75),1.55,s,.05,.34,.34,.01)})),yield;let s=t.pos(n,{x:0,y:0,z:0});this.put(i,s.x,s.z,60),yield;let c=xe.indexOf(e),l=xe[c+1]?.name??``,u=xe[c-1]?.name??``,d=c6(t,n),f=new q(new ch(2.05,.85),function(e,t,n,r){return S4(new Sh({map:h6(768,318,i=>{i.fillStyle=`#efeadd`,i.fillRect(0,0,768,318),i.fillStyle=`#24483a`,i.fillRect(0,218,768,100),i.fillStyle=`#1d1c1a`,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`700 128px "Noto Serif TC","PMingLiU",serif`,i.fillText(e.split(``).join(`　`),384,96),i.font=`600 34px "Noto Sans TC","Microsoft JhengHei",sans-serif`,i.fillText(`海拔 ${r} 公尺`,384,188),i.fillStyle=`#efeadd`,i.font=`600 46px "Noto Sans TC","Microsoft JhengHei",sans-serif`,i.textAlign=`left`,i.fillText(t?`← `+t:``,36,270),i.textAlign=`right`,i.fillText(n?n+` →`:``,732,270),i.strokeStyle=`#b9b2a0`,i.lineWidth=8,i.strokeRect(4,4,760,310)}),roughness:.35}),`text`)}(e.name,u,l,ge(t.y[e.stop])));if(f.position.set(3.63*a,1.78,r/4),f.rotation.y=-a*Math.PI/2,f.updateMatrix(),f.applyMatrix4(d),this.group.add(f),this.chunks.push({o:f,x:s.x,z:s.z,r:30}),yield,o){let t=new q(new ch(1.9,.5),g6(e.name+`驛`,{bg:`#3a271b`,fg:`#e9dcc0`,w:512,h:134,font:`700 96px "Noto Serif TC","DFKai-SB",serif`}));t.position.set((4.3-2.24)*a,3,0),t.rotation.y=-a*Math.PI/2,t.applyMatrix4(d),this.group.add(t),this.chunks.push({o:t,x:s.x,z:s.z,r:30})}for(let e of[-r/2+4,-r/6,r/6+6,r/2-4])this.lampPos.push(Z(3.6*a,3.3,e).applyMatrix4(d));(e.path!==2||e.id!==`yd`)&&this.signals.push(new f6(this,t,e.b+26,e.side)),e.a>60&&this.signals.push(new f6(this,t,e.a-105,e.side))}addSignal(e,t,n){let r=new f6(this,e,t,n);return this.signals.push(r),r}buffer(e,t,n=!1){let r=new o6;r.in(c6(e,t-1),()=>{r.tint(.9);for(let e of[-.45,.45])r.beam(`timber`,Z(e,-.3,0),Z(e,1.05,0),.24,.24),r.beam(`timber`,Z(e,-.25,-1.8),Z(e,.85,-.1),.2,.2);r.tint(.75,.12,.08),r.box(`paint`,0,.85,.2,1.9,.34,.18,.02),r.tint(.95);for(let e of[-.6,0,.6])r.box(`paint`,e,.85,.296,.22,.34,.01,0)});let i=e.pos(t,{x:0,y:0,z:0});this.put(r,i.x,i.z,4)}spurEnd(){let e=new o6,t=pe;for(let n=F;n<pe.len-6;n+=3)e.in(c6(t,n),()=>{e.tint(1.35,1.2,.95),e.box(`ballast`,0,-.02+ue(n,1)*.02,0,.5,.1,3.05,0,.7);for(let t of[-.75,.75])e.box(`ballast`,t,-.05,0,.55,.14,3.05,0,.7)});e.in(c6(t,pe.len-4),()=>{e.tint(1.3,1.15,.9),e.at(0,-.7,-3,()=>e.add(`ballast`,new uh(3.4,16,8,0,Math.PI*2,0,Math.PI/2).scale(1,.62,1.2),.7))});let n=t.pos(t.len-120,{x:0,y:0,z:0});this.put(e,n.x,n.z,150),this.buffer(t,t.len-3)}switchStand(e,t,n){let r=new o6;r.in(c6(e,t),()=>r.at(n*1.75,-.2,0,()=>{r.tint(.25),r.box(`iron`,0,.1,0,.5,.16,.34,.02),r.cylY(`iron`,0,.6,0,.035,1,8),r.beam(`iron`,Z(0,.15,0),Z(n*.55,.7,.1),.04,.05),r.tint(.85,.12,.08),r.cylY(`paint`,0,1.18,0,.2,.02,16),r.box(`paint`,0,1.3,0,.34,.2,.02,0),r.tint(.95),r.sphere(`paint`,n*.57,.73,.1,.075),r.tint(.3),r.box(`iron`,n*-.7,.02,0,1.3,.035,.06,0)}));let i=e.pos(t,{x:0,y:0,z:0});this.put(r,i.x,i.z,4)}level(){let e=new o6,t=c6(P,396),n=this.hf,r=Z(),i=[],a=[],o=e.buf(`plaster`),s=-1;for(let e=-95;e<=95;e+=3){let i=o.p.length/3;for(let i of[-2.2,0,2.2]){r.set(e,0,i).applyMatrix4(t);let a=1-N(2.2,9,Math.abs(e));r.y=I(n.height(r.x,r.z)+.09,t.elements[13]-.012,a),o.p.push(r.x,r.y,r.z),o.n.push(0,1,0),o.u.push(e*.3,i*.3);let s=.2+(i?.02:0);o.c.push(s,s,s*1.02)}if(s>=0)for(let e of[0,1])o.i.push(s+e,s+e+1,i+e,s+e+1,i+e+1,i+e);s=i}e.in(t,()=>{for(let t of[-1,1])e.at(t*3.3,0,t*2.8,()=>{e.tint(.9),e.cylY(`paint`,0,1.4,0,.06,3.2,8),e.tint(.95,.8,.2);for(let t of[-.78,.78])e.box(`paint`,0,2.75,0,1.25,.16,.03,0,1,[0,0,t]);e.tint(.08),e.box(`paint`,0,2.05,0,.8,.26,.08,.01),e.tint(.4),e.box(`iron`,-t*.1,.75,0,.3,.8,.3,.01)})}),this.truck(e,t,13,-1.1,Math.PI/2,[.1,.28,.55]),this.truck(e,t,-14.5,1.1,-Math.PI/2,[.86,.84,.78]);let c=P.pos(396,{x:0,y:0,z:0});this.put(e,c.x,c.z,95);for(let e of[-1,1]){let n=new o6;for(let t=0;t<9;t++)n.tint(...t%2?[.9,.75,.1]:[.08,.08,.08]),n.box(`paint`,-e*(.3+t*.52),0,0,.52,.1,.05,0);let r=n.build(this.M),o=new So;o.add(r),r.position.set(0,0,0),o.applyMatrix4(new W().makeTranslation(e*3.2,1.1,e*2.8)),o.updateMatrix();let s=new So;s.applyMatrix4(t),s.add(o),o.rotation.z=-e*1.4,o.userData.e=e,this.group.add(s),i.push(o),this.chunks.push({o:s,x:c.x,z:c.z,r:20});for(let n of[-.26,.26]){let r=S4(new Sh({color:3147013,emissive:0xff1a08,emissiveIntensity:0}),`lamp`),i=new q(new uh(.1,10,8),r);i.position.set(e*3.3+n,2.05,e*2.8+e*.06),i.applyMatrix4(t),this.group.add(i),a.push(r),this.chunks.push({o:i,x:c.x,z:c.z,r:5})}}this.crossing={arms:i,lights:a,s:396}}truck(e,t,n,r,i,a){let o=Z(n,0,r).applyMatrix4(t),s=this.hf.height(o.x,o.z)+.1-t.elements[13];e.in(t,()=>e.at(n,s,r,()=>{e.tint(...a),e.box(`paint`,0,.95,-1.35,1.5,1,1.25,.1),e.at(0,1.45,-1.3,()=>e.extrude(`paint`,[[-.72,0],[.72,0],[.62,.52],[-.62,.52]],.95,.03)),e.tint(1),e.box(`glass`,0,1.68,-1.84,1.2,.42,.04,0,1,[-.16,0,0]);for(let t of[-1,1])e.box(`glass`,t*.7,1.68,-1.3,.03,.36,.66,0);e.tint(...a),e.box(`paint`,0,.78,.55,1.5,.1,2.5,.01);for(let t of[-1,1])e.box(`paint`,t*.73,.98,.55,.05,.34,2.5,.01);e.box(`paint`,0,.98,1.78,1.5,.34,.05,.01),e.tint(.12);for(let t of[-1.25,1.1])for(let n of[-1,1])e.cylX(`paint`,n*.64,.32,t,.31,.2,16);e.tint(.6);for(let t of[-1.25,1.1])for(let n of[-1,1])e.cylX(`iron`,n*.75,.32,t,.16,.02,12);e.tint(.9);for(let t of[-1,1])e.box(`paint`,t*.52,.85,-2,.24,.16,.04,.01);e.tint(.5,.4,.25),e.box(`wood`,.1,1,.4,1,.35,1.4,.02),e.tint(.32,.5,.16),e.box(`paint`,-.1,1.24,.6,.8,.16,.9,.06)},i))}scenery(){let e=ce(77),t=this.hf,n=(e,n,r,i,a)=>{let o=new o6,s=c6(P,e,n),c=s.elements[12],l=s.elements[14];s.elements[13]=Math.min(t.height(c-3,l),t.height(c+3,l),t.height(c,l+4),t.height(c,l-4));let u=(e,t,n)=>{o.tint(...a?[.86,.83,.76]:[.62,.3,.22]),o.box(`plaster`,0,n/2-.2,0,e,n+.4,t,.02),o.tint(.5),o.box(`stone`,0,.1,0,e+.1,.7,t+.1,0,.4);for(let r of[-1,1])o.at(r*e/2,n,0,()=>{o.tint(...a?[.8,.78,.72]:[.58,.28,.2]),o.extrude(`plaster`,[[-t/2,0],[t/2,0],[0,t*.34]],.12)},Math.PI/2);let r=t*.34;o.tint(...a?[.9,.9,.92]:[1.5,.72,.5]);for(let i of[-1,1])o.quad(`roof`,i>0?[Z(-e/2-.45,n-.16,t/2+.45),Z(e/2+.45,n-.16,t/2+.45),Z(e/2+.45,n+r+.04,0),Z(-e/2-.45,n+r+.04,0)]:[Z(e/2+.45,n-.16,-t/2-.45),Z(-e/2-.45,n-.16,-t/2-.45),Z(-e/2-.45,n+r+.04,0),Z(e/2+.45,n+r+.04,0)],[[0,0],[e*.5,0],[e*.5,t*.3],[0,t*.3]]);o.cylX(`roof`,0,n+r+.05,0,.12,e+.9,8),o.tint(.26,.2,.15),o.box(`wood`,0,1,t/2+.03,1.1,2,.08,.01);for(let n of[-1,1])o.box(`wood`,n*e*.3,1.45,t/2+.03,1.1,1,.07,.01),o.box(`glass`,n*e*.3,1.45,t/2+.075,.95,.85,.01,0)};o.in(s,()=>o.at(0,0,0,()=>{if(u(i,4.6,2.9),i>9)for(let e of[-1,1])o.at(e*(i/2-1.6),0,6,()=>u(7,3.6,2.5),e*-Math.PI/2)},r)),this.put(o,c,l,12)};n(250,30,-1.2,12,0),n(330,-34,1.4,7,1),n(520,28,-1.7,8,0),n(900,-30,1.6,12,0),n(940,34,-1.5,7,1),n(1130,36,-1.3,7,0),n(1420,-38,1.8,11,0),n(60,-30,1.5,8,1);{let e=new o6,n=c6(P,1290,9.5);n.elements[13]=t.height(n.elements[12],n.elements[14]),e.in(n,()=>e.at(0,0,0,()=>{e.tint(.8),e.box(`stone`,0,.1,.4,3.2,.5,3.4,.03,.4),e.tint(.72,.3,.2),e.box(`plaster`,0,1.15,0,2,1.7,1.7,.02),e.tint(.1,.07,.05),e.box(`paint`,0,1.1,.86,1,1.3,.02,0),e.tint(.8,.16,.08);for(let t of[-.85,.85])e.cylY(`paint`,t,1.15,1.2,.09,1.7,10);e.tint(1.9,.75,.3);for(let t of[1,-1])e.quad(`roof`,t>0?[Z(-1.6,1.95,1.7),Z(1.6,1.95,1.7),Z(1.5,2.75,0),Z(-1.5,2.75,0)]:[Z(1.6,1.95,-1.2),Z(-1.6,1.95,-1.2),Z(-1.5,2.75,0),Z(1.5,2.75,0)],[[0,0],[1.6,0],[1.6,.6],[0,.6]]);e.tint(.75,.3,.12),e.pipe(`paint`,[[-1.9,3.15,0],[-1.2,2.8,0],[0,2.76,0],[1.2,2.8,0],[1.9,3.15,0]],.08,8),e.tint(.55,.42,.2),e.lathe(`iron`,0,.35,1.75,[[.05,0],[.22,.05],[.26,.3],[.3,.34]],14),e.tint(1),e.sphere(`lamp`,0,1.3,.9,.05),e.tint(.85,.12,.06);for(let t of[-.55,.55])e.sphere(`paint`,t,1.75,1.2,.16)},-Math.PI/2)),this.put(e,n.elements[12],n.elements[14],4)}for(let[n,r,i]of[[P,3480,9],[P,3700,-8],[Se,1210,9],[Se,760,8.5]]){let a=new o6,o=c6(n,r,i),s=o.elements[12],c=o.elements[14];o.elements[13]=t.height(s,c),a.in(o,()=>{for(let t=0;t<3;t++)for(let n=0;n<4-t;n++){let r=.3+e()*.08;a.tint(.75+e()*.3),a.cylZ(`bark`,(n-(3-t)/2)*.7,.28+t*.58,(e()-.5)*.5,r,5+e(),12)}}),this.M=Object.assign(this.M,{bark:this.M.bark??a3({map:`bark`,rough:1,vc:!0})}),this.put(a,s,c,5)}}signs(){for(let[e,t,n]of[[P,200,P.len-130],[Se,260,Se.len-200]]){let r=-999;for(let i=t;i<n;i+=5){let t=Math.round(he(e.k[i])*3.6/5)*5;if(t<=45&&i-r>150&&Math.abs(e.k[i])>.85*Math.abs(e.k[Math.min(e.n-1,i+25)])){r=i;let n=i-45;if(e.inStruct(n))continue;let a=new o6;a.in(c6(e,n,1.9),()=>{a.tint(.88),a.cylY(`paint`,0,.6,0,.04,1.9,8)});let o=e.pos(n,{x:0,y:0,z:0});this.put(a,o.x,o.z,3);let s=new q(new tp(.33,24),g6(String(t),{bg:`#f3d34a`,fg:`#161412`,w:128,h:128,font:`800 74px Arial,sans-serif`}));s.position.set(1.9,1.62,.06),s.applyMatrix4(c6(e,n)),this.group.add(s),this.chunks.push({o:s,x:o.x,z:o.z,r:3})}}}}poles(){let e=new bd(new np(.065,.1,7.4,7),this.M.timber,260),t=new bd(new Ef(1.3,.1,.1),this.M.timber,260),n=[],r=new W,i=0;for(let n of[e.geometry,t.geometry])n.setAttribute(`color`,new K(new Float32Array(n.attributes.position.count*3).fill(1.5),3));for(let[a,o,s,c]of[[P,40,fe,4.9],[Se,260,Se.len-40,-4.9]]){let l=null;for(let u=o;u<s;u+=38){let o=a.inStruct(u),s=xe.some(e=>[P,ye,Se][e.path]===a&&u>e.a-34&&u<e.b+34);if(o||s){l=null;continue}let d=c6(a,u,c+ue(u,3)*.4),f=this.hf.height(d.elements[12],d.elements[14]);d.elements[13]=f+3.4,r.copy(d),e.setMatrixAt(i,r);let p=[-.55,.55].map(e=>Z(e,3.35,0).applyMatrix4(d));if(r.copy(d).multiply(new W().makeTranslation(0,3.2,0)),t.setMatrixAt(i,r),i++,l)for(let e of[0,1])for(let t=0;t<8;t++)for(let r of[t/8,(t+1)/8]){let t=l[e].clone().lerp(p[e],r);t.y-=Math.sin(Math.PI*r)*.7,n.push(t.x,t.y,t.z)}l=p}}e.count=t.count=i,e.castShadow=!0,e.frustumCulled=t.frustumCulled=!1,e.receiveShadow=!0,this.group.add(e,t);let a=new el;a.setAttribute(`position`,new K(n,3));let o=new pf(a,S4(new ef({color:1382170,transparent:!0,opacity:.55}),`line`));return o.frustumCulled=!1,this.group.add(o),o}update(e){for(let t of this.chunks)t.o.visible=Math.hypot(t.x-e.x,t.z-e.z)<this.range+t.r-(t.r<12?330:0);for(let t of this.signals)t.g.visible=t.g.position.distanceTo(e)<420;if(Math.hypot(e.x-this.lx,e.z-this.lz)<8)return;this.lx=e.x,this.lz=e.z;let t=Math.floor(e.x/48),n=Math.floor(e.z/48),r=this.sl.instanceMatrix.array,i=0;for(let a=-3;a<=3;a++)for(let o=-3;o<=3;o++){let s=this.sc.get((t+a+500)*2e3+n+o+1e3);if(s)for(let t=0;t<s.length&&i<1500;t+=5){if(Math.hypot(s[t]-e.x,s[t+2]-e.z)>125)continue;let n=i*16,a=-s[t+3]+(s[t+4]-.5)*.05,o=Math.cos(a),c=Math.sin(a);r[n]=o,r[n+2]=-c,r[n+5]=1,r[n+8]=c,r[n+10]=o,r[n+12]=s[t],r[n+13]=s[t+1]-.175+(s[t+4]-.5)*.012,r[n+14]=s[t+2],r[n+15]=1,i++}}this.sl.count=i,this.sl.instanceMatrix.needsUpdate=!0}},f6=class{path;s;side;g=new So;red;grn;state=`green`;glow;constructor(e,t,n,r){this.path=t,this.s=n,this.side=r;let i=new o6,a=-r;i.tint(.55),i.cylY(`iron`,0,1.7,0,.06,4.2,10),i.box(`plaster`,0,-.1,0,.5,.5,.5,.02),i.tint(.04),i.box(`paint`,0,3.55,0,.5,1.05,.1,.04);for(let e of[3.8,3.3])i.at(0,e,.1,()=>i.add(`paint`,new np(.15,.15,.22,14,1,!0,Math.PI*.5,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2)));i.tint(.5);for(let e=0;e<9;e++)i.box(`iron`,0,.5+e*.3,-.1,.3,.02,.02,0);this.g.add(i.build(e.M));let o=(e,t)=>{let n=S4(new Sh({color:new G(e).multiplyScalar(.08),emissive:e,emissiveIntensity:0,roughness:.2}),`lamp`),r=new q(new tp(.115,16),n);return r.position.set(0,t,.07),this.g.add(r),n};this.red=o(0xff2010,3.8),this.grn=o(2162592,3.3),this.glow=new Tl(new dl({map:m6(),blending:2,depthWrite:!1,transparent:!0,opacity:.7})),this.glow.scale.setScalar(1.3),this.g.add(this.glow),this.g.applyMatrix4(c6(t,n,a*2.35)),e.group.add(this.g),this.set(`green`)}set(e){this.state=e,this.red.emissiveIntensity=e===`red`?7:0,this.grn.emissiveIntensity=e===`green`?5:0,this.glow.visible=e!==`dark`,this.glow.position.set(0,e===`red`?3.8:3.3,.2),this.glow.material.color.set(e===`red`?0xff3018:3211184)}},p6;function m6(){if(p6)return p6;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.12,`rgba(255,255,255,.55)`),n.addColorStop(.4,`rgba(255,255,255,.12)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),p6=new Sf(e)}function h6(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new Sf(r);return i.colorSpace=Sr,i.anisotropy=4,i}function g6(e,t){return S4(new Sh({map:h6(t.w,t.h,n=>{n.fillStyle=t.bg,n.fillRect(0,0,t.w,t.h),n.fillStyle=t.fg,n.font=t.font,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,t.w/2,t.h/2+4)}),roughness:.55}),`text`)}var _6=(e=0,t=0,n=0)=>new U(e,t,n),v6=class{M;sites;group=new So;win=S4(new Sh({color:1581343,roughness:.15,emissive:0xffb560,emissiveIntensity:0,envMapIntensity:1.3}),`lamp`);g=[];lv=[];lamps=[];c;constructor(e,t){this.M=e,this.sites=t,this.c=xe.map(e=>{let t=Ce[e.path].pos((e.a+e.b)/2,{x:0,y:0,z:0});return _6(t.x,t.y,t.z)})}set(e){let t=!1;return xe.forEach((n,r)=>{if(this.lv[r]===e[r])return;t=!0,this.lv[r]=e[r];let i=this.g[r];i&&(this.group.remove(i),i.traverse(e=>e.geometry?.dispose())),this.g[r]=this.build(r,e[r]),this.g[r]&&this.group.add(this.g[r])}),t}update(e,t){this.g.forEach((n,r)=>{n&&(n.visible=this.c[r].distanceTo(e)<t)})}build(e,t){if(this.lamps[e]=[],!t)return null;let n=new o6,r=this.sites.filter(t=>t.st===e).slice(0,t*2),i=xe[e],a=Ce[i.path],o=ce(900+e*7);if(r.forEach((t,r)=>n.at(t.x,t.y,t.z,()=>{(function(e,t,n,r,i){let a=5.6+r()*2.4,o=4.4+r()*.6,s=t===2?2.6:2.85,c=o*(t===2?.42:.34),l=t===2?`wood`:`plaster`,u=[[.62,.3,.22],[.86,.83,.76],[.62,.46,.33]][t],d=.92+r()*.16,f=()=>e.tint(u[0]*d,u[1]*d,u[2]*d);e.tint(.55),e.box(`stone`,0,-n/2-.02,0,a+.3,n+.5,o+.3,.02,.4),f(),e.box(l,0,s/2+.1,0,a,s,o,.02,t===2?.9:1);for(let n of[-1,1])e.at(n*(a/2-.06),s+.1,0,()=>{f(),e.extrude(l,[[-o/2,0],[o/2,0],[0,c]],.12,0,t===2?.9:1)},Math.PI/2);e.tint(...[[1.5,.72,.5],[.75,.77,.8],[.95,.92,.88]][t]);let p=s-.06;for(let t of[-1,1])e.quad(`roof`,t>0?[_6(-a/2-.5,p,o/2+.5),_6(a/2+.5,p,o/2+.5),_6(a/2+.5,s+c+.14,0),_6(-a/2-.5,s+c+.14,0)]:[_6(a/2+.5,p,-o/2-.5),_6(-a/2-.5,p,-o/2-.5),_6(-a/2-.5,s+c+.14,0),_6(a/2+.5,s+c+.14,0)],[[0,0],[a*.5,0],[a*.5,o*.3],[0,o*.3]]);e.cylX(`roof`,0,s+c+.15,0,.11,a+1,8),e.tint(.3,.22,.16);for(let t of[-1,1])e.box(`wood`,0,s-.02,t*(o/2+.25),a+1,.05,.6,0);let m=o/2;e.tint(.28,.2,.15),e.box(`wood`,0,1.12,m+.03,1.05,2.05,.08,.01);for(let t of[-1,1]){let n=t*a*.31;e.tint(.32,.24,.18),e.box(`wood`,n,1.55,m+.03,1.25,1.12,.07,.01),e.tint(1),e.box(`win`,n,1.55,m+.072,1.08,.95,.012,0),e.tint(.32,.24,.18),e.box(`wood`,n,1.55,m+.085,.05,.95,.02,0),e.box(`wood`,n,1.55,m+.085,1.08,.05,.02,0)}for(let t of[-1,1])e.tint(.32,.24,.18),e.box(`wood`,t*(a/2+.02),1.55,-.3,.07,1,1.1,.01),e.tint(1),e.box(`win`,t*(a/2+.062),1.55,-.3,.012,.84,.94,0);if(e.tint(.16,.15,.14),e.box(`iron`,0,2.42,m+.2,.06,.06,.4,0),e.tint(1),e.sphere(`lamp`,0,2.32,m+.4,.07,8,6),i){let t=[[.62,.13,.1],[.1,.3,.34],[.72,.5,.14]][r()*3|0];for(let n=0;n<8;n++){let r=n%2?t:[.85,.8,.7];e.tint(r[0],r[1],r[2]);let i=-a*.42+n*a*.105,o=i+a*.105;e.quad(`flag`,[_6(i,2.02,m+1.35),_6(o,2.02,m+1.35),_6(o,2.46,m+.06),_6(i,2.46,m+.06)],[[0,0],[1,0],[1,1],[0,1]])}e.tint(.4,.28,.18);for(let t of[-1,1])e.box(`wood`,t*a*.41,1,m+1.3,.07,2.1,.07,0);e.box(`wood`,a*.2,.5,m+.85,1.9,.08,.7,.01);for(let t=0;t<5;t++){let n=[[.8,.35,.06],[.35,.5,.12],[.7,.12,.08]][t%3];e.tint(n[0],n[1],n[2]),e.sphere(`paint`,a*.2-.7+t*.34,.64,m+.85,.13,8,6)}}if(t===2)e.tint(.42,.4,.38),e.box(`stone`,a*.3,s+c*.75,-o*.2,.55,1.5,.55,.02,.5);else if(r()<.7){e.tint(.85),e.cylY(`iron`,-a*.28,s+c+.55,-o*.22,.42,1,14),e.tint(.45);for(let[t,n]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])e.cylY(`iron`,-a*.28+t,s+c*.7,-o*.22+n,.03,1,5)}for(let t=0;t<3;t++){let n=-a*.45+t*.42;e.tint(.45,.2,.12),e.cylY(`plaster`,n,.22,m+.35,.11,.22,8,.14),e.tint(.16,.3+r()*.1,.1),e.sphere(`paint`,n,.44,m+.35,.18,7,5)}})(n,e<2?+(r%3==1):e===2?r%3==2?0:1:2,t.y-t.lo,o,r%3==0),this.lamps[e].push(_6(0,2.35,2.75).applyAxisAngle(_6(0,1,0),t.ry).add(_6(t.x,t.y,t.z)))},t.ry)),t>=3){let e=(i.a+i.b)/2,r=i.b-i.a-6;n.in(c6(a,e),()=>{let e=4.15*i.side;n.tint(.12),n.pipe(`iron`,[[e,3.42,-r/2],[e,3.3,0],[e,3.42,r/2]],.012,4);for(let t=-r/2+2;t<r/2;t+=3.2){n.tint(1.25,.16,.08),n.at(e,3.08,t,()=>n.add(`lampion`,new uh(.17,10,8).scale(1,.82,1))),n.tint(.75,.5,.15);for(let r of[-.15,.15])n.cylY(`paint`,e,3.08+r,t,.07,.04,8)}if(t>=5)for(let t=-r/2+1;t<r/2;t+=1.6){let r=[[.75,.12,.08],[.9,.68,.12],[.1,.36,.28],[.85,.82,.74]][Math.round(t/1.6+100)%4];n.tint(r[0],r[1],r[2]),n.quad(`flag`,[_6(e+.02,3.42,t),_6(e+.02,3.42,t+.7),_6(e+.02,2.98,t+.35),_6(e+.02,2.98,t+.35)],[[0,0],[1,0],[.5,1],[.5,1]])}})}let s=n.build({...this.M,win:this.win,lampion:this.lan,flag:this.fl});for(let e of s.children)[`plaster`,`roof`,`wood`].includes(e.name)||(e.castShadow=!1);return s}lan=S4(new Sh({vertexColors:!0,roughness:.7,emissive:0xff3a14,emissiveIntensity:.15}),`lamp`);fl=S4(new Sh({vertexColors:!0,roughness:.9,side:2}),`flag2`);night(e){this.win.emissiveIntensity=e*2.1,this.lan.emissiveIntensity=.15+e*1.7}},y6=(e=0,t=0,n=0)=>new U(e,t,n),Q=`uber`,b6={black:[.022,.024,.027,.15,.36],smoke:[.03,.03,.032,.1,.7],green:[.022,.085,.058,0,.32],red:[.44,.035,.022,0,.38],cream:[.72,.64,.46,0,.45],iron:[.085,.085,.09,.7,.52],frame:[.035,.035,.037,.3,.62],steel:[.4,.4,.41,1,.36],brass:[.83,.56,.2,1,.2],copper:[.76,.38,.22,1,.28],coal:[.012,.012,.014,.1,.42],leather:[.13,.05,.028,0,.5],lamp:[1,.82,.5,5,.3],lampR:[1,.06,.02,3,.3],white:[.82,.81,.77,0,.5],hinoki:[.42,.13,.045,0,.34],blue:[.05,.2,.27,0,.3],roof:[.2,.21,.21,.1,.75],dark:[.01,.01,.011,0,.9],fire:[1,.32,.05,6,.5],skin:[.6,.36,.24,0,.6]},$=(e,t,n=1)=>{let r=b6[t];return e.tint(r[0]*n,r[1]*n,r[2]*n),e.mr=[r[3],r[4]],e};function x6(e=.5,t){return{uber:a3({rough:.5,vc:!0,dirt:e,n:.16,mr:!0,env:1.15,cab:t}),wood:a3({map:`wood`,rough:.55,vc:!0,n:.7,cab:t}),glass:S4(new Sh({color:725523,roughness:.05,metalness:.2,transparent:!0,opacity:.38,envMapIntensity:1.8,side:2}),`glass`)}}var S6=class{name;len;mass;g=new So;wheels=[];bf=2;bb=2;mats;roll=0;m=new W;cab={value:new ma(0,0,2.5,0)};constructor(e,t,n,r=.5){this.name=e,this.len=t,this.mass=n,this.mats=x6(r,this.cab),this.g.matrixAutoUpdate=!1}set dirt(e){this.mats.uber.userData.dirt.value=e;let t=this.mats.wood;t.roughness=.3+e*.6,t.color.setScalar(1.12-e*.5)}body(e){let t=e.build(this.mats);return this.g.add(t),t}add;key=``;fit(e){let t=e.join();if(t===this.key)return;this.key=t,this.add&&=(this.g.remove(this.add),this.add.traverse(e=>{e.isMesh&&e.geometry.dispose()}),void 0);let n=new o6;this.trim(n,e),n.bufs.size&&this.g.add(this.add=n.build(this.mats))}trim(e,t){}};function C6(e,t,n,r,i,a,o,s,c=10){let l=(n*n+i*i)/(2*i),u=Math.asin(n/l),d=[],f=[];for(let e=0;e<=c;e++){let t=u-2*u*e/c;d.push([Math.sin(t)*l,r+i-l+Math.cos(t)*l]),f.unshift([Math.sin(t)*(l-a),r+i-l+Math.cos(t)*(l-a)])}e.at(0,0,(o+s)/2,()=>e.extrude(t,[...d,...f],s-o,0,1))}function w6(e,t,n,r,i){for(let e of[-1,1])i.push({z:t+e*n/2,r});$(e,`frame`);for(let i of[-.6,.6]){e.box(Q,i,r+.04,t,.07,.16,n+.5,.015);for(let a of[-1,1])e.box(Q,i,r,t+a*n/2,.12,.22,.2,.02),$(e,`iron`),e.cylX(Q,i+Math.sign(i)*.07,r,t+a*n/2,.065,.05,10),$(e,`frame`);e.box(Q,i,r-.02,t,.12,.3,.26,.02),$(e,`iron`);for(let n of[-.07,.07])for(let a=0;a<4;a++)e.cylY(Q,i+Math.sign(i)*.03,r-.08+a*.055,t+n,.045,.03,8);$(e,`frame`)}e.box(Q,0,r+.1,t,1.2,.1,.3,.02)}function T6(e,t,n){$(e,`iron`),e.cylZ(Q,0,.62,t+n*.1,.05,.24,10),e.cylZ(Q,0,.62,t+n*.23,.13,.04,18),e.at(0,.52,t+n*.2,()=>e.pipe(Q,[[0,0,0],[0,-.04,n*.08],[0,.03,n*.13],[0,.07,n*.08]],.02,6)),$(e,`black`);for(let r of[-1,1])e.pipe(Q,[[r*.33,.62,t],[r*.33,.6,t+n*.1],[r*.3,.38,t+n*.17],[r*.26,.42,t+n*.24]],.024,7)}var E6=class{big;small;mat;bs=.42;constructor(){this.mat=a3({rough:.5,vc:!0,dirt:.4,n:.15,mr:!0});let e=(e,t,n)=>{let r=new o6;for(let n of[-1,1])r.at(n*.4,0,0,()=>{$(r,`steel`,.8),r.at(0,0,0,()=>r.lathe(Q,0,0,0,[[e-.07,-.05],[e,-.05],[e,.035],[e+.025,.04],[e+.025,.06],[e-.07,.06],[e-.07,-.05]].map(e=>[e[0],e[1]*-n]).sort((e,t)=>0*(e[0]-t[0])),36),0,0,Math.PI/2),$(r,`red`,.9);for(let n=0;n<t;n++){let i=n/t*Math.PI*2;r.at(0,0,0,()=>r.box(Q,0,(e-.07)/2+.02,0,.035,e-.06,.05,.01),0,i)}r.cylX(Q,0,0,0,e*.24,.11,16)});$(r,`steel`,.75);for(let t of[-1,1])for(let[n,i,a]of[[t*.455,e-.075,e],[t*.345,e-.075,e+.025]]){let e=new lh(i,a,36);e.rotateY(n>t*.4==t>0?Math.PI/2:-Math.PI/2),t<0&&e.rotateY(Math.PI),r.at(n,0,0,()=>r.add(Q,e))}if($(r,`iron`),r.cylX(Q,0,0,0,.055,1,10),n)for(let t of[-1,1]){let n=t>0?0:Math.PI/2;r.at(t*.46,0,0,()=>{$(r,`red`,.8),r.at(0,0,0,()=>r.extrude(Q,(()=>{let t=[];for(let n=0;n<=8;n++){let r=-.75+1.5*n/8;t.push([Math.sin(r)*(e-.07),-Math.cos(r)*(e-.07)])}return t.push([.16,-.14],[-.16,-.14]),t})(),.05,.008),Math.PI/2,0,0),r.at(0,eb/2,0,()=>r.box(Q,0,0,0,.06,eb+.16,.15,.02)),$(r,`steel`),r.cylX(Q,t*.12,eb,0,.045,.24,12)},0,n)}return r},t=e(.42,12,!0),n=e(.3,8,!1),r=(e,t)=>{let n=new bd(e.geo(Q),this.mat,t);return n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,n};this.big=r(t,3),this.small=r(n,40)}},eb=.2,tb=[-1.35,-.25,.85],nb=-2.55,rb=1.52,ib=class extends S6{rods;bones=[];needles=[];reg;brk;door=[];water;fireMat;stack=y6(0,3.08,-2.62);whistleAt=y6(.12,2.62,.98);lampAt=y6(0,2.42,-3.3);cutoff=1;cabin=new So;lampMat;constructor(e=.55,t=!0){super(`老樟號`,7.2,15.5,e),t&&le(this.make())}trim(e,[t,n,r,i]){let a=[-1,1];if(t>0){$(e,`brass`);for(let t of[-2.1,.9])e.cylZ(Q,0,1.6,t,.548,.09,40);e.at(0,1.6,-3.135,()=>e.add(Q,new dh(.46,.032,10,44))),e.at(0,2.4,-3.2,()=>e.add(Q,new dh(.2,.03,10,30))),e.cylZ(Q,0,1.6,-3.29,.075,.06,18)}if(t>1&&($(e,`copper`),e.lathe(Q,0,2.08,-2.62,[[.325,-.01],[.25,.06],[.206,.14],[.192,.3],[.192,.52],[.245,.62],[.335,.76],[.365,.79],[.36,.84],[.27,.95],[.2,.965],[.165,.95]],34),$(e,`brass`),e.lathe(Q,0,2.08,-2.62,[[.2,.24],[.215,.26],[.215,.32],[.2,.34]],30)),t>2){for(let t of a){$(e,`red`,1.3),e.box(Q,t*1.036,1.09,-.85,.012,.13,4.86,.003),$(e,`brass`);for(let n of[1.03,1.15])e.box(Q,t*1.044,n,-.85,.012,.022,4.86,0);for(let n of[-3.2,1.5])e.sphere(Q,t*1.03,1.2,n,.05,12,8)}$(e,`red`,1.4),e.cylZ(Q,0,1.6,-3.2,.3,.03,36),$(e,`brass`),e.at(0,1.6,-3.225,()=>{let t=[];for(let e=0;e<10;e++){let n=e/10*Math.PI*2,r=e%2?.1:.25;t.push([Math.sin(n)*r,Math.cos(n)*r])}e.extrude(Q,t,.03,.004)})}if(n>0){$(e,`copper`,.74);let t=n>1?.86:-.5;e.cylZ(Q,0,1.6,(-2.05+t)/2,.537,t- -2.05,44),$(e,`brass`);for(let n=-1.65;n<t-.1;n+=.46)e.cylZ(Q,0,1.6,n,.545,.03,44);for(let n of a)for(let r=-1.88;r<t;r+=.23)for(let t of[-.12,.12])e.rivet(Q,n*Math.sqrt(.537*.537-t*t),1.6+t,r,n,t*2,0,.012)}if(r>0)for(let t of a){$(e,`red`,1.7);for(let n of tb)e.box(Q,t*.5,.5,n-.5,.13,.34,.1,.02),e.beam(Q,y6(t*.5,.66,n-.5),y6(t*.5,.95,n-.42),.05,.05);$(e,`cream`),e.pipe(Q,[[t*.57,.3,-1.9],[t*.57,.3,.6]],.026,8,!1)}if(r>1)for(let t of a){$(e,`red`,1.3),e.cylZ(Q,t*.86,.9,.1,.155,1.7,26),$(e,`brass`);for(let n of[-.72,-.3,.5,.92])e.cylZ(Q,t*.86,.9,n,.164,.05,26);e.pipe(Q,[[t*.86,.9,.95],[t*.86,.86,1.2],[t*.7,.5,1.35]],.022,8)}if(i>0&&($(e,`brass`),e.lathe(Q,0,2.04,-1.62,[[.355,0],[.285,.07],[.253,.13],[.248,.34],[.203,.455],[.09,.512],[0,.518]],34)),i>1){$(e,`red`,1.5),e.lathe(Q,0,2.04,-1.62,[[.262,.16],[.272,.18],[.272,.26],[.262,.28]],34),$(e,`brass`),e.lathe(Q,0,2.54,-1.62,[[.1,0],[.12,.03],[.07,.09],[.045,.16],[0,.18]],20);for(let t of a)e.pipe(Q,[[t*.22,2.24,-1.62],[t*.52,1.92,-1.6],[t*.61,1.5,-1.66],[t*.64,1.05,-1.8],[t*.5,.3,-1.88]],.036,10)}}*make(){this.bf=2.3,this.bb=1.5;let e=new o6,t=[-1,1];this.wheels=[{z:-2.98,r:.27},{z:2,r:.27}],$(e,`frame`);for(let n of t)e.box(Q,n*.27,.62,-.5,.05,.34,6.2,.01),e.box(Q,n*.27,.42,-2.98,.05,.3,.5,.01);e.box(Q,0,.7,-.8,.5,.05,5,0);for(let t of[-1.9,-.8,.3,1.4])e.box(Q,0,.5,t,.54,.2,.06,.01);for(let n of t)for(let t of tb){$(e,`iron`);for(let r=0;r<5;r++)e.box(Q,n*.33,.88+r*.022,t,.06,.018,.62-r*.1,0)}$(e,`smoke`),e.cylZ(Q,0,1.6,-2.62,.55,.96,40),$(e,`black`),e.cylZ(Q,0,1.6,-.62,.52,3.05,40),e.cylZ(Q,0,1.6,1.24,.57,.72,40),$(e,`brass`);for(let t of[-2.1,-1.25,-.45,.35,.9])e.cylZ(Q,0,1.6,t,.532,.035,40);$(e,`smoke`);for(let t of[-3.09,-2.16])e.cylZ(Q,0,1.6,t,.565,.05,40);for(let t=0;t<26;t++){let n=t/26*6.283;e.rivet(Q,Math.cos(n)*.555,1.6+Math.sin(n)*.555,-2.2,Math.cos(n),Math.sin(n),0,.013),e.rivet(Q,Math.cos(n)*.52,1.6+Math.sin(n)*.52,-3.12,0,0,-1,.014),(n<3.3||n>6)&&e.rivet(Q,Math.cos(n)*.575,1.6+Math.sin(n)*.575,1.55,Math.cos(n),Math.sin(n),0,.012)}e.lathe(Q,0,1.6,-3.115,[[0,-.115],[.2,-.1],[.36,-.06],[.43,-.02],[.44,0]],36,`z`),$(e,`iron`);for(let t of[-.16,.16])e.box(Q,.06,1.6+t,-3.2,.74,.06,.03,.008),e.cylY(Q,.44,1.6+t,-3.17,.035,.1,8);e.cylZ(Q,0,1.6,-3.26,.035,.12,10),$(e,`steel`);for(let t of[.6,2.7])e.at(0,1.6,-3.3,()=>e.beam(Q,y6(0,0,0),y6(Math.cos(t)*.2,Math.sin(t)*.2,0),.025,.025));yield,$(e,`smoke`),e.lathe(Q,0,2.08,-2.62,[[.31,0],[.235,.05],[.19,.13],[.175,.3],[.175,.52],[.23,.62],[.315,.76]],32),$(e,`copper`,.8),e.lathe(Q,0,2.08,-2.62,[[.315,.76],[.34,.79],[.335,.83],[.25,.93],[.2,.945],[.165,.94]],32),$(e,`dark`),e.lathe(Q,0,2.08,-2.62,[[.165,.94],[.16,.5],[0,.5]],20),$(e,`black`),e.lathe(Q,0,2.04,-1.62,[[.34,0],[.27,.07],[.24,.13],[.235,.34],[.19,.45],[.08,.5],[0,.505]],30),$(e,`iron`),e.cylY(Q,0,2.55,-1.62,.06,.05,12),$(e,`black`),e.lathe(Q,0,2.04,-.05,[[.38,0],[.3,.07],[.275,.14],[.27,.38]],32),$(e,`brass`),e.lathe(Q,0,2.04,-.05,[[.27,.38],[.268,.44],[.23,.54],[.13,.61],[0,.63]],32),e.lathe(Q,0,2.04,-.05,[[.385,-.01],[.385,.02],[.36,.035]],32),$(e,`iron`);for(let n of t)e.beam(Q,y6(n*.17,2.08,-.86),y6(n*.15,2.42,-.86),.03,.05);e.cylX(Q,0,2.42,-.86,.015,.36,8),$(e,`brass`),e.lathe(Q,0,2.16,-.86,[[.135,0],[.125,.03],[.095,.1],[.075,.19],[.04,.235],[0,.24]],22),e.lathe(Q,0,2.17,-.86,[[.133,0],[.12,.01],[.06,.17],[0,.2]],14);for(let t of[-.08,.08])$(e,`brass`),e.cylY(Q,t,2.2,.72,.045,.22,14),e.lathe(Q,t,2.31,.72,[[.06,0],[.06,.03],[.03,.06],[.012,.1]],12);e.box(Q,0,2.12,.72,.3,.06,.16,.01),e.pipe(Q,[[.12,2.1,1],[.12,2.32,.98]],.022,8),e.cylY(Q,.12,2.44,.98,.045,.2,14),e.lathe(Q,.12,2.56,.98,[[.045,0],[.045,.02],[.02,.06],[.01,.1]],12),yield,$(e,`black`),e.box(Q,0,2.18,-3,.26,.06,.3,.01),e.cylZ(Q,0,2.4,-3.03,.19,.3,26),$(e,`brass`),e.lathe(Q,0,2.4,-3.19,[[.17,-.03],[.205,-.025],[.205,.02]],26,`z`),$(e,`iron`),e.cylY(Q,0,2.62,-3.02,.05,.08,12),$(e,`dark`),e.lathe(Q,0,2.4,-3.19,[[0,.02],[.17,0]],20,`z`),yield;for(let n of t){$(e,`black`),e.box(Q,n*.79,1.13,-.85,.46,.035,4.85,.008),$(e,`red`),e.box(Q,n*1.022,1.095,-.85,.02,.1,4.85,.004),$(e,`iron`);for(let t of[-2.9,-1.7,-.4,.9])e.beam(Q,y6(n*.5,1.3,t),y6(n*.98,1.1,t),.03,.05);$(e,`brass`),e.pipe(Q,[[n*.6,1.93,-2.95],[n*.6,1.93,1.5]],.016,8);for(let t of[-2.8,-1.9,-.9,.1,1.1])e.pipe(Q,[[n*.47,1.86,t],[n*.6,1.93,t]],.014,6);$(e,`copper`),e.pipe(Q,[[n*.34,2.02,1.5],[n*.58,1.75,1.2],[n*.6,1.72,0],[n*.56,1.68,-.95],[n*.5,1.6,-1]],.021,8),$(e,`iron`),e.pipe(Q,[[n*.2,2.25,-1.62],[n*.5,1.9,-1.55],[n*.57,1.5,-1.62],[n*.6,1.05,-1.75],[n*.42,.25,-1.78]],.018,6),e.pipe(Q,[[n*.2,2.25,-1.62],[n*.52,1.88,-1.45],[n*.58,1.4,-1],[n*.5,.9,-.86],[n*.42,.25,-.72]],.018,6),e.beam(Q,y6(n*.92,1.1,-3.15),y6(n*.92,.55,-3.2),.03,.03),$(e,`black`);for(let t of[.35,.72])e.box(Q,n*.9,t,2.9,.24,.03,.34,.006);e.box(Q,+n,.72,3.08,.03,.85,.03,0),e.box(Q,+n,.72,2.72,.03,.85,.03,0),yield,$(e,`black`),e.cylZ(Q,n*.78,.46,nb,.245,.66,28),$(e,`green`),e.cylZ(Q,n*.78,.46,nb,.255,.46,28),$(e,`iron`);for(let r of t){e.cylZ(Q,n*.78,.46,nb+r*.345,.265,.04,28);for(let t=0;t<10;t++){let i=t/10*6.283;e.rivet(Q,n*.78+Math.cos(i)*.225,.46+Math.sin(i)*.225,nb+r*.365,0,0,r,.016)}}$(e,`brass`),e.lathe(Q,n*.78,.46,-2.915,[[0,-.05],[.1,-.045],[.16,0]],20,`z`),$(e,`black`),e.cylZ(Q,n*.74,.87,nb,.15,.72,24),$(e,`iron`);for(let r of t)e.cylZ(Q,n*.74,.87,nb+r*.37,.16,.03,24);$(e,`black`),e.box(Q,n*.72,.7,nb,.34,.22,.5,.02),e.pipe(Q,[[n*.44,1.62,-2.57],[n*.68,1.4,-2.57],[n*.74,1,-2.57]],.075,10),$(e,`steel`,.8),e.box(Q,n*.74,.555,-1.82,.075,.035,.74,.006),e.box(Q,n*.74,.365,-1.82,.075,.035,.74,.006),$(e,`frame`),e.box(Q,n*.66,.72,-1.44,.34,.78,.05,.01),e.box(Q,n*.74,.95,-1.15,.06,.3,.1,.01),e.box(Q,n*.64,1.06,-1.15,.26,.07,.1,.01),$(e,`iron`);for(let t of tb)e.box(Q,n*.4,.42,t+.47,.1,.24,.05,.01),e.beam(Q,y6(n*.46,.82,t+.47),y6(n*.46,.3,t+.47),.025,.05)}$(e,`black`),e.box(Q,0,1.02,-2.6,.86,.36,.84,.03),$(e,`black`),e.cylY(Q,-.72,1.5,-1,.12,.3,18),e.cylY(Q,-.72,1.86,-1,.1,.26,18),$(e,`brass`);for(let t of[1.36,1.66,1.72,2])e.cylY(Q,-.72,t,-1,.13,.03,18);$(e,`copper`),e.pipe(Q,[[-.72,2.02,-1],[-.6,2.12,-.9],[-.42,2.02,-.5],[-.3,2.1,-.1]],.02,7),$(e,`frame`),e.cylZ(Q,-.76,1,.35,.13,1.1,18),$(e,`brass`),e.cylZ(Q,.74,1.24,1.1,.05,.3,12),$(e,`copper`),e.pipe(Q,[[.74,1.24,.95],[.7,1.45,.5],[.56,1.7,.1],[.5,1.72,-.2]],.024,8),yield,$(e,`black`),e.box(Q,0,.95,-3.3,1.7,.03,.7,.006),$(e,`red`),e.box(Q,0,.8,-3.62,1.96,.3,.09,.015),$(e,`cream`),e.box(Q,0,.8,-3.668,1.9,.018,.005,0),$(e,`iron`);for(let t=-4;t<=4;t++)for(let n of[.71,.89])e.rivet(Q,t*.21,n,-3.666,0,0,-1,.014);$(e,`frame`);for(let t=-5;t<=5;t++)e.beam(Q,y6(t*.165,.64,-3.62),y6(t*.15,.12,-3.98+Math.abs(t)*.055),.035,.05);e.pipe(Q,[[-.78,.12,-3.7],[-.4,.12,-3.86],[0,.12,-3.99],[.4,.12,-3.86],[.78,.12,-3.7]],.03,6),T6(e,-3.66,-1),$(e,`smoke`),e.box(Q,0,1.08,1.2,1.02,.75,.85,.04),$(e,`frame`),e.box(Q,0,.6,1.2,.5,.3,.8,.02),e.box(Q,0,.82,2,1.5,.1,1.7,.01),yield,$(e,`green`);for(let n of t){e.box(Q,n*.99,1.52,2.32,.035,.96,1.5,.008),e.box(Q,n*.99,2.86,2.32,.035,.26,1.5,.008);for(let[t,r]of[[1.63,.12],[2.98,.18]])e.box(Q,n*.99,2.36,t,.035,.78,r,.008);e.box(Q,n*.77,1.52,1.585,.42,.96,.035,.008),e.box(Q,n*.955,2.36,1.585,.07,.76,.035,.008),e.box(Q,n*.4,2.4,1.585,.08,.7,.035,.008)}e.box(Q,0,2.86,1.585,1.98,.26,.035,.008),e.box(Q,0,2.4,1.585,.76,.66,.03,.006),e.box(Q,0,1.06,2.32,1.98,.06,1.56,.008),$(e,`cream`);for(let n of t)for(let[t,r,i,a]of[[1.98,.012,2.32,1.42],[1.1,.012,2.32,1.42],[1.54,.88,1.615,.012],[1.54,.88,3.025,.012]])e.box(Q,n*1.0095,t,i,.004,r,a,0);$(e,`brass`);for(let n of t)e.pipe(Q,[[n*1.05,1.2,3.1],[n*1.05,2.4,3.1]],.016,8),e.box(Q,+n,2,2.27,.06,.035,1.25,.008);e.tint(.5,.32,.2),e.mr=null;for(let n of t){e.box(`wood`,n*.985,2.02,2.3,.09,.04,1.24,.008);for(let[t,r]of[[2.02,.03],[2.7,.03]])e.box(`wood`,n*.68,t+.02,1.6,.5,r,.06,0)}$(e,`black`),C6(e,Q,1.14,2.96,.26,.035,1.28,3.42,14),e.box(Q,0,3.24,2.35,.62,.06,.6,.015),e.tint(.34,.22,.13),e.mr=null,C6(e,`wood`,1,2.9,.24,.015,1.6,3.2,10),e.box(`glass`,.68,2.37,1.585,.5,.66,.01,0),e.box(`glass`,-.68,2.37,1.585,.5,.66,.01,0),this.body(e),yield,this.lampMat=S4(new Sh({color:6709068,emissive:0xffe2a8,emissiveIntensity:.6,roughness:.15}),`lamp`);let n=new q(new uh(.3,20,8,0,6.283,0,.6).rotateX(-Math.PI/2),this.lampMat);n.position.set(0,2.4,-2.95),this.g.add(n),yield;let r=(e,t,n,r,i,a,o,s={bg:`#7a1610`,fg:`#e8c98a`,w:256,h:128,font:`800 84px Georgia,"Noto Serif TC",serif`})=>{let c=new q(new ch(t,n),g6(e,s));c.material.metalness=.4,c.position.set(r,i,a),c.rotation.y=o,this.g.add(c)};r(`17`,.34,.17,0,1.96,-3.19,Math.PI);for(let e of t)yield,r(`老樟`,.52,.24,e*1.0135,1.74,2.32,e*Math.PI/2),r(`17`,.3,.15,e*1.0135,1.36,2.32,e*Math.PI/2);r(`17`,.3,.2,.62,.8,-3.672,Math.PI,{bg:`#7a1610`,fg:`#f2e6c8`,w:192,h:128,font:`800 96px Georgia,serif`}),yield,this.interior(),yield,this.fireMat=this.fm,this.gear()}fm=S4(new Sh({color:2099200,emissive:0xff6a18,emissiveIntensity:3,map:i3(`noise`),emissiveMap:i3(`noise`)}),`lamp`);interior(){let e=new o6;$(e,`smoke`,1.3),e.lathe(Q,0,1.6,1.63,[[0,.06],[.53,.05],[.565,.03],[.565,-.05]].map(e=>e),36,`z`),e.cylZ(Q,0,1.6,1.65,.56,.1,36);for(let t=0;t<22;t++){let n=t/22*6.283;e.rivet(Q,Math.cos(n)*.5,1.6+Math.sin(n)*.5,1.7,0,0,1,.015)}$(e,`iron`),e.box(Q,0,1.36,1.72,.5,.36,.05,.02),e.box(Q,0,1.56,1.75,.7,.03,.03,.005),e.box(Q,0,1.16,1.75,.7,.03,.03,.005),e.box(Q,0,1.13,1.8299999999999998,.5,.02,.22,.005),$(e,`copper`),e.pipe(Q,[[-.42,1.2,1.73],[-.46,1.7,1.75],[-.3,2.05,1.73],[-.14,2.22,1.73]],.018,8),e.pipe(Q,[[.42,1.2,1.73],[.45,1.75,1.7599999999999998],[.36,2.1,1.73],[.14,2.24,1.73]],.018,8),e.pipe(Q,[[-.6,1.12,1.73],[-.62,1.8,1.73],[-.5,2.3,1.71],[-.18,2.4,1.71]],.015,8),e.pipe(Q,[[.1,2.18,1.71],[.34,2.12,1.73],[.6,1.98,1.73],[.7,1.8,1.75]],.015,8),e.pipe(Q,[[-.25,1.75,1.72],[-.33,1.6,1.75],[-.36,1.3,1.73]],.012,7),$(e,`brass`);for(let[t,n]of[[-.42,1.72],[.44,1.7],[-.6,1.6],[.24,2.14]])e.cylZ(Q,t,n,1.7899999999999998,.012,.12,8),e.at(t,n,1.8499999999999999,()=>{e.add(Q,new dh(.045,.01,6,16)),e.box(Q,0,0,0,.09,.012,.01,0),e.box(Q,0,0,0,.012,.09,.01,0)});for(let[t,n]of[[0,.115],[-.29,.09]])$(e,`iron`),e.cylZ(Q,t,2.26,1.7299999999999998,n+.015,.06,28),$(e,`brass`),e.at(t,2.26,1.7649999999999997,()=>e.add(Q,new dh(n+.006,.013,8,32)));$(e,`iron`),e.box(Q,-.13,2.13,1.6999999999999997,.6,.05,.03,.008),$(e,`brass`);for(let t of[1.66,2])e.cylZ(Q,.29,t,1.73,.02,.1,10),e.box(Q,.29,t,1.7799999999999998,.05,.05,.05,.01);e.mr=null,e.tint(1),e.cylY(`glass`,.29,1.83,1.7799999999999998,.018,.3,10),$(e,`brass`),e.cylY(Q,.74,1.78,1.7899999999999998,.055,.12,16),$(e,`iron`),e.cylY(Q,.74,1.45,1.7899999999999998,.025,.6,10),e.box(Q,.8,1.35,2.05,.06,.5,.1,.01),$(e,`brass`),e.at(.76,1.62,2.05,()=>{e.add(Q,new dh(.13,.012,8,28).rotateY(Math.PI/2));for(let t=0;t<4;t++)e.at(0,0,0,()=>e.box(Q,0,.065,0,.012,.13,.012,0),0,t*Math.PI/2)}),$(e,`leather`);for(let t of[-.74,.74])e.box(Q,t,1.56,2.82,.42,.08,.36,.03),$(e,`iron`),e.box(Q,t,1.3,2.82,.06,.46,.06,0),$(e,`leather`);$(e,`iron`),e.pipe(Q,[[-.1,2.86,1.7],[.5,2.8,2.2],[.72,2.78,2.7]],.008,5);let t=e.build(this.mats);this.cabin.add(t),this.g.add(this.cabin);let n=e=>{let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#efe7d2`,n.beginPath(),n.arc(128,128,128,0,7),n.fill(),n.translate(128,128);let r=-2.35;if(!e)for(let[e,t,i]of[[.5,.83,`#3f8f4a`],[.88,1,`#c03020`]])n.strokeStyle=i,n.lineWidth=14,n.beginPath(),n.arc(0,0,92,r+4.7*e-Math.PI/2,r+4.7*t-Math.PI/2),n.stroke();n.fillStyle=n.strokeStyle=`#1b1712`;for(let e=0;e<=12;e++)n.save(),n.rotate(r+4.7*e/12),n.fillRect(-2,-112,4,e%2?14:24),e%2||(n.translate(0,-70),n.rotate(-(r+4.7*e/12)),n.font=`700 24px Georgia`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(String(e),0,0)),n.restore();n.font=`600 20px "Microsoft JhengHei"`,n.textAlign=`center`,n.fillText(e?`煞車`:`汽壓`,0,58);let i=new Sf(t);return i.colorSpace=Sr,i.anisotropy=4,S4(new Sh({map:i,roughness:.35}),`text`)};for(let[e,t,r]of[[0,0,.115],[1,-.29,.09]]){let i=new q(new tp(r,32),n(e));i.position.set(t,2.26,1.7639999999999998),this.cabin.add(i);let a=new q(new Ef(.007,r*.85,.003).translate(0,r*.32,0),new au({color:1445900}));a.position.set(t,2.26,1.7719999999999998),this.cabin.add(a),this.needles.push(a)}this.water=new q(new np(.012,.012,.3,8).translate(0,.15,0),new au({color:5935002})),this.water.position.set(.29,1.68,1.7799999999999998),this.cabin.add(this.water);let r=e=>{let t=new o6;e(t);let n=t.build(this.mats);return this.cabin.add(n),n};this.reg=r(e=>{$(e,`red`),e.cylZ(Q,0,0,0,.05,.05,14),$(e,`steel`),e.box(Q,.22,0,.02,.46,.035,.02,.006),$(e,`red`),e.cylX(Q,.48,0,.02,.024,.12,10)}),this.reg.position.set(0,2,1.77),this.brk=r(e=>{$(e,`brass`),e.cylY(Q,0,0,0,.04,.04,12),e.box(Q,0,.01,.13,.025,.02,.26,.005),$(e,`leather`),e.sphere(Q,0,.01,.28,.032)}),this.brk.position.set(.74,1.86,1.7899999999999998);for(let e of[-1,1]){let t=r(t=>{$(t,`smoke`,1.6),t.box(Q,e*.085,0,0,.168,.3,.025,.008),$(t,`steel`),t.box(Q,e*.035,0,.03,.015,.12,.03,.004)});t.position.set(0,1.36,1.765),t.userData.e=e,this.door.push(t)}let i=new q(new ch(.34,.28),this.fm);i.position.set(0,1.36,1.7479999999999998),this.cabin.add(i)}gear(){let e=new o6,t=(t,n=.062)=>{e.cylX(Q,0,0,t,n,.05,18)},n=(n,r,i=.035)=>{e.box(Q,0,0,n/2,i,r,n-.06,.008),t(0),t(n)};$(e,`steel`);for(let r of[0,1]){let i=r*7;e.bone=i,e.box(Q,0,0,0,.035,.075,2.2,.01);for(let n of[-1.1,0,1.1])t(n,.075),$(e,`brass`),e.cylX(Q,0,0,n,.035,.06,12),$(e,`steel`);e.bone=i+1,e.box(Q,0,0,rb/2,.034,.085,1.42,.012),t(0,.07),t(rb,.09),$(e,`red`);for(let t of[-1,1])e.box(Q,t*.0175,0,rb/2,.003,.034,1.12,0);$(e,`steel`),e.bone=i+2,e.box(Q,0,0,0,.1,.15,.2,.015),e.cylZ(Q,0,0,-.3,.028,.6,12),e.box(Q,0,-.13,0,.03,.16,.06,.005),e.bone=i+3,n(1,.045,.025),e.bone=i+4,e.box(Q,0,.02,0,.03,.42,.07,.015),e.box(Q,0,-.24,.02,.025,.2,.04,.006),t(0,.045),e.bone=i+5,n(1.02,.04,.022),e.bone=i+6,e.box(Q,0,-.33,0,.022,.66,.045,.006),t(0,.035),e.at(0,-.66,0,()=>e.cylX(Q,0,0,0,.035,.05,12)),e.cylZ(Q,0,0,-.2,.016,.42,8)}let r=e.geo(Q),i=e.bones.get(Q),a=i.length,o=new Uint16Array(a*4),s=new Float32Array(a*4);for(let e=0;e<a;e++)o[e*4]=i[e],s[e*4]=1;r.setAttribute(`skinIndex`,new dc(o,4)),r.setAttribute(`skinWeight`,new dc(s,4));for(let e=0;e<14;e++){let e=new sd;e.matrixAutoUpdate=!1,this.bones.push(e)}let c=new sd;this.bones.forEach(e=>c.add(e)),this.rods=new od(r,this.mats.uber),this.rods.add(c),this.rods.bind(new dd(this.bones,this.bones.map(()=>new W)),new W),this.rods.castShadow=!0,this.rods.receiveShadow=!0,this.rods.frustumCulled=!1,this.g.add(this.rods),this.pose(0)}pose(e){let t=new W,n=(e,n,r,i,a,o)=>{let s=Math.hypot(a-r,o-i),c=(o-i)/s,l=(a-r)/s;t.set(1,0,0,n,0,c,l,r,0,-l,c,i,0,0,0,1),this.bones[e].matrix.copy(t)};for(let r of[0,1]){let i=r?1:-1,a=-e+(r?0:Math.PI/2),o=.42+Math.cos(a)*eb,s=Math.sin(a)*eb,c=r*7;n(c,i*.6,o,tb[1]+s,o,tb[1]+s+1);let l=tb[1]+s-Math.sqrt(rb*rb-(o-.46)**2);n(c+1,i*.7,.46,l,o,tb[1]+s),n(c+2,i*.74,.46,l,.46,l+1);let u=a+1.75,d=.42+Math.cos(u)*.1,f=tb[1]+Math.sin(u)*.1,p=-1.15,m=(f-tb[1])*1.9,h=.93-.33*Math.cos(m),g=p+.33*Math.sin(m)+.02;{let e=Math.hypot(d-h,f-g),n=(f-g)/e,r=(d-h)/e;t.set(1,0,0,i*.79,0,n,r*e,h,0,-r,n*e,g,0,0,0,1),this.bones[c+3].matrix.copy(t)}n(c+4,i*.79,.93,p,.93-Math.sin(m),p+Math.cos(m));let _=-2.05+m*.16*this.cutoff+(l+1.77)*.12;n(c+5,i*.76,.9,_,.93+.1*this.cutoff,p);{let e=l-_,t=Math.asin(Si.clamp(e/.66,-.9,.9));n(c+6,i*.8,.9,_,.9-Math.sin(-t),_+Math.cos(t))}}}},ab=class extends S6{coal;constructor(e=.5){super(`煤水車`,4.5,8,e),this.bf=this.bb=1.15;let t=new o6,n=[-1,1];w6(t,-1.15,.95,.3,this.wheels),w6(t,1.15,.95,.3,this.wheels),$(t,`frame`),t.box(Q,0,.74,0,1.5,.14,4.1,.02);for(let e of n)t.box(Q,e*.72,.7,0,.06,.22,4.1,.01);$(t,`red`),t.box(Q,0,.76,2.08,1.9,.26,.07,.012),T6(t,2.1,1),$(t,`green`),t.box(Q,0,1.33,.12,1.86,1.04,3.8,.035);for(let e of n)t.at(e*.955,1.94,.12,()=>t.box(Q,0,0,0,.03,.3,3.8,.006),0,0,-e*.28);t.box(Q,0,1.94,2,1.95,.28,.03,.006),$(t,`cream`);for(let e of n)for(let[n,r,i,a]of[[1.72,.012,.12,3.5],[.94,.012,.12,3.5],[1.33,.79,-1.63,.012],[1.33,.79,1.87,.012]])t.box(Q,e*.9315,n,i,.004,r,a,0);$(t,`green`);for(let e of n){for(let n=0;n<24;n++)for(let r of[.86,1.8])t.rivet(Q,e*.93,r,-1.72+n*.16,e,0,0,.012);for(let n=0;n<6;n++)for(let r of[-1.72,1.96])t.rivet(Q,e*.93,.98+n*.14,r,e,0,0,.012)}for(let e=0;e<12;e++)for(let n of[.86,1.8])t.rivet(Q,-.85+e*.155,n,2.02,0,0,1,.012);$(t,`iron`);for(let e of[1.05,1.35,1.65,1.95])t.box(Q,.62,e,2.07,.32,.025,.03,0);for(let e of[.47,.77])t.beam(Q,y6(e,.85,2.07),y6(e,2.12,2.05),.025,.025);$(t,`black`),t.box(Q,0,1.89,1.35,.7,.1,.6,.02),t.cylY(Q,0,1.97,1.35,.22,.06,20),t.box(Q,-.6,2.2,2,.16,.22,.14,.015),$(t,`lampR`),t.cylZ(Q,-.6,2.2,2.08,.055,.02,14),t.mr=null,t.tint(.4,.28,.2),t.box(`wood`,0,1.6,-1.8,1.4,1.1,.05,.008),this.body(t);let r=new ch(1.75,2.75,26,40).rotateX(-Math.PI/2),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e),n=i.getZ(e),r=Math.max(0,1-(Math.abs(t)/.9)**3)*Math.max(0,1-(Math.abs(n)/1.42)**4);i.setY(e,r*.34+Math.abs(ue(t*7,n*7))*.1+ue(t*17,n*17)*.05),i.setX(e,t+ue(t*11,n*11+5)*.035)}let a=r.toNonIndexed();a.computeVertexNormals(),this.coal=new q(a,a3({color:1381914,rough:.38,metal:.15,dirt:.1,rust:0,n:.6})),this.coal.position.set(0,1.78,-.42),this.coal.castShadow=this.coal.receiveShadow=!0,this.g.add(this.coal);for(let e of n){let t=new q(new ch(1.9,.36),g6(`雲頂林鐵`,{bg:`#1a4635`,fg:`#e6d6a6`,w:512,h:97,font:`700 70px "Noto Serif TC","PMingLiU",serif`}));t.position.set(e*.936,1.36,.12),t.rotation.y=e*Math.PI/2,this.g.add(t)}}setCoal(e){this.coal.position.y=1.3+.48*e}},ob=[[.32,.05,.05],[.08,.14,.3],[.5,.45,.36],[.12,.22,.16],[.45,.28,.1],[.18,.16,.2],[.55,.5,.5]];function sb(e,t,n,r,i,a=0){e.at(t,n,r,()=>{let t=.92+i()*.14,n=ob[i()*ob.length|0];e.mr=[0,.85],e.tint(n[0],n[1],n[2]),e.at(0,.26*t,0,()=>e.add(Q,new ep(.14,.28,4,12).scale(1.18,1,.8)));for(let t of[-1,1])e.at(t*.18,.28,-.08,()=>e.add(Q,new ep(.045,.3,3,8)),0,.6,t*.12);e.tint(.05,.05,.07);for(let t of[-1,1])e.at(t*.08,.02,-.2,()=>e.add(Q,new ep(.065,.3,3,8).rotateX(Math.PI/2)));if($(e,`skin`,.8+i()*.4),e.sphere(Q,0,.66*t,-.01,.095,14,10),e.cylY(Q,0,.54*t,0,.045,.12,8),e.tint(.02,.015,.012),e.mr=[0,.5],e.at(0,.685*t,.012,()=>e.add(Q,new uh(.105,14,8,0,6.283,0,1.7).rotateX(.35))),i()<.3){let n=ob[i()*7|0];e.tint(n[0],n[1],n[2]),e.cylY(Q,0,.73*t,0,.16,.015,16),e.cylY(Q,0,.77*t,0,.095,.09,14,.085)}},a)}var cb=class extends S6{trim(e,[t]){for(let n of[-1,1]){if(t>0){$(e,`cream`,1.05),e.box(Q,n*1.011,1.45,0,.012,.2,6.9,0),$(e,`red`,1.2);for(let t of[1.34,1.56])e.box(Q,n*1.014,t,0,.012,.025,6.9,0)}if(t>1){$(e,`brass`);for(let t of[1.6,2.345])e.box(Q,n*1.016,t,0,.022,.03,6.9,0);for(let t=0;t<=7;t++)e.box(Q,n*1.014,1.97,-3.45+t*.9857,.018,.74,.03,0)}if(t>2){$(e,`red`,1.1),e.box(Q,n*1.01,1.09,0,.012,.42,6.9,0),$(e,`brass`);for(let t of[.89,1.29])e.box(Q,n*1.016,t,0,.012,.022,6.9,0);$(e,`lamp`);for(let t=0;t<12;t++)e.sphere(Q,n*1.09,2.52,-3.9+t*.709,.038,8,6)}}}constructor(e,t,n=!1,r=.7){super(e,8.7,7.5,r),this.bf=this.bb=2.75;let i=new o6,a=[-1,1],o=ce(t);w6(i,-2.75,1.05,.3,this.wheels),w6(i,2.75,1.05,.3,this.wheels),$(i,`frame`),i.box(Q,0,.72,0,1.7,.16,8.2,.02);for(let e of a)i.box(Q,e*.84,.7,0,.07,.2,8.2,.01),i.pipe(Q,[[e*.7,.6599999999999999,-2.1],[e*.7,.39999999999999997,-.9],[e*.7,.39999999999999997,.9],[e*.7,.6599999999999999,2.1]],.018,6,!1);i.box(Q,.45,.45999999999999996,.2,.55,.34,1,.02),$(i,`iron`),i.cylZ(Q,-.4,.45999999999999996,-.4,.14,.7,16),T6(i,-4.12,-1),T6(i,4.12,1);let s=n?1.35:1.62,c=n?.98:.7,l=2.56,u=n?5:7,d=6.9/u,f=d-(n?.16:.3);for(let e of a){n?($(i,`blue`),i.box(Q,e*.98,(.82+s)/2,0,.05,s-.82,6.9,.01),$(i,`cream`),i.box(Q,e*1.006,s-.06,0,.01,.05,6.9,0),i.box(Q,e*.98,(s+c+l)/2,0,.05,l-s-c,6.9,.01)):(i.mr=null,i.tint(.62,.27,.14),i.at(e*.98,(.82+s)/2,0,()=>i.box(`wood`,0,0,0,.05,s-.82,6.9,.01,1.6)),i.box(`wood`,e*.98,(s+c+l)/2,0,.05,l-s-c,6.9,.01,.6),i.tint(.36,.15,.08),i.box(`wood`,e*1.005,s-.03,0,.035,.05,6.9,.005),i.box(`wood`,e*1.005,s+c+.02,0,.03,.04,6.9,.005),i.box(`wood`,+e,.87,0,.03,.08,6.9,.005),$(i,`cream`),i.box(Q,e*1.007,s-.12,0,.004,.014,6.7,0));for(let t=0;t<=u;t++){let r=-3.45+t*d,a=t===0||t===u?.16:d-f;n?($(i,`cream`),i.box(Q,e*.98,s+c/2,r,.05,c,a,.008)):(i.mr=null,i.tint(.5,.21,.11),i.box(`wood`,e*.98,s+c/2,r,.05,c,a,.008))}for(let t=0;t<u;t++){let r=-3.45+(t+.5)*d;if(!n){i.mr=null,i.tint(.72,.56,.36);let t=o()<.35?.3:0;i.box(`wood`,e*.968,s+c/2+t*.5,r,.025,.035,f,0);for(let t of a)i.box(`wood`,e*.968,s+c/2,r+t*(f/2-.015),.025,c,.03,0)}}if(i.mr=null,i.tint(1),i.box(`glass`,e*.96,s+c/2,0,.006,c,6.9-.1,0),n){$(i,`cream`);for(let t of a)i.box(Q,e*.98,1.69,t*3.43,.052,1.7400000000000002,.05,.006)}}for(let e of a){let t=e*3.45;n?$(i,`blue`):(i.mr=null,i.tint(.58,.25,.13));let r=n?Q:`wood`;for(let e of a)i.box(r,e*.66,1.69,t,.64,1.7400000000000002,.05,.01,1.6);i.box(r,0,2.48,t,.7,.2,.05,.01),n||i.tint(.4,.17,.09),i.box(r,0,1.24,t-e*.02,.64,.8,.04,.008),i.mr=null,i.tint(1),i.box(`glass`,0,2,t-e*.02,.56,.7,.01,0),$(i,`frame`),i.box(Q,0,.82,e*3.8,1.75,.05,.7,.01),$(i,`iron`);for(let t of[-.84,-.5,.5,.84])i.cylY(Q,t,1.2999999999999998,e*4.1,.018,.92,8);for(let t of[1.3199999999999998,1.75])for(let n of a)i.box(Q,n*.67,t,e*4.1,.36,.025,.03,0);for(let t of a)i.box(Q,t*.86,.56,e*3.8,.26,.03,.5,.006),i.box(Q,t*.9,.34,e*3.8,.22,.03,.5,.006),$(i,`brass`),i.pipe(Q,[[t*.92,.9199999999999999,e*3.52],[t*.95,1.92,e*3.52]],.013,6),$(i,`iron`),i.cylY(Q,t*.84,1.85,e*4.12,.02,1.95,8)}n?$(i,`white`,.7):$(i,`roof`),C6(i,Q,1.08,2.56,.34,.04,-4.28,4.28,14),i.mr=null,i.tint(.62,.5,.36),C6(i,`wood`,.96,2.52,.3,.015,-3.45,3.45,8),$(i,`iron`);for(let e of[-2.4,0,2.4])i.cylY(Q,.3,2.93,e,.07,.1,12),i.lathe(Q,.3,2.98,e,[[.12,0],[.1,.03],[0,.05]],12);i.mr=null,i.tint(.42,.3,.2),i.box(`wood`,0,.84,0,1.9,.04,6.9,0);for(let e=0;e<(n?5:6);e++){let t=-2.75+e*1.12;for(let e of a)n?($(i,`red`,.5),i.box(Q,e*.55,1.24,t,.7,.1,.42,.03),i.box(Q,e*.55,1.5699999999999998,t+.22,.7,.62,.08,.03)):(i.mr=null,i.tint(.55,.36,.22),i.box(`wood`,e*.55,1.24,t,.72,.05,.42,.01),i.box(`wood`,e*.55,1.54,t+.22,.72,.55,.04,.01)),o()<.72&&sb(i,e*(.42+o()*.3),1.2999999999999998,t-.02,o)}$(i,`lamp`);for(let e of[-2,0,2])i.sphere(Q,0,2.55,e,.065,10,8);$(i,`brass`);for(let e of[-2,0,2])i.cylY(Q,0,2.66,e,.03,.14,8);this.body(i);for(let t of a){let r=new q(new ch(1.5,.15),g6(e,n?{bg:`#d8ccaa`,fg:`#1c3c46`,w:512,h:52,font:`700 40px "Noto Serif TC",serif`}:{bg:`#4a1f10`,fg:`#e8cf96`,w:512,h:52,font:`700 40px "Noto Serif TC","PMingLiU",serif`}));r.position.set(t*1.011,2.46-(n?0:.02),0),r.rotation.y=t*Math.PI/2,this.g.add(r)}}},lb=class extends S6{constructor(e,t=.7,n=[.4,.17,.1],r=`貨車`){super(r,6.7,8.5,t),this.bf=this.bb=1.95;let i=new o6,a=[-1,1];w6(i,-1.95,1,.3,this.wheels),w6(i,1.95,1,.3,this.wheels),$(i,`frame`),i.box(Q,0,.72,0,1.7,.16,6.2,.02),T6(i,-3.12,-1),T6(i,3.12,1),i.mr=null,i.tint(...n);for(let e of a)i.box(`wood`,e*.97,1.65,0,.05,1.66,6.1,.01,1.4),i.tint(n[0]*.8,n[1]*.8,n[2]*.8),i.box(`wood`,e*1.01,1.6,.15,.05,1.5,1.7,.012,1.4),i.tint(...n);for(let e of a)i.box(`wood`,0,1.65,e*3.05,1.94,1.66,.05,.01,1.4);$(i,`iron`);for(let e of a){for(let t of[-3,-2,-1,1.35,2.2,3])i.box(Q,+e,1.65,t,.03,1.66,.06,.004);i.beam(Q,y6(+e,.9,-2.95),y6(+e,2.4,-1.05),.02,.05),i.beam(Q,y6(+e,.9,2.95),y6(+e,2.4,1.4),.02,.05),i.box(Q,e*1.05,2.42,.15,.03,.05,3.2,.004),i.box(Q,e*1.05,.84,.15,.03,.04,3.2,.004),i.box(Q,e*1.045,1.6,.75,.03,.3,.05,.006);for(let t of[1,2.2])i.box(Q,e*1.04,t,.15,.012,.06,1.7,0)}for(let e of a)for(let t of[1.1,1.4,1.7,2,2.3])i.box(Q,.7,t,e*3.1,.3,.025,.03,0);$(i,`roof`),C6(i,Q,1.06,2.46,.26,.035,-3.15,3.15,12),this.body(i);for(let t of a){let n=new q(new ch(.95,.34),g6(e,{bg:`#e6dcc2`,fg:`#8c1f14`,w:384,h:138,font:`800 92px "Noto Sans TC","Microsoft JhengHei",sans-serif`}));n.position.set(t*1.038,1.75,.15),n.rotation.y=t*Math.PI/2,this.g.add(n)}}},ub=class extends S6{stack=y6(0,2.62,-1.6);lampAt=y6(0,1.95,-3.75);lampMat;cabin=new So;constructor(e=.12){super(`山嵐號`,7.4,21,e),this.bf=this.bb=2;let t=new o6,n=[-1,1];w6(t,-2,1.25,.3,this.wheels),w6(t,2,1.25,.3,this.wheels),$(t,`frame`),t.box(Q,0,.74,0,1.9,.2,7.1,.02),t.box(Q,0,.5,0,1.3,.36,1.4,.04),$(t,`red`);for(let e of n)t.box(Q,0,.74,e*3.56,2,.34,.06,.012);T6(t,-3.6,-1),T6(t,3.6,1),$(t,`cream`);for(let e of n)for(let n=-3;n<=3;n++)t.at(n*.28,.74,e*3.594,()=>t.box(Q,0,0,0,.07,.3,.004,0),0,0,.5);$(t,`blue`),t.box(Q,0,1.38,-1.95,1.36,1.1,3,.07),t.box(Q,0,1.38,2.35,1.36,1.1,2.1,.07),$(t,`cream`);for(let e of n)for(let[n,r]of[[-1.95,2.9],[2.35,2]])t.box(Q,e*.684,1.1,n,.006,.12,r,0);$(t,`frame`);for(let e of n)for(let n of[-3,-2.2,-1.4,1.9,2.7]){t.box(Q,e*.682,1.56,n,.012,.5,.62,0),$(t,`blue`,.7);for(let r=0;r<8;r++)t.at(e*.69,1.36+r*.058,n,()=>t.box(Q,0,0,0,.03,.008,.58,0),0,0,e*-.6);$(t,`frame`)}t.box(Q,0,1.45,-3.46,.9,.6,.02,.005),$(t,`iron`);for(let e=0;e<9;e++)t.box(Q,0,1.2+e*.065,-3.475,.86,.016,.02,0);t.cylY(Q,0,2.15,-1.6,.09,.5,16),$(t,`dark`),t.cylY(Q,0,2.401,-1.6,.075,.004,14),$(t,`cream`);for(let e of n){t.pipe(Q,[[e*.92,1.75,-3.45],[e*.92,1.75,-.5]],.016,6),t.pipe(Q,[[e*.92,1.75,1.35],[e*.92,1.75,3.45]],.016,6);for(let n of[-3.45,-2.5,-1.5,-.55,1.4,2.4,3.45])t.cylY(Q,e*.92,1.3,n,.015,.92,6)}$(t,`blue`);for(let e of n){t.box(Q,e*.97,1.35,.4,.05,1.06,1.75,.01),t.box(Q,e*.97,2.68,.4,.05,.2,1.75,.01);for(let n of[-.43,.4,1.23])t.box(Q,e*.97,2.23,n,.05,.72,.1,.01)}for(let e of[-.45,1.25]){t.box(Q,0,1.35,e,1.9,1.06,.05,.01),t.box(Q,0,2.68,e,1.9,.2,.05,.01);for(let n of[-.93,0,.93])t.box(Q,n,2.23,e,.1,.72,.05,.01)}t.box(Q,0,.87,.4,1.9,.05,1.7,0),$(t,`cream`);for(let e of n)t.box(Q,e*.997,1.1,.4,.006,.12,1.7,0);$(t,`cream`),C6(t,Q,1.06,2.78,.2,.04,-.65,1.45,12),t.mr=null,t.tint(1);for(let e of n)t.box(`glass`,e*.97,2.23,.4,.01,.7,1.6,0);for(let e of[-.45,1.25])t.box(`glass`,0,2.23,e,1.8,.7,.01,0);$(t,`black`);for(let e of n)t.box(Q,0,2,e<0?-3.4:3.34,.5,.2,.16,.03);$(t,`lampR`);for(let e of[-.7,.7])t.cylZ(Q,e,1,3.6,.05,.03,14);this.body(t),this.lampMat=S4(new Sh({color:6709068,emissive:0xfff0cc,emissiveIntensity:1,roughness:.15}),`lamp`);for(let e of[-.12,.12]){let t=new q(new np(.075,.075,.03,18).rotateX(Math.PI/2),this.lampMat);t.position.set(e,2,-3.49),this.g.add(t)}let r=new o6;$(r,`frame`,1.5),r.box(Q,.42,1.72,-.2,.95,.5,.35,.03),$(r,`iron`);for(let e of[.15,.4,.65])r.at(e,1.99,-.12,()=>{r.cylY(Q,0,0,0,.085,.03,20)},0,.4);$(r,`cream`);for(let e of[.15,.4,.65])r.at(e,2.002,-.114,()=>{r.cylY(Q,0,.012,0,.072,.01,20)},0,.4);$(r,`red`),r.sphere(Q,.72,2.1,.05,.035),$(r,`steel`),r.cylY(Q,.72,2.02,.05,.01,.15,6),$(r,`leather`),r.box(Q,.5,1.45,.8,.5,.09,.45,.03),r.box(Q,.5,1.75,1.02,.5,.55,.08,.03),this.cabin.add(r.build(this.mats)),this.g.add(this.cabin);for(let e of n){let t=new q(new ch(.95,.3),g6(`山嵐`,{bg:`#d9cfae`,fg:`#17404c`,w:384,h:121,font:`700 86px "Noto Serif TC","PMingLiU",serif`}));t.position.set(+e,1.5,.4),t.rotation.y=e*Math.PI/2,this.g.add(t)}}},db=(e=0,t=0,n=0)=>new U(e,t,n),fb=`uber`,pb=[-1,1],mb,hb,gb;function _b(e,t,n=1){hb??=a3({map:`bark`,rough:1,n:1.3,color:0xe6c8b0}),gb??=a3({map:`wood`,rough:.9,color:0xe2b27c});let r=new np(e*.96,e*1.04,t,14,6),i=r.attributes.position,a=r.attributes.uv;for(let o=0;o<i.count;o++){let s=i.getX(o),c=i.getZ(o),l=i.getY(o),u=1+.07*ue(s*3/e*.3+n,l*.6+c*2)+.05*ue(Math.atan2(s,c)*2+n*3,l*.9);i.setX(o,s*u),i.setZ(o,c*u),Math.abs(r.attributes.normal.getY(o))<.5?a.setXY(o,a.getX(o)*2,a.getY(o)*t*.45):a.setXY(o,s*.8,c*.8)}r.rotateX(Math.PI/2),r.computeVertexNormals();for(let e of r.groups)e.materialIndex===2&&(e.materialIndex=1);let[o,s,c]=r.groups;r.clearGroups(),r.addGroup(o.start,o.count,0),r.addGroup(s.start,s.count+c.count,1);let l=new q(r,[hb,gb]);return l.castShadow=l.receiveShadow=!0,l}var vb=class extends S6{logs;lean=0;left=5;constructor(e){super(`運木車`,7.4,13.5,.6),this.bf=this.bb=2.35;let t=new o6,n=ce(e);w6(t,-2.35,1,.3,this.wheels),w6(t,2.35,1,.3,this.wheels),$(t,`frame`);for(let e of pb)t.box(fb,e*.52,.7200000000000001,0,.16,.24,6.9,.02);for(let e of[-3.3,-1.2,1.2,3.3])t.box(fb,0,.7200000000000001,e,1.5,.2,.22,.02);T6(t,-3.47,-1),T6(t,3.47,1),t.mr=null,t.tint(.5,.36,.24);for(let e of[-2.35,2.35])t.box(`wood`,0,.9600000000000001,e,2,.24,.34,.02);$(t,`iron`);for(let e of[-2.35,2.35])for(let n of pb)t.box(fb,+n,1.52,e,.07,1.2,.1,.008),t.beam(fb,db(n*.98,.9,e),db(n*.72,.68,e),.05,.05);$(t,`steel`,.6);for(let e of[-1.5,1.5])t.pipe(fb,[[-1,1,e],[-.98,1.6,e],[-.5,2.08,e],[.5,2.08,e],[.98,1.6,e],[1,1,e]],.016,5);this.body(t),mb??=_b(.3,6.4,3),this.logs=new bd(mb.geometry,mb.material,5);let r=new xo;for(let e=0;e<5;e++){let t=.96+n()*.13;r.position.set(e<3?(e-1)*.63:(e-3.5)*.64,1.08+(e<3?.31:.85),(n()-.5)*.5),r.rotation.set(0,e%2?Math.PI:0,n()*6),r.scale.set(t,t,.95+n()*.1),r.updateMatrix(),this.logs.setMatrixAt(e,r.matrix),this.logs.setColorAt(e,new G().setScalar(.82+n()*.3))}this.logs.castShadow=this.logs.receiveShadow=!0,this.logs.frustumCulled=!1,this.g.add(this.logs)}set(e){this.left=e,this.logs.count=e}top(){let e=new q(mb.geometry,mb.material),t=new W;return e.castShadow=!0,this.logs.updateWorldMatrix(!0,!1),this.logs.getMatrixAt(this.left-1,t),t.premultiply(this.logs.matrixWorld).decompose(e.position,e.quaternion,e.scale),e}},yb=class extends lb{arm=new So;bag;out=0;constructor(){super(`郵便`,.35,[.07,.17,.1],`郵便車`);let e=new o6;$(e,`red`,.8),e.beam(fb,db(0,0,0),db(-.98,0,0),.05,.05),e.beam(fb,db(0,-.42,0),db(-.7,0,0),.035,.035),$(e,`brass`),e.pipe(fb,[[-.98,0,0],[-1.1,.02,-.06],[-1.12,.1,-.16],[-1.02,.12,-.22]],.022,6),this.arm.add(e.build(this.mats)),this.arm.position.set(-1.06,1.95,-1.5),this.arm.rotation.y=Math.PI/2*.96,this.g.add(this.arm),this.bag=bb(),this.bag.position.set(-1,-.05,0),this.bag.visible=!1,this.arm.add(this.bag)}};function bb(){let e=new uh(.2,14,12),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e)/.2,r=Math.max(0,(1-n)/2),i=.32+.95*r**.55*(1-.25*Math.max(0,r-.75)*4),a=1+.08*Math.sin(Math.atan2(t.getZ(e),t.getX(e))*7+n*3);t.setXYZ(e,t.getX(e)*i*a*1.05,n*.34-.34,t.getZ(e)*i*a*.8)}e.computeVertexNormals();let n=new q(e,a3({color:0xb79a68,rough:.95,dirt:.25,rust:0,n:.8}));return n.castShadow=!0,n}var xb=class extends S6{constructor(){super(`除障車`,6.9,9,.55),this.bf=this.bb=2;let e=new o6;w6(e,-2,1,.3,this.wheels),w6(e,2,1,.3,this.wheels),$(e,`frame`),e.box(fb,0,.72,0,1.7,.16,6.4,.02),T6(e,-3.22,-1),T6(e,3.22,1),e.mr=null,e.tint(.55,.42,.3),e.box(`wood`,0,.84,0,1.96,.07,6.4,.01,1.2),$(e,`lamp`,.6),e.mr=[0,.45],e.tint(.72,.42,.04),e.cylY(fb,0,1.1,-.9,.42,.42,20),e.box(fb,0,1.64,-.55,.8,.66,1,.04);for(let t of pb)e.beam(fb,db(t*.26,1.52,-1),db(t*.07,3.17,-3.1),.09,.12);for(let t=1;t<5;t++){let n=t/5;e.box(fb,0,1.52+1.65*n,-1-2.1*n,.5*(1-n)+.16,.05,.05,0)}$(e,`frame`),e.cylX(fb,0,3.1799999999999997,-3.12,.13,.1,16),$(e,`steel`,.5),e.pipe(fb,[[0,1.92,-.5],[0,3.32,-3.05]],.014,5,!1),e.pipe(fb,[[0,3.1799999999999997,-3.25],[0,2.17,-3.22]],.014,5,!1),e.pipe(fb,[[0,2.17,-3.22],[0,2.02,-3.12],[0,1.92,-3.22],[0,2.02,-3.32]],.03,6);for(let t of pb)e.lathe(fb,t*.47,1.77,-.4,[[.02,0],[.2,.02],[.2,.05],[.02,.06]],18,`y`);$(e,`red`,.7),e.box(fb,-.55,1.1199999999999999,1.3,.7,.5,1.3,.03),$(e,`iron`),e.box(fb,-.55,1.39,1.3,.74,.05,1.34,.01),e.mr=null,e.tint(.3,.24,.19);for(let t=0;t<4;t++)e.box(`wood`,.48+t%2*.26-.13,.98+(t>>1)*.17,1.7,.22,.15,2.1,.015);$(e,`steel`);for(let t=0;t<3;t++)e.beam(fb,db(.2+t*.12,1.3199999999999998,.7),db(.24+t*.12,1.3199999999999998,2.5),.025,.025);$(e,`cream`);for(let t of pb)for(let n of[-3.1,0,3.1])e.cylY(fb,t*.94,1.22,n,.018,.75,6);for(let t of pb)e.pipe(fb,[[t*.94,1.58,-3.1],[t*.94,1.58,3.1]],.014,5,!1);$(e,`lampR`);for(let t of pb)e.cylZ(fb,t*.7,.9199999999999999,3.22,.06,.03,12);this.body(e)}},Sb={x:0,y:0,z:0},Cb=new U,wb=new U,Tb=new U,Eb=new U,e8=new U,t8=new U(0,1,0),n8=new W,r8=new W,i8=[-1.35,-.25,.85],a8=new Map;function o8(e){let t=a8.get(e);return t||(t=e===`steam`?new ib:e===`tender`?new ab:e===`coach`?new cb(`檜木客車`,11):e===`coach2`?new cb(`檜木客車 二號`,29):e===`view`?new cb(`雲海觀景車`,41,!0,.1):e===`med`?new lb(`急件 醫藥`,.3):e===`wood`?new lb(`林務 貨運`,.75,[.26,.24,.2]):e===`mail`?new yb:e===`work`?new xb:e.startsWith(`log`)?new vb(e[3]*13):new ub,a8.set(e,t)),t}function*s8(e){if(a8.has(e))return;let t=new ib(.55,!1);yield*t.make(),a8.has(e)||a8.set(e,t)}var c8=class{g=new So;cars=[];off=[];wh=new E6;dist=0;drv=0;constructor(){this.g.add(this.wh.big,this.wh.small)}setup(e){for(let e of this.cars)this.g.remove(e.g);this.cars=e.map(o8),this.off=[];let t=0;this.cars.forEach((e,n)=>{n&&(t+=(this.cars[n-1].len+e.len)/2+.1),this.off.push(t),this.g.add(e.g)})}get steam(){return this.cars[0]instanceof ib?this.cars[0]:null}get loco(){return this.cars[0]}place(e,t,n,r,i=0,a=0,o){let s=0,c=0;this.cars.forEach((l,u)=>{let d=t[u]+n*l.bf,f=t[u]-n*l.bb;if(e.pos(d,Sb),Cb.set(Sb.x,Sb.y,Sb.z),e.pos(f,Sb),wb.set(Sb.x,Sb.y,Sb.z),o){let t=e.at(e.th,d),n=e.at(e.th,f),r=o(d),i=o(f);Cb.x+=Math.cos(t)*r,Cb.z+=Math.sin(t)*r,wb.x+=Math.cos(n)*i,wb.z+=Math.sin(n)*i}e8.copy(wb).sub(Cb).normalize(),Tb.crossVectors(t8,e8).normalize(),Eb.crossVectors(e8,Tb),Cb.lerp(wb,l.bf/(l.bf+l.bb)),n8.makeBasis(Tb,Eb,e8),n8.setPosition(Cb);let p=r[u]??0,m=i*(Math.sin(a*9+u*2.1)*.5+Math.sin(a*5.3+u)*.5);if(Math.abs(p)>.02){let e=Math.sign(p)*-.4;n8.multiply(r8.makeTranslation(e,0,0)).multiply(r8.makeRotationZ(p)).multiply(r8.makeTranslation(-e,0,0))}else n8.multiply(r8.makeRotationZ(p));l.m.copy(n8),l.g.matrix.copy(n8),m&&l.g.matrix.multiply(r8.makeRotationZ(m*.006)).multiply(r8.makeTranslation(0,m*.006,0)),l.g.matrixWorldNeedsUpdate=!0;for(let e of l.wheels)r8.makeRotationX(-this.dist/e.r),r8.scale(Tb.setScalar(e.r/.3).setX(1)),r8.setPosition(0,e.r,e.z),this.wh.small.setMatrixAt(c++,r8.premultiply(n8));if(l instanceof ib){for(let e of i8)r8.makeRotationX(-this.drv),r8.setPosition(0,.42,e),this.wh.big.setMatrixAt(s++,r8.premultiply(n8));l.pose(this.drv)}}),this.wh.big.count=s,this.wh.small.count=c,this.wh.big.instanceMatrix.needsUpdate=this.wh.small.instanceMatrix.needsUpdate=!0}},l8=class{max;mesh;list=[];wind=new U(1.1,0,.5);A;B;C;ceil=-1;u;constructor(e){this.max=e;let t=new l_,n=new ch(1,1);t.index=n.index,t.setAttribute(`position`,n.attributes.position),t.setAttribute(`uv`,n.attributes.uv);let r=()=>{let t=new fd(new Float32Array(e*4),4);return t.setUsage(ti),t};t.setAttribute(`ia`,this.A=r()),t.setAttribute(`ib`,this.B=r()),t.setAttribute(`ic`,this.C=r()),this.u={..._h.clone(Y.fog),...x4,map:{value:i3(`smoke`,!1)},uAmb:{value:new G(.5,.55,.6)},uSI:{value:1}};let i=new bh({transparent:!0,depthWrite:!1,fog:!0,blending:5,blendSrc:201,blendDst:205,uniforms:this.u,vertexShader:`attribute vec4 ia,ib,ic; varying vec2 vU; varying vec4 vC; varying vec3 vR; varying vec3 vFogMv; varying float vA;
      void main(){ vec4 mvPosition=viewMatrix*vec4(ia.xyz,1.); float c=cos(ib.x),s=sin(ib.x); vec2 q=mat2(c,s,-s,c)*position.xy*ia.w; mvPosition.xy+=q; vFogMv=mvPosition.xyz; gl_Position=projectionMatrix*mvPosition; float f=ib.y; vU=(uv+vec2(mod(f,2.),floor(f*.5)))*.5; vC=ic; vR=vec3(c,s,ib.w); vA=ib.z*smoothstep(.6,3.2,-mvPosition.z); }`,fragmentShader:`uniform sampler2D map; uniform vec3 uAmb,uSunCol; uniform float uSI,uSunMul; varying vec2 vU; varying vec4 vC; varying vec3 vR; varying float vA;
      #include <fog_pars_fragment>
      void main(){ vec4 t=texture2D(map,vU); float a=t.a*vA; if(vR.z>.5){ vec2 e=fract(vU*2.)-.5; a=vA*exp(-dot(e,e)*24.); } /* 火星：圓亮點，不用煙的形狀 */ if(a<.004) discard; vec3 L=(viewMatrix*vec4(uSunDir,0.)).xyz; vec2 l=vec2(L.x*vR.x+L.y*vR.y, -L.x*vR.y+L.y*vR.x);
        float li=t.r*max(l.x,0.)+t.g*max(-l.x,0.)+t.b*max(l.y,0.)+(1.-t.b)*max(-l.y,0.)*.6+.5*max(L.z,0.)*(t.r+t.g)+max(-L.z,0.)*(.35+.65*(1.-t.a)); vec3 c=vC.rgb*(uSunCol*li*uSI*uSunMul*.55+uAmb*(.6+.4*t.b)); c=mix(c,vC.rgb*2.,vR.z); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-vR.z*.2)); }`});this.mesh=new bd(t,i,e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,this.mesh.count=0}add(e,t,n,r,i,a,o={}){if(this.list.length>=this.max){let e=0,t=0;for(let n=0;n<12;n++){let n=Math.random()*this.list.length|0,r=this.list[n];r.t/r.life>t&&(t=r.t/r.life,e=n)}this.list.splice(e,1)}let s=o.col??[1,1,1];this.list.push({x:e,y:t,z:n,vx:r,vy:i,vz:a,t:0,life:o.life??2.5,s0:o.s0??.3,s1:o.s1??2,r:Math.random()*6.28,vr:(Math.random()-.5)*(o.spin??.8),a:o.a??.5,c0:s[0],c1:s[1],c2:s[2],f:Math.random()*4|0,add:o.add??0,drag:o.drag??1.4,buoy:o.buoy??.9,d:0})}update(e,t,n,r){this.u.uAmb.value.copy(n),this.u.uSI.value=r;let i=this.list,a=t.matrixWorldInverse.elements,o=this.wind;for(let t=i.length-1;t>=0;t--){let n=i[t];if(n.t+=e,n.t>n.life){i.splice(t,1);continue}let r=Math.exp(-n.drag*e),s=n.add?0:o.x,c=n.add?0:o.z;n.vx=s+(n.vx-s)*r,n.vz=c+(n.vz-c)*r,n.vy=n.vy*r+n.buoy*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,this.ceil>0&&n.y>this.ceil&&(n.y=this.ceil,n.vy=0),n.r+=n.vr*e,n.d=a[2]*n.x+a[6]*n.y+a[10]*n.z+a[14]}i.sort((e,t)=>e.d-t.d);let s=this.A.array,c=this.B.array,l=this.C.array;i.forEach((e,t)=>{let n=e.t/e.life,r=t*4;s[r]=e.x,s[r+1]=e.y,s[r+2]=e.z,s[r+3]=I(e.s0,e.s1,1-(1-n)*(1-n)),c[r]=e.r,c[r+1]=e.f,c[r+2]=e.a*Math.min(1,n*14)*(1-n)*(1-n*.4),c[r+3]=e.add,l[r]=e.c0,l[r+1]=e.c1,l[r+2]=e.c2});for(let e of[this.A,this.B,this.C])e.clearUpdateRanges(),e.addUpdateRange(0,i.length*4),e.needsUpdate=!0;this.mesh.count=i.length,this.mesh.visible=i.length>0}},u8=(e=0,t=0,n=0)=>new U(e,t,n),d8={x:0,y:0,z:0},f8=[[2,1],[2,.8],[1,.9],[1,.72],[0,.8],[0,.62]],p8=class{gl;sc=new is;cam=new r_(56,2,.12,9e3);hf;ter;env;veg;tr;town;train;opp;puffs;spot=new a_(0xffdca4,0,130,.36,.7,1.1);lamps;beam;cone=function(){let e=new q(new np(7.4,.22,24,20,1,!0).rotateX(-Math.PI/2).translate(0,-.75,-12),new bh({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uA:{value:0}},vertexShader:`varying float vZ; varying vec3 vN,vV; void main(){ vZ=-position.z/24.; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-p.xyz; gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform float uA; varying float vZ; varying vec3 vN,vV; void main(){ float f=abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4(vec3(1.,.86,.6),uA*pow(f,1.6)*pow(1.-vZ,2.4)*smoothstep(0.,.03,vZ)); }`}));return e.frustumCulled=!1,e.renderOrder=19,e.visible=!1,e}();step=0;auto=!0;mode=2;look=u8();shake=0;oy=0;op=0;idle=9;side=1;lat=3;latT=-4;dwT=0;snap=!0;pos=u8();tgt=u8();inTunnel=0;ptc=1;fr={t:0,n:0,slow:0,warm:0};onStep=()=>{};fov=56;camS=0;camP=Se;override=null;fly=0;zoom=1;poi={p:u8(),n:0,side:1};poiW=0;stats={calls:0,tris:0,ms:0};constructor(e,t,n=null){this.gl=new b4({canvas:e,...n?{context:n}:{},antialias:t<4,powerPreference:`high-performance`,stencil:!1});let r=this.gl;r.shadowMap.type=1,r.toneMapping=4,r.info.autoReset=!1,this.step=t,r.shadowMap.enabled=!0,n3(f8[t][0]>1?8:4)}get tier(){return f8[this.step][0]}async build(e){let t=we;e(.06),await t(),await de(s8(`steam`),8);for(let e of[`tender`,`coach`,`coach2`])o8(e),await t();e(.18);let n=await b.land,r=this.hf=va(n.d),i=new o3(n.grid);e(.42),await t(),this.ter=new d3(r,n.aux,[b.lay,b.layN],i),this.sc.add(this.ter.mesh),await t(),this.env=new h3(this.sc,this.gl,this.ter.heightTex,this.ter.u.uF.value,this.ter.coarseTex,this.ter.u.uK.value,2048),await t(),this.veg=new E3(this.gl,{near:420,imp:9e3,under:2600}),await de(this.veg.init(),8),this.sc.add(this.veg.group),e(.62),await t(),this.tr=new d6(r),await de(this.tr.make(),8),this.town=new v6(this.tr.M,n.sites),this.sc.add(this.tr.group,this.town.group),e(.8),await t(),this.train=new c8,this.opp=new c8,this.opp.g.visible=!1,this.sc.add(this.train.g,this.opp.g),this.puffs=new l8(360),this.sc.add(this.puffs.mesh,this.spot,this.spot.target,this.cone),e(.86),await t(),this.lamps=new yf(new el,S4(new mf({map:m6(),color:0xffb765,size:2.6,transparent:!0,depthWrite:!1,blending:2,opacity:0}),`pts`)),this.lamps.frustumCulled=!1,this.relight(),this.sc.add(this.lamps),this.beam=new Tl(new dl({map:m6(),color:0xffdf9c,blending:2,depthWrite:!1,transparent:!0,opacity:0})),this.beam.scale.setScalar(2.2),this.sc.add(this.beam),e(.88),await de(this.veg.fill(await b.plant),8),e(.93),await T4(),await this.upload(),this.veg.bake(),await t(),e(1),this.apply(this.step),await t()}fen=null;async pace(e=300){let t=performance.now();if(document.hidden)return await we(),0;let n=this.gl.getContext(),r=this.fen;if(this.fen=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),n.flush(),await we(),!r)return 0;for(let i=0;n.clientWaitSync(r,0,0)===n.TIMEOUT_EXPIRED&&performance.now()-t<e;i++)await(i<4?we():new Promise(e=>setTimeout(e,3)));return n.deleteSync(r),performance.now()-t}async upload(){for(let e=E4.shift();e;e=E4.shift())this.gl.initTexture(e),await this.pace();for(let e=u3.shift();e;e=u3.shift())for(let t=1;t<5;t++)e.addLayerUpdate(t),e.needsUpdate=!0,this.gl.initTexture(e),await this.pace()}async light(e=we){let t=new Set;for(let n of this.env.ready()){for(let e of n)t.add(e);await e()}await this.linked(t,e),this.env.refreshEnv(),await e()}async compile(e=[],t=we){let n=this.gl,r=new Set,i=new Set,a=[];this.sc.environment||await this.light(t),this.env.update(.01,this.cam.position,this.look);for(let t of e.length?e:[this.sc])t.traverse(e=>{if(!e.isMesh&&!e.isPoints&&!e.isLine&&!e.isSprite)return;let t=[e.material].flat().map(e=>e.id).join()+(e.isInstancedMesh?`i`:``)+(e.isSkinnedMesh?`s`:``)+(e.instanceColor?`c`:``)+(e.receiveShadow?`r`:``);i.has(t)||(i.add(t),a.push(e))});let o=performance.now();for(let e of a){for(let t of n.compile(e,this.cam,this.sc))r.add(t);performance.now()-o>7&&(await t(),o=performance.now())}this.depths(a,r),await this.linked(r,t)}dm=new Map;rt1=new ga(1,1);depths(e,t){let n=this.gl,r=[],i={0:1,1:0,2:2};for(let n of e){let e=n;if(e.isMesh&&e.castShadow)for(let a of[e.material].flat()){let o=[e.customDepthMaterial?.id??``,!!a.map,a.alphaTest>0,!!a.alphaMap,a.side,a.shadowSide,!!e.isSkinnedMesh,!!e.isInstancedMesh,!!e.instanceColor].join();if(this.dm.has(o))continue;let s=e.customDepthMaterial??new Ch;s.side=a.shadowSide??i[a.side],s.alphaTest=a.alphaTest,s.map=a.map,s.alphaMap=a.alphaMap,this.dm.set(o,s),t.add(s);let c=e.geometry,l;e.isInstancedMesh?(l=new bd(c,s,1),e.instanceColor&&(l.instanceColor=e.instanceColor)):e.isSkinnedMesh?(l=new od(c,s),l.skeleton=n.skeleton):l=new q(c,s),r.push(l)}}if(!r.length)return;let a=n.getRenderTarget(),o=this.sc.fog,s=new So;s.add(...r),this.sc.fog=null,n.setRenderTarget(this.rt1),n.compile(s,this.cam,this.sc),n.setRenderTarget(a),this.sc.fog=o}async linked(e,t){let n=this.gl.properties,r=performance.now();for(;e.size&&performance.now()-r<9e3;){for(let t of e){let r=n.get(t).currentProgram;(!r||r.isReady())&&e.delete(t)}e.size&&await new Promise(e=>setTimeout(e,12))}await t()}drawn=new WeakSet;cold(){let e=this.gl.properties,t=[];return this.sc.traverse(n=>{let r=n.material;r&&[r].flat().some(t=>!e.get(t).currentProgram)&&t.push(n)}),t}hotK=new Set;kinds(e){let t=this.gl.properties,n=new Map,r=e=>e.geometry?.attributes.position?.count??0;for(let i of e){let e=[i.material].flat().map(e=>(t.get(e).currentProgram?.id??`m`+e.id)+(e.alphaTest>0?`a`:``)).join()+(i.isInstancedMesh?`i`:``)+(i.isSkinnedMesh?`s`:``)+(i.instanceColor?`c`:``)+(i.receiveShadow?`r`:``)+(i.castShadow?`d`:``)+(i.customDepthMaterial?.id??``),a=n.get(e);!this.hotK.has(e)&&(!a||r(i)<r(a))&&n.set(e,i)}for(let e of n.keys())this.hotK.add(e);return n.values()}async warm(e,t=()=>{},n,r=!1,i=!1){let a=new So,o=this.gl,s=[],c=()=>{for(let t of e)t.parent||a.add(t);this.sc.add(a)},l=()=>{this.sc.remove(a),a.clear()},u=new wd().setFromProjectionMatrix(new W().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse)),d=e=>{for(let t=e;t;t=t.parent)if(!t.visible)return!1;return!e.frustumCulled||!e.isMesh||u.intersectsObject(e)};c(),this.sc.traverse(e=>{this.drawn.has(e)||r&&!d(e)||(e.isMesh||e.isPoints||e.isLine||e.isSprite)&&s.push(e)}),l();let f=new Set;for(let t of e)t.traverse(e=>{f.add(e)});if(i){let e=s.filter(e=>f.has(e)),t=this.kinds(s.filter(e=>!f.has(e)));s.length=0,s.push(...e,...t)}performance.mark(`warm`+s.length);for(let e=0,r=3;e<s.length;){f.has(s[e])&&(r=Math.min(r,5));for(let t=0,n=0;t<r&&e+t<s.length;t++)if((n+=s[e+t].geometry?.attributes.position?.count??0)>9e3&&t){r=t;break}let i=performance.now(),a=s.slice(e,e+r),u=[],d=[],p=s.map(e=>e.layers.mask);c();for(let e of s)e.layers.mask=0;a.forEach((t,n)=>{t.layers.mask=p[e+n],t.frustumCulled&&(t.frustumCulled=!1,d.push(t));for(let e=t;e;e=e.parent)e.visible||(e.visible=!0,u.push(e))}),this.dirty=!0,o.shadowMap.needsUpdate=this.tier>0;let m=o.getViewport(new ma);o.setViewport(0,0,32,32),o.render(this.sc,this.cam),o.setViewport(m),s.forEach((e,t)=>{e.layers.mask=p[t]});for(let e of u)e.visible=!1;for(let e of d)e.frustumCulled=!0;l(),o.shadowMap.needsUpdate=this.tier>0,e+=r;let h=performance.now()-i,g=await this.pace();r=R(Math.round(r*(h>12||g>30?.5:h<6&&g<12?1.6:1)),1,60);for(let e of a)this.drawn.add(e);t(Math.min(1,e/s.length)),await n?.()}}async settle(e=1800){let t=this.gl.getContext(),n=()=>new Promise(e=>requestAnimationFrame(e)),r=performance.now(),i=await n(),a=0,o=99;for(;a<3&&performance.now()-r<e;){let s=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();do{let e=await n();o=Math.min(o,e-i),a=e-i<Math.max(40,o*1.6)?a+1:0,i=e}while(s&&t.clientWaitSync(s,0,0)===t.TIMEOUT_EXPIRED&&performance.now()-r<e);t.deleteSync(s)}}relight(){let e=[...this.tr.lampPos,...this.town.lamps.flat()],t=new Float32Array(e.length*3);e.forEach((e,n)=>e.toArray(t,n*3)),this.lamps.geometry.dispose(),this.lamps.geometry=new el,this.lamps.geometry.setAttribute(`position`,new dc(t,3))}apply(e){this.dirty=!0,this.step=R(e,0,f8.length-1);let[t,n]=f8[this.step],r=this.gl;r.setPixelRatio(Math.min(devicePixelRatio||1,t===2?1.75:t===1?1.5:1.25)*n),this.resize();let i=t===2?2048:1024,a=this.env.sun;t&&a.shadow.mapSize.x!==i&&(a.shadow.mapSize.setScalar(i),a.shadow.map?.dispose(),a.shadow.map=null),a.shadow.intensity=t?.96:0,r.shadowMap.autoUpdate=t>0,r.shadowMap.needsUpdate=t>0,this.veg.density=t===2?1:t===1?.8:.6,this.veg.setRange(t===2?460:t===1?380:300,t===2?40:t===1?32:20,t===2?34:t===1?31:25),this.tr.range=t===2?620:t===1?520:420,this.ptc=t===2?1:t===1?.7:.45,this.fr.warm=0,this.onStep(this.step)}dirty=!1;fires;lit(){return this.fires??=(()=>{let e=new So;for(let t=0;t<7;t++)e.add(new Tl(new dl({map:m6(),color:t%3?0xff8a2e:0xffa54a,blending:2,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1})));return e.visible=!1,this.sc.add(e),e})()}far(e,t){if(!e){this.fires&&(this.fires.visible=!1);return}let n=this.lit();n.visible=t>.01;let r=e.distanceTo(this.cam.position),i=u8().subVectors(e,this.cam.position).cross(u8(0,1,0)).normalize(),a=performance.now()/1e3;n.children.forEach((n,o)=>{let s=o?(o-3.5)*r*.011:0;n.position.copy(e).addScaledVector(i,s),n.position.y+=8+o%2*r*.004+r*.004,n.scale.setScalar(r*(o?.024:.1)),n.material.opacity=R(t*1.6-o*.1)*(o?1:.55)*(.85+.15*Math.sin(a*(2+o*.7)+o))})}resize(){this.dirty=!0;let e=innerWidth,t=innerHeight;this.gl.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}perf(e){let t=this.fr;if(e>.25||(t.warm+=e,t.t+=e,t.n++,t.t<.9))return;let n=t.t/t.n*1e3;this.stats.ms=n,t.t=t.n=0,t.warm<3||!this.auto||(t.slow=n>25.5?t.slow+1:0,t.slow>=2&&this.step<f8.length-1&&(t.slow=0,this.apply(this.step+(n>45?3:n>33?2:1)),t.warm=1.4,this.onAuto(this.step)))}onAuto=()=>{};cut(){this.snap=!0}drag(e,t){let n=3.4/innerWidth;this.oy=R(this.oy-e*n*1.2,-2.6,2.6),this.op=R(this.op+t*n,-.35,.95),this.idle=0}view(e,t,n,r,i,a,o){let s=this.train.loco.m,c=this.cam,l=t.structs.find(e=>e.kind===`tunnel`&&n>e.a-34&&n<e.b+34),u=u8(),d=u8();this.idle+=e,!o&&this.idle>2.6&&(this.oy=L(this.oy,0,1.6,e),this.op=L(this.op,0,1.6,e));let f=56+R(a/16)*7,p=30,m=n,h=r*i;if(this.override)u.copy(this.override.p),d.copy(this.override.t),f=this.override.fov??44,p=2.2;else if(this.mode===0){let e=this.train.loco instanceof ub;u.set(e?.45:.5,e?2.12:2.32,e?1.15:2.72).applyMatrix4(s);let t=this.oy+(h<0?Math.PI:0);d.set(u.x,u.y,u.z).add(u8(Math.sin(-t)*10,-this.op*9-.8,-Math.cos(t)*10).transformDirection(s).multiplyScalar(10)),f=62,p=60}else if(this.mode===1){let i=ve.find(e=>Ce[e.path]===t&&n>e.a-75&&n<e.b+75),a=i?-i.side*r:1;this.side=L(this.side,a,1.6,e);let o=this.side,c=(1-o*o)*4;u.set(o*(l?1.72:3.1),(l?1.7:1.45)+c+this.op*3,l?3.4:1.9+Math.abs(this.oy)*1.5).applyMatrix4(s),d.set(o*.35,1.15+c*.3,h>0?-5.2:9).applyMatrix4(s),this.oy&&d.sub(u).applyAxisAngle(u8(0,1,0),-this.oy).add(u),f=58,p=40}else{let r=ve.find(e=>Ce[e.path]===t&&n>e.a-60&&n<e.b+75),o=+(h>0),c=l?Math.min(N(l.a-34,l.a-4,n),1-N(l.b+16,l.b+34,n)):0,f=c*(1-o),g=I(9.5+R(a/16)*3.5,10.5,f),_=t.at(t.th,n-i*g),v=r?.kind===`main`?N(1.5,6,a)*(1-N(16,46,Math.abs(n-i*g-(r.a+r.b)/2))):0;{let e=0;for(let r=-10;r<=60;r+=10)e+=t.at(t.k,R(n+i*r,0,t.len))/8;r?this.latT=-r.side*(2.4+2*v):Math.abs(e)>.007?this.latT=Math.sign(e)*4:Math.abs(this.latT)<4&&(this.latT=Math.sign(this.latT)*4)}this.lat=L(this.lat,this.latT,1.1,e);let y=this.lat*(1-f),b=(1-N(1.3,2.6,Math.abs(y)))*(1-f);t.pos(n-i*g,d8),u.set(d8.x+Math.cos(_)*y,d8.y+I(5,3.6,f)+b*1.9+v*2.7,d8.z+Math.sin(_)*y),f<.5&&(u.y=Math.max(u.y,this.hf.height(u.x,u.z)+1.3)),t.pos(R(n+i*(I(7,14,f)+v*6),0,t.len),d8),d.set(d8.x,d8.y+I(1,2.2,f)+v*1.6,d8.z),m=n-i*g;let x=N(.02,.3,Math.abs(this.oy)+Math.abs(this.op));if(x>0&&f<.5){let e=u8().setFromMatrixPosition(s).add(u8(0,1.5,0)),t=u.clone().sub(d),n=Math.atan2(t.x,t.z)+this.oy,r=.3+this.op,i=u8(Math.sin(n)*Math.cos(r)*15,Math.sin(r)*15,Math.cos(n)*Math.cos(r)*15).add(e);i.y=Math.max(i.y,this.hf.height(i.x,i.z)+1.4),u.lerp(i,x),d.lerp(e,x)}p=I(7,40,c),o&&c>0&&(u.lerp(u8(.9,3.5,1.4).applyMatrix4(s),c),t.pos(R(n+i*24,0,t.len),d8),d.lerp(u8(d8.x,d8.y+1.2,d8.z),c),m=n-i*g*(1-c))}{let t=this.poi;if(this.poiW=L(this.poiW,t.n,2.2,e),t.n=0,this.poiW>.01&&!this.override&&this.mode===2){let e=this.poiW,n=u8(t.side*2.5,3.5,3.4).applyMatrix4(s);u.lerp(n,e),d.lerp(t.p,e),f=I(f,R(2*Math.atan(10/Math.max(8,t.p.distanceTo(u)))*57.3,20,46),e)}}if(this.fly>0&&!this.override){this.fly-=e;let t=1-Math.max(0,this.fly)/2;p=I(1.3,Math.min(p,9),t*t)}let g=this.mode<2&&!this.override&&this.fly<=0;{let e=this.train.loco.mats.glass,t=this.mode===0&&!this.override?.1:.38;e.opacity!==t&&(e.opacity=t)}if(this.camS=m,this.camP=t,this.snap)this.pos.copy(u),this.tgt.copy(d),this.snap=!1;else{let t=1-Math.exp(-p*e);this.pos.lerp(u,t),this.tgt.lerp(d,t)}g&&(this.pos.copy(u),this.tgt.copy(d)),c.position.copy(this.pos),this.look.copy(this.tgt);let _=this.shake+(this.mode===0?.1:.03)*R(a/14);if(_>.002){let e=performance.now()/1e3;c.position.y+=(Math.sin(e*31)+Math.sin(e*47.3))*.012*_,c.position.x+=Math.sin(e*37.7)*.012*_,this.look.y+=Math.sin(e*23.1)*.05*_}if(this.shake=Math.max(0,this.shake-e*.9),c.lookAt(this.look),this.mode===0&&!this.override&&c.rotateZ(-(this.train.loco.roll??0)*.6),this.fov=L(this.fov,f,3,e),Math.abs(c.fov-this.fov)>.05&&(c.fov=this.fov,c.updateProjectionMatrix()),this.zoom>1){if(this.override||(this.zoom=1+(this.zoom-1)*Math.exp(-e*2.4)),this.zoom<1.004)this.zoom=1,c.clearViewOffset();else{let e=innerWidth,t=innerHeight,n=1-1/this.zoom;c.setViewOffset(e,t,e*.46*n,t*.6*n,e/this.zoom,t/this.zoom)}}}heavy=0;night=0;ck=0;acc=0;wt=0;onChuff=()=>{};steam(e,t,n){let r=this.train,i=r.loco,a=i.m,o=u8(),s=Math.random,c=Math.abs(t.v),l=this.puffs,u=(e,t,n)=>o.set(e,t,n).applyMatrix4(a),d=u8(),f=(e,t,n)=>d.set(e,t,n).transformDirection(a),p=this.ptc,m=u8(0,0,-1).transformDirection(a).multiplyScalar(t.v),h=this.inTunnel>.5;if(l.ceil=h?i.m.elements[13]+4.1:-1,this.acc+=e*p,i instanceof ib){let a=Math.floor(t.drv/(Math.PI/2));if(a!==this.ck){this.ck=a;let e=t.reg*R(t.P/9.5);if(this.onChuff(e,a),e>.03)for(let n=0;n<(c<6&&p>.6?2:1)+ +(this.heavy>0);n++){u(0,3.12,-2.62);let r=I(.86,.2,R(t.fresh*.85+(t.bed>.95?.25:0)))*(.85+s()*.15);l.add(o.x+m.x*n*.03,o.y+n*.3,o.z+m.z*n*.03,m.x*.55,4+e*7,m.z*.55,{life:I(2.2,4.4,e)*(h?.5:1),s0:.32,s1:I(1.6,4.4,e)*(h?.5:1)*(this.heavy>0?1.4:1),a:I(.25,.62,e)*(h?.5:1),col:[r,r,r*1.02],drag:1.1,buoy:1})}}for(;this.acc>.1;){if(this.acc-=.1,t.reg<.1||c<.4){u(0,3.12,-2.62);let e=I(.7,.25,t.fresh);l.add(o.x,o.y,o.z,0,1.2,0,{life:2.4,s0:.22,s1:1.4,a:.16,col:[e,e,e]})}if(t.reg>.05&&c<(this.heavy>0?4:2.6)&&s()<.8)for(let e of this.heavy>0?[-1,1]:[s()<.5?-1:1])u(e*.9,.42,-3),f(e,.06,-.3),l.add(o.x,o.y,o.z,d.x*4.5,.3,d.z*4.5,{life:1.5,s0:.14,s1:1.9,a:Math.max(0,.5*(1-c/2.8))+.1,drag:2.6});else s()<.1&&(u((s()<.5?-1:1)*.8,.5,-2.9),l.add(o.x,o.y,o.z,0,.5,0,{life:1,s0:.1,s1:.7,a:.22}));if(this.night>.5&&this.inTunnel<.5)for(let e=s()<.3?3:1;e--;)s()<.5+t.reg*.5&&(u((s()-.5)*.2,3.15,-2.62),l.add(o.x,o.y,o.z,m.x*.6+(s()-.5)*2.4,1.6+s()*2.2+t.reg*4,m.z*.6+(s()-.5)*2.4,{life:1+s()*1.2,s0:.16,s1:.07,a:1.9,col:[1,.24+s()*.2,.03],add:1,buoy:-.5,drag:.8}));t.popping&&(u(0,2.75,.35),l.add(o.x,o.y,o.z,m.x*.7,9,m.z*.7,{life:1.7,s0:.14,s1:2.2,a:.62})),n>.1&&(u(.12,2.66,.98),l.add(o.x,o.y,o.z,m.x*.7,6*n,m.z*.7,{life:.9,s0:.1,s1:1.1,a:.6}))}i.needles[0].rotation.z=2.27-4.54*R(t.P/12),i.needles[1].rotation.z=2.27-4.54*R(1-t.bc[0]),i.reg.rotation.z=I(-.5,.75,t.reg),i.brk.rotation.y=I(-1.1,.7,t.brake),i.water.scale.y=Math.max(.05,t.W),i.fireMat.emissiveIntensity=(1.2+t.bed*4+t.blast*3)*(.85+.15*Math.sin(performance.now()/60)),this.wt=L(this.wt,+(t.fresh>.32),9,e);for(let e of i.door)e.position.x=e.userData.e*this.wt*.17;let g=r.cars[1];g instanceof ab&&g.setCoal(1-R(t.dist/9e3))}else if(i instanceof ub){for(;this.acc>.1;)if(this.acc-=.1,s()<.35+t.reg*.6){o.copy(i.stack).applyMatrix4(a);let e=.3-t.reg*.12;l.add(o.x,o.y,o.z,m.x*.5,2.4+t.reg*4,m.z*.5,{life:1.6,s0:.16,s1:1.7,a:.1+t.reg*.28,col:[e,e,e]})}}else this.acc=0;if(c>.6&&(t.hand>.3||t.slip>.4&&t.reg>.1))for(let e=0;e<2;e++)s()<p&&(u((s()<.5?-1:1)*.44,.05,t.hand>.3?s()<.5?.85:4.4:-1.35+s()*2.2),l.add(o.x,o.y,o.z,m.x*.4+(s()-.5)*2,s()*2.4,m.z*.4+(s()-.5)*2,{life:.35+s()*.3,s0:.06,s1:.02,a:1,col:[1,.5+s()*.3,.16],add:1,buoy:-9,drag:.4}));t.sand&&t.sandLeft>0&&s()<p&&(u((s()<.5?-1:1)*.44,.16,-1.9),l.add(o.x,o.y,o.z,m.x*.6,-.4,m.z*.6,{life:.7,s0:.1,s1:.7,a:.35,col:[.74,.62,.42],buoy:-.6}))}glow(e){for(let t of[this.train,this.opp])for(let n of t.cars){let t=n.mats.glass,r=n.cab.value,i=n instanceof cb;i?r.set(0,3.42,2.45,e*(this.aim>-20?2.1:1.5)):n instanceof ib?r.set(2.35,.74,1.45,e*.32):n instanceof ub&&r.set(.4,.82,2.5,e*.4),t.emissive.set(0xff9a3c),t.emissiveIntensity=i?e*(this.aim>-20?.34:.22):0}let t=e*(1-this.inTunnel)*1.15;x4.uRim.value.setRGB(.62*t,.78*t,t)}aim=-27;lampK=1;lights(e){this.night=e,this.glow(e);let t=this.train.loco,n=Math.max(e,this.inTunnel),r=u8().copy(t.lampAt).applyMatrix4(t.m),i=u8(0,.1,this.aim).applyMatrix4(t.m),a=this.env.rainAmt;this.spot.position.copy(r),this.spot.target.position.copy(i),this.spot.target.updateMatrixWorld(),this.spot.angle=this.aim>-20?.86:.36,this.spot.penumbra=this.aim>-20?1:.7,this.spot.intensity=n>.04?(260+1500*a)*n*this.lampK+420*this.inTunnel:0,this.env.lampRain(r,u8(0,0,-1).transformDirection(t.m),n*(1-this.inTunnel)),this.cone.visible=n>.3;{let e=this.cone.material;e.uniforms.uA.value=(n-.3)*(.05+.2*a+.06*R(this.env.cur.fogD/.005))*(1-.6*this.inTunnel),this.cone.position.copy(r),this.cone.quaternion.setFromRotationMatrix(t.m)}t.lampMat.emissiveIntensity=.4+n*9;let o=u8(0,0,-1).transformDirection(t.m),s=this.cam.position.clone().sub(r).normalize(),c=R(o.dot(s));this.beam.position.copy(r).addScaledVector(o,.25),this.beam.material.opacity=n*(.15+.85*c),this.beam.scale.setScalar(1.2+2.6*c),this.lamps.material.opacity=e*.85,this.lamps.visible=e>.02,this.tr.M.lamp.emissiveIntensity=1.2+e*4,this.town.night(e)}amb=new G;async first(e){this.render(0,!1),await we(),await this.upload(),await this.warm([],e,void 0,!0)}render(e,t=!0){if(t){let e=E4.shift();e&&this.gl.initTexture(e)}let n=this.cam,r=this.env,i=this.camP.structs.find(e=>e.kind===`tunnel`&&this.camS>e.a-14&&this.camS<e.b+14);this.inTunnel=L(this.inTunnel,i&&this.camS>i.a-1&&this.camS<i.b+1?1:0,4,e),r.tunnel=this.inTunnel,n.updateMatrixWorld(),r.update(e,n.position,u8().setFromMatrixPosition(this.train.loco.m)),this.ter.update(n.position);let a=!!i&&this.camS>i.a+26&&this.camS<i.b-26;this.veg.group.visible=!a,this.ter.mesh.visible=!a,a||this.veg.update(n.position),this.tr.update(n.position),this.town.update(n.position,this.tr.range*.75);let o=null,s=420;for(let e of this.tr.tunnels){let t=e.c.distanceTo(n.position);t<s&&(s=t,o=e)}o?(this.ter.u.uP0.value=o.a,this.ter.u.uP1.value=o.b):(this.ter.u.uP0.value=m8,this.ter.u.uP1.value=m8),this.amb.set(r.cur.hor).multiplyScalar(.62*r.cur.envI*(1-.8*this.inTunnel)).lerp(h8.set(r.cur.zen),.25),this.puffs.wind.set(1.1+r.rainAmt*2.4,0,.5+r.rainAmt),this.puffs.update(e,n,this.amb,r.cur.sunI*(1-.9*this.inTunnel)),t&&(this.dirty=!1,this.gl.info.reset(),this.gl.render(this.sc,n),this.stats.calls=this.gl.info.render.calls,this.stats.tris=this.gl.info.render.triangles)}ground(e,t){let n=e.pos(t,{x:0,y:0,z:0}),r=e.at(e.th,t),i=this.hf;return(a,o)=>{let s=(a-n.x)*Math.sin(r)-(o-n.z)*Math.cos(r),c=i.trackDist(a,o);return I(e.at(e.y,t+s)-.17,i.height(a,o),N(1.1,3,c))}}at(e,t,n,r=0,i=0){return u8(0,r,i).applyMatrix4(c6(e,t,n))}},m8=new ma(0,-999,0,0),h8=new G,g8=9.81,_8=class{path;facing=1;q=[];u=[];n=0;cars=[];cf=[];bc=[];roll=[];rv=[];reg=0;brake=0;sand=!1;whistle=0;hand=0;rev=1;injector=!1;P=8;bed=.62;W=.72;fresh=0;sandLeft=1;slip=0;drv=0;drvU=0;handHeat=0;brakeHeat=0;airFail=!1;popping=!1;blast=0;wet=0;drag=0;acc=0;jerk=0;impact=0;over=0;tune={boiler:0,brake:0,sand:0,diesel:!1};derail=!1;lowWater=!1;te=0;dist=0;burn=1;mercy=0;kick=0;bend=null;lim(e,t){let n=he(e.at(e.k,t)),r=this.bend;return r&&r.p===e&&t>r.a&&t<r.b?Math.min(n,r.v):n}onClank=null;pa=0;slackSign=[];setup(e,t,n,r=1){this.cars=e,this.n=e.length,this.path=t,this.facing=r,this.q=[];let i=0;e.forEach((t,a)=>{a&&(i+=(e[a-1].len+t.len)/2+.1),this.q.push(r*n-i)});let a=()=>e.map(()=>0);this.u=a(),this.cf=a(),this.bc=a(),this.roll=a(),this.rv=a(),this.slackSign=a(),this.reg=this.brake=this.hand=this.whistle=0,this.sand=this.injector=!1,this.slip=this.drvU=this.handHeat=this.brakeHeat=0,this.airFail=this.derail=this.lowWater=!1,this.acc=this.jerk=this.over=this.drag=this.pa=0,this.rev=1,this.brake=1,this.bc.fill(1),this.P=8.4,this.bed=.66,this.W=.74,this.fresh=0,this.sandLeft=1}get s(){return this.facing*this.q[0]}get v(){return this.u[0]}S(){return this.q.map(e=>e*this.facing)}get tail(){return this.facing*(this.q[this.n-1]-this.cars[this.n-1].len/2)}flipPath(e){let t=this.path.len,n=this.facing;this.q=this.q.map(e=>-n*(t-e*n)),this.facing=-n,this.path=e}swapPath(e){this.path=e}mu(){return .345-.108*this.wet+(this.sand&&this.sandLeft>0?.14:0)}coal(e=.2){this.bed=Math.min(1.12,this.bed+e),this.fresh=Math.min(1,this.fresh+.5)}step(e){let t=Math.max(1,Math.ceil(e*240)),n=e/t;for(let e=0;e<t;e++)this.sub(n);this.slow(e)}sub(e){let{u:t,q:n,n:r,cars:i,path:a,facing:o}=this,s=this.tune.diesel,c=Array(r),l=Array(r),u=s?1:R(this.P/9.5,0,1.06),d=Math.abs(this.drvU),f=1+this.kick*R(1-d/11)*R(1-this.bc[0]*2),p=(s?56e3:43e3)*f,m=s?7.6:7.4+this.tune.boiler*.8,h=this.reg*u*p*Math.min(1,m/Math.max(d,.1))*(s?1:R(1.08-d*.018,.3,1)),g=i[0].mass*1e3*g8*(s?1:.88),_=this.mu()*g*f,v=h;if(this.slip>.02||h>_){let t=this.sand&&this.sandLeft>0&&h<_*1.04;v=Math.min(h,_*(t?.85:.7)),this.slip=Math.max(0,this.slip+(h-_*.62-(t?_*.62:h<_*.76?_*.4:0))/5200*e),this.slip>9&&(this.slip=9),this.slip<=0&&(this.slip=0)}this.te=v;for(let e=0;e<r;e++){let r=o*n[e],s=i[e].mass*1e3,u=a.at(a.g,r)*o,d=Math.abs(a.at(a.k,r)),f=Math.sign(t[e])||0,p=-s*g8*u;e===0&&(p+=v*this.rev);let m=1-.3*this.wet+(this.sand&&this.sandLeft>0?.22:0),h=this.airFail?0:this.bc[e]*1.12*(1+this.tune.brake*.16)*(1-this.brakeHeat*.45),g=e<2?this.hand*(1.3+.16*this.mercy)*(1-this.handHeat*.82):0,_=s*(g8*(.0042+.26*d)+.0011*t[e]*t[e]+h*m+g*m+(e<3?this.drag:this.drag*.6));Math.abs(t[e])>=.04&&(p-=f*_),c[e]=p,l[e]=_}for(let e=0;e<r-1;e++){let r=(i[e].len+i[e+1].len)/2+.1,a=n[e]-n[e+1]-r,o=.045,s=0,l=t[e]-t[e+1];a>o?s=Math.max(0,(a-o)*24e5+l*52e3):a<-.045&&(s=Math.min(0,(a+o)*24e5+l*52e3));let u=a>o?1:a<-.045?-1:0;u&&u!==this.slackSign[e]&&(Math.abs(l)>.05&&(this.impact=Math.max(this.impact,Math.abs(l)),this.onClank?.(Math.abs(l),e)),this.slackSign[e]=u),this.cf[e]=s,c[e]-=s,c[e+1]+=s}for(let e=0;e<r;e++)if(Math.abs(t[e])<.04){let n=l[e];Math.abs(c[e])<=n?(c[e]=0,t[e]*=.9):c[e]-=Math.sign(c[e])*n}for(let a=0;a<r;a++){let r=t[a];t[a]+=c[a]/(i[a].mass*1e3)*e,r*t[a]<0&&Math.abs(c[a])<i[a].mass*400&&(t[a]=0),n[a]+=t[a]*e}let y=this.rev*this.slip+t[0];this.drvU=y,this.drv+=y/.42*e,this.dist+=t[0]*e}slow(e){let{u:t}=this,n=Math.abs(t[0]);for(let t=0;t<this.n;t++)this.bc[t]=L(this.bc[t],this.brake,(this.brake>this.bc[t]?2.2:1.7)/(1+t*.16),e);let r=Math.abs(this.drvU);this.blast=this.reg*R(r/6+.12);let i=Math.min(1,this.bed)*(.32+.75*this.blast)*(1-.45*this.fresh)*(1+this.tune.boiler*.16)*(this.bed>1.02?.72:1);if(!this.tune.diesel){this.bed=Math.max(.04,this.bed-e*this.burn*(.0034+.0088*this.blast)*(1-this.tune.boiler*.1)),this.fresh=Math.max(0,this.fresh-e*.3);let t=this.reg*(r*.031+.02)*(.45+.55*this.P/10);this.P+=e*(i*.42*R((13-this.P)/4)-t-this.whistle*.05-(this.injector?.11:0)-.012),this.popping=this.popping?this.P>10.6:this.P>11.2,this.popping&&(this.P-=e*.5),this.P=R(this.P,0,12),this.W=R(this.W-e*(t*.016+3e-4)+(this.injector?e*.055:0),0,1),this.lowWater=this.W<.1,this.lowWater&&(this.P-=e*.35)}this.sandLeft=this.sand?Math.max(0,this.sandLeft-e*.0165/(1+this.tune.sand*.8)):Math.min(1,this.sandLeft+e*.003),this.handHeat=R(this.handHeat+e*(this.hand*R(n/14)*.27-(1-this.hand)*.24-.03)),this.brakeHeat=R(this.brakeHeat+e*((this.airFail?0:this.brake*n/14*.035)-.02));let a=(t[0]-this.pa)/Math.max(e,.001);this.pa=t[0];let o=this.acc;this.acc=L(this.acc,a,6,e),this.jerk=Math.abs(this.acc-o)/Math.max(e,.001),this.impact=Math.max(0,this.impact-e*2),this.over=0;for(let n=0;n<this.n;n++){let r=this.facing*this.q[n],i=this.path.at(this.path.k,r)*this.facing,a=this.lim(this.path,r),o=a<he(i)-.01,s=o?Math.sign(i)*(t[n]/a)**2:i*t[n]*t[n]/1.75,c=Math.abs(s);this.over=Math.max(this.over,Math.abs(t[n])/a);let l=Math.sign(s)*(.022*Math.min(c,1)+(c>1.12?Math.min(o?.2:9,(c-1.12)*.34):0));this.rv[n]+=((l-this.roll[n])*14-this.rv[n]*4.2)*e,this.roll[n]+=this.rv[n]*e,Math.abs(this.roll[n])>.36&&(this.derail=!0)}}},v8=(e,t)=>e===be||e===pe&&t<me?[Se,Se.len-t]:e===Ce[5]?[P,P.len-t]:e===Ce[6]?[ye,ye.len-t]:[e,t],y8=[...xe.map(e=>({name:e.name,p:Ce[e.path],s:(e.a+e.b)/2,alt:ge(Ce[e.path].at(Ce[e.path].y,e.stop))})),{name:`避難側線`,p:pe,s:me+70,alt:0}],b8=[[P,2010,2800,`螺旋線`,1],[P,3352,3444,`霧杉隧道`,-1],[ye,0,477,`之字形折返`,1],[Se,1435,1655,`巨檜隧道`,1],[Se,1735,1895,`雲門棧橋`,-1]];function x8(e,t){if(e===pe&&t>me)return`避難側線`;let[n,r]=v8(e,t),i=xe.find(e=>Ce[e.path]===n&&r>e.a-25&&r<e.b+25);if(i)return i.name+`站`;if(n===P&&r>fe-20||n===ye||n===Se&&r<130)return`之字形折返`;let a=b8.find(e=>e[0]===n&&r>e[1]&&r<e[2]);if(a)return a[3];let o=xe.find(e=>Ce[e.path]===n&&e.a>r||n===P&&Ce[e.path]===Se),s=[...xe].reverse().find(e=>Ce[e.path]===n&&e.b<r||n===Se&&Ce[e.path]===P);return o&&s?`${s.name}—${o.name}`:(o??s).name}var S8=class{hf;img=null;pre=new Map;constructor(e){this.hf=e}uv(e,t){let n=e.pos(R(t,0,e.len),{x:0,y:0,z:0});return[-n.z-c,n.x-h]}relief(){return this.img??this.set(le(g(this.hf())))}set(e){let t=document.createElement(`canvas`);return t.width=op,t.height=600,t.getContext(`2d`).putImageData(new ImageData(e,op,600),0,0),this.img=t}line(e,t,n,r,i,a,o,s=5){e.beginPath();for(let c=n;;c=Math.min(r,c+s)){let n=this.uv(t,c);if(e.lineTo(n[0]*i+a,n[1]*i+o),c>=r)break}}cached(e,t,n){let r=Ce.indexOf(e)+`_`+t+`_`+n,i=this.pre.get(r);if(!i){i=new Path2D;for(let r=t;;r=Math.min(n,r+6)){let t=this.uv(e,r);if(i.lineTo(t[0],t[1]),r>=n)break}this.pre.set(r,i)}return i}rails(e,t,n,r,i,a){e.lineJoin=e.lineCap=`round`;let o=[{p:P,a:0,b:P.len},{p:ye,a:0,b:ye.len},{p:Se,a:0,b:Se.len},{p:pe,a:me,b:pe.len}];for(let[s,c,l]of[[`#2b2118`,i,[]],[`#efe3c4`,i*.5,[5*a,5*a]]]){e.strokeStyle=s,e.lineWidth=c,e.setLineDash(l),e.lineCap=l.length?`butt`:`round`;for(let i of o)this.line(e,i.p,i.a,i.b,t,n,r),e.stroke()}e.setLineDash([]),e.lineCap=`round`}trip(e,t,n,r,i,a){t.legs.forEach((o,s)=>{let c=s<t.leg?o.b:s>t.leg?o.a:R(t.p===o.p?t.s:o.a,o.a,o.b);c<o.b&&(this.line(e,o.p,c,o.b,n,r,i),e.strokeStyle=`#5a3208`,e.lineWidth=a*1.55,e.stroke(),e.strokeStyle=`#ffd467`,e.lineWidth=a,e.stroke()),c>o.a&&(this.line(e,o.p,o.a,c,n,r,i),e.strokeStyle=`#4c1206`,e.lineWidth=a*1.55,e.stroke(),e.strokeStyle=`#ee6327`,e.lineWidth=a,e.stroke())})}train(e,t,n,r,i){e.save(),e.translate(t,n),e.fillStyle=`rgba(200,40,20,.24)`,e.beginPath(),e.arc(0,0,i*1.9,0,7),e.fill(),e.rotate(r),e.lineWidth=i*.24,e.strokeStyle=`#fff6df`,e.lineJoin=`round`,e.fillStyle=`#c62f1c`,e.beginPath(),e.moveTo(i*1.35,0),e.lineTo(i*.7,i*.62),e.lineTo(-i*1.15,i*.62),e.lineTo(-i*1.15,-i*.62),e.lineTo(i*.7,-i*.62),e.closePath(),e.stroke(),e.fill(),e.fillStyle=`#1c1a18`,e.beginPath(),e.arc(i*.48,0,i*.27,0,7),e.fill(),e.fillStyle=`#ffd98a`,e.fillRect(-i*.92,-i*.4,i*.55,i*.8),e.restore()}head(e){let t=this.uv(e.p,e.s-6),n=this.uv(e.p,e.s+6);return Math.atan2(n[1]-t[1],n[0]-t[0])}tag(e,t,n,r,i,a={}){e.font=`${a.b??700} ${i}px "Noto Serif TC","PMingLiU",serif`;let o=e.measureText(t).width;a.bg?(e.fillStyle=a.bg,e.beginPath(),e.roundRect(n-o/2-i*.4,r-i*.72,o+i*.8,i*1.44,i*.3),e.fill()):(e.lineWidth=i*.26,e.strokeStyle=`rgba(247,240,218,.86)`,e.lineJoin=`round`,e.textAlign=`center`,e.textBaseline=`middle`,e.strokeText(t,n,r)),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=a.fg??`#2b2118`,e.fillText(t,n,r+i*.04)}mini(e,t,n){let r=e.getContext(`2d`),i=e.width,o=e.height,s=Math.min(2,devicePixelRatio||1),c=i/720,u=this.uv(t.p,t.s),d=o*.42,f=i/2-u[0]*c,p=d-u[1]*c;r.setTransform(1,0,0,1,0,0),r.fillStyle=`#b7bd96`,r.fillRect(0,0,i,o),r.imageSmoothingEnabled=!0,r.drawImage(this.relief(),f,p,l*c,a*c),r.lineJoin=r.lineCap=`round`,r.setTransform(c,0,0,c,f,p);let m=(e,t,n)=>{r.strokeStyle=t,r.lineWidth=n*s/c,r.stroke(e)};for(let[e,t]of[[P,0],[ye,0],[Se,0],[pe,me]]){let n=this.cached(e,t,e.len);m(n,`#2b2118`,4),m(n,`#e6d8b4`,1.7)}t.legs.forEach(e=>{let t=this.cached(e.p,e.a,e.b);m(t,`#5a3208`,5.4),m(t,`#ffd467`,3.4)}),t.legs.forEach((e,n)=>{n<t.leg&&m(this.cached(e.p,e.a,e.b),`#ee6327`,3.4)});{let e=t.legs[t.leg];if(e&&e.p===t.p&&t.s>e.a){let n=new Path2D;for(let r=Math.max(e.a,t.s-1600);;r=Math.min(t.s,r+7)){let e=this.uv(t.p,r);if(n.lineTo(e[0],e[1]),r>=t.s)break}m(n,`#ee6327`,3.4)}}r.setTransform(1,0,0,1,0,0);for(let e of t.haz){let t=this.uv(e.p,e.s),n=t[0]*c+f,a=t[1]*c+p;if(n<0||a<0||n>i||a>o)continue;let l=5*s;r.fillStyle=`#f7cf3c`,r.strokeStyle=`#2b2118`,r.lineWidth=1.2*s,r.beginPath(),r.moveTo(n,a-l),r.lineTo(n+l,a+l*.75),r.lineTo(n-l,a+l*.75),r.closePath(),r.fill(),r.stroke()}let h=!1;for(let e of y8){if(!e.alt&&e.name!==t.next)continue;let n=this.uv(e.p,e.s),a=n[0]*c+f,l=n[1]*c+p,u=e.name===t.next;a<8*s||l<8*s||a>i-8*s||l>o*.82||(u&&(h=!0),r.fillStyle=u?`#c62f1c`:`#fff6df`,r.strokeStyle=`#2b2118`,r.lineWidth=1.6*s,r.beginPath(),r.arc(a,l,4.4*s,0,7),r.fill(),r.stroke(),this.tag(r,e.name,R(a,16*s,i-16*s),l>o*.5?l-11*s:l+11*s,11.5*s))}if(!h){let e=y8.find(e=>e.name===t.next);if(e){let t=this.uv(e.p,e.s),a=Math.atan2(t[1]-u[1],t[0]-u[0]),o=Math.min((i/2-9*s)/Math.max(.01,Math.abs(Math.cos(a))),(d-9*s)/Math.max(.01,Math.abs(Math.sin(a))));r.save(),r.translate(i/2+Math.cos(a)*o,d+Math.sin(a)*o),r.rotate(a),r.fillStyle=`#c62f1c`,r.strokeStyle=`#fff6df`,r.lineWidth=1.4*s,r.globalAlpha=.75+.25*Math.sin(n*5),r.beginPath(),r.moveTo(7*s,0),r.lineTo(-4*s,5.5*s),r.lineTo(-4*s,-5.5*s),r.closePath(),r.fill(),r.stroke(),r.restore()}}this.train(r,i/2,d,this.head(t),7*s),r.fillStyle=`rgba(20,28,22,.82)`,r.fillRect(0,o-19*s,i,19*s),r.font=`700 ${12*s}px "Noto Serif TC","PMingLiU",serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=`#ffe9c0`,r.fillText(x8(t.p,t.s),i/2,o-9*s);{let e=i-12*s,t=o-10.5*s;r.strokeStyle=`#ffd98a`,r.lineWidth=1.7*s,r.beginPath(),r.arc(e,t,4*s,0,7),r.moveTo(e+3*s,t+3*s),r.lineTo(e+6.4*s,t+6.4*s),r.moveTo(e-2*s,t),r.lineTo(e+2*s,t),r.moveTo(e,t-2*s),r.lineTo(e,t+2*s),r.stroke()}}big(e,t,n,r,i,o=[]){let s=e.getContext(`2d`),c=e.width,u=e.height,d=Math.min(2,devicePixelRatio||1),f=Math.max(c/l,u/a),p=this.uv(t.p,t.s),m=I(f,c/1500,n),h=[l/2,1200],g=R(I(h[0],p[0],n)-r[0],c/2/m,l-c/2/m),_=R(I(h[1],p[1],n)-r[1],u/2/m,a-u/2/m),v=c/2-g*m,y=u/2-_*m;s.setTransform(1,0,0,1,0,0),s.imageSmoothingEnabled=!0,s.imageSmoothingQuality=`high`,s.drawImage(this.relief(),v,y,l*m,a*m);let b=I(5,8,n)*d;this.rails(s,m,v,y,b,d),this.trip(s,t,m,v,y,b*.8);let x=I(12.5,15,n)*d,S=o.map(e=>e.map(e=>e*d)),C=(e,t,n,r)=>!S.some(i=>Math.abs(i[0]-e)<(i[2]+n)/2&&Math.abs(i[1]-t)<(i[3]+r)/2),w=(e,t,n,r,i,a)=>{s.font=`700 ${r}px "Noto Serif TC",serif`;let o=s.measureText(e).width+r*.9,l=r*1.5;for(let[f,p]of[[0,a],[0,-a],[o/2+r,0],[-o/2-r,0],[o/2,a],[-o/2,a],[o/2,-a],[-o/2,-a],[0,a*1.9],[0,-a*1.9]]){let m=t+f,h=n+p;if(!(m-o/2<4*d||m+o/2>c-4*d||h<l||h>u-l*.6||!C(m,h,o,l))){S.push([m,h,o,l]),Math.hypot(f,p)>a*1.2&&(s.strokeStyle=`rgba(43,33,24,.7)`,s.lineWidth=1.2*d,s.beginPath(),s.moveTo(t,n),s.lineTo(m,h),s.stroke()),this.tag(s,e,m,h,r,i);return}}},T=[p[0]*m+v,p[1]*m+y];S.push([T[0],T[1],34*d,30*d]);let E=y8.filter(e=>e.alt||e.name===t.next).map(e=>{let t=this.uv(e.p,e.s);return{s:e,u:t[0]*m+v,v:t[1]*m+y}});for(let e of E)S.push([e.u,e.v,16*d,16*d]);for(let e of t.haz){let t=this.uv(e.p,e.s),n=t[0]*m+v,r=t[1]*m+y,i=7*d;s.fillStyle=`#f7cf3c`,s.strokeStyle=`#2b2118`,s.lineWidth=1.5*d,s.beginPath(),s.moveTo(n,r-i),s.lineTo(n+i,r+i*.75),s.lineTo(n-i,r+i*.75),s.closePath(),s.fill(),s.stroke()}w(`你在這裡`,T[0],T[1],x*1.12,{bg:`#c62f1c`,fg:`#fff6df`},-27*d);for(let e of E){let n=e.s.name===t.next;n&&(s.strokeStyle=`#c62f1c`,s.lineWidth=2.4*d,s.globalAlpha=1-i%1.4/1.4,s.beginPath(),s.arc(e.u,e.v,(8+13*(i%1.4/1.4))*d,0,7),s.stroke(),s.globalAlpha=1),s.fillStyle=n?`#c62f1c`:`#fff6df`,s.strokeStyle=`#2b2118`,s.lineWidth=2.2*d,s.beginPath(),s.arc(e.u,e.v,6.5*d,0,7),s.fill(),s.stroke(),e.u>0&&e.u<c&&e.v>0&&e.v<u&&w(`${e.s.name}`,e.u,e.v,x,n?{bg:`#fff1cf`,fg:`#a3210f`}:{bg:`rgba(255,248,228,.9)`},20*d)}if(n>.5)for(let[e,t,n,r,i]of b8){let a=this.uv(e,(t+n)/2),o=a[0]*m+v,s=a[1]*m+y;o>0&&o<c&&s>0&&s<u&&w(r,o,s,x*.92,{fg:`#4a3a22`},17*d*i)}this.train(s,T[0],T[1],this.head(t),I(10,13,n)*d);let D=c-34*d,O=96*d;return s.save(),s.translate(D,O),s.fillStyle=`#2b2118`,s.beginPath(),s.moveTo(17*d,0),s.lineTo(-9*d,9*d),s.lineTo(-3*d,0),s.lineTo(-9*d,-9*d),s.closePath(),s.fill(),s.restore(),this.tag(s,`北`,D-20*d,O,14*d),1/m}},C8=class{mesh;b={};rest={};constructor(e,t,n){let r=n.map(e=>{let t=new sd;return t.name=e.n,t});n.forEach((e,t)=>{let i=e.p>=0?n[e.p].at:[0,0,0];r[t].position.set(e.at[0]-i[0],e.at[1]-i[1],e.at[2]-i[2]),e.p>=0&&r[e.p].add(r[t]),this.b[e.n]=r[t],this.rest[e.n]=new U(...e.at)}),this.mesh=new od(e,t),this.mesh.add(r[0]),this.mesh.bind(new dd(r)),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}};function w8(e,t,n,r,i,a,o,s,c,l){let u=Math.min(Math.hypot(i,a),n+r-.001),d=Math.atan2(a,-i)+o*Math.acos(R((n*n+u*u-r*r)/(2*n*u),-1,1)),f=-Math.cos(d)*n,p=Math.sin(d)*n,m=Math.atan2(a-p,-(i-f));e.rotation.x=-(d-c)-s,t.rotation.x=-(m-l)+(d-c)}var T8=new Map;function E8(e,t){if(T8.has(e))return;let n=new el,r=(e,t,r)=>n.setAttribute(e,new dc(t,r));r(`position`,t.p,3),r(`normal`,t.n,3),r(`uv`,t.u,2),r(`color`,t.c,3),r(`skinIndex`,t.si,4),r(`skinWeight`,t.sw,4),n.setIndex(new dc(t.i,1)),T8.set(e,{g:n,d:t.d,m:e[0]===`h`?a3({rough:.85,vc:!0,dirt:.02,rust:0,n:.35,env:.7}):a3({rough:.82,vc:!0,dirt:.02,rust:0,n:.5,env:.7})})}var ex=e=>T8.has(e),tx=e=>{let t=nx(e);return new C8(t.g,t.m,t.d).mesh},nx=e=>(T8.has(e)||E8(e,iu(e)),T8.get(e)),rx=class{kind;height;rig;g=new So;s;state=`graze`;t=Math.random()*9;ph=Math.random();v=0;dir=0;wantDir=0;delay=0;x=0;z=0;hd=1;seed=Math.random()*9;pace=0;constructor(e,t){this.kind=e,this.height=t,this.s=e===`deer`?u:e===`buffalo`?m:p;let n=nx(e);this.rig=new C8(n.g,n.m,n.d),this.g.add(this.rig.mesh),this.g.scale.setScalar(.9+Math.random()*.2)}scare(e,t){this.state===`graze`&&(this.state=`alert`,this.delay=t,this.wantDir=e)}update(e){let{s:t,rig:n}=this,r=n.b,i=t.H;this.t+=e,this.state===`alert`&&(this.delay-=e,this.delay<0&&(this.state=`run`));let a=this.state===`run`,o=a?this.pace||(this.kind===`deer`?7.5:5.5):0;if(this.v=L(this.v,o,2.6,e),a){let t=this.wantDir-this.dir;t=Math.atan2(Math.sin(t),Math.cos(t)),this.dir+=R(t,-3.2*e,3.2*e)}this.x+=Math.sin(this.dir)*this.v*e,this.z-=Math.cos(this.dir)*this.v*e;let s=this.g.scale.x,c=this.height(this.x,this.z),l=this.height(this.x+Math.sin(this.dir)*.5,this.z-Math.cos(this.dir)*.5),u=N(2.5,5.5,this.v),d=I(.72,.44,N(1,7,this.v)),f=I(.62,.36,u);this.ph=(this.ph+e/d)%1;let p=this.v*d*f/s,m=N(.05,.6,this.v),h=u*(.09*i*(1-Math.cos((this.ph+.1)*6.283))-.02),g=u*.1*Math.sin(this.ph*6.283)-Math.atan2(l-c,.5)*.8;this.g.position.set(this.x,c,this.z),this.g.rotation.y=-this.dir;let _=i*.86+h+Math.sin(this.t*1.7)*.004;r.root.position.y=_,r.root.rotation.x=g,this.hd=L(this.hd,+(this.state===`graze`),this.state===`graze`?1.2:7,e);let v=this.state===`graze`?0:Math.sin(this.t*.9)*.25*(1-m),y=this.hd*(.88+.12*Math.sin(this.t*.7+this.seed));r.neck.rotation.set(-(this.kind===`buffalo`?.85:1.75)*y+.1*m*Math.sin(this.ph*6.283),v,0,`YXZ`),r.head.rotation.set(.55*y+Math.sin(this.t*5.1)*.04*y-.1*m,v*.6,0,`YXZ`),r.tail.rotation.z=Math.sin(this.t*3+this.seed)*.25,r.tail.rotation.x=m*1.2;let b={fL:I(0,0,u),fR:I(.5,.12,u),hL:I(.5,.5,u),hR:I(0,.6,u)};for(let e of[`L`,`R`])for(let a of[`f`,`h`]){let o=n.rest[a+`1`+e],s=n.rest[a+`2`+e],c={y:.025,z:a===`f`?-t.L/2+.03:t.L/2+.06},l=(this.ph+b[a+e])%1,d=0,h=0;if(l<f)d=I(-p/2,p/2,l/f);else{let e=(l-f)/(1-f);d=I(p/2,-p/2,e*e*(3-2*e)),h=Math.sin(e*Math.PI)*(.07+.16*u)*i*m}let v=Math.cos(g),y=Math.sin(g),x=_+(o.y-i*.86)*v-o.z*y,S=o.z*v+(o.y-i*.86)*y,C=Math.hypot(s.y-o.y,s.z-o.z),w=Math.hypot(c.y-s.y,c.z-s.z);w8(r[a+`1`+e],r[a+`2`+e],C,w,c.y+h-x,c.z+d*m-S,a===`f`?-1:1,g,Math.atan2(s.z-o.z,-(s.y-o.y)),Math.atan2(c.z-s.z,-(c.y-s.y)))}}},ix=class{rig;g=new So;t=Math.random()*9;ph=0;v=0;dir=0;wave=0;wantWave=0;path=[];done=!1;flag;mode=`stand`;carry=null;work=null;ride=null;constructor(e){let t=nx(`h`+e%s.length);this.rig=new C8(t.g,t.m,t.d),this.g.add(this.rig.mesh),this.g.scale.setScalar(.92+e*37%10*.012)}go(e){this.path=e,this.mode=`walk`,this.done=!1}hold(e){this.carry&&this.rig.b.chest.remove(this.carry),this.carry=e,e&&(e.position.set(0,-.06,-.36),this.rig.b.chest.add(e))}update(e){this.t+=e;let t=this.rig.b,n=this.g.position,r=this.dir;if(this.path.length){let t=this.path[0],i=t.x-n.x,a=t.z-n.z;Math.hypot(i,a)<.12?(this.path.shift(),this.path.length||(this.done=!0,this.mode=`stand`)):(r=Math.atan2(i,-a),n.y=L(n.y,t.y,5,e))}let i=r-this.dir;i=Math.atan2(Math.sin(i),Math.cos(i)),this.dir+=R(i,-5*e,5*e),this.v=L(this.v,this.path.length?1.25*(Math.abs(i)<1?1:.2):0,6,e),this.path.length&&(n.x+=Math.sin(this.dir)*this.v*e,n.z-=Math.cos(this.dir)*this.v*e),this.g.rotation.y=-this.dir;let a=N(.05,.5,this.v),o=this.v*1.02*.6;this.ph=(this.ph+e/1.02)%1;let s=Math.sin(this.t*1.5)*.006,c=Math.sin(this.t*.55)*.02*(1-a),l=.92-.018*a+.014*a*Math.cos(this.ph*12.566);t.hips.position.set(c*.6,l,0),t.chest.rotation.set(-.04*a+s,Math.sin(this.ph*6.283)*.12*a,-c*.5),t.head.rotation.set(0,Math.sin(this.t*.37+this.ph)*.3*(1-a),0),this.wave=L(this.wave,this.wantWave,5,e);for(let[e,n]of[[`L`,0],[`R`,.5]]){let r=(this.ph+n)%1,i=0,s=0;if(r<.6)i=I(-o/2,o/2,r/.6);else{let e=(r-.6)/.4;i=I(o/2,-o/2,e*e*(3-2*e)),s=Math.sin(e*Math.PI)*.09}w8(t[`l1`+e],t[`l2`+e],.4,.4,.075+s*a-(l-.04),.01+i*a,-1,0,0,0);let c=Math.sin((this.ph+n)*6.283)*.45*a;t[`a1`+e].rotation.set(-c,0,e===`L`?-.06:.06),t[`a2`+e].rotation.set(.12+.25*a,0,0)}if(this.carry)for(let e of[`L`,`R`])t[`a1`+e].rotation.set(.62,0,e===`L`?.1:-.1),t[`a2`+e].rotation.set(.75,0,e===`L`?.25:-.25);if(this.work!==null){let e=this.work;t.chest.rotation.x=-.34-.1*e;for(let n of[`L`,`R`])t[`a1`+n].rotation.set(1.05+.32*e,0,n===`L`?.16:-.16),t[`a2`+n].rotation.set(.55-.38*e,0,n===`L`?.2:-.2)}if(this.ride!==null){t.hips.position.set(0,1,.16),t.chest.rotation.set(-.42,0,Math.sin(this.ride)*.03),t.head.rotation.x=.3;for(let[e,n]of[[`L`,0],[`R`,Math.PI]])w8(t[`l1`+e],t[`l2`+e],.4,.4,.34+Math.sin(this.ride+n)*.15-.96,-.16+Math.cos(this.ride+n)*.15,-1,0,0,0),t[`a1`+e].rotation.set(1.28,0,e===`L`?.03:-.03),t[`a2`+e].rotation.set(.24,0,0)}if(this.wave>.01){let e=this.wave;t.a1R.rotation.z=I(t.a1R.rotation.z,2.55+Math.sin(this.t*7)*.12,e),t.a1R.rotation.x*=1-e,t.a2R.rotation.set(I(t.a2R.rotation.x,0,e),0,(.3+Math.sin(this.t*7)*.4)*e)}}},ax=[[212,-4.8,3],[330,4.8,2],[585,-4.7,3],[930,4.8,3],[1330,-4.8,2]],ox=[[262,-13,2],[486,14,3],[1010,-14,3],[1240,13,2]],sx=[646,688],cx=7.2,lx=class{w;spots=[];on=!1;bike=null;way;n=0;constructor(e){this.w=e;let t=(t,n)=>{let r=e.at(P,t,n);return r.y=e.hf.height(r.x,r.z),r},n=(e,n,r)=>this.spots.push({c:t(e,n),g:[],kids:[],cows:[],on:!1,joy:0,done:!1,make:r});ax.forEach(([e,r,i],a)=>n(e,r,n=>{let o=ce(e);for(let s=0;s<i;s++){let i=new ix((a+s)%3),c=t(e+s*1.15+o()*.5,r+(o()-.5)*1.1),l=.6+o()*.16;i.g.scale.setScalar(l),i.rig.b.head.scale.setScalar(1.32),i.g.position.copy(c),n.kids.push({p:i,y:c.y,ph:o()*6}),n.g.push(i.g)}})),ox.forEach(([r,i,a])=>n(r,i,n=>{let o=ce(r),s=(t,n)=>e.hf.height(t,n);for(let e=0;e<a;e++){let c=new rx(`buffalo`,s),l=t(r+e*4.2+o()*2,i+Math.sign(i)*o()*5);if(c.x=l.x,c.z=l.z,c.dir=o()*6.28,c.t=o()*9,e===a-1&&c.g.scale.setScalar(.62),n.cows.push(c),n.g.push(c.g),e===0){let e=tx(`egret`);e.position.set(0,1.42,.12),e.rotation.y=.6,c.g.add(e)}}}))}path(){if(this.way)return;let e=new o6,t=this.w,n=e.buf(`plaster`),r=new U,i=-1;for(let e=520;e<=742;e+=2){let a=n.p.length/3;for(let i of[-.75,.75])r.copy(t.at(P,e,cx+i)),r.y=this.y(e)+.05,n.p.push(r.x,r.y,r.z),n.n.push(0,1,0),n.u.push(i,e*.3),n.c.push(.3,.24,.17);i>=0&&!(e>sx[0]+2&&e<=sx[1])&&n.i.push(i,i+1,a,i+1,a+1,a),i=a}for(let n=sx[0];n<sx[1];n+=1){let r=t.at(P,n,cx),i=this.y(n);e.at(r.x,i,r.z,()=>{let a=.8+n*37%10*.03;e.tint(.62*a,.46*a,.32*a);for(let t of[0,.5])e.box(`wood`,0,0,t,1.9,.07,.44,0);e.tint(.42,.3,.21);for(let t of[-.92,.92])e.box(`wood`,t,.95,.25,.07,.07,1.04,0),e.box(`wood`,t,.55,.25,.05,.06,1.04,0),(n-sx[0])%2==0&&e.box(`wood`,t,.45,0,.08,1.02,.08,0),e.box(`timber`,t*.8,-.16,.25,.16,.24,1.04,0);if((n-sx[0])%7==3){let n=i-t.hf.height(r.x,r.z)+.6;for(let t of[-.75,.75])e.box(`timber`,t,-n/2-.2,0,.2,n,.2,0)}},-P.at(P.th,n))}this.way=e.build(t.tr.M),this.way.visible=!1,t.sc.add(this.way)}y(e){let t=e=>{let t=this.w.at(P,e,cx);return this.w.hf.height(t.x,t.z)};return e<sx[0]||e>sx[1]?t(e):I(t(sx[0]),t(sx[1]),(e-sx[0])/(sx[1]-sx[0]))+Math.sin((e-sx[0])/(sx[1]-sx[0])*Math.PI)*.5}rider(){if(this.bike)return;let e=new o6,t=(e,t)=>new dh(e,t,6,26).rotateY(Math.PI/2),n=this.w.tr.M,r=new o6;r.tint(.05),r.add(`iron`,t(.335,.02)),r.tint(.6),r.add(`iron`,t(.315,.008)),r.cylX(`iron`,0,0,0,.03,.1,8);for(let e=0;e<8;e++){let t=e/8*Math.PI*2;r.beam(`iron`,new U(0,0,0),new U(0,Math.sin(t)*.31,Math.cos(t)*.31),.005,.005)}e.tint(.1,.24,.16);for(let t of[[[0,.34,-.02],[0,.82,.12]],[[0,.78,.1],[0,.86,-.42]],[[0,.34,-.02],[0,.78,-.42]],[[0,.34,-.02],[0,.335,.5]],[[0,.76,.1],[0,.335,.5]],[[0,.98,-.4],[0,.335,-.58]]])e.pipe(`paint`,t,.018,6,!1);e.tint(.06),e.box(`paint`,0,.92,.15,.15,.06,.26,.02),e.cylY(`iron`,0,.86,.13,.013,.12,6),e.tint(.5),e.pipe(`iron`,[[-.27,1.03,-.3],[-.1,1.05,-.4],[.1,1.05,-.4],[.27,1.03,-.3]],.012,6),e.tint(.55,.4,.24),e.box(`wood`,0,.74,.52,.32,.2,.36,.02),e.tint(.3),e.box(`iron`,0,.63,.5,.14,.015,.42,0);let i=new So,a=e.build(n),o=r.build(n),s=o.clone();o.position.set(0,.335,-.58),s.position.set(0,.335,.5);let c=new ix(3);c.g.scale.setScalar(1),c.ride=0,i.add(a,o,s,c.g),i.visible=!1,this.w.sc.add(i),this.bike={g:i,w:[o,s],p:c,s:0,v:0,on:!1}}set(e){this.clear(),this.on=e;for(let e of this.spots)e.done=!1,e.joy=0;e&&(this.path(),this.rider()),this.way&&(this.way.visible=!0),this.bike&&(this.bike.on=!1,this.bike.g.visible=!1,this.bike.s=0)}clear(){for(let e of this.spots)this.drop(e);this.on=!1,this.bike&&(this.bike.g.visible=!1)}drop(e){if(e.on){e.on=!1;for(let t of e.g)this.w.sc.remove(t),t.traverse(e=>{e.isSkinnedMesh&&e.skeleton.dispose()});e.g=[],e.kids=[],e.cows=[]}}sample(){return[new rx(`buffalo`,()=>0).g,tx(`egret`)]}update(e,t,n,r,i){if(!this.on)return;let a=this.w.train.loco.m.elements,o=a[12],s=a[14],c=!0;this.n++;let l=(e,t)=>{e.userData.sh!==t&&(e.userData.sh=t,e.traverse(e=>{e.castShadow=t}))};for(let n of this.spots){let r=Math.hypot(n.c.x-o,n.c.z-s);if(!n.on){if(r<135&&c&&ex(`buffalo`)){c=!1,n.on=!0,n.make(n);for(let e of n.g)this.w.sc.add(e),e.traverse(e=>{e.isSkinnedMesh&&(e.computeBoundingSphere(),e.boundingSphere.radius*=1.5,e.frustumCulled=!0)})}continue}if(r>170){this.drop(n);continue}t>.3&&r<110&&!n.done&&n.kids.length&&(n.done=!0,n.joy=5,i()),n.joy=Math.max(0,n.joy-e);for(let e of n.g)l(e,r<42);let a=r>90?3:1;if((this.n+this.spots.indexOf(n))%a)continue;let u=e*a;for(let e of n.kids){let t=e.p.g,i=Math.atan2(o-t.position.x,-(s-t.position.z))-e.p.dir;e.p.dir+=R(Math.atan2(Math.sin(i),Math.cos(i)),-3*u,3*u),e.p.wantWave=+(r<95);let a=n.joy>0?1:r<45?.45:0;e.ph+=u*7.5,t.position.y=L(t.position.y,e.y+Math.max(0,Math.sin(e.ph))*.2*a,18,u),e.p.update(u)}for(let e of n.cows)e.update(u)}let u=this.bike;if(!u||(r&&!u.on&&u.s===0&&n>500&&n<590&&(u.on=!0,u.s=n+98,u.v=4),!u.on))return;if(u.v=L(u.v,u.s>728?0:4.3,1.2,e),u.s+=u.v*e,Math.abs(u.s-n)>260){u.on=!1,u.g.visible=!1;return}u.g.visible=!0;let d=this.w.at(P,u.s,cx);u.g.position.set(d.x,this.y(u.s)+.06,d.z);let f=this.y(u.s+.5),p=this.y(u.s-.5);u.g.rotation.set(Math.atan2(f-p,1),-P.at(P.th,u.s),0,`YXZ`);for(let t of u.w)t.rotation.x-=u.v/.335*e;u.p.ride=(u.p.ride??0)-u.v/.335*.42*e,u.p.wantWave=+(Math.abs(u.s-n)<16),u.p.update(e)}},ux={t_brk:[`shui`,`先放煞車喔，右邊的桿子拉到底。`],t_reg:[`shui`,`左邊是汽門，慢慢往上推，老樟就會動了啦。`],t_go:[`shui`,`動了動了！有聽到齁，它在喘氣呢。`],t_coal:[`shui`,`火變小了，鏟幾把煤下去。`],t_water:[`shui`,`水位太低了，按住加水。`],t_stop:[`shui`,`快到站了喔，汽門收起來，煞車輕輕拉，對準紅牌子。`],cross:[`lan`,`前面就是平交道，麻煩鳴笛喔。`],cross_ok:[`shui`,`嗯，這聲笛很漂亮。`],cross_no:[`shui`,`過平交道要鳴笛啦，要記得喔。`],cow:[`shui`,`牛站在鐵軌上了，拉汽笛請牠們走開。`],goat:[`shui`,`山羊跑到鐵軌上了，鳴笛請牠們讓一讓。`],deer:[`shui`,`前面有水鹿！鳴笛，開慢一點。`],anim_ok:[`shui`,`走了走了，大家都平安。`],anim_near:[`shui`,`好險喔！下次早一點鳴笛。`],fast:[`shui`,`彎道開太快了，車廂會翻掉啦！`],back:[`shui`,`倒退了！先拉煞車，再補汽門。`],slip:[`shui`,`輪子空轉了！汽門收一點，撒砂。`],leaf:[`shui`,`落葉又濕又滑，撒一點砂再上去。`],stall:[`shui`,`汽壓不夠，煞車先拉住，多鏟一點煤。`],fog:[`shui`,`起霧了，看不遠，慢慢開就好。`],sig:[`lan`,`前面的號誌停電了，先停車，再鳴笛叫看柵員。`],sig_ok:[`lan`,`有看到綠旗嗎？可以慢慢通過了喔。`],meet:[`lan`,`下山的車在霧杉等你會車，麻煩準時進站喔。`],meet_ok:[`shui`,`柴油車過來了，跟它揮個手。`],meet_late:[`lan`,`下山的車等你好久了喔。`],m3:[`lan`,`雲頂診所在等這批藥，路上小心喔。`],storm:[`shui`,`鐵軌又濕又滑，汽門不要推到底。`],sw1:[`shui`,`整台車開過轉轍器再停，我下去扳道。`],sw1_ok:[`shui`,`扳好了！換向桿推到後退，倒著爬上去。`],sw2_ok:[`shui`,`再換一次方向，往前開。`],rock:[`shui`,`有落石！快煞車！`],rock_push:[`shui`,`用排障器慢慢推，不要超過時速十二。`],rock_ok:[`shui`,`通了！繼續走。`],sun:[`he`,`哇，阿公你看！雲在我們腳底下欸！`],med_ok:[`lan`,`藥送到了，司機先生，謝謝你喔。`],m4:[`shui`,`下山不用汽門，靠煞車就好，速度壓在三十以下。`],burst:[`shui`,`煞車管爆了！快拉手煞車，拉一下，放一下！`],heat:[`shui`,`煞車太燙了，放開讓它涼一下。`],spur:[`shui`,`前面有避難側線，快鳴笛，叫扳道員！`],spur_ok:[`lan`,`有聽到！側線扳好了，抓緊喔！`],saved:[`shui`,`停住了……整車的人都是你救的。`],tree:[`lan`,`前面有樹倒在鐵軌上，慢慢靠過去喔。`],tree_near:[`shui`,`再靠近一點，停在樹前面。`],saw:[`shui`,`來，左右拉鋸子，我們一人一邊。`],tree_ok:[`shui`,`通了！這棵樹有夠硬的。`],clear_ok:[`lan`,`山線搶通了，今天晚上大家都回得了家。`],bag:[`shui`,`前面有郵袋，快到的時候把鐵臂伸出去。`],bag_no:[`shui`,`沒關係啦，抓好時間再來一次。`],mail_ok:[`lan`,`信都送到了，好多人在等喔。`],log_no:[`shui`,`木頭滾下去了！彎道開慢一點啦。`],log_ok:[`lan`,`這批檜木好漂亮，要拿來蓋新車站。`],swd_ok:[`shui`,`扳好了！換向桿推到後退，慢慢倒下去。`],d_mail:[`lan`,`郵便快車不停站，沿路幫忙把郵袋接上來喔。`],d_flat:[`lan`,`早安，今天平地線要停兩站接客人。`],d_back:[`lan`,`回程慢慢開就好，大家都累了。`],d_night:[`lan`,`最後一班車了，平交道要看清楚喔。`],d_climb:[`lan`,`今天上山，會在霧杉站會車喔。`],d_down:[`shui`,`這段下坡很長，煞車拉一下、放一下。`],d_lamp:[`shui`,`你看，滿天都是星星。`],d_log:[`shui`,`後面拖三台檜木，很重喔，早一點煞車。`],d_peak:[`lan`,`今天雲海很漂亮，客人都等著看喔。`],d_clear:[`lan`,`昨天晚上雨下很大，山上倒了好幾棵樹，麻煩你們了。`],over:[`shui`,`開過頭了啦，換向桿往後，退一點點。`],short:[`shui`,`還差一點，再往前開。`],go:[`lan`,`客人都上車了，可以開車囉。`],buffer:[`shui`,`前面是止衝檔，停！`]},dx={cross:`鳴笛`,cow:`鳴笛`,goat:`鳴笛`,deer:`鳴笛`,fast:`太快了`,back:`倒退了`,slip:`撒砂`,leaf:`撒砂`,stall:`汽壓不夠`,sig:`停車，鳴笛`,sig_ok:`放行`,m3:`把藥送到雲頂`,sw1:`開過去再停`,sw1_ok:`倒車`,sw2_ok:`往前`,swd_ok:`倒車`,rock:`落石！`,rock_push:`慢慢推開`,burst:`拉一下，放一下`,heat:`放開，太燙了`,spur:`鳴笛！`,spur_ok:`抓緊！`,tree:`有倒木`,tree_near:`再靠近`,log_no:`慢一點`,over:`退一點`,short:`再往前`,buffer:`停！`},fx=new Set([]),px={green:[.022,.085,.058],navy:[.018,.045,.15],red:[.27,.022,.016],plum:[.1,.022,.062],cream:[.62,.5,.3],night:[.016,.017,.021]},mx={three:[392,493.9,587.3,784],low:[261.6,329.6,392,523.3],twin:[523.3,659.3,784,1046.5],old:[349.2,415.3,523.3,698.5]},hx=e=>Object.values(e.days).reduce((e,t)=>e+t.filter(e=>e>0).length,0),gx=e=>Object.values(e.town).reduce((e,t)=>e+ae(t),0),_x=e=>t=>t.got.includes(e),vx=e=>t=>hx(t)>=e,yx=e=>t=>gx(t)>=e,bx=[{id:`green`,kind:`paint`,name:`林務綠`,ok:()=>!0},{id:`navy`,kind:`paint`,name:`海軍藍`,ok:vx(3),need:[`stamp`,3]},{id:`red`,kind:`paint`,name:`朱砂紅`,ok:vx(9),need:[`stamp`,9]},{id:`cream`,kind:`paint`,name:`米麩黃`,ok:yx(8),need:[`town`,8]},{id:`plum`,kind:`paint`,name:`梅子紫`,ok:vx(21),need:[`stamp`,21]},{id:`night`,kind:`paint`,name:`夜行黑`,ok:vx(45),need:[`stamp`,45]},{id:`three`,kind:`horn`,name:`三音汽笛`,ok:()=>!0},{id:`low`,kind:`horn`,name:`低音汽笛`,ok:vx(6),need:[`stamp`,6]},{id:`old`,kind:`horn`,name:`老調汽笛`,ok:yx(5),need:[`town`,5]},{id:`twin`,kind:`horn`,name:`高音汽笛`,ok:yx(14),need:[`town`,14]},{id:`coach`,kind:`car`,name:`檜木客車`,ok:()=>!0,show:`coach`},{id:`med`,kind:`car`,name:`醫藥急件車`,ok:e=>!!e.stars.m3,show:`med`,need:[`map`]},{id:`mail`,kind:`car`,name:`郵便車`,ok:_x(`mail`),show:`mail`,need:[`day`]},{id:`log`,kind:`car`,name:`運木車`,ok:_x(`log`),show:`log1`,need:[`day`]},{id:`clear`,kind:`car`,name:`除障車`,ok:_x(`clear`),show:`work`,need:[`day`]},{id:`view`,kind:`car`,name:`雲海觀景車`,ok:e=>e.up.view>0,show:`view`,need:[`tools`]},{id:`diesel`,kind:`car`,name:`山嵐號`,ok:e=>e.up.diesel>0,show:`diesel`,need:[`tools`]}],xx=e=>bx.filter(t=>t.ok(e)).map(e=>e.id),Sx=(e=0,t=0,n=0)=>new U(e,t,n),Cx=3.6,wx={derail:[`出軌了`,[`brake`]],rock:[`撞上落石`,[`brake`]],signal:[`闖了紅燈`,[`brake`,`horn`]],back:[`一路倒退`,[`coal`]],buffer:[`撞上擋車器`,[`brake`]],runaway:[`衝過側線`,[`horn`]],missed:[`過站不停`,[`brake`]],tree:[`撞上倒木`,[`brake`]],cargo:[`木頭滾光了`,[`brake`]]},Tx={loco:[180,320,520],coach:[150,260,420],boiler:[240,420],brake:[220,380],sand:[160,280],view:[600],diesel:[900]},Ex={boiler:[-.45,1.75,-1.1,4.6],brake:[-.75,.55,-.3,4.4],sand:[0,2.36,-1.62,4.2]},e5={boiler:[`steam`,.16],brake:[`brake`,.16],sand:[`sand`,.8],view:[`coin`,.15]},t5=[.72,.5,.26,.05],n5={cord:`m1`,gau:`m1`,mini:`m1`,cam:`m1`,coal:`m2`,sand:`m3`,water:`m4`},r5={coal:[`m1`],sand:[`m1`,`m2`],water:[`m1`,`m2`,`m3`]},i5={loco:[0,1.7,-2.4,0,1.7,1,2.6],coach:[0,1.7,-2.6,0,1.7,2.6,2.7],view:[0,1.7,-2.6,0,1.7,2.6,2.7],diesel:[0,1.7,-2.4,0,1.7,2.4,2.6],boiler:[0,1.75,-2.8,0,1.75,.8,.95],brake:[0,.42,-2.2,0,.42,1.8,1],sand:[0,2.3,-1.62,0,2.5,-1.62,.55]},a5=[[`loco`,`老樟號`],[`coach`,`客車`],[`boiler`,`鍋爐`],[`brake`,`煞車`],[`sand`,`砂箱`],[`view`,`觀景車`],[`diesel`,`山嵐號`]],o5=class{w;ui;au;st=`title`;sim=new _8;save=D();m=te[0];i=0;clk=0;sc=[100,100,0,0,0,0];earn=0;ev=[];dwell=0;dw=null;sw=0;walkers=[];folk=[];windows=[];spawned=new Set;T=0;legs=[];leg=0;prof;base=[];auto=!1;fast=!1;talkQ=[];talkT=0;said=new Map;failT=0;failWhy=``;still=0;joint=0;hudN=0;redo=!1;falls2=0;crawl=0;bolt=6;ghostK=``;night=0;nightT=0;birds=1;bugs=0;bolts=0;wetT=0;sel=`loco`;flash=0;oppS=0;oppV=0;oppOn=!1;slick=!1;pushing=!1;coalT=0;backS=0;rows=[];resultT=-1;starN=0;titleT=0;log=[];onExit=()=>{};saw=null;armT=0;bags=[0,0];clr=[];falls=[];pickCar=0;grew=null;side;sig;rockM;crates=[];flag;constructor(e,t,n){this.w=e,this.ui=t,this.au=n,this.side=new lx(e),this.sig=e.tr.addSignal(P,3010,-1);{let t=new oh(1,3),n=t.attributes.position,r=t.attributes.uv,i=Sx();for(let e=0;e<n.count;e++){i.fromBufferAttribute(n,e);let t=1+.3*ue(i.x*1.3+5,i.y*1.3+i.z*1.7)+.1*ue(i.x*3.7,i.z*3.7+i.y*3);n.setXYZ(e,i.x*t*1.12,i.y*t*.84,i.z*t),r.setXY(e,i.x*.5+i.y*.3,i.z*.5-i.y*.3)}t.computeVertexNormals(),this.rockM=new bd(t,a3({map:`rock`,rough:1,n:1.4,color:0xb0a698}),10),this.rockM.castShadow=this.rockM.receiveShadow=!0,this.rockM.frustumCulled=!1,this.rockM.visible=!1,e.sc.add(this.rockM)}let r=[a3({map:`wood`,rough:.8,color:0xc9a878}),g6(`急件`,{bg:`#e9dfc6`,fg:`#a01d10`,w:256,h:192,font:`800 96px "Noto Sans TC","Microsoft JhengHei",sans-serif`})];for(let e=0;e<4;e++){let e=new q(new Ef(.44,.32,.32),[r[0],r[0],r[0],r[0],r[1],r[1]]);e.castShadow=!0,this.crates.push(e)}this.flag=new q(new ch(.55,.4,6,3).translate(.3,.1,0),S4(new Sh({color:952901,side:2,roughness:.9}),`flag`));let i=this.ui;i.onAny=()=>{this.skip(),this.au.ctx?.state!==`running`&&this.au.start()},i.onPause=()=>this.pause(),i.onMap=()=>this.route(),i.free=()=>this.st===`drive`&&!this.saw?.on&&!this.failWhy,i.stopped=()=>Math.abs(this.sim.v)<.3,i.onCam=()=>this.camera(),i.onRev=()=>this.reverser(),i.onCoal=()=>this.coal(),i.onNotch=()=>this.au.ratchet(),i.onDrag=(t,n)=>{this.saw?.on?this.sawMove(t):this.st===`drive`?e.drag(t,n):(this.st===`title`||this.st===`shop`||this.st===`garage`)&&(this.orbit-=t/innerWidth*3)},i.onAct=()=>{this.dw?this.dw.t>1&&!this.dw.quiet&&(this.dw.t=99):this.m.job===`mail`&&this.armT<=0&&(this.armT=1.15,this.au.ratchet(),this.au.clank(.25),this.ui.buzz(20))},this.sim.onClank=(e,t)=>{this.st===`drive`&&(this.au.clank(e*(t?.6:1)),e>.3&&(this.w.shake=Math.max(this.w.shake,e*1.4),this.sc[0]-=(this.launch>0||this.roll<15?.2:1)*Math.min(3,Math.max(0,e-.45)*5),this.m.job===`log`&&this.spill(Math.max(0,e-.5)*7)))},e.onChuff=(t,n)=>{t>.02&&this.au.chuff(t,n,Math.abs(this.sim.v),e.inTunnel),this.w.mode<2&&t>.3&&(this.w.shake=Math.max(this.w.shake,t*.25)),this.launch>0&&t>.02&&(this.w.shake=Math.max(this.w.shake,.34),this.ui.buzz(14),this.fast||this.au.chuff(Math.max(.55,t),n+1,0,e.inTunnel))};let a=this.save.set;this.au.vol={music:a.music,sfx:a.sfx,voice:a.voice},e.mode=a.cam,addEventListener(`pointerdown`,this.tapToot,!0),e.onAuto=e=>{a.qa={s:e,k:w()},x(this.save)},this.style(),this.town(),this.stage()}orbit=0;style(){let e=px[this.save.paint]??px.green;x4.uLiv.value.setRGB(e[0],e[1],e[2]),this.au.horn(mx[this.save.horn]??mx.three)}warm(){return this.warmP??=this.warmUp()}warmP;hot=!1;busy=!1;hotA;readyA=new Promise(e=>{this.hotA=e});isA=!1;first(e){return e.id===`m1`}async warmUp(){let e=()=>0,t=[`steam`,`tender`,`coach`,`coach2`,`view`,`med`,`wood`,`diesel`,`mail`,`work`,`log1`,`log2`,`log3`],n=this.kinds(te[0].kinds).concat(`coach2`,`diesel`,`wood`),r=this.ui,i=async()=>{let e=this.busy;for(;this.st===`drive`||this.going||this.leave?.a;)this.busy=!1,await new Promise(e=>setTimeout(e,300));this.busy=e,await this.w.pace()},a=()=>this.w.pace(),o=async(e,t,n,i)=>{let o=[];for(let t of e)i!==a&&await i(),o.push(t()),await we();this.busy=!0,await this.w.compile([...o,...this.w.cold()],i===a?void 0:i),await this.w.warm(o,e=>r.prog(t+e*(n-t)),i,!1,!0),this.busy=!1;for(let e of o)e.userData.tmp&&e.traverse(e=>e.isSkinnedMesh&&e.skeleton.dispose())},s=e=>(e.userData.tmp=1,e);E8(`goat`,await b.goat),this.rm.set(await b.map),await we();let c=b.farm.then(([e,t])=>{E8(`buffalo`,e),E8(`egret`,t)});await Promise.race([c,new Promise(e=>setTimeout(e,1500))]),this.side.path(),await a(),this.side.rider(),await a(),this.w.lit(),await o([...(ex(`buffalo`)?this.side.sample():[]).map(e=>()=>s(e)),...n.map(e=>()=>o8(e).g),()=>s(new rx(`goat`,e).g),...[0,1,2,3,4,5].map(e=>()=>s(new ix(e).g)),()=>this.flag,()=>this.crates[0]],.8,.9,a),this.isA=!0,this.hotA(),await i(),E8(`deer`,await b.deer),v(),await o([...t.filter(e=>!n.includes(e)).map(e=>()=>o8(e).g),()=>s(new rx(`deer`,e).g),()=>bb(),()=>_b(.3,2),()=>this.w.veg.fallen(.7)],.9,1,i),this.hot=!0,(async()=>{await i(),this.busy=!0,await this.w.warm([],void 0,i),this.busy=!1})()}town(){this.w.town.set(xe.map(e=>ae(this.save.town[e.id]??0)))&&this.w.relight()}today(){let e=w(),t=this.save;return t.today.k!==e&&(t.today={k:e,lv:ie(t.stars)},x(t)),{k:e,T:T(e,t.today.lv),got:t.days[e]??[]}}find(e){return te.find(t=>t.id===e)??ne(e)}get step(){return this.m.steps[Math.min(this.i,this.m.steps.length-1)]}get front(){let e=this.sim;return e.facing>0?e.s+e.cars[0].len/2:e.tail}get rear(){let e=this.sim;return e.facing>0?e.tail:e.s-e.cars[0].len/2}get kmh(){return Math.abs(this.sim.v)*Cx}kinds(e){let t=[...e],n=this.save;if(n.up.view&&t.length>2){let e=t.lastIndexOf(`coach2`);e>=0?t[e]=`view`:t.includes(`coach`)&&!t.includes(`med`)&&t.push(`view`)}return n.up.diesel&&n.useDiesel&&(t=[`diesel`,...t.filter(e=>e!==`steam`&&e!==`tender`)]),t}rig(e,t,n,r,i=!1){let a=this.w;this.shopRig=``,a.train.setup(i?e:this.kinds(e));for(let e of a.train.cars)e instanceof vb&&e.set(5),e instanceof yb&&(e.arm.rotation.y=1.5,e.bag.visible=!1);let o=a.train.cars.map(e=>({len:e.len,mass:e.mass,name:e.name}));this.sim.setup(o,t,n,r),this.sim.rev=r,this.sim.tune={boiler:this.save.up.boiler,brake:this.save.up.brake,sand:this.save.up.sand,diesel:a.train.loco.name.includes(`山嵐`)||!a.train.steam},this.paint(),this.place(0)}home(){return this.save.stars.m1?[`steam`,`tender`,`coach`,`coach2`]:te[0].kinds}season(e,t=!!e&&E[e].dark){let n=e?E[e]:null;this.w.env.season(n?.fall??0,n?.se??[0,0,0],t),this.w.veg.season(n?.se??[0,0,0]),this.look1=e}look1;view=void 0;homeLk(){return this.view===void 0?re(this.save):this.view??void 0}lookOf(e){return e.look??(e.id===`m1`?this.homeLk():void 0)}paint(){let e=t5,t=this.look2();for(let n of this.w.train.cars)n.dirt=n===this.w.train.loco||n.name.includes(`煤`)?e[t.loco]:e[t.coach];this.trim(t)}trim(e=this.save.up){for(let t of this.w.train.cars)t.fit(t instanceof cb?[e.coach]:t instanceof ib?[e.loco,e.boiler,e.brake,e.sand]:[])}look2(){let e={...this.save.up};return this.st===`shop`&&Tx[this.sel].length>1&&(e[this.sel]=Math.min(Tx[this.sel].length,e[this.sel]+1)),e}place(e){let t=this.sim,n=this.w.train;n.drv=t.drv,n.dist=+t.dist,n.place(t.path,t.S(),t.facing,t.roll,R(Math.abs(t.v)/12),this.T)}talk(e,t=25,n=!1){let r=this.said.get(e)??-1e9;if(this.T-r<t)return;if(this.said.set(e,this.T),n&&(this.talkQ=[]),this.talkT>0&&!n){this.talkQ.length<2&&this.talkQ.push(e);return}this.log.push(e);let i=ux[e][1],a=dx[e],o=fx.has(e);(a||o)&&(this.talkT=o?1.4+i.length*.17:2.2,a&&!this.fast&&this.ui.say(a,this.talkT),o&&this.au.say(e))}paid=0;gain(e){this.earn+=e,this.paid+=e,this.save.cash+=e,x(this.save)}bonus(e){this.gain(e),this.ui.pop(`${C.coin}+${e}`),this.au.coin(2)}camera(e){let t=this.w;t.mode=e??(t.mode+1)%3,t.oy=t.op=0,t.cut(),this.save.set.cam=t.mode,x(this.save),this.au.click()}coal(){this.st!==`drive`||this.sim.tune.diesel||this.coalT>0||(this.coalT=.55,this.sim.coal(),this.au.shovel(),this.ui.buzz(20))}reverser(){let e=this.sim;if(Math.abs(e.v)>.5){this.ui.buzz([20,40,20]);return}this.au.ratchet(),this.au.clank(.3),this.ui.buzz(30);let t=this.step;t.k===`switch`&&this.sw===1?(e.flipPath(t.to),e.rev=e.facing,this.sw=0,this.advance()):e.rev=-e.rev}back(){this.leave||(this.st===`drive`?this.pause():this.st===`pause`?this.resume():this.st===`title`?this.onExit():this.title())}title(){this.stage(),this.menu()}stage(){this.clear(),this.st=`title`;let e=this.w,t=this.ui;e.env.rainT=0,e.env.extraFogT=0,e.env.seaOn=!1;let n=ee(this.save,this.hour??void 0);this.nightT=this.night=n===`night`?1:n===`dusk`?.35:0,this.birds=+(n===`morning`),this.bugs=n===`morning`?.3:1;let r=this.homeLk();this.season(r,n===`night`),r===`snow`&&(this.birds=this.bugs=0),e.heavy=0,this.rig(this.home(),P,128,1),this.riders();{let t=Sx(.745,0,.667).transformDirection(e.train.loco.m);n===`night`&&(e.aim=-8,e.lampK=.4),e.env.set(n===`night`?{...f3.night,zen:1321554,az:Math.atan2(t.x,-t.z)*180/Math.PI+13,el:15,sunI:1.5,envI:2.6,hor:5534876,fog:2768994,fogSun:6258606,clouds:.5,cloudCol:7309484,exp:1.75,...r===`snow`?{hor:6258860,fog:3953784,envI:1.7,exp:1.4}:{}}:r?E[r].mood:n,!0)}e.cut(),this.orbit=0,this.titleT=0,t.show(!1),t.hush(),this.crowd(xe[0],`idle`),this.au.play(`home`)}menu(e=``){let t=this.next(),n=this.save.ck,r=n&&this.find(n.m);this.save.stars.m1&&this.today();let i={go:()=>r?this.start(r,n.i,!0):this.start(t),map:()=>this.map(),day:()=>this.day(),shop:()=>this.shop(),set:()=>this.settings(()=>this.title())};i[e]?(this.pressed=this.ui.el.scr.querySelector(`[data-a=${e}]`),i[e]()):this.bind(this.ui.screen(k(this.save),`title`),i)}next(){return te.find(e=>!this.save.stars[e.id])??te[te.length-1]}bind(e,t){for(let n of e.querySelectorAll(`[data-a]`))(n.dataset.h?y:oe)(n,()=>{this.pressed=n,this.au.start(),this.au.click(),t[n.dataset.a]?.(n)})}pressed=null;map(){this.st=`map`;let e=this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${C.back}</button></div><div class="cards">${te.map((e,t)=>{let n=this.save.stars[e.id]??0,r=t>0&&!this.save.stars[te[t-1].id];return`<button class="mc ${r?`lock`:``}" data-a="${r?`no`:`m`}" data-i="${t}"><i class="ph" style="background-image:url(cards/${e.id}.webp)"></i><b>${e.name}</b><div class="sr">${r?C.lock:[1,2,3].map(e=>n>=e?C.star:C.star0).join(``)}</div></button>`}).join(``)}</div>`,`map`);this.bind(e,{back:()=>this.title(),m:e=>this.start(te[+e.dataset.i]),no:()=>this.ui.buzz(30)})}gift(e=this.sel){return!Object.values(this.save.up).some(e=>e)&&Tx[e].length>1}trips(e){return Math.max(1,Math.ceil((e-this.save.cash)/Math.max(120,this.save.pay||220)))}shop(){if(this.st=`shop`,this.night>.9&&this.w.env.cur.el<20){let e=Sx(-.98,0,-.2).transformDirection(this.w.train.loco.m);this.w.env.set({...f3.night,az:Math.atan2(e.x,-e.z)*180/Math.PI,el:42,sunI:4.6,envI:3,hor:3361130},!0)}{let e=this.sel,t=e===`view`?`steam,tender,view`:e===`diesel`?`diesel,coach`:`steam,tender,coach,coach2`;t===this.shopRig?this.paint():(this.rig(t.split(`,`),P,128,1,!0),this.shopRig=t)}let e=this.save.up,t=t=>Tx[t][e[t]],n=e=>e===`diesel`&&!this.save.stars.m4,r=this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${C.back}</button><button class="ib " data-a="gar" aria-label="車庫">${C.car}</button></div><div id="cash">${C.coin}${this.save.cash}</div><div id="mark"></div>${this.shopBtn()}<div class="list">${a5.map(([r,i])=>{let a=t(r),o=a===void 0;return`<button class="it ${r===this.sel?`sel`:``} ${o?`own`:this.gift(r)?`free`:a>this.save.cash?`no`:`can`}" data-a="sel" data-k="${r}"><i class="ph" style="background-image:url(cards/${r}.webp)"></i><b>${i}</b><p class="pip">${Tx[r].map((t,n)=>`<s class="${e[r]>n?`on`:``}"></s>`).join(``)}</p><span>${n(r)?C.lock:o?C.ok:C.coin+(this.gift(r)?0:a)}</span>${o||n(r)||this.gift(r)||a<=this.save.cash?``:`<em><u style="width:${Math.max(4,100*this.save.cash/a)}%"></u></em>`}</button>`}).join(``)}</div>`,`shop`);this.mark=r.querySelector(`#mark`),r.querySelector(`.sel`)?.scrollIntoView({inline:`center`,block:`nearest`}),this.bind(r,{back:()=>this.title(),gar:()=>{this.look(),this.garage()},sel:t=>{this.sel=t.dataset.k,this.glowT=0,Tx[this.sel][e[this.sel]]!==void 0&&(this.au.clank(.35),this.pump2=.4,this.ui.buzz(15)),this.shop()},earn:()=>{let e=te.find(e=>!this.save.stars[e.id]),{T:t,got:n}=this.today(),r=t.find((e,t)=>!n[t]);e??r?this.start(e??r):(this.title(),this.day())},use:()=>{this.save.useDiesel=!this.save.useDiesel,x(this.save),this.shop()},buy:()=>{let r=this.gift()?0:t(this.sel);r===void 0||r>this.save.cash||n(this.sel)?this.ui.buzz(40):(this.save.cash-=r,e[this.sel]++,this.sel===`diesel`&&(this.save.useDiesel=!0),x(this.save),this.au.clank(.4),this.au.coin(4),this.flash=1,this.shop())}})}day(){this.st=`day`;let{k:e,T:t,got:n}=this.today(),r=this.save,[,i,a]=e.split(`-`).map(Number),o=t.every((e,t)=>n[t]),s=e=>`<i class="ph" style="background-image:url(cards/l-${e.look}.webp)"></i>`,c=T(M(e,1),ie(r.stars)),l=(e,t)=>`<button class="tr ${n[t]?`ok`:``}" data-a="run" data-i="${t}"><time>${e.time}</time><b>${e.name}</b>${s(e)}<span class="sr">${n[t]?[1,2,3].map(e=>n[t]>=e?C.star:C.star0).join(``):``}</span></button>`,u=Array.from({length:14},(t,n)=>{let i=M(e,n-13),a=(r.days[i]??[]).filter(e=>e>0).length;return`<u class="${a?`n`+a:``} ${i===e?`now`:``}">${+i.slice(8)}</u>`}).join(``),d=xe.map(e=>{let t=r.town[e.id]??0,n=ae(t);return`<div><b>${e.name}</b><span>${[1,2,3,4,5].map(e=>`<s class="${n>=e?`on`:``}"></s>`).join(``)}</span></div>`}).join(``),f=this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${C.back}</button><button class="ib " data-a="gar" aria-label="車庫">${C.car}</button></div><div class="board"><h2>${i} 月 ${a} 日</h2><div class="trs">${t.map(l).join(``)}</div>${o?`<p class="nx">明天${s(c[1])}${c[1].name}</p>`:``}</div><div class="side"><div class="cal"><div>${u}</div></div><div class="tw">${d}</div></div>`,`day`);this.bind(f,{back:()=>this.title(),gar:()=>{this.look(),this.garage()},run:e=>this.start(t[+e.dataset.i])})}look(){this.st=`garage`;let e=this.save,t=bx[this.pickCar],n=t.ok(e),r=px[n&&t.kind===`paint`?t.id:e.paint]??px.green;x4.uLiv.value.setRGB(r[0],r[1],r[2]),this.rig(t.show&&n?t.show===`diesel`?[`diesel`,`coach`]:[`steam`,`tender`,t.show]:[`steam`,`tender`,`coach`,`coach2`],P,128,1)}garage(){this.st=`garage`;let e=this.save,t=bx[this.pickCar],n=t.ok(e),r=t.kind===`paint`?e.paint===t.id:t.kind===`horn`&&e.horn===t.id,i=this.ui.screen(`<div class="top"><button class="ib " data-a="back" aria-label="返回">${C.back}</button><button class="ib " data-a="shop" aria-label="修車廠">${C.tools}</button></div><div id="cash">${C.car}${xx(e).length}/${bx.length}</div>${n&&t.kind!==`car`&&!r?`<div class="buy"><button class="pl" data-a="use">換上</button></div>`:``}<div class="list">${bx.map((t,n)=>{let r=t.ok(e),i=t.kind===`paint`?e.paint===t.id:e.horn===t.id;return`<button class="it g ${n===this.pickCar?`sel`:``} ${r?``:`no`}" data-a="sel" data-i="${n}">${t.kind===`paint`?`<i class="sw" style="background:rgb(${px[t.id].map(e=>Math.round(255*e**(1/2.2))).join()})"></i>`:`<i class="sw ic">${t.kind===`horn`?C.horn:C.car}</i>`}<b>${t.name}</b><span>${i&&t.kind!==`car`?C.ok:r?``:C[t.need[0]]+(t.need[1]?`${Math.min(t.need[1],t.need[0]===`stamp`?hx(e):gx(e))}/${t.need[1]}`:``)}</span></button>`}).join(``)}</div>`,`shop`);i.querySelector(`.sel`)?.scrollIntoView({inline:`center`,block:`nearest`}),this.bind(i,{back:()=>{this.style(),this.title()},shop:()=>{this.style(),this.rig([`steam`,`tender`,`coach`,`coach2`],P,128,1),this.shop()},sel:t=>{this.pickCar=+t.dataset.i,this.look();let n=bx[this.pickCar];n.kind===`horn`&&n.ok(e)&&(this.au.horn(mx[n.id]),this.toot=.9),this.garage()},use:()=>{t.kind===`paint`?e.paint=t.id:e.horn=t.id,x(e),this.style(),this.au.stamp(),this.flash=1,this.garage()}})}toot=0;glowT=0;pump2=0;shopRig=``;mark=null;cmp(){let e=this.sel,t=this.save.up[e],n=Tx[e].length,r=e5[e],i=t>=n;if(e===`diesel`)return`<div class="cmp">${C.coal.replace(`<svg`,`<svg class="x"`)}${C.water.replace(`<svg`,`<svg class="x"`)}</div>`;if(!r)return`<div class="cmp"><i class="sw r${t}"></i>${i?``:`<em>▸</em><i class="sw r${t+1}"></i>`}</div>`;let a=e=>34+66*e/n;return`<div class="cmp">${C[r[0]]}<div class="bars"><s style="width:${a(t)}%"></s>${i?``:`<s class="up" style="width:${a(t+1)}%"></s>`}</div><b>+${Math.round(r[1]*(i?t:t+1)*100)}%</b></div>`}shopBtn(){let e=Tx[this.sel][this.save.up[this.sel]];if(e===void 0)return this.sel===`diesel`?`<div class="buy">${this.cmp()}<button class="pl g s" data-a="use">換車頭</button></div>`:`<div class="buy">${this.cmp()}</div>`;let t=this.sel===`diesel`&&!this.save.stars.m4,n=this.gift();return!(n||e<=this.save.cash)||t?`<div class="buy">${this.cmp()}<button class="pl g earn" data-a="earn" aria-label="再跑幾趟就買得起">${C.play}${t?C.lock:`${C.car}<b>×${this.trips(e)}</b>`}</button></div>`:`<div class="buy">${this.cmp()}<button class="pl ${n?`gift`:``}" data-a="buy">${n?`免費`:``}整修</button></div>`}settings(e){let t=this.save.set,n=t.q,r=this.ui.screen(`<div class="card">${[[`music`,`配樂`],[`sfx`,`音效`],[`voice`,`語音`]].map(([e,n])=>`<label class="sl" aria-label="${n}"><span>${C[e]}</span><input type="range" min="0" max="100" value="${t[e]*100}" data-v="${e}"></label>`).join(``)}<div class="sl"><span>${C.pic}</span><div class="seg">${[[-1,`自動`],[0,`高`],[2,`中`],[4,`低`]].map(([e,t])=>`<button data-a="q" data-q="${e}" class="${n===e?`on`:``}">${t}</button>`).join(``)}</div></div><div class="btns" style="margin-top:2.4vh"><button class="ib" data-a="ok" aria-label="完成">${C.ok}</button></div></div>`,`set`);r.querySelectorAll(`input`).forEach(e=>e.addEventListener(`input`,()=>{let n=e.dataset.v;t[n]=e.value/100,this.au.setVol(n,t[n])})),this.bind(r,{q:e=>{t.q=+e.dataset.q,this.w.auto=t.q<0,t.q>=0&&this.w.apply(t.q),r.querySelectorAll(`.seg button`).forEach(t=>t.classList.toggle(`on`,t===e))},ok:()=>a()});let i=!0,a=()=>{i&&(i=!1,x(this.save),e())};_(r.firstElementChild,()=>{this.au.click(),a()})}pause(){if(this.st!==`drive`)return;this.st=`pause`,this.ui.hush();let e=this.ui.screen(`<div class="card">${[[`re`,`重來`,`retry`],[`home`,`回車站`,`home`]].map(([e,t,n])=>`<button class="ib hd" data-h="1" data-a="${e}" aria-label="${t}">${C[n]}</button>`).join(``)}</div><label class="vo" aria-label="音量"><span>${C.sfx}</span><input type="range" min="0" max="100" value="${this.save.set.vol*100}"></label><button class="ib hot" data-a="go" aria-label="繼續開">${C.play}</button>`,`pz`);{let t=e.querySelector(`input`);t.addEventListener(`input`,()=>{this.save.set.vol=t.value/100,this.au.setAll(this.save.set.vol)}),t.addEventListener(`change`,()=>x(this.save))}this.bind(e,{go:()=>this.resume(),re:()=>this.start(this.m,this.i,this.i>0),home:()=>this.title()}),_(e.firstElementChild,()=>{this.au.click(),this.resume()}),this.au.suspend(),this.stay(e)}stay(e){let t=0,n=setInterval(()=>{this.st!==`pause`||!e.isConnected?clearInterval(n):(t=this.ui.active(600)?t+1:0)>=10&&(clearInterval(n),this.resume())},500)}resume(){this.st===`pause`&&(this.st=`drive`,this.ui.screen(``),this.au.resume())}rm=new S8(()=>this.w.hf);here(){let e=this.sim,t=this.m.steps.slice(this.i).find(e=>e.k===`stop`);return{p:e.path,s:e.s,legs:this.legs,leg:this.leg,next:t?.k===`stop`?t.st.name:this.step.k===`spur`?`避難側線`:``,haz:this.ev.filter(e=>e.haz&&!e.done).map(e=>({p:e.p,s:e.s}))}}left(){let e=this.m.steps.slice(this.i).find(e=>e.k===`stop`);if(!e)return Math.max(0,me-this.sim.s);let t=0;for(let n=this.leg;n<this.legs.length;n++){let r=this.legs[n],i=n===this.leg?this.sim.s:r.a;if(r.p===e.p&&e.s<=r.b+1&&e.s>=r.a)return Math.max(0,t+e.s-i);t+=r.b-i}return t}route(){if(this.st!==`drive`&&this.st!==`pause`)return;this.st=`pause`,this.ui.hush(),this.au.suspend();let e=this.here(),t=this.left(),n=this.sim.path,r=0,i=0,a=1,o=[0,0],s=this.ui.screen(`<canvas></canvas><div class="now">${x8(n,this.sim.s)}${e.next?`<small>${e.next}　${t>1e3?(t/1e3).toFixed(1)+` km`:Math.round(t)+` m`}</small>`:``}</div><div class="bt"><button class="ib " data-a="zoom" aria-label="放大">${C.zin}</button><button class="ib hot" data-a="go" aria-label="繼續開">${C.play}</button></div>`,`route`),c=s.querySelector(`canvas`);this.bind(s,{go:()=>this.resume(),zoom:e=>{i=1-i,o[0]=o[1]=0,e.innerHTML=i?C.zout:C.zin}});let l=Math.min(2,devicePixelRatio||1),u=-1,d=0,f=0,p=0,m=0;c.addEventListener(`pointerdown`,e=>{u=e.pointerId,d=e.clientX,f=e.clientY,p=0,m=performance.now();try{c.setPointerCapture(u)}catch{}}),c.addEventListener(`pointermove`,e=>{e.pointerId===u&&(o[0]=R(o[0]+(e.clientX-d)*l*a,-4200,4200),o[1]=R(o[1]+(e.clientY-f)*l*a,-2e3,2e3),p+=Math.abs(e.clientX-d)+Math.abs(e.clientY-f),d=e.clientX,f=e.clientY)});let h=()=>{u=-1};c.addEventListener(`pointerup`,e=>{let t=e.pointerId===u&&p<12&&performance.now()-m<500;h(),t&&(this.au.click(),this.resume())}),c.addEventListener(`pointercancel`,h);let g=[`.now`,`.bt`].map(e=>{let t=s.querySelector(e).getBoundingClientRect();return[t.left+t.width/2,t.top+t.height/2,t.width+6,t.height+6]}),_=()=>{if(!c.isConnected)return;let t=Math.round(c.clientWidth*l),n=Math.round(c.clientHeight*l);(c.width!==t||c.height!==n)&&(c.width=t,c.height=n),r+=(i-r)*.2,Math.abs(i-r)<.004&&(r=i),a=this.rm.big(c,e,r,o,performance.now()/1e3,g),requestAnimationFrame(_)};_()}clear(){this.layN++,this.mid=!1,this.side.clear(),this.vista&&(this.vista=null,this.w.far(null,0)),this.show&&(this.show=null,this.town());for(let e of this.ev)e.off?.();this.ev=[];for(let e of this.folk)this.w.sc.remove(e.p.g),e.p.hold(null),e.p.rig.mesh.skeleton.dispose();this.folk=[];for(let e of this.windows)e.g.removeFromParent(),e.p.rig.mesh.skeleton.dispose();this.windows=[],this.walkers=[],this.saw=null,this.leave=null,this.come=-1,this.halt=0,this.sim.bend=null,this.w.fly=0,this.w.aim=-27,this.w.lampK=1,this.armT=0,this.bags=[0,0],this.clr=[];for(let e of this.falls)this.w.sc.remove(e.m);this.falls=[],this.spawned.clear(),this.w.puffs.list.length=0,this.w.opp.g.visible=this.oppOn=!1,this.rockM.visible=!1,this.dw=null,this.talkQ=[],this.talkT=0,this.said.clear(),this.w.override=null,this.ui.ghost(``,0),this.ghostK=``,this.ui.act(null),this.ui.vig(0),this.ui.limit(0,!1),this.ui.stopMeter(null,null),this.sw=0,this.pushing=this.slick=!1,this.failT=0,this.resultT=-1,this.w.train.g.visible=!0,this.sig.set(`green`),this.ui.el.brk.classList.remove(`dead`),this.ui.el.hand.classList.add(`hide`),this.ui.el.brk.classList.remove(`hide`),this.ui.el.rev.classList.add(`hide`),this.sim.drag=0,this.still=this.crawl=0}profile(e){let t=j(e),n=0,r=[];for(let e of t)r.push(n),n+=e.b-e.a;let i=new Float32Array(161);for(let e=0;e<=160;e++){let a=e/160*n,o=t.length-1;for(;o>0&&r[o]>a;)o--;i[e]=t[o].p.at(t[o].p.y,t[o].a+a-r[o])}return{L:t,base:r,len:n,y:i}}start(e,t=0,n=!1){if(!this.fast&&/title|map|day|shop|garage/.test(this.st))this.depart(e,t,n);else if(!this.fast&&!(this.first(e)?this.isA:this.hot)){let r=this.ui.el.scr.firstElementChild;this.ui.until(this.first(e)?.9:1),this.ui.busy(this.pressed);let i=++this.waitN;(this.first(e)?this.readyA:this.warm()).then(()=>{i===this.waitN&&r&&r===this.ui.el.scr.firstElementChild&&this.start(e,t,n)})}else this.curtain(e,t,n)}leave=null;async depart(e,t,n){if(this.leave)return;let r=this.w,i=this.sim,a=++this.waitN,o=this.leave={t:0,a:this.first(e)};(this.st===`shop`||this.st===`garage`)&&(this.style(),this.trim()),this.ui.screen(``),this.ui.root.classList.remove(`off`),this.ui.busy(null),this.st=`title`,this.titleT=Math.max(this.titleT,4),this.toot=1.2,i.bc.fill(.1),i.kick=3.4,this.au.clank(.4),this.ui.buzz([30,40,60]),this.save.d0||(this.save.d0=A(w()),x(this.save)),!this.save.pax.length&&e.id===`m1`&&(this.save.pax=[0,3,2],x(this.save));for(let e of this.folk)e.p.wantWave=1;let s=()=>new Promise(e=>requestAnimationFrame(e)),c=t===0&&!n&&e.p===P&&e.s===128&&!this.shopRig&&this.kinds(e.kinds).every((e,t,n)=>o8(e)===r.train.cars[t]&&n.length===r.train.cars.length)&&this.look1===this.lookOf(e);for(await(this.first(e)?this.readyA:this.warm());o.t<(c?1.1:1);)await s();if(this.leave!==o||a!==this.waitN)return;if(!c){this.curtain(e,t,n);return}this.going=!0;let l=this.lay(e,0,!1,!1,!0),u=-1;for(let e=!1;!e;)if(e=!!l.next().done,u<0&&(u=this.layN),await s(),await r.pace(200),u!==this.layN){this.going=!1;return}this.leave=null,this.going=!1,this.st=`drive`,r.override=null,r.fly=2,this.ui.show(!0),this.ui.big(e.name),e.intro&&this.talk(e.intro)}curtain(e,t,n){this.going=!0,this.ui.fade(!0,this.night>.5);let r=this.fast,i=this.lay(e,t,n,r),a=async()=>{let n=()=>{this.going=!1,this.ui.fade(!1,this.night>.5),this.m!==e||this.st!==`load`&&!r||(this.st=`drive`,t===0&&(this.ui.big(e.name),e.intro&&this.talk(e.intro)))};if(r){for(;!i.next().done;);n();return}i.next();let a=this.layN;this.mid=!0;try{for(let e=!1;!e;){if(await this.w.pace(200),a!==this.layN){this.st!==`load`&&(this.going=!1,this.ui.fade(!1));return}e=!!i.next().done}}catch(e){throw a===this.layN&&(this.mid=!1),e}this.mid=!1,await this.w.settle(),n()};r?a():setTimeout(()=>void a(),430)}mid=!1;layN=0;*lay(e,t,n,r,i=!1){i?this.layN++:(this.clear(),this.st=r?`drive`:`load`,this.T=0),this.m=e,this.i=t,this.failWhy=``;let a=this.ui,o=this.w,s=this.save.ck;n&&s&&s.m===e.id&&s.i===t?(this.sc=[...s.sc],this.earn=s.cash,this.paid=s.paid??0,this.clk=s.t):(this.sc=[100,100,0,0,0,0],this.earn=this.paid=0,this.clk=0,t===0&&(this.save.ck=null));let c=e.p,l=e.s,u=1,d=0;for(let n=0;n<t;n++){let t=e.steps[n];d=0,t.k===`switch`?(c=t.to,l=t.p.len-t.park,u=-u):(c=t.p,l=t.s,t.k===`pass`&&(d=t.v))}i||this.rig(e.kinds,c,l,u),d&&(this.sim.u.fill(d*u),this.sim.brake=0,this.sim.bc.fill(0)),yield;let f=this.profile(e);this.legs=f.L,this.base=f.base,this.prof={len:f.len},this.leg=this.legs.findIndex(e=>e.p===c&&l>=e.a-60&&l<e.b-1),this.leg<0&&(this.leg=0),yield;let p=this.lookOf(e),m=p?E[p]:null,h=e.id.startsWith(`d-`)||e.id===`m1`,g=m&&h?m.mood:e.mood,_=m&&h?e.wet*.4:e.wet;this.season(p),o.env.rainT=m&&h?0:e.rain,o.env.extraFogT=0,o.env.seaOn=!!e.sea||h&&p===`sea`,o.env.cy.value=e.sea?226:S[e.intro.slice(2)]??226,yield,i?o.env.set(g,!1,1.5):o.env.set(g,!0),yield,this.wetT=_,this.sim.wet=_,this.sim.burn=e.id===`m1`?.75:.85,this.roll=i?2:0,this.rest=!i,this.sim.kick=e.job===`log`?1.8:3.4,this.launch=o.heavy=i?4:0,this.sim.mercy=this.falls2,this.nightT=m&&h?+m.dark:g===`night`?1:g===`storm`?.35:g===`dusk`?.4:g===`mist`?.12:0,i||(this.night=this.nightT);let v=!!m?.se[0];if(this.birds=v||this.nightT>.9?0:m&&h?.8:g===`morning`?1:g===`mist`?.5:g===`dusk`?.3:0,this.bugs=v?0:g===`dusk`||this.nightT>.9?1:g===`morning`||g===`sakura`?.35:0,this.bolts=+(g===`storm`),this.bolt=5,this.halt=0,this.sim.bend=null,this.handed=i&&!this.knows(`reg`),yield,t===0&&c===P&&l===128){this.come=158,o.opp.setup(this.sim.tune.diesel?[`steam`,`tender`]:[`diesel`,`wood`]);for(let e of o.opp.cars)e.dirt=.3;o.opp.g.visible=!0,this.greet(0)}else this.come=-1;this.side.set(!o.env.rainT&&this.nightT<.7);for(let t of e.ev){let e=this.event(t);e&&!(e.p===c&&e.s<l-5)&&!(this.legIx(e.p)<this.leg)?this.ev.push(e):e?.off?.()}yield,a.inp.reg=d?.5:i?.3:0,a.inp.brake=d||i?0:1,a.inp.hand=a.inp.sand=a.inp.inj=!1,a.inp.whistle=0,a.sync(),a.screen(``),i||a.show(!0),this.veil(),this.held=null,this.grab=this.gone=!1;for(let e of[`reg`,`brk`])a.el[e].classList.remove(`auto`);this.helpN=this.helpT=this.idle=0,this.helpK=``,a.call(``),i||o.cut(),o.oy=o.op=0,this.au.play(e.music),a.el.coal.classList.toggle(`hide`,this.sim.tune.diesel),a.el.water.classList.toggle(`hide`,this.sim.tune.diesel),yield;for(let e=0;e<2;e++)this.side.update(0,0,l,c===P,()=>{}),yield;let y=ve.find(e=>Ce[e.path]===c&&Math.abs(e.stop-l)<6);y&&(i||this.crowd(y,`start`),this.spawned.add(y.id)),t===0&&(a.el.act.classList.toggle(`low`,e.job===`mail`),e.begin===`med`&&this.loadMed(y)),yield,this.hud(!0),yield}halt=0;creep=0;herd=-1;back0=0;handed=!1;roll=0;waitN=0;going=!1;legIx(e){return this.legs.findIndex(t=>t.p===e)}point(e=!1){e&&(this.clk=0),this.save.ck={m:this.m.id,i:this.i,t:this.clk,cash:this.earn,sc:[...this.sc],paid:this.paid},x(this.save)}advance(){if(this.i++,this.i>=this.m.steps.length)this.finish();else{if(this.legIx(this.sim.path)>=0){for(let e=this.legs.length-1;e>=0;e--)if(this.legs[e].p===this.sim.path&&this.sim.s>=this.legs[e].a-30){this.leg=e;break}}this.still=0,this.point()}}person(e,t,n,r,i,a){let o=new ix(e),s=this.w.at(t,n,r,i);return o.g.position.copy(s),o.dir=a,o.g.rotation.y=-a,o.update(0),this.w.sc.add(o.g),this.folk.push({p:o,path:t,s:n,n:e}),o}waving(e){for(let t of this.windows)t.p.update(e),t.p.rig.b.head.rotation.x=.42}riders(){let e=this.w.train.cars.filter(e=>e instanceof cb),t=this.w.train.loco;this.save.pax.slice(0,4).forEach((n,r)=>{let i=!r&&t instanceof ib,a=i?t:e[+(r>2)]??e[0];if(!a)return;let o=new ix(n),s=new So;o.dir=-Math.PI/2,o.g.rotation.y=Math.PI/2,o.wantWave=o.wave=1,o.t=r*1.7,i?(s.position.set(-.5,1.09,2.45),s.rotation.z=.36):(s.position.set(-.5,.66,[-2.95,-2.95,.985,-.985][r]),s.rotation.z=.5),s.add(o.g),a.g.add(s),this.windows.push({g:s,p:o})})}crowd(e,t){this.m.job&&this.m.job!==`pax`&&t===`wait`&&(t=`off`);let n=Ce[e.path],r=e.side,i=e=>n.at(n.th,e)-r*Math.PI/2,a=(this.w.tier===2?3:2)+ +(ae(this.save.town[e.id]??0)>=3),o=this.person(4,n,e.stop-5,r*3.1,.455,i(e.stop));if(t===`start`&&(o.wantWave=1,this.walkers.push({p:o,t:9,go:()=>{o.wantWave=0},on:!1})),t===`wait`||t===`idle`){let t=this.w.train.cars.findIndex(e=>e.name.includes(`檜木`)||e.name.includes(`觀景`)),o=this.w.train.off[Math.max(t,0)]??12;for(let t=0;t<a;t++)this.person([0,3,2,1][t],n,e.stop-o+3.8-t*1.15,r*(2.7+t%2*.5),.455,i(e.stop))}if(t===`off`&&(this.person(1,n,e.stop-20,r*3.3,.455,i(e.stop)).wantWave=1),e.id===`yd`)for(let[t,a]of[[0,-9],[3,-10.2]])this.person(t,n,e.stop+a,r*3.2,.455,i(e.stop)).wantWave=1}door(e,t,n,r,i){return Sx(n*i.side*this.sim.facing,r,t).applyMatrix4(this.w.train.cars[e].m)}coachAt(){return this.w.train.cars.findIndex(e=>e.name.includes(`檜木`)||e.name.includes(`觀景`))}board(e,t){let n=this.coachAt(),r=Ce[e.path];if(n<0)return;let i=this.folk.filter(t=>t.path===r&&Math.abs(t.s-e.stop)<40&&t.p!==this.folk.find(t=>t.s===e.stop-5)?.p).slice(0,4);if(!t&&i.length&&(this.save.pax=i.map(e=>e.n),x(this.save)),!t)i.forEach((t,r)=>this.walkers.push({p:t.p,t:.5+r*1.25,on:!1,go:()=>{t.p.wantWave=0,t.p.go([this.door(n,-3.8,1.5,.455,e),this.door(n,-3.8,.55,.85,e)])},end:()=>{t.p.g.visible=!1}}));else for(let t=0;t<(this.w.tier===2?3:2);t++){let i=this.person([2,0,5][t],r,e.stop,0,.85,0);i.g.position.copy(this.door(n,-3.8,.5,.85,e)),i.g.visible=!1;let a=this.w.at(r,e.stop-this.w.train.off[n]+6+t*1.3,e.side*(3.2-t*.3),.455);this.walkers.push({p:i,t:.8+t*1.4,on:!1,go:()=>{i.g.visible=!0,i.go([this.door(n,-3.8,1.5,.5,e),a])},end:()=>{i.wantWave=1}})}}loadMed(e){let t=this.w.train.cars.findIndex(e=>e.name===`貨車`),n=Ce[e.path];if(t<0)return;this.sim.brake=1;let r=0;for(let i=0;i<3;i++){let a=this.person([0,5,2][i],n,e.stop-this.w.train.off[t]+2+i*1.3,e.side*3.4,.455,0);a.hold(this.crates[i]),this.walkers.push({p:a,t:.3+i*1.5,on:!1,go:()=>a.go([this.door(t,.15,1.75,.455,e),this.door(t,.15,1.38,.455,e)]),end:()=>{a.hold(null),this.au.shovel(),r++,a.go([this.w.at(n,e.stop-this.w.train.off[t]-3-i,e.side*3.3,.455)])}})}{let r=this.w.train.off[t],i=this.sim.s-r;this.w.override={p:this.w.at(n,i+7.5,e.side*3.9,2),t:this.w.at(n,i+.4,e.side*1.8,1.25),fov:48},this.w.cut()}this.hold(()=>r>=3,()=>{this.talk(`go`),this.talk(`storm`)})}unloadMed(e){let t=this.w.train.cars.findIndex(e=>e.name===`貨車`),n=Ce[e.path];if(!(t<0))for(let r=0;r<2;r++){let i=this.person([5,2][r],n,e.stop,0,.455,0);i.g.position.copy(this.door(t,.15,1.4,.455,e)),i.g.visible=!1,i.hold(this.crates[r]),this.walkers.push({p:i,t:1.6+r*1.8,on:!1,go:()=>{i.g.visible=!0,i.go([this.door(t,.15,2,.455,e),this.w.at(n,e.stop-14+r*2,e.side*3.6,.455)])}})}}platform(e,t){let n=Ce[e.path],r=Math.max(this.coachAt(),1),i=this.sim.s,a=e.side,o=this.w.train.off[r];this.w.override=t?{p:this.w.at(n,i+10,a*.9,3.1),t:this.w.at(n,i-8,-a*2.4,1.3),fov:52}:{p:this.w.at(n,i-o+12,a*3.9,2.15),t:this.w.at(n,i-o+1.5,a*1.7,1.35),fov:50}}hold(e,t,n=!1){this.dw={t:0,end:e,fin:t,quiet:n};let r=this.ui;r.inp.reg=0,r.inp.brake=1,r.sync()}arrive(e,t){let n=this.sim,r=this.clk-e.par,i=Math.abs(t),a=R(100-Math.max(0,i-.6)*11,0,100),o=R(100-Math.max(0,r)*1.4,0,100);this.sc[2]+=a,this.sc[3]++,this.sc[4]+=o,this.sc[5]++,this.gain(Math.round(a*.3)),this.redo=!1,this.falls2=0,this.ui.pop([.8,2.5,6].map(e=>i<e?C.star:C.star0).join(``)),i<2.5&&this.au.coin(i<.8?5:2),this.au.bell(880,.12),n.u.fill(0),n.rev=n.facing;let s=this.i===this.m.steps.length-1;e.st.kind;let c=()=>this.walkers.every(e=>!e.on&&e.t>900);if(e.load===`off`)this.board(e.st,!0),this.m.id===`m3`&&(this.unloadMed(e.st),this.talk(`med_ok`));else if(e.load===`cargo`)this.board(e.st,!0),this.talk(this.m.job===`mail`?`mail_ok`:this.m.job===`log`?`log_ok`:`clear_ok`);else if(e.load!==`meet`)this.board(e.st,!1);else{this.board(e.st,!0),this.clk>e.par?this.talk(`meet_late`):this.talk(`meet_ok`);let t=c;c=()=>t()&&(!this.oppOn||this.oppS<e.s-50)}this.platform(e.st,e.load===`meet`),this.hold(()=>c(),()=>{if(s){this.i++,this.finish();return}this.advance(),this.clk=0,this.point(!0);let t=this.folk.find(t=>t.s===e.s-5);t&&(t.p.wantWave=1,this.walkers.push({p:t.p,t:8,go:()=>{t.p.wantWave=0},on:!1})),this.ui.big(`發車`)})}event(e){let t=this.w,n=this,r=this.ui,i={e,haz:!0,done:!1};if(e.k===`cross`){let r=t.tr.crossing,a=e.p??P,o={...r,s:a===P?r.s:P.len-r.s},s=0,c=0,l=0,u=0,d={...i,s:o.s,p:a,haz:!1,upd:e=>{let t=o.s-n.front,r=t<210&&o.s>n.rear-10;l=L(l,+!!r,1.6,e);for(let e of o.arms)e.rotation.z=-e.userData.e*1.4*(1-l);o.lights.forEach((e,t)=>{e.emissiveIntensity=r&&(Math.floor(n.T*2.4)+t)%2?9:0}),r&&(c-=e)<0&&(c=.42,t>-30&&n.au.bell(1040,.1*R(1.2-Math.abs(t)/220)));let i=n.T<n.herd;t<180&&t>20&&u===0&&!i&&(n.talk(`cross`),n.hint(`cord`)),n.sim.whistle>.3&&t<180&&t>0&&!i&&(s+=e),s>.45&&!u&&(u=1,n.bonus(20),n.talk(`cross_ok`)),t<0&&!u&&(u=2,n.sc[1]-=8,n.talk(`cross_no`)),!r&&t<0&&(d.done=!0)},off:()=>{for(let e of o.arms)e.rotation.z=-e.userData.e*1.4;o.lights.forEach(e=>{e.emissiveIntensity=0})}};return d}if(e.k===`animal`){let r=[],a=0,o=0,s=0,c=t.ground(e.p,e.s),l={...i,s:e.s,p:e.p,upd:i=>{let u=e.s-n.front;if(!r.length&&u<340){let n=ce(e.s);for(let i=0;i<e.n;i++){let a=new rx(e.kind,c),o=t.at(e.p,e.s+3+i*2.6,(n()-.5)*1.5);a.x=o.x,a.z=o.z,a.dir=n()*6.28,a.t=n()*9,t.sc.add(a.g),r.push(a)}}for(let e of r)e.update(i);u<185&&a===0&&(a=1,n.talk(e.kind===`deer`?`deer`:`goat`,25,!0)),a===1&&n.hint(`cord`),a<2&&u<190&&n.sim.whistle>.3&&(o+=i);let d=u<14+Math.abs(n.sim.v)*1.5;if(a<2&&r.length&&(o>.3||d)){let i=o>.3;a=2;let s=e.p.at(e.p.th,e.s),c=t.at(e.p,e.s,-7),u=t.at(e.p,e.s,7),d=e.p.at(e.p.y,e.s),f=Math.abs(t.hf.height(c.x,c.z)-d)<Math.abs(t.hf.height(u.x,u.z)-d)?-1:1;r.forEach((e,t)=>e.scare(s+f*(1.15+t*.14),(i?.15:.02)+t*(i?.28:.1))),e.kind===`deer`?n.au.bark():n.au.bleat(),i?(n.bonus(30),n.talk(`anim_ok`)):(n.sc[1]-=10,n.sc[0]-=6,n.talk(`anim_near`,5,!0)),l.haz=!1}a===2&&(s+=i)>11&&(l.done=!0,l.off())},off:()=>{for(let e of r)t.sc.remove(e.g),e.rig.mesh.skeleton.dispose();r=[]}};return l}if(e.k===`fog`){let r={...i,haz:!1,s:e.a,p:e.p,upd:()=>{let i=n.front,a=i>e.a&&i<e.b;t.env.extraFogT=a?.02:0,a&&n.talk(`fog`,999),i>e.b+10&&(r.done=!0)},off:()=>{t.env.extraFogT=0}};return r}if(e.k===`slick`){let t={...i,haz:!1,s:e.a,p:e.p,upd:()=>{let r=n.front;n.slick=r>e.a&&r<e.b,r>e.a-70&&n.talk(`leaf`,999),n.slick&&!n.sim.sand&&n.sim.sandLeft>.2&&n.sim.slip>.1&&n.hint(`sand`),r>e.b&&(t.done=!0,n.slick=!1)},off:()=>{n.slick=!1}};return t}if(e.k===`signal`){let r=0,a=null,o=0,s=0,c=this.sig;c.set(`dark`);let l=t.at(e.p,e.s+5,-2.5);l.y=Math.max(t.hf.height(l.x,l.z),l.y-.5);let u={...i,s:e.s,p:e.p,upd:i=>{let d=e.s-n.front;if(!a&&d<330&&(a=n.person(4,e.p,e.s+6,-6.2,0,0),a.g.position.y=t.hf.height(a.g.position.x,a.g.position.z)),d<270&&n.talk(`sig`,999),r===0&&n.slow(d-10),r===0&&d<60&&Math.abs(n.sim.v)<.12&&(r=1),(r===1||r===0&&d<60&&n.kmh<9)&&(n.hint(Math.abs(n.sim.v)>.3?`brkUp`:`cord`),n.sim.whistle>.3&&(s+=i),s>.35&&Math.abs(n.sim.v)<.4&&(r=2,o=0,a?.go([l]))),r===2&&(o+=i,a?.done&&o>1.2)){r=3,o=0;let t=n.flag;a.rig.b.a2R.add(t),t.position.set(0,-.3,-.05),t.rotation.set(0,0,-1.6),a.wantWave=1,a.dir=e.p.at(e.p.th,e.s)+Math.PI,n.talk(`sig_ok`,5,!0),n.bonus(40),u.haz=!1}r===3&&(o+=i,a&&(a.dir=L(a.dir,e.p.at(e.p.th,e.s)+Math.PI,3,i)),d<-40&&(u.done=!0,c.set(`green`))),r<3&&d<-4&&n.fail(`signal`)},off:()=>{c.set(`green`)}};return u}if(e.k===`rock`){let a=[],o=0,s=0,c=new W,l=new Ci,u=Sx(1,.2,0).normalize(),d=this.rockM,f={...i,haz:!1,s:e.s,p:e.p,upd:i=>{let p=e.s-n.front;if(o===0&&p<165){o=1,f.haz=!0;let r=t.at(e.p,e.s,-10),i=t.at(e.p,e.s,10),s=t.hf.height(r.x,r.z)>t.hf.height(i.x,i.z)?-1:1,c=ce(31);for(let n=0;n<9;n++){let r=.22+c()*.3+(n<2?.16:0),i=e.s+c()*7,o=n<5?(c()-.5)*1.7:s*(1.6+c()*1.6),l=t.at(e.p,i+c()*4-2,s*(10+c()*5));l.y=t.hf.height(l.x,l.z)+1;let u=t.at(e.p,i,o);u.y=Math.abs(o)<1.3?u.y-.16+r*.7:t.hf.height(u.x,u.z)+r*.4,a.push({s:i,x:o,r,t:-n*.13,d:1.35+c()*.5,a:l,b:u,rot:c()*6,out:0,y:u.y})}d.visible=!0,d.count=a.length,n.talk(`rock`,999,!0),n.w.shake=1.6,n.au.thunder(.6)}if(o){let m=0,h=!1,g=n.front,_=Math.abs(n.sim.v);f.haz&&_>2.7&&p<(_*_-6)/.74+12&&n.hint(r.inp.reg>.06?`regDown`:`brkUp`),a.forEach((r,a)=>{if(r.t<r.d){let e=r.t;r.t+=i;let o=R(r.t/r.d),s=r.a.clone().lerp(r.b,o*(.55+.45*o));if(s.y=I(r.a.y,r.b.y,o*o)+Math.abs(Math.sin(o*8))*(1-o)*1.1,r.rot+=i*9*(1-o*.6),c.compose(s,l.setFromAxisAngle(u,r.rot+a),Sx(r.r,r.r,r.r)),e<r.d&&r.t>=r.d){n.au.rock(.35+r.r),n.w.shake=Math.max(n.w.shake,r.r*1.6);for(let e=0;e<3;e++)t.puffs.add(s.x,s.y,s.z,(Math.random()-.5)*2,.8,(Math.random()-.5)*2,{life:1.4,s0:.3,s1:1.7,a:.4,col:[.5,.45,.38]})}}else{if(Math.abs(r.x)<1.15){if(m++,g>r.s-r.r){if(_>4.4&&n.st===`drive`){n.fail(`rock`);return}h=!0,s<=0&&(s=.25,n.au.rock(.25+_*.1),n.w.shake=Math.max(n.w.shake,.5)),r.s=g+r.r,r.x+=(Math.sign(r.x)||1)*_*i*(.16+r.r*.2),r.rot+=_*i/r.r}}else r.out<1&&Math.abs(r.x)<1.4&&(r.out=Math.min(1,r.out+i*1.4));let o=t.at(e.p,r.s,r.x+Math.sign(r.x)*r.out*1.5);o.y=Math.abs(r.x)<1.15?o.y-.16+r.r*.7:r.out>0&&r.out<=1&&Math.abs(r.x)<1.4?I(o.y-.16+r.r*.7,t.hf.height(o.x,o.z)+r.r*.4,r.out):r.y,c.compose(o,l.setFromAxisAngle(u,r.rot+a+r.out*3),Sx(r.r,r.r,r.r))}d.setMatrixAt(a,c)}),d.instanceMatrix.needsUpdate=!0,s-=i,n.pushing=h,o===1&&_<2.7&&p<60&&(o=2,n.talk(`rock_push`,999,!0)),o<3&&m===0&&a.every(e=>e.t>=e.d)&&(o=3,n.pushing=!1,f.haz=!1,n.bonus(60),n.talk(`rock_ok`),n.m.id===`m3`&&(t.env.set(`rift`,!1,.3),t.env.rainT=.32,n.nightT=.25,n.wetT=.55,n.bolts=0)),p<-120&&(f.done=!0,f.off())}},off:()=>{d.visible=!1,n.pushing=!1}};return f}if(e.k===`cow`)return this.cows(e,i);if(e.k===`bend`)return this.curve(e,i);if(e.k===`tree`)return this.tree(e,i);if(e.k===`bag`)return this.post(e,i);if(e.k===`clear`){let a={...i,haz:!1,s:e.s,p:e.p,upd:()=>{let i=n.front;i>e.s&&i<4e3&&(t.env.seaOn||(t.env.seaOn=!0,t.env.rainT=.3,n.bolts=0),i>e.s+130&&t.env.rainT&&(t.env.set(`dawn`),t.env.rainT=0,n.wetT=.1,n.nightT=0,n.birds=.7,n.au.play(`dawn`,4)),i>2620&&(a.done=!0,n.talk(`sun`,999,!0),n.fast||r.big(`雲海日出`)))}};return a}if(e.k===`runaway`){let a=0,o=0,s=0;return{...i,haz:!1,s:e.s,p:e.p,upd:i=>{let c=n.front,l=n.sim,u=Sx(1,.5,4.6).applyMatrix4(t.train.cars[0].m);if(a===0&&c>e.s&&(a=1,l.airFail=!0,l.brake=0,r.inp.brake=0,r.inp.reg=0,r.sync(),r.el.brk.classList.add(`hide`),r.el.hand.classList.remove(`hide`),n.au.burst(1800,.3,2.6,.8,`highpass`,.003,.4),n.au.rock(.7),t.shake=1.5,n.talk(`burst`,999,!0),n.au.play(`runaway`,.5),r.big(`煞車失靈`),r.buzz([80,50,120]),n.point()),a&&(s+=i),a>=1&&s<3.5)for(let e=0;e<2;e++)t.puffs.add(u.x,u.y,u.z,(Math.random()-.5)*3,1,(Math.random()-.5)*3,{life:.9,s0:.15,s1:1.4,a:.5});if(a>=1&&l.reg>.02&&(l.reg=0),a>=1&&a<4&&Math.abs(l.v)>8.4&&(r.inp.hand?Math.abs(l.v)>11&&!r.inp.sand&&l.sandLeft>.05&&n.hint(`sand`):l.handHeat<.45&&n.hint(`hand`)),l.handHeat>.72&&n.talk(`heat`,14),a===1&&c>2060&&(a=2,n.talk(`spur`,999,!0)),a===2&&(n.hint(`cord`),l.whistle>.3&&(o+=i),o>.5&&(a=3,n.talk(`spur_ok`,999,!0),n.au.ratchet(),n.au.clank(.6),n.bonus(80))),(a===2||a===3)&&l.s>me-6&&l.path===be&&(a===3?(l.swapPath(pe),a=4):l.s>me+30&&n.fail(`runaway`)),a===4){let e=l.S().filter(e=>e>F).length;if(l.drag=e?1.7*Math.min(1,e/2):0,e&&Math.abs(l.v)>.5){if(t.shake=Math.max(t.shake,R(Math.abs(l.v)/7)*1.4),Math.random()<.8)for(let e of[-1,1]){let n=Sx(e*.6,.1,-2.6).applyMatrix4(t.train.cars[0].m);t.puffs.add(n.x,n.y,n.z,(Math.random()-.5)*2+e,1.6,(Math.random()-.5)*2,{life:1.5,s0:.3,s1:2.6,a:.5,col:[.7,.58,.4]})}Math.random()<.3&&n.au.burst(500,.5,.4,.3,`lowpass`)}}}}}return null}cows(e,t){let n=this.w,r=this,i=n.ground(e.p,e.s),a=ex(`buffalo`)?`buffalo`:`goat`,o=e.p.at(e.p.th,e.s),s=[],c=0,l=0,u=0,d=0,f=!1,p=n.at(e.p,e.s,0),m=e.p.at(e.p.y,e.s),h=t=>{let r=n.at(e.p,e.s,t);return Math.abs(n.hf.height(r.x,r.z)-m)},g=e.sd??(h(-7)<h(7)?-1:1),_={...t,s:e.s,p:e.p,upd:t=>{let m=e.s-r.front,h=Math.abs(r.sim.v);if(!s.length&&m<340){let t=ce(e.s);for(let r=0;r<e.n;r++){let c=new rx(a,i),l=n.at(e.p,e.s+1.2+r*1.5,(r-(e.n-1)/2)*1.5-g*.3);c.x=l.x,c.z=l.z,c.dir=o+g*(1.35+t()*.5)+(r===1?Math.PI:0),c.t=t()*9,c.pace=a===`goat`?4:2.5,r===e.n-1&&e.n>2&&c.g.scale.setScalar(.64),n.sc.add(c.g),s.push(c)}}for(let e of s)e.update(t);if(m<-4&&c<3&&(c=3,_.haz=!1,d=0,r.back0=0),c===0&&m<122){c=1,r.au.moo(.5),r.talk(`cow`,25,!0);for(let e of s)e.state=`alert`,e.delay=1e9}if(c>0&&c<3&&m<112&&m>3){let t=n.poi;t.n=1,t.side=-g,t.p.copy(n.at(e.p,e.s+1,0)),t.p.y+=.9}c===1&&(r.herd=r.T+1,(h<6||m<95)&&(r.asked=r.T),r.hint(`cord`),r.sim.whistle>.3&&(l+=t),r.stopAt(m-7),m<26&&h<2&&(u+=t),u>3&&!r.held&&(f=!0,r.held={k:`whistle`,t:1.1}),l>.3&&(c=2,s.forEach((e,t)=>{e.state=`alert`,e.delay=.1+t*.35,e.wantDir=o+g*(1.5+(t-1)*.16)}),r.au.moo(),setTimeout(()=>r.au.moo(.7,1.5),500),f||r.bonus(30),r.talk(`anim_ok`))),c===2&&(r.herd=r.T+1,d+=t,s.every(e=>Math.abs((e.x-p.x)*Math.cos(o)+(e.z-p.z)*Math.sin(o))>3.1)?(c=3,_.haz=!1,r.back0>0&&(r.back0=0,v.nudge(`brake`,0),v.nudge(`reg`,Math.max(.6,v.inp.reg)),v.regrip(),r.au.ratchet(),r.au.clank(.3))):r.stopAt(m-6)),c===3&&((d+=t)>16||m<-90)&&(_.done=!0,_.off())},off:()=>{for(let e of s)n.sc.remove(e.g),e.rig.mesh.skeleton.dispose();s=[],r.back0=0}},v=this.ui;return _}asked=-9;tapToot=e=>{this.st!==`drive`||this.auto||this.T-this.asked>.25||e.target.closest?.(`#pause,#mini,#cord`+(Math.abs(this.sim.v)>2?`,#reg,#brk`:``))||(this.asked=-9,this.held={k:`whistle`,t:.8},this.ui.buzz(20))};eased=!1;stopAt(e){let t=Math.abs(this.sim.v),n=this.ui.inp,r=Math.max(0,e),i=t*t/(2*Math.max(.5,r));if(this.auto||!(i>.5||this.back0>0&&r<60))return;if(!this.back0){this.back0=1,this.au.clank(.3);for(let e of[`reg`,`brk`])this.ui.el[e].classList.add(`auto`)}let a=Math.min(6.5,Math.sqrt(.84*r)),o=r<1.2;this.halt=o?1:t>a?R((t-a)*.45+.12,.1,1):t>a*.9?.04:0,this.creep=!o&&t<a*.8?.4:0,n.reg=this.creep,n.brake=this.halt,this.ui.sync()}curve(e,t){let n=this.w,r=this,i=Math.round(e.v*Cx/5)*5,a=Math.min(e.a+90,(e.a+e.b)/2),o=e.p.at(e.p.k,a)>0,s=e.a-74,c=function(e,t,n){let r=new o6,i=new So;r.tint(.86),r.cylY(`paint`,0,1.05,0,.045,3.1,10),r.tint(.05),r.at(0,2.5,-.03,()=>r.box(`paint`,0,0,0,.98,.98,.025,.01),0,0,Math.PI/4),r.box(`paint`,0,1.52,-.03,.86,.52,.025,.01),i.add(r.build(n));let a=(e,t,n)=>S4(new Sh({map:h6(e,t,n),roughness:.55}),`text`),o=`#f2c21c`,s=`#17130f`,c=new q(new ch(.92,.92),a(256,256,e=>{e.fillStyle=s,e.fillRect(0,0,256,256),e.fillStyle=o,e.fillRect(10,10,236,236),e.translate(128,128),e.rotate(-Math.PI/4),t||e.scale(-1,1),e.strokeStyle=s,e.lineWidth=26,e.lineCap=`butt`,e.beginPath(),e.moveTo(-34,78),e.lineTo(-34,20),e.quadraticCurveTo(-34,-28,14,-28),e.lineTo(26,-28),e.stroke(),e.fillStyle=s,e.beginPath(),e.moveTo(22,-66),e.lineTo(78,-28),e.lineTo(22,10),e.fill()}));c.position.set(0,2.5,-.012),c.rotation.z=Math.PI/4,i.add(c);let l=new q(new ch(.8,.46),a(256,148,t=>{t.fillStyle=o,t.fillRect(0,0,256,148),t.fillStyle=s,t.font=`800 128px Arial,sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(String(e),128,82)}));return l.position.set(0,1.52,-.012),i.add(l),i}(i,o,n.tr.M);c.applyMatrix4(new W().makeRotationY(-e.p.at(e.p.th,s)));{let t=o?-2.7:2.7;c.position.copy(n.at(e.p,s,t)),c.position.y=Math.max(n.hf.height(c.position.x,c.position.z),c.position.y-.5)}n.sc.add(c);let l=0,u=0,d=0,f=0;this.sim.bend={p:e.p,a:e.a,b:e.b,v:e.v};let p={...t,haz:!1,s:e.a,p:e.p,upd:t=>{let i=r.front,a=e.a-i,s=r.sim,m=Math.abs(s.v);if(c.visible=a<330&&a>-160,a>0&&a<190&&m>e.v*1.04&&m*m-e.v*e.v>.84*(a-24)&&r.hint(r.ui.inp.reg>.06?`regDown`:`brkUp`),a<190&&i<e.b&&r.T>r.herd&&m<e.v*.93&&r.ui.inp.brake>.08&&(r.eased?(r.eased=!1,r.ui.nudge(`brake`,0),r.ui.nudge(`reg`,Math.max(.35,r.ui.inp.reg)),r.ui.regrip(),r.au.ratchet()):r.hint(`brkDown`)),a<0&&i<e.b&&(f=1,l=Math.max(l,s.over),(u-=t)<0&&s.over>1.1&&(u=2.1,d++,r.au.scream(),r.ui.buzz([40,30,60])),s.over>1.12&&Math.random()<.7)){let e=n.train.cars[1+Math.floor(Math.random()*(n.train.cars.length-1))],t=Sx(o?-.45:.45,.06,(Math.random()-.5)*5).applyMatrix4(e.m);n.puffs.add(t.x,t.y,t.z,(Math.random()-.5)*2,1.4+Math.random()*1.6,(Math.random()-.5)*2,{life:.5,s0:.07,s1:.02,a:1,col:[1,.5+Math.random()*.3,.16],add:1,buoy:-9,drag:.4})}f===1&&r.rear>e.b&&(f=2,d||r.bonus(20)),a<-400&&(p.done=!0,p.off())},off:()=>{n.sc.remove(c),c.traverse(e=>{e.isMesh&&e.geometry.dispose()}),r.sim.bend?.a===e.a&&(r.sim.bend=null)}};return p}tree(e,t){let n=this.w,r=this,i=new So,a=e.p,o=n.at(a,e.s,-6.5),s=n.at(a,e.s,6.5),c=n.hf.height(o.x,o.z)>n.hf.height(s.x,s.z)?-1:1,l=new Ci,u=(t,r,i=0)=>n.at(a,e.s,t,r,i),d=(e,t,n)=>{e.position.copy(t).add(n).multiplyScalar(.5),e.quaternion.copy(l.setFromUnitVectors(Sx(0,0,1),n.clone().sub(t).normalize()))},f=_b(.31,3,3),p=u(-1.5,.24);d(f,p,u(1.5,.24)),i.add(f);let m=u(c*5.6,0);m.y=Math.max(n.hf.height(m.x,m.z)+.4,p.y-.2);let h=u(c*1.5,.24),g=_b(.3472,h.distanceTo(m),5);d(g,h,m),i.add(g);let _=u(-c*1.5,.24),v=u(-c*11,0);v.y=Math.max(n.hf.height(v.x,v.z)+.7,_.y-3);let y=n.veg.fallen(.74);y.position.copy(_),y.quaternion.setFromUnitVectors(Sx(0,1,0),v.clone().sub(_).normalize()),i.add(y),n.sc.add(i);let b=new So;{let e=new o6;e.tint(.62,.64,.66),e.box(`iron`,0,0,0,.012,.15,1.7,0);for(let t=0;t<22;t++)e.box(`iron`,0,-.085,-.82+t*.078,.01,.04,.034,0);e.tint(.62,.42,.24);for(let t of[-.9,.9])e.cylY(`wood`,0,.1,t,.022,.36,8);b.add(e.build(n.tr.M))}b.visible=!1,i.add(b);let x=0,S=[],C=0,w=0,T=a.at(a.th,e.s),E=e=>(e?-c:c)*1.5*.97,D=t=>{let r=E(t);S.forEach((t,i)=>{let o=u(r,0,i?1.18:-1.18);o.y=n.ground(a,e.s)(o.x,o.z),t.g.position.copy(o),t.dir=T+(i?0:Math.PI),t.work=0}),b.position.copy(u(r,.63)),b.rotation.set(0,-T,0);let i=r>0?1:-1;n.override={p:u(r+i*2.7,1.75,2.75),t:u(r-i*.15,.5,.1),fov:46}},O={...t,s:e.s,p:a,upd:t=>{let i=e.s-r.front,o=Math.abs(r.sim.v);if(i<230&&r.talk(`tree`,999,!0),x===0){if(r.slow(i-9),i<.5){if(o>2.6){r.fail(`tree`);return}r.sim.u.fill(0),r.au.clank(.4)}if(i<60&&i>26&&r.still>1&&r.talk(`tree_near`,12),i<26&&r.still>.35){x=1,w=r.T,r.talk(`saw`,999,!0);let t=r.saw={x:0,p:0,d:0,n:0,on:!0,t:0,stroke:e=>{r.au.burst(1500+e*500,1.4,.16,.1+e*.12,`bandpass`,.02,.15,900);let i=u(E(t.n),.2);for(let e=0;e<2;e++)n.puffs.add(i.x,i.y,i.z,(Math.random()-.5)*1.2,.5,(Math.random()-.5)*1.2,{life:.7,s0:.05,s1:.3,a:.5,col:[.86,.66,.42],buoy:-3})}};b.visible=!0,S=[0,1].map(t=>r.person(t?2:0,a,e.s,0,0,0)),D(0),r.fast||r.ui.show(!1),n.cut(),r.hold(()=>x===3,()=>{r.fast||r.ui.show(!0);for(let t of S)t.work=null,t.go([n.at(a,e.s-4,-c*3.4,n.hf.height(u(-c*3.4,0,4).x,u(-c*3.4,0,4).z)-a.at(a.y,e.s))]),t.wantWave=1;r.saw=null,O.haz=!1;let t=r.T-w;r.clr.push(R(118-t*1.5,40,100)),r.bonus(60),r.talk(`tree_ok`,5,!0),r.point()},!0)}}if(x===1&&r.saw){let e=r.saw,t=u(E(e.n),.63-e.p*.31*2,e.x*.34);b.position.copy(t),S.forEach((t,n)=>{t.work=(n?-1:1)*e.x}),e.p>=1&&(e.p=0,e.n++,r.au.rock(.5),r.au.burst(700,.8,.3,.4,`bandpass`,.002,.3,200),n.shake=.8,r.ui.buzz([30,30,60]),e.n>=2?(x=2,e.on=!1,b.visible=!1,w+=0):D(1))}if(x===2){C+=t;let e=R(C/1.5),i=u(-c*3.6*e*e,.24,0),a=n.hf.height(i.x,i.z)+.248;i.y=I(i.y,Math.min(i.y,a),N(.35,.9,e)),f.position.copy(i),f.rotateZ(0),l.setFromAxisAngle(Sx(Math.sin(T),0,-Math.cos(T)),0),f.quaternion.setFromUnitVectors(Sx(0,0,1),Sx(Math.sin(T+e*1.5+Math.PI/2*(1-e)),-.12*e,-Math.cos(T+e*1.5+Math.PI/2*(1-e))).normalize()),C-t<.9&&C>=.9&&r.au.rock(.8),C>1.9&&(x=3)}i<-150&&(O.done=!0,O.off())},off:()=>{n.sc.remove(i),i.traverse(e=>e.geometry&&!e.isInstancedMesh&&e.geometry.dispose()),r.saw=null}};return O}sawMove(e){let t=this.saw;if(!t?.on)return;let n=R(t.x+R(e/innerWidth*5.2,-.5,.5),-1,1),r=n-t.x;r&&(t.x=n,t.p+=Math.abs(r)*.062,Math.sign(r)!==t.d&&Math.abs(r)>.01&&(t.d=Math.sign(r),t.stroke(R(Math.abs(r)*6)),this.ui.buzz(6)))}post(e,t){let n=this.w,r=this,i=new So,a=new o6,o=e.p;a.tint(.9),a.cylY(`paint`,0,1.1,0,.055,3.4,10),a.tint(.72,.1,.06);for(let e of[.5,1.5,2.45])a.cylY(`paint`,0,e,0,.06,.32,10);a.tint(.2),a.beam(`iron`,Sx(0,2.55,0),Sx(.62,2.55,0),.05,.05),a.beam(`iron`,Sx(0,2.15,0),Sx(.4,2.55,0),.03,.03),i.add(a.build(n.tr.M));let s=bb();s.position.set(.6,2.5,0),i.add(s),i.applyMatrix4(new W().makeRotationY(-o.at(o.th,e.s))),i.position.copy(n.at(o,e.s,-2.55)),n.sc.add(i),this.bags[1]++;let c=1e9,l={...t,haz:!1,s:e.s,p:o,upd:t=>{let a=n.train.cars.findIndex(e=>e instanceof yb);if(a<0)return;let o=n.train.cars[a],u=e.s-(r.sim.S()[a]+1.5),d=Math.abs(r.sim.v);i.visible=u<260&&u>-120,s.rotation.z=Math.sin(r.T*1.7+e.s)*.06,u<200&&r.talk(`bag`,999,!0);let f=u<70&&u>-1;f&&r.ui.act(C.bag),f&&r.armT<=0&&u<d*.75+1&&r.save.runs<9&&r.hint(`act`),c>0&&u<=0&&(r.ui.act(null),o.out>.55?(s.visible=!1,o.bag.visible=!0,r.bags[0]++,r.au.clank(.5),r.au.coin(r.bags[0]),r.bonus(16+Math.round(d*3)),r.ui.buzz([20,20,40]),setTimeout(()=>{o.bag.visible=!1},1500)):(r.ui.pop(`<span class="miss">${C.bag}</span>`),r.talk(`bag_no`,20))),c=u,u<-110&&(l.done=!0,l.off())},off:()=>{n.sc.remove(i)}};return l}spill(e){if(e<=0||this.dw)return;let t=this.sc[1];this.sc[1]=Math.max(0,t-e);for(let e=80;e>=20;e-=20)if(t>=e&&this.sc[1]<e){let e=[...this.w.train.cars].reverse().find(e=>e instanceof vb&&e.left>2);if(!e)continue;let t=e.top();this.w.sc.add(t);let n=Sx(Math.sign(this.sim.path.at(this.sim.path.k,this.sim.s))*-1||1,0,0).transformDirection(e.m);this.falls.push({m:t,v:n.multiplyScalar(2.6).add(Sx(0,1,0)),w:5,t:0}),e.set(e.left-1),this.au.rock(.9),this.w.shake=1.4,this.talk(`log_no`,8,!0),this.ui.buzz([60,40,90])}this.sc[1]<=0&&this.fail(`cargo`)}tumble(e){for(let t of this.falls){if(t.t>6)continue;t.t+=e,t.v.y-=9.8*e,t.m.position.addScaledVector(t.v,e);let n=this.w.hf.height(t.m.position.x,t.m.position.z)+.3;t.m.position.y<n&&(t.v.y<-2&&this.au.rock(.6),t.m.position.y=n,t.v.y=Math.abs(t.v.y)*.22,t.v.x*=1-1.6*e,t.v.z*=1-1.6*e,t.w*=1-1.2*e),t.m.rotateZ(t.w*e)}}hint(e){this.later(e)?this.stoke(e):(this.ghostK=e,this.unveil(e))}get seen(){return this.save.seen}helpK=``;helpT=0;helpN=0;helpV=0;held=null;letgo=!1;get rookie(){return this.m.id===`m1`&&!this.save.stars.m1}knows(e){return this.seen.includes(e)||!!this.save.stars[n5[e]??`m1`]}later(e){return!!r5[e]?.includes(this.m.id)&&!this.knows(e)}stokeT=0;stoke(e){this.held||this.T<this.stokeT||(this.stokeT=this.T+1.6,e===`coal`?this.coal():e===`water`?this.held={k:`inj`,t:5}:e===`sand`&&(this.held={k:`sand`,t:2}))}fresh=!1;solo=!1;goT=0;veil(){let e=this.ui.el,t=this.save,n=this.m;this.fresh=n.id.startsWith(`d-`)?!t.best[n.intro]:!t.stars[n.id],this.solo=this.fresh,this.goT=0;for(let t in n5)e[t].classList.toggle(`wait`,!this.knows(t)||t===`mini`&&this.fresh);e.hud.classList.toggle(`known`,this.knows(`reg`))}unveil(...e){for(let t of e){let e=this.ui.el[t];e?.classList.contains(`wait`)&&(this.seen.includes(t)||(this.seen.push(t),x(this.save)),e.classList.remove(`wait`),e.classList.add(`new`),setTimeout(()=>e.classList.remove(`new`),750))}}launch=0;rest=!0;help(e,t,n){t<.06?this.rest=!0:this.rest&&t>.12&&this.sim.reg>.1&&(this.rest=!1,this.launch=7),this.launch>0&&(this.launch-=e),this.w.heavy=this.launch;let r=this.ui.inp,i=this.sim;if(this.handed&&(r.reg>=.5||r.brake>.1)&&(this.handed=!1),t>1.5&&!this.gone&&!this.handed&&(this.gone=!0,this.unveil(`gau`),this.rookie&&this.bonus(10),this.knows(`reg`)||(this.seen.push(`reg`),x(this.save),this.ui.el.hud.classList.add(`known`))),t>1.5&&(this.goT+=e),(this.goT>12||this.goT>2&&(n!==null&&n<300||this.ev.some(e=>e.haz&&!e.done&&e.p===i.path&&e.s-this.front<260&&e.s>this.front)))&&this.unveil(`mini`),this.solo&&(this.coalT>0||r.inj||i.P<6.6||i.P>10.7||!i.tune.diesel&&(i.bed<.45||i.W<.34)||i.airFail)){this.solo=!1;let e=this.ui.el.gau;e.classList.add(`new`),setTimeout(()=>e.classList.remove(`new`),750)}this.i>0&&this.unveil(`cam`),i.tune.diesel||(i.bed<.45&&(this.later(`coal`)?this.stoke(`coal`):this.unveil(`coal`)),i.W<.34&&(this.later(`water`)?this.stoke(`water`):this.unveil(`water`)));let a=this.ev.some(e=>e.e.k===`signal`&&e.haz&&!e.done&&e.p===i.path&&e.s-this.front<70&&e.s>this.front-5),o=!!i.path&&i.path.at(i.path.g,i.s)*i.facing>.015;if(!this.auto&&!a&&!i.airFail&&this.sw!==1&&(t<.08||this.roll<2.5)&&r.reg>=(o?.5:.28)&&r.brake>.08&&!this.ui.el.brk.classList.contains(`drag`)?(this.easeT+=e)>.25&&(this.easeT=-.6,this.ui.nudge(`brake`,0),this.au.ratchet(),this.au.clank(.2)):this.easeT=Math.min(0,this.easeT+e),this.rookie&&!this.auto&&n!==null&&n>(this.grab?-45:-11)&&(t>.25||this.grab&&n<11)&&i.rev===i.facing){let e=t*t/(2*(Math.max(0,n)+4));if(e>.62||this.grab){if(!this.grab){this.grab=!0,this.au.clank(.4),this.au.ratchet();for(let e of[`reg`,`brk`])this.ui.el[e].classList.add(`auto`)}r.reg=0,r.brake=this.grabB=t<.4&&n<11?.7:e<.1?0:R(e*1.05+.06),this.ui.sync(),this.ui.call(``);return}}else if(this.grab){this.grab=!1;for(let e of[`reg`,`brk`])this.ui.el[e].classList.remove(`auto`)}if(this.held){let t=this.held;(t.t-=e)<=0?(this.held=null,t.k===`whistle`?r.whistle=0:r[t.k]=!1):t.k===`whistle`?r.whistle=.9:r[t.k]=!0}{let a=this.ev.some(e=>e.haz&&!e.done&&e.p===i.path&&e.s-this.front<90&&e.s>this.front-5),s=t<.5&&!a&&!this.dw&&this.clearAhead(n);if(this.idle=s?this.idle+e:t>.8||this.dw?0:this.idle,!this.auto&&s&&this.idle>(this.save.stars[this.m.id]&&!this.rookie?10:5)){this.idle=-3,this.ui.nudge(`brake`,0),this.ui.nudge(`reg`,Math.max(r.reg,o?.75:.55)),this.ui.regrip(),this.au.ratchet(),this.au.clank(.3),this.ui.call(``),this.helpT=0,this.letgo=!0;return}}let s=this.rookie||this.falls2>1||this.still>4&&/^(brkDown|regUp)$/.test(this.ghostK),c=s?1:2.5;if(this.auto||!(s||/^m\d$/.test(this.m.id)&&!this.save.stars[this.m.id])){this.ui.call(``);return}let l=this.ghostK,u=/^reg/.test(l)?r.reg:/^brk/.test(l)?r.brake:this.held?0:l===`cord`?r.whistle?7:0:l===`water`?r.inj?7:0:l===`sand`?r.sand?7:0:l===`hand`&&r.hand?7:0;if(l!==this.helpK||!l||Math.abs(u-this.helpV)>.02){Math.abs(u-this.helpV)>.02&&!this.letgo&&(this.helpN=0),this.letgo=!1,this.helpK=l,this.helpV=u,this.helpT=0,this.ui.call(``);return}let d=l===`regDown`||l===`brkUp`||l===`cord`,f=this.helpN>0,p=d?1.2:f?1.5:4,m=d?f?1.4:2.6:f?3:8;this.helpT+=e/c,this.helpT>p&&this.ui.call(l),l===`cord`&&this.T<this.herd||this.helpT<m||(this.helpT=0,this.helpN++,this.letgo=!0,(l===`regDown`||l===`brkUp`)&&(this.eased=!0),l===`regUp`?this.ui.nudge(`reg`,r.reg+.55):l===`regDown`?this.ui.nudge(`reg`,0):l===`brkUp`?this.ui.nudge(`brake`,r.brake+.3):l===`brkDown`?this.ui.nudge(`brake`,t<.3?0:r.brake-.3):l===`coal`?this.coal():l===`cord`?this.held={k:`whistle`,t:.9}:l===`water`?this.held={k:`inj`,t:4}:l===`sand`?this.held={k:`sand`,t:1.5}:l===`hand`?this.held={k:`hand`,t:1.4}:l===`rev`?this.reverser():l===`act`&&this.ui.onAct(),/reg|brk/.test(l)&&(this.au.ratchet(),this.ui.regrip()))}idle=0;easeT=0;grab=!1;gone=!1;grabB=0;fail(e){this.st!==`drive`||this.failWhy||([`missed`,`back`,`buffer`,`signal`].includes(e)&&(this.redo=!0),this.falls2=Math.min(3,this.falls2+1),this.failWhy=e,this.failT=0,this.log.push(`FAIL `+e+` @`+this.sim.s.toFixed(0)),this.au.crash(),this.w.shake=2.4,this.ui.buzz([120,60,200]),this.ui.hush(),this.ui.ghost(``,0),this.au.play(``,.6))}failCard(){let[e,t]=wx[this.failWhy];this.st=`fail`,this.ui.show(!1);let n=this.ui.screen(`<div class="card"><h2>${e}<em>${t.map(e=>C[e]).join(``)}</em></h2><div class="btns"><button class="ib hot big" data-a="re" aria-label="再試一次">${C.retry}</button><button class="ib " data-a="home" aria-label="回車站">${C.home}</button></div></div>`,`fl`);this.bind(n,{re:()=>this.start(this.m,this.i,!0),home:()=>this.title()})}grow(e,t){let n=e.to??`sk`,r=this.save.town[n]??0;this.save.town[n]=r+t,this.grew=[n,r,r+t],ae(r+t)>ae(r)&&!this.fast?this.show={t:0,st:xe.findIndex(e=>e.id===n),lv:ae(r+t)}:this.town()}hour=null;rec=``;show=null;reveal(e){let t=this.show,n=this.w,r=n.town.sites.filter(e=>e.st===t.st).slice(t.lv*2-2,t.lv*2),i=r[0];if(!i||t.t>4.2){this.show=null,i&&(n.override=null,n.cut()),(!i||t.t>8)&&this.town(),this.vista||this.ui.el.scr.firstElementChild?.classList.remove(`hide`);return}let a=Sx(0,0,1).applyAxisAngle(Sx(0,1,0),i.ry),o=Sx(a.z,0,-a.x),s=Sx(i.x,i.y,i.z),c=t.t*.5,l=s.clone().addScaledVector(a,14-c).addScaledVector(o,7-c*2);l.y=Math.max(n.hf.height(l.x,l.z)+2.2,i.y+3.4),n.override={p:l,t:s.add(Sx(0,1.4,0)),fov:50},t.t||n.cut();let u=t.t;if(t.t+=e,u<1.1&&t.t>=1.1){this.town(),this.au.stamp(),this.au.rock(.5),this.ui.pop(`${xe[t.st].name}　${C.town.repeat(t.lv)}`),this.ui.buzz([30,40,60]),n.shake=.5;for(let e of r)for(let t=0;t<22;t++){let r=t/22*6.28;n.puffs.add(e.x+Math.cos(r)*4,e.lo+.4,e.z+Math.sin(r)*3.4,Math.cos(r)*1.6,.7,Math.sin(r)*1.6,{life:1.6,s0:.7,s1:3,a:.5,col:[.62,.52,.4],buoy:.2})}}}vista=null;far(e){let t=this.vista,n=this.w,r=t.t;t.t+=e;let i=N(0,3.4,t.t),a=Sx(-t.D.z,0,t.D.x),o=t.L.clone().addScaledVector(t.D,-13-20*i-t.t*.25).addScaledVector(a,5+5*i);o.y=Math.max(I(t.L.y+4.5,t.H,i),n.hf.height(o.x,o.z)+3);let s=(t.N.y+14-o.y)/Math.hypot(t.N.x-o.x,t.N.z-o.z)-.05,c=t.L.clone().addScaledVector(t.D,40).setY(t.L.y+3),l=o.clone().addScaledVector(t.D,200);l.y=o.y+200*s,l.lerp(c,1-i),n.override={p:o,t:l,fov:46},r||n.cut(),n.far(t.N,N(1.4,3,t.t)),r<3.6&&t.t>=3.6&&this.ui.el.scr.firstElementChild?.classList.remove(`hide`)}skip(){this.st===`result`&&(this.show?this.show.t=9:this.vista&&this.vista.t<3.5&&(this.vista.t=3.5))}finish(){let e=this.sc,t=this.m,n=e[3],r=[[`平穩`,R(e[0],0,100)],[`舒適`,R(e[1],0,100)]];t.job===`mail`&&(r[1]=[`郵袋`,this.bags[1]?100*this.bags[0]/this.bags[1]:100]),t.job===`log`&&(r[1]=[`木頭`,R(e[1],0,100)]),t.job===`clear`&&this.clr.length&&(r[1]=[`除障`,this.clr.reduce((e,t)=>e+t,0)/this.clr.length]),n&&r.push([`準點`,e[4]/e[5]],[`停站`,e[2]/n]);let i=r.reduce((e,t)=>e+t[1],0)/r.length;this.rows=r,this.starN=i>=85?3:i>=64?2:1;let a=Math.round((t.pay*(.55+i/100*.6)+this.earn)*(this.save.up.view?1.15:1)),o=this.save;o.cash+=Math.max(0,a-this.paid),o.pay=Math.round(o.pay?(o.pay+a)/2:a);let s=o.stars[t.id]??0;o.stars[t.id]=Math.max(s,this.starN),o.best[t.id]=Math.max(o.best[t.id]??0,Math.round(i)),o.ck=null,o.tut=!0,o.runs++,o.km+=this.prof.len/1e3;let c=xx(o),l=/^d-(\S+)-(\d)-\d$/.exec(t.id);if(l){delete o.stars[t.id],delete o.best[t.id];let e=o.best[t.intro]??0,n=Math.round(i);n>e&&(o.best[t.intro]=n,e&&(this.rec=`${e} → ${n}`));let r=o.days[l[1]]??=[0,0,0],a=!r[+l[2]];r[+l[2]]=Math.max(r[+l[2]],this.starN),a?this.grow(t,1+this.starN):this.grew=null;let s=Object.keys(o.days).sort();for(;s.length>500;)delete o.days[s.shift()]}else this.grow(t,this.starN);t.job&&t.job!==`pax`&&!o.got.includes(t.job)&&o.got.push(t.job);let u=xx(o).filter(e=>!c.includes(e));{let e=u.find(e=>px[e]);e&&(o.paint=e,this.style())}let d=u.map(e=>bx.find(t=>t.id===e).name);x(o),this.st=`result`,this.resultT=0,this.ui.show(!1),this.ui.ghost(``,0),this.ui.act(null),this.au.play(`home`),this.log.push(`DONE `+t.id+` `+i.toFixed(0)+` pay `+a);let f=te.indexOf(t),p=te[f+1],m=ve.find(e=>Math.abs(e.stop-t.s)<5&&Ce[e.path]===t.p)?.name??`雲頂`,h=t.steps.at(-1),g=h.k===`stop`?h.st.name:`避難側線`,_=this.ui.screen(`<div class="tk"><h2>${m} ⟶ ${g}</h2><div class="mid"><div class="rows">${r.map(([e,t])=>`<div class="row"><span>${e}</span><em><u data-w="${t}"></u></em></div>`).join(``)}</div><div class="st"><div>${[1,2,3].map(e=>this.starN>=e?C.star:C.star0).join(``)}</div></div></div>${this.growRow(d)}<div class="foot"><div class="pay">${C.coin}<span id="pay">0</span></div><div class="btns">${l?`<button class="ib hot big" data-a="day" aria-label="今日班次">${C.day}</button>`:p?`<button class="ib hot big" data-a="nx" aria-label="下一趟">${C.play}</button>`:`<button class="ib hot big" data-a="map" aria-label="任務">${C.map}</button>`}<button class="ib " data-a="shop" aria-label="修車廠">${C.tools}</button><button class="ib " data-a="home" aria-label="車站">${C.home}</button></div></div></div>`,`res`);_.pay=a;let v=p&&!s&&[...p.steps].reverse().find(e=>e.k===`stop`);if(v&&v.k===`stop`&&!this.fast){let e=Sx(),t=Sx().setFromMatrixPosition(this.w.train.loco.m);v.p.pos(v.s,e);let n=e.clone().sub(t).setY(0).normalize(),r=t.y+22;for(let e=0;e<300;e+=12)r=Math.max(r,this.w.hf.height(t.x+n.x*e,t.z+n.z*e)+20-e*.02);this.vista={t:0,H:r,L:t,D:n,N:e},this.w.env.rainT=this.w.env.extraFogT=0,this.w.env.set({...f3.dusk,zen:2373471,hor:0xd9926c,fog:9273232,fogSun:0xe9a274,fogD:.0011,fogH:150,sunI:1.5,envI:.85,el:7,exp:.92,stars:.6},!1,1.5),this.nightT=.8}(this.show||this.vista)&&_.firstElementChild?.classList.add(`hide`),this.bind(_,{nx:()=>this.start(p),day:()=>{this.title(),this.day()},map:()=>{this.title(),this.map()},shop:()=>{this.title(),this.shop()},home:()=>this.title()})}growRow(e){let t=this.grew,n=``;if(t){let e=ae(t[2]),r=e>ae(t[1]),i=e?O[e-1]:0,a=O[e]??t[2];n=`<div class="gr ${r?`up`:``}"><span>${xe.find(e=>e.id===t[0]).name}</span><em><u style="width:${a>i?Math.min(100,100*(t[2]-i)/(a-i)):100}%"></u></em><b>${C.town}${e}</b></div>`}return this.rec&&=(n+=`<div class="gr up"><b>${C.stamp}${this.rec}</b></div>`,``),e.length&&(n+=`<div class="gr up"><b>${C.car}${e.join(`、`)}</b></div>`),this.grew=null,n}tick(e){if(this.mid)return;this.st===`load`&&(e=0),this.T+=e;let t=this.w,n=this.sim;if(this.ui,this.st===`pause`)return;if(x4.uGlA.value=0,(this.talkT-=e)<=0&&this.talkQ.length){let e=this.talkQ.shift();this.said.delete(e),this.talk(e)}for(let t of this.walkers)t.t>900||(t.on?(t.p.done||!t.p.path.length)&&(t.on=!1,t.t=999,t.end?.()):(t.t-=e)<=0&&(t.on=!0,t.go()));for(let t of this.folk)t.p.g.visible&&t.p.update(e);if(this.st===`title`||this.st===`shop`||this.st===`map`||this.st===`day`||this.st===`garage`){this.toot-=e,n.whistle=this.toot>0?.9:0,this.titleT+=e;let r=this.leave;r?(r.t+=e,n.brake=0,n.reg=n.v<(n.s>178?1:2.5)?.6:.1,t.heavy=3,t.shake=Math.max(t.shake,.3),this.greet(e)):(n.reg=0,n.brake=1),n.P=8.6,n.bed=.6,n.W=.7,n.step(e),this.place(e),this.waving(e),this.showroom(e),t.steam(e,n,n.whistle)}else this.st===`drive`||this.st===`load`?this.drive(e):(n.reg=0,n.brake=1,n.step(e),this.place(e),t.steam(e,n,0),t.view(e,n.path,n.s,n.facing,1,n.v,!1),this.st===`result`&&this.show?this.reveal(e):this.st===`result`&&this.vista&&this.vista.t<3.6?this.far(e):this.st===`result`&&this.resultT>=0&&this.tally(e));this.bolts&&(this.bolt-=e)<0&&(this.bolt=7+Math.random()*9,t.env.flash=.7+Math.random()*.6,this.au.burst(.01,1,.01,0),setTimeout(()=>this.au.thunder(.5+Math.random()*.6),500+Math.random()*1300)),this.night=L(this.night,this.nightT,.4,e),t.lights(this.night),n.wet=L(n.wet,this.slick?.95:this.wetT,1.5,e),this.flash>0&&(this.flash-=e);let r=n.tune.diesel,i=t.mode===0?1:t.mode===1?.85:.55,a=n.path;this.au.update(e,{v:n.v,reg:n.reg,P:n.P,brake:n.airFail?0:n.bc[0],whistle:n.P>1?n.whistle:0,popping:n.popping&&!r,inj:n.injector,bed:n.bed,slip:n.slip,over:n.over,rain:t.env.rainAmt,wind:t.env.rainAmt*.7+N(120,240,t.cam.position.y)*.35,bugs:this.bugs*(1-t.env.rainAmt),river:a===P?R(1-Math.abs(n.s-666)/70):0,near:i,tunnel:t.inTunnel,hand:n.hand*(1-n.handHeat*.5),diesel:r,birds:this.birds*(1-t.inTunnel),train:1})}showroom(e){let t=this.w,n=this.st===`garage`?bx[this.pickCar]:null,r=this.st===`shop`?this.sel:`loco`,i=t.train,a=n?n.show&&n.show!==`diesel`&&n.ok(this.save)?i.cars.length-1:0:r===`coach`||r===`view`?Math.max(this.coachAt(),1):0,o=.84+Math.sin(this.titleT*.11)*.26+this.orbit,s=this.st===`shop`||!!n,c=s?7.4:8.6,l=i.cars[a],u=s?1.9:1.35,d=1-(1-Math.min(1,this.titleT/3.5))**3,f=Sx(Math.sin(o)*(c+(1-d)*5)*-1,u+(1-d)*2+.35*Math.sin(this.titleT*.17),-Math.cos(o)*(c+(1-d)*4)-.4).applyMatrix4(l.m),p=Sx(s?0:.6,s?1:1.75,s?0:1.2).applyMatrix4(l.m);if(f.y=Math.max(f.y,t.hf.height(f.x,f.z)+.5),this.leave){let e=this.leave;e.P??=f.clone(),f.lerpVectors(e.P,f,N(2.4,5.5,e.t))}t.override={p:f,t:p,fov:s?46:44};let m=this.st===`shop`?Ex[this.sel]:void 0,h=this.st===`shop`?this.mark:null;if(m&&(f.set(-Math.sin(o)*m[3],m[1]*.55+.7,m[2]-Math.cos(o)*m[3]).applyMatrix4(l.m),p.set(m[0]*.4,m[1]-.62,m[2]).applyMatrix4(l.m)),this.pump2>0&&(this.pump2-=e,f.lerp(p,Math.sin(Math.max(0,this.pump2)/.4*Math.PI)*.12)),t.view(e,this.sim.path,this.sim.s,1,1,0,!1),this.st===`shop`){let n=i5[this.sel],r=this.glowT+=e;x4.uGl0.value.set(n[0],n[1],n[2],1).applyMatrix4(l.m).setW(n[6]),x4.uGl1.value.set(n[3],n[4],n[5]).applyMatrix4(l.m),x4.uGlA.value=r<2.1?(.5-.5*Math.cos(r*6))*(1.5-r*.5)/t.env.cur.exp:0}if(h&&(h.classList.toggle(`on`,!!m),m)){let e=Sx(m[0],m[1],m[2]).applyMatrix4(l.m).project(t.cam);h.style.transform=`translate(${(e.x*.5+.5)*innerWidth}px,${(.5-e.y*.5)*innerHeight}px)`}}tally(e){this.vista&&this.far(e),this.resultT+=e;let t=this.resultT,n=this.ui.el.scr;n.querySelectorAll(`[data-w]`).forEach((e,n)=>{t>.25+n*.28&&!e.style.width&&(e.style.width=e.dataset.w+`%`,this.au.click())});let r=n.querySelector(`#pay`);if(r&&(r.textContent=String(Math.round((n.pay??0)*N(.6,1.9,t)))),t>2&&t<90){let e=n.querySelector(`.st`);e&&!e.classList.contains(`go`)&&(e.classList.add(`go`),this.au.stamp(),this.au.coin(5))}}drive(e){let t=this.w,n=this.sim,r=this.ui,i=r.inp,a=this.step;if(this.ghostK=``,this.failWhy){this.failT+=e,n.u=n.u.map(t=>t*Math.exp(-e*2.4)),this.failWhy===`derail`&&(n.roll=n.roll.map((t,n)=>L(t,(Math.sign(t)||1)*(.1+.24*R(Math.abs(t)*8)+n*.02),3,e))),n.reg=0;for(let t=0;t<n.n;t++)n.q[t]+=n.u[t]*e;this.place(e),t.view(e,n.path,n.s,n.facing,1,n.v,!1),this.failT>1.5&&this.failCard();return}this.auto&&this.pilot(e);let o=this.halt;if(this.halt=0,this.waving(e),this.coalT-=e,this.clk+=this.dw?0:e,this.dw){if(n.reg=0,n.brake=1,n.sand=!1,n.whistle=n.P>1?i.whistle:0,n.injector=!1,n.u.fill(0),this.rear>0&&(n.bed=L(n.bed,.8,.5,e),n.W=L(n.W,.82,.6,e),n.sandLeft=L(n.sandLeft,1,.8,e),n.P=L(n.P,Math.max(n.P,9),.4,e)),this.dw.t+=e,this.dw.t>3&&this.dw.t<90&&!this.dw.quiet&&r.act(this.dw.t>5?C.play:null),this.dw.t>2.2&&this.dw.end()||this.dw.t>60&&!this.dw.quiet){let e=this.dw.fin;this.dw=null,r.act(null),t.override=null;for(let e of this.walkers)e.t<=900&&!(e.t>5&&!e.on)&&(e.t=999,e.p.path.length&&(e.p.path=[]),e.end?.());if(e(),this.st!==`drive`)return}}else n.reg=this.grab||o?0:i.reg,n.brake=Math.max(o,this.grab?this.grabB:0,i.brake),n.sand=i.sand,n.whistle=n.tune.diesel||n.P>1?i.whistle:0,n.hand=L(n.hand,+!!i.hand,6,e),n.injector=i.inj;let s=n.drag;this.pushing&&(n.drag=Math.max(s,.28)),n.step(e),this.pushing&&(n.drag=s),this.place(e);for(let t of this.ev)(t.done||t.p!==n.path)&&t.e.k!==`runaway`||t.done||t.upd(e);if(this.failWhy)return;{let r=this.m.job;this.armT>0&&(this.armT-=e);for(let r of t.train.cars)if(r instanceof yb&&(r.out=L(r.out,+(this.armT>0),this.armT>0?16:5,e),r.arm.rotation.y=1.5*(1-r.out)),r instanceof vb){let i=t.train.cars.indexOf(r);r.lean=L(r.lean,R((n.roll[i]??0)*2.2,-.2,.2),4,e),r.logs.rotation.z=r.lean*.5,r.logs.position.x=-r.lean*.35}r===`log`&&(this.tumble(e),n.over>.93&&!this.dw&&this.spill((n.over-.9)*46*e))}{let t=this.rookie?1.3:.4;this.roll=Math.abs(n.v)<.3?0:this.roll+e,n.kick=I(this.m.job===`log`?1.8:3.4,t,N(9,15,this.roll))}this.greet(e),this.side.update(e,n.whistle,n.s,n.path===P,()=>{this.bonus(5),this.ui.buzz(15)}),a.k===`stop`&&!this.spawned.has(a.st.id)&&a.p===n.path&&a.s-n.s<280&&(this.spawned.add(a.st.id),this.crowd(a.st,a.load===`on`?`wait`:`off`));for(let e=this.folk.length-1;e>=0;e--){let r=this.folk[e];r.path===n.path&&n.s-r.s>190&&(t.sc.remove(r.p.g),r.p.rig.mesh.skeleton.dispose(),this.folk.splice(e,1))}a.k===`stop`&&a.load===`meet`&&this.meet(e,a);let c=Math.abs(n.v),l=n.v*n.facing;this.still=c<.06?this.still+e:0,this.crawl=c<.7?this.crawl+e:0;let u=null,d=a.k===`switch`&&this.sw===1,f=d||n.rev!==n.facing;if(!this.dw){if(a.k===`stop`&&a.p===n.path)u=a.s-n.s,this.still>.45&&Math.abs(u)<12?(this.arrive(a,u),u=null,this.grab=!1):(this.still>1.5&&u>=12&&u<70&&i.reg<.1&&this.talk(`short`,9),u<-12&&(f=!0,c<3&&this.talk(`over`,12),n.rev===n.facing&&c<.3&&this.hint(`rev`)),u<-170&&this.fail(`missed`),u<200&&u>40&&this.m.id===`m1`&&this.talk(`t_stop`,60));else if(a.k===`switch`&&a.p===n.path){u=null;let e=a.p.len-120;if(n.s>e-170&&this.talk(`sw1`,999),this.sw===0){let t=e+3-this.rear,r=n.path.len-1.4-this.front;c>.3&&this.slow(t+(r-t)*.35,r)}this.rear>e+3&&(this.still>.3&&this.sw===0&&(this.sw=1,this.au.ratchet(),this.au.clank(.7),this.talk(a.line,5,!0)),this.sw===0&&this.hint(i.reg>.05?`regDown`:`brkUp`)),d&&(this.hint(i.reg>.05?`regDown`:`rev`),r.el.rev.classList.add(`need`))}else a.k===`pass`&&n.path===a.p&&n.s>a.s?this.advance():a.k===`spur`&&n.path===pe&&n.s>F&&this.still>.7&&(this.i++,this.talk(`saved`,5,!0),this.au.play(`dawn`,2),n.drag=0,this.hold(()=>this.dw.t>4.5,()=>this.finish()))}if(d||r.el.rev.classList.remove(`need`),r.el.rev.classList.toggle(`hide`,!f),n.derail){this.fail(`derail`);return}let p=n.path.len-1.4;if(this.front>p&&n.path!==pe){if(c>2.4){this.fail(`buffer`);return}l>0&&(n.u.fill(0),n.q=n.q.map(e=>e-(this.front-p)*n.facing))}else a.k===`switch`&&this.front>p-26&&c>1.5&&this.talk(`buffer`,6);if(l<-.25&&n.rev===n.facing?(this.backS+=c*e,this.backS>1.5&&this.talk(`back`,9),this.backS>70&&this.fail(`back`)):l>=0&&(this.backS=0),n.rev!==n.facing&&c>.3&&this.sw!==1&&(u!==null&&u>190||n.facing>0&&n.tail<4)){this.fail(`back`);return}n.slip>.35&&this.talk(`slip`,14),n.over>1.02&&this.talk(`fast`,9);let m=n.path.at(n.path.g,n.s);!n.tune.diesel&&c<.3&&i.reg>.6&&n.P<5&&m>.02&&this.talk(`stall`,15),c>.3&&(Math.abs(n.acc)>1.3&&!((this.launch>0||this.roll<15&&n.acc*n.rev>0)&&n.brake<.1)&&(this.sc[0]-=8*e),n.slip>.3&&(this.sc[0]-=3*e),n.over>.97&&this.m.job!==`log`&&(this.sc[1]-=(n.over-.9)*(n.bend&&n.s>n.bend.a-20&&n.s<n.bend.b+40?4:38)*e)),this.save.km;let h=Math.floor((n.s+2)/9.6);h!==this.joint&&(this.joint=h,this.au.clack(c,t.mode===2?.5:1),t.mode===0&&(t.shake=Math.max(t.shake,R(c/14)*.5))),n.over>1&&(t.shake=Math.max(t.shake,(n.over-.95)*2)),t.steam(e,n,n.whistle),t.view(e,n.path,n.s,n.facing,1,n.v,r.drag),this.teach(u,c),this.help(e,c,u),r.vig((n.over-.98)*2.2),this.fast||r.ghost(this.saw?.on&&+this.T>=0&&this.saw.n===0&&this.saw.p<.3?`saw`:this.dw||this.failWhy||this.st!==`drive`?``:this.ghostK,e),++this.hudN%2==0&&!this.fast&&this.hud(this.hudN%10==0,u)}come=-1;greet(e){if(this.come<0)return;let t=this.w,n=xe[0],r=t.opp;if(this.oppOn||this.sim.path!==P||this.sim.s>400){this.come=-1,this.oppOn||(r.g.visible=!1);return}let i=Math.min(9,Math.sqrt(Math.max(0,this.come-32)*2*.55));if(this.come-=i*e,r.dist+=i*e,r.drv=r.dist/.42,r.place(P,r.off.map(e=>this.come+e),-1,[],R(i/12),this.T,u6(n)),i>.5&&Math.random()<.1&&this.au.clack(i,.5),this.T>.9&&!this.said.has(`horn`)){this.said.set(`horn`,this.T);for(let[e,t]of[[311,0],[370,0],[311,.55],[370,.55]])this.au.tone(e,.42,.07,`sawtooth`,0,.5,t,.03)}}meet(e,t){let n=this.w,r=u6(t.st),i=this.clk>t.par;if(!this.oppOn){if(t.s-this.sim.s>260&&!this.dw)return;this.oppOn=!0,n.opp.setup(this.sim.tune.diesel?[`steam`,`tender`,`wood`]:[`diesel`,`wood`,`view`]);for(let e of n.opp.cars)e.dirt=.3;n.opp.g.visible=!0,this.oppS=i?t.s+6:t.s+230,this.oppV=0}let a=!!this.dw&&this.dw.t>(i?1.5:.2),o=a?this.oppS<t.s-60?9:7.2:0;if(this.oppV=L(this.oppV,o,a?.7:2,e),this.oppS-=this.oppV*e,n.opp.dist-=this.oppV*e*-1,n.opp.drv=n.opp.dist/.42,n.opp.place(P,n.opp.off.map(e=>this.oppS+e),-1,[],R(this.oppV/12),this.T,r),a&&this.oppV>1&&Math.random()<.3){let e=n.opp.cars[0],t=Sx(0,2.6,-1.6).applyMatrix4(e.m);n.puffs.add(t.x,t.y,t.z,0,3,0,{life:1.4,s0:.2,s1:1.5,a:.22,col:[.2,.2,.2]})}if(a&&this.dw.t>1.2&&!this.said.has(`horn`)){this.said.set(`horn`,this.T);for(let[e,t]of[[311,0],[370,0],[311,.55],[370,.55]])this.au.tone(e,.42,.09,`sawtooth`,0,.5,t,.03)}this.oppV>.5&&Math.random()<.12&&this.au.clack(this.oppV,R(1-Math.abs(this.oppS-this.sim.s)/60)*.8)}clearAhead(e){let t=this.sim;return(e===null||e>11)&&t.rev===t.facing&&this.sw!==1&&!t.airFail&&!this.ev.some(e=>e.e.k===`signal`&&e.haz&&!e.done&&e.p===t.path&&e.s-this.front<70&&e.s>this.front-5)}teach(e,t){let n=this.sim,r=this.ui.inp;if(this.dw||this.ghostK)return;let i=!this.save.stars.m1||this.redo||/^m\d$/.test(this.m.id)&&!this.save.stars[this.m.id],a=t*t/(i?.84:1.7)+Math.min(i?16:6,t*4+1.5),o=!!n.path&&n.path.at(n.path.g,n.s)*n.facing>.015;if(this.handed&&t>.3&&(e===null||e>200))this.hint(`regUp`);else if(e!==null&&n.rev!==n.facing&&this.sw!==1)e>12?t>.3?this.slow(0):this.hint(`rev`):e>-4?t>.15&&this.slow(0):t<.3?this.hint(r.brake>.1?`brkDown`:`regUp`):t>3&&r.reg>.06?this.hint(`regDown`):this.slow(-e);else if(e!==null&&e<-12)t>.3&&this.slow(0);else if(n.v*n.facing<-.3&&n.rev===n.facing)r.brake<.6&&this.hint(`brkUp`);else if(e!==null&&t>.3&&e>1&&e<a){if(this.slow(e),i&&!this.ghostK&&e>24&&r.brake>.08&&r.reg<.06){let r=-n.acc*Math.sign(n.v||1);r>.1&&t*t/(2*r)<e*.6-8&&this.hint(`brkDown`)}}else if(!(n.over>1&&!n.airFail&&(r.reg>.06?this.hint(`regDown`):r.brake<.4&&this.hint(`brkUp`),this.ghostK))){if(t<.7&&this.crawl>(i?.6:5)&&this.clearAhead(e)){if(o&&r.reg<.5){this.talk(`t_reg`,30),this.hint(`regUp`);return}if(r.brake>.1){this.talk(`t_brk`,30),this.hint(`brkDown`);return}if(r.reg<.3||this.crawl>7&&r.reg<.9&&n.slip<.3){this.talk(`t_reg`,30),this.hint(`regUp`);return}}if(this.i===0&&t>1.2&&this.talk(`t_go`,999),!(e!==null&&e<a)){if(!n.tune.diesel){if(n.bed<(i?.4:.26)){this.talk(`t_coal`,40),this.hint(`coal`);return}if(n.W<.22){this.talk(`t_water`,40),this.hint(`water`);return}}n.slip>.5&&(n.sandLeft>.02?this.hint(`sand`):r.reg>.55&&this.hint(`regDown`))}}}slow(e,t=0){let n=this.sim,r=this.ui.inp,i=Math.abs(n.v);if(i<.15||e>i*i/.84+Math.min(16,i*4+1.5)+(t?25:0))return;if(r.reg>.06){this.hint(`regDown`);return}let a=Math.max(.04,-n.acc*Math.sign(n.v||1));r.brake<.95&&i*i/(2*a)>e+(t?1:5)||i<1.4&&r.brake<.3&&!t&&n.path.at(n.path.g,n.s)*Math.sign(n.v||1)>.012&&e<16?this.hint(`brkUp`):t&&r.brake>.08&&a>.1&&i*i/(2*a)<e-12&&this.hint(`brkDown`)}hud(e,t=null){let n=this.sim,r=this.ui,i=Math.abs(n.v),a=this.step,o=99,s=0,c=!1;if(n.path)for(let e=0;e<26+i*i/.9;e+=7){let t=n.s+e;if(t>n.path.len)break;let r=n.lim(n.path,t);e<60&&(o=Math.min(o,r)),i>Math.sqrt(r*r+.84*e)*.86&&(!s||r<s)&&(s=r)}c=n.over>.98||s>0&&i>s*1.1,r.limit(s?Math.max(10,Math.floor(s*Cx/5)*5):0,c),r.gauges({P:n.tune.diesel?8+n.reg*2:n.P,bed:Math.min(1,n.bed),W:n.W,v:i*Cx,vmax:o*Cx,reg:n.reg,brake:n.brake,slip:n.slip,sand:n.sandLeft,handHeat:n.handHeat,diesel:n.tune.diesel,low:n.lowWater,solo:this.solo,hw:this.knows(`water`),hb:this.knows(`coal`)});let l=-n.acc*Math.sign(n.v||1);if(r.stopMeter(t!==null&&t<95&&t>-40&&!this.dw?t:null,t!==null&&l>.12?t-i*i/(2*l):null),!e)return;this.rm.mini(r.el.minic,this.here(),this.T);let u=``,d=a;for(let e=this.i;e<this.m.steps.length&&d.k===`pass`;e++)d=this.m.steps[e];if(d.k===`stop`){let e=0;for(let t=this.leg;t<this.legs.length;t++){let r=this.legs[t],i=t===this.leg?n.s:r.a;if(r.p===d.p&&d.s<=r.b+1&&d.s>=r.a){e+=d.s-i;break}e+=r.b-i}let t=d.par-this.clk,r=Math.floor(Math.abs(t)/60),i=String(Math.floor(Math.abs(t)%60)).padStart(2,`0`);u=`<span>${d.st.name}</span><b${e<-3?` class="late">${C.rev}`:`>`}${e>1e3?(e/1e3).toFixed(1)+` km`:e<-3?Math.round(-e)+` m`:Math.max(0,Math.round(e))+` m`}</b><span class="${t<0?`late`:``}">${C.clock}${r}:${i}</span>`}else d.k===`switch`?u=this.sw?`<span>${C.rev}</span>`:`<span>${C.sw}</span><b>${Math.max(0,Math.round(d.s-n.s))} m</b>`:d.k===`spur`&&n.airFail&&(u=`<span>避難側線</span><b>${Math.max(0,Math.round(me-n.s))} m</b>`);this.m.job===`log`?u+=`<span class="${this.sc[1]<60?`late`:``}">${C.log}${Math.round(this.sc[1])}%</span>`:this.m.job===`mail`&&(u+=`<span>${C.bag}${this.bags[0]}</span>`),r.goal(this.dw?``:u)}bad=``;pilot(e){let t=this.sim,n=this.w.train.cars,r=this.ui.inp,i=this.step,a=Math.abs(t.v);if(r.whistle=0,r.hand=!1,r.sand=!1,this.saw?.on){this.sawMove(Math.sin(this.T*7)>0?innerWidth*.03:-innerWidth*.03);return}if(this.dw)return;if(i.k===`switch`&&this.sw===1){r.reg=0,r.brake=1,a<.05&&this.reverser(),this.ui.sync();return}let o=this.m.steps.slice(this.i).find(e=>e.k!==`pass`),s=o.k===`spur`?1e4:o.p===t.path?o.s-t.s:1e4,c=14;for(let e of this.ev){if(e.done||e.p!==t.path||this.bad===`blind`&&e.e.k!==`cross`)continue;let i=e.s-this.front;if(e.e.k===`cross`&&i<150&&i>60&&(r.whistle=1),(e.e.k===`animal`||e.e.k===`cow`)&&e.haz&&i<170&&i>0&&(r.whistle=1),e.e.k===`signal`&&e.haz&&(i<45&&a<.1&&(r.whistle=1),c=Math.min(c,Math.sqrt(.7*Math.max(0,i-14)))),e.e.k===`tree`&&e.haz&&(c=Math.min(c,Math.sqrt(.7*Math.max(0,i-9)))),e.e.k===`bag`&&this.bad!==`whistle`){let r=n.findIndex(e=>e instanceof yb),i=e.s-(t.S()[r]+1.5);i>0&&i<a*.5&&this.armT<=0&&this.ui.onAct()}e.e.k===`rock`&&i<170&&i>-30&&e.haz&&(c=Math.min(c,i>25&&this.still<.1&&!this.said.has(`rock_push`)?Math.sqrt(.7*Math.max(0,i-22)):2.4))}if(this.bad===`whistle`&&(r.whistle=0),this.bad===`fast`)c=20;else for(let e=0;e<120;e+=6){let n=t.s+e;n<t.path.len&&(c=Math.min(c,Math.sqrt((t.lim(t.path,n)*.93)**2+.6*e)))}if(t.airFail){r.reg=0,this.bad!==`none`&&(this.pump=t.handHeat>.5?!1:t.handHeat<.15||this.pump,r.hand=this.pump&&a>9.3,r.sand=r.hand&&a>11.5),t.s>2080&&t.s<2200&&this.bad!==`whistle`&&(r.whistle=1),this.ui.sync();return}c=Math.min(c,Math.sqrt(.8*Math.max(s-.5,0))),this.m.id===`m4`&&(c=Math.min(c,9)),this.m.job===`log`&&this.bad!==`fast`&&(c=Math.min(c,8.5)*.9);let l=+t.path.at(t.path.g,t.s),u=c-a;r.reg=u>0?Math.min(.95,.25+u*.35+Math.max(0,l)*8):0,r.brake=u<-.25?Math.min(1,-u*.45+Math.max(0,-l)*5):0,s<6&&a<.4&&s>.4&&(r.reg=.35+l*8,r.brake=0),(s<.4||c<.06)&&(r.reg=0,r.brake=1),(t.slip>.1||this.slick)&&(r.sand=!0),r.reg>0&&(r.reg=Math.min(r.reg,.93*t.mu()*134e3/(43e3*Math.min(1,7.4/Math.max(.1,a))*Math.min(1.06,t.P/9.5)))),t.bed<.6&&this.bad!==`nofire`&&this.coal(),r.inj=t.W<.35||r.inj&&t.W<.6,this.ui.sync()}pump=!0;info(){let e=this.sim;return{st:this.st,m:this.m.id,i:this.i,s:+e.s.toFixed(1),v:+(e.v*Cx).toFixed(1),P:+e.P.toFixed(1),W:+e.W.toFixed(2),bed:+e.bed.toFixed(2),clk:+this.clk.toFixed(0),dw:!!this.dw,sc:this.sc.map(e=>+e.toFixed(0)),earn:this.earn,cash:this.save.cash,over:+e.over.toFixed(2),...this.w.stats,tier:this.w.step}}};async function s5(e,t,n,r,i,a){let o=new URLSearchParams(location.search),s=new p8(document.getElementById(`c`),r,i);s.auto=n.set.q<0&&!o.has(`q`),await s.build(t=>e.prog(t*.6)),(await b.folk).forEach((e,t)=>E8(`h`+t,e)),await s.light();let c=new o5(s,e,t),l=performance.now(),u=!1;e.prog(.62),await we(),await s.compile(),e.prog(.7),c.tick(0),await s.first(t=>e.prog(.7+t*.1));{let e=window.Capacitor?.Plugins?.App;e?.addListener(`backButton`,()=>c.back()),c.onExit=()=>e?.exitApp()}addEventListener(`resize`,()=>{s.resize(),u&&s.render(0)}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(c.pause(),t.suspend()):(l=performance.now(),c.st!==`pause`&&t.resume())});let d={},f={reg:0,brake:0};addEventListener(`keydown`,n=>{if([`Space`,`Tab`,`ArrowUp`,`ArrowDown`].includes(n.code)&&n.preventDefault(),n.repeat)return;d[n.code]=!0,t.start();let r=e.inp;switch(n.code){case`KeyW`:f.reg=1;break;case`KeyS`:f.reg=-1;break;case`ArrowUp`:f.brake=1;break;case`ArrowDown`:f.brake=-1;break;case`Space`:r.whistle=1;break;case`KeyF`:r.sand=!0;break;case`KeyV`:r.inj=!0;break;case`KeyH`:r.hand=!0;break;case`KeyC`:c.coal();break;case`ArrowLeft`:case`KeyA`:for(let e=0;e<4;e++)c.sawMove(-innerWidth);break;case`ArrowRight`:case`KeyD`:for(let e=0;e<4;e++)c.sawMove(innerWidth);break;case`KeyR`:c.st===`drive`&&c.reverser();break;case`Digit1`:c.camera(0);break;case`Digit2`:c.camera(1);break;case`Digit3`:c.camera(2);break;case`Tab`:c.camera();break;case`KeyM`:document.getElementById(`route`)?c.resume():c.route();break;case`Escape`:case`KeyP`:c.back();break;case`Enter`:{let e=document.querySelector(`#scr .hot, #scr .pl`);c.st===`drive`?c.ui.onAct():e?.click()}}}),addEventListener(`keyup`,t=>{d[t.code]=!1;let n=e.inp;(t.code===`KeyW`&&f.reg>0||t.code===`KeyS`&&f.reg<0)&&(f.reg=0),(t.code===`ArrowUp`&&f.brake>0||t.code===`ArrowDown`&&f.brake<0)&&(f.brake=0),t.code===`Space`&&(n.whistle=0),t.code===`KeyF`&&(n.sand=!1),t.code===`KeyV`&&(n.inj=!1),t.code===`KeyH`&&(n.hand=!1)}),s.gl.setAnimationLoop(()=>{let t=performance.now(),n=(t-l)/1e3;if(l=t,c.fast)return;let r=Math.min(.05,n);for(let t of[`reg`,`brake`])f[t]&&(e.inp[t]=Math.min(1,Math.max(0,e.inp[t]+f[t]*r*.7)),e.sync());(u=c.st===`pause`)?s.dirty&&s.render(0):c.mid||(c.tick(r),s.render(r),!document.hidden&&!c.busy&&s.perf(n))});let p=performance.now();return Object.assign(window,{__game:{g:c,w:s,ui:e,au:t,MISSIONS:te,STEPS:f8,loadMs:p,wipe:se,ready:!0,info:()=>c.info(),go:(e,t=0)=>{c.fast=!0,c.start(te[e],t),c.fast=!1},job:(e,t=``,n=0,r=``)=>{let i=`2026-01-01`;for(let a=0;a<400;a++,i=M(i,1)){let a=T(i,3).find(n=>n.intro===`d_`+e&&(!t||n.mood===t));if(a)return r&&(a.look=r),c.fast=!0,c.start(a,n),c.fast=!1,a.name+` `+a.mood}return`沒有`},run:(e,t)=>{c.fast=!0;let n=0,r=t?Function(`g`,`return `+t):null;for(;n<e&&(c.tick(1/60),n+=1/60,!r?.(c)););c.fast=!1,s.cut();for(let e=0;e<60;e++)s.env.update(Math.min(.25,n/60),s.cam.position,s.look);return n}}}),c.menu(a(s)),c.warm().then(()=>{window.__game.hotMs=performance.now()}),c}export{s5 as boot};