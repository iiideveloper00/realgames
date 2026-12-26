(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var dr=`attached`,es=1e3,sl=1001,ru=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,ee=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,ie=35840,N=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,P=2302,ut=2303,dt=2400,ft=2401,F=2402,pt=3200,mt=3201,ht=`srgb`,gt=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=35048,St=2e3;function Ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var wt={};function Tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in wt||(wt[t]=!0,I(...e))}var tn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=1234567,on=Math.PI/180,sn=180/Math.PI;function cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function ln(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function pn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var mn={DEG2RAD:on,RAD2DEG:sn,generateUUID:cn,clamp:ln,euclideanModulo:un,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:dn,damp:function(e,t,n,r){return dn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(un(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(an=e);let t=an+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*on},radToDeg:function(e){return e*sn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pn,denormalize:fn},hn=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new R,vn=new gn,yn=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new yn,xn=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return en(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return en(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=Ct(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new R,or=class e extends nn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=sl,i=sl,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=cn(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new hn(0,0),this.repeat=new hn(1,1),this.center=new hn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x-=Math.floor(e.x);break;case sl:e.x=e.x<0?0:1;break;case ru:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y-=Math.floor(e.y);break;case sl:e.y=e.y<0?0:1;break;case ru:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this.w=ln(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this.w=ln(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=new or({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=sl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=sl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fr=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new R,mr=new fr,hr=new R(0,0,0),gr=new R(1,1,1),_r=new R,vr=new R,yr=new R,br=new fr,xr=new gn,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ln(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ln(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new R,Er=new gn,ei=new fr,ti=new R,ni=new R,ri=new R,ii=new gn,ai=new R(1,0,0),oi=new R(0,1,0),si=new R(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new Sr,r=new gn,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fr},normalMatrix:{value:new yn}}),this.matrix=new fr,this.matrixWorld=new fr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?L(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fi.DEFAULT_UP=new R(0,1,0),fi.DEFAULT_MATRIX_AUTO_UPDATE=!0,fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var bi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=un(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=gi[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return Cn.workingToColorSpace(xi.copy(this),e),Math.round(ln(xi.r*255,0,255))*65536+Math.round(ln(xi.g*255,0,255))*256+Math.round(ln(xi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=ht){Cn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi);let n=dn(_i.h,vi.h,t),r=dn(_i.s,vi.s,t),i=dn(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new bi;bi.NAMES=gi;var Si=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new R,wi=new R,Ti=new R,Ei=new R,ea=new R,ta=new R,na=new R,ra=new R,ia=new R,aa=new R,oa=new sr,sa=new sr,ca=new sr,la=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return!wa(t,ma,ha,ga,xa)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,ma,ha,ga,xa))?!1:(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],wa(t,ma,ha,ga,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new R,new R,new R,new R,new R,new R,new R,new R],fa=new R,pa=new ua,ma=new R,ha=new R,ga=new R,_a=new R,va=new R,ya=new R,ba=new R,xa=new R,Sa=new R,Ca=new R;function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new R,Ea=new hn,eo=0,to=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),r=pn(r,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},z=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},io=new ua,ao=new R,oo=new R,so=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?io.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ao,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(oo)),this.expandByPoint(ao.copy(e.center).sub(oo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},co=0,lo=new fr,uo=new fi,fo=new R,po=new ua,mo=new ua,ho=new R,go=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new yn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lo.makeRotationFromQuaternion(e),this.applyMatrix4(lo),this}rotateX(e){return lo.makeRotationX(e),this.applyMatrix4(lo),this}rotateY(e){return lo.makeRotationY(e),this.applyMatrix4(lo),this}rotateZ(e){return lo.makeRotationZ(e),this.applyMatrix4(lo),this}translate(e,t,n){return lo.makeTranslation(e,t,n),this.applyMatrix4(lo),this}scale(e,t,n){return lo.makeScale(e,t,n),this.applyMatrix4(lo),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new z(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,po.min),this.boundingBox.expandByPoint(ho),ho.addVectors(this.boundingBox.max,po.max),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(po.min),this.boundingBox.expandByPoint(po.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(po.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(po.min,mo.min),po.expandByPoint(ho),ho.addVectors(po.max,mo.max),po.expandByPoint(ho)):(po.expandByPoint(mo.min),po.expandByPoint(mo.max))}po.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ho.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ho));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ho.fromBufferAttribute(a,t),o&&(fo.fromBufferAttribute(e,t),ho.add(fo)),r=Math.max(r,n.distanceToSquared(ho))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let c=new R,l=new R,u=new R,d=new hn,f=new hn,p=new hn,m=new R,h=new R;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new R,y=new R,b=new R,x=new R;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ho.fromBufferAttribute(e,t),ho.normalize(),e.setXYZ(t,ho.x,ho.y,ho.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=new R,vo=new R,yo=new yn,bo=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_o.subVectors(n,t).cross(vo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_o),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yo.getNormalMatrix(e),r=this.coplanarPoint(_o).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xo=0,So=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new hn().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new hn().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Co=new R,wo=new R,To=new R,Eo=new R,t=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Co.copy(this.origin).addScaledVector(this.direction,t),Co.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wo.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(wo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(To),o=Eo.dot(this.direction),s=-Eo.dot(To),c=Eo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wo).addScaledVector(To,d),f}intersectSphere(e,t){if(e.radius<0)return null;Co.subVectors(e.center,this.origin);let n=Co.dot(this.direction),r=Co.dot(Co)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Co)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends So{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new bi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ns=new fr,rs=new t,is=new so,as=new R,os=new R,ss=new R,cs=new R,ls=new R,us=new R,ds=new R,fs=new R,ps=class extends fi{constructor(e=new go,t=new ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){us.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ls.fromBufferAttribute(s,e),a?us.addScaledVector(ls,r):us.addScaledVector(ls.sub(t),r))}t.add(us)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(i),rs.copy(e.ray).recast(e.near),is.containsPoint(rs.origin)===!1&&(rs.intersectSphere(is,as)===null||rs.origin.distanceToSquared(as)>(e.far-e.near)**2)||(ns.copy(i).invert(),rs.copy(e.ray).applyMatrix4(ns),(n.boundingBox===null||rs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ms(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ms(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ms(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ms(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ms(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,os),e.getVertexPosition(c,ss),e.getVertexPosition(l,cs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fs.copy(s),fs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fs);return c<n.near||c>n.far?null:{distance:c,point:fs.clone(),object:e}}(e,t,n,r,os,ss,cs,ds);if(u){let e=new R;la.getBarycoord(ds,os,ss,cs,e),i&&(u.uv=la.getInterpolatedAttribute(i,s,c,l,e,new hn)),a&&(u.uv1=la.getInterpolatedAttribute(a,s,c,l,e,new hn)),o&&(u.normal=la.getInterpolatedAttribute(o,s,c,l,e,new R),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new R,materialIndex:0};la.getNormal(os,ss,cs,t.normal),u.face=t,u.barycoord=e}return u}var hs=new sr,gs=new sr,_s=new sr,vs=new sr,ys=new fr,bs=new R,xs=new so,Ss=new fr,Cs=new t,ws=class extends ps{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=dr,this.bindMatrix=new fr,this.bindMatrixInverse=new fr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ua),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bs),this.boundingBox.expandByPoint(bs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new so),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,bs),this.boundingSphere.expandByPoint(bs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(r),e.ray.intersectsSphere(xs)!==!1&&(Ss.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Ss),this.boundingBox===null||Cs.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Cs))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;gs.fromBufferAttribute(r.attributes.skinIndex,e),_s.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(hs.copy(t),t.set(0,0,0,0)):(hs.set(...t,1),t.set(0,0,0)),hs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=_s.getComponent(e);if(r!==0){let i=gs.getComponent(e);ys.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(vs.copy(hs).applyMatrix4(ys),r)}}return t.isVector4&&(t.w=hs.w),t.applyMatrix4(this.bindMatrixInverse)}},Ts=class extends fi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Es=class extends or{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ec=new fr,tc=new fr,nc=class e{constructor(e=[],t=[]){this.uuid=cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new fr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new fr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:tc;ec.multiplyMatrices(i,t[r]),ec.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Es(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new Ts),this.bones.push(i),this.boneInverses.push(new fr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},rc=class extends to{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ic=new fr,ac=new fr,oc=[],sc=new ua,cc=new fr,lc=new ps,uc=new so,dc=class extends ps{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,cc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ic),sc.copy(e.boundingBox).applyMatrix4(ic),this.boundingBox.union(sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new so),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ic),uc.copy(e.boundingSphere).applyMatrix4(ic),this.boundingSphere.union(uc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(lc.geometry=this.geometry,lc.material=this.material,lc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(n),e.ray.intersectsSphere(uc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ic),ac.multiplyMatrices(n,ic),lc.matrixWorld=ac,lc.raycast(e,oc);for(let e=0,n=oc.length;e<n;e++){let n=oc[e];n.instanceId=i,n.object=this,t.push(n)}oc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Es(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fc=new so,pc=new hn(.5,.5),mc=new R,hc=class{constructor(e=new bo,t=new bo,n=new bo,r=new bo,i=new bo,a=new bo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fc)}intersectsSprite(e){return fc.center.set(0,0,0),fc.radius=.7071067811865476+pc.distanceTo(e.center),fc.applyMatrix4(e.matrixWorld),this.intersectsSphere(fc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mc.x=r.normal.x>0?e.max.x:e.min.x,mc.y=r.normal.y>0?e.max.y:e.min.y,mc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gc=class extends So{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new bi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_c=new fr,vc=new t,yc=new so,bc=new R,xc=class extends fi{constructor(e=new go,t=new gc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),yc.radius+=i,e.ray.intersectsSphere(yc)===!1)return;_c.copy(r).invert(),vc.copy(e.ray).applyMatrix4(_c);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);bc.fromBufferAttribute(l,n),Sc(bc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)bc.fromBufferAttribute(l,a),Sc(bc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sc(e,t,n,r,i,a,o){let s=vc.distanceSqToPoint(e);if(s<n){let n=new R;vc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cc=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wc=class extends or{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tc=class extends wc{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ec=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},el=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new z(c,3)),this.setAttribute(`normal`,new z(l,3)),this.setAttribute(`uv`,new z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tl=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new z(u,3)),this.setAttribute(`normal`,new z(d,3)),this.setAttribute(`uv`,new z(f,2));function _(n){let i=p,a=new hn,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new R,r=new R,i=new R;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new R;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new R;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new R,t=new R,n=new R,r=new R,o=new hn,s=new hn,c=new hn;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new z(i,3)),this.setAttribute(`normal`,new z(i.slice(),3)),this.setAttribute(`uv`,new z(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},rl=class e extends nl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},il=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new z(p,3)),this.setAttribute(`normal`,new z(m,3)),this.setAttribute(`uv`,new z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},al=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new z(p,3)),this.setAttribute(`normal`,new z(m,3)),this.setAttribute(`uv`,new z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ol(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(cl(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(cl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=ol(e[n]);for(let e in r)t[e]=r[e]}return t}function cl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ll(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var ul={clone:ol,merge:n},dl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pl=class extends So{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dl,this.fragmentShader=fl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ol(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new bi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new hn().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new yn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ml=class extends pl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hl=class extends So{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new bi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new hn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gl=class extends So{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_l=class extends So{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var bl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},xl=class extends bl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Sl=class extends bl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Cl=class extends bl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wl=class extends bl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=eu(n,t,g,y,r);i[p]=Tl(x,o,_,b,m)}return i}};function Tl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function El(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function eu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Tl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=El(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var tu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vl(t,this.TimeBufferType),this.values=vl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vl(e.times,Array),values:vl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yl(e.settings)&&(n.settings={inTangents:vl(e.settings.inTangents,Array),outTangents:vl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yl(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function nu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}tu.prototype.ValueTypeName=``,tu.prototype.TimeBufferType=Float32Array,tu.prototype.ValueBufferType=Float32Array,tu.prototype.DefaultInterpolation=lt;var r=class extends tu{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=ct,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends tu{constructor(e,t,n,r){super(e,t,n,r)}};iu.prototype.ValueTypeName=`color`;var au=class extends tu{constructor(e,t,n,r){super(e,t,n,r)}};au.prototype.ValueTypeName=`number`;var ou=class extends bl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gn.slerpFlat(i,0,a,c-o,a,c,s);return i}},su=class extends tu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}};su.prototype.ValueTypeName=`quaternion`,su.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends tu{constructor(e,t,n){super(e,t,n)}};cu.prototype.ValueTypeName=`string`,cu.prototype.ValueBufferType=Array,cu.prototype.DefaultInterpolation=ct,cu.prototype.InterpolantFactoryMethodLinear=void 0,cu.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends tu{constructor(e,t,n,r){super(e,t,n,r)}};lu.prototype.ValueTypeName=`vector`;var uu=class extends fi{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new bi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},du=new fr,fu=new R,pu=new R,mu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new hn(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new fr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hc,this._frameExtents=new hn(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(fu),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(du,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hu=new R,gu=new gn,_u=new R,vu=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fr,this.projectionMatrix=new fr,this.projectionMatrixInverse=new fr,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hu,gu,_u),_u.x===1&&_u.y===1&&_u.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,gu,_u.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hu,gu,_u),_u.x===1&&_u.y===1&&_u.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,gu,_u.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yu=new R,bu=new hn,xu=new hn,Su=class extends vu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(on*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(on*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yu.x,yu.y).multiplyScalar(-e/yu.z),yu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yu.x,yu.y).multiplyScalar(-e/yu.z)}getViewSize(e,t){return this.getViewBounds(e,bu,xu),t.subVectors(xu,bu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(on*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cu=class extends vu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wu=class extends mu{constructor(){super(new Cu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tu=class extends uu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Eu=class extends go{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ed=-90,td=1,nd=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Su(ed,td,e,t);r.layers=this.layers,this.add(r);let i=new Su(ed,td,e,t);i.layers=this.layers,this.add(i);let a=new Su(ed,td,e,t);a.layers=this.layers,this.add(a);let o=new Su(ed,td,e,t);o.layers=this.layers,this.add(o);let s=new Su(ed,td,e,t);s.layers=this.layers,this.add(s);let c=new Su(ed,td,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rd=class extends Su{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},id=RegExp(`[\\[\\]\\.:\\/]`,`g`),ad=`[^\\[\\]\\.:\\/]`,od=`((?:WC+[\\/:])*)`.replace(`WC`,ad),sd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ad),cd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ad),ld=RegExp(`^`+od+`([^\\[\\]:\\/]+)?`+sd+cd+`$`),ud=[`material`,`materials`,`bones`,`map`],dd=class{constructor(e,t,n){let r=n||fd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(id,``)}static parseTrackName(e){let t=ld.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ud.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function pd(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case ee:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}fd.Composite=dd,fd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fd.prototype.GetterByBindingType=[fd.prototype._getValue_direct,fd.prototype._getValue_array,fd.prototype._getValue_arrayElement,fd.prototype._getValue_toArray],fd.prototype.SetterByBindingTypeAndVersioning=[[fd.prototype._setValue_direct,fd.prototype._setValue_direct_setNeedsUpdate,fd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fd.prototype._setValue_array,fd.prototype._setValue_array_setNeedsUpdate,fd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fd.prototype._setValue_arrayElement,fd.prototype._setValue_arrayElement_setNeedsUpdate,fd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fd.prototype._setValue_fromArray,fd.prototype._setValue_fromArray_setNeedsUpdate,fd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function md(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hd(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var gd={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},B={common:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new hn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bi(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new bi(0xffffff)},opacity:{value:1},center:{value:new hn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},_d={basic:{uniforms:n([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:gd.meshbasic_vert,fragmentShader:gd.meshbasic_frag},lambert:{uniforms:n([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new bi(0)},envMapIntensity:{value:1}}]),vertexShader:gd.meshlambert_vert,fragmentShader:gd.meshlambert_frag},phong:{uniforms:n([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new bi(0)},specular:{value:new bi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gd.meshphong_vert,fragmentShader:gd.meshphong_frag},standard:{uniforms:n([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new bi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gd.meshphysical_vert,fragmentShader:gd.meshphysical_frag},toon:{uniforms:n([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new bi(0)}}]),vertexShader:gd.meshtoon_vert,fragmentShader:gd.meshtoon_frag},matcap:{uniforms:n([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:gd.meshmatcap_vert,fragmentShader:gd.meshmatcap_frag},points:{uniforms:n([B.points,B.fog]),vertexShader:gd.points_vert,fragmentShader:gd.points_frag},dashed:{uniforms:n([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gd.linedashed_vert,fragmentShader:gd.linedashed_frag},depth:{uniforms:n([B.common,B.displacementmap]),vertexShader:gd.depth_vert,fragmentShader:gd.depth_frag},normal:{uniforms:n([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:gd.meshnormal_vert,fragmentShader:gd.meshnormal_frag},sprite:{uniforms:n([B.sprite,B.fog]),vertexShader:gd.sprite_vert,fragmentShader:gd.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gd.background_vert,fragmentShader:gd.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:gd.backgroundCube_vert,fragmentShader:gd.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gd.cube_vert,fragmentShader:gd.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gd.equirect_vert,fragmentShader:gd.equirect_frag},distance:{uniforms:n([B.common,B.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gd.distance_vert,fragmentShader:gd.distance_frag},shadow:{uniforms:n([B.lights,B.fog,{color:{value:new bi(0)},opacity:{value:1}}]),vertexShader:gd.shadow_vert,fragmentShader:gd.shadow_frag}};_d.physical={uniforms:n([_d.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new hn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new bi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new hn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new bi(0)},specularColor:{value:new bi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new hn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:gd.meshphysical_vert,fragmentShader:gd.meshphysical_frag};var vd={r:0,b:0,g:0},yd=new fr,bd=new yn;bd.set(-1,0,0,0,1,0,0,0,1);function xd(e,t,n,r,i,a){let o=new bi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(vd,ll(e)),n.buffers.color.setClear(vd.r,vd.g,vd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new ps(new el(1,1,1),new pl({name:`BackgroundCubeMaterial`,uniforms:ol(_d.backgroundCube.uniforms),vertexShader:_d.backgroundCube.vertexShader,fragmentShader:_d.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bd),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==vt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ps(new il(2,2),new pl({name:`BackgroundMaterial`,uniforms:ol(_d.background.uniforms),vertexShader:_d.background.vertexShader,fragmentShader:_d.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==vt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Sd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Cd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Td(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bo,s=new yn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ed=4,ef=6,tf=20,nf=256,rf=new Cu,af=new bi,of=null,sf=0,cf=0,lf=!1,uf=new R,df=new R,ff=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=uf}=i;of=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(of,sf,cf),this._renderer.xr.enabled=lf,e.scissorTest=!1,mf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),of=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),lf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:s,minFilter:s,generateMipmaps:!1,type:_,format:T,colorSpace:gt,depthBuffer:!1},r=pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=function(e){let t=[],n=[],r=e,i=e-Ed+1+ef;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?df.set(1,r,n):e===1?df.set(-n,1,-r):e===2?df.set(-n,r,1):e===3?df.set(-1,r,-n):e===4?df.set(-n,-1,r):df.set(n,r,-1),df.toArray(l,(e*6+t)*3)}}let u=new go;u.setAttribute(`position`,new to(c,3)),u.setAttribute(`outputDirection`,new to(l,3)),n.push(new ps(u,null)),r>Ed&&r--}return{lodMeshes:n,sizeLods:t}}(r)),this._blurMaterial=function(e,t,n){return new pl({name:`SphericalGaussianBlur`,defines:{SAMPLES:tf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:_f(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new pl({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:nf,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_f(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new ps(new go,e);this._renderer.compile(t,rf)}_sceneToCubeUV(e,t,n,r,i){let a=new Su(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(af),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ps(new el,new ts({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(af),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;mf(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hf());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;mf(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,rf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Ed?n-d+Ed:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,mf(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,rf),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,mf(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,rf)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];mf(t,3*l*(r>this._lodMax-Ed?r-this._lodMax+Ed:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,rf)}};function pf(e,t,n){let r=new lr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function mf(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function hf(){return new pl({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:_f(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function gf(){return new pl({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _f(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var vf=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new el(5,5,5),i=new pl({name:`CubemapFromEquirect`,uniforms:ol(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ps(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new nd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function yf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ff(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ff(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new vf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function bf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function xf(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?ro:no)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function Sf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Cf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function wf(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ur(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new hn(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Tf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Ef={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ep(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new go;l.setAttribute(`position`,new z([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new z([0,2,0,0,2,0],2));let u=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ps(l,u),f=new Cu(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},Cn.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=Ef[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var tp=new or,np=new wc(1,1),rp=new ur,ip=new e,ap=new Cc,op=[],sp=[],cp=new Float32Array(16),lp=new Float32Array(9),up=new Float32Array(4);function dp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=op[i];if(a===void 0&&(a=new Float32Array(i),op[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mp(e,t){let n=sp[t];n===void 0&&(n=new Int32Array(t),sp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fp(n,t))return;e.uniform2fv(this.addr,t),pp(n,t)}}function _p(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fp(n,t))return;e.uniform3fv(this.addr,t),pp(n,t)}}function vp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fp(n,t))return;e.uniform4fv(this.addr,t),pp(n,t)}}function yp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pp(n,t)}else{if(fp(n,r))return;up.set(r),e.uniformMatrix2fv(this.addr,!1,up),pp(n,r)}}function bp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pp(n,t)}else{if(fp(n,r))return;lp.set(r),e.uniformMatrix3fv(this.addr,!1,lp),pp(n,r)}}function xp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pp(n,t)}else{if(fp(n,r))return;cp.set(r),e.uniformMatrix4fv(this.addr,!1,cp),pp(n,r)}}function Sp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fp(n,t))return;e.uniform2iv(this.addr,t),pp(n,t)}}function wp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fp(n,t))return;e.uniform3iv(this.addr,t),pp(n,t)}}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fp(n,t))return;e.uniform4iv(this.addr,t),pp(n,t)}}function Ep(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fp(n,t))return;e.uniform2uiv(this.addr,t),pp(n,t)}}function tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fp(n,t))return;e.uniform3uiv(this.addr,t),pp(n,t)}}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fp(n,t))return;e.uniform4uiv(this.addr,t),pp(n,t)}}function rm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(np.compareFunction=n.isReversedDepthBuffer()?518:515,a=np):a=tp,n.setTexture2D(t||a,i)}function im(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ip,i)}function am(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ap,i)}function om(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rp,i)}function sm(e,t){e.uniform1fv(this.addr,t)}function cm(e,t){let n=dp(t,this.size,2);e.uniform2fv(this.addr,n)}function lm(e,t){let n=dp(t,this.size,3);e.uniform3fv(this.addr,n)}function um(e,t){let n=dp(t,this.size,4);e.uniform4fv(this.addr,n)}function dm(e,t){let n=dp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fm(e,t){let n=dp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pm(e,t){let n=dp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mm(e,t){e.uniform1iv(this.addr,t)}function hm(e,t){e.uniform2iv(this.addr,t)}function gm(e,t){e.uniform3iv(this.addr,t)}function _m(e,t){e.uniform4iv(this.addr,t)}function vm(e,t){e.uniform1uiv(this.addr,t)}function ym(e,t){e.uniform2uiv(this.addr,t)}function bm(e,t){e.uniform3uiv(this.addr,t)}function xm(e,t){e.uniform4uiv(this.addr,t)}function Sm(e,t,n){let r=this.cache,i=t.length,a=mp(n,i),o;fp(r,a)||(e.uniform1iv(this.addr,a),pp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?np:tp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Cm(e,t,n){let r=this.cache,i=t.length,a=mp(n,i);fp(r,a)||(e.uniform1iv(this.addr,a),pp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ip,a[e])}function wm(e,t,n){let r=this.cache,i=t.length,a=mp(n,i);fp(r,a)||(e.uniform1iv(this.addr,a),pp(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ap,a[e])}function Tm(e,t,n){let r=this.cache,i=t.length,a=mp(n,i);fp(r,a)||(e.uniform1iv(this.addr,a),pp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rp,a[e])}var Em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hp;case 35664:return gp;case 35665:return _p;case 35666:return vp;case 35674:return yp;case 35675:return bp;case 35676:return xp;case 5124:case 35670:return Sp;case 35667:case 35671:return Cp;case 35668:case 35672:return wp;case 35669:case 35673:return Tp;case 5125:return Ep;case 36294:return em;case 36295:return tm;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return om}}(t.type)}},eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return sm;case 35664:return cm;case 35665:return lm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return hm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return vm;case 36294:return ym;case 36295:return bm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Tm}}(t.type)}},th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function rh(e,t){e.seq.push(t),e.map[t.id]=t}function ih(e,t,n){let r=e.name,i=r.length;for(nh.lastIndex=0;;){let a=nh.exec(r),o=nh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rh(n,l===void 0?new Em(s,e,t):new eh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new th(s),rh(n,e)),n=e}}}var ah=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ih(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function oh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sh=37297,ch=0,lh=new yn;function uh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var dh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},fh=new R;function ph(e){return e!==``}function mh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gh=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(e){return e.replace(gh,yh)}var vh=new Map;function yh(e,t){let n=gd[t];if(n===void 0){let e=vh.get(t);if(e!==void 0)n=gd[e],I(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return _h(n)}var bh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(e){return e.replace(bh,Sh)}function Sh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ch(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var wh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Th={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},Eh={302:`ENVMAP_MODE_REFRACTION`},eg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return wh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:Th[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Eh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:eg[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ph).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ph).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ph).join(`
`)).length>0&&(_+=`
`)):(g=[Ch(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ph).join(`
`),_=[Ch(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:gd.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=dh[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,gd.colorspace_pars_fragment,function(e,t){let n=function(e){Cn._getMatrix(lh,Cn.workingColorSpace,e);let t=`mat3( ${lh.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(fh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${fh.x.toFixed(4)}, ${fh.y.toFixed(4)}, ${fh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ph).join(`
`)),o=_h(o),o=mh(o,n),o=hh(o,n),s=_h(s),s=mh(s,n),s=hh(s,n),o=xh(o),s=xh(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=oh(i,i.VERTEX_SHADER,y),S=oh(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=uh(i,x,`vertex`),n=uh(i,S,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ah(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,sh)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ch++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var ng=0,rg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ig(e),t.set(e,n)),n}},ig=class{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}};function ag(e,t,n,r,i,a){let o=new Cr,s=new rg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,ee;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=_d[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,ee=t.id}let te=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,N=!!S,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=pe&&!!i.anisotropyMap,xe=me&&!!i.clearcoatMap,Se=me&&!!i.clearcoatNormalMap,Ce=me&&!!i.clearcoatRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,et=ve&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ye&&!!i.transmissionMap,at=ye&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,P=!!i.extensions,ut=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:N,envMapMode:N&&S.mapping,envMapCubeUVHeight:C,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:be,clearcoat:me,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ye,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:re&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:se&&m(i.bumpMap.channel),normalMapUv:ce&&m(i.normalMap.channel),displacementMapUv:le&&m(i.displacementMap.channel),emissiveMapUv:ue&&m(i.emissiveMap.channel),metalnessMapUv:de&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:be&&m(i.anisotropyMap.channel),clearcoatMapUv:xe&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&m(i.sheenRoughnessMap.channel),specularMapUv:tt&&m(i.specularMap.channel),specularColorMapUv:nt&&m(i.specularColorMap.channel),specularIntensityMapUv:rt&&m(i.specularIntensityMap.channel),transmissionMapUv:it&&m(i.transmissionMap.channel),thicknessMapUv:at&&m(i.thicknessMap.channel),alphaMapUv:st&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ce||pe),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(re||st),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:P&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(P&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=_d[t];n=ul.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new tg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function og(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function sg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||sg),r.length>1&&r.sort(t||cg),i.length>1&&i.sort(t||cg)}}}function ug(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new lg,e.set(t,[i])):n>=r.length?(i=new lg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function dg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new bi};break;case`SpotLight`:n={position:new R,direction:new R,color:new bi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new bi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new bi,groundColor:new bi};break;case`RectAreaLight`:n={color:new bi,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}var fg=0;function pg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mg(e){let t=new dg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new hn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new hn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new R);let i=new R,a=new fr,o=new fr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(pg);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=fg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hg(e){let t=new mg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function gg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hg(e),t.set(n,[a])):r>=i.length?(a=new hg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vg=`uniform sampler2D shadow_pass;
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
}`,yg=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],bg=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],xg=new fr,Sg=new R,Cg=new R;function wg(e,t,n){let r=new hc,a=new hn,o=new hn,c=new sr,l=new gl,u=new _l,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new pl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new hn},radius:{value:4}},vertexShader:_g,fragmentShader:vg}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new go;y.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ps(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new wc(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new vf(a.x),p.map.depthTexture=new Tc(a.x,h)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new wc(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sg.setFromMatrixPosition(d.matrixWorld),e.position.copy(Sg),Cg.copy(e.position),Cg.add(yg[t]),e.up.copy(bg[t]),e.lookAt(Cg),e.updateMatrixWorld(),n.makeTranslation(-Sg.x,-Sg.y,-Sg.z),xg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(xg,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tg(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),A=ee>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new sr().fromArray(ne),N=new sr().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Eg(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new hn,g=new WeakMap,_=new Set,v,y=new WeakMap,b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):Ct(`canvas`)}function S(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=x(n,a));let o=t?x(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:Cn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(t),t.isVideoTexture&&g.delete(t),t.isHTMLTexture&&_.delete(t)}function ee(t){let n=t.target;n.removeEventListener(`dispose`,ee),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let j=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let ne={[es]:e.REPEAT,[sl]:e.CLAMP_TO_EDGE,[ru]:e.MIRRORED_REPEAT},re={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function N(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,u.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ae(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Cn.getPrimaries(Cn.workingColorSpace),r=i.colorSpace===``?null:Cn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=S(i.image,!1,u.maxTextureSize);t=ge(i,t);let r=d.convert(i.format,i.colorSpace),f=d.convert(i.type),p=E(i.internalFormat,r,f,i.normalized,i.colorSpace,i.isVideoTexture);N(o,i);let m,h=i.mipmaps,g=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,b=k(i,t);if(i.isDepthTexture)p=O(i.format===D,i.type),v&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(i.isDataTexture){if(h.length>0){g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);i.generateMipmaps=!1}else g?(v&&n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){g&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,h[0].width,h[0].height,t.depth);for(let a=0,o=h.length;a<o;a++)if(m=h[a],i.format!==1023){if(r!==null){if(g){if(y){if(i.layerUpdates.size>0){let t=pd(m.width,m.height,i.format,i.type);for(let o of i.layerUpdates){let i=m.data.subarray(o*t/m.data.BYTES_PER_ELEMENT,(o+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,m.width,m.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,m.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,p,m.width,m.height,t.depth,0,r,f,m.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{g&&v&&n.texStorage2D(e.TEXTURE_2D,b,p,h[0].width,h[0].height);for(let t=0,a=h.length;t<a;t++)m=h[t],i.format===1023?g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(i.isDataArrayTexture){if(g){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,p,t.width,t.height,t.depth),y){if(i.layerUpdates.size>0){let a=pd(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,f,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(i.isData3DTexture)g?(v&&n.texStorage3D(e.TEXTURE_3D,b,p,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(i.isFramebufferTexture){if(v){if(g)n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),_.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&v){let t=_e(h[0]);n.texStorage2D(e.TEXTURE_2D,b,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);i.generateMipmaps=!1}else if(g){if(v){let r=_e(t);n.texStorage2D(e.TEXTURE_2D,b,p,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);C(i)&&w(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ce(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=E(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,me(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=E(a.internalFormat,o,s,a.normalized,a.colorSpace);he(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);if(s.__renderTarget=i,s.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),o){if(s.__webglInit===void 0&&(s.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,A)),s.__webglTexture===void 0){s.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),N(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=d.convert(i.depthTexture.format),r=d.convert(i.depthTexture.type),a;i.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,a,i.width,i.height,0,t,r,null)}}else M(i.depthTexture,0);let c=s.__webglTexture,l=me(i),u=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,f,u,c,0);else if(i.depthTexture.format===1027)he(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,f,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[],pe=[];function me(e){return Math.min(u.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=j;return e>=u.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),j+=1,e},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(e){j=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ae(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Cn.getPrimaries(Cn.workingColorSpace),r=i.colorSpace===``?null:Cn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=S(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ge(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=E(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,T=k(i,h),D;if(N(e.TEXTURE_CUBE_MAP,i),f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&T++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}C(i)&&w(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ee);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&he(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=E(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),le(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),N(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)&&w(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),N(l,o),ce(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),C(o)&&w(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),N(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)&&w(r),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(fe.length=0,pe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(fe.push(c),pe.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,pe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=he,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function e_(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,r_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ec(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pl({vertexShader:t_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ps(new il(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i_=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new r_,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new hn,k=null,A=null,ee=new Su;ee.viewport=new sr;let te=new Su;te.viewport=new sr;let j=[ee,te],M=new rd,ne=null,re=null;function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new wc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let oe=new R,se=new R;function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=ee.near=t,M.far=te.far=ee.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ce(M,i);for(let e=0;e<a.length;e++)ce(a[e],i);a.length===2?function(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(M,ee,te):M.projectionMatrix.copy(ee.projectionMatrix),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new md;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new Su,o.layers.enable(n),o.viewport=new sr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ec,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},a_=new fr,o_=new yn;o_.set(-1,0,0,0,1,0,0,0,1);function s_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ll(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function c_(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return L(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u_=null,d_=class{constructor(e={}){let{canvas:t=function(){let e=Ct(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,ee,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O=new R,j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=ht;let ue=0,de=0,fe=null,pe=-1,me=null,he=new sr,ge=new sr,_e=null,ve=new bi(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new sr(0,0,be,xe),Ee=new sr(0,0,be,xe),et=!1,tt=new hc,nt=!1,rt=!1,it=new fr,at=new R,ot=new sr,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return fe===null?Se:1}let P=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,F,pt,mt,gt,_t,vt,yt,bt,xt,wt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),P===null){let t=`webgl2`;if((P=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),L(`WebGLRenderer: `+e.message),e}function dn(){dt=new bf(P),dt.init(),cn=new e_(P,dt),ft=new wd(P,dt,e,cn),F=new Tg(P,dt),ft.reversedDepthBuffer&&g&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),pt=new Cf(P),mt=new og,gt=new Eg(P,dt,F,mt,ft,cn,pt),_t=new yf(N),vt=new hd(P),ln=new Sd(P,vt),yt=new xf(P,vt,pt,ln),bt=new Tf(P,yt,vt,ln,pt),an=new wf(P,ft,gt),tn=new Td(mt),xt=new ag(N,_t,dt,ft,ln,tn),wt=new s_(N,mt),Et=new ug,en=new gg(dt),rn=new xd(N,_t,F,bt,S,c),nn=new wg(N,bt,ft),un=new c_(P,pt,ft,F),on=new Cd(P,dt,pt),sn=new Sf(P,dt,pt),pt.programs=xt.programs,N.capabilities=ft,N.extensions=dt,N.properties=mt,N.renderLists=Et,N.shadowMap=nn,N.state=F,N.info=pt}C!==1009&&(ie=new ep(C,t.width,t.height,o,r,i));let fn=new i_(N,P);function pn(e){e.preventDefault(),Tt(`WebGLRenderer: Context Lost.`),ae=!0}function mn(){Tt(`WebGLRenderer: Context Restored.`),ae=!1;let e=pt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;dn(),pt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function hn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial&&xt.releaseShaderCache(e))})(e),mt.remove(e)}(t)}function _n(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),nt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.xr=fn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){fn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(Se).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(Se).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),rn.dispose(),Et.dispose(),en.dispose(),mt.dispose(),_t.dispose(),bt.dispose(),ln.dispose(),un.dispose(),xt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),xn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Cn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(g=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=mt.get(r),x=M.state.lights;if(nt===!0&&(rt===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version?S=!0:b.outputColorSpace===c?i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.toneMapping===g&&b.morphTargetsCount===y?!!b.lightProbeGrid!=M.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,b.__version=r.version);let C=b.currentProgram;S===!0&&(C=tr(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,C,b));let w=!1,T=!1,E=!1,D=C.getUniforms(),k=b.uniforms;if(F.useProgram(C.program)&&(E=T=w=!0),r.id!==pe&&(pe=r.id,T=!0),b.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];O.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(O))return n}return null}(M.state.lightProbeGridArray,i);b.lightProbeGrid!==e&&(b.lightProbeGrid=e,T=!0)}if(w||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(P,`projectionMatrix`,e.projectionMatrix),D.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(P,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&D.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,E=T=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&D.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&D.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&D.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&D.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){D.setOptional(P,i,`bindMatrix`),D.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(D.setOptional(P,i,`batchingTexture`),D.setValue(P,`batchingTexture`,i._matricesTexture,gt),D.setOptional(P,i,`batchingIdTexture`),D.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),D.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&an.update(i,n,C),(T||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,D.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(u_===null&&(u_=new Es(l_,16,16,A,_),u_.name=`DFG_LUT`,u_.minFilter=s,u_.magFilter=s,u_.wrapS=sl,u_.wrapT=sl,u_.generateMipmaps=!1,u_.needsUpdate=!0),u_)),T){if(D.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,E),a&&r.fog===!0&&wt.refreshFogUniforms(k,a),wt.refreshMaterialUniforms(k,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.lightProbeGrid){let e=b.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}ah.upload(P,nr(b),k,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ah.upload(P,nr(b),k,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(P,`center`,i.center),D.setValue(P,`modelViewMatrix`,i.modelViewMatrix),D.setValue(P,`normalMatrix`,i.normalMatrix),D.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,C),un.bind(n,C)}}return C}(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=yt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;ln.setup(i,r,c,n,l);let g,v=on;if(l!==null&&(g=vt.get(l),(v=sn).setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*lt()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=en.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,(nt=tn.init(this.clippingPlanes,rt))===!0&&tn.setGlobalState(this.clippingPlanes,t),oe!==null&&nn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new md;function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)M.pushLightProbeGrid(e);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(tt)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=bt.update(e),a=e.material;a.visible&&j.push(e,i,a,n,ot.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(tt))){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,ot.z,s,t)}}else a.visible&&j.push(e,i,a,n,ot.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function wn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),nt===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&En(i,t,n),a.length>0&&En(a,t,n),o.length>0&&En(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ct&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),nt===!0&&tn.setGlobalState(N.clippingPlanes,r),En(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,er(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function En(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&er(o,t,n,s,l,c)}}function er(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function tr(e,t,n){t.isScene!==!0&&(t=st);let r=mt.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=xt.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=M.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ah.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?xn.stop():xn.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=en.get(e,re.length),M.init(t),M.state.textureUnits=gt.getTextureUnits(),re.push(M),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),tt.setFromProjectionMatrix(it,St,t.reversedDepth),rt=this.localClippingEnabled,nt=tn.init(this.clippingPlanes,rt),j=Et.get(e,ne.length),j.init(),ne.push(j),fn.enabled===!0&&fn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,N.sortObjects)}Sn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(ct=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&rn.addToRenderList(j,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),nt===!0&&tn.beginShadows();let i=M.state.shadowsArray;if(nn.render(i,e,t),nt===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tn(n,r,e,i[t]);ct&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wn(j,e,n,n.viewport)}}else r.length>0&&Tn(n,r,e,t),ct&&rn.render(e),wn(j,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ln.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],gt.setTextureUnits(M.state.textureUnits),nt===!0&&tn.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).floor(),ge.copy(Ee).multiplyScalar(Se).floor(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=mt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=mt.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=mt.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{let e=fe===null?null:mt.get(fe).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=ir(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cn.convert(l),cn.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=fe===null?null:mt.get(fe).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,o,s,f,p,o,s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,o,s,f,p,o,s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},V={uTime:{value:0},uSunDir:{value:new R(.5,.5,.5).normalize()},uFogSun:{value:new bi(1,.8,.55)},uFogCol:{value:new bi(.6,.7,.75)},uRim:{value:new sr(.2,.18,.15,.05)},uFogP:{value:new sr(.006,.05,0,.9)},uWind:{value:new R(1,.3,.35)},uWet:{value:0},uGlow:{value:new sr(0,0,1.4,0)},uAsh:{value:0},uLava:{value:0},uRain:{value:0},uPush:{value:Array.from({length:4},()=>new sr(0,-999,0,.001))}},f_=`
{ vec3 fv = vFogW - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-4);
  float b = uFogP.y; float h0 = max(cameraPosition.y - uFogP.z, -20.0);
  float dy = fdir.y * fd; float k = abs(dy * b) < 1e-3 ? 1.0 : (1.0 - exp(-dy * b)) / (dy * b);
  float amt = uFogP.w * (1.0 - exp(-uFogP.x * fd * exp(-h0 * b) * k));
  float sg = pow(max(dot(fdir, uSunDir), 0.0), 6.0);
  vec3 fc = mix(uFogCol, uFogSun, sg * 0.85);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, clamp(amt, 0.0, 1.0)); }`;function p_(e,t={}){e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:V.uTime,uSunDir:V.uSunDir,uFogSun:V.uFogSun,uFogCol:V.uFogCol,uFogP:V.uFogP,uWind:V.uWind,uPush:V.uPush},t.uniforms),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vFogW; uniform float uTime; uniform vec3 uWind; uniform vec4 uPush[4];
${t.vertPars??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.vert??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
${t.vertAfter??``}
{ vec4 w_ = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
 w_ = instanceMatrix * w_;
#endif
 vFogW = (modelMatrix * w_).xyz; }`);let n=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vFogW; uniform float uTime; uniform vec3 uSunDir, uFogSun, uFogCol; uniform vec4 uFogP;
${t.fragPars??``}`);n=n.replace(`#include <tonemapping_fragment>`,f_+`
#include <tonemapping_fragment>`);for(let[e,r]of t.frag??[])n.includes(e)||console.warn(`shader anchor missing`,e),n=n.replace(e,r);e.fragmentShader=n};let n=(t.key??``)+`|fx`;return e.customProgramCacheKey=()=>n,e}var H=(e,t=0,n=1)=>e<t?t:e>n?n:e,U=(e,t,n)=>e+(t-e)*n,m_=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),W=(e,t,n)=>{let r=H((n-e)/(t-e));return r*r*(3-2*r)},G=e=>((e=(e+Math.PI)%(Math.PI*2))<0?e+Math.PI*2:e)-Math.PI,h_=Math.PI*2;function g_(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var __={amb_ash:20,amb_forest:22,amb_night:22,amb_rain:18,amb_sea:24,bellow:3.62,bigsplash:1.6934,bomb:1.8626,bonk:.4,boom:7.023,chatter:1.0982,chirp1:.6801,chirp2:.7212,chirp_hurt:.7169,clash:.6707,crack:.2007,eat:.5099,flap:.55,grow:4.3639,growl:2.5604,growl_juv:3.5652,heart:.62,honk:3.511,m_boss:65.9,m_coast:64.3,m_dawn:71.8,m_family:64.5,m_hunt:58.45,m_night:73.15,mosa:3.9324,rip:.4172,roar:4.8432,roar_mom:4.9178,roar_rival:4.6305,rumble:2.9928,rustle:.448,screech:1.6947,sizzle:1.1458,snap:.352,splash:.5938,squawk1:.9688,squawk2:1.0194,step_big:1.3297,step_big2:1.3116,step_mid:.3388,step_small:.1299,strain:2.0706,tailwhoosh:.7087,tap:.09,thud:.55,thunder:6.1669,treefall:2.2655,whoosh:.478,win:3.2},K=new class{ctx=null;raw=new Map;buf=new Map;sfx;mus;master;loops={music:null,amb:null};want={music:null,amb:null};lx=0;lz=0;rx=1;rz=0;vol={sfx:1,music:.8,voice:1};voc;vset={};vs=null;paused=!1;big=e=>e.startsWith(`m_`)||e.startsWith(`amb_`);async grab(e){if(!this.raw.has(e))try{let t=await fetch(`audio/${e}.m4a`);if(!t.ok)return;let n=await t.arrayBuffer();this.ctx&&!this.big(e)?this.buf.set(e,await this.ctx.decodeAudioData(n)):this.raw.set(e,n)}catch{}}async load(e){await Promise.all(this.names.map(t=>this.grab(t).then(e)))}async rest(){for(let e of[`m_dawn`,`amb_forest`,...Object.keys(__).filter(this.big)])await this.grab(e)}async open(e,t){await this.grab(t);let n=this.ctx,r=this.raw.get(t);if(!n||!r||this.want[e]?.[0]!==t)return;if(!this.buf.has(t))try{this.buf.set(t,await n.decodeAudioData(r.slice(0)))}catch{return}let i=this.want[e];i?.[0]===t&&!this.loops[e]?this.loop(e,t,i[1]):i?.[0]!==t&&this.drop(t)}drop(e){this.big(e)&&!Object.values(this.want).some(t=>t?.[0]===e)&&this.buf.delete(e)}async voices(){try{let e=await fetch(`voice/index.json`);e.ok&&/json/.test(e.headers.get(`content-type`)??`json`)&&(this.vset=await e.json())}catch{}}get hasVoice(){return Object.keys(this.vset).length>0}async say(e){let t=this.vset[e],n=this.ctx;if(!(!t||!n||this.vol.voice<=0))try{let e=await n.decodeAudioData(await(await fetch(`voice/${t}`)).arrayBuffer());this.vs?.stop();let r=n.createBufferSource();r.buffer=e,r.connect(this.voc),this.mus.gain.setTargetAtTime(this.vol.music*.45,n.currentTime,.15),r.onended=()=>{this.vs===r&&(this.vs=null,this.mus.gain.setTargetAtTime(this.vol.music,n.currentTime,.5))},r.start(),this.vs=r}catch{}}get names(){return Object.keys(__).filter(e=>!this.big(e))}unlock(){if(this.ctx){this.ctx.state!==`running`&&!this.paused&&this.ctx.resume();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`}),n=t.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=4,this.master=t.createGain(),this.master.connect(n),n.connect(t.destination),this.sfx=t.createGain(),this.mus=t.createGain(),this.sfx.connect(this.master),this.mus.connect(this.master),this.voc=t.createGain(),this.voc.connect(this.master),this.levels(),t.resume();let r=[`tap`,`crack`,`chirp1`,`chirp2`,`growl`],i=[...this.raw.keys()].filter(e=>!this.big(e)).sort((e,t)=>+r.includes(t)-r.includes(e)),a=()=>{for(let e of i.splice(0,6)){let n=this.raw.get(e);n&&(this.raw.delete(e),t.decodeAudioData(n).then(t=>{this.buf.set(e,t)}).catch(()=>{}))}i.length&&setTimeout(a,40)};a();for(let[e,t]of Object.entries(this.want))t&&this.open(e,t[0])}levels(){this.ctx&&(this.sfx.gain.value=this.vol.sfx,this.mus.gain.value=this.vol.music,this.voc.gain.value=this.vol.voice)}setPaused(e){this.paused=e,this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}play(e,t={}){let n=this.ctx,r=this.buf.get(e);if(!n||!r||this.paused)return;let i=t.vol??1,a=0;if(t.x!==void 0){let e=t.x-this.lx,n=t.z-this.lz,r=Math.hypot(e,n),o=t.ref??12;if(i*=o/(o+Math.max(0,r-o*.3)),r>o*14)return;a=r>.5?H((e*this.rx+n*this.rz)/r,-1,1)*.7:0}if(i<.012)return;let o=n.createBufferSource();o.buffer=r,o.playbackRate.value=t.rate??1;let s=n.createGain();s.gain.value=i;let c=n.createStereoPanner();c.pan.value=a,o.connect(s),s.connect(c),c.connect(this.sfx),o.start(n.currentTime+(t.delay??0))}loop(e,t,n=1,r=2.5){this.want[e]=t?[t,n]:null;let i=this.ctx;if(!i)return;let a=this.loops[e],o=i.currentTime;if(a&&a.name===t){a.g.gain.linearRampToValueAtTime(n,o+r);return}if(a&&(a.g.gain.setValueAtTime(a.g.gain.value,o),a.g.gain.linearRampToValueAtTime(0,o+r),a.s.stop(o+r+.1),this.loops[e]=null,this.drop(a.name)),!t)return;let s=this.buf.get(t);if(!s){this.open(e,t);return}let c=i.createBufferSource(),l=i.createGain();c.buffer=s,c.loop=!0,c.loopStart=.12,c.loopEnd=Math.min(s.duration,.12+__[t]),l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(n,o+r),c.connect(l),l.connect(e===`music`?this.mus:this.sfx),c.start(o,.12),this.loops[e]={name:t,g:l,s:c}}},v_;{let e=v_||={};e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var y_=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},b_=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,x_=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?b_(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new y_(`"${e}" plugin is not implemented on ${c}`,v_.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new y_(`"${e}.${t}()" is not implemented on ${c}`,v_.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=y_,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},S_=(e=>e.Capacitor=x_(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),C_=S_.registerPlugin,w_=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];(n||=[]).push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new S_.Exception(e,v_.Unimplemented)}unavailable(e=`not available`){return new S_.Exception(e,v_.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},T_=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),E_=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),e1=class extends w_{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=E_(n).trim(),r=E_(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=T_(e.key),n=T_(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};C_(`CapacitorCookies`,{web:()=>new e1});var t1=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),n1=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},r1=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,i1=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=n1(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},a1=class extends w_{async request(e){let t=i1(e,e.webFetchExtra),n=r1(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await t1(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};C_(`CapacitorHttp`,{web:()=>new a1});var o1;{let e=o1||={};e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var s1;{let e=s1||={};e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var c1=class extends w_{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};C_(`SystemBars`,{web:()=>new c1});var l1;{let e=l1||={};e.Heavy=`HEAVY`,e.Medium=`MEDIUM`,e.Light=`LIGHT`}var u1;{let e=u1||={};e.Success=`SUCCESS`,e.Warning=`WARNING`,e.Error=`ERROR`}var d1=`modulepreload`,f1={},p1={},m1=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},h1=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return m1(f1,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?p1[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:d1,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete p1[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(p1[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},g1=(e,t,n)=>h1(e,t,n).then(e=>e?.()),_1=C_(`Haptics`,{web:()=>g1(()=>import(`./web-lcPvH-EX.js`).then(e=>()=>new e.HapticsWeb),[],import.meta.url)}),v1=0;function y1(e){let t=performance.now();t-v1<90||(v1=t,_1.impact({style:e===`heavy`?l1.Heavy:e===`medium`?l1.Medium:l1.Light}).catch(()=>{}))}var b1=``;async function x1(e,t=2048,n){let[r,i,a]=await Promise.all([fetch(`dino/${e}.bin${b1}`).then(t=>{if(!t.ok)throw Error(e);return t.arrayBuffer()}),S1(`dino/${e}_c.webp${b1}`,!0,t),S1(`dino/${e}_n.webp${b1}`,!1,t)]);n?.(r.byteLength);let o=new DataView(r).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,o))),c=s.verts,l=4+o,u=new Uint16Array(r,l,c*4);l+=c*8;let d=new Int8Array(r,l,c*4);l+=c*4;let f=new Uint16Array(r,l,c*2);l+=c*4;let p=new Uint8Array(r,l,c*4);l+=c*4;let m=new Uint8Array(r,l,c*4);l+=c*4;let h={position:new to(u,4,!0),normal:new to(d,4,!0),uv:new to(f,2,!0),skinIndex:new to(p,4),skinWeight:new to(m,4,!0)},g=s.idx.map(e=>{let t=new go;for(let[e,n]of Object.entries(h))t.setAttribute(e,n);return t.setIndex(new to(new Uint16Array(r,l,e),1)),l+=(e+e%2)*2,t.boundingSphere=new so(new R,99),t}),_=new fr().compose(new R(...s.min),new gn,new R(s.scale,s.scale,s.scale));return{name:e,geos:g,bones:s.bones,meta:s.meta,map:i,nrm:a,dequant:_,tris:s.idx.map(e=>e/3)}}async function S1(e,t,n=4096,r=!1){let i=await(await fetch(e)).blob(),a=await createImageBitmap(i,{colorSpaceConversion:`none`,premultiplyAlpha:`none`});if(a.width>n){let e=n/a.width,t=await createImageBitmap(a,{resizeWidth:n,resizeHeight:Math.round(a.height*e),resizeQuality:`medium`});a.close(),a=t}let o=new or(a);return o.flipY=!1,o.colorSpace=t?ht:``,o.anisotropy=4,r&&(o.wrapS=o.wrapT=es),o.needsUpdate=!0,o}var C1=`
  if (uMark.w > 0.0) { vec3 q = vBd; float lm = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)), spine = 3.15 + 0.95 * smoothstep(1.6, 4.4, q.z);
    float wob = sin(q.y * 2.3 + q.z * 0.7) * 0.55 + sin(q.y * 5.1 - q.z * 1.9) * 0.22, band = smoothstep(0.10, 0.55, sin(q.z * 3.5 + wob)) * smoothstep(-1.15, 0.05, q.y - spine) * (1.0 - smoothstep(2.6, 3.7, q.z));
    vec3 pale = lm * vec3(2.75, 2.60, 2.35) + vec3(0.035, 0.032, 0.028); vec3 c = mix(pale, pale * 0.13, max(band, smoothstep(0.05, 0.5, q.y - spine - 0.35) * 0.8));
    float face = smoothstep(3.55, 4.25, q.z + (q.y - 4.0) * 0.35 + sin(q.y * 9.0) * 0.06); float mot = 0.5 + 0.5 * sin(q.x * 17.0 + sin(q.z * 11.0) * 1.7) * sin(q.y * 15.0 + q.z * 7.0), top = smoothstep(3.98, 4.30, q.y + mot * 0.10); c = mix(c, c * vec3(0.55, 0.50, 0.48), face * 0.55); c = mix(c, uMark.rgb * (0.20 + lm * 2.9) * (0.62 + 0.55 * mot), face * mix(0.12, 0.88, top));
    float u = q.z * 0.62 - q.y * 0.78 + 1.05, w = q.z * 0.78 + q.y * 0.62; float line = 1.0 - smoothstep(0.022, 0.05, abs(mod(u + 0.13, 0.26) - 0.13 + sin(w * 6.0) * 0.012)); float scar = line * step(abs(u), 0.39) * smoothstep(2.0, 2.35, w) * (1.0 - smoothstep(3.6, 4.0, w)) * step(0.35, abs(q.x));
    diffuseColor.rgb = mix(c, mix(vec3(0.30, 0.10, 0.08), c * 1.35, 0.35), scar * (0.55 + 0.35 * mot)); }`,w1=`
 { vec3 nt = texture2D(normalMap, vNormalMapUv).xyz; vec2 nxy = (nt.xy * 2.0 - 1.0) * normalScale; vec3 mapN = vec3(nxy, sqrt(max(0.02, 1.0 - dot(nxy, nxy))));
   normal = normalize(tbn * mapN); }`;function T1(e,t={}){let n={value:new bi(...t.tint??[1,1,1])},r={value:0},i={value:new sr(...t.mark??[0,0,0],+!!t.mark)},a=new hl({map:e.map,normalMap:e.nrm,roughness:1,metalness:0});return a.normalScale.set(1.15,1.15),p_(a,{key:`dino`,uniforms:{uTint:n,uHit:r,uMark:i,uWet:V.uWet,uRim:V.uRim},vertPars:`varying vec3 vBd;`,vert:`vBd = (bindMatrix * vec4(position, 1.0)).xyz;`,fragPars:`uniform vec3 uTint; uniform vec4 uRim, uMark; uniform float uHit, uWet; varying vec3 vBd;`,frag:[[`#include <map_fragment>`,`#include <map_fragment>
 diffuseColor.rgb *= uTint * 1.32;`+C1],[`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * texture2D(normalMap, vNormalMapUv).b * (1.0 - 0.42 * uWet); diffuseColor.rgb *= 1.0 - 0.22 * uWet;`],[`#include <normal_fragment_maps>`,w1],[`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        { float rim = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 3.5); totalEmissiveRadiance += diffuseColor.rgb * uFogCol * rim * 0.55 + vec3(0.9,0.35,0.12) * uHit * (0.25 + rim);
          float e = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 2.6), up = dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), su = dot(normal, (viewMatrix * vec4(uSunDir, 0.0)).xyz);
          totalEmissiveRadiance += uRim.rgb * e * saturate(0.25 + 0.45 * up + 0.55 * su) * (0.10 + diffuseColor.rgb * 1.6) + diffuseColor.rgb * uRim.w * (0.75 + 0.25 * up); }`]]}),a.userData={uTint:n,uHit:r,uMark:i},a}function E1(e,t,n,r,i){let a=e.bones.find(e=>e.n===`eye.L`).t,o=e.meta.eyeR??.1,s=(t+1)/n,c=e=>({value:new R(e[0],e[1],e[2])});return p_(new hl({map:e.map,roughness:.95,side:0}),{key:`fur`,uniforms:{uMA:c(e.meta.corner),uMB:c(e.meta.mouth),uEy:c(a),uFu:{value:new sr(s,r,i,o)},uFy:{value:e.meta.furY??.5}},vertPars:`uniform vec3 uMA, uMB, uEy; uniform vec4 uFu; uniform float uFy; varying vec3 vBind; varying float vFl;`,vert:`vBind = (bindMatrix * vec4(position, 1.0)).xyz; { vec3 bs = vec3(abs(vBind.x), vBind.yz); vec3 pa = vBind - uMA, ba = uMB - uMA; float hh = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      float face = smoothstep(0.17, 0.62, length(pa - ba * hh)) * smoothstep(uFu.w * 1.25, uFu.w * 3.2, distance(bs, uEy));
      vFl = smoothstep(uFy, uFy + 0.7, vBind.y) * face; float L = uFu.y * vFl; L /= bindMatrix[0][0]; transformed += normal * L * uFu.x + vec3(0.0, -0.35, -0.75) * L * uFu.x * uFu.x; }`,fragPars:`uniform vec4 uFu; varying vec3 vBind; varying float vFl;
      float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }`,frag:[[`#include <map_fragment>`,`#include <map_fragment>
      { vec3 q = vBind * vec3(uFu.z, uFu.z, uFu.z * 0.45); vec3 c = floor(q); vec3 f = fract(q) - 0.5; float r = h31(c);
        float keep = r * (1.0 - dot(f, f) * 1.6) * smoothstep(0.02, 0.3, vFl); if (vFl < 0.02 || keep < 0.16 + uFu.x * 0.62) discard;
        diffuseColor.rgb *= (0.62 + uFu.x * 0.75) * (0.8 + 0.4 * r); }`]]})}var e0=class e extends pi{mesh;fur=[];bones={};rest={};skeleton;mat;lod=0;asset;constructor(e,t={}){super(),this.asset=e;let n=[],r=[];for(let t of e.bones){let e=new Ts;e.name=t.n;let i=new R(...t.t);this.rest[t.n]=i,t.p?(e.position.copy(i).sub(this.rest[t.p]),this.bones[t.p].add(e)):(e.position.copy(i),this.add(e)),this.bones[t.n]=e,n.push(e),r.push(new fr().makeTranslation(-i.x,-i.y,-i.z))}this.skeleton=new nc(n,r),this.mat=T1(e,t),this.mesh=this.mk(e.geos[0],this.mat),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.add(this.mesh);let i=e.meta.fur;if(i)for(let t=0;t<i.layers;t++){let n=this.mk(e.geos[0],E1(e,t,i.layers,i.len,i.dens));n.receiveShadow=!0,this.fur.push(n),this.add(n)}}mk(e,t){let n=new ws(e,t);return n.skeleton=this.skeleton,n.bindMatrix.copy(this.asset.dequant),n.frustumCulled=!1,n}setLod(e){e!==this.lod&&(this.lod=e,this.mesh.geometry=this.asset.geos[Math.min(e,2)],this.fur.forEach((t,n)=>{t.geometry=this.mesh.geometry,t.visible=e===0||e===1&&(this.fur.length-n)%2==1}))}static pool=new WeakMap;out=!0;static take(t,n={}){let r=e.pool.get(t)?.pop();return r?(r.out=!0,r.renew(n),r):new e(t,n)}renew(e){for(let e of this.asset.bones){let t=this.bones[e.n],n=this.rest[e.n];t.position.copy(n),e.p&&t.position.sub(this.rest[e.p]),t.quaternion.identity(),t.scale.setScalar(1)}this.position.set(0,0,0),this.quaternion.identity(),this.scale.setScalar(1),this.visible=!0,this.lod=-1,this.setLod(0);let t=this.mat,n=t.userData;t.roughness=1,t.envMapIntensity=1,n.uTint.value.setRGB(...e.tint??[1,1,1]),n.uHit.value=0,n.uMark.value.set(...e.mark??[0,0,0],+!!e.mark)}retire(){if(this.removeFromParent(),!this.out)return;this.out=!1;let t=e.pool.get(this.asset)??[];if(e.pool.set(this.asset,t),t.length<10)t.push(this);else{this.skeleton.dispose(),this.mat.dispose();for(let e of this.fur)e.material.dispose()}}},t0={dawn:{az:62,el:24,sun:[1,.8,.56],sunI:4.2,zen:[.16,.3,.52],hor:[.66,.66,.6],glow:[1,.7,.4],fog:[.46,.55,.53],fogSun:[1.15,.84,.5],dens:.0115,fall:.09,cover:.42,ash:.12,lava:0,env:1.1,exp:1.25},day:{az:20,el:47,sun:[1,.93,.8],sunI:5.2,zen:[.09,.27,.6],hor:[.58,.72,.8],glow:[1,.88,.68],fog:[.5,.66,.74],fogSun:[1,.92,.74],dens:.0017,fall:.03,cover:.46,ash:.12,lava:0,env:1.1,exp:1.2},dusk:{az:-38,el:21,sun:[1,.7,.4],sunI:5.6,zen:[.14,.24,.46],hor:[.7,.6,.52],glow:[1,.58,.28],fog:[.46,.47,.5],fogSun:[1,.62,.32],dens:.0021,fall:.026,cover:.52,ash:.35,lava:.15,env:1.1,exp:1.2},erupt:{az:-70,el:17,sun:[1,.6,.36],sunI:3.2,zen:[.085,.084,.095],hor:[.36,.215,.15],glow:[1,.36,.12],fog:[.215,.185,.18],fogSun:[.8,.36,.17],dens:.0052,fall:.02,cover:.86,ash:1,lava:1,env:1.4,exp:1.35},night:{az:118,el:33,sun:[.56,.7,1],sunI:2.5,zen:[.012,.024,.062],hor:[.055,.088,.145],glow:[.3,.42,.66],fog:[.04,.066,.1],fogSun:[.17,.24,.35],dens:.0042,fall:.03,cover:.34,ash:.12,lava:.2,env:2,exp:1.75,star:1},rain:{az:40,el:50,sun:[.86,.93,1],sunI:1.5,zen:[.24,.29,.34],hor:[.44,.5,.53],glow:[.62,.68,.7],fog:[.34,.4,.42],fogSun:[.46,.5,.5],dens:.0074,fall:.022,cover:.98,ash:.55,lava:0,env:1.25,exp:1.2,star:0},storm:{az:70,el:42,sun:[.66,.78,1],sunI:1.25,zen:[.085,.105,.135],hor:[.21,.25,.28],glow:[.36,.4,.44],fog:[.145,.178,.2],fogSun:[.24,.27,.29],dens:.0088,fall:.02,cover:1,ash:.82,lava:0,env:1.55,exp:1.4,star:0},mist:{az:74,el:22,sun:[1,.86,.66],sunI:2.6,zen:[.34,.42,.5],hor:[.66,.7,.68],glow:[1,.82,.58],fog:[.58,.63,.62],fogSun:[1,.86,.62],dens:.021,fall:.055,cover:.62,ash:.12,lava:0,env:1.2,exp:1.15,star:0}};for(let e of Object.values(t0))e.star??=0,e.rim??=[...e.fogSun.map(e=>e*.22),.05];t0.dusk.rim=[1.25,.88,.55,.42],t0.erupt.rim=[1.2,.62,.34,.4],t0.night.rim=[.32,.44,.68,.22],t0.storm.rim=[.26,.32,.38,.14];var n0=Math.atan2(-900,-760),r0=`precision highp float; varying vec2 vUv; uniform vec3 uSun, uSunC, uZen, uHor, uGlow, uFog; uniform float uCover, uAsh, uLava, uLdr, uStar; uniform sampler2D uN;
float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return texture2D(uN, (i + f + 0.5) / 256.0).r; }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 6; i++) { s += a * n2(p); a *= 0.5; p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; } return s; }
float ring(float az, float f, float seed){ vec2 c = vec2(cos(az), sin(az)) * f + seed; return fbm(c); }
void main(){ float az = (vUv.x - 0.5) * 6.2831853, el = (vUv.y - 0.5) * 3.14159265; vec3 d = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el));
  float mu = max(dot(d, uSun), 0.0), up = max(d.y, 0.0);
  vec3 c = mix(uHor, uZen, pow(smoothstep(0.0, 0.75, up), 0.55)); c = mix(c, uGlow * 1.25, pow(mu, 5.0) * 0.55 * (1.0 - up * 0.5)); c += uSunC * (pow(mu, 90.0) * 0.8 + pow(mu, 900.0) * 5.0) * (1.0 - uStar) * (1.0 - smoothstep(0.85, 1.0, uCover));
  // 星、銀河、月亮
  if (uStar > 0.0) { vec2 sp = vec2(az * cos(el) * 150.0, el * 150.0), si = floor(sp); float sr = h2(si + 7.0), sd = length(fract(sp) - 0.5 - (vec2(h2(si + 1.0), h2(si + 3.0)) - 0.5) * 0.6); c += vec3(0.8 + 0.4 * h2(si + 5.0), 0.95, 1.25) * smoothstep(0.985 - 0.03 * smoothstep(0.35, 0.0, abs(dot(d, normalize(vec3(0.6, 0.5, -0.62))))), 1.0, sr) * smoothstep(0.42, 0.05, sd) * 0.95 * smoothstep(0.03, 0.3, up);
    float mw = dot(d, normalize(vec3(0.6, 0.5, -0.62))); c += vec3(0.055, 0.065, 0.10) * exp(-mw * mw * 26.0) * (0.35 + 1.3 * fbm(vec2(az * 5.0, el * 9.0))) * smoothstep(0.02, 0.35, up);
    float ma = acos(clamp(dot(d, uSun), -1.0, 1.0)), mr = 0.040; vec3 mx = normalize(cross(uSun, vec3(0.0, 1.0, 0.0))), my = cross(mx, uSun); vec2 mp = vec2(dot(d, mx), dot(d, my)) / mr; float mar = smoothstep(0.42, 0.62, fbm(mp * 1.6 + 3.0)); c = mix(c, vec3(1.5, 1.46, 1.32) * (0.72 - 0.30 * mar) * (0.82 + 0.18 * sqrt(max(0.0, 1.0 - dot(mp, mp)))), smoothstep(mr, mr * 0.90, ma)); c += vec3(0.16, 0.20, 0.28) * exp(-ma * 7.0); }
  // 雲
  { vec2 q = d.xz / (up + 0.16) * 1.25; vec2 w = vec2(fbm(q * 0.9 + 4.0), fbm(q * 0.9 + 9.0)); float n = fbm(q * 1.15 + w * 1.3), cov = smoothstep(1.02 - uCover, 1.32 - uCover, n + 0.12);
    float n1 = fbm(q * 1.15 + w * 1.3 + normalize(uSun.xz + 1e-3) * 0.16); float lit = clamp(0.55 + (n - n1) * 3.6, 0.0, 1.0); vec3 cc = mix(mix(uHor, uZen, 0.45) * 0.62, mix(vec3(1.0), uGlow, 0.45) * 1.15, lit); cc += uGlow * pow(mu, 8.0) * 0.8;
    cc = mix(cc, vec3(0.085, 0.070, 0.066) + uGlow * 0.10 * lit, uAsh * uAsh * 0.85); c = mix(c, cc, cov * smoothstep(0.0, 0.14, up) * 0.94); }
  float dv = atan(sin(az - (${n0.toFixed(4)})), cos(az - (${n0.toFixed(4)}))), a = abs(dv);
  // 噴煙柱
  { float hh = max(d.y - 0.215, 0.0), sway = dv - hh * (0.35 + uAsh * 0.55) - (fbm(vec2(hh * 7.0, 2.0)) - 0.5) * 0.10, wid = 0.022 + hh * (0.22 + uAsh * 0.55), pl = fbm(vec2(dv * 16.0 - hh * 5.0, hh * 13.0 - 3.0)); float den = smoothstep(1.0, 0.25, abs(sway) / wid + (pl - 0.5) * 1.2) * step(0.212, d.y) * smoothstep(0.85, 0.2, hh);
    vec3 pc = mix(vec3(0.16, 0.14, 0.135), uHor * 0.75, 0.35) * (0.55 + pl); pc = mix(pc, vec3(0.07, 0.055, 0.052) * (0.5 + pl * 1.4), uAsh); pc += vec3(1.0, 0.24, 0.05) * uLava * exp(-hh * 16.0) * 1.3; c = mix(c, pc, den * (0.5 + 0.5 * uAsh)); }
  // 火山錐與兩層遠山
  { float r = ring(az, 5.0, 2.0), cone = 0.215 * exp(-a * 3.3) - 0.012 * smoothstep(0.028, 0.0, a) + (r - 0.5) * 0.045 * smoothstep(0.0, 0.2, a), far = 0.045 + ring(az, 3.0, 7.0) * 0.10; float m1 = max(far * 0.8, cone);
    float t = d.y; vec2 rp = vec2(az * 34.0, el * 80.0); float rid = fbm(rp + fbm(rp * 0.5) * 2.0); float shade = 0.5 + 0.5 * clamp(sin(dv) * -sign(uSun.x) * 1.5 + (rid - 0.5) * 2.0, -1.0, 1.0);
    if (t < m1) { vec3 rock = vec3(0.13, 0.12, 0.125) * (0.45 + shade * 0.9) + uSunC * 0.05 * shade; vec3 mc = mix(rock, uFog, 0.50 + 0.28 * smoothstep(0.12, 0.0, t));
      float vein = smoothstep(0.045, 0.0, abs(dv * 1.0 + (fbm(vec2(t * 40.0, 3.0)) - 0.5) * 0.12 + (0.215 - t) * 0.22)) + smoothstep(0.03, 0.0, abs(dv - (0.215 - t) * 0.45 + (fbm(vec2(t * 50.0, 8.0)) - 0.5) * 0.10)); mc += vec3(1.6, 0.32, 0.05) * uLava * vein * smoothstep(0.02, 0.2, t) * step(a, 0.5) * step(0.35, uLava); c = mix(mc, c, smoothstep(m1 - 0.004, m1, t)); }
    float nr = 0.012 + ring(az, 9.0, 1.0) * 0.050 + 0.010 * n2(vec2(az * 260.0, 1.0)) * n2(vec2(az * 60.0, 4.0)); if (t < nr) c = mix(mix(vec3(0.055, 0.075, 0.05), uFog, 0.68), c, smoothstep(nr - 0.003, nr, t)); }
  c = mix(c, uFog, smoothstep(0.035, -0.02, d.y)); if (d.y < -0.02) c = mix(c, vec3(0.10, 0.095, 0.06) * (uSunC * 0.6 + 0.3), smoothstep(-0.02, -0.3, d.y));
  gl_FragColor = vec4(uLdr > 0.5 ? sqrt(clamp(c * 0.5, 0.0, 1.0)) + (h2(vUv * 999.0) - 0.5) / 255.0 : c, 1.0); }`,i0=class{scene;dome;light=new Tu(0xffffff,4);cur={...t0.dawn};r;pm;quad;qs=new Si;qc=new Cu(-1,1,1,-1,0,1);A;B;hdr;env=null;u;du;from=null;to=null;t=1;dur=1;envTex={value:null};constructor(e,t,n=2048){this.scene=t,this.r=e,this.pm=new ff(e);let r=()=>new lr(n,n/2,{depthBuffer:!1,wrapS:es});this.A=r(),this.B=r(),this.hdr=new lr(512,256,{depthBuffer:!1,type:_}),this.hdr.texture.mapping=303;let i=()=>({value:new R});this.u={uSun:i(),uSunC:i(),uZen:i(),uHor:i(),uGlow:i(),uFog:i(),uCover:{value:0},uAsh:{value:0},uLava:{value:0},uStar:{value:0},uLdr:{value:1},uN:{value:function(){let e=new Uint8Array(65536),t=e=>e-Math.floor(e);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let i=t(r*123.34),a=t(n*456.21),o=i*(i+45.32)+a*(a+45.32);i+=o,a+=o,e[n*256+r]=t(i*a)*255}let n=new Es(e,256,256,O);return n.wrapS=n.wrapT=es,n.magFilter=n.minFilter=s,n.needsUpdate=!0,n}()}},this.quad=new ps(new il(2,2),new pl({uniforms:this.u,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:r0,depthTest:!1,toneMapped:!1})),this.quad.frustumCulled=!1,this.qs.add(this.quad),this.du={a:{value:this.A.texture},b:{value:this.B.texture},m:{value:0},fl:{value:0},vd:{value:new R(Math.sin(n0),.25,Math.cos(n0)).normalize()}},this.dome=new ps(new al(1,48,32),new pl({side:1,depthWrite:!1,depthTest:!0,uniforms:this.du,vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; uniform sampler2D a, b; uniform float m, fl; uniform vec3 vd; void main(){ vec3 d = normalize(vD); vec2 uv = vec2(atan(d.x, d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.14159265 + 0.5); vec2 gx = dFdx(uv), gy = dFdy(uv); if (abs(gx.x) > 0.5) gx.x = 0.0; if (abs(gy.x) > 0.5) gy.x = 0.0; vec3 c = textureGrad(a, uv, gx, gy).rgb; if (m > 0.0) c = mix(c, textureGrad(b, uv, gx, gy).rgb, m); c = c * c * 2.0; c += vec3(1.0, 0.35, 0.12) * fl * pow(max(dot(d, vd), 0.0), 22.0); gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=1,t.add(this.dome),t.add(this.light,this.light.target);let a=e.getRenderTarget(),o=this.pm;e.setRenderTarget(this.A),e.compile(this.qs,this.qc);try{o._setSize(this.hdr.width/4);let t=o._allocateTargets();e.setRenderTarget(t),this.pm.compileEquirectangularShader();for(let t of[o._equirectMaterial,o._ggxMaterial])e.compile(new ps(o._lodMeshes[0].geometry,t),this.qc);t.dispose()}catch{}e.setRenderTarget(a)}bolt=0;set flash(e){this.du.fl.value=e}paint(e,t,n){let r=mn.degToRad(e.az),i=mn.degToRad(e.el),a=this.u;a.uSun.value.set(Math.sin(r)*Math.cos(i),Math.sin(i),Math.cos(r)*Math.cos(i)),a.uSunC.value.fromArray(e.sun),a.uZen.value.fromArray(e.zen),a.uHor.value.fromArray(e.hor),a.uGlow.value.fromArray(e.glow),a.uFog.value.fromArray(e.fog),a.uCover.value=e.cover,a.uAsh.value=e.ash,a.uLava.value=e.lava,a.uStar.value=e.star??0,a.uLdr.value=+!!n;let o=this.r.getRenderTarget();this.r.setRenderTarget(t),this.r.render(this.qs,this.qc),this.r.setRenderTarget(o)}apply(e){let t=mn.degToRad(e.az),n=mn.degToRad(e.el);V.uSunDir.value.set(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n)),V.uFogCol.value.setRGB(e.fog[0],e.fog[1],e.fog[2]),V.uFogSun.value.setRGB(e.fogSun[0],e.fogSun[1],e.fogSun[2]),V.uRim.value.fromArray(e.rim),V.uAsh.value=Math.max(0,(e.ash-.6)/.4),V.uFogP.value.set(e.dens,e.fall,0,.97),this.light.color.setRGB(e.sun[0],e.sun[1],e.sun[2]),this.light.intensity=e.sunI,this.scene.environmentIntensity=e.env,this.r.toneMappingExposure=e.exp}setEnv(e){this.paint(e,this.hdr,!1);let t=this.pm.fromEquirectangular(this.hdr.texture);this.scene.environment=t.texture,this.envTex.value=t.texture,this.env?.dispose(),this.env=t}name=`dawn`;set(e,t=0){this.name=e;let n=t0[e];t<=0?(this.cur={...n},this.paint(n,this.A,!0),this.setEnv(n),this.apply(n),this.du.m.value=0,this.t=1,this.to=null):(this.from={...this.cur},this.to=n,this.t=0,this.dur=t,this.paint(n,this.B,!0))}update(e,t){if(this.dome.position.copy(t),this.bolt>0){this.bolt=Math.max(0,this.bolt-e*3.2);let t=this.bolt*(.6+.4*Math.sin(this.bolt*40));this.to||(this.r.toneMappingExposure=this.cur.exp*(1+t*1.5),this.light.intensity=this.cur.sunI*(1+t*2.4))}if(this.to){let t=this.t;this.t=Math.min(1,this.t+e/this.dur);let n=this.from,r=this.to,i=this.t,a=this.cur;for(let[e,t]of Object.entries(n))a[e]=Array.isArray(t)?t.map((t,n)=>U(t,r[e][n],i)):U(t,r[e],i);this.du.m.value=i,this.apply(this.cur),t<.5&&i>=.5&&this.setEnv(r),i>=1&&(this.to=null,[this.A,this.B]=[this.B,this.A],this.du.a.value=this.A.texture,this.du.b.value=this.B.texture,this.du.m.value=0)}}},a0=(()=>{let e=g_(20261225),t=new Uint8Array(512);for(let e=0;e<256;e++)t[e]=e;for(let n=255;n>0;n--){let r=e()*(n+1)|0;[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<256;e++)t[e+256]=t[e];return t})(),o0=[1,1,-1,-1,1.4,-1.4,0,0],s0=[1,-1,1,-1,0,0,1.4,-1.4];function c0(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=n&255,s=r&255,c=i*i*i*(i*(i*6-15)+10),l=a*a*a*(a*(a*6-15)+10),u=a0[o],d=a0[o+1],f=a0[u+s]&7,p=a0[d+s]&7,m=a0[u+s+1]&7,h=a0[d+s+1]&7,g=i-1,_=a-1,v=o0[f]*i+s0[f]*a,y=o0[p]*g+s0[p]*a,b=o0[m]*i+s0[m]*_,x=o0[h]*g+s0[h]*_,S=v+(y-v)*c;return S+(b+(x-b)*c-S)*l}var l0=(e,t,n=4)=>{let r=1,i=0,a=0;for(let o=0;o<n;o++)i+=r*c0(e,t),a+=r,r*=.5,e=e*2.03+11.3,t=t*2.03+7.7;return i/a},q={nest:[-60,60],eggs:[-14,44],mother:[62,36],lake:[105,-55],meadow:[70,120],fernDeep:[22,42],ridge:[-120,-120],arena:[-150,-40],ankyFlat:[10,-150],volcano:[-900,-760],coast:[196,22]},u0=e=>-34+Math.sin(e*.017+.6)*34+Math.sin(e*.043)*9,d0=(e,t,n,r)=>1-W(r*.45,r,Math.hypot(e-n[0],t-n[1])),f0=(e,t)=>e+l0(t*.014+4,9.3,3)*20,p0={x:-146,z:-16,r:78},m0={x:-468,z:-298,r:240,h:172},h0=-.7518,g0=-.6594;function _0(e,t){if(e>-40||t>90)return 0;let n=e-p0.x,r=t-p0.z,i=n*h0+r*g0,a=Math.abs(n*g0-r*h0),o=l0(e*.03+7,t*.03,2)*16;return Math.max(1-W(60,92,Math.hypot(n,r)+o),i>0?1-W(74,112,a+o):0)}function v0(e,t){let n=e-m0.x,r=t-m0.z,i=Math.hypot(n,r);if(i>m0.r)return 0;let a=Math.atan2(n,r),o=Math.max(0,i-17),s=H(1-o/(m0.r-17)),c=(l0(Math.sin(a)*4.2+20,Math.cos(a)*4.2+i*.004,4)*.9+l0(Math.sin(a)*11,Math.cos(a)*11+i*.012,3)*.35)*W(0,60,o)*W(0,.5,s);return m0.h*s**1.32*(1+c*.62)-(i<17?(1-i/17)*15:0)}function y0(e,t,n=!0,r=!0){let i=2.6+l0(e*.0085+3,t*.0085,4)*6.5+l0(e*.045,t*.045+9,3)*.75;i=Math.max(i,.5+i*.25),i=U(i,2.7,d0(e,t,q.nest,34)*.85),i=U(i,2.6,d0(e,t,q.meadow,95)*.6),i=U(i,4,d0(e,t,q.arena,80)*.8),i=U(i,3.2,d0(e,t,q.ankyFlat,60)*.75),i=U(i,2.4,d0(e,t,q.eggs,22)*.7),i=U(i,2.2,d0(e,t,q.mother,30)*.8);let a=Math.hypot(e-q.nest[0],t-q.nest[1]);i+=.55*Math.exp(-(a*a)/9)-.42*Math.exp(-(a*a)/1.6);let o=Math.abs(t-u0(e)),s=o<36?9+3*c0(e*.02,5):9,c=o<36?U(-1.1,-.35,W(-.1,.35,c0(e*.031,1.7))):0;o<36&&(i=U(c,i,W(s*.45,s*2.4,o+l0(e*.05,t*.05,2)*4)));let l=Math.hypot((e-q.lake[0])/1.35,t-q.lake[1]);l<72&&(i=U(-2.6,i,W(26,52,l+l0(e*.03,t*.03,3)*14)));let u=Math.max(Math.abs(e),Math.abs(t))*.55+Math.hypot(e,t)*.45,d=u<177?0:W(225,330,u+l0(e*.012,t*.012,3)*34)**1.4*78;if(r&&e<-100&&t<120){let n=e-p0.x,r=t-p0.z,a=W(20,80,n*h0+r*g0)*(1-W(70,150,Math.abs(n*g0-r*h0)));return Math.max(i+d*(1-a*.97),v0(e,t)*a)}return n?function(e,t,n,r){if(e<120)return n+r;let i=f0(e,t),a=W(175,250,Math.abs(t))*38,o=W(150,186,i-a),s=i-a*.7,c=s<208?U(2.3,0,W(160,208,s)*.5+H((s-160)/48)*.5):s<246?U(0,-1.35,(s-208)/38):U(-1.35,-7,H((s-246)/74));return U(n+r*(1-W(168,226,s)),c+l0(e*.06,t*.06,2)*.22*(1-W(196,214,s)),o)}(e,t,i,d):i+d}var b0=new Float32Array(103041);for(let e=0;e<321;e++)for(let t=0;t<321;t++)b0[e*321+t]=y0(t*2-320,e*2-320);var x0=new Float32Array(103041);for(let e=0;e<321;e++)for(let t=0;t<321;t++){let n=t*2-320,r=e*2-320;x0[e*321+t]=n<118?n<-100&&r<120?y0(n,r,!0,!1):b0[e*321+t]:y0(n,r,!1)}function S0(e,t){let n=H((e+320)/2,0,319.999),r=H((t+320)/2,0,319.999),i=n|0,a=r|0,o=n-i,s=r-a,c=a*321+i,l=x0??b0,u=l[c],d=l[c+321+1];return o>s?u+(l[c+1]-u)*o+(d-l[c+1])*s:u+(d-l[c+321])*o+(l[c+321]-u)*s}function C0(e,t){return Math.hypot(S0(e+2,t)-S0(e-2,t),S0(e,t+2)-S0(e,t-2))/4}var w0=(e,t)=>e<130?0:W(176,192,f0(e,t)-W(175,250,Math.abs(t))*38);function J(e,t){let n=H((e+320)/2,0,319.999),r=H((t+320)/2,0,319.999),i=n|0,a=r|0,o=n-i,s=r-a,c=a*321+i,l=b0[c],u=b0[c+321+1];return o>s?l+(b0[c+1]-l)*o+(u-b0[c+1])*s:l+(u-b0[c+321])*o+(b0[c+321]-l)*s}function T0(e,t,n,r){let i=1-W(.25,1.7,n+l0(e*.09,t*.09,2)*.9),a=W(.55,.95,r+c0(e*.06,t*.06)*.22),o=W(120,230,Math.hypot(e+230,t+210)*-1+330)*.75,s=Math.exp(-(((e-q.nest[0])**2+(t-q.nest[1])**2)/40)),c=W(-.22,.28,l0(e*.035+40,t*.035,4)+c0(e*.31,t*.31)*.12),l=H(i+o*W(-.3,.3,l0(e*.05,t*.05+70,3))+s*.5),u=c*(1-l)*(1-a),d=(1-c)*(1-l)*(1-a);return l*=1-a,[d,u,l,a]}var E0=null;function ev(){if(E0)return E0;let e=g_(9091),t=[],n=[],r=[];for(let i=0;i<7;i++)for(let a=0;a<7;a++)t.push(a+.12+e()*.76),n.push(i+.12+e()*.76),r.push(e());let i=new Uint8Array(262144);for(let e=0;e<256;e++)for(let a=0;a<256;a++){let o=Math.sin(e/256*h_*3)*.1+Math.sin((a+e*2)/256*h_*5)*.035,s=Math.cos(a/256*h_*3)*.1+Math.sin((a*2-e)/256*h_*6)*.03,c=a/256*7+o,l=e/256*7+s,u=Math.floor(c),d=Math.floor(l),f=9,p=9,m=0,h=0,g=0,_=0,v=0;for(let e=d-1;e<=d+1;e++)for(let r=u-1;r<=u+1;r++){let i=(r%7+7)%7,a=(e%7+7)%7,o=a*7+i,s=t[o]-i+r-c,u=n[o]-a+e-l,d=s*s+u*u;d<f?(p=f,g=m,_=h,f=d,m=s,h=u,v=o):d<p&&(p=d,g=s,_=u)}let y=g-m,b=_-h,x=Math.hypot(y,b)||1,S=((m+g)*.5*y+(h+_)*.5*b)/x,C=(e*256+a)*4;i[C]=H(S*2)*255,i[C+1]=r[v]*255,i[C+3]=255}let a=E0=new Es(i,256,256);return a.wrapS=a.wrapT=es,a.magFilter=s,a.minFilter=l,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}async function tv(e,t,n,r,i){let a=new ur(null,r,r,t.length);return a.source.dataReady=!1,a.wrapS=a.wrapT=es,a.minFilter=l,a.magFilter=s,a.generateMipmaps=!0,a.anisotropy=4,a.colorSpace=i?ht:``,a.needsUpdate=!0,await Promise.all(t.map(async(t,i)=>{let o=await createImageBitmap(await(await fetch(`tex/${t}_${n}.webp`)).blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`,resizeWidth:r,resizeHeight:r,resizeQuality:`medium`}),s=new or(o);e.copyTextureToTexture(s,a,null,new R(0,0,i)),o.close()})),a}var nv=(e,t)=>{let n=(e%61+61)%61,r=(t%61+61)%61,i=n*n*.1731+r*r*.2713+n*r*.0937+n*.377+r*.613;return i-Math.floor(i)},rv=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;return i=i*i*(3-2*i),a=a*a*(3-2*a),U(U(nv(n,r),nv(n+1,r),i),U(nv(n,r+1),nv(n+1,r+1),i),a)};function iv(e,t){if(e>-40||_0(e,t)<.35||J(e,t)<.5)return 0;let n=W(.44,.68,rv(e*.034+21,t*.034+21)*.66+rv(e*.12+4,t*.12+4)*.34);if(n<.2)return 0;let r=ev().image.data,i=Math.floor((e/38-Math.floor(e/38))*256)%256,a=r[(Math.floor((t/38-Math.floor(t/38))*256)%256*256+i)*4]/255,o=U(.014,.085,n);return n*(1-W(o*.5,o*1.15,a))}var av=class{group=new pi;mat;heightTex;chunks=[];uTile={value:1.7};constructor(){let e=new Float32Array(103041);e.set(b0),this.heightTex=new Es(e,321,321,O,g),this.heightTex.needsUpdate=!0}async load(e,t,n){let r=[`litter`,`moss`,`mud`,`rock`],[i,a]=await Promise.all([tv(n,r,`c`,e,!0),tv(n,r,`n`,e,!1)]);this.mat=p_(new hl({roughness:.95,metalness:0}),{key:`terrain`+t,uniforms:{uAlb:{value:i},uNr:{value:a},uTile:this.uTile,uWet:V.uWet,uAsh:V.uAsh,uLava:V.uLava,uCrk:{value:ev()}},vertPars:`attribute vec4 splat; attribute vec2 sand; varying vec4 vSp; varying vec3 vNw; varying vec2 vSa;`,vert:`vSp = splat; vNw = normal; vSa = sand;`,fragPars:`varying vec4 vSp; varying vec3 vNw; varying vec2 vSa; uniform float uWet, uAsh, uLava; uniform sampler2D uCrk; vec3 gE = vec3(0.0); uniform mediump sampler2DArray uAlb; uniform mediump sampler2DArray uNr; uniform float uTile; vec3 gN; float gR;
        float gh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        float gn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(gh(i), gh(i+vec2(1,0)), f.x), mix(gh(i+vec2(0,1)), gh(i+vec2(1,1)), f.x), f.y); }
        float gk(vec2 p){ p = mod(p, 61.0); return fract(p.x * p.x * 0.1731 + p.y * p.y * 0.2713 + p.x * p.y * 0.0937 + p.x * 0.377 + p.y * 0.613); }
        float gq(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(gk(i), gk(i+vec2(1,0)), f.x), mix(gk(i+vec2(0,1)), gk(i+vec2(1,1)), f.x), f.y); }`,frag:[[`#include <map_fragment>`,`
        { vec2 p = vFogW.xz; float dist = distance(vFogW, cameraPosition); vec2 u1 = p / uTile, u2 = mat2(0.8, 0.6, -0.6, 0.8) * p / (uTile * 6.3); vec2 dx1 = dFdx(u1), dy1 = dFdy(u1), dx2 = dFdx(u2), dy2 = dFdy(u2);
          float far = smoothstep(uTile * 5.0, uTile * 22.0, dist); vec4 w = vSp; w += vec4(0.0, 0.0, 0.0, 0.0);
          vec4 hgt = vec4(0.0); vec3 A[4]; vec3 Nn[4];
          for (int i = 0; i < 4; i++) { A[i] = vec3(0.0); Nn[i] = vec3(0.5, 0.5, 0.5); if (w[i] > 0.02) { float l = float(i);
            vec3 a1 = far < 0.98 ? textureGrad(uAlb, vec3(u1, l), dx1, dy1).rgb : vec3(0.0), a2 = textureGrad(uAlb, vec3(u2, l), dx2, dy2).rgb; A[i] = mix(a1 * mix(0.8, 1.35, a2.g / max(0.02, 0.6 * (a1.g + a2.g))), a2, clamp(far, 0.0, 1.0));
            A[i] = far < 0.98 ? mix(a1 * (0.65 + 0.7 * smoothstep(0.02, 0.22, a2.g)), a2, far) : a2;
            ${t?`vec3 n1 = far < 0.98 ? textureGrad(uNr, vec3(u1, l), dx1, dy1).xyz : vec3(0.5), n2 = textureGrad(uNr, vec3(u2, l), dx2, dy2).xyz; Nn[i] = mix(n1, n2, far * 0.8);`:``}
            hgt[i] = w[i] + Nn[i].z * 0.55 * step(0.02, w[i]); } }
          float mx = max(max(hgt.x, hgt.y), max(hgt.z, hgt.w)) - 0.22; vec4 b = max(hgt - mx, 0.0); b /= (b.x + b.y + b.z + b.w);
          vec3 c = A[0]*b.x + A[1]*b.y + A[2]*b.z + A[3]*b.w; float sand = smoothstep(0.30, 0.75, vSa.x); vec3 nn = Nn[0]*b.x + Nn[1]*b.y + Nn[2]*b.z + Nn[3]*b.w;
          float mac = gn(p * 0.045) * 0.6 + gn(p * 0.21 + 7.0) * 0.4; c *= 0.72 + 0.56 * mac;
          if (sand > 0.0) { float gl = dot(c, vec3(0.4, 0.4, 0.2)), rp = sin(p.x * 5.0 + gn(p * 0.5) * 7.0) * 0.5 + 0.5; vec3 sc = vec3(0.50, 0.405, 0.275) * (0.70 + gl * 1.6) * (0.90 + 0.10 * rp * (1.0 - far)); sc = mix(sc, vec3(0.62, 0.55, 0.42), smoothstep(0.72, 0.80, gn(p * 2.7)) * 0.35 * (1.0 - far)); c = mix(c, sc, sand); }
          float wet = 1.0 - smoothstep(0.02, 0.55 - sand * 0.2, vFogW.y + sin(uTime * 0.55 + p.y * 0.05) * 0.10 * sand); float pud = 0.0; if (uWet > 0.0) { vec2 pw = p + vec2(gn(p * 0.23 + 3.0), gn(p * 0.23 + 9.0)) * 5.0; float pn = gn(pw * 0.11) * 0.5 + gn(pw * 0.27 + 7.0) * 0.32 + gn(pw * 0.8 + 2.0) * 0.18; pud = uWet * smoothstep(0.60, 0.68, pn + b.z * 0.10) * smoothstep(0.82, 0.97, normalize(vNw).y); } c *= mix(1.0, 0.45, max(wet, uWet * 0.55)); gR = mix(0.95 - 0.12 * b.z, 0.32, max(wet, uWet * 0.6)); gR = mix(gR, 0.10, pud);
          if (uAsh > 0.0) { float a = uAsh * smoothstep(0.62, 0.92, normalize(vNw).y) * (0.30 + 0.70 * smoothstep(0.30, 0.62, gn(p * 0.21 + 4.0) * 0.6 + gn(p * 0.83) * 0.4)) * (1.0 - wet); c = mix(c, vec3(0.215, 0.232, 0.262) * (0.76 + 0.48 * gn(p * 3.1)), a * 0.86); }
          if (vSa.y > 0.01) { float al = smoothstep(0.08, 0.62, vSa.y + (gn(p * 0.45) - 0.5) * 0.35) * (1.0 - wet), n1 = gn(p * 0.35 + 2.0), n2 = gn(p * 1.9 + 5.0), gl = dot(c, vec3(0.33)); vec4 k = texture2D(uCrk, p / 38.0), k2 = texture2D(uCrk, p.yx / 13.0 + 0.37);
            vec3 bas = vec3(0.060, 0.054, 0.053) * (0.55 + 0.7 * n2 + gl * 2.2); bas *= mix(0.42, 1.0, smoothstep(0.0, 0.16, k2.r)); bas = mix(bas, vec3(0.235, 0.225, 0.222) * (0.72 + 0.5 * n2), smoothstep(0.50, 0.74, gn(p * 0.09 + 9.0) * 0.62 + n1 * 0.26 + k2.g * 0.12) * 0.8 * smoothstep(0.03, 0.14, k.r)); c = mix(c, bas, al); gR = mix(gR, 0.93, al);
            if (uLava > 0.0) { float ht = smoothstep(0.44, 0.68, gq(p * 0.034 + 21.0) * 0.66 + gq(p * 0.12 + 4.0) * 0.34), pu = 0.72 + 0.28 * sin(uTime * 1.1 + gn(p * 0.06) * 16.0), w = mix(0.014, 0.085, ht) * (0.45 + 1.1 * n1), co = smoothstep(w, w * 0.35, k.r), fi = smoothstep(0.045, 0.0, k2.r) * ht; float fl = gn(p * 0.8 + vec2(uTime * 0.22, -uTime * 0.13));
              gE = (mix(vec3(0.9, 0.07, 0.005), vec3(4.4, 1.15, 0.13), co * (0.45 + 0.75 * fl)) * co * (0.07 + 0.93 * ht) + vec3(0.62, 0.085, 0.012) * (exp(-k.r * 15.0) * ht * 0.75 + fi * 0.6)) * uLava * pu * al; c *= 1.0 - co * al * 0.8; } }
          diffuseColor.rgb = c; gN = vec3((nn.x * 2.0 - 1.0), 0.0, (nn.y * 2.0 - 1.0)) * mix(1.0, 0.5, far); }`],[`#include <roughnessmap_fragment>`,`float roughnessFactor = gR;`],[`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 totalEmissiveRadiance += gE;`],[`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
 normal = normalize((viewMatrix * vec4(normalize(vNw + gN * 0.9), 0.0)).xyz);`]]}),this.build()}build(){let e=new Float32Array(309123),t=new Uint8Array(412164),n=new Float32Array(103041),r=new Uint8Array(103041);for(let i=0;i<321;i++)for(let a=0;a<321;a++){let o=i*321+a,s=b0[i*321+Math.max(0,a-1)],c=b0[i*321+Math.min(320,a+1)],l=b0[Math.max(0,i-1)*321+a],u=b0[Math.min(320,i+1)*321+a],d=(s-c)/4,f=(l-u)/4,p=1/Math.hypot(d,1,f);e.set([d*p,p,f*p],o*3);let m=T0(a*2-320,i*2-320,b0[o],Math.hypot(d,f));for(let e=0;e<4;e++)t[o*4+e]=Math.round(H(m[e])*255);n[o]=w0(a*2-320,i*2-320)*(1-m[3]),r[o]=Math.round(_0(a*2-320,i*2-320)*255)}for(let i=0;i<8;i++)for(let a=0;a<8;a++){let o=[1,2,5].map(o=>{let s=40/o+1,c=[],l=[],u=[],d=[],f=[],p=(o,s,d)=>{let p=a*40+o,m=i*40+s,h=m*321+p;return c.push(p*2-320,b0[h]-d,m*2-320),l.push(e[h*3],e[h*3+1],e[h*3+2]),u.push(t[h*4],t[h*4+1],t[h*4+2],t[h*4+3]),f.push(Math.round(n[h]*255),r[h]),c.length/3-1};for(let e=0;e<s;e++)for(let t=0;t<s;t++)p(t*o,e*o,0);for(let e=0;e<s-1;e++)for(let t=0;t<s-1;t++){let n=e*s+t;d.push(n,n+s,n+s+1,n,n+s+1,n+1)}let m=e=>{let t=-1,n=-1;for(let[r,i]of e){let e=i*s+r,a=p(r*o,i*o,1.5+o*.8);t>=0&&d.push(n,e,t,e,a,t,n,t,e,e,t,a),t=a,n=e}};{let e=[...Array(s).keys()];m(e.map(e=>[e,0])),m(e.map(e=>[e,s-1])),m(e.map(e=>[0,e])),m(e.map(e=>[s-1,e]))}let h=new go;return h.setAttribute(`position`,new z(c,3)),h.setAttribute(`normal`,new z(l,3)),h.setAttribute(`splat`,new to(new Uint8Array(u),4,!0)),h.setAttribute(`sand`,new to(new Uint8Array(f),2,!0)),h.setIndex(d),h.computeBoundingSphere(),h}),s=new ps(o[2],this.mat);s.receiveShadow=!0,s.matrixAutoUpdate=!1,this.group.add(s),this.chunks.push({c:o[0].boundingSphere.center.clone(),r:o[0].boundingSphere.radius,m:s,g:o})}}update(e,t){for(let n of this.chunks){let r=Math.max(0,Math.hypot(e.x-n.c.x,e.z-n.c.z)-57);n.m.geometry=n.g[r<30*t?0:r<150*t?1:2]}}},ov=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,sv=`uniform vec3 uFogCol, uFogSun, uSunDir; uniform vec4 uFogP; vec3 haze(vec3 c, vec3 w, float k){ vec3 d = normalize(w - cameraPosition); float sg = pow(max(dot(d, uSunDir), 0.0), 6.0); return mix(c, mix(uFogCol, uFogSun, sg * 0.85), k); }`,cv=class{group=new pi;heat=.35;hot=.35;u={uTime:V.uTime,uFogCol:V.uFogCol,uFogSun:V.uFogSun,uSunDir:V.uSunDir,uFogP:V.uFogP,uHot:{value:.35},uDim:{value:1}};constructor(e){let t=[],n=[],r=[],i=Math.atan2(p0.x-m0.x,p0.z-m0.z);for(let e=0;e<=34;e++)for(let r=0;r<=96;r++){let a=(r/96-.5)*2,o=i+Math.PI*Math.sign(a)*Math.abs(a)**1.35,s=e<5?3+e*3.6:17+(m0.r-17)*((e-4)/30)**1.12,c=m0.x+Math.sin(o)*s,l=m0.z+Math.cos(o)*s;t.push(c,v0(c,l)-1.2-(e===34?14:0),l),n.push(o-i,s)}for(let e=0;e<34;e++)for(let t=0;t<96;t++){let n=e*97+t,i=n+96+1;r.push(n,i,n+1,i,i+1,n+1)}let a=new go;a.setAttribute(`position`,new z(t,3)),a.setAttribute(`ar`,new z(n,2)),a.setIndex(r),a.computeVertexNormals();let o=new ps(a,new pl({side:2,uniforms:this.u,vertexShader:`attribute vec2 ar; varying vec2 vA; varying vec3 vW, vN; void main(){ vA = ar; vW = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vA; varying vec3 vW, vN; uniform float uTime, uHot; ${sv} float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        /* 一條岩漿：從缺口往下蜿蜒，越往下越細越暗 */
        float vein(float a0, float len, float s){ float q = (vA.y - 14.0) / len; float w = a0 + (n(vec2(vA.y * 0.035 + s, s)) - 0.5) * 0.26 * smoothstep(0.0, 0.25, q) * mix(1.0, 0.30, clamp(q, 0.0, 1.0)) + (n(vec2(vA.y * 0.12, s + 4.0)) - 0.5) * 0.05; float d = abs(vA.x - w) * vA.y, W = mix(4.6, 1.1, clamp(q, 0.0, 1.0)); return smoothstep(W, W * 0.25, d) * smoothstep(1.0, 0.72, q) * 1.6 + exp(-d * 0.16) * 0.30 * smoothstep(1.0, 0.3, q); }
        void main(){ vec3 N_ = normalize(vN); if (N_.y < 0.0) N_ = -N_; float up = clamp(vW.y / ${m0.h.toFixed(1)}, 0.0, 1.0), rk = n(vec2(vA.x * 46.0, vA.y * 0.10)) * 0.6 + n(vec2(vA.x * 120.0, vA.y * 0.24)) * 0.4;
          vec3 c = mix(vec3(0.050, 0.044, 0.043), vec3(0.150, 0.135, 0.130), rk) * (0.42 + 1.7 * max(dot(N_, uSunDir), 0.0)) * (0.6 + 0.8 * N_.y); c += uFogCol * 0.12 * N_.y;
          float v = vein(-0.05, 205.0, 1.0) + vein(0.34, 150.0, 7.0) + vein(-0.42, 128.0, 13.0) + vein(0.15, 92.0, 19.0) * 0.8 + vein(-0.22, 74.0, 23.0) * 0.8; float fl = 0.55 + 0.9 * n(vec2(vA.x * 30.0, vA.y * 0.16 - uTime * 0.55)); vec3 lv = mix(vec3(1.5, 0.10, 0.008), vec3(5.2, 1.35, 0.16), clamp(v * 0.62 * fl, 0.0, 1.0)) * v * fl * (0.55 + 0.65 * uHot);
          float rim = smoothstep(30.0, 9.0, vA.y); lv += vec3(3.4, 0.62, 0.06) * rim * (0.35 + uHot * 1.1);
          c = haze(c, vW, mix(0.86, 0.34, smoothstep(0.02, 0.52, up)) * clamp(0.35 + uFogP.x * 90.0, 0.45, 1.0)); c += lv * mix(0.30, 1.0, smoothstep(0.0, 0.30, up)); gl_FragColor = vec4(c, 1.0);${ov}`})),s=new Float32Array(80),c=new Eu;c.index=new il(1,1).index,c.attributes=new il(1,1).attributes;for(let e=0;e<20;e++)s.set([e/20,e*.618%1,e*.377%1,e*.713%1],e*4);c.setAttribute(`sd`,new rc(s,4)),c.instanceCount=20;let l=new ps(c,new pl({transparent:!0,depthWrite:!1,uniforms:{...this.u,map:{value:e}},vertexShader:`attribute vec4 sd; varying vec2 vU; varying float vA, vL, vK; varying vec3 vW; uniform float uTime, uHot; void main(){ vU = uv; float u = fract(sd.x + uTime * 0.021), e = pow(u, 0.72); vec3 c = vec3(${m0.x.toFixed(1)}, ${(m0.h-12).toFixed(1)}, ${m0.z.toFixed(1)}) + vec3((sd.y - 0.5) * (14.0 + 70.0 * e) + e * e * 120.0, e * 250.0, (sd.z - 0.5) * (14.0 + 70.0 * e) - e * e * 90.0);
        float s = mix(38.0, 175.0, e) * (0.8 + 0.5 * sd.w), r = sd.w * 6.28 + uTime * 0.05 * (sd.y - 0.5) + e * 1.5; vA = smoothstep(0.0, 0.07, u) * smoothstep(1.0, 0.55, u); vL = exp(-u * 9.0); vK = sd.z; vec4 v = viewMatrix * vec4(c, 1.0); vec2 p = position.xy * s; vec2 q = vec2(p.x * cos(r) - p.y * sin(r), p.x * sin(r) + p.y * cos(r)); v.xy += q; vW = c + vec3(0.0, q.y, 0.0); gl_Position = projectionMatrix * v; }`,fragmentShader:`varying vec2 vU; varying float vA, vL, vK; varying vec3 vW; uniform sampler2D map; uniform float uHot; ${sv} void main(){ vec4 t = texture2D(map, vU); float l = 0.55 + 0.75 * t.r * (0.6 + 0.4 * vK); vec3 c = mix(vec3(0.060, 0.052, 0.050), vec3(0.135, 0.120, 0.115), vK) * l + uFogCol * 0.16 * l; c += vec3(2.2, 0.42, 0.05) * vL * (0.25 + uHot * 0.9) * t.r; c = haze(c, vW, 0.24); gl_FragColor = vec4(c, t.a * vA * 0.86);${ov}`})),u=new Float32Array(270);for(let e=0;e<270;e++)u[e]=Math.sin(e*91.7)*43758.5%1;let d=new go;d.setAttribute(`position`,new to(u.map(Math.abs),3));let f={value:800};this.px=f;let p=new xc(d,new pl({transparent:!0,depthWrite:!1,blending:2,uniforms:{...this.u,uPx:f},vertexShader:`uniform float uTime, uHot, uPx; varying float vT; void main(){ float t = fract(position.x + uTime * (0.20 + position.y * 0.09)) * 5.6, a = position.z * 6.2832, v = (20.0 + 26.0 * position.y) * (0.45 + 0.75 * uHot), o = 3.0 + 9.0 * fract(position.y * 7.3); vec3 p = vec3(${m0.x.toFixed(1)}, ${(m0.h-14).toFixed(1)}, ${m0.z.toFixed(1)}) + vec3(sin(a) * o * t, v * t - 7.6 * t * t, cos(a) * o * t); vT = t / 5.6; vec4 c = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * c; gl_PointSize = clamp(uPx * (1.9 + 2.2 * position.z) * (1.0 - vT * 0.6) / max(-c.z, 1.0), 1.5, 26.0); }`,fragmentShader:`varying float vT; uniform float uHot; void main(){ float a = smoothstep(0.5, 0.05, length(gl_PointCoord - 0.5)); gl_FragColor = vec4(mix(vec3(5.0, 1.7, 0.35), vec3(1.6, 0.16, 0.01), vT) * a * smoothstep(1.0, 0.7, vT) * (0.35 + uHot), 1.0);${ov}`}));o.renderOrder=2,l.renderOrder=3,p.renderOrder=4;for(let e of[o,l,p])e.frustumCulled=!1,e.matrixAutoUpdate=!1;this.group.add(o,l,p),this.group.visible=!1}px;burst(e=1){this.hot=Math.max(this.hot,.35+.65*e)}update(e,t,n){this.group.visible=t,t&&(this.hot=m_(this.hot,this.heat,.55,e),this.u.uHot.value=m_(this.u.uHot.value,this.hot,6,e),this.px.value=n)}},lv={fern:[0,0,.3125,1],cycad:[.3125,0,.53125,1],conifer:[.53125,0,1,.5],broad:[.53125,.5,.6875,1],tuft:[.6875,.5,.84375,1],horse:[.84375,.5,1,1]},uv=class{p=[];n=[];u=[];c=[];w=[];i=[];v(e,t,n,r,i,a,o,s,c,l){this.p.push(e,t,n);let u=Math.hypot(r,i,a)||1;return this.n.push(r/u,i/u,a/u),this.u.push(o,s),this.c.push(c,c,c),this.w.push(l),this.p.length/3-1}frond(e,t,n,r,i,a,o,s,c=.25,l=.45,u=1,d=1,f=0){let[p,m,h,g]=lv[e],_=Math.sin(n),v=Math.cos(n),y=t[0],b=t[1],x=t[2],S=r,C=i/s,w=c>0?3:2,T=[];for(let e=0;e<=s;e++){let t=e/s,n=[],r=a/2,i=-Math.sin(S)*_,E=Math.cos(S),D=-Math.sin(S)*v,O=Math.cos(f),k=Math.sin(f),A=v*O+i*k,ee=E*k,te=-_*O+D*k,j=i*O-v*k,M=E*O,ne=D*O+_*k;for(let e=0;e<w;e++){let i=w===3?e-1:e*2-1,a=Math.abs(i)*r*c*.5;n.push(this.v(y+A*i*r+j*a,b+ee*i*r+M*a,x+te*i*r+ne*a,j+v*i*.35+_*.35,Math.abs(M)+.6,ne-_*i*.35+v*.35,U(p,h,(i+1)/2),U(g,m,t),U(l,u,Math.min(1,t*1.4)),t*t*d))}if(e)for(let e=0;e<w-1;e++)this.i.push(T[e],T[e+1],n[e+1],T[e],n[e+1],n[e]);T=n;let re=Math.cos(S)*C;y+=_*re,x+=v*re,b+=Math.sin(S)*C,S-=o/s}}cross(e,t,n,r,i=0,a=.5,o=1,s=0,c=0){let[l,u,d,f]=lv[e];for(let e=0;e<t;e++){let p=s+e*Math.PI/t,m=Math.sin(p)*n/2,h=Math.cos(p)*n/2,g=Math.cos(p)*c,_=-Math.sin(p)*c,v=[this.v(-h+g,i,m+_,-h*.4,1,m*.4,l,f,a,0),this.v(h+g,i,-m+_,h*.4,1,-m*.4,d,f,a,0),this.v(h+g,i+r,-m+_,h*.6,1,-m*.6,d,u,1,o),this.v(-h+g,i+r,m+_,-h*.6,1,m*.6,l,u,1,o)];this.i.push(v[0],v[1],v[2],v[0],v[2],v[3])}}tube(e,t,n,r=1,i=!1){let a=[],o=0;e.forEach((i,s)=>{let[c,l,u,d]=i,f=[];if(s){let t=e[s-1];o+=Math.hypot(c-t[0],l-t[1],u-t[2])*n}let p=i[4]??0;for(let e=0;e<=t;e++){let n=e/t*h_,i=d*(1+p*(.5+.5*Math.sin(n*5+1))+p*.3*Math.sin(n*3));f.push(this.v(c+Math.cos(n)*i,l,u+Math.sin(n)*i,Math.cos(n),.05,Math.sin(n),e/t*r,o,1,0))}if(s)for(let e=0;e<t;e++)this.i.push(a[e],f[e],f[e+1],a[e],f[e+1],a[e+1]);a=f})}build(){let e=new go;return e.setAttribute(`position`,new z(this.p,3)),e.setAttribute(`normal`,new z(this.n,3)),e.setAttribute(`uv`,new z(this.u,2)),e.setAttribute(`color`,new z(this.c,3)),e.setAttribute(`aw`,new z(this.w,1)),e.setIndex(this.i),e.boundingSphere=new so(new R,1e5),e}},dv={value:new sr(0,0,0,0)},fv={value:new sr(0,0,0,0)},pv={value:new bi(1,1,1)},mv={value:0},hv={value:new R},gv={fern:[.95,.95,0,.95],cover:[.4,.4,0,.62],grass:[.35,.35,0,.62],cycad:[1.1,1.1,0,1.5],shrub:[.75,.75,0,1],horse:[.4,.4,0,1],conifer:[.035,.2,.15,1],sapling:[.035,.3,.07,1],snag:[.045,.2,.36,1]},_v=`{
#ifdef USE_INSTANCING
  vec3 b_ = instanceMatrix[3].xyz; mat3 im = mat3(instanceMatrix); float s2 = dot(im[1], im[1]), s_ = sqrt(s2); vec3 wp = im * transformed;
#ifdef YIELD
  /* 擋在鏡頭和主角之間的整株一起讓開，不把葉子打成網點 */
  { vec3 a = uCut.xyz - cameraPosition; vec2 q = b_.xz - cameraPosition.xz; float L = max(length(a.xz), 0.01), t = dot(q, a.xz) / (L * L), tc = clamp(t, 0.0, 1.0), sy = cameraPosition.y + a.y * tc; vec2 pv = q - a.xz * tc; float pr = length(pv), hb = (sy - b_.y) / s_;
    float rr = s_ * mix(uYd.x, uYd.y, smoothstep(uYd.z * 0.6, uYd.z * 1.25 + 0.001, hb)); float yd = smoothstep(rr + uCut.w * 1.15, rr * 0.62 + uCut.w * 0.5, pr);
    #if YIELD == 1
      yd *= smoothstep(1.0 + rr * 0.6 / L, 1.0 + rr * 0.2 / L, t) * step(hb, uYd.w); /* 整棵等比例縮：半途看起來是小樹苗，不會收成一根細柱；再小就整棵不畫 */ yd = smoothstep(0.32, 0.72, yd); wp *= yd > 0.8 ? 0.0 : 1.0 - yd;
    #else
      yd *= smoothstep(1.0 + rr * 0.55 / L, 1.0 - 0.1 * rr / L, t) * smoothstep(0.0, uCut.w * 0.5, s_ * uYd.w - (sy - b_.y) + uCut.w * 0.6) * (1.0 - uHide); float hw = max(wp.y, 0.0); vec2 n = pr > 0.02 ? pv / pr : normalize(vec2(-a.z, a.x)); wp.y *= 1.0 - 0.86 * yd; wp.xz += n * yd * (hw * 0.75 + rr * 0.25);
    #endif
  }
#endif
  vec3 W = b_ + wp;
  vTone = fract(sin(dot(b_.xz, vec2(12.9, 78.2))) * 437.5);
  float ph = dot(b_.xz, vec2(0.11, 0.07)); float gust = sin(uTime * 0.9 + ph) * 0.6 + sin(uTime * 2.3 + ph * 3.1 + W.y * 0.6) * 0.4; vec3 off = vec3(uWind.x, 0.0, uWind.y) * gust * uWind.z * aw * min(s_ * 0.22, 0.5); off.y -= abs(gust) * aw * uWind.z * 0.05 * s_;
  for (int i = 0; i < 4; i++) { vec3 dv = W - uPush[i].xyz; float r = uPush[i].w, d = length(dv.xz); float k = clamp(1.0 - d / r, 0.0, 1.0) * smoothstep(r * 2.2, r * 0.6, W.y - uPush[i].y); k *= smoothstep(0.0, 0.25, aw) * step(s_ * uBend, r * 4.5); off.xz += dv.xz / max(d, 0.02) * k * r * 0.75; off.y -= k * min(wp.y, r) * 0.7; }
  float fade = 1.0 - smoothstep(uFade.x, uFade.y, distance(b_.xz, uFocus.xz));
  transformed = transpose(im) * (wp * fade + off * fade) / s2;
#endif
}`,vv={uniforms:{uCut:dv,uBody:fv},fragPars:`uniform vec4 uCut, uBody;`,frag:[[`#include <map_fragment>`,`{ vec3 a = uCut.xyz - cameraPosition, q = vFogW - cameraPosition; float L = length(a), cw = uCut.w * 2.6; float t = dot(q, a) / (L * L); float pr = length(q - a * clamp(t, 0.0, 1.0)); float k = smoothstep(0.96, 0.84, t) * smoothstep(cw * 1.22, cw * 1.0, pr); float nr = smoothstep(cw * 0.95, cw * 0.75, length(q)); k = max(k, nr);
    /* 身形外緣：把視線延伸到主角的深度，離頭到尾那條線夠近的葉子都讓開，頭和尾巴才不會被葉片切成一條條 */ if (uBody.w > 0.0 && t > 0.02) { float bb = dot(uBody.xyz, uBody.xyz), ab = dot(uBody.xyz, a) / (L * L), lim = 1.0, s = 0.0; vec3 e; for (int i = 0; i < 2; i++) { e = q * (lim / max(t, 0.02)) - a; s = clamp(dot(e, uBody.xyz) / bb, -1.0, 1.0); lim = max(0.1, 1.0 + s * ab); } e = q * (lim / max(t, 0.02)) - a; k = max(k, smoothstep(lim, lim * 0.93, t) * smoothstep(uBody.w * 1.25, uBody.w, length(e - uBody.xyz * s))); }
    if (k > 0.0) { vec2 g = floor(gl_FragCoord.xy); float th = fract(52.9829189 * fract(dot(g, vec2(0.06711056, 0.00583715)))); if (k * 1.02 > th) discard; } }
#include <map_fragment>`]]},yv=(e,t,n,r)=>{let i=r[0]-n[0],a=r[1]-n[1],o=H(((e-n[0])*i+(t-n[1])*a)/(i*i+a*a));return Math.hypot(e-n[0]-i*o,t-n[1]-a*o)};function bv(e,t,n,r={}){let i=r.bark?new hl({map:e,normalMap:r.nrm,roughness:.92,vertexColors:!0}):new hl({map:e,roughness:.9,vertexColors:!0,side:2,alphaTest:.5}),a=r.kind===`conifer`||r.kind===`sapling`||r.kind===`snag`,o=r.far?null:gv[r.kind??`fern`],s={key:`pl${r.bark?`b`:r.far?`f`:``}${o?a?`t`:`l`:``}`,uniforms:{uFocus:hv,uFade:t,uCut:dv,uBody:fv,uTint:pv,uHide:mv,uYd:{value:new sr(...o??[0,0,0,0])},uGlow:V.uGlow,uBend:{value:n}},vertPars:`uniform float uBend;
attribute float aw; uniform vec3 uFocus; uniform vec2 uFade; uniform vec4 uCut, uYd; uniform float uHide; varying float vTone;`,vert:_v,fragPars:`uniform vec4 uGlow; uniform vec3 uTint; varying float vTone;`},c=`#include <alphatest_fragment>`;p_(i,{...s,vertPars:(o?`#define YIELD ${a?1:2}
`:``)+s.vertPars,frag:r.bark?[]:[[`#include <map_fragment>`,`#include <map_fragment>
 diffuseColor.a = (diffuseColor.a - 0.42) / max(fwidth(diffuseColor.a), 0.02) + 0.5; diffuseColor.rgb *= mix(vec3(0.74, 0.82, 0.72), vec3(1.08, 1.0, 0.80), vTone) * uTint;`],[c,c],[`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
 normal = normalize(vNormal);`],[`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 { float bk = pow(saturate(dot(normalize(vFogW - cameraPosition), uSunDir)), 3.0); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.15, 1.2, 0.55) * uFogSun * (bk * ${r.far?`0.10`:`0.42`} + 0.05); ${r.far?``:`if (uGlow.w > 0.0) { float gd = smoothstep(uGlow.z, uGlow.z * 0.45, distance(vFogW.xz, uGlow.xy)); totalEmissiveRadiance += (diffuseColor.rgb * vec3(2.2, 2.4, 0.9) + vec3(0.10, 0.12, 0.02)) * gd * uGlow.w * (0.62 + 0.38 * sin(uTime * 4.2)); }`} }`]]});let l=new gl({depthPacking:mt,map:r.bark?null:e,alphaTest:r.bark?0:.4,side:2});return p_(l,{...s,fragPars:``,key:s.key+`d`}),{m:i,dm:l}}var xv=g_(99),Sv=(e,t)=>e+(t-e)*xv();function Cv(e,t,n){let r=new uv;for(let i=0;i<e;i++){let a=i/e*h_+Sv(-.25,.25),o=i%3==0;r.frond(`fern`,[Math.sin(a)*.03,0,Math.cos(a)*.03],a,o?Sv(1.15,1.35):Sv(.75,1.1),Sv(.9,1.12),.34*(e<8?1.35:1),o?Sv(1,1.4):Sv(1.1,1.7),t,n,.32)}return r}function wv(e,t,n){let r=new uv;for(let i=0;i<e;i++){let a=i*2.39996+Sv(-.1,.1),o=i/e;r.frond(`cycad`,[Math.sin(a)*.09,n,Math.cos(a)*.09],a,U(1.35,.15,o),Sv(1.15,1.35),.36*(e<12?1.5:1),U(.7,1.15,o),t,e<12?0:.35,.4,1,.5)}return r}function Tv(e,t,n,r,i=1){let a=new uv;for(let o=0;o<t;o++){let s=((o+Sv(0,.9))/t)**1.15,c=U(n,.955,s)*e,l=U(.225,.045,s**.8)*e*i*(.55+.45*Math.min(1,s*7+.3))*Sv(.72,1.18),u=o*2.39996+Sv(-.4,.4),d=U(.12,.95,s)+Sv(-.2,.2),f=U(.75,.25,s)+Sv(-.1,.25),p=Sv(-.55,.55);a.frond(`conifer`,[0,c,0],u,d,l,l*Sv(.85,1.05),f,r,r>1?.3:0,.5,1.05,.35,p),r>1&&a.frond(`conifer`,[0,c-l*.02,0],u+Sv(-.18,.18),d-.16,l*Sv(.72,.9),l*.62,f*1.25,r,0,.34,.86,.4,p+(o%2?1.15:-1.15))}return a.cross(`conifer`,2,.075*e,.1*e,.915*e,.95,.3),a}function Ev(e,t,n,r,i){let a=new uv,o=[];for(let n=0;n<=r;n++){let a=(n/r)**1.5;o.push([Math.sin(a*5)*.004*e,a*e*.97-(n?0:.6),Math.cos(a*4)*.004*e,t*(1-a*.93)*(1+i*.55*Math.exp(-a*26)),i*Math.exp(-a*22)])}return a.tube(o,n,.28,Math.max(1,Math.round(t*3))),a}function ey(e,t){let n=new uv,r=[];for(let e=0;e<=5;e++){let t=e/5;r.push([Math.sin(t*4)*.018,t*.92-(e?0:.05),Math.cos(t*3)*.015,.03*(1-t*.72)*(1+.5*Math.exp(-t*20)),Math.exp(-t*18)*.7])}n.tube(r,e,6,1);for(let e=0;e<t;e++){let r=.34+e/t*.56,i=e*2.4+.7,a=.26*(1-r*.62)*(.7+.5*(e*7%5)/5),o=Math.sin(i),s=Math.cos(i),c=[];for(let e=0;e<=3;e++){let t=e/3;c.push([o*a*t+Math.sin(r*4)*.018,r*.92+a*(.3*t+.42*t*t),s*a*t,.01*(1-t*.85)*(1.25-r)])}n.tube(c,4,6,1)}return n.c=n.c.map(()=>.2),n}function ty(e,t=!1){let n=new uv;for(let r=0;r<e;r++){let i=r*2.4,a=r/e;t?n.cross(`broad`,1,.6,1,0,.4,.5,i):n.frond(`broad`,[Math.sin(i)*.08*a,0,Math.cos(i)*.08*a],i,U(1.4,.65,a),Sv(.75,1.1),.34,Sv(.4,.9),2,.2,.4,1,.7)}return n}function ny(e){let t=new uv;for(let n=0;n<e;n++){let r=n*2.4,i=.28*Math.sqrt(n/e);t.cross(`horse`,1,.42,Sv(.75,1.1),0,.5,.35,r,i)}return t}function ry(e){let t=new uv;return t.cross(`tuft`,e,.5,.62,0,.45,.6),t}function iy(e=.62){let t=new uv;for(let n=0;n<3;n++){let r=n*Math.PI/3+.2,i=Math.sin(r)*e/2,a=Math.cos(r)*e/2,o=[t.v(-a,0,i,+-a,.55,+i,0,0,.36,0),t.v(a,0,-i,+a,.55,+-i,1,0,.36,0),t.v(a,1,-i,a*.8,1.1,-i*.8,1,1,.8,.12),t.v(-a,1,i,-a*.8,1.1,i*.8,0,1,.8,.12)];t.i.push(o[0],o[1],o[2],o[0],o[2],o[3])}return t}var ay=[[q.meadow,78],[q.arena,62],[q.ankyFlat,44],[q.nest,13],[q.mother,20],[q.eggs,9]];function oy(e,t){let n=l0(e*.011+20,t*.011-6,4),r=Math.hypot(e,t),i=W(-.18,.22,n)+W(190,260,r)*.8;for(let[n,r]of ay)i*=W(r*.6,r*1.15,Math.hypot(e-n[0],t-n[1]));return H(i)}var sy=class{atlas;barkC;barkN;r;group=new pi;kinds={};trees=[];tg=new Map;q=1;last=new R(1e9,0,0);lastA=9;lastR=0;view=1;falling=[];fg={};fm;onFall;constructor(e,t,n,r){this.atlas=e,this.barkC=t,this.barkN=n,this.r=r;for(let e of[t,n])e.wrapS=e.wrapT=es}imp={};build(e){let t=0,n=0,r=g_(77),i=g_(4242),a=(e,a,o,s,c)=>{let u=[],d=[],f=[],p=[],m=Math.ceil(640/a),h=new Int32Array(m*m+1);n=0,c((t,r,i)=>{if(e!==`snag`&&t<-40&&_0(t,r)>.22+((t*5.3+r*8.7)%1+1)%1*.5)n++;else if(Math.abs(t)<317&&Math.abs(r)<317&&!(w0(t,r)>.3+((t*7.3+r*3.1)%1+1)%1*.4)&&!(t>150&&J(t,r)<.35)){let e=Math.floor((r+320)/a)*m+Math.floor((t+320)/a);u.push(t),d.push(r),f.push(i),p.push(e),h[e+1]++}});for(let e=0;e<m*m;e++)h[e+1]+=h[e];let g=u.length,_={name:e,cell:a,lods:s,bend:o,max:0,n:g,dim:m,x:new Float32Array(g),z:new Float32Array(g),y:new Float32Array(g),s:new Float32Array(g),a:new Float32Array(g),start:h,alive:new Uint8Array(g).fill(1),meshes:[],fade:[]},v=h.slice();for(let e=0;e<g;e++){let t=v[p[e]]++;_.x[t]=u[e],_.z[t]=d[e],_.y[t]=J(u[e],d[e]),_.s[t]=f[e]}for(let e=0;e<g;e++)_.a[e]=(e<g-t?i():r())*h_;if(e!==`grass`&&e!==`snag`)for(let e=0;e<n;e++)i();t=0;let y=e===`fern`?[420,900,3600]:e===`cover`||e===`grass`?[1500]:e===`conifer`?[90,160,1400]:e===`sapling`?[120,700]:[260,900];return s.some(e=>e[0].mat===`imp`)&&(this.imp[e]=function(e,t,n,r,i){let a=new lr(384,640,{generateMipmaps:!0,minFilter:l,colorSpace:ht,samples:4}),o=new Si,s=new Cu(-.31,.31,1,0,-2,2);s.position.z=1,o.add(new ps(t,new ts({map:r,alphaTest:.4,vertexColors:!0,side:2,toneMapped:!1})),new ps(n,new ts({map:i,toneMapped:!1}))),o.traverse(e=>{e.frustumCulled=!1});let c=e.getClearColor(new bi).clone(),u=e.getClearAlpha(),d=e.getRenderTarget();return e.setClearColor(new bi(.03,.055,.02),0),e.setRenderTarget(a),e.clear(),e.render(o,s),e.setRenderTarget(d),e.setClearColor(c,u),a.texture.anisotropy=4,a.texture}(this.r,s[0][0].g,s[0][1].g,this.atlas,this.barkC)),s.forEach((t,n)=>{let r={value:new hn(1e6,1e6+1)};_.fade.push(r),_.meshes.push(t.map(t=>{let{m:i,dm:a}=bv(t.mat===`bark`?this.barkC:t.mat===`imp`?this.imp[e]:this.atlas,r,o,t.mat===`bark`?{bark:!0,nrm:this.barkN,kind:e}:{far:t.mat===`imp`,kind:e}),s=new dc(t.g,i,Math.min(g,y[n]??800)||1);return s.name=e+n+t.mat[0],s.customDepthMaterial=a,s.castShadow=!!t.cast,s.receiveShadow=!0,s.frustumCulled=!1,s.count=0,s.instanceMatrix.setUsage(xt),this.group.add(s),s}))}),this.kinds[e]=_,_},o=(e,t)=>n=>{for(let r=-320;r<320;r+=e)for(let a=-320;a<320;a+=e){let o=a+i()*e,s=r+i()*e;t(o,s,e=>n(o,s,e))}},s=(e,t,n=!1)=>({g:e.build(),r:t,cast:n,mat:`leaf`}),c=(e,t,n=!1)=>({g:e.build(),r:t,cast:n,mat:`bark`}),u=(e,t=.62)=>({g:iy(t).build(),r:e,mat:`imp`}),d=(e,t,n=.35)=>S0(e,t)>n,f=(e,t)=>Math.hypot(e-q.nest[0],t-q.nest[1]),p=(e,t,n,r)=>W(r*.55,r*1.1,Math.hypot(e-n[0],t-n[1])),m=(e,t)=>Math.min(1,p(e,t,q.meadow,80),p(e,t,q.arena,66),p(e,t,q.ankyFlat,46));a(`fern`,6,1,[[s(Cv(12,4,.3),9,!0)],[s(Cv(7,2,0),26)],[s(Cv(4,1,0),110)]],(e=>n=>{e(n);for(let[e,i]of[[q.nest,q.eggs],[q.eggs,q.mother]]){let a=i[0]-e[0],o=i[1]-e[1],s=Math.hypot(a,o);for(let i=2;i<s-2;i+=.8)for(let c of[-1,1]){let l=c*(.85+r()*r()*2.6),u=i+(r()-.5)*.8,d=e[0]+(a*u-o*l)/s,p=e[1]+(o*u+a*l)/s,m=U(.42,1,r());!(r()<.78)||S0(d,p)<.3||f(d,p)<2.6||Math.hypot(d-q.eggs[0],p-q.eggs[1])<2.8||(n(d,p,m),t++)}}for(let e=-8;e<100;e+=8.2)for(let i=-96;i<98;i+=8.2){let a=i+(r()-.5)*4.6,o=e+(r()-.5)*4.6,s=Math.min(yv(a,o,q.nest,q.eggs),yv(a,o,q.eggs,q.mother)),c=r();if(!(s>34||c>1.25-s/60||S0(a,o)<.45||C0(a,o)>.5||f(a,o)<7||Math.hypot(a-q.eggs[0],o-q.eggs[1])<9||Math.hypot(a-q.mother[0],o-q.mother[1])<7)){this.hides.push({x:a,z:o});for(let e=0;e<7;e++){let i=e*2.4+r(),s=e?.42+.34*r():0;n(a+Math.cos(i)*s,o+Math.sin(i)*s,U(.72,1.05,r())),t++}}}})(o(1.75/Math.sqrt(e),(e,t,n)=>{if(S0(e,t)<.3||f(e,t)<3.2||Math.hypot(e-q.eggs[0],t-q.eggs[1])<3.4)return;let r=W(-.12,.26,l0(e*.055,t*.055+33,3)),a=Math.exp(-(((e-q.fernDeep[0])**2+(t-q.fernDeep[1])**2)/700)),o=e<-100||e>102||t<-4||t>100?0:Math.exp(-(yv(e,t,q.nest,q.eggs)**2)/260)+Math.exp(-(yv(e,t,q.eggs,q.mother)**2)/260);i()>(r*.85+a*.6+.05)*(.12+.88*m(e,t))+o*.34||C0(e,t)>.75||n(U(.42+Math.min(1,o)*.28,1.25,i()**1.3)*(.8+r*.45))}))),a(`cover`,8,.5,[[s(ry(2),34)]],o(2.1/Math.sqrt(e),(e,t,n)=>{!d(e,t,.2)||f(e,t)<2.4||i()>W(-.3,.3,c0(e*.13,t*.13+5))*(1-.25*m(e,t))||n(U(.22,.62,i()))})),a(`cycad`,20,1.4,[[s(wv(26,4,.55),26,!0),c(Ev(.62,.15,8,3,.2),26,!0)],[s(wv(9,2,.5),170)]],o(11,(e,t,n)=>{!d(e,t,.8)||f(e,t)<7||i()>.42*W(-.2,.2,c0(e*.02+8,t*.02))*(.3+.7*m(e,t))||n(U(1,2.3,i()))})),a(`shrub`,16,1.2,[[s(ty(16),24,!0)],[s(ty(5,!0),130)]],o(7,(e,t,n)=>{!d(e,t,.5)||f(e,t)<6||i()>.5*W(-.1,.3,c0(e*.03,t*.03+60))*(.35+.65*m(e,t))||n(U(.9,2.6,i()*i()))})),a(`horse`,10,1,[[s(ny(9),26,!0)],[s(ny(4),90)]],o(1.9,(e,t,n)=>{let r=S0(e,t);r<-.45||r>.55||i()>.62*W(-.05,.25,c0(e*.06+5,t*.06))||n(U(.7,1.7,i()))}));let h=[q.nest,q.eggs,q.mother];a(`conifer`,40,6,[[s(Tv(1,60,.2,2),48,!0),c(Ev(1,.024,10,8,.8),48,!0)],[s(Tv(1,40,.2,1,1.1),88),c(Ev(1,.023,5,3,.3),88)],[u(900)]],o(8.6,(e,t,n)=>{!d(e,t,1.1)||h.some(n=>Math.hypot(e-n[0],t-n[1])<9)||i()>oy(e,t)*.62||C0(e,t)>1.3||n(U(17,33,i()**.8))})),a(`sapling`,24,3,[[s(Tv(1,34,.12,2,1.45),34,!0),c(Ev(1,.022,7,4,.4),34,!0)],[u(260,.78)]],o(9.5,(e,t,n)=>{!d(e,t,.9)||f(e,t)<8||i()>.1+oy(e,t)*.36||n(U(3.2,8.5,i()))}));let g=g_(515);a(`grass`,8,.9,[[s(ry(3),44)]],e=>{for(let[n,r,i]of[[q.meadow,84,3],[q.arena,70,2],[q.ankyFlat,50,2]])for(let a=-r;a<r;a+=1.2)for(let o=-r;o<r;o+=1.2){let s=n[0]+o+g()*1.2,c=n[1]+a+g()*1.2,l=Math.hypot(s-n[0],c-n[1])/r,u=g(),f=g();l>1||u>.05+.85*W(-.1,.34,c0(s*.085+11,c*.085))*(1-W(.75,1,l))||!d(s,c,.35)||C0(s,c)>.7||(t++,e(s,c,U(1.2,i,f*f)))}});let _=g_(616);a(`snag`,30,4,[[c(ey(9,7),60,!0)],[c(ey(5,4),420)]],e=>{for(let n=-320;n<90;n+=13)for(let r=-320;r<-40;r+=13){let i=r+_()*13,a=n+_()*13,o=_(),s=_(),c=_0(i,a),l=1-W(18,46,Math.hypot(i-q.arena[0],a-q.arena[1]));t++,c<.45||o>.62-l*.44||J(i,a)<.9||J(i,a)>60?t--:e(i,a,U(6,15,s*s))}});for(let[e,t,n]of[[`conifer`,.026,!0],[`sapling`,.024,!1],[`snag`,.03,!1]]){let r=this.kinds[e];for(let e=0;e<r.n;e++){let i={kind:r,i:e,x:r.x[e],z:r.z[e],y:r.y[e],r:r.s[e]*t,s:r.s[e],big:n};this.trees.push(i);let a=(Math.floor(i.z/10)+64)*128+Math.floor(i.x/10)+64,o=this.tg.get(a);o?o.push(i):this.tg.set(a,[i])}}for(let e of[`conifer`,`sapling`])this.fg[e]=[this.kinds[e].lods[0][0].g,this.kinds[e].lods[0][1].g];this.fg.snag=[new go,this.kinds.snag.lods[0][0].g];let v=new hl({map:this.atlas,alphaTest:.45,side:2,vertexColors:!0,roughness:.7}),y=new hl({map:this.barkC,normalMap:this.barkN,roughness:.9,vertexColors:!0});this.fm={leaf:p_(v,{key:`fl`}),bark:p_(y,{key:`fb`})}}near(e,t,n,r){let i=Math.floor((e-n)/10),a=Math.floor((e+n)/10),o=Math.floor((t-n)/10),s=Math.floor((t+n)/10);for(let e=o;e<=s;e++)for(let t=i;t<=a;t++){let n=this.tg.get((e+64)*128+t+64);if(n)for(let e of n)e.kind.alive[e.i]&&r(e)}}hides=[];coverAt(e,t){let n=0;for(let[r,i]of[[`fern`,.85],[`shrub`,.7],[`cycad`,.8],[`horse`,.5]]){let a=this.kinds[r],o=Math.floor((e+320)/a.cell),s=Math.floor((t+320)/a.cell);for(let r=s-1;r<=s+1;r++)for(let s=o-1;s<=o+1;s++){if(s<0||r<0||s>=a.dim||r>=a.dim)continue;let o=r*a.dim+s;for(let r=a.start[o];r<a.start[o+1];r++){let o=a.s[r]*i,s=Math.hypot(a.x[r]-e,a.z[r]-t);s<o&&(n+=(1-s/o*.5)*W(.35,.8,a.s[r]))}}}return Math.min(1,n*.85)}break(e,t,n,r){if(!e.kind.alive[e.i])return;e.kind.alive[e.i]=0,this.last.x=1e9;let i=new pi,[a,o]=this.fg[e.kind.name],s=new ps(a,this.fm.leaf),c=new ps(o,this.fm.bark);s.castShadow=c.castShadow=!0,s.frustumCulled=c.frustumCulled=!1,i.add(s,c),i.position.set(e.x,e.y,e.z),i.scale.setScalar(e.s);let l=1/(Math.hypot(t,n)||1);i.userData.r=e.kind.a[e.i],this.group.add(i),this.falling.push({g:i,t:0,ax:new R(n*l,0,-t*l),v:.35+r*.12,a:0,s:e.s}),this.falling.length>5&&this.falling.shift().g.removeFromParent()}warm(e,t,n,r){for(let r of Object.values(this.kinds))for(let i of r.meshes)for(let r of i)r.count||(r.setMatrixAt(0,new fr().makeScale(.5,.5,.5).setPosition(e,t,n)),r.instanceMatrix.clearUpdateRanges(),r.instanceMatrix.needsUpdate=!0,r.count=1,r.visible=!0);if(this.last.x=1e9,r)for(let[e,t]of Object.values(this.fg))for(let[n,i]of[[e,this.fm.leaf],[t,this.fm.bark]]){let e=new ps(n,i);e.castShadow=!0,e.frustumCulled=!1,e.scale.setScalar(.3),r.add(e)}}update(e,t,n,r,i){for(let e of[...this.falling])e.t+=n,e.a<1.5&&(e.v+=Math.sin(e.a+.06)*9.8*1.4/e.s*n*1.6,e.a=Math.min(1.5,e.a+e.v*n),e.a>=1.5&&this.onFall?.(e.g.position.x-e.ax.z*e.s*.5,e.g.position.z+e.ax.x*e.s*.5,e.s)),e.g.quaternion.setFromAxisAngle(e.ax,e.a),e.t>9&&(e.g.position.y-=n*.5,e.t>13&&(e.g.removeFromParent(),this.falling.splice(this.falling.indexOf(e),1)));let a=e.position,o=e.matrixWorld.elements,s=-o[8],c=-o[10],l=Math.atan2(s,c);if(- -o[9],hv.value.copy(t),Math.hypot(a.x-this.last.x,a.z-this.last.z)<.35*this.view&&Math.abs(Math.atan2(Math.sin(l-this.lastA),Math.cos(l-this.lastA)))<.05&&this.lastR===this.view*this.q)return;this.last.copy(a),this.lastA=l,this.lastR=this.view*this.q;let u=Math.atan(Math.tan(r*Math.PI/360)*i)+.12,d=Math.cos(Math.min(Math.PI,u)),f=Math.hypot(s,c)||1,p=s/f,m=c/f;for(let e of Object.values(this.kinds)){let t=e.name===`conifer`||e.name===`sapling`?1:this.view,n=e.lods.map((n,r)=>n[0].r*(r===e.lods.length-1?Math.max(1,t):t)*(e.name===`conifer`&&r>1?1:this.q)),r=Math.min(n[n.length-1],900),i=e.lods.map(()=>0),o=e.meshes.map(e=>e[0].instanceMatrix.array),s=e.meshes.map(e=>e[0].instanceMatrix.count);e.fade.forEach((t,n)=>t.value.set(n===e.lods.length-1?r*.78:1e6,n===e.lods.length-1?r:1e6+1));let c=e.name===`fern`,l=Math.max(0,Math.floor((a.x-r+320)/e.cell)),u=Math.min(e.dim-1,Math.floor((a.x+r+320)/e.cell)),f=Math.max(0,Math.floor((a.z-r+320)/e.cell)),h=Math.min(e.dim-1,Math.floor((a.z+r+320)/e.cell)),g=e.cell*.75+4*Math.min(1,this.view);for(let t=f;t<=h;t++)for(let f=l;f<=u;f++){let l=(f+.5)*e.cell-320-a.x,u=(t+.5)*e.cell-320-a.z,h=Math.hypot(l,u);if(h>r+g||h>g+3&&l*p+u*m<d*h-g)continue;let _=t*e.dim+f;for(let t=e.start[_];t<e.start[_+1];t++){if(!e.alive[t])continue;let l=e.x[t]-a.x,u=e.z[t]-a.z,f=Math.hypot(l,u);if(f>r)continue;let h=e.s[t];if(f>h*1.2+2&&l*p+u*m<d*f-h||c&&f>n[1]&&t%7/7<W(n[1],r,f)*.72)continue;let g=0;for(;g<n.length-1&&f>n[g]*(.9+.2*(t%5/5));)g++;for(;g<n.length-1&&i[g]>=s[g];)g++;if(i[g]>=s[g])continue;let _=i[g]++*16,v=o[g],y=Math.cos(e.a[t])*h,b=Math.sin(e.a[t])*h,x=c&&f>n[1]?1.25:1;v[_]=y*x,v[_+1]=0,v[_+2]=-b*x,v[_+3]=0,v[_+4]=0,v[_+5]=h*x,v[_+6]=0,v[_+7]=0,v[_+8]=b*x,v[_+9]=0,v[_+10]=y*x,v[_+11]=0,v[_+12]=e.x[t],v[_+13]=e.y[t]-.02*h,v[_+14]=e.z[t],v[_+15]=1}}e.meshes.forEach((e,t)=>e.forEach((e,n)=>{e.count=i[t],n&&e.instanceMatrix.array.set(o[t].subarray(0,i[t]*16)),e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,i[t]*16),e.instanceMatrix.needsUpdate=!0,e.visible=i[t]>0}))}}},cy=class{group=new pi;logs=[];rocks=[];eggMat;eggG;shellG;constructor(e,t,n){e.wrapS=e.wrapT=es;let r=g_(77),i=p_(new hl({map:e,roughness:.88}),{key:`rock`,vertPars:`varying vec3 vRn;`,vert:`
#ifdef USE_INSTANCING
 vRn = normalize(mat3(instanceMatrix) * normal);
#else
 vRn = normalize(mat3(modelMatrix) * normal);
#endif
`,fragPars:`varying vec3 vRn;`,frag:[[`#include <map_fragment>`,`{ vec3 w = pow(abs(vRn), vec3(4.0)); w /= w.x + w.y + w.z; vec3 q = vFogW * 0.42; vec3 c = texture2D(map, q.zy).rgb * w.x + texture2D(map, q.xz).rgb * w.y + texture2D(map, q.xy).rgb * w.z; float g = texture2D(map, q.xz * 0.23).g; c *= 0.6 + g; float ah = smoothstep(96.0, 62.0, distance(vFogW.xz, vec2(-146.0, -16.0))), ms = smoothstep(0.55, 0.9, vRn.y + (g - 0.3) * 1.2) * (1.0 - ah); c *= 1.0 - ah * 0.55; diffuseColor.rgb = mix(c, vec3(0.055, 0.085, 0.022) * (0.6 + g * 2.0), ms * 0.75); }`]]}),a=(e,t)=>{let n=new rl(1,t),r=n.attributes.position,i=new R;for(let t=0;t<r.count;t++){i.fromBufferAttribute(r,t).normalize();let n=1+l0(i.x*1.5+e*9,i.y*1.5+i.z*1.9,4)*.55,a=Math.max(Math.abs(i.x*.9+i.y*.3),Math.abs(i.y*.95-i.z*.2),Math.abs(i.z*.9+i.x*.25));n*=U(1,.78/a,.55),i.multiplyScalar(n),i.y*=.72,r.setXYZ(t,i.x,i.y,i.z)}return n.deleteAttribute(`uv`),n.deleteAttribute(`normal`),function(e){let t=e.attributes.position,n=new Map,r=[],i=[];for(let e=0;e<t.count;e++){let a=`${t.getX(e).toFixed(4)},${t.getY(e).toFixed(4)},${t.getZ(e).toFixed(4)}`,o=n.get(a);o===void 0&&(o=r.length/3,n.set(a,o),r.push(t.getX(e),t.getY(e),t.getZ(e))),i.push(o)}let a=new go;return a.setAttribute(`position`,new z(r,3)),a.setAttribute(`uv`,new z(new Float32Array(r.length/3*2),2)),a.setIndex(i),a.computeVertexNormals(),a}(n)},o=[[],[],[]],s=(e,t,n)=>{let i=new fr().compose(new R(e,J(e,t)-n*.18,t),new gn().setFromEuler(new Sr((r()-.5)*.4,r()*h_,(r()-.5)*.4)),new R(n*U(.8,1.25,r()),n*U(.7,1.1,r()),n*U(.8,1.25,r())));o[r()*3|0].push(i),n>.55&&this.rocks.push({x:e,z:t,r:n*.92})};for(let e=0;e<520;e++){let e=(r()-.5)*320*1.9,t=(r()-.5)*320*1.9,n=c0(e*.02+50,t*.02);if(Math.hypot(e-q.nest[0],t-q.nest[1])<6||r()>.25+n*1.6+C0(e,t))continue;let i=1+(r()*4|0),a=U(.25,1.5,r()**2.4);for(let n=0;n<i;n++)s(e+(r()-.5)*a*3.4,t+(r()-.5)*a*3.4,a*(n?U(.2,.55,r()):1))}for(let e=0;e<90;e++){let e=(r()-.5)*420,t=u0(e)+(r()-.5)*34;S0(e,t)<.7&&S0(e,t)>-.6&&s(e,t,U(.15,.7,r()))}s(q.mother[0]+7,q.mother[1]+3,3.4),s(q.mother[0]+10,q.mother[1]-2,2.2),s(q.arena[0]-34,q.arena[1]+18,4.2),s(q.arena[0]+24,q.arena[1]-36,3.1);let c=g_(311);for(let[e,t]of[[-58,9],[84,11],[150,8]])for(let n=0;n<t;n++){let t=e+(c()-.5)*26,n=208+(c()-.4)*26;s(n-(f0(n,t)-n),t,U(.5,3,c()**2))}o.forEach((e,t)=>{let n=[4,1].map((n,r)=>{let o=new dc(a(t,n),i,r?e.length:70);return o.name=`rock`+t+r,o.castShadow=!r,o.receiveShadow=!0,o.frustumCulled=!1,o.count=0,o.instanceMatrix.setUsage(xt),this.group.add(o),o});this.rk.push({ms:n,src:e.map(e=>e.elements),s:e.map(e=>Math.hypot(e.elements[0],e.elements[1],e.elements[2]))})});let l=p_(new hl({map:t,normalMap:n,roughness:.95,side:2,vertexColors:!0}),{key:`log`,...vv}),u=[[-37,57,1.72],[6,36,1.9],[33,47,.9],[44,33,2.4],[-26,41,2.9],[90,90,1.1],[-70,0,.2]],d=g_(808),f=[[66,72,1.75],[51,69,.9],[79,79,2.3]];for(let[e,[t,n,i]]of[...u,...f].entries()){let a=e>=u.length,o=a?d:r,s=a?U(6.2,7.4,o()):U(4.6,6.6,o()),c=a?U(.44,.52,o()):U(.62,.78,o()),f=new ps(ly(s,c,o),l),p=Math.sin(i),m=Math.cos(i),h=J(t-p*s/2,n-m*s/2),g=J(t+p*s/2,n+m*s/2);f.position.set(t,(h+g)/2+c*.72,n),f.rotation.set(-Math.atan2(g-h,s),i,0,`YXZ`),f.castShadow=f.receiveShadow=!0,this.group.add(f),this.logs.push({x:t,z:n,yaw:i,len:s,r:c})}let p=[],m=(e,t,n,i)=>{for(let a=0;a<i;a++){let i=r()*h_,a=n*U(.78,1.18,r()),o=e+Math.cos(i)*a,s=t+Math.sin(i)*a,c=n*U(.35,1,r());p.push(new fr().compose(new R(o,J(o,s)+.03+r()*.07*n,s),new gn().setFromEuler(new Sr((r()-.5)*.5,-i+(r()-.5)*.9,(r()-.5)*.3,`YXZ`)),new R(.35+r()*.5,.35+r()*.5,c)))}};m(q.nest[0],q.nest[1],1.55,150),m(q.eggs[0],q.eggs[1],1.7,130);let h=new dc(new tl(.03,.045,1,5).rotateX(Math.PI/2),p_(new hl({map:t,roughness:.95,color:0xb39a80}),{key:`twig`}),p.length);p.forEach((e,t)=>h.setMatrixAt(t,e)),h.castShadow=h.receiveShadow=!0,h.computeBoundingSphere(),this.group.add(h);let g=(e=0,t=Math.PI)=>{let n=new al(1,28,20,0,h_,e,t),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getY(e);r.setXYZ(e,r.getX(e)*(1-t*.1)*.6,t,r.getZ(e)*(1-t*.1)*.6)}return n.computeVertexNormals(),n};this.eggG=g(),this.shellG=g(Math.PI*.42,Math.PI*.58);let _=`varying vec3 vE; float eh(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); } float en(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(mix(eh(i), eh(i+vec3(1,0,0)), f.x), mix(eh(i+vec3(0,1,0)), eh(i+vec3(1,1,0)), f.x), f.y), mix(mix(eh(i+vec3(0,0,1)), eh(i+vec3(1,0,1)), f.x), mix(eh(i+vec3(0,1,1)), eh(i+vec3(1,1,1)), f.x), f.y), f.z); }`,v=`{ float a = en(vE * 9.0 + 3.0), b = en(vE * 26.0), rg = sin(atan(vE.z, vE.x) * 46.0 + a * 5.0); vec3 c = mix(vec3(0.60, 0.53, 0.40), vec3(0.50, 0.41, 0.28), a); c = mix(c, vec3(0.17, 0.11, 0.07), smoothstep(0.62, 0.72, b * 0.7 + a * 0.35) * 0.85); c *= 0.93 + 0.07 * rg; if (!gl_FrontFacing) c = vec3(0.62, 0.55, 0.47); diffuseColor.rgb = c; }`;this.eggMat=p_(new hl({color:0xffffff,roughness:.55,side:2}),{key:`egg`,vertPars:`varying vec3 vE;`,vert:`vE = position;`,fragPars:_,frag:[[`#include <map_fragment>`,v]]}),this.crackMat=p_(new hl({color:0xffffff,roughness:.55,side:2}),{key:`eggx`,uniforms:{uHo:this.uHo,uHk:this.uHk},vertPars:`varying vec3 vE;`,vert:`vE = position;`,fragPars:`uniform vec4 uHo; uniform float uHk; ${_} vec4 shard(vec3 p, out vec3 cc){ vec3 i = floor(p), f = fract(p); float a = 9.0, b = 9.0; cc = vec3(0.0); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 o = vec3(float(x), float(y), float(z)), q = i + o, r = o + vec3(eh(q), eh(q + 17.1), eh(q + 41.7)) - f; float d = dot(r, r); if (d < a) { b = a; a = d; cc = p + r; } else if (d < b) b = d; } return vec4(sqrt(b) - sqrt(a), 0.0, 0.0, 0.0); }`,frag:[[`#include <map_fragment>`,`vec3 cc; vec3 sc = vec3(3.4, 2.5, 3.4); float ed = shard(vE * sc + (en(vE * 7.0) - 0.5) * 0.35, cc).x, gc = dot(normalize(cc / sc / vec3(0.6, 1.0, 0.6)), uHo.xyz), gp = dot(normalize(vE / vec3(0.6, 1.0, 0.6)), uHo.xyz); if (gc > uHk) discard; ${v} { float on = smoothstep(uHo.w, uHo.w + 0.22, gp), ln = 1.0 - smoothstep(0.02, 0.05 + 0.05 * on, ed); if (gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.035, 0.022, 0.014), ln * on * 0.95); else diffuseColor.rgb *= vec3(0.10, 0.075, 0.06) * (0.4 + 1.6 * smoothstep(uHk - 0.35, uHk, gp)); }`]]})}rk=[];lp=new R(1e9,0,0);la=9;update(e,t){let n=e.position,r=e.matrixWorld.elements,i=Math.hypot(r[8],r[10])||1,a=-r[8]/i,o=-r[10]/i,s=Math.atan2(a,o);if(!(Math.hypot(n.x-this.lp.x,n.z-this.lp.z)<.5&&Math.abs(s-this.la)<.05)){this.lp.copy(n),this.la=s;for(let e of this.rk){let r=[0,0];e.src.forEach((i,s)=>{let c=i[12]-n.x,l=i[14]-n.z,u=Math.hypot(c,l),d=e.s[s];if(u>(14+d*95)*t||u>d*2+4&&c*a+l*o<u*.35-d)return;let f=u<5+d*16&&r[0]<70?0:1;e.ms[f].instanceMatrix.array.set(i,r[f]++*16)}),e.ms.forEach((e,t)=>{e.count=r[t],e.instanceMatrix.needsUpdate=!0})}}}crackMat;uHo={value:new sr(0,1,0,2)};uHk={value:2};chipG=[];crackEgg(e,t,n){e.material=this.crackMat,e.updateMatrixWorld();let r=this.uHo.value,i=e.worldToLocal(n.clone());i.x/=.6,i.z/=.6,i.normalize(),i.y=Math.max(i.y,0)+.55,i.normalize(),r.set(i.x,i.y,i.z,[2,.45,-.15,-.8][t]),this.uHk.value=[2,.965,.86,.66][t]}chip(e){if(!this.chipG.length)for(let e=0;e<3;e++){let t=5+e,n=[],r=[],i=(e,t)=>{let r=1.25+e*Math.cos(t),i=e*Math.sin(t)/Math.sin(r);n.push(Math.sin(r)*Math.cos(i)*.6,Math.cos(r),Math.sin(r)*Math.sin(i)*.6)};i(0,0);for(let n=0;n<t;n++)i([.44,.27,.38,.22,.42,.3,.35][n*(e+2)%7],(n+.3*((n*7+e)%3))/t*h_);for(let e=0;e<t;e++)r.push(0,e+1,(e+1)%t+1);let a=new go;a.setAttribute(`position`,new z(n,3)),a.setIndex(r),a.computeVertexNormals(),a.center(),this.chipG.push(a)}let t=new ps(this.chipG[Math.random()*3|0],this.eggMat);return t.scale.setScalar(e),t.castShadow=!0,this.group.add(t),t}egg(e,t,n,r=.5,i=!1){let a=new ps(i?this.shellG:this.eggG,this.eggMat);return a.scale.setScalar(n),a.position.set(e,J(e,t)+n*(i?.62:.5),t),a.rotation.set(r*Math.sin(e*9),e*7+t*3,r*Math.cos(t*9)),a.castShadow=a.receiveShadow=!0,this.group.add(a),{m:a,x:e,z:t,eaten:!1}}warm(e){let t=new ps(this.eggG,this.crackMat);t.scale.setScalar(.1),e.add(t);for(let t of[this.eggG,this.shellG]){let n=new ps(t,this.eggMat);n.scale.setScalar(.1),n.castShadow=n.receiveShadow=!0,e.add(n)}}inLog(e,t){return this.logs.find(n=>{let r=e-n.x,i=t-n.z,a=Math.sin(n.yaw),o=Math.cos(n.yaw);return Math.abs(r*a+i*o)<n.len/2&&Math.abs(r*o-i*a)<n.r*.85})}collide(e){for(let t of this.rocks){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r),a=t.r*(e.S>.75&&t.r<1.2?0:.95)+e.r*.8;i<a&&t.r>e.S*.5&&(e.x+=n/i*(a-i),e.z+=r/i*(a-i))}if(!e.leap)for(let t of this.logs){let n=e.x-t.x,r=e.z-t.z,i=Math.sin(t.yaw),a=Math.cos(t.yaw),o=n*i+r*a,s=n*a-r*i;if(e.S<.16){let n=t.r*.95;if(Math.abs(o)<t.len/2&&Math.abs(Math.abs(s)-n)<.16){let t=Math.abs(s)<n?n-.17:n+.17,r=Math.sign(s||1)*t;e.x+=(r-s)*a,e.z+=-(r-s)*i}}else if(e.S<.75){let n=t.r+e.r*.7;if(Math.abs(o)<t.len/2+e.r*.5&&Math.abs(s)<n){let t=Math.sign(s||1)*n;e.x+=(t-s)*a,e.z+=-(t-s)*i}}}}};function ly(e,t,n){let r=[],i=[],a=[],o=[],s=n()*50;for(let n of[0,1]){let c=r.length/3;for(let o=0;o<=12;o++)for(let c=0;c<=18;c++){let l=c/18*h_,u=o===0||o===12?c0(Math.cos(l)*2+s,Math.sin(l)*2+o)*.7:0,d=t*(n?.86:1)*(1+c0(Math.cos(l)*1.3+s,Math.sin(l)*1.3+o*.35)*.16);r.push(Math.cos(l)*d,Math.sin(l)*d,(o/12-.5)*e+u),i.push(c/18*4,o/12*e*.45);let f=n?.28:.85;a.push(f,f,f)}for(let e=0;e<12;e++)for(let t=0;t<18;t++){let r=c+e*19+t,i=r+18+1;n?o.push(r,i,r+1,r+1,i,i+1):o.push(r,r+1,i,r+1,i+1,i)}}for(let e of[0,12])for(let t=0;t<18;t++){let n=e*19+t,r=n+247;o.push(n,n+1,r,n+1,r+1,r)}let c=new go;return c.setAttribute(`position`,new z(r,3)),c.setAttribute(`uv`,new z(i,2)),c.setAttribute(`color`,new z(a,3)),c.setIndex(o),c.computeVertexNormals(),c}var uy={legs:[{hip:`femur.L`,knee:`tibia.L`,ank:`meta.L`,toe:`toe.L`,root:`pelvis`,off:0,dir:1},{hip:`femur.R`,knee:`tibia.R`,ank:`meta.R`,toe:`toe.R`,root:`pelvis`,off:.5,dir:1}],spine:[`spine1`,`chest`],neck:[`neck1`,`neck2`,`neck3`],head:`head`,jaw:`jaw`,tail:[`tail1`,`tail2`,`tail3`,`tail4`,`tail5`,`tail6`]},dy={legs:[{hip:`femur.L`,knee:`tibia.L`,ank:`meta.L`,toe:`toe.L`,root:`pelvis`,off:0,dir:1},{hip:`femur.R`,knee:`tibia.R`,ank:`meta.R`,toe:`toe.R`,root:`pelvis`,off:.5,dir:1},{hip:`hum.L`,knee:`fore.L`,ank:`wrist.L`,toe:`hand.L`,root:`chest`,off:.27,dir:-1},{hip:`hum.R`,knee:`fore.R`,ank:`wrist.R`,toe:`hand.R`,root:`chest`,off:.77,dir:-1}],spine:[`spine1`,`chest`],neck:[`neck1`,`neck2`],head:`head`,jaw:`jaw`,tail:[`tail1`,`tail2`,`tail3`,`tail4`,`tail5`],quad:!0,duty:.68},fy=new R,py=new R,my=new R,hy=new R,gy=new gn,_y=new gn,vy=new gn,yy=new Sr,by=new fr,xy=new R(1,0,0);new R(0,1,0);function Sy(e,t,n){my.copy(e).normalize(),hy.copy(t).addScaledVector(my,-t.dot(my)).normalize();let r=new R().crossVectors(hy,my);return by.makeBasis(hy,my,r),n.setFromRotationMatrix(by)}var Cy=class{k;c;x=0;v=0;constructor(e,t){this.k=e,this.c=t}step(e,t){let n=Math.min(4,Math.ceil(t/.012)),r=t/n;for(let t=0;t<n;t++)this.v+=(-(this.x-e)*this.k-this.v*this.c)*r,this.x+=this.v*r;return this.x}},wy=class{ground;d;c;legs;S;x=0;z=0;y=0;yaw=0;speed=0;lastYaw=0;turn=0;vx=0;vz=0;px=0;pz=0;phase=Math.random();amp=0;pose={strike:0,jaw:0,roar:0,crouch:0,lower:0,tailSwing:0,tailLift:0,pitch:0,fall:0,air:0,shake:0,eat:0,spin:0,sweep:0};lookYaw=0;lookPitch=0;ly=0;lp=0;dip=new Cy(120,13);tail;roll=new Cy(60,9);gy=0;slopeP=0;slopeR=0;t=Math.random()*99;blink=2+Math.random()*3;eyeT=0;eyeY=0;fresh=!0;onStep;hipH;jawR;constructor(e,t,n,r){this.ground=r,this.d=e,this.c=t,this.S=n,this.hipH=e.asset.meta.hip,this.jawR=mn.degToRad(e.asset.meta.jawOpen??0),this.tail=t.tail.map((e,t)=>new Cy(46-t*5,7.5-t*.5)),this.legs=t.legs.map(t=>{let n=e.rest,r=n[t.hip],i=n[t.knee],a=n[t.ank],o=n[t.toe],s=i.clone().sub(r),c=a.clone().sub(i),l=o.clone().sub(a);return{...t,H:r,L1:s.length(),L2:c.length(),L3:l.length(),rest:o.clone(),restA:Math.atan2(-l.z,-l.y),bf:Sy(s,xy,new gn).invert(),bt:Sy(c,xy,new gn).invert(),bm:Sy(l,xy,new gn).invert(),plant:new R,from:new R,cur:new R,swing:0,down:!0,meta:Math.atan2(-l.z,-l.y),toeP:0,swT:0}})}place(e,t,n){this.x=this.px=e,this.z=this.pz=t,this.yaw=this.lastYaw=n,this.fresh=!0}setScale(e){this.S=e,this.fresh=!0}toWorld(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw);return t.set(this.x+(e.x*r+e.z*n)*this.S,0,this.z+(-e.x*n+e.z*r)*this.S)}mul(e,t,n,r,i=`YXZ`){let a=this.d.bones[e];a&&(yy.set(t,n,r,i),a.quaternion.setFromEuler(yy))}mouth(e){let t=this.d.asset.meta.mouth??[0,3,4];return e.set(t[0],t[1],t[2]).sub(this.d.rest.head),this.d.bones.head.localToWorld(e)}update(e,t=!1){if(e<=0)return;this.t+=e;let n=this.S,r=this.pose,i=this.c,a=this.d.bones,o=this.hipH*n,s=(this.x-this.px)/e,c=(this.z-this.pz)/e;this.px=this.x,this.pz=this.z,this.vx=m_(this.vx,s,14,e),this.vz=m_(this.vz,c,14,e);let l=Math.sin(this.yaw),u=Math.cos(this.yaw);this.vx*l+this.vz*u,this.speed=Math.hypot(this.vx,this.vz),this.turn=m_(this.turn,G(this.yaw-this.lastYaw)/e,10,e),this.lastYaw=this.yaw;let d=Math.max(this.speed,Math.abs(this.turn)*o*.42),f=d>o*.06&&r.air<=.001,p=d*d/(9.81*o),m=Math.max(o*.55,2.3*Math.max(p,1e-4)**.3*o*(i.stride??1)),h=f?d/m:0,g=W(.35,1.6,p),_=U(i.duty??.62,i.quad?.5:.4,g);this.amp=m_(this.amp,+!!f,6,e),this.phase=(this.phase+h*e)%1;let v=0,y=0,b=0,x=0,S=0,C=0,w=0;for(let t of this.legs){let n=this.toWorld(t.rest,fy);n.y=this.ground(n.x,n.z),this.fresh&&(t.plant.copy(n),t.cur.copy(n),t.down=!0,t.swing=0);let r=(this.phase+t.off)%1,a=f&&r>=_,s=h>0?(1-_)/h:.3,c=Math.hypot(t.cur.x-n.x,t.cur.z-n.z);if(t.down){t.cur.copy(t.plant);let e=this.legs.every(e=>e===t||e.down);a&&t.swT<=0||!f&&c>.1*o&&e?(t.down=!1,t.swing=0,t.from.copy(t.cur)):c>1.25*o&&(t.plant.copy(n),t.cur.copy(n)),t.swT=a?t.swT:0}if(!t.down){let r=f?H(s,.08,1.1):.34*Math.sqrt(o/1.2)+.08;t.swing+=e/r;let c=H(t.swing),l=(1-c)*r,u=f?l+_/Math.max(h,.01)*.5:0,d=o*.95,p=this.vx*u,m=this.vz*u,v=Math.hypot(p,m);if(v>d+this.speed*l){let e=(d+this.speed*l)/v;p*=e,m*=e}let y=n.x+p,b=n.z+m,x=c*c*(3-2*c),S=this.ground(y,b);if(t.cur.set(U(t.from.x,y,x),U(t.from.y,S,x),U(t.from.z,b,x)),t.cur.y+=Math.sin(Math.PI*c**.85)*o*U(.1,.24,g)*(i.quad?.7:1)*(f?1:.5),c>=1){t.down=!0,t.plant.copy(t.cur),t.plant.y=S,t.swT=f&&a?1:0;let e=U(.35,1,H(this.speed/(o*2.2)));this.dip.v-=e*.9*(i.quad?.5:1),this.roll.v+=(t.H.x>0?1:-1)*e*.35,this.fresh||this.onStep?.(t.cur.x,S,t.cur.z,t.H.x>0?1:-1,e)}}let l=t.down?t.plant.y:n.y;v+=l,t.H.z>.8?(y+=l,x++):(b+=l,S++),t.H.x>0?C+=l:w+=l}let T=this.legs.length,E=v/T;this.fresh&&(this.gy=E),this.gy=m_(this.gy,E,9,e);let D=1.2*o,O=this.ground(this.x+l*D,this.z+u*D)-this.ground(this.x-l*D,this.z-u*D);this.slopeP=m_(this.slopeP,H(-Math.atan2(O,2*D)*(i.quad?.95:.45),-.4,.4),6,e),this.slopeR=m_(this.slopeR,i.quad?H((C-w)/T*2/(o*.6),-.2,.2):0,5,e);let k=this.phase*h_,A=Math.sin(this.t*U(2.2,5.5,H(this.speed/(o*3)))/Math.max(.55,Math.sqrt(o))),ee=this.dip.step(0,e),te=this.amp,j=this.hipH,M=te*j*U(.016,-.045,g)*Math.cos(2*k+(i.quad?.6:-_*h_))*(i.bob??1),ne=this.gy+r.air;this.y=ne,this.d.position.set(this.x,ne,this.z),this.d.rotation.set(0,this.yaw,0),this.d.scale.setScalar(n);let re=a.root,ie=r.crouch*.3+g*.045*te;re.position.set(0,j+M+ee*j*.055-ie*j-r.fall*j*.62-Math.abs(Math.sin(r.spin/2))*j*.36,0);let N=H(-this.turn*this.speed/9.81*.55,-.22,.22);yy.set(this.slopeP+r.pitch,0,this.slopeR+N+this.roll.step(0,e)*.05+r.fall*1.38+r.spin,`YXZ`),re.quaternion.setFromEuler(yy);let ae=Math.sin(k),oe=Math.cos(k),se=(i.sway??1)*te;re.position.x=-Math.sin(k+.35)*.045*j*.35*se*(1-g*.5);let ce=-oe*.085*se,le=ae*.05*se*(1-g*.4),ue=r.shake*Math.sin(this.t*38)*.05;this.mul(`pelvis`,-r.strike*.04+r.roar*-.03,ce,le),this.ly=m_(this.ly,H(this.lookYaw,-1.5,1.5),5,e),this.lp=m_(this.lp,H(this.lookPitch,-.8,.8),5,e);let de=H(this.turn*.35,-.5,.5),fe=this.ly+de,pe=r.strike,me=r.roar,he=r.lower,ge=r.eat;if(i.spine.length,i.spine.forEach((e,t)=>this.mul(e,pe*.1-me*.1+he*.1+ge*.16+A*.004-g*te*.015,-ce*(t?1:.55)+fe*.1+r.sweep*.09,-le*.9+ue*.3)),!t&&a.chest){let e=1+A*.01;a.chest.scale.set(e,1,1)}let _e=i.neck.length,ve=Math.cos(2*k+.9)*.028*te*(1-g*.4),ye=this.slopeP+r.pitch,be=[pe*.34-me*.1+he*.32+ge*.42,pe*.1-me*.14+he*.2+ge*.3,pe*-.12-me*.02+he*.1+ge*.16];i.neck.forEach((e,t)=>this.mul(e,be[t]+(ve+this.lp*.55)/_e-ye*.18,fe*.62/_e-ce*.2+r.sweep*.8/_e,ue-r.sweep*.1)),this.mul(i.head,-pe*.3+me*.02+he*.28+ge*.12-ve*1.2+this.lp*.35-ye*.3+Math.sin(this.t*.7)*.012,fe*.28+Math.sin(this.t*.43)*.03*(1-te),ue*1.6+de*.12-r.sweep*.34),i.jaw&&a[i.jaw]&&this.mul(i.jaw,-this.jawR*(1-H(r.jaw+Math.max(0,A)*.035*(.4+g),0,1.75)),0,0);let xe=i.tail.length;for(let t=0;t<xe;t++){let n=(t+1)/xe,a=-this.turn*.16*(.6+n)+Math.sin(k-.9-t*.62)*.062*te*(i.sway??1)*(1-g*.35)+Math.sin(this.t*.8-t*.7)*.018+(r.tailSwing-r.sweep*.7)*.42*(.5+n),o=this.tail[t].step(a,e);this.mul(i.tail[t],-r.tailLift*.1*(1-n*.7)+Math.sin(2*k-1.2-t*.7)*.014*te+(t>1?.01:-.006)+ye*.12-pe*.02+r.crouch*.05+r.fall*.03,(t?0:-ce)+o,t?0:-le)}this.d.updateMatrixWorld(!0);let Se=by.clone().copy(this.d.matrixWorld).invert();for(let e of this.legs)this.solve(e,Se,_,f,g);if(!t){this.blink-=e,this.blink<-.2&&(this.blink=1.6+Math.random()*4.5);let t=Math.max(this.blink<0?Math.sin(H(-this.blink/.2)*Math.PI):0,r.fall,pe*.25),n=this.d.asset.meta.lidAxis;n&&a[`lid.L`]&&(fy.set(n[0],n[1],n[2]).normalize(),a[`lid.L`].quaternion.setFromAxisAngle(fy,t*1.9),fy.set(n[0],-n[1],-n[2]).normalize(),a[`lid.R`].quaternion.setFromAxisAngle(fy,t*1.9)),this.eyeT-=e,this.eyeT<0&&(this.eyeT=.4+Math.random()*2.2,this.eyeY=(Math.random()-.5)*.35);for(let e of[`eye.L`,`eye.R`])a[e]&&(yy.set(0,H(this.eyeY+this.lookYaw*.2,-.3,.3),0),a[e].quaternion.setFromEuler(yy));if(!i.quad&&a[`hum.L`]){let e=.1*te*Math.sin(k*2)+A*.03+me*-.25;this.mul(`hum.L`,e,0,.05),this.mul(`hum.R`,e,0,-.05),this.mul(`fore.L`,-.15-g*.3*te+e,0,0),this.mul(`fore.R`,-.15-g*.3*te-e,0,0)}}this.fresh=!1}solve(e,t,n,r,i){let a=this.d.bones,o=(this.phase+e.off)%1,s=this.pose,c=fy.copy(e.cur).applyMatrix4(t);c.y+=e.rest.y;let l=a[e.hip],u=l.parent,d=py.setFromMatrixPosition(l.matrixWorld).applyMatrix4(t);if(s.air>.001||s.fall>.3){let t=Math.max(H(s.air/(this.hipH*this.S*.12)),W(.3,.8,s.fall));c.lerp(my.set(e.rest.x+(d.x-e.H.x),d.y-(e.H.y-e.rest.y)*.8,d.z+(e.rest.z-e.H.z)+(s.fall>.3?.4:-.55*e.dir)),t)}let f=e.restA,p=0;if(r){if(e.down){let t=H(o/n),r=W(.62,1,t);f+=U(-.16,.12,t)*e.dir+r*.62,c.y+=r*.11*this.hipH*.5,p=r*.75}else{let t=H(e.swing);f+=Math.sin(Math.PI*Math.min(1,t*1.15))*U(.75,1.15,i)*(1-t*.3)-W(.6,1,t)*.12,p=U(.95,-.3,W(.05,.75,t))*(1-W(.85,1,t))}}else e.down||(f+=Math.sin(Math.PI*e.swing)*.35,p=Math.sin(Math.PI*e.swing)*.4);e.meta+=(f-e.meta)*.5,e.toeP+=(p-e.toeP)*.45;let m=hy.set(1,0,0),h=e.meta,g=new R,_=(e.L1+e.L2)*.992;for(let t=0;t<6&&(g.set(c.x,c.y+Math.cos(h)*e.L3,c.z+-Math.sin(h)*e.L3*-1),g.z=c.z+Math.sin(h)*e.L3,!(g.distanceTo(d)<=_));t++){let e=Math.atan2(d.z-c.z,d.y-c.y);h+=H(e-h,-.22,.22)}let v=new R().subVectors(g,d),y=v.length();y>_&&(v.multiplyScalar(_/y),g.copy(d).add(v),y=_);let b=v.clone().divideScalar(y),x=H((e.L1*e.L1+y*y-e.L2*e.L2)/(2*e.L1*y),-1,1),S=Math.sqrt(1-x*x),C=new R(Math.sign(e.H.x)*.1,0,e.dir);C.addScaledVector(b,-C.dot(b)).normalize();let w=d.clone().addScaledVector(b,e.L1*x).addScaledVector(C,e.L1*S);m.crossVectors(b,C).multiplyScalar(-e.dir),m.x<0&&m.negate();let T=vy.setFromRotationMatrix(by.copy(t)).normalize(),E=(e,t,n,r,i)=>{let o=Sy(n.clone().sub(t),m,new gn).multiply(r);return a[e].quaternion.copy(i).invert().multiply(o),o},D=u.getWorldQuaternion(new gn).premultiply(T),O=E(e.hip,d,w,e.bf,D),k=E(e.knee,w,g,e.bt,O),A=g.clone().add(new R(0,-Math.cos(h)*e.L3,-Math.sin(h)*e.L3));y>=_&&A.copy(c);let ee=E(e.ank,g,A,e.bm,k);gy.setFromAxisAngle(xy,e.toeP+(e.down?this.slopeP*1.2:0)),a[e.toe].quaternion.copy(_y.copy(ee).invert()).multiply(gy)}},Ty=new Sr,Ey=class{d;S;x=0;y=-2;z=0;yaw=0;pitch=0;roll=0;speed=0;jaw=0;w=Math.random()*9;turn=0;ly=0;t=Math.random()*9;constructor(e,t){this.d=e,this.S=t}mouth(e){let t=this.d.asset.meta.mouth;return e.set(t[0],t[1],t[2]).sub(this.d.rest.head),this.d.bones.head.localToWorld(e)}update(e){if(e<=0)return;this.t+=e;let t=this.d.asset.meta.len*this.S,n=H(this.speed/(t*.62)+.16,.16,1.7);this.w+=n*Math.PI*2*e,this.turn=m_(this.turn,G(this.yaw-this.ly)/e,6,e),this.ly=this.yaw;let r=U(.06,.2,H(this.speed/(t*.8))),i=this.d,a=i.bones,o=(e,t,n,r)=>{let i=a[e];i&&(Ty.set(t,n,r,`YXZ`),i.quaternion.setFromEuler(Ty))};i.position.set(this.x,this.y,this.z),i.scale.setScalar(this.S),Ty.set(this.pitch,this.yaw,this.roll-H(this.turn*.35,-.5,.5),`YXZ`),i.quaternion.setFromEuler(Ty);let s=H(this.turn*.22,-.4,.4),c=e=>Math.sin(this.w-e);o(`root`,0,c(0)*r*.22,0),o(`spine1`,0,-c(.2)*r*.25+s*.4,0),o(`chest`,0,-c(.1)*r*.15+s*.4,0),o(`neck1`,-this.pitch*.12,s*.5,0),o(`head`,-this.jaw*.16,s*.4+c(0)*r*.1,0);for(let e=1;e<=6;e++)o(`tail`+e,0,c(.45+e*.62)*r*(.35+e*.32)-s*.35,0);o(`jaw`,-mn.degToRad(i.asset.meta.jawOpen??0)*(1-H(this.jaw,0,1.9)),0,0);let l=Math.sin(this.t*1.3)*.12,u=H(this.turn*.4,-.4,.4);o(`padF.L`,.05+u,.12+l*.4,l),o(`padF.R`,.05-u,-.12-l*.4,-l),o(`padB.L`,0,.2-l*.4,-l*.7),o(`padB.R`,0,-.2+l*.4,l*.7)}},e2={rex:{asset:`rex_adult`,quad:!1,r:.95,front:3.6,back:3.4,walk:2.5,run:7.4,turn:1.55,acc:2.3,step:`step_big`},juv:{asset:`rex_juv`,quad:!1,r:.7,front:3.4,back:3.2,walk:3,run:13.2,turn:2.9,acc:5.5,step:`step_mid`},baby:{asset:`rex_baby`,quad:!1,r:.7,front:3,back:2.8,walk:3.2,run:8.6,turn:6.5,acc:14,step:`step_small`},raptor:{asset:`raptor`,quad:!1,r:.6,front:3.2,back:3,walk:3,run:7.6,turn:3.6,acc:6,step:`step_small`},trike:{asset:`trike`,quad:!0,r:1.15,front:3.9,back:2.2,walk:1.3,run:10.5,turn:.95,acc:5,step:`step_big2`},edmonto:{asset:`edmonto`,quad:!0,r:.8,front:3.9,back:3,walk:1.5,run:9,turn:1.7,acc:4,step:`step_mid`},ornitho:{asset:`ornitho`,quad:!1,r:.55,front:2.9,back:2.8,walk:2.6,run:13.4,turn:3,acc:8,step:`step_small`},mosa:{asset:`mosa`,quad:!0,r:1,front:5.2,back:5.2,walk:3,run:11,turn:1.4,acc:6,step:`step_big2`},anky:{asset:`anky`,quad:!0,r:1.2,front:3,back:2.4,walk:1,run:4,turn:1,acc:3,step:`step_big2`}},t2=class{g;kind;d;rig;S;k;x=0;z=0;yaw=0;sp=0;wantYaw=0;wantSp=0;hp=1;max=1;state=`idle`;t=0;data={};dead=!1;hidden=!1;solid=!0;ghost=!1;brain=null;onBite;danger=null;strikeT=-1;roarT=-1;roarDur=2.4;kx=0;kz=0;hurtT=0;target={};leap=null;stun=0;swim=null;sw=0;name=``;constructor(e,t,n,r,i,a=0,o={},s){this.g=e,this.kind=t,this.k=e2[t],this.S=n,this.d=e0.take(s??e.assets[this.k.asset],o),t===`mosa`?(this.swim=new Ey(this.d,n),this.rig={x:r,z:i,yaw:a,S:n,y:0,lookYaw:0,lookPitch:0,roll:{v:0},pose:{air:0},update(){},place(){},setScale(){},mouth:e=>this.swim.mouth(e)},this.solid=!1):this.rig=new wy(this.d,this.k.quad?dy:uy,n,J),e.scene.add(this.d),this.place(r,i,a),this.rig.onStep=(t,n,r,i,a)=>e.onStep(this,t,n,r,a)}place(e,t,n){this.x=e,this.z=t,this.yaw=this.wantYaw=n,this.sp=this.wantSp=0,this.kx=this.kz=0,this.leap=null,this.rig.place(e,t,n),this.rig.update(1/60)}setScale(e){this.S=e,this.rig.setScale(e)}get r(){return this.k.r*this.S}get front(){return this.k.front*this.S}get vk(){return Math.sqrt(this.S)}get walk(){return this.k.walk*this.vk}get run(){return this.k.run*this.vk}dist(e){return Math.hypot(e.x-this.x,e.z-this.z)}to(e){return Math.atan2(e.x-this.x,e.z-this.z)}gap(e,t){let n=Math.sin(this.yaw),r=Math.cos(this.yaw),i=H((e-this.x)*n+(t-this.z)*r,-this.k.back*this.S*.8,this.front*.85);return Math.hypot(e-this.x-n*i,t-this.z-r*i)-this.r}zone(e){let t=Math.abs(G(this.to(e)-this.yaw));return t<.72?`front`:t>2.35?`rear`:`side`}go(e,t,n){this.wantYaw=this.avoid(Math.atan2(e-this.x,t-this.z)),this.wantSp=n}stop(){this.wantSp=0}face(e){this.wantYaw=this.to(e)}avoid(e){let t=e,n=0,r=4+this.sp*.9;return this.g.plants.near(this.x,this.z,r,i=>{if(!i.big&&this.S*(this.kind===`raptor`?.3:1)>.8)return;let a=i.x-this.x,o=i.z-this.z,s=Math.hypot(a,o),c=G(Math.atan2(a,o)-e),l=Math.asin(H((i.r+this.r*1.3)/Math.max(s,.01)));if(Math.abs(c)<l&&s<r){let r=(l-Math.abs(c))*(c>0?-1:1);Math.abs(r)>Math.abs(n)&&(n=r,t=e+r)}}),t}knock(e,t){let n=Math.atan2(this.x-e.x,this.z-e.z);this.kx+=Math.sin(n)*t,this.kz+=Math.cos(n)*t}roar(e=2.4,t=`roar`,n=1){this.roarT=0,this.roarDur=e,this.g.audio.play(t,{x:this.x,z:this.z,vol:n,ref:30})}strike(e=0){this.strikeT=0,this.sw=e}jumpTo(e,t,n,r,i=0){this.leap={t:0,dur:n,x0:this.x,z0:this.z,x1:e,z1:t,h:r,spin:i}}threat(e){this.danger?.end(),this.danger=e}update(e,t=!1){if(this.t+=e,this.stun>0?this.stun-=e:this.brain?.(this,e),this.danger&&this.danger.update(e),this.swim){this.swimming(e);return}let n=this.k,r=this.rig.pose,i=this.target;if(this.leap){let t=this.leap;t.t+=e;let n=H(t.t/t.dur);this.x=t.x0+(t.x1-t.x0)*n,this.z=t.z0+(t.z1-t.z0)*n,r.air=Math.sin(Math.PI*n)*t.h+Math.max(0,J(t.x0,t.z0)*(1-n)+J(t.x1,t.z1)*n-J(this.x,this.z))*Math.sin(Math.PI*n),r.pitch=(n-.45)*.75*Math.sin(Math.PI*n)-.1*(1-n),this.yaw=this.wantYaw,t.spin&&(r.spin=t.spin*W(0,1,n),r.pitch*=.3),n>=1&&(this.leap=null,r.air=0,r.spin=0,this.g.onLand(this))}else{let t=this.stun>0?0:1,a=G(this.wantYaw-this.yaw),o=n.turn/this.S**.35*(1-.35*W(.3,1,this.sp/(this.run+.01)))*e;this.yaw+=H(a*Math.min(1,e*7),-o,o)*+!!t;let s=this.wantSp*t*(Math.abs(a)>1.9?.25:Math.abs(a)>1.1?.6:1),c=n.acc*this.vk;this.sp+=H(s-this.sp,-c*1.7*e,c*e),this.x+=Math.sin(this.yaw)*this.sp*e+this.kx*e,this.z+=Math.cos(this.yaw)*this.sp*e+this.kz*e;let l=Math.exp(-e*5);this.kx*=l,this.kz*=l,r.pitch=m_(r.pitch,i.pitch??0,8,e)}this.ghost||this.collide(e),this.x=H(this.x,-294,294),this.z=H(this.z,-294,294);let a=(t,n,a)=>{r[t]=m_(r[t],i[t]??n,a,e)};a(`lower`,0,6),a(`crouch`,0,8),a(`eat`,0,5),a(`fall`,0,3.2),a(`tailSwing`,0,13),a(`tailLift`,0,6),a(`sweep`,0,17);let o=i.strike??0,s=i.jaw??0,c=0,l=i.shake??0;if(this.strikeT>=0){this.strikeT+=e;let t=this.strikeT/(.5*this.S**.28+.12);o=t<.3?-.55*W(0,.28,t):t<.62?-.55+1.55*W(.3,.46,t):1-W(.62,1,t),s=t<.46?1.5*W(.1,.4,t):1.5*(1-W(.47,.54,t)),l=t>.5&&t<.85?.8:0,t>=1&&(this.strikeT=-1),r.strike=o,r.jaw=s,this.sw&&(r.sweep=this.sw*(t<.3?-.62*W(0,.26,t):t<.62?-.62+1.1*W(.3,.5,t):.48*(1-W(.62,1,t))))}else r.strike=m_(r.strike,o,9,e);if(this.roarT>=0){this.roarT+=e;let t=this.roarT/this.roarDur;c=W(0,.14,t)*(1-W(.8,1,t)),s=Math.max(s,1.65*c),l=Math.max(l,c*.35),r.tailLift=Math.max(r.tailLift,c),t>=1&&(this.roarT=-1)}this.strikeT<0&&(r.jaw=m_(r.jaw,s,14,e)),r.roar=m_(r.roar,c,12,e),r.shake=m_(r.shake,l+(this.stun>0?.25:0),12,e),this.hurtT>0&&(this.hurtT-=e),this.d.mat.userData.uHit.value=Math.max(0,this.hurtT)*1.6,this.rig.x=this.x,this.rig.z=this.z,this.rig.yaw=this.yaw,this.rig.update(e,t)}swimming(e){let t=this.swim,n=this.data;if(this.leap){let r=this.leap;r.t+=e;let i=H(r.t/r.dur);this.x=r.x0+(r.x1-r.x0)*i,this.z=r.z0+(r.z1-r.z0)*i,t.y=(n.y0??-3)*(1-i)+(n.y1??0)*i+Math.sin(Math.PI*i)*r.h,t.pitch=-Math.cos(Math.PI*i)*.55*(r.h>0),this.yaw=this.wantYaw,i>=1&&(this.leap=null,n.y=n.y1??0,this.g.onLand(this))}else{let r=G(this.wantYaw-this.yaw),i=this.k.turn*e;this.yaw+=H(r*Math.min(1,e*4),-i,i),this.sp+=H(this.wantSp-this.sp,-9*e,6*e),this.x+=Math.sin(this.yaw)*this.sp*e+this.kx*e,this.z+=Math.cos(this.yaw)*this.sp*e+this.kz*e;let a=Math.exp(-e*4);this.kx*=a,this.kz*=a,t.y=m_(t.y,n.y??-3,3,e),t.pitch=m_(t.pitch,n.pitch??0,4,e)}t.roll=m_(t.roll,n.roll??0,4,e),t.jaw=m_(t.jaw,this.target.jaw??0,12,e),t.x=this.x,t.z=this.z,t.yaw=this.yaw,t.speed=Math.max(this.sp,n.thrash??0),t.update(e),this.rig.y=t.y,this.hurtT>0&&(this.hurtT-=e),this.d.mat.userData.uHit.value=Math.max(0,this.hurtT)*1.6}collide(e){let t=this.r*.8,n=this.S;this.g.plants.near(this.x,this.z,t+2+this.front,r=>{let i=Math.sin(this.yaw),a=Math.cos(this.yaw),o=H((r.x-this.x)*i+(r.z-this.z)*a,-this.k.back*n*.35,this.front*.5),s=this.x+i*o,c=this.z+a*o,l=s-r.x,u=c-r.z,d=Math.hypot(l,u),f=t+r.r;if(d>=f||this.S<.2&&d>=r.r+this.r*.4)return;if(!r.big&&n>.75&&this.sp>1.6){this.g.onBreak(this,r),this.sp*=.82;return}if(!r.big&&n>.35&&n<.75&&r.s<4.6&&this.sp>6){this.g.onBreak(this,r),this.sp*=.6;return}let p=(f-d)/Math.max(d,.001);this.x+=l*p*Math.min(1,e*14),this.z+=u*p*Math.min(1,e*14),r.big&&n>.75&&this.sp>4&&o>0&&(this.sp*=.5,this.g.onBump(this,r))});let r=-.32-this.S*1.1,i=J(this.x,this.z);if(i<r){let t=J(this.x+1.2,this.z)-J(this.x-1.2,this.z),n=J(this.x,this.z+1.2)-J(this.x,this.z-1.2),a=Math.hypot(t,n)||1,o=Math.min(3,(r-i)*6+1)*(2+this.sp)*e;this.x+=t/a*o,this.z+=n/a*o}if(this.solid)for(let t of this.g.actors){if(t===this||!t.solid||t.dead||t.S>this.S*2.2&&this.S<.2||this.dist(t)>this.front+t.front+2)continue;let n=t.gap(this.x,this.z)-this.r*.75;if(n<0&&t.S>=this.S*.4){let r=Math.atan2(this.x-t.x,this.z-t.z),i=Math.min(-n,3*e*(1+this.sp));this.x+=Math.sin(r)*i,this.z+=Math.cos(r)*i}}}dispose(){this.threat(null),this.d.retire()}},n2=260,r2=90,i2=class{group=new pi;ps=[];im;cA;motes;mu;prints;pi=0;pa;bombs=[];bg=function(){let e=new rl(1,3),t=e.attributes.position,n=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=Math.sin(r*3.1+1)*Math.sin(i*3.7+2)*Math.sin(a*3.3)*.5+Math.sin(r*7.3+a*5.1)*Math.sin(i*6.9)*.22,s=1+o*.42;t.setXYZ(e,r*s,i*s*.86,a*s),n.fill(H(.62+o*1.5),e*3,e*3+3)}return e.setAttribute(`color`,new to(n,3)),e.computeVertexNormals(),e}();bm=p_(new hl({color:1840402,vertexColors:!0,roughness:1}),{key:`bomb`,frag:[[`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 totalEmissiveRadiance += vec3(5.0, 1.05, 0.10) * pow(max(0.0, 1.0 - vColor.r), 2.2);`]]});constructor(e,t){let n=new il(1,1);this.cA=new rc(new Float32Array(n2*4),4).setUsage(xt),n.setAttribute(`col`,this.cA),this.im=new dc(n,new pl({transparent:!0,depthWrite:!1,uniforms:{map:{value:e},uFogCol:V.uFogCol},vertexShader:`attribute vec4 col; varying vec4 vC; varying vec2 vU; void main(){ vC = col; vU = uv; vec4 c = viewMatrix * vec4(instanceMatrix[3].xyz, 1.0); float s = instanceMatrix[0][0], r = instanceMatrix[1][1]; vec2 p = position.xy * s; c.xy += vec2(p.x * cos(r) - p.y * sin(r), p.x * sin(r) + p.y * cos(r)); gl_Position = projectionMatrix * c; }`,fragmentShader:`varying vec4 vC; varying vec2 vU; uniform sampler2D map; void main(){ vec4 t = texture2D(map, vU); gl_FragColor = vec4(vC.rgb * t.rgb, t.a * vC.a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),n2),this.im.frustumCulled=!1,this.im.count=0,this.im.renderOrder=5,this.group.add(this.im);let r=new Float32Array(1020),i=g_(5);for(let e=0;e<1020;e++)r[e]=i();let a=new go;a.setAttribute(`position`,new to(r,3)),this.mu={uTime:V.uTime,uBox:{value:new sr(0,0,0,10)},uC:{value:new sr(1,.9,.7,.5)},uV:{value:new sr(.05,.02,.04,.012)},uPx:{value:800}},this.motes=new xc(a,new pl({transparent:!0,depthWrite:!1,uniforms:this.mu,vertexShader:`uniform float uTime, uPx; uniform vec4 uBox, uV; varying float vA; void main(){ float L = uBox.w; vec3 p = position * L + uV.xyz * uTime * (0.6 + position.x) + vec3(sin(uTime * 0.7 + position.y * 40.0), cos(uTime * 0.5 + position.z * 40.0), sin(uTime * 0.6 + position.x * 40.0)) * L * 0.012; p = mod(p - uBox.xyz + L * 0.5, L) - L * 0.5 + uBox.xyz; vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m; float d = -m.z; vA = smoothstep(L * 0.5, L * 0.25, length(p - uBox.xyz)) * smoothstep(0.0, L * 0.06, d); gl_PointSize = clamp(uV.w * (0.5 + position.z) * uPx / max(d, 0.05), 1.0, 14.0); }`,fragmentShader:`uniform vec4 uC; varying float vA; void main(){ vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.15, length(q)); gl_FragColor = vec4(uC.rgb, a * uC.a * vA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.motes.frustumCulled=!1,this.motes.renderOrder=6,this.group.add(this.motes);let o=new il(1,1).rotateX(-Math.PI/2);this.pa=new rc(new Float32Array(r2),1).setUsage(xt),o.setAttribute(`al`,this.pa),t.anisotropy=4,this.prints=new dc(o,p_(new hl({map:t,color:722950,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),{key:`print`,vertPars:`attribute float al; varying float vAl;`,vert:`vAl = al;`,fragPars:`varying float vAl;`,frag:[[`#include <map_fragment>`,`#include <map_fragment>
 diffuseColor.a = min(1.0, diffuseColor.a * min(vAl, 1.0) * (vAl > 1.0 ? 1.5 : 0.7));`]]}),r2),this.prints.frustumCulled=!1,this.prints.count=r2,this.prints.receiveShadow=!0;let s=new fr().makeScale(0,0,0);for(let e=0;e<r2;e++)this.prints.setMatrixAt(e,s);this.group.add(this.prints)}mood(e){let t={night:[[.75,1.5,.35,.9],[.1,.04,.08,.016]],rain:[[.7,.75,.78,.18],[.5,-.6,.2,.01]],storm:[[.6,.65,.7,.16],[.9,-.8,.3,.01]],mist:[[1,.95,.85,.4],[.15,.03,.06,.012]],dawn:[[1,.86,.55,.65],[.03,.015,.02,.006]],day:[[1,.95,.8,.35],[.25,.05,.1,.02]],dusk:[[.75,.68,.62,.55],[.4,-.45,.2,.045]],erupt:[[.42,.36,.34,.85],[.9,-1.5,.5,.075]],ash:[[.62,.58,.56,.9],[.8,-1.25,.45,.115]]}[e];this.mu.uC.value.fromArray(t[0]),this.mu.uV.value.fromArray(t[1])}p(e,t,n,r={}){this.ps.length>=n2&&this.ps.shift(),this.ps.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,s:1,gs:1,t:0,life:1,a:.5,c:[.42,.36,.29],g:0,rot:Math.random()*h_,...r})}dust(e,t,n,r=5,i=.42){let a=J(e,t);if(a<.05){a<-.1&&(r=Math.ceil(r*1.6));for(let i=0;i<r*2;i++){let r=Math.random()*h_;this.p(e,.05,t,{vx:Math.cos(r)*n*1.6,vz:Math.sin(r)*n*1.6,vy:n*(1.5+Math.random()*2),s:n*.35,gs:.6,life:.55+n*.12,a:.6,c:[.72,.76,.74],g:9})}return}let o=H((a-.2)/1.2,.25,1);for(let s=0;s<r;s++){let c=s/r*h_+Math.random();this.p(e+Math.cos(c)*n*.3,a+n*.1,t+Math.sin(c)*n*.3,{vx:Math.cos(c)*n*.9,vz:Math.sin(c)*n*.9,vy:n*.35*Math.random(),s:n*(.7+Math.random()*.6),gs:n*1.1,life:.8+Math.random()*.5+n*.1,a:i*o})}}splash(e,t,n){let r=[.8,.85,.86];for(let i=0;i<26;i++){let a=i/26*h_,o=.8+Math.random()*.5;this.p(e+Math.cos(a)*n*.5,.1,t+Math.sin(a)*n*.5,{vx:Math.cos(a)*n*1.5*o,vz:Math.sin(a)*n*1.5*o,vy:n*(1.3+Math.random()*.9),s:n*.34,gs:n*.32,life:.95,a:.8,c:r,g:9})}for(let i=0;i<16;i++)this.p(e+(Math.random()-.5)*n,.2,t+(Math.random()-.5)*n,{vx:(Math.random()-.5)*n*.8,vz:(Math.random()-.5)*n*.8,vy:n*(2+Math.random()*1.5),s:n*.42,gs:n*.36,life:1.25,a:.75,c:r,g:9});for(let i=0;i<7;i++)this.p(e+(Math.random()-.5)*n*2,n*.35,t+(Math.random()-.5)*n*2,{vy:.5,s:n*1.2,gs:n*.7,life:2,a:.22,c:r})}leaves(e,t,n,r,i=10){for(let a=0;a<i;a++)this.p(e+(Math.random()-.5)*r,t+Math.random()*r*.6,n+(Math.random()-.5)*r,{vx:(Math.random()-.5)*r*1.2,vy:Math.random()*r*.7,vz:(Math.random()-.5)*r*1.2,s:.05*r,gs:0,life:1.2,a:.9,c:[.12,.17,.05],g:3})}spark(e,t,n,r,i=[1.4,1.05,.6],a=9){for(let o=0;o<a;o++){let a=Math.random()*h_,o=(Math.random()-.3)*2;this.p(e,t,n,{vx:Math.cos(a)*r*3,vz:Math.sin(a)*r*3,vy:o*r*2.4,s:r*.24,gs:-r*.3,life:.36,a:.95,c:i,g:5})}}print(e,t,n,r,i=1){if(J(e,t)<.12)return;let a=r*.3,o=J(e-a,t)-J(e+a,t),s=J(e,t-a)-J(e,t+a),c=new gn().setFromUnitVectors(new R(0,1,0),new R(o,2*a,s).normalize()).multiply(new gn().setFromAxisAngle(new R(0,1,0),n+Math.PI));this.prints.setMatrixAt(this.pi,new fr().compose(new R(e,J(e,t)+.03*Math.max(.3,r),t),c,new R(r,1,r))),this.pa.setX(this.pi,i),this.pi=(this.pi+1)%r2,this.prints.instanceMatrix.needsUpdate=!0}warm(e){let t=new ps(this.bg,this.bm);t.scale.setScalar(.1),e.add(t);for(let t=0;t<6;t++)this.p(e.position.x,1,e.position.z)}rifts=[];rift(e,t,n,r,i=1.5,a=1.5){let o=new s2(this,e,t,n,r,i,a);return this.rifts.push(o),o}scorch(e,t,n,r,i=!0){let a=J(e,t);for(let r=0;r<9;r++)this.p(e+(Math.random()-.5)*n*1.3,a+.1,t+(Math.random()-.5)*n,{vy:1.6+Math.random()*1.8,vx:(Math.random()-.5)*1.2,vz:(Math.random()-.5)*1.2,s:n*(.5+Math.random()*.4),gs:n*1.25,life:1.4+Math.random()*.9,a:.62,c:r%2?[.62,.6,.58]:[.3,.27,.26]});this.spark(e,a+.25,t,n*.8,[4.6,1.5,.25],10),i&&this.print(e,t,r,n,2)}clear(){this.ps.length=0;for(let e of this.rifts)e.end();this.rifts=[];for(let e of this.bombs)e.m.removeFromParent(),e.d.end();this.bombs=[]}bomb(e,t,n,r,i){let a=new ps(this.bg,this.bm);a.scale.setScalar(.9),this.group.add(a);let o=new a2(this.group,`circle`,e,t,0,n,Math.PI,r);this.bombs.push({m:a,t:0,dur:r,x:e,z:t,r:n,hit:i,d:o})}update(e,t,n){V.uTime.value+=e,this.mu.uBox.value.set(t.x,t.y,t.z,n);for(let t=this.ps.length-1;t>=0;t--){let n=this.ps[t];if(n.t+=e,n.t>n.life){this.ps.splice(t,1);continue}n.vy-=n.g*e;let r=Math.exp(-e*(n.g?.5:2.2));n.vx*=r,n.vz*=r,n.g||(n.vy*=r),n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.s+=n.gs*e}let r=this.im.instanceMatrix.array,i=this.cA.array,a=V.uFogCol.value,o=.55+.45*Math.min(1,a.g*1.8);this.ps.forEach((e,t)=>{let n=t*16;r.fill(0,n,n+16),r[n]=Math.max(.001,e.s),r[n+5]=e.rot+e.t*.4,r[n+10]=1,r[n+12]=e.x,r[n+13]=e.y,r[n+14]=e.z,r[n+15]=1;let a=e.t/e.life;i[t*4]=e.c[0]*o,i[t*4+1]=e.c[1]*o,i[t*4+2]=e.c[2]*o,i[t*4+3]=e.a*Math.min(1,a*8)*(1-a)}),this.im.count=this.ps.length,this.im.instanceMatrix.needsUpdate=!0,this.cA.needsUpdate=!0;for(let t=0;t<r2;t++)this.pa.array[t]>0&&(this.pa.array[t]=Math.max(0,this.pa.array[t]-e/28));this.pa.needsUpdate=!0;for(let t of this.rifts)t.update(e);for(let t of[...this.bombs]){t.t+=e;let n=t.t/t.dur,r=J(t.x,t.z),i=(1-n)*62;t.m.position.set(t.x-(1-n)*30,r+i,t.z-(1-n)*24),t.m.rotation.x+=e*5,t.d.update(e);for(let n=0;n<2;n++){let r=n*e*.5/t.dur,i=Math.random()<.45;this.p(t.m.position.x-r*30,t.m.position.y+r*62,t.m.position.z-r*24,i?{s:1.1,gs:-.9,life:.42,a:.95,c:[4.6,1.25,.18]}:{s:1,gs:2.2,life:1.3,a:.5,c:[.12,.1,.095]})}n>=1&&(this.bombs.splice(this.bombs.indexOf(t),1),t.m.removeFromParent(),t.d.end(),this.dust(t.x,t.z,2.6,10,.7),this.spark(t.x,r+.6,t.z,2.2,[3,1.1,.25],16),t.hit())}}},a2=class{x;z;yaw;R;half;dur;m;t=0;u;shape;constructor(e,t,n,r,i,a,o,s,c=0xff5a1f){this.x=n,this.z=r,this.yaw=i,this.R=a,this.half=o,this.dur=s,this.shape=t;let l=t===`lane`,u=l?4:24,d=l?14:5,f=new Float32Array((u+1)*(d+1)*3),p=[],m=[];for(let e=0;e<=d;e++)for(let t=0;t<=u;t++)if(p.push(t/u,e/d),t<u&&e<d){let n=e*(u+1)+t;m.push(n,n+1,n+u+2,n,n+u+2,n+u+1)}let h=new go;h.setAttribute(`position`,new to(f,3)),h.setAttribute(`uv`,new z(p,2)),h.setIndex(m),this.u={uT:{value:0},uC:{value:new bi(c)},uA:{value:1},uD:{value:Math.min(2.2,a*.3)}},this.m=new ps(h,new pl({transparent:!0,depthWrite:!1,side:2,uniforms:this.u,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,defines:l?{LANE:1}:t===`circle`?{CIRC:1}:{},vertexShader:`varying vec2 vU; uniform float uD; void main(){ vU = uv; vec4 v = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v; v.xyz *= 1.0 - min(0.5, uD / max(length(v.xyz), 0.01)); vec4 n = projectionMatrix * v; gl_Position.z = n.z / n.w * gl_Position.w; }`,fragmentShader:`varying vec2 vU; uniform float uT, uA; uniform vec3 uC; void main(){ float ex = 1.0;
#ifndef CIRC
 ex = min(vU.x, 1.0 - vU.x);
#endif
 float e = max(smoothstep(0.93, 0.99, vU.y), smoothstep(0.045, 0.01, ex)); float fill = smoothstep(uT + 0.01, uT - 0.03, vU.y); float a = 0.10 + fill * 0.30 + e * 0.55;
#ifdef LANE
 a += 0.22 * smoothstep(0.35, 0.5, fract(vU.y * 6.0 - uT * 3.0 - abs(vU.x - 0.5))) * fill;
 a *= 1.0 - smoothstep(0.85, 1.0, vU.y) * 0.6;
#endif
 gl_FragColor = vec4(uC * (0.75 + fill * 0.7), a * uA); }`})),this.m.renderOrder=3,this.m.frustumCulled=!1,e.add(this.m),this.set(n,r,i)}set(e,t,n){this.x=e,this.z=t,this.yaw=n;let r=this.m.geometry.attributes.position,i=this.m.geometry.attributes.uv,a=Math.sin(n),o=Math.cos(n);for(let s=0;s<r.count;s++){let c=i.getX(s),l=i.getY(s),u,d;if(this.shape===`lane`){let n=(c-.5)*2*this.half,r=l*this.R;u=e+a*r+o*n,d=t+o*r-a*n}else{let r=n+(c-.5)*2*this.half;u=e+Math.sin(r)*l*this.R,d=t+Math.cos(r)*l*this.R}r.setXYZ(s,u,Math.max(J(u,d),0)+.09,d)}r.needsUpdate=!0}has(e,t,n){let r=e-this.x,i=t-this.z,a=Math.sin(this.yaw),o=Math.cos(this.yaw),s=r*a+i*o,c=r*o-i*a;if(this.shape===`lane`)return s>-n&&s<this.R+n&&Math.abs(c)<this.half+n;let l=Math.hypot(r,i);return l<this.R+n&&(this.shape===`circle`||l<n||Math.abs(Math.atan2(c,s))<this.half+n/Math.max(l,1))}update(e){this.t+=e,this.u.uT.value=H(this.t/this.dur)}get left(){return this.dur-this.t}end(){this.m.removeFromParent(),this.m.geometry.dispose(),this.m.material.dispose()}},o2=class{m;a=0;t=0;u={uT:{value:0},uA:{value:0},uD:{value:.3}};M=new fr;q=new gn;q2=new gn;n=new R;v=new R;s=new R;constructor(){let e=new il(1,1).rotateX(-Math.PI/2);e.setAttribute(`id`,new rc(new Float32Array([0,1,2]),1)),this.m=new dc(e,new pl({transparent:!0,depthWrite:!1,side:2,uniforms:this.u,vertexShader:`attribute float id; varying vec2 vU; varying float vI; uniform float uD; void main(){ vU = uv * 2.0 - 1.0; vI = id; vec4 v = viewMatrix * instanceMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v; v.xyz *= 1.0 - min(0.4, uD / max(length(v.xyz), 0.01)); vec4 n = projectionMatrix * v; gl_Position.z = n.z / n.w * gl_Position.w; }`,fragmentShader:`varying vec2 vU; varying float vI; uniform float uT, uA; float cap(vec2 p, vec2 a, vec2 b, float r0, float r1){ vec2 d = b - a; float h = clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0); return length(p - a - d * h) - mix(r0, r1, h); } void main(){ vec2 p = vU / 0.82; p.x = abs(p.x); float d = min(cap(p, vec2(0.0, -0.42), vec2(0.0, 0.52), 0.17, 0.09), cap(p, vec2(0.04, -0.34), vec2(0.47, 0.26), 0.15, 0.07)); d = min(d, length(p - vec2(0.0, -0.45)) - 0.22); float e = fwidth(d) + 0.012, f = smoothstep(e, -e, d), o = smoothstep(0.16, 0.0, d) * 0.45; float big = step(1.5, vI), pu = fract(uT * 1.7), on = 0.62 + 0.38 * smoothstep(0.45, 0.0, abs(fract(uT * 1.7 - vI * 0.28) - 0.2)); float r = length(vU), rg = big * smoothstep(0.05, 0.0, abs(r - mix(0.62, 0.95, pu))) * (1.0 - pu); vec3 c = mix(vec3(0.02, 0.04, 0.03), vec3(0.86, 1.0, 0.80) * 1.25, max(f, rg)); gl_FragColor = vec4(c, max(max(f * on, o * (1.0 - f)), rg * 0.8) * uA); }`}),3),this.m.frustumCulled=!1,this.m.renderOrder=4,this.m.visible=!1}update(e,t,n){if(this.a+=(+!!t-this.a)*(1-Math.exp(-e*(t?16:9))),this.m.visible=this.a>.02,this.u.uA.value=this.a,!this.m.visible){this.t=0;return}if(this.t+=e,this.u.uT.value=this.t,!t)return;this.u.uD.value=n*1.6;let r=Math.sin(t.yaw),i=Math.cos(t.yaw);this.q2.setFromAxisAngle(l2,t.yaw+Math.PI);for(let e=0;e<3;e++){let a=t.d*[.3,.6,1.08][e],o=e<2?(e?-1:1)*n*.55:0,s=t.x+r*a+i*o,c=t.z+i*a-r*o,l=n*(e<2?2.6:6.2)+.25,u=l*.4;this.n.set(Math.max(J(s-u,c),0)-Math.max(J(s+u,c),0),2*u,Math.max(J(s,c-u),0)-Math.max(J(s,c+u),0)).normalize(),this.q.setFromUnitVectors(l2,this.n).multiply(this.q2),this.M.compose(this.v.set(s,Math.max(J(s,c),0)+.1*Math.max(.5,n),c),this.q,this.s.set(l,1,l)),this.m.setMatrixAt(e,this.M)}this.m.instanceMatrix.needsUpdate=!0}},s2=class{f;W;dur;m;t=0;P=[];L;u={uTime:V.uTime,uO:{value:0},uL:{value:1},uS:{value:Math.random()*40}};constructor(e,t,n,r,i,a=1.5,o=1.5){this.f=e,this.W=a,this.dur=o;let s=this.L=Math.hypot(r-t,i-n),c=(r-t)/s,l=(i-n)/s,u=g_(Math.round(t*7+n*13)),d=[],f=[],p=[],m=0,h=0;for(let e=0;e<=46;e++){let r=e/46;e%3==0&&(h=(u()-.5)*1.5-m*.25),m+=h*s/46*.55;let i=t+c*s*r-l*m,o=n+l*s*r+c*m;this.P.push([i,o]);for(let t=0;t<=6;t++){let n=t/3-1,s=i-l*n*a*2,u=o+c*n*a*2;if(d.push(s,Math.max(J(s,u),0)+.07,u),f.push(r,n),e<46&&t<6){let n=e*7+t;p.push(n,n+7,n+1,n+1,n+7,n+8)}}}let g=new go;g.setAttribute(`position`,new z(d,3)),g.setAttribute(`uv`,new z(f,2)),g.setIndex(p),this.u.uL.value=s,this.m=new ps(g,new pl({transparent:!0,depthWrite:!1,side:2,uniforms:this.u,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,vertexShader:`varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vU; uniform float uTime, uO, uL, uS; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ float s = vU.x * uL + uS, e = smoothstep(vU.x, vU.x + 0.16, uO * 1.16) * smoothstep(0.0, 0.10, vU.x) * smoothstep(1.0, 0.86, vU.x); float a = n(vec2(s * 0.7, 1.0)), b = n(vec2(s * 2.9, 7.0)), c4 = n(vec2(s * 7.0, vU.y * 5.0)), w = e * (0.05 + 0.20 * a * a + 0.08 * b + 0.05 * c4), v = vU.y + (n(vec2(s * 1.4, 13.0)) - 0.5) * 0.34 + (b - 0.5) * 0.14, d = abs(v);
          float core = smoothstep(w, w * 0.7, d) * step(0.01, e), rim = smoothstep(w + 0.22 * e + 0.001, w, d + (n(vec2(s * 5.0, vU.y * 9.0)) - 0.5) * 0.14) * step(0.01, e), fl = n(vec2(s * 1.6 - uTime * 0.35, vU.y * 7.0 + uTime * 0.12)), cr = n(vec2(s * 3.4 - uTime * 0.22, vU.y * 13.0)) * 0.6 + n(vec2(s * 8.0 - uTime * 0.22, vU.y * 27.0)) * 0.4;
          float ht = clamp((1.0 - d / max(w, 0.01)) * 1.3, 0.0, 1.0) * (0.35 + 0.9 * fl); vec3 lava = mix(vec3(0.75, 0.045, 0.004), vec3(3.4, 0.80, 0.07), clamp(ht, 0.0, 1.0)); lava = mix(lava, vec3(0.10, 0.016, 0.008), smoothstep(0.50, 0.64, cr) * 0.88);
          vec3 c = mix(vec3(0.022, 0.017, 0.015), lava, core); float gl = exp(-max(d - w, 0.0) * 5.5) * 0.42 * e * smoothstep(1.0, 0.7, abs(vU.y)); float A = max(core, rim * 0.93); c = mix(vec3(1.5, 0.26, 0.03), c, A / max(A + gl * (1.0 - A), 0.001)); gl_FragColor = vec4(c, A + gl * (1.0 - A));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.m.renderOrder=2,this.m.frustumCulled=!1,e.group.add(this.m)}get tip(){return this.P[Math.min(this.P.length-1,Math.floor(H(this.t/this.dur)*(this.P.length-1)))]}hot(e,t){let n=H(this.t/this.dur)*(this.P.length-1),r=9;for(let i=2;i<Math.min(n,this.P.length-4);i++)r=Math.min(r,Math.hypot(this.P[i][0]-e,this.P[i][1]-t));return H(1.4-r/(this.W*.75))}update(e){this.t+=e;let t=H(this.t/this.dur);this.u.uO.value=t;let[n,r]=this.tip,i=this.f;if(t<1){let e=J(n,r);i.spark(n,e+.4,r,1.5,[4.6,1.5,.25],3),i.p(n,e+.5,r,{vy:3.5,vx:Math.random()-.5,s:1.3,gs:2.4,life:1.5,a:.55,c:[.16,.14,.13]})}else if(Math.random()<e*7){let e=this.P[Math.random()*this.P.length|0];i.p(e[0],J(e[0],e[1])+.1,e[1],{vx:.8,vz:.4,vy:1.8+Math.random()*2,s:.14,gs:-.03,life:2,a:1,c:[4.4,1.4,.25]})}}end(){this.m.removeFromParent(),this.m.geometry.dispose(),this.m.material.dispose()}},c2=9,l2=new R(0,1,0),u2=class{m;a=0;yaw=0;u={uTime:V.uTime,uA:{value:0},uD:{value:.2}};M=new fr;q=new gn;q2=new gn;n=new R;v=new R;s=new R;constructor(){let e=new il(1,1).rotateX(-Math.PI/2),t=new Float32Array(c2);for(let e=0;e<c2;e++)t[e]=e;e.setAttribute(`id`,new rc(t,1)),this.m=new dc(e,new pl({transparent:!0,depthWrite:!1,side:2,uniforms:this.u,vertexShader:`attribute float id; varying vec2 vU; varying float vI; uniform float uD; void main(){ vU = uv; vI = id; vec4 v = viewMatrix * instanceMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v; v.xyz *= 1.0 - min(0.4, uD / max(length(v.xyz), 0.01)); vec4 n = projectionMatrix * v; gl_Position.z = n.z / n.w * gl_Position.w; }`,fragmentShader:`varying vec2 vU; varying float vI; uniform float uTime, uA; void main(){ vec2 p = vec2(abs(vU.x - 0.5) * 2.0, vU.y); float y = p.y - 0.70 + p.x * 0.50, d = abs(y) - 0.155 * (1.0 - p.x * 0.30), e = fwidth(y) + 0.012; float a = smoothstep(e, -e, d) * smoothstep(1.0, 0.94, p.x); float o = smoothstep(e + 0.07, -e + 0.05, d) * smoothstep(1.0, 0.92, p.x); float w = fract(uTime * 0.95 - vI * 0.17), on = 0.55 + 0.45 * smoothstep(0.55, 0.0, w); float f = smoothstep(${c2}.0, ${(c2*.6).toFixed(1)}, vI + 0.5); vec3 c = mix(vec3(0.05, 0.02, 0.01), mix(vec3(1.0, 0.36, 0.10), vec3(1.0, 0.72, 0.40), smoothstep(0.35, 0.0, w)), a); gl_FragColor = vec4(c, max(a * on, o * 0.40) * f * uA); }`}),c2),this.m.frustumCulled=!1,this.m.renderOrder=3,this.m.visible=!1}update(e,t,n,r,i,a,o,s){if(this.a+=(+!!t-this.a)*(1-Math.exp(-e*(t?9:6))),this.m.visible=this.a>.02,this.u.uA.value=this.a,!this.m.visible)return;this.u.uD.value=o*1.1,t&&(this.yaw=i);let c=Math.sin(this.yaw),l=Math.cos(this.yaw),u=4.6*o,d=5*o,f=3.3*o;this.q2.setFromAxisAngle(l2,this.yaw+Math.PI);for(let e=0;e<c2;e++){let t=s*.35+e*f,i=n+c*t,p=r+l*t,m=u*.4,h=Math.max(J(i,p),0);this.n.set(Math.max(J(i-m,p),0)-Math.max(J(i+m,p),0),2*m,Math.max(J(i,p-m),0)-Math.max(J(i,p+m),0)).normalize(),this.q.setFromUnitVectors(l2,this.n).multiply(this.q2);let g=+(t<a);this.M.compose(this.v.set(i,h+.05*Math.max(.4,o*1.6),p),this.q,this.s.set(u*g,g,d*g)),this.m.setMatrixAt(e,this.M)}this.m.instanceMatrix.needsUpdate=!0}},d2=class{mx=0;my=0;act=!1;skill=!1;down=!1;camX=0;camY=0;enabled=!0;touched=!1;stick=null;any=!1;keys=new Set;pts=new Map;stickId=-1;onPause;constructor(e){addEventListener(`pointerdown`,()=>{this.down=!0},!0),addEventListener(`keydown`,e=>{e.repeat||(this.keys.add(e.code),this.any=!0,[`Space`,`KeyJ`,`Enter`].includes(e.code)&&(this.act=this.down=!0,e.preventDefault()),[`KeyK`,`ShiftLeft`,`KeyR`].includes(e.code)&&(this.skill=!0),(e.code===`Escape`||e.code===`KeyP`)&&this.onPause?.())}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.reset()}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,t=>{this.any=!0,t.pointerType===`touch`&&(this.touched=!0);try{e.setPointerCapture(t.pointerId)}catch{}let n=t.button===2||this.stickId>=0;n||(this.stickId=t.pointerId),this.pts.set(t.pointerId,{x:t.clientX,y:t.clientY,sx:t.clientX,sy:t.clientY,t:performance.now(),move:!1,role:n?`cam`:`stick`,held:!1})}),e.addEventListener(`pointermove`,e=>{let t=this.pts.get(e.pointerId);if(!t){if(e.pointerType!==`touch`||!this.enabled||this.stickId>=0)return;this.stickId=e.pointerId,t={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:performance.now(),move:!1,role:`stick`,held:!0},this.pts.set(e.pointerId,t)}let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,Math.hypot(t.x-t.sx,t.y-t.sy)>14&&(t.move=!0),t.role===`cam`)this.camX+=n,this.camY+=r;else if(t.move){let e=t.x-t.sx,n=t.y-t.sy,r=Math.hypot(e,n);r>77.5&&(t.sx+=e/r*(r-77.5),t.sy+=n/r*(r-77.5)),this.stick={x:t.sx,y:t.sy,dx:H(e/62,-1,1),dy:H(n/62,-1,1)}}});let t=e=>{let t=this.pts.get(e.pointerId);t&&(this.pts.delete(e.pointerId),e.pointerId===this.stickId&&(this.stickId=-1,this.stick=null),!t.move&&!t.held&&performance.now()-t.t<330&&(this.act=!0))};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t)}keyAct(){return this.keys.has(`Enter`)||this.keys.has(`Space`)}reset(){this.pts.clear(),this.stickId=-1,this.stick=null,this.act=this.skill=this.down=!1}poll(){let e=0,t=0,n=this.keys;(n.has(`KeyW`)||n.has(`ArrowUp`))&&(t+=1),(n.has(`KeyS`)||n.has(`ArrowDown`))&&--t,(n.has(`KeyA`)||n.has(`ArrowLeft`))&&--e,(n.has(`KeyD`)||n.has(`ArrowRight`))&&(e+=1);let r=Math.hypot(e,t);if(r>1&&(e/=r,t/=r),this.stick){e=this.stick.dx,t=-this.stick.dy;let n=Math.hypot(e,t),r=n<.14?0:Math.min(1,(n-.14)/.7)/n;e*=r,t*=r}n.has(`KeyQ`)&&(this.camX-=9),n.has(`KeyE`)&&(this.camX+=9);for(let e of this.pts.values())e.role===`stick`&&!e.move&&!e.held&&performance.now()-e.t>420&&(e.held=!0,this.skill=!0);this.mx=this.enabled?e:0,this.my=this.enabled?t:0}take(){let e={act:this.act&&this.enabled,skill:this.skill&&this.enabled,down:this.down&&this.enabled,camX:this.camX,camY:this.camY};return this.act=this.skill=this.down=!1,this.camX=this.camY=0,e}},f2=(e,t=``)=>`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${e}${t}</svg>`,p2={bite:f2(`<path d="M8 27C14 14 30 9 47 13c6 1.500 9 6 9 11-14 1-30 3-48 3Z"/><path d="M10 40c10 9 26 13 42 5-8-6-22-8-42-5Z"/><path d="M17 27l3 7 4-7.500M29 26l3.500 7.500 3.500-8M41 25l3 6.500 4-7M24 39l3-5 3 5M37 40l3-5 3 6.500"/><circle cx="38" cy="18.500" r="1.600" fill="currentColor"/>`),pounce:f2(`<path d="M6 46c8-20 22-30 40-28"/><path d="M38 9l10 9-9 9"/><path d="M42 54l4-14M50 54l3-12M34 54l3-12"/><path d="M10 54h12"/>`),dodge:f2(`<path d="M8 46C12 20 36 12 50 34"/><path d="M53 17v18H35"/><path d="M4 56h9M42 50h17"/>`),eat:f2(`<path d="M39 25c9-9 17-2 14 5-3 8-13 9-19 14-6 6-15 8-20 2s-1-15 6-19c6-4 11-1 19-2Z"/><path d="m40 24 8-9m0 0c-2-4 4-8 6-4 4 1 2 8-3 6Z"/>`),crack:f2(`<path d="M32 7c11 0 18 17 18 29 0 11-8 20-18 20s-18-9-18-20C14 24 21 7 32 7Z"/><path d="m15 33 8-5 6 8 7-10 6 8 7-5"/>`),roar:f2(`<path d="M7 26c5-10 15-14 25-11l5 5-15 8 14 11-6 6C18 48 8 40 7 26Z"/><path d="M44 22c3 6 3 12 0 18M51 16c5 10 5 20 0 30M58 11c7 14 7 28 0 40"/><circle cx="20" cy="22" r="1.600" fill="currentColor"/>`),sniff:f2(`<path d="M8 40c8-14 18-18 30-16 7 1 10 6 9 11-2 8-16 9-25 9"/><circle cx="40" cy="31" r="2" fill="currentColor"/><path d="M50 22c4-3 1-8 5-11M56 30c4-2 3-6 6-8M53 40c4 0 5-3 8-3"/>`),eye:f2(`<path d="M5 32c8-13 18-19 27-19s19 6 27 19c-8 13-18 19-27 19S13 45 5 32Z"/><ellipse cx="32" cy="32" rx="4.500" ry="11" fill="currentColor"/>`),hid:f2(`<path d="M6 27c8 10 17 14 26 14s18-4 26-14"/><path d="m14 35-5 8M25 40l-2 10M39 40l2 10M50 35l5 8"/>`),pause:f2(`<path d="M22 14v36M42 14v36" stroke-width="6"/>`),hand:f2(`<path d="M24 34V14a5 5 0 0 1 10 0v16l12 3c5 1 7 5 6 10l-2 9c-1 4-4 6-8 6H31c-4 0-7-2-9-5L12 40c-2-4 3-8 7-5Z" fill="rgba(12,10,8,.55)"/>`),shake:f2(`<path d="M20 32c0-9 6-15 13-15s12 5 12 12-5 11-11 11-9-4-9-8"/><path d="M9 14c-4 6-5 13-4 20M6 28l-1 7 6-4M55 14c4 6 5 13 4 20M58 28l1 7-6-4"/><path d="m24 46 4 8 4-8 4 8 4-8"/>`),push:f2(`<path d="M5 40c2-12 9-18 17-18l7 5-2 9-9 3 3 8"/><path d="M59 40c-2-12-9-18-17-18l-7 5 2 9 9 3-3 8"/><path d="M32 8v8M22 10l3 6M42 10l-3 6"/>`),fish:f2(`<path d="M6 32c8-12 24-14 36-4l14-10c-3 9-3 19 0 28L42 36c-12 10-28 8-36-4Z"/><circle cx="17" cy="30" r="1.800" fill="currentColor"/><path d="M26 25c3 4 3 10 0 14"/>`),again:f2(`<path d="M50 20A22 22 0 1 0 54 34"/><path d="M52 8v13H39"/>`),claw:f2(`<path d="M20 10c-6 12-7 26-3 42 7-13 9-28 3-42ZM35 8c-6 13-7 29-3 47 7-15 9-32 3-47ZM50 10c-6 12-7 26-3 42 7-13 9-28 3-42Z" fill="currentColor" stroke-width="1"/>`),amber:f2(`<path d="M32 7c11 7 19 17 18 29-1 13-9 21-19 21S13 48 14 35C15 22 22 14 32 7Z"/><path d="M27 30l10 8M37 29l-9 11M32 24v21"/>`),egg:f2(`<path d="M32 8c11 0 18 16 18 28 0 11-8 20-18 20s-18-9-18-20C14 24 21 8 32 8Z"/><path d="M25 22c2-3 4-5 7-6"/>`),fin:f2(`<path d="M16 40C20 22 32 10 46 9c-5 9-5 20 1 31Z" fill="currentColor"/><path d="M6 50c5-5 9-5 13 0s9 5 13 0 9-5 13 0 9 5 13 0"/>`),block:f2(`<path d="M32 7 53 15v17c0 12-9 20-21 25C20 52 11 44 11 32V15Z"/><path d="M32 7v50M11 27h42"/>`),time:f2(`<circle cx="32" cy="35" r="21"/><path d="M32 23v13l8 5M26 7h12"/>`),close:f2(`<path d="M16 16 48 48M48 16 16 48" stroke-width="5"/>`),arrow:f2(`<path d="M32 56V12M16 27 32 10l16 17" stroke-width="5"/><path d="M14 56c0-6 2-10 5-13M50 56c0-6-2-10-5-13"/>`),nest:f2(`<path d="M6 34c6 16 15 20 26 20s20-4 26-20"/><path d="M6 34c9 5 17 7 26 7s17-2 26-7M14 45l14 7M50 45l-14 7"/><path d="M20 33c0-9 4-16 8-16s8 7 8 16M37 32c1-7 4-12 7-12s6 5 6 11"/>`),book:f2(`<path d="M54 32A22 22 0 1 1 32 10c9 0 16 6 16 14s-6 13-13 13-11-4-11-9 4-8 8-8 5 3 5 5"/><path d="M12 24l9 4M11 38l10-3M20 51l6-8M36 54l-2-9M50 45l-8-5"/>`),story:f2(`<path d="M20 12 48 32 20 52Z" fill="currentColor"/>`),music:f2(`<path d="M24 46V14l26-5v31"/><circle cx="17" cy="46" r="7"/><circle cx="43" cy="41" r="7"/>`),sound:f2(`<path d="M8 25v14h10l14 11V14L18 25Z"/><path d="M42 24c4 5 4 11 0 16M50 17c8 9 8 21 0 30"/>`),voice:f2(`<path d="M8 14h48v28H30L18 54V42H8Z"/><path d="M20 28h.1M32 28h.1M44 28h.1" stroke-width="6"/>`),leaf1:f2(`<path d="M32 56V16"/><path d="M32 44c-9 0-14-4-16-11 8-1 14 3 16 11ZM32 34c9 0 14-4 16-11-8-1-14 3-16 11Z"/>`),leaf2:f2(`<path d="M32 58V10"/><path d="M32 52c-10 0-16-4-19-12 9-1 16 4 19 12ZM32 52c10 0 16-4 19-12-9-1-16 4-19 12ZM32 34c-8 0-13-4-15-11 8-1 13 4 15 11ZM32 34c8 0 13-4 15-11-8-1-13 4-15 11Z"/>`),leaf3:f2(`<path d="M32 60V6"/><path fill="currentColor" fill-opacity=".35" d="M32 56c-11 0-18-4-22-13 10-2 18 4 22 13ZM32 56c11 0 18-4 22-13-10-2-18 4-22 13ZM32 41c-10 0-16-4-19-12 9-1 16 4 19 12ZM32 41c10 0 16-4 19-12-9-1-16 4-19 12ZM32 26c-7 0-12-3-14-10 7-1 12 3 14 10ZM32 26c7 0 12-3 14-10-7-1-12 3-14 10Z"/>`),foot:f2(`<path d="M32 58c-9 0-11-8-7-14 2-4 0-8-1-12M32 58c9 0 11-8 7-14-2-4 0-8 1-12M32 40V8M24 32 13 15M40 32l11-17"/>`)},m2=e=>document.querySelector(e),h2=class{root=m2(`#hud`);hpv=1;mk=m2(`#mark`);stick=m2(`#stick`);toastT=0;onAct;onSkill;onPause;onTick;lastCtx=``;cd=m2(`#skill .cd`);v=new R;capT=0;bossOn=!1;upK=0;eyeX=0;constructor(){this.root.innerHTML=`<div id="vig"></div><div id="bars"><i></i><i></i></div>
    <div id="life"><div class="ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="42"/><circle class="gr" cx="50" cy="50" r="42" pathLength="100"/><circle class="hb" cx="50" cy="50" r="34" pathLength="100"/><circle class="hp" cx="50" cy="50" r="34" pathLength="100"/></svg><div class="ic">${p2.foot}</div></div></div>
    <div id="obj"></div><div id="pips"></div><div id="push"><i></i><b></b></div><div id="boss"><span></span><div><i></i></div></div><div id="eye">${p2.eye}<i></i></div><div id="wind">${p2.arrow}</div><div id="hid">${p2.hid}</div><div id="mark"><div class="ar"></div><div class="mi"></div></div><div id="cap"></div><div id="toast"></div><div id="pop"></div>
    <button id="pause" aria-label="暫停">${p2.pause}</button><button id="skill"><div class="cd"></div><span class="ic"></span></button><button id="act"><span class="ic"></span></button><div id="stick"><i></i></div><div id="gest"></div><div id="fade"></div><div id="card"></div>`,this.mk=m2(`#mark`),this.stick=m2(`#stick`),this.cd=m2(`#skill .cd`);let e=(e,t)=>{let n=m2(e);n.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),n.classList.add(`dn`),t()});for(let e of[`pointerup`,`pointercancel`,`pointerleave`])n.addEventListener(e,()=>n.classList.remove(`dn`))};e(`#act`,()=>this.onAct?.()),e(`#skill`,()=>this.onSkill?.()),m2(`#pause`).addEventListener(`click`,()=>this.onPause?.())}show(e){this.root.classList.toggle(`play`,e)}cine(e){this.root.classList.toggle(`cine`,e)}bare(e){this.root.classList.toggle(`bare`,e)}side(e){e!==this.lf&&(this.lf=e,m2(`#act`).classList.toggle(`lf`,e))}lf=!1;ctx(e,t,n=!1){let r=m2(`#act`);e!==this.lastCtx&&(this.lastCtx=e,r.dataset.k=e,r.querySelector(`.ic`).innerHTML=p2[e]??``,r.setAttribute(`aria-label`,t),r.classList.remove(`pop`),r.offsetWidth,r.classList.add(`pop`)),r.classList.toggle(`hot`,n)}skill(e,t,n,r=!1){let i=m2(`#skill`);i.dataset.k!==e&&(i.dataset.k=e,i.querySelector(`.ic`).innerHTML=p2[e],i.setAttribute(`aria-label`,t)),this.cd.style.setProperty(`--p`,String(1-H(n))),i.classList.toggle(`rdy`,n>=1),i.classList.toggle(`hot`,r)}life(e,t){this.hpv+=(e-this.hpv)*.2;let n=m2(`#life`);n.querySelector(`.hp`).style.strokeDashoffset=String(100-this.hpv*100),n.querySelector(`.gr`).style.strokeDashoffset=String(100-H(t)*100),n.classList.toggle(`low`,e<.36)}objective(e){this.goalT=e;let t=m2(`#obj`);t.textContent=e,m2(`#pips`).innerHTML=e?m2(`#pips`).innerHTML:``,this.peek()}goalT=``;objT=0;popT=0;lastPop=``;peek(){this.objT=this.goalT?2.6:0,m2(`#obj`).classList.toggle(`on`,!!this.goalT)}pips(e,t,n=`claw`){let r=m2(`#pips`),i=`${n}${e}/${t}`;r.dataset.k===i&&r.innerHTML||(r.dataset.k=i,r.className=n,r.innerHTML=Array.from({length:t},(t,n)=>`<i class="${n<e?`on`:``}"></i>`).join(``))}pop(e,t=``){let n=m2(`#pop`);this.popT>.45&&this.lastPop===e+t||(this.lastPop=e+t,n.innerHTML=p2[e]??``,n.className=t,n.offsetWidth,n.classList.add(`go`),this.popT=.95)}wind(e,t=!1){let n=m2(`#wind`);n.classList.toggle(`on`,e!==null),e!==null&&(n.style.setProperty(`--a`,`${e}rad`),n.classList.toggle(`bad`,t))}boss(e,t=1){let n=m2(`#boss`);if(n.classList.toggle(`on`,!!e),this.bossOn=!!e,this.root.classList.toggle(`bossing`,this.bossOn),e){if(n.dataset.n!==e){n.dataset.n=e;let t=/鴨嘴龍/.test(e)?`edmonto`:/三角龍/.test(e)?`trike`:/甲龍/.test(e)?`anky`:`rival`;n.setAttribute(`aria-label`,e),n.querySelector(`span`).innerHTML=p2[e]??`<img src="ui/h_${t}.webp" alt="">`}n.querySelector(`i`).style.transform=`scaleX(${H(t)})`}}push(e){let t=m2(`#push`);t.classList.toggle(`on`,e>=0),e>=0&&t.style.setProperty(`--v`,String(e))}eye(e){let t=m2(`#eye`);t.style.opacity=String(H(e*3)),t.style.setProperty(`--v`,String(H(e))),t.classList.toggle(`hot`,e>=1)}hid(e){this.root.classList.toggle(`hidn`,e)}get inCine(){return m2(`#hud`).classList.contains(`cine`)}hush(){this.capT=0,m2(`#cap`).classList.remove(`on`)}caption(e,t=3.6){if(this.hand)return;let n=m2(`#cap`);n.textContent=e,n.classList.add(`on`),this.capT=t}toast(e,t=1.5,n=``){let r=m2(`#toast`);r.textContent=e,r.className=`on `+n,r.offsetWidth,r.classList.add(`go`),this.toastT=t}hurt(){let e=m2(`#vig`);e.classList.remove(`hit`),e.offsetWidth,e.classList.add(`hit`)}danger(e){m2(`#vig`).style.setProperty(`--d`,String(H(e)))}fade(e,t=.6){let n=m2(`#fade`);n.style.transition=`opacity ${t}s`,n.style.opacity=String(e)}card(e){let t=m2(`#card`);t.classList.toggle(`on`,!!e),document.body.classList.toggle(`card`,!!e),e&&(t.innerHTML=e)}get hand(){return m2(`#gest`).className.split(` `)[0]}nudge(){this.peek();let e=m2(`#mark`);e.classList.remove(`hey`),e.offsetWidth,e.classList.add(`hey`)}gesture(e,t=``){let n=m2(`#gest`);if(!e){n.className=``;return}this.hush();let r=`${e} ${t} on`;n.className!==r&&(n.className=r,n.innerHTML=`<div class="tr"><div class="h">${p2.hand}</div><i></i></div>`)}joy(e){this.stick.classList.toggle(`on`,!!e),e&&(this.stick.style.transform=`translate(${e.x}px,${e.y}px)`,this.stick.firstElementChild.style.transform=`translate(${e.dx*40}px,${e.dy*40}px)`)}mark(e,t,n,r,i,a){if(!e||n<r)return this.mk.style.opacity=`0`,this.upK=0,this.eyeX&&(this.eyeX=0,m2(`#eye`).style.transform=``),!1;let o=this.v.copy(e).project(t),s=innerWidth,c=innerHeight,l=o.x,u=o.y,d=o.z>1;d&&(l=-l,u=-1);let f=d||Math.abs(l)>.86||Math.abs(u)>.74;if(f){let e=Math.max(Math.abs(l)/.86,Math.abs(u)/.7,.001);(e>1||d)&&(l/=e,u/=e)}let p=(l*.5+.5)*s,m=(-u*.5+.5)*c,h=f?Math.atan2(l*s,u*c):Math.PI;p>s-215&&(m<138?m=138:f&&m>c-165&&(m=c-165));let g=this.upK?34:20,_=!f&&!!i&&p>i[0]-g&&p<i[1]+g&&m>i[2]-g-14&&m<i[3]+g;this.upK=+!!_;let v=a&&!f&&!_?a:``,y=p-s/2,b=v&&Math.abs(y)<78&&m<215?(y>0?-1:1)*(78-Math.abs(y)):0;return(Math.abs(b-this.eyeX)>3||!b&&this.eyeX)&&(this.eyeX=b,m2(`#eye`).style.transform=b?`translateX(${Math.round(b)}px)`:``),this.mk.dataset.i!==v&&(this.mk.dataset.i=v,this.mk.querySelector(`.mi`).innerHTML=v?p2[v]:``),this.mk.style.opacity=_?`0`:`1`,this.mk.style.transform=`translate(${p}px,${m}px)`,this.mk.firstElementChild.style.transform=`rotate(${h}rad)`,_}update(e){this.onTick?.(e),this.objT>0&&(this.objT-=e)<=0&&m2(`#obj`).classList.remove(`on`),this.popT>0&&(this.popT-=e)<=0&&(m2(`#pop`).className=``),this.toastT>0&&(this.toastT-=e)<=0&&(m2(`#toast`).className=``),this.capT>0&&(this.capT-=e)<=0&&m2(`#cap`).classList.remove(`on`)}},g2=class{mesh;on=!1;t=0;life=0;v=new R;a=new R;seed=0;constructor(){let e=[],t=[],n=[],r=[],i=(r,i,a,o,s=1,c=0)=>(e.push(r,i,a),t.push(o[0],o[1],o[2],s),n.push(c),e.length/3-1),a=[.03,.16,.2],o=[.015,.02,.02],s=[.1,.13,.05],c=[.12,.05,.03],l=[.16,.035,.02],u=[[-.66,.004,o],[-.62,.02,o],[-.55,.017,a],[-.46,.019,o],[-.44,.019,a],[-.34,.02,o],[-.32,.02,a],[-.22,.021,o],[-.2,.022,a],[-.1,.023,o],[-.08,.024,a],[0,.034,o],[.05,.062,s],[.13,.078,s],[.22,.066,s],[.28,.032,o],[.3,.036,c],[.34,.058,c],[.39,.05,c],[.42,.012,o]].map(([e,t,n])=>Array.from({length:8},(r,a)=>{let o=a/8*Math.PI*2;return i(Math.cos(o)*t,Math.sin(o)*t*1.08+(e<0?e*e*-.09:0),e,n)}));for(let e=1;e<u.length;e++)for(let t=0;t<8;t++){let n=(t+1)%8,i=u[e-1],a=u[e];r.push(i[t],a[t],a[n],i[t],a[n],i[n])}for(let t of[1,-1]){let n=new rl(.043,2).attributes.position,a=e.length/3;for(let e=0;e<n.count;e++)i(n.getX(e)+t*.036,n.getY(e)+.022,n.getZ(e)+.355,l),r.push(a+e)}for(let e of[1,-1])for(let[t,n,a,o,s]of[[.19,.66,.115,.1,1],[.08,.62,.155,-.02,-1]]){let c=[.07,.055,.03],l=[.55,.5,.36],u=null;for(let d=0;d<=9;d++){let f=d/9,p=e*(.03+f*n),m=a*Math.sqrt(Math.max(.02,Math.sin(Math.PI*Math.min(1,.1+f*.88))))*(1-f*.25),h=t+o*f,g=f>.8&&f<.92,_=s*(.05+f),v=.07+(s>0?.012:0),y=[i(p,v,h+m*.34,c,.95,_),i(p,v,h+m*.26,g?c:l,g?.95:.34,_),i(p,v-.004,h-m*.16,l,.2,_),i(p,v,h-m*.62,c,.42,_)];if(u)for(let e=0;e<3;e++)r.push(u[e],y[e],y[e+1],u[e],y[e+1],u[e+1]);u=y}}let d=new go;d.setAttribute(`position`,new z(e,3)),d.setAttribute(`color`,new z(t,4)),d.setAttribute(`fw`,new z(n,1)),d.setIndex(r),d.computeVertexNormals(),this.mesh=new ps(d,p_(new hl({vertexColors:!0,transparent:!0,side:2,roughness:.28,metalness:.35}),{key:`bug`,vertPars:`attribute float fw;`,vert:`transformed.y += abs(fw) * (0.10 + 0.34 * sin(uTime * 74.0 + step(0.0, fw) * 2.4));`})),this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}come(e,t,n=7){this.on||(this.on=!0,this.t=0,this.life=n,this.seed=Math.random()*9,this.mesh.position.copy(e),this.v.set(0,0,0),this.mesh.scale.setScalar(t),this.mesh.visible=!0)}off(){this.on=!1,this.mesh.visible=!1}update(e,t,n){if(!this.on)return;this.t+=e;let r=this.mesh.position,i=this.seed,a=this.t,o=a>this.life,s=this.a.copy(t);s.x+=Math.sin(a*2.3+i)*n*.9,s.z+=Math.cos(a*1.9+i)*n*.9,s.y+=Math.sin(a*3.1+i)*n*.35,o&&(s.y+=(a-this.life)*3+1,s.x+=Math.sin(i)*20,s.z+=Math.cos(i)*20),s.sub(r);let c=s.length();s.multiplyScalar(Math.min(9,c*5)/Math.max(c,.001)),this.v.lerp(s,Math.min(1,e*5)),r.addScaledVector(this.v,e);let l=Math.hypot(this.v.x,this.v.z);if(l>.25){let t=Math.atan2(this.v.x,this.v.z),n=Math.atan2(Math.sin(t-this.mesh.rotation.y),Math.cos(t-this.mesh.rotation.y));this.mesh.rotation.y+=n*Math.min(1,e*7)}this.mesh.rotation.x=Math.min(.5,l*.06),a>this.life+3&&this.off()}},_2=class{mesh;n=7;constructor(){let e=[],t=[],n=[],r=[],i=(r,i,a,o,s)=>(e.push(r,i,a),t.push(...o),n.push(s),e.length/3-1),a=[.2,.17,.145],o=[.34,.255,.18],s=[.42,.34,.22],c=(e,t,n,r)=>[i(0,t+n,e,r,0),i(n,t,e,r,0),i(0,t-n,e,r,0),i(-n,t,e,r,0)],l=[c(-.75,0,.02,a),c(-.35,0,.17,a),c(.25,.02,.22,a),c(.6,.06,.12,a),c(1.6,.18,.08,a),c(2,.25,.13,a),c(2.25,.22,.1,s),c(3.3,.08,.01,s)];for(let e=1;e<l.length;e++)for(let t=0;t<4;t++){let n=l[e-1],i=l[e],a=(t+1)%4;r.push(n[t],i[t],i[a],n[t],i[a],n[a])}i(0,.3,1.9,s,0);let u=i(0,.62,1.55,[.45,.13,.06],0),d=i(0,.32,2.3,s,0),f=i(0,.3,1.8,a,0);r.push(u,d,f);for(let e of[1,-1]){let t=[[.15,.05,.42,0],[1.1,.1,.62,.25],[2.1,.12,.5,.55],[3.6,.1,.05,1],[5,.04,-.75,1.5]].map(t=>i(t[0]*e,t[1],t[2],t[0]>2?o:a,t[3])),n=[[.12,0,-.55,0],[1,.03,-.62,.25],[2,.05,-.55,.55],[3.5,.05,-.5,1],[5,.04,-.8,1.5]].map(t=>i(t[0]*e,t[1],t[2],o,t[3]));for(let e=0;e<4;e++)r.push(t[e],n[e],n[e+1],t[e],n[e+1],t[e+1])}let p=new go;p.setAttribute(`position`,new z(e,3)),p.setAttribute(`color`,new z(t,3)),p.setAttribute(`fw`,new z(n,1)),p.setIndex(r),p.computeVertexNormals(),this.mesh=new dc(p,p_(new hl({vertexColors:!0,side:2,roughness:.8}),{key:`flock`,vertPars:`attribute float fw;`,vert:`float pp = instanceMatrix[3].x * 0.02 + float(gl_InstanceID) * 1.7; float fl = sin(uTime * 2.1 + pp - fw * 0.9) * smoothstep(-0.2, 0.7, sin(uTime * 0.27 + pp * 3.0)); transformed.y += fw * fl * 0.85 + fw * 0.12;`}),this.n),this.mesh.frustumCulled=!1}update(e,t){let n=V.uTime.value,r=new fr,i=new gn,a=new Sr;for(let e=0;e<this.n;e++){let o=46+e*13,s=n*((4.6+e*.3)/o)+e*2.1,c=t.x*.25+(e<3?-20:70),l=t.z*.25+(e<3?50:-40);a.set(0,s+Math.PI/2,-.28,`YXZ`),i.setFromEuler(a),r.compose(new R(c+Math.sin(s)*o,44+e*5+Math.sin(n*.13+e)*4,l+Math.cos(s)*o),i,new R(.95,.95,.95)),this.mesh.setMatrixAt(e,r)}this.mesh.instanceMatrix.needsUpdate=!0}},v2=900,y2=class{sky;fx;k=0;rain=0;thunder=!1;im;u;next=6;bolt;bt=0;amb=``;constructor(e,t,n){this.sky=e,this.fx=t;let r=g_(77),i=new Float32Array(v2*4*3),a=new Float32Array(v2*4*2),o=[];for(let e=0;e<v2;e++){let t=r(),n=r(),s=r();for(let r=0;r<4;r++)i.set([t,n,s],(e*4+r)*3),a.set([r&1?1:-1,r>>1],(e*4+r)*2);o.push(e*4,e*4+1,e*4+2,e*4+1,e*4+3,e*4+2)}let s=new go;s.setAttribute(`position`,new to(i,3)),s.setAttribute(`c`,new to(a,2)),s.setIndex(o),this.u={uTime:V.uTime,uCam:{value:new R},uB:{value:new sr(20,14,0,.01)},uFogCol:V.uFogCol,uWind:V.uWind},this.im=new ps(s,new pl({transparent:!0,depthWrite:!1,side:2,uniforms:this.u,vertexShader:`attribute vec2 c; uniform float uTime; uniform vec3 uCam, uWind; uniform vec4 uB; varying float vA; varying vec2 vC; void main(){ float L = uB.x, H = uB.y; vec3 v = vec3(uWind.x * uWind.z * 3.6, -15.0 - position.x * 4.0, uWind.y * uWind.z * 3.6) * (L / 20.0) * 0.9; vec3 p = position * vec3(L, H, L) + v * uTime; vec3 o = vec3(L, H, L) * 0.5; p = mod(p - uCam + o, vec3(L, H, L)) - o + uCam;
        vec3 d = normalize(v), e = normalize(p - cameraPosition), s = normalize(cross(d, e)); float D = distance(p, cameraPosition), w = uB.w * (0.7 + D * 0.10 * 20.0 / L); p += s * c.x * w - d * c.y * (0.62 + position.z * 0.45) * L / 20.0; vA = step(position.y * 0.999 + fract(position.x * 71.0) * 0.001, uB.z) * smoothstep(0.03 * L, 0.10 * L, D) * smoothstep(L * 0.55, L * 0.3, D); vC = c; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); if (vA <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`uniform vec3 uFogCol; varying float vA; varying vec2 vC; void main(){ float a = (1.0 - abs(vC.x)) * smoothstep(0.0, 0.3, vC.y) * smoothstep(1.0, 0.6, vC.y); gl_FragColor = vec4(uFogCol * 1.7 + 0.10, a * vA * 0.42);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.im.frustumCulled=!1,this.im.renderOrder=7,this.im.visible=!1,n.add(this.im),this.bolt=new ps(new go,new ts({color:new bi(5,5.6,7),side:2,transparent:!0,depthWrite:!1,blending:2})),this.bolt.frustumCulled=!1,this.bolt.renderOrder=2,this.bolt.visible=!1,n.add(this.bolt)}set(e,t=!1){this.k=e===`storm`?1:e===`rain`?.62:0,this.thunder=e===`storm`,this.next=4+Math.random()*4,t&&(this.rain=this.k,V.uWet.value=+(this.k>0),V.uRain.value=this.k)}strike(e,t=Math.random()*6.28,n=260){let r=[],i=(e,t,n,a,o)=>{for(let s=0;s<o&&t>0;s++){let o=e+(Math.random()-.5)*16+n,s=t-5-Math.random()*7;r.push(e-a,t,0,e+a,t,0,o-a,s,0,e+a,t,0,o+a,s,0,o-a,s,0),a>.3&&Math.random()<.28&&i(o,s,(Math.random()-.5)*16,a*.45,5),e=o,t=s,a*=.96}};i(0,120,0,.75,22),this.bolt.geometry.dispose(),this.bolt.geometry=new go,this.bolt.geometry.setAttribute(`position`,new z(r,3)),this.bolt.position.set(e.x+Math.sin(t)*n,0,e.z+Math.cos(t)*n),this.bolt.rotation.y=t,this.bolt.visible=!0,this.bt=.32,this.sky.bolt=1,K.play(`thunder`,{vol:.9,rate:.85+Math.random()*.3,delay:.35+Math.random()*1.1})}warm(e){this.im.visible=e,this.u.uB.value.z=+!!e,this.bolt.visible=e,e&&!this.bolt.geometry.attributes.position&&this.bolt.geometry.setAttribute(`position`,new z([0,0,0,0,.01,0,.01,0,0],3))}update(e,t,n){this.rain=m_(this.rain,this.k,.7,e),this.rain<.01&&this.k===0&&(this.rain=0),V.uRain.value=this.rain,V.uWet.value=m_(V.uWet.value,+(this.k>0),this.k>0?.25:.05,e),V.uWet.value<.005&&(V.uWet.value=0);let r=this.rain>.02;if(this.im.visible=r,r){let r=H(n*2.3,6,34);this.u.uCam.value.copy(t),this.u.uB.value.set(r,r*.7,this.rain,.0042*r*.42);for(let r=0;r<3;r++)if(Math.random()<this.rain*e*60){let e=Math.random()*6.28,r=n*(.5+Math.random()*1.6),i=t.x+Math.sin(e)*r,a=t.z+Math.cos(e)*r,o=Math.max(0,J(i,a)),s=n*.012;this.fx.p(i,o+s,a,{s,gs:s*9,life:.22,a:.45,vy:s*6,c:[.62,.68,.7],g:9})}}this.bt>0&&(this.bt-=e,this.bolt.material.opacity=H(this.bt*6)*(Math.sin(this.bt*90)>-.3?1:.25),this.bt<=0&&(this.bolt.visible=!1)),this.thunder&&(this.next-=e)<=0&&(this.next=7+Math.random()*9,this.strike(t));let i=this.rain>.12?`amb_rain`:``;i!==this.amb&&(this.amb=i,K.loop(`rain`,i||null,.75,3))}};function b2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new go,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=x2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=x2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function x2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new to(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var S2=(e,t,n)=>[U(e[0],t[0],n),U(e[1],t[1],n),U(e[2],t[2],n)];function C2(e,t,n,r=18,i=10,a=1){let o=[],s=[],c=[],l=new R,u=new R,d=new R,f=e(0),p=e(1),m=Math.abs(p[2]-f[2])>.8*Math.hypot(p[0]-f[0],p[1]-f[1],p[2]-f[2])?new R(0,1,0):new R(0,0,1),h=new R;for(let f=0;f<=r;f++){let p=f/r;l.set(...e(p)),u.set(...e(Math.min(1,p+.01)));let g=new R(...e(Math.max(0,p-.01)));d.subVectors(u,g).normalize(),h.crossVectors(d,m).normalize();let _=new R().crossVectors(h,d).normalize();for(let e=0;e<=i;e++){let u=e/i*Math.PI*2,d=t(p,u),m=Math.cos(u)*d,g=Math.sin(u)*d*a;if(o.push(l.x+h.x*m+_.x*g,l.y+h.y*m+_.y*g,l.z+h.z*m+_.z*g),s.push(...n(p,u)),f<r&&e<i){let t=f*(i+1)+e;c.push(t,t+1,t+i+1,t+1,t+i+2,t+i+1)}}}let g=new go;return g.setAttribute(`position`,new z(o,3)),g.setAttribute(`color`,new z(s,3)),g.setIndex(c),g.computeVertexNormals(),g}function w2(e,t,n,r,i,a=3){let o=new rl(1,3),s=o.attributes.position,c=[],l=new R;for(let o=0;o<s.count;o++){l.fromBufferAttribute(s,o);let u=Math.sin(l.x*3.1+a)*Math.sin(l.y*3.7+a*2)*Math.sin(l.z*3.3+a*3),d=1+u*r;c.push(...i(u,l.y)),s.setXYZ(o,l.x*e*d,l.y*t*d,l.z*n*d)}o.setAttribute(`color`,new z(c,3));let u=new go;return u.setAttribute(`position`,s),u.setAttribute(`color`,o.attributes.color),new go,u.computeVertexNormals(),function(e){let t=e.attributes.position,n=e.attributes.color,r=new Map,i=[],a=[],o=[];for(let e=0;e<t.count;e++){let s=`${t.getX(e).toFixed(4)},${t.getY(e).toFixed(4)},${t.getZ(e).toFixed(4)}`,c=r.get(s);c===void 0&&(c=i.length/3,r.set(s,c),i.push(t.getX(e),t.getY(e),t.getZ(e)),a.push(n.getX(e),n.getY(e),n.getZ(e))),o.push(c)}let s=new go;return s.setAttribute(`position`,new z(i,3)),s.setAttribute(`color`,new z(a,3)),s.setIndex(o),s.computeVertexNormals(),s}(u)}var T2=[.62,.53,.38],E2=[.1,.075,.055],e4=[.72,.64,.48],t4=(e,t,n,r=0)=>i=>{let a=U(t,n,i);return[Math.cos(a)*e,Math.sin(a)*e+r,0]},n4={horn:()=>C2(t4(1.5,.05,1.05,0),e=>.21*(1-e)**.75+.006,(e,t)=>S2(S2(E2,T2,.35+.12*Math.sin(e*60+t)),[.16,.13,.1],e*.8)),tooth:()=>C2(t4(.62,0,.95),e=>(e<.35?.105:.105*(1-(e-.35)/.65)**.7)+.004,(e,t)=>e<.36?S2([.3,.2,.11],[.42,.3,.17],.5+.5*Math.sin(t*9+e*20)):S2(e4,[.5,.38,.22],.3*Math.sin(t*6)),20,12,.66),claw:()=>C2(t4(.36,-.2,1.75),e=>.085*(1-e)**.65+.003,e=>S2([.13,.1,.08],[.045,.036,.032],e),20,10,.5),club:()=>b2([w2(.52,.34,.5,.35,e=>S2(E2,T2,.45+e),5),C2(e=>[0,.02,-.4-e*1.3],(e,t)=>.17-e*.05+.02*Math.sin(e*26)*Math.cos(t*2),e=>S2(T2,E2,.45+.25*Math.sin(e*26)))]),ribs:()=>{let e=[C2(e=>[0,.13+Math.sin(e*3)*.05,-1.5+e*3],e=>.1+.035*Math.abs(Math.sin(e*24)),e=>S2(T2,e4,.5+.5*Math.sin(e*24)),40,8)];for(let t=0;t<6;t++)for(let n of[-1,1]){let r=-1.05+t*.42,i=1.15-Math.abs(t-2.2)*.13;e.push(C2(e=>{let t=e*2.35;return[n*Math.sin(t)*.72*i,.12+(1-Math.cos(t))*.62*i,r+e*.16]},e=>.043*(1-e*.55),e=>S2(e4,T2,e),12,6))}return b2(e)},feather:()=>{let e=[];for(let t=0;t<4;t++){let n=[],r=[],i=[],a=.9-t*.09,o=(t-1.5)*.42;for(let e=0;e<=14;e++){let s=e/14,c=.085*Math.sin(Math.PI*Math.min(1,s*.92+.05))**.7*(s<.12?.12:1),l=s*s*.22;for(let e of[-1,0,1]){let i=e*c,u=s*a,d=i*Math.cos(o)-u*Math.sin(o),f=i*Math.sin(o)+u*Math.cos(o);n.push(d,f,l+(e?.018:0)+t*.02),r.push(...e===0?e4:S2([.36,.16,.07],[.09,.07,.065],.5+.5*Math.sin(s*22+t)))}if(e<14){let t=e*3;i.push(t,t+1,t+3,t+1,t+4,t+3,t+1,t+2,t+4,t+2,t+5,t+4)}}let s=new go;s.setAttribute(`position`,new z(n,3)),s.setAttribute(`color`,new z(r,3)),s.setIndex(i),s.computeVertexNormals(),e.push(s)}return b2(e)},shell:()=>C2(e=>{let t=e*Math.PI*5.4,n=.05*Math.exp(t*.135);return[Math.cos(t)*n,Math.sin(t)*n,0]},e=>{let t=e*Math.PI*5.4;return .05*Math.exp(t*.135)*.4*(1+.1*Math.sin(t*11))+.008},(e,t)=>S2(S2([.42,.24,.12],[.74,.62,.44],.5+.5*Math.sin(e*Math.PI*5.4*11)),[.55,.42,.4],.25+.25*Math.sin(t*2+e*9)),130,12,.85),amber:()=>w2(.3,.22,.26,.5,e=>S2([1,.42,.06],[.75,.2,.02],.5+e),9),meat:()=>b2([w2(.4,.26,.66,.5,(e,t)=>S2(t>.35?[.3,.2,.145]:[.19,.075,.055],[.1,.045,.035],H(.5+e*1.8)),4),w2(.27,.22,.34,.6,e=>S2([.24,.13,.095],[.12,.05,.04],H(.5+e*2)),8).translate(.2,.08,-.35),...[-.34,-.1,.14,.36].map((e,t)=>C2(n=>[-.3-Math.sin(n*1.5)*.42,.02+(1-Math.cos(n*1.7))*.34-t*.012,e+n*.05],e=>.03*(1-e*.35),e=>S2([.34,.22,.16],T2,H(e*2.2)),9,7))]),fish:()=>{let e=[[0,.03],[.05,.105],[.14,.17],[.3,.215],[.48,.2],[.66,.145],[.82,.08],[.93,.045],[1,.038]],t=t=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let r=H((t-e[n][0])/(e[n+1][0]-e[n][0])),i=r*r*(3-2*r);return U(e[n][1],e[n+1][1],i*.5+r*.5)},n=[],r=[],i=[];for(let e=0;e<=34;e++){let a=(e/34)**1.15,o=t(a),s=o*U(.52,.34,a),c=1-a*1.96,l=.055*Math.max(0,1-a/.12);for(let t=0;t<=18;t++){let u=t/18*Math.PI*2,d=Math.cos(u),f=Math.sin(u);n.push(f*s*(e?1:.2),d*o*(d<0?1.12:.92)+l,c);let p=d*.5+.5,m=.8+.2*Math.sin(a*150+t%2*3)*(a>.2),h=Math.abs(a-.2-.02*d)<.013&&d<.7?.35:1,g=a<.1&&Math.abs(d-.35-a*2)<.2?.15:1,_=S2(S2([.52,.53,.5],[.27,.33,.35],H(p*2.2-.35)),[.05,.085,.1],H((p-.52)*3.6)),v=m*h*g;if(Math.hypot((a-.095)*2,(d-.42)*o*1.1)<.034&&Math.abs(f)>.3&&(v=.05),r.push(_[0]*v,_[1]*v,_[2]*v),e<34&&t<18){let n=e*19+t;i.push(n,n+18+1,n+1,n+1,n+18+1,n+18+2)}}}let a=new go;a.setAttribute(`position`,new z(n,3)),a.setAttribute(`color`,new z(r,3)),a.setIndex(i),a.computeVertexNormals();let o=(e,t,n,r=7)=>{let i=[],a=[],o=[];for(let s=0;s<=r;s++){let c=s/r;for(let l=0;l<=r;l++){let u=l/r,d=S2(e,t,c*((1-u)*(1-.35*Math.sin(u*Math.PI)))),f=S2(d,[n[0]+(d[0]-e[0]),n[1],n[2]],u);f[2]+=Math.sin(u*Math.PI)*.05*(n[2]<e[2]),i.push(...f);let p=.7+.3*Math.sin(c*26);if(a.push(.1*p,.13*p,.155*p),s<r&&l<r){let e=s*(r+1)+l;o.push(e,e+1,e+r+1,e+1,e+r+2,e+r+1)}}}let s=new go;return s.setAttribute(`position`,new z(i,3)),s.setAttribute(`color`,new z(a,3)),s.setIndex(o),s.computeVertexNormals(),s};return b2([a,o([0,0,-.86],[0,.03,-1],[0,.42,-1.36]),o([0,0,-.86],[0,-.03,-1],[0,-.42,-1.36]),o([0,.13,-.18],[0,.07,-.52],[0,.31,-.46]),o([0,-.15,-.16],[0,-.06,-.62],[0,-.33,-.46]),o([.07,-.12,.56],[.07,-.14,.42],[.3,-.33,.24]),o([-.07,-.12,.56],[-.07,-.14,.42],[-.3,-.33,.24])])}},r4=new Map,i4=e=>{let t=r4.get(e);if(!t){t=n4[e]();let n=t.attributes.color;for(let t=0;t<n.array.length;t++)n.array[t]=Math.max(0,n.array[t])**(e===`amber`?1.5:1.75);r4.set(e,t)}return t},a4=null,o4=null,s4=(e,t)=>p_(new hl({vertexColors:!0,roughness:e,side:2,emissive:0xff7a1c,emissiveIntensity:t}),{key:`relic`,vertPars:`varying vec3 vOb;`,vert:`vOb = position;`,fragPars:`varying vec3 vOb; float rn(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); } float rv(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(mix(rn(i), rn(i+vec3(1,0,0)), f.x), mix(rn(i+vec3(0,1,0)), rn(i+vec3(1,1,0)), f.x), f.y), mix(mix(rn(i+vec3(0,0,1)), rn(i+vec3(1,0,1)), f.x), mix(rn(i+vec3(0,1,1)), rn(i+vec3(1,1,1)), f.x), f.y), f.z); }`,frag:[[`#include <color_fragment>`,`#include <color_fragment>
 { float q = rv(vOb * 9.0) * 0.5 + rv(vOb * 31.0) * 0.35 + rv(vOb * 90.0) * 0.15; diffuseColor.rgb *= 0.62 + 0.76 * q; }`]]});function c4(e,t=1){a4??=s4(.78,0),o4??=s4(.24,0);let n=new ps(i4(e),e===`amber`?l4??=s4(.12,.55):e===`fish`?o4:a4);return n.scale.setScalar(t),n.castShadow=n.receiveShadow=!0,n.name=`relic`,n}var l4=null,u4=(e,t)=>t[Math.floor(e()*t.length)%t.length];gd.tonemapping_pars_fragment=gd.tonemapping_pars_fragment.replace(`vec3 ACESFilmicToneMapping( vec3 color ) {`,`vec3 ACESFilmicToneMapping( vec3 color ) {
 color = max(vec3(0.0), mix(vec3(dot(color, vec3(0.2126, 0.7152, 0.0722))), color, 1.24));`);var d4=class extends Error{},f4={baby:{kind:`baby`,s0:.092,s1:.125,view:.62,cam:{d:1.12,h:.37,l:.28,fov:62},near:.04,sh:7.5,box:7,name:`幼龍`},juv:{kind:`juv`,s0:.42,s1:.55,view:1,cam:{d:7.3,h:3.4,l:1.45,fov:58},near:.12,sh:27,box:24,name:`少年暴龍`},adult:{kind:`rex`,s0:.96,s1:1.08,view:1.45,cam:{d:17,h:9.6,l:3,fov:52},near:.4,sh:48,box:46,name:`暴龍`}},p4={low:{pr:1,sh:1024,tex:512,nrm:!1,plants:.6,terr:.6,dino:1024,sky:1024},mid:{pr:1.4,sh:1536,tex:1024,nrm:!0,plants:.8,terr:.85,dino:1536,sky:2048},high:{pr:2,sh:2048,tex:1024,nrm:!0,plants:1,terr:1,dino:2048,sky:2048}},m4=[`rex_adult`,`rex_baby`,`raptor`,`edmonto`,`rex_juv`,`ornitho`,`trike`,`anky`,`mosa`],h4=window.__prof=[[`程式就緒`,Math.round(performance.now())]],g4=performance.now(),_4=e=>{let t=performance.now();h4.push([e,Math.round(t-g4)]),g4=t},v4=class{r;scene=new Si;cam=new Su(55,2,.05,1500);audio=K;sky;terrain=new av;plants;props;fx;hud=new h2;input;flock;weather;volcano;trail=new u2;hop3=new o2;hopTo=null;ashOn=!1;ashT=0;assets={};actors=[];player;stage=`baby`;time=0;scale=1;scaleT=0;scaleTo=1;shake=0;paused=!1;playing=!1;quality=`mid`;cy=0;cp=0;camPos=new R;camLook=new R;lookF=new R;focus=null;cine=null;cineT=0;zoom=1;zoomTo=1;freeCam=0;side=1;latch=null;grap=null;biteSide=1;carry=null;noLatch=!1;eatLab=``;hp=1;grow=0;hurtAt=-9;invuln=0;hidden=!1;hideK=0;ctx=`bite`;ctxT=null;skillCd=0;skillMax=10;objective=null;eatable=null;waits=[];busy=0;onDeath;onSkill;onCatch;tick=null;stats={bites:0,perfect:0,trees:0,pushes:0,hits:0,roars:0};canPounce=!0;lock=!1;sniffT=0;snapDone=!0;hot=!1;idle=0;frame={calls:0,tris:0};tapped=!1;taughtDodge=!1;timers=[];constructor(e,t){this.quality=t,this.r=new d_({canvas:e,antialias:!0,powerPreference:`high-performance`,stencil:!1}),this.r.debug.checkShaderErrors=!1,this.r.toneMapping=4,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.input=new d2(e),this.r.info.autoReset=!1,this.hud.onAct=()=>{K.unlock(),this.input.act=!0,this.input.any=!0},this.hud.onSkill=()=>{this.input.skill=!0,this.input.any=!0}}dl=new Map;dino(e){let t=this.dl.get(e);if(!t){let n=p4[this.quality].dino,r=async t=>{try{return await x1(e,e===`rex_adult`?n:Math.min(n,1536))}catch(e){if(t>40)throw e;return await new Promise(e=>setTimeout(e,Math.min(6e3,800*(t+1)))),r(t+1)}};(t=r(0).then(async t=>{await this.warmDino(t),this.assets[e]=t})).catch(()=>this.dl.delete(e)),this.dl.set(e,t)}return t}need(e=m4){let t=e.filter(e=>!this.assets[e]);return t.length?Promise.all(t.map(e=>this.dino(e))):null}async rest(){for(let e of[`raptor`,`edmonto`,...m4])this.assets[e]||await this.dino(e).catch(()=>{});await K.rest()}async warmDino(e){if(!this.live)return;let t=()=>new Promise(e=>setTimeout(e,40));this.r.initTexture(e.map),await t(),this.r.initTexture(e.nrm),await t();let n=new e0(e),r=new R;n.traverse(e=>{e.frustumCulled=!1}),await this.r.compileAsync(n,this.cam,this.scene).catch(()=>{}),this.cam.getWorldDirection(r),n.position.copy(this.cam.position).addScaledVector(r,2),n.scale.setScalar(1e-4),this.scene.add(n);for(let e of[0,1,2])n.setLod(e),await t();n.retire()}live=!1;async load(e,t=m4){let n=p4[this.quality],r=0,i=t.length+11,a=()=>e(++r/i),o=e=>e.then(e=>(a(),e));this.sky=new i0(this.r,this.scene,n.sky);let s=this.sky.light;s.castShadow=!0,s.shadow.mapSize.set(n.sh,n.sh),s.shadow.bias=-4e-4,s.shadow.normalBias=.05,_4(`天空`);let c=K.load(()=>{}).catch(()=>{}),[l,u,d,f,p,m,h]=await Promise.all([o(S1(`tex/plants.webp`,!0,this.quality===`low`?512:1024)),o(S1(`tex/bark_c.webp`,!0)),o(S1(`tex/bark_n.webp`,!1)),o(S1(`tex/rock_c.webp`,!0,512)),o(S1(`tex/water_n.webp`,!1)),o(S1(`tex/print.webp`,!1)),S1(`tex/puff.webp`,!1),o(this.terrain.load(n.tex,n.nrm,this.r)),...t.map(e=>o(this.dino(e)))]);_4(`下載解碼`),this.scene.add(this.terrain.group);let g=function(e,t,n){n.wrapS=n.wrapT=es;let r=new hl({color:1780260,roughness:.06,metalness:0,transparent:!0,depthWrite:!1});p_(r,{key:`water`,uniforms:{uHt:{value:e},uWn:{value:n},uRain:V.uRain},fragPars:`uniform highp sampler2D uHt; uniform sampler2D uWn; uniform float uRain; vec3 wN; float rh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } vec2 rip(vec2 p, float t){ vec2 i = floor(p), f = fract(p) - 0.5; float k = rh(i), u = fract(t + k); vec2 o = f - (vec2(rh(i + 3.1), rh(i + 7.7)) - 0.5) * 0.5; float r = length(o); return o / max(r, 1e-3) * sin((r - u * 0.42) * 46.0) * smoothstep(0.09, 0.0, abs(r - u * 0.42)) * (1.0 - u); }`,frag:[[`#include <map_fragment>`,`{ vec2 p = vFogW.xz; vec2 uv = (p + ${320 .toFixed(1)}) / ${2 .toFixed(1)}; uv = clamp(uv, vec2(0.0), vec2(319.99)); ivec2 i0 = ivec2(floor(uv)); vec2 f = fract(uv); float sea = smoothstep(176.0, 214.0, p.x);
        float h = mix(mix(texelFetch(uHt, i0, 0).r, texelFetch(uHt, i0 + ivec2(1,0), 0).r, f.x), mix(texelFetch(uHt, i0 + ivec2(0,1), 0).r, texelFetch(uHt, i0 + ivec2(1,1), 0).r, f.x), f.y);
        float dep = ${0 .toFixed(1)} - h; vec2 fl = vec2(1.0, 0.25); vec3 n = texture2D(uWn, p * 0.11 + fl * uTime * 0.035).xyz + texture2D(uWn, p * 0.31 - fl.yx * uTime * 0.05).xyz + texture2D(uWn, p * 0.9 + uTime * 0.07).xyz * 0.6 - 1.3; n += (texture2D(uWn, p * vec2(0.035, 0.018) - vec2(uTime * 0.022, 0.0)).xyz * 2.0 - 1.0) * sea * 1.1; float nk = mix(0.42, 0.62, sea) / (1.0 + distance(vFogW, cameraPosition) * 0.004); wN = normalize(vec3(n.x * nk, 1.0, n.y * nk)); if (uRain > 0.0) { float rf = uRain * smoothstep(60.0, 8.0, distance(vFogW, cameraPosition)); if (rf > 0.0) { vec2 q = rip(p * 1.3, uTime * 1.3) + rip(p * 2.1 + 5.0, uTime * 1.7); wN = normalize(wN + vec3(q.x, 0.0, q.y) * 0.55 * rf); } }
        diffuseColor.rgb = mix(mix(vec3(0.10, 0.105, 0.07), vec3(0.012, 0.03, 0.028), smoothstep(0.0, 1.6, dep)), mix(vec3(0.085, 0.135, 0.115), vec3(0.008, 0.034, 0.045), smoothstep(0.0, 3.2, dep)), sea); diffuseColor.a = smoothstep(0.0, 0.10, dep) * mix(0.42, 0.95, smoothstep(0.0, 0.9, dep));
        float foam = smoothstep(0.16, 0.02, dep + (n.x + n.y) * 0.09) * step(0.0, dep); diffuseColor.rgb += foam * 0.05;
        if (sea > 0.0) { float w = dep * 3.4 + uTime * 0.62 + (n.x * 1.6 + texture2D(uWn, p * 0.021).g * 5.0), cr = pow(0.5 + 0.5 * sin(w), 9.0) * smoothstep(1.5, 0.15, dep) * step(0.0, dep), lace = smoothstep(0.42, 0.62, texture2D(uWn, p * 0.42 + uTime * 0.02).g + texture2D(uWn, p * 0.13).r * 0.35 - 0.1), fm = clamp((cr * (0.45 + 0.75 * lace) + smoothstep(0.20, 0.0, dep + n.x * 0.05) * step(0.0, dep) * lace) * sea, 0.0, 1.0); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.82, 0.80), fm * 0.85); diffuseColor.a = max(diffuseColor.a, fm * 0.9); } }`],[`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(wN, 0.0)).xyz);`],[`#include <opaque_fragment>`,`{ float fr = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 4.0); diffuseColor.a = clamp(diffuseColor.a + fr * 0.6 * step(0.01, diffuseColor.a), 0.0, 1.0); }
#include <opaque_fragment>`]]});let i=[[-320,320,-320,320],[320,1820,-1500,1500],[242,320,320,1500],[242,320,-1500,-320]],a=new go,o=[],s=[];for(let[e,t,n,r]of i){let i=o.length/3;o.push(e,0,n,e,0,r,t,0,r,t,0,n),s.push(i,i+1,i+2,i,i+2,i+3)}a.setAttribute(`position`,new z(o,3)),a.setAttribute(`normal`,new z(o.map((e,t)=>+(t%3==1)),3)),a.setAttribute(`uv`,new z(new Float32Array(o.length/3*2),2)),a.setIndex(s),a.boundingSphere=new so(new R,1e5);let c=new ps(a,r);return c.position.y=0,c.receiveShadow=!0,c.renderOrder=2,c}(this.terrain.heightTex,this.sky.envTex,p);this.scene.add(g),_4(`水`),this.plants=new sy(l,u,d,this.r),this.plants.build(n.plants<.7?.65:1),this.plants.q=n.plants,this.scene.add(this.plants.group),a(),_4(`植物`),this.props=new cy(f,u,d),this.scene.add(this.props.group),a(),_4(`道具`),this.fx=new i2(h,m),this.scene.add(this.fx.group),this.flock=new _2,this.scene.add(this.flock.mesh),this.scene.add(this.bug.mesh),this.weather=new y2(this.sky,this.fx,this.scene),this.scene.add(this.trail.m,this.hop3.m),this.volcano=new cv(h),this.scene.add(this.volcano.group),this.plants.onFall=(e,t,n)=>{this.fx.dust(e,t,n*.35,9,.5),_0(e,t)<.4&&this.fx.leaves(e,J(e,t),t,n*.6,14),this.addShake(.22,e,t)},_4(`特效`),this.sky.set(`dawn`),_4(`畫天空`),this.resize(),c.then(()=>K.voices()).then(()=>document.body.classList.toggle(`voice`,K.hasVoice)),await this.prewarm(),_4(`預熱收尾`),this.live=!0}warmShadow(){let e=new pi,t=new lr(4,4),n=new Set;this.scene.traverse(t=>{let r=t.customDepthMaterial,i=t.material;r&&t.isInstancedMesh&&!n.has(r.uuid)&&(n.add(r.uuid),r.side=i.shadowSide??(i.side===2?2:+(i.side===0)),r.alphaTest=i.alphaTest,r.map=i.map,e.add(new dc(t.geometry,r,1)))});let r=this.r.getRenderTarget();this.r.setRenderTarget(t),this.r.compile(e,this.cam,this.scene),this.r.setRenderTarget(r),t.dispose()}async prewarm(){let e=()=>new Promise(e=>setTimeout(e)),t=this.actors,n=new pi,r=[],i=[];for(let t of Object.values(this.assets))this.r.initTexture(t.map),this.r.initTexture(t.nrm),await e();_4(`龍貼圖上傳`);for(let e of Object.values(this.assets)){let t=new e0(e);r.push(t),n.add(t)}for(let e of[`lane`,`arc`,`circle`])i.push(new a2(n,e,0,0,0,2,.6,1));this.fx.warm(n),[`amber`,`fish`,`horn`].forEach((e,t)=>{let r=c4(e,.4);r.position.set(t-1,.5,0),n.add(r)}),this.props.warm(n),this.bug.come(new R(this.cam.position.x,1,this.cam.position.z),.1),this.plants.warm(0,0,0,n),this.scene.add(n),this.weather.warm(!0),this.actors=[];let a=(e,t,i,a,o,s,c)=>{let l=J(e,t);this.cam.near=.12,this.cam.far=1500,this.cam.fov=60,this.cam.updateProjectionMatrix(),this.plants.view=s,this.cam.position.set(e-Math.sin(i)*o,l+a,t-Math.cos(i)*o),this.cam.lookAt(e,l+a*.3,t),this.cam.updateMatrixWorld(),n.position.set(e,l+.2,t),n.traverse(e=>{e.frustumCulled=!1}),r.forEach((e,t)=>{e.position.set((t-r.length/2)*.6,0,2),e.scale.setScalar(.14),e.setLod(c)}),this.sky.update(.01,this.cam.position),this.terrain.update(this.cam.position,p4[this.quality].terr),this.plants.update(this.cam,new R(e,0,t),.01,60,this.cam.aspect),this.plants.warm(e,l,t),this.props.update(this.cam,1),this.fx.update(.001,this.cam.position,20);let u=this.sky.light,d=u.shadow.camera;d.left=d.bottom=-20,d.right=d.top=20,d.near=1,d.far=260,d.updateProjectionMatrix(),u.target.position.set(e,0,t),u.position.copy(V.uSunDir.value).multiplyScalar(130).add(u.target.position),this.r.render(this.scene,this.cam)};this.volcano.group.visible=this.trail.m.visible=this.hop3.m.visible=!0,V.uLava.value=1,_4(`預熱準備`);let o=this.r.compileAsync(this.scene,this.cam);this.warmShadow(),_4(`送出編譯`),await o,_4(`等編譯`),a(q.nest[0],q.nest[1],.6,1.2,3,.62,0),_4(`巢`),await e(),a(q.lake[0]-30,q.lake[1],1.6,5,9,1,1),_4(`湖`),await e(),a(q.meadow[0],q.meadow[1],2.4,9,17,1.45,2),_4(`草原`),await e(),a(q.arena[0],q.arena[1],-2.2,9,17,1.45,0),_4(`火山`),await e(),a(q.coast[0],q.coast[1],1.5,6,14,1.45,1),_4(`海岸`),await e(),this.weather.warm(!1),this.volcano.group.visible=this.trail.m.visible=this.hop3.m.visible=!1,V.uLava.value=0,this.scene.remove(n);for(let e of r)e.retire();this.actors=t,this.fx.clear(),this.bug.off()}resize(){let e=p4[this.quality];this.r.setPixelRatio(Math.min(devicePixelRatio,e.pr)),this.r.setSize(innerWidth,innerHeight,!1),this.cam.aspect=innerWidth/innerHeight,this.cam.updateProjectionMatrix()}setQuality(e){this.quality=e;let t=p4[e],n=this.sky.light;n.shadow.mapSize.x!==t.sh&&(n.shadow.mapSize.set(t.sh,t.sh),n.shadow.map?.dispose(),n.shadow.map=null),this.plants.q=t.plants,this.resize()}until(e){return new Promise((t,n)=>this.waits.push({p:e,ok:t,no:n}))}wait(e){let t=this.time+e;return this.until(()=>this.time>=t)}later(e,t){this.timers.push({t:e,f:t})}cancel(){this.timers=[];let e=this.waits;this.waits=[];for(let t of e)t.no(new d4)}reset(){this.cancel(),this.ashOn=!1,this.ashT=0,this.vista=0,this.idle=0,this.nook=null,this.duel=this.rush=this.punch=this.peek=this.swing=0,this.spin=null,this.ff=this.noSkip=!1;for(let e of this.actors)e.dispose();this.actors=[],this.fx.clear(),this.hazards.clear(),this.focus=null,this.latch=null,this.grap=null,this.drop(),this.hud.push(-1),this.hud.hush(),this.cine=null,this.objective=null,this.eatable=null,this.ctxT=null,this.tick=null,this.scale=this.scaleTo=1,this.hidden=!1,this.lock=!1,this.zoom=this.zoomTo=1,this.busy=0,this.invuln=0,this.canPounce=!0,this.skillCd=0,this.onSkill=void 0,this.onCatch=void 0,this.snapDone=!0,this.hud.boss(null),this.hud.eye(0),this.hud.hid(!1),this.hud.cine(!1),this.hud.bare(!1),this.hud.card(null),this.hud.gesture(null),this.hud.objective(``);for(let e of V.uPush.value)e.set(0,-999,0,.001)}setStage(e,t,n,r,i=0){this.stage=e;let a=f4[e];this.grow=i;let o=this.spawn(a.kind,U(a.s0,a.s1,i),t,n,r);return this.player=o,o.name=`player`,this.hp=1,this.cy=r,this.cp=0,this.cam.near=a.near,this.cam.fov=a.cam.fov,this.cam.updateProjectionMatrix(),this.plants.view=a.view,this.terrain.uTile.value=e===`baby`?1.25:e===`juv`?2.1:3,this.skillMax=e===`adult`?9:5,this.snapCam(),o}spawn(e,t,n,r,i=0,a={}){let o=new t2(this,e,t,n,r,i,a);return this.actors.push(o),o}remove(e){let t=this.actors.indexOf(e);t>=0&&this.actors.splice(t,1),e.dispose()}addGrow(e){this.grow=H(this.grow+e)}slow(e,t){this.scale=e,this.scaleTo=e,this.scaleT=t}addShake(e,t,n){if(t!==void 0){let r=Math.hypot(t-this.cam.position.x,n-this.cam.position.z),i=26*f4[this.stage].view;e*=i/(i+r)}this.shake=Math.min(1,this.shake+e)}onStep(e,t,n,r,i){if(!this.fx)return;let a=e.S,o=a>.8,s=e===this.player,c=n<.04;o?(K.play(e.k.step===`step_mid`?`step_mid`:Math.random()<.5?`step_big`:`step_big2`,{x:t,z:r,vol:(s?.42:.8)*(.55+i*.6)*Math.min(1.1,a),rate:(e.k.step===`step_mid`?.7:1.02)+Math.random()*.12,ref:15}),Math.hypot(t-this.cam.position.x,r-this.cam.position.z)<70&&(this.fx.dust(t,r,a*(.65+i*.7),s?5:3,.34),!s&&e.k.quad?this.addShake(.05*i*(this.stage===`baby`?2:.5),t,r):this.addShake((s?.055:this.stage===`baby`?.42:.12)*(.4+i),t,r)),e.k.quad||this.fx.print(t,r,e.yaw,a*1.45)):a>.3?(K.play(`step_mid`,{x:t,z:r,vol:.55*i,rate:1.15/Math.sqrt(a*2)+Math.random()*.1,ref:9}),i>.6&&this.fx.dust(t,r,a*(s?1.25:.8),s?5:2,s?.34:.24),s&&i>.5&&this.addShake(.16*i),e.k.quad||this.fx.print(t,r,e.yaw,a*1.35)):K.play(`step_small`,{x:t,z:r,vol:s?.55:.7,rate:.9+Math.random()*.35,ref:3}),!c&&a>.3&&(this.ashOn||this.fx.rifts.length)&&(s||Math.random()<.4)&&this.heat(t,r,a*(s?.8:.5))>.4&&(this.fx.scorch(t,r,a*1.6,e.yaw,!e.k.quad),s?this.hop(t,r):Math.hypot(t-this.cam.position.x,r-this.cam.position.z)<40&&K.play(`sizzle`,{x:t,z:r,vol:.4})),c&&(K.play(`splash`,{x:t,z:r,vol:Math.min(.7,.18+a*.4),rate:1.4-Math.min(.6,a*.6),ref:10}),this.fx.dust(t,r,a*.7,3))}heat(e,t,n){let r=0;for(let[i,a]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){let o=e+i*n,s=t+a*n;if(this.ashOn&&(r=Math.max(r,iv(o,s))),i===0||a===0)for(let e of this.fx.rifts)r=Math.max(r,e.hot(o,s))}return r}hopAt=-9;hotT=0;roast(e){let t=this.player;this.hotT-=e,this.hotT>0||t.S<.3||t.leap||this.lock||!this.ashOn&&!this.fx.rifts.length||(this.hotT=.2,this.time-this.hopAt>1.5&&this.heat(t.x,t.z,t.S*.8)>.4&&(this.fx.scorch(t.x,t.z,t.S*1.6,t.yaw),this.hop(t.x,t.z)))}hop(e,t){let n=this.player;if(K.play(`sizzle`,{vol:.95,rate:.95+Math.random()*.15}),y1(`medium`),this.time-this.hopAt<1.5||n.leap||n.strikeT>=0||this.latch||this.grap||this.lock)return;this.hopAt=this.time;let r=n.sp>.6,i=r?Math.max(n.S*2.6,n.sp*.42):n.S*3.4,a=n.yaw,o=9;for(let e=0;e<9;e++){let t=n.yaw+(e%2?1:-1)*Math.ceil(e/2)*(r?.2:.7),s=this.heat(n.x+Math.sin(t)*i,n.z+Math.cos(t)*i,n.S*.8)+Math.ceil(e/2)*.07;s<o&&(o=s,a=t)}n.jumpTo(n.x+Math.sin(a)*i,n.z+Math.cos(a)*i,.42,+n.S),r||(n.wantYaw=a),n.target.jaw=1.1,this.later(.4,()=>{n.target.jaw=0}),K.play(`growl_juv`,{vol:.75,rate:n.S>.8?.78:1.15}),this.addShake(.2)}onLand(e){let t=e.S;if(e.data.flung)e.data.flung=!1,e.stun=.75,e.rig.pose.fall=1,K.play(`thud`,{x:e.x,z:e.z,vol:.9,rate:1.3}),this.fx.dust(e.x,e.z,e.S*5,8,.55);else if(this.fx.dust(e.x,e.z,t*1.4,7),K.play(e.S>.3?`thud`:`step_small`,{x:e.x,z:e.z,vol:.6,rate:.8+.4/(1+t)}),e===this.player&&(this.addShake(.12),e.data.pounce)){e.data.pounce=!1;let t=e.data.pt;t&&!t.dead&&t.gap(e.x+Math.sin(e.yaw)*e.front*.5,e.z+Math.cos(e.yaw)*e.front*.5)<e.S*2.1+.4?this.resolve(t,!0):e.sp*=.3}}onBreak(e,t){this.plants.break(t,Math.sin(e.yaw),Math.cos(e.yaw),e.sp),K.play(`treefall`,{x:t.x,z:t.z,vol:.85,ref:22,rate:.9+Math.random()*.25}),this.fx.leaves(t.x,t.y+t.s*.4,t.z,t.s*.7,12),e===this.player&&(this.stats.trees++,y1(`medium`),this.addShake(.16))}onBump(e,t){e!==this.player||this.time-(e.data.bump??-9)<1.2||(e.data.bump=this.time,K.play(`thud`,{vol:.7,rate:.7}),this.addShake(.2),this.fx.leaves(t.x,t.y+9,t.z,6,14))}hurt(e,t,n){let r=this.player;return this.invuln>0||r.dead||this.lock||r.leap||this.grap?!1:(this.latch=null,this.hp-=e,this.stats.hits++,this.invuln=1.3,this.hurtAt=this.time,r.hurtT=.35,r.knock(t,n),r.strikeT=-1,this.addShake(.5),y1(`heavy`),this.hud.hurt(),K.play(`thud`,{vol:1}),K.play(this.stage===`baby`?`chirp_hurt`:`growl_juv`,{vol:.7,rate:this.stage===`adult`?.6:1}),this.fx.dust(r.x,r.z,r.S*1.4,6),this.hp<=0&&this.die(),!0)}die(){let e=this.player;e.dead=!0,e.stop(),e.target.fall=.85,this.slow(.4,1.4),this.lock=!0,this.onDeath?.()}nook=null;snug(e,t,n){let r=this.nook,i=this.player;if(!r||this.stage!==`baby`)return!1;let a=r.x-i.x,o=r.z-i.z,s=Math.hypot(a,o),c=Math.atan2(a,o);if(r.in)return r.hold>0?(r.hold-=e,i.stop(),i.rig.lookYaw=t>.1?H(G(n-i.yaw),-1.1,1.1):0,!0):(i.rig.lookYaw=0,s>1.1&&(r.in=!1),!1);if(s<.42)return r.in=!0,i.stop(),!0;if(t<.1)return this.idle<.5||s>r.grab?!1:(i.wantYaw=c,i.wantSp=Math.min(i.run*.8,s*3+.3),!0);if(s>r.pull)return!1;let l=G(c-n);return Math.abs(l)>2.1&&r.pull<8?!1:(i.wantYaw=n+l*(r.pull>8?1:H(1.25-s/r.pull,.35,.95)),i.wantSp=Math.min(i.run,i.walk+s*2)*(s<.8?.6:1),!0)}pick(e,t,n){let r=null,i=1e9,a=this.player;for(let o of this.actors){if(o===a||o.dead||!o.onBite||o.data.safe>this.time)continue;let s=o.gap(a.x,a.z);if(s>e)continue;let c=Math.abs(G(a.to(o)-n));if(c>t&&s>a.S*2.2)continue;let l=s+c*a.S*3.5;l<i&&(i=l,r=o)}return r}hazards=new Set;taughtPush=!1;threat(e=.95){let t=this.player,n=null,r=[];for(let e of this.actors)e.danger&&r.push([e.danger,e]);for(let e of this.hazards)r.push([e,null]);for(let e of this.fx.bombs)r.push([e.d,null]);for(let[i,a]of r){if(i.left<-.05||i.left>e||!i.has(t.x,t.z,t.r*.9)||n&&n.left<i.left)continue;let r=Math.sin(i.yaw),o=Math.cos(i.yaw),s=t.x-i.x,c=t.z-i.z;if(i.shape===`lane`){let e=s*o-c*r,l=e>=0?1:-1;n={left:i.left,away:Math.atan2(l*o,-l*r),dist:i.half-Math.abs(e)+t.r*1.3+t.S*1.8,a}}else n={left:i.left,away:Math.atan2(s,c),dist:i.R-Math.hypot(s,c)+t.r*1.2+t.S*1.1,a}}return n}control(e){let t=this.player,n=this.input;n.poll();let r=n.take();r.down&&(this.tapped=!0),!this.lock||!this.hud.inCine?this.ff=!1:r.down&&this.playing&&!this.noSkip&&(this.ff=!0);let i=f4[this.stage];if(this.hud.joy(n.stick),this.freeCam=Math.max(0,this.freeCam-e),(r.camX||r.camY)&&(this.cy-=r.camX*.0052,this.cp=H(this.cp+r.camY*.0035,-.32,.65),this.freeCam=1.4),this.lock||t.dead||!this.playing){t.data.auto||t.stop();return}let a=Math.hypot(n.mx,n.my);this.idle=a>.1||r.act?0:this.idle+e,this.lead=this.idle?Math.max(0,this.lead-e):0,this.busy=Math.max(0,this.busy-e),this.invuln=Math.max(0,this.invuln-e),this.skillCd=Math.max(0,this.skillCd-e);let o=this.focus&&!this.focus.dead&&this.focus.onBite?this.focus:null,s=Math.atan2(-n.mx,n.my),c=Math.abs(s)<.98?Math.cos(s*1.6):0,l=this.cy+s;if(o&&c>0&&(l+=G(t.to(o)-this.cy)*c*W(0,.35,this.duel)),this.spin){this.whirl(e);return}if(!t.leap&&t.strikeT<0&&this.busy<=0){if(!this.snug(e,a,l)){if(a>.05)t.wantYaw=l,t.wantSp=(a<.55?U(.3,1,a/.55)*t.walk:U(t.walk,t.run,(a-.55)/.45))*(t.data.wade??1);else if(this.lead>0&&this.objective){let e=this.objective;t.wantYaw=Math.atan2(e.x-t.x,e.z-t.z),t.wantSp=t.walk}else t.stop()}}else t.strikeT>=0&&(t.wantSp=Math.min(t.wantSp,t.walk));if(t.target.crouch=this.stage===`baby`&&(this.hideK>.4&&a<.4||this.nook?.in)?.75:0,this.grap){this.pushing(e,r.down);return}if(this.latch){this.thrashing(e,r.down);return}let u=t.leap?null:this.threat();this.hot=!1;let d=`bite`,f=`咬`,p=null;if(this.ctxT=null,this.eatable&&Math.hypot(this.eatable.x-t.x,this.eatable.z-t.z)<this.eatable.r+t.front)d=this.eatLab?`bite`:`eat`,f=this.eatLab||`吃`,this.hot=!0;else if(u)d=`dodge`,f=`閃開`,this.hot=u.left<.62;else if(this.canPounce&&this.stage===`juv`){let e=this.pick(t.S*24,.95,a>.2?l:t.yaw);e&&a>.1&&t.sp>t.walk*.4&&e.gap(t.x,t.z)>t.S*4.5&&(d=`pounce`,f=`撲擊`,this.ctxT=e,this.hot=e.gap(t.x,t.z)<t.S*19)}d===`bite`&&f===`咬`&&(this.ctxT=this.pick(t.front+t.S*4.2,1.5,a>.2?l:t.yaw),!this.ctxT&&o&&o.gap(t.x,t.z)<t.S*17&&(p=o),this.ctxT?this.ctxT.zone(t)!==`front`:this.bugNear)&&(this.hot=!0),this.ctx=d,this.hud.ctx(d,f,this.hot);{let e=t.leap||d===`eat`?null:this.threat(1.6);e&&(this.hopTo={x:t.x,z:t.z,yaw:e.away,d:Math.min(t.S*11,Math.max(t.S*6,e.dist))}),e&&this.hud.side(Math.sin(e.away-this.cy)>0)}if(r.act&&this.busy<=0&&!t.leap&&t.strikeT<0){if(this.eatLab&&f===this.eatLab){let e=this.eatable;this.biteSide*=-1,t.wantYaw=Math.atan2(e.x-t.x,e.z-t.z),t.strike(this.biteSide),this.snapDone=!0,this.busy=.55,t.data.bt=null,t.data.lunge=Math.max(0,Math.hypot(e.x-t.x,e.z-t.z)-t.front),K.play(`whoosh`,{vol:.4}),this.later(.2,()=>{K.play(`snap`,{vol:.8}),e.fn()})}else if(d===`eat`){let e=this.eatable;this.busy=.75,t.wantYaw=Math.atan2(e.x-t.x,e.z-t.z),t.stop(),t.target.eat=1,t.target.jaw=.8,K.play(`eat`,{vol:.8,rate:this.stage===`baby`?1.35:.85}),this.later(.62,()=>{t.target.eat=0,t.target.jaw=0}),e.fn()}else if(d===`dodge`&&u){let e=Math.min(t.S*11,Math.max(t.S*6,u.dist)),n=t.x+Math.sin(u.away)*e,r=t.z+Math.cos(u.away)*e,i=Math.sin(u.away-t.yaw),a=this.stage!==`adult`;t.jumpTo(n,r,a?.46+t.S*.12:.34+t.S*.1,t.S*(a?.25:.45),a?(i>0?-1:1)*Math.PI*2:0),a||(t.rig.roll.v+=i>0?-3:3),u.a&&(t.wantYaw=t.yaw+=H(G(t.to(u.a)-t.yaw),-.5,.5)),K.play(`whoosh`,{vol:.8,rate:1.1-t.S*.25}),this.fx.dust(t.x,t.z,t.S*1.3,6),this.invuln=Math.max(this.invuln,.6),u.left<.5&&(this.stats.perfect++,this.slow(.38,.55),this.hud.pop(`dodge`,`good`),u.a&&(u.a.data.open=1))}else if(d===`pounce`&&this.ctxT)this.pounce(this.ctxT);else{let e=this.ctxT??p,n=e?G(t.to(e)-t.yaw):0;e&&e===o&&(this.freeCam=0,this.swing=.9),e&&Math.abs(n)>.8?(this.spin={t:e,y:t.yaw,off:n,k:0,dur:.12+Math.abs(n)*.075*(.7+t.S*.5)},K.play(`tailwhoosh`,{vol:.5,rate:1.25}),this.fx.dust(t.x,t.z,t.S*1.3,5)):this.bite(e,a>.2?l:t.yaw)}}r.skill&&this.skillCd<=0&&this.busy<=0&&t.strikeT<0&&!t.leap&&(this.skillCd=this.skillMax,this.stats.roars++,this.stage===`adult`?(t.roar(2.1,`roar`,1),y1(`heavy`),this.busy=1.25,t.stop(),this.addShake(.5),this.roarWave(t,34)):(this.sniffT=5,K.play(this.stage===`baby`?`chirp2`:`growl_juv`,{vol:.6})),this.onSkill?.());let m=this.stage===`adult`;if(this.hud.skill(m?`roar`:`sniff`,m?`怒吼`:`嗅聞`,1-this.skillCd/this.skillMax,!!t.data.skillGlow&&this.skillCd<=0),this.sniffT>0){this.sniffT-=e;let n=this.objective;if(n&&Math.random()<e*34){let e=Math.atan2(n.x-t.x,n.z-t.z),r=Math.min(Math.hypot(n.x-t.x,n.z-t.z),i.cam.d*5.5),a=Math.random()*r,o=Math.sin(a*.9/i.cam.d+1)*i.cam.d*.12,s=t.x+Math.sin(e)*a+Math.cos(e)*o,c=t.z+Math.cos(e)*a-Math.sin(e)*o;this.fx.p(s,J(s,c)+i.cam.h*.35*(.6+Math.random()*.7),c,{vx:Math.sin(e)*i.cam.d*.5,vz:Math.cos(e)*i.cam.d*.5,s:i.cam.d*.075,gs:i.cam.d*.03,life:1.5,a:.8,c:[2.1,1.25,.45]})}}this.time-this.hurtAt>5&&this.hp<1&&(this.hp=Math.min(1,this.hp+e*.055)),this.vault()}vault(){let e=this.player;if(!(e.S<.16||e.S>=.75||e.leap||e.strikeT>=0||e.sp<e.walk*.9))for(let t of this.props.logs){let n=Math.cos(t.yaw),r=-Math.sin(t.yaw),i=(e.x-t.x)*n+(e.z-t.z)*r,a=(e.x-t.x)*Math.sin(t.yaw)+(e.z-t.z)*Math.cos(t.yaw),o=i>=0?1:-1,s=-(Math.sin(e.yaw)*n+Math.cos(e.yaw)*r)*o;if(Math.abs(a)>t.len/2+.2||Math.abs(i)>t.r+e.r*.7+.9+e.sp*.06||s<.55)continue;let c=(Math.abs(i)+t.r+e.r+1.6)/s,l=e.x+Math.sin(e.yaw)*c,u=e.z+Math.cos(e.yaw)*c;if(J(l,u)<.1)return;e.wantYaw=e.yaw,e.jumpTo(l,u,.42+c*.035,t.r*2+.55),K.play(`whoosh`,{vol:.7}),this.fx.dust(e.x,e.z,e.S*1.5,6),y1(`light`);return}}apart(e){let t=this.player,n=this.focus;if(!n||n.kind!==`rex`||n.dead||n.ghost||t.leap||n.leap||this.grap||this.cine)return;let r=n.dist(t),i=Math.max(0,Math.cos(t.to(n)-t.yaw)),a=Math.max(0,Math.cos(n.to(t)-n.yaw)),o=(t.r+n.r)*.9+i*(t.front*.64-t.r*.9)+a*(n.front*.64-n.r*.9);if(r>=o||r<.01)return;let s=Math.min(o-r,11*e),c=(n.x-t.x)/r,l=(n.z-t.z)/r;n.x+=c*s*.7,n.z+=l*s*.7,t.x-=c*s*.3,t.z-=l*s*.3}spin=null;swing=0;whirl(e){let t=this.spin,n=this.player;t.k+=e/t.dur;let r=W(0,1,t.k);n.yaw=n.wantYaw=t.y+t.off*r,n.wantSp=0,n.leap||n.hurtT>.3||t.t.dead?this.spin=null:t.k>=1&&(this.spin=null,this.bite(t.t,n.to(t.t)))}bug=new g2;miss=0;bugIn=12;bugLife=7;bugRest=0;snacks=0;mouthV=new R;bugs(e){let t=this.player,n=this.bug;if(this.stage===`adult`||!this.playing||this.lock||t.dead||t.data.wade){n.on&&n.off();return}let r=this.stage===`baby`?.2:.27,i=t.rig.mouth(this.mouthV);if(n.on){let a=t.front*.35+r;i.x+=Math.sin(t.yaw)*a,i.z+=Math.cos(t.yaw)*a,i.y=Math.max(i.y+r*.5,J(i.x,i.z)+r),n.update(e,i,r)}else if(this.bugIn-=e,this.bugRest-=e,this.bugRest<=0&&!this.eatable&&(this.bugIn<=0||this.miss>=2)&&!this.hot&&!this.grap&&!this.latch&&!this.threat()&&this.actors.every(e=>e===t||e.dead||e.name===`mom`||e.dist(t)>9)){this.bugIn=24+Math.random()*14,this.miss=0;let e=t.yaw+(Math.random()-.5)*1.4,a=4+t.S*6;n.come(i.set(t.x+Math.sin(e)*a,J(t.x,t.z)+2.4,t.z+Math.cos(e)*a),r,this.bugLife),this.bugLife=7}}treat(e=7){this.bugIn=this.bugRest=0,this.bugLife=e}get bugNear(){let e=this.player;return this.bug.on?e.rig.mouth(this.mouthV).distanceTo(this.bug.mesh.position)<e.front*.8+.7:!1}snack(){this.miss=0,this.bugRest=Math.min(12,2.5+ ++this.snacks*1.5);let e=this.bug.mesh.position;this.later(.17,()=>{this.bug.off(),K.play(`snap`,{vol:1,rate:1.3}),K.play(`eat`,{vol:1,rate:1.4}),this.fx.spark(e.x,e.y,e.z,.22,[.5,.95,.8],16),this.hud.pop(`eat`,`good`),y1(`medium`),this.addShake(.22),this.slow(.2,.2),this.addGrow(.03),this.hp=Math.min(1,this.hp+.2)})}bite(e,t){if(!e&&this.bugNear){let e=this.player,n=this.bug.mesh.position;t=Math.atan2(n.x-e.x,n.z-e.z),this.snack()}else this.miss=e?0:this.miss+1;this.biting(e,t)}biting(e,t){let n=this.player;this.biteSide*=-1,n.strike(this.biteSide),this.snapDone=!1,n.data.bt=e,n.wantYaw=e?n.to(e):t;let r=e?H(e.gap(n.x+Math.sin(n.wantYaw)*n.front*.8,n.z+Math.cos(n.wantYaw)*n.front*.8)+n.S*.2,0,n.S*4.4):n.S*1.1;n.data.lunge=r,K.play(`whoosh`,{vol:.35,rate:1.5-n.S*.5});let i=n.x+Math.sin(n.wantYaw)*n.front,a=n.z+Math.cos(n.wantYaw)*n.front;!e&&this.plants.coverAt(i,a)>.2&&this.later(.16,()=>{this.fx.leaves(i,J(i,a)+.15,a,.5+n.S,9),K.play(`rustle`,{vol:.7})})}pounce(e){let t=this.player,n=e.gap(t.x,t.z),r=.42+n*.022,i=Math.min(n+t.front*.1,t.S*21),a=e.x+Math.sin(e.yaw)*e.sp*r*.9,o=e.z+Math.cos(e.yaw)*e.sp*r*.9,s=Math.atan2(a-t.x,o-t.z),c=Math.min(i+t.S,Math.hypot(a-t.x,o-t.z)-t.front*.55);t.wantYaw=t.yaw=s,t.jumpTo(t.x+Math.sin(s)*c,t.z+Math.cos(s)*c,r,.45+t.S*1.5),t.data.pounce=!0,t.data.pt=e,t.target.jaw=1.2,this.later(r+.1,()=>{t.target.jaw=0}),K.play(`growl_juv`,{vol:.8,rate:1.15}),K.play(`whoosh`,{vol:.7}),this.fx.dust(t.x,t.z,t.S*1.6,7)}resolve(e,t=!1){let n=this.player,r=e.zone(n),i=e.onBite?.(r,n);if(!i)return;if(this.stats.bites++,i===`lock`){K.play(`clash`,{vol:.8});return}let a=n.rig.mouth(new R),o=n.S;if(i===`block`){K.play(`clash`,{vol:1}),this.fx.spark(a.x,a.y,a.z,o*1.1),this.hud.pop(`block`,`bad`),this.hurt(this.stage===`adult`?.12:.2,e,9*Math.sqrt(o));return}if(K.play(`snap`,{vol:.9,rate:1.35-o*.5}),K.play(`thud`,{vol:i===`armor`?.4:.9}),this.fx.dust(a.x,a.z,o*.9,4),this.fx.spark(a.x,a.y,a.z,o*(i===`crit`?1.25:.8),i===`armor`?[.7,.66,.6]:[1.5,.95,.5]),i===`armor`?this.hud.pop(`block`,`bad`):(e.hurtT=.3,e.knock(n,3.4*Math.sqrt(o)*(i===`crit`?1.5:1))),this.addShake(i===`crit`?.55:.36),this.punch=i===`crit`?1:.6,y1(i===`crit`?`heavy`:`medium`),this.slow(.03,i===`crit`?.13:.085),i===`armor`||this.stage===`baby`)return;let s=e.S*(e.kind===`raptor`||e.kind===`ornitho`?1:3)<o*.72;s&&this.stage===`adult`?this.fling(e):s||e.dead||e.danger||this.noLatch||e.kind===`mosa`||(this.latch={t:e,left:1.05,n:0,side:this.biteSide},n.strikeT=-1)}fling(e){let t=this.player.yaw+this.biteSide*(.7+Math.random()*.5),n=8+Math.random()*5;e.stun=0,e.jumpTo(e.x+Math.sin(t)*n,e.z+Math.cos(t)*n,.85,3.2,this.biteSide*Math.PI*4),e.data.flung=!0,this.slow(.25,.16),K.play(`screech`,{x:e.x,z:e.z,vol:.8,rate:1.25}),K.play(`tailwhoosh`,{vol:.8,rate:1.3})}thrashing(e,t){let n=this.latch,r=this.player,i=n.t;n.left-=e,i.stun=Math.max(i.stun,.12),r.stop(),r.wantYaw=r.to(i),r.target.strike=.62,r.target.jaw=.42,this.ctxT=i,this.ctx=`shake`,this.hud.ctx(`shake`,`甩！`,!0),this.invuln=Math.max(this.invuln,.1),this.idle=0;let a=()=>{r.target.strike=0,r.target.jaw=0,r.target.sweep=0,this.latch=null,this.busy=.18};if(i.dead)a();else{if(t){n.n++,n.side*=-1,n.left=Math.max(n.left,.5),r.target.sweep=n.side*1.15;let e=r.rig.mouth(new R),t=n.n>=3;K.play(`rip`,{vol:.75,rate:.95+n.n*.08}),K.play(`growl`,{vol:.35,rate:1.4}),this.fx.spark(e.x,e.y,e.z,r.S*.95,[1.3,.8,.45],7),this.fx.dust(i.x,i.z,i.S*1.3,5),i.hurtT=.22,i.rig.roll.v+=n.side*7;let o=n.side*2.4;if(i.kx+=Math.cos(r.yaw)*o,i.kz-=Math.sin(r.yaw)*o,this.addShake(.2+n.n*.06),this.slow(.14,.05),y1(t?`heavy`:`medium`),t){a();let e=i.zone(r),t=i.onBite?.(e===`front`?`side`:e,r);(t===`hit`||t===`crit`)&&(i.knock(r,7*Math.sqrt(r.S)),this.slow(.1,.12),this.addShake(.35),K.play(`thud`,{vol:1,rate:.8}));return}}n.left<=0&&a()}}grapple(e,t,n){let r=this.player,i=r.to(e),a=r.front*.86+e.front*.86,o=(r.x+e.x)/2,s=(r.z+e.z)/2;this.latch=null,r.strikeT=-1,e.strikeT=-1,e.threat(null),e.stun=0,this.grap={t:e,v:.45,left:4.5,pull:t,gap:a,tap:this.time,brain:e.brain,ax:Math.sin(i),az:Math.cos(i),done:n},e.brain=e=>{e.stop(),e.wantYaw=i+Math.PI,e.target.lower=.42,e.target.jaw=.75,e.target.crouch=.3},r.wantYaw=i,r.jumpTo(o-Math.sin(i)*a/2,s-Math.cos(i)*a/2,.24,.1),e.jumpTo(o+Math.sin(i)*a/2,s+Math.cos(i)*a/2,.24,.1),e.wantYaw=i+Math.PI,K.play(`bonk`,{vol:1}),K.play(`strain`,{vol:.9}),this.addShake(.6),this.slow(.2,.25),this.taughtPush||(this.taughtPush=!0,this.hud.gesture(`tap`,`on-act`),this.later(2.4,()=>this.hud.gesture(null))),this.input.act=!1}pushing(e,t){let n=this.grap,r=this.player,i=n.t;n.left-=e,r.stop(),this.idle=0,this.ctx=`push`,this.ctxT=i,this.hud.ctx(`push`,`推！`,!0),r.target.lower=.42,r.target.jaw=.75,r.target.crouch=.3,r.wantYaw=Math.atan2(n.ax,n.az);let a=n.v;n.v-=(n.pull+(4.5-n.left)*.008)*e,t&&(n.v+=H((this.time-n.tap)*.36,.072,.2),n.tap=this.time,this.addShake(.12),y1(`light`),K.play(`thud`,{vol:.4,rate:.7+n.v*.5}),this.fx.dust(r.x-n.ax*r.S,r.z-n.az*r.S,r.S*1.3,4),r.data.pushT=.12),r.data.pushT=Math.max(0,(r.data.pushT??0)-e),r.target.strike=r.data.pushT>0?.5:.12;let o=(n.v-a)*9;if(!r.leap&&!i.leap&&(r.x+=n.ax*o,r.z+=n.az*o,i.x=r.x+n.ax*n.gap,i.z=r.z+n.az*n.gap,r.target.sweep=Math.sin(this.time*5)*.16,i.target.sweep=-Math.sin(this.time*5+.6)*.16),Math.random()<e*9&&(this.fx.dust(i.x+n.ax*i.S,i.z+n.az*i.S,i.S*1.2,2),this.addShake(.05)),Math.random()<e*.7&&K.play(`strain`,{vol:.7,rate:.85+Math.random()*.3}),this.hud.push(H(n.v)),n.v>=1||n.v<=0||n.left<=0||i.dead){let e=n.v>=.38;this.grap=null,i.brain=n.brain,this.hud.push(-1),r.target={},i.target={},this.busy=.2,e?(i.knock(r,15),i.rig.roll.v+=9,this.stats.pushes++,this.addShake(.7),this.slow(.2,.35),K.play(`thud`,{vol:1,rate:.65}),this.fx.dust(i.x,i.z,i.S*2.4,12,.6),y1(`heavy`)):(r.knock(i,13),this.invuln=0,this.hurt(.13,i,3)),n.done(e)}}hold(e){this.drop(),this.carry=e,this.scene.add(e)}drop(){this.carry?.removeFromParent();let e=this.carry;return this.carry=null,e}roarWave(e,t){for(let t=0;t<26;t++){let n=t/26*Math.PI*2;this.fx.p(e.x+Math.sin(n)*3,J(e.x,e.z)+.5,e.z+Math.cos(n)*3,{vx:Math.sin(n)*26,vz:Math.cos(n)*26,s:1.8,gs:3.5,life:.9,a:.32})}for(let n of this.actors)n!==e&&!n.dead&&n.dist(e)<t&&n.data.onRoar?.(e)}aim(e,t,n){let r=this.player;this.freeCam<=0&&(r.sp>.4||this.idle>.8)&&(this.cy+=G(r.to(e)-this.cy)*(1-Math.exp(-t*n)))}snapCam(){let e=this.player,t=f4[this.stage].cam;this.camLook.set(e.x,J(e.x,e.z)+t.l,e.z),this.camPos.set(e.x-Math.sin(this.cy)*t.d,J(e.x,e.z)+t.h,e.z-Math.cos(this.cy)*t.d),this.lookF.copy(this.camLook)}duel=0;rush=0;vista=0;vs=0;peek=0;blow=0;punch=0;camera(e,t){let n=f4[this.stage].cam,r=this.player;this.cineT+=t;let i=new R,a=new R,o=n.fov;if(this.cine){let e=this.cine(this.cineT,i,a);e&&(o=e),this.camPos.copy(i),this.camLook.copy(a)}else{let t=r.S/f4[this.stage].s0,a=this.focus&&!this.focus.dead?this.focus:null,s=a?1-W(13*r.S,34*r.S,r.dist(a)):0;this.duel=m_(this.duel,s,2.2,e),this.zoom=m_(this.zoom,this.zoomTo*(this.latch?.6:this.grap?.7:a?U(.96,.72,s):1),this.latch?7:this.grap?4:1.9,e);let c=this.stage===`baby`,l=H(r.sp/r.run),u=c?(1+.3*this.grow)*(1-.28*l):1,d=c||a?0:W(.55,.95,l),f=n.d*t*this.zoom*u*(1-(this.stage===`juv`?.28:.14)*this.rush),p=n.h*t*(.6+.4*this.zoom)*u*(1-.54*this.duel)*(1-(this.stage===`juv`?.45:.28)*this.rush),m=this.vs=m_(this.vs,a||c?0:this.vista,1.6,e);p*=1-.34*m;let h=this.peek=m_(this.peek,c&&this.nook?.in?1:0,2.6,e);f*=1+1.1*h,p+=(.98-p*.5)*h;let g=n.l*t+.34*h;if(this.rush=m_(this.rush,d,d>this.rush?2.6:4,e),this.grap){let t=Math.atan2(this.grap.ax,this.grap.az);this.cy+=G(t+this.side*1.15-this.cy)*(1-Math.exp(-e*3))}else if(this.freeCam<=0){if(a){let t=r.to(a),n=r.dist(a),i=G(this.cy-t);Math.abs(i)>.12&&(this.side=Math.sign(i)),this.cy+=H(G(t+this.side*U(.6,1.3,this.duel)-this.cy),-1.6,1.6)*(1-Math.exp(-e*(this.swing>0?5.5:2.4)))*(this.swing>0?1:W(3,9,n)),this.swing=Math.max(0,this.swing-e)}else if(r.sp>.1){let t=G(r.yaw-this.cy);Math.abs(t)<2.5&&(this.cy+=t*(1-Math.exp(-e*1.35*Math.min(1,l*1.6))))}else if(this.idle>3&&!this.lock){let t=G(r.yaw+.85-this.cy);this.cy+=H(t,-.5,.5)*e*.35}this.cp=m_(this.cp,0,.7,e)}let _=r.x,v=r.z,y=J(_,v)*.35+r.rig.y*.65-r.rig.pose.air*.6,b=this.cp,x=Math.sin(this.cy),S=Math.cos(this.cy),C=Math.cos(b)*f;if(this.lookF.x=m_(this.lookF.x,_+Math.sin(r.yaw)*r.S*1.2,11,e),this.lookF.z=m_(this.lookF.z,v+Math.cos(r.yaw)*r.S*1.2,11,e),this.lookF.y=m_(this.lookF.y,y+g,7,e),i.set(this.lookF.x-x*C,0,this.lookF.z-S*C),i.y=Math.max(this.lookF.y-g+p+Math.sin(b)*f,J(i.x,i.z)+p*.42,.25*t),this.camPos.x=m_(this.camPos.x,i.x,13,e),this.camPos.z=m_(this.camPos.z,i.z,13,e),this.camPos.y=m_(this.camPos.y,i.y,6,e),this.camLook.copy(this.lookF),this.camLook.y+=m*f*.27,this.camLook.x+=x*f*.22,this.camLook.z+=S*f*.22,a){let e=Math.min(U(.34,.5,this.duel),7*r.S/Math.max(r.dist(a),1));this.camLook.x=U(this.camLook.x,a.x,e),this.camLook.z=U(this.camLook.z,a.z,e)}o=n.fov+l*(c?1:5)+this.rush*7}this.shake=Math.max(0,this.shake-t*1.5);let s=this.shake*this.shake,c=this.time*21,l=n.d*.045;this.cam.position.copy(this.camPos),this.cam.position.x+=c0(c,1)*s*l,this.cam.position.y+=c0(c,9)*s*l*1.3,this.cam.lookAt(this.camLook),this.punch=m_(this.punch,0,7,t),this.punch>.02&&(o-=this.punch*7,this.cam.fov=Math.min(this.cam.fov,o+1)),this.cam.rotateZ(c0(c,17)*s*.035),Math.abs(this.cam.fov-o)>.05&&(this.cam.fov=m_(this.cam.fov,o,4,t),this.cam.updateProjectionMatrix()),this.cam.updateMatrixWorld();let u=this.cam.matrixWorld.elements;K.lx=this.cine?this.camPos.x:U(this.camPos.x,r.x,.5),K.lz=this.cine?this.camPos.z:U(this.camPos.z,r.z,.5),K.rx=u[0],K.rz=u[2]}update(e){if(e=Math.min(e,.05),this.paused)return;this.scaleT>0?this.scaleT-=e:this.scaleTo=1,this.scale=this.scaleT>0?this.scale:m_(this.scale,this.scaleTo,9,e);let t=e*this.scale;this.time+=t;for(let t of[...this.timers])if((t.t-=e)<=0){let e=this.timers.indexOf(t);e>=0&&(this.timers.splice(e,1),t.f())}let n=this.waits;if(n.length){let e=[];this.waits=n.filter(t=>{let n=!1;try{n=t.p()}catch(e){console.error(e)}return n&&e.push(t),!n});for(let t of e)t.ok()}let r=this.player;if(!r)return;let i=f4[this.stage];this.control(t),this.bugs(t),this.tick?.(t);let a=U(i.s0,i.s1,this.grow);if(Math.abs(r.S-a)>1e-4&&(r.S=m_(r.S,a,1.6,t),r.rig.S=r.S),r.strikeT>=0){let e=.5*r.S**.28+.12,n=r.strikeT/e;if(n>.27&&n<.5){let n=(r.data.lunge??0)/(.23*e)*t;r.x+=Math.sin(r.yaw)*n,r.z+=Math.cos(r.yaw)*n}let i=r.data.bt;if(i&&n<.4&&(r.yaw+=H(G(r.to(i)-r.yaw),-t*7,t*7),r.wantYaw=r.yaw),n>=.48&&!this.snapDone){this.snapDone=!0;let e=r.x+Math.sin(r.yaw)*r.front*.95,t=r.z+Math.cos(r.yaw)*r.front*.95,n=i&&!i.dead&&i.gap(e,t)<r.S*1.5?i:this.actors.find(n=>n!==r&&!n.dead&&n.onBite&&n.gap(e,t)<r.S*.8);n?this.resolve(n):K.play(`snap`,{vol:.4,rate:1.3-r.S*.4})}}if(this.stage===`baby`){let e=this.props.inLog(r.x,r.z)||this.nook?.in?1:this.plants.coverAt(r.x,r.z);this.hideK=m_(this.hideK,e,8,t),this.hidden=this.hideK>.36}else this.hidden=!1;let o=this.cam.position.x,s=this.cam.position.z,c=i.view;for(let e of[...this.actors]){let n=Math.hypot(e.x-o,e.z-s),i=e.S*11/Math.max(n,.1),a=!!this.cine;e.d.setLod(e===r||i>(a?.35:.62)?0:i>.14?1:2),e.d.visible=n<330&&!e.data.hideMe,e.update(t,e!==r&&i<.25),e.ghost||this.props.collide(e)}this.apart(t);{let e=this.nook,n=V.uGlow.value;n.w=m_(n.w,e&&!e.in&&!this.lock?1:0,5,t),n.w<.01&&(n.w=0),e&&(n.x=e.x,n.y=e.z)}let l=V.uPush.value,u=Math.sin(r.yaw),d=Math.cos(r.yaw),f=r.S*1.5;l[0].set(r.x+u*r.S*.4,r.rig.y,r.z+d*r.S*.4,f),l[1].set(r.x+u*r.S*3,r.rig.y,r.z+d*r.S*3,f*.9);let p=null,m=1e9;for(let e of this.actors)if(e!==r){let t=e.dist(r)/e.S;t<m&&e.S>.2&&(m=t,p=e)}if(p){let e=Math.sin(p.yaw),t=Math.cos(p.yaw);l[2].set(p.x+e*p.S,p.rig.y,p.z+t*p.S,p.S*1.7),l[3].set(p.x+e*p.S*3,p.rig.y,p.z+t*p.S*3,p.S*1.4)}else l[2].w=l[3].w=.001;if(this.rush>.25&&r.sp>2&&!this.lock){this.blow+=t*46*this.rush;let e=r.S,n=Math.sin(r.yaw),i=Math.cos(r.yaw);for(;this.blow>1;){this.blow--;let t=Math.random()<.5?-1:1,a=t*e*(1.6+Math.random()*6.5),o=e*(1+Math.random()*11),s=r.x+n*o+i*a,c=r.z+i*o-n*a,l=J(s,c);l<.1||this.fx.p(s,l+e*(.15+Math.random()*1.5),c,{vx:-n*r.sp*.55+i*t*1.2,vz:-i*r.sp*.55-n*t*1.2,vy:.6+Math.random()*1.6,s:e*(.22+Math.random()*.34),gs:0,life:.8,a:.95,c:Math.random()<.7?[.2,.3,.07]:[.34,.27,.12],g:2.4})}}if(this.carry){let e=r.rig.mouth(new R);this.carry.position.copy(e),this.carry.rotation.set(.2*Math.sin(this.time*6)*H(r.sp/4),r.yaw,r.rig.pose.sweep*.5)}if(this.weather.update(t,this.cam.position,this.cine?Math.max(8,i.cam.d):i.cam.d),this.roast(t),this.camera(t,e),--this.ashT<0){this.ashT=12;let e=_0(r.x,r.z);this.ashOn=this.stage!==`baby`&&e>(this.ashOn?.02:.4)}this.volcano.update(t,this.ashOn,this.r.domElement.height),V.uLava.value=m_(V.uLava.value,+!!this.ashOn,3,t),!this.ashOn&&V.uLava.value<.01&&(V.uLava.value=0),this.sky.update(t,this.cam.position),this.terrain.update(this.cam.position,p4[this.quality].terr);let h=this.cine?this.camLook:new R(r.x,0,r.z);this.plants.update(this.cam,h,t,this.cam.fov,this.cam.aspect),this.props.update(this.cam,.6+.4*c*p4[this.quality].plants),this.fx.update(t,this.cam.position,i.box),this.flock.update(t,this.cam.position),this.cine?dv.value.set(this.camLook.x,this.camLook.y,this.camLook.z,i.cam.d*.1):dv.value.set(r.x,r.rig.y+i.cam.l*.8,r.z,i.cam.d*(this.stage===`baby`?.17:.24)),fv.value.set(Math.sin(r.yaw)*r.front,0,Math.cos(r.yaw)*r.front,this.cine?0:r.S*2.1),mv.value=m_(mv.value,this.stage===`baby`?this.nook?.in?.5:this.hidden&&r.sp<.2?.35:0:0,4,t);let g=this.sky.light,_=g.shadow.camera,v=i.sh*(this.cine?1.1:1);_.right!==v&&(_.left=_.bottom=-v,_.right=_.top=v,_.near=1,_.far=260,_.updateProjectionMatrix(),g.shadow.normalBias=v*.0016);let y=v*.52,b=this.camLook.x-o,x=this.camLook.z-s,S=Math.hypot(b,x)||1,C=o+b/S*y,w=s+x/S*y,T=2*v/g.shadow.mapSize.x*4,E=Math.round(C/T)*T,D=Math.round(w/T)*T;g.target.position.set(E,0,D),g.position.copy(V.uSunDir.value).multiplyScalar(130).add(g.target.position),this.hud.update(e),this.hud.life(this.hp,this.grow),this.hud.danger(this.hp<.36?.35+.2*Math.sin(this.time*6):0);let O=this.objective;O?.a&&(O.x=O.a.x,O.z=O.a.z);let k=O?Math.hypot(O.x-r.x,O.z-r.z):0;this.guide(e,O,k),this.hop3.update(e,this.cine||this.lock?null:this.hopTo,r.S),this.hopTo=null;let A=this.playing&&!this.cine&&!this.latch&&!this.grap?this.weak():null,ee=!1;A?this.hud.mark(A,this.cam,99,0):ee=this.hud.mark(O&&this.playing&&!this.cine?new R(O.x,J(O.x,O.z)+(O.h??i.cam.h*.7),O.z):null,this.cam,k,O?.near??3,this.selfRect(),this.nook?.in?void 0:O?.icon),this.trail.update(e,ee&&!this.lock&&!this.nook?.in,r.x,r.z,O?Math.atan2(O.x-r.x,O.z-r.z):0,k-(O?.a?.r??0),r.S,r.front)}rc=[0,0,0,0];selfRect(){let e=this.player,t=innerWidth,n=innerHeight,r=this.weakV,i=e.S,a=this.rc;a[0]=a[2]=1e9,a[1]=a[3]=-1e9;for(let[o,s]of[[e.k.front*.95,4.6],[e.k.front*.6,2.4],[-e.k.back*.5,3.6],[0,0],[0,4.4]]){if(r.set(e.x+Math.sin(e.yaw)*o*i,e.rig.y+s*i,e.z+Math.cos(e.yaw)*o*i).project(this.cam),r.z>1)continue;let c=(r.x*.5+.5)*t,l=(-r.y*.5+.5)*n;a[0]=Math.min(a[0],c),a[1]=Math.max(a[1],c),a[2]=Math.min(a[2],l),a[3]=Math.max(a[3],l)}return a}ff=!1;noSkip=!1;lead=0;gd={o:null,best:1e9,t:0,hand:!1};guide(e,t,n){let r=this.gd;if(this.hud.hand!==`move`&&(r.hand=!1),r.hand&&(this.idle<.05||this.lock||!this.playing||this.focus||this.nook?.in)&&(r.hand=!1,this.hud.hand===`move`&&this.hud.gesture(null)),!t||!this.playing||this.lock||this.cine||this.focus||this.latch||this.grap||this.hidden){r.t=0;return}let i=t.a??t;if(i!==r.o||n<r.best-this.player.S*4||n<(t.near??3)*1.6)r.o=i,r.best=n,r.t=0;else if(r.t+=e,this.idle>5&&!r.hand&&!this.hud.hand&&(r.hand=!0,this.hud.gesture(`move`)),r.t>6){r.t=0,r.best=n,this.sniffT=Math.max(this.sniffT,4),this.hud.nudge();let e=this.player;this.idle>9&&!t.a&&n>(t.near??3)*2&&this.actors.every(t=>t===e||t.dead||t.name===`mom`||t.dist(e)>12+e.S*14)&&(this.lead=2.4)}}weakV=new R;weak(){let e=this.player,t=this.focus;if(!t||t.dead||t.dist(e)>30)return null;if(t.kind===`trike`&&t.zone(e)===`front`&&!t.danger){let n=Math.cos(t.yaw),r=Math.sin(t.yaw),i=(e.x-t.x)*n-(e.z-t.z)*r>=0?1:-1,a=t.x+n*i*t.S*2.2-r*t.S,o=t.z-r*i*t.S*2.2-n*t.S;return this.weakV.set(a,J(a,o)+t.S*3.2,o)}return t.kind===`anky`&&t.state===`rec`?this.weakV.set(t.x,J(t.x,t.z)+t.S*3.6,t.z):null}render(){this.r.info.reset(),this.r.render(this.scene,this.cam),this.frame.calls=this.r.info.render.calls,this.frame.tris=this.r.info.render.triangles}},Y=(e,t)=>{e.state=t,e.t=0,t===`rec`&&(e.data.open2=0)},y4=e=>{if(e.data.open2=(e.data.open2??0)+1,e.data.open2<2)return!1;let t=e.g,n=t.player;return e.stun=0,t.later(.32,()=>{e.dead||(n.knock(e,15*Math.sqrt(n.S)),t.fx.dust(n.x,n.z,n.S*1.6,7),t.audio.play(`thud`,{vol:.7,rate:.8}),t.addShake(.3))}),!0},b4=(e,t)=>({x:e.x+Math.sin(e.yaw)*t,z:e.z+Math.cos(e.yaw)*t});function x4(e,t,n){let r=e,i=t,a=Math.random()*4,o=0;return(s,c)=>{if((a-=c)<=0){if(o=Math.random()<.4?1:Math.random()<.75?0:2,a=3+Math.random()*5,o===1){let a=Math.random()*h_,o=n*Math.sqrt(Math.random());r=e+Math.cos(a)*o,i=t+Math.sin(a)*o}o===2&&Math.random()<.35&&s.g.audio.play(s.kind===`edmonto`?`honk`:`bellow`,{x:s.x,z:s.z,vol:.45,ref:16,rate:.9+Math.random()*.25})}s.target.eat=o===0?.92:0,s.target.jaw=o===0?.22+.22*Math.sin(s.t*6):0,o===1&&Math.hypot(r-s.x,i-s.z)>s.r*2?s.go(r,i,s.walk*.85):s.stop(),s.rig.lookYaw=o===2?Math.sin(s.t*.8)*.7:0}}function S4(e,t,n,r){let i=!1;return a=>{i?a.stop():Math.hypot(e-a.x,t-a.z)<a.r*1.6+.4?(i=!0,a.stop(),r?.(a)):a.go(e,t,n)}}var C4=e=>-((e.g.player.x-e.x)*Math.sin(e.yaw)+(e.g.player.z-e.z)*Math.cos(e.yaw));function w4(e,t,n,r){let i=t.player,a=e.dist(i);return a>n||Math.abs(G(e.to(i)-e.yaw-e.rig.lookYaw*.8))>(a<e.S*7?r*1.5:r)?0:H(1.25-a/n,.25,1)}var T4={v:0,src:null};function E4(e,t=8.5){let n=0,r=0,i=0,a=0,o=0,s=0,c=0;return(l,u)=>{let d=l.g,f=d.player;o-=u;let p=d.hidden&&l.dist(f)>1.1?0:w4(l,d,t,.72);if(l.state===`idle`){if(i=H(i+(p>0?p*u*1.25:-u*.42),0,1),r>0)r-=u,l.stop(),l.rig.lookYaw=+Math.sin(l.t*1.9),Math.random()<u*.3&&d.audio.play(`chatter`,{x:l.x,z:l.z,vol:.5,ref:6});else{l.rig.lookYaw=Math.sin(l.t*.9)*.35;let t=e[n];l.go(t[0],t[1],l.walk*.92),Math.hypot(t[0]-l.x,t[1]-l.z)<.9&&(n=(n+1)%e.length,r=1.4+Math.random()*1.6)}p>0&&i>.35&&(l.stop(),l.rig.lookYaw=H(G(l.to(f)-l.yaw),-1.1,1.1),l.wantYaw=l.yaw+H(G(l.to(f)-l.yaw),-.4,.4)),i>=1&&(Y(l,`chase`),a=0,d.audio.play(`screech`,{x:l.x,z:l.z,vol:.9,ref:9}),d.hud.pop(`eye`,`bad`))}else l.state===`chase`?(i=1,l.rig.lookYaw=0,d.hidden&&l.dist(f)>.9?a+=u:(a=Math.max(0,a-u*2),s=f.x,c=f.z),l.go(s,c,l.t<.5?0:3.15),l.strikeT<0&&o<=0&&l.gap(f.x,f.z)<l.S*3.6&&Math.abs(G(l.to(f)-l.yaw))<.7&&(l.strike(),o=2.1,l.data.hit=.2),(a>.9||l.t>16)&&Y(l,`search`)):(i=Math.max(0,i-u*.4),l.stop(),l.rig.lookYaw=Math.sin(l.t*2.6)*1.2,p>.2&&l.t>.6&&(i+=u*1.8)>=1&&Y(l,`chase`),l.t>3.2&&(i=0,r=0,Y(l,`idle`)));l.data.hit!==void 0&&l.strikeT>=0&&(l.data.hit-=u,l.data.hit<=0&&(l.data.hit=void 0,l.gap(f.x,f.z)<l.S*3.2&&(d.hurt(.34,l,2.6)&&Y(l,`search`),d.audio.play(`snap`,{x:l.x,z:l.z,rate:1.7})))),i>=T4.v&&(T4.v=i,T4.src=l)}}function e3(e){let t=.6,n=Math.random()*9,r=0,i=0,a=0,o=e.side??0;return(s,c)=>{let l=s.g,u=l.player,d=s.dist(u),f=G(u.to(s)-l.cy);if(t-=c,i+=c,!l.playing||l.lock)return;let p=u.S*26+5,m=e.ahead??u.S*13;if(Math.abs(f)>.62?r+=c:r=Math.max(0,r-c*3),s.target.jaw=0,s.rig.lookYaw=0,d>p&&Math.abs(f)<.5&&i>1.5||s.state===`wait`&&d>m*.95&&Math.abs(f)<.62){s.state!==`wait`&&(Y(s,`wait`),t=Math.min(t,.5)),s.stop(),s.wantYaw=u.to(s)+.9,s.rig.lookYaw=H(G(s.to(u)-s.yaw),-1.2,1.2),t<=0&&(t=2.2,s.data.jw=.7,l.audio.play(e.snd,{x:s.x,z:s.z,vol:.9,ref:18,rate:(e.rate??1)*(.95+Math.random()*.2)})),s.data.jw=Math.max(0,(s.data.jw??0)-c),s.target.jaw=+(s.data.jw>0);return}s.state!==`flee`&&Y(s,`flee`),a=Math.min(1,a+c/(e.tire??8));let h=m+5+3*Math.sin(n+i*.7),g=Math.sin(n+i*1.25)*m*.42+o*m*t3(2.2-i),_=u.x+Math.sin(l.cy)*h+Math.cos(l.cy)*g,v=u.z+Math.cos(l.cy)*h-Math.sin(l.cy)*g,y=Math.hypot(_-e.hx,v-e.hz);if(y>e.R){let t=e.R/y;_=e.hx+(_-e.hx)*t,v=e.hz+(v-e.hz)*t}let b=Math.hypot(_-s.x,v-s.z);b<1.5&&(_=s.x+Math.sin(s.yaw)*4,v=s.z+Math.cos(s.yaw)*4);let x=u.run*(typeof e.k==`number`?e.k:e.k())*(1-a*.62)*(r>.8?1.35:1);s.go(_,v,d<m*.6?x*1.08:Math.min(x,b*1.6+u.sp*.75))}}var t3=e=>H(e/2.2);function n3(e,t,n){let r=x4(e,t,6),i=1,a=Math.random()*9;return(o,s)=>{let c=o.g,l=c.player,u=o.dist(l);if(o.state===`idle`){if(r(o,s),u<13&&(l.sp>l.walk*1.15||u<6)){Y(o,`flee`),o.target.eat=0,c.audio.play(`screech`,{x:o.x,z:o.z,vol:.7,rate:1.2,ref:9});for(let e of c.actors)e!==o&&e.data.prey&&!e.dead&&e.dist(o)<9&&e.state===`idle`&&(Y(e,`flee`),e.target.eat=0)}return}i=Math.max(.55,i-s*.03);let d=Math.atan2(o.x-l.x,o.z-l.z)+Math.sin(o.t*2.1+a)*.75,f=Math.hypot(o.x-e,o.z-t);f>n&&(d+=G(Math.atan2(e-o.x,t-o.z)-d)*H((f-n)/14)),J(o.x+Math.sin(d)*5,o.z+Math.cos(d)*5)<.15&&(d+=1.3),o.go(o.x+Math.sin(d)*9,o.z+Math.cos(d)*9,u>24?3:8.1*i),u>34&&Y(o,`idle`)}}function r3(e,t,n,r,i,a=1){let o=x4(r,i,7),s=0;return(r,i)=>{let c=r.g,l=c.player,u=r.dist(l);if(s-=i,r.state===`kick`){r.stop();let e=r.t/.75;r.target.pitch=e>.8?.22:-.05,r.t>.75&&!r.data.did&&(r.data.did=!0,c.audio.play(`tailwhoosh`,{x:r.x,z:r.z,vol:.8}),r.danger?.has(l.x,l.z,l.r*.5)&&c.hurt(.22,r,6)),r.t>1.15&&(r.target.pitch=0,r.threat(null),Y(r,`flee`));return}if(r.state===`idle`){if(o(r,i),u<17&&(l.sp>l.walk*1.2||u<9)&&!(r.data.quiet&&u>6)||r.data.alarm){r.data.alarm=!1,r.target.eat=0,Y(r,`flee`),Math.random()<.5&&c.audio.play(`honk`,{x:r.x,z:r.z,vol:.9,ref:20,rate:.95+Math.random()*.2});for(let e of c.actors)e.kind===`edmonto`&&e.state===`idle`&&e.dist(r)<40&&(e.data.alarm=!0)}return}let d=Math.atan2(r.z-t,r.x-e)+(r.data.dir??1)*.55,f=n+(r.data.o??0),p=e+Math.cos(d)*f,m=t+Math.sin(d)*f;if(u<12&&(p+=(r.x-l.x)/u*14,m+=(r.z-l.z)/u*14),r.go(p,m,r.run*a*(u<30?1:.6)),r.t>9&&u>30&&Y(r,`idle`),r.data.kicks&&s<=0&&u<r.S*7.5&&r.zone(l)===`rear`){s=4.6,r.data.did=!1,Y(r,`kick`);let e=b4(r,-r.S*3.4);r.threat(new a2(c.scene,`circle`,e.x,e.z,0,r.S*2.9,Math.PI,.75))}}}function i3(e){let t=e.R??27,n=1.6,r=0,i=x4(e.guard?.x??0,e.guard?.z??0,6);return(a,o)=>{let s=a.g,c=s.player,l=a.dist(c);if(a.data.init||(a.data.init=!0,a.hp=a.max=e.hp,a.onBite=t=>{let r=a.state===`rec`||a.stun>0;if(t===`front`&&!r)return!e.grap||a.state!==`turn`&&a.state!==`aim`||s.time-(a.data.gt??-99)<8?`block`:(s.grapple(a,.135,e=>{a.data.gt=s.time,a.data.recT=3,a.solid=!0,Y(a,e?`rec`:`turn`),n=1.4}),`lock`);if(a.state===`charge`)return null;let i=r&&t!==`front`?2:1;return a.hp-=i,e.onHp?.(a.hp/a.max),s.audio.play(`bellow`,{x:a.x,z:a.z,vol:.8,rate:1.1}),a.hp<=0?(a.threat(null),a.dead=!0,e.onDown?.()):r?y4(a)&&(a.target.jaw=0,Y(a,`turn`),n=1.3):(a.threat(null),Y(a,`turn`),n=.7),i>1?`crit`:`hit`},a.data.onRoar=()=>{(a.state===`aim`||a.state===`turn`||a.state===`idle`)&&(a.threat(null),a.stun=2.1,Y(a,`rec`),a.data.recT=2.2,a.target.lower=0)}),a.state===`idle`)e.guard?(i(a,o),Math.hypot(c.x-e.guard.x,c.z-e.guard.z)<e.guard.r&&l<26&&(a.target.eat=0,Y(a,`turn`))):l<34&&(Y(a,`turn`),a.target.eat=0,s.audio.play(`bellow`,{x:a.x,z:a.z,vol:1,rate:.8,ref:26}));else if(a.state===`turn`)a.target.lower=.25,n-=o,a.face(c),a.wantSp=l>17?a.walk*1.5:0,e.guard&&l>40&&(Y(a,`idle`),a.target.lower=0),n<=0&&l<t*.95&&Math.abs(G(a.to(c)-a.yaw))<.35&&(Y(a,`aim`),a.data.open=0,s.audio.play(`growl`,{x:a.x,z:a.z,vol:.9,rate:1.1}),a.threat(new a2(s.scene,`lane`,a.x,a.z,a.yaw,t,a.r*1.25,1.2)));else if(a.state===`aim`){a.stop(),a.target.lower=1;let e=a.danger;if(e.left>.5?(a.face(c),e.set(a.x,a.z,a.yaw)):a.wantYaw=a.yaw,Math.random()<o*5){let e=b4(a,a.S*1.6);s.fx.dust(e.x,e.z,1.1,3)}e.left<=0&&(Y(a,`charge`),r=0,a.sp=a.run*.55,a.solid=!1,s.audio.play(`bellow`,{x:a.x,z:a.z,vol:.9,rate:1.2}))}else if(a.state===`charge`){let n=a.sp;a.wantSp=a.run*1.12,a.wantYaw=a.yaw,r+=a.sp*o;let i=b4(a,a.front*.8);Math.hypot(i.x-c.x,i.z-c.z)<c.r+a.r*1.15+.3&&!c.leap&&s.hurt(e.dmg,a,11*Math.sqrt(c.S)),s.addShake(.06*o*60*.3,a.x,a.z),(r>t*.92||r>9&&C4(a)>6||a.t>.5&&n<2.5)&&(a.threat(null),Y(a,`rec`),a.solid=!0,a.data.recT=3.3+(a.data.open?1.1:0),s.fx.dust(a.x,a.z,a.S*2.2,9,.5))}else a.state===`rec`&&(a.wantSp=0,a.target.lower=.45,a.target.jaw=.5,a.t>a.data.recT&&(a.target.jaw=0,Y(a,`turn`),n=e.every??1.5))}}function a3(e){let t=1.2,n=1;return(r,i)=>{let a=r.g,o=a.player,s=r.dist(o);if(r.data.init||(r.data.init=!0,r.hp=r.max=e.hp,r.onBite=()=>r.state===`rec`?(r.hp-=2,e.onHp?.(r.hp/r.max),a.audio.play(`bellow`,{x:r.x,z:r.z,vol:.8,rate:.75}),r.hp<=0?(r.threat(null),r.dead=!0,e.onDown?.()):y4(r)&&(r.target.jaw=0,Y(r,`turn`),t=1.2),`crit`):(t=Math.min(t,.5),`armor`),r.data.onRoar=()=>{r.data.slow=1.6}),r.data.slow=Math.max(0,(r.data.slow??0)-i),r.state===`idle`)r.target.eat=.7,r.stop(),s<24&&(r.target.eat=0,Y(r,`turn`),a.audio.play(`bellow`,{x:r.x,z:r.z,vol:1,rate:.62,ref:26}));else if(r.state===`turn`){t-=i,r.wantYaw=r.to(o)+Math.PI,r.target.lower=.5,r.target.tailLift=.5,r.target.tailSwing=Math.sin(r.t*2.2)*.35,r.stop();let e=Math.abs(G(r.to(o)+Math.PI-r.yaw));t<=0&&s<12.5&&e<1.1&&(Y(r,`wind`),n=Math.random()<.5?1:-1,r.data.open=0,a.audio.play(`growl`,{x:r.x,z:r.z,rate:.9,vol:.8}),r.threat(new a2(a.scene,`arc`,r.x,r.z,r.yaw+Math.PI,11.5,1.2,1.15)))}else if(r.state===`wind`){r.stop(),r.target.tailSwing=-n*Math.min(1.15,r.t*1.6),r.target.tailLift=.2,r.wantYaw=r.yaw;let t=r.danger;if(t.left<=.12&&!r.data.wh&&(r.data.wh=!0,a.audio.play(`tailwhoosh`,{x:r.x,z:r.z,vol:1})),t.left<=0){r.data.wh=!1,t.has(o.x,o.z,o.r*.5)&&a.hurt(e.dmg,r,11),r.threat(null),Y(r,`swing`);let n=b4(r,-r.S*6);a.fx.dust(n.x,n.z,2.4,9,.55),a.addShake(.35,n.x,n.z)}}else r.state===`swing`?(r.target.tailSwing=n*1.25,r.t>.42&&(Y(r,`rec`),r.data.recT=2.7+(r.data.open?1.1:0))):r.state===`rec`&&(r.stop(),r.target.tailSwing=m_(r.target.tailSwing??0,0,1.6,i),r.target.tailLift=-.35,r.target.lower=0,r.target.jaw=.5,r.t>r.data.recT&&(r.target.jaw=0,t=.9,Y(r,`turn`)))}}function o3(e){let t=1.5,n=``,r=0,i=0,a=0;return(o,s)=>{let c=o.g,l=c.player,u=o.dist(l);o.data.init||(o.data.init=!0,o.hp=o.max=e.hp,o.onBite=n=>{let r=o.state===`rec`||o.stun>0;if(o.state===`charge`||o.state===`roaroff`)return null;let i=o.state===`bite`&&n===`front`&&o.hp>o.max*.87;if(i)o.threat(null),o.strikeT=-1,o.target.strike=o.target.jaw=0,Y(o,`rec`),o.data.recT=1.1;else if(o.state===`bite`&&n===`front`)return c.time-(o.data.gt??-99)<7?`block`:(o.data.gt=c.time,c.grapple(o,.13+(3-Math.ceil(o.hp/o.max*3))*.012,e=>{o.data.recT=2.7,o.data.gt=c.time,Y(o,e?`rec`:`stalk`),t=1}),`lock`);let a=r||i?2:1;return o.hp-=a,e.onHp(o.hp/o.max),c.audio.play(`growl`,{x:o.x,z:o.z,vol:.9,rate:1.2}),o.hp<=0?(o.threat(null),o.dead=!0,e.onDown()):r?y4(o)&&(o.target.jaw=0,o.target.lower=0,Y(o,`stalk`),t=1.1):t=Math.min(t,.55),a>1?`crit`:`hit`},o.data.onRoar=()=>{o.state===`roaroff`?o.data.won=!0:(o.state===`aim`||o.state===`bite`)&&(o.threat(null),o.stun=1.5,o.data.recT=1.6,Y(o,`rec`))});let d=o.hp/o.max,f=d>.67?0:d>.34?1:2;if(o.state===`idle`)o.stop(),o.face(l);else if(o.state===`stalk`){t-=s;let a=G(o.to(l)-o.yaw);if(u>11?o.go(l.x,l.z,u>20?o.run*.75:o.walk*1.3):(o.face(l),o.wantSp=u<7?0:o.walk*.5),f>i&&o.t>.6){i=f,Y(o,`roaroff`),o.data.won=!1,o.roar(2.6,`roar_rival`,1),c.roarWave(o,0),c.addShake(.6),e.onRoarOff(o);return}t<=0&&Math.abs(a)<.5&&(f>0&&n!==`c`&&u>8&&u<24?(n=`c`,Y(o,`aim`),o.data.open=0,c.audio.play(`growl`,{x:o.x,z:o.z,vol:1,rate:.9}),o.threat(new a2(c.scene,`lane`,o.x,o.z,o.yaw,25,o.r*1.5,1.05))):u<11.5?(n=`b`,r=+(f===2),Y(o,`bite`),o.data.open=0,c.audio.play(`growl`,{x:o.x,z:o.z,vol:.8,rate:1.1}),o.threat(new a2(c.scene,`arc`,o.x,o.z,o.yaw,9.2,.62,f===2?.82:.98))):t<-3&&(n=``))}else if(o.state===`bite`){o.stop();let e=o.danger;if(e.left>.42?(o.face(l),e.set(o.x,o.z,o.yaw)):o.wantYaw=o.yaw,o.target.strike=-.5,o.target.jaw=.8,e.left<.3&&o.strikeT<0&&(o.strike(),o.target.strike=o.target.jaw=0),o.strikeT>.2&&e.left<.25&&e.left>-.02){let e=11*s;o.x+=Math.sin(o.yaw)*e,o.z+=Math.cos(o.yaw)*e}e.left<=0&&(c.audio.play(`snap`,{x:o.x,z:o.z,vol:1}),e.has(l.x,l.z,l.r*.4)&&c.hurt(.24,o,9),o.threat(null),r>0?(r--,Y(o,`bite`),o.data.open=0,o.threat(new a2(c.scene,`arc`,o.x,o.z,o.yaw,9.2,.7,.95))):(Y(o,`rec`),o.data.recT=1.9+(o.data.open?1.2:0)))}else if(o.state===`aim`){o.stop(),o.target.crouch=.35;let e=o.danger;e.left>.45?(o.face(l),e.set(o.x,o.z,o.yaw)):o.wantYaw=o.yaw,e.left<=0&&(o.target.crouch=0,Y(o,`charge`),a=0,o.sp=o.run*.6,o.solid=!1,o.target.jaw=1.2)}else if(o.state===`charge`){o.wantSp=o.run*1.5,o.sp=Math.min(o.wantSp,o.sp+s*14),o.wantYaw=o.yaw,a+=o.sp*s;let e=b4(o,o.front*.8);Math.hypot(e.x-l.x,e.z-l.z)<l.r+o.r*1.25+.4&&!l.leap&&c.hurt(.28,o,12),(a>23||a>9&&C4(o)>6)&&(o.threat(null),o.solid=!0,o.target.jaw=0,Y(o,`rec`),o.data.recT=2.4+(o.data.open?1.2:0),c.fx.dust(o.x,o.z,2.4,9,.5))}else o.state===`roaroff`?(o.stop(),o.face(l),o.data.won&&o.t>.4?(o.roarT=-1,o.stun=3.2,o.data.recT=3.4,Y(o,`rec`),c.hud.pop(`roar`,`good`)):o.t>3.6&&(c.hurt(.12,o,6),c.hud.pop(`roar`,`bad`),Y(o,`stalk`),t=1)):o.state===`rec`&&(o.stop(),o.target.jaw=.45,o.target.lower=.35,o.t>o.data.recT&&(o.target.jaw=0,o.target.lower=0,Y(o,`stalk`),t=f===2?.5:.95))}}function s3(e){let t=Math.random()*h_,n=3+Math.random()*4;return(r,i)=>{let a=r.g,o=a.player,s=r.dist(o);if(!r.data.init){r.data.init=!0;let t=()=>{r.state!==`out`&&(Y(r,`out`),r.target.eat=0,a.audio.play(`screech`,{x:r.x,z:r.z,vol:.8,rate:.95+Math.random()*.4,ref:16}),e.away())};r.data.onRoar=t,r.onBite=()=>(t(),r.kx*=0,`hit`)}if(r.state===`out`){let e=Math.atan2(r.x-o.x,r.z-o.z)+Math.sin(r.t*3+t)*.4;r.target.lower=0,r.go(r.x+Math.sin(e)*9,r.z+Math.cos(e)*9,8.5),(r.t>9||s>75)&&(r.dead=!0,a.remove(r));return}if(n-=i,s>16){t+=i*.12;let n=e.cx+Math.cos(t)*4.2,a=e.cz+Math.sin(t)*4.2;Math.hypot(n-r.x,a-r.z)>1.2?(r.target.eat=0,r.go(n,a,r.walk)):(r.stop(),r.target.eat=.7);return}r.target.eat=0,t+=i*.5*(r.data.dir??1);let c=n<0?1:7.5,l=o.x+Math.cos(t)*c,u=o.z+Math.sin(t)*c;r.go(l,u,n<0?7:4.4),Math.random()<i*.25&&a.audio.play(`chatter`,{x:r.x,z:r.z,vol:.6,ref:12}),n<0&&r.gap(o.x,o.z)<o.r+r.S*2.2?(r.strike(),a.hurt(.05,r,.5),n=5+Math.random()*3):n<-3&&(n=3)}}function c3(e,t){return n=>{let r=n.g,i=r.player,a=Math.sin(i.yaw),o=Math.cos(i.yaw),s=.6+i.S*.4,c=i.x-a*e*s+o*t*s,l=i.z-o*e*s-a*t*s,u=Math.hypot(c-n.x,l-n.z);u>60&&!r.cine?n.place(i.x-Math.sin(r.cy)*26,i.z-Math.cos(r.cy)*26,i.yaw):u>1.4+n.r*2?n.go(c,l,Math.min(9.4,Math.max(n.walk,i.sp*.95)+Math.max(0,u-2)*.55)):(n.stop(),n.rig.lookYaw=Math.sin(n.t*.7+t)*.7,n.rig.lookPitch=n.S<.4?.3:0)}}var l3=`rex-rising-v1`,u3=[`小岩`,`阿焰`,`栗子`,`雷雷`,`灰灰`,`松果`,`夜夜`,`阿蕨`,`泥巴`,`小吼`,`雲朵`,`石頭`,`辣辣`,`米米`,`阿浪`,`星星`],d3=e=>[u3[(e*2-2)%u3.length],u3[(e*2-1)%u3.length]],f3=()=>({n:0,days:0,last:``,log:{},best:{},terr:{},relic:{},amber:0,seen:[],fam:{gen:1,age:0,names:d3(1),grown:[]},push:0,nw:[],st:1,sd:0,sf:10}),X={cp:0,done:!1,hatched:!1,best:0,vm:.8,vs:1,vv:1,h:f3()},p3={3:`feather`,4:`ribs`,5:`claw`,6:`horn`,7:`club`,8:`tooth`},m3=e=>{X.h.relic[e]=(X.h.relic[e]??0)+1,X.h.nw.push(e)},h3=()=>{let e={};try{e=JSON.parse(localStorage.getItem(`rex-rising-v1`)??`{}`)??{}}catch{}typeof e!=`object`&&(e={});let{h:t,...n}=e;Object.assign(X,n),X.hatched=!!X.hatched||X.cp>0||X.done,X.h={...f3(),...t&&typeof t==`object`?t:{}},X.h.fam={...f3().fam,...X.h.fam??{}};let r=X.done?9:X.cp;if(Array.isArray(X.h.nw)||(X.h.nw=[]),t&&!t.st||!t)for(let e in p3)+e<r&&(X.h.relic[p3[e]]=(X.h.relic[p3[e]]??0)+1);for(let[e,t]of[[`rex`,0],[`raptor`,1],[`edmonto`,2],[`trike`,5],[`anky`,8]])r>=t&&(X.cp>0||X.done)&&!X.h.seen.includes(e)&&X.h.seen.push(e)},g3=()=>{try{localStorage.setItem(l3,JSON.stringify(X))}catch{}},_3=e=>!X.h.seen.includes(e)&&(X.h.seen.push(e),g3(),!0),v3=[{at:0,name:`雛龍`,kind:`baby`,s0:.125,s1:.165,can:`會躲在草叢裡埋伏`},{at:3,name:`幼龍`,kind:`juv`,s0:.25,s1:.33,can:`跑得比誰都快，會幫忙咬`},{at:6,name:`少年`,kind:`juv`,s0:.42,s1:.52,can:`跟你並肩衝鋒`},{at:9,name:`亞成年`,kind:`rex`,s0:.62,s1:.74,can:`快要能獨當一面`}],y3=e=>{let t=0;for(;t<3&&e>=v3[t+1].at;)t++;let n=v3[t],r=v3[t+1]?.at??12;return{i:t,f:n,S:U(n.s0,n.s1,H((e-n.at)/(r-n.at))),next:r-e,nextName:v3[t+1]?.name??`離巢自立`}},[Z,Q]=q.nest,[b3,x3]=q.eggs,[S3,C3]=q.mother,[w3,T3]=q.meadow,[E3,e6]=q.arena,[t6,n6]=q.ankyFlat,r6=[`破殼`,`偷蛋`,`回到媽媽身邊`,`追逐`,`第一次狩獵`,`回到出生地`,`繞過三支角`,`尾錘`,`爭奪領地`,`霸主`],i6=e=>e===0?[`rex_adult`,`rex_baby`]:e===1?[`edmonto`]:e===2?[`raptor`]:m4,a6=new R,o6=new R,s6=class{g;cp=0;elapsed=0;redo=null;token=0;constructor(e){this.g=e,e.onDeath=()=>{e.later(1.7,()=>e.hud.fade(1,.5)),e.hud.pop(`again`),e.later(2.4,()=>this.redo?this.redo():void this.run(this.cp))}}halt(){this.token++,this.g.reset(),this.redo=null}async run(e){let t=this.g,n=++this.token;t.reset(),this.redo=null,t.weather.set(`clear`,!0),this.cp=e;let r=!1;try{for(let i=e;i<this.list.length;i++){this.cp=i,(i>X.cp||i===0)&&(X.cp=i,g3());for(let[e,t]of[[`raptor`,0],[`edmonto`,1],[`rex`,2],[`trike`,4],[`anky`,7]])i>=t&&_3(e);let e=t.need(i6(i));if(e&&(document.body.classList.add(`busy`),await e.finally(()=>document.body.classList.remove(`busy`)),n!==this.token)||(t.onDeath&&(t.playing=!0),await this.list[i](r),r=!0,n!==this.token))return;p3[i]&&(m3(p3[i]),g3())}}catch(e){if(!(e instanceof d4))throw e}}title(e=!0,t=!1){let n=this.g;n.reset(),e&&this.token++,n.playing=!1,t||(n.sky.set(`dawn`),n.fx.mood(`dawn`));let r=n.setStage(`baby`,Z,Q,.9);r.hidden=!0,r.d.visible=!1,r.ghost=!0,r.data.auto=!0;let i=n.spawn(`rex`,1,Z+4.9,Q-2.6,-1.18);i.name=`mom`,i.target.lower=i.rig.pose.lower=1,i.target.eat=i.rig.pose.eat=.5,i.brain=e=>{e.stop(),e.rig.lookYaw=Math.sin(e.t*.3)*.22,e.target.eat=.5+Math.sin(e.t*.42)*.09,e.target.jaw=.12+.1*Math.sin(e.t*.9)};let a=!t&&(X.hatched||X.cp>0);if(t||a){a?this.eggs(!0):this.clearEggs();let e=X.h.fam,t=a?{i:+(X.cp>2),S:X.cp>2?.27:.165,f:{kind:X.cp>2?`juv`:`baby`}}:y3(e.age),r=t.S;(a?[`me`]:e.names).forEach((e,i)=>{let o=t.i>1,s=Z+(a?X.cp>2?2.9:2.3:o?i?-1.6:-5.6-r*2:i?.75+r*1.4:-.35-r*3.2),c=Q+(a?X.cp>2?.9:1.7:o?i?-5.4-r*5:-3.2-r*3:i?1.75+r*4.2:1.35+r*4.5),l=n.spawn(t.f.kind,r*(i?.92:1),s,c,a?-.75:i?.2:.75,{tint:a?[1,1,1]:i?[1.08,.94,.8]:[.92,.98,1]});l.name=e,l.solid=!1,l.data.kid=i;let u=3+i*3,d=0;l.brain=(e,r)=>{e.stop(),(u-=r)<=0&&(d=Math.floor(Math.random()*4),u=3+Math.random()*4,d===1&&(e.target.jaw=.8,n.later(.45,()=>{e.target.jaw=0}))),e.target.crouch=t.i===0&&d===2?.7:0,e.target.eat=d===3?.6:0,e.rig.lookYaw=Math.sin(e.t*.5+i*2)*.7,e.rig.lookPitch=d===0?-.18:0,d===2&&(e.wantYaw+=Math.sin(e.t*.6)*r*.3)}})}else this.eggs();let o=0;n.tick=e=>{o+=e;let t=Math.max(0,Math.sin(o*.9))**8*Math.sin(o*23)*.1;this.egg&&(this.egg.rotation.z=.18+t)};let s=t||a;n.cine=(e,t,r)=>{let i=.3+Math.sin(e*.09)*.1,a=s?7.4*H(1.9/n.cam.aspect,1,1.45):6.6;return t.set(Z+Math.sin(i)*a,J(Z,Q)+(s?1.75:.8),Q+Math.cos(i)*a),r.set(Z+(s?.6:.9),J(Z,Q)+(s?1.5:1.95),Q-1.4),52},n.cineT=0,r.data.hideMe=!0}egg;eggObjs=[];clearEggs(){for(let e of this.eggObjs)e.removeFromParent();this.eggObjs=[]}eggs(e=!1){this.clearEggs();let t=this.g;[[0,.12,.25],[.56,.06,.23],[.42,-.42,.24],[-.02,-.52,.235],[.98,.46,.225]].forEach(([n,r,i],a)=>{let o=t.props.egg(Z+n,Q+r,i,.5,e&&a===0);this.eggObjs.push(o.m),a||(this.egg=o.m)})}async outside(){let e=this.g;e.reset(),this.setup(!1,`baby`,Z+3.3,Q-.3,1.7,0,`dawn`),this.eggs(!0);let t=e.spawn(`rex`,1,Z+17,Q-8,2);t.name=`mom`,t.brain=S4(Z+52,Q-26,t.walk*1.35),await this.trek(t)}stray(e,t){let n=this.g,r=n.props.egg(e,t,.17,.6);this.eggObjs.push(r.m);let i={x:e,z:t,eaten:!1,m:r.m,eat:()=>{i.eaten=!0,n.audio.play(`crack`,{vol:.9,rate:1.15}),n.later(.3,()=>{let e=n.props.egg(i.x,i.z,.17,.7,!0);i.m.removeFromParent(),this.eggObjs.push(e.m),n.fx.spark(i.x,J(i.x,i.z)+.2,i.z,.2,[.9,.75,.45],12)}),n.addGrow(.15)},steer:(e,t=1.6)=>{let r=n.player;(r.sp>.2||n.idle>.6)&&(n.cy+=G(Math.atan2(i.x-r.x,i.z-r.z)-n.cy)*(1-Math.exp(-e*t)))}};return i}roll(e,t){let n=this.g.player,r=Math.hypot(n.x-e.x,n.z-e.z);if(r<.8)return;let i=Math.min(3.2,.8+r*.4)*t,a=(n.x-e.x)/r,o=(n.z-e.z)/r;e.x+=a*i,e.z+=o*i,e.m.position.set(e.x,J(e.x,e.z)+.09,e.z),e.m.rotateOnWorldAxis(a6.set(o,0,-a),i/.1)}async trek(e){let t=this.g,n=t.player;this.goal(`去找媽媽`,{x:b3,z:x3+9,near:4});let r=n.x,i=n.z;t.snacks=0,t.bug.off(),await this.teach(`move`,()=>Math.hypot(n.x-r,n.z-i)>2.2),this.at(()=>e.dist(n)>70,()=>t.remove(e)),t.treat(30);let a=t.time;if(await t.until(()=>t.bug.on||t.time-a>3),await t.wait(.7),!t.snacks){t.hud.gesture(`tap`,`on-act`);try{await t.until(()=>t.snacks>0||t.time-a>8)}finally{t.hud.gesture(null)}}if(Math.hypot(b3-n.x,x3-n.z)>20){let e=Math.atan2(b3-n.x,x3-n.z),r=this.stray(n.x+Math.sin(e)*9,n.z+Math.cos(e)*9),i=t.time,a=i,o=!1;this.goal(``,{x:r.x,z:r.z,near:2.4,h:.6});try{for(;!r.eaten&&t.time-i<13;){await this.frame();let e=t.time-a,s=Math.hypot(r.x-n.x,r.z-n.z);a=t.time,r.steer(e),t.time-i>4&&this.roll(r,e),t.objective&&(t.objective.x=r.x,t.objective.z=r.z),t.eatable=s<1.3?{x:r.x,z:r.z,r:1.3,fn:r.eat}:null,t.eatable&&!o&&(o=!0,t.later(1.2,()=>{!r.eaten&&t.eatable&&t.hud.gesture(`tap`,`on-act`)}))}}finally{t.eatable=null,t.hud.gesture(null)}this.goal(`去找媽媽`,{x:b3,z:x3+9,near:4}),r.eaten&&await t.wait(.8)}let o=t.time;await t.until(()=>Math.hypot(n.x-Z,n.z-Q)>13&&!t.bug.on||t.time-o>5),await t.need([`raptor`]);let s=Math.atan2(b3-n.x,x3-n.z),c=t.spawn(`raptor`,.24,n.x+Math.sin(s+.25)*14,n.z+Math.cos(s+.25)*14,s+Math.PI),l=this.cover(n.x,n.z);t.nook={...l,pull:3,grab:16,hold:2.6,in:!1};let u={x:l.x,z:l.z,near:.2,h:.85,icon:`hid`},d=0,f=0,p=0,m=Math.random()<.5?-1:1;c.data.keep=!0,c.brain=(e,r)=>{f+=r,p+=r,d>0&&t.nook?.in&&(t.cy+=G(n.to(e)-t.cy)*(1-Math.exp(-r*1.7)));let i=t.nook??l,a=e.dist(n);if(d===0){let r=Math.atan2(e.x-n.x,e.z-n.z)+Math.sin(f*.45)*.5,i=Math.max(7.5,13-f*.6);e.go(n.x+Math.sin(r)*i,n.z+Math.cos(r)*i,e.walk*.85),a<i+1&&e.face(n),e.rig.lookYaw=Math.sin(e.t*1.3)*.7,T4.v=t.hidden?0:H(.24+(15-a)*.03,0,.5)}else if(d===1){let n=Math.atan2(e.x-i.x,e.z-i.z),r=i.x+Math.sin(n)*3.3,a=i.z+Math.cos(n)*3.3,o=Math.hypot(r-e.x,a-e.z);e.go(r,a,Math.min(e.walk*2.7,.5+o*1.3)),e.solid=!1,(o<.6||p>6)&&(d=2,p=0,t.audio.play(`chatter`,{x:e.x,z:e.z,vol:1,ref:8}))}else if(d===2)e.stop(),e.wantYaw=Math.atan2(i.x-e.x,i.z-e.z)+.3*m,e.rig.lookYaw=Math.sin(p*3.4)*.8,e.target.lower=.5,p>1.9&&(d=3,e.target.lower=0,e.rig.lookYaw=0);else{let t=Math.atan2(e.x-i.x,e.z-i.z)+m*.35;e.go(e.x+Math.sin(t)*12,e.z+Math.cos(t)*12,e.walk*2.2)}},t.audio.play(`chatter`,{x:c.x,z:c.z,vol:1,ref:14}),t.slow(.35,1),this.goal(`躲起來`,u),t.objective=u;let h=t.time,g=0;t.tick,this.watch();let _=t.tick;t.tick=e=>{_(e);let r=t.nook;if(r?.in&&d&&d<3&&(r.hold=.25),!r||r.in||d)return;let i=t.time-h;if((i<1.4||t.idle>.3)&&(t.cy+=G(Math.atan2(r.x-n.x,r.z-n.z)-t.cy)*(1-Math.exp(-e*(i<1.4?9:2.2)))),r.pull=i>3?40:3+i*.8,r.grab=40,(g-=e)<=0){g=.5;let e=this.cover(n.x,n.z);Math.hypot(e.x-n.x,e.z-n.z)<Math.hypot(r.x-n.x,r.z-n.z)-2&&(r.x=u.x=e.x,r.z=u.z=e.z,l=e)}},await t.until(()=>!!t.nook?.in),d=1,p=0,t.objective=null,t.audio.play(`rustle`,{vol:.8}),t.fx.leaves(l.x,J(l.x,l.z)+.3,l.z,1.1,14),await t.wait(.35),t.hud.pop(`hid`,`good`),t.audio.play(`win`,{vol:.35}),t.addGrow(.1),await t.until(()=>d===3&&(c.dist(n)>8.5||p>3.2)||!t.nook?.in&&d>1),d<3&&(d=3),t.nook=null,t.tick=null,t.hud.eye(0),t.hud.hid(!1),this.at(()=>c.dist(n)>34,()=>t.remove(c))}setup(e,t,n,r,i,a,o){let s=this.g;if(e&&s.stage===t&&s.player){for(let e of[...s.actors])e!==s.player&&!e.data.keep&&s.remove(e);s.hud.eye(0),s.hud.hid(!1),s.tick=null,s.nook=null,s.objective=null,s.eatable=null,s.focus=null,s.onCatch=void 0,s.onSkill=void 0,s.zoomTo=1,s.hp=Math.max(s.hp,.7)}else s.player&&s.reset(),this.clearEggs(),[n,r]=this.clear(n,r,i,t),s.setStage(t,n,r,i,a),s.sky.set(o),s.fx.mood(o),s.hud.fade(0,.9);s.playing=!0,s.lock=!1,s.hud.show(!0),V.uWind.value.z=o===`erupt`?.8:t===`baby`?.3:.42;let c=o===`erupt`?`m_boss`:t===`baby`?`m_dawn`:`m_hunt`;return s.audio.loop(`music`,c,t===`baby`?.55:.5),s.audio.loop(`amb`,o===`erupt`||o===`dusk`?`amb_ash`:`amb_forest`,.5),s.player}goal(e,t){let n=this.g;n.hud.objective(e),n.objective=t?{near:3,...t}:null}async teach(e,t){let n=this.g,r=n.player;e===`move`?n.hud.gesture(`move`):(n.hud.gesture(`tap`,`on-skill`),r.data.skillGlow=!0);try{await n.until(t)}finally{n.hud.gesture(null),n.stage===`baby`&&(r.data.skillGlow=!1)}}near(e,t,n){let r=this.g.player;return Math.hypot(r.x-e,r.z-t)<n}async grow(e,t){let n=this.g;n.lock=!0,n.invuln=99,n.hud.cine(!0),n.audio.loop(`music`,null,0,1.5),await n.wait(.6),n.hud.fade(1,1.1),await n.wait(1.2),n.hud.show(!1),n.audio.play(`grow`,{vol:.9}),n.hud.card(`<h2>${e}</h2><div class="un">${p2[t]}</div>`),await n.wait(3.4),n.hud.card(null),await n.wait(.5),n.hud.cine(!1)}say(e,t=4){this.g.hud.caption(e,t),this.g.audio.say(e)}list=[async()=>{if(X.hatched)return this.outside();let e=this.g;e.hud.fade(0,.8),e.playing=!0,e.sky.set(`dawn`),e.fx.mood(`dawn`),e.audio.loop(`music`,`m_dawn`,.5),e.audio.loop(`amb`,`amb_forest`,.55),this.title(!1),e.playing=!0,e.lock=!0,e.hud.show(!0),e.hud.bare(!0);let t=e.actors.find(e=>e.name===`mom`),n=e.player,r={p:0,k:0,f:0,s:0,fk:0,sk:0},i=0,a=0,o=[];e.tick=t=>{for(let e of o){if(e.v[1]<-90)continue;e.v[1]-=t*7,e.m.position.x+=e.v[0]*t,e.m.position.y+=e.v[1]*t,e.m.position.z+=e.v[2]*t,e.m.rotation.x+=e.w*t,e.m.rotation.y+=e.w*.6*t;let n=J(e.m.position.x,e.m.position.z)+.03;e.m.position.y<n&&(e.m.position.y=n,e.m.rotation.x=e.w>0?1.4:1.8,e.v[1]=-99)}i=Math.max(0,i-t*1.6),this.egg.rotation.z=.18+Math.sin(e.time*34)*.16*i,this.egg.rotation.x=Math.cos(e.time*27)*.12*i,r.k=Math.min(1,r.k+t*.45),r.p+=(a/3-r.p)*Math.min(1,t*7),r.fk=H(r.fk+t*r.f/.45),r.sk=H(r.sk+t*r.s/1.5)};let s=new R().copy(e.cam.position);e.cineT=0,e.cine=(e,t,n)=>{let i=W(0,1,r.k),a=J(Z,Q);t.set(U(s.x,Z-.62,i),U(s.y,a+.55,i),U(s.z,Q+1.72,i)),n.set(U(Z+.9,Z+.12,i),a+U(1.95,.5,i),U(Q-1.4,Q-.1,i)),t.lerp(n,r.p*.42),t.x+=Math.sin(e*.7)*.035*i,t.y+=Math.sin(e*1.1)*.018*i,n.x=U(n.x,Z,r.p);let o=U(52,46,i)-r.p*4,c=W(0,1,r.fk),l=W(0,1,r.sk);return c&&(a6.set(U(Z+.12,Z-1.12,l),a+U(.4,.52,l),U(Q+.94,Q-.34,l)),o6.set(U(Z-.02,Z+.06,l),a+U(.4,.7,l),U(Q,Q-.8,l)),t.lerp(a6,c),n.lerp(o6,c),o=U(o,U(44,60,l),c)),o},e.later(.9,()=>{a||(i=.8,e.audio.play(`crack`,{vol:.4,rate:.75}),e.audio.play(`chirp1`,{vol:.22,rate:.8}))}),e.hud.gesture(`tap`),e.input.enabled=!0,e.noSkip=!0,e.input.take(),e.tapped=!1;let c=this.egg;for(e.props.crackEgg(c,0,new R(Z-.62,J(Z,Q)+.6,Q+1.72));a<3;){let t=e.time,n=a?1.4:2.8;await e.until(()=>e.tapped||e.time-t>n),e.tapped=!1,a++,i=1+a*.25,e.props.crackEgg(c,a,new R(Z-.62,J(Z,Q)+.6,Q+1.72)),e.audio.play(`crack`,{vol:.9,rate:.9+a*.12}),a>1&&e.audio.play(`chirp1`,{vol:.35+a*.1,rate:.9});let r=J(Z,Q);for(let t=0;t<2+a*2;t++){let t=e.props.chip(.1+Math.random()*.13),n=-.35+(Math.random()-.5)*2.4,i=.5+Math.random()*.7;t.position.set(Z+Math.sin(n)*.1,r+.34+Math.random()*.12,Q+Math.cos(n)*.1),t.rotation.set(Math.random()*6,Math.random()*6,0),o.push({m:t,v:[Math.sin(n)*i,1+Math.random()*1,Math.cos(n)*i],w:(Math.random()-.5)*16}),this.eggObjs.push(t)}e.fx.dust(Z,Q,.35,5,.35),e.fx.spark(Z,r+.45,Q,.22,[.9,.8,.62],7),e.addShake(.34),y1(a>2?`medium`:`light`),await e.wait(a>2?.24:.14)}e.noSkip=!1,e.hud.gesture(null),this.eggs(!0);for(let t of o)e.props.group.add(t.m),this.eggObjs.push(t.m);e.hud.bare(!1),e.hud.cine(!0),r.f=1,e.audio.play(`chirp2`,{vol:.8}),e.audio.play(`crack`,{vol:1,rate:.8}),e.fx.dust(Z,Q,.4,5,.4),e.fx.spark(Z,J(Z,Q)+.4,Q+.1,.3,[.92,.86,.7],16),n.d.visible=!0,n.data.hideMe=!1,n.place(Z,Q-.12,.05),n.target.crouch=1,n.rig.lookPitch=.4,await e.wait(.6),n.target.crouch=0,n.rig.lookPitch=0,n.target.shake=.9,await e.wait(.6),n.target.shake=0,n.target.jaw=.8,e.audio.play(`chirp1`,{vol:.8}),await e.wait(.45),n.target.jaw=0,t.target.eat=1,t.target.lower=.6,await e.wait(.35),r.s=1,n.wantYaw=3,n.rig.lookPitch=-.6,e.audio.play(`growl`,{vol:.3,rate:.7}),await e.wait(1.2),n.target.jaw=.6,e.audio.play(`chirp2`,{vol:.6}),await e.wait(.3),n.target.jaw=0,await e.wait(.7),t.brain=null,t.target.eat=0,t.target.lower=0,t.wantYaw=2,await e.wait(.3),n.rig.lookYaw=n.rig.lookPitch=0,n.wantYaw=1.7,t.roar(2.6,`roar_mom`,.9),e.addShake(.6),await e.wait(2.1),t.brain=S4(Z+52,Q-26,t.walk*1.35),e.cineT=0;let l=e.cam.position.clone();e.cine=(e,t,n)=>{let r=W(0,1.9,e),i=J(Z,Q);return t.set(U(l.x,Z-Math.sin(1.7)*2.1,r),U(l.y,i+.8,r),U(l.z,Q-Math.cos(1.7)*2.1,r)),n.set(U(Z,Z+2,r),i+U(.5,.42,r),U(Q,Q-.2,r)),U(46,60,r)},await e.wait(2.2),e.cy=1.7,e.snapCam(),e.cine=null,e.hud.cine(!1),n.ghost=!1,n.data.auto=!1,e.lock=!1,X.hatched=!0,g3(),await this.trek(t)},async e=>{let t=this.g,n=this.setup(e,`baby`,b3-18,x3+10,1.95,.1,`dawn`),r=t.spawn(`edmonto`,1,b3+6,x3+2,2.2);r.brain=function(e,t,n){let r=.4,i=0,a=2,o=0;return(s,c)=>{let l=s.g,u=l.player;o-=c;let d=Math.hypot(u.x-e,u.z-t)<15,f=l.hidden||!d?0:w4(s,l,13,.85);if(s.state===`stomp`){s.stop(),s.wantYaw=s.to(u);let e=s.t/1.15;if(s.target.pitch=e<.75?-.26*Math.sin(Math.min(1,e/.6)*1.57):.05,s.danger&&s.danger.left<=0&&!s.data.did){s.data.did=!0;let e=s.danger;l.audio.play(`thud`,{x:e.x,z:e.z,vol:1,rate:.75}),l.addShake(.75,e.x,e.z),l.fx.dust(e.x,e.z,1.3,10,.6),e.has(u.x,u.z,.05)&&l.hurt(.34,e,3.4)}s.t>1.6&&(s.target.pitch=0,s.threat(null),i=.3,o=1.6,Y(s,`idle`))}else{if(i=H(i+(f>0?f*c*.95:-c*.35),0,1),a-=c,i>.3&&f>0)s.stop(),s.face(u),s.target.eat=.35,s.rig.lookYaw=0;else if(a>0)s.stop(),s.target.eat=.1,s.rig.lookYaw=Math.sin(s.t*.9)*.9;else{let i=r+.35,o=e+Math.cos(i)*n,c=t+Math.sin(i)*n;s.target.eat=0,s.rig.lookYaw=0,s.go(o,c,s.walk*.8),Math.hypot(o-s.x,c-s.z)<3&&(r=i,Math.random()<.3&&(a=2.2+Math.random()*2,s.t=0))}i>=1&&o<=0&&(Y(s,`stomp`),s.data.did=!1,l.audio.play(`honk`,{x:s.x,z:s.z,vol:.9,rate:.85,ref:20}),s.threat(new a2(l.scene,`circle`,u.x,u.z,0,1.25,Math.PI,1)))}i>=T4.v&&(T4.v=i,T4.src=s)}}(b3,x3,6.4);let i=[];for(let e=0;e<7;e++){let n=e/7*h_+.3,r=e%2?.95:.55;i.push(t.props.egg(b3+Math.cos(n)*r,x3+Math.sin(n)*r,.15,.6))}let a=Math.atan2(b3-n.x,x3-n.z),o=Math.hypot(b3-n.x,x3-n.z);o>15&&i.push(t.props.egg(n.x+Math.sin(a)*10,n.z+Math.cos(a)*10,.17,.6));let s=o>15?i[7]:null,c=t.time;this.eggObjs.push(...i.map(e=>e.m));let l=0;t.hud.pips(0,3,`egg`),this.goal(`偷蛋`,{x:b3,z:x3,near:3.2,h:.8}),this.watch();let u=!1;try{let e=t.time;for(;l<3;){await this.frame();let r=t.time-e;e=t.time;let a=i.filter(e=>!e.eaten).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z))[0],o=a===s?1.3:.75,d=a.x-n.x,f=a.z-n.z;t.objective&&(t.objective.x=a===s?a.x:b3,t.objective.z=a===s?a.z:x3,t.objective.near=a===s?2.4:3.2),a===s&&t.time-c<14&&(n.sp>.2||t.idle>.6)&&(t.cy+=G(Math.atan2(d,f)-t.cy)*(1-Math.exp(-r*1.6))),a===s&&t.time-c>5&&this.roll(a,r);let p=Math.hypot(d,f)<o;p&&!u&&(u=!0,t.hud.gesture(`tap`,`on-act`)),t.eatable=p?{x:a.x,z:a.z,r:o,fn:()=>{a.eaten=!0,t.hud.gesture(null),t.audio.play(`crack`,{vol:.8,rate:1.2}),t.later(.3,()=>{let e=t.props.egg(a.x,a.z,.15,.7,!0);a.m.removeFromParent(),this.eggObjs.push(e.m),t.fx.spark(a.x,J(a.x,a.z)+.2,a.z,.16,[.9,.75,.45],6)}),l++,t.addGrow(.22),t.hud.pips(l,3,`egg`)}}:null}}finally{t.eatable=null}t.audio.play(`win`,{vol:.6}),r.brain=null,r.target.eat=.6,await t.wait(.6),r.brain=x4(b3,x3,7)},async e=>{let t=this.g,n=this.setup(e,`baby`,b3+2,x3-3,1.7,.76,`dawn`);this.goal(`回媽媽身邊`,{x:S3,z:C3,near:6,h:2.4});let r=t.spawn(`rex`,1,S3+2,C3,-1.3);r.name=`mom`,r.brain=e=>{e.stop(),e.target.eat=.3+.2*Math.sin(e.t*.4),e.rig.lookYaw=Math.sin(e.t*.5)*.7};let i=(e,t)=>[U(b3,S3,e)+t*.1,U(x3,C3,e)+t],a=t.spawn(`raptor`,.25,...i(.27,6),2),o=t.spawn(`raptor`,.23,...i(.52,-7),0),s=t.spawn(`raptor`,.24,...i(.72,8),3);a.brain=E4([i(.27,8),i(.24,-7),i(.38,-2)]),o.brain=E4([i(.5,-8),i(.56,7),i(.45,6)]),s.brain=E4([i(.72,9),i(.7,-5),i(.78,-9),i(.8,3)]),this.watch(),await this.teach(`skill`,()=>t.skillCd>0||t.idle<.01&&Math.hypot(n.x-b3,n.z-x3)>14),await t.until(()=>this.near(S3,C3,7.5)),t.objective=null,t.hud.objective(``),t.hud.eye(0),t.hud.hid(!1),t.lock=!0,t.invuln=99,t.hud.cine(!0),r.brain=e=>{e.stop(),e.face(n)},r.target.eat=0;let c=[a,o,s].sort((e,t)=>e.dist(n)-t.dist(n))[0],l=Math.atan2(n.x-r.x,n.z-r.z);for(let[e,t]of[c,a===c?o:a].entries())t.place(n.x+Math.sin(l+.35-e*.7)*6.2,n.z+Math.cos(l+.35-e*.7)*6.2,l+Math.PI),t.brain=S4(n.x+Math.sin(l+.4-e*.8)*2.7,n.z+Math.cos(l+.4-e*.8)*2.7,1.9);T4.v=0,t.tick=null,t.audio.play(`screech`,{vol:.7});let u=n.x,d=n.z;t.cineT=0,t.cine=(e,t,n)=>{let i=W(.3,3,e),a=l+1.25,o=U(2.6,7.4,i);return t.set(u+Math.sin(a)*o,J(u,d)+U(.5,.9,i),d+Math.cos(a)*o),n.set(U(u,r.x,.3*i),J(u,d)+U(.4,2.3,i),U(d,r.z,.3*i)),58},n.wantYaw=l,await t.wait(2),r.go(n.x,n.z,r.walk*.4),await t.wait(.5),r.roar(3,`roar_mom`,1),r.brain=e=>{e.stop(),e.face(c)},t.addShake(.95),t.roarWave(r,0),await t.wait(.5);for(let e of[a,o,s])e.brain=e=>{let t=Math.atan2(e.x-u,e.z-d);e.go(e.x+Math.sin(t)*9,e.z+Math.cos(t)*9,5.5)};t.audio.play(`screech`,{vol:.9,rate:1.2}),await t.wait(2.4),r.brain=null,r.stop(),r.target.lower=.8,r.target.eat=.62,n.wantYaw=n.to(r),n.target.jaw=.8,t.audio.play(`chirp1`,{vol:.9}),await t.wait(1.8),n.target.jaw=0,await this.grow(`少年`,`pounce`)},async e=>{let t=this.g,n=this.setup(!1,`juv`,63,51,.05,0,`day`);this.say(`現在，換你追牠了。`);let r=[[-.35,9.5],[.5,17],[-.75,22],[.05,27]].map(([e,r],i)=>{let a=t.spawn(`raptor`,.27-i*.012,n.x+Math.sin(n.yaw+e)*r,n.z+Math.cos(n.yaw+e)*r,n.yaw+1.2+i*2);return a.brain=n3(65,75,22),a.data.prey=!0,a.solid=!1,a}),i=r[0],a=0,o=e=>{e<=a||(a=e,t.addGrow(.15),t.hud.pips(a,3),a<3&&t.audio.play(`screech`,{x:i.x,z:i.z,vol:.9,rate:1.25}))};i.brain=function(e){let t=e3({hx:e.hx,hz:e.hz,R:e.R,k:1.06,snd:`screech`,rate:1.15,tire:1e9}),n=e3({hx:e.hx,hz:e.hz,R:e.R,k:1,snd:`screech`,rate:1.15,tire:5}),r=e3({hx:e.hx,hz:e.hz,R:e.R,k:()=>U(1.04,.42,W(5.8,8.8,d))*(d>12?.55:1),snd:`screech`,rate:1.15,tire:1e9}),i=0,a=0,o=0,s=null,c=1,l=0,u=0,d=0;return(f,p)=>{let m=f.g,h=m.player,g=f.dist(h);if(f.data.trick||(f.data.trick=!0,f.onBite=()=>{if(f.dead||f.leap||m.time<(f.data.safe??0))return null;if(i===2&&d>6.5)return e.onCaught(),`crit`;f.data.safe=m.time+2.4,a=.95,i===2&&(d=Math.max(d,4.4));let t=Math.sin(h.to(f)-h.yaw)>=0?1:-1;return o=h.yaw+t*1.75,f.data.fluff=14,i===0&&(i=1,d=0,s=null,e.onTrick(1)),`hit`}),!m.playing||m.lock)return;let _=f.data.fluff??0;if(_>0&&(f.data.fluff=_-1,m.fx.p(f.x,J(f.x,f.z)+f.S*3.2,f.z,{vx:(Math.random()-.5)*2.4,vz:(Math.random()-.5)*2.4,vy:1+Math.random()*1.6,s:.07+Math.random()*.06,gs:0,life:1.8,a:.95,c:_%3?[.32,.17,.08]:[.62,.55,.45],g:1.7})),a>0)a-=p,f.target.jaw=+(a>.55),f.wantYaw=o,f.yaw+=H(G(o-f.yaw),-p*11,p*11),f.wantSp=h.run*1.25,f.sp=Math.max(f.sp,h.run*.9),Math.random()<p*22&&m.fx.dust(f.x,f.z,f.S*2.6,2,.5);else{if(i===0)return n(f,p);if(d+=p*(i===2&&g>12?2:1),i===1&&!u&&d>10&&(i=2,d=0,e.onTrick(2)),i===1){if(!s&&d<2.6)return t(f,p);if(!s){let t=1e9;for(let n of e.logs){let e=Math.hypot(n.x-f.x,n.z-f.z),r=Math.abs(e-19)*.8+Math.abs(G(Math.atan2(n.x-h.x,n.z-h.z)-m.cy))*9;r<t&&(t=r,s=n)}let n=s;c=(f.x-n.x)*Math.cos(n.yaw)-(f.z-n.z)*Math.sin(n.yaw)>=0?1:-1}let n=s,r=Math.cos(n.yaw),a=-Math.sin(n.yaw),o=(f.x-n.x)*r+(f.z-n.z)*a,_=(f.x-n.x)*Math.sin(n.yaw)+(f.z-n.z)*Math.cos(n.yaw);if(!u){let e=n.x+r*c*3.1,t=n.z+a*c*3.1;if(Math.hypot(f.x-e,f.z-t)<1.4||o*c<2.6&&o*c>1&&Math.abs(_)<n.len*.4){if(g>11&&l<4){l+=p,f.stop(),f.wantYaw=Math.atan2(-r*c,-a*c),f.rig.lookYaw=H(G(f.to(h)-f.yaw),-1.2,1.2),l%2<p&&m.audio.play(`screech`,{x:f.x,z:f.z,vol:.9,ref:18,rate:1.15});return}f.rig.lookYaw=0,u=m.time,f.yaw=f.wantYaw=Math.atan2(-r*c,-a*c),f.jumpTo(f.x-r*c*(o*c+3),f.z-a*c*(o*c+3),.62,1.75),f.data.safe=m.time+1.4,m.audio.play(`screech`,{x:f.x,z:f.z,vol:.9,rate:1.3}),m.fx.dust(f.x,f.z,f.S*3,6);return}f.go(e,t,h.run*(g<8?1.15:.98));return}f.go(f.x-r*c*6,f.z-a*c*6,h.run*.75),(((h.x-n.x)*r+(h.z-n.z)*a)*c<-.6||g<6||m.time-u>3.5)&&(i=2,d=0,e.onTrick(2))}else r(f,p)}}}({hx:65,hz:75,R:26,logs:t.props.logs.filter(e=>Math.hypot(e.x-65,e.z-75)<22),onTrick:o,onCaught:()=>{i.dead=!0,i.brain=null,i.stop(),i.target.fall=1,o(3),t.onCatch?.(i),t.audio.play(`screech`,{x:i.x,z:i.z,vol:.5,rate:.8})}}),i.state=`wait`,i.t=0;for(let[e,i]of r.slice(1).entries()){let r=n.yaw+[.95,-1.05,.5][e],a=.9+e*.25;i.brain=(e,i)=>{(a-=i)>0?e.face(n):(e.go(e.x+Math.sin(r)*8,e.z+Math.cos(r)*8,n.run*1.25),e.dist(n)>52&&t.remove(e))}}t.hud.pips(0,3),this.goal(`追迅猛龍`,{x:0,z:0,near:9,h:1.3,a:i}),t.tick=e=>{i.dead||t.aim(i,e,2.1)},this.at(()=>t.ctx===`pounce`,()=>{t.hud.gesture(`tap`,`on-act`),t.slow(.3,.9),this.at(()=>!!n.leap||a>0||t.stats.bites>0,()=>t.hud.gesture(null)),t.later(4,()=>t.hud.gesture(null))}),await t.until(()=>a>=3),t.audio.play(`win`,{vol:.7}),t.tick=null,t.objective=null,await t.wait(.9)},async e=>{let t=this.g,n=this.setup(e,`juv`,w3-34,T3-38,.7,.45,`day`),r=w3,i=T3,a=[];for(let e=0;e<7;e++){let n=e*.9+.4,o=9+e%3*7,s=t.spawn(`edmonto`,[1.05,.98,.9,1,.7,.62,.95][e],r+Math.cos(n)*o,i+Math.sin(n)*o,n*2);s.data.o=e%4*4-6,s.brain=r3(r,i,34,s.x,s.z,1),a.push(s)}let o=Math.atan2(r-n.x,i-n.z),s=G(o-t.cy),c=e&&Math.abs(s)<1.15?t.cy+(s<0?-1.15:1.15):o,l=e?19:17,[u,d]=this.clear(n.x+Math.sin(c)*l,n.z+Math.cos(c)*l,c,`juv`),f=t.spawn(`edmonto`,.78,u,d,c+.5,{tint:[1.18,.98,.76]});f.max=f.hp=10,f.data.kicks=!0,f.data.deaf=!0,f.data.o=-9;let p=r3(r,i,34,u,d,.69),m=x4(u,d,3),h=t.time,g=0;f.brain=(e,r)=>{if(!e.data.deaf)return p(e,r);let i=e.dist(n);if(e.gap(n.x,n.z)<n.S*1.6){let n=g;if(g+=r,n<.9&&g>=.9&&t.hud.gesture(`tap`,`on-act`),g>3.2){t.hud.gesture(null),e.data.deaf=!1,e.data.alarm=!0;return}}t.time-h>4&&i>7?(e.target.eat=.5,e.go(n.x,n.z,e.walk*1.1)):m(e,r),i>4&&(n.sp>.3||t.idle>.6)&&(t.cy+=G(n.to(e)-t.cy)*(1-Math.exp(-r*1.5)))},f.solid=!0;let _=t.spawn(`trike`,1,r+16,i+14,3);_.brain=i3({hp:99,dmg:.25,R:22,guard:{x:r+12,z:i+12,r:30},every:4.5});let v=`落單的鴨嘴龍`,y=!1;f.onBite=e=>{if(f.dead)return null;let r=!!n.data.pt;return n.data.pt=null,f.hp-=r?2:1,t.hud.boss(v,f.hp/f.max),t.audio.play(`honk`,{x:f.x,z:f.z,vol:.8,rate:.9}),f.data.deaf&&(f.data.deaf=!1,t.hud.gesture(null)),f.state===`idle`&&(f.data.alarm=!0),f.hp<=0&&(f.dead=!0,y=!0,f.brain=null,f.stop(),f.threat(null),f.target.pitch=0,f.target.fall=1),r?`crit`:`hit`},this.goal(`第一次狩獵`,{x:0,z:0,near:8,h:4.6,a:f}),this.at(()=>f.dist(n)<26,()=>t.hud.boss(v,f.hp/f.max)),this.dodgeLesson(),await t.until(()=>y),t.hud.boss(null),t.slow(.25,.9),t.addShake(.5),t.audio.play(`thud`,{vol:1,rate:.6}),t.fx.dust(f.x,f.z,3,12,.6),t.audio.play(`win`);for(let e of a)e.data.alarm=!0;_.brain=x4(r+30,i+26,8),_.threat(null),_.solid=!0,t.hud.pop(`claw`,`good`);let b=0;this.goal(``,{x:f.x,z:f.z,near:5,h:2.5}),t.eatable={x:f.x,z:f.z,r:2.6,fn:()=>{b++,t.addGrow(.2),t.hp=Math.min(1,t.hp+.4)}},await t.until(()=>b>=3),t.eatable=null,await t.wait(.9),await this.grow(`成年`,`roar`)},async e=>{let t=this.g,n=this.setup(!1,`adult`,Z+52,Q-4,-1.45,0,`day`);this.eggs(),this.say(`這片森林，變小了。`,4.5);let r=[],i=0;((e,n)=>{for(let a=0;a<e;a++){let o=n+a/e*h_,s=t.spawn(`raptor`,.25+a%3*.015,Z+Math.cos(o)*4.5,Q+Math.sin(o)*4.5,o);s.solid=!1,s.data.dir=a%2?1:-1,s.brain=s3({cx:Z,cz:Q,away:()=>i++}),r.push(s)}})(5,0),this.goal(`回巢`,{x:Z,z:Q,near:9,h:3}),n.data.skillGlow=!0,t.skillMax=7,await t.until(()=>this.near(Z,Q,23)),this.goal(``,{x:Z,z:Q,near:12,h:3}),this.teach(`skill`,()=>t.skillCd>0||i>=5).catch(()=>{}),await t.until(()=>i>=5),t.addGrow(.12),await t.wait(1.6);for(let e=0;e<4;e++){let n=2.2+e*.5,r=t.spawn(`raptor`,.27,Z+Math.cos(n)*34,Q+Math.sin(n)*34,n+3);r.solid=!1,r.data.dir=e%2?1:-1,r.brain=s3({cx:Z,cz:Q,away:()=>i++})}t.audio.play(`screech`,{vol:.8}),await t.until(()=>i>=9),n.data.skillGlow=!1,t.skillMax=9,t.audio.play(`win`,{vol:.7}),t.objective=null,t.hud.objective(``),await t.wait(2.6),await this.cut()},async e=>{let t=this.g,n=this.setup(!1,`adult`,w3-44,T3-30,.95,.2,`day`),r=t.spawn(`trike`,1.12,w3,T3,-2.2),i=!1;[[24,16],[32,6],[28,28]].map(([e,n],r)=>{let i=t.spawn(`trike`,[1,.92,.55][r],w3+e,T3+n,r*2+1);return i.brain=x4(i.x,i.z,6),i}),[[-6,46],[4,52],[-16,56]].map(([e,n])=>{let r=t.spawn(`edmonto`,.95,w3+e,T3+n,e);return r.brain=r3(w3,T3+30,40,r.x,r.z),r}),r.brain=i3({hp:9,dmg:.24,R:28,every:1.4,onHp:e=>t.hud.boss(`三角龍首領`,e),onDown:()=>{i=!0}}),this.goal(`三角龍`,{x:0,z:0,near:14,h:5,a:r}),await t.until(()=>r.dist(n)<33),t.focus=r,t.hud.boss(`三角龍首領`,1),this.dodgeLesson(),await t.until(()=>i),await this.yields(r,`bellow`),t.addGrow(.25),await t.wait(2.8),await this.cut()},async e=>{let t=this.g,n=this.setup(!1,`adult`,t6-7,n6-42,.165,.5,`dusk`),r=t.spawn(`anky`,1.2,t6,n6,.6),i=!1;r.brain=a3({hp:12,dmg:.28,onHp:e=>t.hud.boss(`甲龍`,e),onDown:()=>{i=!0}}),this.goal(`甲龍`,{x:0,z:0,near:13,h:3.4,a:r});for(let e=0;e<4;e++){let n=this.snack(`edmonto`,.62+e%3*.08,t6-26-e*6,n6-27+e%2*4-e,1.5,S4(t6+130,n6-10+e*8,6.2+e%2*.5,e=>t.later(0,()=>t.remove(e))));n.sp=5}let a=Math.sin(t.cy),o=Math.cos(t.cy),s=this.snack(`edmonto`,.46,n.x+a*2-o*12,n.z+o*2+a*12,t.cy+.5,e3({hx:(n.x+t6)/2,hz:(n.z+n6)/2,R:34,k:.85,snd:`honk`,side:-.6,ahead:6,rate:1.4,tire:4}));s.sp=5,t.later(.5,()=>t.audio.play(`honk`,{x:s.x,z:s.z,vol:.9,ref:18,rate:1.4})),await t.until(()=>r.dist(n)<26),s.dead||(s.brain=S4(t6+120,n6-60,s.run,e=>t.later(0,()=>t.remove(e)))),t.focus=r,t.hud.boss(`甲龍`,1),await t.until(()=>i),await this.yields(r,`bellow`),t.addGrow(.25),await t.wait(1.4),await this.cut()},async e=>{let t=this.g,n=this.setup(!1,`adult`,E3+58,e6+20,-1.9,.75,`dusk`),r=t.spawn(`rex`,1.05,E3-6,e6-4,1.2,{tint:[.8,.74,.7],mark:[.6,.08,.05]});r.name=`rival`;let i=!1,a=!1,o=`老暴龍`;r.brain=e=>{e.stop(),e.rig.lookYaw=Math.sin(e.t*.5)*.5},this.goal(`老霸主`,{x:0,z:0,near:16,h:6.5,a:r});let s=Math.sin(t.cy),c=Math.cos(t.cy),l=(e,t)=>[n.x+s*e+c*t,n.z+c*e-s*t],u=[];[[34,-6,0],[40,7,0],[46,-10,1],[38,12,1],[52,4.5,0],[44,-15,0],[50,10,1],[58,-7,0]].forEach(([e,n,r],i)=>{let[a,o]=l(e,n),[s,c]=l(-90,n*1.5);u.push(this.snack(r?`raptor`:`edmonto`,r?.3:.58+i%3*.1,a,o,t.cy+Math.PI,e=>{e.t>i*.12&&e.go(s,c,e.run*(.9+i%3*.08))}))}),t.later(.4,()=>{t.volcano.burst(1),t.audio.play(`boom`,{vol:.9,rate:.9}),t.addShake(.8),y1(`heavy`),t.audio.play(`honk`,{vol:.7,rate:1.1})}),t.later(.9,()=>{let[e,n]=l(40,13),[r,i]=l(6,-3.5);t.fx.rift(e,n,r,i,1.7,1.6),t.audio.play(`treefall`,{vol:.9,rate:.7}),t.addShake(.5)}),t.later(1.7,()=>t.audio.play(`screech`,{vol:.6,rate:1.1}));let d=5.2,f=0;t.tick=e=>{if((d-=e)>0)return;d=U(3.4,6.8,H((r.dist(n)-38)/34));let i=f++,a=(e,r)=>[n.x+Math.sin(t.cy)*e+Math.cos(t.cy)*r,n.z+Math.cos(t.cy)*e-Math.sin(t.cy)*r];t.volcano.burst(1),t.audio.play(`boom`,{vol:.8,rate:.85+Math.random()*.25}),t.addShake(.5),y1(`medium`);for(let e=0;e<2;e++)t.later(.35+e*.5,()=>{let[r,o]=a(15+e*7+Math.random()*4,(e^i&1?1:-1)*(5+Math.random()*5));t.lock||J(r,o)<.25||t.fx.bomb(r,o,3.4,1.5,()=>{t.audio.play(`bomb`,{x:r,z:o,vol:1,ref:24}),t.addShake(.4,r,o),Math.hypot(n.x-r,n.z-o)<3.4+n.r*.5&&t.hurt(.08,{x:r,z:o},6)})});if(i&1){let[e,n]=a(30,i&2?14:-14),[r,o]=a(9,i&2?-6:6);J(e,n)>.3&&J(r,o)>.3&&(t.fx.rift(e,n,r,o,1.4,1.4),t.audio.play(`treefall`,{vol:.8,rate:.75}))}else for(let e=0;e<2;e++){let[n,r]=a(34+e*5,e?9:-8),[i,o]=a(-80,e?3:-3);J(n,r)>.2&&u.push(this.snack(e?`raptor`:`edmonto`,e?.3:.6,n,r,t.cy+Math.PI,e=>e.go(i,o,e.run*.95)))}},await t.until(()=>r.dist(n)<36),t.tick=null;for(let e of u)t.actors.includes(e)&&t.remove(e);t.lock=!0,n.stop(),t.hud.cine(!0),t.objective=null,t.hud.objective(``);let p=n.to(r);n.wantYaw=p,r.wantYaw=p+Math.PI,r.brain=null,r.stop();let m=(n.x+r.x)/2,h=(n.z+r.z)/2;t.cineT=0,t.cine=(e,t,n)=>{let i=p+1.25-e*.06;return e<3.1?(t.set(r.x+Math.sin(p+Math.PI-.45)*14,J(r.x,r.z)+1.9+e*.15,r.z+Math.cos(p+Math.PI-.45)*14),n.set(r.x,J(r.x,r.z)+3.9,r.z),50):(t.set(m+Math.sin(i)*25,J(m,h)+2.6,h+Math.cos(i)*25),n.set(m,J(m,h)+3.6,h),48)},t.audio.loop(`music`,null,0,1),await t.wait(.7),r.roar(2.6,`roar_rival`,1),t.addShake(.7),await t.wait(2.7),n.roar(2.2,`roar`,1),t.addShake(.6),await t.wait(2.3),t.cine=null,t.snapCam(),t.cy=p,t.snapCam(),t.hud.cine(!1),t.lock=!1,t.audio.loop(`music`,`m_boss`,.6,.6),t.hud.boss(o,1),t.focus=r,r.state=`stalk`,r.t=0,r.brain=o3({hp:21,onHp:e=>t.hud.boss(o,e),onDown:()=>{i=!0},onRoarOff:()=>{t.skillCd=0,n.data.skillGlow=!0,t.hud.gesture(`tap`,`on-skill`),t.later(3.2,()=>{t.hud.gesture(null),n.data.skillGlow=!1}),a||(a=!0,this.erupt())}});let g=3;this.goal(``,null),t.tick=e=>{if(t.skillCd>0&&t.hud.gesture(null),a&&!i&&(g-=e)<=0){g=4.4+Math.random()*1.8;let e=n.x+Math.sin(n.yaw)*n.sp*.9+(Math.random()-.5)*7,r=n.z+Math.cos(n.yaw)*n.sp*.9+(Math.random()-.5)*7;t.fx.bomb(e,r,3.6,1.7,()=>{t.audio.play(`bomb`,{x:e,z:r,vol:1,ref:24}),t.addShake(.45,e,r),Math.hypot(n.x-e,n.z-r)<3.6+n.r*.5&&t.hurt(.14,{x:e,z:r},6)})}},await t.until(()=>i),t.tick=null,t.fx.clear(),n.data.skillGlow=!1,t.hud.gesture(null),await this.yields(r,`growl`)},async e=>{let t=this.g,n=this.setup(!1,`adult`,Z+11,Q+8,-2.2,1,e?`dawn`:`day`);this.eggs(!0),e&&t.sky.set(`dawn`),t.audio.loop(`music`,`m_dawn`,.6);let r=[0,1].map(e=>{let n=t.spawn(`baby`,.1+e*.008,Z+1.2-e*.8,Q+.9+e*.6,.8);return n.solid=!1,n});if(e){X.done=!0,(!X.best||this.elapsed<X.best)&&(X.best=Math.round(this.elapsed)),g3(),t.lock=!0,t.hud.cine(!0),t.hud.show(!1),n.place(Z+4.9,Q-2.6,-1.18),r.forEach((e,t)=>e.place(Z-.4+t*1.5,Q+2.15-t*.35,0)),n.target.lower=1,n.target.eat=.55,r.forEach((e,t)=>{e.brain=e=>{e.stop(),e.wantYaw=e.to(n)+(t?.3:-.2),e.rig.lookPitch=-.4,e.target.jaw=Math.max(0,Math.sin(e.t*2+t*2))**4*.9}}),t.cineT=0,t.cine=(e,t,n)=>{let r=.22+e*.012,i=6.6-Math.min(1.4,e*.1);return t.set(Z+Math.sin(r)*i,J(Z,Q)+.75,Q+Math.cos(r)*i),n.set(Z+.7,J(Z,Q)+1.85,Q-1.2),52},t.later(1.2,()=>t.audio.play(`chirp1`,{vol:.7})),t.later(2.4,()=>t.audio.play(`chirp2`,{vol:.6})),await t.wait(1.2),this.say(`新的一窩，正在看著你。`,5),await t.wait(5.2),t.audio.play(`win`);let e=Math.floor(this.elapsed/60),i=Math.round(this.elapsed%60);t.hud.card(`<h2>霸主</h2><div class="st"><p><b>${e}:${String(i).padStart(2,`0`)}</b></p></div><div><button id="roam">回巢</button><button id="anew" class="b2" aria-label="從頭再來">${p2.again}</button></div>`);let a=``;document.getElementById(`roam`).onclick=()=>{a=`r`},document.getElementById(`anew`).onclick=()=>{a=`n`},await t.until(()=>!!a||t.input.keyAct()),t.hud.card(null),a===`n`&&(X.cp=0,g3(),this.elapsed=0,Object.assign(t.stats,{bites:0,perfect:0,trees:0,pushes:0,hits:0,roars:0}),t.later(.05,()=>{this.run(0)}),await t.until(()=>!1)),t.cine=null,t.hud.cine(!1),t.hud.show(!0),t.lock=!1,n.target.lower=0,n.target.eat=0,t.cy=-.6,t.snapCam()}e&&(t.sky.set(`day`,5),t.fx.mood(`day`)),r.forEach((e,n)=>{e.target.jaw=0,e.brain=function(e,t,n){return r=>{let i=e(),a=Math.sin(i.yaw),o=Math.cos(i.yaw),s=i.x-a*t+o*n,c=i.z-o*t-a*n,l=Math.hypot(s-r.x,c-r.z);l>r.r*2+.6?r.go(s,c,Math.min(6.8,r.walk+l*.7)):(r.stop(),r.rig.lookYaw=Math.sin(r.t*.7+n)*.7,r.rig.lookPitch=.4)}}(()=>t.player,5.5+n*1.2,n?1.6:-1.5)});for(let e=0;e<5;e++){let n=e*1.3,r=t.spawn(`edmonto`,.8+e%3*.12,w3+Math.cos(n)*18,T3+Math.sin(n)*18,n);r.brain=r3(w3,T3,36,r.x,r.z)}for(let e=0;e<4;e++){let n=t.spawn(`raptor`,.26,b3+e*2,x3-6,e);n.solid=!1,n.brain=n3(b3,x3,45)}for(let e=0;;e++)await this.intruder(e)}];async intruder(e){let t=this.g,n=t.player,r=[`rex`,`trike`,`rex`,`anky`][e%4],i=e?46:24,a=Math.hypot(n.x-Z,n.z-Q)>38,o=(e&&a?Math.atan2(Z-n.x,Q-n.z):t.cy)+(e?(Math.random()-.5)*(a?.8:1.6):0),s=Math.min(1.12,(r===`rex`?.86:1)+e*.03),c=n.x,l=n.z;for(let e=0;e<12;e++){let t=o+(e%2?1:-1)*Math.ceil(e/2)*.35,r=n.x+Math.sin(t)*i,a=n.z+Math.cos(t)*i;if(J(r,a)>.6&&Math.abs(J(r,a)-J(Z,Q))<4.5){[c,l]=[r,a];break}}let u=t.spawn(r,s,c,l,o+Math.PI,r===`rex`?{tint:[.92,.88,.82],mark:e%8?[.6,.08,.05]:[.66,.26,.04]}:{}),d=(r===`rex`?9:8)+Math.min(10,e),f=!1,p=r===`rex`?`闖入者`:r===`trike`?`三角龍`:`甲龍`,m={hp:d,dmg:.2,onHp:e=>t.hud.boss(p,e),onDown:()=>{f=!0}};r===`rex`?(u.roar(2.4,`roar_rival`,1),t.addShake(.45)):t.audio.play(`bellow`,{x:u.x,z:u.z,vol:1,rate:.8,ref:30}),this.goal(p,{x:0,z:0,near:14,h:6.2*s,a:u}),await t.wait(r===`rex`?2.2:.2),u.brain=r===`rex`?o3({...m,onRoarOff:()=>{t.skillCd=0,n.data.skillGlow=!0,t.hud.gesture(`tap`,`on-skill`),t.later(3.2,()=>{t.hud.gesture(null),n.data.skillGlow=!1})}}):r===`trike`?i3({...m,every:3}):a3(m),await t.until(()=>u.dist(n)<30),t.focus=u,t.hud.boss(p,1),r===`rex`&&(u.state=`stalk`,u.t=0),await t.until(()=>f),n.data.skillGlow=!1,t.hud.gesture(null),await this.yields(u,r===`rex`?`growl`:`bellow`),t.invuln=0,this.at(()=>u.dist(n)>70,()=>t.remove(u)),await t.wait(5)}async yields(e,t){let n=this.g;n.focus=e,n.hud.boss(null),n.audio.play(`win`,{vol:.8}),n.slow(.22,1.1),n.addShake(.6),n.invuln=99,n.hud.pop(`claw`,`good`),e.threat(null),e.stun=0,e.brain=null,e.stop(),e.target={fall:.32,lower:1,jaw:.4},e.solid=!1,await n.wait(1.5),n.audio.play(t,{x:e.x,z:e.z,vol:.7,rate:.7}),e.target={lower:.55};let r=n.player.to(e)+.3;e.brain=S4(e.x+Math.sin(r)*90,e.z+Math.cos(r)*90,e.walk*1.5),await n.wait(1.6),n.focus=null,n.objective=null,n.hud.objective(``)}snack(e,t,n,r,i,a){let o=this.g,s=o.spawn(e,t,n,r,i,e===`edmonto`?{tint:[1.18,.98,.76]}:{});return s.solid=!1,s.brain=a,s.onBite=()=>s.dead?null:(s.dead=!0,s.brain=null,s.stop(),s.target.fall=1,o.hp=Math.min(1,o.hp+.2),o.addGrow(.05),o.audio.play(e===`raptor`?`screech`:`honk`,{x:s.x,z:s.z,vol:.6,rate:1.2}),o.hud.pop(`claw`,`good`),o.later(6,()=>{o.actors.includes(s)&&o.remove(s)}),`crit`),s}erupt(){let e=this.g;e.sky.set(`erupt`,6),e.fx.mood(`erupt`),e.audio.play(`boom`,{vol:1}),e.addShake(1),e.sky.flash=1,V.uWind.value.z=.85}async cut(){let e=this.g;e.lock=!0,e.hud.fade(1,.7),await e.wait(.85)}frame(){let e=this.g,t=0;return e.until(()=>t++>0)}at(e,t){return this.g.until(e).then(t).catch(e=>{if(!(e instanceof d4))throw e})}clear(e,t,n,r){if(r===`baby`)return[e,t];let i=f4[r].cam.d,a=(e,t)=>{let a=0;for(let o of[-1.15,-.6,0,.5])this.g.plants.near(e+Math.sin(n)*i*o,t+Math.cos(n)*i*o,12,s=>{let c=Math.hypot(s.x-e-Math.sin(n)*i*o,s.z-t-Math.cos(n)*i*o),l=s.big||s.kind.name===`snag`;c<(l?7.5:3)*(r===`juv`?.7:1)&&(a+=l?2:1)});return a},o=[e,t],s=1e9;for(let n=0;n<60;n++){let r=n*2.4,i=Math.sqrt(n)*2.2,c=e+Math.cos(r)*i,l=t+Math.sin(r)*i,u=a(c,l)+i*.05;u<s&&(s=u,o=[c,l])}return o}cover(e,t){let n=this.g.props,r=this.g.cam.position,i=this.g.cy,a={x:e,z:t},o=1e9;for(let s of this.g.plants.hides){let c=s.x-e,l=s.z-t,u=Math.hypot(c,l);if(u>26)continue;let d=u+(Math.abs(G(Math.atan2(s.x-r.x,s.z-r.z)-i))<.5&&Math.hypot(s.x-r.x,s.z-r.z)>2.6?0:9)+(u<2?3:0);if(d<o&&!n.logs.some(e=>Math.hypot(e.x-s.x,e.z-s.z)<e.len*.6+.8)&&!n.rocks.some(e=>Math.hypot(e.x-s.x,e.z-s.z)<e.r+.6)){let e=0;this.g.plants.near(s.x,s.z,1.6,()=>{e++}),e||(o=d,a={x:s.x,z:s.z})}}return o<1e9?a:this.fern(e,t,9)}fern(e,t,n){let r=this.g,i={x:e,z:t},a=-9;for(let o=0;o<240;o++){let s=o*2.4,c=n*1.6*Math.sqrt(o/240),l=e+Math.cos(s)*c,u=t+Math.sin(s)*c;if(r.props.logs.some(e=>Math.hypot(e.x-l,e.z-u)<e.len*.6+.8)||r.props.rocks.some(e=>Math.hypot(e.x-l,e.z-u)<e.r+.5))continue;let d=Math.min(r.plants.coverAt(l,u),.75)-c/n*.2;d>a&&(a=d,i={x:l,z:u})}return i}watch(){let e=this.g,t=0,n=0;e.tick=r=>{let i=T4.v,a=e.player;if(this.cp!==0&&(n-=r)<=0){if(n=.4,e.lock||!e.actors.some(e=>e.kind===`raptor`&&e.dist(a)<15))e.nook=null;else if(!e.nook?.in){let t=this.cover(a.x,a.z);Math.hypot(t.x-a.x,t.z-a.z)<13?e.nook={...t,pull:i>.12?3.2:1.6,grab:i>.12?9:0,hold:0,in:!1}:e.nook=null}}let o=e.actors.some(t=>t!==e.player&&t.name!==`mom`&&t.dist(e.player)<20);e.hud.eye(i),e.hud.hid(e.hidden&&o&&i<.9&&!e.lock),T4.v=0,t-=r,i>.3&&t<=0&&(t=U(1,.42,H(i)),e.audio.play(`heart`,{vol:.35+i*.45}))}}dodgeLesson(){let e=this.g;e.taughtDodge||this.at(()=>e.ctx===`dodge`,()=>{e.taughtDodge=!0,e.hud.gesture(`tap`,`on-act`),e.slow(.16,2.6),this.at(()=>!!e.player.leap||e.ctx!==`dodge`,()=>{e.hud.gesture(null),e.slow(1,.01)})})}},c6={meadow:{name:`草原`,c:[78,126],c2:[112,104],e:[6,126],goals:[`ambush`,`stalk`,`trike`,`duel`],sky:[`dawn`,`day`,`dusk`,`rain`,`mist`,`storm`],hide:[46,146],amb:`amb_forest`,view:[.9,26,7]},valley:{name:`河谷`,c:[16,-48],c2:[180,-12],e:[-34,26],goals:[`trike`,`duel`,`stalk`],sky:[`day`,`mist`,`rain`,`night`,`dawn`],hide:[8,-70],amb:`amb_forest`,view:[1.7,26,6]},coast:{name:`海岸`,c:[190,40],c2:[186,-30],e:[195,118],goals:[`fish`,`fish`,`ambush`,`duel`],sky:[`day`,`dusk`,`dawn`,`night`,`storm`],hide:[170,26],amb:`amb_sea`,view:[.7,30,8]},ridge:{name:`山脊隘口`,c:[8,-162],c2:[78,-128],e:[70,-122],goals:[`anky`,`ambush`,`duel`],sky:[`day`,`dusk`,`mist`,`rain`,`night`],hide:[-6,-186],amb:`amb_forest`,view:[2.6,26,7]},ash:{name:`火山灰原`,c:[-160,-42],c2:[-168,14],e:[-104,8],e2:[-108,64],goals:[`duel`,`trike`,`anky`],sky:[`dusk`,`erupt`,`storm`,`night`],hide:[-120,-44],amb:`amb_ash`,view:[.87,30,4]},nest:{name:`巢邊`,c:[q.nest[0],q.nest[1]],c2:[-106,50],e:[-88,48],goals:[`guard`],sky:[`night`,`night`,`storm`,`mist`],hide:[q.nest[0],q.nest[1]],amb:`amb_forest`,view:[.4,13,3]}},l6={ambush:{name:`帶孩子學伏擊`,par:260,relic:`feather`},stalk:{name:`潛行狩獵`,par:210,relic:`ribs`},duel:{name:`趕走入侵者`,par:220,relic:`tooth`},trike:{name:`挑戰三角龍`,par:230,relic:`horn`},anky:{name:`挑戰甲龍`,par:200,relic:`club`},fish:{name:`海邊捕魚`,par:240,relic:`shell`},guard:{name:`守住巢`,par:260,relic:`claw`}},u6={nohurt:`少受傷`,fast:`夠快`,amber:`琥珀`,fewroar:`少吼`,unseen:`不被發現`,push:`角力`,dodge:`閃避`,mosa:`滄龍`,eggs:`蛋全在`},d6=[[.6,.09,.05],[.66,.26,.04],[.42,.05,.16]],f6=e=>p2[{nohurt:`foot`,fast:`time`,amber:`amber`,fewroar:`roar`,unseen:`eye`,push:`push`,dodge:`dodge`,mosa:`fin`,eggs:`egg`}[e]],p6={ambush:`fewroar`,stalk:`unseen`,duel:`push`,trike:`dodge`,anky:`dodge`,fish:`mosa`,guard:`eggs`},m6=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0},h6=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`;function g6(e,t,n,r,i){let a=g_(e);for(let e=0;e<4;e++)a();let o=n??u4(a,[`meadow`,`coast`,`ridge`,`ash`,`valley`,`nest`,`coast`,`valley`,`ash`]),s=u4(a,c6[o].goals);if(r&&!n)for(let e=0;e<12&&(o===r.area||s===r.goal);e++)o=u4(a,Object.keys(c6)),s=u4(a,c6[o].goals);let c=u4(a,c6[o].sky.filter(e=>e!==r?.sky||o===`nest`)),l=o===`nest`?`duel`:u4(a,c6[o].goals.filter(e=>e!==s)),u=[`thieves`,`storm`,`stampede`,`king`],d=e=>(e!==`storm`||c!==`storm`)&&(e!==`king`||s!==`duel`&&l!==`duel`)&&(e!==`thieves`||s!==`guard`),f=u4(a,u.filter(d)),p=i?u.filter(d).sort((e,t)=>(i[e]??0)-(i[t]??0))[0]:f,m=u4(a,[`nohurt`,`fast`,`amber`].filter(e=>e!==`amber`||o!==`nest`));return{day:t,area:o,sky:c,goal:s,goal2:l,twist:p,chal:[p6[s],m],seed:e}}var _6=[],v6={},y6=new Date(2026,11,20);function b6(e=new Date){let t=Math.round((Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())-Date.UTC(2026,11,20))/864e5);if(t<0||t>9e3)return g6(m6(h6(e)),h6(e));for(;_6.length<=t;){let e=_6.length,t=h6(new Date(y6.getFullYear(),y6.getMonth(),y6.getDate()+e)),n=g6(m6(t),t,void 0,_6[e-1],v6);v6[n.twist]=e+1,_6.push(n)}return{..._6[t],chal:[..._6[t].chal]}}var x6=e=>({...g6(Math.random()*1e9|0,h6(),e),goal2:void 0,free:!0}),S6=e=>l6[e.goal].par+(e.goal2?l6[e.goal2].par:0)+60,C6={dawn:`day`,day:`dusk`,dusk:`night`},w6=(e,t,n,r)=>[e+Math.sin(n)*r,t+Math.cos(n)*r],T6=class{m;on=!1;spec;seg=0;onDone;t=0;kids=[];ally=null;s0={hits:0,roars:0,perfect:0,pushes:0};flag={amber:!1,unseen:!0,mosa:!1,eggs:!0,food:1};objs=[];lv=0;tk=0;constructor(e){this.m=e}get g(){return this.m.g}resume(){let e=X.h.cur;if(!e)return;this.t=e.t,this.flag={...e.f};let t=this.g.stats;this.s0={hits:t.hits-e.d[0],roars:t.roars-e.d[1],perfect:t.perfect-e.d[2],pushes:t.pushes-e.d[3]},this.start(e.s,e.seg)}keep(e){let t=this.g.stats,n=this.s0;X.h.cur={s:this.spec,seg:e,t:Math.round(this.t),f:{...this.flag},d:[t.hits-n.hits,t.roars-n.roars,t.perfect-n.perfect,t.pushes-n.pushes]},g3()}async start(e,t=0){let n=this.g,r=++this.tk;if(this.m.halt(),this.clearObjs(),this.on=!0,this.spec=e,this.lv=Math.min(4,Math.floor(X.h.n/4)),this.m.redo=()=>void this.start(this.spec,Math.min(this.seg,3)),!t){this.t=0,this.flag={amber:!1,unseen:!0,mosa:!1,eggs:!0,food:1};let e=n.stats;this.s0={hits:e.hits,roars:e.roars,perfect:e.perfect,pushes:e.pushes}}let i=[()=>this.track(),()=>this.main(e.goal,c6[e.area].c,c6[e.area].e),()=>this.main(e.goal2,c6[e.area].c2,c6[e.area].e2??c6[e.area].c),()=>this.home()];e.goal!==`guard`&&e.goal!==`fish`||t||(t=1),t===2&&!e.goal2&&(t=3);try{for(let n=t;n<4;n++)if((n!==2||e.goal2)&&(this.seg=n,n>0&&this.keep(n),await i[n](),r!==this.tk))return;await this.result()}catch(e){if(!(e instanceof d4))throw e}}stop(){this.tk++,this.on=!1,this.m.redo=null,this.g.hud.wind(null),this.clearObjs()}get sky(){let e=this.spec;return e.goal2&&this.seg>=2?C6[e.sky]??e.sky:e.sky}at=[0,0];hd=[0,0];clearObjs(){for(let e of this.objs)e.removeFromParent();this.objs=[]}put(e,t,n,r=0){return e.position.set(t,J(t,n)+r,n),this.g.scene.add(e),this.objs.push(e),e}setup(e,t,n,r){let i=this.g,a=this.spec,o=this.sky,s=this.m.setup(!1,`adult`,e,t,n,1,o);return i.weather.set(o===`rain`||o===`storm`?o:`clear`,!0),i.audio.loop(`music`,r,r===`m_boss`?.55:.5,1.5),i.audio.loop(`amb`,o===`night`?`amb_night`:c6[a.area].amb,.6),V.uWind.value.z=o===`storm`?.95:o===`erupt`?.8:o===`mist`?.2:.42,this.kids=[],this.ally=null,this.spawnKids(s),i.tick=null,i.hud.wind(null),s.data.skillGlow=!1,i.vista=a.area===`ash`?1:a.area===`coast`?.8:.4,a.area===`ash`&&(o!==`storm`&&i.fx.mood(`ash`),this.quake()),s}tune(e){this.g.audio.loop(`music`,e,e===`m_boss`?.55:.5,1.2)}spawnKids(e,t){let n=this.g,r=X.h.fam,i=y3(r.age);this.kids=r.names.map((r,a)=>{let[o,s]=t?.[a]??w6(e.x,e.z,e.yaw+Math.PI+(a?.5:-.5),6+a*2),c=n.spawn(i.f.kind,i.S*(a?.92:1),o,s,e.yaw,{tint:a?[1.08,.94,.8]:[.92,.98,1]});return c.name=r,c.solid=!1,c.data.kid=a,c.brain=c3(5+a*2.2,a?3.2:-3.2),c})}friend(e){let t=this.g,n=t.player,r=X.h.fam.grown.filter(e=>e.a===this.spec.area),i=r[(this.spec.seed>>>3)%Math.max(1,r.length)];if(!i||e===`fish`||e===`ambush`)return;let[a,o]=w6(n.x,n.z,n.yaw+2.2,24),s=t.spawn(`rex`,.88,a,o,n.yaw,{tint:[.96,.9,.78]});this.ally=s,s.name=i.n,s.solid=!1,s.data.kid=2,s.data.cd=9,s.brain=c3(11,6.5),t.later(3.4,()=>{this.ally===s&&t.actors.includes(s)&&(s.roar(1.8,`roar_rival`,.6),t.hud.toast(i.n,2,`good`))}),e===`guard`&&(s.brain=(e,r)=>{e.data.cd-=r;let[i,a]=q.nest,o=t.actors.filter(e=>e.kind===`raptor`&&!e.dead&&Math.hypot(e.x-i,e.z-a)<26).sort((t,n)=>t.dist(e)-n.dist(e))[0];if(!o||e.data.cd>0){let t=w6(i,a,n.to({x:i,z:a}),11);Math.hypot(t[0]-e.x,t[1]-e.z)>3?e.go(t[0],t[1],e.walk*1.5):e.stop()}else e.go(o.x,o.z,8),o.gap(e.x,e.z)<3.4&&(e.data.cd=5,e.strike(1),o.onBite?.(`side`,e),t.audio.play(`snap`,{x:e.x,z:e.z,vol:.7}))})}follow(){this.kids.forEach((e,t)=>{e.target={},e.brain=c3(5+t*2.2,t?3.2:-3.2)})}kidSay(e,t=`chirp1`){let n=this.kids[e%this.kids.length];if(!n)return;let r=y3(X.h.fam.age).i;this.g.audio.play(r===0?t:`growl_juv`,{x:n.x,z:n.z,vol:.8,ref:16,rate:r===0?1:r===1?1.5:1.15}),n.target.jaw=.8,this.g.later(.4,()=>{n.target.jaw=0})}assist(e,t){let n=y3(X.h.fam.age).i;if(e.dead)return;let r=this.g;for(let i of[...n<1?[]:this.kids,...this.ally?[this.ally]:[]]){let a=i.data;if(a.cd=(a.cd??5+a.kid*4)-t,a.go){if(i.go(e.x,e.z,9.4),a.go-=t,e.gap(i.x,i.z)<i.S*3.4+.6){if(a.go=0,a.cd=11-n*1.5+Math.random()*3,i.strike(1),i.brain=a.old,!e.danger&&e.state!==`charge`&&!r.latch&&!r.grap&&e.onBite){let t=e.onBite(`side`,i);(t===`hit`||t===`crit`)&&(e.hurtT=.2,r.audio.play(`snap`,{x:e.x,z:e.z,vol:.7,rate:1.4}))}}else a.go<=0&&(i.brain=a.old,a.cd=5)}else a.cd<=0&&i.dist(e)<40&&!r.grap&&(a.go=4,a.old=i.brain,i.brain=null,this.kidSay(a.kid))}}trail(e,t,n,r,i=1.5){let a=Math.atan2(n-e,r-t),o=Math.hypot(n-e,r-t),s=Math.min(26,Math.floor(o/2.6));for(let n=1;n<s;n++){let[r,c]=w6(e,t,a,n*o/s),l=n%2?.7:-.7;this.g.fx.print(r+Math.cos(a)*l,c-Math.sin(a)*l,a,i*1.35,4)}}async track(){let e=this.g,t=this.spec,n=c6[t.area],[r,i]=n.e,[a,o]=n.c,s=g_(t.seed+5),c=Math.atan2(a-r,o-i),l=Math.hypot(a-r,o-i),u=this.setup(r,i,c,t.sky===`night`?`m_night`:t.area===`coast`?`m_coast`:`m_dawn`),d=s()<.5?1:-1,f=(e,t)=>[r+Math.sin(c)*l*e+Math.cos(c)*t,i+Math.cos(c)*l*e-Math.sin(c)*t],p=[f(.32,d*9),f(.62,-d*7)];t.area!==`nest`&&this.amber(...f(.42,-d*27)),e.tick=e=>{this.t+=e},e.taughtDodge=!0,e.later(1.2,()=>this.kidSay(0)),e.later(2.1,()=>this.kidSay(1,`chirp2`));let m=[u.x,u.z],h={a:[u.x,u.z],b:p[0]};e.tick=t=>{if(this.t+=t,Math.random()<t*16){let t=Math.random(),n=U(h.a[0],h.b[0],t),r=U(h.a[1],h.b[1],t);Math.hypot(n-u.x,r-u.z)<46&&e.fx.p(n+(Math.random()-.5)*1.6,J(n,r)+.4,r+(Math.random()-.5)*1.6,{vx:Math.sin(c)*1.1,vz:Math.cos(c)*1.1,vy:.28,s:.5,gs:.55,life:2.2,a:.26,c:[1.25,.86,.42]})}};for(let[n,r]of p.entries())h.a=m,h.b=r,this.trail(m[0],m[1],r[0],r[1],t.goal===`duel`?1.9:1.4),n?e.objective={x:r[0],z:r[1],near:6}:this.m.goal(`追蹤`,{x:r[0],z:r[1],near:6}),await e.until(()=>this.m.near(r[0],r[1],8)),m=r,e.audio.play(`rustle`,{vol:.5}),n||this.kidSay(1)}quake(){let e=this.g,t=e.player,n=this.sky===`erupt`,r=[0,1,2,3].map(e=>{let[n,r]=w6(t.x,t.z,t.yaw+(e%2?.55:-.5)+e*.1,22+e*13);return[n,r]}),i=.9,a=0;(async()=>{for(;e.player===t;){let o=await this.dt();for(a+=o*11;a>1;){a--;let[n,r]=w6(t.x,t.z,e.cy+(Math.random()-.5)*1.7,5+Math.random()*30),i=J(n,r);i>.4&&e.fx.p(n,i+.1,r,{vx:.8,vz:.4,vy:1.6+Math.random()*2.6,s:.1+Math.random()*.1,gs:-.025,life:2.4,a:1,c:[4.2,1.35,.25]})}if(Math.random()<o*5){let t=r[Math.random()*4|0],n=J(t[0],t[1]);n>.4&&e.fx.p(t[0]+(Math.random()-.5)*2,n+.4,t[1]+(Math.random()-.5)*2,{vx:1.2,vz:.5,vy:3.2,s:1.4,gs:1.5,life:3.4,a:.3,c:[.3,.28,.28]})}if((i-=o)>0||e.cine)continue;i=(n?6.5:10)+Math.random()*4,e.volcano.burst(1),e.audio.play(`boom`,{vol:n?.85:.6,rate:.85+Math.random()*.25}),e.addShake(n?.42:.28);let s=e.focus?1:n?3:2;for(let n=0;n<s;n++)e.later(.7+n*.55+Math.random()*.3,()=>{if(e.player!==t||!this.on)return;let r=(n%2?1:-1)*(Math.random()<.5&&e.focus?-1:1);for(let n=0;n<6;n++){let[n,i]=w6(t.x,t.z,e.cy+r*(.22+Math.random()*.42),15+Math.random()*13);if(!(J(n,i)<.3||e.focus&&e.focus.gap(n,i)<6)){this.zap(n,i,`bomb`);return}}})}})().catch(e=>{if(!(e instanceof d4))throw e})}amber(e,t){let n=this.g,r=e,i=t;for(let n=0;n<30&&(J(r,i)<.4||this.crowd(r,i)>1);n++){let a=n*2.4,o=Math.sqrt(n)*3;r=e+Math.cos(a)*o,i=t+Math.sin(a)*o}let a=c4(`amber`,1.5);this.put(a,r,i,.35);let o=0,s=()=>{this.flag.amber||++o%14==0&&n.fx.p(r+(Math.random()-.5)*1.4,J(r,i)+.4,i+(Math.random()-.5)*1.4,{vy:.9,s:.22,gs:-.05,life:1.6,a:.9,c:[2.4,1.3,.35]})};(async()=>{for(;!this.flag.amber;)s(),this.m.near(r,i,3.4)&&(this.flag.amber=!0,a.removeFromParent(),X.h.amber++,g3(),n.audio.play(`win`,{vol:.6,rate:1.2}),n.hud.pop(`amber`,`good`),n.fx.spark(r,J(r,i)+.8,i,1,[2.2,1.2,.3],14)),await this.m.frame()})().catch(e=>{if(!(e instanceof d4))throw e})}crowd(e,t){let n=0;return this.g.plants.near(e,t,5,r=>{r.big&&Math.hypot(r.x-e,r.z-t)<5&&n++}),n}async main(e,t,n){let r=this.g,i=c6[this.spec.area],[a,o]=t,s=Math.atan2(a-n[0],o-n[1]),[c,l]=w6(a,o,s+Math.PI,e===`guard`?9:40);this.at=t,this.hd=[i.hide[0]-i.c[0]+a,i.hide[1]-i.c[1]+o],await this.m.cut(),this.setup(c,l,s,e===`stalk`||e===`ambush`?`m_hunt`:e===`fish`?`m_coast`:e===`guard`?`m_night`:`m_boss`),this.friend(e),await this[e](),r.tick=null,r.focus=null,r.hud.eye(0),r.hud.wind(null),r.hud.boss(null),r.objective=null,r.hud.objective(``),r.audio.play(`win`,{vol:.8}),r.lock=!1,await r.wait(1.6)}bring(e){let t=this.g;t.slow(.25,.9),t.addShake(.5),t.audio.play(`thud`,{vol:1,rate:.6}),t.fx.dust(e.x,e.z,3,12,.6),t.hud.pop(`claw`,`good`)}async ambush(){let e=this.g,[t,n]=this.at,[r,i]=this.hd,a=y3(X.h.fam.age),o=H(a.S*2.1,.36,.62);_3(`ornitho`);let s=Math.atan2(t-r,n-i),c=0,l=a=>{let[c,l]=w6(t,n,s+(a%5-2)*.35,8+a*5%17),u=e.spawn(`ornitho`,o*(.9+a%4*.06),c,l,a*1.7,{tint:a%2?[1.05,1,.95]:[.9,.95,1.02]});return u.solid=!1,u.brain=function(e){let t=x4(e.cx,e.cz,9),n=0,r=0,i=Math.random()*9;return(a,o)=>{let s=a.g,c=s.player,l=a.dist(c);if(n=Math.max(0,n-o),a.data.onRoar??=()=>{n=2.6,a.data.alarm=!0},a.state===`idle`){if(t(a,o),l<26&&c.sp>c.walk*1.05||l<15||a.data.alarm){a.data.alarm=!1,a.target.eat=0,a.target.jaw=0,Y(a,`flee`),s.audio.play(Math.random()<.5?`squawk1`:`squawk2`,{x:a.x,z:a.z,vol:.7,ref:14,rate:.9+Math.random()*.3});for(let e of s.actors)e.kind===`ornitho`&&e!==a&&!e.dead&&e.dist(a)<16&&e.state===`idle`&&(e.data.alarm=!0)}return}let u=Math.atan2(a.x-c.x,a.z-c.z),d=0,f=0,p=0;for(let e of s.actors)if(e.kind===`ornitho`&&e!==a&&!e.dead){let t=e.dist(a);t<24&&(d+=e.x,f+=e.z,p++),t<2.4&&(u+=Math.sign(G(e.to(a)-u))*.25)}if(p&&(u+=G(Math.atan2(d/p-a.x,f/p-a.z)-u)*(n>0?.12:.26)),e.tx!==void 0){let t=G(Math.atan2(e.tx-a.x,e.tz-a.z)-u);Math.abs(t)<2&&Math.hypot(e.tx-a.x,e.tz-a.z)>2.5&&(u+=t*.5)}let m=Math.hypot(a.x-e.cx,a.z-e.cz);m>e.R&&(u+=G(Math.atan2(e.cx-a.x,e.cz-a.z)-u)*H((m-e.R)/12)*.9),J(a.x+Math.sin(u)*6,a.z+Math.cos(u)*6)<.05&&(u+=Math.sin(i)>0?1.3:-1.3),u+=Math.sin(a.t*1.3+i)*.12;let h=n>0?a.run:l<13?a.run*.86:l<24?a.run*.62:l<34?a.run*.4:0;r=h?0:r+o,a.go(a.x+Math.sin(u)*9,a.z+Math.cos(u)*9,h),r>1.6&&(r=0,t=x4(a.x,a.z,8),Y(a,`idle`))}}({cx:(t+r)/2,cz:(n+i)/2,R:52,tx:r,tz:i}),u.onBite=()=>(u.dead=!0,u.brain=null,e.later(4,()=>e.remove(u)),`hit`),u},u=0;for(;u<6;u++)l(u);let d=this.kids.map((e,t)=>w6(r,i,s+(t?1.57:-1.57),3.4+o*2)),f=7+a.S*9;this.kids.forEach((t,n)=>{let[r,i]=d[n];t.place(...w6(r,i,s+Math.PI,5),s);let a=0,l=0,u=null;t.brain=(t,d)=>{if(l-=d,a===0){if(Math.hypot(r-t.x,i-t.z)>1.4)t.target.crouch=0,t.target.lower=0,t.go(r,i,5);else{t.stop(),t.wantYaw=s,t.target.crouch=.95,t.target.lower=.5;let r=e.actors.filter(e=>e.kind===`ornitho`&&!e.dead&&e.sp>1.5&&e.dist(t)<f).sort((e,n)=>e.dist(t)-n.dist(t))[0];if(r&&l<=0){a=1,u=r,r.dead=!0,t.target.crouch=0,t.target.lower=0,t.target.jaw=1.3;let i=r.x+Math.sin(r.yaw)*r.sp*.5*.8,o=r.z+Math.cos(r.yaw)*r.sp*.5*.8;t.wantYaw=Math.atan2(i-t.x,o-t.z),t.jumpTo(i-Math.sin(t.wantYaw)*t.front*.6,o-Math.cos(t.wantYaw)*t.front*.6,.5,.9+t.S*2),e.slow(.22,.8),this.kidSay(n,`chirp2`),t.t=0}}}else if(a===1){if(!t.leap){a=2,t.t=0;let n=u;n.brain=null,n.stop(),n.threat(null),n.target={fall:1},e.audio.play(`thud`,{x:n.x,z:n.z,vol:.9}),e.audio.play(`squawk2`,{x:n.x,z:n.z,vol:.8,rate:.8}),e.fx.dust(n.x,n.z,o*3,9,.5),e.addShake(.3),c++,e.hud.pips(c,3),e.later(9,()=>e.remove(n))}}else t.stop(),t.target.eat=.8,t.target.jaw=.4+.4*Math.sin(t.t*7),t.t>4.5&&(a=0,t.target={},l=.5)}}),e.hud.pips(0,3),this.m.goal(l6.ambush.name,{x:r,z:i,near:10,h:3});let p=e.player,[m,h]=w6(t,n,s,34),g=this.m.clear(m,h,s+Math.PI,`adult`);p.place(g[0],g[1],s+Math.PI),e.cy=s+Math.PI,e.snapCam();let _=0;e.tick=t=>{this.t+=t;let n=e.actors.filter(e=>e.kind===`ornitho`&&!e.dead);if(n.length<5&&l(u++),_+=t,e.objective){let t=n.sort((e,t)=>e.dist(p)-t.dist(p))[0],a=p.dist({x:r,z:i}),o=t&&(t.dist(p)>48||a<15);o?e.objective.a=t:(e.objective.a=void 0,e.objective.x=r,e.objective.z=i),p.data.skillGlow=!!t&&!o&&t.dist(p)<26&&Math.abs(G(p.to(t)-Math.atan2(r-t.x,i-t.z)))<.9,a<13&&_>3&&(_=0,e.hud.pop(`hid`,`bad`))}},await e.until(()=>c>=3),p.data.skillGlow=!1}async stalk(){let e=this.g,t=this.spec,[n,r]=this.at,i=this.sky,a=e.player,o=[];_3(`edmonto`);for(let t=0;t<6;t++){let i=t*1.05+.4,a=8+t%3*5,s=e.spawn(`edmonto`,[1.05,.96,.88,1,.68,.92][t],n+Math.cos(i)*a,r+Math.sin(i)*a,i*2);s.data.o=t%4*4-6,s.data.quiet=!0,s.brain=r3(n,r,34,s.x,s.z,1),o.push(s)}let s=e.spawn(`edmonto`,.84,n-8,r-6,1.2,{tint:[1.18,.98,.76]});s.max=s.hp=11+this.lv*2,s.data.kicks=!0,s.data.quiet=!0,s.data.o=-9,s.brain=r3(n,r,34,n-8,r-6,.7),o.push(s);let c=!1,l=0,u=!1,d=`跛腳的鴨嘴龍`,f=g_(t.seed+9)()*h_;V.uWind.value.x=Math.sin(f),V.uWind.value.y=Math.cos(f),s.onBite=()=>{if(s.dead)return null;let t=!u&&s.state===`idle`;return u||(u=!0,this.tune(`m_boss`)),t&&e.hud.pop(`claw`,`good`),s.hp-=t?4:1,e.hud.boss(d,s.hp/s.max),e.audio.play(`honk`,{x:s.x,z:s.z,vol:.8,rate:.9}),s.state===`idle`&&(s.data.alarm=!0),s.hp<=0&&(s.dead=!0,c=!0,s.brain=null,s.stop(),s.threat(null),s.target={fall:1}),t?`crit`:`hit`},this.m.goal(l6.stalk.name,{x:0,z:0,near:8,h:4.6,a:s}),this.m.at(()=>s.dist(a)<30,()=>e.hud.boss(d,s.hp/s.max)),this.m.dodgeLesson();let p=i===`rain`?.5:i===`storm`?.4:i===`night`?.6:i===`mist`?.55:1;e.tick=t=>{if(this.t+=t,u){e.hud.eye(0),e.hud.wind(null),this.assist(s,t);return}let n=o.filter(e=>!e.dead&&e.state===`idle`).sort((e,t)=>e.dist(a)-t.dist(a))[0];if(!n){l=0,e.hud.eye(0);return}let r=n.dist(a),i=a.to(n),c=Math.sin(i)*V.uWind.value.x+Math.cos(i)*V.uWind.value.y,d=a.sp<.4?.04:a.sp<a.walk*1.15?.26:1;if(l=H(l+(d*W(44,11,r)*(c>.35?1.7:c<-.2?.7:1)*p*.95-(d<.1?.2:.07))*t),e.hud.eye(l),e.hud.wind(Math.atan2(V.uWind.value.y*Math.sin(e.cy)-V.uWind.value.x*Math.cos(e.cy),V.uWind.value.x*Math.sin(e.cy)+V.uWind.value.y*Math.cos(e.cy)),c>.35),Math.random()<t*7){let[t,n]=w6(a.x,a.z,Math.random()*h_,5);e.fx.p(t,J(t,n)+2.5,n,{vx:V.uWind.value.x*7,vz:V.uWind.value.y*7,s:.5,gs:.4,life:1.5,a:.13,c:c>.35?[1.4,.7,.3]:[.7,.8,.75]})}if(l>=1){l=0,this.flag.unseen=!1,u=!1;for(let e of o)e.data.alarm=!0;e.hud.pop(`eye`,`bad`),e.audio.play(`honk`,{x:n.x,z:n.z,vol:1})}},await e.until(()=>c);for(let e of o)e.data.alarm=!0;this.bring(s)}async duel(){let e=this.g,t=this.spec,[n,r]=this.at,i=e.player,a=g_(t.seed+3),o=[`斷角`,`裂顎`,`黑尾`,`獨眼`,`灰背`,`疤臉`][Math.floor(a()*6)],s=u4(a,[[.62,.52,.48],[1.15,.8,.55],[.7,.78,.86],[.95,.72,.62]]),c=e.spawn(`rex`,1+this.lv*.02,n+4,r+4,i.yaw+Math.PI,{tint:s,mark:u4(g_(t.seed+5),d6)});c.name=`rival`,_3(`rex`);let l=!1;c.brain=e=>{e.stop(),e.face(i)},this.m.goal(l6.duel.name,{x:0,z:0,near:16,h:6.5,a:c}),await e.until(()=>c.dist(i)<32),e.lock=!0,i.stop(),i.wantYaw=i.to(c),c.brain=null,c.wantYaw=c.to(i);let u=i.to(c),d=(i.x+c.x)/2,f=(i.z+c.z)/2;e.hud.cine(!0),e.cineT=0,e.cine=(e,t,n)=>{let r=u+1.2-e*.08;return t.set(d+Math.sin(r)*24,J(d,f)+2.4,f+Math.cos(r)*24),n.set(d,J(d,f)+3.6,f),46},c.roar(2.4,`roar_rival`,1),e.addShake(.6),await e.wait(1.7),i.roar(2,`roar`,1),await e.wait(1.5),e.cine=null,e.cy=u,e.snapCam(),e.hud.cine(!1),e.lock=!1,c.state=`stalk`,c.t=0,e.focus=c,e.hud.boss(o,1),e.objective=null,e.hud.objective(``),c.brain=o3({hp:16+this.lv*2,onHp:t=>e.hud.boss(o,t),onDown:()=>{l=!0},onRoarOff:()=>{e.skillCd=0,i.data.skillGlow=!0,e.hud.gesture(`tap`,`on-skill`),e.later(3.2,()=>{e.hud.gesture(null),i.data.skillGlow=!1})}}),e.tick=t=>{this.t+=t,e.skillCd>0&&e.hud.gesture(null),this.assist(c,t)},await e.until(()=>l),e.hud.gesture(null),i.data.skillGlow=!1,await this.m.yields(c,`growl`)}async trike(){let e=this.g,t=this.spec,[n,r]=this.at,i=e.player,a=g_(t.seed+4);_3(`trike`);let o=2,s=e.spawn(`trike`,.5,n+12,r+14,1);s.brain=x4(n+12,r+14,4);let c=[0,1].map(t=>{let s=e.spawn(`trike`,1.1-t*.1,n+(t?9:-6),r+(t?6:-3),i.yaw+Math.PI,{tint:t?[1.1,.95,.8]:[.88,.92,.96]});return s.data.nm=t?`母三角龍`:`公三角龍`,s.brain=i3({hp:7+this.lv,dmg:.21,R:27,every:t?3.4+a():1.7,grap:!0,onHp:t=>{e.focus=s,e.hud.boss(s.data.nm,t)},onDown:()=>{o--,s.brain=null,s.stop(),s.dead=!0,s.target={lower:.8,fall:.25},e.audio.play(`bellow`,{x:s.x,z:s.z,vol:.9,rate:.75}),e.hud.pop(`claw`,`good`),e.slow(.3,.7),e.later(1.4,()=>{if(!e.actors.includes(s))return;s.target={};let t=i.to(s);s.brain=S4(s.x+Math.sin(t)*80,s.z+Math.cos(t)*80,s.walk*1.6)})}}),s});this.m.goal(l6.trike.name,{x:0,z:0,near:14,h:5,a:c[0]}),await e.until(()=>c.some(e=>e.dist(i)<34)),e.focus=c[0],e.hud.boss(c[0].data.nm,1),e.tick=t=>{this.t+=t;let n=c.filter(e=>!e.dead);n.length&&(!e.focus||e.focus.dead)&&(e.focus=n[0],e.hud.boss(n[0].data.nm,n[0].hp/n[0].max)),e.objective&&n[0]&&(e.objective.a=n[0]),n[0]&&this.assist(n[0],t)},await e.until(()=>o<=0),s.brain=S4(s.x+40,s.z+40,4),await e.wait(1.2)}async anky(){let e=this.g,t=this.spec,[n,r]=this.at,i=e.player;_3(`anky`);let a=!1,o=e.spawn(`anky`,1.2,n,r,i.yaw,{tint:t.area===`ash`?[.72,.7,.72]:[1,1,1]});o.brain=a3({hp:12+this.lv*2,dmg:.25,onHp:t=>e.hud.boss(`甲龍`,t),onDown:()=>{a=!0}}),this.m.goal(l6.anky.name,{x:0,z:0,near:13,h:3.4,a:o}),await e.until(()=>o.dist(i)<26),e.focus=o,e.hud.boss(`甲龍`,1);let s=6;e.tick=e=>{if(this.t+=e,(s-=e)<=0&&o.hp/o.max<.7){s=5+Math.random()*3;let e=i.x+Math.sin(i.yaw)*i.sp*.8+(Math.random()-.5)*6,n=i.z+Math.cos(i.yaw)*i.sp*.8+(Math.random()-.5)*6;this.zap(e,n,t.sky===`erupt`||t.area===`ash`?`bomb`:`rock`)}},await e.until(()=>a),await this.m.yields(o,`bellow`)}zap(e,t,n){let r=this.g,i=r.player;if(n!==`bolt`){r.fx.bomb(e,t,3.4,1.7,()=>{r.audio.play(`bomb`,{x:e,z:t,vol:1,ref:24}),r.addShake(.4,e,t),Math.hypot(i.x-e,i.z-t)<3.4+i.r*.5&&r.hurt(.12,{x:e,z:t},6)});return}let a=new a2(r.scene,`circle`,e,t,0,4.4,Math.PI,1.6,0x9fc4ff);r.hazards.add(a),(async()=>{for(;a.left>0;)a.update(await this.dt());r.hazards.delete(a),a.end();let n=Math.atan2(e-r.cam.position.x,t-r.cam.position.z);r.weather.strike(r.cam.position,n,Math.hypot(e-r.cam.position.x,t-r.cam.position.z)),r.fx.spark(e,J(e,t)+.5,t,2,[2,2.4,3],16),r.fx.dust(e,t,2.4,9,.6),r.addShake(.6,e,t),r.plants.near(e,t,7,n=>{!n.big&&Math.hypot(n.x-e,n.z-t)<7&&(r.plants.break(n,Math.random()-.5,Math.random()-.5,6),r.audio.play(`treefall`,{x:e,z:t,vol:.8,ref:22}))}),Math.hypot(i.x-e,i.z-t)<4.4&&r.hurt(.14,{x:e,z:t},7)})().catch(e=>{if(r.hazards.delete(a),a.end(),!(e instanceof d4))throw e})}async dt(){let e=this.g,t=e.time;return await this.m.frame(),e.time-t}async fish(){let e=this.g;this.spec;let t=e.player;_3(`fish`);let n=e=>{let t=180;for(;J(t,e)>-.05&&t<250;)t+=1;return t},r=n(44),i=0,a=0,o=[],s=t=>{let r=c4(`fish`,2.2+t%3*.35),i=44+(t-3)*9+Math.random()*5,a={m:r,x:n(i)+8+Math.random()*6,z:i,a:Math.random()*h_,sp:1.4,t:Math.random()*9,home:i,scare:0,got:!1};return e.scene.add(r),this.objs.push(r),o.push(a),a};for(let e=0;e<7;e++)s(e);this.kids.forEach((e,n)=>{let i=r-7-n*2,a=44+n*5-2;e.place(i,a,1.57),e.brain=e=>{e.go(i,H(t.z+(n?4:-4),18,70),Math.abs(e.z-H(t.z+(n?4:-4),18,70))>2?4:0),e.wantSp===0&&(e.wantYaw=1.57)}});let c=r;for(;J(c,44)>-.5&&c<r+24;)c++;e.vista=.15,t.place(c,44,1.57),e.cy=1.57,e.snapCam();let l=0,u=!1;o.slice(0,3).forEach((e,n)=>{let[r,i]=w6(t.x,t.z,1.57+(n-1)*.42,t.front+1.2+n*1.5);e.x=r,e.z=i,e.home=i,e.sp=.7}),this.seg===1&&this.amber(r-15,20),e.hud.pips(0,6),this.m.goal(l6.fish.name,{x:r+9,z:44,near:7,h:2});let d=null,f=5-this.lv,p=3;e.eatLab=`叼！`;let m=t=>{let n=this.kids[i%2],r=t.x,a=t.z,o=t.m,s=0;(async()=>{for(;s<1;){s+=await this.dt()/.95;let e=Math.min(1,s);o.position.set(U(r,n.x,e),Math.max(J(n.x,n.z),0)*e+.4+Math.sin(e*Math.PI)*6.5,U(a,n.z,e)),o.rotation.set(e*9,e*5,e*7)}o.position.set(n.x+.8,J(n.x+.8,n.z)+.16,n.z),o.rotation.set(0,1,1.45),e.audio.play(`flap`,{x:n.x,z:n.z,vol:.9,ref:18}),this.kidSay(i),n.target.eat=.85,n.target.jaw=.6,e.later(3,()=>{n.target={},o.removeFromParent()})})().catch(e=>{if(!(e instanceof d4))throw e})},h=()=>o.filter(e=>!e.got).map(e=>({f:e,d:Math.hypot(e.x-t.x-Math.sin(t.yaw)*t.front*.75,e.z-t.z-Math.cos(t.yaw)*t.front*.75)})).sort((e,t)=>e.d-t.d)[0];e.tick=n=>{this.t+=n,a-=n,l+=n;let r=l>1.6&&!d?h()?.f:null,c=W(-.95,-1.7,J(t.x,t.z));c>0&&(t.x-=c*Math.max(3,t.sp*1.15)*n,Math.random()<n*14*c&&e.fx.p(t.x+3+Math.random()*3,.05,t.z+(Math.random()-.5)*9,{s:1,gs:2,life:1.2,a:.4,c:[.85,.92,.92]}));for(let e of o){let n=e.home-t.z;e.got||Math.abs(n)<22||(e.home=t.z-Math.sign(n)*(9+Math.random()*9),e.z=e.home,e.x=Math.max(_(e.home)+17,t.x+13),e.a=-1.57,e.scare=0)}for(let i of o){if(i.got)continue;i.t+=n;let a=Math.hypot(i.x-t.x,i.z-t.z),o;if(t.sp>t.walk*1.25&&a<10&&i.scare<=-2.5&&i!==r&&(i.scare=.7),i.scare-=n,i.scare>0&&i!==r)o=Math.atan2(i.x-t.x,i.z-t.z),i.sp=U(i.sp,9,n*6);else{let e=Math.max(_(i.home)+9,t.x+5)+Math.sin(i.t*.23+i.home)*4.5,s=i.home+Math.sin(i.t*.31)*9,c=1.5+Math.sin(i.t)*.6+(a>13?4:0);i===r&&J(t.x,t.z)<.2&&(e=t.x+Math.sin(t.yaw)*t.front*.8,s=t.z+Math.cos(t.yaw)*t.front*.8,c=(Math.hypot(e-i.x,s-i.z)<1.2?.5:Math.min(6.5,2+l*.8))+t.sp*.95),o=Math.atan2(e-i.x,s-i.z),i.sp=U(i.sp,c,n*(i===r?7:2))}let s=J(i.x,i.z);s>-.36&&(o=1.57);let c=n*(i===r?9:3);i.a+=H(G(o-i.a),-c,c),i.x+=Math.sin(i.a)*i.sp*n,i.z+=Math.cos(i.a)*i.sp*n,i.m.position.set(i.x,Math.max(s+.32,-.34+Math.sin(i.t*1.7)*.12),i.z),i.m.rotation.set(0,i.a+Math.sin(i.t*(6+i.sp))*.14,0),Math.random()<n*(1+i.sp*.8)&&e.fx.p(i.x,.04,i.z,{s:.7,gs:2.2,life:.9,a:.42,c:[.82,.9,.9]})}let g=h();e.eatable=g&&g.d<3.4&&a<=0&&!t.leap?{x:g.f.x,z:g.f.z,r:3.4,fn:()=>{let t=g.f;a=.7,t.got||t.scare>.45&&Math.random()<.6||(t.got=!0,l=0,i++,e.stats.bites++,u&&(u=!1,e.hud.gesture(null)),e.slow(.25,.4),e.audio.play(`bigsplash`,{x:t.x,z:t.z,vol:.55,rate:1.4}),e.fx.dust(t.x,t.z,1.5,9),e.addShake(.2),e.hud.pips(i,6),m(t),o.splice(o.indexOf(t),1),e.later(5,()=>{i<6&&s(Math.floor(Math.random()*7))}))}}:null,e.eatable&&!i&&!u&&(u=!0,e.hud.gesture(`tap`,`on-act`)),e.objective&&g&&(e.objective.x=g.f.x,e.objective.z=g.f.z),!d&&i>1&&(f-=n)<=0&&J(t.x,t.z)<-.35&&i<6&&(f=15-this.lv,_3(`mosa`),d=e.spawn(`mosa`,.96,t.x+34,t.z+14,-1.57),this.lunge(d,()=>{--p<=0&&(this.flag.mosa=!0,e.hud.pop(`fin`,`good`),f=9e9)},()=>{d=null}))};let g=new Map,_=e=>{let t=Math.round(e),r=g.get(t);return r===void 0&&(r=n(t),g.set(t,r)),r};try{await e.until(()=>i>=6),await e.wait(1)}finally{u&&e.hud.gesture(null),e.eatLab=``,e.eatable=null}}lunge(e,t,n){let r=this.g,i=r.player;e.data.y=-1.5,e.place(i.x+36,i.z+(Math.random()-.5)*30,0),e.sp=6,e.state=`come`,e.t=0,r.audio.play(`rumble`,{vol:.9,rate:.8}),r.hud.pop(`fin`,`bad`);let a=0;e.onBite=()=>e.state===`beach`?(a++,t(),e.hurtT=.3,r.audio.play(`mosa`,{x:e.x,z:e.z,vol:.8,rate:1.3}),r.fx.dust(e.x,e.z,3,8),e.t=Math.max(e.t,1.6),`crit`):null,e.data.onRoar=()=>{e.state===`come`&&e.danger&&e.dist(i)<20&&(e.threat(null),e.state=`back`,e.t=0,r.hud.pop(`roar`,`good`))},e.brain=(t,o)=>{let s=e.dist(i);if(e.wantYaw=e.to(i),e.state===`come`){if(e.wantSp=s>16?9:5,e.data.y=-1.15,Math.random()<o*26){let t=w6(e.x,e.z,e.yaw,-2*e.S);r.fx.p(t[0],.05,t[1],{s:.9,gs:1.7,life:1.1,a:.4,c:[.75,.82,.82]})}s<20&&!e.danger&&e.threat(new a2(r.scene,`circle`,i.x,i.z,0,4.6,Math.PI,1.55));let t=e.danger;if(t&&(t.left>.6&&t.set(i.x,i.z,0),t.left<=.42)){e.state=`leap`,e.t=0,e.solid=!1,e.data.y0=-2,e.data.y1=Math.max(.5,J(t.x,t.z)+1.3)*.7,e.wantYaw=Math.atan2(t.x-e.x,t.z-e.z);let n=Math.hypot(t.x-e.x,t.z-e.z)-e.S*3.4;e.target.jaw=1.7,e.jumpTo(e.x+Math.sin(e.wantYaw)*n,e.z+Math.cos(e.wantYaw)*n,.62,3.5),r.audio.play(`mosa`,{x:e.x,z:e.z,vol:1}),r.audio.play(`bigsplash`,{x:e.x,z:e.z,vol:1}),r.fx.splash(e.x,e.z,4.4),r.addShake(.5)}(J(i.x,i.z)>.4&&!e.danger||e.t>14)&&(e.threat(null),e.state=`back`,e.t=0)}else if(e.state===`leap`){if(!e.leap||e.t>.6){let t=e.danger;r.fx.splash(e.x+Math.sin(e.yaw)*e.S*2,e.z+Math.cos(e.yaw)*e.S*2,3.8),r.audio.play(`bigsplash`,{x:e.x,z:e.z,vol:.9,rate:.85}),r.addShake(.6),t?.has(i.x,i.z,i.r*.4)&&r.hurt(.24,e,12),e.threat(null),e.target.jaw=.6,e.state=`beach`,e.t=0,a=0}}else e.state===`beach`?(e.wantSp=0,e.sp=0,e.wantYaw=e.yaw,e.data.y=e.data.y1,e.data.thrash=9,e.data.roll=Math.sin(e.t*7)*.22,e.target.jaw=.7+.5*Math.sin(e.t*6),Math.random()<o*14&&r.fx.dust(e.x+(Math.random()-.5)*6,e.z+(Math.random()-.5)*6,1.6,2),(e.t>3||a>0&&e.t>1.9)&&(e.state=`back`,e.t=0,e.data.thrash=0,e.data.roll=0)):(e.target.jaw=0,e.wantYaw=1.57,e.wantSp=0,e.sp=0,e.x+=o*(3+e.t*5),e.data.y=-3.2,e.t>3&&(r.remove(e),n()))}}async guard(){let e=this.g,t=e.player,[n,r]=q.nest;_3(`raptor`),this.m.clearEggs();let i=[];for(let t=0;t<5;t++){let a=t*1.256,o=e.props.egg(n+Math.cos(a)*.6,r+Math.sin(a)*.6,.24,.5);this.objs.push(o.m),i.push({m:o.m,home:o.m.position.clone(),by:null,lost:!1})}this.kids.forEach((e,t)=>{e.place(...w6(n,r,2.4+t*.8,3.4),t*2),e.brain=e=>{e.stop(),e.target.crouch=.8,e.target.lower=.6,e.rig.lookYaw=Math.sin(e.t*.8+t)*.9}});let a=13+this.lv*2,o=0,s=0,c=2.5,l=()=>i.filter(e=>!e.lost).length,u=()=>{let a=Math.random()*h_,[c,l]=w6(n,r,a,38),u=e.spawn(`raptor`,.27+Math.random()*.03,c,l,a+Math.PI,{tint:[.8,.85,.95]});u.solid=!1,++o%3==1&&e.audio.play(`screech`,{x:c,z:l,vol:.9,ref:22});let d=null,f=0,p=0,m=()=>{if(p!==2){if(p=2,u.t=0,u.target={},d){if(d.by===u){d.by=null;let t=d.home;d.m.position.copy(t),e.hud.pop(`egg`,`good`)}d=null}s++}};u.data.onRoar=()=>{u.dist(t)<30&&m()},u.onBite=()=>(m(),`hit`),u.brain=(a,o)=>{if(p===0){let a=Math.hypot(u.x-n,u.z-r),s=u.dist(t),c=Math.atan2(n-u.x,r-u.z);s<9&&(c+=(G(t.to(u)-c)>0?1:-1)*.9*(1-s/9)),a>1.7?u.go(u.x+Math.sin(c)*6,u.z+Math.cos(c)*6,4.6+this.lv*.2):(u.stop(),u.target.eat=.8,(f+=o)>1.5&&((d=i.find(e=>!e.lost&&!e.by)??null)&&(d.by=u,e.audio.play(`chatter`,{x:u.x,z:u.z,vol:.9,ref:14}),e.hud.pop(`egg`,`bad`)),u.target.eat=0,p=1))}else if(p===1){if(d){let e=u.rig.mouth(new R);d.m.position.copy(e),d.m.position.y-=.12}let t=Math.atan2(u.x-n,u.z-r);u.go(u.x+Math.sin(t)*8,u.z+Math.cos(t)*8,d?3.9:7),Math.hypot(u.x-n,u.z-r)>42&&(d&&(d.lost=!0,d.m.removeFromParent(),this.flag.eggs=!1),s++,p=3,u.dead=!0,e.later(.01,()=>e.remove(u)))}else if(p===2){let n=t.to(u);u.go(u.x+Math.sin(n)*9,u.z+Math.cos(n)*9,8),u.t>5&&(p=3,u.dead=!0,e.later(.01,()=>e.remove(u)))}}};this.m.goal(l6.guard.name,null),e.skillMax=7,e.tick=t=>{this.t+=t,(c-=t)<=0&&o<a&&l()>0&&e.actors.filter(e=>e.kind===`raptor`&&!e.dead).length<5&&(c=Math.max(2.2,6.2-o*.28-this.lv*.3),u(),o>5&&Math.random()<.5&&u()),e.hud.pips(l(),5,`egg`);let n=e.actors.find(e=>i.some(t=>t.by===e));e.objective=n?{x:n.x,z:n.z,near:4,h:2.4,a:n}:null},await e.until(()=>s>=a&&o>=a||l()===0),e.skillMax=9,l()===0&&(e.hud.pop(`egg`,`bad`),await e.wait(1.6),e.later(0,()=>this.m.redo?.()),await e.until(()=>!1))}async home(){let e=this.g,t=this.spec,[n,r]=q.nest;await this.m.cut();let i=[2.3,1.7,2.9,1.95][t.seed%4],a=w6(n,r,i,78);this.setup(a[0],a[1],i+Math.PI,this.sky===`night`?`m_night`:`m_hunt`);let o=e.player;e.hold(c4(t.goal===`fish`?`fish`:`meat`,1.5)),this.flag.food=1;let s=t=>{this.flag.food=Math.max(.15,this.flag.food-t),e.hud.boss(`eat`,this.flag.food)};s(0),e.noLatch=!0,this.m.goal(`回巢`,{x:n,z:r,near:9,h:3});let c=2.5,l=0,u={thieves:5,storm:6,stampede:3,king:1}[t.twist];e.tick=n=>{if(this.t+=n,!(l>=u||(c-=n)>0)&&!(t.twist===`thieves`&&e.actors.filter(e=>e.kind===`raptor`&&!e.dead).length>3)){if(l++,t.twist===`thieves`){c=1.6;for(let e=0;e<2;e++)this.nibbler(s)}else t.twist===`storm`?(l===1&&(e.weather.set(`storm`),e.sky.set(`storm`,5),e.fx.mood(`storm`)),c=2.3,this.zap(o.x+Math.sin(o.yaw)*o.sp*1.4+(Math.random()-.5)*5,o.z+Math.cos(o.yaw)*o.sp*1.4+(Math.random()-.5)*5,`bolt`)):t.twist===`stampede`?(c=4.2,this.stampede(l)):this.king(s).catch(e=>{if(!(e instanceof d4))throw e})}},await e.until(()=>this.m.near(n,r,9)&&!this.busyKing),e.noLatch=!1,e.tick=null;for(let t of[...e.actors])if(t!==o&&t!==this.ally&&!this.kids.includes(t)){t.threat(null);let e=o.to(t);t.onBite=void 0,t.brain=t=>t.go(t.x+Math.sin(e)*9,t.z+Math.cos(e)*9,t.run*.8)}await this.feed()}busyKing=!1;nibbler(e){let t=this.g,n=t.player,[r,i]=w6(n.x,n.z,n.yaw+(Math.random()<.5?1:-1)*(.9+Math.random()),26),a=t.spawn(`raptor`,.27,r,i,0);a.solid=!1;let o=!1,s=1.5+Math.random()*2,c=Math.random()*h_;t.audio.play(`screech`,{x:r,z:i,vol:.7,ref:18});let l=()=>{o||(o=!0,a.t=0)};a.data.onRoar=l,a.onBite=()=>(l(),`hit`),a.brain=(r,i)=>{if(o){let e=n.to(a);a.go(a.x+Math.sin(e)*9,a.z+Math.cos(e)*9,8),a.t>6&&(a.dead=!0,t.later(.01,()=>t.remove(a)));return}s-=i,c+=i*.7;let l=w6(n.x,n.z,n.yaw,n.front*.9),u=s<0?.8:6;a.go(l[0]+Math.cos(c)*u,l[1]+Math.sin(c)*u,n.sp+(s<0?3.6:1.8)),s<0&&Math.hypot(l[0]-a.x,l[1]-a.z)<2.4?(s=3.5,a.strike(1),e(.07),t.audio.play(`rip`,{vol:.6,rate:1.3})):s<-3&&(s=2)}}stampede(e){let t=this.g,n=t.player,r=n.yaw+(e%2?1.57:-1.57),i=w6(n.x,n.z,n.yaw,17+n.sp*1.1),a=w6(i[0],i[1],r+Math.PI,44),o=new a2(t.scene,`lane`,...a,r,88,6.5,1.9);this.objs.push(o.m),t.audio.play(`honk`,{x:a[0],z:a[1],vol:1,ref:40});let s=[0,1,2,3,4].map(e=>{let n=(e%3-1)*4,i=t.spawn(`edmonto`,.85+e%3*.08,a[0]+Math.cos(r)*n-Math.sin(r)*e*5,a[1]-Math.sin(r)*n-Math.cos(r)*e*5,r);return i.solid=!1,i.brain=null,i.stop(),i}),c=!1;(async()=>{for(t.hazards.add(o);o.left>0;)o.update(await this.dt());for(let e of s)e.sp=e.run*.8,e.brain=e=>{e.wantYaw=r,e.wantSp=e.run*1.15,!c&&e.gap(n.x,n.z)<n.r*.6&&!n.leap&&(c=!0,t.hurt(.16,e,9)),Math.random()<.02&&t.addShake(.12,e.x,e.z)};await t.wait(.4),t.hazards.delete(o),await t.wait(5),o.end();for(let e of s)t.remove(e)})().catch(e=>{if(t.hazards.delete(o),o.end(),!(e instanceof d4))throw e})}async king(e){let t=this.g,n=t.player,r=w6(n.x,n.z,n.yaw,30),i=t.spawn(`rex`,1.08,r[0],r[1],n.yaw+Math.PI,{tint:[.8,.74,.7],mark:[.6,.08,.05]});this.busyKing=!0,i.name=`king`,i.brain=e=>{e.stop(),e.face(n)},t.focus=i,i.roar(2.2,`roar_rival`,1),t.addShake(.5),this.tune(`m_boss`),this.m.goal(`老霸主`,{x:0,z:0,near:12,h:6,a:i});try{await t.wait(1.6),i.brain=e=>{e.go(n.x,n.z,e.dist(n)>12?e.run*.7:e.walk)},await t.until(()=>i.dist(n)<9.5);let r=null;t.grapple(i,.15+this.lv*.008,e=>{r=e}),await t.until(()=>r!==null),r?i.roar(1.6,`growl`,.8):e(.35),i.onBite=void 0,i.solid=!1;let a=n.to(i)+(Math.random()<.5?1:-1)*.9;i.brain=S4(...w6(i.x,i.z,a,90),i.run*.6),t.focus=null,this.m.goal(`回巢`,{x:q.nest[0],z:q.nest[1],near:9,h:3})}finally{this.busyKing=!1}}async feed(){let e=this.g,t=e.player;e.hud.boss(null),e.objective=null,e.hud.objective(``),e.lock=!0,t.stop(),e.hud.cine(!0),e.audio.loop(`music`,`m_family`,.6,1.5),await e.until(()=>t.sp<.5&&!t.leap);let n=t.yaw,r=w6(t.x,t.z,n,t.front+1.2);t.wantYaw=n;let i=y3(X.h.fam.age).S;this.kids.forEach((e,t)=>{let a=w6(r[0],r[1],n+(t?.45:-.75),1+i*3.4);e.brain=S4(a[0],a[1],6,e=>{e.face({x:r[0],z:r[1]})})});let a=e.cam.position.clone(),o=n+1.45;e.cineT=0,e.cine=(e,t,s)=>{let c=W(0,1.6,e),l=10.5+i*6-e*.35;return t.set(U(a.x,r[0]+Math.sin(o)*l,c),U(a.y,J(r[0],r[1])+1.6+i*1.6,c),U(a.z,r[1]+Math.cos(o)*l,c)),s.set(r[0]-Math.sin(n)*1.6,J(r[0],r[1])+2+i*.8,r[1]-Math.cos(n)*1.6),46},await e.wait(1.5),t.target.lower=.9,t.target.eat=.75,await e.wait(.7);let s=e.drop();s&&(this.put(s,r[0],r[1],.35*(this.spec.goal===`fish`?.6:1)),s.rotation.set(.1,1.1,this.spec.goal===`fish`?1.4:.1)),e.audio.play(`thud`,{vol:.5,rate:1.3}),t.target.eat=0,t.target.lower=.35,await e.wait(.7),this.kids.forEach((e,t)=>{e.brain=e=>{e.stop(),e.face({x:r[0],z:r[1]}),e.target.eat=.75+.15*Math.sin(e.t*5+t*2),e.target.jaw=.5+.5*Math.sin(e.t*8+t)}});for(let t=0;t<3;t++)e.audio.play(`eat`,{vol:.6,rate:1.3}),this.kidSay(t,t%2?`chirp2`:`chirp1`),await e.wait(.85)}async result(){let e=this.g,t=this.spec,n=X.h,r=e.stats,i={hits:r.hits-this.s0.hits,roars:r.roars-this.s0.roars,perfect:r.perfect-this.s0.perfect,pushes:r.pushes-this.s0.pushes},a=S6(t),o={nohurt:i.hits<=2,fast:this.t<=a,amber:this.flag.amber,fewroar:i.roars<=3,unseen:this.flag.unseen,push:i.pushes>0,dodge:i.perfect>=3,mosa:this.flag.mosa,eggs:this.flag.eggs},s=[o[t.chal[0]],o[t.chal[1]]],c=1+ +s[0]+ +s[1],l=`${t.area}:${t.goal}${t.goal2?`+${t.goal2}`:``}`,u=n.best[l],d=!t.free&&!n.log[t.day],f=Math.round(this.t),p=!u||c>u.c||c===u.c&&f<u.t;if(p&&(n.best[l]={c:Math.max(c,u?.c??0),t:u&&u.c===c?Math.min(f,u.t):f}),n.cur=null,n.n++,n.push+=i.pushes,!t.free){d&&(n.days++,n.last=t.day),n.log[t.day]=Math.max(n.log[t.day]??0,c);let e=Object.keys(n.log).sort();for(;e.length>120;)delete n.log[e.shift()]}n.terr[t.area]=Math.min(3,(n.terr[t.area]??0)+1),m3(l6[t.goal].relic),t.goal2&&m3(l6[t.goal2].relic),this.flag.amber&&n.nw.push(`amber`);let m=d?2:1,h=function(e,t){let n=X.h.fam,r=y3(n.age).i;if(n.age+=e,n.age>=12){let e=[...n.names];for(let r of e)n.grown.push({n:r,a:t});return n.grown.length>24&&n.grown.splice(0,n.grown.length-24),n.gen++,n.age=0,n.names=d3(n.gen),{left:e}}let i=y3(n.age);return i.i===r?{}:{form:i.f.name}}(m,t.area);g3();let g={claws:c,ok:s,t:f,rec:p,grew:m,...h,first:d,land:n.terr[t.area]};this.last=g,e.audio.play(`grow`,{vol:.8}),e.hud.show(!1),this.m.redo=null,this.showCard(g),g.left&&this.m.say(`牠們長大了，要去找自己的家了。`,5);let _=!1,v=document.getElementById(`hdone`);v&&(v.onclick=()=>{_=!0}),await e.wait(.8),await e.until(()=>_||e.input.keyAct()),e.hud.card(null),e.hud.fade(1,.5),await e.wait(.6),this.on=!1,this.clearObjs(),this.onDone?.()}last=null;showCard(e){let t=this.spec,n=X.h.fam;y3(n.age);let r=b6(new Date(Date.now()+864e5)),i=`${Math.floor(e.t/60)}:${String(e.t%60).padStart(2,`0`)}`,a=(e,t)=>`<svg class="clw${e?` on`:``}" style="--i:${t}" viewBox="0 0 40 90"><path d="M27 3C13 20 9 44 14 87 25 62 33 34 27 3Z"/></svg>`,o=Array.from({length:12},(t,r)=>`<i class="${r<(e.left?12:n.age)?`on`:``} ${v3.some(e=>e.at===r+1)||r===11?`st`:``}${!e.left&&r<n.age&&r>=n.age-e.grew?` new`:``}"></i>`).join(``);this.g.hud.card(`<div class="claws">${[!0,e.ok[0],e.ok[1]].map(a).join(``)}</div><div class="chs"><span class="${e.ok[0]?`y`:``}">${f6(t.chal[0])}</span><span class="${e.ok[1]?`y`:``}">${f6(t.chal[1])}</span></div><p class="mm${e.rec?` rec`:``}">${i}</p><div class="gd">${o}</div>${e.left?`<h2 class="hh">${e.left.join(`・`)}</h2>`:e.form?`<h2 class="hh">${e.form}</h2>`:``}<button id="hdone">回巢</button><p class="tm">明天　${c6[r.area].name}</p>`)}},E6=e=>document.querySelector(e),[eb,tb]=q.nest,nb=[{id:`rex`,kind:`rex`,S:1,name:`暴龍`,len:12,fact:`十幾歲時長得最快，一年重好幾百公斤。`,at:``,act:`roar`},{id:`edmonto`,kind:`edmonto`,S:1,name:`埃德蒙頓龍`,len:11,fact:`嘴裡有好幾百顆小牙齒，專門磨碎植物。`,at:`草原`,act:`graze`},{id:`trike`,kind:`trike`,S:1,name:`三角龍`,len:8.5,fact:`額頭上的角可以長到一公尺。`,at:`河谷`,act:`lower`},{id:`anky`,kind:`anky`,S:1.05,name:`甲龍`,len:7,fact:`尾巴末端的骨錘，可以打斷骨頭。`,at:`山脊隘口`,act:`tail`},{id:`raptor`,kind:`raptor`,S:.32,name:`迅猛龍`,len:2,fact:`全身長滿羽毛，只有火雞那麼大。`,at:`巢邊`,act:`look`},{id:`ornitho`,kind:`ornitho`,S:.6,name:`似鳥龍`,len:3.5,fact:`長得像鴕鳥，沒有牙齒，跑得很快。`,at:`草原`,act:`look`},{id:`mosa`,kind:`mosa`,S:.8,name:`滄龍`,len:11,fact:`牠不是恐龍，是蜥蜴的遠親。`,at:`海岸`,act:`swim`},{id:`fish`,S:2.6,name:`劍射魚`,len:5,fact:`嘴巴往上翹，會整條吞下別的大魚。`,at:`海岸`,act:`fish`}],rb=e=>{let t=200/12*e;return`<svg class="sc" viewBox="0 0 224 34"><g fill="currentColor"><circle cx="6" cy="6.500" r="3"/><path d="M3 10.500h6l1.500 9H8.500L8 32H4l-.5-12.500H1.500Z"/></g><path d="M18 26h${t}M18 21v10M${18+t} 21v10" fill="none" stroke="#ff7b32" stroke-width="3.500" stroke-linecap="round"/></svg>`},ib=[{k:`ribs`,at:[[-5.6,-2.2,1.1],[-8.6,-1.5,1.9],[-3.6,-4.2,1.5]],s:1,y:-.03},{k:`horn`,at:[[-4.75,-.65,.2],[-5.45,-.35,.5],[-4.1,-1.15,-.1],[-6.15,-.75,.8]],s:.8,y:-.05,o:.95},{k:`club`,at:[[-7.3,-.4,2.2],[-6.7,.7,.9],[-8.4,.5,1.6]],s:.8,y:.05},{k:`shell`,at:[[-5.1,.55,.3],[-5.8,.75,-.4],[-4.7,1.05,.7]],s:.75,r:[-.2,.2],y:.38},{k:`tooth`,at:[[-3.1,-.1,.1],[-2.7,-.55,.4],[-3.45,.2,-.3],[-4.25,.15,.7]],s:1.35,y:-.08,o:.43},{k:`feather`,at:[[-2.95,-1.35,.2],[-2.3,-2.3,.5],[-3.5,-1.95,-.2]],s:.95,r:[-.12,0],y:0},{k:`claw`,at:[[-3.95,.45,.3],[-4.4,.8,-.2],[-3.55,.95,.7]],s:1.4,y:.1},{k:`amber`,at:[[3.1,.35,0],[3.7,.05,1],[3.3,-.4,2],[4.2,.35,3],[4.3,-.45,4]],s:.55,y:.12}],ab={ambush:`edmonto`,stalk:`edmonto`,duel:`rex`,trike:`trike`,anky:`anky`,fish:`fish`,guard:`raptor`},ob=()=>X.h.fam.gen*10+y3(X.h.fam.age).i,sb=class{g;m;view=`home`;hunts;spec;di=0;tro=new pi;tags=[];el;show=null;onStory;onHunt;wait;vt=0;constructor(e,t){this.g=e,this.m=t,this.hunts=new T6(t),this.el=document.createElement(`div`),this.el.id=`den`,E6(`#title`).append(this.el),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`[data-d]`);t&&this.act(t.dataset.d)}),e.scene.add(this.tro);let n=0,r=E6(`#title`);r.addEventListener(`pointerdown`,e=>{n=e.clientX}),r.addEventListener(`pointerup`,e=>{this.view===`dex`&&Math.abs(e.clientX-n)>50&&this.act(e.clientX<n?`dn`:`dp`)})}get open(){return X.done||X.cp>=5}trophies(){for(let e of this.tro.children)e.geometry.userData.own&&e.geometry.dispose();this.tro.clear(),this.tro.visible=!0;let e=X.h,t=e.nw.splice(0),n={};for(let e of t)n[e]=(n[e]??0)+1;t.length&&g3();let r=new Map,i=0;for(let t of ib){let a=Math.min(12,t.k===`amber`?e.amber:e.relic[t.k]??0);for(let e=0;e<a;e++){let[o,s,c]=t.at[e%t.at.length],l=Math.floor(e/t.at.length),u=eb+o-l*.62,d=tb+s-l*.5,f=t.s*(1-e%5*.07),p=c4(t.k,f),m=c+l*.7,h=(t.o??0)*f;if(p.rotation.order=`YXZ`,p.position.set(u-Math.cos(m)*h,J(u,d)+t.y*f,d+Math.sin(m)*h),p.rotation.set(t.r?.[0]??0,m,t.r?.[1]??0),e>=a-(n[t.k]??0)){this.fall(p,.9+i++*.45),this.tro.add(p);continue}p.updateMatrix();let g=r.get(p.material)??{m:p,g:[]};g.g.push(p.geometry.clone().applyMatrix4(p.matrix)),r.set(p.material,g)}}for(let{m:e,g:t}of r.values()){let n=b2(t);if(!n)continue;t.forEach(e=>e.dispose()),n.userData.own=!0;let r=new ps(n,e.material);r.castShadow=r.receiveShadow=!0,r.name=`relic`,this.tro.add(r)}}fall(e,t){let n=this.g,r=e.position.y,i=e.scale.x,a=n.time+t,o=!1;e.frustumCulled=!1,e.scale.setScalar(.001),e.onBeforeRender=()=>{let t=n.time-a;if(t<0)return;let s=t<.46?2.2*(1-(t/.46)**2):Math.abs(Math.sin((t-.46)*11))*.28*Math.exp(-(t-.46)*6);e.position.y=r+s,e.scale.setScalar(i*Math.min(1,.2+t*6)),t>=.46&&!o&&(o=!0,n.audio.play(`thud`,{vol:.7,rate:1.5}),n.fx.dust(e.position.x,e.position.z,.5,8,.5),n.fx.spark(e.position.x,r+.4,e.position.z,.2,[1,.8,.45],14)),t>2&&(e.position.y=r,e.scale.setScalar(i),e.onBeforeRender=()=>{})}}hour(){let e=new Date().getHours();return e>=5&&e<9?`dawn`:e>=9&&e<16?`day`:e>=16&&e<19?`dusk`:`night`}sky(e){let t=this.g;t.sky.name!==e&&t.sky.set(e),t.fx.mood(e),t.weather.set(e===`rain`||e===`storm`?e:`clear`,!0)}home(){this.view===`dex`&&(this.show?.dispose(),this.show=null,this.g.hud.fade(0,.4)),this.hunts.stop(),this.trophies(),this.m.title(!0,this.open),this.open?(this.sky(this.hour()),this.g.audio.loop(`music`,this.hour()===`night`?`m_night`:`m_family`,.5)):(this.g.weather.set(`clear`,!0),this.g.audio.loop(`music`,`m_dawn`,.5)),this.g.audio.loop(`amb`,this.open&&this.hour()===`night`?`amb_night`:`amb_forest`,.5),this.view=`home`,this.draw()}claws(e,t=3){let n=``;for(let r=0;r<t;r++)n+=`<i class="${r<e?`on`:``}"></i>`;return`<span class="mc">${n}</span>`}draw(){let e=this.el,t=X.h,n=t.fam,r=y3(n.age);if(document.body.classList.toggle(`open`,this.open),document.body.dataset.den=this.view,!this.open){e.innerHTML=``;return}let i=`<button class="bk" data-d="home" aria-label="回巢"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M25 8 13 20l12 12"/></svg></button>`,a=(e,t,n,r=``)=>`<button class="ib" data-d="${e}" aria-label="${n}">${p2[t]??`<img src="ui/${t}.webp" alt="">`}${r}</button>`,o=e=>e?`<i class="new"></i>`:``,s=`<svg class="pl" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>`,c=e=>`<div class="sw">${e===`fam`?a(`dex`,`dex`,`圖鑑`):a(`fam`,`fam`,`家族`)}${a(`story`,`tale`,`故事`,s)}</div>`;if(this.view===`home`){let i=t.log[h6()]??0,c=t.cur?.s,l=c&&c6[c.area]&&l6[c.goal],u=v3[r.i].at,d=H((n.age-u)/(n.age-u+r.next)),f=ob()===t.sf?t.seen.length>t.sd?`dex`:X.done?`fam`:`story`:`fam`,p=!l&&!(h6()in t.log)?`hunt`:ob()===t.sf?t.seen.length>t.sd?`dex`:X.done?``:`story`:`fam`;e.innerHTML=`<div class="hm">${l?`<button class="big" data-d="resume"><b>繼續</b></button>`:``}<button class="${l?`alt`:`big`}" data-d="hunt" aria-label="狩獵"><i class="prey" style="--p:url(${new URL(`ui/s_${ab[b6().goal]}.webp`,document.baseURI).href})"></i>${this.claws(i)}${o(p===`hunt`)}</button>${f===`fam`?a(`fam`,`fam`,`家族`,o(p===`fam`)+`<svg class="rn" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" pathLength="100" style="stroke-dashoffset:${100-d*100}"/></svg>`):f===`dex`?a(`dex`,`dex`,`圖鑑`,o(p===`dex`)):a(`story`,`tale`,`故事`,o(p===`story`)+s)}</div>`}else if(this.view===`hunt`){let n=this.spec,r=t.log[h6()]??0;e.innerHTML=`${i}<div class="rg"><button data-d="r:today" class="${n.free?``:`on`}">今日${this.claws(r)}</button>${Object.keys(c6).map(e=>`<button data-d="r:${e}" class="${n.free&&n.area===e?`on`:``}">${c6[e].name}${this.claws(t.terr[e]??0)}</button>`).join(``)}</div><div class="in"><h3>${l6[n.goal].name}</h3><ul>${n.chal.map(e=>`<li>${f6(e)}<span>${e===`fast`?`${Math.floor(S6(n)/60)}:${String(S6(n)%60).padStart(2,`0`)}`:u6[e]}</span></li>`).join(``)}</ul></div><div class="gos">${n.free?a(`roll`,`again`,`換一個目標`):``}<button class="big" data-d="go"><b>出發</b></button></div>`}else if(this.view===`fam`)e.innerHTML=`${i}${c(`fam`)}<div class="fm"><div class="gd">${Array.from({length:12},(e,t)=>`<i class="${t<n.age?`on`:``} ${v3.some(e=>e.at===t+1)||t===11?`st`:``}"></i>`).join(``)}</div></div>${n.names.map(e=>`<span class="tag">${e}</span>`).join(``)}`,this.tags=[...e.querySelectorAll(`.tag`)];else{let n=nb[this.di],r=t.seen.includes(n.id);e.innerHTML=`${i}${c(`dex`)}<button class="ar l" data-d="dp" aria-label="上一種"></button><button class="ar r" data-d="dn" aria-label="下一種"></button><div class="dx"><h2>${r?n.name:`？`}</h2>${r?`${rb(n.len)}<p>${n.fact}</p>`:`<p>${n.at}</p>`}</div><div class="pg">${nb.map((e,t)=>`<i class="${t===this.di?`on`:``}"></i>`).join(``)}</div>`}}act(e){if(this.wait?.(()=>this.act(e))){this.el.querySelectorAll(`.hit`).forEach(e=>e.classList.remove(`hit`)),this.el.querySelector(`[data-d="${e}"]`)?.classList.add(`hit`);return}let t=this.g;if(t.audio.unlock(),t.audio.play(`tap`,{vol:.6}),e===`home`)return this.home();if(e===`story`)return this.onStory?.(X.done?-1:X.cp);if(e===`hunt`)return this.view=`hunt`,this.pick(b6());if(e.startsWith(`r:`))return this.pick(e===`r:today`?b6():x6(e.slice(2)));if(e===`roll`){let e=this.spec,t=x6(e.area);for(let n=0;n<9&&t.goal===e.goal&&t.sky===e.sky;n++)t=x6(e.area);return this.pick(t)}if(e===`resume`)return document.body.dataset.den=`off`,this.onHunt?.(null);if(e===`go`)return document.body.dataset.den=`off`,this.onHunt?.(this.spec);if(e===`fam`)return this.view===`dex`&&this.home(),X.h.sf=ob(),g3(),this.view=`fam`,this.family(),this.draw();if(e===`dex`)return X.h.sd=X.h.seen.length,g3(),this.view=`dex`,this.dex(this.di);if(e===`dn`)return this.dex((this.di+1)%nb.length);if(e===`dp`)return this.dex((this.di+nb.length-1)%nb.length)}pick(e){this.spec=e,this.draw();let t=this.g,n=c6[e.area],[r,i]=n.c,[a,o,s]=n.view;t.hud.fade(1,.22),t.later(.26,()=>{this.sky(e.sky),t.hud.fade(0,.5),t.audio.loop(`amb`,e.sky===`night`?`amb_night`:n.amb,.6),t.cineT=0,t.player.place(r,i,0);let c=Math.max(0,J(r,i));t.cine=(e,t,n)=>{let l=a+Math.sin(e*.07)*.25;return t.set(r+Math.sin(l)*o,0,i+Math.cos(l)*o),t.y=Math.max(c,J(t.x,t.z))+s,n.set(r-Math.sin(l)*o*.5,c+s*.42,i-Math.cos(l)*o*.5),56}})}family(){let e=this.g,t=y3(X.h.fam.age),n=t.S;e.cineT=0;let r=e.cam.position.clone(),i=e.actors.filter(e=>e.data.kid!==void 0);e.cine=(e,i,a)=>{let o=W(0,1.4,e),s=t.i>1,c=s?5+n*9:1.9+n*12,l=.3+Math.sin(e*.12)*.12,u=s?eb-1.4:eb+.9+n*1.5,d=s?tb-2.6-n*3:tb+1.9+n*2,f=J(u,d);return i.set(U(r.x,u+Math.sin(l)*c,o),U(r.y,f+.45+n*5,o),U(r.z,d+Math.cos(l)*c,o)),a.set(u+Math.cos(l)*c*.3,f+.28+n*2.6,d-Math.sin(l)*c*.3),46};let a=new R;e.tick=()=>{this.view===`fam`&&i.forEach((t,n)=>{let r=this.tags[n];r&&(a.set(t.x,t.rig.y+t.S*5.6+.12,t.z).project(e.cam),r.style.transform=`translate(${Math.min(innerWidth-50,Math.max(50,(a.x*.5+.5)*innerWidth))}px,${(-a.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`)})}}dex(e){this.di=e,this.draw();let t=nb[e].kind&&this.g.need([e2[nb[e].kind].asset]);if(t){t.then(()=>{this.view===`dex`&&this.di===e&&this.dex(e)});return}let n=this.g,r=nb[e],i=X.h.seen.includes(r.id),a=r.id===`mosa`||r.id===`fish`,o=a?r.id===`fish`?194:231:82,s=a?44:128;n.hud.fade(1,.2),n.later(.24,()=>{for(let e of[...n.actors])e!==n.player&&n.remove(e);this.show?.dispose(),this.show=null,this.sky(a?`day`:`dawn`),n.player.place(o,s-60,0),n.audio.loop(`amb`,a?`amb_sea`:`amb_forest`,.4);let e=5,t=2,c=J(o,s);if(r.kind){let a=n.spawn(r.kind,r.S,o,s,.5,i?{}:{tint:[.004,.004,.005]});a.solid=!1,i||(a.d.mat.roughness=1,a.d.mat.envMapIntensity=0),e=a.d.asset.meta.len*r.S,t=(a.d.asset.meta.hip||1.2)*r.S*1.1,r.kind===`mosa`&&(c=0,t=.9,a.data.y=a.swim.y=.55,a.data.pitch=-.04);let l=0;a.brain=(e,t)=>{if(e.stop(),l+=t,!i)for(let t of e.d.fur)t.visible=!1;e.wantYaw=.5,e.rig.lookYaw=Math.sin(e.t*.5)*.5,r.act===`roar`&&l>4&&i&&(l=-5,e.roar(2.4,`roar`,.6)),r.act===`graze`&&(e.target.eat=Math.sin(e.t*.4)>0?.9:0),r.act===`lower`&&(e.target.lower=.5+.5*Math.sin(e.t*.7)),r.act===`tail`&&(e.target.tailSwing=Math.sin(e.t*1.1)*.9),r.act===`swim`&&(e.data.thrash=3,e.target.jaw=.5+.5*Math.sin(e.t*.8))}}else{let a=c4(`fish`,r.S);i||(a.material=new ts({color:131587})),a.position.set(o,c+.42,s),a.rotation.set(0,.5,1.35),n.scene.add(a),this.show={dispose:()=>a.removeFromParent()},e=5.2,t=.5}n.cineT=0,n.cine=(n,r,i)=>{let l=1.55+Math.sin(n*.16)*.55,u=e*1.02+.6;r.set(o+Math.sin(l)*u,c+t*1.05+(a?e*.22:.1),s+Math.cos(l)*u);let d=Math.cos(l),f=-Math.sin(l);return i.set(o-d*e*.27,c+t*.86,s-f*e*.27),44},n.hud.fade(0,.4)})}leave(e=!1){this.tro.visible=e,this.show?.dispose(),this.show=null,this.g.tick=null,document.body.dataset.den=`off`}update(e){this.vt+=e}},cb=[...Object.keys(c6).map(e=>[e===`nest`?`暴龍巢`:c6[e].name,...c6[e].c,e]),[`鏡湖`,q.lake[0],q.lake[1]],[`蕨叢`,q.fernDeep[0],q.fernDeep[1]]],lb=()=>Math.min(2,devicePixelRatio||1),ub=class{g;hunts;open=!1;onOpen;onClose;base=document.createElement(`canvas`);mini=document.createElement(`canvas`);t=0;trail=[];name=``;lab;btn;big;constructor(e,t){this.g=e,this.hunts=t;let n=this.btn=document.createElement(`button`);n.id=`mini`,n.setAttribute(`aria-label`,`打開地圖`),this.lab=document.createElement(`em`),n.append(this.mini,this.lab),document.querySelector(`#fade`).before(n),n.addEventListener(`pointerdown`,e=>e.stopPropagation()),n.addEventListener(`click`,()=>this.onOpen?.());let r=this.big=document.createElement(`div`);r.id=`map`,r.innerHTML=`<canvas></canvas><button aria-label="關閉地圖">${p2.close}</button>`,document.body.append(r),r.addEventListener(`click`,()=>this.onClose?.()),r.addEventListener(`pointermove`,()=>this.keep())}bake(){let e=this.base;e.width=e.height=320;let t=e.getContext(`2d`),n=t.createImageData(320,320),r=n.data;for(let e=0;e<320;e++)for(let t=0;t<320;t++){let n=e*321+t,i=b0[n],a=t*2-320,o=e*2-320,s=H(1+(b0[n+1]-i+b0[n+321]-i)*.16,.62,1.32),c=_0(a,o)*.9,l=a>150?w0(a,o):0,u=W(6,34,i),d=72+u*58,f=84+u*34,p=48+u*42;d+=(70-d)*c,f+=(58-f)*c,p+=(54-p)*c,d+=(176-d)*l,f+=(156-f)*l,p+=(116-p)*l,d*=s,f*=s,p*=s;let m=W(.25,-.25,i);if(m>0){let e=W(0,-5,i);d+=(62-e*34-d)*m,f+=(98-e*40-f)*m,p+=(104-e*32-p)*m}r.set([d,f,p,255],(e*320+t)*4)}t.putImageData(n,0,0)}where(e,t){if(_0(e,t)>.4)return c6.ash.name;let n=cb[0],r=1e9;for(let i of cb){let a=Math.hypot(e-i[1],t-i[2]);a<r&&(r=a,n=i)}return n[0]}tri(e,t,n,r,i,a){e.save(),e.translate(t,n),e.rotate(r),e.beginPath(),e.moveTo(0,-i),e.lineTo(i*.72,i*.8),e.lineTo(0,i*.38),e.lineTo(-i*.72,i*.8),e.closePath(),e.fillStyle=a,e.strokeStyle=`rgba(12,9,6,.85)`,e.lineWidth=i*.22,e.stroke(),e.fill(),e.restore()}dot(e,t,n,r,i){e.beginPath(),e.arc(t,n,r,0,7),e.fillStyle=i,e.strokeStyle=`rgba(12,9,6,.8)`,e.lineWidth=r*.5,e.stroke(),e.fill()}kids(){return this.g.actors.filter(e=>!e.dead&&this.hunts.on&&this.hunts.kids.includes(e))}update(e){let t=this.g.player;if(!t||!this.g.playing)return;let n=this.trail[this.trail.length-1],r=n?Math.hypot(n[0]-t.x,n[1]-t.z):0;if(!n||r>40?this.trail=[[t.x,t.z]]:r>3&&(this.trail.push([t.x,t.z]),this.trail.length>240&&this.trail.shift()),(this.t-=e)>0)return;this.t=.1;let i=lb(),a=84*i,o=this.mini;o.width!==a&&(o.width=o.height=a);let s=o.getContext(`2d`),c=this.g.stage===`baby`?34:this.g.stage===`juv`?60:92,l=a/2/c,u=this.g.cy-Math.PI,d=Math.cos(u),f=Math.sin(u),p=(e,n)=>{let r=(e-t.x)*l,o=(n-t.z)*l,s=Math.hypot(r,o),c=Math.min(1,(a/2-6*i)/(s||1));return[a/2+(r*d-o*f)*c,a/2+(r*f+o*d)*c,c]};s.setTransform(1,0,0,1,0,0),s.fillStyle=`#2b3526`,s.fillRect(0,0,a,a),s.translate(a/2,a/2),s.rotate(u),s.scale(l,l),s.translate(-t.x,-t.z),s.drawImage(this.base,-320,-320,640,640),s.setTransform(1,0,0,1,0,0);let m=p(q.nest[0],q.nest[1]);m[2]===1&&this.dot(s,m[0],m[1],3*i,`#c9a06a`);for(let e of this.kids()){let t=p(e.x,e.z);t[2]===1&&this.dot(s,t[0],t[1],2.4*i,`#f1e8d6`)}let h=this.g.objective;if(h){let e=p(h.x,h.z);this.dot(s,e[0],e[1],4*i,`#ff7b32`)}this.tri(s,a/2,a/2,u+Math.PI-t.yaw,7.5*i,`#f1e8d6`);let g=this.where(t.x,t.z);g!==this.name&&(this.lab.textContent=this.name=g,this.lab.style.animation=`none`,this.lab.offsetWidth,this.lab.style.animation=``)}idle=0;keep(){clearTimeout(this.idle),this.idle=window.setTimeout(()=>{this.open&&this.onClose?.()},5e3)}show(){let e=this.g.player;if(!e)return;this.open=!0,this.keep(),this.big.classList.add(`on`);let t=lb(),n=Math.round(Math.min(innerHeight-20,innerWidth*.6))*t,r=this.big.querySelector(`canvas`),i=r.getContext(`2d`),a=n/640,o=(e,t)=>[(e+320)*a,(t+320)*a],s=(e,n,r,a,o=`#f1e8d6`)=>{i.font=`700 ${a*t}px "Noto Sans TC","Microsoft JhengHei",sans-serif`,i.lineWidth=3.4*t,i.strokeStyle=`rgba(14,11,8,.8)`,i.lineJoin=`round`,i.strokeText(e,n,r),i.fillStyle=o,i.fillText(e,n,r)};r.width=r.height=n,r.style.width=r.style.height=`${n/t}px`,i.imageSmoothingQuality=`high`,i.drawImage(this.base,0,0,n,n),i.textAlign=`center`,i.textBaseline=`middle`;let c=this.g.objective,l=X.h?.fam,u=X.h?.terr;i.setLineDash([3*t,5*t]),i.lineCap=`round`,i.strokeStyle=`rgba(241,232,214,.75)`,i.lineWidth=2*t,i.beginPath(),this.trail.forEach((e,t)=>i[t?`lineTo`:`moveTo`](...o(...e))),i.stroke(),i.setLineDash([]);let d=[],f=[o(e.x,e.z),...c?[o(c.x,c.z)]:[]];for(let[e,n,r,a]of cb){let[c,p]=o(n,r);for(let[e,n]of f)Math.abs(e-c)<42*t&&n-p>-34*t&&n-p<44*t&&(p=Math.min(p,n-44*t));for(let[n,r,i]of d)Math.abs(r-p)<17*t&&Math.abs(n-c)<(i+e.length*13*t)/2+8*t&&(p=r-19*t);d.push([c,p,e.length*13*t]);let m=a?u?.[a]??0:0,h=a?(l?.grown??[]).filter(e=>e.a===a).map(e=>e.n):[];s(e,c,p,13,m?`#ffb27a`:`#f1e8d6`);for(let e=0;e<m;e++)i.save(),i.translate(c+(e-(m-1)/2)*8*t,p-15*t),i.rotate(.22),i.beginPath(),i.ellipse(0,0,2*t,6*t,0,0,7),i.fillStyle=`#ff7b32`,i.fill(),i.restore();h.length&&s(h.join(`、`),c,p+16*t,11,`#e7dcc4`)}s(`火山`,30*t,16*t,12,`#ffb27a`);for(let e of this.kids())this.dot(i,...o(e.x,e.z),3*t,`#f1e8d6`);if(c){let e=o(c.x,c.z);this.dot(i,...e,6*t,`#ff7b32`),i.beginPath(),i.arc(...e,12*t,0,7),i.strokeStyle=`#ff7b32`,i.lineWidth=2*t,i.stroke()}let p=o(e.x,e.z);i.beginPath(),i.arc(...p,19*t,0,7),i.fillStyle=`rgba(255,255,255,.22)`,i.strokeStyle=`#fff`,i.lineWidth=2.4*t,i.fill(),i.stroke(),this.tri(i,...p,Math.PI-e.yaw,12*t,`#fff`)}hide(){clearTimeout(this.idle),this.open=!1,this.big.classList.remove(`on`)}},db=C_(`App`,{web:()=>g1(()=>import(`./web-BMep31mE.js`).then(e=>()=>new e.AppWeb),[],import.meta.url)}),fb=e=>document.querySelector(e),pb=new URLSearchParams(location.search);(function(){let e=new Map,t=0,n=e=>e?e.closest(`button,#map`)??(e.id===`menu`?e:null):null;addEventListener(`pointerdown`,t=>{if(t.pointerType!==`touch`)return;let r=n(t.target);r&&e.set(t.pointerId,{b:r,x:t.clientX,y:t.clientY})},!0),addEventListener(`pointercancel`,t=>e.delete(t.pointerId),!0),addEventListener(`pointerup`,r=>{let i=e.get(r.pointerId);e.delete(r.pointerId),!i||Math.hypot(r.clientX-i.x,r.clientY-i.y)>24||n(document.elementFromPoint(r.clientX,r.clientY))!==i.b||(t=performance.now()+400,i.b.click())},!0),addEventListener(`click`,e=>{e.isTrusted&&performance.now()<t&&(e.stopImmediatePropagation(),e.preventDefault())},!0)})(),h3();var mb=matchMedia(`(pointer: coarse)`).matches,hb=pb.get(`q`)??X.q??(mb?`mid`:`high`),$=new v4(fb(`#c`),[`low`,`mid`,`high`].includes(hb)?hb:`mid`),gb=new s6($);K.vol.music=X.vm,K.vol.sfx=X.vs,K.vol.voice=X.vv;var _b=new sb($,gb),vb=_b.hunts,yb=new ub($,vb);$.hud.onTick=e=>yb.update(e);var bb=fb(`#load`);bb.innerHTML=Array.from({length:9},()=>p2.foot).join(``);var xb=!1,Sb=!1,Cb=null,wb=e=>{Cb=e,K.unlock(),K.play(`tap`,{vol:.6}),document.body.classList.add(`want`)},Tb=fb(`#title`),Eb=fb(`#menu`);function e8(){Sb=!1,$.paused=!1,K.setPaused(!1),Eb.classList.remove(`on`),Tb.classList.remove(`off`),$.hud.show(!1),$.hud.fade(0,.4),_b.home(),t8()}function t8(){let e=X.cp>0||X.hatched;document.body.classList.toggle(`mine`,e),fb(`#start`).textContent=e?`繼續`:`開始`,fb(`#again`).hidden=!e,d8()}fb(`#again`).innerHTML=p2.again,document.querySelectorAll(`[data-i]`).forEach(e=>{e.innerHTML=p2[e.dataset.i]});var n8=function(){let e=document.createElement(`div`);e.inert=!0,e.style.cssText=`position:fixed;inset:0;z-index:99;opacity:.01;will-change:opacity;pointer-events:none;contain:strict`;let t=(t,n,r)=>{let i=m2(`#hud`).cloneNode(!0),a=e=>i.querySelector(e);i.className=`play`,a(`#act .ic`).innerHTML=a(`#skill .ic`).innerHTML=r,a(`#skill .cd`).style.setProperty(`--p`,`.4`),a(`#obj`).textContent=`暴龍崛起`,a(`#obj`).className=`on`,a(`#pips`).innerHTML=`<i class="on"></i><i></i>`,a(`#boss`).className=`on`,a(`#boss span`).innerHTML=p2.fish,a(`#push`).className=`on`,a(`#cap`).textContent=a(`#toast`).textContent=`森林的早晨`,a(`#cap`).className=a(`#toast`).className=`on`,a(`#pop`).innerHTML=p2.fin,a(`#gest`).className=t,a(`#gest`).innerHTML=`<div class="tr"><div class="h">${p2.hand}</div><i></i></div>`,a(`#mark .mi`).innerHTML=p2.hid,a(`#mark`).dataset.i=`hid`;for(let e of[`#pop`,`#mark`,`#wind`,`#hid`,`#stick`])a(e).style.opacity=`1`;a(`#eye`).style.cssText=`opacity:1;--v:.6`,a(`#eye`).className=n,a(`#mark`).style.transform=`translate(300px,150px)`,e.append(i)};t(`tap on`,``,p2.bite+p2.roar+p2.dodge),t(`move on`,`hot`,p2.pounce+p2.sniff+p2.crack+p2.eat);let n=m2(`#menu`).cloneNode(!0);return n.className=`on`,e.append(n),document.body.append(e),()=>e.remove()}();function r8(e){if(!Sb){if(!xb)return wb(()=>r8(e));Sb=!0,_b.leave(),$.weather.set(`clear`,!0),K.unlock(),K.play(`tap`,{vol:.6}),Tb.classList.add(`off`),$.input.reset(),e===0&&!X.hatched?(gb.elapsed=0,gb.run(0)):($.hud.fade(1,.35),$.later(.45,()=>void gb.run(e)))}}function i8(e){if(!Sb){if(!xb)return wb(()=>i8(e));Sb=!0,_b.leave(!0),K.unlock(),Tb.classList.add(`off`),$.input.reset(),$.hud.fade(1,.35),$.later(.45,()=>void a8(()=>e?void vb.start(e):vb.resume()))}}async function a8(e){let t=$.need();if(t){document.body.classList.add(`busy`);try{await t}catch{e8();return}finally{document.body.classList.remove(`busy`)}if(!Sb)return}e()}function o8(e){Sb&&$.paused!==e&&($.paused=e,Eb.classList.toggle(`on`,e),K.setPaused(e),$.input.reset(),e?(document.querySelector(`#vm`).value=String(K.vol.music),document.querySelector(`#vs`).value=String(K.vol.sfx),document.querySelector(`#vv`).value=String(K.vol.voice)):(b8=performance.now(),$.hud.peek()))}function s8(e){if(e){if(!Sb||$.paused||!$.playing)return;$.paused=!0,K.setPaused(!0),$.input.reset(),K.play(`tap`,{vol:.5}),yb.show()}else yb.open&&(yb.hide(),$.paused=!1,K.setPaused(!1),$.input.reset(),b8=performance.now(),$.hud.peek())}vb.onDone=()=>e8(),_b.wait=e=>!xb&&(wb(e),!0),_b.onHunt=i8,_b.onStory=e=>{if(e>=0)r8(e);else{let e=fb(`#story`);e.innerHTML=``,r6.forEach((t,n)=>{let r=document.createElement(`button`);r.textContent=t,r.onclick=()=>{e.classList.remove(`on`),r8(n)},e.append(r)});let t=document.createElement(`button`);t.innerHTML=p2.close,t.setAttribute(`aria-label`,`關閉`),t.className=`x`,t.onclick=()=>e.classList.remove(`on`),e.append(t),e.classList.add(`on`)}},yb.onOpen=()=>s8(!0),yb.onClose=()=>s8(!1);var c8=[`low`,`mid`,`high`],l8=[`流暢`,`標準`,`精緻`],u8=fb(`#ql`),d8=()=>{let e=c8.indexOf($.quality);u8.innerHTML=p2[`leaf${e+1}`],u8.setAttribute(`aria-label`,`畫質：${l8[e]}`)};u8.onclick=()=>{$.setQuality(c8[(c8.indexOf($.quality)+1)%3]),X.q=$.quality,g3(),K.play(`tap`,{vol:.5}),d8()},fb(`#start`).onclick=()=>r8(X.cp),fb(`#again`).onclick=()=>{X.cp=0,X.hatched=!1,g3(),r8(0)},$.hud.onPause=$.input.onPause=()=>yb.open?s8(!1):o8(!$.paused);var f8=600,p8=null,m8=0,h8=-1e9,g8=e=>{e===`retry`&&(o8(!1),vb.on?gb.redo?.():gb.run(gb.cp)),e===`home`&&e8()},_8=e=>{if(!p8||e&&e.type===`pointerleave`&&e.target!==p8)return;clearTimeout(m8);let t=p8;p8=null,t.classList.remove(`hold`),t.classList.add(`nope`),setTimeout(()=>t.classList.remove(`nope`),900)};Eb.addEventListener(`pointerdown`,e=>{let t=e.target.closest(`[data-a=retry],[data-a=home]`);t&&(h8=performance.now(),clearTimeout(m8),p8?.classList.remove(`hold`),p8=t,t.classList.remove(`nope`),t.classList.add(`hold`),K.play(`tap`,{vol:.4}),m8=window.setTimeout(()=>{p8=null,t.classList.remove(`hold`),g8(t.dataset.a)},f8))});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,_8);Eb.addEventListener(`contextmenu`,e=>e.preventDefault()),Eb.addEventListener(`click`,e=>{if(e.target===Eb)return o8(!1);let t=e.target.closest(`button`);if(!t)return;let n=t.dataset.a;n===`resume`&&o8(!1),performance.now()-h8>1500&&g8(n)});for(let[e,t]of[[`#vm`,`music`],[`#vs`,`sfx`],[`#vv`,`voice`]])fb(e).addEventListener(`input`,e=>{let n=Number(e.target.value);K.vol[t]=n,K.levels(),t===`music`?X.vm=n:t===`sfx`?X.vs=n:X.vv=n,g3()});addEventListener(`pointerdown`,()=>K.unlock(),{passive:!0});var v8=!1,y8=()=>{let e=innerWidth<=700&&innerHeight>innerWidth;Sb&&e&&!$.paused?(v8=!0,$.paused=!0,K.setPaused(!0),$.input.reset()):!e&&v8&&(v8=!1,$.paused=!1,K.setPaused(!1),b8=performance.now())};addEventListener(`resize`,()=>{xb&&$.resize(),y8()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(Sb&&o8(!0),K.setPaused(!0)):(b8=performance.now(),$.paused||K.setPaused(!1))}),db.addListener(`backButton`,()=>{yb.open?s8(!1):Sb&&!$.paused?o8(!0):Sb?e8():document.querySelector(`#story.on`)?document.querySelector(`#story`).classList.remove(`on`):_b.view===`home`?db.exitApp():_b.home()}).catch(()=>{}),`orientation`in screen&&screen.orientation.lock?.(`landscape`)?.catch?.(()=>{});var b8=performance.now(),x8=0,S8=0,C8=60,w8=pb.has(`manual`);function T8(e){if(requestAnimationFrame(T8),!xb||document.hidden&&!w8)return;let t=(e-b8)/1e3;if(b8=e,!w8&&!$.paused){Sb&&!vb.on&&!$.cine&&(gb.elapsed+=Math.min(t,.1)),$.update(t);for(let e=0;e<3&&$.ff;e++)$.update(t);if($.render(),C8+=(1/Math.max(t,.001)-C8)*.05,(S8+=t)>6&&t<.5&&(x8=1/C8>.036?x8+t:Math.max(0,x8-t))>3){S8=x8=0;let e=$.quality===`high`?`mid`:$.quality===`mid`?`low`:null;e&&($.setQuality(e),X.q=e,g3(),d8())}}}var E8=null;function ex(){try{E8&&!w8&&localStorage.setItem(`rex-rising-bg`,E8.toDataURL(`image/webp`,.5))}catch{}E8=null}t8(),_b.draw();var tx=performance.now();$.load(e=>{[...bb.children].forEach((t,n)=>t.classList.toggle(`on`,e>=(n+.5)/9))},w8?void 0:_b.open?[`rex_adult`,`rex_baby`,`rex_juv`]:X.cp>2?[`rex_adult`,`rex_juv`,`rex_baby`]:[`rex_adult`,`rex_baby`]).then(()=>{let e=performance.now();if(yb.bake(),_4(`地圖`),window.__mapMs=Math.round(performance.now()-e),xb=!0,_b.home(),_4(`首頁`),$.update(1/60),$.render(),(_b.open||X.hatched)&&function(){let e=Math.round(480*innerHeight/innerWidth);E8=document.createElement(`canvas`),E8.width=480,E8.height=e,E8.getContext(`2d`).drawImage(fb(`#c`),0,0,480,e)}(),_4(`第一格`),t8(),document.body.classList.add(`ready`),n8(),b8=performance.now(),window.__loadMs=Math.round(b8-tx),Cb){let e=Cb;Cb=null,e()}document.body.classList.remove(`want`),$.rest(),setTimeout(ex,2500)}).catch(e=>{console.error(e),fb(`#load`).textContent=`載入失敗，請重新整理`}),fb(`#c`).addEventListener(`webglcontextrestored`,()=>location.reload()),requestAnimationFrame(T8),window.__game={g:$,m:gb,audio:K,save:X,den:_b,hunts:vb,map:yb,openMap:s8,daily:b6,free:x6,AREAS:c6,hunt(e,t=0){Sb=!0,_b.leave(!0),Tb.classList.add(`off`),$.input.reset(),a8(()=>void vb.start(e,t))},get ready(){return xb},jump(e){Sb=!0,vb.stop(),_b.leave(),Tb.classList.add(`off`),$.input.reset(),a8(()=>void gb.run(e))},step(e,t=1/30){for(let n=0;n<e;n+=t)$.update(t);$.render()},async run(e,t=1/30,n){for(let r=0;r<e;r+=t)n?.(),$.update(t),await Promise.resolve(),await Promise.resolve(),await Promise.resolve();$.render()},set(e){Object.assign($,e)},pause:o8,home:e8,begin:r8,tris(){let e=[];return $.scene.traverseVisible(t=>{if(!t.isMesh)return;let n=(t.geometry.index?t.geometry.index.count:t.geometry.attributes.position.count)/3*(t.isInstancedMesh?t.count:1);n>1500&&e.push([`${t.name||t.parent?.name||t.type}${t.castShadow?`*`:``} n${t.isInstancedMesh?t.count:1}`,Math.round(n)])}),e.sort((e,t)=>t[1]-e[1]).slice(0,22).map(e=>e.join(`:`)).join(` | `)},stats(){let e=0,t=new Set;return $.scene.traverse(n=>{for(let r of[n.material].flat().filter(Boolean))for(let n of[...Object.values(r),...Object.values(r.uniforms??{}).map(e=>e?.value)])if(n?.isTexture&&!t.has(n)){t.add(n);let r=n.image;r&&(e+=(r.width??0)*(r.height??0)*(r.depth??1)*4*(n.generateMipmaps?1.33:1))}}),{...$.frame,fps:Math.round(C8),quality:$.quality,texMB:+(e/1048576).toFixed(1),geos:$.r.info.memory.geometries,texs:$.r.info.memory.textures,actors:$.actors.length,cp:gb.cp,stage:$.stage,hp:$.hp}}};export{u1 as n,w_ as r,l1 as t};